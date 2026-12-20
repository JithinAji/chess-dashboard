# Analysis board is a separate, replay-only page

The dashboard used to reveal a Game replay inline for each game. The Analysis board is now a dedicated page at `/analysis/YYYY/MM/<game-uuid>` that hosts one Game replay, with no engine analysis or free moves; the month is part of the URL so a direct load can fetch that month's archive and locate the game. Routing uses a small History API router instead of adding a router dependency, which keeps the app dependency-light but means a static host needs an SPA fallback for clean deep links.
