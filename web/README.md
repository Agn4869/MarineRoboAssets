# MarineRoboAssets 三维模型库

[打开网页](https://agn4869.github.io/MarineRoboAssets/) · [双臂机器人](https://agn4869.github.io/MarineRoboAssets/#uvdms) · [源资产和许可](../assets/studio/)

拖动模型旋转，双指或滚轮缩放。聚焦画布后可用方向键和加减键操作。链接中的 `#usv` 等标识对应单个模型。无 WebGL 2 时显示静态缩略图。

## 本地运行

在仓库根目录执行，使用 Python 3.11+、Node 22 和 npm。

```sh
cd web
python -m pip install -r requirements.txt
npm ci
npm run build
python -m http.server 8000 -d dist
```

打开 http://localhost:8000/ 。模型按需加载。发布时将 `dist/` 的内容（含 .nojekyll 和许可文件）复制到 gh-pages 根目录。仅修改网页代码可运行 `npm run bundle`。新增模型时在 build.py 的 names 中登记唯一标识、名称和分类，并添加同名的 WebP 预览图到 thumbs/。转换器仅处理库中已三角化的 OBJ 和指定的 UVDMS URDF。

## 预览边界

所有 GLB 在构建时居中、统一缩放并转换为 Y 轴向上，颜色只作示意。OBJ 读取材质的漫反射色，省略贴图。UVDMS 在关节零位装配，主船体用 3 mm 网格聚合顶点。预览面数及大小针对 GLB。使用原始单位、纹理或动力学参数时，请从源目录取用原件。

© Agn4869. 预览和缩略图沿用[各源资产许可](../NOTICE.md)，含 [UVDMS](../assets/uvdms/) 和 [Studio 的逐项来源](../assets/studio/README.md)。X500 保留 BSD-3-Clause。Newton 夹爪的 GLB 由 [Newton 源文件](../assets/studio/newton/) 和 build.py 转换，保留 GPL v2 和原始源码。Three.js 使用 MIT 许可。网页代码采用 [MIT](../LICENSE-CODE)。

## 查看和发布

视窗左下角可切换斜视、侧视与俯视。全屏模式可用「退出」或 Esc 返回。三个视角使用网格的原始轴向和透视投影，仅供观察。

`npm run build` 结束时会校验目录、模型和缩略图清单。添加公开模型时同步更新 `check_release.py` 的允许列表。复制到发布分支后，从 web/ 运行 `python check_release.py /path/to/gh-pages` 复核实际发布内容。遇到清单以外的旧文件时，先移出发布目录再检查。
