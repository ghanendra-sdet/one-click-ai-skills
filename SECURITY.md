# Security

One Click AI Skills copies skill files from other open-source repos onto your computer. We take reports about it seriously.

## Report a problem privately
Please **do not open a public issue** for a security problem. Use GitHub's private report instead:
**[Report a vulnerability](https://github.com/ghanendra-sdet/one-click-ai-skills/security/advisories/new)**

Examples worth reporting:
- a listed repo that now ships harmful code, hidden scripts or prompts that steal keys or data
- an install step in this repo that runs something it should not
- a way to make the installer write outside the skill folders

You get a first answer within 7 days. A listed source with a confirmed problem is removed first and investigated after.

## What we do to keep it safe
- Every source is checked before it is added (see the checklist in [CONTRIBUTING.md](CONTRIBUTING.md#checklist-before-adding-a-source)).
- Apps, GPU models and system packages are never installed for you; they are only suggested.
- Nothing is installed until you (or your AI, after asking you) choose what to install.
- Releases are tagged, so you can stay on a version you trust (see [CHANGELOG.md](CHANGELOG.md)).

## Supported versions
Only the latest release gets fixes.
