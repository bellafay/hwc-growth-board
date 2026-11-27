(() => {
  const data = window.BOARD_DATA;
  const today = new Date().toISOString().slice(0, 10);
  const storeKey = "hwc-board-checked:" + today;
  const checked = new Set(JSON.parse(localStorage.getItem(storeKey) || "[]"));
  const $ = (id) => document.getElementById(id);
  const DONE = (t) => t.status === "credited" || checked.has(t.id);

  const byCycle = (c) => data.tasks.filter((t) => t.cycle === c);
  const sum = (list) => list.reduce((n, t) => n + t.points, 0);

  function renderGroups() {
    const order = ["daily", "weekly", "monthly", "once"];
    $("groups").innerHTML = order.map((cycle) => {
      const tasks = byCycle(cycle);
      if (!tasks.length) return "";
      const done = tasks.filter(DONE);
      const rows = tasks.map((t) => `
        <label class="task">
          <input type="checkbox" data-id="${t.id}" ${DONE(t) ? "checked" : ""} ${t.status === "credited" ? "disabled" : ""}>
          <span class="name">${t.name}${t.note ? `<span class="note">${t.note}</span>` : ""}</span>
          <span class="pill ${t.status}">${data.statusLabel[t.status]}</span>
          <span class="pts">${t.points}</span>
        </label>`).join("");
      return `<section class="group">
        <header>
          <h3>${data.cycleLabel[cycle]}</h3>
          <span class="sum">${done.length}/${tasks.length} 项 · ${sum(done)}/${sum(tasks)} 分</span>
        </header>
        ${rows}
      </section>`;
    }).join("");
  }

  function renderCards() {
    const daily = byCycle("daily");
    const week = byCycle("weekly");
    const month = byCycle("monthly");
    const set = (id, n) => { $(id).textContent = n; };
    const capD = sum(daily), gotD = sum(daily.filter(DONE));
    const capW = sum(week), gotW = sum(week.filter(DONE));
    const capM = sum(month), gotM = sum(month.filter(DONE));
    set("today-credited", gotD); set("today-cap", capD);
    set("week-credited", gotW); set("week-cap", capW);
    set("month-credited", gotM); set("month-cap", capM);
    $("today-hint").textContent = `账户余额 ${data.balance} 分 · 每日上限 ${capD} 分`;
    $("week-hint").textContent = `叠加每日任务，一周最多 ${capW + capD * 7} 分`;
    $("month-hint").textContent = month.some((t) => t.status === "credited") ? "本月已领取" : "每月仅能申领一次";
    const pct = capD ? Math.round((gotD / capD) * 100) : 0;
    $("ring-pct").textContent = pct + "%";
    $("ring-bar").style.strokeDashoffset = String(327 - (327 * pct) / 100);
    $("updated").textContent = "数据更新 " + data.updatedAt;
  }

  function summaryText() {
    const daily = byCycle("daily");
    const done = daily.filter(DONE);
    const lines = [`【成长中心 ${today}】今日 ${sum(done)}/${sum(daily)} 分，余额 ${data.balance} 分`];
    for (const t of daily) lines.push(`${DONE(t) ? "✅" : "⬜"} ${t.name} +${t.points}` + (t.status === "pending" ? "（已执行，待到账）" : ""));
    return lines.join("\n");
  }

  function toast(msg) {
    const el = $("toast");
    el.textContent = msg; el.classList.add("show");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => el.classList.remove("show"), 1800);
  }

  $("groups").addEventListener("change", (e) => {
    const box = e.target.closest("input[data-id]");
    if (!box) return;
    box.checked ? checked.add(box.dataset.id) : checked.delete(box.dataset.id);
    localStorage.setItem(storeKey, JSON.stringify([...checked]));
    renderGroups(); renderCards();
  });

  $("copy").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(summaryText());
      toast("已复制今日摘要");
    } catch {
      toast("复制失败，请手动选择文本");
    }
  });

  renderGroups();
  renderCards();
})();
