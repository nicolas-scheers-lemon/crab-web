# Crab Web

A Next.js site. `game/` holds the browser version of the game "A Crustacean's Life", a separate Vite app that the site serves at `/game`. See the README for how to rebuild it. Pushing to `main` puts the site live.

## Two versions of the game

The game also exists in Godot, in the `a-crustaceans-life` repository (on this computer: `../a-crustaceans-life`). New work goes into the browser version unless the user asks for Godot.

**Rule: when something changes in one version and not in the other, record it in `game/DIFFERENCES.md` as part of the same change.** This covers anything a player could notice: features, dialogue, controls, looks, sounds, balance numbers and bug fixes. For each entry, write what it does, the date, and which files to look at, clearly enough to rebuild it without this conversation. When it is carried over to the other version, remove the entry.
