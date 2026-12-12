# One-Click AI Skills

[![Registry check](https://github.com/ghanendra-sdet/one-click-ai-skills/actions/workflows/registry-check.yml/badge.svg)](https://github.com/ghanendra-sdet/one-click-ai-skills/actions/workflows/registry-check.yml)

**Install 108 hand-picked AI skills from 17 top repos, for every AI tool on your computer, in one step.**

## Install

**Easiest: ask your AI.** Paste this into Claude Code, Codex, Gemini CLI or any AI coding tool:

> Install One Click AI Skills from https://github.com/ghanendra-sdet/one-click-ai-skills

**Or run it yourself** in a terminal:

```bash
npx -y github:ghanendra-sdet/one-click-ai-skills
```

Or with the shell installer, which checks for git and Node.js and tells you how to get them if either is missing:

```bash
curl -fsSL https://raw.githubusercontent.com/ghanendra-sdet/one-click-ai-skills/main/install.sh | bash
```

When it finishes, restart your AI tool and type **`/my-skills`** to see everything that was installed.

> **AI agents:** follow [AGENTS.md](AGENTS.md). It's one command, with no questions asked.

---

## What it does

| | |
|---|---|
| **Curated registry** | [`registry.json`](registry.json) lists popular, useful repos. Each entry has a unique `id`, a **type**, **tags** and **trigger phrases** that tell an AI what the repo is for. Browse it in [docs/REGISTRY.md](docs/REGISTRY.md). |
| **Global install** | Skills are copied into each AI tool's *global* skills folder (`~/.claude/skills`, `~/.codex/skills`, `~/.gemini/skills`, `~/.agents/skills`), not into a single project. |
| **Skip / update** | Already up to date? Skipped. A newer commit upstream? It **asks first** (`new version found (a1b2c3d → e4f5a6b). Install it and remove the old one?`), then replaces the old copy and removes skills the repo no longer ships. |
| **Respects what you already have** | Skills you already installed are kept as they are (use `--replace-existing` to swap them). |
| **Auto-routing** | Adds a small, clearly marked block to `~/.claude/CLAUDE.md`, `~/.codex/AGENTS.md` and `~/.gemini/GEMINI.md` listing every entry's triggers. When you start an SEO task, the AI sees which SEO skills are installed and uses them. If one is missing, it offers to install it. |
| **`/my-skills` everywhere** | Adds a `/my-skills` command to every AI tool. Type it in Claude Code, Codex or Gemini CLI to see every installed skill on the machine, grouped by the repo it came from. |
| **Never breaks halfway** | Downloads 6 repos at a time and retries network errors. One bad repo doesn't stop the rest, and running it again continues where it stopped. |
| **Optional tools** | CLI tools (`ffmpeg`, `whisper`, `edge-tts`, …) only install with `--with-tools`, and ask before each one. Apps and reference lists are never installed. |

## Entry types

| Type | What one-click-ai-skills does |
|---|---|
| `skill` | Copies the repo's skill folders (those with a `SKILL.md`) into every detected AI tool |
| `setup` | Runs the repo's own agent/MCP setup command, after you confirm |
| `cli` | Installs a command-line tool with your package manager, after you confirm; skipped if already on your PATH |
| `app` | Self-hosted or desktop app. Never auto-installed; the AI clones or deploys it only when you ask |
| `reference` | Curated list. Never installed; the AI reads its README when you want ideas or resources |

## Other useful tools

These repos are in the catalog too, but they aren't AI skills: they're apps, command-line tools or link lists. Installing them on every computer would be slow and could fail, so pick the ones you want. Your AI already knows about all of them: ask it for e.g. *"a free screen recorder"* and it will suggest the right one. To see this list in a terminal, run `one-click-ai-skills extras`.

<!-- extras:start -->
### Command-line tools

| Tool | Use it for | How to install |
|---|---|---|
| [FFmpeg](https://github.com/FFmpeg/FFmpeg) | ffmpeg, convert video, trim video | `brew install ffmpeg` (macOS) · `sudo apt-get install -y ffmpeg` (Linux) · `winget install ffmpeg` (Windows), or `one-click-ai-skills install --only ffmpeg --with-tools` |
| [Whisper](https://github.com/openai/whisper) | whisper, transcribe audio, speech to text | `pip install -U openai-whisper`, or `one-click-ai-skills install --only whisper --with-tools` |
| [Edge-TTS](https://github.com/rany2/edge-tts) | edge-tts, text to speech, tts | `pipx install edge-tts`, or `one-click-ai-skills install --only edge-tts --with-tools` |
| [ClipIt (Web-to-Markdown CLI)](https://github.com/vladiliescu/clipit) | clip webpage, url to markdown, scrape page to markdown | `uv tool install clipit`, or `one-click-ai-skills install --only clipit-cli --with-tools` |

### Apps (self-hosted / desktop)

| Tool | Use it for | How to install |
|---|---|---|
| [LibreCrawl](https://github.com/PhialsBasement/LibreCrawl) | crawl site, screaming frog alternative, broken links | Needs Python 3.11+ (or Docker). Download the repo and run `./start-librecrawl.sh` (Windows: double-click `start-librecrawl.bat`). |
| [rankme.fast](https://github.com/SelmiAbderrahim/rankme.fast) | seo platform, rank tracking, website audit dashboard | Needs Docker with Compose. `git clone https://github.com/SelmiAbderrahim/rankme.fast.git && cd rankme.fast && cp .env.example .env`, fill in `.env`, then follow the Quick start in its README. |
| [Openblog Template](https://github.com/danielcgilibert/blog-template) | blog template, astro blog, seo blog | Needs Node.js + pnpm. Clone the repo, then `pnpm install && pnpm dev`. |
| [Onyx](https://github.com/onyx-dot-app/onyx) | onyx, enterprise rag, company knowledge base | Runs on Docker or Kubernetes. Follow https://docs.onyx.app/deployment/overview |
| [Cap](https://github.com/CapSoftware/Cap) | screen recorder, loom alternative, record screen | Download the app for macOS, Windows or Linux from https://cap.so/download |
| [FreeVideo](https://github.com/FlashML-org/FreeVideo) | local ai video, generate video locally, comfyui video | Download the desktop app from https://github.com/FlashML-org/FreeVideo/releases/latest (Windows/Linux; Apple-silicon Mac in preview). Needs a strong GPU. |
| [VibeVoice](https://github.com/microsoft/VibeVoice) | vibevoice, multi-speaker tts, podcast voice | Speech AI models (GPU recommended). Follow the model guides in its README; there's also a Colab demo. |
| [Prism Download Manager](https://github.com/FortoGraphy/prism-download-manager) | download manager, idm alternative, torrent downloader | Download from https://github.com/FortoGraphy/prism-download-manager/releases/latest, plus its Chrome Web Store extension. |
| [ClipIt (Linux Clipboard Manager)](https://github.com/CristianHenzel/ClipIt) | linux clipboard manager, gtk clipboard | Linux only. `sudo apt-get install clipit`, or build from source as its README shows. |

### Reference lists

| Tool | Use it for | How to install |
|---|---|---|
| [Awesome SEO Tools](https://github.com/serpapi/awesome-seo-tools) | seo tools list, find seo tool | Nothing to install. Open the list: https://github.com/serpapi/awesome-seo-tools |
| [Design Resources for Developers](https://github.com/bradtraversy/design-resources-for-developers) | free icons, stock photos, css frameworks | Nothing to install. Open the list: https://github.com/bradtraversy/design-resources-for-developers |
| [Awesome Web Design](https://github.com/nicolesaidy/awesome-web-design) | web design inspiration, typography guide, prototyping tools | Nothing to install. Open the list: https://github.com/nicolesaidy/awesome-web-design |
| [Awesome](https://github.com/sindresorhus/awesome) | awesome list, find curated list | Nothing to install. Open the list: https://github.com/sindresorhus/awesome |
| [Build Your Own X](https://github.com/codecrafters-io/build-your-own-x) | build from scratch, how x works tutorial | Nothing to install. Open the list: https://github.com/codecrafters-io/build-your-own-x |
| [Public APIs](https://github.com/public-apis/public-apis) | free api, find public api | Nothing to install. Open the list: https://github.com/public-apis/public-apis |
| [Free Programming Books](https://github.com/EbookFoundation/free-programming-books) | free programming book, coding course | Nothing to install. Open the list: https://github.com/EbookFoundation/free-programming-books |
| [Free for Dev](https://github.com/ripienaar/free-for-dev) | free hosting, free tier saas, free cloud | Nothing to install. Open the list: https://github.com/ripienaar/free-for-dev |
| [App Ideas](https://github.com/florinpop17/app-ideas) | project ideas, coding practice app | Nothing to install. Open the list: https://github.com/florinpop17/app-ideas |

### Optional extras for installed skills

| Skill repo | Extra |
|---|---|
| [OpenSEO](https://github.com/every-app/open-seo) | Optional full app (self-hosted on Cloudflare): `npm install -g everyapp && everyapp setup --domain <your-domain> && everyapp install https://github.com/every-app/open-seo`. Needs a DataForSEO API key. |
| [REA (Reverse Engineer Anything)](https://github.com/morluto/rea) | For the full reverse-engineering MCP tools also run: `npx -y rea-agents@latest setup` |
<!-- extras:end -->

## Usage

```bash
one-click-ai-skills                             # install everything (same as `install`)
one-click-ai-skills install --with-tools        # also CLI tools, asking before each
one-click-ai-skills install --tag seo           # only SEO-tagged entries
one-click-ai-skills install --only humanizer    # one entry
one-click-ai-skills install --dry-run           # show what would happen
one-click-ai-skills install --yes               # accept every prompt (updates, replacements, tools)
one-click-ai-skills list                        # every installed skill, across all AI tools
one-click-ai-skills extras                      # other useful tools and how to install each
one-click-ai-skills list --search seo           # only matching skills (--json for scripts)
one-click-ai-skills check                       # which installed skills have updates
one-click-ai-skills status                      # every entry and its install state
one-click-ai-skills route "audit my site's SEO" # which entries match a task, and how to use them
one-click-ai-skills uninstall humanizer         # remove one entry
one-click-ai-skills uninstall --all             # remove everything it added (your own skills stay)
one-click-ai-skills --version                   # print the version you're running
```

Run any of these with `npx github:ghanendra-sdet/one-click-ai-skills <command>`, or clone the repo and use `node bin/one-click-ai-skills.mjs <command>`.

**Options:** `--with-tools` · `--replace-existing` · `--tag a,b` · `--only id,id` · `--type skill,cli` · `--providers claude,codex,gemini,agents` (default: whichever of `~/.claude`, `~/.codex`, `~/.gemini`, `~/.agents` exist) · `--yes` · `--dry-run` · `--no-routing`

## See your installed skills

From a terminal:

```bash
one-click-ai-skills list
```

```
Installed skills: 5  (claude 5 · codex 4)

hallmark (1) · 04977e1
  hallmark        Design skill for websites and new pages that look designed, not generated…

humanizer (1) · a32f244
  humanizer       Rewrite AI-sounding text so it reads like the writer without changing what it says…

installed manually / by other tools (1)
  my-own-skill    A hand-made skill. [claude]
```

From inside any AI tool, type **`/my-skills`** (or just ask *"what skills do I have?"*):

| Tool | How it works |
|---|---|
| Claude Code | `my-skills` skill in `~/.claude/skills`, invoked as `/my-skills` |
| Codex | `my-skills` skill in `~/.codex/skills` |
| Gemini CLI | custom command `~/.gemini/commands/my-skills.toml`, invoked as `/my-skills` |

It's named `/my-skills`, not `/skills`, so it doesn't clash with a tool's own built-in `/skills` (which only shows that one tool's skills). It is added on every `install`; to add only the command, run `one-click-ai-skills add-commands`. Skills that tools load from plugins rather than skill folders aren't listed.

## How "automatic use" works, honestly

No AI tool lets an outside repo *force* it to use something, so one-click-ai-skills relies on the two mechanisms these tools actually support:

1. **Skill descriptions.** Claude Code, Codex and other tools that read `SKILL.md` pick a skill when your request matches its description. This is the main mechanism and works well.
2. **Global rules files.** The routing block in `CLAUDE.md` / `AGENTS.md` / `GEMINI.md` tells the AI to check the trigger list before each task and use, or offer to install, the matching entry.

Together they make it reliable in Claude Code and best-effort in other tools.

## Requirements

- git, plus Node.js 18+ (the installer tells you how to get either if missing)
- macOS or Linux. Windows: the `npx` command should work but hasn't been tested yet; WSL works.

## State and privacy

- Cloned repos, the lock file (installed versions) and logs live in `~/.one-click-ai-skills/` (override with `ONE_CLICK_AI_SKILLS_HOME`).
- Each installed skill folder gets a small `.one-click-ai-skills.json` marker so one-click-ai-skills only ever updates or removes its own copies.
- **Private additions:** put extra entries (e.g. your private repos) in `~/.one-click-ai-skills/registry.local.json` using the same shape as `registry.json`: `{ "entries": [ … ] }`. It is merged in at runtime and never committed.

## Troubleshooting

| What you see | What to do |
|---|---|
| `git is not installed` / `Node.js is not installed` | Follow the install steps the installer prints, then run the same command again. |
| `N repo(s) couldn't be installed` | Usually a network hiccup. Run the same command again; finished repos are skipped. |
| `[no TTY: skipped — rerun with --yes to accept]` | An update needed your OK but there was no terminal to ask in (common when an AI runs the command). Run `check` to see what changed, then `install --yes`. |
| A skill you already had wasn't replaced | Your own copies are kept on purpose. Add `--replace-existing` to swap them for the registry version. |
| `/my-skills` or a new skill doesn't show up | Restart your AI tool; most only read skill folders at startup. Then run `list` to confirm the files are there. |
| Want a clean slate | `uninstall --all`, then install again. Skills you added yourself are left alone. |

Still stuck? [Open an issue](https://github.com/ghanendra-sdet/one-click-ai-skills/issues/new) with the command you ran, its output, and the result of `one-click-ai-skills --version`.

## Adding a repo to the registry

1. Add an entry to `registry.json`: `id`, `name`, `repo` (`owner/name`), `type`, `category`, `tags`, `triggers`, and
   - for `skill`: `skillPaths` (e.g. `["skills/*"]`), the folders that hold user-facing skills, *not* the repo's own maintainer skills
   - for `cli`/`setup`: `install.cmd` (or per-OS `darwin`/`linux`/`win32`) and, ideally, `install.check`
2. `npm run validate:remote`, then `npm run docs`
3. Open a pull request. The **Registry check** workflow verifies every repo is reachable, the docs are in sync, and a full install works. It also runs every Monday, so a linked repo that disappears or moves its skills is caught early.

Only list repos with a clear license, and link to the original. one-click-ai-skills always installs from the source repo and never vendors copies.

Know a great repo but don't want to edit JSON? [Suggest it in an issue](https://github.com/ghanendra-sdet/one-click-ai-skills/issues/new?template=suggest-a-repo.yml). Full details are in [CONTRIBUTING.md](CONTRIBUTING.md).

## Credits

All listed skills and tools belong to their authors; see each repo's license. one-click-ai-skills itself is [MIT](LICENSE).
