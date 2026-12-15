# 60 satilabilir low-poly model fabrikasi (Blender headless)
# Kullanim: blender --background --factory-startup --python uret_60.py -- <cikti_dir>
import bpy, sys, os, math
from mathutils import Vector, Matrix

OUT = sys.argv[sys.argv.index('--') + 1]
FBX_DIR = os.path.join(OUT, 'paket60', 'fbx')
IMG_DIR = os.path.join(OUT, 'paket60', 'render')
os.makedirs(FBX_DIR, exist_ok=True); os.makedirs(IMG_DIR, exist_ok=True)

def mat(name, rgb, rough=0.92):
    m = bpy.data.materials.new(name=name)
    m.use_nodes = True
    bsdf = m.node_tree.nodes['Principled BSDF']
    lin = tuple(c ** 2.2 for c in rgb)
    bsdf.inputs['Base Color'].default_value = (*lin, 1)
    bsdf.inputs['Roughness'].default_value = rough
    return m

def emat(name, rgb, strength=2.0):
    m = mat(name, rgb, 1.0)
    bsdf = m.node_tree.nodes['Principled BSDF']
    try:
        lin = tuple(c ** 2.2 for c in rgb)
        bsdf.inputs['Emission Color'].default_value = (*lin, 1)
        bsdf.inputs['Emission Strength'].default_value = strength
    except Exception: pass
    return m

M = {}
def mats():
    M['tas'] = mat('Tas', (0.47, 0.46, 0.43))
    M['tas_koyu'] = mat('TasKoyu', (0.34, 0.33, 0.31))
    M['kaya'] = mat('Kaya', (0.44, 0.45, 0.47))
    M['ahsap'] = mat('Ahsap', (0.52, 0.34, 0.18))
    M['ahsap_koyu'] = mat('AhsapKoyu', (0.36, 0.23, 0.12))
    M['ahsap_acik'] = mat('AhsapAcik', (0.62, 0.44, 0.26))
    M['yesil'] = mat('Yesil', (0.20, 0.42, 0.16))
    M['yesil_koyu'] = mat('YesilKoyu', (0.14, 0.32, 0.12))
    M['kabuk'] = mat('Kabuk', (0.30, 0.22, 0.15))
    M['kum'] = mat('KumTorbasi', (0.48, 0.42, 0.29))
    M['metal'] = mat('Metal', (0.32, 0.30, 0.28), 0.55)
    M['pas'] = mat('Pas', (0.45, 0.26, 0.15), 0.8)
    M['kirmizi'] = mat('BoyaliKirmizi', (0.62, 0.20, 0.12))
    M['mavi'] = mat('BoyaliMavi', (0.18, 0.30, 0.55))
    M['turuncu'] = mat('Turuncu', (0.85, 0.42, 0.10))
    M['beyaz'] = mat('Beyaz', (0.85, 0.82, 0.75))
    M['cam'] = mat('Cam', (0.16, 0.22, 0.28), 0.35)
    M['lastik'] = mat('Lastik', (0.10, 0.10, 0.11), 1.0)
    M['alev'] = emat('Alev', (1.0, 0.45, 0.10), 2.2)
    M['kristal'] = emat('Kristal', (0.20, 0.85, 0.80), 1.4)
    M['kristal_mor'] = emat('KristalMor', (0.65, 0.30, 0.95), 1.4)
    M['altin'] = mat('Altin', (0.75, 0.55, 0.20), 0.4)
    M['celik'] = mat('Celik', (0.62, 0.64, 0.68), 0.35)
    M['bez_yesil'] = mat('BezYesil', (0.32, 0.38, 0.22))
    M['bez_kahve'] = mat('BezKahve', (0.45, 0.34, 0.22))
    M['kirmizi_kuma'] = mat('UykuKirmizi', (0.55, 0.20, 0.16))

def box(name, dims, loc, material, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(location=loc, rotation=rot)
    o = bpy.context.object; o.name = name
    o.dimensions = dims
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if material: o.data.materials.append(material)
    return o

def cyl(name, radius, depth, loc, material, rot=(0, 0, 0), verts=14):
    bpy.ops.mesh.primitive_cylinder_add(radius=radius, depth=depth, vertices=verts, location=loc, rotation=rot)
    o = bpy.context.object; o.name = name
    if material: o.data.materials.append(material)
    return o

def cone(name, r1, r2, depth, loc, material, rot=(0, 0, 0), verts=14):
    bpy.ops.mesh.primitive_cone_add(radius1=r1, radius2=r2, depth=depth, vertices=verts, location=loc, rotation=rot)
    o = bpy.context.object; o.name = name
    if material: o.data.materials.append(material)
    return o

def sphere(name, radius, loc, material, scale=(1, 1, 1), rot=(0, 0, 0), segs=12):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=radius, location=loc, rotation=rot)
    o = bpy.context.object; o.name = name
    o.scale = scale
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if material: o.data.materials.append(material)
    return o

def torus(name, major, minor, loc, material, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_torus_add(major_radius=major, minor_radius=minor,
                                     major_segments=18, minor_segments=8, location=loc, rotation=rot)
    o = bpy.context.object; o.name = name
    if material: o.data.materials.append(material)
    return o

def tube(name, p1, p2, r1, material, r2=None, verts=10):
    a = Vector(p1); b = Vector(p2); d = b - a
    mid = (a + b) / 2
    if r2 is None:
        bpy.ops.mesh.primitive_cylinder_add(radius=r1, depth=d.length, vertices=verts, location=mid)
    else:
        bpy.ops.mesh.primitive_cone_add(radius1=r1, radius2=r2, depth=d.length, vertices=verts, location=mid)
    o = bpy.context.object; o.name = name
    o.rotation_mode = 'QUATERNION'
    o.rotation_quaternion = Vector((0, 0, 1)).rotation_difference(d.normalized())
    if material: o.data.materials.append(material)
    return o

RY = (0, 1.5708, 0)
RX = (1.5708, 0, 0)

def prism(name, w, d, wh, rh, loc, wall_m, roof_m):
    x0, x1 = -w/2, w/2; y0, y1 = -d/2, d/2
    prof = [(x0, 0), (x1, 0), (x1, wh), (0, wh + rh), (x0, wh)]
    verts = []
    for yy in (y0, y1):
        for (xx, zz) in prof: verts.append((xx, yy, zz))
    faces = [(0,1,2,3,4), (9,8,7,6,5), (0,4,9,5), (1,2,7,6), (4,3,8,9), (3,2,7,8)]
    me = bpy.data.meshes.new(name); me.from_pydata(verts, [], faces); me.update()
    me.materials.append(wall_m); me.materials.append(roof_m)
    for i, pol in enumerate(me.polygons):
        pol.material_index = 1 if i >= 4 else 0
        pol.use_smooth = False
    o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o)
    o.location = loc
    return o

# ---------- builder'lar (her biri objs listesi dondurur) ----------
def b_kaya(p):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=40, ring_count=26, radius=0.5, location=(0, 0, 0.4))
    o = bpy.context.object; o.name = 'Kaya'
    o.scale = p['olcek']; o.rotation_euler = (0, 0, p['rot'])
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    bpy.ops.object.modifier_add(type='SUBSURF'); m = o.modifiers[-1]; m.levels = 2; m.render_levels = 2
    bpy.ops.object.modifier_apply(modifier=m.name)
    tex = bpy.data.textures.new('KayaDoku', type='CLOUDS'); tex.noise_scale = p['noise']; tex.noise_depth = 2
    bpy.ops.object.modifier_add(type='DISPLACE'); dm = o.modifiers[-1]
    dm.texture = tex; dm.strength = p['guc']; dm.texture_coords = 'GLOBAL'
    bpy.ops.object.modifier_apply(modifier=dm.name)
    bpy.ops.object.modifier_add(type='SMOOTH'); sm = o.modifiers[-1]; sm.factor = 0.5; sm.iterations = 2
    bpy.ops.object.modifier_apply(modifier=sm.name)
    bpy.ops.object.modifier_add(type='DECIMATE'); dc = o.modifiers[-1]; dc.ratio = p['oran']
    bpy.ops.object.modifier_apply(modifier=dc.name)
    for pol in o.data.polygons: pol.use_smooth = False
    o.data.materials.append(M['kaya'])
    return [o]

def b_cam(p):
    out = [cyl('Govde', 0.09, p['boy']*0.35, (0, 0, p['boy']*0.17), M['kabuk'], verts=10)]
    kat = 3
    for i in range(kat):
        r = p['yaricap'] * (1 - i*0.24)
        z = p['boy']*0.3 + i * p['boy']*0.22
        out.append(cone('Katman', r, r*0.15, p['boy']*0.34, (0, 0, z + p['boy']*0.17), M['yesil_koyu'] if i%2 else M['yesil'], verts=12))
    return out

def b_oluagac(p):
    u = p['uc']
    out = [tube('Govde', (0,0,0), (0.10, 0.03, p['boy']*0.62), 0.17, M['kabuk'], r2=0.08, verts=10)]
    for (ex, ey, ez, r) in u:
        out.append(tube('Dal', (0.08, 0.02, p['boy']*0.5), (ex, ey, ez), r, M['kabuk'], r2=0.015, verts=8))
    for a in (0.5, 2.6, 4.6):
        out.append(tube('Kok', (0.03, 0.01, 0.20), (math.cos(a)*0.34, math.sin(a)*0.34, 0.03), 0.08, M['kabuk'], r2=0.025, verts=8))
    return out

def b_kasa(p):
    s = p['boyut']
    out = [box('Kasa', (s, s, s), (0, 0, s/2), M['ahsap'])]
    for sx in (-1, 1):
        for sy in (-1, 1):
            out.append(box('KasaKose', (0.09*s+0.02, 0.09*s+0.02, s*1.005), (sx*(s/2-0.045), sy*(s/2-0.045), s/2), M['ahsap_koyu']))
    for z in (0.09*s, s*0.91):
        out.append(box('KasaSerit', (s*1.01, s*1.01, 0.07*s), (0, 0, z), M['ahsap_koyu']))
    return out

def b_varil(p):
    out = [cyl('Varil', 0.32, 0.92, (0, 0, 0.46), p['renk'], verts=18)]
    for z in (0.22, 0.70):
        out.append(torus('Halka', 0.325, 0.022, (0, 0, z), M['metal']))
    out.append(cyl('Kapak', 0.30, 0.03, (0, 0, 0.93), M['metal'], verts=18))
    return out

def b_kumtorba(p):
    out = []
    rows = p['sira']
    for ri, (count, z, off) in enumerate(rows):
        x0 = -(count-1)*0.62/2 + off*0.2
        for i in range(count):
            out.append(sphere('Torba', 1.0, (x0+i*0.62, 0.02*((ri+i)%3-1), z), M['kum'] if (i+ri)%2==0 else M['kum'], scale=(0.33, 0.26, 0.17), rot=(0, 0, 0.07*((i%3)-1))))
    # on tahtalar
    for x in (-0.8, 0.1, 0.95):
        out.append(box('Tahta', (0.26, 0.05, 0.95), (x, -0.42, 0.38), M['ahsap'], rot=(-0.35, 0, 0.04)))
    return out

def b_kampatesi(p):
    out = [cyl('Kor', 0.30, 0.06, (0, 0, 0.04), M['tas_koyu'], verts=14)]
    apex = (0, 0, 0.80)
    for i in range(6):
        a = i * math.tau/6
        out.append(tube('Odun', (math.cos(a)*0.28, math.sin(a)*0.28, 0.06), apex, 0.035, M['ahsap_koyu'], verts=8))
    for i in range(9):
        a = i * math.tau/9
        out.append(sphere('Tas', 0.15, (math.cos(a)*0.48, math.sin(a)*0.48, 0.09), M['tas'], scale=(1, 0.85, 0.7), rot=(0, 0, a)))
    out.append(cone('Alev', 0.24, 0.02, 0.62, (0, 0, 0.45), M['alev'], verts=12))
    out.append(cone('AlevIc', 0.13, 0.01, 0.42, (0.02, 0.01, 0.40), M['altin'], verts=12))
    return out

def b_fener(p):
    out = [cone('Kaide', 0.20, 0.11, 0.35, (0, 0, 0.17), M['tas_koyu'], verts=12),
           cyl('Direk', 0.045, 2.25, (0, 0, 1.42), M['metal'], verts=10),
           cone('Tepe', 0.07, 0.001, 0.22, (0, 0, 2.65), M['metal'], verts=10),
           box('Kol', (0.62, 0.06, 0.06), (0.08, 0, 2.38), M['metal'])]
    for x in ((0.34,) if not p['cift'] else (0.34, -0.18)):
        out.append(cyl('Zincir', 0.012, 0.18, (x, 0, 2.26), M['metal'], verts=8))
        out.append(box('FenerUst', (0.22, 0.22, 0.05), (x, 0, 2.14), M['metal']))
        out.append(box('FenerAlt', (0.20, 0.20, 0.04), (x, 0, 1.86), M['metal']))
        out.append(box('FenerCam', (0.16, 0.16, 0.24), (x, 0, 2.00), M['alev']))
        for cx in (-0.09, 0.09):
            for cy in (-0.09, 0.09):
                out.append(box('FenerKosesi', (0.025, 0.025, 0.28), (x+cx, cy, 2.00), M['metal']))
    return out

def b_sandik(p):
    renks = p['renk']
    out = [box('Govde', (1.1, 0.62, 0.46), (0, 0, 0.27), renks)]
    lid = cyl('Kapak', 0.31, 1.1, (0, 0, 0.50), renks, rot=RY, verts=16)
    lid.scale = (0.72, 1.0, 1.0)
    bpy.context.view_layer.objects.active = lid; lid.select_set(True)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True); lid.select_set(False)
    out.append(lid)
    for x in (-0.36, 0.36):
        out.append(box('Kusak', (0.09, 0.66, 0.70), (x, 0, 0.36), M['metal']))
    out.append(box('Kilit', (0.20, 0.05, 0.28), (0, -0.335, 0.50), M['metal']))
    out.append(torus('Halka', 0.058, 0.016, (0, -0.37, 0.62), M['metal'], rot=RX))
    for sx in (-0.51, 0.51):
        for sy in (-0.27, 0.27):
            out.append(box('Ayak', (0.15, 0.15, 0.09), (sx, sy, 0.045), M['ahsap_koyu']))
    return out

def b_masa(p):
    out = []
    if p['yuvarlak']:
        out.append(cyl('Tabla', 0.75, 0.07, (0, 0, 0.74), M['ahsap'], verts=20))
        out.append(cyl('AyakMerkez', 0.09, 0.7, (0, 0, 0.36), M['ahsap_koyu'], verts=12))
        out.append(cyl('Taban', 0.38, 0.06, (0, 0, 0.03), M['ahsap_koyu'], verts=16))
    else:
        out.append(box('Tabla', (1.5, 0.85, 0.07), (0, 0, 0.74), M['ahsap']))
        for sx in (-0.62, 0.62):
            for sy in (-0.3, 0.3):
                out.append(box('Bacak', (0.09, 0.09, 0.7), (sx, sy, 0.35), M['ahsap_koyu']))
        out.append(box('AltRaf', (1.3, 0.7, 0.05), (0, 0, 0.18), M['ahsap_koyu']))
    return out

def b_sandalye(p):
    out = [box('Oturak', (0.46, 0.44, 0.06), (0, 0, 0.46), M['ahsap'])]
    for sx in (-0.18, 0.18):
        for sy in (-0.18, 0.18):
            out.append(box('Bacak', (0.06, 0.06, 0.46), (sx, sy, 0.23), M['ahsap_koyu']))
    for sx in (-0.18, 0.18):
        out.append(box('SirtDirek', (0.06, 0.05, 0.52), (sx, 0.20, 0.74), M['ahsap_koyu']))
    out.append(box('Sirt', (0.44, 0.05, 0.20), (0, 0.20, 0.93), M['ahsap']))
    if p['kol']:
        for sx in (-0.24, 0.24):
            out.append(box('Kolcak', (0.06, 0.42, 0.05), (sx, 0, 0.68), M['ahsap']))
    return out

def b_tabure(p):
    out = [cyl('Oturak', 0.24, 0.06, (0, 0, 0.46), M['ahsap'], verts=16)]
    for a in (0.4, 2.5, 4.6):
        out.append(tube('Bacak', (math.cos(a)*0.15, math.sin(a)*0.15, 0.02), (math.cos(a)*0.20, math.sin(a)*0.20, 0.44), 0.028, M['ahsap_koyu'], verts=8))
    return out

def b_cekmece(p):
    out = [box('Dolap', (0.8, 0.45, 1.05), (0, 0, 0.525), M['ahsap'])]
    for i in range(3):
        z = 0.22 + i*0.32
        out.append(box('CekmeceOn', (0.68, 0.03, 0.24), (0, -0.24, z), M['ahsap_acik']))
        out.append(sphere('Kulp', 0.035, (0, -0.28, z), M['metal'], scale=(1, 0.7, 1)))
    out.append(box('UstTabla', (0.88, 0.52, 0.05), (0, 0, 1.08), M['ahsap_koyu']))
    return out

def b_yatak(p):
    out = [box('Yastik', (0.45, 0.38, 0.16), (0.62, 0, 0.20), M['beyaz'], rot=(0, 0, 0.15))]
    la = cyl('Rulo', 0.19, 1.5, (0, 0, 0.17), p['renk'], rot=RY, verts=14)
    la.scale = (1, 1, 0.78)
    bpy.context.view_layer.objects.active = la; la.select_set(True)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True); la.select_set(False)
    out.append(la)
    for x in (-0.45, 0.45):
        out.append(torus('Kayis', 0.20, 0.02, (x, 0, 0.17), M['ahsap_koyu'], rot=RY))
    return out

def b_cadir(p):
    out = [prism('Cadir', 2.0, 2.6, 1.15, 0.85, (0, 0, 0), p['renk'], p['renk'])]
    out.append(cyl('DirekOn', 0.03, 1.95, (0, -1.28, 0.95), M['ahsap_koyu'], verts=8))
    out.append(cyl('DirekArka', 0.03, 1.95, (0, 1.28, 0.95), M['ahsap_koyu'], verts=8))
    out.append(box('Giris', (0.8, 0.04, 1.1), (0, -1.32, 0.55), M['ahsap_koyu']))
    return out

def b_kilic(p):
    out = []
    bpy.ops.mesh.primitive_cone_add(vertices=4, radius1=0.085, radius2=0.001, depth=0.85,
                                    location=(0, 0, 0.85), rotation=(0, 0, 0.7854))
    blade = bpy.context.object; blade.name = 'Namlu'
    blade.scale = (1, 0.28, 1)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    blade.data.materials.append(p['malzeme']); out.append(blade)
    out.append(box('Siper', (0.24, 0.06, 0.045), (0, 0, 0.40), p['malzeme']))
    out.append(cyl('Sap', 0.024, 0.17, (0, 0, 0.29), M['ahsap_koyu'], verts=10))
    out.append(sphere('Topuz', 0.038, (0, 0, 0.18), p['malzeme']))
    return out

def b_balta(p):
    out = [tube('Sap', (0, 0, 0.05), (0.10, 0, 0.78), 0.028, M['ahsap'], verts=10)]
    out.append(box('Agiz', (0.30, 0.045, 0.20), (0.20, 0, 0.72), M['metal'], rot=(0, 0, -0.25)))
    out.append(box('AgizKenar', (0.07, 0.05, 0.23), (0.35, 0, 0.68), M['celik'], rot=(0, 0, -0.25)))
    out.append(box('Kasa', (0.09, 0.09, 0.14), (0.08, 0, 0.72), M['metal']))
    return out

def b_kalkan(p):
    out = [cyl('KalkanGovde', 0.42, 0.05, (0, 0, 0.48), p['renk'], rot=RX, verts=24),
           sphere('Gobek', 0.11, (0, -0.05, 0.48), M['metal'], scale=(1, 0.55, 1)),
           torus('Halka', 0.42, 0.025, (0, -0.01, 0.48), M['metal'], rot=(0, 0, 0))]
    # torus default XY duzleminde: kalkan on yuzeyi XZ oldugu icin dusur (RX 90)
    out[-1].rotation_euler = (1.5708, 0, 0)
    return out

def b_iksir(p):
    out = [sphere('SiseGovde', 0.16, (0, 0, 0.15), p['cam'], scale=(1, 1, 1.15)),
           cyl('Boyun', 0.055, 0.20, (0, 0, 0.36), p['cam'], verts=12),
           cyl('Sivi', 0.135, 0.16, (0, 0, 0.13), p['sivi'], verts=14),
           cyl('Mantar', 0.045, 0.08, (0, 0, 0.48), M['ahsap_acik'], verts=10)]
    return out

def b_sutun(p):
    out = [box('Kaide', (0.85, 0.85, 0.22), (0, 0, 0.11), M['tas'])]
    if p['kirik']:
        out.append(cyl('GovdeAlt', 0.30, 1.15, (0, 0, 0.79), M['tas'], verts=14))
        out.append(cyl('Parca', 0.30, 0.85, (0.65, 0.25, 0.30), M['tas'], rot=(1.45, 0, 0.4), verts=14))
        out.append(box('BaslikParca', (0.7, 0.7, 0.18), (1.05, 0.5, 0.10), M['tas'], rot=(0, 0, 0.5)))
    else:
        out.append(cyl('Govde', 0.30, 2.3, (0, 0, 1.37), M['tas'], verts=14))
        out.append(box('Baslik', (0.85, 0.85, 0.22), (0, 0, 2.63), M['tas']))
        for i in range(6):
            a = i * math.tau/6
            out.append(tube('Yiv', (math.cos(a)*0.30, math.sin(a)*0.30, 0.30), (math.cos(a)*0.30, math.sin(a)*0.30, 2.45), 0.012, M['tas_koyu'], verts=6))
    return out

def b_kristal(p):
    out = [sphere('AnaKaya', 0.42, (0, 0, 0.18), M['tas_koyu'], scale=(1.2, 1.0, 0.65))]
    for (tx, ty, th, r) in p['uclar']:
        out.append(tube('Kristal', (tx*0.35, ty*0.35, 0.25), (tx, ty, th), r, p['renk'], r2=0.012, verts=6))
    return out

def b_mantar(p):
    out = [cyl('Sap', 0.07, 0.34, (0, 0, 0.17), M['beyaz'], verts=12),
           sphere('Sapka', 0.26, (0, 0, 0.38), p['renk'], scale=(1, 1, 0.55))]
    return out

def b_cali(p):
    out = []
    for (x, y, z, r) in p['toplar']:
        out.append(sphere('CaliTopu', r, (x, y, z), M['yesil'] if (int(x*10) % 2 == 0) else M['yesil_koyu'], scale=(1, 0.85, 0.8)))
    return out

def b_araba(p):
    out = []
    out.append(box('Govde', (4.1, 1.75, 0.55), (0, 0, 0.62), p['renk']))
    out.append(box('Kabin', (2.0, 1.6, 0.52), (p['kabin_x'], 0, 1.12), p['renk']))
    out.append(box('CamBand', (1.9, 1.66, 0.30), (p['kabin_x'], 0, 1.18), M['cam']))
    for wx in (-1.35, 1.35):
        for wy in (-0.82, 0.82):
            if p.get('egik') and wx < 0 and wy < 0: continue
            out.append(torus('Teker', 0.30, 0.11, (wx, wy, 0.32), M['lastik'], rot=RX))
            out.append(cyl('Jant', 0.13, 0.10, (wx, wy, 0.32), M['metal'], rot=RX, verts=12))
    if p.get('egik'):
        out.append(box('Kaporta', (0.9, 1.7, 0.06), (-1.7, -0.95, 0.28), p['renk'], rot=(0.5, 0.15, 0.2)))
    return out

def b_koni(p):
    out = [cone('Koni', 0.17, 0.045, 0.52, (0, 0, 0.28), M['turuncu'], verts=16),
           box('Taban', (0.36, 0.36, 0.04), (0, 0, 0.02), M['turuncu']),
           cyl('Serit', 0.115, 0.10, (0, 0, 0.30), M['beyaz'], verts=16)]
    if p['devrik']:
        rotm = Matrix.Rotation(1.45, 4, 'X')
        for o in out:
            o.matrix_world = rotm @ o.matrix_world
    return out

def b_lastik(p):
    out = []
    for i, z in enumerate((0.17, 0.47, 0.77)):
        out.append(torus('Lastik', 0.28, 0.14, (0.02*i, 0, z), M['lastik'], rot=(0.03*i, 0.02*i, 0)))
    return out

def b_bariyer(p):
    out = []
    for sx in (-1.05, 1.05):
        out.append(box('AyakA', (0.07, 0.55, 1.05), (sx, -0.18, 0.48), M['ahsap_koyu'], rot=(0.35, 0, 0)))
        out.append(box('AyakB', (0.07, 0.55, 1.05), (sx, 0.18, 0.48), M['ahsap_koyu'], rot=(-0.35, 0, 0)))
    for i in range(6):
        x = -1.25 + i*0.5
        m = M['kirmizi'] if i % 2 == 0 else M['beyaz']
        out.append(box('Serit', (0.5, 0.05, 0.24), (x, 0, 0.95), m, rot=(0, 0, 0.03 if i%2 else -0.03)))
    return out

def b_lamba(p):
    out = [tube('Direk', (0, 0, 0), (0.05, 0, 2.1), 0.05, M['metal'], r2=0.035, verts=10),
           tube('Kol', (0.05, 0, 2.05), (0.55, 0, 2.35), 0.035, M['metal'], verts=8),
           box('LambaKasa', (0.34, 0.20, 0.12), (0.62, 0, 2.28), M['metal'], rot=(0, -0.25, 0)),
           box('LambaCam', (0.28, 0.16, 0.05), (0.63, 0, 2.20), M['alev'], rot=(0, -0.25, 0))]
    return out

ENTRIES = [
    ('Kaya1', b_kaya, {'olcek': (1.3, 1.0, 0.85), 'rot': 0.4, 'noise': 0.32, 'guc': 0.30, 'oran': 0.14}),
    ('Kaya2', b_kaya, {'olcek': (1.0, 1.35, 0.70), 'rot': 1.8, 'noise': 0.45, 'guc': 0.38, 'oran': 0.12}),
    ('Kaya3', b_kaya, {'olcek': (0.85, 0.85, 1.05), 'rot': 3.1, 'noise': 0.25, 'guc': 0.24, 'oran': 0.18}),
    ('Kaya4', b_kaya, {'olcek': (1.55, 0.90, 0.62), 'rot': 5.0, 'noise': 0.55, 'guc': 0.42, 'oran': 0.10}),
    ('Kaya5', b_kaya, {'olcek': (1.1, 1.1, 0.9), 'rot': 2.2, 'noise': 0.38, 'guc': 0.28, 'oran': 0.16}),
    ('Kaya6', b_kaya, {'olcek': (0.75, 1.2, 0.65), 'rot': 4.4, 'noise': 0.28, 'guc': 0.34, 'oran': 0.13}),
    ('CamUzun', b_cam, {'boy': 3.6, 'yaricap': 0.95}),
    ('CamGenis', b_cam, {'boy': 2.4, 'yaricap': 1.25}),
    ('OluAgac1', b_oluagac, {'boy': 2.6, 'uc': [(-0.75, 0.35, 2.05, 0.07), (0.85, -0.25, 2.25, 0.06), (0.35, 0.65, 2.35, 0.05)]}),
    ('OluAgac2', b_oluagac, {'boy': 3.1, 'uc': [(-0.95, -0.2, 2.4, 0.08), (0.55, 0.55, 2.7, 0.06), (-0.2, 0.8, 2.2, 0.045)]}),
    ('OluAgac3', b_oluagac, {'boy': 2.1, 'uc': [(0.7, 0.45, 1.8, 0.06), (-0.6, -0.35, 1.95, 0.05)]}),
    ('Cali1', b_cali, {'toplar': [(0, 0, 0.35, 0.42), (0.35, 0.1, 0.28, 0.30), (-0.33, -0.08, 0.26, 0.28)]}),
    ('Cali2', b_cali, {'toplar': [(0, 0, 0.30, 0.36), (0.28, -0.15, 0.24, 0.25)]}),
    ('Mantar1', b_mantar, {'renk': None}),
    ('Mantar2', b_mantar, {'renk': None}),
    ('KristalTurkuaz', b_kristal, {'renk': None, 'uclar': [(0.25, 0.1, 0.85, 0.09), (-0.28, 0.18, 0.62, 0.07), (0.05, -0.3, 0.55, 0.06)]}),
    ('KristalMor', b_kristal, {'renk': None, 'uclar': [(-0.22, -0.12, 0.78, 0.085), (0.3, 0.22, 0.58, 0.065)]}),
    ('KasaKucuk', b_kasa, {'boyut': 0.55}),
    ('KasaOrta', b_kasa, {'boyut': 0.8}),
    ('KasaBuyuk', b_kasa, {'boyut': 1.05}),
    ('VarilKirmizi', b_varil, {'renk': None}),
    ('VarilMavi', b_varil, {'renk': None}),
    ('VarilPasli', b_varil, {'renk': None}),
    ('KumBarikatDuz', b_kumtorba, {'sira': [(5, 0.15, 0.0), (4, 0.38, 0.4), (3, 0.61, 0.15)]}),
    ('KumBarikatKisa', b_kumtorba, {'sira': [(3, 0.15, 0.0), (3, 0.38, 0.2)]}),
    ('KampAtesi1', b_kampatesi, {}),
    ('KampAtesi2', b_kampatesi, {'grup_olcek': 1.35}),
    ('FenerTek', b_fener, {'cift': False}),
    ('FenerCift', b_fener, {'cift': True}),
    ('SandikKoyu', b_sandik, {'renk': None}),
    ('SandikKirmizi', b_sandik, {'renk': None}),
    ('SandikMavi', b_sandik, {'renk': None}),
    ('MasaDikdortgen', b_masa, {'yuvarlak': False}),
    ('MasaYuvarlak', b_masa, {'yuvarlak': True}),
    ('Sandalye', b_sandalye, {'kol': False}),
    ('SandalyeKollu', b_sandalye, {'kol': True}),
    ('Tabure', b_tabure, {}),
    ('YatakRulo', b_yatak, {'renk': None}),
    ('CekmeceDolap', b_cekmece, {}),
    ('CadirYesil', b_cadir, {'renk': None}),
    ('CadirKahve', b_cadir, {'renk': None}),
    ('KilicCelik', b_kilic, {'malzeme': None}),
    ('KilicAltin', b_kilic, {'malzeme': None}),
    ('Balta', b_balta, {}),
    ('SavasBaltasi', b_balta, {'grup_olcek': 1.25}),
    ('Kalkan', b_kalkan, {'renk': None}),
    ('IksirKirmizi', b_iksir, {'cam': None, 'sivi': None}),
    ('IksirMavi', b_iksir, {'cam': None, 'sivi': None}),
    ('IksirYesil', b_iksir, {'cam': None, 'sivi': None}),
    ('SutunSaglam', b_sutun, {'kirik': False}),
    ('SutunKirik', b_sutun, {'kirik': True}),
    ('ArabaEnkaz', b_araba, {'renk': None, 'kabin_x': -0.2, 'egik': False}),
    ('PikapEnkaz', b_araba, {'renk': None, 'kabin_x': 0.85, 'egik': False}),
    ('TrafikKonisi', b_koni, {'devrik': False}),
    ('DevrikKoni', b_koni, {'devrik': True}),
    ('LastikYigini', b_lastik, {}),
    ('YolBariyeri', b_bariyer, {}),
    ('SokakLambasi', b_lamba, {}),
    ('ElFeneri', b_fener, {'cift': False, 'grup_olcek': 0.55}),
    ('CaliBuyuk', b_cali, {'toplar': [(0, 0, 0.42, 0.52), (0.42, 0.12, 0.34, 0.36), (-0.4, -0.1, 0.32, 0.34), (0.05, 0.35, 0.30, 0.30)]}),
]
assert len(ENTRIES) == 60, f"sayi {len(ENTRIES)} != 60"

# parametre sonrasi renk/malzeme duzeltmeleri (None parametreleri gercek materyale cevir)
def gercekle(fn_name, p):
    if fn_name == 'b_mantar': p['renk'] = M['kirmizi'] if p.get('_ikinci') else M['kirmizi']
    return p

def setup_render(center, radius, mins):
    ld = bpy.data.lights.new('Sun', 'SUN'); ld.energy = 4.0
    li = bpy.data.objects.new('Sun', ld); bpy.context.collection.objects.link(li)
    li.location = center + Vector((radius*2, -radius*2, radius*3)); li.rotation_euler = (0.9, 0.2, 0.6)
    bpy.ops.mesh.primitive_plane_add(size=radius*40, location=(center.x, center.y, mins.z - 0.01))
    g = bpy.context.object; g.name = 'Ground'
    g.data.materials.append(mat('Ground', (0.42, 0.48, 0.34)))
    cd = bpy.data.cameras.new('Cam'); cd.clip_start = radius/100; cd.clip_end = radius*50; cd.lens = 38
    cam = bpy.data.objects.new('Cam', cd); bpy.context.collection.objects.link(cam)
    cam.location = center + Vector((radius*2.2, -radius*2.2, radius*1.35))
    cam.rotation_euler = (center - cam.location).to_track_quat('-Z', 'Y').to_euler()
    scene = bpy.context.scene; scene.camera = cam
    w = bpy.data.worlds.new('W'); scene.world = w; w.use_nodes = True
    w.node_tree.nodes['Background'].inputs[0].default_value = (0.55, 0.62, 0.72, 1)
    w.node_tree.nodes['Background'].inputs[1].default_value = 0.8
    try: scene.render.engine = 'BLENDER_EEVEE_NEXT'
    except Exception: scene.render.engine = 'CYCLES'; scene.cycles.samples = 16
    scene.render.resolution_x = 640; scene.render.resolution_y = 480
    return scene

def yere_oturt_group(objs):
    mins = Vector((1e9,)*3)
    for o in objs:
        for c in o.bound_box:
            v = o.matrix_world @ Vector(c)
            for i in range(3): mins[i] = min(mins[i], v[i])
    for o in objs: o.location.z -= mins.z
    return mins

RENK_DONUSUM = {
    'VarilKirmizi': ('kirmizi',), 'VarilMavi': ('mavi',), 'VarilPasli': ('pas',),
    'KristalTurkuaz': ('kristal',), 'KristalMor': ('kristal_mor',),
    'SandikKoyu': ('ahsap_koyu',), 'SandikKirmizi': ('kirmizi',), 'SandikMavi': ('mavi',),
    'CadirYesil': ('bez_yesil',), 'CadirKahve': ('bez_kahve',),
    'KilicCelik': ('celik',), 'KilicAltin': ('altin',),
    'Kalkan': ('kirmizi',), 'ArabaEnkaz': ('pas',), 'PikapEnkaz': ('mavi',),
    'YatakRulo': ('kirmizi_kuma',),
}
for idx, (name, fn, params) in enumerate(ENTRIES, 1):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    mats()
    p = dict(params)
    # None parametreleri isimden gercek materyale cevir
    if name in RENK_DONUSUM:
        key = RENK_DONUSUM[name][0]
        for kk in p:
            if p[kk] is None: p[kk] = M[key]
    if fn.__name__ == 'b_mantar':
        p['renk'] = M['kirmizi'] if idx % 2 == 0 else M['yesil']
    if fn.__name__ == 'b_iksir':
        p['cam'] = M['cam']
        p['sivi'] = {'IksirKirmizi': M['alev'], 'IksirMavi': M['kristal'], 'IksirYesil': M['kristal_mor']}[name]
    objs = fn(p)
    if p.get('grup_olcek'):
        g = p['grup_olcek']
        for o in objs:
            o.location = o.location * g
            o.scale = o.scale * g
            bpy.ops.object.select_all(action='DESELECT')
            o.select_set(True)
            bpy.context.view_layer.objects.active = o
            bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
            o.select_set(False)
    mins0 = yere_oturt_group(objs)
    # export
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    fbx = os.path.join(FBX_DIR, name + '.fbx')
    bbox_min = Vector((1e9,)*3); bbox_max = Vector((-1e9,)*3)
    for o in objs:
        for c in o.bound_box:
            v = o.matrix_world @ Vector(c)
            for i in range(3):
                bbox_min[i] = min(bbox_min[i], v[i]); bbox_max[i] = max(bbox_max[i], v[i])
    center = (bbox_min + bbox_max) / 2
    radius = max((bbox_max - bbox_min).length / 2, 0.35)
    bpy.ops.export_scene.fbx(filepath=fbx, use_selection=True, apply_unit_scale=True,
                             axis_forward='-Z', axis_up='Y', object_types={'MESH'},
                             mesh_smooth_type='FACE', add_leaf_bones=False, bake_anim=False)
    scene = setup_render(center, radius, bbox_min)
    scene.render.filepath = os.path.join(IMG_DIR, name + '.png')
    bpy.ops.render.render(write_still=True)
    nv = sum(len(o.data.vertices) for o in objs if o.type == 'MESH')
    nf = sum(len(o.data.polygons) for o in objs if o.type == 'MESH')
    print(f"MODEL {idx}/60 {name} OK fbx={os.path.getsize(fbx)} vert={nv} yuz={nf}")
print('URETIM60_TAMAM')
