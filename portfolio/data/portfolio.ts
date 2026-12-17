import type {
  EducationItem,
  HeroContent,
  NavItem,
  Project,
  Role,
  SocialLink,
} from "@/types/portfolio";

import { messages } from "@/lib/messages";

export const navItems: NavItem[] = [
  { label: messages.experience, href: "#experience" },
  { label: messages.research, href: "#research" },
  { label: messages.education, href: "#education" },
  { label: messages.projects, href: "#projects" },
  { label: messages.leadership, href: "#leadership" },
];

export const hero: HeroContent = {
  name: "Wylliam Cantin Charawi",
  intro: {
    en: "Computer Vision & Graphics Research Engineer",
    fr: "Ingénieur de recherche en vision par ordinateur et en infographie",
  },
  resumeUrl: {
    en: "https://wylliamcantincharawi.dev/resume/output/research.pdf",
    fr: "https://wylliamcantincharawi.dev/resume/output/research-fr.pdf",
  },
};

export const socialLinks: SocialLink[] = [
  {
    label: messages.email,
    href: "wylliam.cantin.charawi@gmail.com",
    icon: "mail",
  },
  {
    label: messages.linkedIn,
    href: "https://www.linkedin.com/in/wylliamcc/",
    icon: "linkedin",
  },
  {
    label: messages.gitHub,
    href: "https://github.com/tiwylli",
    icon: "github",
  },
];

export const about = {
  summary: "TODO",
  skills: ["TODO"],
};

export const projects: Project[] = [
  {
    slug: "voronoify",
    title: { en: "Voronoify", fr: "Voronoify" },
    description: {
      en: "High-performance Voronoi image generator across CPU, multi-core CPU, and GPU pipelines to compare performance trade-offs.",
      fr: "Générateur d’images de Voronoï à hautes performances qui compare des chaînes de traitement sur processeur monocœur, processeur multicœur et GPU.",
    },
    tech: ["Python", "Rust", "CUDA", "C++"],
    github: "https://github.com/tiwylli/voronoify",
    demo: "https://tiwylli-voronoify.hf.space/",
    details: [
      {
        en: "Engineered multiple high-performance implementations of a Voronoi image generator, targeting CPU, multi-core CPU, and GPU architectures to analyze performance trade-offs.",
        fr: "Conception de plusieurs versions à hautes performances d’un générateur d’images de Voronoï pour comparer les compromis entre processeurs monocœurs, processeurs multicœurs et GPU.",
      },
      {
        en: "Developed a native CUDA C++ solution using the Jump Flooding Algorithm (JFA) for labeling and a custom parallel reduction kernel for color averaging, eliminating host-device transfer bottlenecks.",
        fr: "Développement d’une solution native en C++ avec CUDA qui attribue les étiquettes à l’aide du Jump Flooding Algorithm (JFA) et calcule les couleurs moyennes avec un noyau de réduction parallèle sur mesure. Cette approche élimine les goulots d’étranglement liés aux transferts entre l’hôte et le GPU.",
      },
      {
        en: "Built a memory-safe, parallel version in Rust with Rayon, providing an alternative for systems without a GPU.",
        fr: "Développement en Rust, avec Rayon, d’une version parallèle qui garantit la sûreté de la mémoire et peut fonctionner sur des systèmes sans GPU.",
      },
    ],
    image: "/voronoify.png",
  },
  {
    slug: "monte-carlo-path-tracer",
    title: {
      en: "Rendering Engine – Monte Carlo Path Tracer",
      fr: "Moteur de rendu – Tracé de chemins Monte-Carlo",
    },
    description: {
      en: "Physically based Monte Carlo renderer with MIS/NEE, principled BSDFs, hybrid analytic + SDF marching, participating media.",
      fr: "Moteur de rendu Monte-Carlo à base physique intégrant MIS et NEE, des BSDF paramétriques, une méthode hybride à intersections analytiques et à progression dans des champs de distance signée, ainsi que des milieux participants.",
    },
    tech: ["Rust", "Python", "Blender"],
    github: "https://github.com/tiwylli/PBR-Engine",
    details: [
      {
        en: "Global illumination integrators with next-event estimation + multiple importance sampling (BSDF/emitter), including a volumetric MIS path tracer for homogeneous media with Henyey–Greenstein scattering.",
        fr: "Intégrateurs d’illumination globale combinant l’estimation du prochain événement (NEE) et l’échantillonnage multiple par importance (MIS) des BSDF et des émetteurs. Le traceur volumétrique utilise le MIS pour les milieux homogènes et la fonction de phase de Henyey–Greenstein.",
      },
      {
        en: "Principled material stack: GGX microfacet with Fresnel/specular transmission, anisotropy + clearcoat, plus specialty materials (car paint, Oren–Nayar, subsurface/translucent) and analytic emitters/spotlights.",
        fr: "Modèles de matériaux à base physique : microfacettes GGX, effet Fresnel, transmission spéculaire, anisotropie et couche de vernis. Le moteur comprend aussi des matériaux spécialisés (peinture automobile, Oren–Nayar, diffusion sous la surface et translucidité), des émetteurs analytiques et des projecteurs.",
      },
      {
        en: "Hybrid scene pipeline combining meshes and raymarched SDFs (noise/fractal caves + CSG ops) with BVH acceleration, plus optional OIDN denoising using albedo/normal AOVs and batch tooling.",
        fr: "Chaîne de rendu hybride qui combine des maillages et des champs de distance signée parcourus par pas (grottes produites par bruit ou fractales et opérations CSG), avec accélération BVH. Elle offre aussi le débruitage facultatif avec OIDN à partir des passes d’albédo et de normales, ainsi que des outils de traitement par lots.",
      },
    ],
    image: "/f112.png",
    video: "/render_animation.mp4",
  },
  {
    slug: "numerical-simulation",
    title: { en: "Numerical Simulation", fr: "Simulation numérique" },
    date: { en: "Fall 2022", fr: "Automne 2022" },
    description: {
      en: "C++ linear algebra library plus a 2D mass-spring particle simulator with custom solvers and integration schemes.",
      fr: "Bibliothèque d’algèbre linéaire en C++ et simulateur 2D de particules à masses et ressorts, avec des solveurs et des schémas d’intégration développés sur mesure.",
    },
    tech: ["C++"],
    github: "",
    details: [
      {
        en: "Designed and implemented a full C++ linear algebra library with templates, operator overloading, memory management (stack vs heap), and unit testing.",
        fr: "Conception et mise en œuvre d’une bibliothèque complète d’algèbre linéaire en C++ qui utilise des gabarits, la surcharge d’opérateurs, la gestion de la mémoire sur la pile et le tas, et des tests unitaires.",
      },
      {
        en: "Developed a 2D mass-spring particle simulation engine with numerical integration (implicit Euler), stiffness/mass matrix assembly, and custom linear solvers (Gauss-Seidel, graph-colored Gauss-Seidel, Cholesky).",
        fr: "Développement d’un moteur de simulation 2D à masses et ressorts avec intégration numérique par la méthode d’Euler implicite, assemblage des matrices de raideur et de masse et solveurs linéaires sur mesure (Gauss-Seidel, Gauss-Seidel avec coloration de graphe et Cholesky).",
      },
    ],
    image: "/gti320.png",
  },
];

export const research: Project[] = [
  {
    slug: "dccvt",
    title: {
      en: "DCCVT: Differentiable Clipped Centroidal Voronoi Tessellation",
      fr: "DCCVT: Differentiable Clipped Centroidal Voronoi Tessellation",
    },
    date: { en: "2025", fr: "2025" },
    description: {
      en: "Novel framework for paving Voronoi diagrams with differentiable clipped centroids to extract high-quality meshes from implicit surfaces using Pytorch, outperforming SotA marching tetrahedra and Voronoi-based extraction methods.",
      fr: "Nouvelle méthode de pavage de diagrammes de Voronoï à l’aide de centroïdes tronqués différentiables. Elle permet d’extraire des maillages de haute qualité à partir de surfaces implicites avec PyTorch et surpasse les méthodes de référence fondées sur les tétraèdres progressifs et sur les diagrammes de Voronoï.",
    },
    tech: ["PyTorch", "Python", "Jupyter Notebook", "CUDA"],
    github: "http://wylliamcantincharawi.dev/DCCVT.github.io/",
    details: [{ en: ":)", fr: ":)" }],
    image: "/dccvt.png",
    video: "/OptimComparison.mp4",
  },
];

export const roles: Role[] = [
  {
    company: "Zebra Technologies",
    organizationImage: "zebra",
    title: {
      en: "Computer Vision Researcher",
      fr: "Chercheur en vision par ordinateur",
    },
    period: { en: "October 2025 — Present", fr: "Octobre 2025 — aujourd’hui" },
    summary: {
      en: "Researching novel computer vision and graphics techniques to enhance industrial vision systems.",
      fr: "Recherche de nouvelles techniques de vision par ordinateur et d’infographie pour améliorer les systèmes de vision industrielle.",
    },
  },
  {
    company: {
      en: "CVG Kawasaki Laboratory, Kyushu University | Multimedia Lab & LIVIA, ÉTS",
      fr: "Laboratoire CVG Kawasaki, Université de Kyushu | Laboratoire multimédia et LIVIA, ÉTS",
    },
    organizationImage: "kyushu",
    title: {
      en: "Computer Vision and Graphics Researcher",
      fr: "Chercheur en vision par ordinateur et en infographie",
    },
    period: { en: "May 2024 — Nov 2025", fr: "Mai 2024 — nov. 2025" },
    summary: {
      en: "Published Differentiable Clipped Centroidal Voronoi Tessellation (DCCVT) to extract high-quality meshes from implicit surfaces with PyTorch.",
      fr: "Publication de la méthode DCCVT (Differentiable Clipped Centroidal Voronoi Tessellation) pour extraire des maillages de haute qualité à partir de surfaces implicites avec PyTorch.",
    },
    bullets: [
      {
        en: "Published a paper at 3DV introducing Differentiable Clipped Centroidal Voronoi Tessellation (DCCVT), paving Voronoi diagrams with differentiable clipped centroids to extract high-quality meshes from implicit surfaces in PyTorch, outperforming state-of-the-art marching tetrahedra and Voronoi-based extraction methods.",
        fr: "Publication à 3DV d’un article présentant DCCVT. Cette méthode pave des diagrammes de Voronoï à l’aide de centroïdes tronqués différentiables pour extraire des maillages de haute qualité à partir de surfaces implicites avec PyTorch. Elle surpasse les méthodes de référence fondées sur les tétraèdres progressifs et sur les diagrammes de Voronoï.",
      },
    ],
  },
  {
    company: {
      en: "Zebra Technologies | Matrox Imaging Industrial Research Chair, LIVIA",
      fr: "Zebra Technologies | Chaire de recherche industrielle Matrox Imaging, LIVIA",
    },
    organizationImage: "zebra",
    title: {
      en: "Computer Vision Research Developer",
      fr: "Développeur en recherche en vision par ordinateur",
    },
    period: { en: "May 2023 — Aug 2023", fr: "Mai 2023 — août 2023" },
    summary: {
      en: "Built data and benchmarking pipelines and trained hazard label detection models to improve industrial vision accuracy.",
      fr: "Mise en place de chaînes de traitement de données et d’évaluation des performances. Entraînement de modèles de détection d’étiquettes de danger pour améliorer la précision des systèmes de vision industrielle.",
    },
    bullets: [
      {
        en: "Developed a Python pipeline to augment barcode datasets using C++ and Matrox Imaging Library, generating test files and benchmarks that cut costs by 15x.",
        fr: "Développement d’une chaîne de traitement en Python faisant appel au C++ et à Matrox Imaging Library pour enrichir des jeux de données de codes-barres et produire des fichiers de test ainsi que des bancs d’essai qui ont réduit les coûts de 15x.",
      },
      {
        en: "Captured real-world hazmat label data, built and augmented a dataset, and trained an RTMDet/YOLO model reaching 98.2% accuracy on video feeds.",
        fr: "Collecte d’images réelles d’étiquettes de matières dangereuses, constitution et augmentation d’un jeu de données, et entraînement d’un modèle RTMDet/YOLO qui a atteint un taux de bonnes prédictions de 98,2 % sur des flux vidéo.",
      },
    ],
  },
  {
    company: "Loto-Québec, Technologies Nter",
    organizationImage: "loto-quebec",
    title: { en: "Analyst Programmer", fr: "Analyste-programmeur" },
    period: { en: "Jan 2022 — Apr 2022", fr: "Janv. 2022 — avr. 2022" },
    summary: {
      en: "Improved Vue.js component performance and refreshed site typography to deliver a more responsive UX.",
      fr: "Optimisation des composants Vue.js et mise à jour de la typographie pour rendre l’interface plus réactive.",
    },
    bullets: [
      {
        en: "Developed and optimized multiple Vue.js components for a fluid and responsive UI.",
        fr: "Développement et optimisation de plusieurs composants Vue.js pour offrir une interface fluide et adaptative.",
      },
      {
        en: "Proposed a Bootstrap and CSS typography approach that improved responsiveness and consistency.",
        fr: "Proposition d’une approche typographique avec Bootstrap et CSS pour améliorer l’adaptation aux différentes tailles d’écran et la cohérence visuelle.",
      },
      {
        en: "Implemented Agile practice improvements, introducing story points for clearer planning.",
        fr: "Amélioration des pratiques agiles par l’introduction de points d’effort pour faciliter la planification.",
      },
    ],
  },
  {
    company: {
      en: "Vokeso - Gold Microsoft Partner",
      fr: "Vokeso – Partenaire Microsoft Gold",
    },
    organizationImage: "vokeso",
    title: { en: "Junior Developer", fr: "Développeur junior" },
    period: { en: "May 2021 — Aug 2021", fr: "Mai 2021 — août 2021" },
    summary: {
      en: "Delivered Business Central extensions and web experiences while containerizing services for cleaner deployments.",
      fr: "Livraison d’extensions Business Central et d’interfaces Web, et mise en conteneurs de services pour simplifier les déploiements.",
    },
    bullets: [
      {
        en: "Developed and customized Microsoft Dynamics 365 Business Central extensions and reports.",
        fr: "Développement et personnalisation d’extensions et de rapports pour Microsoft Dynamics 365 Business Central.",
      },
      {
        en: "Built a website using HTML, CSS, React.js, PHP, Postman API, and MSSQL.",
        fr: "Création d’un site Web à l’aide de HTML, CSS, React.js, PHP, Postman et Microsoft SQL Server.",
      },
      {
        en: "Containerized databases and processes with Docker and multiple Azure VMs.",
        fr: "Mise en conteneurs de bases de données et de processus avec Docker sur plusieurs machines virtuelles Azure.",
      },
    ],
  },
];

export const leadership: Role[] = [
  {
    company: "École de Technologie Supérieure (ÉTS)",
    organizationImage: "ets",
    title: {
      en: "Technology Application Technician",
      fr: "Technicien en applications technologiques",
    },
    period: { en: "Sep 2021 — May 2024", fr: "Sept. 2021 — mai 2024" },
    summary: {
      en: "Tutored students for their mechanical, electrical, and optical physics lab activities (ING150, PHY332, PHY335).",
      fr: "Accompagnement des étudiantes et étudiants dans leurs laboratoires de physique en mécanique, en électricité et en optique (ING150, PHY332 et PHY335).",
    },
    bullets: [
      {
        en: "Tutored students for their mechanical, electrical, and optical physics lab activities (ING150, PHY332, PHY335).",
        fr: "Accompagnement des étudiantes et étudiants dans leurs laboratoires de physique en mécanique, en électricité et en optique (ING150, PHY332 et PHY335).",
      },
    ],
  },
  {
    company: {
      en: "ÉTS Student Association (AÉÉTS)",
      fr: "Association étudiante de l’ÉTS (AÉÉTS)",
    },
    organizationImage: "aeets",
    title: {
      en: "Software Engineering Representative Administrator",
      fr: "Administrateur et représentant du génie logiciel",
    },
    period: { en: "Sep 2021 — May 2024", fr: "Sept. 2021 — mai 2024" },
    summary: {
      en: "Sat on the AÉÉTS board of directors, managing a $1M budget and organizing social and technical activities for software engineering students.",
      fr: "Participation au conseil d’administration de l’AÉÉTS, gestion d’un budget de 1 million de dollars et organisation d’activités sociales et techniques pour la communauté étudiante en génie logiciel.",
    },
    bullets: [
      {
        en: "Sat on the AÉÉTS board of directors and managed a $1M budget.",
        fr: "Participation au conseil d’administration de l’AÉÉTS et gestion d’un budget de 1 million de dollars.",
      },
      {
        en: "Organized social and technical activities for software engineering students.",
        fr: "Organisation d’activités sociales et techniques pour les étudiantes et étudiants en génie logiciel.",
      },
    ],
  },
  {
    company: "274e groupe scout St-Ephrem",
    organizationImage: "saint-ephrem",
    title: { en: "Scouting Volunteer", fr: "Bénévole scout" },
    period: { en: "Sep 2007 — Jan 2023", fr: "Sept. 2007 — janv. 2023" },
    summary: {
      en: "Organized fundraisers, educational activities, and camps for kids.",
      fr: "Organisation de collectes de fonds, d’activités éducatives et de camps pour les jeunes.",
    },
    bullets: [
      {
        en: "Organized fundraisers, educational activities, and camps for kids.",
        fr: "Organisation de collectes de fonds, d’activités éducatives et de camps pour les jeunes.",
      },
    ],
  },
];

export const education: EducationItem[] = [
  {
    school: {
      en: "Multimedia Lab & ILLS | École de Technologie Supérieure (ÉTS)",
      fr: "Laboratoire multimédia et ILLS | École de Technologie Supérieure (ÉTS)",
    },
    organizationImage: "ets",
    degree: {
      en: "Doctorate of Engineering | Computer Vision & Graphics",
      fr: "Doctorat en génie | Vision par ordinateur et infographie",
    },
    period: {
      en: "Expected Graduation Dec 2028",
      fr: "Diplomation prévue en déc. 2028",
    },
    summary: {
      en: "Researching computer vision and graphics as part of a fast-track doctoral program.",
      fr: "Recherche en vision par ordinateur et en infographie dans le cadre d’un cheminement accéléré au doctorat.",
    },
  },
  {
    school: "École de Technologie Supérieure (ÉTS)",
    organizationImage: "ets",
    degree: {
      en: "Bachelor of Software Engineering",
      fr: "Baccalauréat en génie logiciel",
    },
    period: { en: "Graduated Aug 2024", fr: "Diplôme obtenu en août 2024" },
    summary: {
      en: "Software engineering degree with applied projects across vision, graphics, and systems.",
      fr: "Formation en génie logiciel avec des projets appliqués en vision par ordinateur, en infographie et en systèmes.",
    },
  },
];
