import { blogFeed } from "../lib/blogFeed";

// Feed en español (el de siempre). El inglés está en /blog/en/rss.xml
export const GET = (context) => blogFeed(context, "es");
