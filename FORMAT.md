# OnlyWatts session format

OnlyWatts reads sessions you paste in (Workouts → *Paste or plan*, or Home → *Paste or plan*). This page describes the formats, for riders, coaches, developers – and for AI assistants writing sessions for someone.

All power targets are **% of the rider's FTP**, so one session fits every rider.

## 1. Text format (easiest)

```
# Build to Liège                 ← plan name, only when there's more than one session
## Week 1 · Sweet spot           ← each session starts with ##
> Steady sweet spot to build the engine    ← optional one-line description
10m 50-70% Warm-up
3x(8m 95% @90rpm Sweet spot, 4m 55% Recovery)
20s max Sprint
5m 60-45% Cool-down
```

- **One step per line.** Inside a repeat, steps are comma-separated: `3x(8m 95%, 4m 55%)`. A line like `4x 30s 120%, 30s 50%` also works.
- **Duration:** `30s`, `8m`, `2m45s`, `1h`, `1h30`, `1:30` (mm:ss) or `1:30:00`.
- **Power:** `95%` (steady), `50-70%` (a ramp from 50 to 70 %), `Z2` (middle of a zone), `200W` (absolute watts – avoid this when sharing).
- **`max`** = all-out sprint, **`free`** = ride as you like. ERG is released for both.
- **Cadence (optional):** `@90rpm` or `@85-95rpm`.
- **Label:** any remaining text, e.g. `Sweet spot`.
- Lines without a duration are ignored, and so is anything outside a ``` code block when the text contains one. So you can paste an AI's whole reply.

## 2. JSON

```json
{
  "plan": "Build to Liège",
  "sessions": [
    {
      "name": "Week 1 · Sweet spot",
      "description": "Steady sweet spot",
      "steps": [
        {"d": "10m", "from": 50, "to": 70, "label": "Warm-up"},
        {"repeat": 3, "steps": [
          {"d": "8m", "pct": 95, "cadence": 90, "label": "Sweet spot"},
          {"d": "4m", "pct": 55, "label": "Recovery"}
        ]},
        {"d": "20s", "max": true}
      ]
    }
  ]
}
```

Each step has a duration and a target:
- **Duration:** `d` (`"8m"`, `"30s"`, or a number in seconds), or `sec` / `min`.
- **Target:** `pct`, or `from`+`to` for a ramp, or `zone`, `watts`, `max` or `free`.

Optional fields are `cadence` (a number or `[lo, hi]`) and `label`. A single session object, without `sessions`, also works.

## 3. Other formats

Zwift `.zwo` XML and `.erg` / `.mrc` text are accepted when pasted. You can also drop the files onto the app.

## 4. Links

**Making a link:**
- For a single session: open it and press **🔗 Share link**.
- For a plan: use **🔗 Share plan** next to its group under Workouts.

**What's in a link:**
- It looks like `https://…/#s=z…`. The session is inside the link itself, compressed (deflate-raw, base64url) after the `#`.
- Browsers never send that part to a server, so no server stores or sees the session.
- Opening the link shows the session(s) first. Nothing is added until the rider confirms.
