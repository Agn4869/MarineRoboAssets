# MarineRoboStudio · 近海试验区

[三维模型库](https://agn4869.github.io/MarineRoboAssets/) · [在线操作](https://fmu.agncode.top/) · [网页实景与操作指南](https://agn4869.github.io/MarineRoboLab/simulation.html#display) · [文件校验表](files.sha256)

| 无人艇 | ARMs AUV | 水下双臂 |
| --- | --- | --- |
| [![USV](https://agn4869.github.io/MarineRoboLab/scenes/usv.webp)](fleet/) | [![ARMs AUV](https://agn4869.github.io/MarineRoboLab/scenes/survey.webp)](survey/) | [![UVDMS](https://agn4869.github.io/MarineRoboLab/scenes/uvdms.webp)](../uvdms/) |
| Newton 夹爪 | X500 | 港口与航标 |
| [![Newton](https://agn4869.github.io/MarineRoboLab/scenes/newton.webp)](newton/) | [![X500](https://agn4869.github.io/MarineRoboLab/scenes/x500.webp)](x500/) | [![港口](https://agn4869.github.io/MarineRoboLab/scenes/harbor.webp)](objects/) |

点击 AgnSim 运行截图进入对应目录。画面包含完整场景，Newton 目录仅提供夹爪。

打开 Blender，选择「导入 → Wavefront (.obj)」，先试 [175USV_Body.obj](fleet/175USV_Body.obj)。把同名 MTL 和 OBJ 放在一起。需要碰撞体时单独导入 UCX 文件。螺旋桨、旋翼和夹爪是独立部件，需在引擎中设置位置与关节。

| Directory | 内容 | 许可 |
| --- | --- | --- |
| [fleet](fleet/) | 175 USV 与碰撞体、ship、潜艇艇身和桨叶 | CC BY-NC 4.0 |
| [survey](survey/) | 黄色 ARMs AUV，合并减面并重新着色，纵向归一化，网页按 2.5 m 展示 | CC BY-NC 4.0 |
| [objects](objects/) | 港口、礁石、东西航标 | CC BY-NC 4.0 |
| [x500](x500/) | X500 机架与两种旋翼网格，米制 | [BSD-3-Clause](x500/X500.txt) |
| [newton](newton/) | Newton 夹爪和活动爪片，含[对应源码](newton/newton-source.zip) | [GPL v2](newton/BlueSim.txt) |
| [scans](scans/) | 岩石、枯木、植被和地表纹理 | [Poly Haven CC0](scans/SOURCES.txt) |

## Attribution / 来源与使用

- © 2026 Agn4869. MarineRoboStudio snapshot 2983cae. Fleet, survey and objects are shared under [CC BY-NC 4.0](../../LICENSE). 署名请注明 Agn4869、MarineRoboAssets、许可链接及所做修改。网格保留各自的源坐标和缩放，导入时请核实轴向和尺度。
- X500 is derived from [PX4 Gazebo Models](https://github.com/PX4/PX4-gazebo-models/tree/e5997f455e33ec071c7c677fc59a65781de496a4/models/x500_base). Meshes were decimated and materials simplified.
- Newton is derived from [Blue Robotics BlueSim](https://github.com/bluerobotics/bluesim/tree/00fa87906fcdfd67805367b1ef2d8643e1e75479/imports/newton). On 2026-12-11, coordinates were converted, meshes simplified, colors changed and joints split for AgnSim. The ROV chassis is excluded.
- Poly Haven 的扫描模型已简化。导入后手动指定 diffuse 与 OpenGL normal 贴图，植被 PNG 用作透明面片。
- [UVDMS](../uvdms/) 已在库中单独维护。BlueROV2 的第三方原始网格许可待核实，未收录。

这是可视化几何快照。质量、惯量、水动力与控制器需另外建模。下载完整仓库后，在本目录运行 `sha256sum -c files.sha256` 可检查资源完整性。
