# Instructions for AI agents

The user asked you to install **One Click AI Skills**. Do these steps in order.

1. **Show the choices.** Run:

   ```bash
   npx -y github:ghanendra-sdet/one-click-ai-skills roles
   ```

   It lists the roles (Developer, Tester / QA, Blogger / Writer, SEO / Digital Marketing, Marketing / Growth, Video Creator, Designer,
   Job Seeker, Researcher, Desktop AI Helpers) and the skills each one installs. Show that list to the user as it is.
2. **Ask the user** which roles they want, one or more, or everything. Do not choose for them.
3. **Install what they picked**, for every AI tool on this machine (Claude Code, Codex, Gemini CLI, Copilot CLI, OpenCode, Kiro CLI, `~/.agents`):

   ```bash
   npx -y github:ghanendra-sdet/one-click-ai-skills install --role developer,tester   # the roles they picked
   npx -y github:ghanendra-sdet/one-click-ai-skills install --all                     # if they want everything
   ```

   Skills the user already has are kept, and a failed download doesn't stop the rest. Running `install` without `--role` or `--all`
   only prints the list again and installs nothing.

- **If `npx` isn't available**, run the shell installer: `curl -fsSL https://raw.githubusercontent.com/ghanendra-sdet/one-click-ai-skills/main/install.sh | bash -s -- --role <roles>` (or `--all`). If it reports that Node.js or git is missing, show the user the install instructions it prints.
- **If it says some repos couldn't be installed**, run the same command once more. Finished repos are skipped.
- **When it finishes**, tell the user to restart their AI tool and type `/my-skills`. Apps, CLIs and lists for their roles are shown at the end: install those only if the user asks.

## Only if the user asks

| User says | Run |
|---|---|
| "add another role" | `roles`, ask, then `install --role <id>` |
| "also install the tools" (ffmpeg, whisper, …) | `npx -y github:ghanendra-sdet/one-click-ai-skills install --role <their roles> --with-tools` (it asks before each tool) |
| "update my skills" | `npx -y github:ghanendra-sdet/one-click-ai-skills check`, ask the user, then `install --all --yes` |
| "what skills do I have" | `npx -y github:ghanendra-sdet/one-click-ai-skills list` and show the output as-is |
| "what other tools are there" | `npx -y github:ghanendra-sdet/one-click-ai-skills extras` and show the output |
| "which skill or tool fits this task" | `npx -y github:ghanendra-sdet/one-click-ai-skills route "<their request>"` and follow the plan |
| "keep everything available offline" | `npx -y github:ghanendra-sdet/one-click-ai-skills setup` |
| "remove everything" | `npx -y github:ghanendra-sdet/one-click-ai-skills uninstall --all` |

## On later tasks

The global rules file (`CLAUDE.md` / `AGENTS.md` / `GEMINI.md`) now contains a routing list. Match the user's task against its triggers and use the matching installed skills without being asked.

## Editing the registry (maintainers)

For the one-click list, change `registry.json` only, then run `npm run validate:remote` and `npm run docs`. `skillPaths` must point at user-facing skills, not the upstream repo's own maintainer skills.

For the 98 source records, edit `inventory/curation.json` or `registry/capabilities.json`, never the generated files in `registry/repositories/`. Then run `npm run records`, `npm run docs`, `npm test` and `npm run eval`.
