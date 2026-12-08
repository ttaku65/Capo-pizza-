document.addEventListener("DOMContentLoaded", () => {
  const menu = {
    pizza: [
      ["Pizza 2","Sos pomidorowy, mozzarella fior di latte, grana padano, bazylia","37 zł"],
      ["Pizza 7","Sos pomidorowy, mozzarella fior di latte, spianata piccante, peperoncino","44 zł"],
      ["Pizza Marinara","Pomidor, czosnek, oregano, oliwa","—"]
    ],
    antipasti: [
      ["Bruschetta","Włoska przystawka z pomidorami i dodatkami sezonowymi","33 zł"],
      ["Carpaccio","Klasyczna włoska przystawka","48 zł"],
      ["Focaccia","Wypiek z oliwą i ziołami","20 zł"]
    ],
    pasta: [
      ["Spaghetti Carbonara","Klasyczne spaghetti w rzymskim stylu","39 zł"],
      ["Garganelli Amatriciana","Makaron, pomidor i guanciale w stylu amatriciana","39 zł"],
      ["Tagliatelle alla Bolognese","Makaron z sosem bolońskim","40 zł"]
    ]
  };
  const enMenu = {
    pizza: [
      ["Pizza 2","Tomato sauce, fior di latte mozzarella, grana padano, basil","37 zł"],
      ["Pizza 7","Tomato sauce, fior di latte mozzarella, spianata piccante, chilli","44 zł"],
      ["Pizza Marinara","Tomato, garlic, oregano, olive oil","—"]
    ],
    antipasti: [
      ["Bruschetta","Italian starter with tomatoes and seasonal ingredients","33 zł"],
      ["Carpaccio","A classic Italian starter","48 zł"],
      ["Focaccia","Italian flatbread with olive oil and herbs","20 zł"]
    ],
    pasta: [
      ["Spaghetti Carbonara","Classic Roman-style spaghetti","39 zł"],
      ["Garganelli Amatriciana","Pasta, tomato and guanciale, Amatriciana style","39 zł"],
      ["Tagliatelle alla Bolognese","Pasta with Bolognese sauce","40 zł"]
    ]
  };
  let language = "pl";
  const tabs = [...document.querySelectorAll(".tab")];
  const dishWrap = document.querySelector(".dishes");
  function render(category) {
    const source = language === "pl" ? menu : enMenu;
    dishWrap.innerHTML = source[category].map(([name, desc, price]) =>
      `<article class="dish"><div><h3>${name}</h3><p>${desc}</p></div><b>${price}</b></article>`
    ).join("");
    tabs.forEach(tab => {
      const active = tab.dataset.tab === category;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });
  }
  tabs.forEach(tab => tab.addEventListener("click", () => render(tab.dataset.tab)));

  const langButton = document.querySelector(".lang-switch");
  langButton.addEventListener("click", () => {
    language = language === "pl" ? "en" : "pl";
    document.documentElement.lang = language;
    langButton.textContent = language === "pl" ? "EN" : "PL";
    document.querySelectorAll("[data-pl][data-en]").forEach(el => {
      el.innerHTML = el.dataset[language];
    });
    render(document.querySelector(".tab.active")?.dataset.tab || "pizza");
  });

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false");
  }));
  const header = document.querySelector(".header");
  window.addEventListener("scroll", () => header.classList.toggle("scrolled", window.scrollY > 15), {passive:true});

  if (window.gsap && window.ScrollTrigger && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.to(".hero-bg", {scale:1.28, ease:"none", scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:1}});
    gsap.to(".hero-inner", {opacity:0,y:-35,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"70% top",scrub:1}});
    gsap.from(".intro-copy, .intro-image", {opacity:0,y:35,duration:1,stagger:.15,scrollTrigger:{trigger:".intro",start:"top 75%"}});
    gsap.from(".gallery-grid figure", {opacity:0,y:35,duration:.8,stagger:.12,scrollTrigger:{trigger:".gallery-grid",start:"top 78%"}});
  }
});
