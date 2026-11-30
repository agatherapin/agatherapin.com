import type { Locale, T } from '@/lib/i18n';

// ONE entry per project: the home canvas, the index, the project page and the
// SEO metadata all read from here. To add a project, add an entry — no page to create.

// ---------------------------------------------------------------------------
// Vocabulary
// ---------------------------------------------------------------------------

export const SKILLS = {
    web: { fr: 'Web design', en: 'Web design' },
    interactive: { fr: 'Interactif', en: 'Interactive' },
    motion: { fr: 'Motion design', en: 'Motion design' },
    'art-direction': { fr: 'Direction artistique', en: 'Art direction' },
    branding: { fr: 'Identité visuelle', en: 'Branding' },
    print: { fr: 'Édition & print', en: 'Editorial & print' },
    typography: { fr: 'Typographie', en: 'Typography' },
} satisfies Record<string, T>;
export type Skill = keyof typeof SKILLS;

export const STATUSES = {
    internship: { fr: 'Stage', en: 'Internship' },
    winner: { fr: 'Projet lauréat', en: 'Winning project' },
    personal: { fr: 'Projet personnel', en: 'Personal project' },
    school: { fr: 'Projet d\'école', en: 'School project' },
    unreleased: { fr: 'Non publié', en: 'Unreleased' },
} satisfies Record<string, T>;
export type Status = keyof typeof STATUSES;

export const CHAPTERS = {
    context: { fr: 'Contexte', en: 'Context' },
    process: { fr: 'Processus', en: 'Process' },
    final: { fr: 'Rendu final', en: 'Final work' },
} satisfies Record<string, T>;

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

/** A visual. Videos are written "video:<url>". */
export type MediaSrc = string;

/** A visual with an optional caption and layout hint for the v2 project page. */
export interface MediaItem {
    src: MediaSrc;
    caption?: T;
    /** 'full' spans the whole width, 'half' sits next to another one (default). */
    span?: 'full' | 'half';
    /** Long videos with sound: show the player controls instead of looping silently. */
    controls?: boolean;
}

export interface Chapter {
    kind: keyof typeof CHAPTERS;
    text?: T;
    media: (MediaSrc | MediaItem)[];
}

export interface Credit {
    role: T;
    /** A name/handle (same in both languages) or a translated text. */
    who: string | T;
}

export interface Project {
    slug: string;
    /** Proper name of the project, same in both languages. */
    title: string;
    /** One line, shown on cards and in search results. */
    description: T;
    /** Big title on the project page: main line + subtitle. */
    hero: { main: string; sub: T; video?: string; image?: string };
    intro: T;
    year: number;
    /** When the project ended, "YYYY-MM" (sorts the Index, most recent first), or "ongoing". */
    end: string;
    period: T;
    role: T;
    client?: string;
    status: Status;
    skills: Skill[];
    tools: string[];
    credits?: Credit[];
    link?: { href: string; label: T };
    chapters: Chapter[];
    /** Thumbnail used on the canvas and the index. */
    /** `still`: the image shown in the Index, when the poster is not a good one (a dark or text-only frame, a portrait). */
    cover: { image: string; video?: string; poster?: string; still?: string };
    /** Position and size on the home canvas (percent of a tile). */
    canvas: { width: number; aspectRatio: number; top: number; left: number };
    featured?: boolean;
}

// ---------------------------------------------------------------------------
// Projects — editorial order (used for "next project" and the index)
// ---------------------------------------------------------------------------

/** Where the heavy videos are hosted (Cloudflare R2). */
export const R2 = 'https://pub-4640cb8748ff42a1bb9564c86066b471.r2.dev';

export const projects: Project[] = [
    {
        slug: 'la-pampa',
        title: 'La Pampa',
        description: {
            fr: 'Un média indépendant pour les scènes créatives hors des radars : identité, motion et site web.',
            en: 'An independent media for creative scenes off the radar: identity, motion and website.',
        },
        hero: { main: 'La Pampa', sub: { fr: 'le média des scènes hors-radar', en: 'the media for off-radar scenes' }, video: `${R2}/motion-la-pampa.mp4` },
        intro: {
            fr: 'La Pampa est un média indépendant dédié aux artistes locaux et aux événements culturels des scènes créatives françaises, loin des grandes villes. Il est né de l\'envie de donner de la visibilité aux créatifs émergents qui évoluent hors des circuits habituels. Le projet réunit contenu éditorial, motion design et identité visuelle : je l\'ai imaginé, conçu, écrit et développé de bout en bout.',
            en: 'La Pampa is an independent media dedicated to local artists and cultural events from French creative scenes outside the big cities. It was born from the desire to give visibility to emerging creatives who operate outside mainstream circuits. The project brings together editorial content, motion design and visual identity: I imagined, designed, wrote and developed it from start to finish.',
        },
        year: 2026,
        end: 'ongoing',
        period: { fr: '2024 – en cours', en: '2024 – ongoing' },
        role: { fr: 'Conception, direction artistique, rédaction, web design et mise en ligne', en: 'Concept, art direction, writing, web design and development' },
        status: 'personal',
        skills: ['web', 'interactive', 'motion', 'art-direction', 'print'],
        tools: ['Figma', 'After Effects', 'HTML/CSS'],
        credits: [{ role: { fr: 'artistes mis en avant', en: 'featured artists' }, who: '@juliedoriath, @luciepng, @kuro_222, Aiman Khalid' }],
        link: { href: 'https://lapampamedia.fr', label: { fr: 'Visiter le site', en: 'Visit the website' } },
        chapters: [
            {
                // BROUILLON à relire (texte écrit par Claude d'après la fiche du projet).
                kind: 'context',
                text: {
                    fr: 'Les médias culturels parlent surtout de Paris et des grandes métropoles : les scènes créatives des autres villes et des campagnes y ont peu de place. J\'ai voulu créer un média qui leur soit consacré, pour faire découvrir des artistes émergents et les événements qui font vivre ces scènes. Un projet personnel mené de l\'idée à la mise en ligne : ligne éditoriale, identité, rédaction, motion et site.',
                    en: 'Cultural media mostly cover Paris and the big cities: creative scenes elsewhere, in smaller towns and the countryside, get little space. I wanted to create a media dedicated to them, to showcase emerging artists and the events that keep these scenes alive. A personal project taken from idea to launch: editorial line, identity, writing, motion and website.',
                },
                media: ['/img/la_pampa/page_1.webp'],
            },
            {
                kind: 'final',
                media: [
                    `video:${R2}/motion-la-pampa.mp4`,
                    '/img/la_pampa/page_2.webp',
                    '/img/la_pampa/page_3.webp',
                    '/img/la_pampa/page_4.webp',
                    '/img/la_pampa/page_5.webp',
                    `video:${R2}/demo_pampa.mp4`,
                ],
            },
        ],
        cover: { image: '/img/covers/la-pampa.webp', video: '/img/covers/la-pampa.mp4', poster: '/img/covers/la-pampa.webp', still: '/img/covers/la-pampa-still.webp' },
        canvas: { width: 320, aspectRatio: 4 / 3, top: 80, left: 53 },
        featured: true,
    },
    {
        slug: 'tamisee',
        title: 'Tamisée',
        description: {
            fr: 'Direction artistique du shooting merch de Tamisée, association de musique underground nantaise.',
            en: 'Art direction of the merch shoot for Tamisée, an underground music association in Nantes.',
        },
        hero: { main: 'Raised behind the scenes', sub: { fr: 'merchandising', en: 'merchandising' }, video: '/img/tamisee/bg-video.mp4' },
        intro: {
            fr: 'Pendant mon stage chez Tamisée, association nantaise de culture et de musique underground, j\'ai co-dirigé le shooting photo et vidéo de leur collection de merch, autour du concert de 8ruki et Rowjay au Ferrailleur.',
            en: 'During my internship at Tamisée, an underground music and culture association in Nantes, I co-directed the photo and video shoot of their merch collection, around the 8ruki and Rowjay concert at Le Ferrailleur.',
        },
        year: 2026,
        end: '2026-06',
        period: { fr: 'Avril – juin 2026', en: 'April – June 2026' },
        role: { fr: 'Direction artistique, photographie, scan 3D', en: 'Art direction, photography, 3D scan' },
        client: 'Tamisée',
        status: 'internship',
        skills: ['art-direction', 'branding'],
        tools: ['Photoshop'],
        credits: [
            { role: { fr: 'direction artistique', en: 'art direction' }, who: '@agatherapin & @zero.to.death' },
            { role: { fr: 'photographie', en: 'photography' }, who: '@brutal.vizion & @agatherapin' },
            { role: { fr: 'modèles', en: 'models' }, who: '@kushinailz & @edwin.ksb' },
            { role: { fr: 'design du merch', en: 'merch design' }, who: '@zero.to.death' },
            { role: { fr: 'scan 3D', en: '3D scan' }, who: '@agatherapin' },
            { role: { fr: 'artistes du concert', en: 'concert artists' }, who: '8ruki & rowjay' },
            { role: { fr: 'lieu', en: 'location' }, who: 'Ferrailleur, Nantes' },
        ],
        chapters: [
            {
                // BROUILLON à relire (texte écrit par Claude d'après la fiche du projet).
                kind: 'context',
                text: {
                    fr: 'Tamisée est une association nantaise qui fait vivre la culture et la musique underground à travers des concerts et des événements. Pour sa collection de merch « Raised behind the scenes », il fallait des images fidèles à cet univers. Pendant mon stage, j\'ai co-dirigé avec @zero.to.death le shooting photo et vidéo, organisé autour du concert de 8ruki et Rowjay au Ferrailleur, et réalisé un scan 3D.',
                    en: 'Tamisée is a Nantes association that keeps underground music and culture alive through concerts and events. Its merch collection, “Raised behind the scenes”, needed images true to that world. During my internship, I co-directed the photo and video shoot with @zero.to.death, built around the 8ruki and Rowjay concert at Le Ferrailleur, and made a 3D scan.',
                },
                media: ['/img/tamisee/39440031.webp'],
            },
            {
                kind: 'final',
                media: [
                    '/img/tamisee/IMG_8408-2.webp',
                    '/img/tamisee/img8317.webp',
                    '/img/tamisee/39450025.webp',
                    '/img/tamisee/39450020.webp',
                    '/img/tamisee/img8474.webp',
                    '/img/tamisee/39440014.webp',
                    '/img/tamisee/img8230.webp',
                    'video:/img/tamisee/scan-leo.mp4',
                ],
            },
        ],
        cover: { image: '/img/covers/tamisee.webp', video: '/img/covers/tamisee.mp4', poster: '/img/covers/tamisee.webp' },
        canvas: { width: 240, aspectRatio: 3 / 4, top: 58, left: 25 },
        featured: true,
    },
    {
        slug: 'interferences',
        title: 'Interférences',
        description: {
            fr: 'Identité et motion de l\'exposition Interférences à La Cale 2 Créateurs, sur le mapping et le motion design.',
            en: 'Identity and motion for the Interférences exhibition at La Cale 2 Créateurs, about mapping and motion design.',
        },
        hero: { main: 'Interférences', sub: { fr: 'la nouvelle vague du motion design', en: 'the new wave of motion design' }, video: '/img/interferences/motion-interferences.mp4' },
        intro: {
            fr: 'Interférences est une exposition autour du mapping et du motion design, qui présente le travail des étudiants de troisième année en motion design d\'E-artsup. Projet lauréat mené en binôme : direction artistique, composition de l\'affiche, déclinaisons multi-formats et motion.',
            en: 'Interférences is an exhibition about mapping and motion design, showcasing the work of third-year motion design students at E-artsup. A winning project made as a duo: art direction, poster composition, multi-format adaptations and motion.',
        },
        year: 2024,
        end: '2024-11',
        period: { fr: 'Novembre 2024', en: 'November 2024' },
        role: { fr: 'Direction artistique & motion design, en binôme', en: 'Art direction & motion design, as a duo' },
        client: 'La Cale 2 Créateurs',
        status: 'winner',
        skills: ['branding', 'art-direction', 'motion', 'print'],
        tools: ['Illustrator', 'After Effects'],
        credits: [
            { role: { fr: 'identité & direction artistique', en: 'branding & art direction' }, who: '@agatherapin & @art_by_apolline' },
            { role: { fr: 'titrage', en: 'title design' }, who: '@art_by_apolline' },
            { role: { fr: 'motion design', en: 'motion design' }, who: '@agatherapin' },
            { role: { fr: 'mapping', en: 'mapping' }, who: { fr: 'étudiants de 3e année, E-artsup', en: 'third-year students, E-artsup' } },
            { role: { fr: 'lieu', en: 'location' }, who: 'La Cale 2 Créateurs, Nantes' },
        ],
        chapters: [
            {
                kind: 'context',
                text: {
                    fr: 'Les 17 et 18 janvier 2025, E-artsup Nantes investit La Cale 2 Créateurs pour un événement autour du graphisme animé : une projection mapping réalisée par les étudiants de 3e année, deux conférences de professionnels (Main Avenue et le studio La Pompadour) et les travaux de fin de mastère. Avec Apolline, nous avons conçu son identité, de l\'affiche au motion.',
                    en: 'On 17 and 18 January 2025, E-artsup Nantes took over La Cale 2 Créateurs for an event about motion graphics: a projection mapping by third-year students, two talks by professionals (Main Avenue and La Pompadour studio) and the master\'s graduation work. With Apolline, we designed its identity, from the poster to the motion.',
                },
                media: [
                    {
                        src: '/img/interferences/affiche-la-cale.webp',
                        caption: { fr: 'L\'affiche sur la façade de La Cale 2 Créateurs', en: 'The poster on the front of La Cale 2 Créateurs' },
                        span: 'full',
                    },
                ],
            },
            {
                kind: 'final',
                text: {
                    fr: 'Un tube de lignes fines qui ondule d\'un bout à l\'autre de l\'affiche, comme un signal qui interfère : la même forme sert l\'affiche, le flyer et sa version animée.',
                    en: 'A tube of thin lines winding across the whole poster, like an interfering signal: the same shape carries the poster, the flyer and its animated version.',
                },
                media: [
                    { src: '/img/interferences/affiche-final.webp', caption: { fr: 'L\'affiche', en: 'The poster' } },
                    { src: 'video:/img/interferences/motion-interferences.mp4', caption: { fr: 'L\'affiche animée', en: 'The animated poster' } },
                    { src: '/img/interferences/flyer-face.webp', caption: { fr: 'Flyer, recto', en: 'Flyer, front' } },
                    { src: '/img/interferences/flyer-verso.webp', caption: { fr: 'Flyer, verso', en: 'Flyer, back' } },
                    {
                        src: `video:${R2}/interference-video-1.mp4`,
                        caption: { fr: 'Le reportage tourné pendant l\'événement', en: 'The video report filmed during the event' },
                        controls: true,
                    },
                ],
            },
        ],
        cover: { image: '/img/covers/interferences.webp', video: '/img/covers/interferences.mp4', poster: '/img/covers/interferences.webp' },
        canvas: { width: 240, aspectRatio: 3 / 4, top: 18, left: 12 },
    },
    {
        slug: 'pmf-internship',
        title: 'Propulsion Music Family',
        description: {
            fr: 'Stage au label de ThaHomey : logo et mockups de la ligne de vêtements Rare.',
            en: 'Internship at ThaHomey\'s label: logo and mockups for the Rare clothing line.',
        },
        hero: { main: 'Propulsion Music Family', sub: { fr: 'le label de rap indépendant de ThaHomey', en: 'ThaHomey\'s independent rap label' }, image: '/img/rare-stage/back-cover.webp' },
        intro: {
            fr: 'Deux mois de stage à Paris dans l\'équipe de ThaHomey, sur la refonte de leur ligne de vêtements « Rare » : logo, mockups et identité visuelle de la marque. J\'en ai tiré un rapport de 60 pages sur l\'influence de l\'identité visuelle dans le rap français en 2025.',
            en: 'A two-month internship in Paris with ThaHomey\'s team, on the redesign of their “Rare” clothing line: logo, mockups and the brand\'s visual identity. I turned it into a 60-page report on the influence of visual identity in French rap in 2025.',
        },
        year: 2025,
        end: '2025-03',
        period: { fr: 'Février – mars 2025', en: 'February – March 2025' },
        role: { fr: 'Direction artistique du merch, déclinaisons, mockups', en: 'Merch art direction, adaptations, mockups' },
        client: 'Propulsion Music Family',
        status: 'internship',
        skills: ['branding', 'art-direction', 'print'],
        tools: ['Illustrator', 'Photoshop', 'InDesign'],
        chapters: [
            {
                // BROUILLON à relire (texte écrit par Claude d'après la fiche du projet).
                kind: 'context',
                text: {
                    fr: 'Propulsion Music Family est le label de rap indépendant de ThaHomey. Il voulait refondre « Rare », sa ligne de vêtements, avec un logo et une identité capables d\'exister dans l\'univers du rap, sur les vêtements comme sur les réseaux. Pendant deux mois de stage à Paris, j\'ai pris en charge la direction artistique du merch : recherches, logo, déclinaisons et mockups. J\'en ai tiré un rapport de 60 pages sur l\'influence de l\'identité visuelle dans le rap français en 2025.',
                    en: 'Propulsion Music Family is ThaHomey\'s independent rap label. It wanted to redesign “Rare”, its clothing line, with a logo and an identity strong enough for the rap world, on clothes as well as on social media. During a two-month internship in Paris, I took charge of the merch art direction: research, logo, adaptations and mockups. I turned it into a 60-page report on the influence of visual identity in French rap in 2025.',
                },
                media: ['/img/rare-stage/rapport-problematique.webp'],
            },
            {
                kind: 'process',
                media: [
                    '/img/rare-stage/rapport-moodboard.webp',
                    '/img/rare-stage/planche-logo-test.webp',
                ],
            },
            {
                kind: 'final',
                media: [
                    '/img/rare-stage/planche-logo-finale.webp',
                    '/img/rare-stage/mockup-tee-stretch.webp',
                    '/img/rare-stage/mockup-tee-outline.webp',
                ],
            },
            {
                kind: 'final',
                text: {
                    fr: 'Le rapport de stage : « Rap & graphisme, a love story ».',
                    en: 'The internship report: “Rap & graphisme, a love story”.',
                },
                media: [
                    '/img/rare-stage/front-cover.webp',
                    '/img/rare-stage/rapport-front-back.webp',
                    '/img/rare-stage/rapport-1.webp',
                    '/img/rare-stage/rapport-2.webp',
                    '/img/rare-stage/rapport-3.webp',
                    '/img/rare-stage/rapport-4.webp',
                    '/img/rare-stage/rapport-5.webp',
                    '/img/rare-stage/rapport-6.webp',
                    '/img/rare-stage/rapport-7.webp',
                    '/img/rare-stage/rapport-8.webp',
                    '/img/rare-stage/rapport-9.webp',
                ],
            },
        ],
        cover: { image: '/img/rare-stage/back-cover.webp', still: '/img/rare-stage/rapport-front-back.webp' },
        canvas: { width: 240, aspectRatio: 3 / 4, top: 47, left: 47 },
    },
    {
        slug: 'wandanlage',
        title: 'Wandanlage',
        description: {
            fr: 'Landing page en hommage à l\'étagère murale dessinée par Dieter Rams pour Braun.',
            en: 'A landing page paying tribute to the wall unit Dieter Rams designed for Braun.',
        },
        hero: { main: 'Wandanlage by Dieter Rams', sub: { fr: 'hommage en web design', en: 'web design tribute' }, image: '/img/wandanlage/cover-landing-page.webp' },
        intro: {
            fr: 'Grande fan du travail de Dieter Rams, j\'ai consacré ce projet de web design à l\'étagère murale qu\'il a dessinée pour Braun dans les années 60. Concept et maquettes conçus sur Figma.',
            en: 'As a great fan of Dieter Rams\' work, I dedicated this web design project to the wall unit he designed for Braun in the 60s. Concept and mockups designed in Figma.',
        },
        year: 2024,
        end: '2024-06',
        period: { fr: 'Juin 2024', en: 'June 2024' },
        role: { fr: 'Concept et web design', en: 'Concept and web design' },
        status: 'school',
        skills: ['web', 'interactive'],
        tools: ['Figma'],
        chapters: [
            {
                // BROUILLON à relire (texte écrit par Claude d'après la fiche du projet).
                kind: 'context',
                text: {
                    fr: 'Dans les années 60, Dieter Rams dessine pour Braun la Wandanlage, un système d\'étagère murale qui accueille la radio, la platine et les enceintes. Le sujet de ce projet d\'école : imaginer la page web qui présenterait cet objet aujourd\'hui, en appliquant à l\'interface la règle de Rams, « moins, mais mieux ».',
                    en: 'In the 60s, Dieter Rams designed the Wandanlage for Braun, a wall-mounted shelving system holding the radio, the turntable and the speakers. The brief of this school project: imagine the web page that would present this object today, applying Rams\' rule, “less, but better”, to the interface.',
                },
                media: ['/img/wandanlage/page-close-up-platine.webp'],
            },
            {
                kind: 'final',
                media: [
                    `video:${R2}/wandalange_maquette_v1%20(1080p).mp4`,
                    '/img/wandanlage/page-previsualisation.webp',
                    '/img/wandanlage/page-404.webp',
                    '/img/wandanlage/scroll-horizontal.webp',
                    '/img/wandanlage/footer.webp',
                ],
            },
        ],
        cover: { image: '/img/covers/wandanlage.webp', video: '/img/covers/wandanlage.mp4', poster: '/img/covers/wandanlage.webp' },
        canvas: { width: 320, aspectRatio: 4 / 3, top: 40, left: 82 },
    },
    {
        slug: 'motion-for-muji',
        title: 'Muji',
        description: {
            fr: 'Une vidéo en motion design pour le lecteur CD mural de Muji.',
            en: 'A motion design video for Muji\'s wall-mounted CD player.',
        },
        hero: { main: 'Muji', sub: { fr: 'lecteur CD mural', en: 'wall mounted cd player' }, video: `${R2}/RAPIN_AGATHE_MOTION.mp4` },
        intro: {
            fr: 'Une vidéo en motion design pour mettre en valeur l\'un de mes objets Muji préférés : le lecteur CD mural dessiné par le designer japonais Naoto Fukasawa.',
            en: 'A motion design video showcasing one of my favourite Muji products: the wall-mounted CD player designed by Japanese designer Naoto Fukasawa.',
        },
        year: 2025,
        end: '2025-12',
        period: { fr: 'Décembre 2025', en: 'December 2025' },
        role: { fr: 'Motion design', en: 'Motion design' },
        status: 'school',
        skills: ['motion'],
        tools: ['After Effects'],
        chapters: [{ kind: 'final', media: [`video:${R2}/RAPIN_AGATHE_MOTION.mp4`] }],
        cover: { image: '/img/covers/motion-for-muji.webp', video: '/img/covers/motion-for-muji.mp4', poster: '/img/covers/motion-for-muji.webp' },
        canvas: { width: 320, aspectRatio: 4 / 3, top: 3, left: 80 },
    },
    {
        slug: 'suburban',
        title: 'Suburban',
        description: {
            fr: 'Dépliant trois volets pour un festival fictif de rap et de culture urbaine.',
            en: 'A trifold brochure for a fictional rap and urban culture festival.',
        },
        hero: { main: 'Suburban', sub: { fr: 'rap & culture urbaine', en: 'rap music & urban culture' }, video: '/img/suburban/titre-motion.mp4' },
        intro: {
            fr: 'Suburban est une organisation fictive autour du rap, de la culture urbaine et du streetwear. J\'ai créé un dépliant trois volets pour promouvoir son festival : logo en 3D, mise en page et textes.',
            en: 'Suburban is a fictional organisation about rap, urban culture and streetwear. I created a trifold brochure to promote its festival: 3D logo, layout and copywriting.',
        },
        year: 2024,
        end: '2024-01',
        period: { fr: 'Janvier 2024', en: 'January 2024' },
        role: { fr: 'Logo 3D, mise en page, rédaction', en: '3D logo, layout, copywriting' },
        status: 'school',
        skills: ['branding', 'print', 'typography'],
        tools: ['InDesign', 'Illustrator', 'Blender'],
        chapters: [
            {
                kind: 'final',
                media: [
                    '/img/suburban/exterieur-mockup-suburban.webp',
                    '/img/suburban/interieur-mockup-suburban.webp',
                    '/img/suburban/logo.webp',
                ],
            },
        ],
        cover: { image: '/img/covers/suburban.webp', video: '/img/covers/suburban.mp4', poster: '/img/covers/suburban.webp', still: '/img/suburban/exterieur-mockup-suburban.webp' },
        canvas: { width: 240, aspectRatio: 3 / 4, top: 12, left: 53 },
    },
    {
        slug: 'typographic-lexicon',
        title: 'Lexique typographique',
        description: {
            fr: 'Un petit lexique pour apprendre la typographie : vocabulaire, termes techniques et histoire des caractères.',
            en: 'A little lexicon to learn typography: vocabulary, technical terms and the history of typefaces.',
        },
        hero: { main: 'Lexique typographique', sub: { fr: 'tout savoir sur la typo', en: 'all you need to know about type' }, image: '/img/lexique-typographique/cover.webp' },
        intro: {
            fr: 'Ce lexique aide les étudiants à apprendre la typographie. Il couvre l\'essentiel du vocabulaire typographique et des termes techniques, et retrace l\'histoire des caractères.',
            en: 'This lexicon helps students learn typography. It covers the essentials of typographic vocabulary and technical terms, and traces the history of typefaces.',
        },
        year: 2023,
        end: '2023-10',
        period: { fr: 'Octobre 2023', en: 'October 2023' },
        role: { fr: 'Conception éditoriale et mise en page', en: 'Editorial design and layout' },
        status: 'school',
        skills: ['typography', 'print'],
        tools: ['InDesign'],
        chapters: [
            {
                kind: 'final',
                media: [
                    '/img/lexique-typographique/sommaire.webp',
                    '/img/lexique-typographique/lexique-typo-1.webp',
                    '/img/lexique-typographique/lexique-typo-2.webp',
                    '/img/lexique-typographique/lexique-typo-3.webp',
                    '/img/lexique-typographique/lexique-typo-4.webp',
                    '/img/lexique-typographique/lexique-typo-5.webp',
                    '/img/lexique-typographique/lexique-typo-6.webp',
                    '/img/lexique-typographique/lexique-typo-7.webp',
                    '/img/lexique-typographique/lexique-typo-8.webp',
                    '/img/lexique-typographique/lexique-typo-9.webp',
                    '/img/lexique-typographique/lexique-typo-10.webp',
                    '/img/lexique-typographique/lexique-typo-12.webp',
                    '/img/lexique-typographique/lexique-typo-15.webp',
                ],
            },
        ],
        cover: { image: '/img/lexique-typographique/cover.webp' },
        canvas: { width: 320, aspectRatio: 4 / 3, top: 81, left: 3 },
    },
];

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

export function getProject(slug: string): Project | undefined {
    return projects.find((p) => p.slug === slug);
}

/**
 * Order of the Index and of "next project" (scrolling on at the end of a project page).
 * Réglage : l'ordre choisi à la main. Un projet absent de cette liste vient après, par date
 * (le plus récent d'abord).
 */
const ORDER = [
    'la-pampa',
    'tamisee',
    'pmf-internship',
    'motion-for-muji',
    'interferences',
    'wandanlage',
    'suburban',
    'typographic-lexicon',
];

export const projectsByDate: Project[] = [...projects].sort((a, b) => {
    const rank = (p: Project) => (ORDER.includes(p.slug) ? ORDER.indexOf(p.slug) : ORDER.length);
    const date = (p: Project) => (p.end === 'ongoing' ? '9999' : p.end);
    return rank(a) - rank(b) || date(b).localeCompare(date(a));
});

/** The project that follows, by date like the Index (most recent → oldest, then loops). */
export function nextProject(slug: string): Project {
    const i = projectsByDate.findIndex((p) => p.slug === slug);
    return projectsByDate[(i + 1) % projectsByDate.length];
}

export function mediaItem(m: MediaSrc | MediaItem): MediaItem {
    return typeof m === 'string' ? { src: m } : m;
}

export function allMedia(project: Project): MediaSrc[] {
    return project.chapters.flatMap((c) => c.media.map((m) => mediaItem(m).src));
}

export function t(text: T, lang: Locale): string {
    return text[lang];
}
