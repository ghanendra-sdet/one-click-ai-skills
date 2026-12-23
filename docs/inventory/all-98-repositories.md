# All 102 repositories

_Generated from `registry/` by `npm run docs`. Do not edit by hand._

What each source is, what it needs and what is kept on your computer. "Checked" is the date the repository was last read through the GitHub API.

| Type | Main type | Also counts as |
|---|---|---|
| skill | 44 | 26 |
| tool | 20 | 23 |
| agent | 11 | 15 |
| mcp | 4 | 16 |
| api | 1 | 13 |
| knowledge | 16 | 16 |
| plugin | 6 | 18 |

Each repository has exactly one main type, so the first number column adds up to the total. "Also counts as" may name a repository more than once.

## 1. Explainer Video

https://github.com/doorlessai/explainer-video

Turns one prompt into a finished 1080p explainer MP4 with voice, captions and sound, using 132 deterministic Three.js, WebGL and Canvas templates modelled on popular YouTube channel styles.

- **Use it for:** Explainer videos; product launch clips; YouTube Shorts
- **Type:** skill (also tool)
- **Capabilities:** video-creation
- **Get it:** `npx skills add doorlessai/explainer-video`
- **Needs:** node, ffmpeg
- **Price:** Free
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md; Claude Code plugin
- **Local copy:** Skills and instructions kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `54a75ec`, no releases. Checked 2026-12-21
- **Limits:** Renders locally; no paid video API needed. Large repository because of its media examples.

## 2. Graphify

https://github.com/Graphify-Labs/graphify

Parses a codebase with tree-sitter into a queryable knowledge graph of modules, calls and dependencies, stored inside the project. Code parsing is local and uses no LLM.

- **Use it for:** Understand an unfamiliar codebase; trace dependencies; give an agent reusable project context
- **Type:** tool (also skill, knowledge, mcp)
- **Capabilities:** code-graph, architecture-analysis, context-saving
- **Get it:** `uv tool install graphifyy`
- **Needs:** python, uv, GEMINI_API_KEY (Google Gemini, optional), OPENAI_API_KEY (OpenAI, optional), ANTHROPIC_API_KEY (Anthropic, optional)
- **Price:** Free, paid extras
- **Licence:** Apache-2.0
- **Agents:** any agent that reads SKILL.md; any agent with MCP; Claude Code plugin; Gemini extension
- **Local copy:** Definition, licence and documentation kept locally. Apache-2.0 allows copying with the licence text kept
- **Upstream:** active, commit `2229fd5`, release v0.9.132. Checked 2026-12-21
- **Limits:** Docs, PDFs and images need an LLM to extract. The hosted MCP server at api.graphify.com needs an account; the CLI does not.

## 3. ECC

https://github.com/affaan-m/ecc

A large cross-agent engineering harness: hundreds of skills plus sub-agents, commands and hooks for planning, reviewing, testing and securing code in Claude Code, Codex, Cursor and others.

- **Use it for:** Set up a full engineering workflow for an agent; language-specific review and testing guidance
- **Type:** plugin (also skill, agent)
- **Capabilities:** code-review, security-audit, unit-testing, agent-orchestration, skill-discovery
- **Get it:** `npx ecc-universal@2.2.3 setup`
- **Needs:** node, git
- **Price:** Free, paid extras
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md; Claude Code plugin
- **Local copy:** Skills and instructions kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `2cf567c`, release v2.2.3. Checked 2026-12-21
- **Limits:** The hosted ECC Pro service for private repositories is paid. The full install adds hooks, so review it first.

## 4. Agentic Awesome Skills

https://github.com/sickn33/agentic-awesome-skills

A library of thousands of installable SKILL.md files covering coding, cloud, writing, marketing and operations, with a searchable catalogue and per-skill install.

- **Use it for:** Find a skill for a niche task; browse skills by topic
- **Type:** skill (also knowledge, plugin)
- **Capabilities:** skill-discovery, site-icons, github-profile, course-writing, readability
- **Get it:** `npx skills add sickn33/agentic-awesome-skills`
- **Needs:** node
- **Price:** Free
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md; Claude Code plugin
- **Local copy:** Skills and instructions kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `2edab04`, release v23.0.0. Checked 2026-12-21
- **Limits:** Community content of mixed quality. Plugin folders repeat the same skills, so only the top-level skills folder is preserved.

## 5. Harness²

https://github.com/google-research/harness2

Google Research framework that improves an agent's prompts, tools and memory recursively (propose, probe, compose) while the model weights stay fixed.

- **Use it for:** Experiment with agent harness optimisation; benchmark agent set-ups
- **Type:** agent (also tool, knowledge)
- **Capabilities:** agent-harness, ai-agent-testing
- **Get it:** `uv pip install -e .`
- **Needs:** python3.12, uv, linux, HARNESS2_CODEX_API_KEY (OpenAI Codex, optional), HARNESS2_JUDGE_API_KEY (LLM judge, optional)
- **Price:** Needs a model or data provider
- **Licence:** Apache-2.0
- **Agents:** not agent-specific
- **Local copy:** Source kept locally. Apache-2.0 allows copying with the licence text kept
- **Upstream:** active, commit `6868817`, no releases. Checked 2026-12-21
- **Limits:** Research code; upstream documents Linux and Python 3.12 only. Benchmarks need model credentials.

## 6. Decepticon

https://github.com/BitterSecurity/Decepticon

Autonomous red-team agent that plans and runs attack chains from reconnaissance to exploitation inside a Docker Compose lab, with several hundred offensive-security playbooks.

- **Use it for:** Authorised red-team exercises; adversary emulation in a lab
- **Type:** agent (also skill, tool)
- **Capabilities:** penetration-testing
- **Get it:** `curl -fsSL https://decepticon.red/install | bash`
- **Needs:** docker, python, OPENAI_API_KEY (LLM provider, required)
- **Price:** Needs a model or data provider
- **Licence:** Apache-2.0
- **Agents:** any agent that reads SKILL.md
- **Local copy:** Definition, licence and documentation kept locally. Apache-2.0 allows copying with the licence text kept
- **Upstream:** active, commit `6d251a5`, release v2.2.2. Checked 2026-12-21
- **Limits:** Offensive tool: use only on systems you are authorised to test. Its exploit playbooks are not copied by default. The installer is a piped shell script, so read it first.

## 7. OpenAI Codex Plugins

https://github.com/openai/plugins

OpenAI's curated examples of Codex plugins, including Figma, Notion, Vercel, Twilio, Zoom, Shopify and life-science research, each with skills and connector definitions.

- **Use it for:** Connect Codex to a SaaS product; learn the Codex plugin format
- **Type:** plugin (also skill, mcp)
- **Capabilities:** skill-discovery, skill-authoring, agent-integrations
- **Get it:** Open Codex, run /plugins and pick from the marketplace
- **Needs:** codex
- **Price:** Free
- **Licence:** none found. Mixed licences per plugin, none at the repository root
- **Agents:** any agent that reads SKILL.md
- **Local copy:** Link only. No licence found, so all rights are reserved by the author
- **Upstream:** active, commit `9eb71b6`, no releases. Checked 2026-12-21
- **Limits:** No licence at the repository root and mixed licences per plugin, so nothing is copied locally. Most plugins need an account with the named service.

## 8. Claude Code Best Practice

https://github.com/shanraisshan/claude-code-best-practice

Reference guide to Claude Code features (sub-agents, commands, skills, hooks, workflows, MCP) with working examples and collected tips.

- **Use it for:** Learn how to configure Claude Code; find an example of a hook, command or sub-agent
- **Type:** knowledge (also skill)
- **Capabilities:** skill-authoring, agent-harness
- **Get it:** Read the repository
- **Needs:** nothing
- **Price:** Free
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md
- **Local copy:** Definition, licence and documentation kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `f19e055`, no releases. Checked 2026-12-21
- **Limits:** Guide material for Claude Code, not a package to install.

## 9. Gemini API Skills

https://github.com/google-gemini/gemini-skills

Google's skills that teach coding agents the current Gemini API and SDKs, including the Live API, embeddings and RAG, and media models.

- **Use it for:** Build an app on the Gemini API; keep an agent current on Gemini SDK usage
- **Type:** skill (also knowledge)
- **Capabilities:** gemini-development, llm-app-development
- **Get it:** `npx skills add google-gemini/gemini-skills`
- **Needs:** node, GEMINI_API_KEY (Google Gemini, optional)
- **Price:** Needs a model or data provider
- **Licence:** Apache-2.0
- **Agents:** any agent that reads SKILL.md; Claude Code plugin
- **Local copy:** Skills and instructions kept locally. Apache-2.0 allows copying with the licence text kept
- **Upstream:** active, commit `f4f25e3`, no releases. Checked 2026-12-21
- **Limits:** The skills are free text; running the code they produce needs a Gemini API key.

## 10. Hermes Agent

https://github.com/NousResearch/hermes-agent

Self-improving personal agent with a terminal UI and messaging gateways (Telegram, Slack, Discord, WhatsApp). It remembers preferences and turns finished tasks into reusable skills.

- **Use it for:** Run a personal assistant on a server; chat with an agent from a phone
- **Type:** agent (also skill, tool)
- **Capabilities:** personal-assistant, agent-orchestration
- **Get it:** `curl -fsSL https://hermesagent.com/install.sh | bash`
- **Needs:** python, node, git, OPENROUTER_API_KEY (OpenRouter, optional), OPENAI_API_KEY (OpenAI, optional)
- **Price:** Needs a model or data provider
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md
- **Local copy:** Definition, licence and documentation kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `207909a`, release v1.0.8. Checked 2026-12-21
- **Limits:** Needs a model provider or a local endpoint. Very large repository; install it with the upstream installer.

## 11. Matt Pocock Skills

https://github.com/mattpocock/skills

Small, composable engineering skills used daily by their author: interviewing for requirements, writing specs and tickets, TDD, diagnosing bugs, codebase design, code review and handoff.

- **Use it for:** Turn a vague idea into a spec; test-driven development; improve module design
- **Type:** skill (also plugin)
- **Capabilities:** requirements, code-review, debugging, unit-testing, refactoring, session-handoff, project-planning
- **Get it:** `npx skills@latest add mattpocock/skills`
- **Needs:** node
- **Price:** Free
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md; Claude Code plugin
- **Local copy:** Skills and instructions kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `6634aff`, release v1.3.2. Checked 2026-12-21
- **Limits:** Some skills live in an in-progress folder upstream and may change.

## 12. Claude BugHunter

https://github.com/elementalsouls/Claude-BugHunter

Bundle of 88 bug-bounty and external red-team skills built from cited public vulnerability reports, with engagement scaffolding and Burp MCP integration.

- **Use it for:** Bug-bounty research within scope; authorised web application testing
- **Type:** skill (also knowledge)
- **Capabilities:** penetration-testing, security-audit
- **Get it:** `/plugin marketplace add elementalsouls/Claude-BugHunter`
- **Needs:** claude, python, HACKERONE_API_TOKEN (HackerOne, optional)
- **Price:** Free
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md; Claude Code plugin
- **Local copy:** Definition, licence and documentation kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `f2fbee5`, release v2.1.1. Checked 2026-12-21
- **Limits:** Offensive content: use only on targets where you have permission. Skill bodies are not copied by default. Some content has a separate content licence.

## 13. last30days

https://github.com/mvanhorn/last30days-skill

Researches what people said about a topic in the last 30 days on Reddit, X, YouTube, Hacker News, arXiv and other sources, ranks by engagement and writes a cited brief.

- **Use it for:** Current sentiment on a product; recent developments in a technology; trend research
- **Type:** skill (also tool, api)
- **Capabilities:** trend-research, web-research
- **Get it:** `npx skills add mvanhorn/last30days-skill -g`
- **Needs:** python, node, SCRAPECREATORS_API_KEY (ScrapeCreators, optional), XAI_API_KEY (xAI, optional)
- **Price:** Free, paid extras
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md; Claude Code plugin; Gemini extension
- **Local copy:** Skills and instructions kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `d95277f`, release v5.1.2. Checked 2026-12-21
- **Limits:** Reddit, Hacker News, arXiv and some other sources need no key; X, TikTok and similar need optional paid keys.

## 14. Awesome DESIGN.md

https://github.com/VoltAgent/awesome-design-md

Collection of DESIGN.md files that describe the colours, type, spacing and components of well-known developer websites so an agent can build in that visual language.

- **Use it for:** Give an agent a visual reference; start a design system from a known style
- **Type:** knowledge (also skill)
- **Capabilities:** design-system, ui-design
- **Get it:** Copy a DESIGN.md into the project root
- **Needs:** nothing
- **Price:** Free
- **Licence:** MIT
- **Agents:** not agent-specific
- **Local copy:** Source kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `990a5dc`, no releases. Checked 2026-12-21
- **Limits:** These are analyses of other companies' sites; do not copy trademarks or pass a site off as theirs.

## 15. Google Stitch Skills

https://github.com/google-labs-code/stitch-skills

Google Labs skills for the Stitch design tool: generate screens, manage design systems, extract DESIGN.md and convert designs to React, React Native or shadcn/ui code.

- **Use it for:** Generate UI screens with Stitch; turn a Stitch design into React code
- **Type:** skill (also mcp, api)
- **Capabilities:** ui-design, design-system, frontend-build
- **Get it:** `npx skills add google-labs-code/stitch-skills`
- **Needs:** node, STITCH_API_KEY (Google Stitch, required)
- **Price:** Needs a model or data provider
- **Licence:** Apache-2.0
- **Agents:** any agent that reads SKILL.md; any agent with MCP
- **Local copy:** Skills and instructions kept locally. Apache-2.0 allows copying with the licence text kept
- **Upstream:** active, commit `10b1e07`, release v1.0. Checked 2026-12-21
- **Limits:** Needs the remote Stitch MCP server and a Stitch API key or Google Cloud sign-in.

## 16. Context Mode

https://github.com/mksglu/context-mode

Local plugin that keeps large tool output (logs, test runs, page snapshots) out of the agent's context window and makes it searchable on demand.

- **Use it for:** Long sessions that run out of context; reading large logs
- **Type:** plugin (also mcp, tool)
- **Capabilities:** context-saving
- **Get it:** `npm i -g context-mode`
- **Needs:** node24
- **Price:** Free, paid extras
- **Licence:** Elastic-2.0
- **Agents:** any agent that reads SKILL.md; Claude Code plugin; Gemini extension
- **Local copy:** Definition, licence and documentation kept locally. Elastic-2.0 is source-available: local use is allowed, offering it as a service is not
- **Upstream:** active, commit `08a3988`, release v2.2.23. Checked 2026-12-21
- **Limits:** Elastic License 2.0 (source-available, not open source). The hosted Context Mode Gateway is a paid, separate product.

## 17. ScrapingBee AI Web Scraper

https://github.com/ScrapingBee/ai-web-scraper

README-only guide to ScrapingBee's hosted AI scraping API, which extracts structured fields from a page using a plain-language instruction.

- **Use it for:** Extract structured data from protected pages through a hosted API
- **Type:** api (also knowledge)
- **Capabilities:** web-scraping
- **Get it:** Create a ScrapingBee account and call its HTTP API
- **Needs:** SCRAPINGBEE_API_KEY (ScrapingBee, required)
- **Price:** Paid service
- **Licence:** none found
- **Agents:** not agent-specific
- **Local copy:** Link only. No licence found, so all rights are reserved by the author
- **Upstream:** active, commit `4003126`, no releases. Checked 2026-12-21
- **Limits:** Contains one README and no code or licence. Useless without a ScrapingBee account. Its example uses a YOUR_API_KEY placeholder; SCRAPINGBEE_API_KEY is only the name this registry uses.

## 18. Scrapling

https://github.com/D4Vinci/Scrapling

Python scraping framework that combines fast HTTP fetching, stealth browser fetching, an adaptive parser and concurrent crawling, with a CLI, an MCP server and an agent skill.

- **Use it for:** Scrape JavaScript-heavy pages; crawl a site to Markdown; build a spider with pause and resume
- **Type:** tool (also mcp, skill)
- **Capabilities:** web-scraping
- **Get it:** `pip install "scrapling[fetchers]"`
- **Needs:** python
- **Price:** Free
- **Licence:** BSD-3-Clause
- **Agents:** any agent that reads SKILL.md; any agent with MCP
- **Local copy:** Definition, licence and documentation kept locally. BSD-3-Clause allows copying with the licence text kept
- **Upstream:** active, commit `b6d1bb2`, release v0.5.4. Checked 2026-12-21
- **Limits:** Python 3.10+. Browser fetchers need an extra "scrapling install" download. Respect robots.txt and site terms.

## 19. Crawl4AI

https://github.com/unclecode/crawl4ai

Open-source crawler that turns web pages into clean Markdown or structured JSON for RAG pipelines, run locally with Python or Docker.

- **Use it for:** Convert a site to Markdown for an LLM; structured extraction from many pages
- **Type:** tool (also api)
- **Capabilities:** web-scraping
- **Get it:** `pip install -U crawl4ai`
- **Needs:** python, OPENAI_API_KEY (LLM provider, optional), CRAWL4AI_KEY (Crawl4AI Cloud, optional)
- **Price:** Free, paid extras
- **Licence:** Apache-2.0
- **Agents:** not agent-specific
- **Local copy:** Definition, licence and documentation kept locally. Apache-2.0 allows copying with the licence text kept
- **Upstream:** active, commit `67b33bd`, release v0.9.6. Checked 2026-12-21
- **Limits:** The library is free and local; Crawl4AI Cloud is a separate credit-based service.

## 20. ScrapeGraphAI

https://github.com/ScrapeGraphAI/Scrapegraph-ai

Python library that builds scraping pipelines from a plain-language description of the data you want, using an LLM over web pages or local HTML, XML, JSON and Markdown files.

- **Use it for:** Extract fields without writing selectors; scrape pages whose layout changes
- **Type:** tool (also api)
- **Capabilities:** web-scraping
- **Get it:** `pip install scrapegraphai`
- **Needs:** python, OPENAI_API_KEY (LLM provider, optional), SGAI_API_KEY (ScrapeGraphAI cloud, optional)
- **Price:** Needs a model or data provider
- **Licence:** MIT
- **Agents:** not agent-specific
- **Local copy:** Definition, licence and documentation kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `194055e`, release v2.3.1. Checked 2026-12-21
- **Limits:** Needs an LLM: a paid key or a local model such as Ollama.

## 21. Stagehand

https://github.com/browserbase/stagehand

SDK for browser agents that mixes code with natural-language act, observe and extract calls, for TypeScript and Python.

- **Use it for:** Automate a site that has no API; extract typed data behind a login
- **Type:** tool (also agent, skill)
- **Capabilities:** browser-automation, web-scraping
- **Get it:** `npm install @browserbasehq/stagehand`
- **Needs:** node, OPENAI_API_KEY (LLM provider, required), BROWSERBASE_API_KEY (Browserbase, optional)
- **Price:** Needs a model or data provider
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md
- **Local copy:** Definition, licence and documentation kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `ac32c0f`, release @browserbasehq/stagehand@4.5.0. Checked 2026-12-21
- **Limits:** Runs on a local browser with your own LLM key; Browserbase cloud browsers are optional and paid.

## 22. Maxun

https://github.com/getmaxun/maxun

Self-hosted no-code platform that turns websites into structured APIs by recording extraction robots, with scheduling and monitoring.

- **Use it for:** No-code scraping robots; scheduled extraction to a spreadsheet or API
- **Type:** tool (also api)
- **Capabilities:** web-scraping
- **Get it:** `Clone the repository and follow its Docker Compose guide`
- **Needs:** docker
- **Price:** Free
- **Licence:** AGPL-3.0
- **Agents:** not agent-specific
- **Local copy:** Definition, licence and documentation kept locally. AGPL-3.0 allows copying with the licence text kept
- **Upstream:** active, commit `ccadb6f`, release v0.1.2. Checked 2026-12-21
- **Limits:** AGPL-3.0. Runs as a multi-service app (Postgres, MinIO, browser service).

## 23. BrowserAct Skills

https://github.com/browser-act/skills

About a hundred browser-automation skills for concrete sites and jobs (e-commerce, social listening, video platforms, lead generation) driven by the BrowserAct CLI.

- **Use it for:** Collect product or review data; monitor social posts; gather local leads
- **Type:** skill (also tool, api)
- **Capabilities:** web-scraping, browser-automation, lead-generation
- **Get it:** `npx skills add browser-act/skills`
- **Needs:** python
- **Price:** Free, paid extras
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md
- **Local copy:** Skills and instructions kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `593316a`, no releases. Checked 2026-12-21
- **Limits:** Managed proxies and more than five stealth browsers are paid. Check each site's terms before collecting data.

## 24. Spider

https://github.com/spider-rs/spider

Very fast concurrent web crawler and scraper written in Rust, with optional headless Chrome rendering, a CLI, and Node and Python bindings.

- **Use it for:** Crawl very large sites; list every URL of a site
- **Type:** tool (also mcp, api)
- **Capabilities:** web-scraping
- **Get it:** `cargo install spider_cli`
- **Needs:** rust
- **Price:** Free, paid extras
- **Licence:** MIT
- **Agents:** not agent-specific
- **Local copy:** Definition, licence and documentation kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `5fd7f5d`, release v2.54.10. Checked 2026-12-21
- **Limits:** Needs a Rust toolchain unless you use the Python or Node binding. The Spider cloud API is separate and paid.

## 25. HeadlessX

https://github.com/saifyxpro/HeadlessX

Self-hosted server and dashboard for web extraction and search, with a queue, API keys and an MCP endpoint, based on the Camoufox browser.

- **Use it for:** Run a private scraping service; give agents a self-hosted search and extract endpoint
- **Type:** tool (also mcp, skill)
- **Capabilities:** web-scraping, web-research
- **Get it:** `npm install -g @headlessx-cli/core@latest`
- **Needs:** node, docker, TAVILY_API_KEY (Tavily, optional), EXA_API_KEY (Exa, optional)
- **Price:** Free
- **Licence:** AGPL-3.0. Parts under MPL-2.0
- **Agents:** any agent that reads SKILL.md
- **Local copy:** Definition, licence and documentation kept locally. AGPL-3.0 allows copying with the licence text kept
- **Upstream:** active, commit `18446bd`, release v2.2.0. Checked 2026-12-21
- **Limits:** AGPL-3.0 (its headfox-js part is MPL-2.0). Needs Postgres and Redis. A redesign is in progress upstream.

## 26. Reverse API Engineer

https://github.com/kalil0321/reverse-api-engineer

Captures a site's browser traffic to a HAR file and has a model write a typed client for the endpoints it uses, in ten languages.

- **Use it for:** Get a client for a site with no public API; document an internal web API
- **Type:** tool (also agent, skill)
- **Capabilities:** api-reverse-engineering
- **Get it:** `uv tool install reverse-api-engineer`
- **Needs:** python, uv, node, ANTHROPIC_API_KEY (LLM provider, optional)
- **Price:** Needs a model or data provider
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md
- **Local copy:** Definition, licence and documentation kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `328823b`, release v0.18.0. Checked 2026-12-21
- **Limits:** Needs a model through an agent subscription or key. Check the site's terms first.

## 27. Freefall

https://github.com/walidboulanouar/freefall

Voice and screen agent for the desktop: you speak, it watches the screen and clicks. Works with hosted models or a local one.

- **Use it for:** Hands-free computer control; automate desktop apps with no API
- **Type:** agent (also tool)
- **Capabilities:** desktop-control
- **Get it:** `curl -fsSL https://walidboulanouar.github.io/freefall/install.sh | sh`
- **Needs:** python, OPENAI_API_KEY (LLM provider, optional), ANTHROPIC_API_KEY (LLM provider, optional)
- **Price:** Needs a model or data provider
- **Licence:** MIT
- **Agents:** not agent-specific
- **Local copy:** Definition, licence and documentation kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `67d3757`, release v0.3.0. Checked 2026-12-21
- **Limits:** macOS 14+ on Apple silicon; Windows and Linux are previews. Needs screen-recording and accessibility permission.

## 28. free-for.dev

https://github.com/ripienaar/free-for-dev

Curated list of SaaS, PaaS and IaaS products that have a real free tier for developers.

- **Use it for:** Find free hosting, databases, email or monitoring; plan a zero-cost stack
- **Type:** knowledge
- **Capabilities:** free-services
- **Get it:** Read https://free-for.dev
- **Needs:** nothing
- **Price:** Free
- **Licence:** none found
- **Agents:** not agent-specific
- **Local copy:** Link only. No licence found, so all rights are reserved by the author
- **Upstream:** active, commit `5634097`, no releases. Checked 2026-12-21
- **Limits:** No licence in the repository, so it is linked, not copied. Free tiers change; confirm on the provider's page.

## 29. Superpowers

https://github.com/obra/superpowers

A full development method as skills: brainstorm, write a plan, test-driven development, systematic debugging, sub-agent execution, code review and verification before completion.

- **Use it for:** Build a feature with discipline; debug by finding the root cause; plan before coding
- **Type:** skill (also plugin)
- **Capabilities:** project-planning, debugging, unit-testing, code-review, agent-orchestration, requirements, git-workflow, skill-authoring
- **Get it:** `/plugin install superpowers@claude-plugins-official`
- **Needs:** nothing
- **Price:** Free
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md; Claude Code plugin; Gemini extension
- **Local copy:** Skills and instructions kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `522986d`, release v7.1.0. Checked 2026-12-21
- **Limits:** Opinionated workflow: its session hook makes agents use the skills in every session when installed as a plugin.

## 30. Chrome DevTools MCP

https://github.com/ChromeDevTools/chrome-devtools-mcp

Google's MCP server and CLI that let an agent drive a live Chrome: performance traces, network and console inspection, screenshots and input, with skills for LCP, memory leaks and accessibility.

- **Use it for:** Find why a page is slow; debug a front-end error in the real browser
- **Type:** mcp (also tool, skill)
- **Capabilities:** browser-debugging, performance-testing, accessibility, browser-automation
- **Get it:** `npx -y chrome-devtools-mcp@latest`
- **Needs:** node
- **Price:** Free
- **Licence:** BSD-3-Clause
- **Agents:** any agent that reads SKILL.md; any agent with MCP; Claude Code plugin; Gemini extension
- **Local copy:** Definition, licence and documentation kept locally. BSD-3-Clause allows copying with the licence text kept
- **Upstream:** active, commit `db3c3b2`, release chrome-devtools-mcp-v1.17.0. Checked 2026-12-21
- **Limits:** Needs Chrome. Usage statistics are on by default; this registry's config turns them off. The agent can read any page open in that browser.

## 31. MarkItDown

https://github.com/microsoft/markitdown

Microsoft's Python tool that converts PDF, Word, PowerPoint, Excel, HTML, images and audio to Markdown while keeping headings, tables and links.

- **Use it for:** Feed office documents to an LLM; convert a folder of PDFs to Markdown
- **Type:** tool (also mcp)
- **Capabilities:** document-conversion
- **Get it:** `pip install "markitdown[all]"`
- **Needs:** python, AZURE_API_KEY (Azure Document Intelligence, optional)
- **Price:** Free
- **Licence:** MIT
- **Agents:** not agent-specific
- **Local copy:** Definition, licence and documentation kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `3ad018d`, release v0.1.10. Checked 2026-12-21
- **Limits:** Python 3.10 to 3.14. Reads any file the current user can read, so do not pass it untrusted paths.

## 32. n8n Workflows

https://github.com/zie619/n8n-workflows

Searchable collection of about two thousand ready n8n automation workflows (JSON), with a local browsing app.

- **Use it for:** Find a starting n8n workflow; automate a process between SaaS tools
- **Type:** plugin (also knowledge)
- **Capabilities:** workflow-automation
- **Get it:** Search https://zie619.github.io/n8n-workflows
- **Needs:** n8n
- **Price:** Free
- **Licence:** MIT
- **Agents:** not agent-specific
- **Local copy:** Definition, licence and documentation kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `94007c1`, release dmca-compliance-2025-08-14. Checked 2026-12-21
- **Limits:** You need your own n8n instance and credentials for each connected app. The project had a DMCA clean-up, so check a workflow's origin. Workflow files are not copied by default.

## 33. 21st.dev Magic MCP

https://github.com/21st-dev/magic-mcp

MCP server and skills that search 21st.dev's React component library and bring components into a project. The old package is now a proxy to the unified 21st MCP.

- **Use it for:** Add a ready-made React component; find UI inspiration from an editor
- **Type:** mcp (also api, skill)
- **Capabilities:** frontend-build, ui-design
- **Get it:** `npx @21st-dev/cli@latest init`
- **Needs:** node, TWENTY_FIRST_API_KEY (21st.dev, optional)
- **Price:** Free, paid extras
- **Licence:** ISC
- **Agents:** any agent that reads SKILL.md; any agent with MCP; Claude Code plugin
- **Local copy:** Definition, licence and documentation kept locally. ISC allows copying with the licence text kept
- **Upstream:** active, commit `4c9de1c`, release v0.2.3. Checked 2026-12-21
- **Limits:** Needs a 21st.dev sign-in (OAuth or key). AI generation needs a paid plan.

## 34. Compound Engineering

https://github.com/everyinc/compound-engineering-plugin

39 skills built around a loop of brainstorm, plan, build, review and then record what was learned, so later work starts from written project knowledge.

- **Use it for:** Structured feature work; multi-angle code review; keep lessons from each change
- **Type:** plugin (also skill, agent)
- **Capabilities:** project-planning, code-review, debugging, refactoring, architecture-analysis, git-workflow, browser-automation
- **Get it:** `/plugin marketplace add EveryInc/compound-engineering-plugin`
- **Needs:** nothing
- **Price:** Free
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md; Claude Code plugin
- **Local copy:** Skills and instructions kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `033b13e`, release compound-engineering-v3.41.0. Checked 2026-12-21
- **Limits:** Some skills commit, push or open pull requests when asked to run the whole loop.

## 35. Playwright Skill

https://github.com/lackeyjb/playwright-skill

Lets an agent write and run Playwright scripts on the fly for page checks and multi-step browser flows, with a visible browser by default.

- **Use it for:** Check a page works; automate a form; take screenshots at several sizes
- **Type:** skill (also tool)
- **Capabilities:** browser-automation, e2e-testing
- **Get it:** `npx skills add lackeyjb/playwright-skill --skill playwright-skill`
- **Needs:** node
- **Price:** Free
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md; Claude Code plugin
- **Local copy:** Skills and instructions kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `dd47a6a`, release v5.0.0. Checked 2026-12-21
- **Limits:** Downloads a Playwright browser on first use.

## 36. Sellbird

https://github.com/ethanplusai/sellbird

Sales-outreach platform run by your coding agent: finds matching companies, finds and checks the contact, writes personal cold emails, sends after approval and handles replies.

- **Use it for:** B2B prospecting; personalised cold email with approval
- **Type:** agent (also tool)
- **Capabilities:** sales-outreach, lead-generation
- **Get it:** `Clone the repository, then pip install -e .`
- **Needs:** python, SMTP_PASSWORD (Your mailbox, required), INSTANTLY_API_KEY (Instantly, optional)
- **Price:** Needs a model or data provider
- **Licence:** AGPL-3.0
- **Agents:** not agent-specific
- **Local copy:** Definition, licence and documentation kept locally. AGPL-3.0 allows copying with the licence text kept
- **Upstream:** active, commit `b9787e4`, release v0.5.0. Checked 2026-12-21
- **Limits:** AGPL-3.0. Needs a Claude or ChatGPT plan and a mailbox. Cold email is regulated: follow the law where recipients live.

## 37. REA: Reverse Engineer Anything

https://github.com/morluto/rea

Lets an agent inspect native, managed, Electron and JavaScript applications, explain how a feature works with evidence, and rebuild it for your project.

- **Use it for:** Understand a compiled app's feature; inspect an Electron app
- **Type:** tool (also skill, mcp)
- **Capabilities:** reverse-engineering
- **Get it:** `npx -y rea-agents@latest setup`
- **Needs:** node
- **Price:** Free
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md; any agent with MCP; Claude Code plugin
- **Local copy:** Definition, licence and documentation kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `88745e4`, release rea-agents-7.2.0. Checked 2026-12-21
- **Limits:** Analyse only software you are allowed to inspect. Some targets need extra tools such as a disassembler.

## 38. Ponytail

https://github.com/dietrichgebert/ponytail

Makes an agent write the smallest change that fully solves the task, with companion skills for review, audit and a technical-debt list.

- **Use it for:** Stop over-engineering; review a change for needless code
- **Type:** skill (also plugin)
- **Capabilities:** minimal-code, code-review, refactoring
- **Get it:** `npx skills add DietrichGebert/ponytail`
- **Needs:** nothing
- **Price:** Free
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md; Claude Code plugin; Gemini extension
- **Local copy:** Skills and instructions kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `c018488`, release v5.4.0. Checked 2026-12-21

## 39. Hallmark

https://github.com/nutlope/hallmark

Design skill that builds web pages from fifty themes and checks the result in a real browser against patterns that look machine-made.

- **Use it for:** Landing page that does not look AI-generated; audit a page's design
- **Type:** skill
- **Capabilities:** ui-design, frontend-build
- **Get it:** `npx skills add nutlope/hallmark -g`
- **Needs:** node
- **Price:** Free
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md; Claude Code plugin
- **Local copy:** Skills and instructions kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `04977e1`, no releases. Checked 2026-12-21
- **Limits:** Browser checks need puppeteer-core and Chrome. Photos it links keep their own licences.

## 40. Impeccable

https://github.com/pbakaus/impeccable

Design skill with critique, audit and polish commands, plus a detector with 63 fixed rules that flags generic or poor UI in code or on a live page.

- **Use it for:** Improve an existing interface; block weak UI in CI
- **Type:** skill (also tool, plugin)
- **Capabilities:** ui-design, design-review, frontend-build
- **Get it:** `npx impeccable install`
- **Needs:** node
- **Price:** Free
- **Licence:** Apache-2.0
- **Agents:** any agent that reads SKILL.md; Claude Code plugin
- **Local copy:** Skills and instructions kept locally. Apache-2.0 allows copying with the licence text kept
- **Upstream:** active, commit `cd6468b`, release engine-v0.1.55. Checked 2026-12-21
- **Limits:** The detector needs no LLM or key.

## 41. UI UX Pro Max

https://github.com/nextlevelbuilder/ui-ux-pro-max-skill

Searchable design database (styles, palettes, font pairs, layouts, chart types) with a generator that proposes a full design system for a product type.

- **Use it for:** Choose colours and fonts; create a design system; design a dashboard
- **Type:** skill (also knowledge)
- **Capabilities:** ui-design, design-system, brand, presentation
- **Get it:** `/plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill`
- **Needs:** python
- **Price:** Free
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md; Claude Code plugin
- **Local copy:** Skills and instructions kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `80b938e`, release v2.15.0. Checked 2026-12-21

## 42. Diagram Design

https://github.com/cathrynlavery/diagram-design

Draws 54 types of diagram (architecture, sequence, flow, quadrant and more) as one self-contained HTML and SVG file in your brand colours.

- **Use it for:** Architecture diagram; sequence diagram; process flow for a document
- **Type:** skill
- **Capabilities:** diagram-design
- **Get it:** `npx skills add cathrynlavery/diagram-design`
- **Needs:** nothing
- **Price:** Free
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md; Claude Code plugin
- **Local copy:** Skills and instructions kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `95425dd`, no releases. Checked 2026-12-21
- **Limits:** PNG and PDF export needs Playwright with Chromium.

## 43. Humanizer

https://github.com/blader/humanizer

Rewrites AI-sounding English so it reads as if the author wrote it, without changing the facts.

- **Use it for:** Polish a draft; remove filler and AI phrasing
- **Type:** skill
- **Capabilities:** humanize-text, readability
- **Get it:** `npx skills add blader/humanizer`
- **Needs:** nothing
- **Price:** Free
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md; Claude Code plugin
- **Local copy:** Skills and instructions kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `772ddef`, release v5.0.2. Checked 2026-12-21
- **Limits:** English prose only.

## 44. Onyx

https://github.com/onyx-dot-app/onyx

Self-hosted team assistant that indexes 50+ workplace apps with their permissions and answers questions over that knowledge.

- **Use it for:** Company-wide search; private chat over internal documents
- **Type:** tool (also knowledge, agent)
- **Capabilities:** enterprise-search
- **Get it:** `curl -fsSL https://onyx.app/install_onyx.sh | bash`
- **Needs:** docker, OPENAI_API_KEY (LLM provider, optional)
- **Price:** Free, paid extras
- **Licence:** MIT. "ee" folders use the Onyx Enterprise License
- **Agents:** any agent that reads SKILL.md
- **Local copy:** Definition, licence and documentation kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `00b299e`, release v5.2.9. Checked 2026-12-21
- **Limits:** MIT except the "ee" folders, which use the Onyx Enterprise License and are never copied. Full mode is heavy; Lite mode cannot index documents.

## 45. Career-Ops

https://github.com/career-ops-hq/career-ops

Job-search agent that scans postings, scores fit against your CV, tailors applications and tracks them.

- **Use it for:** Find matching jobs; tailor a CV; track applications
- **Type:** agent (also skill, tool)
- **Capabilities:** job-search
- **Get it:** `npx @santifer/career-ops init`
- **Needs:** node, ANTHROPIC_API_KEY (LLM provider, optional), APIFY_TOKEN (Apify, optional)
- **Price:** Needs a model or data provider
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md; Claude Code plugin; Gemini extension
- **Local copy:** Definition, licence and documentation kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `d813ed4`, release career-ops-v2.0.0. Checked 2026-12-21
- **Limits:** Runs on an agent subscription, a key or a local model. PDF output needs Playwright.

## 46. Addy Osmani Agent Skills

https://github.com/addyosmani/agent-skills

26 engineering skills across the whole cycle, from idea and spec to build, test, review and release, each ending with required evidence.

- **Use it for:** Spec-driven development; performance work; release checklist; security hardening
- **Type:** skill (also plugin)
- **Capabilities:** code-review, debugging, unit-testing, performance-testing, security-audit, api-design, technical-writing, project-planning, requirements, ci-cd, frontend-build, accessibility, git-workflow, refactoring, observability, browser-debugging, bot-protection
- **Get it:** `npx skills add addyosmani/agent-skills`
- **Needs:** node
- **Price:** Free
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md; Claude Code plugin
- **Local copy:** Skills and instructions kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `6d9652e`, release 0.6.20. Checked 2026-12-21

## 47. Context7

https://github.com/upstash/context7

Fetches current, version-specific library documentation and code examples into the agent's context, through an MCP server or CLI.

- **Use it for:** Use the right API of a fast-moving library; avoid outdated code examples
- **Type:** mcp (also tool, api, skill)
- **Capabilities:** library-docs
- **Get it:** `npx ctx7 setup`
- **Needs:** node, CONTEXT7_API_KEY (Context7, optional)
- **Price:** Free, paid extras
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md; any agent with MCP; Claude Code plugin; Gemini extension
- **Local copy:** Definition, licence and documentation kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `4045419`, release @upstash/context7-mcp@4.9.15. Checked 2026-12-21
- **Limits:** Hosted service: it cannot work offline. A free key raises the rate limit.

## 48. Strix

https://github.com/usestrix/strix

AI penetration-testing agents that run your application in a sandbox, find vulnerabilities and prove them with working proofs of concept.

- **Use it for:** Security test of your own app; block insecure code in CI
- **Type:** agent (also tool, skill)
- **Capabilities:** penetration-testing, security-audit
- **Get it:** `pip install --upgrade strix-agent`
- **Needs:** docker, python, LLM_API_KEY (LLM provider, required)
- **Price:** Needs a model or data provider
- **Licence:** Apache-2.0
- **Agents:** any agent that reads SKILL.md
- **Local copy:** Definition, licence and documentation kept locally. Apache-2.0 allows copying with the licence text kept
- **Upstream:** active, commit `6a5e4e2`, release v1.8.1. Checked 2026-12-21
- **Limits:** Test only systems you own or may test. Needs Docker, plus an LLM key or a ChatGPT sign-in.

## 49. System Design Primer

https://github.com/donnemartin/system-design-primer

Organised course on designing large-scale systems: scalability, caching, databases, consistency, plus worked interview questions and flashcards.

- **Use it for:** Learn system design; prepare for a design interview; check a trade-off
- **Type:** knowledge
- **Capabilities:** system-design, interview-prep
- **Get it:** Read the repository
- **Needs:** nothing
- **Price:** Free
- **Licence:** CC-BY-4.0
- **Agents:** not agent-specific
- **Local copy:** Source kept locally. CC-BY-4.0 allows copying with the licence text kept
- **Upstream:** active, commit `ae9bbd7`, no releases. Checked 2026-12-21
- **Limits:** CC BY 4.0: keep the attribution when reusing.

## 50. roadmap.sh

https://github.com/kamranahmedse/developer-roadmap

Source of roadmap.sh: interactive learning roadmaps, best practices and questions for developer roles and technologies.

- **Use it for:** Plan what to learn next; see the skills for a role
- **Type:** knowledge
- **Capabilities:** learning-roadmap
- **Get it:** Read https://roadmap.sh
- **Needs:** nothing
- **Price:** Free
- **Licence:** LicenseRef-roadmap.sh. Personal use only; republishing not allowed
- **Agents:** not agent-specific
- **Local copy:** Link only. The licence restricts copying the content
- **Upstream:** active, now nilbuild/developer-roadmap, commit `f9106ff`, release 4.0. Checked 2026-12-21
- **Limits:** Own licence: personal use only, content may not be republished, so it is linked, not copied. GitHub now redirects this repository to nilbuild/developer-roadmap.

## 51. Coding Interview University

https://github.com/jwasham/coding-interview-university

Multi-month computer-science study plan for software-engineering interviews, with topics, videos and practice links.

- **Use it for:** Prepare for coding interviews; learn data structures and algorithms
- **Type:** knowledge
- **Capabilities:** interview-prep, learning-roadmap
- **Get it:** Read the repository
- **Needs:** nothing
- **Price:** Free
- **Licence:** CC-BY-SA-4.0
- **Agents:** not agent-specific
- **Local copy:** Source kept locally. CC-BY-SA-4.0 allows copying with the licence text kept
- **Upstream:** active, commit `2399df2`, no releases. Checked 2026-12-21
- **Limits:** CC BY-SA 4.0: share changes under the same licence.

## 52. Anthropic Skills

https://github.com/anthropics/skills

Anthropic's own skills: create and edit Word, PDF, PowerPoint and Excel files, build MCP servers and web artifacts, test web apps, design front ends and write new skills.

- **Use it for:** Produce a .docx, .pdf, .pptx or .xlsx file; build an MCP server; write a skill
- **Type:** skill (also plugin)
- **Capabilities:** document-files, skill-authoring, mcp-building, frontend-build, ui-design, e2e-testing, presentation, technical-writing, brand
- **Get it:** `/plugin marketplace add anthropics/skills`
- **Needs:** python, node
- **Price:** Free
- **Licence:** Apache-2.0. Licence file in each skill folder, none at the root
- **Agents:** any agent that reads SKILL.md; Claude Code plugin
- **Local copy:** Skills and instructions kept locally. Only folders that carry their own licence file
- **Upstream:** active, commit `c82f95b`, no releases. Checked 2026-12-21
- **Limits:** No root licence; each skill folder carries its own licence file and only those with one are preserved.

## 53. TensorFlow

https://github.com/tensorflow/tensorflow

End-to-end machine-learning platform with stable Python and C++ APIs for training and deploying models.

- **Use it for:** Train a neural network; deploy a model to mobile or server
- **Type:** tool (also knowledge)
- **Capabilities:** machine-learning
- **Get it:** `pip install tensorflow`
- **Needs:** python
- **Price:** Free
- **Licence:** Apache-2.0
- **Agents:** any agent that reads SKILL.md
- **Local copy:** Definition, licence and documentation kept locally. Apache-2.0 allows copying with the licence text kept
- **Upstream:** active, commit `df87b47`, release v2.22.0. Checked 2026-12-21
- **Limits:** Large install; GPU support depends on the platform. Source is not copied.

## 54. prompts.chat

https://github.com/f/prompts.chat

The largest open prompt library (formerly Awesome ChatGPT Prompts), as a site, CSV, Markdown and a plugin with a prompt-search server.

- **Use it for:** Find a ready prompt; host a team prompt library
- **Type:** knowledge (also plugin, mcp)
- **Capabilities:** prompt-library
- **Get it:** Browse https://prompts.chat
- **Needs:** node
- **Price:** Free
- **Licence:** MIT AND CC0-1.0
- **Agents:** any agent that reads SKILL.md; Claude Code plugin
- **Local copy:** Definition, licence and documentation kept locally. MIT AND CC0-1.0 allows copying with the licence text kept
- **Upstream:** active, commit `0b5fb18`, no releases. Checked 2026-12-21
- **Limits:** Prompt text is CC0; site code is MIT. The self-hosted site needs a database and its own secrets.

## 55. Awesome LLM Apps

https://github.com/Shubhamsaboo/awesome-llm-apps

Runnable templates for agents, RAG, voice, MCP and multi-agent apps, plus a set of agent skills such as a dependency checker and commit archaeologist.

- **Use it for:** Start an LLM app from a working example; learn RAG or multi-agent patterns
- **Type:** knowledge (also skill, agent)
- **Capabilities:** llm-app-development, architecture-analysis, agent-orchestration
- **Get it:** Clone and run one template folder
- **Needs:** python, OPENAI_API_KEY (LLM provider, optional), GOOGLE_API_KEY (Google Gemini, optional)
- **Price:** Needs a model or data provider
- **Licence:** Apache-2.0
- **Agents:** any agent that reads SKILL.md; Claude Code plugin
- **Local copy:** Skills and instructions kept locally. Apache-2.0 allows copying with the licence text kept
- **Upstream:** active, commit `103bd4e`, no releases. Checked 2026-12-21
- **Limits:** Most templates need an LLM key; some run on local models. Only the agent skills are preserved.

## 56. System Prompts of AI Tools

https://github.com/x1xhlol/system-prompts-and-models-of-ai-tools

Collected system prompts and tool definitions attributed to commercial AI coding tools and assistants.

- **Use it for:** Study how AI products are prompted
- **Type:** knowledge
- **Capabilities:** prompt-library
- **Get it:** Read the repository
- **Needs:** nothing
- **Price:** Free
- **Licence:** GPL-3.0
- **Agents:** not agent-specific
- **Local copy:** Definition, licence and documentation kept locally. GPL-3.0 allows copying with the licence text kept
- **Upstream:** active, commit `162db92`, no releases. Checked 2026-12-21
- **Limits:** The repository is GPL-3.0, but the prompts belong to other companies and their right to be published is unclear, so only the README is kept.

## 57. Awesome MCP Servers

https://github.com/punkpeye/awesome-mcp-servers

Large categorised list of Model Context Protocol servers you can install and run yourself.

- **Use it for:** Find an MCP server for a database, cloud or app
- **Type:** knowledge (also mcp)
- **Capabilities:** mcp-discovery
- **Get it:** Read the list
- **Needs:** nothing
- **Price:** Free
- **Licence:** MIT
- **Agents:** not agent-specific
- **Local copy:** Source kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `b4ccec3`, no releases. Checked 2026-12-21
- **Limits:** Listed servers are third-party and not reviewed: check each one before use.

## 58. Fabric

https://github.com/danielmiessler/fabric

Command-line framework with a library of prompts (patterns) for real tasks such as summarising, extracting insights and improving writing, usable with many model providers.

- **Use it for:** Summarise a video or article; run a standard prompt from the shell
- **Type:** tool (also knowledge)
- **Capabilities:** prompt-library, summarize
- **Get it:** `brew install fabric-ai`
- **Needs:** go, OPENAI_API_KEY (LLM provider, optional)
- **Price:** Needs a model or data provider
- **Licence:** MIT
- **Agents:** not agent-specific
- **Local copy:** Definition, licence and documentation kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `4fab6a0`, release v1.4.622. Checked 2026-12-21
- **Limits:** Needs a model provider; Ollama works locally. The pattern files are readable without the tool.

## 59. Marketing Skills

https://github.com/coreyhaines31/marketingskills

53 marketing skills for founders: conversion optimisation, copy, SEO, analytics, ads, email, pricing, launch and growth.

- **Use it for:** Improve a landing page's conversion; plan a launch; write an email sequence
- **Type:** skill (also plugin)
- **Capabilities:** marketing-strategy, copywriting, conversion, seo-audit, sales-outreach, social-media, email-marketing, competitor-research, pricing-strategy, ads, readability
- **Get it:** `npx skills add coreyhaines31/marketingskills`
- **Needs:** nothing
- **Price:** Free
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md; Claude Code plugin
- **Local copy:** Skills and instructions kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `90606af`, release v2.14.64. Checked 2026-12-21

## 60. Claude SEO

https://github.com/AgriciDaniel/claude-seo

Full SEO audit suite: technical checks, content quality, schema, images, sitemaps, local and AI-search visibility, with parallel sub-agents and a prioritised action plan.

- **Use it for:** Audit a website; fix schema markup; check Core Web Vitals; prepare for AI Overviews
- **Type:** skill (also agent, plugin)
- **Capabilities:** seo-audit, ai-visibility, keyword-research, content-quality, structured-data, image-optimization, site-icons
- **Get it:** `/plugin marketplace add AgriciDaniel/claude-seo`
- **Needs:** python, node, DATAFORSEO_API_KEY (DataForSEO, optional)
- **Price:** Free, paid extras
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md; Claude Code plugin
- **Local copy:** Skills and instructions kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `f599db7`, release v3.0.0. Checked 2026-12-21
- **Limits:** Works without keys; Google, Moz and DataForSEO data are optional extensions.

## 61. Ryze Open SEO Skills

https://github.com/Ryze-AI-Adgent/open-seo-mcp-claude-skills

Eight SEO and AI-search skills that work from Search Console exports, or from live Search Console and Analytics data through Ryze's hosted connector.

- **Use it for:** Prioritise fixes from Search Console data; compare rankings between periods
- **Type:** skill (also mcp, api)
- **Capabilities:** seo-audit, ai-visibility, keyword-research
- **Get it:** `claude mcp add ryze --transport http https://connector.get-ryze.ai/mcp`
- **Needs:** nothing
- **Price:** Free, paid extras
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md; any agent with MCP; Claude Code plugin
- **Local copy:** Skills and instructions kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `8a41725`, no releases. Checked 2026-12-21
- **Limits:** Live data needs an active Ryze plan or trial. The skills work on exported files without it.

## 62. Aaron Marketing Skills

https://github.com/aaron-he-zhu/aaron-marketing-skills

120 marketing skills in seven disciplines (narrative, search, social, ads, lifecycle and more) sharing one hand-over contract and scoring gates.

- **Use it for:** Run a full campaign; score content before release; keyword research
- **Type:** skill (also agent, plugin)
- **Capabilities:** marketing-strategy, keyword-research, ads, social-media, email-marketing
- **Get it:** `/plugin marketplace add aaron-he-zhu/aaron-marketing-skills`
- **Needs:** python
- **Price:** Free
- **Licence:** Apache-2.0
- **Agents:** any agent that reads SKILL.md; Claude Code plugin
- **Local copy:** Skills and instructions kept locally. Apache-2.0 allows copying with the licence text kept
- **Upstream:** active, commit `f1a9d5c`, release v20.2.0. Checked 2026-12-21
- **Limits:** Every skill works with data you paste in; connectors are optional.

## 63. Illyism SEO Skills

https://github.com/Illyism/seo-skills

32 SEO skills that end in a change in your repository: on-page fixes, internal linking, content refreshes, comparison pages and Search Console work.

- **Use it for:** Refresh an old post; fix titles; build internal links
- **Type:** skill (also mcp)
- **Capabilities:** seo-audit, keyword-research, link-building, content-quality, blog-writing
- **Get it:** `npx skills add Illyism/seo-skills`
- **Needs:** node, AHREFS_API_KEY (Ahrefs, optional), DATAFORSEO_API_KEY (DataForSEO, optional)
- **Price:** Free, paid extras
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md; Claude Code plugin; Gemini extension
- **Local copy:** Skills and instructions kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `2a9cbc6`, release v1.5.2. Checked 2026-12-21
- **Limits:** Ahrefs and DataForSEO skills need paid keys.

## 64. OpenSEO

https://github.com/every-app/open-seo

Open-source alternative to Semrush and Ahrefs: keyword, rank, backlink and competitor data through an app, an MCP server and skills.

- **Use it for:** Keyword research; track rankings; analyse a competitor
- **Type:** tool (also skill, mcp, api)
- **Capabilities:** keyword-research, competitor-research, link-building, ai-visibility
- **Get it:** `npx skills add every-app/open-seo`
- **Needs:** node, DATAFORSEO_API_KEY (DataForSEO, required)
- **Price:** Needs a model or data provider
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md; any agent with MCP; Claude Code plugin
- **Local copy:** Skills and instructions kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `90ec204`, release v0.1.36. Checked 2026-12-21
- **Limits:** Needs a pay-as-you-go DataForSEO key, or the hosted plan at about $10 a month.

## 65. GEOFlow

https://github.com/yaojingang/GEOFlow

Self-hosted PHP platform for company content operations: knowledge import, AI article production, quality gates, human approval, multi-site publishing and AI-visibility analytics.

- **Use it for:** Run a content site with approval steps; generate GEO content from company knowledge
- **Type:** tool (also agent)
- **Capabilities:** ai-visibility, content-operations
- **Get it:** `docker compose up -d`
- **Needs:** docker, OPENAI_API_KEY (LLM provider, required)
- **Price:** Needs a model or data provider
- **Licence:** AGPL-3.0
- **Agents:** any agent that reads SKILL.md
- **Local copy:** Definition, licence and documentation kept locally. AGPL-3.0 allows copying with the licence text kept
- **Upstream:** active, commit `b132662`, release v3.2.1. Checked 2026-12-21
- **Limits:** AGPL-3.0. Main documentation is Chinese. Needs an AI model provider.

## 66. ALwrity

https://github.com/ALwrity/ALwrity

Self-hosted AI marketing platform (FastAPI and React) that plans, writes and optimises blogs, stories, video and podcasts from one brand profile.

- **Use it for:** Content calendar and drafting in one web app
- **Type:** tool (also agent)
- **Capabilities:** content-operations, blog-writing
- **Get it:** `Clone the repository, then pip install -r requirements.txt`
- **Needs:** python, node, GEMINI_API_KEY (Google Gemini, optional), HF_TOKEN (Hugging Face, optional)
- **Price:** Needs a model or data provider
- **Licence:** MIT. README claims MIT; no licence file
- **Agents:** not agent-specific
- **Local copy:** Link only. A licence is claimed in the README but there is no licence file
- **Upstream:** active, commit `d1ab031`, no releases. Checked 2026-12-21
- **Limits:** The README says MIT but the repository has no licence file, so nothing is copied until that is settled.

## 67. Awesome SEO

https://github.com/i365dev/awesome-seo

Short curated reference list of SEO guides, tools and official documentation for site owners.

- **Use it for:** Find an official SEO source; learn SEO basics
- **Type:** knowledge
- **Capabilities:** seo-reference, learning-roadmap
- **Get it:** Read the list
- **Needs:** nothing
- **Price:** Free
- **Licence:** MIT
- **Agents:** not agent-specific
- **Local copy:** Source kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `475199f`, no releases. Checked 2026-12-21

## 68. Awesome Digital Marketing

https://github.com/paulbradish/awesome-digital-marketing

Curated list of digital-marketing guides, tools and services by discipline, from ABM to SEO.

- **Use it for:** Compare marketing tools; find reading on a channel
- **Type:** knowledge
- **Capabilities:** marketing-reference
- **Get it:** Read the list
- **Needs:** nothing
- **Price:** Free
- **Licence:** CC0-1.0
- **Agents:** not agent-specific
- **Local copy:** Source kept locally. CC0-1.0 allows copying with the licence text kept
- **Upstream:** active, commit `cd168fa`, no releases. Checked 2026-12-21

## 69. Claude Blog

https://github.com/AgriciDaniel/claude-blog

Blog-writing skill set that researches current sources, writes, checks SEO, has a separate reviewer score the post and blocks it below 90 out of 100.

- **Use it for:** Write a sourced blog post; review a draft; plan a content calendar
- **Type:** skill (also agent, plugin)
- **Capabilities:** blog-writing, content-quality
- **Get it:** `/plugin marketplace add AgriciDaniel/claude-blog`
- **Needs:** python
- **Price:** Free
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md; Claude Code plugin
- **Local copy:** Skills and instructions kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `c513e54`, release v2.4.1. Checked 2026-12-21
- **Limits:** Python 3.11.5+. Optional extras render HTML, PDF and screenshots.

## 70. Article Writing Skills

https://github.com/IrtezaAsadRizvi/article-writing-skills

Two writing skills that model how well-known engineers and researchers explain ideas, for example a first-principles, code-forward style.

- **Use it for:** Write a technical article in a clear teaching style
- **Type:** skill (also knowledge)
- **Capabilities:** technical-writing, blog-writing
- **Get it:** Copy a skill folder into your agent's skills folder
- **Needs:** nothing
- **Price:** Free
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md
- **Local copy:** Skills and instructions kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `a238fc4`, no releases. Checked 2026-12-21
- **Limits:** Small repository (two skills). Imitates a style; do not present the text as written by the person named.

## 71. Document Superpowers

https://github.com/binbinao/document-superpowers

Document-writing workflow in stages: brainstorm the audience and message, plan, write and review.

- **Use it for:** Write a long document in a controlled way
- **Type:** skill
- **Capabilities:** technical-writing
- **Get it:** Follow the README in the repository
- **Needs:** nothing
- **Price:** Free
- **Licence:** MIT. README claims MIT; no licence file
- **Agents:** any agent that reads SKILL.md
- **Local copy:** Link only. A licence is claimed in the README but there is no licence file
- **Upstream:** active, commit `a4949cc`, release v0.1.0. Checked 2026-12-21
- **Limits:** The README says MIT but there is no licence file, so nothing is copied until that is settled.

## 72. TOV Copywriter

https://github.com/visualife/copywriter

Marketing-copy skill with tone-of-voice settings and a ban on invented statistics, reviews or guarantees.

- **Use it for:** Rewrite flat marketing copy; keep a brand tone
- **Type:** skill
- **Capabilities:** copywriting
- **Get it:** Follow the README in the repository
- **Needs:** nothing
- **Price:** Free
- **Licence:** none found
- **Agents:** any agent that reads SKILL.md
- **Local copy:** Link only. No licence found, so all rights are reserved by the author
- **Upstream:** active, commit `cdaae08`, no releases. Checked 2026-12-21
- **Limits:** No licence in the repository, so it is linked, not copied.

## 73. Marketing Copy Techniques

https://github.com/dcaste/marketing-copy

63 named rhetorical and persuasion techniques that an agent filters by funnel stage and channel, then uses to write labelled copy variants.

- **Use it for:** Headlines and taglines; ad variants; email subject lines
- **Type:** skill
- **Capabilities:** copywriting, ads
- **Get it:** Copy the skill folder into your agent's skills folder
- **Needs:** nothing
- **Price:** Free
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md
- **Local copy:** Skills and instructions kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `4d0a968`, release v1.1.0. Checked 2026-12-21
- **Limits:** Runs only when you call it by name.

## 74. Claude Plugins Official

https://github.com/anthropics/claude-plugins-official

Anthropic's own Claude Code plugins, including code review, security guidance, feature development, plugin and MCP-server development, and language servers.

- **Use it for:** Add an official Claude Code plugin; learn to build a plugin
- **Type:** plugin (also skill, mcp, agent)
- **Capabilities:** skill-authoring, mcp-building, code-review, security-audit, skill-discovery
- **Get it:** `/plugin install <name>@claude-plugins-official`
- **Needs:** claude
- **Price:** Free
- **Licence:** Apache-2.0
- **Agents:** any agent that reads SKILL.md; Claude Code plugin
- **Local copy:** Skills and instructions kept locally. Apache-2.0 allows copying with the licence text kept
- **Upstream:** active, commit `c9308d8`, no releases. Checked 2026-12-21
- **Limits:** Third-party entries are being removed from its marketplace file. External plugins there keep their own terms.

## 75. Taste Skill

https://github.com/Leonxlnx/taste-skill

Front-end design skill that picks a layout, writes copy, builds the page and checks it in a browser, with sub-skills for styles and redesigns.

- **Use it for:** Build a portfolio or landing page; redesign a dashboard
- **Type:** skill (also plugin)
- **Capabilities:** ui-design, frontend-build
- **Get it:** `npx skills add Leonxlnx/taste-skill --skill design-taste-frontend`
- **Needs:** node
- **Price:** Free
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md; Claude Code plugin
- **Local copy:** Skills and instructions kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `bada7b7`, release v2.6.0. Checked 2026-12-21
- **Limits:** Scripts need Node 22+ and a Chromium browser.

## 76. Oil UI

https://github.com/oil-oil/oil-ui

UI skill for the whole cycle: new interface, three-direction comparison, screenshot recreation, renovation of an existing codebase and DESIGN.md upkeep.

- **Use it for:** Rebuild a screen from a screenshot; compare design directions
- **Type:** skill
- **Capabilities:** ui-design, design-review, design-system
- **Get it:** `npx skills add oil-oil/oil-ui --skill oil-ui`
- **Needs:** python, node
- **Price:** Free, paid extras
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md
- **Local copy:** Skills and instructions kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `456e6cf`, release v0.37.0. Checked 2026-12-21
- **Limits:** Oil UI Pro is a one-time paid add-on.

## 77. Awesome UX Skills

https://github.com/tommyjepsen/awesome-ux-skills

UX skills for Claude Code: research methods, personas, journey maps, heuristic reviews, accessibility, prioritisation and AI-interface patterns.

- **Use it for:** Plan user research; run a heuristic evaluation; map a user journey
- **Type:** skill (also knowledge)
- **Capabilities:** ux-research, design-review, accessibility
- **Get it:** Follow the README in the repository
- **Needs:** nothing
- **Price:** Free
- **Licence:** none found
- **Agents:** not agent-specific
- **Local copy:** Link only. No licence found, so all rights are reserved by the author
- **Upstream:** active, commit `4e5d092`, no releases. Checked 2026-12-21
- **Limits:** No licence in the repository, so it is linked, not copied.

## 78. QA Skills (petrkindlmann)

https://github.com/petrkindlmann/qa-skills

50 QA skills: Playwright and Cypress, API, mobile, contract, visual, performance, accessibility and security testing, test strategy, bug triage and release readiness.

- **Use it for:** Plan a test strategy; automate end-to-end tests; test payments or email flows
- **Type:** skill (also tool)
- **Capabilities:** test-strategy, e2e-testing, api-testing, mobile-testing, performance-testing, accessibility, security-audit, unit-testing, ai-agent-testing, ci-cd, visual-testing, exploratory-testing, test-data
- **Get it:** `npx skills add petrkindlmann/qa-skills`
- **Needs:** node
- **Price:** Free
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md
- **Local copy:** Skills and instructions kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `5087a34`, release v3.6.0. Checked 2026-12-21

## 79. QASkills.sh

https://github.com/PramodDutta/qaskills

QA-only skill directory with a CLI: over 400 seed skills for frameworks and test types, installable one at a time.

- **Use it for:** Find a skill for a specific test framework; bootstrap a QA stack
- **Type:** skill (also tool, knowledge)
- **Capabilities:** test-strategy, e2e-testing, api-testing, skill-discovery, mobile-testing, performance-testing
- **Get it:** `npx @qaskills/cli search <topic>`
- **Needs:** node
- **Price:** Free
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md; Claude Code plugin
- **Local copy:** Skills and instructions kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `880116f`, no releases. Checked 2026-12-21
- **Limits:** Many short skills; check the match before relying on one.

## 80. Playwright MCP

https://github.com/microsoft/playwright-mcp

Microsoft's MCP server that lets an agent operate a browser through accessibility snapshots instead of screenshots.

- **Use it for:** Drive a site from an agent; explore an app before writing tests
- **Type:** mcp (also tool)
- **Capabilities:** browser-automation, e2e-testing
- **Get it:** `npx @playwright/mcp@latest`
- **Needs:** node
- **Price:** Free
- **Licence:** Apache-2.0
- **Agents:** any agent with MCP
- **Local copy:** Source kept locally. Apache-2.0 allows copying with the licence text kept
- **Upstream:** active, commit `d999f62`, release v0.0.88. Checked 2026-12-21
- **Limits:** Upstream says coding agents may do better with the Playwright CLI and skills, which use fewer tokens.

## 81. Agent QA

https://github.com/vostride/agent-qa

AI QA engineer that tests plain-language user journeys on web, Android and iOS, keeps evidence and remembers what it learned in files in your repository.

- **Use it for:** Test a mobile or web journey without scripts; keep run evidence
- **Type:** agent (also tool, skill, mcp)
- **Capabilities:** mobile-testing, e2e-testing, exploratory-testing
- **Get it:** `npm install -D agent-qa`
- **Needs:** node24, OPENAI_API_KEY (LLM provider, optional)
- **Price:** Needs a model or data provider
- **Licence:** FSL-1.1-ALv2
- **Agents:** any agent that reads SKILL.md
- **Local copy:** Definition, licence and documentation kept locally. FSL-1.1-ALv2 is source-available: local use is allowed, offering it as a service is not
- **Upstream:** active, commit `3b0776b`, release v0.3.15. Checked 2026-12-21
- **Limits:** Functional Source License 1.1 (source-available; becomes Apache-2.0 after two years). Needs Node 24+ and a model.

## 82. QA Agent (jimmytoan)

https://github.com/jimmytoan/qa-agent

Self-hosted platform where you describe a browser test in plain language and an LLM-driven browser runs it, with screenshots, GIFs and history.

- **Use it for:** Natural-language regression checks with a dashboard
- **Type:** agent (also tool)
- **Capabilities:** e2e-testing, exploratory-testing
- **Get it:** `docker build -t qa-agent . && docker run --rm -p 8000:8000 qa-agent`
- **Needs:** docker, OPENAI_API_KEY (LLM provider, required)
- **Price:** Needs a model or data provider
- **Licence:** AGPL-3.0
- **Agents:** not agent-specific
- **Local copy:** Source kept locally. AGPL-3.0 allows copying with the licence text kept
- **Upstream:** active, commit `d35f7a4`, release v1.0. Checked 2026-12-21
- **Limits:** AGPL-3.0. Works with Azure OpenAI, OpenAI, Anthropic or Gemini.

## 83. Bug0 AI

https://github.com/bug0inc/qa-agent

Playwright library that runs plain-language test steps with AI, caches them, repairs broken steps and checks assertions with more than one model.

- **Use it for:** Regression tests in plain language inside Playwright
- **Type:** tool (also agent)
- **Capabilities:** e2e-testing
- **Get it:** `npm install @bug0/ai`
- **Needs:** node, ANTHROPIC_API_KEY (Anthropic, required), GOOGLE_GENERATIVE_AI_API_KEY (Google Gemini, required)
- **Price:** Needs a model or data provider
- **Licence:** FSL-1.1-ALv2
- **Agents:** not agent-specific
- **Local copy:** Source kept locally. FSL-1.1-ALv2 is source-available: local use is allowed, offering it as a service is not
- **Upstream:** active, commit `891f5df`, no releases. Checked 2026-12-21
- **Limits:** Functional Source License 1.1 (source-available). Listed as bug0inc/qa-agent. Needs two model providers for consensus checks.

## 84. Mobile Agent Testers

https://github.com/pierridotite/mobile-agent-testers

Runs up to twenty AI testers in parallel on Android emulators and iOS simulators in GitHub Actions, each with its own persona, language and text size.

- **Use it for:** Find layout and localisation bugs across devices
- **Type:** agent (also skill)
- **Capabilities:** mobile-testing, exploratory-testing
- **Get it:** `/plugin marketplace add pierridotite/mobile-agent-testers`
- **Needs:** claude, git, ANTHROPIC_API_KEY (Anthropic, required)
- **Price:** Needs a model or data provider
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md; Claude Code plugin
- **Local copy:** Definition, licence and documentation kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `6d0fb6f`, release v0.3.1. Checked 2026-12-21
- **Limits:** Upstream reports a median model cost of about $0.27 per phone. Runs on GitHub's runners.

## 85. Keploy

https://github.com/keploy/keploy

Records real API calls, database queries and events with eBPF and replays them as API tests with mocks, without code changes.

- **Use it for:** Generate API tests from traffic; mock dependencies in CI
- **Type:** tool (also skill)
- **Capabilities:** api-testing
- **Get it:** Follow https://keploy.io/docs
- **Needs:** linux
- **Price:** Free, paid extras
- **Licence:** Apache-2.0
- **Agents:** any agent that reads SKILL.md
- **Local copy:** Definition, licence and documentation kept locally. Apache-2.0 allows copying with the licence text kept
- **Upstream:** active, commit `a238cd1`, release v3.8.6. Checked 2026-12-21
- **Limits:** eBPF needs Linux; on macOS and Windows it runs through Docker or a VM. A hosted product is sold separately.

## 86. Awesome AI Testing

https://github.com/tugkanboz/awesome-ai-testing

Curated list of AI testing tools and reading, marked by licence and price: self-healing frameworks, natural-language tests, triage and test data.

- **Use it for:** Choose an AI testing tool
- **Type:** knowledge
- **Capabilities:** testing-reference
- **Get it:** Read the list
- **Needs:** nothing
- **Price:** Free
- **Licence:** CC0-1.0
- **Agents:** not agent-specific
- **Local copy:** Source kept locally. CC0-1.0 allows copying with the licence text kept
- **Upstream:** active, commit `e22616b`, no releases. Checked 2026-12-21

## 87. Awesome AI Agent Testing

https://github.com/chaosync-org/awesome-ai-agent-testing

Curated list of papers, benchmarks, frameworks and practices for testing autonomous AI agents.

- **Use it for:** Plan how to evaluate an AI agent; find a benchmark
- **Type:** knowledge
- **Capabilities:** ai-agent-testing, testing-reference
- **Get it:** Read the list
- **Needs:** nothing
- **Price:** Free
- **Licence:** CC0-1.0
- **Agents:** not agent-specific
- **Local copy:** Source kept locally. CC0-1.0 allows copying with the licence text kept
- **Upstream:** active, commit `e900935`, no releases. Checked 2026-12-21

## 88. VoltAgent Agent Skills List

https://github.com/VoltAgent/claude-code-skills

Hand-picked directory of agent skills published by known engineering teams and the community, with install paths for each agent.

- **Use it for:** Find an official skill from a vendor
- **Type:** knowledge (also skill)
- **Capabilities:** skill-discovery
- **Get it:** Read the list
- **Needs:** nothing
- **Price:** Free
- **Licence:** MIT
- **Agents:** not agent-specific
- **Local copy:** Source kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `ce4763d`, no releases. Checked 2026-12-21
- **Limits:** A list of links: it holds no skills itself.

## 89. Awesome Claude Skills (Composio)

https://github.com/ComposioHQ/awesome-claude-skills

Directory of Claude skills that also holds around 30 general skills and more than 800 app-connection skills for Composio's gateway.

- **Use it for:** Connect an agent to a SaaS app; find a practical skill
- **Type:** skill (also knowledge, plugin, api)
- **Capabilities:** skill-discovery, agent-integrations
- **Get it:** `See the connect-apps quick start in the README`
- **Needs:** node, COMPOSIO_API_KEY (Composio, optional)
- **Price:** Free, paid extras
- **Licence:** Apache-2.0. README claims Apache-2.0; licence files only in some skill folders
- **Agents:** any agent that reads SKILL.md
- **Local copy:** Skills and instructions kept locally. Only folders that carry their own licence file
- **Upstream:** active, commit `be2a406`, no releases. Checked 2026-12-21
- **Limits:** README states Apache-2.0 but there is no root licence file; only skill folders with their own licence file are preserved. App actions need a Composio account.

## 90. Awesome Agent Skills

https://github.com/heilcheng/awesome-agent-skills

Beginner-friendly directory of agent skills with an explanation of what skills are and how to install them in each agent.

- **Use it for:** Learn what agent skills are; pick a first skill
- **Type:** knowledge
- **Capabilities:** skill-discovery
- **Get it:** Read the list or https://agent-skill.co
- **Needs:** nothing
- **Price:** Free
- **Licence:** MIT
- **Agents:** not agent-specific
- **Local copy:** Source kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `e683b1a`, no releases. Checked 2026-12-21

## 91. Caveman

https://github.com/JuliusBrussee/caveman

Makes agents answer in very short form to cut output tokens, with extras for terse commits, reviews and context compression.

- **Use it for:** Reduce token use; get blunt, short answers
- **Type:** skill (also plugin, tool)
- **Capabilities:** concise-output, context-saving
- **Get it:** `npx skills add JuliusBrussee/caveman -g`
- **Needs:** node
- **Price:** Free
- **Licence:** Apache-2.0
- **Agents:** any agent that reads SKILL.md; Claude Code plugin; Gemini extension
- **Local copy:** Skills and instructions kept locally. Apache-2.0 allows copying with the licence text kept
- **Upstream:** active, commit `c5fea1e`, release v5.1.0. Checked 2026-12-21
- **Limits:** The separate Caveman Code app is optional.

## 92. I Have ADHD

https://github.com/ayghri/i-have-adhd

Output style that puts the action first, numbers the steps and drops filler, so answers are easy to act on.

- **Use it for:** Short, ordered instructions; less wall of text
- **Type:** skill (also plugin)
- **Capabilities:** concise-output
- **Get it:** `npx skills add ayghri/i-have-adhd`
- **Needs:** nothing
- **Price:** Free
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md; Claude Code plugin; Gemini extension
- **Local copy:** Skills and instructions kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `658a9d0`, release v0.5.0. Checked 2026-12-21
- **Limits:** Changes answer style only.

## 93. Nuwa Skill

https://github.com/alchaincyf/nuwa-skill

Researches a person's public work and distils their mental models, decision rules and voice into a reusable skill, with fifteen worked examples.

- **Use it for:** Look at a decision through a known thinker's frameworks
- **Type:** skill (also agent)
- **Capabilities:** persona-thinking
- **Get it:** `npx skills add alchaincyf/nuwa-skill`
- **Needs:** nothing
- **Price:** Free
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md
- **Local copy:** Skills and instructions kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `5512559`, release v2.0.2. Checked 2026-12-21
- **Limits:** Mostly Chinese. Output is an interpretation, not the person's words.

## 94. Claude Skills (Reza Rezvani)

https://github.com/alirezarezvani/claude-skills

Several hundred skills for engineering, product, marketing, compliance, finance and executive work, with published trigger tests.

- **Use it for:** Role-based expertise; regulatory and quality documents; executive planning
- **Type:** skill (also agent, plugin)
- **Capabilities:** compliance, corporate-operations, product-management, project-management, security-audit, system-design
- **Get it:** `npx skills add alirezarezvani/claude-skills`
- **Needs:** python
- **Price:** Free
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md; Claude Code plugin
- **Local copy:** Skills and instructions kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `40b19f3`, release v2.14.20. Checked 2026-12-21

## 95. Awesome Claude Corporate Skills

https://github.com/w95/awesome-claude-corporate-skills

166 skills sorted by company role: finance, sales, marketing, HR, legal, IT, customer success, procurement and document processing.

- **Use it for:** Financial model or report; vendor evaluation; sales call preparation
- **Type:** skill (also knowledge)
- **Capabilities:** corporate-operations, sales-outreach, document-files, project-management
- **Get it:** Copy a skill folder into your agent's skills folder
- **Needs:** nothing
- **Price:** Free
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md
- **Local copy:** Skills and instructions kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `fa794a3`, no releases. Checked 2026-12-21
- **Limits:** Collected from several authors. Finance and legal output needs expert review.

## 96. PM Skills

https://github.com/phuryn/pm-skills

72 product-management skills and 42 chained workflows in nine plugins: discovery, strategy, PRDs, prioritisation, metrics and launch.

- **Use it for:** Write a PRD; prioritise a backlog; define a North Star metric
- **Type:** skill (also plugin)
- **Capabilities:** product-management, project-management, requirements, ux-research, pricing-strategy
- **Get it:** `/plugin marketplace add phuryn/pm-skills`
- **Needs:** nothing
- **Price:** Free
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md; Claude Code plugin
- **Local copy:** Skills and instructions kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `9af7bfd`, release v2.3.0. Checked 2026-12-21

## 97. Scientific Agent Skills

https://github.com/K-Dense-AI/scientific-agent-skills

177 research skills: bioinformatics, chemistry, statistics, scientific databases, machine learning, literature review and scientific writing.

- **Use it for:** Analyse omics data; search scientific databases; write a paper section
- **Type:** skill (also tool, api)
- **Capabilities:** scientific-research, data-analysis, machine-learning, literature-review
- **Get it:** `npx skills add K-Dense-AI/scientific-agent-skills`
- **Needs:** python, uv
- **Price:** Free
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md
- **Local copy:** Skills and instructions kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `e4e38c1`, release v2.72.0. Checked 2026-12-21
- **Limits:** Skills use third-party Python packages with their own licences; some databases need a key.

## 98. Paperclip

https://github.com/paperclipai/paperclip

Node server and dashboard that runs a team of AI agents like a company: goals, org chart, budgets, approvals and task history, with the agents you already use.

- **Use it for:** Coordinate several agents; track agent cost and approvals
- **Type:** agent (also tool, skill)
- **Capabilities:** agent-orchestration
- **Get it:** `npx paperclipai@latest onboard --yes`
- **Needs:** node24, ANTHROPIC_API_KEY (LLM provider, optional), OPENAI_API_KEY (LLM provider, optional)
- **Price:** Needs a model or data provider
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md
- **Local copy:** Definition, licence and documentation kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `d075182`, release v2026.1214.0. Checked 2026-12-21
- **Limits:** Needs Node 24.11+ and agent subscriptions or keys. The cloud version is a waitlist.

## 99. Unslop

https://github.com/heydamir/unslop

Turns AI-looking pages into a designed interface: spacing, colour, type, copy, layout and motion, in that order.

- **Use it for:** Redesign a page that looks AI-generated; polish a landing page
- **Type:** skill
- **Capabilities:** ui-design
- **Get it:** `claude plugin install unslop --marketplace heydamir/unslop`
- **Needs:** nothing
- **Price:** Free
- **Licence:** CC-BY-4.0
- **Agents:** any agent that reads SKILL.md; Claude Code plugin
- **Local copy:** Skills and instructions kept locally. CC-BY-4.0 allows copying with the licence text kept
- **Upstream:** active, commit `7b01aa9`, no releases. Checked 2026-12-23
- **Limits:** Snapshots and story videos need Playwright with Chromium.

## 100. Prompt Master

https://github.com/nidhinjs/prompt-master

Writes one ready prompt for a named AI tool (LLM, coding agent, image or video AI) from a rough idea.

- **Use it for:** Brief another AI agent; fix a prompt that gives bad results
- **Type:** skill
- **Capabilities:** prompt-writing
- **Get it:** `npx skills add nidhinjs/prompt-master`
- **Needs:** nothing
- **Price:** Free
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md
- **Local copy:** Skills and instructions kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `b9f82f6`, no releases. Checked 2026-12-23
- **Limits:** Only when a prompt for a specific AI tool is asked for.

## 101. Full-stack developer skills

https://github.com/Jeffallan/claude-skills

Expert skills per language and framework: WordPress, Playwright, test plans, code review, secure code, C++, Python, JavaScript, SQL, documentation.

- **Use it for:** WordPress theme or plugin work; write Playwright tests; review code
- **Type:** skill
- **Capabilities:** wordpress-development, e2e-testing, test-planning, code-review, secure-coding
- **Get it:** `npx github:ghanendra-sdet/one-click-ai-skills install --only jeffallan-skills`
- **Needs:** nothing
- **Price:** Free
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md; Claude Code plugin
- **Local copy:** Skills and instructions kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `2a77592`, release v0.7.1. Checked 2026-12-23
- **Limits:** Only 10 of its 71 skills are installed by One Click.

## 102. SkillHawk

https://github.com/Berserk-hub150/skillhawk

Scans agent skills, MCP configs and agent instructions for unsafe commands, secret access and hidden instructions before install.

- **Use it for:** Check a skill before installing it; scan all installed skills
- **Type:** tool
- **Capabilities:** skill-security
- **Get it:** `npm install -g github:Berserk-hub150/skillhawk#5161f4aacaad0cf24545a8a8d431a23077ffff28`
- **Needs:** node
- **Price:** Free
- **Licence:** MIT
- **Agents:** any agent that reads SKILL.md
- **Local copy:** Source kept locally. MIT allows copying with the licence text kept
- **Upstream:** active, commit `5161f4a`, release v0.2.1. Checked 2026-12-23
- **Limits:** Pattern based: flags safety rules that mention .env as findings; read each hit.
