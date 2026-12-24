# Home HQ Card

A family wall-dashboard card for Home Assistant, inspired by [wesbos/photo-frame-dashboard](https://github.com/wesbos/photo-frame-dashboard). One card draws a full-screen "screen" on a 1280×800 stage that scales to fit the display, with a vertical navigation rail on the left. Put one card per view (panel views work best) and point each at a different screen.

## Screens (`view:`)

| view | What it shows | Key options |
|------|---------------|-------------|
| `today` | Clock, weather, who's home, next-up event, per-person calendar lanes, chores ring, shopping and home summary, photo tile | `people`, `shared_calendars`, `weather`, `lock`, `climate`, `lists`, `photo_album` / `photo`, `approvers` |
| `home` | Home controls by room: lights, fans, blinds, TVs, locks, garage doors and routines, with the alarm, thermostat and every door alongside | `rooms`, `alarm`, `climate`, `default_room`, `reset_minutes` |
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

## Home controls

```yaml
type: custom:home-hq-card
view: home
alarm: alarm_control_panel.home   # optional
climate: climate.thermostat       # optional
reset_minutes: 3                  # back to the first room when nobody touches it (0 = never)
rooms:
  - name: Living Room
    controls:
      - { entity: light.floor_lamp, name: Floor lamp }
      - { entity: switch.hall, name: Hall, type: light }          # a switch that counts as a light
      - { entity: [light.sconce_1, light.sconce_2], name: Sconces }  # several entities, one tile
      - { entity: media_player.tv, name: TV, on_action: script.tv_on, asleep_when_unavailable: true }
      - { entity: script.good_night, name: Good night, icon: moon }
```

The tile type comes from the entity's domain (`light`, `fan`, `blind`, `garage`, `lock`, `tv`, `switch`, `select`, `run`); set `type` to override it. `dim: false` turns off the slider and `icon` takes a built-in name or an `mdi:` icon.

Tap toggles, and dragging sideways sets brightness, fan speed or blind position. Unlocking, arming and routines need a one-second hold, garage doors a slide. Disarming asks for a code whenever Home Assistant says the alarm needs one. The code is passed to Home Assistant and never stored.

Pair it with a paper/ink theme and the Archivo + Instrument Serif fonts for the intended look.
