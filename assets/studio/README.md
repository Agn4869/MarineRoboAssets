# 机器人与部件

[三维模型库](https://agn4869.github.io/MarineRoboAssets/) · [网页实景与操作指南](https://agn4869.github.io/MarineRoboLab/simulation.html#display) · [文件校验表](files.sha256)

| 无人艇 | ARMs AUV | 水下双臂 |
| --- | --- | --- |
| [![USV](https://agn4869.github.io/MarineRoboLab/scenes/usv.webp)](../vehicles/asv/asv_175/) | [![ARMs AUV](https://agn4869.github.io/MarineRoboLab/scenes/survey.webp)](survey/) | [![UVDMS](https://agn4869.github.io/MarineRoboLab/scenes/uvdms.webp)](../uvdms/) |
| Newton 夹爪 | X500 | 更多模型 |
| [![Newton](https://agn4869.github.io/MarineRoboLab/scenes/newton.webp)](newton/) | [![X500](https://agn4869.github.io/MarineRoboLab/scenes/x500.webp)](x500/) | [三维模型库](https://agn4869.github.io/MarineRoboAssets/) |

选择图片查看源文件。截图来自 MarineRoboStudio，Newton 目录只包含夹爪模型。

打开 Blender，选择「导入 → Wavefront (.obj)」，先试 [hull.obj](../vehicles/asv/asv_175/hull.obj)。把 `hull.mtl` 和 OBJ 放在一起。需要碰撞体时单独导入 `hull_collision.obj`。旋翼和夹爪是独立部件，需在引擎中设置位置与关节。

| Directory | 内容 | 许可 |
| --- | --- | --- |
| [asv_175](../vehicles/asv/asv_175/) | 175 无人艇和碰撞体 | CC BY-NC 4.0 |
| [fleet](fleet/) | 大型船舶几何 | CC BY-NC 4.0 |
| [survey](survey/) | 黄色 ARMs AUV，合并减面并重新着色，纵向归一化，网页按 2.5 m 展示 | CC BY-NC 4.0 |
| [x500](x500/) | X500 机架与两种旋翼网格，米制 | [BSD-3-Clause](x500/X500.txt) |
| [newton](newton/) | Newton 夹爪和活动爪片，含[对应源码](newton/newton-source.zip) | [GPL v2](newton/BlueSim.txt) |

## Attribution / 来源与使用

- © 2026 Agn4869. MarineRoboStudio snapshot 2983cae. Fleet and survey are shared under [CC BY-NC 4.0](../../LICENSE). 署名请注明 Agn4869、MarineRoboAssets、许可链接及所做修改。网格保留各自的源坐标和缩放，导入时请核实轴向和尺度。
- X500 is derived from [PX4 Gazebo Models](https://github.com/PX4/PX4-gazebo-models/tree/e5997f455e33ec071c7c677fc59a65781de496a4/models/x500_base). Meshes were decimated and materials simplified.
- Newton is derived from [Blue Robotics BlueSim](https://github.com/bluerobotics/bluesim/tree/00fa87906fcdfd67805367b1ef2d8643e1e75479/imports/newton). On 2026-12-11, coordinates were converted, meshes simplified, colors changed and joints split for AgnSim. The ROV chassis is excluded.
- [UVDMS](../uvdms/) 已在库中单独维护。BlueROV2 的第三方原始网格许可待核实，未收录。

这是可视化几何快照。质量、惯量、水动力与控制器需另外建模。下载完整仓库后，在本目录运行 `sha256sum -c files.sha256` 可检查资源完整性。
