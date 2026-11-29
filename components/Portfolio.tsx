'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { projects, SKILLS, type Skill } from '@/data/projects';
import { localePath, type Locale } from '@/lib/i18n';
import About, { CV_HREF } from '@/components/About';
import ProjectIndex from '@/components/ProjectIndex';
import Icon from '@/components/Icon';

type View = 'canvas' | 'index';

const COPY = {
    fr: {
        role: 'Junior Digital Designer — web, interaction, motion · Nantes',
        available: 'Disponible',
        library: 'Bibliothèque',
        about: 'À propos',
        filters: 'Filtres',
        all: 'Tout',
        close: 'Fermer',
        switchLang: 'Read in English',
        instructions: 'GLISSER POUR EXPLORER · CLIQUER POUR OUVRIR',
        instructionsTouch: 'GLISSER · TOUCHER POUR OUVRIR',
        hint: 'découvrir',
        views: 'Affichage',
    },
    en: {
        role: 'Junior Digital Designer — web, interaction, motion · Nantes, France',
        available: 'Open to work',
        library: 'Library',
        about: 'About',
        filters: 'Filters',
        all: 'All',
        close: 'Close',
        switchLang: 'Lire en français',
        instructions: 'DRAG TO EXPLORE · CLICK TO OPEN',
        instructionsTouch: 'SWIPE · TAP TO OPEN',
        hint: 'discover',
        views: 'View',
    },
};

function optimizedSrc(src: string, width: number = 640): string {
    if (src.endsWith('.gif')) return src;
    return `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=75`;
}

export default function Portfolio({ lang }: Readonly<{ lang: Locale }>) {
    const router = useRouter();
    const t = COPY[lang];
    const other: Locale = lang === 'fr' ? 'en' : 'fr';
    const [view, setView] = useState<View>('canvas');
    const [filters, setFilters] = useState<string[]>(['all']);

    // The view lives in the URL (?view=index) so it can be shared and survives a reload.
    useEffect(() => {
        if (new URLSearchParams(window.location.search).get('view') === 'index') setView('index');
    }, []);

    function changeView(next: View) {
        setView(next);
        const url = new URL(window.location.href);
        if (next === 'index') url.searchParams.set('view', 'index');
        else url.searchParams.delete('view');
        window.history.replaceState(window.history.state, '', url);
    }

    // The intro's call to action can open the canvas or the index.
    useEffect(() => {
        function onView(e: Event) {
            const next = (e as CustomEvent<View>).detail;
            if (next === 'canvas' || next === 'index') changeView(next);
        }
        window.addEventListener('portfolio:view', onView);
        return () => window.removeEventListener('portfolio:view', onView);
    });

    // The filter buttons are built by the canvas code below; mirror their state for the index.
    useEffect(() => {
        function onFilters(e: Event) {
            setFilters((e as CustomEvent<string[]>).detail);
        }
        window.addEventListener('portfolio:filters', onFilters);
        return () => window.removeEventListener('portfolio:filters', onFilters);
    }, []);
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLDivElement>(null);
    const filterContainerRef = useRef<HTMLDivElement>(null);
    const filterToggleRef = useRef<HTMLButtonElement>(null);
    const profileToggleRef = useRef<HTMLButtonElement>(null);
    const profileModalRef = useRef<HTMLDivElement>(null);
    const profileModalCloseRef = useRef<HTMLButtonElement>(null);
    const instructionsRef = useRef<HTMLDivElement>(null);
    const loaderRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const scrollContainer = scrollContainerRef.current!;
        const canvas = canvasRef.current!;
        const filterContainer = filterContainerRef.current!;
        const filterToggle = filterToggleRef.current!;
        const profileToggle = profileToggleRef.current!;
        const profileModal = profileModalRef.current!;
        const profileModalClose = profileModalCloseRef.current!;
        const loader = loaderRef.current;

        // =============================================
        // STATE
        // =============================================
        let isDragging = false;
        let hasMoved = false;
        let startX = 0;
        let startY = 0;
        let scrollLeftVal = 0;
        let scrollTopVal = 0;
        let velocityX = 0;
        let velocityY = 0;
        let lastX = 0;
        let lastY = 0;
        let lastTime = 0;
        let animationId: number | null = null;
        let mouseX = 0;
        let mouseY = 0;
        let currentMouseX = 0;
        let currentMouseY = 0;
        const activeFilters = new Set(['all']);
        const itemsCache: HTMLElement[] = [];
        let dragRafPending = false;
        let parallaxX = 0;
        let parallaxY = 0;
        let parallaxRafId: number | null = null;
        let alive = true;
        let loaderHidden = false;

        function updateCanvasTransform() {
            canvas.style.transform = `translate3d(${scrollLeftVal + parallaxX}px, ${scrollTopVal + parallaxY}px, 0)`;
        }

        function getCardScale() {
            const w = window.innerWidth;
            if (w <= 480) return 0.85;
            if (w <= 768) return 0.85;
            return 1;
        }

        const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

        function getCanvasScale() {
            const w = window.innerWidth;
            if (w <= 480) return 1.45;
            if (w <= 768) return 1.15;
            return 0.88;
        }

        const canvasScale = getCanvasScale();
        const TILE_WIDTH = (window.innerWidth + 300) * canvasScale;
        const TILE_HEIGHT = (window.innerHeight + 300) * canvasScale;

        // Center the initial view on the Tamisée project
        scrollLeftVal = -(0.25 * TILE_WIDTH - window.innerWidth / 2);
        scrollTopVal = -(0.58 * TILE_HEIGHT - window.innerHeight / 2);
        updateCanvasTransform();

        // =============================================
        // FILTERS
        // =============================================
        function handleFilterToggleClick() {
            filterContainer.classList.toggle('open');
            filterToggle.classList.toggle('active');
        }
        filterToggle.addEventListener('click', handleFilterToggleClick);

        function handleDocumentClickForFilter(e: MouseEvent) {
            if (!(e.target as Element).closest('.filter-wrapper')) {
                filterContainer.classList.remove('open');
                filterToggle.classList.remove('active');
            }
        }
        document.addEventListener('click', handleDocumentClickForFilter);

        function createFilterButtons() {
            const usedSkills = new Set<Skill>();
            projects.forEach(project => {
                project.skills.forEach(skill => usedSkills.add(skill));
            });

            // Keep the vocabulary order defined in data/projects.ts
            const sortedTags = (Object.keys(SKILLS) as Skill[]).filter(skill => usedSkills.has(skill));

            sortedTags.forEach(tag => {
                const btn = document.createElement('button');
                btn.className = 'filter-btn';
                btn.textContent = SKILLS[tag][lang];
                btn.dataset.filter = tag;
                btn.addEventListener('click', () => toggleFilter(tag));
                filterContainer.appendChild(btn);
            });
        }

        function toggleFilter(filter: string) {
            if (filter === 'all') {
                activeFilters.clear();
                activeFilters.add('all');
            } else {
                activeFilters.delete('all');
                if (activeFilters.has(filter)) {
                    activeFilters.delete(filter);
                } else {
                    activeFilters.add(filter);
                }
                if (activeFilters.size === 0) {
                    activeFilters.add('all');
                }
            }

            updateFilterButtons();
            filterItems();
            window.dispatchEvent(new CustomEvent('portfolio:filters', { detail: [...activeFilters] }));
        }

        function updateFilterButtons() {
            document.querySelectorAll('.filter-btn').forEach(btn => {
                const filter = (btn as HTMLElement).dataset.filter;
                btn.classList.toggle('active', activeFilters.has(filter!));
            });
        }

        function filterItems() {
            itemsCache.forEach((item, index) => {
                const project = projects[index % projects.length];
                const shouldShow = activeFilters.has('all') ||
                                  project.skills.some(tag => activeFilters.has(tag));
                item.classList.toggle('hidden', !shouldShow);
            });
        }

        // =============================================
        // CANVAS ITEMS
        // =============================================
        function createItems() {
            const scale = getCardScale();
            const fragment = document.createDocumentFragment();

            for (let tileY = -1; tileY <= 1; tileY++) {
                for (let tileX = -1; tileX <= 1; tileX++) {
                    projects.forEach((project) => {
                        const item = document.createElement('a');
                        item.className = 'item';
                        item.href = localePath(lang, `/projects/${project.slug}`);
                        item.draggable = false;
                        const scaledWidth = project.canvas.width * scale;
                        const itemHeight = scaledWidth / project.canvas.aspectRatio;
                        item.style.width = scaledWidth + 'px';
                        item.style.height = itemHeight + 'px';

                        const baseTop = (project.canvas.top / 100) * TILE_HEIGHT;
                        const baseLeft = (project.canvas.left / 100) * TILE_WIDTH;
                        const finalTop = baseTop + (tileY * TILE_HEIGHT);
                        const finalLeft = baseLeft + (tileX * TILE_WIDTH);

                        item.style.top = finalTop + 'px';
                        item.style.left = finalLeft + 'px';
                        item.style.transform = 'translate(-50%, -50%)';

                        const coverHTML = project.cover.video
                            ? `<video muted loop playsinline preload="none" class="img-fade-in" poster="${project.cover.poster}" data-src="${project.cover.video}"></video>`
                            : `<div class="img-placeholder" data-src="${project.cover.image}" data-alt="${project.title}"></div>`;

                        item.innerHTML = `
                            <div class="item-card" style="aspect-ratio: ${project.canvas.aspectRatio};">
                                <div class="item-image">
                                    ${coverHTML}
                                </div>
                                <div class="card-hover-glass">
                                    <div class="card-hover-text">
                                        <h3 class="card-hover-title">${project.title}</h3>
                                        <p class="card-hover-description">${project.description[lang]}</p>
                                    </div>
                                    <span class="card-hover-hint">${t.hint}</span>
                                </div>
                            </div>
                            ${project.featured ? '<span class="featured-badge" aria-hidden="true"><span class="chrome-spin chrome-spin--ring"></span></span>' : ''}
                        `;

                        item.addEventListener('click', (e) => {
                            if (e.metaKey || e.ctrlKey || e.shiftKey) return;
                            e.preventDefault();
                            if (!hasMoved) {
                                router.push(localePath(lang, `/projects/${project.slug}`));
                            }
                        });

                        fragment.appendChild(item);
                        itemsCache.push(item);
                    });
                }
            }

            canvas.appendChild(fragment);
        }

        // =============================================
        // DRAG & SCROLL
        // =============================================
        function handleMouseDown(e: MouseEvent) {
            isDragging = true;
            hasMoved = false;
            scrollContainer.classList.add('dragging');
            window.dispatchEvent(new Event('cursor:hide'));
            startX = e.pageX - scrollLeftVal;
            startY = e.pageY - scrollTopVal;
            lastX = e.pageX;
            lastY = e.pageY;
            lastTime = performance.now();
            velocityX = 0;
            velocityY = 0;

            if (animationId) {
                cancelAnimationFrame(animationId);
                animationId = null;
            }
        }
        scrollContainer.addEventListener('mousedown', handleMouseDown);

        function _applyDragTransform() {
            updateCanvasTransform();
            dragRafPending = false;
        }

        const MAX_VELOCITY = 60;

        function handleMouseMove(e: MouseEvent) {
            if (!isDragging) return;
            e.preventDefault();

            const now = performance.now();
            const dt = now - lastTime;

            const x = e.pageX - startX;
            const y = e.pageY - startY;

            const moveDistance = Math.abs(e.pageX - lastX) + Math.abs(e.pageY - lastY);
            if (moveDistance > 5 && !hasMoved) {
                hasMoved = true;
                canvas.style.pointerEvents = 'none';
            }

            if (dt > 0) {
                velocityX = Math.max(-MAX_VELOCITY, Math.min(MAX_VELOCITY, (e.pageX - lastX) / dt * 16));
                velocityY = Math.max(-MAX_VELOCITY, Math.min(MAX_VELOCITY, (e.pageY - lastY) / dt * 16));
            }

            scrollLeftVal = x;
            scrollTopVal = y;
            wrapPosition();

            lastX = e.pageX;
            lastY = e.pageY;
            lastTime = now;

            if (!dragRafPending) {
                dragRafPending = true;
                requestAnimationFrame(_applyDragTransform);
            }
        }
        document.addEventListener('mousemove', handleMouseMove);

        function handleMouseUp() {
            if (!isDragging) return;
            isDragging = false;
            scrollContainer.classList.remove('dragging');
            canvas.style.pointerEvents = '';
            window.dispatchEvent(new Event('cursor:show'));
            applyMomentum();
        }
        document.addEventListener('mouseup', handleMouseUp);

        function handleWheel(e: WheelEvent) {
            if ((e.target as Element).closest('.modal-content')) return;
            e.preventDefault();

            scrollLeftVal -= e.deltaX;
            scrollTopVal -= e.deltaY;

            velocityX = -e.deltaX * 0.5;
            velocityY = -e.deltaY * 0.5;

            wrapPosition();
            updateCanvasTransform();

            if (animationId) {
                cancelAnimationFrame(animationId);
                animationId = null;
            }
            applyMomentum();
        }
        scrollContainer.addEventListener('wheel', handleWheel, { passive: false });

        // =============================================
        // TOUCH EVENTS (mobile/tablet)
        // =============================================
        function handleTouchStart(e: TouchEvent) {
            const touch = e.touches[0];
            isDragging = true;
            hasMoved = false;
            scrollContainer.classList.add('dragging');
            startX = touch.pageX - scrollLeftVal;
            startY = touch.pageY - scrollTopVal;
            lastX = touch.pageX;
            lastY = touch.pageY;
            lastTime = performance.now();
            velocityX = 0;
            velocityY = 0;

            if (animationId) {
                cancelAnimationFrame(animationId);
                animationId = null;
            }
        }
        scrollContainer.addEventListener('touchstart', handleTouchStart, { passive: true });

        function handleTouchMove(e: TouchEvent) {
            if (!isDragging) return;
            e.preventDefault();

            const touch = e.touches[0];
            const now = performance.now();
            const dt = now - lastTime;

            const x = touch.pageX - startX;
            const y = touch.pageY - startY;

            const moveDistance = Math.abs(touch.pageX - lastX) + Math.abs(touch.pageY - lastY);
            if (moveDistance > 5 && !hasMoved) {
                hasMoved = true;
                canvas.style.pointerEvents = 'none';
            }

            if (dt > 0) {
                velocityX = Math.max(-MAX_VELOCITY, Math.min(MAX_VELOCITY, (touch.pageX - lastX) / dt * 16));
                velocityY = Math.max(-MAX_VELOCITY, Math.min(MAX_VELOCITY, (touch.pageY - lastY) / dt * 16));
            }

            scrollLeftVal = x;
            scrollTopVal = y;
            wrapPosition();

            lastX = touch.pageX;
            lastY = touch.pageY;
            lastTime = now;

            if (!dragRafPending) {
                dragRafPending = true;
                requestAnimationFrame(_applyDragTransform);
            }
        }
        scrollContainer.addEventListener('touchmove', handleTouchMove, { passive: false });

        function handleTouchEnd() {
            if (!isDragging) return;
            isDragging = false;
            scrollContainer.classList.remove('dragging');
            canvas.style.pointerEvents = '';
            applyMomentum();
        }
        scrollContainer.addEventListener('touchend', handleTouchEnd, { passive: true });

        function wrapPosition() {
            while (scrollLeftVal > TILE_WIDTH / 2) {
                scrollLeftVal -= TILE_WIDTH;
                startX -= TILE_WIDTH;
            }
            while (scrollLeftVal < -TILE_WIDTH / 2) {
                scrollLeftVal += TILE_WIDTH;
                startX += TILE_WIDTH;
            }

            while (scrollTopVal > TILE_HEIGHT / 2) {
                scrollTopVal -= TILE_HEIGHT;
                startY -= TILE_HEIGHT;
            }
            while (scrollTopVal < -TILE_HEIGHT / 2) {
                scrollTopVal += TILE_HEIGHT;
                startY += TILE_HEIGHT;
            }
        }

        function applyMomentum() {
            const friction = 0.95;
            const threshold = 0.5;

            function animate() {
                if (!alive) return;
                if (Math.abs(velocityX) > threshold || Math.abs(velocityY) > threshold) {
                    velocityX *= friction;
                    velocityY *= friction;

                    scrollLeftVal += velocityX;
                    scrollTopVal += velocityY;

                    wrapPosition();
                    updateCanvasTransform();

                    animationId = requestAnimationFrame(animate);
                } else {
                    animationId = null;
                }
            }

            animate();
        }

        // =============================================
        // PARALLAX (desktop only)
        // =============================================
        const PARALLAX_STRENGTH = 20;

        function animateParallax() {
            if (!alive) return;
            if (isDragging) {
                parallaxRafId = null;
                return;
            }

            currentMouseX += (mouseX - currentMouseX) * 0.08;
            currentMouseY += (mouseY - currentMouseY) * 0.08;

            parallaxX = currentMouseX * PARALLAX_STRENGTH;
            parallaxY = currentMouseY * PARALLAX_STRENGTH;
            updateCanvasTransform();

            const settled = Math.abs(mouseX - currentMouseX) < 0.001 && Math.abs(mouseY - currentMouseY) < 0.001;
            if (!settled) {
                parallaxRafId = requestAnimationFrame(animateParallax);
            } else {
                parallaxRafId = null;
            }
        }

        function handleDesktopMouseMove(e: MouseEvent) {
            mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
            mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
            if (!isDragging && !parallaxRafId) {
                parallaxRafId = requestAnimationFrame(animateParallax);
            }
        }

        if (!isTouchDevice) {
            document.addEventListener('mousemove', handleDesktopMouseMove);
        }

        // =============================================
        // PROFILE MODAL
        // =============================================
        function openProfileModal() {
            filterContainer.classList.remove('open');
            filterToggle.classList.remove('active');
            profileModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeProfileModal() {
            profileModal.classList.remove('active');
            document.body.style.overflow = '';
        }

        function handleProfileToggleClick() {
            openProfileModal();
        }
        profileToggle.addEventListener('click', handleProfileToggleClick);

        function handleOpenAboutClick(e: MouseEvent) {
            if ((e.target as Element).closest('[data-open-about]')) openProfileModal();
        }
        document.addEventListener('click', handleOpenAboutClick);

        function handleProfileModalCloseClick() {
            closeProfileModal();
        }
        profileModalClose.addEventListener('click', handleProfileModalCloseClick);

        function handleProfileModalBackdropClick(e: MouseEvent) {
            if (e.target === profileModal) closeProfileModal();
        }
        profileModal.addEventListener('click', handleProfileModalBackdropClick);

        function handleKeyDown(e: KeyboardEvent) {
            if (profileModal.classList.contains('active')) {
                if (e.key === 'Escape') closeProfileModal();
                return;
            }
            if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
                e.preventDefault();
                navigateByArrow(e.key);
            }
        }
        document.addEventListener('keydown', handleKeyDown);

        // =============================================
        // ASYNC IMAGE LOADING WITH PLACEHOLDERS
        // =============================================
        function swapPlaceholders(src: string) {
            const displaySrc = optimizedSrc(src);
            itemsCache.forEach(item => {
                const placeholder = item.querySelector(`.img-placeholder[data-src="${CSS.escape(src)}"]`);
                if (!placeholder) return;
                const el = placeholder as HTMLElement;
                const img = document.createElement('img');
                img.src = displaySrc;
                img.setAttribute('alt', el.dataset.alt || '');
                img.decoding = 'async';
                img.classList.add('img-fade-in');
                placeholder.replaceWith(img);
            });
        }

        function loadImagesAsync() {
            const staticProjects = projects.filter(p => !p.cover.video);
            const allUrls = new Set(staticProjects.map(p => p.cover.image));
            const webpUrls: string[] = [];
            const gifUrls: string[] = [];

            allUrls.forEach(src => {
                if (src.endsWith('.gif')) {
                    gifUrls.push(src);
                } else {
                    webpUrls.push(src);
                }
            });

            let webpDone = 0;
            const totalWebp = webpUrls.length;

            function tryLoadGifs() {
                gifUrls.forEach(src => {
                    const img = new window.Image();
                    img.onload = () => swapPlaceholders(src);
                    img.onerror = () => swapPlaceholders(src);
                    img.src = src;
                });
            }

            webpUrls.forEach(src => {
                const img = new window.Image();
                img.src = optimizedSrc(src);
                img.decode()
                    .then(() => {
                        swapPlaceholders(src);
                        if (++webpDone >= totalWebp) tryLoadGifs();
                    })
                    .catch(() => {
                        swapPlaceholders(src);
                        if (++webpDone >= totalWebp) tryLoadGifs();
                    });
            });

            if (totalWebp === 0) tryLoadGifs();
        }

        // =============================================
        // RESET VIEW
        // =============================================
        function animateScrollTo(targetX: number, targetY: number) {
            if (animationId) {
                cancelAnimationFrame(animationId);
                animationId = null;
            }
            const sX = scrollLeftVal;
            const sY = scrollTopVal;
            const startTime = performance.now();
            const duration = 400;
            function easeOutCubic(t: number) { return 1 - Math.pow(1 - t, 3); }
            function step() {
                if (!alive) return;
                const progress = Math.min((performance.now() - startTime) / duration, 1);
                const e = easeOutCubic(progress);
                scrollLeftVal = sX + (targetX - sX) * e;
                scrollTopVal = sY + (targetY - sY) * e;
                updateCanvasTransform();
                if (progress < 1) {
                    animationId = requestAnimationFrame(step);
                } else {
                    wrapPosition();
                    updateCanvasTransform();
                    animationId = null;
                }
            }
            step();
        }

        // =============================================
        // ARROW KEY NAVIGATION
        // =============================================
        function navigateByArrow(key: string) {
            const stepX = window.innerWidth * 0.35;
            const stepY = window.innerHeight * 0.35;
            let targetX = scrollLeftVal;
            let targetY = scrollTopVal;
            switch (key) {
                case 'ArrowRight': targetX -= stepX; break;
                case 'ArrowLeft':  targetX += stepX; break;
                case 'ArrowDown':  targetY -= stepY; break;
                case 'ArrowUp':    targetY += stepY; break;
            }
            animateScrollTo(targetX, targetY);
        }

        // =============================================
        // LOADER
        // =============================================
        function hideLoader() {
            if (loaderHidden || !loader) return;
            loaderHidden = true;
            loader.classList.add('loaded');
            setTimeout(() => { loader.style.display = 'none'; }, 300);
        }

        // =============================================
        // INIT
        // =============================================
        createFilterButtons();
        createItems();
        loadImagesAsync();
        hideLoader();

        let videoObserver: IntersectionObserver | null = null;

        if (isTouchDevice) {
            const instructions = instructionsRef.current;
            if (instructions) {
                instructions.textContent = t.instructionsTouch;
            }
        }

        videoObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const video = entry.target as HTMLVideoElement;
                const item = video.closest('.item') as HTMLElement | null;
                if (entry.isIntersecting && item) {
                    if (video.dataset.src) {
                        video.src = video.dataset.src;
                        delete video.dataset.src;
                    }
                    video.play().catch(() => {});
                } else {
                    video.pause();
                }
            });
        }, { rootMargin: '100px', threshold: 0 });

        canvas.querySelectorAll('video').forEach(v => {
            videoObserver!.observe(v);
        });

        // =============================================
        // CLEANUP
        // =============================================
        return () => {
            alive = false;

            if (animationId) cancelAnimationFrame(animationId);
            if (parallaxRafId) cancelAnimationFrame(parallaxRafId);


            filterToggle.removeEventListener('click', handleFilterToggleClick);
            document.removeEventListener('click', handleDocumentClickForFilter);
            scrollContainer.removeEventListener('mousedown', handleMouseDown);
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
            scrollContainer.removeEventListener('wheel', handleWheel);

            scrollContainer.removeEventListener('touchstart', handleTouchStart);
            scrollContainer.removeEventListener('touchmove', handleTouchMove);
            scrollContainer.removeEventListener('touchend', handleTouchEnd);

            if (!isTouchDevice) {
                document.removeEventListener('mousemove', handleDesktopMouseMove);
            }

            profileToggle.removeEventListener('click', handleProfileToggleClick);
            document.removeEventListener('click', handleOpenAboutClick);
            profileModalClose.removeEventListener('click', handleProfileModalCloseClick);
            profileModal.removeEventListener('click', handleProfileModalBackdropClick);
            document.removeEventListener('keydown', handleKeyDown);

            if (videoObserver) videoObserver.disconnect();
            canvas.innerHTML = '';
        };
    }, [lang]);

    return (
        <>
            {/* LOADER */}
            <div className="loader-overlay" ref={loaderRef}>
                <span className="chrome-spin chrome-spin--star loader-logo" aria-hidden="true" />
                <div className="loader-bar"><div className="loader-bar-inner" /></div>
            </div>

            {/* HEADER — recruiter layer: who, what, available, CV, about, language */}
            <div className={`header${view === 'index' ? ' header--solid' : ''}`}>
                <div className="site-id">
                    <h1 className="site-name">Agathe Rapin</h1>
                    <p className="site-role">{t.role}</p>
                    <button type="button" className="available-pill" data-open-about>
                        <span className="available-dot" aria-hidden="true" />
                        {t.available}
                    </button>
                </div>

                <div className="header-right">
                    <div className="view-switch" role="group" aria-label={t.views}>
                        <button type="button" aria-pressed={view === 'canvas'} onClick={() => changeView('canvas')}>Canvas</button>
                        <button type="button" aria-pressed={view === 'index'} onClick={() => changeView('index')}>Index</button>
                    </div>
                    <Link href={localePath(lang, '/bibliotheque')} className="header-link header-link--wide">{t.library}</Link>
                    <Link href={localePath(lang, '/archive')} className="header-link header-link--wide">Archives</Link>
                    <a href={CV_HREF[lang]} download className="header-link header-link--wide header-link--accent">CV<Icon name="arrow" rotate={90} className="icon-r" /></a>
                    <button type="button" className="header-link about-toggle" ref={profileToggleRef}>{t.about}</button>
                    {/* FILTER MENU */}
                    <div className="filter-wrapper">
                        <button className="filter-toggle" ref={filterToggleRef}><Icon name="filter" />{t.filters}</button>
                        <div className="filter-container" ref={filterContainerRef}>
                            <button className="filter-btn active" data-filter="all">{t.all}</button>
                        </div>
                    </div>
                    <Link href={localePath(other, '/')} hrefLang={other} className="header-link lang-switch" aria-label={t.switchLang}>
                        <span className={lang === 'fr' ? 'is-current' : ''}>FR</span>
                        <span className={lang === 'en' ? 'is-current' : ''}>EN</span>
                    </Link>
                </div>
            </div>

            {/* INSTRUCTIONS */}
            {view === 'index' && <ProjectIndex lang={lang} filters={filters} />}

            <div className="instructions" ref={instructionsRef} hidden={view === 'index'}>
                {t.instructions}
            </div>

            {/* MAIN CANVAS */}
            <div className="main-container">
                <div className="scroll-container" ref={scrollContainerRef}>
                    <div className="canvas" ref={canvasRef}></div>
                </div>
            </div>

            {/* ABOUT PANEL */}
            <div className="modal about-modal" ref={profileModalRef}>
                <div className="modal-content about-panel" role="dialog" aria-label={t.about}>
                    <button className="modal-close" ref={profileModalCloseRef} aria-label={t.close}><Icon name="close" /></button>
                    <About lang={lang} />
                </div>
            </div>
        </>
    );
}
