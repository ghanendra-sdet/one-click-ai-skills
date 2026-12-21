# Architecture

One registry describes every source. Everything else reads it.

```text
inventory/sources.json     the 98 original URLs, in order
inventory/curation.json    facts written by hand after reading each repository
inventory/upstream.json    what the GitHub API returned (commit, release, licence, files)
        │  npm run records
        ▼
registry/repositories/     one record per source        registry/capabilities.json   what can be done
        │                                                          │
        └──────────────► lib/registry.mjs (load, schema and reference checks) ◄────┘
                                   │
   search ─ router ─ dependencies ─ snapshots ─ agents and MCP ─ project index
                                   │
                       bin/one-click-ai-skills.mjs
```

`registry.json` is the older one-click install list. It is still what `install` uses. The two are linked by repository address, so nothing is described twice.

## Why JSON files and no database

The tool has no dependencies and runs on Node 18, which has no built-in SQLite. The whole registry loads in milliseconds, and a file per source gives readable diffs.

## Router

`route "<request>"` works in five steps:

1. **Rank capabilities.** The words of the request are stemmed, widened with related words and scored (BM25) against each capability's everyday vocabulary. Matching phrases count extra. Common words such as "page" or "month" count less.
2. **Look at the project.** Languages, frameworks, test tools and MCP servers in the folder adjust the scores.
3. **Keep few.** Only the best capability and close runners-up stay, four at most. A supporting one, such as a code graph for a diagram, is added when the request calls for it.
4. **Pick one source each.** Fit counts most. Installed, local and free sources rank higher; a missing key or program ranks lower. Sources you name win, and sources you rule out are dropped.
5. **Return a plan.** Each step has the files to read, what is missing, other options and how to check the result. If nothing fits, it says so.

Word matching misses unusual wording. The calling agent understands language better, so the `one-click-router` skill tells it to check the answer and, if needed, choose from `capabilities --json` and run `route --capabilities a,b`. No embedding API is used.

## Local copies

| Tier | Kept | Used for |
|---|---|---|
| A | Skills, instructions, licence | Skill sources |
| B | Text source, licence | Small tools and reading lists |
| C | Documentation, install definition, licence | Large applications |
| D | Link only | No usable licence, or a hosted service |

A copy is built in a temporary folder at an exact commit. It becomes current only after every file matches its SHA-256 checksum and the licence is the expected one. The last three versions stay for rollback. Images, media, binaries, symbolic links and files over 1 MB are left out.

`sources sync` uses the commit recorded in the registry. Only `--latest` moves to a newer one. If the licence changed or disappeared, the update is refused and the old copy stays.

## Agents

| Agent | Skills folder | MCP settings |
|---|---|---|
| Claude Code | `~/.claude/skills` | through `claude mcp` |
| OpenAI Codex | `~/.codex/skills` | `~/.codex/config.toml` |
| Gemini CLI | `~/.gemini/skills` | `~/.gemini/settings.json` |
| GitHub Copilot CLI | `~/.copilot/skills` | `~/.copilot/mcp-config.json` |
| Cursor | reads the Claude, Codex or shared copy | `~/.cursor/mcp.json` |
| Windsurf / Devin | `~/.config/devin/skills` | `~/.config/devin/mcp_config.json`, local servers only |

Every installed skill carries a marker with its source, commit and a hash of its content. If you edit a skill, the hash no longer matches and updates leave it alone.
