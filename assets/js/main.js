
const $ = (s)=>document.querySelector(s);
const $$ = (s)=>Array.from(document.querySelectorAll(s));

function setLang(lang){
  document.documentElement.dataset.lang = lang;
  localStorage.setItem("mec_lang", lang);
  $$(".lang-btn").forEach(b=>{
    b.style.opacity = (b.dataset.lang===lang) ? "1" : ".6";
    b.style.borderColor = (b.dataset.lang===lang) ? "rgba(181,163,122,.55)" : "rgba(255,255,255,.14)";
  });
  $$(".i18n").forEach(el=>{
    const t = el.getAttribute("data-"+lang);
    if(t) el.innerHTML = t;
  });
}

document.addEventListener("click", (e)=>{
  const a = e.target.closest("a[href^='#']");
  if(a){
    const id = a.getAttribute("href");
    const el = document.querySelector(id);
    if(el){
      e.preventDefault();
      el.scrollIntoView({behavior:"smooth", block:"start"});
    }
  }
  const btn = e.target.closest(".lang-btn");
  if(btn) setLang(btn.dataset.lang);
});

setLang(localStorage.getItem("mec_lang") || "en");
