"""Original SIA sports car, with the existing Koriyo as its driver. Blender 4.x."""
import bpy,math,os
from mathutils import Vector
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out=os.path.join(root,'assets/sportscar');os.makedirs(out,exist_ok=True)
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
def material(name,color,metal=0,rough=.35,emission=0):
 m=bpy.data.materials.new(name);m.diffuse_color=(*color,1);m.use_nodes=True;p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*color,1);p.inputs['Metallic'].default_value=metal;p.inputs['Roughness'].default_value=rough
 if emission:p.inputs['Emission Color'].default_value=(*color,1);p.inputs['Emission Strength'].default_value=emission
 return m
red=material('SIA racing vermilion',(.8,.025,.018),.55,.23);dark=material('Carbon graphite',(.018,.025,.035),.5,.3);silver=material('Forged silver',(.5,.6,.65),.85,.22);glass=material('Blue windscreen',(.07,.22,.28),.65,.12);light=material('LED ice white',(.65,.95,1),.3,.2,2);tail=material('Rear LED',(.8,.005,.015),.3,.22,2);gold=material('Gold racing accents',(1,.56,.04),.65,.24);rubber=material('Performance tyre',(.014,.016,.02),0,.65)
def cube(name,loc,scale,mat,bevel=.04):
 bpy.ops.mesh.primitive_cube_add(size=1,location=loc);o=bpy.context.object;o.name=name;o.dimensions=scale;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);o.data.materials.append(mat)
 if bevel:mod=o.modifiers.new('Soft machined edges','BEVEL');mod.width=bevel;mod.segments=3;o.modifiers.new('Weighted normals','WEIGHTED_NORMAL')
 return o
def hull(name,sections,mat):
 verts=[]
 for y,w,z0,z1 in sections:verts.extend([(-w,y,z0),(w,y,z0),(-w,y,z1),(w,y,z1)])
 faces=[(0,2,3,1)]
 for i in range(len(sections)-1):
  a=i*4;b=a+4;faces.extend([(a,b,b+2,a+2),(a+1,a+3,b+3,b+1),(a+2,b+2,b+3,a+3),(a,a+1,b+1,b)])
 a=(len(sections)-1)*4;faces.append((a,a+1,a+3,a+2));mesh=bpy.data.meshes.new(name);mesh.from_pydata(verts,[],faces);mesh.update();o=bpy.data.objects.new(name,mesh);bpy.context.collection.objects.link(o);o.data.materials.append(mat);be=o.modifiers.new('Sculpted body edges','BEVEL');be.width=.09;be.segments=3;o.modifiers.new('Weighted normals','WEIGHTED_NORMAL');return o
hull('Low aerodynamic chassis',[(-2.25,.78,.22,.48),(-1.7,1.0,.22,.7),(-.55,.97,.28,.78),(.65,.98,.27,.83),(1.8,1.03,.22,.77),(2.1,.85,.22,.63)],red)
cube('Front splitter',(0,-2.15,.22),(1.84,.35,.12),dark)
cube('Bonnet',(0,-1.45,.73),(1.4,1.15,.09),red)
for x in [-.21,.21]:cube('Gold bonnet stripe',(x,-1.47,.787),(.08,1.1,.012),gold,.006)
cube('Cockpit well',(0,.13,.84),(1.5,1.52,.12),dark)
for x in [-.47,.47]:
 cube('Seat cushion',(x,.35,.91),(.55,.62,.13),dark)
 seat=cube('Sport seat back',(x,.68,1.08),(.55,.16,.48),dark);seat.rotation_euler.x=-.12
cube('Low windscreen',(0,-.57,1.02),(1.58,.09,.47),glass,.03).rotation_euler.x=.38
for x in [-.82,.82]:
 cube('Side sill',(x,.16,.87),(.23,1.65,.22),red)
 cube('Intake trim',(x*1.16,.84,.57),(.045,.62,.23),dark)
 cube('Wing mirror',(x*1.2,-.5,1.0),(.23,.3,.12),dark)
for x in [-.67,.67]:
 cube('Headlight',(x,-2.15,.51),(.46,.06,.1),light,.025)
 cube('Rear light',(x,2.06,.59),(.46,.06,.09),tail,.02)
 cube('Spoiler upright',(x,1.68,.96),(.07,.13,.5),dark)
cube('Rear racing wing',(0,1.72,1.24),(2.18,.4,.1),dark)
cube('Rear diffuser',(0,2.05,.28),(1.75,.2,.21),dark)
for x in [-.58,-.29,0,.29,.58]:cube('Diffuser fin',(x,2.15,.29),(.03,.2,.22),silver,.005)
for x in [-1.0,1.0]:
 for y in [-1.36,1.35]:
  bpy.ops.mesh.primitive_cylinder_add(vertices=24,radius=.39,depth=.25,location=(x,y,.4),rotation=(0,math.pi/2,0));o=bpy.context.object;o.name='Wheel';o.data.materials.append(rubber);be=o.modifiers.new('Tyre shoulder','BEVEL');be.width=.055;be.segments=3
  bpy.ops.mesh.primitive_cylinder_add(vertices=20,radius=.27,depth=.265,location=(x,y,.4),rotation=(0,math.pi/2,0));o=bpy.context.object;o.name='Silver wheel hub';o.data.materials.append(silver)
  for a in range(5):
   q=a*math.tau/5;ob=cube('Wheel spoke',(x+(.14 if x>0 else -.14),y+math.sin(q)*.135,.4+math.cos(q)*.135),(.02,.045,.27),dark,.01);ob.rotation_euler.x=-q
# Existing character, reduced for map-scale rendering, seated in the open cockpit.
bpy.ops.import_scene.gltf(filepath=os.path.join(root,'assets/koriyo-sculpt/koriyo.glb'))
imported=list(bpy.context.selected_objects)
for o in imported:
 if o.type=='MESH' and len(o.data.polygons)>100:
  bpy.context.view_layer.objects.active=o;mod=o.modifiers.new('Map-scale detail','DECIMATE');mod.ratio=.3;bpy.ops.object.modifier_apply(modifier=mod.name)
for o in imported:
 if o.parent is None:o.scale*=.38;o.location=Vector((-.4,.1,.72))
# Select scene objects; exports use +Z forward and Y-up in glTF.
bpy.ops.object.select_all(action='SELECT')
bpy.ops.export_scene.gltf(filepath=os.path.join(out,'sportscar.glb'),export_format='GLB',use_selection=True,export_apply=True)
scene=bpy.context.scene;scene.render.engine='CYCLES';scene.cycles.samples=40;scene.cycles.use_denoising=False
scene.render.resolution_x=256;scene.render.resolution_y=256;scene.render.resolution_percentage=100;scene.render.film_transparent=True
scene.world.color=(.6,.6,.6);scene.view_settings.view_transform='Standard';scene.render.image_settings.file_format='PNG'
bpy.ops.object.camera_add(location=(5,-7,5));cam=bpy.context.object;cam.rotation_euler=(Vector((0,0,.65))-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.type='ORTHO';cam.data.ortho_scale=6.2;scene.camera=cam
for loc,power,size in [((-4,-4,7),650,5),((4,-2,5),450,4),((0,4,7),500,3)]:
 bpy.ops.object.light_add(type='AREA',location=loc);l=bpy.context.object;l.data.energy=power;l.data.size=size;l.rotation_euler=(Vector((0,0,.5))-l.location).to_track_quat('-Z','Y').to_euler()
scene.render.filepath=os.path.join(out,'marker.png');bpy.ops.render.render(write_still=True)
# North-facing top view follows the map bearing without a perspective mismatch.
cam.location=(0,0,8);cam.rotation_euler=(0,0,0);cam.rotation_euler=(Vector((0,0,0))-cam.location).to_track_quat('-Z','Y').to_euler();cam.rotation_euler.z=math.pi;cam.data.ortho_scale=5.4
scene.render.filepath=os.path.join(out,'top.png');bpy.ops.render.render(write_still=True)
