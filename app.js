(() => {
  "use strict";
  const CONTENT_URL = "data/content.json";
  const RELEASES_URL = "https://api.github.com/repos/RqJey/Minecraft-Mods/releases?per_page=100";
  const $ = (selector, root=document) => root.querySelector(selector);
  const esc = value => String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  let content = {projects:[],news:[],categories:[]};
  let activeFilter = "all";
  let query = "";
  let releases = [];
  const normalized = value => String(value || "").toLocaleLowerCase("ru").replace(/[-_]+/g," ").trim();
  function findRelease(project) {
    if (project.releaseTag) return releases.find(r => normalized(r.tag_name) === normalized(project.releaseTag));
    const name = normalized(project.name);
    return releases.find(r => normalized(r.name || r.tag_name).includes(name));
  }
  function renderFilters() {
    const categories = [...new Set(content.projects.map(p=>p.category).filter(Boolean))];
    $("#filters").innerHTML = ['<button class="filter active" data-filter="all">Все работы</button>', ...categories.map(c=>'<button class="filter" data-filter="'+esc(c)+'">'+esc(c)+'</button>')].join("");
  }
  function renderProjects() {
    const visible = content.projects.filter(p => (activeFilter==="all" || p.category===activeFilter) && (normalized(p.name+" "+p.description+" "+p.category).includes(normalized(query))));
    $("#projectList").innerHTML = visible.length ? visible.map((p,i)=>{
      const release=findRelease(p), version=release?.tag_name || p.minecraft || "Проект";
      const download=release?.assets?.find(a=>a.state==="uploaded");
      const releaseUrl=release?.html_url || p.url || "https://github.com/RqJey/Minecraft-Mods/releases";
      return '<article class="project-row"><span class="project-index">'+String(i+1).padStart(2,"0")+'</span><div><div class="project-title">'+esc(p.name)+'</div><div class="project-meta"><span>'+esc(p.category||"Проект")+'</span><span>'+esc(version)+'</span>'+(p.pinned?'<span>ВЫБРАНО</span>':'')+'</div></div><p class="project-description">'+esc(p.description)+'</p><div class="project-actions"><a class="primary" href="'+esc(download?.browser_download_url||releaseUrl)+'" target="_blank" rel="noreferrer">'+(download?"Скачать":"Открыть")+' ↗</a><a href="'+esc(releaseUrl)+'" target="_blank" rel="noreferrer">Подробнее</a></div></article>';
    }).join("") : '<div class="empty-row">Ничего не нашлось. Попробуй изменить запрос или фильтр.</div>';
  }
  function renderNews() {
    const items=(content.news||[]).slice(0,4);
    $("#newsList").innerHTML=items.length?items.map(n=>'<article class="news-row"><time class="news-date">'+esc(n.date||"")+'</time><div><div class="news-title">'+esc(n.title)+'</div><p class="news-body">'+esc(String(n.body||"").replace(/\*\*/g,""))+'</p></div></article>').join(""):'<p class="muted">Пока без новостей. Скоро здесь что-нибудь появится.</p>';
  }
  async function init() {
    $("#year").textContent=new Date().getFullYear();
    const menu=$(".menu-toggle"), nav=$(".main-nav");
    menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));});
    nav.addEventListener("click",e=>{if(e.target.closest("a")){nav.classList.remove("open");menu.setAttribute("aria-expanded","false");}});
    $("#filters").addEventListener("click",e=>{const btn=e.target.closest("[data-filter]");if(!btn)return;activeFilter=btn.dataset.filter;$("#filters").querySelectorAll(".filter").forEach(el=>el.classList.toggle("active",el===btn));renderProjects();});
    $("#projectSearch").addEventListener("input",e=>{query=e.target.value;renderProjects();});
    try {
      const response=await fetch(CONTENT_URL,{cache:"no-store"});
      if(!response.ok)throw new Error("content unavailable");
      content=await response.json();
      content.projects=Array.isArray(content.projects)?content.projects:[];
      content.news=Array.isArray(content.news)?content.news:[];
      content.projects.sort((a,b)=>Number(Boolean(b.pinned))-Number(Boolean(a.pinned)));
      renderFilters();renderNews();renderProjects();
    } catch(error) {
      $("#projectList").innerHTML='<div class="empty-row">Не удалось загрузить каталог. Обнови страницу чуть позже.</div>';
    }
    try {const response=await fetch(RELEASES_URL,{headers:{"Accept":"application/vnd.github+json"}});if(response.ok){releases=await response.json();renderProjects();}} catch(_) {}
  }
  document.addEventListener("DOMContentLoaded",init);
})();