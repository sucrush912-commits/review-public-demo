(function () {
  const params = new URLSearchParams(window.location.search);
  const active = true; // static public-demo-site: always readonly

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function iso(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function timeFromDate(date) {
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    return `${hours}:${minutes}`;
  }

  function shiftDay(day, delta) {
    const next = new Date(`${day}T12:00:00`);
    next.setDate(next.getDate() + delta);
    return iso(next);
  }

  function dayRange(startDay, endDay) {
    const days = [];
    const cursor = new Date(`${startDay}T12:00:00`);
    const end = new Date(`${endDay}T12:00:00`);
    while (cursor <= end) {
      days.push(iso(cursor));
      cursor.setDate(cursor.getDate() + 1);
    }
    return days;
  }

  function createHabitCalendarData(today) {
    const habitNames = [
      "AI 学习",
      "Coco 星球打卡",
      "发公众号",
      "发小红书",
      "发抖音",
      "发朋友圈",
      "发推特",
      "视频日记",
      "发布笔记数据统计",
      "日行一善",
      "12点睡觉",
      "10点前起床",
      "泡脚"
    ];
    const startDate = "2026-04-08";
    const endDate = shiftDay(today, 9);
    const statusPattern = ["done", "pending", "done", "undone", "done", "pending", "empty"];
    const days = dayRange(startDate, endDate).map((date, dayIndex) => {
      const habits = habitNames.map((name, habitIndex) => {
        const status = statusPattern[(dayIndex + habitIndex * 2) % statusPattern.length];
        return {
          name,
          done: status === "done",
          status,
          raw: status === "done" ? "已完成" : status === "pending" ? "待确认" : status === "undone" ? "未完成" : "未记录"
        };
      });
      return {
        date,
        habits,
        synthetic: false,
        hasOverride: false,
        doneCount: habits.filter((item) => item.status === "done").length,
        totalCount: habits.filter((item) => item.status !== "empty").length
      };
    });

    return { startDate, endDate, habitNames, days };
  }

  function createTodoHubData(today) {
    const items = [
      { id: "demo-1", listName: "提醒", name: "更新私教复盘展示版链接", rawName: "更新私教复盘展示版链接", source: "提醒事项/提醒", dueDate: today, note: "把最新页面发给老师", bucket: "all" },
      { id: "demo-2", listName: "事业", name: "整理本周内容主线", rawName: "整理本周内容主线", source: "提醒事项/事业", dueDate: shiftDay(today, 1), note: "聚焦 3 条主线", bucket: "week" },
      { id: "demo-3", listName: "事业", name: "补完昨天未完成任务", rawName: "补完昨天未完成任务", source: "提醒事项/事业", dueDate: shiftDay(today, 2), note: "不重复新建，只顺延日期", bucket: "week" },
      { id: "demo-4", listName: "生活&日常", name: "和私教复盘沟通反馈", rawName: "和私教复盘沟通反馈", source: "提醒事项/生活&日常", dueDate: shiftDay(today, 6), note: "看完展示版后再沟通", bucket: "month" },
      { id: "demo-5", listName: "写作", name: "沉淀一篇可复用复盘模板", rawName: "沉淀一篇可复用复盘模板", source: "提醒事项/写作", dueDate: shiftDay(today, 12), note: "用于后续产品化", bucket: "month" }
    ];

    const completed = [
      { id: "done-1", listName: "提醒", name: "检查今日总控台布局", rawName: "检查今日总控台布局", source: "提醒事项/提醒", dueDate: today, completionDate: today, note: "已完成验证", bucket: "all" },
      { id: "done-2", listName: "事业", name: "修复 Todo 双向同步", rawName: "修复 Todo 双向同步", source: "提醒事项/事业", dueDate: shiftDay(today, -1), completionDate: today, note: "刷新后不再重复出现", bucket: "week" },
      { id: "done-3", listName: "自我提升", name: "调整习惯追踪口径", rawName: "调整习惯追踪口径", source: "提醒事项/自我提升", dueDate: shiftDay(today, -3), completionDate: shiftDay(today, -1), note: "只统计习惯勾选栏", bucket: "month" }
    ];

    return {
      data: {
        all: items,
        week: items.filter((item) => item.bucket === "all" || item.bucket === "week"),
        month: items
      },
      completed: {
        all: completed,
        week: completed.filter((item) => item.bucket === "all" || item.bucket === "week"),
        month: completed
      }
    };
  }

  function createTimelineEvents(today) {
    return [
      {
        start: "09:30",
        end: "10:20",
        title: "晨间梳理今日主线",
        calendar: "手动计时",
        note: "把今天的执行焦点先收拢成 3 个块",
        source: "demo",
        timeType: "杠杆建设",
        resultStatus: "已验证",
        mainline: "主线1｜Public Build 结果样本"
      },
      {
        start: "10:30",
        end: "12:00",
        title: "优化复盘面板结构",
        calendar: "手动计时",
        note: "把今日经过 + 感受合并成更顺手的写法",
        source: "demo",
        timeType: "结果产出",
        resultStatus: "已产出",
        mainline: "主线1｜Public Build 结果样本"
      },
      {
        start: "14:00",
        end: "14:45",
        title: "午后整理老师要看的展示版",
        calendar: "菜单栏计时器",
        note: "准备一个只读公网版本",
        source: "demo",
        timeType: "关系沉淀",
        resultStatus: "准备中",
        mainline: "主线2｜种子用户沉淀"
      },
      {
        start: "15:10",
        end: "16:00",
        title: "复查 Todo 承接逻辑",
        calendar: "苹果日历",
        note: "避免未完成事项重复生成",
        source: "demo",
        timeType: "维持运营",
        resultStatus: "已验证",
        mainline: "非主线"
      },
      {
        start: "19:30",
        end: "20:40",
        title: "写今日复盘并沉淀成果物",
        calendar: "手动补录",
        note: "确认输出、收获和明日重点",
        source: "demo",
        timeType: "结果产出",
        resultStatus: "已发布",
        mainline: "主线1｜Public Build 结果样本"
      }
    ];
  }

  function createReviewState(today) {
    return {
      reviewWritingVersion: 2,
      date: today,
      title: "晚间复盘",
      wake: "09:12",
      sleep: "00:18",
      napStart: "14:05",
      napEnd: "14:38",
      energy: "中高",
      mood: "整体清醒，下午一度分心，但晚上重新拉回来了。",
      calendarMode: "all_day",
      calendarStart: "",
      calendarEnd: "",
      doneText: "上午先把复盘系统最近的几个关键问题重新扫了一遍，然后集中修了展示、Todo、习惯追踪和时间轴的几块逻辑。下午开始收拢页面结构，尽量让页面更像一个能被人直接看懂的产品，而不是只有我自己知道怎么用的内部工具。",
      reflectionText: "",
      gratitudeText: "我感恩自己现在已经有一套成形的系统，不再是零散地靠脑子硬记。也感恩自己愿意持续修修补补，把不顺手的地方一个个变顺。",
      learningText: "真正高频使用的系统，最重要的不是功能数量，而是边界清晰、同步可信、打开就能用。任何一个会让人迟疑的环节，最后都会降低使用率。",
      outputText: "- 复盘系统展示版\n- 只读公网思路\n- 时间轴与 Todo 结构示例",
      selfLoveText: "今天没有逼自己一下子把所有事情都讲得很完美，而是先接受‘先能看、再打磨’。中途有点累的时候，我也允许自己停下来休息了一小会儿。",
      successText: "我把一个原本只适合本地使用的系统，往“可以被别人理解和看到”的方向推进了一步，这本身就是一个很扎实的结果。",
      taskInput: "优化展示版文案\n确认老师查看路径\n收尾主线事项",
      tomorrowTaskInput: "发给老师展示链接\n记录反馈\n继续优化同步稳定性",
      habits: [
        { name: "AI 学习", done: true },
        { name: "Coco 星球打卡", done: true },
        { name: "发公众号", done: false },
        { name: "发小红书", done: true },
        { name: "发抖音", done: false },
        { name: "发朋友圈", done: true },
        { name: "发推特", done: false },
        { name: "视频日记", done: true },
        { name: "发布笔记数据统计", done: true },
        { name: "12点睡觉", done: false },
        { name: "10点前起床", done: true },
        { name: "泡脚", done: false }
      ],
      tasks: [
        { name: "确认复盘展示页只读模式", done: true },
        { name: "检查 Todo 总表视觉结构", done: true },
        { name: "整理老师要看的说明", done: false },
        { name: "把主线进度写进复盘", done: false }
      ],
      tomorrowTasks: [
        { name: "把展示版链接发给私教老师", done: false },
        { name: "收集反馈并列出下一轮优化点", done: false },
        { name: "继续收尾同步稳定性问题", done: false }
      ],
      tomorrowFocusTasks: [
        { name: "把展示版链接发给私教老师", done: false },
        { name: "收集反馈并列出下一轮优化点", done: false },
        { name: "继续收尾同步稳定性问题", done: false }
      ],
      autoCarryoverTasks: [],
      carryoverExcludedNames: [],
      carryoverMoveToLongTerm: [],
      carryoverMoveToBacklog: [],
      manualTimelineEvents: [
        {
          start: "21:10",
          end: "21:45",
          title: "补录老师展示需求",
          calendar: "手动补录",
          note: "只需要展示，不需要公网可操作",
          source: "demo",
          timeType: "关系沉淀",
          resultStatus: "已验证",
          mainline: "主线2｜种子用户沉淀"
        }
      ]
    };
  }

  function mondayOf(day) {
    const date = new Date(`${day}T12:00:00`);
    const weekday = date.getDay();
    const offset = weekday === 0 ? -6 : 1 - weekday;
    date.setDate(date.getDate() + offset);
    return iso(date);
  }

  function weekDaysFrom(weekStart) {
    return Array.from({ length: 7 }, (_, index) => shiftDay(weekStart, index));
  }

  function createPublishWeekReport(weekStart) {
    const weekDays = weekDaysFrom(weekStart);
    const weekEnd = weekDays[6];
    const rows = [
      { key: "twitter", label: "推特", weeklyTarget: 7, role: "primary", recorded: 5, scheduled: 0, manual: 0, total: 5, gap: 2 },
      { key: "youtube", label: "YouTube", weeklyTarget: 3, role: "channel", recorded: 1, scheduled: 1, manual: 0, total: 2, gap: 1 },
      { key: "threads", label: "Threads", weeklyTarget: 3, role: "channel", recorded: 2, scheduled: 0, manual: 0, total: 2, gap: 1 },
      { key: "wechat", label: "公众号文章", weeklyTarget: 2, role: "wechat", recorded: 1, scheduled: 0, manual: 0, total: 1, gap: 1 },
      { key: "moments", label: "朋友圈", weeklyTarget: 7, role: "moments", recorded: 6, scheduled: 0, manual: 0, total: 6, gap: 1 },
      { key: "douyin", label: "抖音", weeklyTarget: 0, role: "archived", recorded: 0, scheduled: 0, manual: 0, total: 0, gap: 0 }
    ];
    const dayDetails = {};
    weekDays.forEach((day, index) => {
      const lines = [];
      if (index % 2 === 0) lines.push("推特：已发 1（示例）");
      if (index % 3 === 0) lines.push("朋友圈：已发 1（示例）");
      if (index === 1) lines.push("公众号文章：已发 1（示例）");
      if (index === 3) lines.push("YouTube：已定时 1（示例）");
      dayDetails[day] = {
        platforms: {},
        diaryLines: lines,
        snippet: lines.length ? "示例发布节奏（非真实数据）" : "",
        hasData: lines.length > 0,
        stickerCount: 0,
        recordVideoCount: index === 2 ? 1 : 0
      };
    });
    return {
      weekStart,
      weekEnd,
      weekDays,
      rows,
      dayDetails,
      stickerByDay: {},
      recordVideoByDay: { [weekDays[2]]: 1 },
      strategyNote: "展示版示例策略：主做推特；YouTube / Threads 作出海配套；公众号只写文章（目标 2）；贴图已停做。",
      kpi: {
        twitter: 5,
        twitterTarget: 7,
        channelGroup: 4,
        channelScheduled: 1,
        channelTarget: 4,
        wechat: 1,
        wechatTarget: 2,
        wechatSticker: 0,
        wechatStickerTarget: 0,
        wechatStickerDailyTarget: 0,
        wechatStickerGap: 0,
        syncGroup: 4,
        syncScheduled: 1,
        syncTarget: 4,
        allExceptMoments: 10,
        allTarget: 13,
        moments: 6,
        momentsTarget: 7,
        grandTotal: 16,
        recordVideo: 1
      },
      manualAdjustments: {}
    };
  }

  function createPublishMonthData(month) {
    const [year, monthNum] = month.split("-").map(Number);
    const first = new Date(year, monthNum - 1, 1);
    const cursor = new Date(first);
    while (cursor.getDay() !== 1) cursor.setDate(cursor.getDate() - 1);
    const weeks = [];
    for (let index = 0; index < 5; index += 1) {
      const weekStart = iso(cursor);
      const report = createPublishWeekReport(weekStart);
      weeks.push({
        weekIndex: index + 1,
        weekStart,
        weekEnd: report.weekEnd,
        kpi: report.kpi,
        rows: report.rows
      });
      cursor.setDate(cursor.getDate() + 7);
    }
    return {
      month,
      weeks,
      grandTotal: weeks.reduce((sum, week) => sum + (week.kpi.grandTotal || 0), 0)
    };
  }

  function createTimelineWeekReport(weekStart) {
    const weekDays = weekDaysFrom(weekStart);
    const weekEnd = weekDays[6];
    const dayDetails = {};
    weekDays.forEach((day, index) => {
      dayDetails[day] = {
        duration: index % 2 === 0 ? "1h 20m" : "40m",
        blockCount: index % 2 === 0 ? 2 : 1,
        completedLines: index === 0
          ? ["完成事项：整理展示版说明", "成功日记：把本地系统收成可看的产品形态"]
          : ["完成事项：推进主线小步迭代"],
        timelineLines: index % 2 === 0
          ? ["09:30-10:20 晨间梳理今日主线", "19:30-20:40 写今日复盘"]
          : ["15:10-16:00 复查 Todo 承接逻辑"],
        snippet: "示例时间块（非真实数据）"
      };
    });
    return {
      weekStart,
      weekEnd,
      weekDays,
      kpi: {
        totalMinutes: 420,
        totalDuration: "7h",
        blockCount: 11,
        activeDays: 5,
        completedItems: 18
      },
      byTitle: [
        { label: "优化复盘面板结构", minutes: 180, duration: "3h", percent: "43%", blocks: 3, noteHighlights: ["展示版"] },
        { label: "写今日复盘并沉淀成果物", minutes: 120, duration: "2h", percent: "29%", blocks: 2, noteHighlights: [] },
        { label: "晨间梳理今日主线", minutes: 80, duration: "1h 20m", percent: "19%", blocks: 2, noteHighlights: [] },
        { label: "复查 Todo 承接逻辑", minutes: 40, duration: "40m", percent: "10%", blocks: 1, noteHighlights: [] }
      ],
      byCalendar: [],
      noteSummaries: [],
      dataSources: ["demo"],
      daily: {},
      dayDetails,
      summaryMarkdown: "本周共记录 **7h**，覆盖 **5** 天。\n精力最集中的一天是示例数据中的主线推进日。\n\n时间主要花在：\n- **优化复盘面板结构**：3h\n- **写今日复盘并沉淀成果物**：2h\n\n说明：这是公网展示版的示例汇总，不是作者真实时间轴。"
    };
  }

  const today = iso(new Date());
  const demoPayload = {
    reviewState: createReviewState(today),
    timelineEvents: createTimelineEvents(today),
    habitCalendar: createHabitCalendarData(today),
    todoHub: createTodoHubData(today)
  };

  window.ReviewPublicDemo = {
    active,
    data: clone(demoPayload),
    frameSources: {
      habit: "./习惯追踪日历.html?demo=1",
      todo: "./todo-hub.html?demo=1"
    }
  };

  if (!active) {
    return;
  }

  const originalFetch = window.fetch ? window.fetch.bind(window) : null;

  function responseJSON(payload, status) {
    return Promise.resolve(
      new Response(JSON.stringify(payload), {
        status: status || 200,
        headers: { "Content-Type": "application/json; charset=utf-8" }
      })
    );
  }

  function parseBody(init) {
    if (!init || !init.body) return {};
    try {
      return JSON.parse(init.body);
    } catch (error) {
      return {};
    }
  }

  window.fetch = function demoFetch(input, init) {
    const requestURL = typeof input === "string" ? input : input.url;
    const url = new URL(requestURL, window.location.origin);
    const path = url.pathname;

    if (path === "/api/review-state") {
      const requestedDay = url.searchParams.get("date") || today;
      const state = clone(demoPayload.reviewState);
      state.date = requestedDay;
      return responseJSON({ ok: true, state });
    }

    if (path === "/api/daily-review-timeline") {
      return responseJSON({ ok: true, events: clone(demoPayload.timelineEvents) });
    }

    if (path === "/api/habit-calendar") {
      return responseJSON({ ok: true, data: clone(demoPayload.habitCalendar) });
    }

    if (path === "/api/habit-calendar/update") {
      return responseJSON({ ok: true, updated: false, readonly: true, message: "展示版仅供查看，不写入任何真实数据。" });
    }

    if (path === "/api/todo-hub") {
      return responseJSON({ ok: true, data: clone(demoPayload.todoHub.data), completed: clone(demoPayload.todoHub.completed) });
    }

    if (path === "/api/publish-week") {
      const weekStart = mondayOf(url.searchParams.get("weekStart") || today);
      return responseJSON({
        ok: true,
        weekStart,
        report: createPublishWeekReport(weekStart),
        markdownPath: ""
      });
    }

    if (path === "/api/publish-month") {
      const month = (url.searchParams.get("month") || today.slice(0, 7));
      return responseJSON({ ok: true, data: createPublishMonthData(month) });
    }

    if (path === "/api/timeline-week") {
      const weekStart = mondayOf(url.searchParams.get("weekStart") || today);
      return responseJSON({ ok: true, weekStart, report: createTimelineWeekReport(weekStart) });
    }

    if (path === "/api/custom-habits") {
      return responseJSON({ ok: true, habits: ["背单词", "练习口语"] });
    }

    if (path === "/api/local-token" || path === "/api/server-info") {
      return responseJSON({
        ok: true,
        demo: true,
        message: "公网展示版：示例数据，不连接作者电脑。"
      });
    }

    if (
      path === "/api/todo-hub/reminder-complete" ||
      path === "/api/todo-hub/reminder-delete" ||
      path === "/api/todo-hub/reminder-create" ||
      path === "/api/todo-hub/plan-status" ||
      path === "/api/save-obsidian" ||
      path === "/api/save-calendar" ||
      path === "/api/save-all" ||
      path === "/api/save-state" ||
      path === "/api/rollover-daily-habits" ||
      path === "/api/publish-week/manual" ||
      path === "/api/custom-habits/add"
    ) {
      const body = parseBody(init);
      return responseJSON({
        ok: true,
        updated: false,
        readonly: true,
        request: body,
        message: "展示版仅供查看，不连接提醒事项、苹果日历、Obsidian 或本地状态文件。"
      });
    }

    // 其余 /api/* 一律返回 JSON，避免 Vercel 404 HTML 把页面刷成报错墙
    if (path.startsWith("/api/")) {
      return responseJSON({
        ok: false,
        error: "展示版未提供此接口（只读示例模式）"
      }, 404);
    }

    if (originalFetch) {
      return originalFetch(input, init);
    }

    return responseJSON({ ok: false, error: `No fetch handler for ${path}` }, 404);
  };
})();
