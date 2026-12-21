# MCP servers

_Generated from `registry/` by `npm run docs`. Do not edit by hand._

Servers this tool can add to your agents with `one-click-ai-skills mcp configure <source>`. Nothing is added without a yes.

| Source | Server | Transport | Runs | Needs |
|---|---|---|---|---|
| [Graphify](https://github.com/Graphify-Labs/graphify) | graphify | http | https://api.graphify.com/mcp | sign-in, account or plan |
| [Google Stitch Skills](https://github.com/google-labs-code/stitch-skills) | stitch | http | https://stitch.googleapis.com/mcp | STITCH_API_KEY |
| [Scrapling](https://github.com/D4Vinci/Scrapling) | scrapling | stdio | uvx --from scrapling[ai] scrapling mcp | nothing |
| [Chrome DevTools MCP](https://github.com/ChromeDevTools/chrome-devtools-mcp) | chrome-devtools | stdio | npx -y chrome-devtools-mcp@latest --no-usage-statistics | nothing |
| [21st.dev Magic MCP](https://github.com/21st-dev/magic-mcp) | 21st | http | https://21st.dev/api/mcp | sign-in |
| [REA: Reverse Engineer Anything](https://github.com/morluto/rea) | rea | stdio | npx -y rea-agents@latest mcp | nothing |
| [Context7](https://github.com/upstash/context7) | context7 | http | https://mcp.context7.com/mcp | nothing |
| [Ryze Open SEO Skills](https://github.com/Ryze-AI-Adgent/open-seo-mcp-claude-skills) | ryze | http | https://connector.get-ryze.ai/mcp | sign-in, account or plan |
| [OpenSEO](https://github.com/every-app/open-seo) | openseo | http | https://app.openseo.so/mcp | sign-in, account or plan |
| [Playwright MCP](https://github.com/microsoft/playwright-mcp) | playwright | stdio | npx -y @playwright/mcp@latest | nothing |
