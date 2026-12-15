import bpy, sys, math
from mathutils import Vector

argv = sys.argv[sys.argv.index("--") + 1:]
glb_path, out_path = argv[0], argv[1]

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=glb_path)

# Trunk meshes import with a pale material in Blender (brown in Godot via
# scene override) - give them a bark-brown principled material for the render.
bark = bpy.data.materials.new("Bark"); bark.use_nodes = True
bsdf = next(n for n in bark.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
bsdf.inputs["Base Color"].default_value = (0.36, 0.23, 0.13, 1)
bsdf.inputs["Roughness"].default_value = 0.95
for o in bpy.context.scene.objects:
    if o.type == 'MESH' and 'trunk' in o.name.lower():
        o.data.materials.clear(); o.data.materials.append(bark)

mins = Vector((1e9, 1e9, 1e9)); maxs = Vector((-1e9, -1e9, -1e9))
for o in bpy.context.scene.objects:
    if o.type == 'MESH':
        for c in o.bound_box:
            w = o.matrix_world @ Vector(c)
            for i in range(3):
                mins[i] = min(mins[i], w[i]); maxs[i] = max(maxs[i], w[i])
center = (mins + maxs) / 2
height = maxs.z - mins.z
print(f"BBOX min={tuple(round(v, 2) for v in mins)} max={tuple(round(v, 2) for v in maxs)} height={height:.2f}")

cam_data = bpy.data.cameras.new("Cam"); cam_data.lens = 50
cam = bpy.data.objects.new("Cam", cam_data); bpy.context.scene.collection.objects.link(cam)
target = Vector((center.x, center.y, mins.z + height * 0.48))
dist = height * 1.28
cam.location = target + Vector((dist * 0.82, -dist * 0.95, height * 0.26))
cam.rotation_euler = (target - cam.location).to_track_quat('-Z', 'Y').to_euler()
bpy.context.scene.camera = cam

sun_data = bpy.data.lights.new("Sun", type='SUN'); sun_data.energy = 4.0; sun_data.angle = 0.3
sun = bpy.data.objects.new("Sun", sun_data); bpy.context.scene.collection.objects.link(sun)
sun.rotation_euler = (math.radians(52), math.radians(18), math.radians(35))
world = bpy.data.worlds.new("Sky"); world.use_nodes = True
bg = world.node_tree.nodes["Background"]
bg.inputs[0].default_value = (0.75, 0.83, 0.95, 1); bg.inputs[1].default_value = 0.9
bpy.context.scene.world = world

sc = bpy.context.scene
sc.render.resolution_x = 1000; sc.render.resolution_y = 1250
sc.render.film_transparent = True
sc.render.filepath = out_path
try:
    sc.render.engine = 'BLENDER_EEVEE_NEXT'
except TypeError:
    sc.render.engine = 'CYCLES'; sc.cycles.samples = 32
bpy.ops.render.render(write_still=True)
print("RENDER_OK", out_path)
