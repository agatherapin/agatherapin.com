// Generated from the private Bibliothèque graphique artifact (notes left out on purpose).
// To refresh: ask Claude to « mettre à jour la bibliothèque du site ».

export type BiblioKind = 'inspiration' | 'source' | 'artist' | 'type' | 'color' | 'tool' | 'read';

export interface BiblioItem {
    id: string;
    name: string;
    url: string;
    kind: BiblioKind;
    cats: string[];
    keywords: string[];
    love: boolean;
    image: string | null;
}

export const biblioItems: BiblioItem[] = [
    {
        "id": "rauno",
        "name": "Rauno Freiberg",
        "url": "https://rauno.me",
        "kind": "inspiration",
        "cats": [
            "Craft UI",
            "Interaction",
            "Portfolio"
        ],
        "keywords": [
            "micro-interactions",
            "détails",
            "senior"
        ],
        "love": true,
        "image": "/img/bibliotheque/rauno.webp"
    },
    {
        "id": "devouringdetails",
        "name": "Devouring Details",
        "url": "https://devouringdetails.com",
        "kind": "inspiration",
        "cats": [
            "Craft UI",
            "Interaction"
        ],
        "keywords": [
            "composants",
            "rauno",
            "détails"
        ],
        "love": true,
        "image": "/img/bibliotheque/devouringdetails.webp"
    },
    {
        "id": "landonorris",
        "name": "Lando Norris",
        "url": "https://landonorris.com",
        "kind": "inspiration",
        "cats": [
            "3D / WebGL",
            "Interaction",
            "Couleur"
        ],
        "keywords": [
            "OFF+BRAND",
            "site of the year",
            "fun"
        ],
        "love": true,
        "image": "/img/bibliotheque/landonorris.webp"
    },
    {
        "id": "messenger",
        "name": "Messenger",
        "url": "https://messenger.abeto.co",
        "kind": "inspiration",
        "cats": [
            "3D / WebGL",
            "Exploration"
        ],
        "keywords": [
            "abeto",
            "petit monde 3D",
            "jeu"
        ],
        "love": true,
        "image": "/img/bibliotheque/messenger.webp"
    },
    {
        "id": "ballet-de-marseille",
        "name": "Ballet de Marseille",
        "url": "https://www.ballet-de-marseille.com",
        "kind": "inspiration",
        "cats": [
            "Typo",
            "Minimal"
        ],
        "keywords": [
            "sans serif bold",
            "ultra minimaliste",
            "moderne"
        ],
        "love": true,
        "image": "/img/bibliotheque/ballet-de-marseille.webp"
    },
    {
        "id": "rejouice",
        "name": "Rejouice",
        "url": "https://www.rejouice.com",
        "kind": "inspiration",
        "cats": [
            "Scrollytelling",
            "Interaction",
            "Minimal"
        ],
        "keywords": [
            "sticky",
            "élégant",
            "parcours fluide"
        ],
        "love": true,
        "image": "/img/bibliotheque/rejouice.webp"
    },
    {
        "id": "coffeefoundation",
        "name": "Coffee Foundation",
        "url": "https://www.coffeefoundation.com",
        "kind": "inspiration",
        "cats": [
            "Exploration",
            "Couleur",
            "Interaction"
        ],
        "keywords": [
            "vibrant",
            "dynamique",
            "envie de fouiller"
        ],
        "love": true,
        "image": "/img/bibliotheque/coffeefoundation.webp"
    },
    {
        "id": "digitalpanda",
        "name": "Digital Panda",
        "url": "https://www.digitalpanda.com",
        "kind": "inspiration",
        "cats": [
            "Scrollytelling"
        ],
        "keywords": [
            "guidé",
            "histoire",
            "lecture"
        ],
        "love": true,
        "image": "/img/bibliotheque/digitalpanda.webp"
    },
    {
        "id": "jobyaviation",
        "name": "Joby Aviation",
        "url": "https://www.jobyaviation.com",
        "kind": "inspiration",
        "cats": [
            "Scrollytelling",
            "Produit"
        ],
        "keywords": [
            "guidé",
            "produit",
            "scroll"
        ],
        "love": true,
        "image": "/img/bibliotheque/jobyaviation.webp"
    },
    {
        "id": "bychudy",
        "name": "By Chudy",
        "url": "https://www.bychudy.com",
        "kind": "inspiration",
        "cats": [
            "Interface OS",
            "Portfolio",
            "Exploration"
        ],
        "keywords": [
            "interface d'ordi",
            "mémorable",
            "original"
        ],
        "love": true,
        "image": "/img/bibliotheque/bychudy.webp"
    },
    {
        "id": "poolsuite",
        "name": "Poolsuite",
        "url": "https://poolsuite.net",
        "kind": "inspiration",
        "cats": [
            "Interface OS",
            "Interaction",
            "Exploration"
        ],
        "keywords": [
            "fenêtres déplaçables",
            "rétro",
            "musique",
            "superposition"
        ],
        "love": false,
        "image": "/img/bibliotheque/poolsuite.webp"
    },
    {
        "id": "tamber",
        "name": "Tamber",
        "url": "https://tamber.music",
        "kind": "inspiration",
        "cats": [
            "Couleur",
            "Typo"
        ],
        "keywords": [
            "bold",
            "flashy",
            "typo assumée"
        ],
        "love": false,
        "image": "/img/bibliotheque/tamber.webp"
    },
    {
        "id": "jaygiraldo",
        "name": "Jay Giraldo",
        "url": "https://jaygiraldo.com",
        "kind": "inspiration",
        "cats": [
            "Portfolio",
            "Typo",
            "Scrollytelling"
        ],
        "keywords": [
            "parallaxe",
            "bold type",
            "images au scroll"
        ],
        "love": false,
        "image": "/img/bibliotheque/jaygiraldo.webp"
    },
    {
        "id": "valientebrands",
        "name": "Valiente",
        "url": "https://valientebrands.com",
        "kind": "inspiration",
        "cats": [
            "Typo",
            "Minimal"
        ],
        "keywords": [
            "typo cinétique",
            "composition"
        ],
        "love": false,
        "image": "/img/bibliotheque/valientebrands.webp"
    },
    {
        "id": "souajoana",
        "name": "Soua Joana",
        "url": "https://souajoana.com",
        "kind": "inspiration",
        "cats": [
            "Portfolio",
            "Minimal"
        ],
        "keywords": [
            "curseur crayon",
            "lisible",
            "clair"
        ],
        "love": false,
        "image": "/img/bibliotheque/souajoana.webp"
    },
    {
        "id": "pinza",
        "name": "Pinza",
        "url": "https://pinza.com",
        "kind": "inspiration",
        "cats": [
            "Produit",
            "Interaction"
        ],
        "keywords": [
            "marketing",
            "sert le produit"
        ],
        "love": false,
        "image": "/img/bibliotheque/pinza.webp"
    },
    {
        "id": "narrow",
        "name": "Narrow",
        "url": "https://narrow.ch",
        "kind": "inspiration",
        "cats": [
            "Minimal",
            "Produit"
        ],
        "keywords": [
            "ultra minimaliste",
            "mise en avant produit"
        ],
        "love": false,
        "image": "/img/bibliotheque/narrow.webp"
    },
    {
        "id": "stabondar",
        "name": "Stabondar",
        "url": "https://www.stabondar.com",
        "kind": "inspiration",
        "cats": [
            "Interaction",
            "Couleur",
            "3D / WebGL"
        ],
        "keywords": [
            "rubik's cube au scroll",
            "palette bold",
            "overwhelming"
        ],
        "love": false,
        "image": null
    },
    {
        "id": "readymag-u3360856796",
        "name": "Readymag (sélection)",
        "url": "https://readymag.website/u3360856796/4541073/",
        "kind": "inspiration",
        "cats": [
            "Minimal",
            "Portfolio"
        ],
        "keywords": [
            "mise en avant des images"
        ],
        "love": false,
        "image": "/img/bibliotheque/readymag-u3360856796.webp"
    },
    {
        "id": "plus-ex",
        "name": "Plus X",
        "url": "https://www.plus-ex.com/experience",
        "kind": "inspiration",
        "cats": [
            "Portfolio",
            "Typo",
            "Minimal"
        ],
        "keywords": [
            "index",
            "gros texte",
            "anim smooth"
        ],
        "love": false,
        "image": null
    },
    {
        "id": "aupalevodka",
        "name": "Aupale Vodka",
        "url": "https://www.aupalevodka.com/en/",
        "kind": "inspiration",
        "cats": [
            "Produit",
            "Typo",
            "Scrollytelling"
        ],
        "keywords": [
            "mouvements de scroll",
            "surprenant"
        ],
        "love": false,
        "image": "/img/bibliotheque/aupalevodka.webp"
    },
    {
        "id": "zeecom",
        "name": "Zeecom",
        "url": "https://www.zeecom.fr",
        "kind": "inspiration",
        "cats": [
            "Portfolio",
            "Scrollytelling"
        ],
        "keywords": [
            "droit au but",
            "projets d'abord",
            "parcours clean"
        ],
        "love": false,
        "image": "/img/bibliotheque/zeecom.webp"
    },
    {
        "id": "epsilonmelia",
        "name": "Epsilon Melia",
        "url": "https://www.epsilonmelia.com",
        "kind": "inspiration",
        "cats": [
            "Produit",
            "Interaction"
        ],
        "keywords": [
            "interaction légère",
            "dynamisme"
        ],
        "love": false,
        "image": "/img/bibliotheque/epsilonmelia.webp"
    },
    {
        "id": "lynnandtonic",
        "name": "Lynn Fisher",
        "url": "https://lynnandtonic.com",
        "kind": "inspiration",
        "cats": [
            "Portfolio",
            "Exploration"
        ],
        "keywords": [
            "refonte annuelle",
            "archives utilisables"
        ],
        "love": false,
        "image": "/img/bibliotheque/lynnandtonic.webp"
    },
    {
        "id": "pudding",
        "name": "The Pudding",
        "url": "https://pudding.cool",
        "kind": "inspiration",
        "cats": [
            "Scrollytelling"
        ],
        "keywords": [
            "essais visuels",
            "raconter un processus"
        ],
        "love": false,
        "image": "/img/bibliotheque/pudding.webp"
    },
    {
        "id": "teenage-engineering",
        "name": "Teenage Engineering",
        "url": "https://teenage.engineering",
        "kind": "inspiration",
        "cats": [
            "Produit",
            "Interface OS"
        ],
        "keywords": [
            "dieter rams",
            "opaque",
            "pas de sound design"
        ],
        "love": false,
        "image": "/img/bibliotheque/teenage-engineering.webp"
    },
    {
        "id": "robin-noguier",
        "name": "Robin Noguier",
        "url": "https://robin-noguier.com",
        "kind": "inspiration",
        "cats": [
            "Portfolio"
        ],
        "keywords": [
            "daté",
            "2015"
        ],
        "love": false,
        "image": "/img/bibliotheque/robin-noguier.webp"
    },
    {
        "id": "federicopian",
        "name": "Federico Pian",
        "url": "https://www.federicopian.com",
        "kind": "inspiration",
        "cats": [
            "Portfolio"
        ],
        "keywords": [
            "grille masonry",
            "pinterest",
            "déjà vu"
        ],
        "love": false,
        "image": null
    },
    {
        "id": "laucampos",
        "name": "Lau Campos",
        "url": "https://laucampos.xyz",
        "kind": "inspiration",
        "cats": [
            "Interaction"
        ],
        "keywords": [
            "interaction gratuite",
            "décor"
        ],
        "love": false,
        "image": "/img/bibliotheque/laucampos.webp"
    },
    {
        "id": "tumulusdesign",
        "name": "Tumulus Design",
        "url": "https://tumulusdesign.com/",
        "kind": "inspiration",
        "cats": [
            "Portfolio",
            "Couleur",
            "3D / WebGL"
        ],
        "keywords": [
            "bleu électrique",
            "typo bold"
        ],
        "love": false,
        "image": "/img/bibliotheque/tumulusdesign.webp"
    },
    {
        "id": "ecole-paysage-charte",
        "name": "École du paysage — charte",
        "url": "https://charte-graphique.ecole-paysage.fr/",
        "kind": "inspiration",
        "cats": [
            "Branding",
            "Couleur",
            "Typo"
        ],
        "keywords": [
            "charte graphique en ligne",
            "identité visuelle"
        ],
        "love": false,
        "image": "/img/bibliotheque/ecole-paysage-charte.webp"
    },
    {
        "id": "patrickheng",
        "name": "Patrick Heng",
        "url": "https://patrickheng.com/",
        "kind": "inspiration",
        "cats": [
            "Portfolio",
            "Interaction"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/patrickheng.webp"
    },
    {
        "id": "huyml",
        "name": "Huy ML",
        "url": "https://www.huyml.co/",
        "kind": "inspiration",
        "cats": [
            "Portfolio",
            "Interaction"
        ],
        "keywords": [
            "projets en perspective"
        ],
        "love": false,
        "image": "/img/bibliotheque/huyml.webp"
    },
    {
        "id": "flayks",
        "name": "Flayks",
        "url": "https://flayks.com/",
        "kind": "inspiration",
        "cats": [
            "Portfolio",
            "Typo",
            "Couleur"
        ],
        "keywords": [
            "typo XXL",
            "direction artistique"
        ],
        "love": false,
        "image": "/img/bibliotheque/flayks.webp"
    },
    {
        "id": "ayond",
        "name": "Ayond",
        "url": "https://ayond.jp/",
        "kind": "inspiration",
        "cats": [
            "Portfolio",
            "Couleur"
        ],
        "keywords": [
            "japon",
            "graphisme coloré"
        ],
        "love": false,
        "image": "/img/bibliotheque/ayond.webp"
    },
    {
        "id": "src-awwwards",
        "name": "Awwwards",
        "url": "https://www.awwwards.com/",
        "kind": "source",
        "cats": [
            "Veille graphique",
            "Prix & palmarès"
        ],
        "keywords": [
            "web design",
            "site of the day",
            "inspi quotidienne"
        ],
        "love": true,
        "image": null
    },
    {
        "id": "src-motioncafe",
        "name": "Motion Café",
        "url": "https://www.motion-cafe.com/",
        "kind": "source",
        "cats": [
            "Veille graphique"
        ],
        "keywords": [
            "motion design"
        ],
        "love": true,
        "image": "/img/bibliotheque/src-motioncafe.webp"
    },
    {
        "id": "src-grapheine",
        "name": "Graphéine",
        "url": "https://www.grapheine.com/blog",
        "kind": "source",
        "cats": [
            "Veille graphique",
            "Branding",
            "Magazine"
        ],
        "keywords": [
            "blog",
            "identité visuelle",
            "français"
        ],
        "love": false,
        "image": "/img/bibliotheque/src-grapheine.webp"
    },
    {
        "id": "src-printmag",
        "name": "PRINT Magazine",
        "url": "https://www.printmag.com/",
        "kind": "source",
        "cats": [
            "Veille graphique",
            "Magazine"
        ],
        "keywords": [
            "magazine",
            "design graphique"
        ],
        "love": false,
        "image": null
    },
    {
        "id": "src-itsnicethat",
        "name": "It's Nice That",
        "url": "https://www.itsnicethat.com/",
        "kind": "source",
        "cats": [
            "Veille graphique",
            "Magazine"
        ],
        "keywords": [
            "blog créatif",
            "illustration",
            "graphisme"
        ],
        "love": false,
        "image": "/img/bibliotheque/src-itsnicethat.webp"
    },
    {
        "id": "src-theagents",
        "name": "The Agents Club",
        "url": "https://theagents.club/",
        "kind": "source",
        "cats": [
            "Veille graphique"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/src-theagents.webp"
    },
    {
        "id": "src-wikiart",
        "name": "WikiArt",
        "url": "https://www.wikiart.org/fr",
        "kind": "source",
        "cats": [
            "Veille graphique",
            "Art"
        ],
        "keywords": [
            "encyclopédie",
            "histoire de l'art"
        ],
        "love": false,
        "image": "/img/bibliotheque/src-wikiart.webp"
    },
    {
        "id": "src-brandingstyleguides",
        "name": "Branding Style Guides",
        "url": "https://brandingstyleguides.com/",
        "kind": "source",
        "cats": [
            "Veille graphique",
            "Branding"
        ],
        "keywords": [
            "chartes graphiques",
            "brand guidelines"
        ],
        "love": false,
        "image": "/img/bibliotheque/src-brandingstyleguides.webp"
    },
    {
        "id": "src-clubdesda",
        "name": "Le Club des Directeurs Artistiques",
        "url": "https://leclubdesda.org/",
        "kind": "source",
        "cats": [
            "Veille graphique",
            "Prix & palmarès"
        ],
        "keywords": [
            "création française",
            "palmarès"
        ],
        "love": false,
        "image": "/img/bibliotheque/src-clubdesda.webp"
    },
    {
        "id": "src-brandarchive",
        "name": "Brand Archive",
        "url": "https://brandarchive.xyz/",
        "kind": "source",
        "cats": [
            "Veille graphique",
            "Branding"
        ],
        "keywords": [
            "archive",
            "identités"
        ],
        "love": false,
        "image": "/img/bibliotheque/src-brandarchive.webp"
    },
    {
        "id": "src-dieline",
        "name": "Dieline",
        "url": "https://thedieline.com/",
        "kind": "source",
        "cats": [
            "Veille graphique",
            "Branding"
        ],
        "keywords": [
            "packaging",
            "branding"
        ],
        "love": false,
        "image": null
    },
    {
        "id": "src-pentawards",
        "name": "Pentawards",
        "url": "https://pentawards.com/directory/en/page/the-winners",
        "kind": "source",
        "cats": [
            "Veille graphique",
            "Prix & palmarès"
        ],
        "keywords": [
            "packaging",
            "lauréats"
        ],
        "love": false,
        "image": "/img/bibliotheque/src-pentawards.webp"
    },
    {
        "id": "src-readymag-blog",
        "name": "Readymag Blog",
        "url": "https://blog.readymag.com/",
        "kind": "source",
        "cats": [
            "Veille graphique",
            "Magazine"
        ],
        "keywords": [
            "web design",
            "éditorial"
        ],
        "love": false,
        "image": "/img/bibliotheque/src-readymag-blog.webp"
    },
    {
        "id": "src-mrcup",
        "name": "Mr Cup",
        "url": "https://www.mr-cup.com/blog.html",
        "kind": "source",
        "cats": [
            "Veille graphique",
            "Magazine"
        ],
        "keywords": [
            "blog",
            "inspiration",
            "création"
        ],
        "love": false,
        "image": "/img/bibliotheque/src-mrcup.webp"
    },
    {
        "id": "src-maisonfumetti",
        "name": "Maison Fumetti",
        "url": "https://www.maisonfumetti.fr/",
        "kind": "source",
        "cats": [
            "Veille graphique",
            "Art"
        ],
        "keywords": [
            "bande dessinée",
            "Nantes",
            "lieu"
        ],
        "love": false,
        "image": "/img/bibliotheque/src-maisonfumetti.webp"
    },
    {
        "id": "src-hatomic",
        "name": "Hatomic",
        "url": "https://hatomic.tv/all",
        "kind": "source",
        "cats": [
            "Veille graphique"
        ],
        "keywords": [],
        "love": false,
        "image": null
    },
    {
        "id": "src-eyeondesign",
        "name": "Eye on Design",
        "url": "https://eyeondesign.aiga.org/",
        "kind": "source",
        "cats": [
            "Veille graphique",
            "Magazine"
        ],
        "keywords": [
            "AIGA",
            "articles"
        ],
        "love": false,
        "image": "/img/bibliotheque/src-eyeondesign.webp"
    },
    {
        "id": "src-archiviograficaitaliana",
        "name": "Archivio Grafica Italiana",
        "url": "https://www.archiviograficaitaliana.com/",
        "kind": "source",
        "cats": [
            "Veille graphique",
            "Typo"
        ],
        "keywords": [
            "archive",
            "graphisme italien"
        ],
        "love": false,
        "image": "/img/bibliotheque/src-archiviograficaitaliana.webp"
    },
    {
        "id": "src-butdoesitfloat",
        "name": "but does it float",
        "url": "https://butdoesitfloat.com/img/random",
        "kind": "source",
        "cats": [
            "Veille graphique",
            "Art"
        ],
        "keywords": [
            "affiches",
            "visuels",
            "aléatoire"
        ],
        "love": false,
        "image": "/img/bibliotheque/src-butdoesitfloat.webp"
    },
    {
        "id": "src-wepresent",
        "name": "WePresent",
        "url": "https://wepresent.wetransfer.com/",
        "kind": "source",
        "cats": [
            "Veille graphique",
            "Magazine"
        ],
        "keywords": [
            "WeTransfer",
            "artistes"
        ],
        "love": false,
        "image": "/img/bibliotheque/src-wepresent.webp"
    },
    {
        "id": "src-projectparallax",
        "name": "Project Parallax",
        "url": "https://project-parallax.com/p/nature",
        "kind": "source",
        "cats": [
            "Veille graphique"
        ],
        "keywords": [
            "nature"
        ],
        "love": false,
        "image": null
    },
    {
        "id": "src-cannes-lions",
        "name": "Cannes Lions Design",
        "url": "https://www.lovethework.com/work-awards/results/cannes-lions/design",
        "kind": "source",
        "cats": [
            "Veille graphique",
            "Prix & palmarès"
        ],
        "keywords": [
            "lauréats",
            "shortlists"
        ],
        "love": false,
        "image": "/img/bibliotheque/src-cannes-lions.webp"
    },
    {
        "id": "src-brandidentity",
        "name": "the brand identity",
        "url": "https://the-brandidentity.com/",
        "kind": "source",
        "cats": [
            "Veille graphique",
            "Branding"
        ],
        "keywords": [
            "identités",
            "études de cas"
        ],
        "love": false,
        "image": "/img/bibliotheque/src-brandidentity.webp"
    },
    {
        "id": "src-artsper",
        "name": "Artsper",
        "url": "https://www.artsper.com/fr/",
        "kind": "source",
        "cats": [
            "Veille graphique",
            "Art"
        ],
        "keywords": [
            "art contemporain",
            "galerie en ligne"
        ],
        "love": false,
        "image": "/img/bibliotheque/src-artsper.webp"
    },
    {
        "id": "src-europeandesign",
        "name": "European Design Awards",
        "url": "https://europeandesign.org/",
        "kind": "source",
        "cats": [
            "Veille graphique",
            "Prix & palmarès"
        ],
        "keywords": [
            "prix européens"
        ],
        "love": false,
        "image": "/img/bibliotheque/src-europeandesign.webp"
    },
    {
        "id": "src-designmiami",
        "name": "Design Miami",
        "url": "https://designmiami.com/",
        "kind": "source",
        "cats": [
            "Veille graphique",
            "Art"
        ],
        "keywords": [
            "design de collection",
            "salon"
        ],
        "love": false,
        "image": "/img/bibliotheque/src-designmiami.webp"
    },
    {
        "id": "src-darksideoftypography",
        "name": "Dark Side of Typography",
        "url": "https://andren.tumblr.com/",
        "kind": "source",
        "cats": [
            "Veille graphique",
            "Typo"
        ],
        "keywords": [
            "tumblr",
            "typographie"
        ],
        "love": false,
        "image": null
    },
    {
        "id": "src-fuse",
        "name": "Fuse",
        "url": "https://www.fuse.kiwi/",
        "kind": "source",
        "cats": [
            "Veille graphique"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/src-fuse.webp"
    },
    {
        "id": "src-agi",
        "name": "AGI",
        "url": "https://a-g-i.org/",
        "kind": "source",
        "cats": [
            "Veille graphique"
        ],
        "keywords": [
            "Alliance Graphique Internationale",
            "graphistes"
        ],
        "love": false,
        "image": "/img/bibliotheque/src-agi.webp"
    },
    {
        "id": "src-sameenergy",
        "name": "Same Energy",
        "url": "https://same.energy/",
        "kind": "source",
        "cats": [
            "Veille graphique",
            "Art"
        ],
        "keywords": [
            "recherche visuelle",
            "images"
        ],
        "love": false,
        "image": "/img/bibliotheque/src-sameenergy.webp"
    },
    {
        "id": "art-virgileflores",
        "name": "Virgile Flores",
        "url": "https://www.virgileflores.com/",
        "kind": "artist",
        "cats": [
            "Designers"
        ],
        "keywords": [],
        "love": true,
        "image": null
    },
    {
        "id": "art-gerwinschmidt",
        "name": "Gerwin Schmidt",
        "url": "https://gerwin-schmidt.de/",
        "kind": "artist",
        "cats": [
            "Designers"
        ],
        "keywords": [],
        "love": true,
        "image": "/img/bibliotheque/art-gerwinschmidt.webp"
    },
    {
        "id": "art-ramsfoundation",
        "name": "Dieter Rams Foundation",
        "url": "https://rams-foundation.org/homepage/",
        "kind": "artist",
        "cats": [
            "Designers"
        ],
        "keywords": [
            "Dieter Rams",
            "Braun"
        ],
        "love": true,
        "image": "/img/bibliotheque/art-ramsfoundation.webp"
    },
    {
        "id": "art-naotofukasawa",
        "name": "Naoto Fukasawa",
        "url": "https://naotofukasawa.com/",
        "kind": "artist",
        "cats": [
            "Designers"
        ],
        "keywords": [
            "design produit"
        ],
        "love": true,
        "image": "/img/bibliotheque/art-naotofukasawa.webp"
    },
    {
        "id": "art-caserne",
        "name": "Caserne",
        "url": "https://fr.caserne.com/",
        "kind": "artist",
        "cats": [
            "Studios"
        ],
        "keywords": [],
        "love": true,
        "image": "/img/bibliotheque/art-caserne.webp"
    },
    {
        "id": "art-jeandeblignieres",
        "name": "Jean de Blignières",
        "url": "https://jeandeblignieres.com/",
        "kind": "artist",
        "cats": [
            "Photographes"
        ],
        "keywords": [],
        "love": true,
        "image": "/img/bibliotheque/art-jeandeblignieres.webp"
    },
    {
        "id": "art-kiblind",
        "name": "Kiblind",
        "url": "https://www.kiblind.com/",
        "kind": "artist",
        "cats": [
            "Illustrateurs",
            "Magazine"
        ],
        "keywords": [
            "magazine",
            "agence"
        ],
        "love": true,
        "image": "/img/bibliotheque/art-kiblind.webp"
    },
    {
        "id": "art-rogerexcoffon",
        "name": "Roger Excoffon",
        "url": "https://www.roger-excoffon.com/",
        "kind": "artist",
        "cats": [
            "Typographes"
        ],
        "keywords": [],
        "love": true,
        "image": "/img/bibliotheque/art-rogerexcoffon.webp"
    },
    {
        "id": "art-chenluo",
        "name": "Chen Luo",
        "url": "https://chenluodesign.net/",
        "kind": "artist",
        "cats": [
            "Designers"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/art-chenluo.webp"
    },
    {
        "id": "art-christo",
        "name": "Christo et Jeanne-Claude",
        "url": "https://christojeanneclaude.net/artworks/",
        "kind": "artist",
        "cats": [
            "Designers",
            "Art"
        ],
        "keywords": [
            "land art"
        ],
        "love": false,
        "image": "/img/bibliotheque/art-christo.webp"
    },
    {
        "id": "art-brandongrn",
        "name": "brandongrn",
        "url": "https://brandongrn.myportfolio.com/work",
        "kind": "artist",
        "cats": [
            "Designers"
        ],
        "keywords": [],
        "love": false,
        "image": null
    },
    {
        "id": "art-tezzosuzuki",
        "name": "Tezzo Suzuki",
        "url": "https://tezzosuzuki.com/",
        "kind": "artist",
        "cats": [
            "Designers"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/art-tezzosuzuki.webp"
    },
    {
        "id": "art-jaspermorrison",
        "name": "Jasper Morrison",
        "url": "https://jaspermorrison.com/",
        "kind": "artist",
        "cats": [
            "Designers"
        ],
        "keywords": [
            "design produit"
        ],
        "love": false,
        "image": "/img/bibliotheque/art-jaspermorrison.webp"
    },
    {
        "id": "art-informationcare",
        "name": "Information Care",
        "url": "https://information-care.com/",
        "kind": "artist",
        "cats": [
            "Designers"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/art-informationcare.webp"
    },
    {
        "id": "art-laverniacienfuegos",
        "name": "Lavernia & Cienfuegos",
        "url": "https://lavernia-cienfuegos.com/works/all",
        "kind": "artist",
        "cats": [
            "Studios"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/art-laverniacienfuegos.webp"
    },
    {
        "id": "art-relajaelcoco",
        "name": "Relaja el coco",
        "url": "https://www.relajaelcoco.com/",
        "kind": "artist",
        "cats": [
            "Studios"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/art-relajaelcoco.webp"
    },
    {
        "id": "art-studiodumbar",
        "name": "Studio Dumbar",
        "url": "https://studiodumbar.com/",
        "kind": "artist",
        "cats": [
            "Studios"
        ],
        "keywords": [
            "branding",
            "motion"
        ],
        "love": false,
        "image": null
    },
    {
        "id": "art-locomotive",
        "name": "Locomotive",
        "url": "https://locomotive.ca/en",
        "kind": "artist",
        "cats": [
            "Studios"
        ],
        "keywords": [
            "web",
            "Montréal"
        ],
        "love": false,
        "image": null
    },
    {
        "id": "art-yukiko",
        "name": "Y-U-K-I-K-O",
        "url": "https://y-u-k-i-k-o.com/",
        "kind": "artist",
        "cats": [
            "Studios"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/art-yukiko.webp"
    },
    {
        "id": "art-pentagram",
        "name": "Pentagram",
        "url": "https://www.pentagram.com/",
        "kind": "artist",
        "cats": [
            "Studios"
        ],
        "keywords": [
            "branding"
        ],
        "love": false,
        "image": "/img/bibliotheque/art-pentagram.webp"
    },
    {
        "id": "art-inthepool",
        "name": "In the Pool",
        "url": "https://inthepool.fr/",
        "kind": "artist",
        "cats": [
            "Studios"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/art-inthepool.webp"
    },
    {
        "id": "art-studiogruhl",
        "name": "Studio Gruhl",
        "url": "https://www.studiogruhl.com/",
        "kind": "artist",
        "cats": [
            "Studios"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/art-studiogruhl.webp"
    },
    {
        "id": "art-wwwesh",
        "name": "Wwwesh Studio",
        "url": "https://wwwesh.studio/",
        "kind": "artist",
        "cats": [
            "Studios"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/art-wwwesh.webp"
    },
    {
        "id": "art-ovvo",
        "name": "OVVO Studio",
        "url": "https://ovvo.studio/fr",
        "kind": "artist",
        "cats": [
            "Studios"
        ],
        "keywords": [],
        "love": false,
        "image": null
    },
    {
        "id": "art-vladimirvasilev",
        "name": "Vladimir Vasilev",
        "url": "https://vladimirvasilev.com/p",
        "kind": "artist",
        "cats": [
            "Photographes"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/art-vladimirvasilev.webp"
    },
    {
        "id": "art-mathijshanenkamp",
        "name": "Mathijs Hanenkamp",
        "url": "https://mathijshanenkamp.com/",
        "kind": "artist",
        "cats": [
            "Photographes"
        ],
        "keywords": [],
        "love": false,
        "image": null
    },
    {
        "id": "art-mohamedbourouissa",
        "name": "Mohamed Bourouissa",
        "url": "https://www.mohamedbourouissa.com/projects/",
        "kind": "artist",
        "cats": [
            "Photographes"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/art-mohamedbourouissa.webp"
    },
    {
        "id": "art-dugudus",
        "name": "Dugudus",
        "url": "https://www.dugudus.fr/category/affiches/",
        "kind": "artist",
        "cats": [
            "Illustrateurs"
        ],
        "keywords": [
            "affiches"
        ],
        "love": false,
        "image": "/img/bibliotheque/art-dugudus.webp"
    },
    {
        "id": "art-ollymoss",
        "name": "Olly Moss",
        "url": "https://ollymoss.com/",
        "kind": "artist",
        "cats": [
            "Illustrateurs"
        ],
        "keywords": [
            "affiches"
        ],
        "love": false,
        "image": "/img/bibliotheque/art-ollymoss.webp"
    },
    {
        "id": "art-emmanuelsimonnet",
        "name": "Emmanuel Simonnet",
        "url": "https://emmanuelsimonnet.myportfolio.com/work",
        "kind": "artist",
        "cats": [
            "Illustrateurs"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/art-emmanuelsimonnet.webp"
    },
    {
        "id": "art-agencepepite",
        "name": "Agence Pépite",
        "url": "https://agence-pepite.fr/",
        "kind": "artist",
        "cats": [
            "Illustrateurs"
        ],
        "keywords": [
            "agent d'illustrateurs"
        ],
        "love": false,
        "image": "/img/bibliotheque/art-agencepepite.webp"
    },
    {
        "id": "art-monicavelours",
        "name": "Monica Velours",
        "url": "https://www.monicavelours.fr/",
        "kind": "artist",
        "cats": [
            "Illustrateurs"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/art-monicavelours.webp"
    },
    {
        "id": "art-clarasuperduper",
        "name": "Clara Superduper",
        "url": "https://www.clarasuperduper.com/work",
        "kind": "artist",
        "cats": [
            "Illustrateurs"
        ],
        "keywords": [],
        "love": false,
        "image": null
    },
    {
        "id": "art-catagency",
        "name": "CAT Agency",
        "url": "https://catagencyinc.com/",
        "kind": "artist",
        "cats": [
            "Illustrateurs"
        ],
        "keywords": [
            "agent d'illustrateurs"
        ],
        "love": false,
        "image": "/img/bibliotheque/art-catagency.webp"
    },
    {
        "id": "art-alexisbruchon",
        "name": "Alexis Bruchon",
        "url": "https://www.alexisbruchon.com/",
        "kind": "artist",
        "cats": [
            "Illustrateurs"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/art-alexisbruchon.webp"
    },
    {
        "id": "art-jeromecomentale",
        "name": "Jérôme Comentale",
        "url": "https://www.artstation.com/jerome-comentale",
        "kind": "artist",
        "cats": [
            "Illustrateurs"
        ],
        "keywords": [
            "ArtStation"
        ],
        "love": false,
        "image": "/img/bibliotheque/art-jeromecomentale.webp"
    },
    {
        "id": "art-dylancole",
        "name": "Dylan Cole Studio",
        "url": "https://dylancolestudio.com/",
        "kind": "artist",
        "cats": [
            "Illustrateurs"
        ],
        "keywords": [
            "concept art"
        ],
        "love": false,
        "image": "/img/bibliotheque/art-dylancole.webp"
    },
    {
        "id": "art-apeloig",
        "name": "Philippe Apeloig",
        "url": "https://apeloig.com/type/affiche/",
        "kind": "artist",
        "cats": [
            "Typographes"
        ],
        "keywords": [
            "affiches typographiques"
        ],
        "love": false,
        "image": "/img/bibliotheque/art-apeloig.webp"
    },
    {
        "id": "art-bureaubrut",
        "name": "Bureau Brut",
        "url": "https://bureaubrut.com/",
        "kind": "artist",
        "cats": [
            "Typographes"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/art-bureaubrut.webp"
    },
    {
        "id": "art-lubalin100",
        "name": "Lubalin 100",
        "url": "https://lubalin100.com/day-3/",
        "kind": "artist",
        "cats": [
            "Typographes"
        ],
        "keywords": [
            "Herb Lubalin"
        ],
        "love": false,
        "image": "/img/bibliotheque/art-lubalin100.webp"
    },
    {
        "id": "art-lambao",
        "name": "Lam Bao",
        "url": "https://www.lam-bao.com/gallery-typography",
        "kind": "artist",
        "cats": [
            "Typographes"
        ],
        "keywords": [],
        "love": false,
        "image": null
    },
    {
        "id": "art-alexcreq",
        "name": "Alex Creq",
        "url": "https://alex-creq.com/work",
        "kind": "artist",
        "cats": [
            "Typographes"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/art-alexcreq.webp"
    },
    {
        "id": "art-julietteran",
        "name": "Juliette Ran",
        "url": "https://julietteran.com/index.html",
        "kind": "artist",
        "cats": [
            "Typographes"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/art-julietteran.webp"
    },
    {
        "id": "art-theoazemard",
        "name": "Théo Azémard",
        "url": "https://theoazemard.com/work.html",
        "kind": "artist",
        "cats": [
            "Typographes"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/art-theoazemard.webp"
    },
    {
        "id": "art-hervebaillargeon",
        "name": "Hervé Baillargeon",
        "url": "https://hervebaillargeon.com/",
        "kind": "artist",
        "cats": [
            "Réalisateurs"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/art-hervebaillargeon.webp"
    },
    {
        "id": "art-iconoclast",
        "name": "Iconoclast",
        "url": "https://iconoclast.tv/fr",
        "kind": "artist",
        "cats": [
            "Réalisateurs"
        ],
        "keywords": [
            "production"
        ],
        "love": false,
        "image": null
    },
    {
        "id": "art-festivalnikon",
        "name": "Festival Nikon",
        "url": "https://www.festivalnikon.fr/",
        "kind": "artist",
        "cats": [
            "Réalisateurs"
        ],
        "keywords": [
            "courts métrages"
        ],
        "love": false,
        "image": "/img/bibliotheque/art-festivalnikon.webp"
    },
    {
        "id": "art-canada",
        "name": "CANADA",
        "url": "https://www.canadacanada.com/",
        "kind": "artist",
        "cats": [
            "Réalisateurs"
        ],
        "keywords": [
            "production",
            "clips"
        ],
        "love": false,
        "image": "/img/bibliotheque/art-canada.webp"
    },
    {
        "id": "art-twentyfourseven",
        "name": "Twentyfourseven",
        "url": "https://twentyfourseven.xyz/",
        "kind": "artist",
        "cats": [
            "Réalisateurs"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/art-twentyfourseven.webp"
    },
    {
        "id": "art-eleanor",
        "name": "Eleanor",
        "url": "https://eleanor.co/",
        "kind": "artist",
        "cats": [
            "Réalisateurs"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/art-eleanor.webp"
    },
    {
        "id": "art-onepointfour",
        "name": "One Point Four",
        "url": "https://www.onepointfour.co/",
        "kind": "artist",
        "cats": [
            "Réalisateurs"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/art-onepointfour.webp"
    },
    {
        "id": "art-posterco",
        "name": "Poster Co",
        "url": "https://posterco.tv/about",
        "kind": "artist",
        "cats": [
            "Réalisateurs"
        ],
        "keywords": [
            "production"
        ],
        "love": false,
        "image": "/img/bibliotheque/art-posterco.webp"
    },
    {
        "id": "type-googlefonts",
        "name": "Google Fonts",
        "url": "https://fonts.google.com/",
        "kind": "type",
        "cats": [
            "Bibliothèques de fontes"
        ],
        "keywords": [
            "gratuit",
            "web"
        ],
        "love": true,
        "image": "/img/bibliotheque/type-googlefonts.webp"
    },
    {
        "id": "type-pangram",
        "name": "Pangram Pangram",
        "url": "https://pangrampangram.com/",
        "kind": "type",
        "cats": [
            "Fonderies"
        ],
        "keywords": [],
        "love": true,
        "image": "/img/bibliotheque/type-pangram.webp"
    },
    {
        "id": "type-calligraphr",
        "name": "Calligraphr",
        "url": "https://www.calligraphr.com/fr/",
        "kind": "type",
        "cats": [
            "Outils & apprentissage"
        ],
        "keywords": [
            "écriture manuscrite → fonte"
        ],
        "love": true,
        "image": "/img/bibliotheque/type-calligraphr.webp"
    },
    {
        "id": "type-fontsinuse",
        "name": "Fonts In Use",
        "url": "https://fontsinuse.com/",
        "kind": "type",
        "cats": [
            "Outils & apprentissage"
        ],
        "keywords": [
            "fontes en situation",
            "archive"
        ],
        "love": true,
        "image": "/img/bibliotheque/type-fontsinuse.webp"
    },
    {
        "id": "type-tdc",
        "name": "Type Directors Club",
        "url": "https://tdc.org/",
        "kind": "type",
        "cats": [
            "Outils & apprentissage"
        ],
        "keywords": [
            "prix",
            "palmarès"
        ],
        "love": true,
        "image": "/img/bibliotheque/type-tdc.webp"
    },
    {
        "id": "type-freefaces",
        "name": "Free Faces Gallery",
        "url": "https://www.freefaces.gallery/",
        "kind": "type",
        "cats": [
            "Bibliothèques de fontes"
        ],
        "keywords": [
            "gratuit",
            "sélection"
        ],
        "love": false,
        "image": "/img/bibliotheque/type-freefaces.webp"
    },
    {
        "id": "type-fontshare",
        "name": "Fontshare",
        "url": "https://www.fontshare.com/",
        "kind": "type",
        "cats": [
            "Bibliothèques de fontes"
        ],
        "keywords": [
            "gratuit",
            "Indian Type Foundry"
        ],
        "love": false,
        "image": "/img/bibliotheque/type-fontshare.webp"
    },
    {
        "id": "type-velvetyne",
        "name": "Velvetyne",
        "url": "https://velvetyne.fr/",
        "kind": "type",
        "cats": [
            "Bibliothèques de fontes"
        ],
        "keywords": [
            "libre",
            "open source"
        ],
        "love": false,
        "image": "/img/bibliotheque/type-velvetyne.webp"
    },
    {
        "id": "type-adobefonts",
        "name": "Adobe Fonts",
        "url": "https://fonts.adobe.com/",
        "kind": "type",
        "cats": [
            "Bibliothèques de fontes"
        ],
        "keywords": [
            "Creative Cloud"
        ],
        "love": false,
        "image": "/img/bibliotheque/type-adobefonts.webp"
    },
    {
        "id": "type-fontesk",
        "name": "Fontesk",
        "url": "https://fontesk.com/",
        "kind": "type",
        "cats": [
            "Bibliothèques de fontes"
        ],
        "keywords": [
            "gratuit"
        ],
        "love": false,
        "image": "/img/bibliotheque/type-fontesk.webp"
    },
    {
        "id": "type-fontlibrary",
        "name": "Font Library",
        "url": "https://fontlibrary.org/",
        "kind": "type",
        "cats": [
            "Bibliothèques de fontes"
        ],
        "keywords": [
            "libre"
        ],
        "love": false,
        "image": "/img/bibliotheque/type-fontlibrary.webp"
    },
    {
        "id": "type-fontsquirrel",
        "name": "Font Squirrel",
        "url": "https://www.fontsquirrel.com/",
        "kind": "type",
        "cats": [
            "Bibliothèques de fontes"
        ],
        "keywords": [
            "gratuit",
            "usage commercial"
        ],
        "love": false,
        "image": "/img/bibliotheque/type-fontsquirrel.webp"
    },
    {
        "id": "type-fontjoy",
        "name": "Fontjoy",
        "url": "https://fontjoy.com/",
        "kind": "type",
        "cats": [
            "Bibliothèques de fontes"
        ],
        "keywords": [
            "associations de fontes"
        ],
        "love": false,
        "image": "/img/bibliotheque/type-fontjoy.webp"
    },
    {
        "id": "type-genderfluid",
        "name": "Typothèque genderfluid",
        "url": "https://typotheque.genderfluid.space/",
        "kind": "type",
        "cats": [
            "Bibliothèques de fontes"
        ],
        "keywords": [
            "inclusif",
            "écriture non binaire"
        ],
        "love": false,
        "image": "/img/bibliotheque/type-genderfluid.webp"
    },
    {
        "id": "type-atipo",
        "name": "Atipo Foundry",
        "url": "https://www.atipofoundry.com/",
        "kind": "type",
        "cats": [
            "Bibliothèques de fontes"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/type-atipo.webp"
    },
    {
        "id": "type-tunera",
        "name": "Tunera",
        "url": "https://www.tunera.xyz/",
        "kind": "type",
        "cats": [
            "Bibliothèques de fontes"
        ],
        "keywords": [
            "libre"
        ],
        "love": false,
        "image": "/img/bibliotheque/type-tunera.webp"
    },
    {
        "id": "type-fontspace",
        "name": "FontSpace",
        "url": "https://www.fontspace.com/",
        "kind": "type",
        "cats": [
            "Bibliothèques de fontes"
        ],
        "keywords": [
            "gratuit"
        ],
        "love": false,
        "image": "/img/bibliotheque/type-fontspace.webp"
    },
    {
        "id": "type-colophon",
        "name": "Colophon Foundry",
        "url": "https://www.colophon-foundry.org/",
        "kind": "type",
        "cats": [
            "Fonderies"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/type-colophon.webp"
    },
    {
        "id": "type-ohnotype",
        "name": "Oh no Type Co.",
        "url": "https://ohnotype.co/",
        "kind": "type",
        "cats": [
            "Fonderies"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/type-ohnotype.webp"
    },
    {
        "id": "type-house",
        "name": "House Industries",
        "url": "https://housefonts.com/",
        "kind": "type",
        "cats": [
            "Fonderies"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/type-house.webp"
    },
    {
        "id": "type-swisstypefaces",
        "name": "Swiss Typefaces",
        "url": "https://www.swisstypefaces.com/",
        "kind": "type",
        "cats": [
            "Fonderies"
        ],
        "keywords": [],
        "love": false,
        "image": null
    },
    {
        "id": "type-vjtype",
        "name": "VJ Type",
        "url": "https://vj-type.com/3-typefaces",
        "kind": "type",
        "cats": [
            "Fonderies"
        ],
        "keywords": [],
        "love": false,
        "image": null
    },
    {
        "id": "type-typelab",
        "name": "Typelab",
        "url": "https://typelab.fr/",
        "kind": "type",
        "cats": [
            "Fonderies"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/type-typelab.webp"
    },
    {
        "id": "type-205tf",
        "name": "205TF",
        "url": "https://www.205.tf/",
        "kind": "type",
        "cats": [
            "Fonderies"
        ],
        "keywords": [
            "fonderie française"
        ],
        "love": false,
        "image": "/img/bibliotheque/type-205tf.webp"
    },
    {
        "id": "type-powertype",
        "name": "Power Type",
        "url": "https://power-type.com/",
        "kind": "type",
        "cats": [
            "Fonderies"
        ],
        "keywords": [],
        "love": false,
        "image": null
    },
    {
        "id": "type-intervaltype",
        "name": "Interval Type",
        "url": "https://intervaltype.com/",
        "kind": "type",
        "cats": [
            "Fonderies"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/type-intervaltype.webp"
    },
    {
        "id": "type-rsztype",
        "name": "RSZ Type",
        "url": "https://www.rsztype.com/",
        "kind": "type",
        "cats": [
            "Fonderies"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/type-rsztype.webp"
    },
    {
        "id": "type-dinamo",
        "name": "ABC Dinamo",
        "url": "https://abcdinamo.com/",
        "kind": "type",
        "cats": [
            "Fonderies"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/type-dinamo.webp"
    },
    {
        "id": "type-blazetype",
        "name": "Blaze Type",
        "url": "https://blazetype.eu/typefaces",
        "kind": "type",
        "cats": [
            "Fonderies"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/type-blazetype.webp"
    },
    {
        "id": "type-sharptype",
        "name": "Sharp Type",
        "url": "https://www.sharptype.co/",
        "kind": "type",
        "cats": [
            "Fonderies"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/type-sharptype.webp"
    },
    {
        "id": "type-poussetafonte",
        "name": "Pousse ta fonte",
        "url": "https://www.poussetafonte.com/",
        "kind": "type",
        "cats": [
            "Outils & apprentissage"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/type-poussetafonte.webp"
    },
    {
        "id": "type-hvnter",
        "name": "HVNTER",
        "url": "https://hvnter.net/",
        "kind": "type",
        "cats": [
            "Outils & apprentissage"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/type-hvnter.webp"
    },
    {
        "id": "type-typographicposters",
        "name": "Typographic Posters",
        "url": "https://www.typographicposters.com/",
        "kind": "type",
        "cats": [
            "Outils & apprentissage"
        ],
        "keywords": [
            "affiches typographiques"
        ],
        "love": false,
        "image": "/img/bibliotheque/type-typographicposters.webp"
    },
    {
        "id": "type-type01",
        "name": "Type-01",
        "url": "https://type-01.com/store/",
        "kind": "type",
        "cats": [
            "Outils & apprentissage"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/type-type01.webp"
    },
    {
        "id": "type-typotheque",
        "name": "Typotheque",
        "url": "https://www.typotheque.com/",
        "kind": "type",
        "cats": [
            "Outils & apprentissage"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/type-typotheque.webp"
    },
    {
        "id": "type-spacetype",
        "name": "Space Type Generator",
        "url": "https://spacetypegenerator.com/construct",
        "kind": "type",
        "cats": [
            "Outils & apprentissage"
        ],
        "keywords": [
            "typo générative",
            "kinetic type"
        ],
        "love": false,
        "image": "/img/bibliotheque/type-spacetype.webp"
    },
    {
        "id": "type-typecooker",
        "name": "TypeCooker",
        "url": "https://typecooker.com/?level=2",
        "kind": "type",
        "cats": [
            "Outils & apprentissage"
        ],
        "keywords": [
            "exercices de dessin de lettres"
        ],
        "love": false,
        "image": "/img/bibliotheque/type-typecooker.webp"
    },
    {
        "id": "type-monotype",
        "name": "Monotype",
        "url": "https://www.monotype.com/fr/fonts/la-biblioth%C3%A8que-monotype",
        "kind": "type",
        "cats": [
            "Outils & apprentissage"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/type-monotype.webp"
    },
    {
        "id": "type-typecritcrew",
        "name": "Type Crit Crew",
        "url": "https://typecritcrew.notion.site/Welcome-to-Type-Crit-Crew-bb7d49c632484576b5115bf30a386477",
        "kind": "type",
        "cats": [
            "Outils & apprentissage"
        ],
        "keywords": [
            "critiques de typo",
            "mentorat"
        ],
        "love": false,
        "image": "/img/bibliotheque/type-typecritcrew.webp"
    },
    {
        "id": "type-fontbrief",
        "name": "Fontbrief",
        "url": "https://www.fontbrief.com/fontbrief",
        "kind": "type",
        "cats": [
            "Outils & apprentissage"
        ],
        "keywords": [
            "brief aléatoire",
            "exercice"
        ],
        "love": false,
        "image": "/img/bibliotheque/type-fontbrief.webp"
    },
    {
        "id": "color-coolors",
        "name": "Coolors",
        "url": "https://coolors.co/",
        "kind": "color",
        "cats": [
            "Palettes & générateurs"
        ],
        "keywords": [
            "générateur de palettes"
        ],
        "love": true,
        "image": "/img/bibliotheque/color-coolors.webp"
    },
    {
        "id": "color-dopely",
        "name": "Dopely Colors",
        "url": "https://colors.dopely.top/",
        "kind": "color",
        "cats": [
            "Palettes & générateurs"
        ],
        "keywords": [],
        "love": true,
        "image": "/img/bibliotheque/color-dopely.webp"
    },
    {
        "id": "color-paletton",
        "name": "Paletton",
        "url": "https://paletton.com/",
        "kind": "color",
        "cats": [
            "Palettes & générateurs"
        ],
        "keywords": [
            "roue chromatique"
        ],
        "love": false,
        "image": "/img/bibliotheque/color-paletton.webp"
    },
    {
        "id": "color-huesnap",
        "name": "Huesnap",
        "url": "https://www.huesnap.com/",
        "kind": "color",
        "cats": [
            "Palettes & générateurs"
        ],
        "keywords": [
            "palette depuis une photo"
        ],
        "love": false,
        "image": "/img/bibliotheque/color-huesnap.webp"
    },
    {
        "id": "color-hailpixel",
        "name": "Hailpixel Color",
        "url": "https://color.hailpixel.com/",
        "kind": "color",
        "cats": [
            "Palettes & générateurs"
        ],
        "keywords": [
            "sélecteur au curseur"
        ],
        "love": false,
        "image": "/img/bibliotheque/color-hailpixel.webp"
    },
    {
        "id": "color-khroma",
        "name": "Khroma",
        "url": "https://www.khroma.co/generator",
        "kind": "color",
        "cats": [
            "Palettes & générateurs"
        ],
        "keywords": [
            "IA",
            "palettes personnalisées"
        ],
        "love": false,
        "image": "/img/bibliotheque/color-khroma.webp"
    },
    {
        "id": "color-meshgradient",
        "name": "Mesh Gradient",
        "url": "https://meshgradient.com/",
        "kind": "color",
        "cats": [
            "Dégradés"
        ],
        "keywords": [
            "mesh gradient"
        ],
        "love": false,
        "image": "/img/bibliotheque/color-meshgradient.webp"
    },
    {
        "id": "color-operaen",
        "name": "Operaen",
        "url": "https://www.operaen.no/en",
        "kind": "color",
        "cats": [
            "Inspiration couleur"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/color-operaen.webp"
    },
    {
        "id": "color-adobecolor",
        "name": "Adobe Color",
        "url": "https://color.adobe.com/fr/create/color-wheel",
        "kind": "color",
        "cats": [
            "Palettes & générateurs"
        ],
        "keywords": [
            "roue chromatique",
            "harmonies"
        ],
        "love": false,
        "image": "/img/bibliotheque/color-adobecolor.webp"
    },
    {
        "id": "color-picular",
        "name": "Picular",
        "url": "https://picular.co/",
        "kind": "color",
        "cats": [
            "Inspiration couleur"
        ],
        "keywords": [
            "couleurs d'un mot-clé"
        ],
        "love": false,
        "image": "/img/bibliotheque/color-picular.webp"
    },
    {
        "id": "color-colorbook",
        "name": "Colorbook",
        "url": "https://www.colorbook.io/",
        "kind": "color",
        "cats": [
            "Palettes & générateurs"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/color-colorbook.webp"
    },
    {
        "id": "color-randoma11y",
        "name": "Randoma11y",
        "url": "https://randoma11y.com/",
        "kind": "color",
        "cats": [
            "Accessibilité"
        ],
        "keywords": [
            "contraste",
            "paires accessibles"
        ],
        "love": false,
        "image": "/img/bibliotheque/color-randoma11y.webp"
    },
    {
        "id": "color-colormind",
        "name": "Colormind",
        "url": "https://colormind.io/",
        "kind": "color",
        "cats": [
            "Palettes & générateurs"
        ],
        "keywords": [
            "IA",
            "palettes"
        ],
        "love": false,
        "image": "/img/bibliotheque/color-colormind.webp"
    },
    {
        "id": "tool-creatoom",
        "name": "Creatoom",
        "url": "https://creatoom.com/",
        "kind": "tool",
        "cats": [
            "Mockups"
        ],
        "keywords": [],
        "love": true,
        "image": "/img/bibliotheque/tool-creatoom.webp"
    },
    {
        "id": "tool-tooooools",
        "name": "Tooooools",
        "url": "https://www.tooooools.app/",
        "kind": "tool",
        "cats": [
            "Ressources & générateurs"
        ],
        "keywords": [
            "générateurs"
        ],
        "love": true,
        "image": "/img/bibliotheque/tool-tooooools.webp"
    },
    {
        "id": "tool-bitmap",
        "name": "Bitmap — Design Family Market",
        "url": "https://bitmap.designfamilymarket.com/",
        "kind": "tool",
        "cats": [
            "Ressources & générateurs"
        ],
        "keywords": [
            "bitmap",
            "générateur"
        ],
        "love": true,
        "image": "/img/bibliotheque/tool-bitmap.webp"
    },
    {
        "id": "tool-webrief",
        "name": "Webrief",
        "url": "https://webrief.fr/briefs/",
        "kind": "tool",
        "cats": [
            "Ressources & générateurs"
        ],
        "keywords": [
            "briefs d'entraînement"
        ],
        "love": true,
        "image": "/img/bibliotheque/tool-webrief.webp"
    },
    {
        "id": "tool-eyecannndy",
        "name": "Eyecannndy",
        "url": "https://eyecannndy.com/",
        "kind": "tool",
        "cats": [
            "Images & photos"
        ],
        "keywords": [
            "techniques visuelles",
            "vidéo"
        ],
        "love": true,
        "image": "/img/bibliotheque/tool-eyecannndy.webp"
    },
    {
        "id": "tool-unsplash",
        "name": "Unsplash",
        "url": "https://unsplash.com/fr",
        "kind": "tool",
        "cats": [
            "Images & photos"
        ],
        "keywords": [
            "banque d'images",
            "gratuit"
        ],
        "love": true,
        "image": "/img/bibliotheque/tool-unsplash.webp"
    },
    {
        "id": "tool-mockupsdesign",
        "name": "Mockups Design",
        "url": "https://mockups-design.com/",
        "kind": "tool",
        "cats": [
            "Mockups"
        ],
        "keywords": [
            "gratuit"
        ],
        "love": false,
        "image": "/img/bibliotheque/tool-mockupsdesign.webp"
    },
    {
        "id": "tool-mockuptree",
        "name": "Mockup Tree",
        "url": "https://mockuptree.com/",
        "kind": "tool",
        "cats": [
            "Mockups"
        ],
        "keywords": [
            "gratuit"
        ],
        "love": false,
        "image": "/img/bibliotheque/tool-mockuptree.webp"
    },
    {
        "id": "tool-pixeden",
        "name": "Pixeden",
        "url": "https://www.pixeden.com/",
        "kind": "tool",
        "cats": [
            "Mockups"
        ],
        "keywords": [],
        "love": false,
        "image": "/img/bibliotheque/tool-pixeden.webp"
    },
    {
        "id": "tool-graphicpear",
        "name": "Graphic Pear",
        "url": "https://www.graphicpear.com/",
        "kind": "tool",
        "cats": [
            "Mockups"
        ],
        "keywords": [],
        "love": false,
        "image": null
    },
    {
        "id": "tool-lsgraphics",
        "name": "LS Graphics",
        "url": "https://www.ls.graphics/free-mockups",
        "kind": "tool",
        "cats": [
            "Mockups"
        ],
        "keywords": [
            "gratuit"
        ],
        "love": false,
        "image": "/img/bibliotheque/tool-lsgraphics.webp"
    },
    {
        "id": "tool-unblast",
        "name": "Unblast",
        "url": "https://unblast.com/",
        "kind": "tool",
        "cats": [
            "Mockups"
        ],
        "keywords": [
            "gratuit"
        ],
        "love": false,
        "image": null
    },
    {
        "id": "tool-mockupworld",
        "name": "Mockup World",
        "url": "https://www.mockupworld.co/all-mockups/",
        "kind": "tool",
        "cats": [
            "Mockups"
        ],
        "keywords": [
            "gratuit"
        ],
        "love": false,
        "image": "/img/bibliotheque/tool-mockupworld.webp"
    },
    {
        "id": "tool-pixelbuddha",
        "name": "Pixel Buddha",
        "url": "https://pixelbuddha.net/search?filter%5Btypes%5D=Freebie&filter%5Bcategories%5D=mockups&text=poster",
        "kind": "tool",
        "cats": [
            "Mockups"
        ],
        "keywords": [
            "affiches",
            "gratuit"
        ],
        "love": false,
        "image": "/img/bibliotheque/tool-pixelbuddha.webp"
    },
    {
        "id": "tool-freesound",
        "name": "Freesound",
        "url": "https://freesound.org/search/?f=category%3A%22Sound+effects%22",
        "kind": "tool",
        "cats": [
            "Son"
        ],
        "keywords": [
            "effets sonores",
            "gratuit"
        ],
        "love": false,
        "image": "/img/bibliotheque/tool-freesound.webp"
    },
    {
        "id": "tool-splice",
        "name": "Splice",
        "url": "https://splice.com/sounds/genres/cinematic/samples",
        "kind": "tool",
        "cats": [
            "Son"
        ],
        "keywords": [
            "samples",
            "cinématique"
        ],
        "love": false,
        "image": null
    },
    {
        "id": "tool-fadr",
        "name": "Fadr",
        "url": "https://fadr.com/",
        "kind": "tool",
        "cats": [
            "Son"
        ],
        "keywords": [
            "séparation de pistes"
        ],
        "love": false,
        "image": "/img/bibliotheque/tool-fadr.webp"
    },
    {
        "id": "tool-td-learn",
        "name": "TouchDesigner — Learn",
        "url": "https://derivative.ca/UserGuide/Learn_TouchDesigner",
        "kind": "tool",
        "cats": [
            "3D & TouchDesigner"
        ],
        "keywords": [
            "apprendre",
            "documentation"
        ],
        "love": false,
        "image": "/img/bibliotheque/tool-td-learn.webp"
    },
    {
        "id": "tool-td-tutorials",
        "name": "TouchDesigner — Tutoriels",
        "url": "https://derivative.ca/UserGuide/Tutorials",
        "kind": "tool",
        "cats": [
            "3D & TouchDesigner"
        ],
        "keywords": [
            "tutoriels"
        ],
        "love": false,
        "image": "/img/bibliotheque/tool-td-tutorials.webp"
    },
    {
        "id": "tool-td-fundamentals",
        "name": "TouchDesigner — 100 Fundamentals",
        "url": "https://learn.derivative.ca/courses/100-fundamentals/",
        "kind": "tool",
        "cats": [
            "3D & TouchDesigner"
        ],
        "keywords": [
            "cours",
            "bases"
        ],
        "love": false,
        "image": "/img/bibliotheque/tool-td-fundamentals.webp"
    },
    {
        "id": "tool-supersplat",
        "name": "SuperSplat",
        "url": "https://superspl.at/",
        "kind": "tool",
        "cats": [
            "3D & TouchDesigner"
        ],
        "keywords": [
            "gaussian splatting"
        ],
        "love": false,
        "image": "/img/bibliotheque/tool-supersplat.webp"
    },
    {
        "id": "tool-polyhaven",
        "name": "Poly Haven — HDRIs",
        "url": "https://polyhaven.com/hdris",
        "kind": "tool",
        "cats": [
            "3D & TouchDesigner"
        ],
        "keywords": [
            "HDRI",
            "gratuit"
        ],
        "love": false,
        "image": "/img/bibliotheque/tool-polyhaven.webp"
    },
    {
        "id": "tool-justsketchme",
        "name": "JustSketchMe",
        "url": "https://app.justsketch.me/",
        "kind": "tool",
        "cats": [
            "3D & TouchDesigner"
        ],
        "keywords": [
            "poses 3D",
            "référence de dessin"
        ],
        "love": false,
        "image": "/img/bibliotheque/tool-justsketchme.webp"
    },
    {
        "id": "tool-humananatomy",
        "name": "Human Anatomy for Artist",
        "url": "https://static.human-anatomy-for-artist.com/photos/show/id/fighting-reference-of-norbert-and-radan-25c",
        "kind": "tool",
        "cats": [
            "Ressources & générateurs"
        ],
        "keywords": [
            "références de poses"
        ],
        "love": false,
        "image": "/img/bibliotheque/tool-humananatomy.webp"
    },
    {
        "id": "tool-stitchfiddle",
        "name": "Stitch Fiddle",
        "url": "https://www.stitchfiddle.com/en",
        "kind": "tool",
        "cats": [
            "Ressources & générateurs"
        ],
        "keywords": [
            "grilles",
            "pixel"
        ],
        "love": false,
        "image": "/img/bibliotheque/tool-stitchfiddle.webp"
    },
    {
        "id": "tool-diatools",
        "name": "DIA Tools",
        "url": "https://tools.dia.tv/index.html",
        "kind": "tool",
        "cats": [
            "Ressources & générateurs"
        ],
        "keywords": [
            "générateurs"
        ],
        "love": false,
        "image": null
    },
    {
        "id": "tool-aescripts",
        "name": "aescripts",
        "url": "https://aescripts.com/",
        "kind": "tool",
        "cats": [
            "Ressources & générateurs"
        ],
        "keywords": [
            "After Effects",
            "plugins"
        ],
        "love": false,
        "image": null
    },
    {
        "id": "tool-appledesign",
        "name": "Apple Design Resources",
        "url": "https://developer.apple.com/design/",
        "kind": "tool",
        "cats": [
            "Ressources & générateurs"
        ],
        "keywords": [
            "UI",
            "guidelines"
        ],
        "love": false,
        "image": "/img/bibliotheque/tool-appledesign.webp"
    },
    {
        "id": "tool-coolkit",
        "name": "Coolkit",
        "url": "https://antoinepeltier.notion.site/Coolkit-f0362f4083574dc0924c2f99626ecdb5",
        "kind": "tool",
        "cats": [
            "Ressources & générateurs"
        ],
        "keywords": [
            "boîte à outils",
            "Notion"
        ],
        "love": false,
        "image": "/img/bibliotheque/tool-coolkit.webp"
    },
    {
        "id": "tool-spirale",
        "name": "Spirale",
        "url": "https://spirale-img.vercel.app/",
        "kind": "tool",
        "cats": [
            "Ressources & générateurs"
        ],
        "keywords": [
            "générateur d'images"
        ],
        "love": false,
        "image": null
    },
    {
        "id": "tool-loeildelaphoto",
        "name": "L'Œil de la photographie",
        "url": "https://loeildelaphotographie.com/fr/",
        "kind": "tool",
        "cats": [
            "Images & photos"
        ],
        "keywords": [
            "magazine photo"
        ],
        "love": false,
        "image": "/img/bibliotheque/tool-loeildelaphoto.webp"
    },
    {
        "id": "tool-contours",
        "name": "Contours — Axis Maps",
        "url": "https://contours.axismaps.com/",
        "kind": "tool",
        "cats": [
            "Images & photos"
        ],
        "keywords": [
            "courbes de niveau",
            "cartes"
        ],
        "love": false,
        "image": "/img/bibliotheque/tool-contours.webp"
    },
    {
        "id": "tool-arcgis",
        "name": "ArcGIS Map Viewer",
        "url": "https://www.arcgis.com/apps/mapviewer/index.html?webmap=67372ff42cd145319639a99152b15bc3",
        "kind": "tool",
        "cats": [
            "Images & photos"
        ],
        "keywords": [
            "cartes"
        ],
        "love": false,
        "image": null
    },
    {
        "id": "tool-blush",
        "name": "Blush",
        "url": "https://blush.design/",
        "kind": "tool",
        "cats": [
            "Images & photos"
        ],
        "keywords": [
            "illustrations personnalisables"
        ],
        "love": false,
        "image": "/img/bibliotheque/tool-blush.webp"
    },
    {
        "id": "tool-getillustrations",
        "name": "Get Illustrations",
        "url": "https://www.getillustrations.com/",
        "kind": "tool",
        "cats": [
            "Images & photos"
        ],
        "keywords": [
            "illustrations"
        ],
        "love": false,
        "image": "/img/bibliotheque/tool-getillustrations.webp"
    },
    {
        "id": "tool-lummi",
        "name": "Lummi",
        "url": "https://www.lummi.ai/",
        "kind": "tool",
        "cats": [
            "Images & photos"
        ],
        "keywords": [
            "banque d'images"
        ],
        "love": false,
        "image": "/img/bibliotheque/tool-lummi.webp"
    },
    {
        "id": "tool-photobash",
        "name": "Photobash",
        "url": "https://www.photobash.org/",
        "kind": "tool",
        "cats": [
            "Images & photos"
        ],
        "keywords": [
            "photobashing",
            "détourages"
        ],
        "love": false,
        "image": "/img/bibliotheque/tool-photobash.webp"
    },
    {
        "id": "tool-frameset",
        "name": "Frameset",
        "url": "https://frameset.app/stills",
        "kind": "tool",
        "cats": [
            "Images & photos"
        ],
        "keywords": [
            "images de films",
            "références de cadrage"
        ],
        "love": false,
        "image": "/img/bibliotheque/tool-frameset.webp"
    },
    {
        "id": "tool-pixabay",
        "name": "Pixabay — vidéos",
        "url": "https://pixabay.com/fr/videos/search/tv%20off/?order=ec",
        "kind": "tool",
        "cats": [
            "Images & photos"
        ],
        "keywords": [
            "vidéos libres",
            "gratuit"
        ],
        "love": false,
        "image": "/img/bibliotheque/tool-pixabay.webp"
    },
    {
        "id": "tool-storytale",
        "name": "Storytale",
        "url": "https://storytale.io/browse/?isFree=true",
        "kind": "tool",
        "cats": [
            "Icônes & animations"
        ],
        "keywords": [
            "illustrations",
            "gratuit"
        ],
        "love": false,
        "image": null
    },
    {
        "id": "tool-useanimations",
        "name": "useAnimations",
        "url": "https://useanimations.com/",
        "kind": "tool",
        "cats": [
            "Icônes & animations"
        ],
        "keywords": [
            "icônes animées"
        ],
        "love": false,
        "image": "/img/bibliotheque/tool-useanimations.webp"
    },
    {
        "id": "tool-flaticon",
        "name": "Flaticon",
        "url": "https://www.flaticon.com/fr/",
        "kind": "tool",
        "cats": [
            "Icônes & animations"
        ],
        "keywords": [
            "icônes"
        ],
        "love": false,
        "image": "/img/bibliotheque/tool-flaticon.webp"
    },
    {
        "id": "tool-nounproject",
        "name": "The Noun Project",
        "url": "https://thenounproject.com/",
        "kind": "tool",
        "cats": [
            "Icônes & animations"
        ],
        "keywords": [
            "icônes"
        ],
        "love": false,
        "image": "/img/bibliotheque/tool-nounproject.webp"
    },
    {
        "id": "tool-firefly",
        "name": "Adobe Firefly",
        "url": "https://firefly.adobe.com/inspire/images",
        "kind": "tool",
        "cats": [
            "IA générative"
        ],
        "keywords": [
            "génération d'images"
        ],
        "love": false,
        "image": null
    },
    {
        "id": "tool-krea",
        "name": "Krea",
        "url": "https://www.krea.ai/home",
        "kind": "tool",
        "cats": [
            "IA générative"
        ],
        "keywords": [
            "génération d'images",
            "vidéo"
        ],
        "love": false,
        "image": "/img/bibliotheque/tool-krea.webp"
    },
    {
        "id": "tool-imagineart",
        "name": "Imagine Art",
        "url": "https://www.imagine.art/",
        "kind": "tool",
        "cats": [
            "IA générative"
        ],
        "keywords": [
            "génération d'images"
        ],
        "love": false,
        "image": "/img/bibliotheque/tool-imagineart.webp"
    },
    {
        "id": "read-rauno-interaction-design",
        "name": "Invisible Details of Interaction Design",
        "url": "https://rauno.me/craft/interaction-design",
        "kind": "read",
        "cats": [
            "Articles"
        ],
        "keywords": [
            "Rauno Freiberg",
            "interaction",
            "micro-interactions"
        ],
        "love": true,
        "image": "/img/bibliotheque/read-rauno-interaction-design.webp"
    }
];
