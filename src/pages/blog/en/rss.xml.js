import { blogFeed } from "../../../lib/blogFeed";

export const GET = (context) => blogFeed(context, "en");
