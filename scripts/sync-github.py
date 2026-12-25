#!/usr/bin/env python3
"""把 beici-dev 的公开仓库元数据同步到 src/data/repos.json。

用 gh CLI 取数（需要已登录），只保存公开信息：描述、语言、许可证、
star/fork、issue 数、最近推送时间、topics。不保存个人信息。
"""
from __future__ import annotations

import json
import subprocess
from datetime import datetime, timedelta, timezone
from pathlib import Path

OUT = Path(__file__).resolve().parents[1] / "src" / "data" / "repos.json"


def run(*args: str) -> str:
    return subprocess.run(args, capture_output=True, text=True, check=True).stdout


def main() -> int:
    listed = json.loads(run("gh", "repo", "list", "beici-dev", "--source", "--visibility", "public",
                           "--limit", "100", "--json", "name"))
    repos = {}
    for item in sorted(listed, key=lambda r: r["name"]):
        name = item["name"]
        d = json.loads(run("gh", "api", f"repos/beici-dev/{name}"))
        if d.get("private"):
            continue  # 防御：即使列表与详情之间可见性变化，也不写入私有仓库元数据
        repos[name] = {
            "full_name": d["full_name"],
            "description": d.get("description") or "",
            "html_url": d["html_url"],
            "language": d.get("language"),
            "topics": d.get("topics") or [],
            "stars": d.get("stargazers_count", 0),
            "forks": d.get("forks_count", 0),
            "open_issues": d.get("open_issues_count", 0),
            "license": (d.get("license") or {}).get("spdx_id"),
            "pushed_at": d.get("pushed_at"),
            "archived": d.get("archived", False),
        }
    tz = timezone(timedelta(hours=8))
    pushed = [r["pushed_at"] for r in repos.values() if r.get("pushed_at")]
    latest = (datetime.fromisoformat(max(pushed).replace("Z", "+00:00"))
              .astimezone(tz).date().isoformat()) if pushed else ""
    payload = {
        "synced_at": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "repo_count": len(repos),
        "latest_push_date": latest,
        "repos": repos,
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"wrote {OUT} ({len(repos)} repos)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
