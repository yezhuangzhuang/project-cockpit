window.DASHBOARD_DATA = {
  "project": {
    "name": "示例项目 · 需求驾驶舱",
    "subtitle": "把 W / E / 任务编号挂回 R1–R5",
    "logo": "DEMO",
    "status_url": "",
    "repo": "https://github.com/yezhuangzhuang/project-cockpit",
    "updated": "2026-12-02"
  },
  "focus": {
    "rid": "R3",
    "requirement": "8 人对战数据库 + 阵容强度",
    "week": "W55",
    "milestone": "M2",
    "task": "COMP-103",
    "task_title": "补名次 + 阵容强度统计",
    "status": "Blocked",
    "reason": "3 个 partial 局只拿到我的最终名次；survivor 的最终名次没有写进调试日志。",
    "next": "打开一局完整回放，解析 FrameSyncReplayData；拿到 8 人名次后再算 top4/win/avg_place。",
    "progress": 60
  },
  "requirements": [
    {
      "id": "R1",
      "name": "真实静态数据",
      "progress": 100,
      "status": "完成",
      "tone": "good",
      "milestone": "M1",
      "now": "静态库 + 每日刷新 + API 已完成。",
      "gap": "无当前缺口。"
    },
    {
      "id": "R2",
      "name": "每局真实对局",
      "progress": 80,
      "status": "基本可用",
      "tone": "amber",
      "milestone": "M1",
      "now": "5 局 8 人；watcher + 对局库/API。名次覆盖 32/40，装备行覆盖约 54%。",
      "gap": "8 个 survivor 名次、装备全量、更多样本。"
    },
    {
      "id": "R3",
      "name": "8 人对战数据库 + 阵容强度",
      "progress": 60,
      "status": "Blocked",
      "tone": "bad",
      "milestone": "M2",
      "now": "5 局 40 条 8 人阵容码；unknown=0；32/40 有最终名次。",
      "gap": "3 个 partial 局缺 8 个 survivor 名次；完整回放还没接上。"
    },
    {
      "id": "R4",
      "name": "全库问答",
      "progress": 0,
      "status": "未开始",
      "tone": "gray",
      "milestone": "M3",
      "now": "等 R1/R2/R3 数据稳定。",
      "gap": "检索、引用、拒答、评测未做。"
    },
    {
      "id": "R5",
      "name": "局内决策（第二大脑）",
      "progress": 0,
      "status": "未开始",
      "tone": "gray",
      "milestone": "M4",
      "now": "先定接口与边界。",
      "gap": "不做自动操作/注入。"
    }
  ],
  "timeline": [
    {
      "week": "W49",
      "rid": "R0",
      "label": "项目治理",
      "status": "Done"
    },
    {
      "week": "W50",
      "rid": "R2",
      "label": "全量 watcher",
      "status": "Done"
    },
    {
      "week": "W51",
      "rid": "R1",
      "label": "每日刷新",
      "status": "Done"
    },
    {
      "week": "W52",
      "rid": "R2",
      "label": "对局库/API",
      "status": "Done"
    },
    {
      "week": "W53",
      "rid": "R3",
      "label": "阵容码口径",
      "status": "Done"
    },
    {
      "week": "W54",
      "rid": "R3",
      "label": "40 条阵容码",
      "status": "Done"
    },
    {
      "week": "W55",
      "rid": "R3",
      "label": "补名次+强度",
      "status": "Blocked"
    },
    {
      "week": "W56",
      "rid": "R3",
      "label": "完整回放",
      "status": "Next"
    },
    {
      "week": "W57",
      "rid": "R4",
      "label": "问答",
      "status": "Backlog"
    },
    {
      "week": "W58",
      "rid": "R5",
      "label": "决策",
      "status": "Backlog"
    }
  ],
  "stats": {
    "done": 19,
    "total": 37,
    "wip": 0,
    "blocked": 1,
    "evidence": 100,
    "rank_known": 32,
    "rank_total": 40,
    "equip_coverage": 54
  },
  "static": [
    {
      "label": "单位",
      "value": 100
    },
    {
      "label": "装备",
      "value": 173
    },
    {
      "label": "海克斯",
      "value": 341
    },
    {
      "label": "羁绊",
      "value": 49
    },
    {
      "label": "解锁",
      "value": 32
    }
  ],
  "matches": [
    {
      "when": "11-20 19:06",
      "rank": 3,
      "turns": 31,
      "unit_items": 318,
      "line_coverage": 0.547
    },
    {
      "when": "11-20 20:54",
      "rank": 3,
      "turns": 37,
      "unit_items": 244,
      "line_coverage": 0.493
    },
    {
      "when": "11-23 20:02",
      "rank": 1,
      "turns": 38,
      "unit_items": 321,
      "line_coverage": 0.568
    },
    {
      "when": "11-23 20:43",
      "rank": 4,
      "turns": 38,
      "unit_items": 264,
      "line_coverage": 0.54
    },
    {
      "when": "12-01 21:47",
      "rank": 4,
      "turns": 28,
      "unit_items": 254,
      "line_coverage": 0.575
    }
  ],
  "risks": [
    {
      "id": "R1",
      "title": "日志版本/字段变化",
      "level": "中"
    },
    {
      "id": "R2",
      "title": "游戏运行中日志被独占",
      "level": "中"
    },
    {
      "id": "R3",
      "title": "survivor 最终名次缺失",
      "level": "高"
    }
  ],
  "decisions": [
    {
      "id": "D1",
      "title": "是否接受 partial 统计"
    },
    {
      "id": "D2",
      "title": "完整回放从本地缓存还是服务器拉取"
    }
  ]
};
