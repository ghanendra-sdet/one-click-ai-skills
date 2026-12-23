# Changelog

Every release has a git tag (`v0.3.1`, `v0.3.0`, …). To stay on a version you trust:

```bash
npx github:ghanendra-sdet/one-click-ai-skills#v0.3.1 install --all
```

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
