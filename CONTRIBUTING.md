# Contributing

## Suggest a repo (no code needed)

[Open a "Suggest a repo" issue](https://github.com/ghanendra-sdet/one-click-ai-skills/issues/new?template=suggest-a-repo.yml) with the repo link and what it's for. That's all.

## Add a repo yourself

1. Add an entry to [`registry.json`](registry.json):

   ```json
   {
     "id": "my-skill",
     "name": "My Skill",
     "repo": "owner/repo",
     "type": "skill",
     "category": "design",
     "tags": ["design", "frontend"],
     "triggers": ["polish ui", "clean frontend"],
     "skillPaths": ["skills/*"],
     "license": "MIT"
   }
   ```

   | Field | Notes |
   |---|---|
   | `id` | Unique, lowercase-kebab-case |
   | `type` | `skill`, `cli`, `setup`, `app` or `reference` |
   | `triggers` | Phrases a user would type when they need it. The AI uses these to pick the right skill |
   | `skillPaths` | *skill only.* Folders with user-facing `SKILL.md` files. Leave out the upstream repo's own maintainer skills |
   | `skillExclude` | *optional.* Skill names to skip, e.g. when one clashes with another repo's skill |
   | `install` | *cli/setup only.* `{ "cmd": "…", "check": "…" }`, or per-OS `darwin` / `linux` / `win32` |
   | `howto` | *app or optional extras.* One line on how to install it, taken from the repo's own README |

2. Check it and regenerate the docs:

   ```bash
   npm run validate:remote   # every repo is reachable
   npm run docs              # updates docs/REGISTRY.md and the README tables
   ```

3. Try it without touching your real setup:

   ```bash
   HOME="$(mktemp -d)" node bin/one-click-ai-skills.mjs install --only my-skill
   ```

4. Open a pull request. The **Registry check** workflow re-runs these checks plus a full clean install.

## Checklist before adding a source

Every new entry in `registry.json` must pass all of these. Write "checklist OK" in the pull request.

- [ ] **Active:** a commit in the last 6 months, and the issues are not full of unanswered security reports.
- [ ] **Licence:** a clear open-source licence file in the repo.
- [ ] **Read the skill files:** every `SKILL.md` and script that will be copied. No hidden instructions to read keys, `.env` files, SSH or browser data, or to send anything to unknown servers.
- [ ] **Read the install command:** for `cli`/`setup`, the command comes from the repo's own README, and you have read any script it downloads. No `curl … | bash` from a source you have not read.
- [ ] **Least access:** tools that watch the screen, listen to the microphone or control the computer are listed only as `app` (never installed for anyone), and until their code is reviewed their `howto` starts with "Not reviewed by us".
- [ ] **No clash:** its skill names do not overwrite another source's skills (use `skillExclude`).
- [ ] **Router records:** facts about a source go in `inventory/curation.json`; then `npm run records`. Never edit `registry/repositories/*.json` by hand: the test `records-in-sync` fails if you do.
- [ ] **Tested:** `npm run validate:remote`, `npm test`, and a dry install into a temporary home (step 3 above).

## Correct a record or improve the router

The 98 source records in `registry/repositories/` are generated. Edit `inventory/curation.json` or `registry/capabilities.json`, then run `npm run records`, `npm run docs`, `npm test` and `npm run eval`. If a request was routed badly, add it to `evals/routing-casual.json` with the capability you expected. Leave the held-out and blind files alone: they show how the router does on requests it was not tuned for.

## Rules for listed repos

- A clear open-source license, and linked to the original: we never copy other people's code into this repo.
- Install steps must come from the repo's own README, never guessed.
- The default install must stay question-free and safe: anything heavy (apps, GPU models, system packages) is listed under "Other useful tools", not installed automatically.
