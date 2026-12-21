# Initial audit

State of the project at commit `ae1f139`, before the upgrade to a capability registry.

## What existed

- One Node.js program without dependencies (`bin/one-click-ai-skills.mjs`), a `registry.json` with 39 entries, an `install.sh`, generated docs and a CI workflow.
- Commands: `install`, `list`, `extras`, `check`, `status`, `route`, `uninstall`, `docs`, `validate`, `add-commands`.
- Four install targets: Claude Code, Codex, Gemini CLI and the shared `~/.agents` folder.
- Parallel downloads with retries, a lock file, ownership markers, a dry run and clean removal.

Before any change, `validate` passed and the generated docs matched the registry.

## Problems found

| Problem | Effect |
|---|---|
| An update deleted and replaced a skill folder without checking for edits | Changes made by the user were lost |
| `route` compared text with tags and trigger phrases only | It could not split a request into steps, use project context, or say what was missing |
| No automated tests | A regression would only show up in the CI install |
| Licences were a text field that nothing checked | Nothing prevented a local copy of a source whose licence does not allow it |
| Installed versions had no checksum and no way back | A broken upstream version could not be undone |
| JSON files were written in place | An interrupted write could leave a damaged lock file |
| Copilot, Cursor and Windsurf were not supported | Users of these tools got nothing |
| Only 12 of the 98 requested sources were in the list | The other 86 could not be found |

## Kept

All existing commands and options, the question-free install, `registry.json` as the install list, the ownership markers, private additions in `registry.local.json`, and the zero-dependency rule. `route` keeps its name but prints a plan instead of a list of matches.

## Main decisions

1. **Two registries, one identity.** `registry.json` says what the one-click install puts in place. `registry/repositories/` describes all 98 sources. They are linked by repository address, so nothing is described twice.
2. **JSON files instead of a database.** Node 18 has no built-in SQLite, and JSON can be reviewed in a pull request.
3. **Capabilities first.** The router picks a capability ("draw a diagram") and then a source for it. A renamed or missing source does not break routing.
4. **One router skill per agent.** Loading thousands of skills into an agent would fill its context, so agents get one small skill that asks the router.
5. **Copies stay on the user's computer.** This repository never contains other people's code. The licence decides what may be copied.
