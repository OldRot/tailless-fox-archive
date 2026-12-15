"""Tesis prop'lari: dolap, jenerat[o]r, belge kasasi (Godot icin GLB).

Calistirma (proje kokunden): blender -b --python tools/build_facility_props.py -- --out assets/props_blender
Koordinat: Blender Z-up, ileri -Y, en X, metre. Orijin: tum prop'larda zemin merkezi.
Ciktilar: locker.glb, generator.glb, document_safe.glb + assets/props_blender/facility_props_source.blend
"""
import argparse
import math
import os
import sys
import bpy
from mathutils import Vector


def parse_args():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    p = argparse.ArgumentParser()
    p.add_argument("--out", default="assets/props_blender")
    p.add_argument("--skip-render", action="store_true")
    args, _ = p.parse_known_args(argv)
    return args


ARGS = parse_args()
OUT_DIR = os.path.abspath(ARGS.out)
PROJECT_DIR = os.path.dirname(os.path.dirname(OUT_DIR))
os.makedirs(OUT_DIR, exist_ok=True)

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.unit_settings.system = "METRIC"


def make_collection(name):
    col = bpy.data.collections.new(name)
    scene.collection.children.link(col)
    return col


COL_LOCKER = make_collection("Locker")
COL_GEN = make_collection("Generator")
COL_SAFE = make_collection("DocumentSafe")
COL_STUDIO = make_collection("Studio")


def material(name, color, metallic=0.0, roughness=0.5, emission=None):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    bsdf = m.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*color, 1.0)
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    if emission is not None and "Emission Color" in bsdf.inputs:
        bsdf.inputs["Emission Color"].default_value = (*emission[0], 1.0)
        bsdf.inputs["Emission Strength"].default_value = emission[1]
    return m


STEEL = material("GalvanizedMetal", (0.25, 0.29, 0.31), metallic=0.9, roughness=0.38)
DARK = material("DarkMetal", (0.06, 0.065, 0.07), metallic=0.4, roughness=0.6)
LOCKER_M = material("LockerPaint", (0.10, 0.16, 0.13), metallic=0.3, roughness=0.55)
RUST = material("RustBand", (0.25, 0.10, 0.04), metallic=0.1, roughness=0.9)
GEN_BODY = material("GeneratorOlive", (0.15, 0.19, 0.07), metallic=0.3, roughness=0.5)
GEN_PANEL = material("GenPanel", (0.08, 0.09, 0.10), metallic=0.3, roughness=0.5)
RED = material("SwitchRed", (0.55, 0.03, 0.02), roughness=0.4)
GREEN_L = material("PanelLight", (0.05, 0.20, 0.05), roughness=0.3, emission=((0.10, 0.80, 0.15), 1.2))
SAFE_M = material("SafeGraphite", (0.07, 0.075, 0.085), metallic=0.6, roughness=0.42)
SAFE_DOOR = material("SafeDoor", (0.10, 0.105, 0.115), metallic=0.65, roughness=0.36)
TIRE = material("RubberDark", (0.03, 0.032, 0.034), roughness=0.92)

PARTS = {COL_LOCKER: [], COL_GEN: [], COL_SAFE: []}
BASE = {COL_LOCKER: (-1.25, 0.0, 0.0), COL_GEN: (0.0, 0.1, 0.0), COL_SAFE: (1.25, 0.0, 0.0)}


def _loc(col, loc):
    b = BASE[col]
    return (loc[0] + b[0], loc[1] + b[1], loc[2] + b[2])


def box(name, col, loc, dims, mat, bevel=0.006, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(location=_loc(col, loc), rotation=rot)
    o = bpy.context.active_object
    o.name = name
    o.dimensions = dims
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    o.data.materials.append(mat)
    if bevel > 0:
        mod = o.modifiers.new("bev", "BEVEL")
        mod.width = bevel
        mod.segments = 2
    PARTS[col].append(o)
    return o


def cyl(name, col, loc, radius, depth, mat, rot=(0, 0, 0), verts=24):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=radius, depth=depth,
                                        location=_loc(col, loc), rotation=rot)
    o = bpy.context.active_object
    o.name = name
    o.data.materials.append(mat)
    PARTS[col].append(o)
    return o


def build_locker():
    c = COL_LOCKER
    # govde: 0.45 gen (X), 0.45 derin (Y), 1.90 yukseklik (Z); on yuz -Y
    box("LockerBody", c, (0, 0, 0.98), (0.45, 0.45, 1.86), LOCKER_M, bevel=0.012)
    box("LockerTop", c, (0, 0, 1.93), (0.48, 0.48, 0.05), DARK, bevel=0.008)
    box("LockerPlinth", c, (0, 0, 0.045), (0.47, 0.47, 0.09), DARK, bevel=0.008)
    # kapak (on yuzde hafif kabarik panel)
    box("LockerDoor", c, (0, -0.232, 1.02), (0.39, 0.025, 1.70), LOCKER_M, bevel=0.006)
    # havalandirma yariklari (kapak ustu + alti)
    for i, z in enumerate((1.62, 1.70, 1.78)):
        box(f"LockerVentT{i}", c, (0, -0.248, z), (0.26, 0.006, 0.028), DARK, bevel=0.002)
    for i, z in enumerate((0.30, 0.38, 0.46)):
        box(f"LockerVentB{i}", c, (0, -0.248, z), (0.26, 0.006, 0.028), DARK, bevel=0.002)
    # kol (dikey bar, sagda) + kilit kutusu
    cyl("LockerHandle", c, (0.15, -0.265, 1.02), 0.014, 0.30, STEEL)
    box("LockerLock", c, (0.15, -0.252, 0.94), (0.07, 0.02, 0.10), DARK, bevel=0.004)
    # mentese solda
    for i, z in enumerate((0.45, 1.02, 1.59)):
        box(f"LockerHinge{i}", c, (-0.205, -0.235, z), (0.03, 0.02, 0.09), STEEL, bevel=0.004)
    # pas bandi (alt on yuz)
    box("LockerRust", c, (0, -0.240, 0.16), (0.40, 0.012, 0.10), RUST, bevel=0.003)


def build_generator():
    c = COL_GEN
    # govde: 0.55 gen, 0.75 uzun (Y), 0.42 yuksek govde; on -Y (panel), arka +Y (egzoz)
    box("GenBody", c, (0, 0, 0.30), (0.55, 0.72, 0.42), GEN_BODY, bevel=0.02)
    # yakit deposu (ustte Y eksenli silindir)
    cyl("GenTank", c, (0, 0.02, 0.56), 0.115, 0.52, GEN_BODY, rot=(math.radians(90), 0, 0))
    cyl("GenTankCap", c, (0.10, -0.10, 0.665), 0.038, 0.04, DARK)
    # cerceve kafes: 4 kosede dik borular + ust cerceve
    for sx in (-1, 1):
        for sy in (-1, 1):
            cyl(f"GenFramePost_{sx}_{sy}", c, (sx * 0.30, sy * 0.36, 0.32), 0.022, 0.64, DARK)
    for sy in (-1, 1):
        cyl(f"GenFrameTop_{sy}", c, (0, sy * 0.36, 0.66), 0.022, 0.64, DARK, rot=(0, math.radians(90), 0))
    for sx in (-1, 1):
        cyl(f"GenFrameSide_{sx}", c, (sx * 0.30, 0, 0.66), 0.022, 0.76, DARK, rot=(math.radians(90), 0, 0))
    # tasima kolu (ust arka)
    cyl("GenHandle", c, (0, 0.38, 0.72), 0.018, 0.44, STEEL, rot=(0, math.radians(90), 0))
    # on panel: prizler + dugme + yesil lamba
    box("GenPanel", c, (0, -0.372, 0.34), (0.42, 0.02, 0.24), GEN_PANEL, bevel=0.005)
    for sx in (-1, 1):
        cyl(f"GenSocket_{sx}", c, (sx * 0.11, -0.39, 0.36), 0.045, 0.03, DARK, rot=(math.radians(90), 0, 0))
    box("GenSwitch", c, (0.0, -0.39, 0.44), (0.05, 0.025, 0.035), RED, bevel=0.004)
    cyl("GenLamp", c, (-0.16, -0.39, 0.44), 0.016, 0.025, GREEN_L, rot=(math.radians(90), 0, 0))
    # mars ipi diski (sol yanda)
    cyl("GenRecoil", c, (-0.29, -0.05, 0.32), 0.11, 0.035, GEN_PANEL, rot=(0, math.radians(90), 0))
    # egzoz (arka)
    cyl("GenMuffler", c, (0.14, 0.40, 0.38), 0.055, 0.16, STEEL, rot=(math.radians(90), 0, 0))
    # tekerlekler (arka yanlarda) + on ayaklar
    for sx in (-1, 1):
        cyl(f"GenWheel_{sx}", c, (sx * 0.31, 0.30, 0.115), 0.115, 0.07, TIRE, rot=(0, math.radians(90), 0))
        box(f"GenFoot_{sx}", c, (sx * 0.24, -0.32, 0.035), (0.07, 0.10, 0.07), DARK, bevel=0.008)


def build_document_safe():
    c = COL_SAFE
    # govde: 0.55 gen, 0.50 derin, 0.75 yuksek; on yuz -Y
    box("SafeBody", c, (0, 0, 0.415), (0.55, 0.50, 0.75), SAFE_M, bevel=0.015)
    box("SafeTop", c, (0, 0, 0.805), (0.58, 0.53, 0.04), SAFE_DOOR, bevel=0.008)
    box("SafePlinth", c, (0, 0, 0.035), (0.57, 0.52, 0.07), DARK, bevel=0.008)
    # kapak (on yuzde kabarik panel)
    box("SafeDoor", c, (0, -0.258, 0.42), (0.47, 0.03, 0.66), SAFE_DOOR, bevel=0.01)
    # volan (el carki): halka + 3 kol, kapak merkezinde -Y'ye bakar
    bpy.ops.mesh.primitive_torus_add(major_radius=0.115, minor_radius=0.016, major_segments=36,
                                     minor_segments=12, location=_loc(c, (0, -0.315, 0.50)),
                                     rotation=(math.radians(90), 0, 0))
    wheel = bpy.context.active_object
    wheel.name = "SafeWheel"
    wheel.data.materials.append(STEEL)
    PARTS[c].append(wheel)
    cyl("SafeHub", c, (0, -0.305, 0.50), 0.035, 0.07, STEEL, rot=(math.radians(90), 0, 0))
    for k, ang in enumerate((0.0, 2.094, 4.189)):
        # kol: silindir ekseni Z, Y etrafinda (90-ang) dondurunce XZ duzleminde ang yonune doner
        cyl(f"SafeSpoke{k}", c, (math.cos(ang) * 0.058, -0.315, 0.50 + math.sin(ang) * 0.058),
            0.011, 0.115, STEEL, rot=(0, math.radians(90) - ang, 0))
    # anahtar paneli (sag ust): kutu + yesil isaret
    box("SafeKeypad", c, (0.16, -0.280, 0.62), (0.11, 0.015, 0.16), DARK, bevel=0.004)
    box("SafeKeypadLight", c, (0.16, -0.290, 0.66), (0.03, 0.008, 0.03), GREEN_L, bevel=0.002)
    # mentese (sag yanda 2 silindir)
    for i, z in enumerate((0.25, 0.60)):
        cyl(f"SafeHinge{i}", c, (0.265, -0.24, z), 0.022, 0.12, STEEL)


build_locker()
build_generator()
build_document_safe()

# --- Studio (yalnizca render) ---
bpy.ops.mesh.primitive_cube_add(location=(0, 0, -0.021))
ground = bpy.context.active_object
ground.name = "Ground"
ground.dimensions = (5.6, 3.6, 0.04)
bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
ground.data.materials.append(material("GroundMat", (0.14, 0.15, 0.17), roughness=0.9))
ground.users_collection[0].objects.unlink(ground)
COL_STUDIO.objects.link(ground)


def look_at(obj, target):
    d = Vector(target) - obj.location
    obj.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()


bpy.ops.object.light_add(type="AREA", location=(1.4, -2.0, 3.0))
key = bpy.context.active_object
key.name = "KeyLight"
key.data.energy = 800
key.data.shape = "RECTANGLE"
key.data.size = 2.6
key.data.size_y = 1.6
look_at(key, (0, 0, 0.4))
bpy.ops.object.light_add(type="POINT", location=(-2.0, 1.5, 1.6))
fill = bpy.context.active_object
fill.name = "Fill"
fill.data.energy = 20
bpy.ops.object.camera_add(location=(0.5, -5.8, 2.7))
cam = bpy.context.active_object
cam.name = "PreviewCamera"
look_at(cam, (-0.1, 0, 0.45))
cam.data.lens = 40
bpy.context.scene.camera = cam

scene = bpy.context.scene
scene.render.engine = "CYCLES"
scene.cycles.samples = 32
scene.cycles.use_denoising = True
scene.render.resolution_x = 1280
scene.render.resolution_y = 800
world = bpy.data.worlds.new("World")
scene.world = world
world.use_nodes = True
bg = next(n for n in world.node_tree.nodes if n.type == "BACKGROUND")
bg.inputs[0].default_value = (0.012, 0.014, 0.02, 1.0)
bg.inputs[1].default_value = 0.6


def shift(col, delta):
    for o in PARTS[col]:
        o.location = (o.location.x + delta[0], o.location.y + delta[1], o.location.z + delta[2])


def export_prop(filename, col):
    b = BASE[col]
    shift(col, (-b[0], -b[1], -b[2]))
    bpy.ops.object.select_all(action="DESELECT")
    for o in PARTS[col]:
        o.select_set(True)
    bpy.context.view_layer.objects.active = PARTS[col][0]
    path = os.path.join(OUT_DIR, filename)
    bpy.ops.export_scene.gltf(filepath=path, export_format="GLB", use_selection=True)
    print("GLB:", path, os.path.getsize(path))
    shift(col, (b[0], b[1], b[2]))


if not ARGS.skip_render:
    preview = os.path.join(PROJECT_DIR, "facility_props_view.png")
    scene.render.filepath = preview
    bpy.ops.render.render(write_still=True)
    print("PREVIEW:", preview)

for fname, col in (("locker.glb", COL_LOCKER), ("generator.glb", COL_GEN), ("document_safe.glb", COL_SAFE)):
    export_prop(fname, col)

bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT_DIR, "facility_props_source.blend"))
print("DONE")
