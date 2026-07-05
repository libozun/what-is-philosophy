# What Is Philosophy

一个面向中文学习者的哲学入门项目：先建立问题地图、时间轴和概念框架，再进入原典、专题争论和现实应用。

## 项目目标

- 用结构化方式理解哲学，而不是只背人物、流派和名词。
- 把哲学问题放回它们回应的真实困境：知识、存在、伦理、政治、心灵、语言、技术与生活。
- 通过可视化课程、压缩参考文档和权威来源索引，形成可复习、可扩展的学习系统。

## 内容结构

- `MISSION.md`: 学习使命、成功标准和边界。
- `RESOURCES.md`: SEP、IEP、大学公开课等高可信来源。
- `reference/`: 时间轴、体系框架、问题地图等压缩参考文档。
- `lessons/`: 可直接打开的自包含 HTML 可视化课程。
- `assets/`: 课程共享样式、数据和交互脚本。
- `learning-records/`: 本地学习记录目录。

## 当前课程

- `lessons/0001-philosophy-timeline-framework.html`: 哲学时间轴框架。
- `lessons/0002-philosophy-system-framework.html`: 哲学体系框架。
- `lessons/0003-philosophy-problem-map.html`: 哲学问题地图。

## 本地查看

这些课程是静态页面，可直接用浏览器打开：

```sh
open lessons/0001-philosophy-timeline-framework.html
```

也可以启动一个本地静态服务：

```sh
python3 -m http.server 8000
```

然后访问 `http://localhost:8000/lessons/`。

## 校验

提交前建议运行：

```sh
python3 -c "from html.parser import HTMLParser; from pathlib import Path; [HTMLParser().feed(p.read_text(encoding='utf-8')) for p in Path('lessons').glob('*.html')]; print('html parse ok')"
```

```sh
python3 -c "from pathlib import Path; missing=[str(p) for p in Path('.').glob('**/*.md') if '.git' not in p.parts and not p.read_text(encoding='utf-8').strip()]; assert not missing, missing; print('markdown ok')"
```

## 内容原则

- 默认中文表达，结论先行。
- 优先使用高可信来源：SEP、IEP、大学课程、原典和同行评议材料。
- 避免百科式堆料，重点构建问题结构、因果链和可迁移判断力。
- 不在公开内容中写入个人背景、学习记录或其他隐私信息。
