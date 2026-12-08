const modelProfiles = [
  { vendor: "DeepSeek", icon: "deepseek", name: "DeepSeek V4 Pro", id: "deepseek-v4-pro", caps: ["Text", "Image"], ctx: "1M", out: "128K", date: "2026-11-20", color: "#4f7cff", desc: "旗舰推理模型，数学与代码能力顶尖，支持深度思考模式，适合复杂 Agent 任务。" },
  {"vendor": "阶跃星辰", "icon": "step", "name": "step-3.7-flash", "id": "step-3.7-flash", "caps": ["阶跃星辰"], "color": "#a06bff", "desc": "按百万 Token 计费，输入、输出与缓存读取价格见下方。"},
  { vendor: "Alibaba", icon: "qwen", name: "Qwen4 Max", id: "qwen4-max", caps: ["Text", "Image", "Video"], ctx: "1M", out: "128K", date: "2026-10-08", color: "#a06bff", desc: "通义千问最新旗舰，多模态能力全面，长上下文处理与工具调用表现优异。" },
  { vendor: "Moonshot", icon: "kimi", name: "Kimi K3.1 Pro", id: "kimi-k3.1-pro", caps: ["Text", "Image", "Video"], ctx: "1M", out: "131K", date: "2026-10-23", color: "#2dd4a7", desc: "Moonshot 旗舰开放权重多模态推理模型，面向长周期编程、3D 创作与金融研究。" },
  {"vendor": "腾讯混元", "icon": "hunyuan", "name": "Hy4 Flash", "id": "Hy4 Flash", "caps": ["腾讯混元"], "color": "#6d94ff", "desc": "按百万 Token 计费，输入、输出与缓存读取价格见下方。"},
  { vendor: "MiniMax", icon: "minimax", name: "MiniMax M3", id: "minimax-m3", caps: ["Text"], ctx: "512K", out: "64K", date: "2026-09-15", color: "#ffb84f", desc: "高性价比通用模型，中文创作与对话能力出色，响应速度快。" },
];
