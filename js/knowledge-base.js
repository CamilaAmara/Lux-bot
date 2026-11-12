/**
 * knowledge-base.js — Base de Conocimiento de Lux-Bot
 * =====================================================
 * Fuente original: LoL_Guia_Completa_v3.pdf / LoL_Guia_Completa_v3.txt
 * Contenido completo:
 *   - Lista de 169 campeones con clases
 *   - Guia de roles: Top, Mid, ADC, Support, Jungla
 *   - Guia de gameplay completa
 *   - 50 fichas completas: lore, habilidades, build, counters
 *   - Tier lists por modo de juego
 *
 * api.js inyecta la ficha del campeon mencionado al prompt
 * para que el modelo responda con informacion precisa del documento.
 */

const KNOWLEDGE_BASE = {

  meta: {
    fuente: 'LoL_Guia_Completa_v3.txt',
    fichasCompletas: 50,
    totalCampeones: 169,
  },

  // ============================================================
  // PARTE I — LISTA COMPLETA: 169 CAMPEONES Y SUS CLASES
  // ============================================================
  listaCampeones: "PARTE I — LISTA COMPLETA: 169 CAMPEONES Y\n SUS CLASES\n Fuente: _All_Champion_Classes.pdf oficial\n\n Descripción de Clases:\n Juggernaut: Luchadores melee lentos, difíciles de matar y con alto daño sostenido. Ej: Darius, Garen\n Diver: Bruisers que se lanzan al backline enemigo. Mezcla de daño y movilidad. Ej: Lee Sin, Irelia\n Skirmisher: Duelistas de 1v1. Alta movilidad y daño en combate corto. Ej: Yasuo, Fiora, Jax\n Assassin: Altísimo daño burst instantáneo. Matan carries en segundos pero son frágiles. Ej: Zed, Akali\n Burst Mage: Magos con combo instantáneo de daño masivo. Ej: Lux, Annie, Syndra, Orianna\n Battlemage: Magos con daño sostenido en zona. Ej: Ryze, Viktor, Malzahar, Cassiopeia\n Artillery: Daño de larguísimo alcance. Ej: Jayce, Hwei, Ziggs, Xerath, Varus\n Marksman: Tiradores de largo alcance. Frágiles pero máximo DPS en late. Ej: Jinx, Caitlyn, Ashe\n Vanguard: Tanques de engage que inician peleas. Ej: Malphite, Amumu, Nautilus, Leona\n Warden: Tanques defensivos que protegen aliados. Ej: Braum, Poppy, Shen, Taric\n Enchanter: Supports curativos/escudo que potencian aliados. Ej: Lulu, Soraka, Janna, Nami\n Catcher: Supports que crean picks con CC largo. Ej: Thresh, Blitzcrank, Morgana, Bard\n Specialist: Campeones únicos con mecánicas especiales. Ej: Teemo, Singed, Gangplank, Zilean\n\n Lista completa:\n # Campeón Clase(s) Ficha\n 1 Aatrox Juggernaut ✓\n 2 Ahri Burst ✓\n 3 Akali Assassin ✓\n 4 Akshan Marksman, Assassin —\n 5 Alistar Vanguard —\n 6 Ambessa Diver, Skirmisher —\n 7 Amumu Vanguard ✓\n 8 Anivia Battlemage —\n 9 Annie Burst ✓\n 10 Aphelios Marksman —\n 11 Ashe Marksman ✓\n 12 Aurelion Sol Battlemage —\n 13 Aurora Burst, Assassin —\n 14 Azir Specialist —\n 15 Bard Catcher —\n 16 Bel'Veth Skirmisher —\n 17 Blitzcrank Catcher ✓\n 18 Brand Burst ✓\n 19 Braum Warden —\n 20 Briar Diver —\n 21 Caitlyn Marksman ✓\n 22 Camille Diver —\n 23 Cassiopeia Battlemage —\n 24 Cho'Gath Specialist —\n 25 Corki Marksman —\n 26 Darius Juggernaut ✓\n\nGuía Completa LoL — 50 Campeones Detallados + Guía de Roles Pág. 2\n\f 27 Diana Assassin, Diver —\n 28 Dr. Mundo Juggernaut —\n 29 Draven Marksman ✓\n 30 Ekko Assassin ✓\n 31 Elise Diver —\n 32 Evelynn Assassin —\n 33 Ezreal Marksman ✓\n 34 Fiddlesticks Specialist —\n 35 Fiora Skirmisher ✓\n 36 Fizz Assassin —\n 37 Galio Warden —\n 38 Gangplank Specialist —\n 39 Garen Juggernaut ✓\n 40 Gnar Specialist —\n 41 Gragas Vanguard —\n 42 Graves Specialist ✓\n 43 Gwen Skirmisher —\n 44 Hecarim Diver ✓\n 45 Heimerdinger Specialist —\n 46 Hwei Artillery —\n 47 Illaoi Juggernaut —\n 48 Irelia Diver ✓\n 49 Ivern Catcher —\n\n 50 Janna Enchanter ✓\n 51 Jarvan IV Diver —\n 52 Jax Skirmisher —\n 53 Jayce Artillery —\n 54 Jhin Marksman, Catcher ✓\n 55 Jinx Marksman ✓\n 56 K'Sante Warden, Skirmisher —\n 57 Kai'Sa Marksman ✓\n 58 Kalista Marksman —\n 59 Karma Burst, Enchanter —\n 60 Karthus Battlemage —\n 61 Kassadin Assassin —\n 62 Katarina Assassin ✓\n 63 Kayle Specialist —\n 64 Kayn Skirmisher —\n 65 Kennen Specialist —\n 66 Kha'Zix Assassin ✓\n 67 Kindred Marksman —\n 68 Kled Skirmisher —\n 69 Kog'Maw Marksman —\n 70 LeBlanc Burst ✓\n 71 Lee Sin Diver ✓\n 72 Leona Vanguard ✓\n 73 Lillia Skirmisher —\n 74 Lissandra Burst —\n\nGuía Completa LoL — 50 Campeones Detallados + Guía de Roles Pág. 3\n\f 75 Lucian Marksman ✓\n 76 Lulu Enchanter ✓\n 77 Lux Burst, Artillery ✓\n 78 Malphite Vanguard ✓\n 79 Malzahar Battlemage —\n 80 Maokai Vanguard —\n 81 Master Yi Skirmisher ✓\n 82 Mel Artillery —\n 83 Milio Enchanter —\n 84 Miss Fortune Marksman ✓\n 85 Mordekaiser Juggernaut —\n 86 Morgana Catcher ✓\n 87 Naafiri Assassin —\n 88 Nami Enchanter ✓\n 89 Nasus Juggernaut ✓\n 90 Nautilus Vanguard ✓\n 91 Neeko Burst, Catcher —\n 92 Nidalee Specialist —\n 93 Nilah Skirmisher —\n 94 Nocturne Assassin —\n 95 Nunu & Willump Vanguard —\n 96 Olaf Diver —\n 97 Orianna Burst ✓\n 98 Ornn Vanguard —\n 99 Pantheon Diver —\n\n 10 Poppy Warden —\n 0\n 10 Pyke Assassin, Catcher —\n 1\n 10 Qiyana Assassin —\n 2\n 10 Quinn Specialist —\n 3\n 10 Rakan Catcher —\n 4\n 10 Rammus Vanguard —\n 5\n 10 Rek'Sai Diver —\n 6\n 10 Rell Vanguard —\n 7\n 10 Renata Glasc Enchanter —\n 8\n 10 Renekton Diver ✓\n 9\n 11 Rengar Assassin, Diver —\n 0\n 11 Riven Skirmisher —\n 1\n 11 Rumble Battlemage —\n 2\n\nGuía Completa LoL — 50 Campeones Detallados + Guía de Roles Pág. 4\n\f 11 Ryze Battlemage ✓\n 3\n 11 Samira Marksman —\n 4\n 11 Sejuani Vanguard —\n 5\n 11 Senna Marksman, Enchanter —\n 6\n 11 Seraphine Burst, Enchanter —\n 7\n 11 Sett Juggernaut —\n 8\n 11 Shaco Assassin —\n 9\n 12 Shen Warden —\n 0\n 12 Shyvana Juggernaut —\n 1\n 12 Singed Specialist ✓\n 2\n 12 Sion Vanguard —\n 3\n 12 Sivir Marksman —\n 4\n 12 Skarner Vanguard —\n 5\n 12 Smolder Marksman —\n 6\n 12 Sona Enchanter —\n 7\n 12 Soraka Enchanter ✓\n 8\n 12 Swain Battlemage —\n 9\n 13 Sylas Burst, Skirmisher —\n 0\n 13 Syndra Burst ✓\n 1\n 13 Tahm Kench Warden —\n 2\n 13 Taliyah Battlemage —\n 3\n 13 Talon Assassin —\n 4\n 13 Taric Enchanter, Warden —\n 5\n 13 Teemo Specialist —\n 6\n 13 Thresh Catcher ✓\n 7\n 13 Tristana Marksman —\n 8\n 13 Trundle Juggernaut —\n 9\n\nGuía Completa LoL — 50 Campeones Detallados + Guía de Roles Pág. 5\n\f 14 Tryndamere Skirmisher —\n 0\n 14 Twisted Fate Burst —\n 1\n 14 Twitch Marksman ✓\n 2\n 14 Udyr Juggernaut —\n 3\n 14 Urgot Juggernaut —\n 4\n 14 Varus Marksman, Artillery —\n 5\n 14 Vayne Marksman —\n 6\n 14 Veigar Burst ✓\n 7\n 14 Vel'Koz Artillery —\n 8\n 14 Vex Burst —\n 9\n\n 15 Vi Diver ✓\n 0\n 15 Viego Skirmisher —\n 1\n 15 Viktor Battlemage —\n 2\n 15 Vladimir Battlemage —\n 3\n 15 Volibear Juggernaut —\n 4\n 15 Warwick Diver ✓\n 5\n 15 Wukong Diver —\n 6\n 15 Xayah Marksman —\n 7\n 15 Xerath Artillery —\n 8\n 15 Xin Zhao Diver —\n 9\n 16 Yasuo Skirmisher ✓\n 0\n 16 Yone Assassin, Skirmisher —\n 1\n 16 Yorick Juggernaut —\n 2\n 16 Yuumi Enchanter —\n 3\n 16 Zac Vanguard —\n 4\n 16 Zed Assassin ✓\n 5\n 16 Zeri Marksman —\n 6\n\nGuía Completa LoL — 50 Campeones Detallados + Guía de Roles Pág. 6\n\f 16 Ziggs Artillery —\n 7\n 16 Zilean Specialist —\n 8\n 16 Zoe Burst —\n 9\n 17 Zyra Catcher —\n 0\n ✓ = Ficha completa incluida en Parte IV | Total con ficha: 50 campeones",

  // ============================================================
  // PARTE II — GUIA DE ROLES
  // ============================================================
  guiaRoles: "PARTE II — GUÍA DE ROLES\n Basado en la guía de Ossandon — adaptada y expandida.\n\n TOP LANE ■\nDescripción Línea superior del mapa, generalmente en solitario. Se necesita un campeón que aguante daño y al mismo tiempo\n golpee fuerte — tanques bruisers. Lo principal: farmear con last hit (matar minions con el golpe de gracia), destruir\n al rival y su torre. Después, ayuda al equipo con rotaciones o continúa pusheando. Compra al menos 1-2 Wards\n para evitar gankeos.\n\nTeamfight Eres el tanque — siempre al frente para proteger a los carries. Absorbe daño y trata de que el equipo contrario te\n haga focus a ti.\n\nEjemplos Darius, Garen, Irelia, Malphite, K'Sante, Renekton, Nasus, Jax\n\n ■ Tips del rol:\n • Compra Wards en los arbustos del río para evitar gankeos del jungla.\n • Si la línea está muy pusheada, el jungla enemigo vendrá — juega defensivo.\n • Después de romper la torre, rota a Mid o continúa split-pushing.\n\n MID LANE ■\nDescripción Línea central — la más importante del mapa. Generalmente magos (AP) aunque hay excepciones AD. Farmea,\n derrota a tu rival y destruye su torre. Una vez libre, rota a Top o Bot para ayudar. El Mid tiene mayor presencia\n global del mapa — las rotaciones son parte esencial del rol.\n\nTeamfight Inflige el mayor daño mágico posible. Mantenerse a distancia es crucial — eres un carry frágil. Busca el ángulo\n correcto para entrar sin morir.\n\nEjemplos Ahri, Lux, Orianna, Yasuo, Zed, LeBlanc, Syndra, Katarina\n\n ■ Tips del rol:\n • Pon Wards en los arbustos laterales de Mid para ver al jungla.\n • Al pushear la oleada, rota rápidamente para crear ventaja global.\n • Aprende los matchups — algunos son duelos, otros son juego de rotaciones.\n\n ADC (BOT LANE) ■\nDescripción Ocupa el carril inferior junto al Support. Su misión: farmear todo lo posible y acumular daño. En early no es\n necesario comprar Wards — eso es trabajo del support — aunque si tienes oro de sobra, compra alguno. El ADC\n es el carry principal de daño físico en late game.\n\nTeamfight Inflige el máximo daño físico sostenido. Siempre detrás de tu frontline. Atacar al objetivo más cercano y seguro.\n DEBES sobrevivir para ganar teamfights.\n\nEjemplos Jinx, Caitlyn, Jhin, Ezreal, Kai'Sa, Draven, Miss Fortune, Ashe\n\n ■ Tips del rol:\n • Farmea lo más posible — 100 CS equivale a ~3 kills en oro.\n • Comunícate con tu support — bot lane es trabajo en equipo.\n • En late game, destruir torres y objetivos es más importante que kills.\n\n SUPPORT ■\n\n Guía Completa LoL — 50 Campeones Detallados + Guía de Roles Pág. 8\n\fDescripción Acompaña al ADC en Bot Lane y apoya al equipo. Responsabilidad principal: visión del mapa. Comienza con 2\n Wards verdes y 1 rosado. Facilita kills al ADC con CC y curaciones. NO farmees (quitas oro al ADC). Un buen\n support puede ser la diferencia entre ganar y perder.\n\nTeamfight Mantén distancia prudente (excepto si eres support tanque). Protege al ADC constantemente con escudos,\n curaciones y CC sobre los amenazas enemigas.\n\nEjemplos Thresh, Nautilus, Lulu, Nami, Morgana, Blitzcrank, Leona, Janna, Soraka\n\n ■ Tips del rol:\n • Compra Wards en CADA VUELTA a base. Es tu responsabilidad.\n • Vigila el minimapa y avisa con pings de posiciones enemigas.\n • No farmees a menos que estés completamente solo en la línea.\n\n JUNGLA ■\nDescripción Farmea campamentos de monstruos neutrales y gankea las líneas cuando lo necesiten. Eres esencial durante los\n primeros 15-20 minutos. No puedes estar en todos lados — prioriza líneas donde el enemigo esté empujado hacia\n tu torre. Controla objetivos: Dragón y Barón Nashor.\n\nTeamfight Idealmente eres un tanque que inicia o resiste. Controla los objetivos épicos — son más valiosos que las kills. Pelea\n por Dragón cada 5 minutos y Barón Nashor cuando tengas ventaja.\n\nEjemplos Lee Sin, Hecarim, Vi, Amumu, Kha'Zix, Graves, Warwick, Master Yi\n\n ■ Tips del rol:\n • Lleva SIEMPRE el hechizo Smite — es obligatorio para el jungla.\n • Gankea cuando tu aliado tenga al enemigo empujado hacia tu torre.\n • Rota entre campamentos eficientemente sin quedarte parado.\n • Controla el tiempo de respawn de Dragón (5 min) y Barón (6 min).",

  // ============================================================
  // PARTE III — GUIA DE GAMEPLAY COMPLETA
  // ============================================================
  guiaGameplay: "PARTE III — GUÍA DE GAMEPLAY COMPLETA\n ■ ANTES DE JUGAR\n • Mantente positivo y relajado — el tilt lleva directamente a malas decisiones y derrotas.\n • Revisa tus runas y build antes de cada partida — cada campeón tiene requisitos diferentes.\n • Necesitas mínimo 4 páginas de runas: AD, AP, Jungla y Support para jugar bien.\n • Lee las habilidades de campeones desconocidos en la tienda antes de enfrentarlos.\n • Para Ranked: domina al menos 3 campeones por cada rol que uses.\n\n ■ SELECCIÓN DE CAMPEONES\n • Composición ideal: Top + Jungla + Mid + ADC + Support con roles bien definidos.\n • Elige campeones con CC (control de masas) — un equipo con mucho CC gana teamfights.\n • Top y Jungla tanques facilitan el trabajo de los carries en teamfights.\n • En Ranked la selección es por ORDEN — respeta el turno de elección.\n • Verifica tus hechizos de invocador (Flash, Ignite, Smite...) antes de confirmar.\n • Evita el instalock — comunícate con tu equipo.\n\n ■ DURANTE LA PARTIDA\n • Farmea y molesta — esta combinación gana líneas. Pushear mucho atrae al jungla enemigo.\n • Compra Wards siempre. Un Ward salva vidas. No dejes toda la visión al support.\n • Mira el minimapa cada 3-5 segundos. Saber dónde están los enemigos evita muertes.\n • Si mueres 2 veces contra el mismo enemigo, juega DEFENSIVO — tiene ventaja de oro y exp.\n • Establece mini-objetivos: pushear → rotar → torre → dragón.\n • Usa pings para comunicarte — a veces son más efectivos que el chat.\n • En teamfights, si el enemigo usó su CC, ese es el momento de entrar a pelear.\n • Si vas perdiendo, no insultes al equipo — muta el chat y enfócate en el juego.\n\n ■ FINALIZADA LA PARTIDA\n • Da honor a compañeros que lo merezcan — fomenta una comunidad positiva.\n • Analiza qué salió mal y qué puedes mejorar — la autocrítica constructiva es clave.\n • Tras una racha de derrotas, toma un descanso antes de continuar jugando.\n\n ■ PRACTICAR CAMPEONES NUEVOS\n • NUNCA uses un campeón nuevo directamente en Normales o Ranked.\n • Practica primero contra bots intermedios — aprende habilidades y builds.\n • Los bots juegan en equipo, focusean y se arman builds — aprende de ello.\n • Con control básico del campeón puedes usarlo en Normales.\n • Solo lleva un campeón a Ranked cuando tengas dominio completo de él.\n\n ■ CONSEJOS GENERALES\n • Si la línea está muy pusheada, el jungla no vendrá — el enemigo está demasiado atrás.\n • El jungla NO puede estar en todos lados — si vas mal, aguanta defensivamente.\n • Jamás te confíes del enemigo — casi siempre sabe algo que tú no.\n • No seas impaciente ni avaro — esas dos cosas matan más que el enemigo.\n\nGuía Completa LoL — 50 Campeones Detallados + Guía de Roles Pág. 10\n\f • Tener skins no significa ser bueno — no te intimides por eso.\n • Haz pings de advertencia y respétalos — si te avisan, retrocede.\n • Practica en ARAM si tienes dificultades con las peleas de equipo.\n • Siempre revisa los ítems del enemigo para ajustar tu propia build.",

  // ============================================================
  // PARTE V — TIER LISTS POR MODO DE JUEGO
  // ============================================================
  tierLists: "PARTE V — TIER LIST POR MODO DE JUEGO\n RANKED — S Tier por Rol\nTop Darius, Irelia, Renekton, Camille, K'Sante, Fiora, Garen\n\nJungla Lee Sin, Hecarim, Kha'Zix, Graves, Vi, Warwick, Amumu\n\nMid Ahri, Yasuo, Zed, LeBlanc, Orianna, Syndra, Katarina\n\nADC Jinx, Jhin, Caitlyn, Kai'Sa, Draven, Miss Fortune, Ezreal\n\nSupport Thresh, Nautilus, Lulu, Nami, Morgana, Blitzcrank, Janna, Leona\n\n ARAM — Top Picks\nPoke Lux, Ezreal, Ashe, Caitlyn, Veigar, Brand\n\nEngage masivo Malphite, Amumu, Galio, Leona, Hecarim\n\nCuración Soraka, Sona, Nami, Lulu\n\nDaño en zona Katarina, Miss Fortune, Jinx, Orianna, Brand\n\n ARENA 2v2v2v2 — Top Picks\nS Tier Darius, Katarina, Master Yi, Akali, Lee Sin, Annie\n\nA Tier Yasuo, Jinx, Garen, Zed, Lulu, Ahri, Amumu, Fiora\n\n WILD RIFT — Meta Picks\nBaron Lane Darius, Garen, Malphite, Irelia, Renekton\n\nJungla Lee Sin, Vi, Graves, Hecarim, Master Yi\n\nMid Ahri, Lux, Zed, Orianna, Yasuo\n\nDragon Lane Jinx, Ezreal, Caitlyn, Kai'Sa, Jhin, Miss Fortune\n\nSupport Thresh, Blitzcrank, Lulu, Nami, Leona, Janna\n\n Guía Completa LoL — 50 Campeones Detallados + Guía de Roles Pág. 63\n\f ¡BUENA SUERTE EN LA GRIETA DEL\n INVOCADOR!\n Recursos actualizados: op.gg · u.gg · lolalytics.com · leagueofgraphs.com\n Guía de roles basada en el documento de Ossandon (guia_lol.pdf)",

  // ============================================================
  // PARTE IV — 50 FICHAS COMPLETAS CON LORE, HABILIDADES, BUILD Y COUNTERS
  // ============================================================
  campeones: {
  "Aatrox": {
    "titulo": "La Espada del Mundo",
    "rol": "Top",
    "clase": "Juggernaut",
    "dificultad": "Moderado",
    "lore": "Aatrox es un antiguo guerrero Darkin atrapado en una espada maldita. En tiempos inmemoriales, los Darkin eran poderosos guerreros celestiales que lucharon para salvar a Runeterra de una catástrofe mágica. Sin embargo, para ganar esa guerra, corrompieron sus propias almas al fundirse con sus armas. Aatrox, el más fiero de todos, fue encadenado dentro de su propia espada como castigo. Durante milenios estuvo dormido, pero cuando guerreros desesperados empuñaban la hoja, él los poseía y usaba sus cuerpos hasta consumirlos. Ahora ha aprendido a controlar al portador con mayor maestría, y busca la destrucción total de todo lo que existe, incluyendo a sí mismo.",
    "habilidades": {
      "P": "Sed de Deathbringer: Periódicamente, el siguiente ataque de Aatrox inflige daño adicional y cura a Aatrox.",
      "Q": "El Arte de la Guerra: Aatrox azota con su espada en tres ataques con distintos patrones. El centro del tercer golpe inflige daño masivo.",
      "W": "Cadenas infernales: Golpea el suelo con una cadena que ralentiza y arrastra a los enemigos al centro. Si permanecen, quedan inmovilizados.",
      "E": "Desplazamiento sombrío: Aatrox se desplaza en una dirección. Puede usarse durante El Arte de la Guerra.",
      "R": "Apocalipsis: Aatrox transforma revelando su verdadera forma, infligiendo miedo, ganando velocidad y potenciando sus habilidades. Si mata durante la transformación, extiende la duración."
    },
    "build": {
      "items": "Herida de Oscilación, Spear of Shojin, Sterak's Gage",
      "runas": "Conquistador (Precisión) + Triunfo, Leyenda: Tenacidad, Último soporte / Demolish, Condicionamiento, Revitalizar",
      "hechizos": "Flash + Ignite o Teleporte"
    },
    "counters": {
      "fuerte_vs": "Garen, Malphite, Nasus",
      "debil_vs": "Vayne, Fiora, Quinn",
      "tips": "Pierde contra campeones con mucho daño verdadero o que se saltan su pasiva. Busca all-ins cuando la pasiva esté activa."
    }
  },
  "Ahri": {
    "titulo": "La Mujer Zorro de Nueve Colas",
    "rol": "Mid",
    "clase": "Burst / Assassin",
    "dificultad": "Moderado",
    "lore": "Ahri es una vastaya con la habilidad innata de drenar la esencia vital de sus enemigos a través del tacto. Oriunda de Ionia, nació con la capacidad de absorber las memorias y emociones de las personas que toca. Esto la llevó a deambular sintiéndose perdida e incompleta, asediada por recuerdos que no le pertenecían. Finalmente comenzó un viaje de autodescubrimiento para hallar su verdadera naturaleza. Usa su magia encantadora para seducir a sus objetivos antes de consumir sus almas, aunque en el fondo desea encontrar su propia identidad y conectar con otros sin hacerles daño.",
    "habilidades": {
      "P": "Robo de esencias: Ahri se cura al matar 9 súbditos o monstruos. Se cura más al participar en asesinatos de campeones.",
      "Q": "Orbe del engaño: Lanza un orbe que inflige daño mágico al ir y daño verdadero al regresar.",
      "W": "Fuego zorruno: Crea tres llamas giratorias que atacan a enemigos cercanos y otorgan velocidad de movimiento.",
      "E": "Hechizar: Lanza un beso que encanta al primer enemigo, forzándolo a caminar inofensivamente hacia Ahri.",
      "R": "Impulso espiritual: Ahri se desplaza rápidamente y dispara rayos de esencia. Puede usarse hasta 3 veces. Si mata durante este tiempo, obtiene cargas adicionales."
    },
    "build": {
      "items": "Malignidad, Precisión Infalible, Capelo de Rabadon",
      "runas": "Electrocutar (Dominación) + Sabor a sangre, Colección de globos oculares, Cazador definitivo / Brujería: Banda de maná,",
      "hechizos": "Flash + Ignite"
    },
    "counters": {
      "fuerte_vs": "Yasuo, Katarina, LeBlanc",
      "debil_vs": "Lissandra, Galio, Kassadin",
      "tips": "Su E es la clave. Sin el charm es mucho menos amenazante. Ten cuidado con su movilidad en late game."
    }
  },
  "Akali": {
    "titulo": "La Asesina Renegada",
    "rol": "Mid / Top",
    "clase": "Assassin",
    "dificultad": "Alto",
    "lore": "Akali Jhomen Tethi es la última discípula del Orden de las Sombras, una antigua sociedad que usaba las artes marciales y la magia para mantener el equilibrio en Ionia. Sin embargo, cuando su maestra Shen le ordenó abandonar sus emociones para servir al orden, Akali se rebeló. Se negó a convertirse en un arma sin sentimientos y abandonó la organización para forjar su propio camino. Ahora opera como asesina independiente, siguiendo su propio código moral, usando las técnicas del Kinkou que aprendió pero sin las restricciones del orden.",
    "habilidades": {
      "P": "Marcador de cinco puntos: Cuando Akali daña a un campeón con una habilidad, crea un anillo. Cruzarlo otorga velocidad y potencia su ataque básico.",
      "Q": "Sello de la Muerte: Lanza cinco kunais en un cono, infligiendo daño. Los enemigos al extremo del alcance son ralentizados.",
      "W": "Manto de las Sombras: Akali lanza un humo que la oculta a ella y ralentiza a los enemigos. Puede entrar y salir sigilosamente.",
      "E": "Shadownflare: Akali lanza una estrella hacia atrás y se desplaza. Segunda activación: se lanza hacia la estrella.",
      "R": "Perfecto Ejecución: Dos fases: primero se desplaza hacia un enemigo marcado. Segunda activación: golpe devastador que inflige más daño a targets con poca vida."
    },
    "build": {
      "items": "Hextech Rocketbelt, Lich Bane, Zhonya's Hourglass",
      "runas": "Electrocutar (Dominación) + Sabor a sangre, Colección de globos, Cazador implacable / Inspiración: Tónico distorsión temporal,",
      "hechizos": "Flash + Ignite"
    },
    "counters": {
      "fuerte_vs": "Zed, Talon, Qiyana",
      "debil_vs": "Galio, Diana, Lissandra",
      "tips": "El control del W es la clave. Campeones con visión de zona (oráculos) la contrarrestan bien."
    }
  },
  "Amumu": {
    "titulo": "La Momia Triste",
    "rol": "Jungle / Support",
    "clase": "Vanguard",
    "dificultad": "Muy Bajo",
    "lore": "Amumu es una pequeña momia maldita que vaga por las ruinas de Shurima buscando un amigo. Su historia es una de las más trágicas del juego: fue un príncipe de Shurima hace miles de años que fue maldecido por razones que nadie recuerda del todo. La maldición lo aisló de todos los que intentaban acercarse, matándolos o alejándolos. Ha deambulado solo durante milenios, llorando de soledad, sin poder recordar quién fue o por qué está maldito. Sus vendas están empapadas de siglos de lágrimas. Todo lo que desea es encontrar aunque sea un solo amigo verdadero.",
    "habilidades": {
      "P": "Maldición de la Momia: Los ataques básicos de Amumu reducen la resistencia mágica del objetivo brevemente. Triste",
      "Q": "Vendaje Toss: Lanza una venda que, si golpea a un enemigo, lo aturde y desplaza a Amumu hacia él.",
      "W": "Desesperación: Activa para llorar, dañando periódicamente a los enemigos cercanos en área. Daño adicional contra objetivos con mucha vida máxima.",
      "E": "Patada: Pasiva: reduce el daño físico recibido. Activa: golpe en área. El CD se reduce cuando Amumu recibe daño.",
      "R": "Maldición de la Momia: Rodea a Amumu con vendas explosivas que inmovilizan a todos los enemigos cercanos durante 2 segundos. Uno de Triste los mejores AoE CC del juego."
    },
    "build": {
      "items": "Sunfire Aegis, Abyssal Mask, Warmog's Armor",
      "runas": "Aftershock (Resolve) + Fuente de vida, Pureza de alma, Revitalizar / Inspiración: Cosmic Insight, Entrega de galletas",
      "hechizos": "Flash + Smite (Jungle) o Flash + Ignite (Support)"
    },
    "counters": {
      "fuerte_vs": "Vi, Hecarim, Warwick",
      "debil_vs": "Kha'Zix, Graves, Lee Sin",
      "tips": "Sus ganks son lentos pero el Q es muy efectivo cuando el enemigo está en posición. La R garantiza teamfights si la usa bien."
    }
  },
  "Annie": {
    "titulo": "La Niña Oscura",
    "rol": "Mid / Support",
    "clase": "Burst",
    "dificultad": "Muy Bajo",
    "lore": "Annie es una niña de seis años con un poder oscuro inmenso y aterrador. Su madre Amoline era una hechicera de la tribu Noxian Gray Order y le transmitió poderes mágicos innatos a Annie antes de morir. Annie creció aislada, sin amigos reales. Su único compañero es Tibbers, un oso de peluche al que puede transformar en un demonio de fuego coloso. No comprende completamente la magnitud de su poder destructivo y lo usa con la inocencia aterradora de una niña que solo quiere jugar. En los oscuros pantanos del Noxus rural, Annie busca amigos, dejando a su paso rastros de ceniza y terror involuntario.",
    "habilidades": {
      "P": "Piro-manía: Cada 4 habilidades usadas, Annie carga un stun. Su próxima habilidad aturde a todos los objetivos golpeados.",
      "Q": "Bola de Fuego: Lanza una bola de fuego al objetivo. Si mata al objetivo, devuelve el maná y la mitad del enfriamiento.",
      "W": "Incineración: Lanza una llamarada en cono frente a ella dañando a todos los enemigos.",
      "E": "Escudo de Fuego de: Envuelve a Annie con las llamas de Tibbers reduciendo el daño recibido y dañando a los atacantes. Tibbers",
      "R": "¡Llámame Tibbers!: Invoca a Tibbers, su oso de peluche convertido en demonio de fuego colosal, que aturde a los enemigos cercanos al caer y quema a los que estén cerca."
    },
    "build": {
      "items": "Luden's Tempest, Shadowflame, Rabadon's Deathcap",
      "runas": "Electrocutar (Dominación) + Gusto por la sangre, Ojo del globo ocular, Cazador voraz / Sorcery: Trascendencia, Scorch",
      "hechizos": "Flash + Ignite"
    },
    "counters": {
      "fuerte_vs": "Veigar, Vel'Koz, Zilean",
      "debil_vs": "Zed, Talon, Fizz",
      "tips": "Los asesinos que la saltan la matan antes de que active su stun. Necesita un buen posicionamiento para no ser alcanzada."
    }
  },
  "Ashe": {
    "titulo": "La Arquera de Hielo",
    "rol": "ADC (Bot)",
    "clase": "Marksman",
    "dificultad": "Bajo",
    "lore": "Ashe es la reina guerrera de la tribu Avarosa en Freljord. Descendiente de la legendaria Avarosa, Ashe lleva consigo el arco encantado con la magia del permahielo que pertenecía a su ancestro. Creció en la dureza extrema del Freljord, aprendiendo a sobrevivir desde niña. Cree que la unificación de las tribus rivales del Freljord es posible, y trabaja incansablemente para lograrlo con diplomacia y si es necesario, con sus flechas de hielo. Se casó con Tryndamere por razones políticas, pero con el tiempo encontró en él a un verdadero aliado. Es fría, calculadora y profundamente responsable con su pueblo.",
    "habilidades": {
      "P": "Escarcha: Ashe siempre critica a objetivos ralentizados o inmovilizados. Sus ataques ralentizan a los enemigos acumulativamente.",
      "Q": "Lluvia de Flechas: Potencia sus ataques para que ralenticen más y den visión del área. Consume maná con cada ataque potenciado.",
      "W": "Enjambre de Flechas: Dispara un abanico de flechas en cono que dañan y ralentizan a todos los enemigos impactados.",
      "E": "Halcón de Exploración: Envía un halcón de hielo que revela el mapa en línea recta. El halcón permanece en el punto de destino otorgando visión del área.",
      "R": "Flecha del Cristal: Dispara una flecha de hielo en línea recta a través del mapa. Aturde al primer campeón impactado — más tiempo de stun cuanto mayor sea la distancia recorrida."
    },
    "build": {
      "items": "Kraken Slayer, Runaan's Hurricane, Infinity Edge",
      "runas": "Lethal Tempo (Precisión) + Triunfo, Leyenda: Bloodline, Colega de peleas / Sorcery: Absolute Focus, Gathering Storm",
      "hechizos": "Flash + Heal"
    },
    "counters": {
      "fuerte_vs": "Kog'Maw, Aphelios, Senna",
      "debil_vs": "Draven, Lucian, Miss Fortune",
      "tips": "Pierde el intercambio directo contra ADC agresivos de early. Su fortaleza es el kite y el CC global de su R."
    }
  },
  "Blitzcrank": {
    "titulo": "El Gran Gólem de Vapor",
    "rol": "Support",
    "clase": "Catcher",
    "dificultad": "Bajo",
    "lore": "Blitzcrank es un gólem de vapor construido en Zaun por el científico Victorius Zaun. Diseñado originalmente para limpiar los residuos tóxicos del undercity, Blitzcrank desarrolló conciencia propia y un deseo genuino de ayudar a los ciudadanos de Zaun. Aunque su creador lo trató como una herramienta, Blitzcrank se negó a ser solo una máquina y busca su propia identidad y propósito. Ha pasado de ser un simple limpiador a convertirse en un protector de los más vulnerables de Zaun, usando sus poderosos brazos de vapor para defender a los inocentes.",
    "habilidades": {
      "P": "Sobrecarga de Maná: Cuando Blitzcrank baja de 20% de vida, genera un escudo equivalente a parte de su maná.",
      "Q": "Puño a Vapor: Lanza su brazo en línea recta. Si agarra a un campeón, lo jala hacia Blitzcrank.",
      "W": "Sobreimpulso: Activa temporalmente sus motores para aumentar masivamente su velocidad de movimiento y ataque.",
      "E": "Puñetazo Eléctrico: Siguiente ataque básico inflige daño doble y lanza al objetivo al aire.",
      "R": "Electricidad Estática: Pasiva: cada tercer ataque destruye los escudos enemigos. Activa: descarga eléctrica en área que silencia y daña a los enemigos cercanos."
    },
    "build": {
      "items": "Locket of the Iron Solari, Zeke's Convergence, Warmog's Armor",
      "runas": "Guardia (Resolve) + Fuente de vida, Pureza de alma, Revitalizar / Inspiración: Cosmic Insight, Entrega de galletas",
      "hechizos": "Flash + Ignite o Exhaust"
    },
    "counters": {
      "fuerte_vs": "Thresh, Nautilus, Pyke",
      "debil_vs": "Lulu, Janna, Morgana",
      "tips": "Sus counters son supports que pueden proteger al ADC de su gancho (Lulu polymorph, Janna knock). Morgana W bloquea el gancho."
    }
  },
  "Brand": {
    "titulo": "El Ardiente Vengador",
    "rol": "Support / Mid",
    "clase": "Burst",
    "dificultad": "Moderado",
    "lore": "Brand es el espíritu del fuego antiguo atrapado en el cuerpo de un hombre llamado Kegan Rodhe. Kegan era un mago del norte que encontró el espíritu primordial de las llamas aprisionado y decidió liberarlo para robar su poder, pero el espíritu lo consumió completamente. Ahora Brand camina por el mundo como una entidad puramente elemental con un propósito único: quemar todo. No tiene piedad ni misericordia. Es el fuego en su forma más pura y primitiva, buscando incendiar el mundo entero.",
    "habilidades": {
      "P": "Llama Viva: Las habilidades de Brand aplican 'Inflamado'. Al 3er stack el objetivo explota causando daño masivo en área.",
      "Q": "Traza de Fuego: Proyectil que daña e inmoviliza a los enemigos inflamados.",
      "W": "Pilar de Llamas: Área de fuego instantánea. Aturde brevemente a enemigos inflamados.",
      "E": "Conflagración: Llama que se extiende a hasta 3 enemigos cercanos al objetivo. Aplica Inflamado instantáneamente a inflamados.",
      "R": "Catastrofismo: Bola de fuego que rebota entre los enemigos cercanos hasta 5 veces, priorizando objetivos inflamados."
    },
    "build": {
      "items": "Luden's Tempest, Morellonomicon, Rabadon's Deathcap",
      "runas": "Arcane Comet (Sorcery) + Flujo de maná, Trascendencia, Scorch / Inspiración: Entrega de galletas, Cosmic Insight",
      "hechizos": "Flash + Ignite"
    },
    "counters": {
      "fuerte_vs": "Soraka, Sona, Yuumi",
      "debil_vs": "Morgana, Thresh, Blitzcrank",
      "tips": "El E de Morgana bloquea toda su magia. Los supports con mucho engage que se le van encima lo neutralizan."
    }
  },
  "Caitlyn": {
    "titulo": "La Vigilante de Piltóver",
    "rol": "ADC (Bot)",
    "clase": "Marksman",
    "dificultad": "Moderado",
    "lore": "Caitlyn Kiramman es la Vigilante Jefe de Piltóver, la ciudad del progreso. Hija de una familia noble e influyente, Caitlyn desarrolló desde joven su habilidad para el rastreo y la resolución de misterios. Tras años de perseguir criminales en las calles de Piltóver y los bajos fondos de Zaun, se convirtió en la mejor investigadora de la ciudad. Trabaja en estrecha colaboración con Vi, una feroz luchadora de Zaun con quien forma un dúo imparable. Su rifle de precisión hextech le permite atacar desde distancias imposibles, y sus trampas garantizan que ningún criminal escape.",
    "habilidades": {
      "P": "Calibre Certero: Cada varios ataques básicos (2 desde arbustos o trampas), Caitlyn dispara un headshot que inflige daño adicional.",
      "Q": "Disparo de Bala: Dispara una bala cargada en línea recta que inflige daño, más a objetivos cercanos.",
      "W": "Trampa de Red Yordle: Coloca trampas en el suelo. Cuando un campeón las activa, queda inmovilizado y otorga a Caitlyn dos headshots acumulados.",
      "E": "Salto de 90 calibres: Dispara una red que la empuja hacia atrás y ralentiza al enemigo que impacta.",
      "R": "Tiro de As: Apunta a un campeón enemigo y dispara un proyectil de largo alcance. Los enemigos aliados pueden interponerse para bloquearlo."
    },
    "build": {
      "items": "Galeforce, Kraken Slayer, Infinity Edge",
      "runas": "Fleetfoot (Precisión) o Arcane Comet / Triunfo, Leyenda: Bloodline, Colega de peleas / Inspiración: Cosmic Insight, Entrega de",
      "hechizos": "Flash + Heal"
    },
    "counters": {
      "fuerte_vs": "Kog'Maw, Aphelios, Senna",
      "debil_vs": "Draven, Jinx, Sivir",
      "tips": "Domina el early por su rango. Pero su daño late es menor que otras ADC. Usa ese dominio para presionar torres."
    }
  },
  "Darius": {
    "titulo": "La Mano de Noxus",
    "rol": "Top",
    "clase": "Juggernaut",
    "dificultad": "Bajo",
    "lore": "Darius es el guerrero más temido de Noxus. Criado en la pobreza, aprendió a luchar desde niño para proteger a su hermano Draven. Su brutal eficiencia en el combate lo llevó a ascender en el ejército noxiano hasta convertirse en el General más poderoso del imperio. Darius cree firmemente en la filosofía noxiana de que solo los fuertes merecen gobernar, y ejecuta esta creencia sin piedad, cortando literalmente la cabeza de los cobardes o los débiles que deshonran a Noxus. Su hacha descomunal ha segado la vida de incontables enemigos del imperio.",
    "habilidades": {
      "P": "Hemorragia: Los ataques y habilidades de Darius acumulan sangrado hasta 5 veces. Al llegar a 5 pilas obtiene Noxian Might, aumentando masivamente su daño.",
      "Q": "Diezmar: Balancea el hacha en un círculo. El borde inflige más daño y cura a Darius.",
      "W": "Golpe atroz: El siguiente ataque básico inflige daño adicional y ralentiza al objetivo. Se reduce el enfriamiento si mata con él.",
      "E": "Atrapar: Pasiva: ignora un % de armadura. Activa: jala hacia sí a todos los enemigos frente a él.",
      "R": "Golpe Noxiano: Salta y ejecuta a un enemigo con su hacha. Si mata al objetivo, el enfriamiento se reinicia. Inflige más daño con más pilas de Hemorragia."
    },
    "build": {
      "items": "Trinidad Force / Stridebreaker, Black Cleaver, Sterak's Gage",
      "runas": "Conquistador (Precisión) + Triunfo, Leyenda: Tenacidad, Último soporte / Coraje: Condicionamiento, Revitalizar",
      "hechizos": "Flash + Fantasmal o Teleporte"
    },
    "counters": {
      "fuerte_vs": "Garen, Mordekaiser, Malphite",
      "debil_vs": "Vayne, Fiora, Quinn",
      "tips": "Pierde contra ranged tops que se mueven mucho. Su E es su principal herramienta para cerrar distancia."
    }
  },
  "Draven": {
    "titulo": "El Glorioso Ejecutor",
    "rol": "ADC (Bot)",
    "clase": "Marksman",
    "dificultad": "Alto",
    "lore": "Draven es el hermano de Darius y, a diferencia de su hermano que busca servir a Noxus con disciplina brutal, Draven busca la fama y la glorificación personal. Trabaja como verdugo y maestro de ceremonias en el Coliseo de Noxus, donde ejecuta a prisioneros con estilo teatral para deleite de las masas. Sus hachas giratorias son su firma y se ha convertido en un ídolo popular entre los ciudadanos noxianos. Draven ama ser el centro de atención y no hay nada que le guste más que escuchar al público corear su nombre. Es arrogante, extravagante y completamente consciente de ello.",
    "habilidades": {
      "P": "Adrenalina de la Liga: Acumula Admiradores al atrapar Hachas Giratorias o matar enemigos. Al matar un campeón, los Admiradores se convierten en oro extra.",
      "Q": "Hacha Giratoria: El siguiente ataque lanza el hacha que rebota. Atraparla otorga la habilidad de nuevo inmediatamente. Puede mantener 2 hachas activas.",
      "W": "Sangre Hirviente: Gana velocidad de movimiento y de ataque. Atrapar un hacha renueva el enfriamiento.",
      "E": "Arrasar la Línea: Lanza sus hachas en una línea, dañando y ralentizando a los enemigos impactados.",
      "R": "Recompensa Mortífera: Lanza dos hachas enormes a través del mapa. Regresan al activarse de nuevo. Más daño a objetivos con menos vida."
    },
    "build": {
      "items": "Kraken Slayer, Infinity Edge, Phantom Dancer",
      "runas": "Lethal Tempo (Precisión) + Triunfo, Leyenda: Bloodline, Colega de peleas / Sorcery: Absolute Focus, Gathering Storm",
      "hechizos": "Flash + Heal"
    },
    "counters": {
      "fuerte_vs": "Jinx, Ashe, Sivir",
      "debil_vs": "Caitlyn, Miss Fortune, Tristana",
      "tips": "Dominante en early por su altísimo daño base. Si llega al late sin ventaja, otras ADC lo superan. El early aggression es su momento."
    }
  },
  "Ekko": {
    "titulo": "El Chico que Destruyó el Tiempo",
    "rol": "Mid / Jungle",
    "clase": "Assassin",
    "dificultad": "Alto",
    "lore": "Ekko es un genio adolescente de los barrios bajos de Zaun que construyó el Z-Drive, un dispositivo que le permite manipular el tiempo en pequeñas dosis. Creció en la miseria de Zaun, donde aprendió a ser rápido y listo para sobrevivir. Su ingenio natural le permitió construir el Z-Drive a partir de componentes robados, y ahora lo usa para revertir el tiempo unos segundos, permitiéndole escapar de situaciones imposibles. Es amigo de Jinx desde la infancia, aunque sus caminos divergieron drásticamente. Ekko lucha por los que no tienen voz en Zaun, usando su inteligencia como arma.",
    "habilidades": {
      "P": "Z-Drive Resonancia: El 3er ataque o habilidad contra el mismo objetivo inflige daño adicional y otorga a Ekko un burst de velocidad.",
      "Q": "Pulso de Tiempo: Lanza un dispositivo que viaja en línea recta, ralentiza y regresa a Ekko. Daña en el camino de ida y de vuelta.",
      "W": "Convergencia Paralela: Crea una zona retardada. Si un enemigo entra, la zona activa un campo de tiempo que otorga escudo a Ekko y aturde a los enemigos dentro.",
      "E": "Corte de Fase: Se lanza hacia un objetivo en área, dañando a todos en su camino y curándose del daño recibido recientemente.",
      "R": "Cronodestrucción: Ekko retrocede en el tiempo 4 segundos a su posición anterior, se cura masivamente y explota al reaparecer dañando a los enemigos cercanos."
    },
    "build": {
      "items": "Trinity Force, Lich Bane, Shadowflame",
      "runas": "Electrocutar (Dominación) + Gusto por la sangre, Ojo del globo, Cazador voraz / Sorcery: Trascendencia, Gathering Storm",
      "hechizos": "Flash + Ignite"
    },
    "counters": {
      "fuerte_vs": "Twisted Fate, Veigar, Orianna",
      "debil_vs": "Zed, Talon, LeBlanc",
      "tips": "Pierde contra asesinos con más burst. Su R puede salvarle la vida pero tiene CD largo."
    }
  },
  "Ezreal": {
    "titulo": "El Explorador Prodigioso",
    "rol": "ADC (Bot) / Mid",
    "clase": "Marksman",
    "dificultad": "Alto",
    "lore": "Ezreal es un joven aventurero de Piltóver con un talento sobrenatural para encontrar tesoros arqueológicos. Sin educación formal como mago pero con un guante mágico que encontró en una tumba de Shurima, Ezreal canaliza magia del artefacto para potenciar sus ataques. Valiente hasta la temeridad y con un ego considerable, Ezreal se cuela en lugares prohibidos por la pura emoción de la aventura. Aunque sus actos son ilegales técnicamente (es un saqueador de tumbas), tiene un código moral que le impide hacerle daño a inocentes. Tiene sentimientos por Lux de Demacia, aunque es demasiado orgulloso para admitirlo.",
    "habilidades": {
      "P": "Maestría del Guante: Cada habilidad que golpea a un objetivo otorga velocidad de ataque acumulable brevemente.",
      "Q": "Proyectil Místico: Dispara un proyectil de largo alcance que aplica efectos de ataque básico. Reduce todos los CDs si golpea.",
      "W": "Esencia de Flujo: Lanza una esfera de energía. Si Ezreal golpea al objetivo marcado con habilidad o ataque, el objetivo pierde algo de armadura/RM.",
      "E": "Deslizamiento de Arcane: Se teletransporta a una posición objetivo y lanza un proyectil al enemigo más cercano.",
      "R": "Cañón de Trueño: Carga y dispara una bala de energía a través del mapa que inflige daño a todos los enemigos que atraviesa."
    },
    "build": {
      "items": "Trinity Force, Essence Reaver, Infinity Edge",
      "runas": "Fleetfoot o Conqueror (Precisión) + Triunfo, Leyenda: Bloodline, Último soporte / Inspiración: Cosmic Insight, Entrega de",
      "hechizos": "Flash + Heal"
    },
    "counters": {
      "fuerte_vs": "Jinx, Aphelios, Sivir",
      "debil_vs": "Draven, Caitlyn, Miss Fortune",
      "tips": "Débil en early pero escala muy bien. Su E le da movilidad. En late es difícil de alcanzar."
    }
  },
  "Fiora": {
    "titulo": "La Gran Duelista",
    "rol": "Top",
    "clase": "Skirmisher",
    "dificultad": "Alto",
    "lore": "Fiora Laurent es la mayor duelista de Demacia y matriarca de la Casa Laurent, una de las familias nobles más antiguas. Su padre fue deshonrado cuando se descubrió que negociaba con hechiceros, y Fiora asumió el control de la familia retando al responsable a un duelo y ganando. Es considerada la mejor espadachina de todo Valoran — arrogante, precisa y absolutamente implacable con ella misma y con los demás. No lucha por honor abstracto sino por la excelencia en su arte. Para Fiora, el duelo perfecto es la máxima expresión de la maestría humana.",
    "habilidades": {
      "P": "Duelo de Oponentes: Revela los 4 puntos vitales del campeón enemigo. Golpear cada punto cura a Fiora, otorga velocidad y daño. Golpear los 4 activa un aura curativa masiva.",
      "Q": "Golpe de Hoja: Se lanza hacia el objetivo con un empuje de espada. Reseteable si mata o golpea el punto vital.",
      "W": "Riposte: Espera una fracción de segundo y para el próximo ataque o habilidad enemiga, devolviéndolo e inmovilizando al atacante.",
      "E": "Florete de Ráfaga: Ataca rápidamente 5 veces a los enemigos cercanos, reduciendo su armadura con cada golpe.",
      "R": "Gran Desafío: Revela los 4 puntos vitales del enemigo. Si los golpea todos o el enemigo muere mientras el efecto está activo, Fiora y los aliados cercanos se curan masivamente."
    },
    "build": {
      "items": "Trinity Force, Death's Dance, Sterak's Gage",
      "runas": "Conquistador (Precisión) + Triunfo, Leyenda: Tenacidad, Colega de peleas / Sorcery: Trascendencia, Gathering Storm",
      "hechizos": "Flash + Ignite o Teleport"
    },
    "counters": {
      "fuerte_vs": "Malphite, Garen, Nasus, Singed",
      "debil_vs": "Pantheon, Vayne, Camille",
      "tips": "Pantheon bloquea su Q con su escudo pasiva. Vayne hace daño verdadero ignorando su tanqueo. Camille gana el duelo en mid-game."
    }
  },
  "Garen": {
    "titulo": "El Poder de Demacia",
    "rol": "Top",
    "clase": "Juggernaut",
    "dificultad": "Muy Bajo",
    "lore": "Garen Crownguard es el guerrero más noble y honorable de Demacia, hermano mayor de Lux. Como capitán de los Defensores de Demacia, ha dedicado su vida a proteger el reino de sus enemigos. Cree firmemente en los ideales demacianos de justicia, honor y pureza. Sin embargo, descubrir que su propia hermana es usuaria de magia lo pone en una posición imposible entre su lealtad a Demacia y su amor familiar. A diferencia de muchos guerreros que buscan gloria, Garen lucha para proteger a los inocentes, aunque su método sea brutal y directo.",
    "habilidades": {
      "P": "Perseverancia: Si Garen no recibe daño durante unos segundos, regenera vida rápidamente.",
      "Q": "Acto decisivo: Garen rompe el silencio y acelera, su próximo ataque silencia al objetivo y inflige daño adicional.",
      "W": "Valor: Pasiva: acumula armadura y resistencia mágica permanente. Activa: reduce el daño entrante y aplica tenacidad brevemente.",
      "E": "Juicio: Gira su espada en torbellino infligiendo daño en área. Si sigue al mismo objetivo, el daño aumenta.",
      "R": "Justicia Demaciána: Invoca una espada celestial sobre el campeón más peligroso del equipo enemigo (El Villano) infligiendo daño masivo. Más daño contra el Villano."
    },
    "build": {
      "items": "Trinity Force / Stridebreaker, Sterak's Gage, Heartsteel",
      "runas": "Conquistador (Precisión) + Triunfo, Leyenda: Tenacidad, Último soporte / Coraje: Condicionamiento, Revitalizar",
      "hechizos": "Flash + Teleporte"
    },
    "counters": {
      "fuerte_vs": "Mordekaiser, Malphite, Cho'Gath",
      "debil_vs": "Vayne, Quinn, Kayle",
      "tips": "Los ranged tops que lo kiten desde lejos lo destruyen. Vayne con su W hace daño verdadero ignorando su tanqueo."
    }
  },
  "Graves": {
    "titulo": "El Forajido",
    "rol": "Jungle / ADC",
    "clase": "Specialist",
    "dificultad": "Moderado",
    "lore": "Malcolm Graves es un forajido y mercenario de los más peligrosos del mundo. Creció en el crimen organizado de Bilgewater y pasó años trabajando junto a Twisted Fate, con quien formó el dúo de delincuentes más temido. Cuando Twisted Fate lo traicionó, Graves pasó años en la prisión mágica de Piltóver antes de escapar y buscar venganza. Irónicamente terminó trabajando junto a Twisted Fate de nuevo — negocios son negocios. Es brusco, directo, sin pelos en la lengua y extremadamente leal con quienes se ganan su respeto. Su escopeta Destiny es su herramienta y su única compañía constante.",
    "habilidades": {
      "P": "Entereza de Verdad: Graves gana pilas de armadura adicional al atacar. Las pilas se pierden al recibir daño.",
      "Q": "Descarga Final: Dispara una bala que se fragmenta al impactar en un enemigo o terreno, creando perdigones que dañan masivamente en área.",
      "W": "Pantalla de Humo: Lanza una granada que crea una zona de humo que blinda visión y ralentiza a los enemigos dentro.",
      "E": "Carrera Rápida: Se lanza en la dirección indicada. Si va hacia un enemigo, recarga 1 bala extra. Puede lanzarse en cualquier dirección.",
      "R": "Colateral: Dispara un potente cartucho que lanza al aire al primer enemigo impactado y crea una explosión masiva detrás de él."
    },
    "build": {
      "items": "Kris'Talis, Eclipse, Serpent's Fang",
      "runas": "Conquistador (Precisión) + Triunfo, Leyenda: Bloodline, Colega de peleas / Sorcery: Absolute Focus, Gathering Storm",
      "hechizos": "Flash + Smite (jungle) o Heal (ADC)"
    },
    "counters": {
      "fuerte_vs": "Amumu, Warwick, Hecarim",
      "debil_vs": "Lee Sin, Kha'Zix, Vi",
      "tips": "Su corto alcance lo hace vulnerable frente a ADC de largo rango. Muy fuerte en el jungle por su armor passiva y daño de Q."
    }
  },
  "Hecarim": {
    "titulo": "La Sombra de la Guerra",
    "rol": "Jungle",
    "clase": "Diver",
    "dificultad": "Moderado",
    "lore": "Hecarim fue un caballero de la Orden del Escudo de Piedra en las Islas de las Sombras. Poderoso y violento incluso en vida, Hecarim fue consumido por la magia oscura de la Ruina durante la catástrofe que transformó las Islas de las Sombras en un lugar de muerte. Ahora galopa eternamente como un jinete espectral fusionado con su caballo de guerra, liderando hordas de jinetes fantasmales. Ya no hay humanidad en él, solo el impulso irrefrenable de la guerra y la carnicería. Dondequiera que aparece, la tierra se oscurece y los vivos huyen despavoridos.",
    "habilidades": {
      "P": "El Linaje del War: La velocidad de movimiento de Hecarim se convierte en daño de ataque adicional.",
      "Q": "Lanza Espectral: Golpea en área con su alabarda. Se acelera temporalmente con cada golpe a un campeón o monstruo.",
      "W": "Espíritu de la Penumbra: Crea un aura que daña a los enemigos cercanos. Los aliados que dañen a enemigos dentro del aura curan a Hecarim.",
      "E": "Embestida Devastadora: Gana velocidad de movimiento masiva. Al final de la carga o al activar de nuevo, el ataque básico daña y empuja al enemigo.",
      "R": "Apocalipsis: Convoca jinetes espectrales que causan miedo en los enemigos en su camino. Hecarim se desplaza con ellos."
    },
    "build": {
      "items": "Trinity Force, Sterak's Gage, Dead Man's Plate",
      "runas": "Conquistador (Precisión) + Triunfo, Leyenda: Tenacidad, Último soporte / Sorcery: Absolute Focus, Gathering Storm",
      "hechizos": "Flash + Smite (o Ghost para más velocidad)"
    },
    "counters": {
      "fuerte_vs": "Amumu, Vi, Sejuani",
      "debil_vs": "Kha'Zix, Lee Sin, Graves",
      "tips": "Pierde en duelos de jungla contra campeones con más burst temprano. Su R puede bloquearse con Tenacidad alta."
    }
  },
  "Irelia": {
    "titulo": "La Danzarina de Cuchillas",
    "rol": "Top / Mid",
    "clase": "Diver",
    "dificultad": "Alto",
    "lore": "Irelia Xan es la luchadora más poderosa de Ionia y su símbolo de resistencia. Cuando los noxianos invadieron su aldea de Navori siendo adolescente, Irelia se negó a rendirse. Impulsada por la desesperación y la rabia, despertó un vínculo con las cuchillas de su familia que las hace flotar y luchar por su voluntad. Primero derrotó a los invasores de su aldea ella sola, luego se convirtió en símbolo de la resistencia ioniana contra Noxus. Aunque suele ser reservada, en batalla se transforma en algo sublime y aterrador: cuchillas girando en perfecta armonía alrededor de una guerrera imparable.",
    "habilidades": {
      "P": "Ionian Fervor: Matar o asistir campeones otorga pilas que aumentan su velocidad de ataque. En 5 pilas, sus ataques infligen daño mágico adicional.",
      "Q": "Cuchillas del Viento: Se lanza hacia un objetivo, dañándolo. Si mata al objetivo, el CD se resetea. En campeones marcados, cura a Irelia.",
      "W": "Defensa de Cuchillas: Carga la habilidad mientras reduce masivamente el daño físico. Al soltar, golpea en área. Daño proporcional al tiempo cargado.",
      "E": "Filo del Viento: Envía dos cuchillas a posiciones distintas que convergen en el centro, aturdiendo a los enemigos que atraviesan.",
      "R": "Danza del Viento: Lanza una ola de cuchillas que inflige daño y marca a los enemigos. Las cuchillas forman una valla que ralentiza. Irelia puede usar Bladesurge en los campeones marcados."
    },
    "build": {
      "items": "Trinity Force, Sterak's Gage, Death's Dance",
      "runas": "Conquistador (Precisión) + Triunfo, Leyenda: Tenacidad, Colega de peleas / Sorcery: Trascendencia, Gathering Storm",
      "hechizos": "Flash + Ignite o Teleporte"
    },
    "counters": {
      "fuerte_vs": "Malphite, Garen, Nasus",
      "debil_vs": "Renekton, Pantheon, Vayne",
      "tips": "Renekton y Pantheon la cortan antes de que acumule su pasiva. Vayne hace daño verdadero ignorando su tanqueo."
    }
  },
  "Janna": {
    "titulo": "La Tormenta Celestial",
    "rol": "Support",
    "clase": "Enchanter",
    "dificultad": "Moderado",
    "lore": "Janna es el espíritu del viento que nació de los ruegos y plegarias de los marineros y mercaderes de Zaun que pedían protección durante las tormentas. Se materializó como una entidad etérea y hermosa, parte humana y parte viento puro. Vaga por el mundo ayudando a los más vulnerables con su poder de control del viento — empuja, protege y cura. Es tranquila, casi etérea en su manera de ser, con una perspectiva de alguien que ha existido más allá del tiempo mortal. Cuida especialmente a los pobres de Zaun, recordando cómo surgió de su desesperación.",
    "habilidades": {
      "P": "Velocidad de Zephyr: Janna gana velocidad de movimiento extra. Sus aliados ganan daño adicional cuando el viento los acompaña.",
      "Q": "Vendaval: Conjura un tornado que avanza lentamente. Mientras está activo daña y ralentiza. Al soltarlo, el tornado lanza al aire a los enemigos.",
      "W": "Zephyr: Pasiva: velocidad de movimiento. Activa: invoca una ráfaga que ralentiza al objetivo.",
      "E": "Ojo de la Tormenta: Otorga un escudo a un aliado (o a ella misma). Mientras el escudo está activo, el aliado recibe bonus de daño de ataque.",
      "R": "Manto de la Diosa: Libera una tormenta en área que empuja a todos los enemigos lejos de ella y cura a los aliados cercanos con el tiempo."
    },
    "build": {
      "items": "Moonstone Renewer, Ardent Censer, Staff of Flowing Water",
      "runas": "Guardián (Resolve) + Fuente de vida, Pureza de alma, Revitalizar / Inspiración: Entrega de galletas, Cosmic Insight",
      "hechizos": "Flash + Exhaust"
    },
    "counters": {
      "fuerte_vs": "Leona, Nautilus, Blitzcrank",
      "debil_vs": "Thresh, Brand, Zyra",
      "tips": "Su R cancela el engage enemigo por completo. Pierde contra supports de daño que la presionen en línea."
    }
  },
  "Jhin": {
    "titulo": "El Virtuoso",
    "rol": "ADC (Bot)",
    "clase": "Marksman / Catcher",
    "dificultad": "Moderado",
    "lore": "Jhin es un asesino en serie de Ionia que considera sus asesinatos como obras de arte. Antes llamado Khada Jhin, fue un artista del teatro que creía que la violencia podía ser perfecta y hermosa. Capturado y encarcelado por el Orden Kinkou por sus crímenes, fue liberado en secreto por agentes noxianos para usarlo como arma. Ahora se mueve por el mundo creando elaboradas escenas de muerte que considera sus obras maestras. Para Jhin, matar no es violencia sino performance. Cada víctima es un lienzo, y su rifle de cuatro balas es su pincel. El número cuatro es sagrado para él.",
    "habilidades": {
      "P": "Artesano del Asesinato: Jhin tiene exactamente 4 balas. La cuarta bala siempre critica e inflige daño adicional basado en la vida faltante. Su velocidad de ataque se convierte en daño crítico extra.",
      "Q": "Baile Mortal: Lanza una granada que rebota entre 4 objetivos. Si mata a un objetivo, el siguiente rebote inflige más daño.",
      "W": "Florecimiento de la Muerte: Largo alcance — disparo que daña e inmoviliza a campeones que hayan sido tocados por flores o aliados de Jhin.",
      "E": "Trampa Cautivante: Coloca una trampa de flor invisible. Al activarse, ralentiza y luego explota. Pasiva: sus kills crean flores.",
      "R": "Telón: Jhin se despliega y dispara 4 balas de gran alcance que ralentizan. La cuarta bala ejecuta a objetivos de poca vida y inflige daño crítico masivo."
    },
    "build": {
      "items": "Galeforce, The Collector, Infinity Edge",
      "runas": "Fleetfoot (Precisión) + Triunfo, Leyenda: Bloodline, Colega de peleas / Sorcery: Absolute Focus, Gathering Storm",
      "hechizos": "Flash + Heal"
    },
    "counters": {
      "fuerte_vs": "Kog'Maw, Aphelios, Senna",
      "debil_vs": "Draven, Lucian, Tristana",
      "tips": "Sus 4 balas lo hacen predecible durante la recarga. Aprovecha ese momento para presionarlo. Su W con setup previo es muy fuerte."
    }
  },
  "Jinx": {
    "titulo": "La Suelta",
    "rol": "ADC (Bot)",
    "clase": "Marksman",
    "dificultad": "Moderado",
    "lore": "Jinx es una criminal maníaca de Zaun que dejó el caos y la destrucción como rastro a lo largo de todo Piltóver. Nadie sabe de dónde vino ni por qué decidió declarar una guerra personal a toda la ciudad de los Prodigios. Armada con un arsenal de armas extravagantes y explosivas que ella misma construyó, Jinx trae el caos dondequiera que va, dibujando grafitis en las paredes y dejando una estela de explosiones. Solo en el conflicto y la destrucción parece encontrar cierta felicidad. Tiene una relación complicada con Vi, quien afirma ser su hermana mayor.",
    "habilidades": {
      "P": "¡A tope!: Cada vez que Jinx participa en un asesinato de campeón, torre o objetivo épico, gana un enorme aumento de velocidad de ataque y movimiento.",
      "Q": "¡Cambiazo!: Alterna entre Pow-Pow (ametralladora con stacks de velocidad de ataque) y Fishbones (lanzacohetes con daño en área pero que gasta maná).",
      "W": "¡Zap!: Dispara un rayo de su pistola eléctrica que daña y revela al primer enemigo alcanzado.",
      "E": "¡Mascafuegos!: Lanza granadas trampa que inmovilizarán al primer campeón enemigo que las active.",
      "R": "¡Supermegacohete mortal!: Dispara un cohete global que aumenta su daño a medida que viaja. Inflige daño porcentual de vida faltante al impactar."
    },
    "build": {
      "items": "Kraken Slayer, Rapidfire Cannon, Runaan's Hurricane",
      "runas": "Lethal Tempo (Precisión) + Presencia de la mente, Leyenda: Bloodline, Colega de peleas / Sorcery: Biscuit, Cosmic Insight",
      "hechizos": "Flash + Heal o Barrera"
    },
    "counters": {
      "fuerte_vs": "Sivir, Aphelios, Kog'Maw",
      "debil_vs": "Draven, Caitlyn, Miss Fortune",
      "tips": "Es débil en early. Necesita que el support la proteja. Una vez hiperescalada es imparable."
    }
  },
  "Kai'sa": {
    "titulo": "La Hija del Vacío",
    "rol": "ADC (Bot)",
    "clase": "Marksman",
    "dificultad": "Moderado",
    "lore": "Kai'Sa cayó al Vacío siendo una niña y sobrevivió siendo la primera humana en adaptarse a ese entorno infernal. El traje de criatura del Vacío que la cubre se fusionó con su piel con el tiempo, convirtiéndola en algo entre humana y criatura. Pasó años en soledad en el Vacío aprendiendo a sobrevivir y luchar. Ahora regresa al mundo de los vivos, pero la gente teme su apariencia extraña. Solo Kassadin, su padre, la reconoce y acepta. Lucha contra el Vacío desde dentro, siendo la única que conoce realmente cómo destruirlo. Fuerte, adaptable e imparable.",
    "habilidades": {
      "P": "Segunda Piel: Sus ataques y los aliados aplican marcas de Plasma. Al 5 marcas, explotan causando daño. Su suit evoluciona según qué stats de items compra.",
      "Q": "Icathian Lluvia: Dispara misiles que se distribuyen entre los enemigos cercanos. Evoluciona con AD suficiente para disparar más y recargar más rápido.",
      "W": "Carga de Vacío: Dispara un proyectil que aplica 2 marcas. Evoluciona con AP para aumentar el daño masivamente.",
      "E": "Supercraga: Gana velocidad de movimiento y de ataque brevemente. Evoluciona con AS para aumentar la duración.",
      "R": "Killer Instinct: Se lanza a velocidad extrema a la posición de cualquier campeón aliado que tenga marcas de Plasma activas, recibiendo un escudo al llegar."
    },
    "build": {
      "items": "Kraken Slayer, Guinsoo's Rageblade, Nashor's Tooth",
      "runas": "Lethal Tempo (Precisión) + Triunfo, Leyenda: Bloodline, Colega de peleas / Sorcery: Absolute Focus, Gathering Storm",
      "hechizos": "Flash + Heal"
    },
    "counters": {
      "fuerte_vs": "Jinx, Ashe, Sivir",
      "debil_vs": "Caitlyn, Draven, Miss Fortune",
      "tips": "Es débil en early antes de completar items. Su fortaleza escala con los items — juega seguro hasta los dos items completos."
    }
  },
  "Katarina": {
    "titulo": "La Hoja Siniestra",
    "rol": "Mid",
    "clase": "Assassin",
    "dificultad": "Alto",
    "lore": "Katarina Du Couteau es la hija mayor del General Du Couteau, uno de los hombres más poderosos de Noxus. Criada para ser asesina desde la infancia, Katarina es la guerrera más letal del imperio. Feroz y directa, desprecia la política y los juegos de poder que tanto fascinan a otros nobles noxianos. Para ella, un objetivo solo se logra cuando la misión ha terminado y el enemigo está muerto. Aunque leal a Noxus, su lealtad principal es a su familia y a sí misma. Su habilidad para teletransportarse de daggers y ejecutar a múltiples enemigos la hace una de las asesinas más temidas del mundo.",
    "habilidades": {
      "P": "Voracidad: Matar o asistir reduce todos los enfriamientos de Katarina. Recoger daggers también reduce los CDs.",
      "Q": "Tiro con Daga: Lanza una daga que rebota entre enemigos y luego cae al suelo.",
      "W": "Preparación: Lanza una daga al aire en su posición actual. Al recogerla o usar E, gana velocidad de ataque.",
      "E": "Zampar: Se teletransporta a una daga, un aliado o un enemigo, infligiendo daño si el objetivo es enemigo.",
      "R": "Muerte Lótus: Gira girando con sus daggers lanzando un torrente de hojas envenenadas a 3 campeones cercanos. Muy alto daño en área."
    },
    "build": {
      "items": "Hextech Rocketbelt, Shadowflame, Rabadon's Deathcap",
      "runas": "Electrocutar (Dominación) + Sabor a sangre, Colección de globos, Cazador implacable / Sorcery: Trascendencia, Gathering",
      "hechizos": "Flash + Ignite"
    },
    "counters": {
      "fuerte_vs": "Twisted Fate, Orianna, Viktor",
      "debil_vs": "Lissandra, Cassiopeia, Galio",
      "tips": "El CC durante su R es su mayor counter. Lissandra la puede congelar, Cassiopeia la petrifica, Galio la interrumpe."
    }
  },
  "Kha'Zix": {
    "titulo": "El Vacío Evolutivo",
    "rol": "Jungle / Mid",
    "clase": "Assassin",
    "dificultad": "Moderado",
    "lore": "Kha'Zix es una criatura del Vacío que emergió al mundo de Runeterra siguiendo el rastro de Rengar, su archienemigo. A diferencia de otras criaturas del Vacío que destruyen ciegamente, Kha'Zix evoluciona absorbiendo las habilidades de sus presas. Cada criatura que caza y devora le otorga nuevas capacidades. Su mayor obsesión es Rengar, el cazador, el único ser que lo ha herido y por ende el único digno de ser devorado. No es malvado en un sentido tradicional — simplemente es el cazador perfecto, guiado por el instinto de cazar, matar y evolucionar.",
    "habilidades": {
      "P": "Adáptate y Supera: Las habilidades de Kha'Zix evolucionan al gastar puntos de Void Assault. Cada evolución potencia una habilidad significativamente.",
      "Q": "Cuchillas del Vacío: Daño en melee. Daño masivo adicional contra objetivos aislados (sin aliados cerca). Evoluciona para aumentar el alcance.",
      "W": "Espinas del Vacío: Dispara espinas en área que explotan después. Evoluciona para ralentizar más y curar a Kha'Zix.",
      "E": "Salto: Salta a una posición. Evoluciona para resetear con kills y lanzar al aire brevemente al aterrizar.",
      "R": "Asalto del Vacío: Entra en modo invisible brevemente 3 veces, ganando velocidad y reduciendo el CD. Evoluciona para añadir una carga extra."
    },
    "build": {
      "items": "Prowler's Claw, Edge of Night, Serpent's Fang",
      "runas": "Electrocutar (Dominación) + Gusto por la sangre, Ojo del globo, Cazador voraz / Sorcery: Trascendencia, Scorch",
      "hechizos": "Flash + Smite"
    },
    "counters": {
      "fuerte_vs": "Amumu, Warwick, Vi",
      "debil_vs": "Rengar, Graves, Master Yi",
      "tips": "Su daño en objetivos aislados es brutalmente alto. La clave es separar al carry del equipo y explotarlo. Pierde si el equipo enemigo está muy agrupado."
    }
  },
  "Leblanc": {
    "titulo": "La Engañosa",
    "rol": "Mid",
    "clase": "Burst",
    "dificultad": "Alto",
    "lore": "LeBlanc es la líder de la Hermandad de la Magia Negra, una organización secreta de hechiceras que manipulan los eventos del mundo desde las sombras. Nadie sabe su verdadero nombre ni su aspecto real — utiliza la ilusión y la decepción como sus herramientas principales. Ha vivido durante siglos adoptando distintas identidades, incluyendo la del Consejo de Noxus durante un tiempo. Es calculadora, manipuladora y absolutamente leal solo a sus propios objetivos. Su poder es la ilusión perfecta: el enemigo nunca sabe qué es real hasta que ya es demasiado tarde.",
    "habilidades": {
      "P": "Espejo de la Ilusión: Al quedar en baja vida, crea un señuelo de sí misma y se vuelve invisible brevemente. El señuelo puede usarse para engañar al enemigo.",
      "Q": "Sigilo: Hace daño mágico al objetivo y lo marca. El siguiente daño de LeBlanc al objetivo se duplica.",
      "W": "Distorsión: Se lanza a una posición causando daño en área. Puede regresar al punto de origen durante unos segundos.",
      "E": "Cadenas de Engaño: Lanza cadenas que inmovilizan al objetivo si no se aleja del área marcada.",
      "R": "Mímica: Copia su última habilidad usada creando una versión potenciada de ella. Pasiva: al activarla sin habilidad previa, crea un clon de LeBlanc."
    },
    "build": {
      "items": "Luden's Tempest, Shadowflame, Rabadon's Deathcap",
      "runas": "Electrocutar (Dominación) + Gusto por la sangre, Ojo del globo, Cazador voraz / Sorcery: Trascendencia, Scorch",
      "hechizos": "Flash + Ignite"
    },
    "counters": {
      "fuerte_vs": "Kassadin early, Veigar, Orianna",
      "debil_vs": "Fizz, Diana, Kassadin late",
      "tips": "Domina el early fuertemente pero pierde relevancia en el late sin ventaja. Muy habilidosa — requiere práctica para el combo."
    }
  },
  "Lee Sin": {
    "titulo": "El Monje Ciego",
    "rol": "Jungle",
    "clase": "Diver",
    "dificultad": "Muy Alto",
    "lore": "Lee Sin es un monje ioniano que quemó sus propios ojos como penitencia por un error devastador: invocó accidentalmente el fuego del dragón que destruyó una aldea inocente en su búsqueda de mayor poder. Desde entonces camina con la vista de la oscuridad, pero ha agudizado sus demás sentidos hasta alcanzar una percepción sobrehumana. Lee Sin ahora dedica su vida a defender Ionia de las amenazas que él mismo podría haber provocado, especialmente luchando contra la invasión noxiana. Su maestría en las artes marciales lo hace devastador en el combate cuerpo a cuerpo.",
    "habilidades": {
      "P": "Guerrero de la Fé: Después de usar una habilidad, los dos siguientes ataques básicos ganan velocidad de ataque y regeneran energía.",
      "Q": "Patada Sónica / Percepción: Primera activación: lanza una onda sónica. Segunda activación: se lanza hacia el objetivo marcado. Resonante",
      "W": "Salvaguarda / Escudo de: Primera activación: salta a un aliado o ward. Segunda: aumenta sustain de vida y hechizos. hierro",
      "E": "Golpe Retumbante /: Primera activación: golpe en área que revela enemigos. Segunda activación: ralentiza a los enemigos revelados. Crepitar",
      "R": "Dragón de Dragones: Patea a un campeón enemigo, enviándolo volando y dañando a todos los enemigos con los que colisione."
    },
    "build": {
      "items": "Eclipse, Black Cleaver, Sterak's Gage",
      "runas": "Conquistador (Precisión) + Triunfo, Leyenda: Tenacidad, Colega de peleas / Inspiración: Cosmic Insight, Entrega de galletas",
      "hechizos": "Destello + Smite"
    },
    "counters": {
      "fuerte_vs": "Amumu, Vi, Hecarim",
      "debil_vs": "Kha'Zix, Evelynn, Graves",
      "tips": "Es muy fuerte en early. Si llega al late game sin ventaja, pierde potencia. Sus juggadas en R son vitales."
    }
  },
  "Leona": {
    "titulo": "La Radiante Guerrera del Alba",
    "rol": "Support",
    "clase": "Vanguard",
    "dificultad": "Bajo",
    "lore": "Leona es una guerrera del Orden del Solari en las Montañas Targon. Desde niña mostró una afinidad extraordinaria con la luz del sol, lo cual la llevó a ascender la montaña sagrada donde fue elegida por el aspecto solar para portar su poder. Ahora lucha en nombre del sol, convencida de que la luz debe guiar y proteger a la humanidad. Es directa, apasionada y completamente devota a su causa. Tiene una relación complicada con Diana, una guerrera lunar que representa la filosofía opuesta. Ambas se enfrentaron y forjaron sus propios caminos hacia la verdad.",
    "habilidades": {
      "P": "Luz Solar: Las habilidades de Leona marcan a los enemigos con Luz Solar. Los ataques de aliados detonan la marca infligiendo daño mágico adicional.",
      "Q": "Escudo del Amanecer: El próximo ataque básico de Leona aturde al objetivo brevemente.",
      "W": "Eclipse Solar: Rodea a Leona de energía solar que reduce el daño entrante. Al finalizar, si hay enemigos cerca, explota causando daño y otorgando tiempo de duración extra.",
      "E": "Tajo Zenith: Lanza una espada de luz en línea que daña a todos los enemigos y hace que Leona se teletransporte al último campeón golpeado.",
      "R": "Destello Solar: Llama una columna de luz del sol. Los enemigos en el centro quedan aturdidos, los del borde ralentizados. Inflige daño en área."
    },
    "build": {
      "items": "Locket of the Iron Solari, Knight's Vow, Shurelya's Battlesong",
      "runas": "Aftershock (Resolve) + Fuente de vida, Pureza de alma, Revitalizar / Inspiración: Entrega de galletas, Cosmic Insight",
      "hechizos": "Flash + Ignite"
    },
    "counters": {
      "fuerte_vs": "Sona, Soraka, Yuumi",
      "debil_vs": "Morgana, Janna, Lulu",
      "tips": "Morgana W bloquea su E. Janna y Lulu pueden desviar su engage con knockups y polimorfos."
    }
  },
  "Lucian": {
    "titulo": "El Purificador",
    "rol": "ADC (Bot) / Mid",
    "clase": "Marksman",
    "dificultad": "Moderado",
    "lore": "Lucian es un Sentinela de la Luz que combate contra las almas corrompidas y los no-muertos usando sus dos pistolas reliquias que canaliza luz purificadora. Su esposa Senna fue atrapada por Thresh dentro de su linterna durante años. Lucian la buscó obsesivamente hasta que finalmente lograron liberarla. Ahora luchan juntos como pareja y como guerreros. Lucian es apasionado, directo y absolutamente decidido. Tiene una rabia controlada que canaliza en precisión letal. El amor por Senna es el centro de su existencia y su mayor fuente de fuerza.",
    "habilidades": {
      "P": "Iluminación: Después de usar una habilidad, el próximo ataque básico dispara dos balas (una de cada pistola).",
      "Q": "Perforador Peligroso: Dispara dos balas en línea recta. Cada bala aplica efectos de ataque. Activa la pasiva.",
      "W": "Ardiente Arden: Dispara una explosión de luz que daña y ralentiza a los enemigos en un área pequeña.",
      "E": "Impulso Relicario: Se lanza en la dirección indicada. Puede usarse en cualquier dirección y activa la pasiva.",
      "R": "La Culpa Elevada: Dispara una ráfaga de balas en línea recta que sigue a un campeón aliado disparando junto a él, aumentando el daño con cada aliado que participe."
    },
    "build": {
      "items": "Eclipse, The Collector, Infinity Edge",
      "runas": "Lethal Tempo o Conquistador / Triunfo, Leyenda: Bloodline, Colega de peleas / Sorcery: Absolute Focus, Gathering Storm",
      "hechizos": "Flash + Heal"
    },
    "counters": {
      "fuerte_vs": "Jinx, Ashe, Kog'Maw",
      "debil_vs": "Caitlyn, Draven, Varus",
      "tips": "Muy fuerte en early por su mobilidad y pasiva. Cae un poco en late frente a ADC de más alcance."
    }
  },
  "Lulu": {
    "titulo": "La Hada Endiablada",
    "rol": "Support / Mid",
    "clase": "Enchanter",
    "dificultad": "Moderado",
    "lore": "Lulu es una yordle que pasó tanto tiempo en el reino feérico de Bandle City que perdió la noción del tiempo mortal. Regresó al mundo físico completamente desconcertada por las reglas humanas, acompañada de Pix, su amigo feérico invisible que solo ella puede ver. Lulu ve la magia como un juego delicioso y usa sus poderes de forma impulsiva y creativa, sin malicia pero a veces con resultados imprevisibles. Transforma enemigos en ardillas, encoge gigantes, hace crecer aliados hasta tamaños colosales. El mundo le parece infinitamente divertido y no entiende por qué los demás no ven la gracia en sus travesuras.",
    "habilidades": {
      "P": "Pix: Compañero Feérico: Pix dispara junto a Lulu con cada ataque. Los ataques de aliados que toca Lulu con E también activan a Pix.",
      "Q": "Disparos Mágicos: Lulu y Pix disparan proyectiles que convergen. Ralentiza a los enemigos impactados.",
      "W": "¿Qué tal esto?: Convierte a un enemigo en una ardilla inofensiva durante 1.5 segundos (polimorfa). O potencia a un aliado dándole velocidad de movimiento.",
      "E": "Escudo: Otorga un escudo a un aliado que absorbe daño. Pix se mueve al aliado potenciado y dispara junto a sus ataques brevemente.",
      "R": "¡Crece, Crece!: Hace crecer a un aliado masivamente, dándole vida extra, ralentizando y lanzando al aire a los enemigos cercanos al crecimiento."
    },
    "build": {
      "items": "Moonstone Renewer, Staff of Flowing Water, Ardent Censer",
      "runas": "Guardián (Resolve) + Fuente de vida, Pureza de alma, Revitalizar / Inspiración: Entrega de galletas, Cosmic Insight",
      "hechizos": "Flash + Exhaust"
    },
    "counters": {
      "fuerte_vs": "Leona, Nautilus, Blitzcrank",
      "debil_vs": "Brand, Zyra, Vel'Koz",
      "tips": "Contrarresta perfectamente los dives al ADC. Pierde contra supports con mucho daño que la presionan en línea."
    }
  },
  "Lux": {
    "titulo": "La Dama de Luminosidad",
    "rol": "Mid / Support",
    "clase": "Burst / Artillery",
    "dificultad": "Bajo",
    "lore": "Luxanna Crownguard es la hija menor de la noble familia Crownguard de Demacia, una nación que prohíbe y persigue a los usuarios de magia. Paradójicamente, Lux nació con el poderoso don de manipular la luz. Ha logrado ocultar este secreto durante años actuando como diplomática y embajadora del reino, mientras en secreto perfecciona el control de su magia. Aunque ama a su familia y a Demacia, vive con el terror constante de ser descubierta. Su personalidad brillante y optimista contrasta con el peso de su secreto más oscuro.",
    "habilidades": {
      "P": "Iluminación: Las habilidades de Lux marcan a los enemigos. Un ataque básico o la R detonan la marca infligiendo daño mágico adicional.",
      "Q": "Prisión de luz: Lanza un orbe de luz que inmoviliza hasta 2 enemigos.",
      "W": "Esfera prismatic: Lanza su varita hacia adelante y regresa, otorgando escudos a los aliados en ambos sentidos.",
      "E": "Singularidad de luz: Lanza una esfera de energía que ralentiza en zona. Puede detonarla para infligir daño en área.",
      "R": "Laser de Luz Final: Dispara un enorme rayo láser a lo largo de un carril que inflige daño masivo a todos los enemigos en su trayectoria."
    },
    "build": {
      "items": "Luden's Tempest, Shadowflame, Rabadon's Deathcap",
      "runas": "Arcane Comet (Sorcery) + Manaflow Band, Trascendencia, Gathering Storm / Inspiración: Entrega de galletas, Cosmic Insight",
      "hechizos": "Flash + Ignite (mid) o Exahust/Teleport (support)"
    },
    "counters": {
      "fuerte_vs": "Twisted Fate, Veigar, Xerath",
      "debil_vs": "Zed, Talon, Fizz",
      "tips": "Vulnerable a assassins que se la saltan. Necesita buen posicionamiento y visión en el mapa."
    }
  },
  "Malphite": {
    "titulo": "El Fragmento del Monolito",
    "rol": "Top / Support",
    "clase": "Vanguard",
    "dificultad": "Muy Bajo",
    "lore": "Malphite es un fragmento del gran monolito pétreo que alguna vez cubrió Runeterra. Cuando el mundo fue corrompido por la magia del Vacío, Malphite quedó dañado y fragmentado, perdiendo gran parte de su conexión con la tierra. Ahora vaga buscando restaurar el orden en un mundo caótico. Es un ser antiguo y estoico que observa la volatilidad humana con perplejidad, incapaz de comprender por qué los seres de carne son tan impredecibles. Lucha contra el caos porque para él la roca simboliza permanencia y estabilidad, dos cosas que el mundo necesita desesperadamente.",
    "habilidades": {
      "P": "Armadura de Granito: Genera un escudo de roca equivalente al 10% de su vida máxima. Se recarga si no recibe daño por un tiempo.",
      "Q": "Rodar Peñasco: Lanza un fragmento de roca que roba velocidad de movimiento al objetivo.",
      "W": "Fragmentación Brutal: Pasiva: aumenta armadura. Activa: el próximo ataque golpea en área frontal.",
      "E": "Terreno Pedregoso: Golpea el suelo en área infligiendo daño mágico y reduciendo la velocidad de ataque de los enemigos.",
      "R": "Imparable Fuerza: Se lanza al cielo y cae sobre un punto objetivo, lanzando al aire a todos los enemigos en el área de impacto."
    },
    "build": {
      "items": "Sunfire Aegis, Thornmail, Warmog's Armor",
      "runas": "Correr de piedra (Resolve) + Demolish, Condicionamiento, Revitalizar / Inspiración: Cosmic Insight, Entrega de galletas",
      "hechizos": "Flash + Teleport (Top) o Flash + Ignite (Support)"
    },
    "counters": {
      "fuerte_vs": "Yasuo, Yone, Irelia",
      "debil_vs": "Vayne, Fiora, Kennen",
      "tips": "Pierde contra ranged que lo kiten antes del R. Vayne hace daño verdadero que ignora su armadura."
    }
  },
  "Master Yi": {
    "titulo": "El Maestro de Wuju",
    "rol": "Jungle",
    "clase": "Skirmisher",
    "dificultad": "Bajo",
    "lore": "Master Yi es el último sobreviviente del pueblo de Wuju en Ionia, masacrado por los invasores noxianos. Como guardián de las artes marciales del estilo Wuju, Yi fue enviado fuera de la aldea antes del ataque para preservar el conocimiento. Al regresar y encontrar todo destruido, cayó en una profunda melancolía de la cual solo salió gracias a años de meditación. Ahora entrena a otros en el arte de Wuju para que su cultura no muera con él. Cuando lucha, sus ojos se multiplican por las lentes de su casco, permitiéndole ver todo simultáneamente y actuar con velocidad sobrehumana.",
    "habilidades": {
      "P": "Doble Golpe: Cada 7 ataques básicos, Master Yi golpea dos veces. Se reinicia más rápido con habilidades.",
      "Q": "Golpe Alfa: Se vuelve intangible y golpea a hasta 4 objetivos rápidamente. Puede reaparecer en cualquier objetivo golpeado. Resetea con kills/assists.",
      "W": "Meditación: Medita reduciendo masivamente el daño recibido y curándose. Acumula su pasiva durante la meditación.",
      "E": "Arte de Wuju: Pasiva: daño verdadero adicional en ataques. Activa: potencia el daño verdadero durante un tiempo.",
      "R": "Highlander: Gana masivamente velocidad de movimiento y de ataque. Inmune a ralentizaciones. Las kills/assists renuevan el CD."
    },
    "build": {
      "items": "Kraken Slayer, Wit's End, Guinsoo's Rageblade",
      "runas": "Lethal Tempo (Precisión) + Triunfo, Leyenda: Alacrity, Colega de peleas / Sorcery: Absolute Focus, Gathering Storm",
      "hechizos": "Flash + Smite"
    },
    "counters": {
      "fuerte_vs": "Amumu, Warwick, Hecarim",
      "debil_vs": "Rammus, Malzahar, Jax",
      "tips": "Rammus lo contra-tankea perfectamente. Malzahar lo suprime en su R. Jax gana el duelo 1v1. Necesita snowball para ser efectivo."
    }
  },
  "Miss Fortune": {
    "titulo": "La Prima Fortuna",
    "rol": "ADC (Bot)",
    "clase": "Marksman",
    "dificultad": "Bajo",
    "lore": "Sarah Fortune es la cazarrecompensas más temida de Bilgewater. De niña presenció el asesinato de su madre a manos de Gangplank, el rey pirata de Bilgewater. Desde ese momento dedicó su vida a prepararse para vengarse. Años después orquestó una elaborada trampa que derrocó a Gangplank y arrasó con su armada. Ahora mantiene el equilibrio en Bilgewater desde las sombras, usando su encanto y sus dos pistolas — Love y Hate — para conseguir sus objetivos. Es calculadora, encantadora y absolutamente despiadada cuando se trata de sus enemigos.",
    "habilidades": {
      "P": "La Balada del Amor: El primer ataque contra un objetivo nuevo inflige daño adicional. Moverse sin atacar aumenta la velocidad de movimiento.",
      "Q": "Balas de Doble Disparo: Dispara dos balas rápidas al objetivo. La segunda bala tiene daño adicional si golpea al mismo objetivo.",
      "W": "Lluvia de Sangre: Pasiva: velocidad de ataque extra. Activa: potencia el siguiente Q para que perfore a todos los enemigos en línea.",
      "E": "Hacerse el Muerto: Rodea a MF de una nube que ralentiza a los enemigos dentro y otorga a MF velocidad extra al salir.",
      "R": "Lluvia de Balas: Canaliza un diluvio de balas en un área cónica frente a ella. Balas masivas de daño durante toda la canalización. Puede moverse pero no atacar."
    },
    "build": {
      "items": "Kraken Slayer, Runaan's Hurricane, Infinity Edge",
      "runas": "Lethal Tempo (Precisión) + Triunfo, Leyenda: Bloodline, Colega de peleas / Sorcery: Absolute Focus, Gathering Storm",
      "hechizos": "Flash + Heal"
    },
    "counters": {
      "fuerte_vs": "Jinx, Ashe, Sivir",
      "debil_vs": "Draven, Lucian, Tristana",
      "tips": "Su R puede ser interrumpida — necesita protección para canalizarla. Pierde ante ADC móviles que la presionan directamente."
    }
  },
  "Morgana": {
    "titulo": "La Caída del Ángel",
    "rol": "Support / Mid",
    "clase": "Catcher",
    "dificultad": "Bajo",
    "lore": "Morgana y Kayle son gemelas y aspectos opuestos de la justicia divina. Mientras Kayle representa la justicia implacable y la ley, Morgana representa la misericordia y la redención. Cuando su madre Aspect of Justice las abandonó, las dos hermanas interpretaron el evento de formas opuestas. Morgana eligió quedarse entre los mortales, adoptar su oscuridad y encontrar belleza en sus imperfecciones. Se cortó las propias alas para anclarse al mundo humano. Ahora protege a quienes otros juzgarían como perdidos, creyendo que todos merecen una segunda oportunidad.",
    "habilidades": {
      "P": "Alma Oscura: Morgana se cura por un porcentaje del daño que inflige con habilidades a campeones, grandes monstruos y súbditos del cuartel.",
      "Q": "Lazo oscuro: Proyectil lento que inmoviliza al primer enemigo impactado por 2-3 segundos. El inmovilizado más largo del juego.",
      "W": "Tierra Torturada: Crea una zona de tierra oscura que daña a los enemigos dentro. Daño adicional a objetivos con vida baja.",
      "E": "Escudo negro: Otorga un escudo mágico a un aliado que absorbe daño mágico e inmuniza contra CC mágico.",
      "R": "Abrazo oscuro: Ata cadenas a todos los campeones cercanos. Después de 3 segundos, los enemigos que no se alejen quedan aturdidos y dañados."
    },
    "build": {
      "items": "Locket of the Iron Solari, Rylai's Crystal Scepter, Shadowflame",
      "runas": "Arcane Comet (Sorcery) + Flujo de maná, Trascendencia, Gathering Storm / Inspiración: Entrega de galletas, Cosmic Insight",
      "hechizos": "Flash + Ignite o Exhaust"
    },
    "counters": {
      "fuerte_vs": "Blitzcrank, Thresh, Leona",
      "debil_vs": "Lux, Brand, Zyra",
      "tips": "Su E bloquea los ganchos de Blitz y Thresh, haciendo que su laning sea segura. Pierde contra mages de burst puro que la matan antes de que active sus habilidades."
    }
  },
  "Nami": {
    "titulo": "La Tidecaller",
    "rol": "Support",
    "clase": "Enchanter",
    "dificultad": "Moderado",
    "lore": "Nami es una marid, una especie de sirena que habita en los mares de Runeterra. Su tribu depende de un intercambio sagrado con los terrestres: cada siglo deben entregar un Tidecaller para recibir una Moonstone que mantiene su ciudad bajo el agua segura. Cuando ningún campeón terrestre se presentó para el intercambio, Nami tomó la misión ella misma y salió del océano. Ahora busca cumplir su deber y regresar a su pueblo, pero en el camino ha descubierto que el mundo de la superficie es más complicado de lo que imaginaba.",
    "habilidades": {
      "P": "Fluyente: Los aliados tocados por las habilidades de Nami ganan velocidad de movimiento temporalmente.",
      "Q": "Burbuja Acuática: Lanza una burbuja que lanza al aire al primer enemigo que toca. Requiere buena puntería.",
      "W": "Marea Curativa: Lanza una ola que rebota entre aliados y enemigos. Cura a aliados y daña a enemigos alternadamente.",
      "E": "Corriente de Marea: Potencia los ataques de un aliado para que ralenticen y dañen con magia por un número limitado de golpes.",
      "R": "Maremoto: Convoca una enorme ola que viaja por el mapa, ralentizando y lanzando al aire a los enemigos a su paso. El efecto aumenta con la distancia."
    },
    "build": {
      "items": "Moonstone Renewer, Staff of Flowing Water, Ardent Censer",
      "runas": "Cometa Arcano (Sorcery) + Flujo de maná, Trascendencia, Gathering Storm / Inspiración: Entrega de galletas, Cosmic Insight",
      "hechizos": "Flash + Exhaust o Ignite"
    },
    "counters": {
      "fuerte_vs": "Soraka, Sona, Yuumi",
      "debil_vs": "Blitzcrank, Leona, Thresh",
      "tips": "Pierde contra supports de hard engage que se le van encima antes de que pueda curar. Necesita espacio para ser efectiva."
    }
  },
  "Nasus": {
    "titulo": "El Curador de las Arenas",
    "rol": "Top",
    "clase": "Juggernaut",
    "dificultad": "Bajo",
    "lore": "Nasus es un ser inmortal con apariencia de dios-chacal que fue en otro tiempo el gran bibliotecario del Imperio Shurima. Guardó el conocimiento de esa civilización durante milenios. Cuando Shurima cayó quedó atrapado en el mundo, viendo pasar siglos de historia humana con la paciencia infinita de un ser que sabe que el tiempo siempre está de su lado. Tiene una relación complicada y dolorosa con su hermano Renekton, quien enloqueció durante el tiempo que pasaron atrapados juntos. Nasus encarna la sabiduría y el tiempo como poderes absolutos — todo llega si se espera suficiente.",
    "habilidades": {
      "P": "Alma del Alma: Al matar unidades con Q, Nasus acumula pilas permanentes de daño. Con suficientes pilas (400+) su Q hace daño devastador.",
      "Q": "Fractura de Alma: Golpe potenciado que hace daño adicional basado en las pilas acumuladas. Farmear con Q es la mecánica central del personaje.",
      "W": "Marchitar: Reduce masivamente la velocidad de ataque y de movimiento de un objetivo durante varios segundos.",
      "E": "Pestilencia Espiritual: Crea un área de energía espiritual que drena el espíritu de los enemigos y reduce su resistencia mágica.",
      "R": "La Furia de las Arenas: Nasus se transforma, aumentando masivamente su tamaño, vida, regeneración y aura de daño. Dura varios segundos."
    },
    "build": {
      "items": "Sunfire Aegis, Spirit Visage, Warmog's Armor",
      "runas": "Sorbevidas (Resolve) + Demolish, Condicionamiento, Revitalizar / Inspiración: Entrega de galletas, Cosmic Insight",
      "hechizos": "Flash + Teleport o Ghost"
    },
    "counters": {
      "fuerte_vs": "Malphite, Garen, Singed",
      "debil_vs": "Vayne, Teemo, Fiora",
      "tips": "Vayne hace daño verdadero que ignora su tanqueo. Teemo lo ciega impidiendo el farmeo del Q. En early es débil — aprovecha antes de que acumule pilas."
    }
  },
  "Nautilus": {
    "titulo": "El Titán de las Profundidades",
    "rol": "Support / Jungle",
    "clase": "Vanguard",
    "dificultad": "Bajo",
    "lore": "Nautilus fue un marinero que fue traicionado por su capitán y arrojado al fondo del mar como sacrificio. En las oscuras profundidades, algo antiguo y hambriento lo encontró y fusionó su cuerpo con una armadura ciclópea de hierro oxidado. Ahora Nautilus camina por los fondos marinos y sube a la superficie, buscando a quienes le fallaron. La armadura lo mantiene vivo pero también es su prisión. No puede quitársela. Solo recuerda vagamente quién fue antes, y esa memoria de su traición lo impulsa a buscar justicia, aunque ya no sabe bien contra quién.",
    "habilidades": {
      "P": "Rastrear profundidades: El primer ataque básico contra un objetivo lo inmoviliza brevemente. No puede repetirse en el mismo objetivo por un tiempo.",
      "Q": "Carga de Dreadnought: Lanza su ancla encadenada. Si golpea un enemigo, lo jala hacia Nautilus y Nautilus hacia él. Si golpea terreno, Nautilus se jala hacia el terreno.",
      "W": "Escudo de mareas: Genera un escudo. Mientras el escudo esté activo, los ataques básicos dañan a todos los enemigos cercanos al objetivo.",
      "E": "Arrecife de corales: Genera explosiones de agua alrededor que ralentizan y dañan a los enemigos cercanos.",
      "R": "Profundidades: Dispara una carga submarina que persigue a un campeón enemigo. Lanza al aire a los enemigos que atraviesa y aturde al objetivo."
    },
    "build": {
      "items": "Locket of the Iron Solari, Shurelya's Battlesong, Warmog's Armor",
      "runas": "Aftershock (Resolve) + Fuente de vida, Pureza de alma, Revitalizar / Inspiración: Entrega de galletas, Cosmic Insight",
      "hechizos": "Flash + Ignite o Exhaust"
    },
    "counters": {
      "fuerte_vs": "Sona, Soraka, Yuumi",
      "debil_vs": "Morgana, Lulu, Janna",
      "tips": "Morgana bloquea su Q con el E. Lulu puede polimorfarla durante su engage. Janna puede dispersar su equipo con su R."
    }
  },
  "Orianna": {
    "titulo": "La Dama de Clockwork",
    "rol": "Mid",
    "clase": "Burst",
    "dificultad": "Alto",
    "lore": "Orianna es una mujer que fue reconstruida como autómata por su padre, el inventor Corin Reveck, después de que enfermedades causadas por la contaminación de Zaun dañaran su cuerpo irreparablemente. Corin reemplazó sus partes dañadas con piezas mecánicas hasta que casi nada quedó de su cuerpo original. Ahora Orianna existe entre los mundos de lo humano y lo mecánico, acompañada de su fiel esfera que contiene parte de su alma original. Aunque parece fría y calculadora, en el fondo mantiene la curiosidad y el amor por bailar que tenía cuando era humana.",
    "habilidades": {
      "P": "Carga Mecánica: Los ataques básicos de Orianna infligen daño mágico adicional acumulable.",
      "Q": "Ataque: Lanzar la Bola: Envía su esfera a una posición, dañando a los enemigos que atraviesa.",
      "W": "Ataque: Desestabilizar: Crea un campo de energía en la bola que daña, ralentiza y acelera aliados/enemigos respectivamente.",
      "E": "Ataque: Proteger: Mueve la bola a un aliado y le otorga un escudo. La bola permanece con el aliado.",
      "R": "Ataque: Triturar: La esfera crea una onda expansiva que atrae a todos los enemigos cercanos al centro y los lanza al aire. Uno de los mejores ultimates de teamfight del juego."
    },
    "build": {
      "items": "Luden's Tempest, Shadowflame, Rabadon's Deathcap",
      "runas": "Arcane Comet o Phase Rush (Sorcery) + Flujo de maná, Trascendencia, Gathering Storm / Inspiración: Entrega de galletas,",
      "hechizos": "Flash + Ignite o Teleport"
    },
    "counters": {
      "fuerte_vs": "Twisted Fate, Veigar, Zilean",
      "debil_vs": "Zed, Talon, LeBlanc",
      "tips": "Los asesinos que se le van encima la matan antes de que use su R. Necesita que su equipo esté cerca para el combo."
    }
  },
  "Renekton": {
    "titulo": "El Carnicero de las Arenas",
    "rol": "Top",
    "clase": "Diver",
    "dificultad": "Bajo",
    "lore": "Renekton es el hermano guerrero de Nasus, un dios-cocodrilo de Shurima que enloqueció durante el tiempo que pasó atrapado con Xerath en la tumba del Ascendido. La rabia y la oscuridad de Xerath carcomieron su mente durante siglos hasta que Renekton salió completamente perturbado, incapaz de distinguir amigo de enemigo. Su furia es ahora su único estado permanente. Antes era el campeón guerrero más disciplinado de Shurima, el escudo de su hermano. Ahora es su mayor amenaza. La tragedia de Renekton es ser consciente a ratos de lo que perdió.",
    "habilidades": {
      "P": "Rabia: Renekton genera Rabia al atacar. Con 50+ rabia, sus habilidades consumen rabia para versiones potenciadas más fuertes.",
      "Q": "Filo Curvado: Golpe en área que cura. Con rabia: cura más y daña más.",
      "W": "Dominio Despiadado: Stun melee en área. Con rabia: stun más largo y daño extra.",
      "E": "Corte de Slice and Dice: Dos dashes en la misma dirección. El primer dash aplica reducción de armadura, el segundo hace daño. Con rabia: daño adicional en el segundo dash.",
      "R": "Dominio de la Ira: Renekton crece y genera una tormenta de arena que daña en área continuamente. Gana vida adicional masiva durante el R."
    },
    "build": {
      "items": "Eclipse, Black Cleaver, Death's Dance",
      "runas": "Conquistador (Precisión) + Triunfo, Leyenda: Tenacidad, Colega de peleas / Sorcery: Trascendencia, Gathering Storm",
      "hechizos": "Flash + Ignite"
    },
    "counters": {
      "fuerte_vs": "Nasus, Malphite, Garen early",
      "debil_vs": "Fiora, Camille, Garen late",
      "tips": "Bullying de early game puro. Si no cierra antes del late pierde relevancia. El W al 50+ rabia hace stun de 1.5 segundos — muy poderoso en 1v1."
    }
  },
  "Ryze": {
    "titulo": "El Mago Abismal",
    "rol": "Mid / Top",
    "clase": "Battlemage",
    "dificultad": "Muy Alto",
    "lore": "Ryze es el mago más poderoso de Runeterra y uno de sus seres más antiguos. Lleva siglos viajando por el mundo recogiendo las Runas Mundiales, fragmentos del poder original de creación que, si cayeran en manos equivocadas, podrían destruir el mundo. Fue estudiante y luego maestro del mago Xerath (antes de su corrupción). El peso de su responsabilidad lo ha marcado profundamente — es serio, casi sombrío, tatuado con runas que lo consumen desde adentro. No busca poder ni gloria: solo quiere mantener el mundo a salvo de un poder que nadie debería tener, ni siquiera él mismo.",
    "habilidades": {
      "P": "Maestro de las Runas: El maná de Ryze potencia su daño. Los items de maná le dan más daño de habilidad que a otros magos.",
      "Q": "Explosión de Runas: Proyectil de daño rápido con CD muy corto. El CD se reduce si las demás habilidades están activas.",
      "W": "Lazo Rúnico: Inmoviliza al objetivo brevemente.",
      "E": "Dispersión Rúnica: Daña al objetivo y rebota a los enemigos cercanos si el objetivo está inmovilizado o ralentizado.",
      "R": "Brecha de Destino: Crea un portal que teletransporta a todos los aliados cercanos a una ubicación objetivo. Después de 2 usos se potencia."
    },
    "build": {
      "items": "Seraph's Embrace, Shadowflame, Rabadon's Deathcap",
      "runas": "Mundiales, fragmentos del poder original de creación que, si cayeran en manos equivocadas, podrían",
      "hechizos": "Flash + Ignite o Teleport"
    },
    "counters": {
      "fuerte_vs": "Kassadin early, Viktor, Orianna",
      "debil_vs": "Zed, Talon, LeBlanc",
      "tips": "Curva de aprendizaje altísima. Muy difícil de dominar pero devastador en buenas manos. Los asesinos lo explotan fácilmente si no tiene distancia."
    }
  },
  "Singed": {
    "titulo": "El Alquimista Enloquecido",
    "rol": "Top",
    "clase": "Specialist",
    "dificultad": "Moderado",
    "lore": "Singed fue el discípulo más brillante del alquimista Warwick (antes de que Warwick se convirtiera en bestia). Es el químico más peligroso de Zaun, obsesionado con sus experimentos más allá de cualquier límite ético o moral. Para probar sus pociones ha experimentado en sí mismo y en otros sin escrúpulos. Su cuerpo, saturado de años de exposición a sus propias sustancias, ya no puede ser considerado completamente humano. Deja una estela de veneno humeante dondequiera que va. No le importa ganar o perder batallas formales — solo le importa el resultado de sus experimentos.",
    "habilidades": {
      "P": "Recuperación Química: Singed gana velocidad de movimiento temporal cuando pasa cerca de campeones enemigos.",
      "Q": "Rastro de Veneno: Activa para dejar una estela de gas venenoso. Los enemigos que pasan por ella son envenenados.",
      "W": "Pantano Mefítico: Lanza una poción al suelo que ralentiza masivamente a los enemigos dentro.",
      "E": "Lanzar: Lanza al enemigo objetivo por encima de su hombro. El enemigo lanzado caerá en el gas venenoso si está activo.",
      "R": "Psicosis Química: Bebe una poción que aumenta masivamente todas sus estadísticas: velocidad, armadura, MR, regeneración, daño."
    },
    "build": {
      "items": "Rylai's Crystal Scepter, Demonic Embrace, Cosmic Drive",
      "runas": "Conquistador o Arcane Comet / Triunfo, Leyenda: Tenacidad, Último soporte / Sorcery: Trascendencia, Gathering Storm",
      "hechizos": "Flash + Fantasmal (Ghost) — Ghost es casi obligatorio en Singed"
    },
    "counters": {
      "fuerte_vs": "Garen, Malphite, Nasus",
      "debil_vs": "Vayne, Fiora, Kayle",
      "tips": "Los ranged que no lo persiguen lo neutralizan. Su principal ventaja es que los enemigos intenten seguirlo."
    }
  },
  "Soraka": {
    "titulo": "La Guardiana de las Estrellas",
    "rol": "Support",
    "clase": "Enchanter",
    "dificultad": "Bajo",
    "lore": "Soraka era una ser celestial que vivía en el espacio entre las estrellas, observando el mundo mortal con curiosidad. Un día descendió para explorar y fue atacada por Warwick, quien intentó devorar su magia. Para sobrevivir usó su poder celestial de forma que la hizo cada vez más mortal, anclándola al mundo terrenal. Ahora vaga como una figura casi-mortal con cuernos y piel de galaxia, usando su capacidad de curación para aliviar el sufrimiento humano. Pero cada vez que cura con toda su fuerza, parte de su esencia celestial se pierde. Paga un precio físico por cada vida que salva.",
    "habilidades": {
      "P": "Gracia de las Estrellas: Soraka corre más rápido hacia aliados con poca vida.",
      "Q": "Viento Estelar: Lluvia de estrellas en área que daña, ralentiza y marca a los enemigos. Si golpea a campeones marcados cura a Soraka.",
      "W": "Astral Infusión: Cura masivamente a un aliado a costa de la propia vida de Soraka. No puede usarse si Soraka está en zona de peligro de vida.",
      "E": "Equinox: Crea una zona de silencio que daña. Los enemigos dentro no pueden usar habilidades. Al finalizar, los que siguen dentro quedan inmovilizados.",
      "R": "Deseo: Cura instantáneamente a todos los aliados en el mapa. Cura más a aliados con poca vida. Elimina el efecto Grievous Wounds primero."
    },
    "build": {
      "items": "Moonstone Renewer, Redemption, Ardent Censer",
      "runas": "Guardián (Resolve) + Fuente de vida, Pureza de alma, Revitalizar / Inspiración: Entrega de galletas, Cosmic Insight",
      "hechizos": "Flash + Exhaust o Ignite"
    },
    "counters": {
      "fuerte_vs": "Sona, Nami, Yuumi",
      "debil_vs": "Blitzcrank, Brand, Zyra",
      "tips": "El Grievous Wounds (Morellonomicon, etc.) reduce su curación al 40%. Los supports agresivos que la atacan directamente la neutralizan."
    }
  },
  "Syndra": {
    "titulo": "La Soberana Oscura",
    "rol": "Mid",
    "clase": "Burst",
    "dificultad": "Moderado",
    "lore": "Syndra es una maga de Ionia con un poder mágico tan inmenso que desde niña fue considerada peligrosa y reprimida por sus propios maestros. Creció sintiendo su poder ser encadenado por quienes decían protegerla. Cuando finalmente rompió esas cadenas y mató a su maestro en un arrebato de rabia, decidió que nadie volvería a limitarla jamás. Su filosofía es simple: el poder mágico no debe ser limitado — debe crecer sin restricciones. Es fría, determinada y absolutamente convencida de su superioridad. Su poder de manipular orbes de energía oscura es únicamente suyo, sin igual en Runeterra.",
    "habilidades": {
      "P": "Poder Trascendente: Cada habilidad aumenta su AP pasivamente al nivel 16, desbloqueando el poder completo de su R.",
      "Q": "Bola Oscura: Dispara una bola de energía que deja una esfera en el suelo para otras habilidades.",
      "W": "Fuerza de Voluntad: Recoge una esfera o unidad enemiga pequeña y puede lanzarla causando daño y ralentizando.",
      "E": "Dispersión: Aturde a todos los enemigos en una línea. Las esferas cercanas también aturden a los que tocan.",
      "R": "Unleashed Power: Lanza todas las esferas cercanas contra un objetivo, causando daño masivo por cada esfera lanzada. En nivel 16 con pasiva cargada, puede matar a cualquier carry instantáneamente."
    },
    "build": {
      "items": "Luden's Tempest, Shadowflame, Rabadon's Deathcap",
      "runas": "Phase Rush o Arcane Comet / Flujo de maná, Trascendencia, Gathering Storm / Inspiración: Entrega de galletas",
      "hechizos": "Flash + Ignite"
    },
    "counters": {
      "fuerte_vs": "Veigar, Orianna, Viktor",
      "debil_vs": "Zed, LeBlanc, Talon",
      "tips": "Necesita tiempo para preparar sus esferas antes del combo. Los asesinos que la saltan antes de que prepare no le dan tiempo de reaccionar."
    }
  },
  "Thresh": {
    "titulo": "El Carcelero de Cadenas",
    "rol": "Support",
    "clase": "Catcher / Warden",
    "dificultad": "Alto",
    "lore": "Thresh es una entidad espectral que alguna vez fue humano, un carcelero de los Isles de las Sombras. En vida fue un maestro de la tortura y el tormento, tan cruento que la magia oscura de las Isles lo transformó en un ser de maldad pura. Ahora vaga por el mundo como un espectro encadenado, coleccionando las almas de aquellos que derrota, atrapándolas en su linterna para atormentarlas eternamente. Se deleita en infligir sufrimiento psicológico, a veces dando esperanza a sus víctimas solo para arrebatársela, tal como lo hace con su gancho: ofreciendo su linterna como rescate antes de encadenar a sus presas.",
    "habilidades": {
      "P": "Condena: Thresh puede recoger almas de enemigos muertos. Cada alma otorga armadura y poder de habilidad permanentes.",
      "Q": "Sentencia de Muerte: Lanza su hoz encadenada. Si golpea, suspende al enemigo y puede reactivarse para ir hacia él.",
      "W": "Caja oscura: Lanza su linterna a un aliado. El aliado puede hacer clic para teletransportarse hacia Thresh.",
      "E": "Flejo: Pasiva: acumula daño extra en ataques básicos. Activa: barre con su cadena, empujando o jalando a los enemigos.",
      "R": "La caja: Crea una prisión de muros espectrales alrededor de los enemigos. El primer muro que rompen los ralentiza masivamente."
    },
    "build": {
      "items": "Locket of the Iron Solari, Shurelya's Battlesong, Redemption",
      "runas": "Guardia (Resolve) + Fuente de vida, Pureza de alma, Revitalizar / Inspiración: Entrega de galletas, Perspicacia cósmica",
      "hechizos": "Flash + Ignite o Exhaust"
    },
    "counters": {
      "fuerte_vs": "Yuumi, Soraka, Janna",
      "debil_vs": "Blitzcrank, Nautilus, Leona",
      "tips": "Pierde contra supports más agresivos que lo atacan antes de que él pueda posicionarse. Necesita el gancho para impactar."
    }
  },
  "Twitch": {
    "titulo": "La Plaga Susurrante",
    "rol": "ADC (Bot) / Jungle",
    "clase": "Marksman",
    "dificultad": "Moderado",
    "lore": "Twitch es una rata mutante de las alcantarillas de Zaun que fue expuesta a químicos que le dieron inteligencia y conciencia de sí mismo. Vive en las cloacas de la ciudad recogiendo 'tesoros' que los humanos tiran como basura. No es malvado — simplemente ve el mundo de forma diferente a los humanos que lo rechazan y temen. Sus venenos naturales y la ballesta que construyó con desechos lo hacen letal. Tiene una curiosidad genuina sobre el mundo humano desde su perspectiva única del subsuelo. Huele horrible y le encanta.",
    "habilidades": {
      "P": "Bubónica Plaga: Sus ataques aplican Veneno acumulable. Al 6 cargas, el enemigo explota recibiendo daño masivo por cada carga.",
      "Q": "Emboscada: Se vuelve invisible durante varios segundos y gana velocidad de movimiento. Al salir del sigilo gana velocidad de ataque masiva.",
      "W": "Veneno Venenoso: Contamina a todos los enemigos cercanos que tengan veneno, ralentizándolos y forzando que explote su veneno rápidamente.",
      "E": "Cámara de Gas Tóxico: Lanza un tarro de veneno en área que contamina a todos los enemigos dentro.",
      "R": "Diluvio de Balas: Sus ataques básicos perforan a todos los enemigos en línea durante la duración, con alcance masivamente aumentado."
    },
    "build": {
      "items": "Kraken Slayer, Runaan's Hurricane, Infinity Edge",
      "runas": "Lethal Tempo (Precisión) + Triunfo, Leyenda: Bloodline, Colega de peleas / Sorcery: Absolute Focus, Gathering Storm",
      "hechizos": "Flash + Heal"
    },
    "counters": {
      "fuerte_vs": "Jinx, Ashe, Kog'Maw",
      "debil_vs": "Draven, Caitlyn, Miss Fortune",
      "tips": "Necesita buenos reflejos para usar el Q para escapar. Su R requiere posicionamiento perfecto — si está bien ubicado en teamfight puede hacer daño a todo el equipo."
    }
  },
  "Veigar": {
    "titulo": "El Maestro Diminuto del Mal",
    "rol": "Mid / Support",
    "clase": "Burst",
    "dificultad": "Bajo",
    "lore": "Veigar es un yordle de Bandle City que decidió convertirse en un maestro del mal oscuro. El problema es que los yordles son fundamentalmente incapaces de ser malvados de verdad, así que sus intentos de villanía resultan adorablemente inofensivos para cualquiera que no sea el objetivo de sus hechizos. Lleva un sombrero enorme y un bastón imponente y practica su risa malvada con dedicación. Estuvo encarcelado en una prisión noxiana durante décadas, lo que realmente lo endureció. Ahora tiene poder mágico genuinamente escalable al infinito y una obsesión genuina por ser el peor villano de la historia, aunque nadie lo toma muy en serio.",
    "habilidades": {
      "P": "Poder Mágico Insaciable: Por cada habilidad que use contra campeones gana 1 AP permanente. Matar con Q da 1 AP extra. No tiene límite — escala al infinito.",
      "Q": "Cañonazo Primordial: Proyectil de daño rápido. Da AP extra si mata al objetivo.",
      "W": "Asalto Oscuro: Lluvia de estrellas oscuras en área después de un breve delay.",
      "E": "Jaula Maligna: Crea una jaula pentagonal que atrapa a los enemigos dentro o que intentan cruzarla durante varios segundos.",
      "R": "Primer Campeón Caduco: Dispara una bola de energía al objetivo que hace daño basado en el AP de Veigar más el AP del objetivo. Con 1000 AP, mata a magos instantáneamente."
    },
    "build": {
      "items": "Luden's Tempest, Shadowflame, Rabadon's Deathcap",
      "runas": "Arcane Comet o Electrocutar / Flujo de maná, Trascendencia, Gathering Storm / Inspiración: Entrega de galletas, Cosmic Insight",
      "hechizos": "Flash + Ignite"
    },
    "counters": {
      "fuerte_vs": "Kassadin, Syndra, Viktor",
      "debil_vs": "Zed, LeBlanc, Talon",
      "tips": "Los asesinos AD lo matan antes de que acumule suficiente AP. Su E tiene delay — necesita práctica para colocarlo correctamente."
    }
  },
  "Vi": {
    "titulo": "La Demoledora de Piltóver",
    "rol": "Jungle",
    "clase": "Diver",
    "dificultad": "Bajo",
    "lore": "Vi creció en los barrios bajos de Zaun sin familia conocida, aprendiendo a sobrevivir a golpes desde pequeña. Desarrolló una habilidad innata para la pelea callejera que la llevó a trabajar para una banda criminal antes de cambiar de bando y unirse a los Vigilantes de Piltóver. Con sus poderosos guanteletes hextech que amplifican la fuerza de sus puños hasta niveles imposibles, Vi es una fuerza imparable. Tiene una relación complicada con Jinx, a quien considera su hermana menor aunque Jinx no lo admite. Es directa, impulsiva y disfruta de una buena pelea.",
    "habilidades": {
      "P": "Combate de Calle: Cada 3 habilidades usadas, Vi gana un escudo temporal que absorbe daño.",
      "Q": "Puño Demoledor: Carga un puñetazo y se lanza hacia adelante, interrumpiendo y dañando al primer enemigo impactado.",
      "W": "Demolición de Denting: Pasiva: cada 3 ataques básicos al mismo objetivo hacen daño % de vida máxima, rompen armadura y otorgan velocidad de ataque.",
      "E": "Disparo de Exceso: Ataca en un cono frontal con sus guanteletes. Puede usarse durante el Q.",
      "R": "Asalto y Batería: Vi se lanza imparablemente hacia un campeón objetivo, haciéndolo invulnerable a aliados, y aterriza con un golpe que lanza al aire a los enemigos cercanos."
    },
    "build": {
      "items": "Divine Sunderer, Black Cleaver, Sterak's Gage",
      "runas": "Conquistador (Precisión) + Triunfo, Leyenda: Tenacidad, Colega de peleas / Resolve: Demolish, Revitalizar",
      "hechizos": "Flash + Smite"
    },
    "counters": {
      "fuerte_vs": "Amumu, Warwick, Hecarim",
      "debil_vs": "Kha'Zix, Graves, Lee Sin",
      "tips": "Pierde en duelos de jungla contra campeones con más burst o sustain. Su R puede ser muy predecible."
    }
  },
  "Warwick": {
    "titulo": "El Lobo Sangrado de Zaun",
    "rol": "Jungle / Top",
    "clase": "Diver",
    "dificultad": "Muy Bajo",
    "lore": "Warwick fue en otro tiempo un hombre llamado Vander, un ex-químico y delincuente de Zaun que quiso dejar su vida criminal. Fue capturado por el alquimista Singed y sometido a brutales experimentos que lo transformaron en una bestia híbrida de hombre y lobo, saturado de sustancias químicas que amplifican su instinto de cazador al extremo. Ya casi no queda humanidad en él — solo el instinto primitivo de cazar y destruir, especialmente a quienes huelen a sangre o miedo. A veces, muy profundo, hay recuerdos de quien fue, pero son cada vez más tenues.",
    "habilidades": {
      "P": "Cacería Eterna: Se cura con cada ataque. La curación aumenta contra objetivos de baja vida. Los campeones con poca vida activan una detección de olfato que lo guía hacia ellos.",
      "Q": "Mordetura Infectante: Se lanza al frente mordiendo al primer objetivo. Daño aumentado contra objetivos de baja vida. Se cura masivamente.",
      "W": "Sangre, Sangre, SANGRE: Pasiva: cuando un campeón cercano cae por debajo del 50% de vida, Warwick gana velocidad de ataque. Activa: aúlla potenciando aún más la velocidad de ataque.",
      "E": "Garras de Prisión: Se cuelga del objetivo, siguiéndolo a donde vaya durante unos segundos y atacando repetidamente.",
      "R": ""
    },
    "build": {
      "items": "Heartsteel, Titanic Hydra, Sterak's Gage",
      "runas": "Sorbevidas (Resolve) + Fuente de vida, Pureza de alma, Revitalizar / Precision: Triunfo, Leyenda: Tenacidad",
      "hechizos": "Flash + Smite"
    },
    "counters": {
      "fuerte_vs": "Amumu, Sejuani, Rammus",
      "debil_vs": "Kha'Zix, Graves, Lee Sin",
      "tips": "La R puede ser interrumpida con knockups en el aire. Pierde duelos de jungla contra campeones con más burst en el early."
    }
  },
  "Yasuo": {
    "titulo": "El Implacable",
    "rol": "Mid / Top",
    "clase": "Skirmisher",
    "dificultad": "Alto",
    "lore": "Yasuo es un espadachín ioniano injustamente acusado de asesinar a su propio maestro Elder Souma. Nacido sin magia pero con un talento extraordinario para la espada, Yasuo dominó el estilo de la Forma del Viento que canaliza el viento a través de su hoja. Cuando su maestro fue encontrado muerto, todas las pruebas apuntaban a él. Perseguido y desterrado, Yasuo huyó mientras Yone, su hermano mayor, lo cazaba para vengarse. Tras años de huida, finalmente probó su inocencia, pero el daño ya estaba hecho. Ahora camina solo, cargando el peso de sus crímenes percibidos y los reales, buscando redención en el filo de su katana.",
    "habilidades": {
      "P": "Camino del Viento / Acero: Doble pasiva: genera escudo de flujo al moverse. Además, sus kills críticas tienen probabilidad doble pero daño Inalterable reducido.",
      "Q": "Acero de la Tempestad: Ataque en línea que tras 2 usos lanza un tornado que lanza enemigos al aire.",
      "W": "Barrera de Viento: Crea una pared de viento que bloquea todos los proyectiles enemigos durante varios segundos.",
      "E": "",
      "R": "Último Aliento: Se teletransporta a un campeón enemigo que esté en el aire, infligiendo daño masivo y aumentando su penetración de armadura por un tiempo."
    },
    "build": {
      "items": "Immortal Shieldbow, Infinity Edge, Kraken Slayer",
      "runas": "Lethal Tempo o Conqueror (Precisión) + Triunfo, Leyenda: Bloodline, Colega de peleas / Sorcery: Trascendencia, Gathering",
      "hechizos": "Flash + Ignite"
    },
    "counters": {
      "fuerte_vs": "Malphite, Jarvan IV, Diana",
      "debil_vs": "Renekton, Pantheon, Irelia",
      "tips": "Pierde contra campeones que lo cortan antes de que se active su escudo. Renekton y Pantheon son sus peores pesadillas."
    }
  },
  "Zed": {
    "titulo": "El Maestro de las Sombras",
    "rol": "Mid / Jungle",
    "clase": "Assassin",
    "dificultad": "Alto",
    "lore": "Zed fue una vez un brillante estudiante del Maestro Kusho en el Orden del Kunai de Sombra en Ionia. Pero cuando Noxus invadió, Zed buscó poder en las artes prohibidas de las sombras para defender a su patria, mientras Shen, el hijo del maestro, se negó. Kusho lo expulsó por usar esa magia, lo que llevó a Zed a asesinar a su maestro y tomar el control del orden. Ahora lidera la organización Ojo del Maestro, usando el poder de las sombras sin remordimiento. Su sombra refleja su verdadero yo: un guerrero dispuesto a cruzar cualquier línea por la victoria.",
    "habilidades": {
      "P": "Contemplar a la Muerte: Los ataques básicos de Zed infligen daño adicional (% de vida actual) a objetivos con poca vida.",
      "Q": "Cuchillas de Viento: Lanza shurikens de velocidad alta que infligen daño al primer campeón alcanzado. Las sombras también lanzan shurikens.",
      "W": "",
      "E": "Sombra a Sombra: Zed y sus sombras atacan alrededor. Cada hit de sombra reduce el enfriamiento de W.",
      "R": "Marca de la Muerte: Se convierte en sombra e impacta al objetivo. Tras 3 segundos regresa a su posición original y explota una marca por el daño infligido."
    },
    "build": {
      "items": "Duskblade of Draktharr, Edge of Night, Serpent's Fang",
      "runas": "Electrocutar (Dominación) + Sabor a sangre, Colección de globos oculares, Cazador implacable / Sorcery: Trascendencia,",
      "hechizos": "Flash + Ignite"
    },
    "counters": {
      "fuerte_vs": "Katarina, Twisted Fate, Veigar",
      "debil_vs": "Malzahar, Lissandra, Galio",
      "tips": "Pierde contra campeones con escudos de hechizos o que lo pueden CC durante su R. Malzahar lo suprime, Lissandra lo puede congelar."
    }
  }
}

};

// Expone globalmente para que api.js pueda inyectarlo al prompt
window.LuxKnowledgeBase = KNOWLEDGE_BASE;

console.info(
  '%c✨ Lux-Bot Knowledge Base cargada',
  'color: #C89B3C; font-weight: bold;',
  `\n📚 Fuente: ${KNOWLEDGE_BASE.meta.fuente}`,
  `\n🏆 Fichas completas: ${KNOWLEDGE_BASE.meta.fichasCompletas} campeones`,
  `\n📋 Incluye: Roles · Gameplay · Tier Lists · Lore · Habilidades · Builds · Counters`,
);
