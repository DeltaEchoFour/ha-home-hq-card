# Home HQ Card

A family wall-dashboard card for Home Assistant, inspired by [wesbos/photo-frame-dashboard](https://github.com/wesbos/photo-frame-dashboard). One card draws a full-screen "screen" on a 1280×800 stage that scales to fit the display, with a vertical navigation rail on the left. Put one card per view (panel views work best) and point each at a different screen.

## Screens (`view:`)

| view | What it shows | Key options |
|------|---------------|-------------|
| `today` | Clock, weather, who's home, next-up event, per-person calendar lanes, chores ring, shopping and home summary, photo tile | `people`, `shared_calendars`, `weather`, `lock`, `climate`, `lists`, `photo_album` / `photo`, `approvers` |
| `chores` | Morning / afternoon / evening chores per person (ChoreOps or Skylight backends), claim → parent approval | `people` (with `choreops_helper`), `approvers` |
| `shopping` | To-do lists with aisle grouping and quick-add "usuals" | `lists` |
| `photos` | Browse an iCloud Shared Album (via the `icloud_shared_album` integration): grid, full-screen viewer, slideshow | `album`, `title`, `slideshow_seconds` |
| `music` | Music Assistant speakers, now playing, transport, grouping, recently played and favourites | `ma_entry`, `names`, `hidden`, `players`, `browse_path` |
| `embed` | Any other card (or an app's own UI) inside the same rail and scaling | `card` + `fill`, or `ingress: <app slug>` (admin users only) |

Every screen takes `nav`, a list of `{ path, icon, label }` rail items.

## Minimal example

```yaml
type: custom:home-hq-card
view: music
ma_entry: 01KM8YABPDJMAZ48VKSSGJ8TRE
nav:
  - { path: /my-dash/today, icon: mdi:home, label: Today }
  - { path: /my-dash/music, icon: mdi:music, label: Music }
```

Pair it with a paper/ink theme and the Archivo + Instrument Serif fonts for the intended look.
