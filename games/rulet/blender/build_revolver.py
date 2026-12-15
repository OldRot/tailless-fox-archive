# 3B oyuncak/karikatür revolver — Blender 5.x prosedürel model (Rus Ruleti parti oyunu).
# Calistirma: blender --background --factory-startup --python build_revolver.py
# Ciktilar: ../assets/revolver.glb (sadece revolver), ../../assets/projects/rulet-cover.png, ../rulet.blend
# Namlu +X yonunde, silindir ekseni de X (Three.js'de CylinderSpin grubunu X etrafinda dondururuz).
import bpy, os, math
from mathutils import Vector

HERE = os.path.dirname(os.path.abspath(__file__))
GAME = os.path.dirname(HERE)
SITE = os.path.abspath(os.path.join(GAME, "..", ".."))
bpy.ops.wm.read_factory_settings(use_empty=True)

def mat(name, color, rough=0.5, metal=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    bsdf = next(n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    lin = tuple(c ** 2.2 for c in color)
    bsdf.inputs["Base Color"].default_value = (*lin, 1.0)
    bsdf.inputs["Roughness"].default_value = rough
    bsdf.inputs["Metallic"].default_value = metal
    return m

CHROME = mat("Chrome", (0.75, 0.78, 0.82), 0.22, 0.95)
STEEL  = mat("DarkSteel", (0.16, 0.17, 0.19), 0.35, 0.85)
GRIP   = mat("GripOrange", (0.72, 0.30, 0.08), 0.55)
RED    = mat("AccentRed", (0.80, 0.08, 0.06), 0.4)
BLACK  = mat("HoleDark", (0.02, 0.02, 0.02), 0.8)

objs = []
def box(name, loc, dims, material, rot=(0,0,0), bevel=0.0):
    bpy.ops.mesh.primitive_cube_add(location=loc, rotation=rot)
    o = bpy.context.active_object; o.name = name; o.dimensions = dims
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if material: o.data.materials.append(material)
    if bevel > 0:
        mod = o.modifiers.new("bev", "BEVEL"); mod.width = bevel; mod.segments = 2
    objs.append(o); return o

def cyl(name, loc, radius, depth, material, rot=(0,0,0), verts=32):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=radius, depth=depth, location=loc, rotation=rot)
    o = bpy.context.active_object; o.name = name
    if material: o.data.materials.append(material)
    objs.append(o); return o

# Masanin ustunde yatan, namlu +X. Govde merkezi etrafinda.
Z = 0.028  # zemin referansi (silindir yaricapi)

# --- Govde (frame) ---
box("Frame", (-0.02, 0, Z+0.012), (0.13, 0.032, 0.045), CHROME, bevel=0.006)
# Namlu
cyl("Barrel", (0.115, 0, Z+0.02), 0.016, 0.15, CHROME, rot=(0, math.radians(90), 0))
box("BarrelRib", (0.115, 0, Z+0.038), (0.15, 0.006, 0.008), STEEL)
cyl("Muzzle", (0.192, 0, Z+0.02), 0.0175, 0.012, STEEL, rot=(0, math.radians(90), 0))
cyl("MuzzleHole", (0.199, 0, Z+0.02), 0.009, 0.004, BLACK, rot=(0, math.radians(90), 0))

# --- Silindir (donecek grup: CylinderSpin) ---
# Bos obje pivotu silindir ekseni uzerinde
bpy.ops.object.empty_add(type='PLAIN_AXES', location=(0.01, 0, Z+0.012))
pivot = bpy.context.active_object; pivot.name = "CylinderSpin"
objs.append(pivot)
def spin_part(o):
    o.parent = pivot
    return o
c = cyl("CylinderBody", (0.01, 0, Z+0.012), 0.030, 0.045, STEEL, rot=(0, math.radians(90), 0))
spin_part(c)
# 6 komine deligi izlenimi: on y yuzde koyu halkalar + bir kirmizi isaret topu
for i in range(6):
    a = math.radians(i * 60)
    y, z = math.cos(a) * 0.019, Z + 0.012 + math.sin(a) * 0.019
    h = cyl(f"Chamber{i}", (0.034, y, z), 0.0075, 0.006, BLACK, rot=(0, math.radians(90), 0))
    spin_part(h)
mk = box("SpinMarker", (0.01, 0.030, Z+0.012), (0.04, 0.006, 0.010), RED)
spin_part(mk)

# Horoz (hammer) + gez
box("Hammer", (-0.095, 0, Z+0.045), (0.035, 0.010, 0.030), STEEL, rot=(0, math.radians(-25), 0), bevel=0.003)
box("RearSight", (-0.075, 0, Z+0.045), (0.014, 0.005, 0.012), STEEL)
# Tetik korkulugu (torus parcasi gorunumu icin tam torus, govdeye gomulu)
bpy.ops.mesh.primitive_torus_add(major_radius=0.022, minor_radius=0.0045, major_segments=28, minor_segments=10,
                                 location=(-0.045, 0, Z-0.012), rotation=(0, math.radians(90), 0))
tg = bpy.context.active_object; tg.name = "TriggerGuard"; tg.data.materials.append(CHROME); objs.append(tg)
box("Trigger", (-0.048, 0, Z+0.002), (0.008, 0.005, 0.020), STEEL, rot=(0, math.radians(15), 0))

# Kabza (grip): masaya yatar sekilde arkaya uzanan turuncu sap
box("Grip", (-0.125, 0, Z+0.002), (0.115, 0.030, 0.042), GRIP, rot=(0, math.radians(18), 0), bevel=0.010)
box("GripCap", (-0.178, 0, Z-0.012), (0.016, 0.033, 0.046), STEEL, rot=(0, math.radians(18), 0), bevel=0.004)

# --- Render sahnesi: koyu kumas masa + aydinlatma ---
bpy.ops.mesh.primitive_cube_add(location=(0, 0, -0.032))
table = bpy.context.active_object; table.name = "TableTop"; table.dimensions = (1.5, 1.0, 0.04)
bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
table.data.materials.append(mat("TableCloth", (0.07, 0.22, 0.10), 0.95))

def look_at(obj, target):
    d = Vector(target) - obj.location
    obj.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()

bpy.ops.object.light_add(type="AREA", location=(0.15, -0.25, 0.65))
key = bpy.context.active_object; key.name = "Key"
key.data.energy = 60; key.data.shape = "RECTANGLE"; key.data.size = 0.8; key.data.size_y = 0.5
look_at(key, (0, 0, 0.03))
bpy.ops.object.light_add(type="POINT", location=(-0.5, 0.5, 0.4))
fill = bpy.context.active_object; fill.name = "Fill"; fill.data.energy = 8
bpy.ops.object.camera_add(location=(0.42, -0.52, 0.38))
cam = bpy.context.active_object; cam.name = "CoverCamera"
look_at(cam, (0.0, 0, 0.02)); cam.data.lens = 50
bpy.context.scene.camera = cam

scene = bpy.context.scene
scene.render.engine = "CYCLES"; scene.cycles.samples = 64; scene.cycles.use_denoising = True
scene.render.resolution_x = 1200; scene.render.resolution_y = 800
world = bpy.data.worlds.new("World"); scene.world = world; world.use_nodes = True
bg = next(n for n in world.node_tree.nodes if n.type == "BACKGROUND")
bg.inputs[0].default_value = (0.006, 0.008, 0.012, 1.0); bg.inputs[1].default_value = 0.5

blend_path = os.path.join(GAME, "rulet.blend")
bpy.ops.wm.save_as_mainfile(filepath=blend_path)

names = {o.name for o in objs}
for o in bpy.data.objects:
    o.select_set(o.name in names)
bpy.context.view_layer.objects.active = objs[0]
glb_path = os.path.join(GAME, "assets", "revolver.glb")
os.makedirs(os.path.dirname(glb_path), exist_ok=True)
bpy.ops.export_scene.gltf(filepath=glb_path, export_format="GLB", use_selection=True)
print("GLB:", glb_path, os.path.getsize(glb_path))

cover_path = os.path.join(SITE, "assets", "projects", "rulet-cover.png")
scene.render.filepath = cover_path
bpy.ops.render.render(write_still=True)
print("COVER:", cover_path, os.path.getsize(cover_path))
print("DONE")
