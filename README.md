# D265818 / PIN 0810.73 — QA Inspector Tracker

NYSDOT Region 10 · Asphalt Pavement Resurfacing, NY 111 & NY 27A · Towns of Babylon & Islip, Suffolk County.

**`index.html`** is a single-file field app for tracking drainage structures (757), curb ramps (895), traffic signals (39) and utility castings/signs (116) as the work progresses. It's built from the contract plans (Vol 1–6), Amendments 1 & 2 and the Proposal (Books 1–2).

## What's in this repo
| File | What it is |
|---|---|
| `index.html` | The tracker app. Works on a phone or computer, with no install and no server. |
| `downloads/D265818_Inspector_Workbook.xlsx` | Excel workbook: all tables, status columns, item totals, plan issues, sheet index |
| `downloads/D265818_Items_to_Verify.xlsx` | Everything to double-check, plus missing sheets/documents to mark Found / Not Found / N/A |
| `downloads/D265818_Ramps_Drainage.kmz` | Google Earth file: ramps, drainage (clean / to grade / omitted), signals, centerlines |
| `SUMMARY.md` | Inspector plan summary with sheet references |
| `data/plan_data.json` | The extracted plan data the app uses (already embedded in `index.html`) |
| `manifest.webmanifest`, `sw.js` | "Add to Home Screen" and offline support when served over https |

## Put it on GitHub Pages (about 5 minutes)
1. On github.com, click **New repository** and name it, e.g. `d265818-tracker`. Make it **Private** if your plan allows Pages on private repos; otherwise Public.
2. Click **Add file → Upload files**, drag in **everything in this folder** (keep the `downloads` and `data` folders), then **Commit**.
3. Go to **Settings → Pages**. Set Source to *Deploy from a branch*, Branch to `main`, folder to `/ (root)`, then **Save**.
4. After about a minute your link is `https://<your-username>.github.io/d265818-tracker/`. Open it on your phone and use **Share → Add to Home Screen**.

> ⚠️ A public repo means anyone with the link can see the plan data (station lists, coordinates). The entries you make in the app are **never uploaded**. They stay on your device.

## Using the app
- **Dashboard:** progress by category and location.
- **Drainage / Curb Ramps / Signals / Utilities:** filter by location, category and status, or search by ID, station or street. **📍 Near me** sorts by distance from your GPS position.
- Tap an item to set its **status**, **dates**, **checklist** (built from GNN-01/02, PR-2C/2D/PR-4, TSN-01), **field quantities**, **ADA measurements** (values over the limit turn red) and **notes**. Use **Navigate** to get directions.
- **Map:** color by work type; a black ring means complete (needs internet for map tiles).
- **Drainage:** the 19 omitted basins show their omitted reference (PIN 0810.76). Use **+ Add structure** or *Work added after survey* for EIC-ordered repairs.
- **Utilities:** gas valves are shown as done by National Grid; add Verizon manholes as found. Everything else is contractor work paid by NYSDOT.
- **Daily Log:** a copy-ready summary of everything you touched that day.
- **Backup:** export JSON (to back up or move to another device) or CSV (opens in Excel). Import merges, newest wins. **Export regularly**, because clearing browser data erases your entries.

## Data caveats
- The plan tables are scanned images. They were read by OCR, cell by cell, and spot-checked against the sheets; merged cells were read by eye. **The signed plans and amendments govern.**
- Drainage positions are computed from station/offset on the ALT-01..03 alignment (NAD83 NY-LI ft). Loc 3 ramp positions use station + corner, because the CRT coordinates there are truncated to whole seconds. Expect ±5–25 ft (GNN-01 n.32: the centerline is approximate). Get close with the pin, then confirm on the GNP/CRP sheet.
- Pay quantities: use the proposal as amended (A1/A2). See `SUMMARY.md §0` and the workbook's *Amendments* and *Plan Issues* tabs.

## Labelled photos
- **Take:** tap **📷 Photo** (bottom left, every screen) or **Take photo** inside an item. **🖼 Add from gallery** lets you pick several photos at once; they all get the same item, each keeps its own time/GPS/direction.
- **Label:** after the picture the app lists what is nearest (by GPS): DS, Ramp, MH, UH, Signal, other utilities, **Work zone (WZTC)** or **General**. The label is printed on the photo: item, location, station/offset, direction the camera faced, distance/side from the item, date/time, GPS.
- **Storage:** the app keeps a compressed copy (about 1600 px) for viewing, plus the original photo for export.
- **Delete:** the × on a photo inside an item, Delete on the Photos tab, or tick several and **Delete selected**.
- **Export:** Photos tab → **Download ZIP file** (or **Save to a folder…** on a computer in Chrome/Edge). Photos are exported at full resolution with the label, high-quality JPEG, sorted into `D265818_Photos/<date>/<DS | Ramps | MH | UH | WZTC …>/`. Export a day or all days, or only the selected ones.
- Photos are not in the .json backup — export them regularly. On iPhone, allow Location and Motion & Orientation when asked; without the compass the label says "Direction: n/a".

## Curb ramp types
- Each ramp shows its **plan (spec) type** with the CRD drawing for that type and its pay item (608.0105XX09).
- **Check the type by photo:** take a photo of a ramp (📷 Photo + check type, or label any photo as a ramp). The app shows your photo next to the plan type drawing; tap **Matches** or **Different** and pick the type you see from the drawings of all types. The app does not read the type from the picture by itself – you confirm it.
- **Approved type change** (fill in now or later): original type, approved type, reason, reason details, approved by, title (Chief Inspector / EIC / Engineer), date approved, approval reference. The approved type becomes the type for payment.
- **Export:** Curb Ramps tab → **Export ramps (Excel / PDF)** – all ramps, replacement only, or type changes only. Excel has three tabs (Curb Ramps, Type Changes, Pay by Type); PDF is a printable report (Print → Save as PDF).
- The desktop workbook's Curb Ramps tab has the same type-change columns (AD–AM) with drop-down lists.
