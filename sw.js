
const prefix='fudanflow-pwa-v1-';
const version=prefix+'684bc4beeb525f55';
const scope=self.registration.scope;
const url=p=>new URL(p,scope).href;
const core=["assets/fudan-guanghua-Dl4G6Tgb.svg","assets/fudan-meteors-BEP8WQc_.svg","assets/fudan-night-sky-CFXYVJqk.svg","assets/fudan-sidebar-stars-DO6sujrD.svg","assets/fudan-xianghui-0tShi4CS.svg","assets/index-C7npdFlq.css","assets/index-CT6lFud8.js","assets/fudanflow-180.png","assets/fudanflow-192.png","assets/fudanflow-512.png","assets/fudanflow-help-briefing.png","assets/fudanflow-help-entry.png","assets/fudanflow-help-prompt.png","assets/fudanflow-help-proposal.png","assets/fudanflow-help-task.png","assets/fudanflow.svg","app.webmanifest","index.html"].map(url);
const extra=["assets/fenglin-Cj97VV4a.png","assets/fudan-guanghua-pet-CvTWn7Qd.png","assets/fudan-xianghui-pet-DcWQcy8l.png","assets/handan-Dhb1NKq5.png","assets/jiangwan-B44N6Ipn.png","assets/zhangjiang-CYKmk2_c.png"].map(url);
self.oninstall=e=>e.waitUntil((async()=>{
    const cache=await caches.open(version);
    await cache.addAll(core.map(p=>new Request(p,{cache:'reload'})));
})());
self.onactivate=e=>e.waitUntil((async()=>{
    await self.clients.claim();
    for(const k of await caches.keys()) if(k.startsWith(prefix)&&k!==version) await caches.delete(k);
    const cache=await caches.open(version);
    await Promise.allSettled(extra.map(p=>cache.add(p)));
})());
self.onfetch=e=>{
    if(e.request.method!=='GET')return;
    const path=e.request.url.split('?')[0];
    const key=path===scope?url('index.html'):path;
    if(!core.includes(key)&&!extra.includes(key))return;
    e.respondWith((async()=>{
        const cache=await caches.open(version);
        const hit=await cache.match(key);
        if(hit)return hit;
        const response=await fetch(e.request);
        if(response.ok)await cache.put(key,response.clone()).catch(()=>{});
        return response;
    })());
};
