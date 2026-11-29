// Icon drawings, shared by the two renderings of the icon system:
//  - flat SVG line icons for the interface (components/Icon.tsx)
//  - chrome 3D objects for the expressive moments (lib/icons/chrome.ts)
// Ported from the "Icônes chrome 3D" artifact. Coordinates go from -1 to 1, y up.

export type Pt = [number, number];
export interface Stroke {
    pts: Pt[];
    closed: boolean;
    /** Corner radius used to round sharp angles (ignored when smooth). */
    round?: number;
    /** Already dense and smooth: use the points as they are. */
    smooth?: boolean;
}

const poly = (pts: Pt[], closed = false, round = 0.12): Stroke => ({ pts, closed, round });

const circle = (cx: number, cy: number, r: number, n = 96): Stroke => ({
    closed: true,
    smooth: true,
    pts: Array.from({ length: n }, (_, i) => {
        const t = (i / n) * Math.PI * 2;
        return [cx + Math.cos(t) * r, cy + Math.sin(t) * r] as Pt;
    }),
});

/** Open arc, angles in degrees (counterclockwise from +x). */
const arc = (cx: number, cy: number, r: number, from: number, to: number, n = 48): Stroke => ({
    closed: false,
    smooth: true,
    pts: Array.from({ length: n + 1 }, (_, i) => {
        const t = ((from + ((to - from) * i) / n) * Math.PI) / 180;
        return [cx + Math.cos(t) * r, cy + Math.sin(t) * r] as Pt;
    }),
});

const starPts = (n: number, ro: number, ri: number): Pt[] =>
    Array.from({ length: n * 2 }, (_, i) => {
        const r = i % 2 ? ri : ro;
        const t = Math.PI / 2 + (i * Math.PI) / n;
        return [Math.cos(t) * r, Math.sin(t) * r] as Pt;
    });

/* Rounds one corner of a dense path: drops the points closer than r to the
   corner and replaces them with a Bézier curve whose control point is the corner. */
function fillet(pts: Pt[], ci: number, r: number): Pt[] {
    const n = pts.length;
    const c = pts[ci];
    const dist = (p: Pt) => Math.hypot(p[0] - c[0], p[1] - c[1]);
    let i = ci;
    let j = ci;
    while (dist(pts[(((i - 1) % n) + n) % n]) < r) i--;
    while (dist(pts[(j + 1) % n]) < r) j++;
    const a = pts[(((i - 1) % n) + n) % n];
    const b = pts[(j + 1) % n];
    const out: Pt[] = [];
    for (let m = j + 1; m <= i - 1 + n; m++) out.push(pts[m % n]);
    for (let s = 1; s < 12; s++) {
        const t = s / 12;
        const u = 1 - t;
        out.push([u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]]);
    }
    return out;
}

const nearest = (pts: Pt[], p: Pt) =>
    pts.reduce(
        (best, q, i) => (Math.hypot(q[0] - p[0], q[1] - p[1]) < Math.hypot(pts[best][0] - p[0], pts[best][1] - p[1]) ? i : best),
        0,
    );

/* Heart: two circle arcs + two straight lines tangent to them down to the tip,
   then the top dip and the bottom tip rounded. */
function heart(): Stroke {
    const C: Pt = [-0.48, 0.3];
    const R = 0.5;
    const T: Pt = [0, -0.95];
    const D: Pt = [0, C[1] + Math.sqrt(R * R - C[0] * C[0])];
    const dx = T[0] - C[0];
    const dy = T[1] - C[1];
    const d = Math.hypot(dx, dy);
    const base = Math.atan2(dy, dx);
    const off = Math.acos(R / d);
    const cand = [base + off, base - off].map((t) => [C[0] + R * Math.cos(t), C[1] + R * Math.sin(t), t]);
    const P = cand[0][0] < cand[1][0] ? cand[0] : cand[1];
    const tD = Math.atan2(D[1] - C[1], D[0] - C[0]);
    let tP = P[2];
    while (tP <= tD) tP += Math.PI * 2;
    const left: Pt[] = [];
    const steps = Math.ceil(((tP - tD) * R) / 0.02);
    for (let i = 0; i <= steps; i++) {
        const t = tD + ((tP - tD) * i) / steps;
        left.push([C[0] + R * Math.cos(t), C[1] + R * Math.sin(t)]);
    }
    const k = Math.ceil(Math.hypot(T[0] - P[0], T[1] - P[1]) / 0.02);
    for (let i = 1; i < k; i++) left.push([P[0] + ((T[0] - P[0]) * i) / k, P[1] + ((T[1] - P[1]) * i) / k]);
    const right = left.slice(1).reverse().map(([x, y]) => [-x, y] as Pt);
    let pts = fillet([...left, T, ...right], 0, 0.16);
    pts = fillet(pts, nearest(pts, T), 0.16);
    return { pts, closed: true, smooth: true };
}

function eye(): Stroke {
    const a: Pt[] = [];
    const n = 60;
    for (let i = 0; i < n; i++) {
        const u = i / n;
        a.push([-1 + 2 * u, 0.58 * Math.sin(Math.PI * u)]);
    }
    for (let i = 0; i < n; i++) {
        const u = i / n;
        a.push([1 - 2 * u, -0.58 * Math.sin(Math.PI * u)]);
    }
    return { pts: a, closed: true, smooth: true };
}

const speakerBody = () => poly([[-0.95, 0.3], [-0.5, 0.3], [0.05, 0.75], [0.05, -0.75], [-0.5, -0.3], [-0.95, -0.3]], true, 0.1);

export const ICONS = {
    star: { label: 'Étoile', strokes: () => [poly(starPts(5, 1, 0.45), true, 0.1)] },
    burst: { label: 'Éclat', strokes: () => [poly(starPts(8, 1, 0.62), true, 0.06)] },
    close: { label: 'Fermer', strokes: () => [poly([[-0.7, 0.7], [0.7, -0.7]]), poly([[-0.7, -0.7], [0.7, 0.7]])] },
    plus: { label: 'Plus', strokes: () => [poly([[0, 0.8], [0, -0.8]]), poly([[-0.8, 0], [0.8, 0]])] },
    arrow: { label: 'Flèche', strokes: () => [poly([[-0.85, 0], [0.74, 0]]), poly([[0.25, 0.55], [0.8, 0], [0.25, -0.55]])] },
    out: { label: 'Lien externe', strokes: () => [poly([[-0.7, -0.7], [0.655, 0.655]]), poly([[-0.15, 0.7], [0.7, 0.7], [0.7, -0.15]])] },
    check: { label: 'Valider', strokes: () => [poly([[-0.75, 0], [-0.2, -0.55], [0.8, 0.6]], false, 0.1)] },
    heart: { label: 'Cœur', strokes: () => [heart()] },
    mail: {
        label: 'Mail',
        strokes: () => [poly([[-1, 0.65], [1, 0.65], [1, -0.65], [-1, -0.65]], true, 0.14), poly([[-0.85, 0.5], [0, -0.1], [0.85, 0.5]], false, 0.1)],
    },
    eye: { label: 'Voir', strokes: () => [eye(), circle(0, 0, 0.28, 64)] },
    filter: {
        label: 'Filtres',
        strokes: () => [
            poly([[-1, 0.6], [0.2, 0.6]]),
            poly([[0.6, 0.6], [1, 0.6]]),
            circle(0.4, 0.6, 0.2, 48),
            poly([[-1, -0.6], [-0.6, -0.6]]),
            poly([[-0.2, -0.6], [1, -0.6]]),
            circle(-0.4, -0.6, 0.2, 48),
        ],
    },
    menu: { label: 'Menu', strokes: () => [poly([[-0.85, 0.55], [0.85, 0.55]]), poly([[-0.85, 0], [0.85, 0]]), poly([[-0.85, -0.55], [0.85, -0.55]])] },
    // Added for the site, in the same line style.
    sound: { label: 'Son', strokes: () => [speakerBody(), arc(0.05, 0, 0.42, -48, 48), arc(0.05, 0, 0.78, -48, 48)] },
    mute: { label: 'Muet', strokes: () => [speakerBody(), poly([[0.42, 0.28], [0.95, -0.28]]), poly([[0.42, -0.28], [0.95, 0.28]])] },
    replay: {
        label: 'Rejouer',
        strokes: () => [arc(0, 0, 0.72, 120, 400, 72), poly([[-0.62, 0.98], [-0.36, 0.62], [-0.78, 0.48]], false, 0.08)],
    },
} satisfies Record<string, { label: string; strokes: () => Stroke[] }>;

export type IconName = keyof typeof ICONS;

/** Rounds the corners of a path and densifies it so a tube can follow it closely. */
export function rounded(s: Stroke): Pt[] {
    if (s.smooth) return s.pts;
    const p = s.pts;
    const n = p.length;
    const r = s.round ?? 0;
    const out: Pt[] = [];
    const C = p.map((v, i) => {
        if (!(s.closed || (i > 0 && i < n - 1)) || !r) return { a: v, b: v, c: v };
        const pr = p[(i - 1 + n) % n];
        const nx = p[(i + 1) % n];
        const li = Math.hypot(v[0] - pr[0], v[1] - pr[1]);
        const lo = Math.hypot(nx[0] - v[0], nx[1] - v[1]);
        const rr = Math.min(r, li / 2, lo / 2);
        return {
            c: v,
            a: [v[0] - ((v[0] - pr[0]) / li) * rr, v[1] - ((v[1] - pr[1]) / li) * rr] as Pt,
            b: [v[0] + ((nx[0] - v[0]) / lo) * rr, v[1] + ((nx[1] - v[1]) / lo) * rr] as Pt,
        };
    });
    let cur = C[0].b;
    out.push(cur);
    const line = (a: Pt, b: Pt) => {
        const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
        if (d < 1e-6) return;
        const k = Math.max(1, Math.ceil(d / 0.04));
        for (let i = 1; i <= k; i++) out.push([a[0] + ((b[0] - a[0]) * i) / k, a[1] + ((b[1] - a[1]) * i) / k]);
    };
    const corner = (k: number) => {
        const { a, b, c } = C[k];
        line(cur, a);
        if (a !== b) {
            for (let j = 1; j <= 8; j++) {
                const t = j / 8;
                const m = 1 - t;
                out.push([m * m * a[0] + 2 * m * t * c[0] + t * t * b[0], m * m * a[1] + 2 * m * t * c[1] + t * t * b[1]]);
            }
        }
        cur = b;
    };
    for (let k = 1; k < n; k++) corner(k);
    if (s.closed) {
        corner(0);
        out.pop();
    }
    return out;
}

/** SVG path data for an icon (y flipped for screen coordinates), viewBox "-1.3 -1.3 2.6 2.6". */
export function iconPath(name: IconName): string {
    return ICONS[name]
        .strokes()
        .map((s) => {
            const p = rounded(s);
            return 'M' + p.map((v) => `${v[0].toFixed(3)} ${(-v[1]).toFixed(3)}`).join('L') + (s.closed ? 'Z' : '');
        })
        .join('');
}

export { circle as circleStroke };
