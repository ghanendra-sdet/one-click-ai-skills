# Changelog

Every release has a git tag (`v0.3.1`, `v0.3.0`, …). To stay on a version you trust:

```bash
npx github:ghanendra-sdet/one-click-ai-skills#v0.3.2 install --all
```

## 0.3.5 (23 Dec 2026)
- New test: the files in `registry/repositories/` must match a fresh build from `inventory/`. A hand edit there (lost on the next rebuild) now fails the tests and names the file.

## 0.3.4 (23 Dec 2026)
- New: **unslop** (AI-looking pages to designed ones), **prompt-master** (prompts for other AI tools), **10 chosen skills from Jeffallan/claude-skills** (wordpress-pro, playwright-expert, test-master, code-reviewer, secure-code-guardian, cpp-pro, python-pro, javascript-pro, sql-pro, code-documenter) and **SkillHawk** (scans skills for unsafe instructions; installed from the reviewed commit, not from npm, where another package uses the name).
- Each was read and scanned before adding; the only findings were safety rules that mention `.env`.
- The router knows 5 more kinds of work: prompt writing, WordPress development, test planning, secure coding, skill security.
- Fix: the 0.3.3 router links now live in `inventory/curation.json`, so rebuilding the records keeps them.
- Tests read the number of sources from `inventory/sources.json` instead of a fixed 98.

## 0.3.3 (23 Dec 2026)
- The task router knows six more kinds of work: site icons and share pictures, blocking bad bots, image compression, making text simple, writing lessons, GitHub profiles.
- "Search Console", "crawled not indexed" and similar now go to the SEO skills (before: a scraper).
- Each points to a reviewed skill: favicon, github-presence, lesson-generator, readability-enhancer (agentic-awesome-skills), seo-images and seo-google (claude-seo), humanizer, copy-editing, security-and-hardening.
- New test locks these routes.

## 0.3.2 (23 Dec 2026)
- The skill map ("which skill for which task") now also goes to GitHub Copilot CLI, OpenCode and Kiro CLI, not only Claude, Codex and Gemini.
- OpenCode and Kiro read the shared skill folders, so they get no second copy of every skill.
- The four desktop voice/screen apps are back under "Desktop AI Helpers", shown only, marked "Not reviewed by us". Never installed for you.

## 0.3.1 (23 Dec 2026)
- Removed four desktop voice/screen assistant apps from the list (not reviewed deeply enough to suggest to everyone) and the "Desktop AI Helpers" role. Nothing was ever installed from them.
- Added `SECURITY.md` (private reporting) and a checklist for adding a new source (`CONTRIBUTING.md`).
- The weekly registry check now installs with `--all`.

## 0.3.0 (23 Dec 2026)
- Pick skills by role: `roles`, `install --role <ids>`, `install --all`, and a numbered menu in a terminal.
- When an AI agent runs the install without a choice, nothing is installed: it shows the roles and asks the user first.
- Added Marketing Skills.

## 0.2.x (22–23 Dec 2026)
- 98-source registry, task router, local copies, how-to-use guide.
- Added Cloudflare security audit and Scrapling skills.

## 0.1.x (25 Nov – 12 Dec 2026)
- First release: one-step install of skills for Claude Code, Codex, Gemini CLI and Copilot CLI.
- Weekly registry check, repo suggestion form, `version` command, Troubleshooting section.
