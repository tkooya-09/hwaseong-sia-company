"""Render the existing GLB as a transparent 2D map marker (Blender 4.x)."""
import bpy, os, math
from mathutils import Vector
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
bpy.ops.import_scene.gltf(filepath=os.path.join(root,'assets/koriyo-sculpt/koriyo.glb'))
scene=bpy.context.scene
scene.render.engine='CYCLES';scene.cycles.samples=48;scene.cycles.use_denoising=False
scene.render.resolution_x=256;scene.render.resolution_y=320;scene.render.resolution_percentage=100
scene.render.film_transparent=True;scene.render.image_settings.file_format='PNG'
scene.world.color=(.65,.65,.65)
# Blender imports glTF Y-up as Z-up; the model faces -Y.
bpy.ops.object.camera_add(location=(3,-7,3.0));camera=bpy.context.object
camera.rotation_euler=(Vector((0,0,1.35))-camera.location).to_track_quat('-Z','Y').to_euler()
camera.data.type='ORTHO';camera.data.ortho_scale=3.2;scene.camera=camera
for loc,power,size in [((-3,-4,6),500,5),((4,-2,4),300,4),((0,4,5),450,3)]:
 bpy.ops.object.light_add(type='AREA',location=loc);light=bpy.context.object;light.data.energy=power;light.data.shape='DISK';light.data.size=size;light.rotation_euler=(Vector((0,0,1.4))-light.location).to_track_quat('-Z','Y').to_euler()
scene.view_settings.view_transform='Standard'
scene.render.filepath=os.path.join(root,'assets/koriyo-sculpt/map-marker.png')
bpy.ops.render.render(write_still=True)
