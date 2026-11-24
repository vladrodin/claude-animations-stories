import json, os, sys, time, base64, urllib.request, concurrent.futures as cf
KEY = os.environ["MAGE_API_KEY"]; BASE = "https://api.mage.space/v1"
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/124 Safari/537.36"
def req(method, url, body=None, auth=True):
    h = {"User-Agent": UA}
    if auth: h["Authorization"] = f"Bearer {KEY}"
    data = None
    if body is not None: data = json.dumps(body).encode(); h["Content-Type"] = "application/json"
    r = urllib.request.Request(url, data=data, headers=h, method=method)
    for k in range(5):
        try:
            with urllib.request.urlopen(r, timeout=120) as f: return f.read()
        except Exception as e:
            if method=="POST" or k==4: raise
            time.sleep(4)
def durl(p): return "data:image/jpeg;base64," + base64.b64encode(open(p, "rb").read()).decode()
P = json.load(open("prompts.json"))
names = [k for k in P if str(P[k]["batch"]) in sys.argv[1:]] if sys.argv[1:] and sys.argv[1].isdigit() else (sys.argv[1:] or list(P))
def run(n):
    if os.path.exists(f"img/{n}.jpg"): return n, "exists", 0
    refs = [os.path.normpath(r) for r in P[n]["refs"]]
    body = {"prompt": P[n]["prompt"], "aspect_ratio": "16:9", "resolution": "2K", "model_id": P[n]["model"]}
    if refs: body["image"] = durl(refs[0])
    if refs[1:]: body["additional_images"] = [durl(r) for r in refs[1:]]
    j = json.loads(req("POST", f"{BASE}/{P[n]['arch']}/generate", body))
    su = j.get("status_url") or f"{BASE}/requests/{j['request_id']}/status"
    for _ in range(120):
        time.sleep(5); s = json.loads(req("GET", su))
        if s["status"] in ("completed", "failed", "cancelled", "blocked"): break
    if s["status"] != "completed": return n, json.dumps(s)[:400], 0
    open(f"img/{n}.jpg", "wb").write(req("GET", s["result"]["url"], auth=False))
    log = json.load(open("requests.json")) if os.path.exists("requests.json") else {}
    log[n] = s; json.dump(log, open("requests.json", "w"), indent=1)
    return n, "ok", s["billing"]["gems_charged"]
if __name__ == "__main__":
    tot = 0
    with cf.ThreadPoolExecutor(4) as ex:
        for n, st, g in ex.map(run, names): tot += g; print(n, st, g, flush=True)
    print("gems", tot)
