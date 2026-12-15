# Zar cifti — Blender 5.x prosedurel model (PLAN §2/2).
# Calistirma: blender --background --factory-startup --python build_dice.py
# Ciktilar: ../assets/dice.glb , ../dice.blend
# Iki zar yan yana, yuvarlatilmis kup + pip diskleri. Karsi yuzler toplami 7 (standart zar).
# Zar A: ust 6, on 3, sol 2 | Zar B: ust 1 (kirmizi), on 5, sol 3
import bpy, os, math
from mathutils import Vector

HERE = os.path.dirname(os.path.abspath(__file__))
GAME = os.path.dirname(HERE)
bpy.ops.wm.read_factory_settings(use_empty=True)

def mat(name, color, rough=0.35, metal=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    bsdf = next(n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    lin = tuple(c ** 2.2 for c in color)
    bsdf.inputs["Base Color"].default_value = (*lin, 1.0)
    bsdf.inputs["Roughness"].default_value = rough
    bsdf.inputs["Metallic"].default_value = metal
    return m

WHITE = mat("DiceWhite", (0.94, 0.93, 0.90), 0.32)
BLACK = mat("PipBlack", (0.05, 0.05, 0.10), 0.45)
RED = mat("PipRed", (0.82, 0.10, 0.10), 0.4)

S = 0.040          # zar kenari (4 cm)
HS = S / 2
OFF = 0.011        # pip ofseti
PIP_R = 0.0046

PIPS = {
    1: [(0, 0)],
    2: [(-1, -1), (1, 1)],
    3: [(-1, -1), (0, 0), (1, 1)],
    4: [(-1, -1), (-1, 1), (1, -1), (1, 1)],
    5: [(-1, -1), (-1, 1), (0, 0), (1, -1), (1, 1)],
    6: [(-1, -1), (-1, 0), (-1, 1), (1, -1), (1, 0), (1, 1)],
}

objs = []
def box(name, loc, dims, material, bevel=0.005):
    bpy.ops.mesh.primitive_cube_add(location=loc)
    o = bpy.context.active_object; o.name = name; o.dimensions = dims
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    o.data.materials.append(material)
    mod = o.modifiers.new("bev", "BEVEL"); mod.width = bevel; mod.segments = 4
    objs.append(o); return o

def pip(name, loc, material, rot):
    bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=PIP_R, depth=0.0010, location=loc, rotation=rot)
    o = bpy.context.active_object; o.name = name
    o.data.materials.append(material)
    objs.append(o); return o

# yuz tanimlari: (normal yonu, deger, (u,v) eksenleri) — A zari icin
FACES_A = [
    ((0, 0, 1), 6, ((1, 0, 0), (0, 1, 0))),    # ust
    ((0, 0, -1), 1, ((1, 0, 0), (0, -1, 0))),  # alt
    ((0, -1, 0), 3, ((1, 0, 0), (0, 0, 1))),   # on (-Y)
    ((0, 1, 0), 4, ((-1, 0, 0), (0, 0, 1))),   # arka
    ((-1, 0, 0), 2, ((0, -1, 0), (0, 0, 1))),  # sol
    ((1, 0, 0), 5, ((0, 1, 0), (0, 0, 1))),    # sag
]
FACES_B = [
    ((0, 0, 1), 1, ((1, 0, 0), (0, 1, 0))),
    ((0, 0, -1), 6, ((1, 0, 0), (0, -1, 0))),
    ((0, -1, 0), 5, ((1, 0, 0), (0, 0, 1))),
    ((0, 1, 0), 2, ((-1, 0, 0), (0, 0, 1))),
    ((-1, 0, 0), 3, ((0, -1, 0), (0, 0, 1))),
    ((1, 0, 0), 4, ((0, 1, 0), (0, 0, 1))),
]

def pip_rotation(normal):
    n = Vector(normal)
    if n.z == 1: return (0, 0, 0)
    if n.z == -1: return (math.pi, 0, 0)
    if abs(n.y) == 1: return (math.radians(90), 0, 0)
    return (0, math.radians(90), 0)

def make_die(prefix, center, faces):
    box(prefix, center, (S, S, S), WHITE)
    cx, cy, cz = center
    for fi, (normal, value, (uax, vax)) in enumerate(faces):
        material = RED if value == 1 else BLACK
        rot = pip_rotation(normal)
        for pi, (pu, pv) in enumerate(PIPS[value]):
            loc = (
                cx + normal[0] * (HS - 0.0003) + uax[0] * pu * OFF + vax[0] * pv * OFF,
                cy + normal[1] * (HS - 0.0003) + uax[1] * pu * OFF + vax[1] * pv * OFF,
                cz + normal[2] * (HS - 0.0003) + uax[2] * pu * OFF + vax[2] * pv * OFF,
            )
            pip(f"{prefix}_f{fi}_p{pi}", loc, material, rot)

make_die("DieA", (-0.030, 0, HS), FACES_A)
make_die("DieB", (0.030, 0, HS), FACES_B)

# --- Render (dogrulama onizlemesi icin) ---
bpy.ops.mesh.primitive_cube_add(location=(0, 0, -0.011))
table = bpy.context.active_object; table.name = "TableTop"; table.dimensions = (0.55, 0.40, 0.022)
bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
table.data.materials.append(mat("TableCloth", (0.10, 0.28, 0.13), 0.95))

def look_at(obj, target):
    d = Vector(target) - obj.location
    obj.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()

bpy.ops.object.light_add(type="AREA", location=(0.08, -0.12, 0.35))
key = bpy.context.active_object; key.name = "Key"; key.data.energy = 18
key.data.shape = "RECTANGLE"; key.data.size = 0.4; key.data.size_y = 0.25
look_at(key, (0, 0, 0.02))
bpy.ops.object.camera_add(location=(0.16, -0.24, 0.20))
cam = bpy.context.active_object; cam.name = "PreviewCamera"
look_at(cam, (0, 0, 0.018)); cam.data.lens = 55
bpy.context.scene.camera = cam

scene = bpy.context.scene
scene.render.engine = "CYCLES"; scene.cycles.samples = 48; scene.cycles.use_denoising = True
scene.render.resolution_x = 900; scene.render.resolution_y = 640
world = bpy.data.worlds.new("World"); scene.world = world; world.use_nodes = True
bg = next(n for n in world.node_tree.nodes if n.type == "BACKGROUND")
bg.inputs[0].default_value = (0.008, 0.010, 0.016, 1.0); bg.inputs[1].default_value = 0.5

blend_path = os.path.join(GAME, "dice.blend")
bpy.ops.wm.save_as_mainfile(filepath=blend_path)

names = {o.name for o in objs}
for o in bpy.data.objects:
    o.select_set(o.name in names)
bpy.context.view_layer.objects.active = objs[0]
glb_path = os.path.join(GAME, "assets", "dice.glb")
os.makedirs(os.path.dirname(glb_path), exist_ok=True)
bpy.ops.export_scene.gltf(filepath=glb_path, export_format="GLB", use_selection=True)
print("GLB:", glb_path, os.path.getsize(glb_path))

preview_path = os.path.join(GAME, "assets", "dice-preview.png")
scene.render.filepath = preview_path
bpy.ops.render.render(write_still=True)
print("PREVIEW:", preview_path, os.path.getsize(preview_path))
print("DONE")
