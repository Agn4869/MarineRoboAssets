<h1 align="center">MarineRoboAssets</h1>

<p align="center">在浏览器中查看机器人，在 MuJoCo 中测试双臂和夹爪。</p>

<p align="center"><a href="https://agn4869.github.io/MarineRoboAssets/">三维模型库</a>　 · 　<a href="UVDMS.zh-CN.md">使用指南</a>　 · 　<a href="README.md">English</a></p>

<p align="center">
  <a href="https://agn4869.github.io/MarineRoboAssets/#usv"><img width="32%" src="web/thumbs/usv.webp" alt="USV"></a>
  <a href="https://agn4869.github.io/MarineRoboAssets/#uvdms"><img width="32%" src="web/thumbs/uvdms.webp" alt="UVDMS"></a>
  <a href="https://agn4869.github.io/MarineRoboAssets/#survey"><img width="32%" src="web/thumbs/survey.webp" alt="Survey AUV"></a>
</p>

点击图片打开对应模型。拖动旋转，滚轮或双指缩放。网页预览使用轻量网格，仿真所需的关节和惯量保存在源文件中。

## 选择模型

| 需要什么 | 从这里开始 |
| --- | --- |
| 无人艇、巡检机器人和部件外形 | [OBJ 网格与材质](assets/studio/) |
| 双臂水下机器人 UVDMS | [URDF、MuJoCo 模型与物理参数](assets/uvdms/) |
| 在本地运行三维预览 | [网页构建指南](web/) |

## 在 MuJoCo 中查看双臂

使用 Python 3.10 或更高版本，在仓库根目录执行。

```bash
python -m pip install -r requirements.txt
python examples/preview.py --model fixed
```

固定基座示例用于观察机械臂和夹爪。自由基座示例未模拟水动力。[了解模型简化与运行方式](UVDMS.zh-CN.md)

## 许可与引用

本项目原创模型、文档和图片使用 [CC BY-NC 4.0](LICENSE)，Python 工具和示例使用 [MIT](LICENSE-CODE)。公开分享模型时请保留 Agn4869 署名、仓库地址、许可与免责声明，并注明修改。商业用途需另行授权。第三方文件遵循各自的许可。

[许可与署名示例](NOTICE.md) · [学术引用](CITATION.cff) · [MarineRoboLab 配套实验](https://github.com/Agn4869/MarineRoboLab/tree/main/examples)

---

[算法与控制](https://github.com/Agn4869/MarineRoboLab) · [船舶动力学](https://github.com/Agn4869/MarineRoboSim) · [三维场景](https://agn4869.github.io/MarineRoboLab/simulation.html#display)
