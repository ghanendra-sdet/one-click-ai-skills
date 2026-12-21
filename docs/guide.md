# Guide

Commands below use `oneclick`. Without a global install, write `npx github:ghanendra-sdet/one-click-ai-skills` in its place.

## Set up

```bash
npm install -g github:ghanendra-sdet/one-click-ai-skills
oneclick setup     # installs the one-click skills, then keeps local copies of the eligible sources
oneclick doctor    # checks the registry, copies, agents and programs
```

You need Node 18 and Git 2.29 or newer. Local copies take about 400 MB. For the router alone, run `oneclick agents sync` instead of `setup`.

Restart your AI tool afterwards.

## Use it

Describe what you want in your AI tool. The `one-click-router` skill finds what fits. You can also ask directly:

```bash
oneclick route "Create a complete architecture diagram of this project"
oneclick search "accessibility"
oneclick skills search "flaky tests"
oneclick skills install qa-skills:playwright-automation
```

## Common tasks

| Task | Command |
|---|---|
| See what the ecosystem can do | `oneclick capabilities` |
| Read one source's record | `oneclick sources show graphify` |
| Look for newer versions | `oneclick sources check` |
| Update local copies | `oneclick sources sync --all --latest` |
| See what an update changed | `oneclick sources diff graphify` |
| Go back a version | `oneclick sources rollback graphify` |
| Undo your changes to a copy | `oneclick sources restore graphify` |
| Never use a source | `oneclick sources disable graphify` |
| See what a tool needs, then install it | `oneclick tools install markitdown` |
| Add an MCP server | `oneclick mcp configure playwright-mcp --agents claude` |
| Index the current project | `oneclick knowledge index` |
| Remove everything | `oneclick uninstall --all` |

Add `--json` for output a program can read, and `--yes` to answer yes to every question.

## Offline

After `setup`, routing, search, `skills install` and `sources verify` work with no network. Checking for updates, hosted MCP servers and tools that call an API do not.

## If something goes wrong

| You see | Do this |
|---|---|
| `Upstream cannot be reached` | Nothing is lost: the local copy stays in use. Try again later. |
| `Licence changed or not recognised` | Read the new licence. If it is fine, repeat with `--accept-licence`. |
| `you edited this skill; left alone` | Your version is kept. Rename it if you also want the original. |
| `needs` followed by a program or key | Install the program or set the variable, or use another source from the plan. |
| The plan misses the point | Say it another way, or choose: `oneclick route --capabilities api-testing "…"` |

## Maintainers

Edit `inventory/curation.json` or `registry/capabilities.json`, never the generated records. Then run:

```bash
node scripts/audit-sources.mjs   # reads all repositories again; needs the gh command, logged in
npm run records && npm run validate && npm run docs
npm test && npm run eval
```
