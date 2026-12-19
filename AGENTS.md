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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Scroll and entrance motion is CSS driven by a `--p` variable and classes set from `src/components/motion.tsx`; add no animation library. Why: the brand's motion rules (quarter turns, straight lines, no loops) stay in one stylesheet and the page renders complete without JavaScript or with reduced motion.
- Images and fonts are Lovable asset pointers in `src/assets`, exposed through `src/midia.ts`. Why: binaries stay out of the repository.
- Sections are declared once in the `secoes` array in `src/routes/index.tsx`; the menu, the `Rotulo` labels and every section `href` read from it. Why: menu and section numbers can never drift apart.
- Title and text sizes come only from the `.t-*` classes in `src/styles.css`; no loose `clamp()` or `text-[...]` font sizes on titles in JSX. Why: one type scale for the whole page.
- Section vertical spacing comes from the `respiro` constant and two-column section headers from `Cabecalho` (8/4) in `src/routes/index.tsx`; pinned full-screen sections are the only exception. Why: every section keeps the same rhythm and the same label → title → support → content order.
- Any count or list in the copy about projects is computed by `src/resumo-projetos.ts` from the `projetos` array, never typed by hand. Why: the text cannot go stale when a project is added.
- Page metadata (title, description, og, twitter, canonical) lives only in the `head()` of `src/routes/index.tsx`; `__root.tsx` keeps just charset, viewport, theme-color and author, and never an `og:image`. Why: the user asked for a single source of metadata.
