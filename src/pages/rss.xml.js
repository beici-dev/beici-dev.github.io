import rss from "@astrojs/rss";
import { getCollection } from "astro:content";

export async function GET(context) {
  const notes = (await getCollection("notes")).sort((a, b) => +b.data.date - +a.data.date);
  return rss({
    title: "beici-dev · notes",
    description: "研究软件、地学数据与可验证计算的技术笔记。",
    site: context.site,
    items: notes.map((note) => ({
      title: note.data.title,
      pubDate: note.data.date,
      description: note.data.summary,
      link: `/notes/${note.id}/`,
    })),
  });
}
