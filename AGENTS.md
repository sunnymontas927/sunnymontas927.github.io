# Codex maintenance guide

Maintain Shijun Cheng’s bilingual academic website on GitHub Pages.

- Inspect the relevant data/ files and js/ rendering code before editing HTML. Follow the existing schema, ordering and language switch.
- Keep English and Chinese entries consistent. Verify author order, publication status, dates, DOI and PDF links against supplied sources. Never invent missing metadata.
- For news, check index.html, news.html and any linked story under news/. Check publications.html when a paper changes status. Preserve existing URLs, styling and analytics.
- Preview affected pages in both languages and check relative links, including assets referenced from nested pages. Report any checks that could not run.
- Review the diff, commit only requested changes and omit automated co-author trailers. Preserve Git history. After publishing, check the Pages deployment and live result.
