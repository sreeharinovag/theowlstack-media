import adsk.core, adsk.fusion, os

# Stage 5: soften the edges you touch, then export a print-ready STL.
OUT = r'D:\TheOwlStack\fusion-connector\run'

def run(_context: str):
    app = adsk.core.Application.get()
    design = adsk.fusion.Design.cast(app.activeProduct)
    root = design.rootComponent
    body = root.bRepBodies.itemByName('Phone stand')
    # top edges of the lip and of the back rest run along the width (Z)
    targets = [(0, 20), (5, 20), (61.68, 88.99), (57.15, 91.1)]
    edges = adsk.core.ObjectCollection.create()
    for e in body.edges:
        g = e.geometry
        if not isinstance(g, adsk.core.Line3D):
            continue
        s, t = e.startVertex.geometry, e.endVertex.geometry
        if abs(s.x - t.x) > 1e-4 or abs(s.y - t.y) > 1e-4:
            continue
        for x, y in targets:
            if abs(s.x * 10 - x) < 0.05 and abs(s.y * 10 - y) < 0.05:
                edges.add(e)
    fi = root.features.filletFeatures.createInput()
    fi.edgeSetInputs.addConstantRadiusEdgeSet(edges, adsk.core.ValueInput.createByString('1.5 mm'), True)
    root.features.filletFeatures.add(fi).name = 'Soft edges'

    os.makedirs(OUT, exist_ok=True)
    em = design.exportManager
    path = os.path.join(OUT, 'owlstack_phone_stand.stl')
    opt = em.createSTLExportOptions(body, path)
    opt.meshRefinement = adsk.fusion.MeshRefinementSettings.MeshRefinementHigh
    em.execute(opt)
    bb = body.boundingBox
    print('filleted_edges', edges.count)
    print('size_mm', [round((getattr(bb.maxPoint, k) - getattr(bb.minPoint, k)) * 10, 2) for k in 'xyz'])
    print('volume_cm3', round(body.volume, 2))
    print('stl', path, os.path.getsize(path))
