#!/bin/zsh
set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"
PORT="${REVIEW_DEMO_PORT:-8766}"
echo "正在启动本地预览（仅示例数据，不连你的真实数据）…"
echo "浏览器将打开：http://127.0.0.1:${PORT}/"
echo "关闭本窗口即可停止预览。"
sleep 1
open "http://127.0.0.1:${PORT}/"
cd "$ROOT" && python3 -m http.server "$PORT"
