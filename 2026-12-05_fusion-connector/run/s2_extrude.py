import adsk.core, adsk.fusion

# Stage 2: extrude the profile 70 mm wide (symmetric about the centre).

def run(_context: str):
    app = adsk.core.Application.get()
    root = adsk.fusion.Design.cast(app.activeProduct).rootComponent
    sk = root.sketches.itemByName('Side profile')
    ef = root.features.extrudeFeatures
    inp = ef.createInput(sk.profiles.item(0), adsk.fusion.FeatureOperations.NewBodyFeatureOperation)
    inp.setSymmetricExtent(adsk.core.ValueInput.createByString('width'), True)
    ext = ef.add(inp)
    ext.name = 'Stand body'
    body = ext.bodies.item(0)
    body.name = 'Phone stand'
    app.activeViewport.fit()
    bb = body.boundingBox
    print('size_mm', [round((getattr(bb.maxPoint, k) - getattr(bb.minPoint, k)) * 10, 2) for k in 'xyz'])
    print('volume_cm3', round(body.volume, 2))
