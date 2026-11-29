import { NextResponse, type NextRequest } from 'next/server';

// French is served at the root without a prefix: "/projects/x" is rendered by
// the internal "/fr/projects/x" route. English keeps its "/en" prefix.
// Archived versions (/archive/v1, …) are separate sites and are left untouched.

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    if (pathname === '/en' || pathname.startsWith('/en/')) return NextResponse.next();
    if (/^\/archive\/v\d+(\/|$)/.test(pathname)) return NextResponse.next();

    // "/fr/…" is never a public URL: send visitors to the clean address.
    if (pathname === '/fr' || pathname.startsWith('/fr/')) {
        const url = request.nextUrl.clone();
        url.pathname = pathname.slice(3) || '/';
        return NextResponse.redirect(url, 308);
    }

    const url = request.nextUrl.clone();
    url.pathname = pathname === '/' ? '/fr' : `/fr${pathname}`;
    return NextResponse.rewrite(url);
}

export const config = {
    // Skip Next internals and any file with an extension (images, videos, fonts, robots.txt…).
    matcher: ['/((?!_next|api|.*\\..*).*)'],
};
