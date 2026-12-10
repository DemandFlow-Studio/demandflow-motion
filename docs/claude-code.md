# Using it with Claude Code

This repo is also a Claude Code plugin. Install it once:

```
/plugin marketplace add DemandFlow-Studio/demandflow-motion
/plugin install demandflow-motion@demandflow
```

Then, in any project:

| Command | Does |
| --- | --- |
| `/motion-audit <url>` | Read-only report: what the site runs, existing motion, risks, install tags. |
| `/motion-pass <url> <brief>` | Detect → audit → purpose → plan → **your approval** → apply → verify → hand-off note. |
| `/motion-add <recipe> <element>` | One recipe on one element, checked against the principles. |

Claude reads [MOTION.md](../MOTION.md) on every run, so changing the principles there changes how every pass is done.

For Webflow sites, connect the Webflow MCP and keep the Designer open if you want Claude to add attributes directly. Otherwise it gives you a checklist.
