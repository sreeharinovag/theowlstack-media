import adsk.core, adsk.fusion

# Stage 4: a 14 mm cable notch through the centre of the front lip.

def run(_context: str):
    app = adsk.core.Application.get()
    root = adsk.fusion.Design.cast(app.activeProduct).rootComponent
    sk = root.sketches.add(root.yZConstructionPlane)
    sk.name = 'Cable notch'
    q = [(5, -7), (5, 7), (25, 7), (25, -7)]          # (height y, width z) in mm
    sp = [sk.modelToSketchSpace(adsk.core.Point3D.create(0, y / 10, z / 10)) for y, z in q]
    ln = sk.sketchCurves.sketchLines
    m1 = ln.addByTwoPoints(sp[0], sp[1])
    m2 = ln.addByTwoPoints(m1.endSketchPoint, sp[2])
    m3 = ln.addByTwoPoints(m2.endSketchPoint, sp[3])
    ln.addByTwoPoints(m3.endSketchPoint, m1.startSketchPoint)
    ef = root.features.extrudeFeatures
    ni = ef.createInput(sk.profiles.item(0), adsk.fusion.FeatureOperations.CutFeatureOperation)
    ni.setOneSideExtent(adsk.fusion.DistanceExtentDefinition.create(adsk.core.ValueInput.createByString('6 mm')),
                        adsk.fusion.ExtentDirections.PositiveExtentDirection)
    ef.add(ni).name = 'Cable notch'
    body = root.bRepBodies.itemByName('Phone stand')
    print('volume_cm3', round(body.volume, 2), 'faces', body.faces.count)
