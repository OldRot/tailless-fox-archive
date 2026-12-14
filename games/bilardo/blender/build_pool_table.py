# Bilardo masasi — Blender 5.x ile prosedurel modelleme.
# Calistirma (headless):
#   blender --background --factory-startup --python build_pool_table.py
# Ciktilar:
#   ../assets/pool-table.glb        (sadece masa; toplar oyunda Three.js ile)
#   ../../assets/projects/bilardo-cover.png  (site kapak gorseli)
#   ../bilardo.blend
# Boyutlar (gercek 9ft Amerikan bilardo):
#   Oyun alani 2.54 x 1.27 m, top capi 0.0572 m, kece yuzeyi z=0'da.
import bpy, os, math
from mathutils import Vector

HERE = os.path.dirname(os.path.abspath(__file__))
GAME = os.path.dirname(HERE)
SITE = os.path.abspath(os.path.join(GAME, "..", ".."))

# --- temiz sahne ---
bpy.ops.wm.read_factory_settings(use_empty=True)

def mat(name, color, rough=0.6, metal=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    bsdf = next(n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    # giren renkler sRGB; Blender Principled dogrusal deger bekler
    lin = tuple(c ** 2.2 for c in color)
    bsdf.inputs["Base Color"].default_value = (*lin, 1.0)
    bsdf.inputs["Roughness"].default_value = rough
    bsdf.inputs["Metallic"].default_value = metal
    return m

WOOD  = mat("WoodDark",  (0.20, 0.09, 0.04), 0.42)
WOOD2 = mat("WoodRail",  (0.26, 0.12, 0.05), 0.38)
FELT  = mat("FeltGreen", (0.03, 0.34, 0.13), 0.95)
FELT2 = mat("Cushion",   (0.02, 0.26, 0.10), 0.9)
BLACK = mat("Pocket",    (0.008, 0.008, 0.008), 0.9)
BRASS = mat("Brass",     (0.55, 0.38, 0.12), 0.3, 1.0)
WHITE = mat("Diamond",   (0.9, 0.88, 0.8), 0.4)

table_objs = []

def box(name, loc, dims, material, bevel=0.0):
    bpy.ops.mesh.primitive_cube_add(location=loc)
    o = bpy.context.active_object
    o.name = name
    o.dimensions = dims
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if material:
        o.data.materials.append(material)
    if bevel > 0:
        mod = o.modifiers.new("bev", "BEVEL")
        mod.width = bevel
        mod.segments = 2
    table_objs.append(o)
    return o

def cyl(name, loc, radius, depth, material, verts=32):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=radius, depth=depth, location=loc)
    o = bpy.context.active_object
    o.name = name
    if material:
        o.data.materials.append(material)
    table_objs.append(o)
    return o

L, W = 2.54, 1.27            # oyun alani
HL, HW = L / 2, W / 2

# Kece (ust yuzey z=0)
box("Felt", (0, 0, -0.015), (L + 0.06, W + 0.06, 0.03), FELT)
# Kasa
box("Cabinet", (0, 0, -0.16), (L + 0.42, W + 0.42, 0.26), WOOD, bevel=0.015)
# Alt tabla dokum
box("Apron", (0, 0, -0.32), (L + 0.30, W + 0.30, 0.06), WOOD2)

# Raylar: kisa + uzun kenarlar, cep bosluklariyla 6 parca yastik
cy = HW + 0.055   # yastik merkezi (uzun kenar)
cx = HL + 0.055
rail_h, rail_t = 0.042, 0.11
# uzun kenarlar (2'ser segment, orta cep boslugu)
for s in (-1, 1):
    for seg, cx_seg in enumerate((-L/4 - 0.02, L/4 + 0.02)):
        box(f"CushionLong{s}_{seg}", (cx_seg, s*cy, rail_h/2), (L/2 - 0.10, rail_t, rail_h), FELT2, bevel=0.008)
    for seg, cy_seg in enumerate((-W/4, W/4)):
        box(f"CushionShort{s}_{seg}", (s*cx, cy_seg, rail_h/2), (rail_t, W/2 - 0.10, rail_h), FELT2, bevel=0.008)
    # ahsap ray ustleri
    box(f"RailLong{s}", (0, s*(HW + 0.16), 0.018), (L + 0.44, 0.10, 0.036), WOOD2, bevel=0.01)
    box(f"RailShort{s}", (s*(HL + 0.16), 0, 0.018), (0.10, W + 0.44, 0.036), WOOD2, bevel=0.01)

# Cepler (6): kose + orta, siyah silindir + pirinc halka
pockets = [(-HL, -HW), (HL, -HW), (-HL, HW), (HL, HW), (0, -HW - 0.02), (0, HW + 0.02)]
for i, (px, py) in enumerate(pockets):
    cyl(f"Pocket{i}", (px, py, 0.0015), 0.058, 0.012, BLACK, 36)
    bpy.ops.mesh.primitive_torus_add(major_radius=0.058, minor_radius=0.008,
                                     major_segments=36, minor_segments=10,
                                     location=(px, py, 0.006))
    ring = bpy.context.active_object
    ring.name = f"PocketRing{i}"
    ring.data.materials.append(BRASS)
    table_objs.append(ring)

# Ayaklar (4)
for i, (sx, sy) in enumerate([(-1, -1), (1, -1), (-1, 1), (1, 1)]):
    leg = box(f"Leg{i}", (sx*(HL + 0.08), sy*(HW + 0.08), -0.60), (0.16, 0.16, 0.52), WOOD, bevel=0.02)
    box(f"LegFoot{i}", (sx*(HL + 0.08), sy*(HW + 0.08), -0.87), (0.20, 0.20, 0.04), WOOD2, bevel=0.01)

# Ray uzeri elmaslar (inciler)
for x in (-L*0.375, -L*0.125, L*0.125, L*0.375):
    for s in (-1, 1):
        cyl(f"DiamondX{x}_{s}", (x, s*(HW + 0.16), 0.038), 0.011, 0.004, WHITE, 16)
for y in (-W*0.25, W*0.25):
    for s in (-1, 1):
        cyl(f"DiamondY{y}_{s}", (s*(HL + 0.16), y, 0.038), 0.011, 0.004, WHITE, 16)

# --- Toplar (sadece render icin; GLB'ye dahil degil) ---
BALL_R = 0.0286
ball_colors = {
    1:(0.85,0.65,0.05), 2:(0.05,0.10,0.70), 3:(0.80,0.08,0.06), 4:(0.25,0.10,0.55),
    5:(0.85,0.45,0.05), 6:(0.05,0.45,0.15), 7:(0.45,0.08,0.10), 8:(0.02,0.02,0.02),
}
def ball(name, loc, color_mat):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=32, radius=BALL_R, location=loc)
    o = bpy.context.active_object
    o.name = name
    m = mat(name + "Mat", color_mat, 0.18)
    o.data.materials.append(m)
    return o

ball("CueBall", (-HL*0.72, 0, BALL_R), (0.92, 0.90, 0.85))
# Uctgen dizilis (ayak noktasi x=HL*0.5)
apex_x = HL*0.5
order = [1, 9, 2, 10, 8, 3, 11, 4, 12, 5, 13, 6, 14, 7, 15]
idx = 0
for row in range(5):
    for k in range(row + 1):
        n = order[idx]; idx += 1
        x = apex_x + row * (BALL_R*2*0.866 + 0.001)
        y = (k - row/2) * (BALL_R*2 + 0.001)
        base = ball_colors[n % 9] if n < 9 else ball_colors[n - 8]
        if n > 8:  # seritli: beyaz baskin (kabaca)
            base = tuple(c*0.45 + 0.45 for c in base)
        ball(f"Ball{n}", (x, y, BALL_R), base)

# Istaka (ipucu): cue topunun arkasinda capraz
bpy.ops.mesh.primitive_cone_add(vertices=24, radius1=0.014, radius2=0.005, depth=1.45,
                                location=(-HL*0.72 - 0.72, 0.10, 0.16))
cue = bpy.context.active_object
cue.name = "CueStick"
cue.rotation_euler = (math.radians(78), 0, math.radians(-4))
cue.data.materials.append(mat("CueWood", (0.55, 0.35, 0.15), 0.35))

# --- Isik + kamera (render) ---
def look_at(obj, target):
    d = Vector(target) - obj.location
    obj.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()

bpy.ops.object.light_add(type="AREA", location=(0, 0, 2.6))
key = bpy.context.active_object
key.name = "KeyLight"
key.data.energy = 500
key.data.shape = "RECTANGLE"
key.data.size = 3.0
key.data.size_y = 1.6
look_at(key, (0, 0, 0))

bpy.ops.object.camera_add(location=(0.4, -3.4, 2.1))
cam = bpy.context.active_object
cam.name = "CoverCamera"
look_at(cam, (0.1, 0, -0.1))
cam.data.lens = 42
bpy.context.scene.camera = cam

scene = bpy.context.scene
scene.render.engine = "CYCLES"
scene.cycles.samples = 64
scene.cycles.use_denoising = True
scene.render.resolution_x = 1600
scene.render.resolution_y = 1000
scene.render.resolution_percentage = 100
world = bpy.data.worlds.new("World")
scene.world = world
world.use_nodes = True
bg = next(n for n in world.node_tree.nodes if n.type == "BACKGROUND")
bg.inputs[0].default_value = (0.012, 0.014, 0.02, 1.0)
bg.inputs[1].default_value = 0.6

# --- Kaydet + GLB (sadece masa objeleri) + render ---
blend_path = os.path.join(GAME, "bilardo.blend")
bpy.ops.wm.save_as_mainfile(filepath=blend_path)

for o in bpy.data.objects:
    o.select_set(o.name in {t.name for t in table_objs})
bpy.context.view_layer.objects.active = table_objs[0]
glb_path = os.path.join(GAME, "assets", "pool-table.glb")
os.makedirs(os.path.dirname(glb_path), exist_ok=True)
bpy.ops.export_scene.gltf(filepath=glb_path, export_format="GLB", use_selection=True)
print("GLB:", glb_path, os.path.getsize(glb_path), "bytes")

cover_path = os.path.join(SITE, "assets", "projects", "bilardo-cover.png")
scene.render.filepath = cover_path
bpy.ops.render.render(write_still=True)
print("COVER:", cover_path, os.path.getsize(cover_path), "bytes")
print("DONE")
