# 20 December 2026

Use React+Typescript. This is mainly for learning purpose.
Tasks

- try to understand React + Typescript code
- use API from chess.com

APIS used

## Chess.com PubAPI Endpoints

**Base URL:** `https://api.chess.com/pub`

Replace `{username}` with your Chess.com username.

### Player
- `GET /player/{username}` - Player profile
- `GET /player/{username}/stats` - Player ratings and records
- `GET /player/{username}/is-online` - Online status

### Games
- `GET /player/{username}/games` - Current daily games
- `GET /player/{username}/games/to-move` - Daily games waiting for your move
- `GET /player/{username}/games/archives` - List of monthly game archives
- `GET /player/{username}/games/{YYYY}/{MM}` - Games for a specific month
- `GET /player/{username}/games/{YYYY}/{MM}/pgn` - Monthly games in PGN format
- `GET /player/{username}/games/live/{baseTime}/{increment}` - Live games for a specific time control

### Example URLs

```text
https://api.chess.com/pub/player/USERNAME

https://api.chess.com/pub/player/USERNAME/stats

https://api.chess.com/pub/player/USERNAME/games/archives

https://api.chess.com/pub/player/USERNAME/games/2026/12

https://api.chess.com/pub/player/USERNAME/games/2026/12/pgn
```

### Notes
- No API key required.
- Read-only public API.
- Responses may be cached.
- Use monthly archives to retrieve historical games.
- Game data includes PGN, opponent, ratings, result, time control and timestamps.
- Rating progression can be reconstructed from archived games.

**Official documentation:** https://www.chess.com/news/view/published-data-api
