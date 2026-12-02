import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";

const pages = ["index", "about", "vision-mission", "directors-message", "rankings", "departments", "computer-science", "ai-data-science", "electronics-communication", "electrical-electronics", "mechanical-engineering", "civil-engineering", "research", "research-highlights", "latest-news", "resources", "useful-links", "faculty-login", "admissions", "notices-updates", "degree-programs", "academics", "academic-calendar", "academic-divisions", "course-structure", "syllabus", "placements", "placement-statistics", "our-recruiters", "training-internships", "alumni-stories", "placement-cell", "campus-life", "contact"];

export default defineConfig({
  build: {
    rollupOptions: {
      input: Object.fromEntries(pages.map((p) => [p, fileURLToPath(new URL(`./${p}.html`, import.meta.url))])),
    },
  },
});
