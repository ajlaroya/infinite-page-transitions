export interface ProjectItem {
  label: string;
  status: "live" | "incoming";
}

export interface ProjectDetails {
  sectionImage: string;
  items: ProjectItem[];
}

export interface Project {
  slug: string;
  title: string;
  image: string;
  description?: string;
  details?: ProjectDetails;
}

export const projects: Project[] = [
  {
    slug: "kyoto-memoirs",
    title: "Kyoto Memoirs",
    image: "/kyoto.avif",
    description:
      "A journey through the ancient capital, capturing the timeless beauty of its temples, gardens, and traditional streets.",
    details: {
      sectionImage: "/kyoto2.avif",
      items: [
        { label: "Arashiyama Bamboo Grove", status: "live" },
        { label: "Fushimi Inari Taisha", status: "live" },
        { label: "Kinkaku-ji Golden Pavilion", status: "live" },
        { label: "Kiyomizu-dera Temple", status: "live" },
        { label: "Gion District", status: "live" },
        { label: "Philosopher's Path", status: "live" },
        { label: "Nijo Castle", status: "live" },
        { label: "Nishiki Market", status: "live" },
        { label: "Pontocho Alley", status: "live" },
        { label: "Yasaka Shrine", status: "live" },
        { label: "Kodai-ji Temple", status: "incoming" },
        { label: "Eikan-do Zenrin-ji", status: "incoming" },
        { label: "Nanzen-ji Temple", status: "incoming" },
        { label: "Ginkaku-ji Silver Pavilion", status: "incoming" },
        { label: "Maruyama Park", status: "incoming" },
      ],
    },
  },
  {
    slug: "neon-tokyo",
    title: "Neon Tokyo",
    image: "/neo.avif",
    description:
      "Immersed in the electric energy of the metropolis, exploring the vibrant nightlife and futuristic cityscapes.",
    details: {
      sectionImage: "/neo2.avif",
      items: [
        { label: "Shibuya Crossing", status: "live" },
        { label: "Shinjuku Golden Gai", status: "live" },
        { label: "Akihabara Electric Town", status: "live" },
        { label: "Tokyo Tower", status: "live" },
        { label: "Senso-ji Temple", status: "live" },
        { label: "Harajuku Takeshita Street", status: "live" },
        { label: "Odaiba Waterfront", status: "live" },
        { label: "Roppongi Hills", status: "live" },
        { label: "Tsukiji Outer Market", status: "live" },
        { label: "Meiji Jingu Shrine", status: "live" },
        { label: "Ueno Park", status: "incoming" },
        { label: "Ginza Shopping District", status: "incoming" },
        { label: "TeamLab Planets", status: "incoming" },
        { label: "Tokyo Skytree", status: "incoming" },
        { label: "Kabukicho", status: "incoming" },
      ],
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(currentSlug: string): Project | undefined {
  const currentIndex = projects.findIndex(
    (project) => project.slug === currentSlug
  );
  if (currentIndex === -1) return undefined;
  const nextIndex = (currentIndex + 1) % projects.length;
  return projects[nextIndex];
}
