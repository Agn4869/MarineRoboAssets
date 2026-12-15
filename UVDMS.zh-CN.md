# UVDMS 双臂水下机器人

[返回模型库](README.zh-CN.md) · [关节与惯量](assets/uvdms/) · [English](UVDMS.md)

两条机械臂各有四个关节和一套联动夹爪。URDF 保留完整艇体，适合在 RViz2 中检查外形。艇体网格有 1,535,636 个三角面，超过 MuJoCo 每个 STL 文件 200,000 个面的限制，因此 MuJoCo 使用简化的艇体几何。

![MuJoCo 中的关节运动演示](docs/images/uvdms_motion.gif)

演示由 MuJoCo 数值积分生成。自由基座使用零重力，未加入浮力、阻力、附加质量或推进器。

## 快速运行

建议Python 3.10及以上，先使用已验证的MuJoCo 3.3.7版本。

```bash
git clone https://github.com/Agn4869/MarineRoboAssets.git
cd MarineRoboAssets
python -m venv .venv
```

Windows PowerShell激活环境：

```powershell
.venv\Scripts\Activate.ps1
```

Linux/macOS激活环境：

```bash
source .venv/bin/activate
```

安装并打开模型：

```bash
python -m pip install -r requirements.txt
python examples/preview.py --model fixed
```

- 默认缓慢驱动两臂和夹爪，**真实计算动力学**，不是直接设置关节位置。
- 手动调关节：`python examples/preview.py --model fixed --manual`，使用查看器右侧Control滑条；单位是弧度。
- 自由基座：`python examples/preview.py --model floating`，有真实free joint，但没有水动力。
- 无界面运行：`python examples/preview.py --model fixed --headless --seconds 5`。
- macOS图形查看器如需要主线程启动器，改用`mjpython examples/preview.py --model fixed`。
- 无显示器Linux服务器若需生成图片，要配置EGL/OSMesa等可用OpenGL后端；仅无界面动力学步进不需要渲染。

## 文件怎么用

| 文件/目录 | 用途 |
|---|---|
| `assets/uvdms/urdf/uvdms.urdf` | 通用URDF；网格使用相对路径，保持旁边的meshes目录 |
| `assets/uvdms/meshes/` | 精简网格，两个格式共享，不重复放原始大文件 |
| `assets/uvdms/mujoco/scene.xml` | 可直接加载的固定基座MuJoCo场景 |
| `assets/uvdms/mujoco/model.xml` | 原生固定基座机器人定义 |
| `assets/uvdms/mujoco/floating.xml` | 可直接加载的自由基座零重力示例 |
| [模型说明](assets/uvdms/README.md) | 关节名称、坐标、惯量、接触代理和已知限制 |
| `assets/uvdms/metadata.json` | 网格简化数量、哈希、质量与来源 |
| `assets/uvdms/physical_parameters.json` | 区分CAD、论文名义参数与假设的物理信息 |
| `docs/validation.json` | 本次运行验证结果；不等于实艇校准 |

URDF使用者需确认自己的导入器支持mimic；有些工具只显示关节，不执行联动。提供的MuJoCo版已将10个mimic关系转成关节等式约束，不会把20个铰链误作20个独立驱动器。

![双臂与夹爪近景](docs/images/uvdms_arms.png)

### 在 Python 中加载模型

在仓库根目录运行：

```python
from pathlib import Path
import mujoco

model = mujoco.MjModel.from_xml_path(
    str(Path("assets/uvdms/mujoco/scene.xml").resolve())
)
data = mujoco.MjData(model)
for _ in range(1000):
    mujoco.mj_step(model, data)
```

已有文件可直接使用，不需要重新转换。如需重新生成 MuJoCo 文件和展示图，执行以下命令。

```bash
python -m pip install -r requirements-build.txt
python tools/build_mujoco.py
python examples/render_gallery.py
```

## 平台背景

熊昕飏，《水下航行器-双臂机械手动力学耦合分析及协调控制》，华中科技大学博士学位论文，2025。

## 核对本地双臂模型

在仓库根目录运行以下命令，无需安装 MuJoCo。

```bash
python tools/check_uvdms.py path/to/uvdms.urdf
```

程序逐项比较 20 个活动关节的名称、类型、父子连杆、原点、轴向、限位和联动关系。它只读取本地 URDF，不加载网格。通过检查仍需单独验证固定关节、惯量、碰撞几何和仿真行为。
