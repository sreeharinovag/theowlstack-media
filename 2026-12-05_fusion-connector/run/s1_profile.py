import adsk.core, adsk.fusion, math

# Stage 1: new design, user parameters and the side profile.
# Fusion here is Y-up: X = depth (front to back), Y = height, Z = width.

def run(_context: str):
    app = adsk.core.Application.get()
    app.documents.add(adsk.core.DocumentTypes.FusionDesignDocumentType)
    design = adsk.fusion.Design.cast(app.activeProduct)
    design.designType = adsk.fusion.DesignTypes.ParametricDesignType
    root = design.rootComponent
    up = design.userParameters
    for n, v, u, c in [
        ('wall', '5 mm', 'mm', 'Wall thickness'),
        ('width', '70 mm', 'mm', 'Stand width'),
        ('slot', '12 mm', 'mm', 'Phone slot at the base (phone in a case)'),
        ('lip', '20 mm', 'mm', 'Front lip height'),
        ('depth', '90 mm', 'mm', 'Base depth'),
        ('rest_len', '95 mm', 'mm', 'Back rest length'),
        ('angle', '65 deg', 'deg', 'Back rest angle from the desk'),
    ]:
        up.add(n, adsk.core.ValueInput.createByString(v), u, c)

    t, slot, lip, depth, L = 5.0, 12.0, 20.0, 90.0, 95.0
    a = math.radians(65)
    d = (math.cos(a), math.sin(a))          # along the back rest
    nrm = (math.sin(a), -math.cos(a))       # rest thickness direction
    ib = (t + slot, t)                      # inner face, bottom
    it = (ib[0] + L * d[0], ib[1] + L * d[1])
    ot = (it[0] + t * nrm[0], it[1] + t * nrm[1])
    ob_x = ot[0] - ((ot[1] - t) / d[1]) * d[0]
    zb = 45.0                               # brace meets the rest here
    B = (ob_x + ((zb - t) / d[1]) * d[0], zb)
    pts = [(0, 0), (depth, 0), (depth, t), B, ot, it, ib, (t, t), (t, lip), (0, lip)]

    sk = root.sketches.add(root.xYConstructionPlane)
    sk.name = 'Side profile'
    lines = sk.sketchCurves.sketchLines
    sp = [sk.modelToSketchSpace(adsk.core.Point3D.create(x / 10, y / 10, 0)) for x, y in pts]
    first = prev = None
    for i in range(len(sp)):
        start = prev.endSketchPoint if prev else sp[i]
        end = first.startSketchPoint if (i == len(sp) - 1) else sp[(i + 1) % len(sp)]
        ln = lines.addByTwoPoints(start, end)
        first = first or ln
        prev = ln
    app.activeViewport.fit()
    print('profiles', sk.profiles.count)
    print('points_mm', [(round(x, 2), round(y, 2)) for x, y in pts])
