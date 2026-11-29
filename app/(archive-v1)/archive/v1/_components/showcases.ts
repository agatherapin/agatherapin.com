// Archive v1 — frozen copy of the 8 project pages as they were in November 2026.
// Do not edit: this is a snapshot. The live site reads data/projects.ts instead.

export interface ShowcaseV1 {
    backgroundVideo?: string;
    backgroundImage?: string;
    titleLines: string[];
    credits: string[];
    images: string[];
}

const R2 = 'https://pub-4640cb8748ff42a1bb9564c86066b471.r2.dev';

export const showcasesV1: Record<string, ShowcaseV1> = {
    interferences: {
        backgroundVideo: '/img/interferences/motion-interferences.mp4',
        titleLines: ['interférences exhibition', 'the new wave of motion design'],
        credits: [
            'exhibition about mapping and motion design',
            'branding & artistic direction: @agatherapin & @art_by_apolline',
            'title design: @art_by_apolline',
            'motion design: @agatherapin',
            'mapping: third-year students at e-artsup ',
            'date: november 2024',
            'location: La cale 2 créateurs, Nantes',
        ],
        images: [
            '/img/interferences/affiche-la-cale.webp',
            '/img/interferences/affiche-final.webp',
            `video:${R2}/interference-video-1.mp4`,
            '/img/interferences/flyer-face.webp',
            '/img/interferences/flyer-verso.webp',
            'video:/img/interferences/motion-interferences.mp4',
        ],
    },
    'la-pampa': {
        backgroundVideo: `${R2}/motion-la-pampa.mp4`,
        titleLines: ['la pampa', 'le média des scènes hors-radar'],
        credits: [
            'La Pampa is an independent media dedicated to local artists and cultural events. It was born from the desire to give visibility to emerging creatives who operate outside mainstream circuits.',
            '<br><br>The project combines editorial content, motion design and visual identity into a coherent whole. The whole project has been imagined, created, written and developped by me @agatherapin',
            '<br>featured artists: @juliedoriath, @luciepng, @kuro_222, Aiman Khalid,',
            '<a href="https://lapampamedia.vercel.app/" target="_blank" rel="noopener noreferrer">visit the website ↗</a>',
        ],
        images: [
            `video:${R2}/motion-la-pampa.mp4`,
            '/img/la_pampa/page_1.webp',
            '/img/la_pampa/page_2.webp',
            '/img/la_pampa/page_3.webp',
            '/img/la_pampa/page_4.webp',
            '/img/la_pampa/page_5.webp',
            `video:${R2}/demo_pampa.mp4`,
        ],
    },
    'motion-for-muji': {
        backgroundVideo: `${R2}/RAPIN_AGATHE_MOTION.mp4`,
        titleLines: ['Muji', 'cd wall mounted player'],
        credits: [
            'motion design video to promote one of my favorite muji product.',
            'designed by the japanese designer Naoto Fukasawa.',
            'date: december 2025',
        ],
        images: [`video:${R2}/RAPIN_AGATHE_MOTION.mp4`],
    },
    'pmf-internship': {
        backgroundImage: '/img/rare-stage/back-cover.webp',
        titleLines: ['Propulsion Music Family', "ThaHomey's independant rap label"],
        credits: [
            "I did a two-month internship in Paris as part of ThaHomey’s team.<br>We worked on the redesign of their “Rare” clothing line, <br>focusing in particular on the logo, mockups, and the brand’s overall visual identity.",
            '<br>The analysis and conclusions drawn from my internship are presented in a 60-page report on the influence of visual identity in French rap in 2025.',
            'date: january to march 2025',
        ],
        images: [
            '/img/rare-stage/front-cover.webp',
            '/img/rare-stage/rapport-front-back.webp',
            '/img/rare-stage/planche-logo-finale.webp',
            '/img/rare-stage/mockup-tee-stretch.webp',
            '/img/rare-stage/mockup-tee-outline.webp',
            '/img/rare-stage/planche-logo-test.webp',
            '/img/rare-stage/rapport-moodboard.webp',
            '/img/rare-stage/rapport-problematique.webp',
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
    suburban: {
        backgroundVideo: '/img/suburban/titre-motion.mp4',
        titleLines: ['suburban', 'rap music & urban culture'],
        credits: [
            'Suburban is the name of a fictitious music, rap, urban culture and streetwear organization. <br>Creation of a trifold brochure to promote the festival.',
            '3D logo design, editorial work & text by me',
            'date: january 2024',
        ],
        images: [
            '/img/suburban/exterieur-mockup-suburban.webp',
            '/img/suburban/interieur-mockup-suburban.webp',
            '/img/suburban/logo.webp',
        ],
    },
    tamisee: {
        backgroundVideo: '/img/tamisee/bg-video.mp4',
        titleLines: ['raised behind the scenes', 'merchandising'],
        credits: [
            'artistic direction: @agatherapin & @zero.to.death',
            'photography: @brutal.vizion & @agatherapin',
            'models: @kushinailz & @edwin.ksb',
            'merch design: @zero.to.death',
            '3D scan: @agatherapin',
            '<br/>',
            'Concert artists: 8ruki & rowjay',
            'hosted and conceived by @Tamisee__',
            'location: ferrailleur, nantes',
        ],
        images: [
            '/img/tamisee/39440031.webp',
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
    'typographic-lexicon': {
        backgroundImage: '/img/lexique-typographique/cover.webp',
        titleLines: ['typographic lexicon', 'all you need to know about type'],
        credits: [
            'glossary of essential typographic terms, concepts & history.',
            'date: october 2023',
        ],
        images: [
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
    wandanlage: {
        backgroundImage: '/img/wandanlage/cover-landing-page.webp',
        titleLines: ['wandanlage by dieter rams', 'web design tribute'],
        credits: [
            'landing page to the dieter rams wall unit for braun.',
            'concept and web design, built on Figma.',
            'date: june 2024',
        ],
        images: [
            `video:${R2}/wandalange_maquette_v1%20(1080p).mp4`,
            '/img/wandanlage/page-close-up-platine.webp',
            '/img/wandanlage/page-previsualisation.webp',
            '/img/wandanlage/page-404.webp',
            '/img/wandanlage/scroll-horizontal.webp',
            '/img/wandanlage/footer.webp',
        ],
    },
};
