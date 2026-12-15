# UVDMS underwater manipulator

[Model library](README.md) · [Joints and inertia](assets/uvdms/) · [中文](UVDMS.zh-CN.md)

Each arm has four joints and a coupled gripper. The URDF retains the full hull for RViz2. Its 1,535,636 triangles exceed MuJoCo’s limit of 200,000 faces per STL, so the MuJoCo model uses a simplified hull for rendering and contact.

![UVDMS joint motion in MuJoCo](docs/images/uvdms_motion.gif)

The floating base runs in zero gravity. Buoyancy, drag, added mass and propulsion are omitted.

## Get running

Python 3.10+ is recommended. The release is exercised with MuJoCo **3.3.7**; use the pinned requirements first.

```bash
git clone https://github.com/Agn4869/MarineRoboAssets.git
cd MarineRoboAssets
python -m venv .venv
```

Activate the environment:

```powershell
# Windows PowerShell
.venv\Scripts\Activate.ps1
```

```bash
# Linux / macOS
source .venv/bin/activate
```

Then:

```bash
python -m pip install -r requirements.txt
python examples/preview.py --model fixed
```

For a floating-base mechanical demonstration:

```bash
python examples/preview.py --model floating
```

For a noninteractive dynamics run without opening a viewer:

```bash
python examples/preview.py --model fixed --headless --seconds 5
```

On macOS, use `mjpython examples/preview.py --model fixed` for the interactive viewer if the platform requires MuJoCo's launcher. On a Linux machine without a display, native rendering may require a working EGL/OSMesa backend; the headless stepping command does not require rendering.

### Load directly in your own code

Run from the repository root:

```python
from pathlib import Path
import mujoco

scene = Path("assets/uvdms/mujoco/scene.xml").resolve()
model = mujoco.MjModel.from_xml_path(str(scene))
data = mujoco.MjData(model)

# The eight arm joints and two master gripper joints have position controls.
# Inspect actuator names and ctrlrange rather than assuming actuator indices.
for i in range(model.nu):
    print(mujoco.mj_id2name(model, mujoco.mjtObj.mjOBJ_ACTUATOR, i),
          model.actuator_ctrlrange[i])

for _ in range(1000):
    mujoco.mj_step(model, data)
```

Use `assets/uvdms/urdf/uvdms.urdf` in a URDF-capable tool. Its mesh paths are relative: keep the neighboring `meshes/` directory. A downstream importer must support URDF mimic joints or implement them explicitly; the supplied MuJoCo version already represents these couplings.

## What is in the repository?

| Path | Purpose |
|---|---|
| `assets/uvdms/urdf/uvdms.urdf` | Portable robot description; SI units and original joint names |
| `assets/uvdms/meshes/` | Reduced binary STL meshes shared by URDF and MuJoCo |
| `assets/uvdms/mujoco/model.xml` | Fixed-base native MuJoCo robot |
| `assets/uvdms/mujoco/scene.xml` | Fixed-base scene for inspection and manipulation prototyping |
| `assets/uvdms/mujoco/floating.xml` | Free-base, zero-gravity mechanical demonstration |
| `assets/uvdms/metadata.json` | Mesh hashes, reduction statistics, model mass and provenance |
| `assets/uvdms/physical_parameters.json` | Source-labeled physical references; not automatically applied fluid forces |
| `examples/preview.py` | Interactive viewer and headless dynamics example |
| `examples/render_gallery.py` | Render the actual shipped model into PNG/GIF previews |
| `tools/` | Optional packaging and MJCF generation tools |
| `docs/validation.json` | Measured release validation results and limitations |

![Manipulator and gripper detail](docs/images/uvdms_arms.png)

## Rebuild and inspect

Ready-to-use assets are committed. You do **not** need to run conversion to use the model.

```bash
# Optional build/render tools
python -m pip install -r requirements-build.txt
python tools/build_mujoco.py
python examples/render_gallery.py
```

The original CAD export is intentionally not redistributed. To package an authorized export of your own, run `python tools/package_uvdms.py --help`; provide the source URDF and its mesh directory explicitly. Mesh reduction preserves coordinate systems and retains the source inertial parameters instead of recalculating mass from decimated surfaces.

## Platform reference

Xinyang Xiong (熊昕飏), *水下航行器-双臂机械手动力学耦合分析及协调控制*, doctoral dissertation, Huazhong University of Science and Technology, 2025.

## Check a local dual-arm model

Run from the repository root with standard Python.

```bash
python tools/check_uvdms.py path/to/uvdms.urdf
```

The check compares 20 movable joints by name, type, parent, child, origin, axis, limits and mimic attributes. It reads local URDF files without loading meshes. Verify fixed joints, inertia, collision geometry and simulation behavior separately.
