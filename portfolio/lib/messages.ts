export type Locale = "en" | "fr";
export type LocalizedText = Record<Locale, string>;

export const messages = {
  about: { en: "About", fr: "À propos" },
  experience: { en: "Experience", fr: "Expérience" },
  research: { en: "Research", fr: "Recherche" },
  education: { en: "Education", fr: "Formation" },
  projects: { en: "Projects", fr: "Projets" },
  leadership: { en: "Leadership", fr: "Engagement" },
  greeting: { en: "Hello! 👋", fr: "Bonjour! 👋" },
  introduction: { en: "I'm", fr: "Je m’appelle" },
  resume: { en: "Resume", fr: "CV (PDF en anglais)" },
  email: { en: "Email", fr: "Courriel" },
  linkedIn: { en: "LinkedIn", fr: "LinkedIn" },
  gitHub: { en: "GitHub", fr: "GitHub" },
  menu: { en: "Menu", fr: "Menu" },
  openMenu: { en: "Open navigation menu", fr: "Ouvrir le menu de navigation" },
  closeMenu: {
    en: "Close navigation menu",
    fr: "Fermer le menu de navigation",
  },
  toggleTheme: { en: "Toggle theme", fr: "Changer le thème" },
  switchLanguage: { en: "Switch to French", fr: "Passer à l’anglais" },
  backToTop: { en: "Back to top", fr: "Retour en haut" },
  backToProjects: { en: "Back to projects", fr: "Retour aux projets" },
  backToResearch: { en: "Back to research", fr: "Retour à la recherche" },
  home: { en: "Home", fr: "Accueil" },
  project: { en: "Project", fr: "Projet" },
  details: { en: "Details", fr: "Détails" },
  highlights: { en: "Highlights", fr: "Points saillants" },
  projectSite: { en: "Project site", fr: "Site du projet" },
  viewOnGitHub: { en: "View on GitHub", fr: "Voir sur GitHub" },
  tryDemo: { en: "Try live demo", fr: "Essayer la démo" },
  liveDemo: { en: "Live demo", fr: "Démo en ligne" },
  repository: { en: "Repository", fr: "Dépôt de code" },
  showImage: { en: "Show image", fr: "Afficher l’image" },
  showVideo: { en: "Show video", fr: "Afficher la vidéo" },
  error: { en: "Something went wrong!", fr: "Une erreur est survenue!" },
  tryAgain: { en: "Try again", fr: "Réessayer" },
  notFound: {
    en: "This page could not be found.",
    fr: "Cette page est introuvable.",
  },
  footer: {
    en: "© 2026 Wylliam Cantin Charawi — Made with ♥ using Next.js + HeroUI & GPU-accelerated chaos.",
    fr: "© 2026 Wylliam Cantin Charawi — Réalisé avec ♥, Next.js, HeroUI et du chaos accéléré par GPU.",
  },
} satisfies Record<string, LocalizedText>;

export const mediaDescriptions = {
  preview: {
    en: (title: string) => `${title} preview`,
    fr: (title: string) => `Aperçu — ${title}`,
  },
  demoVideo: {
    en: (title: string) => `${title} demo video`,
    fr: (title: string) => `Vidéo de démonstration — ${title}`,
  },
} satisfies Record<string, Record<Locale, (title: string) => string>>;
