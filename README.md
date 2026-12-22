<p align="center"><img src="docs/banner.svg" alt="Chorely: household chores, shared fairly" width="100%"></p>

# Chorely

A chore planner for everyone you live with. Add the people at home and the chores that keep coming back, and Chorely works out what is due each day and whose turn it is. It skips anyone who is away, and it shows whether everyone is really doing their share.

No account, no server, no tracking. Everything stays in your browser and it works offline.

## Features

- **Chores that repeat on their own.** Every few days (counted from the last time it was done), on set weekdays like bins on Sunday and Wednesday, or once a month on a chosen day (the 31st falls on the last day in shorter months). Twenty everyday chores are ready to add with a sensible rhythm and effort, from the dishes to the litter box, or make your own.
- **Four ways to decide who does it.** Take turns in order. Fairest pick, which goes to whoever has done the fewest points in the last four weeks. Always the same person. Or anyone, with the points going to whoever does it.
- **Away days.** Set the dates someone is away and their chores go to the others in the meantime. Today shows a note before and during the trip, and the week marks the days.
- **Today at a glance.** What is left, what is overdue and by how much, a ring for how much of the day is done, and the next three days. Tick a chore to mark it done by whoever's turn it was, or open it to say someone else did it, that it was done yesterday, to move it to tomorrow, or to skip it this time. Filter by person to see only your own list.
- **The week.** Seven days with every chore and who it falls to, worked out ahead with turns and away days, plus what was done on the days already gone. Step to the next or previous week, share the plan as text with the household, or print it on one page.
- **Fairness you can see.** Each chore has an effort from 1 (quick) to 5 (big job). The Fairness page compares everyone's points with their fair share, counting only the days each person was home, and gives the household a fairness score. It also shows points per week, the on-time rate, skipped chores, where the work went, and a history where anything logged by mistake can be removed.
- **People.** A colour for each person, this week's and the last four weeks' points, how far over or under their share they are, and their on-time rate. Mark yourself as "me" and the Today tab counts your chores.
- **Undo.** Ticking, skipping, moving, editing or deleting can be undone from the message that appears.
- **Your data, your files.** Save a full backup as JSON and restore it on another device.
- **Three languages.** English, French and Arabic, with right-to-left layout and Arabic plural forms. The week starts on Saturday in Arabic and Monday in English and French, and you can change it.
- **Light and dark.** Follows your device, or pick one.
- **Offline and installable.** A service worker caches the app; add it to your home screen and it opens like an app.

Want to look around first? On the first screen, tap **Try with a sample home** for three people and three weeks of history.

## Keyboard

| Key | Action |
| --- | --- |
| N | New chore |
| T | Today |
| W | Week |
| Esc | Close a dialog |

## Run it

It's a static site with no build step and no dependencies.

```sh
npm start          # serves on http://localhost:8000
```

Or open `index.html` directly (the offline cache needs a server).

## Tests

```sh
npm test
```

The tests cover the schedules, whose turn it is, away days, the week plan, fairness and on-time figures, loading saved data, and that every language has every string.

## How it's built

- `core.js`: dates, schedules, turns, the plan and the fairness figures, with no access to the page so it can be tested in Node.
- `i18n.js`: the English, French and Arabic text.
- `app.js`: the screens, dialogs and storage.
- `sw.js`: the offline cache.

## License

MIT
