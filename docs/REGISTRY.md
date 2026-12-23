# Registry

_Generated from `registry.json` by `one-click-ai-skills docs`. Do not edit by hand._

| Type | Meaning |
|---|---|
| `skill` | Agent skill folders (SKILL.md). Copied into every detected AI tool's global skills directory. |
| `setup` | Repo ships its own agent/MCP setup command. Run only after the user confirms. |
| `cli` | Command-line tool installed via a package manager. Never installed as a skill. |
| `app` | Self-hosted / desktop app. Never auto-installed; clone or deploy only when the user asks. |
| `reference` | Curated list. Never installed; read its README when the user asks for ideas or resources. |

## Roles

Install only what fits: `one-click-ai-skills install --role <id>[,<id>]`.

| Role | ID | For | Entries |
|---|---|---|---|
| Developer | `developer` | Write, review, simplify and secure code; build AI apps. | ponytail, rea, awesome-llm-apps, security-audit, front-end-checklist, hallmark, ui-ux-pro-max, diagram-design, onyx, build-your-own-x, public-apis, free-for-dev, free-programming-books, app-ideas, unslop, jeffallan-skills, prompt-master, skillhawk |
| Tester / QA | `tester` | Find bugs, audit security and accessibility, check sites and apps. | front-end-checklist, security-audit, ponytail, rea, scrapling, claude-seo, librecrawl, jeffallan-skills, skillhawk |
| Blogger / Writer | `blogger` | Research, write and polish posts that rank and read like a human. | humanizer, last30days, claude-seo, open-seo, marketingskills, diagram-design, linkedin-agent-skill, blog-template, edge-tts |
| SEO / Digital Marketing | `seo` | SEO audits, keywords, backlinks, local SEO, AI search visibility. | claude-seo, open-seo, marketingskills, google-maps-scraper, last30days, scrapling, librecrawl, rankme-fast, awesome-seo-tools |
| Marketing / Growth | `marketing` | Copy, ads, emails, launches, pricing, social and growth. | marketingskills, linkedin-agent-skill, youtube-agent-skill, humanizer, last30days, google-maps-scraper |
| Video Creator / YouTuber | `video` | Scripts, storyboards, animated and programmatic video, voice and subtitles. | hyperframes, stickman-video-director, youtube-agent-skill, humanizer, ffmpeg, whisper, edge-tts, cap, freevideo, vibevoice |
| Designer | `designer` | UI/UX, design systems, polished pages, diagrams. | ui-ux-pro-max, hallmark, diagram-design, front-end-checklist, design-resources, awesome-web-design, unslop |
| Job Seeker / Career | `career` | Find jobs, tailor resumes, prepare interviews, improve LinkedIn. | ai-job-search, linkedin-agent-skill, humanizer |
| Researcher / Data | `research` | Trends, scraping, leads and data from the web. | last30days, scrapling, google-maps-scraper, awesome-llm-apps, clipit-cli, prism-download-manager |
| Desktop AI Helpers | `desktop` | Voice and screen assistants for your computer (apps: shown, never installed for you; not reviewed by us). | jarvis, opensky, open-skydive, roamies, clipit-linux |

## seo

| ID | Repo | Type | Tags | Triggers |
|---|---|---|---|---|
| `claude-seo` | [Claude SEO](https://github.com/AgriciDaniel/claude-seo) | skill | seo, technical-seo, schema, geo, content | seo audit, technical seo, schema, geo, aeo, llms.txt, sitemap, e-e-a-t, page speed, core web vitals, hreflang, backlinks |
| `open-seo` | [OpenSEO](https://github.com/every-app/open-seo) | skill | seo, keyword-research, backlinks, competitors | keyword research, backlinks, search console, semrush alternative, ahrefs alternative, competitor analysis, keyword clustering, ai visibility, link prospecting, seo report |
| `librecrawl` | [LibreCrawl](https://github.com/PhialsBasement/LibreCrawl) | app | seo, crawler | crawl site, screaming frog alternative, broken links, site crawl |
| `rankme-fast` | [rankme.fast](https://github.com/SelmiAbderrahim/rankme.fast) | app | seo, rank-tracking, dashboard | seo platform, rank tracking, website audit dashboard |
| `awesome-seo-tools` | [Awesome SEO Tools](https://github.com/serpapi/awesome-seo-tools) | reference | seo, reference | seo tools list, find seo tool |

## design

| ID | Repo | Type | Tags | Triggers |
|---|---|---|---|---|
| `ui-ux-pro-max` | [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | skill | design, ui, ux, frontend | ui design, ux, color palette, font pairing, landing page design, design system, brand, banner |
| `hallmark` | [Hallmark](https://github.com/Nutlope/hallmark) | skill | design, frontend, polish | anti ai slop, clean ui, website theme, polish frontend, lint design |
| `diagram-design` | [Diagram Design](https://github.com/cathrynlavery/diagram-design) | skill | design, diagram | diagram, architecture diagram, flowchart, workflow svg, visual chart |
| `front-end-checklist` | [Front-End Checklist](https://github.com/thedaviddias/Front-End-Checklist) | skill | frontend, accessibility, qa | frontend checklist, accessibility audit, wcag, html audit, launch checklist |
| `blog-template` | [Openblog Template](https://github.com/danielcgilibert/blog-template) | app | template, blog, astro | blog template, astro blog, seo blog |
| `design-resources` | [Design Resources for Developers](https://github.com/bradtraversy/design-resources-for-developers) | reference | design, reference | free icons, stock photos, css frameworks, ui kits, free fonts |
| `awesome-web-design` | [Awesome Web Design](https://github.com/nicolesaidy/awesome-web-design) | reference | design, reference | web design inspiration, typography guide, prototyping tools |
| `unslop` | [Unslop](https://github.com/heydamir/unslop) | skill | design, frontend, ui | unslop, ai looking ui, vibecoded ui, make the page look designed, redesign page, generic ai design |

## coding

| ID | Repo | Type | Tags | Triggers |
|---|---|---|---|---|
| `ponytail` | [Ponytail](https://github.com/DietrichGebert/ponytail) | skill | coding, simplicity, code-review | ponytail, yagni, minimal code, no bloat, lazy senior dev, keep it simple |
| `rea` | [REA (Reverse Engineer Anything)](https://github.com/morluto/rea) | skill | coding, reverse-engineering, mcp | reverse engineer, decompile, inspect binary, inspect electron app, clone app feature |
| `onyx` | [Onyx](https://github.com/onyx-dot-app/onyx) | app | rag, knowledge-base, self-hosted | onyx, enterprise rag, company knowledge base, self-hosted chat |
| `awesome-llm-apps` | [Awesome LLM Apps](https://github.com/Shubhamsaboo/awesome-llm-apps) | skill | llm, agents, coding | rag template, multi-agent example, llm app starter, mcp agent example, commit history, dependency problems, scope creep, first read of a codebase |
| `security-audit` | [Cloudflare Security Audit](https://github.com/cloudflare/security-audit-skill) | skill | security, code-review, audit | security audit, security review, vulnerability scan, threat model, find security bugs |

## video

| ID | Repo | Type | Tags | Triggers |
|---|---|---|---|---|
| `hyperframes` | [HyperFrames](https://github.com/heygen-com/hyperframes) | skill | video, motion-graphics | hyperframes, programmatic video, html to video, motion graphics video, render mp4 |
| `stickman-video-director` | [Stickman Video Director](https://github.com/kaomei/stickman-video-director) | skill | video, storyboard | stickman video, faceless video, storyboard, animated explainer |
| `ffmpeg` | [FFmpeg](https://github.com/FFmpeg/FFmpeg) | cli | video, audio, media | ffmpeg, convert video, trim video, extract audio, merge video, compress mp4 |
| `cap` | [Cap](https://github.com/CapSoftware/Cap) | app | video, screen-recording | screen recorder, loom alternative, record screen |
| `freevideo` | [FreeVideo](https://github.com/FlashML-org/FreeVideo) | app | video, ai-video, local | local ai video, generate video locally, comfyui video |

## audio

| ID | Repo | Type | Tags | Triggers |
|---|---|---|---|---|
| `whisper` | [Whisper](https://github.com/openai/whisper) | cli | audio, speech-to-text, subtitles | whisper, transcribe audio, speech to text, generate subtitles, srt |
| `edge-tts` | [Edge-TTS](https://github.com/rany2/edge-tts) | cli | audio, text-to-speech | edge-tts, text to speech, tts, voiceover, narrate script |
| `vibevoice` | [VibeVoice](https://github.com/microsoft/VibeVoice) | app | audio, text-to-speech, podcast | vibevoice, multi-speaker tts, podcast voice, long-form audio transcription |

## content

| ID | Repo | Type | Tags | Triggers |
|---|---|---|---|---|
| `last30days` | [Last 30 Days](https://github.com/mvanhorn/last30days-skill) | skill | research, trends | last 30 days, recent trends, reddit research, hacker news trends, what people are saying |
| `humanizer` | [Humanizer](https://github.com/blader/humanizer) | skill | writing, editing | humanize, remove ai tone, sound human, rewrite naturally |
| `youtube-agent-skill` | [YouTube Agent Skill](https://github.com/Jakeschincariol/youtube-agent-skill) | skill | youtube, social, video | youtube script, youtube hook, video title, thumbnail idea, youtube retention, youtube chapters |
| `linkedin-agent-skill` | [LinkedIn Agent Skill](https://github.com/Jakeschincariol/linkedin-agent-skill) | skill | linkedin, social | linkedin post, linkedin hook, linkedin profile, linkedin content, linkedin carousel |
| `marketingskills` | [Marketing Skills](https://github.com/coreyhaines31/marketingskills) | skill | marketing, copywriting, growth, cro | marketing plan, copywriting, conversion rate optimization, landing page copy, cold email, pricing page, launch plan, ab test |

## career

| ID | Repo | Type | Tags | Triggers |
|---|---|---|---|---|
| `ai-job-search` | [AI Job Search](https://github.com/ai-job-search-dev/ai-job-search) | skill | career, jobs, resume | job search, find jobs, tailor resume, cover letter, interview prep, linkedin jobs |

## data

| ID | Repo | Type | Tags | Triggers |
|---|---|---|---|---|
| `google-maps-scraper` | [Google Maps Scraper](https://github.com/gosom/google-maps-scraper) | skill | scraping, leads, maps | scrape google maps, local business leads, extract places, maps scraper |
| `scrapling` | [Scrapling](https://github.com/D4Vinci/Scrapling) | skill | scraping, crawler, data | scrape website, web scraping, crawl website, extract data from website, bypass anti-bot |
| `prism-download-manager` | [Prism Download Manager](https://github.com/FortoGraphy/prism-download-manager) | app | downloads, desktop | download manager, idm alternative, torrent downloader |
| `clipit-cli` | [ClipIt (Web-to-Markdown CLI)](https://github.com/vladiliescu/clipit) | cli | scraping, markdown | clip webpage, url to markdown, scrape page to markdown |
| `clipit-linux` | [ClipIt (Linux Clipboard Manager)](https://github.com/CristianHenzel/ClipIt) | app | clipboard, linux, desktop | linux clipboard manager, gtk clipboard |

## reference

| ID | Repo | Type | Tags | Triggers |
|---|---|---|---|---|
| `awesome` | [Awesome](https://github.com/sindresorhus/awesome) | reference | reference | awesome list, find curated list |
| `build-your-own-x` | [Build Your Own X](https://github.com/codecrafters-io/build-your-own-x) | reference | reference, learning | build from scratch, how x works tutorial |
| `public-apis` | [Public APIs](https://github.com/public-apis/public-apis) | reference | reference, api | free api, find public api |
| `free-programming-books` | [Free Programming Books](https://github.com/EbookFoundation/free-programming-books) | reference | reference, learning | free programming book, coding course |
| `free-for-dev` | [Free for Dev](https://github.com/ripienaar/free-for-dev) | reference | reference, hosting | free hosting, free tier saas, free cloud |
| `app-ideas` | [App Ideas](https://github.com/florinpop17/app-ideas) | reference | reference, ideas | project ideas, coding practice app |

## desktop-agent

| ID | Repo | Type | Tags | Triggers |
|---|---|---|---|---|
| `jarvis` | [Jarvis](https://github.com/EricTechPro/jarvis) | app | voice, computer-use, desktop | jarvis, talk to my computer, voice assistant for desktop, ai that sees my screen |
| `opensky` | [Opensky](https://github.com/saadkamal/opensky) | app | voice, computer-use, desktop, offline | control my computer by voice, skydive alternative, desktop ai agent, offline voice control |
| `roamies` | [Roamies](https://github.com/KenKaiii/Roamies) | app | desktop, companion, reminders | desktop pet, ai sidekick on screen, desktop companion, remind me on screen |
| `open-skydive` | [Open Skydive](https://github.com/Anil-matcha/open-skydive) | app | voice, computer-use, macos | open skydive, voice screen agent, say it and my mac does it |

## ai

| ID | Repo | Type | Tags | Triggers |
|---|---|---|---|---|
| `prompt-master` | [Prompt Master](https://github.com/nidhinjs/prompt-master) | skill | prompts, ai | write a prompt, improve prompt, prompt for gemini, prompt for codex, brief another ai agent, fix my prompt |

## development

| ID | Repo | Type | Tags | Triggers |
|---|---|---|---|---|
| `jeffallan-skills` | [Full-stack skills (chosen 10)](https://github.com/Jeffallan/claude-skills) | skill | wordpress, testing, playwright, code-review, c++, python, sql | wordpress plugin, wordpress theme, playwright test, test plan, code review, secure code, c++ code, python code, javascript code, sql query, code documentation |

## security

| ID | Repo | Type | Tags | Triggers |
|---|---|---|---|---|
| `skillhawk` | [SkillHawk](https://github.com/Berserk-hub150/skillhawk) | cli | security, skills, mcp | scan a skill, is this skill safe, check skill before install, skill security, mcp config security |
