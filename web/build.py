"""Build geometry-only glTF previews. Run from web/."""
from pathlib import Path
import json
import shutil
import xml.etree.ElementTree as ET

import numpy as np
import trimesh as tm
from scipy.spatial.transform import Rotation

assets = Path('../assets')
out = Path('dist')
out.mkdir(exist_ok=True)
(out / '.nojekyll').touch()
models = []
names = {
    '175USV_Body': ('usv', '175 无人艇', '水面'),
    'survey': ('survey', 'ARMs AUV', '水下'),
    'submarine_body': ('submarine', '潜艇艇身', '水下'),
    'ship': ('ship', '大型船舶', '水面'),
    'newton': ('newton', 'Newton 夹爪主体', '部件'),
    'x500': ('x500', 'X500 机架', '空中'),
    'harbor': ('harbor', '港口', '环境'),
    'east': ('east', '东航标', '环境'),
    'west': ('west', '西航标', '环境'),
    'single_reef': ('reef', '礁石', '环境'),
    'coast_rocks_01': ('rocks', '海岸岩石', '环境'),
    'dead_tree_trunk': ('trunk', '枯木', '环境'),
    'jaw': ('jaw', 'Newton 活动爪片', '部件'),
    'submarine_blade': ('blade', '潜艇桨叶', '部件'),
    'prop0': ('prop0', 'X500 旋翼 01', '部件'),
    'prop2': ('prop2', 'X500 旋翼 02', '部件'),
    'UCX_175USV_Body': ('collision', '175 碰撞体', '部件')
}


def save(mesh, src, slug, name, group):
    # Normalize for inspection only. Z-up in the source, Y-up in glTF.
    mesh.apply_translation(-mesh.bounds.mean(axis=0))
    mesh.apply_scale(2 / mesh.extents.max())
    mesh.apply_transform(tm.transformations.rotation_matrix(-np.pi/2, [1, 0, 0]))
    assert np.isfinite(mesh.vertices).all()
    data = mesh.export(file_type='glb', include_normals=False)
    (out / (slug + '.glb')).write_bytes(data)
    folder = src.parts[1] if src.parts[0]=='studio' else 'uvdms'
    license_name = {'x500':'BSD-3-Clause', 'newton':'GPL-2.0', 'scans':'CC0'}.get(folder,'CC BY-NC 4.0')
    models.append(dict(id=slug, name=name, group=group, source=src.as_posix(),
                       license=license_name, faces=len(mesh.faces), size=len(data)))
    print(slug, len(mesh.faces), len(data), flush=True)


def read_obj(file):
    # These exports are triangles. Retain diffuse colours and split material seams.
    vertices, faces, colors, indices = [], [], [], {}
    palette = {}
    material = ''
    for line in file.read_text().splitlines():
        fields = line.split()
        if not fields:
            continue
        if fields[0] == 'mtllib':
            for entry in (file.parent / fields[1]).read_text().splitlines():
                if entry.startswith('newmtl '):
                    key = entry.split(maxsplit=1)[1].strip()
                if entry.startswith('Kd '):
                    palette[key] = np.sqrt(np.clip(np.array(entry.split()[1:4],float),0,1))
        if fields[0] == 'v':
            vertices.append(fields[1:4])
        if fields[0] == 'usemtl':
            material = line.split(maxsplit=1)[1].strip()
        if fields[0] == 'f':
            assert len(fields)==4
            face = []
            for ref in fields[1:]:
                v = int(ref.split('/')[0])-1
                assert 0 <= v < len(vertices)
                if (v,material) not in indices:
                    indices[v,material] = len(indices)
                    colors.append(palette[material] if material else [.44,.73,.80])
                face.append(indices[v,material])
            faces.append(face)
    points = np.array(vertices,float)[[v for v,_ in indices]]
    return tm.Trimesh(points, faces, vertex_colors=np.array(colors), process=False)


def transform(origin):
    mat = np.eye(4)
    if origin is not None:
        mat[:3,3] = np.fromstring(origin.get('xyz','0 0 0'),sep=' ')
        rpy = np.fromstring(origin.get('rpy','0 0 0'),sep=' ')
        mat[:3,:3] = Rotation.from_euler('xyz',rpy).as_matrix()
    return mat


def robot(file):
    root = ET.parse(file).getroot()
    poses = {'base_link':np.eye(4)}
    for joint in root.findall('joint'):
        parent = joint.find('parent').get('link')
        poses[joint.find('child').get('link')] = poses[parent] @ transform(joint.find('origin'))
    parts = []
    for link in root.findall('link'):
        for visual in link.findall('visual'):
            path = file.parent / visual.find('geometry/mesh').get('filename')
            part = tm.load_mesh(path)
            if path.stem == 'base_link':
                # Local clustering keeps distant, disconnected CAD components intact.
                cells = np.rint(part.vertices / .003).astype(np.int32)
                _, ix = np.unique(cells, axis=0, return_inverse=True)
                ix = ix.reshape(-1)
                points = np.array([np.bincount(ix, w) / np.bincount(ix)
                                   for w in part.vertices.T]).T
                part = tm.Trimesh(points, ix[part.faces], process=False)
                part.update_faces(part.nondegenerate_faces())
                part.update_faces(part.unique_faces())
                part.remove_unreferenced_vertices()
            part.apply_transform(poses[link.get('name')] @ transform(visual.find('origin')))
            part.visual.vertex_colors = [250,192,48,255] if path.stem=='base_link' else [173,216,226,255]
            parts.append(part)
    return tm.util.concatenate(parts)


files = {p.stem:p for p in (assets/'studio').rglob('*.obj')}
for stem, info in names.items():
    src = files[stem]
    save(read_obj(src), src.relative_to(assets), *info)
urdf = Path('uvdms/urdf/uvdms.urdf')
save(robot(assets/urdf), urdf, 'uvdms', 'UVDMS 双臂机器人', '水下')
models.insert(1, models.pop())
(out/'models.json').write_text(json.dumps(models,ensure_ascii=False,indent=2))

shutil.copytree('thumbs',out/'thumbs',dirs_exist_ok=True)
for path in ['studio/newton/BlueSim.txt','studio/newton/newton-source.zip','studio/x500/X500.txt']:
    shutil.copy(assets/path, out)
shutil.copy('../LICENSE-CODE',out/'viewer-license.txt')
