// 任务与积分数据。口径：华为云开发者成长中心任务页（2026-11-27）。
// status: credited=流水可查 | pending=执行成功但平台未计分/延迟 | todo=未开始 | limited=平台限制
window.BOARD_DATA = {
  updatedAt: "2026-12-03",
  balance: 1580,
  tasks: [
    {id: "sign",        name: "每日签到",                       cycle: "daily",   points: 10,  status: "credited", note: "08:23 自动登录后签到 +10"},
    {id: "devspace",    name: "体验一次免费 AI DevSpace",        cycle: "daily",   points: 30,  status: "pending",  note: "已真发问并拿到回复，卡片仍 0/1"},
    {id: "harmony",     name: "每日浏览一个鸿蒙案例",             cycle: "daily",   points: 10,  status: "credited", note: "45 秒停留后到账"},
    {id: "hstar",       name: "Star 开通任务指定的鸿蒙代码仓",     cycle: "daily",   points: 30,  status: "credited", note: "Star 602 → 603，到账 +30"},
    {id: "astar",       name: "Star 开源项目 Agent 代码仓",       cycle: "weekly",  points: 50,  status: "credited",     note: "11-30 每周 Star 到账 +50"},
    {id: "issue",       name: "给华为云开源项目提 Issue",          cycle: "weekly",  points: 60,  status: "credited",     note: "11-30 每周 Issue 到账 +60"},
    {id: "build",       name: "完成一次开源社区实际开发实践",       cycle: "weekly",  points: 100, status: "credited",     note: "11-30 每周实践到账 +100"},
    {id: "gallery",     name: "发布作品到开发者作品展览馆",         cycle: "monthly", points: 200, status: "credited",     note: "12 月作品 18:55 发布到账 +200"},
    {id: "grape",       name: "Star 开源项目 Grape 代码仓",       cycle: "once",    points: 50,  status: "credited", note: "一次性"}
  ],
  cycleLabel: {daily: "每日", weekly: "每周", monthly: "每月", once: "一次性"},
  statusLabel: {credited: "已到账", pending: "待到账", todo: "未开始", limited: "平台限制"}
};
