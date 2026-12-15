# 3B sise (lathe profil) — Blender 5.x prosedurel model (PLAN §2/4, TF-007 ileride 3B parti masasi).
# Calistirma: blender --background --factory-startup --python build_bottle.py
# Ciktilar: ../assets/bottle.glb , ../bottle.blend
# Profil merkezden baslayip govde->omuz->boyun->agiz halkasi->ic agiz sirasiyla doner (48 dilim).
import bpy, os, math
from mathutils import Vector

HERE = os.path.dirname(os.path.abspath(__file__))
GAME = os.path.dirname(HERE)
bpy.ops.wm.read_factory_settings(use_empty=True)

def mat(name, color, rough=0.5, metal=0.0, transmission=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    bsdf = next(n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    lin = tuple(c ** 2.2 for c in color)
    bsdf.inputs["Base Color"].default_value = (*lin, 1.0)
    bsdf.inputs["Roughness"].default_value = rough
    bsdf.inputs["Metallic"].default_value = metal
    if "Transmission Weight" in bsdf.inputs:
        bsdf.inputs["Transmission Weight"].default_value = transmission
    return m

GLASS = mat("GlassGreen", (0.10, 0.42, 0.20), 0.08, 0.0, transmission=0.92)
LABEL = mat("LabelCream", (0.92, 0.87, 0.72), 0.85)
STRIPE = mat("LabelRed", (0.72, 0.12, 0.10), 0.6)

# (yaricap, z) profili — alttan agza, sonra icten kapanis
PROFILE = [
    (0.000, 0.000),
    (0.038, 0.000),
    (0.045, 0.004),
    (0.046, 0.020),
    (0.046, 0.150),
    (0.044, 0.185),
    (0.036, 0.215),
    (0.024, 0.242),
    (0.0165, 0.258),
    (0.0155, 0.285),
    (0.0155, 0.292),
    (0.0195, 0.296),   # agiz halkasi
    (0.0195, 0.306),
    (0.0150, 0.310),   # dudak ustu
    (0.0115, 0.306),   # ic agiz
    (0.0115, 0.290),
    (0.000, 0.288),    # ic kapanis
]
SEG = 48
verts = []
for (r, z) in PROFILE:
    if r == 0.0:
        verts.append((0.0, 0.0, z))
    else:
        for i in range(SEG):
            a = 2 * math.pi * i / SEG
            verts.append((r * math.cos(a), r * math.sin(a), z))

faces = []
idx = 0
ring_start = []
for (r, z) in PROFILE:
    ring_start.append(idx)
    idx += 1 if r == 0.0 else SEG
for k in range(len(PROFILE) - 1):
    a0, b0 = ring_start[k], ring_start[k + 1]
    ra, rb = PROFILE[k][0], PROFILE[k + 1][0]
    if ra == 0.0:
        for i in range(SEG):
            faces.append((a0, b0 + (i + 1) % SEG, b0 + i))
    elif rb == 0.0:
        for i in range(SEG):
            faces.append((b0, a0 + i, a0 + (i + 1) % SEG))
    else:
        for i in range(SEG):
            j = (i + 1) % SEG
            faces.append((a0 + i, a0 + j, b0 + j, b0 + i))

mesh = bpy.data.meshes.new("BottleMesh")
mesh.from_pydata(verts, [], faces)
mesh.update()
bottle = bpy.data.objects.new("Bottle", mesh)
bpy.context.collection.objects.link(bottle)
for p in mesh.polygons:
    p.use_smooth = True
bottle.data.materials.append(GLASS)

objs = [bottle]

def cyl(name, loc, radius, depth, material):
    bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=radius, depth=depth, location=loc)
    o = bpy.context.active_object; o.name = name
    o.data.materials.append(material)
    objs.append(o); return o

# Etiket bandi (govde ortasi) + ince kirmizi serit
cyl("Label", (0, 0, 0.100), 0.0468, 0.058, LABEL)
cyl("LabelStripe", (0, 0, 0.100), 0.0472, 0.010, STRIPE)

# --- Render (dogrulama onizlemesi) ---
bpy.ops.mesh.primitive_cube_add(location=(0, 0, -0.016))
table = bpy.context.active_object; table.name = "TableTop"; table.dimensions = (0.70, 0.55, 0.032)
bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
table.data.materials.append(mat("TableWood", (0.30, 0.17, 0.08), 0.8))

def look_at(obj, target):
    d = Vector(target) - obj.location
    obj.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()

bpy.ops.object.light_add(type="AREA", location=(0.30, -0.35, 0.55))
key = bpy.context.active_object; key.name = "Key"; key.data.energy = 60
key.data.shape = "RECTANGLE"; key.data.size = 0.5; key.data.size_y = 0.35
look_at(key, (0, 0, 0.15))
bpy.ops.object.light_add(type="POINT", location=(-0.45, 0.35, 0.45))
fill = bpy.context.active_object; fill.name = "Fill"; fill.data.energy = 6
bpy.ops.object.camera_add(location=(0.42, -0.62, 0.42))
cam = bpy.context.active_object; cam.name = "PreviewCamera"
look_at(cam, (0, 0, 0.14)); cam.data.lens = 55
bpy.context.scene.camera = cam

scene = bpy.context.scene
scene.render.engine = "CYCLES"; scene.cycles.samples = 64; scene.cycles.use_denoising = True
scene.render.resolution_x = 800; scene.render.resolution_y = 900
world = bpy.data.worlds.new("World"); scene.world = world; world.use_nodes = True
bg = next(n for n in world.node_tree.nodes if n.type == "BACKGROUND")
bg.inputs[0].default_value = (0.008, 0.010, 0.016, 1.0); bg.inputs[1].default_value = 0.55

blend_path = os.path.join(GAME, "bottle.blend")
bpy.ops.wm.save_as_mainfile(filepath=blend_path)

names = {o.name for o in objs}
for o in bpy.data.objects:
    o.select_set(o.name in names)
bpy.context.view_layer.objects.active = bottle
glb_path = os.path.join(GAME, "assets", "bottle.glb")
os.makedirs(os.path.dirname(glb_path), exist_ok=True)
bpy.ops.export_scene.gltf(filepath=glb_path, export_format="GLB", use_selection=True)
print("GLB:", glb_path, os.path.getsize(glb_path))

preview_path = os.path.join(GAME, "assets", "bottle-preview.png")
scene.render.filepath = preview_path
bpy.ops.render.render(write_still=True)
print("PREVIEW:", preview_path, os.path.getsize(preview_path))
print("DONE")
