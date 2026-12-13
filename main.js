const translations = {
  en: {
    hero_title: "An Indie Game Studio",
    hero_subtitle: "Focused on immersive and polished experiences.<br>Creators of BLINDED",
    meet_team: "Meet the team",
    role_ceo: "CEO & Game Director",
    role_composer: "Music Composer",
    role_qa_lead: "QA Lead",
    role_dir_assistant: "Director Assistant",
    role_qa: "QA",
    our_games: "Our Games",
    blinded_desc: "BLINDED is a psychological horror game based on stealth,<br>but blindfolded.",
    under_the_hood: "Under The Hood",
    minimal_subtitle: "Our graphics engine, MinimalEngine",
    minimal_desc: "Minimal Engine is our 2D game engine, written in C# on top of the MonoGame framework, with cross-platform support",
    minimal_warning: "<small>MinimalEngine is a private, closed-source tool belonging to Living Machine Interactive. It is not distributed or sold to the public; any copy offered externally is illegitimate.</small>",
    contact_prompt: "Have any questions? Contact us!",
    send_email: "Send an email",
    terms: "Terms & Conditions",
    copyright: "© 2026 Living Machine Interactive. All rights reserved."
  },
  es: {
    hero_title: "Un estudio de juegos indie",
    hero_subtitle: "Enfocados en experiencias inmersivas y pulidas.<br>Creadores de BLINDED",
    meet_team: "Conoce al equipo",
    role_ceo: "CEO y director de juego",
    role_composer: "Compositor musical",
    role_qa_lead: "Líder de QA",
    role_dir_assistant: "Asistente de dirección",
    role_qa: "QA",
    our_games: "Nuestros juegos",
    blinded_desc: "BLINDED es un juego de terror psicológico basado en el sigilo,<br>pero con los ojos vendados.",
    under_the_hood: "Bajo el capó",
    minimal_subtitle: "Nuestro motor gráfico, MinimalEngine",
    minimal_desc: "Minimal Engine es nuestro motor de juegos 2D, escrito en C# sobre el framework MonoGame, con soporte multiplataforma",
    minimal_warning: "<small>MinimalEngine es una herramienta privada y de código cerrado propiedad de Living Machine Interactive. No se distribuye ni se vende al público; cualquier copia ofrecida externamente es ilegítima.</small>",
    contact_prompt: "¿Tienes alguna pregunta? ¡Contáctanos!",
    send_email: "Enviar un correo",
    terms: "Términos y condiciones",
    copyright: "© 2026 Living Machine Interactive. Todos los derechos reservados."
  }
};

const languageSelector = document.querySelector("#language-chooser");
const eulaLink = document.querySelector("#eula-link");

function setLanguage(language) {
  const dict = translations[language] || translations.en;
  document.documentElement.lang = language;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (dict[key]) {
      element.innerHTML = dict[key];
    }
  });

  // Cambia también el enlace de términos si tienes versión en español
  if (eulaLink) {
    eulaLink.href = language === "es" ? "EULA-es.html" : "EULA-en.html";
  }
}

languageSelector.addEventListener("change", (event) => {
  setLanguage(event.target.value);
});
