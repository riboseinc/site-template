import rss from "@astrojs/rss";

const posts = Object.values(
  import.meta.glob("./blog/*.md", { eager: true }),
).sort((a, b) => new Date(b.frontmatter.date) - new Date(a.frontmatter.date));

// RSS view of the dated news collection. The NewsML-G2 wire feed remains at
// /news-data/newsml.xml (scripts/emit-newsml.mjs).
export async function GET(context) {
  return rss({
    title: "Example news",
    description: "News and updates from Example.",
    site: context.site,
    items: posts.map((post) => ({
      title: post.frontmatter.title,
      description: post.frontmatter.description,
      pubDate: new Date(post.frontmatter.date),
      link: post.url ? new URL(post.url, context.site).href : "/",
    })),
  });
}
