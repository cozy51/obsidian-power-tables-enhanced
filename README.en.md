# Power Tables Enhanced

Spreadsheet powers for the **plain Markdown tables** in your Obsidian notes, aimed at replacing Excel for everyday work.
Based on [Power Tables](https://github.com/obsidian-power-plugins/obsidian-power-tables) 1.60.0 (MIT). Everything the original does is kept. Added on top:

- formulas and formula help
- formatting and input rules
- charts
- file import and export
- full Japanese / English UI

Your tables stay plain Markdown. Nothing is sent to any server.

> 日本語: [README.md](README.md)

## Highlights

- **Formulas**
  - 97 functions, with A1, `$A$1`, mixed and range references.
  - References to other tables by name: `=sales!B2` in the same note, `=SUM([Parts]bom!C2:C9)` in another note.
  - References are rewritten when rows and columns are inserted, deleted or moved.
  - Circular references are detected and shown as `#CIRC!`.
- **Formula bar**
  - Autocomplete with a description of each function.
  - An argument guide for the function being typed.
  - Click a cell to insert its reference.
  - The ranges a formula reads are coloured while you edit it.
- **Number formats**
  - Number, currency, percent, date and time.
  - Scientific, elapsed time and custom codes.
  - **Display units** (mm, N·m, MPa, ℃, °…) kept separate from the value and never converted.
- **Cell style**
  - Fill, text colour, bold, italic, underline, strikethrough and font size.
  - Horizontal and vertical alignment, padding, wrap and borders.
  - Format painter and Clear formats, applied to a cell, row, column or the whole table.
- **Conditional formatting**
  - Conditions: greater/less (or equal), not equal, between/outside, contains, blank, duplicate, unique, max/min, or a formula.
  - Shown as a fill, text colour, data bar, colour scale or icon set.
- **Input rules**
  - Rule types: list, checkbox, whole number, decimal, date range, length, required, or a custom formula.
  - A broken rule shows a warning. The value is never deleted.
- **Columns**
  - Frozen first columns and hidden columns.
  - Both are view settings stored with the table, so the data is always kept.
- **Files**
  - Import and export `.xlsx`, CSV and TSV.
  - CSV is written with a UTF-8 BOM. Shift_JIS and UTF-16 are detected on import.
  - Anything that cannot be carried over is listed for you, never silently dropped.
- **Charts**
  - 13 types: column, bar, stacked, line, scatter, pie, donut, area, histogram, box plot, radar, combo and Pareto.
  - Defined in a `pte-chart` code block that references a table by name.
  - Charts redraw when the table changes.
  - Options: secondary axis, log axes, reference lines and trend lines.
  - Charts can be copied or saved as SVG.
- **Performance**: a 1,000-row table with 2,000 formulas recalculates in about a second.

## Storage

Formatting rides in one `<span class="ptb" …>` around a cell's content, exactly as in the original plugin. Enhanced adds **no new attributes**: its extra data lives inside the attributes the original already uses.

Output is deterministic, and a note is written only when something actually changed, which keeps Git diffs minimal. See [docs/storage-format.md](docs/storage-format.md) (Japanese).

## Install

With [BRAT](https://github.com/TfTHacker/obsidian42-brat): run "BRAT: Plugins: Add a beta plugin for testing (with or without version)" and enter `cozy51/obsidian-power-tables-enhanced`. BRAT also handles updates.

Manually:

1. Copy `main.js`, `manifest.json` and `styles.css` from a release into `<vault>/.obsidian/plugins/power-tables-enhanced/`.
2. Enable the plugin under Community plugins.

The plugin id is `power-tables-enhanced`, so it can be installed next to the original. Enable only one of the two at a time: if both are on, a notice tells you.

## Language

The interface follows Obsidian's language by default. To change it, go to Settings → Power Tables Enhanced → General → Language, and choose one of:

- Follow Obsidian
- 日本語
- English

Then reload the plugin. Function names stay in English in both languages.

## Development

```bash
npm install
npm run build
npm test
```

## License

MIT. The original copyright notice (© 2026 Power Plugins) is kept in [LICENSE](LICENSE); see [NOTICE.md](NOTICE.md).
