import adsk.core, adsk.fusion, math

# Stage 3: a rounded window through the brace (saves plastic, keeps 5 mm walls).

def run(_context: str):
    app = adsk.core.Application.get()
    root = adsk.fusion.Design.cast(app.activeProduct).rootComponent
    T = [(22.52, 5.0), (90.0, 5.0), (41.17, 45.0)]   # brace triangle (mm)
    dist = lambda p, q: math.hypot(p[0] - q[0], p[1] - q[1])
    a, b, c = dist(T[1], T[2]), dist(T[0], T[2]), dist(T[0], T[1])
    per = a + b + c
    I = ((a * T[0][0] + b * T[1][0] + c * T[2][0]) / per, (a * T[0][1] + b * T[1][1] + c * T[2][1]) / per)
    area = abs((T[1][0] - T[0][0]) * (T[2][1] - T[0][1]) - (T[2][0] - T[0][0]) * (T[1][1] - T[0][1])) / 2
    r = area / (per / 2)
    k = (r - 5.0) / r
    W = [(I[0] + (p[0] - I[0]) * k, I[1] + (p[1] - I[1]) * k) for p in T]

    sk = root.sketches.add(root.xYConstructionPlane)
    sk.name = 'Brace window'
    ln = sk.sketchCurves.sketchLines
    sp = [sk.modelToSketchSpace(adsk.core.Point3D.create(x / 10, y / 10, 0)) for x, y in W]
    l1 = ln.addByTwoPoints(sp[0], sp[1])
    l2 = ln.addByTwoPoints(l1.endSketchPoint, sp[2])
    l3 = ln.addByTwoPoints(l2.endSketchPoint, l1.startSketchPoint)
    for la, lb in ((l1, l2), (l2, l3), (l3, l1)):
        sk.sketchCurves.sketchArcs.addFillet(la, la.endSketchPoint.geometry, lb, lb.startSketchPoint.geometry, 0.3)
    ef = root.features.extrudeFeatures
    ci = ef.createInput(sk.profiles.item(0), adsk.fusion.FeatureOperations.CutFeatureOperation)
    ci.setSymmetricExtent(adsk.core.ValueInput.createByString('width'), True)
    ef.add(ci).name = 'Brace window'
    body = root.bRepBodies.itemByName('Phone stand')
    print('window_mm', [(round(x, 2), round(y, 2)) for x, y in W])
    print('volume_cm3', round(body.volume, 2))
