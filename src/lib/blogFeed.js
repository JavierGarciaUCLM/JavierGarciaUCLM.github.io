import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { SITE_TITLE, SITE_DESCRIPTION } from "../config";
import createSlug from "./createSlug";

// El idioma se saca de la carpeta (blog/en o blog/es), no del id:
// cuando un post define `slug`, ese slug pasa a ser su id y pierde el prefijo "en/".
const isEnglish = (post) =>
  post.filePath?.replace(/\\/g, "/").includes("/content/blog/en/") ?? false;

export async function blogFeed(context, lang) {
  const posts = (await getCollection("blog", (post) => isEnglish(post) === (lang === "en")))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

  return rss({
    title: `${SITE_TITLE} · Blog (${lang.toUpperCase()})`,
    description: SITE_DESCRIPTION,
    site: context.site,
    customData: `<language>${lang}</language>`,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      categories: post.data.tags,
      // Misma URL que usa el resto de la web (respeta el `slug` personalizado).
      link: `/blog/${createSlug(post.data.title, post.id, post.data.slug)}/`,
    })),
  });
}
