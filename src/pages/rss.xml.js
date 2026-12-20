import rss from "@astrojs/rss";
import { getCollection } from "astro:content";

export async function GET(context) {
  const notes = (await getCollection("notes")).sort((a, b) => +b.data.date - +a.data.date);
  return rss({
    title: "beici-dev · notes",
    description: "Technical notes on research software, geochemical data and verifiable computation.",
    site: context.site,
    items: notes.map((note) => ({
      title: note.data.title,
      pubDate: note.data.date,
      description: note.data.summary,
      link: `/notes/${note.id}/`,
    })),
  });
}
