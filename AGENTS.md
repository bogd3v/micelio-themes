# AGENTS.md

Instructions for coding agents in this repository: the official themes of Micelio, published to `ghcr.io/bogd3v/micelio-themes`. It holds themes, not an application: there is no `package.json` and no `npm run check`.

## Engineering standard and the factory

The rules shared by every Micelio repository are in [`docs/engineering-standard.md`](https://github.com/bogd3v/micelio-engineering/blob/main/docs/engineering-standard.md) of `micelio-engineering`; this repository follows them (commits, DCO, agents: sections 11 and 13) and does not carry a copy yet. Work reaches `main` through the gates of [`docs/factory.md`](https://github.com/bogd3v/micelio-engineering/blob/main/docs/factory.md) there.

## The core is the tool

Everything that checks a theme, except the tests of `test/<id>/` ("Layout"), is a script of the core, `bogd3v/micelio`, at the commit pinned in `.github/workflows/` (`7e68cba`, in full in `uses:` and `core-ref`). It is a commit of the core's `main` because no core release has theme contract 2.6; the pin moves to the tag once the next release is tagged. To work on a theme, check out that commit, set `MICELIO_THEME_DIRS` to this repository's `themes/` and run `npm run theme:check -- <id>`, `npm run theme:pack -- <id>` and `npm run theme:admit -- <step>`; the guide is `docs/themes/publishing-a-theme.md` (section 7, locally) and the `create-theme` skill of the core. Node and Docker are those of the core (`.nvmrc`, `AGENTS.md` there). In the Docker setup of the core, put a copy of this repository inside the core checkout (for example `theme-source/`) and set `MICELIO_THEME_DIRS=theme-source/themes`; an image built to run `perf` needs `PLAYWRIGHT_BROWSERS_PATH=/ms-playwright`, or the browsers are not found. Set `MICELIO_ADMISSION=true` as the admission workflows do, so that a theme of this repository wins over a core theme with the same id (from `v0.5.3`; the run prints `using <id> from <path>, not the core's`); two folders of `MICELIO_THEME_DIRS` with one id are still an error.

## Layout

- `themes/<id>/`: the theme folder, named after its `id`. Nothing outside it goes into the package.
- `__screenshots__/<id>/<mode>/<viewport>/<page>.png`: visual baselines. Never commit images rendered on a machine: render them with the core's `theme-snapshots.yml`, review them, commit them.
- `accessibility/<id>.json`: the manual record, from the checklist of the core. An agent may run it under a person's supervision; that person is named in `by` and answers for the record, and `method` names who ran which lines (the screen-reader lines are a person's). It is never copied from a run of another version.
- `test/<id>/`: tests of a theme's slots and messages (`test/bogota/`), outside the theme folder. They run inside a checkout of the core at the pin, after `npm ci` there, with this repository copied (not linked) to its `theme-source/`: `npx vitest run -c theme-source/test/bogota/vitest.config.ts`. They import from the core only `compileMessages`, beside `@nuxt/test-utils` and `vitest`, and set the core's theme data state (`myc-theme-data`) themselves (`test/bogota/setup.ts`): a change of either in the core is fixed in the pull request that moves the pin.
- `.github/workflows/publish.yml`, `sign-index.yml`: copies of the core's templates (`docs/themes/registry-workflows/`). They hold the signing jobs whose paths are the pinned identities: never rename, move or run them from another branch than `main`; keep the `if: github.repository == 'bogd3v/micelio-themes'` guards. They are the templates of the pinned core release, or, when the pin is a commit, the templates of that commit with the release they name replaced by the pin (the short SHA in comments, the full SHA in `uses:` and `core-ref`); nothing else differs.
- `admission.yml`, `dco.yml`: CI for every pull request. `admission.yml` admits only the themes that `scripts/ci/changed-themes.sh` lists, and runs `test/bogota/` (job `Slot tests (bogota)`) when `bogota` is one of them; its test, `bash scripts/ci/changed-themes.test.sh` (git and jq), runs in the `themes` job. `snapshots.yml` (by hand) renders the baselines with the core's `theme-snapshots.yml`.

## Rules

- A published version never changes: a fix is a new `version` in `theme.json`. A theme's `license` stays `AGPL-3.0-only`.
- Move to another core release or commit by replacing the pin in `uses:` (a release tag or a commit SHA) and `core-ref` together in every workflow that calls the core, and re-read the templates of the pinned core release or commit; do not change `accessibility/<id>.json` or the sentence of `accessibility/README.md` that describes it: a record keeps the core it was run on (`current` compares the theme version only), unless the theme `version` changes too: a new version is a new run, with its own record and that sentence.
- Third-party fonts and images keep their license text beside them and an entry in `THIRD-PARTY.md` and `REUSE.toml`.
- Never push, tag or run `Publish`/`Sign index` without the maintainer; never weaken a check (no skipped specs, no regenerated baselines).
