
(function(){
  const body=document.body;
  const saved=localStorage.getItem("siteLang") || "en";
  function setLang(lang){
    body.classList.remove("lang-en","lang-zh");
    body.classList.add(lang==="zh"?"lang-zh":"lang-en");
    localStorage.setItem("siteLang",lang);
    document.querySelectorAll("[data-lang]").forEach(btn=>btn.classList.toggle("active",btn.dataset.lang===lang));
  }
  document.querySelectorAll("[data-lang]").forEach(btn=>btn.addEventListener("click",()=>setLang(btn.dataset.lang)));
  setLang(saved);
  const obs=new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add("visible"); obs.unobserve(e.target); }});
  },{threshold:.12});
  document.querySelectorAll(".fade-up").forEach(el=>obs.observe(el));
})();
