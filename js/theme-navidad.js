/* Tema adicional: Navidad 🎄
 * ------------------------------------------------------------
 * Plantilla navideña construida a partir del caso «Murdoku del
 * domingo»: Noel, Blanca, Rodolfo y Estrella encabezan la lista
 * de invitados, con Turrón, el gato de la casa, también en el
 * reparto. Como el resto de temas adicionales, es puro contenido:
 * el motor genera el tablero y las pistas, y garantiza una única
 * solución sea cual sea la dificultad.
 */
(function (root) {
  "use strict";
  const M = root.Murdoku;
  if (!M || !Array.isArray(M.THEMES)) return;

  function F(id, label, icon, occupiable) {
    return { id, label, icon, occupiable: !!occupiable };
  }

  const theme = {
    id: "navidad",
    name: "Navidad 🎄",
    tagline: "Nochebuena, un árbol enorme... y alguien que no llegó a los postres.",
    intro: "La cena de Nochebuena reunió a Noel, Blanca, Rodolfo, Estrella y al resto de invitados, sin olvidar a Turrón, el gato de la casa. Antes de abrir los regalos, alguien apareció sin vida. Coloca a cada invitado en la escena para descubrir quién compartía habitación con la víctima.",
    rooms: [
      "Salón del Árbol",
      "Comedor de Nochebuena",
      "Cocina",
      "Recibidor",
      "Cuarto de los Regalos",
      "Despensa",
      "Terraza Nevada",
      "Porche",
    ],
    furniture: [
      // ── OBJETOS OCUPABLES ──────────────────────────────────────────────
      F("sofa_chimenea", "sofá junto a la chimenea", "🛋️", true),
      F("sillon_noel", "sillón de Papá Noel", "🪑", true),
      F("trineo", "trineo", "🛷", true),
      F("alfombra_navidad", "alfombra navideña", "🟥", true),

      // ── OBJETOS NO OCUPABLES ───────────────────────────────────────────
      F("arbol_navidad", "árbol de Navidad", "🎄", false),
      F("chimenea", "chimenea", "🔥", false),
      F("regalo", "regalo envuelto", "🎁", false),
      F("calcetin", "calcetín navideño", "🧦", false),
      F("corona_navidad", "corona navideña", "🎀", false),
      F("estrella_arbol", "estrella del árbol", "⭐", false),
      F("muneco_nieve", "muñeco de nieve", "⛄", false),
      F("belen", "belén", "🏠", false),
      F("vela_navidad", "vela navideña", "🕯️", false),
      F("campana_navidad", "campana navideña", "🔔", false),
    ],
    names: [
      ["Noel", "m"], ["Blanca", "f"], ["Rodolfo", "m"], ["Estrella", "f"],
      ["Nicolás", "m"], ["Clara", "f"], ["Gaspar", "m"], ["Melchor", "m"],
      ["Baltasar", "m"], ["Aurora", "f"], ["Gabriel", "m"], ["Belén", "f"],
      ["Gloria", "f"], ["Turrón", "m"],
    ],
  };

  if (!M.THEMES.some((t) => t.id === theme.id)) {
    M.THEMES.push(theme);
    M.THEME_BY_ID = M.THEME_BY_ID || {};
    M.THEME_BY_ID[theme.id] = theme;
  }
})(window);
