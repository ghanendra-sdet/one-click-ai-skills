# Security

Every source is treated as untrusted text.

| Risk | What happens |
|---|---|
| A skill carries harmful instructions | Files are scanned on download for attempts to override rules, hide things from you, send credentials or run encoded code. A skill with a serious finding needs `--accept-risk`. |
| An install script does harm | Only plain `npm`, `npx`, `pip`, `uv`, `brew`, `cargo` and `pipx` commands can be run, after a yes. Piped scripts and clones are shown for you to run yourself. |
| A path leaves its folder | Absolute paths, `..`, control characters and `.git` are dropped. Symbolic links are not created and Git hooks are off. |
| A file is changed later | `sources verify` compares every file with its checksum. |
| A key leaks | Keys stay in environment variables. Settings hold the variable name. Found secrets are reported by place, never by value. |
| Your settings are damaged | Settings files are backed up first. A server or skill with the same name that is not ours is left alone. Files with comments are not rewritten. |
| Something costs money or reaches outside | The plan lists it under "Ask first". |

The tool never runs `git add`, `commit`, `push`, `reset`, `clean` or `stash` in your projects. It does use `git reset` inside its own download cache.

## Limits of the scan

It matches patterns; it does not understand intent. Security guides that quote attacks are flagged, and a cleverly worded attack can pass. Read a skill before you rely on it for something important. Code from a tool you install runs with your permissions: there is no sandbox.

Changes to local state are recorded in `~/.one-click-ai-skills/audit.log`.
