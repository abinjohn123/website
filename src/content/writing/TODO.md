# Native writing setup TODO

When the first new post is ready to live on this site:

- Add an Astro content collection for `writing` in `src/content.config.ts`.
- Add a local route for `/writing/[slug]`.
- Decide the local post folder shape, likely `src/content/writing/<slug>/index.md`.
- Add frontmatter fields: `title`, `description`, `pubDate`, `updatedDate`, `tags`, `cover`, `coverAlt`, and `draft`.
- Add Markdown rendering styles, either custom article CSS or Tailwind Typography.
- Use local cover images for page metadata: `og:image` and `twitter:image`.
- Merge local entries with the existing Hashnode entries on `/writing`.
- Keep old Hashnode entries external unless a post is intentionally migrated.
