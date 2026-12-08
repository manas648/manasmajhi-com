import { MetadataRoute } from "next";
import { getAllEssayMeta } from "@/lib/essays";
import { SITE_URL } from "@/lib/utils";
import { EssayCategory } from "@/types";

const categories: EssayCategory[] = [
  "opportunity",
  "future-of-work",
  "india",
  "odisha",
  "kalahandi",
  "odia",
  "travel",
  "entrepreneurship",
  "philosophy",
  "hiring",
  "frameworks",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const essays = getAllEssayMeta();

  const staticPages: MetadataRoute.Sitemap = [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/start-here`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/writing`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/featured`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/books`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/work`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/timeline`, changeFrequency: "monthly", priority: 0.6 },
    {
      url: `${SITE_URL}/elsewhere`,
      changeFrequency: "monthly",
      priority: 0.6,
      images: [
        `${SITE_URL}/elsewhere/manas-majhi-odisha-lion.jpg`,
        `${SITE_URL}/elsewhere/manas-majhi-staircase.jpg`,
        `${SITE_URL}/elsewhere/manas-majhi-koh-phi-phi.jpg`,
        `${SITE_URL}/elsewhere/manas-majhi-odisha-temple.jpg`,
        `${SITE_URL}/elsewhere/manas-majhi-marble-elephant.jpg`,
        `${SITE_URL}/elsewhere/manas-majhi-phi-phi-sunset.jpg`,
        `${SITE_URL}/elsewhere/manas-majhi-kolsai-lake.jpg`,
        `${SITE_URL}/elsewhere/manas-majhi-kazakhstan-steppe.jpg`,
        `${SITE_URL}/elsewhere/manas-majhi-charyn-valley.jpg`,
        `${SITE_URL}/elsewhere/manas-majhi-shymbulak.jpg`,
        `${SITE_URL}/elsewhere/manas-majhi-charyn-canyon.jpg`,
        `${SITE_URL}/elsewhere/manas-majhi-almaty-cafe.jpg`,
        `${SITE_URL}/elsewhere/manas-majhi-medeu-arena.jpg`,
        `${SITE_URL}/elsewhere/manas-majhi-almaty-tv-tower.jpg`,
        `${SITE_URL}/elsewhere/manas-majhi-goa.jpg`,
        `${SITE_URL}/elsewhere/manas-majhi-startup-event.jpg`,
        `${SITE_URL}/elsewhere/manas-majhi-whiteboard.jpg`,
        `${SITE_URL}/elsewhere/manas-majhi-thailand-ferry.jpg`,
        `${SITE_URL}/elsewhere/manas-majhi-punjab-festival.jpg`,
        `${SITE_URL}/elsewhere/manas-majhi-kaindy-lake-flag.jpg`,
        `${SITE_URL}/elsewhere/manas-majhi-beatles-almaty.jpg`,
        `${SITE_URL}/elsewhere/manas-majhi-jaypee-greens-golf.jpg`,
        `${SITE_URL}/elsewhere/manas-majhi-langkawi-eagle.jpg`,
        `${SITE_URL}/elsewhere/manas-majhi-india-road-trip.jpg`,
        `${SITE_URL}/elsewhere/manas-majhi-tulips.jpg`,
        `${SITE_URL}/elsewhere/manas-majhi-goa-coast.jpg`,
      ],
    },
    { url: `${SITE_URL}/recognition`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/library`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/all`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/work-with-me`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/whitepaper`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/the-map`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/now`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/always-learning`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/beyond-work`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/editorial-standards`, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE_URL}/lexicon`, changeFrequency: "monthly", priority: 0.8 },
    ...categories.map((cat) => ({
      url: `${SITE_URL}/${cat}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];

  const essayPages: MetadataRoute.Sitemap = essays.map((essay) => ({
    url: `${SITE_URL}/${essay.category}/${essay.slug}`,
    lastModified: new Date(essay.dateModified || essay.date),
    changeFrequency: "monthly" as const,
    priority: essay.featured ? 0.9 : 0.7,
    // Image URLs are managed in /image-sitemap.xml.
  }));

  return [...staticPages, ...essayPages];
}
