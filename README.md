# 需求驾驶舱（Project Cockpit）

一个按需求组织的静态项目看板，不是又一个任务列表。

它解决的是：

- W55 到底服务哪条需求？
- 这个任务卡住时，影响的是 R 几？
- 下周该看哪一行？

## 直接看

- 演示页：https://yezhuangzhuang.github.io/project-cockpit/
- 本仓库是模板，可直接复制，或作为 GitHub Template 使用。
- 截图见 preview.png。

## 快速开始

    git clone https://github.com/yezhuangzhuang/project-cockpit
    cd project-cockpit
    python build.py --input examples/demo/project.json
    # 打开 index.html

换成你的数据：

    cp examples/demo/project.json my-project.json
    # 编辑 my-project.json
    python build.py --input my-project.json
    # 打开 index.html

或者直接替换 data.js。

## 数据格式

必填字段：

    {
      "project": { "name": "项目名" },
      "focus": { "rid": "R3", "requirement": "...", "week": "W55", "milestone": "M2", "task": "COMP-103", "status": "Blocked", "progress": 60 },
      "requirements": [
        { "id": "R1", "name": "...", "progress": 100, "status": "完成" }
      ],
      "timeline": [
        { "week": "W55", "rid": "R3", "label": "补名次", "status": "Blocked" }
      ],
      "stats": { "done": 19, "total": 37, "wip": 0, "blocked": 1, "evidence": 100 }
    }

可选：static、matches、risks、decisions。

完整 schema 见 schema.json。

## 设计原则

1. 需求优先：首页永远是 R1–R5，不是 W/E/任务编号。
2. 编号必须带人话：W55 写成“W55 · 补名次”，COMP-103 写成“COMP-103 · 补名次+强度”。
3. 一条链路：需求 → 里程碑 → 周 → 任务 → 状态。
4. 阻塞可见：Blocked 直接写原因和下一步，不藏在子页面。
5. 不伪造：没有数据就隐藏对应区块；partial 数据明确标 partial。

## 发布到 GitHub Pages

1. 建一个 public 仓库。
2. 推上去，默认分支 main。
3. Settings → Pages → Deploy from branch → main / root。
4. 打开 https://USER.github.io/REPO/

## 开源

本项目以 MIT License 开源，可自由复制、修改、商用、再发布。

- License：MIT，见 LICENSE
- 欢迎 Issue / PR
- 作为 GitHub Template 可直接新建仓库

## 适用边界

- 这是展示层，不是任务系统；任务真相仍在你的 Issue/数据库。
- 不内置登录/权限；公开页不要放敏感数据。
- 不依赖任何前端框架或 CDN，离线可开。
