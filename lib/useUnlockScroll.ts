'use client';

import { useEffect } from 'react';

/**
 * The home page locks html/body (overflow hidden, fixed position) to drive its
 * drag-to-scroll canvas. Regular pages call this hook to scroll normally again;
 * the lock comes back when the page unmounts.
 */
export function useUnlockScroll() {
    useEffect(() => {
        const html = document.documentElement;
        const body = document.body;
        const previous = {
            htmlOverflow: html.style.overflow,
            htmlTouchAction: html.style.touchAction,
            bodyOverflow: body.style.overflow,
            bodyPosition: body.style.position,
            bodyWidth: body.style.width,
            bodyHeight: body.style.height,
        };

        html.style.overflow = 'auto';
        html.style.touchAction = 'auto';
        // "visible", not "auto": with html scrolling, a body set to "auto" becomes a scroll
        // box of its own that never scrolls, and position: sticky stops working inside it.
        body.style.overflow = 'visible';
        body.style.position = 'static';
        body.style.width = 'auto';
        body.style.height = 'auto';

        return () => {
            html.style.overflow = previous.htmlOverflow;
            html.style.touchAction = previous.htmlTouchAction;
            body.style.overflow = previous.bodyOverflow;
            body.style.position = previous.bodyPosition;
            body.style.width = previous.bodyWidth;
            body.style.height = previous.bodyHeight;
        };
    }, []);
}
