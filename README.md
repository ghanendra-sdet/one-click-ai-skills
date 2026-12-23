# One-Click AI Skills

[![Registry check](https://github.com/ghanendra-sdet/one-click-ai-skills/actions/workflows/registry-check.yml/badge.svg)](https://github.com/ghanendra-sdet/one-click-ai-skills/actions/workflows/registry-check.yml)

**160+ hand-picked AI skills from 20 top repos, grouped by role (Developer, Tester, Blogger, SEO, Marketing, Video Creator, Designer, Job Seeker, Researcher), installed for every AI tool on your computer in one step.**

## Install

**Easiest: ask your AI.** Paste this into Claude Code, Codex, Gemini CLI or any AI coding tool:

> Install One Click AI Skills from https://github.com/ghanendra-sdet/one-click-ai-skills

Your AI shows you the roles, asks which you want, and installs them for every AI tool on your computer.

**Or run it yourself** in a terminal. It shows a numbered list of roles; type the numbers you want, or press Enter for everything:

```bash
npx -y github:ghanendra-sdet/one-click-ai-skills
```

Already know what you want? `--role developer,tester` installs just those roles, `--all` installs everything, `roles` only shows the list.

| Role | For |
|---|---|
| Developer | write, review, simplify and secure code; build AI apps |
| Tester / QA | find bugs, audit security and accessibility |
| Blogger / Writer | research, write and polish posts that rank |
| SEO / Digital Marketing | audits, keywords, backlinks, local and AI search |
| Marketing / Growth | copy, ads, emails, launches, pricing, social |
| Video Creator / YouTuber | scripts, storyboards, animated and programmatic video |
| Designer | UI/UX, design systems, diagrams |
| Job Seeker / Career | jobs, resumes, interviews, LinkedIn |
| Researcher / Data | trends, scraping, leads |
| Desktop AI Helpers | voice and screen assistants (apps, shown only, not reviewed by us) |

Or with the shell installer, which checks for git and Node.js and tells you how to get them if either is missing:

```bash
curl -fsSL https://raw.githubusercontent.com/ghanendra-sdet/one-click-ai-skills/main/install.sh | bash
```

When it finishes, restart your AI tool and type **`/my-skills`** to see everything that was installed.

> **AI agents:** follow [AGENTS.md](AGENTS.md): show the roles, ask the user, install what they pick.

---

## How to use it, step by step

**Step 1. Check that you have Git and Node.js 18 or newer.** Open a terminal and run:

```bash
git --version
node --version
```

If one is missing, install it from [git-scm.com](https://git-scm.com/downloads) or [nodejs.org](https://nodejs.org).

**Step 2. Install.** Pick your roles from the list (or press Enter for everything). It takes about two minutes:

```bash
npx -y github:ghanendra-sdet/one-click-ai-skills
```

**Step 3. Restart your AI tool.** Most tools only look for new skills when they start.

**Step 4. Check that it worked.** Type `/my-skills` in Claude Code, Codex or Gemini CLI. In any other tool, ask *"what skills do I have?"*

**Step 5. Ask for what you want, in your own words.** You don't need to know any skill names:

| You want | Type this in your AI tool |
|---|---|
| Better writing | *Make this text sound human: …* |
| Website visibility | *Audit the SEO of https://example.com* |
| A diagram | *Create an architecture diagram of this project* |
| A post | *Write a LinkedIn post about …* |
| A video script | *Write a YouTube script about …* |
| Better design | *Improve the look of this page* |

If your AI tool doesn't pick a skill by itself, name it: *"Use the humanizer skill on this text."* If you don't know which one fits, say: *"Use the one-click-router skill to find the right skill for this."*

**Step 6 (optional). Get the short command.** It makes everything else easier to type:

```bash
npm install -g github:ghanendra-sdet/one-click-ai-skills
```

| To do this | Run |
|---|---|
| Find the right skill or tool for a task | `oneclick route "your task"` |
| See your installed skills | `oneclick list` |
| Look for updates | `oneclick check` |
| Install updates (it asks before replacing) | `oneclick install` |
| Keep local copies of the sources, about 400 MB | `oneclick setup` |
| Find out what is wrong | `oneclick doctor` |
| Remove everything it added | `oneclick uninstall --all` |

Something not working? See [Troubleshooting](#troubleshooting). For more commands, see the [guide](docs/guide.md).

## Say what you want, get the right skill

You don't have to remember which repo does what. A registry of **98 reviewed sources** and a small router pick for you:

```bash
one-click-ai-skills route "Create a complete architecture diagram of this project"
```

```text
Plan (confidence 0.95)

1. code-graph [understand]: Map relationships between modules, functions, services and dependencies of a repository
   Use graphify (tool, freemium): already installed
   Check: Spot-check edges against real imports

2. diagram-design [do]: Draw architecture, sequence, flow, process or entity diagrams
   Use diagram-design (skill, free): local copy ready
   Check: Every box and arrow matches something real; the file opens and is readable
```

(Shortened: the real output also lists the files to read and related skills.)

The installer adds a `one-click-router` skill to your AI tools, so they can do this themselves. It looks at your project, prefers free and already installed options, tells you what is missing, and asks before anything that costs money or leaves your computer.

To also keep local copies of the sources whose licence allows it (about 400 MB), so they keep working if a repo disappears:

```bash
one-click-ai-skills setup
```

[Guide](docs/guide.md) · [All 98 sources](docs/inventory/all-98-repositories.md) · [Capabilities](docs/inventory/capabilities.md) · [Architecture](docs/architecture.md) · [Security](docs/security.md)

## What it does

| | |
|---|---|
| **Curated registry** | [`registry.json`](registry.json) lists popular, useful repos. Each entry has a unique `id`, a **type**, **tags** and **trigger phrases** that tell an AI what the repo is for. Browse it in [docs/REGISTRY.md](docs/REGISTRY.md). |
| **Global install** | Skills are copied into each AI tool's *global* skills folder (`~/.claude/skills`, `~/.codex/skills`, `~/.gemini/skills`, `~/.copilot/skills`, `~/.agents/skills`), not into a single project. |
| **Skip / update** | Already up to date? Skipped. A newer commit upstream? It **asks first** (`new version found (a1b2c3d → e4f5a6b). Install it and remove the old one?`), then replaces the old copy and removes skills the repo no longer ships. |
| **Respects what you already have** | Skills you already installed are kept as they are (use `--replace-existing` to swap them). Skills you edited after installing are kept too. |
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
| [SkillHawk](https://github.com/Berserk-hub150/skillhawk) | scan a skill, is this skill safe, check skill before install | `npm install -g github:Berserk-hub150/skillhawk#5161f4aacaad0cf24545a8a8d431a23077ffff28`, or `one-click-ai-skills install --only skillhawk --with-tools` |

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
| [Jarvis](https://github.com/EricTechPro/jarvis) | jarvis, talk to my computer, voice assistant for desktop | Not reviewed by us: it hears you, sees your screen and controls your computer, so read its code first. macOS/Linux: curl -fsSL https://raw.githubusercontent.com/EricTechPro/jarvis/main/get.sh \| bash (read the script first). Windows: see the README |
| [Opensky](https://github.com/saadkamal/opensky) | control my computer by voice, skydive alternative, desktop ai agent | Not reviewed by us: it hears you, sees your screen and controls your computer, so read its code first. Download the installer for macOS, Windows or Linux from https://github.com/saadkamal/opensky/releases/latest |
| [Roamies](https://github.com/KenKaiii/Roamies) | desktop pet, ai sidekick on screen, desktop companion | Not reviewed by us: it hears you, sees your screen and controls your computer, so read its code first. Download the app for macOS or Windows (Linux beta) from https://github.com/KenKaiii/Roamies/releases/latest |
| [Open Skydive](https://github.com/Anil-matcha/open-skydive) | open skydive, voice screen agent, say it and my mac does it | Not reviewed by us: it hears you, sees your screen and controls your computer, so read its code first. macOS 14+ on Apple silicon: download OpenSkydive-macOS.dmg from https://github.com/Anil-matcha/open-skydive/releases/latest |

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
one-click-ai-skills route "audit my site's SEO" # a short plan: which skills and tools, what is missing, how to check
one-click-ai-skills search "accessibility"      # search capabilities and sources
one-click-ai-skills sources check               # newer versions of the 98 sources
one-click-ai-skills doctor                      # check registry, local copies, agents and programs
one-click-ai-skills uninstall humanizer         # remove one entry
one-click-ai-skills uninstall --all             # remove everything it added (your own skills stay)
one-click-ai-skills --version                   # print the version you're running
```

Run any of these with `npx github:ghanendra-sdet/one-click-ai-skills <command>`, install it once with `npm install -g github:ghanendra-sdet/one-click-ai-skills` (this also gives you the shorter name `oneclick`), or clone the repo and use `node bin/one-click-ai-skills.mjs <command>`.

**Options:** `--with-tools` · `--replace-existing` · `--tag a,b` · `--only id,id` · `--type skill,cli` · `--providers claude,codex,gemini,copilot,cursor,windsurf,agents` (default: those whose folder exists) · `--yes` · `--dry-run` · `--no-routing`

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

3. **The router skill.** `one-click-router` lets the AI ask which of the 98 sources fits. The router matches wording: on 40 casually worded test requests that were not used to tune it, its first choice was right 33 times. The skill therefore tells the AI to check the choice and correct it when needed.

How well this works depends on the AI tool deciding to use the skills.

## Requirements

- git (2.29 or newer for local copies), plus Node.js 18+ (the installer tells you how to get either if missing)
- macOS or Linux. Windows: the `npx` command should work but hasn't been tested yet; WSL works.

## State and privacy

- Cloned repos, local copies of sources, the lock file (installed versions) and backups live in `~/.one-click-ai-skills/` (override with `ONE_CLICK_AI_SKILLS_HOME`).
- Each installed skill folder gets a small `.one-click-ai-skills.json` marker so one-click-ai-skills only ever updates or removes its own copies.
- `uninstall --all` removes that folder except `backups/`, which may hold your own edited versions.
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
2. Go through the [checklist before adding a source](CONTRIBUTING.md#checklist-before-adding-a-source), then `npm run validate:remote` and `npm run docs`
3. Open a pull request. The **Registry check** workflow verifies every repo is reachable, the docs are in sync, and a full install works. It also runs every Monday, so a linked repo that disappears or moves its skills is caught early.

Only list repos with a clear license, and link to the original. one-click-ai-skills always installs from the source repo and never puts copies in this repo.

Know a great repo but don't want to edit JSON? [Suggest it in an issue](https://github.com/ghanendra-sdet/one-click-ai-skills/issues/new?template=suggest-a-repo.yml). Full details are in [CONTRIBUTING.md](CONTRIBUTING.md).

## Versions and security

- Every release is tagged and listed in [CHANGELOG.md](CHANGELOG.md). Stay on one version with `npx github:ghanendra-sdet/one-click-ai-skills#v0.3.2 install --all`.
- Found a security problem in this repo or a listed source? Report it privately: [SECURITY.md](SECURITY.md).

## Credits

All listed skills and tools belong to their authors; see each repo's license. one-click-ai-skills itself is [MIT](LICENSE).
