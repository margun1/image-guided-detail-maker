<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## GitHub workflow
- After verifying each completed project change, commit it and push it to the connected GitHub branch.

## POWERBOARD detail page
- Sections live in src/components/powerboard/ as one component each (Header, Hero, Empathy, Solution, Differentiation, Trust, Purchase, Faq); why: spec requires independent sections.
- Keep the original full-width section layout with shared Container/Figure helpers; preserve separately requested image replacements and uncropped customer photos when restoring presentation changes.
- Images are Lovable Assets pointers in src/assets/; missing spec images are replaced by text/icon cards with a code comment marking the insert spot; why: no broken or fake images.

## Sitemap
- Derive static sitemap URLs from the router with required staticData.sitemap decisions; why: public route changes stay synchronized without manual URL lists.
- Serve the sitemap from the sitemap[.]xml server route using the published origin and omit lastmod without page-specific timestamps; why: Google receives accurate public URLs and modification data.
