import rss from "@astrojs/rss";
import { getCollection } from "astro:content";

export async function GET(context) {
  const [en, zh] = await Promise.all([getCollection("notes"), getCollection("notesZh")]);
  const items = [
    ...en.map((note) => ({ note, lang: "EN" })),
    ...zh.map((note) => ({ note, lang: "ZH" })),
  ]
    .sort((a, b) => +b.note.data.date - +a.note.data.date)
    .map(({ note, lang }) => ({
      title: `[${lang}] ${note.data.title}`,
      pubDate: note.data.date,
      description: note.data.summary,
      link: `/notes/${note.id}/`,
      categories: [lang === "ZH" ? "Chinese" : "English"],
    }));
  return rss({
    title: "beici-dev · notes",
    description: "Technical notes on research software, geochemical data and verifiable computation (English and Chinese).",
    site: context.site,
    items,
  });
}
