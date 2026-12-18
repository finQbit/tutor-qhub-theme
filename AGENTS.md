# Local rules

For Quantum Hub work, use the installed `qhub-workflow` plugin. Never use `scrum-workflow` for Quantum Hub.
Follow the stricter rule if local and shared instructions differ.
If the plugin is unavailable, state that limitation and continue as far as the available instructions allow.
Before implementation, check relevant requirements, accepted ADRs and repository boundaries in `quantum-hub-design`.
See the [accepted ADRs](https://github.com/finQbit/quantum-hub-design/blob/main/decisions/README.md)
for platform decisions.

- Use `agent/QH-<number>-<topic>` branches. Only a human merges to `release`.
- Keep changes small so we can merge updates from `overhangio/tutor-indigo`.
  Keep fork instructions here. Leave `README.rst` to upstream.
- This fork is public. Keep internal addresses, secrets and private details out of files and pull requests.

## Setup and checks

**Given** a fresh clone with Git, a shell and [mise](https://mise.jdx.dev/),
**when** you install the tools and run setup twice,
**then** checks pass without Docker, secrets or cloud access.

Review [mise.toml](mise.toml) first. Run the same commands as **Fresh clone**
from the repository root. Downloads need network access.

```sh
mise trust && mise install
mise exec -- make setup
mise exec -- make setup
mise exec -- make check
```

Mise creates and activates `.venv`. Setup uses uv to install this checkout
in editable mode with the `dev` extra. Development dependencies are not locked.
One setup run is enough for daily work.

`check` runs the upstream `test` target. It checks lint and formatting with Ruff,
runs strict mypy, builds the source package and checks it with Twine.
The Django tests use in-memory SQLite. Migrations seed the light and dark presets.

## Full verification with Tutor

After the checks pass, use a disposable local Tutor stack with Docker Compose.
These commands enable this checkout and rebuild the Open edX and MFE images.

```sh
mise exec -- tutor plugins enable mfe indigo
mise exec -- tutor images build openedx mfe
mise exec -- tutor local launch
```

1. Answer `n` when Tutor asks if you are configuring a production platform.
2. Open the LMS URL that Tutor prints. No course or account is required.
3. Check for “The place for all your online learning” on the default home page.
4. Switch to dark mode in the header. Reload and verify that the page stays dark.
5. Switch back to light mode and verify that the page changes back.

## Debugging

- If the stack already uses another theme, run `mise exec -- tutor local do settheme indigo`.
- After template edits, run `mise exec -- tutor config save`, then repeat the build and launch steps.
- For LMS errors, run `mise exec -- tutor local logs -f lms`.
- For stale MFE styles, check the CSS requests in the browser's Network tab.
  MFEs load CSS from `INDIGO_BRAND_CSS_BASE_URL`. See [README.rst](README.rst) for troubleshooting.
