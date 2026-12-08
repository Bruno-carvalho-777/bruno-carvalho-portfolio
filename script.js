/* AUR Web Studio — accessible i18n, mobile navigation & client brief */
(() => {
  "use strict";
  const translations = {
    pt: {
      viewerLabel:"PROJETOS SELECIONADOS",viewerConcept:"CONCEITO INTERATIVO",route1:"Sua ideia",route2:"Um plano claro",route3:"Um site funcional",routeCta:"Monte o resumo do seu projeto",
      cap_salon:"Galeria e reservas",cap_clinic:"Busca de especialidades",cap_garage:"Simulação de orçamento",cap_acai:"Montador de pedidos",cap_pizza:"13 sabores · Entrega · Carrinho",cap_restaurant:"16 produtos · Cardápio · Reservas",
      pizzaCategory:"PIZZARIA ARTESANAL",pizzaDesc:"Monte sua pizza, escolha bebidas e combos e simule um pedido com entrega.",restaurantCategory:"RESTAURANTE",restaurantDesc:"Cardápio digital com 16 produtos, filtros, pedidos e simulação de reservas.",
      skip:"Ir para o conteúdo",
      navWork:"Projetos", navServices:"Serviços", navProcess:"Processo",navAbout:"Sobre",navContact:"Começar um projeto ↗",
      heroEyebrow:"DESIGN E DESENVOLVIMENTO INDEPENDENTE", heroTitle1:"Uma primeira",heroTitle2:"impressão marcante.",heroTitle3:"Um site melhor.",
      heroLead:"Crio sites com identidade para pequenos negócios — claros em qualquer tela, fáceis de navegar e pensados para ajudar as pessoas a dar o próximo passo.",
      seeProjects:"Explorar os projetos",discussProject:"Conversar sobre um projeto",heroDemos:"DEMOS REAIS PARA EXPLORAR",heroLanguages:"IDIOMAS · EN / ES / PT",
      heroVisualLabel:"Pensado para negócios reais, apresentado com projetos conceituais transparentes.",
      ribbon1:"DESIGN COM PROPÓSITO",ribbon2:"RESPONSIVO DESDE O INÍCIO",ribbon3:"FEITO PARA PESSOAS",ribbon4:"TRABALHO CRIATIVO INDEPENDENTE",
      workEyebrow:"01 / PROJETOS SELECIONADOS",workSideNote:"ABRA CADA SITE PARA EXPLORAR",workTitle1:"Seis projetos.",workTitle2:"Seis universos distintos.",
      workIntro:"Não são apenas imagens bonitas. São conceitos de sites funcionais que mostram diferentes negócios, públicos e formas de criar uma primeira impressão.",
      salonCategory:"BELEZA E ESTILO DE VIDA",salonDesc:"Uma experiência expressiva de salão de beleza, com visual elegante e um caminho claro até a reserva.",
      clinicCategory:"SAÚDE E BEM-ESTAR",clinicDesc:"Um site de clínica acolhedor, com informações claras, identidade segura e navegação simples.",
      garageCategory:"SERVIÇOS AUTOMOTIVOS",garageDesc:"Uma experiência de oficina com presença forte que simplifica os serviços e conduz ao próximo passo.",
      acaiCategory:"ALIMENTAÇÃO E VAREJO",acaiDesc:"Um conceito divertido de alimentação que une apresentação envolvente e montagem interativa de pedidos.",
      viewDemo:"Abrir demo interativa",demoDisclosure:"São projetos demonstrativos criados de forma independente, e não trabalhos encomendados por clientes. Cada prévia leva a um conceito funcional.",
      servicesEyebrow:"02 / COMO POSSO AJUDAR",servicesSide:"BOM DESIGN É DESIGN CLARO",servicesTitle1:"Menos ruído.",servicesTitle2:"Mais conexão.",
      servicesIntro:"Seja uma landing page focada ou um site completo para seu negócio, o objetivo é o mesmo: facilitar para que as pessoas entendam seu trabalho e entrem em contato.",
      service1Title:"Landing pages",service1Desc:"Uma página focada em uma oferta clara, com bom visual e um caminho simples para contato.",
      service2Title:"Sites empresariais",service2Desc:"Uma presença digital profissional com as páginas e informações que seus clientes realmente precisam.",
      service3Title:"Redesign de sites",service3Desc:"Melhore a estrutura, a aparência e a experiência no celular de um site desatualizado.",
      servicesFoot:"Experiência multilíngue · Implementação responsiva · Escopo definido",servicesCta:"Vamos conversar sobre o seu",
      processEyebrow:"03 / COMO FUNCIONA",processSide:"MENOS ACHISMO, MAIS INTENÇÃO",processTitle1:"Passos simples.",processTitle2:"Execução cuidadosa.",
      processIntro:"Uma forma direta de trabalhar, orientada pelas necessidades do seu negócio e pelo resultado que você procura.",
      step1Title:"Entender",step1Desc:"Alinhamos público, objetivos, conteúdo e escopo antes de tomar decisões.",
      step2Title:"Desenhar",step2Desc:"Definimos uma direção visual e uma estrutura de páginas adequadas à marca.",
      step3Title:"Construir",step3Desc:"Implementação responsiva, navegação real e interações práticas.",
      step4Title:"Revisar",step4Desc:"Conferimos detalhes, ajustamos o necessário e combinamos a entrega final.",
      briefEyebrow:"UM BOM PONTO DE PARTIDA",briefTitle1:"Não sabe bem",briefTitle2:"o que precisa?",briefLead:"Escolha o tipo de projeto que imagina. Vou preparar um resumo inicial que você pode usar ao conversarmos.",
      briefQuestion:"Qual opção combina com seu projeto?",choiceLanding:"Landing page",choiceBusiness:"Site empresarial",choiceRedesign:"Redesign",
      briefSummaryLabel:"SEU PONTO DE PARTIDA",copyBrief:"Copiar resumo do projeto",briefFiverr:"Continuar no Fiverr",
      aboutArtLabel:"INDEPENDENTE POR ESCOLHA",aboutEyebrow:"04 / QUEM ESTÁ POR TRÁS",aboutTitle1:"Estúdio pequeno.",aboutTitle2:"Atenção total.",
      aboutText:"Sou Bruno Carvalho. Crio sites e experiências digitais úteis para pequenos negócios e profissionais independentes. Me importo com a aparência, com a facilidade de uso e com a capacidade do site de ajudar as pessoas a avançar.",
      aboutText2:"Meu processo combina pesquisa, design, desenvolvimento e revisão cuidadosa — com escopo claro e comunicação transparente.",
      aboutLanguages:"Trabalho em inglês, espanhol e português",
      closingEyebrow:"VAMOS CRIAR ALGO ÚTIL",closingTitle1:"Seu próximo site",closingTitle2:"começa com uma conversa.",
      closingText:"Conte o que você quer construir e vamos encontrar uma abordagem adequada aos seus objetivos e ao escopo.",
      closingCta:"Conversar sobre seu projeto no Fiverr",
      footerNote:"Estúdio web independente · Projetos conceituais apresentados com transparência",backTop:"Voltar ao topo ↑"
    },
    es: {
      viewerLabel:"PROYECTOS SELECCIONADOS",viewerConcept:"CONCEPTO INTERACTIVO",route1:"Tu idea",route2:"Un plan claro",route3:"Una web funcional",routeCta:"Prepara el resumen de tu proyecto",
      cap_salon:"Galería y reservas",cap_clinic:"Selector de especialidades",cap_garage:"Simulación de presupuesto",cap_acai:"Configurador de pedidos",cap_pizza:"13 sabores · Entrega · Carrito",cap_restaurant:"16 productos · Carta · Reservas",
      pizzaCategory:"PIZZERIA ARTESANAL",pizzaDesc:"Personaliza tu pizza, elige bebidas y combos y simula un pedido a domicilio.",restaurantCategory:"RESTAURANTE",restaurantDesc:"Carta digital con 16 productos, filtros, pedidos y simulación de reservas.",
      skip:"Ir al contenido",
      navWork:"Proyectos",navServices:"Servicios",navProcess:"Proceso",navAbout:"Sobre mí",navContact:"Empezar un proyecto ↗",
      heroEyebrow:"DISEÑO Y DESARROLLO INDEPENDIENTE",heroTitle1:"Una mejor",heroTitle2:"primera impresión.",heroTitle3:"Una web más útil.",
      heroLead:"Diseño y desarrollo sitios web con personalidad para pequeños negocios: claros en cada pantalla, fáciles de navegar y pensados para que las personas den el siguiente paso.",
      seeProjects:"Explorar proyectos",discussProject:"Hablar de un proyecto",heroDemos:"DEMOS REALES PARA EXPLORAR",heroLanguages:"IDIOMAS · EN / ES / PT",
      heroVisualLabel:"Hechos para negocios reales y presentados mediante conceptos transparentes.",
      ribbon1:"DISEÑO CON PROPÓSITO",ribbon2:"RESPONSIVE DESDE EL INICIO",ribbon3:"HECHO PARA PERSONAS",ribbon4:"TRABAJO CREATIVO INDEPENDIENTE",
      workEyebrow:"01 / CONCEPTOS SELECCIONADOS",workSideNote:"ABRE CADA SITIO PARA EXPLORAR",workTitle1:"Seis proyectos.",workTitle2:"Seis mundos distintos.",
      workIntro:"No son solo imágenes bonitas. Son conceptos web funcionales creados para explorar distintos negocios, audiencias y maneras de causar una buena primera impresión.",
      salonCategory:"BELLEZA Y ESTILO DE VIDA",salonDesc:"Una experiencia expresiva para un salón de belleza, con estética elegante y un camino claro hacia la reserva.",
      clinicCategory:"SALUD Y BIENESTAR",clinicDesc:"Una web de clínica acogedora, con información clara, un diseño que transmite confianza y navegación sencilla.",
      garageCategory:"SERVICIOS AUTOMOTRICES",garageDesc:"Una experiencia de taller con carácter que simplifica los servicios y conduce al siguiente paso.",
      acaiCategory:"COMIDA Y COMERCIO",acaiDesc:"Un concepto gastronómico divertido que une narrativa enérgica y configuración interactiva de pedidos.",
      viewDemo:"Abrir demo interactiva",demoDisclosure:"Son proyectos de demostración creados de forma independiente, no encargos de clientes. Cada vista previa lleva a un concepto funcional.",
      servicesEyebrow:"02 / CÓMO PUEDO AYUDAR",servicesSide:"EL BUEN DISEÑO ES CLARO",servicesTitle1:"Menos ruido.",servicesTitle2:"Más conexión.",
      servicesIntro:"Ya sea una landing page enfocada o una web completa, el objetivo es el mismo: ayudar a las personas a comprender tu negocio y dar el siguiente paso.",
      service1Title:"Landing pages",service1Desc:"Una página enfocada en una oferta clara, con buen diseño y un camino sencillo hacia el contacto.",
      service2Title:"Sitios empresariales",service2Desc:"Una presencia digital profesional con las páginas y la información que tus clientes necesitan.",
      service3Title:"Rediseño de sitios",service3Desc:"Mejora la estructura, el aspecto y la experiencia móvil de una web que quedó anticuada.",
      servicesFoot:"Experiencia multilingüe · Implementación responsive · Alcance definido",servicesCta:"Hablemos del tuyo",
      processEyebrow:"03 / EL PROCESO",processSide:"MENOS SUPOSICIONES, MÁS INTENCIÓN",processTitle1:"Pasos sencillos.",processTitle2:"Ejecución cuidadosa.",
      processIntro:"Una manera directa de trabajar, orientada a tu negocio y al resultado que necesitas.",
      step1Title:"Entender",step1Desc:"Aclaramos público, objetivos, contenido y alcance antes de decidir.",
      step2Title:"Diseñar",step2Desc:"Definimos una dirección visual y una estructura adecuadas a la marca.",
      step3Title:"Construir",step3Desc:"Implementación responsive, navegación real e interacciones prácticas.",
      step4Title:"Revisar",step4Desc:"Comprobamos los detalles, ajustamos lo necesario y acordamos la entrega final.",
      briefEyebrow:"UN BUEN PUNTO DE PARTIDA",briefTitle1:"¿Todavía no sabes",briefTitle2:"qué necesitas?",briefLead:"Elige el tipo de proyecto que tienes en mente. Prepararé un resumen inicial que puedes utilizar al hablar conmigo.",
      briefQuestion:"¿Qué se parece más a tu proyecto?",choiceLanding:"Landing page",choiceBusiness:"Web empresarial",choiceRedesign:"Rediseño",
      briefSummaryLabel:"TU PUNTO DE PARTIDA",copyBrief:"Copiar resumen del proyecto",briefFiverr:"Continuar en Fiverr",
      aboutArtLabel:"INDEPENDIENTE POR ELECCIÓN",aboutEyebrow:"04 / DETRÁS DEL TRABAJO",aboutTitle1:"Estudio pequeño.",aboutTitle2:"Atención total.",
      aboutText:"Soy Bruno Carvalho. Creo sitios web y experiencias digitales prácticas para pequeñas empresas y profesionales independientes. Me importa cómo se ve una web, cómo se usa y si ayuda a las personas a avanzar.",
      aboutText2:"Mi proceso combina investigación, diseño, desarrollo y revisión cuidadosa, con alcance claro y comunicación transparente.",
      aboutLanguages:"Trabajo en inglés, español y portugués",
      closingEyebrow:"HAGAMOS ALGO ÚTIL",closingTitle1:"Tu próximo sitio",closingTitle2:"comienza conversando.",
      closingText:"Cuéntame qué quieres construir y encontremos un enfoque que encaje con tus objetivos y el alcance.",
      closingCta:"Hablar de tu proyecto en Fiverr",
      footerNote:"Estudio web independiente · Conceptos presentados con transparencia",backTop:"Volver arriba ↑"
    }
  };
  const briefContent = {
    en: {
      landing:"A focused page that presents one service or offer and guides visitors toward a clear next step.",
      business:"A professional website with the essential pages, information and contact paths for your business.",
      redesign:"An improvement of an existing website's structure, visual clarity and experience on mobile.",
      copied:"Project brief copied. You can paste it into a Fiverr message.",
      failed:"Automatic copying was blocked. The full brief is selected below for you to copy.",
      outline:"Hello! I'm interested in a {type} for my business. Industry: [industry]. Main goal: [goal]. Content/pages available: [details]. Please let me know what you would recommend, the scope, timeline, and a quote."
    },
    pt: {
      pizzaCategory:"PIZZARIA ARTESANAL",pizzaDesc:"Monte sua pizza com sabores, tamanhos e adicionais, em um fluxo de pedido interativo.",restaurantCategory:"RESTAURANTE",restaurantDesc:"Cardapio digital, carrinho e simulacao de reservas em uma experiencia gastronomica.",
      landing:"Uma página focada que apresenta um serviço ou oferta e conduz o visitante a um próximo passo claro.",
      business:"Um site profissional com páginas essenciais, informações úteis e caminhos para entrar em contato.",
      redesign:"Melhoria da estrutura, da clareza visual e da experiência mobile de um site existente.",
      copied:"Resumo copiado. Você pode colá-lo em uma mensagem no Fiverr.",
      failed:"A cópia automática foi bloqueada. O texto completo está selecionado abaixo para você copiar.",
      outline:"Olá! Tenho interesse em {type} para meu negócio. Segmento: [segmento]. Principal objetivo: [objetivo]. Conteúdo/páginas disponíveis: [detalhes]. Gostaria de saber sua recomendação, escopo, prazo e orçamento."
    },
    es: {
      pizzaCategory:"PIZZERIA ARTESANAL",pizzaDesc:"Personaliza sabores, tamanos y extras en un flujo interactivo de pedidos.",restaurantCategory:"RESTAURANTE",restaurantDesc:"Carta digital, carrito y simulacion de reservas en una experiencia gastronomica.",
      landing:"Una página enfocada que presenta un servicio u oferta y conduce a un siguiente paso claro.",
      business:"Una web profesional con páginas esenciales, información útil y vías de contacto.",
      redesign:"Mejora de la estructura, claridad visual y experiencia móvil de una web existente.",
      copied:"Resumen copiado. Puedes pegarlo en un mensaje de Fiverr.",
      failed:"Se bloqueó la copia automática. El texto completo está seleccionado abajo para que lo copies.",
      outline:"¡Hola! Me interesa {type} para mi negocio. Sector: [sector]. Objetivo principal: [objetivo]. Contenido/páginas disponibles: [detalles]. Quisiera saber tu recomendación, alcance, plazo y presupuesto."
    }
  };
  const originalEnglish = {};
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (!(key in originalEnglish)) originalEnglish[key] = el.textContent;
  });
  let activeLang = "en";
  let activeBrief = "landing";
  const safeStorage = {
    get(key){try{return localStorage.getItem(key)}catch{return null}},
    set(key,value){try{localStorage.setItem(key,value)}catch{}}
  };
  function briefLabel(type) {
    const map = {landing:"choiceLanding",business:"choiceBusiness",redesign:"choiceRedesign"};
    return activeLang === "en" ? originalEnglish[map[type]] : translations[activeLang][map[type]];
  }
  function updateBrief() {
    const description = document.getElementById("brief-description");
    if (description) description.textContent = briefContent[activeLang][activeBrief];
    document.querySelectorAll("[data-brief]").forEach(btn => {
      const selected = btn.dataset.brief === activeBrief;
      btn.classList.toggle("is-selected",selected);
      btn.setAttribute("aria-pressed",String(selected));
    });
    const status = document.getElementById("copy-status");
    if (status) status.textContent = "";
    const manual = document.getElementById("manual-brief");
    if (manual) {manual.hidden = true; manual.value = "";}
  }
  function setLanguage(lang) {
    if (!["en","es","pt"].includes(lang)) lang = "en";
    activeLang = lang;
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      const value = lang === "en" ? originalEnglish[key] : translations[lang][key];
      if (typeof value === "string") el.textContent = value;
    });
    document.querySelectorAll("[data-lang]").forEach(btn => {
      const selected = btn.dataset.lang === lang;
      btn.setAttribute("aria-pressed",String(selected));
      btn.classList.toggle("is-active",selected);
    });
    const titles={en:"Bruno Carvalho — Independent Web Studio",pt:"Bruno Carvalho — Estúdio Web Independente",es:"Bruno Carvalho — Estudio Web Independiente"};
    document.title = titles[lang];
    const viewerLabels={en:["Previous project","Next project","Select project","Interactive project showcase"],pt:["Projeto anterior","Próximo projeto","Selecionar projeto","Vitrine interativa de projetos"],es:["Proyecto anterior","Siguiente proyecto","Seleccionar proyecto","Galería interactiva de proyectos"]};
    [document.getElementById("viewer-prev"),document.getElementById("viewer-next"),document.querySelector(".viewer-thumbs"),document.querySelector(".studio-viewer")].forEach((el,i)=>{if(el)el.setAttribute("aria-label",viewerLabels[lang][i]);});
    safeStorage.set("aurPortfolioLang",lang);
    updateBrief();
  }
  const browserLang = (navigator.language || "en").toLowerCase();
  const initialLang = safeStorage.get("aurPortfolioLang") ||
    (browserLang.startsWith("pt")?"pt":browserLang.startsWith("es")?"es":"en");
  document.querySelectorAll("[data-lang]").forEach(btn => btn.addEventListener("click",() => setLanguage(btn.dataset.lang)));
  document.querySelectorAll("[data-brief]").forEach(btn => btn.addEventListener("click",() => {
    activeBrief = btn.dataset.brief; updateBrief();
  }));
  const menuButton = document.querySelector(".menu-toggle");
  const menu = document.getElementById("primary-nav");
  function closeMenu() {
    menu.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded","false");
    menuButton.setAttribute("aria-label", activeLang === "pt" ? "Abrir navegação" : activeLang === "es" ? "Abrir navegación" : "Open navigation");
  }
  menuButton.addEventListener("click",() => {
    const next = menuButton.getAttribute("aria-expanded") !== "true";
    menu.classList.toggle("is-open",next);
    menuButton.setAttribute("aria-expanded",String(next));
    menuButton.setAttribute("aria-label",next?(activeLang==="pt"?"Fechar navegação":activeLang==="es"?"Cerrar navegación":"Close navigation"):(activeLang==="pt"?"Abrir navegação":activeLang==="es"?"Abrir navegación":"Open navigation"));
  });
  menu.querySelectorAll("a").forEach(link => link.addEventListener("click",closeMenu));
  document.addEventListener("keydown",event => {
    if (event.key === "Escape" && menu.classList.contains("is-open")) {
      closeMenu();menuButton.focus();
    }
  });
  window.matchMedia("(min-width: 941px)").addEventListener("change",event => {if(event.matches)closeMenu()});

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {await navigator.clipboard.writeText(text);return true;} catch {}
    }
    const area=document.createElement("textarea");
    area.value=text;area.setAttribute("readonly","");area.style.position="fixed";area.style.left="-9999px";
    document.body.appendChild(area);area.select();
    let ok=false;
    try{ok=document.execCommand("copy");}catch{}
    area.remove();return ok;
  }
  document.getElementById("copy-brief").addEventListener("click",async () => {
    const message=briefContent[activeLang].outline.replace("{type}",briefLabel(activeBrief).toLowerCase());
    const ok=await copyText(message);
    document.getElementById("copy-status").textContent=ok?briefContent[activeLang].copied:briefContent[activeLang].failed;
    const manual = document.getElementById("manual-brief");
    manual.hidden = ok;
    manual.value = ok ? "" : message;
    if (!ok) {manual.focus(); manual.select();}
  });
  setLanguage(initialLang);
})();
/* Manual, accessible project showcase; no autoplay. */
(()=>{const buttons=[...document.querySelectorAll('[data-showcase]')],image=document.getElementById('viewer-image'),link=document.getElementById('viewer-link'),name=document.getElementById('viewer-name'),count=document.getElementById('viewer-count');if(!buttons.length)return;const projects=[["NOVA Salud","clinica"],["FORNO 48","pizza"],["BRASA","restaurante"],["Luna Atelier","salon"],["Torque Lab","oficina"],["ROXO","acai"]];let active=0;function select(i){active=(i+projects.length)%projects.length;const [title,dir]=projects[active];image.src='assets/project-'+dir+'.webp';image.alt=title+' website concept';link.href='demos/'+dir+'/index.html';name.textContent=title;count.textContent=String(active+1).padStart(2,'0')+' / 06';buttons.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===active)));if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&image.animate)image.animate([{opacity:.72,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:230,easing:'ease-out'});}buttons.forEach((b,i)=>b.addEventListener('click',()=>select(i)));document.getElementById('viewer-prev').addEventListener('click',()=>select(active-1));document.getElementById('viewer-next').addEventListener('click',()=>select(active+1));})();
