# Chess Website

The browser-based chess website, currently a deliberately featureless React + TypeScript boilerplate page.

## Language

- **Chess.com username** — The public Chess.com handle used to look up a player's profile, stats, and games. _Avoid_: player name, user ID, handle.
- **Player profile** — The public identity and account details Chess.com returns for a Chess.com username. _Avoid_: account, user info.
- **Game archive** — One month of a player's Chess.com games, identified by year and month. _Avoid_: month bucket, history folder.
- **Monthly games** — The games contained in a single game archive. _Avoid_: archive games, month history.
- **Home player** — The single Chess.com account whose ratings and games the site shows. _Avoid_: current user, account owner, searched player.
- **Intro** — The first-person description at the top of the dashboard that tells visitors the site is about chess and what it offers. _Avoid_: bio, tagline, hero copy, blurb.
- **Time class** — One of the four Chess.com game categories tracked by the site: Rapid, Blitz, Bullet, and Daily. _Avoid_: game type, format, mode, category.
- **Rating** — The home player's current Chess.com rating in one time class. _Avoid_: score, points, Elo, rating number.
- **Unrated** — A time class in which the home player has no Chess.com rating. _Avoid_: no rating, empty, missing.
- **Rating change** — Whether the home player's current rating in a time class is higher, lower, or unchanged compared with their previous rated game in that time class. _Avoid_: rating trend, rating movement, delta.
- **Game replay** — Stepping through a recorded game's moves on a chessboard, one move at a time. _Avoid_: game viewer, playback, replay mode.
- **Analysis board** — The dedicated page that hosts a Game replay for one recorded game, with no engine analysis or free moves. _Avoid_: analysis page, replay page, game viewer.
- **Class booking** — A request from a visitor to book a chess class with the Home player, either online or offline in and around Trivandrum city. _Avoid_: lesson request, session signup, booking form.
