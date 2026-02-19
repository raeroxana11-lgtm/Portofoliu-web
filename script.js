const translations = {
    ro: {
        heroTitle: "Web Design Modern",
        heroText: "Creez site-uri moderne pentru afaceri",
        heroBtn: "Vezi Șabloane",

        templatesTitle: "Șabloane Disponibile",

        card1Title: "Restaurant Carpe Diem",
        card1Text: "Model modern pentru restaurante.",
        card1Btn: "Vezi Model",

        card2Title: "Magazin Online",
        card2Text: "Model pentru magazine de vânzări.",
        card2Btn: "Vezi Model",

        card3Title: "Service Auto",
        card3Text: "Perfect pentru promovare servicii.",
        card3Btn: "Vezi Model"
    },

    en: {
        heroTitle: "Modern Web Design",
        heroText: "I create modern websites for businesses",
        heroBtn: "View Templates",

        templatesTitle: "Available Templates",

        card1Title: "Carpe Diem Restaurant",
        card1Text: "Modern template for restaurants.",
        card1Btn: "View Template",

        card2Title: "Online Store",
        card2Text: "Template for online shopping websites.",
        card2Btn: "View Template",

        card3Title: "Auto Service",
        card3Text: "Perfect for promoting services.",
        card3Btn: "View Template"
    },

    es: {
        heroTitle: "Diseño Web Moderno",
        heroText: "Creo sitios web modernos para negocios",
        heroBtn: "Ver Plantillas",

        templatesTitle: "Plantillas Disponibles",

        card1Title: "Restaurante Carpe Diem",
        card1Text: "Plantilla moderna para restaurantes.",
        card1Btn: "Ver Plantilla",

        card2Title: "Tienda Online",
        card2Text: "Plantilla para tiendas de ventas.",
        card2Btn: "Ver Plantilla",

        card3Title: "Servicio Auto",
        card3Text: "Perfecto para promocionar servicios.",
        card3Btn: "Ver Plantilla"
    }
};

function setLanguage(lang) {
    localStorage.setItem("siteLanguage", lang);

    const t = translations[lang];

    if (!t) return;

    if (document.getElementById("hero-title"))
        document.getElementById("hero-title").innerText = t.heroTitle;

    if (document.getElementById("hero-text"))
        document.getElementById("hero-text").innerText = t.heroText;

    if (document.getElementById("hero-btn"))
        document.getElementById("hero-btn").innerText = t.heroBtn;

    if (document.getElementById("templates-title"))
        document.getElementById("templates-title").innerText = t.templatesTitle;

    if (document.getElementById("card1-title"))
        document.getElementById("card1-title").innerText = t.card1Title;

    if (document.getElementById("card1-text"))
        document.getElementById("card1-text").innerText = t.card1Text;

    if (document.getElementById("card1-btn"))
        document.getElementById("card1-btn").innerText = t.card1Btn;

    if (document.getElementById("card2-title"))
        document.getElementById("card2-title").innerText = t.card2Title;

    if (document.getElementById("card2-text"))
        document.getElementById("card2-text").innerText = t.card2Text;

    if (document.getElementById("card2-btn"))
        document.getElementById("card2-btn").innerText = t.card2Btn;

    if (document.getElementById("card3-title"))
        document.getElementById("card3-title").innerText = t.card3Title;

    if (document.getElementById("card3-text"))
        document.getElementById("card3-text").innerText = t.card3Text;

    if (document.getElementById("card3-btn"))
        document.getElementById("card3-btn").innerText = t.card3Btn;
}

window.onload = function () {
    const savedLang = localStorage.getItem("siteLanguage") || "ro";
    setLanguage(savedLang);
};
