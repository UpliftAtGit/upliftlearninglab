#!/usr/bin/env python3
"""Generates program banner PNGs (1408x768) with headless Chrome.
Usage: python3 tools/make_banners.py   [file.png ...]  (run from repo root)
Add a new entry to BANNERS to make another banner."""
import html, subprocess, sys, tempfile, pathlib

BANNERS = [
 dict(file="AI Powered Java Full Stack.png", lang="Java", sub="AI-Powered Full Stack Developer",
      accent="#f89820", accent2="#5382a1",
      use="Enterprise-grade backends, banking & healthcare systems, scalable REST APIs",
      chips=["Spring Boot","PostgreSQL","MongoDB","React","Docker","GitHub Actions"],
      code=[("@RestController","a"),("public class OrderController {","k"),
            ("  @GetMapping(\"/orders/{id}\")","a"),
            ("  Order get(@PathVariable Long id) {","k"),
            ("    return service.findById(id);","t"),("  }","k"),("}","k")]),
 dict(file="AI Powered Python Full Stack.png", lang="Python", sub="AI-Powered Full Stack Developer",
      accent="#ffd43b", accent2="#3776ab",
      use="Fast APIs, data-driven dashboards, automation and AI-powered features",
      chips=["FastAPI","PostgreSQL","MongoDB","React","Docker","GitHub Actions"],
      code=[("@app.get(\"/orders/{id}\")","a"),("async def get_order(id: int):","k"),
            ("    order = await repo.find(id)","t"),("    if not order:","t"),
            ("        raise HTTPException(404)","t"),("    return order","t")]),
 dict(file="AI Powered MERN Stack.png", lang="MERN", sub="AI-Powered Full Stack Developer",
      accent="#61dafb", accent2="#47a248",
      use="One language, end to end: JavaScript from database to browser",
      chips=["MongoDB","Express","React","Node.js","Docker","GitHub Actions"],
      code=[("router.get('/orders/:id',","k"),("  async (req, res) => {","k"),
            ("    const order = await Order","t"),("      .findById(req.params.id);","t"),
            ("    res.json(order);","t"),("});","k")]),
 dict(file="AI Forward Deployed Engineering.png", lang="AI FDE", sub="AI Forward Deployed Engineering",
      accent="#f2ae32", accent2="#3b5bdb", badge="6 Months &middot; 3 Projects &middot; 1 AI Pilot",
      use="Build a full-stack app, add an evaluated AI workflow, and hand over a staging pilot",
      chips=["Python / Java / JS","React","RAG","AI Agents","MCP","AgentOps"],
      code=[("agent = Agent(","k"),("  tools=[find_order],","t"),("  max_steps=5,","t"),(")","k"),
            ("draft = agent.run(ticket)","t"),("if reviewer.approves(draft):","a"),("    apply(draft)","t")]),
 dict(file="Everyone Can Code.png", lang="Code", sub="Everyone Can Code",
      accent="#f2ae32", accent2="#3b5bdb", badge="Foundation to Advanced &middot; 3 Projects",
      use="Start from zero: problem solving first, then object-oriented design and testing",
      chips=["Java / JS / Python","OOP","SOLID","Testing","GitHub"],
      code=[("def is_leap(year):","k"),("    if year % 400 == 0:","t"),("        return True","t"),
            ("    if year % 100 == 0:","t"),("        return False","t"),("    return year % 4 == 0","a")]),
]

TPL = """<!doctype html><meta charset=utf-8><style>
*{box-sizing:border-box}body{margin:0;width:1408px;height:768px;overflow:hidden;font-family:Inter,'DejaVu Sans',Arial,sans-serif;
background:radial-gradient(900px 600px at 85% 10%,{a2}55,transparent 60%),radial-gradient(700px 500px at 0% 100%,{a}33,transparent 60%),#081a41;color:#fff;position:relative}
.brand{position:absolute;top:36px;left:64px;background:#fff;border-radius:14px;padding:6px 14px;box-shadow:0 8px 24px #0006}.brand img{display:block;height:72px;width:auto}
.left{position:absolute;left:64px;top:166px;width:700px}
.pill{display:inline-block;background:{a};color:#061227;font-weight:800;padding:8px 18px;border-radius:999px;font-size:22px;letter-spacing:.04em;text-transform:uppercase}
h1{margin:16px 0 2px;font-size:140px;line-height:1;font-weight:900;color:{a};letter-spacing:-.02em}
.sub{font-size:36px;font-weight:700;margin:0 0 26px}
.use{font-size:26px;line-height:1.4;color:#dbe4ff;border-left:6px solid {a};padding-left:18px;margin:0 0 24px;max-width:640px}
.chips{display:flex;flex-wrap:wrap;gap:10px;max-width:680px}.chips span{background:#ffffff1a;border:1px solid #ffffff40;padding:9px 16px;border-radius:10px;font-size:21px;font-weight:600}
.win{position:absolute;right:64px;top:190px;width:560px;background:#0b1020;border-radius:18px;box-shadow:0 30px 60px #0008;border:1px solid #ffffff22;overflow:hidden}
.bar{height:44px;background:#151c33;display:flex;align-items:center;gap:9px;padding:0 16px}.bar i{width:14px;height:14px;border-radius:50%;display:block}
.bar em{margin-left:12px;color:#94a3b8;font:normal 16px monospace}
pre{margin:0;padding:24px 26px;font:500 22px/1.65 'DejaVu Sans Mono',monospace;color:#e2e8f0}
.a{color:{a}}.k{color:#93c5fd}.t{color:#e2e8f0}
.foot{position:absolute;right:64px;bottom:40px;font-size:22px;color:#94a3b8;font-weight:600}
.badge{position:absolute;right:64px;top:70px;font-size:20px;font-weight:700;color:#061227;background:#d4af37;padding:8px 16px;border-radius:10px}
</style>
<div class=brand><img src="{logo}" alt="Uplift Learning Lab"></div><div class=badge>{badge}</div>
<div class=left><span class=pill>Learn By Doing</span><h1>{lang}</h1><p class=sub>{sub}</p>
<p class=use>{use}</p><div class=chips>{chips}</div></div>
<div class=win><div class=bar><i style=background:#ff5f57></i><i style=background:#febc2e></i><i style=background:#28c840></i><em>{lang}</em></div>
<pre>{code}</pre></div><div class=foot>upliftlearninglab.com</div>"""

out = pathlib.Path(__file__).resolve().parent.parent
LOGO = (out / "Uplift Learning Lab WBG.jpeg").as_uri()
for b in BANNERS:
    if sys.argv[1:] and b["file"] not in sys.argv[1:]: continue
    page = TPL.replace("{logo}", LOGO).replace("{a2}", b["accent2"]).replace("{a}", b["accent"]) \
        .replace("{badge}", b.get("badge", "4 Months &middot; 3 Projects &middot; AI from Week 1")) \
        .replace("{lang}", html.escape(b["lang"])).replace("{sub}", html.escape(b["sub"])) \
        .replace("{use}", html.escape(b["use"])) \
        .replace("{chips}", "".join(f"<span>{html.escape(c)}</span>" for c in b["chips"])) \
        .replace("{code}", "\n".join(f'<span class={c}>{html.escape(t)}</span>' for t, c in b["code"]))
    with tempfile.TemporaryDirectory() as d:
        f = pathlib.Path(d) / "b.html"; f.write_text(page, encoding="utf-8")
        subprocess.run(["google-chrome","--headless","--no-sandbox","--disable-gpu","--hide-scrollbars",
            "--window-size=1408,768",f"--screenshot={out/b['file']}",f.as_uri()],check=True,capture_output=True)
    print("wrote", b["file"])
