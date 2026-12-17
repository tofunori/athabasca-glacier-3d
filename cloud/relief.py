import bpy, math, json, os, sys, array
from mathutils import Vector
from pathlib import Path
root=Path(__file__).resolve().parent
bpy.ops.wm.read_factory_settings(use_empty=True)
s=bpy.context.scene
s.render.engine="CYCLES"
s.cycles.device="CPU"
if os.getenv("GPU","0")=="1":
    prefs=bpy.context.preferences.addons["cycles"].preferences
    for backend in ("OPTIX","CUDA","HIP"):
        try:
            prefs.compute_device_type=backend
            prefs.refresh_devices()
            found=[device for device in prefs.devices if device.type==backend]
            if not found: continue
            for device in prefs.devices: device.use=(device.type==backend)
            s.cycles.device="GPU"
            print("Cycles",backend,[device.name for device in found])
            break
        except (TypeError,RuntimeError):
            continue
print("Calcul",s.cycles.device)
s.cycles.samples=int(os.getenv("SAMPLES","5"))
s.cycles.use_denoising=True
s.cycles.max_bounces=2
s.cycles.diffuse_bounces=1
s.cycles.seed=37
s.render.resolution_x=int(os.getenv("WIDTH","1280"))
s.render.resolution_y=round(s.render.resolution_x*9/16)
s.render.resolution_percentage=100
s.render.image_settings.file_format="PNG"
s.unit_settings.system="METRIC"
s.unit_settings.scale_length=1000
s.view_settings.view_transform="AgX"
s.view_settings.exposure=0.38
m=json.loads((root/"meta.json").read_text())
n=m["grid"]
z=array.array("H")
z.frombytes((root/"dem_448.bin").read_bytes())
if sys.byteorder!="little":z.byteswap()
assert len(z)==n*n
scale=(m["zMaxM"]-m["zMinM"])/(1000*65535)
verts=[((k%n/(n-1)-0.5)*m["sizeX"],(0.5-k//n/(n-1))*m["sizeY"],z[k]*scale) for k in range(n*n)]
quads=[(k,k+n,k+n+1,k+1) for k in range(n*(n-1)) if k%n<n-1]
mesh=bpy.data.meshes.new("Copernicus GLO-30")
mesh.from_pydata(verts,[],quads)
mesh.update()
assert len(mesh.polygons)==199809
terrain=bpy.data.objects.new("Athabasca | 11 km | Z x1",mesh)
s.collection.objects.link(terrain)
uv=mesh.uv_layers.new(name="Sentinel")
uv.data.foreach_set("uv",array.array("f",(a for q in quads for k in q for a in (k%n/(n-1),1-k//n/(n-1)))))
mesh.polygons.foreach_set("use_smooth",[True]*len(quads))
mat=bpy.data.materials.new("Sentinel-2 | 2024-09-05")
mat.use_nodes=True
nt=mat.node_tree
bs=nt.nodes.get("Principled BSDF")
tex=nt.nodes.new("ShaderNodeTexImage")
tex.image=bpy.data.images.load(str(root/"s2_rgb_1536.jpg"))
tex.image.pack()
tex.location=(-620,160)
nt.links.new(tex.outputs["Color"],bs.inputs["Base Color"])
# The mask encodes normalised NDSI in green. Do not interpret the blue
# channel or the photographic RGB texture as a measured broadband albedo.
def shader(kind,label,x,y):
    node=nt.nodes.new(kind)
    node.label=label
    node.location=x,y
    return node
mask=shader('ShaderNodeTexImage','Masque Sentinel-2',-1100,-180)
mask.image=bpy.data.images.load(str(root/'s2_mask_768.png'))
mask.image.colorspace_settings.name='Non-Color'
mask.image.pack()
sep=shader('ShaderNodeSeparateColor','Canaux',-760,-180)
nt.links.new(mask.outputs['Color'],sep.inputs[0])
def map_value(label,src,values,x,y):
    node=shader('ShaderNodeMapRange',label,x,y)
    for i,value in enumerate(values,start=1): node.inputs[i].default_value=value
    node.clamp=True
    nt.links.new(src,node.inputs[0])
    return node.outputs[0]
cryo=map_value("Neige et glace",sep.outputs[1],(.65,.73,0.,1.),-520,-260)
bright=map_value("Neige claire",sep.outputs[0],(.38,.58,0.,1.),-520,-600)
def combine(op,a,b,label,x,y):
    node=shader("ShaderNodeMath",label,x,y)
    node.operation=op
    for j,slot in enumerate([a,b]):
        if isinstance(slot,float):node.inputs[j].default_value=slot
        else: nt.links.new(slot,node.inputs[j])
    return node.outputs[0]
ice=combine("MULTIPLY",cryo,combine("SUBTRACT",1.,bright,"Glace sombre",-240,-640),"Glace exposée",0,-440)
rough=map_value("Rugosité",ice,(0.,1.,.82,.29),225,-330)
nt.links.new(rough,bs.inputs['Roughness'])
coords=shader('ShaderNodeTexCoord','Coordonnées en km',-1080,-1000)
grain=shader('ShaderNodeTexNoise','Grain synthétique',-810,-1000)
nt.links.new(coords.outputs['Object'],grain.inputs['Vector'])
grain.inputs['Scale'].default_value=126.
grain.inputs['Detail'].default_value=4.
grain.inputs['Roughness'].default_value=.68
bump=shader('ShaderNodeBump','Microrelief illustratif',250,-760)
bump.inputs['Distance'].default_value=.00046
bump.inputs['Strength'].default_value=.33
nt.links.new(grain.outputs['Fac'],bump.inputs['Height'])
nt.links.new(bump.outputs['Normal'],bs.inputs['Normal'])
bs.location=(550,200)
nt.nodes.get("Material Output").location=(900,200)
terrain.data.materials.append(mat)
s.world=bpy.data.worlds.new("Lumière diffuse")
s.world.use_nodes=True
bg=s.world.node_tree.nodes.get("Background")
bg.inputs["Color"].default_value=(0.63,0.79,1,1)
bg.inputs["Strength"].default_value=0.82
sun=bpy.data.lights.new("Soleil de référence",type="SUN")
sun.energy=3.7
sun.angle=math.radians(1.2)
obj=bpy.data.objects.new("Soleil",sun)
s.collection.objects.link(obj)
# Position à 14 h MDT le 12 août 2021 calculée avec src/physics.js. Intensité illustrative.
a,h=map(math.radians,(182.2424156607106,52.97414176621273))
d=Vector((math.cos(h)*math.sin(a),math.cos(h)*math.cos(a),math.sin(h)))
obj.rotation_euler=(-d).to_track_quat("-Z","Y").to_euler()
cam=bpy.data.cameras.new("Survol oblique")
camera=bpy.data.objects.new("Caméra",cam)
s.collection.objects.link(camera)
s.camera=camera
cam.type="ORTHO"
cam.ortho_scale=8.1
camera.location=(6.5,9.9,9.5)
camera.rotation_euler=(Vector((.15,.15,.65))-camera.location).to_track_quat("-Z","Y").to_euler()
# Shared Three.js axes (east, up, south) -> Blender (east, north, up)
def xyz(p):
    return Vector((p[0],-p[2],p[1]))
for name,pos,look,vfov in [
    ("Survol", (3.55,2.60,-5.40),(-.6,.31,.8),44),
    ("Bloc", (9.4,8.5,-10.3),(0,.55,.15),38),
    ("Plateau",(-8.2,7.6,8.8),(-.6,1.05,.2),38)
]:
    lens=bpy.data.cameras.new(name)
    lens.sensor_fit='VERTICAL'
    lens.lens=lens.sensor_height/(2*math.tan(math.radians(vfov/2)))
    lens.clip_start=.001
    lens.clip_end=260
    c=bpy.data.objects.new(name,lens)
    s.collection.objects.link(c)
    c.location=xyz(pos)
    c.rotation_euler=(xyz(look)-c.location).to_track_quat("-Z","Y").to_euler()
    if os.environ.get("VUE")==name:
        s.camera=c
s["source"]=json.loads((root/"sources.json").read_text())["revision"]
s["solar_mdt"]="2021-08-12T14:00:00-06:00"
s["reference"]="Z 1x | 1 unité = 1 km | altitude relative à 1867 m | texture 2024-09-05 | éclairage illustratif"
s.render.filepath=str(root/"Athabasca-reference.png")
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(root/"Athabasca-reference.blend"),compress=True)
bpy.ops.render.render(write_still=True)
print("OK",bpy.app.version_string,len(mesh.vertices),len(mesh.polygons))