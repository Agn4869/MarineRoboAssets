<h1 align="center">MarineRoboAssets</h1>

<p align="center">Explore marine robots in 3D and test articulated arms in MuJoCo.</p>

<p align="center"><a href="https://agn4869.github.io/MarineRoboAssets/">3D viewer</a>　 · 　<a href="UVDMS.md">MuJoCo guide</a>　 · 　<a href="README.zh-CN.md">中文</a></p>

<p align="center">
  <a href="https://agn4869.github.io/MarineRoboAssets/#usv"><img width="32%" src="web/thumbs/usv.webp" alt="USV"></a>
  <a href="https://agn4869.github.io/MarineRoboAssets/#uvdms"><img width="32%" src="web/thumbs/uvdms.webp" alt="UVDMS"></a>
  <a href="https://agn4869.github.io/MarineRoboAssets/#survey"><img width="32%" src="web/thumbs/survey.webp" alt="Survey AUV"></a>
</p>

Select a model above. Drag to rotate and scroll or pinch to zoom. The viewer loads lightweight meshes. Use the source models for joints and inertial properties.

## Choose a model

| Goal | Files |
| --- | --- |
| Render surface craft, survey robots or components | [OBJ meshes and materials](assets/studio/) |
| Simulate the UVDMS dual-arm robot | [URDF, MuJoCo and physical parameters](assets/uvdms/) |
| Run the 3D viewer locally | [Build guide](web/) |

## Inspect the arms in MuJoCo

Run these commands from the repository root with Python 3.10 or later.

```bash
python -m pip install -r requirements.txt
python examples/preview.py --model fixed
```

The fixed base lets you inspect the arms and grippers. The floating example omits hydrodynamics. [Model limitations and setup](UVDMS.md)

## License and citation

Original models, documentation and images use [CC BY-NC 4.0](LICENSE). Python tools and examples use [MIT](LICENSE-CODE). When sharing assets, credit Agn4869, link to this repository, retain license and disclaimer notices, and describe any changes. Commercial use requires separate permission. Third-party assets retain their own licenses.

[Attribution and notices](NOTICE.md) · [Cite this work](CITATION.cff) · [Related experiments in MarineRoboLab](https://github.com/Agn4869/MarineRoboLab/tree/main/examples)

---

[Control](https://github.com/Agn4869/MarineRoboLab) · [Dynamics](https://github.com/Agn4869/MarineRoboSim) · [Visualization](https://agn4869.github.io/MarineRoboLab/simulation.html#display)
