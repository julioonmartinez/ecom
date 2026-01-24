# 🎯 Skills Index

> Skills are modular knowledge units that provide context for specific tasks.

## Available Skills

| Skill | Path | Trigger |
|-------|------|---------|
| **SvelteKit** | `/skills/SvelteKit/SKILL.md` | Files in `/src/routes` or `/src/lib/presentation` |
| **TechStack** | `/skills/TechStack/SKILL.md` | Technology decisions, dependencies |
| **CodeStyle** | `/skills/CodeStyle/SKILL.md` | Writing components, CSS, TypeScript |
| **GitWorkflow** | `/skills/GitWorkflow/SKILL.md` | Commits, branches, PRs |

## How to Use Skills

1. Load the relevant skill before starting a task
2. Follow the conventions defined in the skill
3. Use the skill's checklist before completing work

## Creating New Skills

```
skills/
└── NewSkill/
    └── SKILL.md    ← Follow the metadata template
```

Required metadata:
- **Name**: Skill identifier
- **Description**: What it teaches
- **Trigger**: When to activate
- **Auto-invoke**: Self-invocation rules
