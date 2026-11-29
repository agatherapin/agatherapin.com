import * as THREE from 'three';
import { circleStroke, ICONS, rounded, type IconName, type Stroke } from './geometry';

// Chrome 3D rendering of the icons, ported from the "Icônes chrome 3D" artifact
// with Agathe's chosen settings. Used live for the desktop cursor, and to
// pre-render the spinning sprites (public/img/chrome/).

export const CHROME = {
    thick: 0.08,
    roughness: 0.06,
    grain: 0.09,
    tint: '#d8d8d8',
    // Lighting tuned for the site's black background. The artifact preview was
    // on a light background (studio 0x343434, exposure 0.95), which made the
    // chrome read too dark on black.
    exposure: 1.05,
    studio: 0x7a7a7a,
    /** Resting pose (radians). */
    pose: { rx: -0.28, ry: 0.55 },
};

/* Chrome has no colour of its own: it reflects its surroundings.
   So we build an invisible "studio" with light strips. */
function makeEnvironment(renderer: THREE.WebGLRenderer) {
    const s = new THREE.Scene();
    s.add(new THREE.Mesh(new THREE.BoxGeometry(20, 20, 20), new THREE.MeshBasicMaterial({ color: CHROME.studio, side: THREE.BackSide })));
    const light = (w: number, h: number, x: number, y: number, z: number, rx: number, ry: number, i: number, c = 0xffffff) => {
        const m = new THREE.Mesh(
            new THREE.PlaneGeometry(w, h),
            new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide }),
        );
        m.position.set(x, y, z);
        m.rotation.set(rx, ry, 0);
        s.add(m);
    };
    light(12, 4, 0, 9, 0, Math.PI / 2, 0, 3); // top softbox
    light(1.2, 14, -8, 0, 2, 0, Math.PI / 2, 4); // left strip
    light(1.2, 14, 8, 0, -2, 0, -Math.PI / 2, 2.5); // right strip
    light(20, 20, 0, -9, 0, -Math.PI / 2, 0, 1.1, 0x9a9a9a); // grey floor
    light(7, 1.2, 0, 2.5, 9, 0, Math.PI, 3); // strip facing the camera
    const pm = new THREE.PMREMGenerator(renderer);
    const tex = pm.fromScene(s, 0.02).texture;
    pm.dispose();
    return tex;
}

function makeMaterial() {
    const grain = { value: CHROME.grain };
    const mat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(CHROME.tint),
        metalness: 1,
        roughness: CHROME.roughness,
        clearcoat: 0.4,
        clearcoatRoughness: 0.15,
    });
    // Grain: per-pixel noise added at the very end of the material shader.
    mat.onBeforeCompile = (sh) => {
        sh.uniforms.uGrain = grain;
        sh.fragmentShader =
            'uniform float uGrain;\n' +
            sh.fragmentShader.replace(
                '#include <dithering_fragment>',
                '#include <dithering_fragment>\nfloat gN = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);\ngl_FragColor.rgb += (gN - 0.5) * uGrain;',
            );
    };
    return mat;
}

function addStroke(s: Stroke, k: number, group: THREE.Group, mat: THREE.Material, thick: number) {
    const pts = rounded(s).map(([x, y]) => new THREE.Vector3(x * k, y * k, 0));
    const curve = new THREE.CatmullRomCurve3(pts, s.closed, 'centripetal');
    const segs = Math.min(1200, Math.max(64, pts.length * 3));
    group.add(new THREE.Mesh(new THREE.TubeGeometry(curve, segs, thick, 24, s.closed), mat));
    if (!s.closed) {
        // rounded ends
        for (const e of [pts[0], pts[pts.length - 1]]) {
            const cap = new THREE.Mesh(new THREE.SphereGeometry(thick, 24, 16), mat);
            cap.position.copy(e);
            group.add(cap);
        }
    }
}

export interface ChromeStage {
    renderer: THREE.WebGLRenderer;
    /** Rebuilds the object for another icon. */
    setIcon: (name: IconName, ring?: boolean) => void;
    /** Renders the current icon with the given rotation (radians). */
    render: (rx: number, ry: number) => void;
    setSize: (width: number, height: number, pixelRatio?: number) => void;
    dispose: () => void;
}

export function createChromeStage(canvas: HTMLCanvasElement, opts: { preserveDrawingBuffer?: boolean } = {}): ChromeStage {
    const renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        preserveDrawingBuffer: !!opts.preserveDrawingBuffer,
    });
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = CHROME.exposure;
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    scene.environment = makeEnvironment(renderer);
    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
    camera.position.set(0, 0, 6.4);
    const mat = makeMaterial();
    let group: THREE.Group | null = null;

    function setIcon(name: IconName, ring = false) {
        if (group) {
            scene.remove(group);
            group.traverse((o) => (o as THREE.Mesh).geometry?.dispose());
        }
        group = new THREE.Group();
        const inner = new THREE.Group();
        group.add(inner);
        const k = ring ? 0.55 : 1;
        for (const s of ICONS[name].strokes()) addStroke(s, k, inner, mat, CHROME.thick);
        if (ring) addStroke(circleStroke(0, 0, 1.12, 128), 1, inner, mat, CHROME.thick);
        inner.position.sub(new THREE.Box3().setFromObject(inner).getCenter(new THREE.Vector3()));
        scene.add(group);
    }

    return {
        renderer,
        setIcon,
        render(rx, ry) {
            if (group) group.rotation.set(rx, ry, 0);
            renderer.render(scene, camera);
        },
        setSize(width, height, pixelRatio = 1) {
            renderer.setPixelRatio(pixelRatio);
            renderer.setSize(width, height, false);
            camera.aspect = width / height;
            camera.updateProjectionMatrix();
        },
        dispose() {
            if (group) group.traverse((o) => (o as THREE.Mesh).geometry?.dispose());
            mat.dispose();
            scene.environment?.dispose();
            renderer.dispose();
        },
    };
}
