# Claude Unlocked #4: real run log (Autodesk Fusion connector)

Date: Sat 5 Dec 2026, about 12:30 to 13:20 IST. Machine: Sreehari's Windows laptop.

## Setup (checked against the official docs)
- Autodesk Fusion 2707.1.23, 30-day trial (Design, Simulation and Manufacturing active).
- Preferences > General > API > "Fusion MCP Server (runs locally on this device)": checked. Port 27182, endpoint http://127.0.0.1:27182/mcp.
- Claude desktop app: the Autodesk Fusion connector (by Autodesk, Anthropic verified) installed from the connector directory.
- The connector exposes these tools: fusion_mcp_read, fusion_mcp_execute (featureType "script" runs Python against the Fusion API), fusion_mcp_update (undo/redo) and fusion_mcp_electronics_read.

## Test
- "Create a 10 mm cube": 10.0 x 10.0 x 10.0 mm, 1000.0 mm3. Passed.

## Dry run (separate untitled design)
- Stages s1 to s5: the same numbers as the real run. The STL passed the trimesh check (watertight, 1 body).
- Finding: this Fusion install is Y-up (defaultModelingOrientation = 0). The first attempt sketched on XZ, so the stand was modelled lying on its side. The final scripts build on XY (X = depth, Y = height, Z = width).

## Real run (fresh untitled design, captured at each stage)
| Stage | Script | Result |
|---|---|---|
| 1 | s1_profile.py | 7 user parameters; one closed side profile of 10 lines |
| 2 | s2_extrude.py | Extrusion 70 mm wide, symmetric: 90.0 x 91.1 x 70.0 mm, 164.07 cm3 |
| 3 | s3_window.py | Rounded brace window: 122.44 cm3 |
| 4 | s4_notch.py | 14 mm cable notch through the front lip: 121.39 cm3 (14 x 15 x 5 mm removed) |
| 5 | s5_fillet_export.py | 1.5 mm fillets on 6 top edges: 90.0 x 90.61 x 70.0 mm, 121.27 cm3. STL (74,284 bytes) and F3D exported |
| 6 | appearance | "OwlStack lime PLA" (a copy of Plastic - Matte, colour #9BF53B) |
| 7 | parametric edit | width 70 -> 80 mm: the body becomes 80.0 mm wide; set back to 70 mm |

- STL check (trimesh): watertight, winding consistent, 1 body, 1484 triangles, 121.28 cm3, 90.0 x 90.6 x 70.0 mm.
- Design: back rest at 65 degrees, 12 mm phone slot at the base (fits a phone in a case), 20 mm front lip, 5 mm walls.
- Printing: lay it on its side (the side profile flat on the bed). Every wall is then vertical, and only the 14 mm notch needs a short bridge, so no supports are needed. Not printed: Sreehari has no printer, so the film says "print-ready", not "printed".
- Captures: caps/s*.png (1920x1080, saved by Fusion's viewport.saveAsImageFile) and caps/turntable72/tt_00..71.png (a 5-degree orbit).
- Neither design document was saved (the dry run and the real run are both "Untitled"); the F3D export holds the real-run design.
