# Maintenance

This site is small on purpose. The routine below keeps it correct without
turning it into a project of its own.

## Monthly (the deploy workflow already rebuilds on the 1st)

1. Open the latest scheduled deploy run; confirm it built and deployed.
2. Check Dependabot PRs: merge patch/minor updates after CI passes; read the
   release notes before a major bump.
3. Visit the site: homepage, one project page, notes index, RSS.
4. Check that `scripts/sync-github.py` still lists only public repositories
   (`repos.json` must never contain a private repo name or description).

## On every release

1. Follow `docs/RELEASING.md` (version bump, tag, GitHub Release, Zenodo DOI,
   fill the DOI back into `CITATION.cff` and `README.md`).
2. Add a `CHANGELOG.md` entry.

## When adding or renaming a project

1. Add or edit the content page in both `src/content/projects/` and
   `src/content/projects-zh/` with the same slug.
2. Keep the frontmatter fields identical apart from language-specific text.
3. Run `npm run check` (build, HTML validation, axe, link check) before pushing.

## When adding a note

1. Add it to both `notes/` and `notesZh/` if a Chinese version exists; the RSS
   feed labels each item with its language.
2. Dates are ISO `YYYY-MM-DD`; the feed sorts on them.

## Known follow-ups

- Path-based i18n (`/zh/`) would make Chinese pages indexable and enable
  `hreflang`; it doubles the routes, so it is deferred (see
  `docs/AUDIT-2026-12.md`).
- `cd-isotope` and `fe-mn-sedchem` are listed from GitHub metadata but have no
  local content pages yet.
- The share image is generated from the built homepage (`public/og.png`);
  regenerate it after a major redesign.
