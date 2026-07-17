# Suggested Commit History

This project's real git history (see `git log`) follows this sequence.
Use it as a template for how to land this kind of feature incrementally
in a real team setting.

```
chore: initialize project structure and .gitignore
feat(api): scaffold Express server with health check endpoint
feat(api): add in-memory resource store
feat(api): implement POST /api/resources with payload validation
feat(api): implement GET /api/resources
docs(api): document environment variables via .env.example
feat(n8n): add workflow with RSS trigger and keyword-based AI filter
feat(n8n): wire Slack notification and Express API persistence
docs: add architecture diagram and full README
chore: add MIT license
```

**Why this order?**
1. Infrastructure/config first (`.gitignore`) so nothing gets accidentally committed.
2. The API is built bottom-up: server → store → validation → routes, each
   commit leaves the app in a runnable state.
3. The n8n workflow is committed only once the API it depends on exists,
   keeping every commit independently testable.
4. Documentation and license land last, once the behavior they describe
   is stable.
