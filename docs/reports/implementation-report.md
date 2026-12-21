# Implementation report

Checked on 22 December 2026, on macOS with Node 24 and Node 18. All installs ran in temporary home folders.

## Acceptance table

| Requirement | Result | Evidence |
|---|---|---|
| Exactly 98 unique sources | Pass | `inventory validate` and `test/inventory.test.mjs` |
| Every source has a record | Pass | 98 files in `registry/repositories/`, compared with `inventory/sources.json` |
| No duplicate identities | Pass | Checked by the validator, including renamed repositories |
| Classification and description | Pass, with a limit | Each record has a main type and a description, based on README, file tree and GitHub data. The 98 programs were not all run. |
| API, pricing and licence recorded | Pass, with a limit | Recorded per source. Prices and free limits change, so check them before paying. |
| Registry persists | Pass | Files in the package, state in `~/.one-click-ai-skills` |
| Eligible sources preserved | Pass | 90 of 90 synced and verified (391 MB, about 5,900 skills) |
| Versions compared | Pass | `sources check` against live GitHub: 7 sources had newer commits |
| Integrity | Pass | SHA-256 per file; tests change a file and expect a failure |
| Rollback | Pass | Tests cover rollback, and a failed update keeping the old copy |
| Offline | Pass | Routing and skill search ran with the network blocked |
| Natural-language routing | Pass, with a limit | See the routing results below |
| Project context | Pass | Router tests with different project folders |
| Missing requirements | Pass | Programs and keys are reported by name; key values are never printed |
| Agent adapters | Partial | See the agent table below |
| MCP configuration | Pass for three agents | Claude Code, Codex and Copilot read the entries that were written |
| Untrusted sources | Pass, with a limit | Nothing from a source is run during a sync. The text scan finds known patterns only. |
| Command line | Pass | Commands also ran from a packed and installed copy |
| Automated tests | Pass locally | 65 of 65 on Node 24. The new CI jobs have not run yet. |
| Guides | Pass | `docs/architecture.md`, `docs/guide.md`, `docs/security.md` |

## Routing results

| Set | Correct | Used for tuning |
|---|---|---|
| Development | 70 of 71 | Yes |
| Casual wording | 30 of 30 (16 of 30 on the first run) | Yes, after the first run |
| Requests that need no tool | 6 of 6 | Yes |
| Held-out | 33 of 36 | No |
| Casual wording, not used for tuning | 33 of 40 | No |

The last two rows are the fairest estimate: 66 of 76, or 87%. All sets were written by the author of the router, so real requests may score lower. The router skill tells the agent to check the choice and correct it.

Known miss: "Load test the search endpoint" puts API testing before performance testing.

## Agents

| Agent | Tested | Not tested |
|---|---|---|
| Claude Code | Skill files placed; MCP entry connected | Whether it picks the router skill by itself in a live session |
| Codex | Skill files placed; MCP entry listed | Same |
| Copilot CLI | Skill files placed; MCP entry listed | Same; one remote server (Stitch) needs manual setup |
| Gemini CLI | File formats and paths, in automated tests | The program itself, which was not installed |
| Cursor | Same | Same |
| Windsurf / Devin | Same | Same |

## Security scan of the local copies

| Finding | Matches |
|---|---|
| Text that tries to override instructions | 59 |
| Possible upload of credentials | 23 |
| Tells the agent to hide something from the user | 15 |
| Encoded commands | 6 |
| Hidden text | 3 |

Many matches are security guides that quote attacks. The matches were not all reviewed by hand. `skills install` refuses a skill with a serious match unless you add `--accept-risk`. The original one-click `install` list is hand-picked and does not go through this scan.

## Not done

- Windows is untested. Linux is covered only by CI jobs that have not run yet.
- Tools that need Docker, large models or paid accounts were catalogued, not run.
- Eight sources are link only, because no licence was found or the licence does not allow copies: `openai-plugins`, `scrapingbee-ai-web-scraper`, `free-for-dev`, `developer-roadmap`, `alwrity`, `document-superpowers`, `tov-copywriter`, `awesome-ux-skills`.
