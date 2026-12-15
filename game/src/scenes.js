// The three scenes in play order, with every difference's hiding
// place. Coordinates are in the 600×450 picture space both panels
// share; `r` is the fair click radius around the changed detail.

import { drawHarbor } from "./paint-harbor.js";
import { drawGreenhouse } from "./paint-greenhouse.js";
import { drawNightMarket } from "./paint-nightmarket.js";

export const SCENES = [
  {
    id: "harbor",
    title: "Lantern Harbor",
    subtitle: "Scene 1 · sunset market dock",
    blurb: "A dusk harbour of stalls, boats and one very smug cat. Seven details have quietly changed.",
    seconds: 150,
    paint: drawHarbor,
    differences: [
      { id: "harbor-lighthouse", x: 524, y: 140, r: 46, label: "The lighthouse bands changed colour" },
      { id: "harbor-sail", x: 330, y: 258, r: 46, label: "The big boat's sail turned coral" },
      { id: "harbor-cat", x: 84, y: 378, r: 38, label: "The cat left its barrel" },
      { id: "harbor-lantern", x: 214, y: 86, r: 36, label: "One lantern on the string turned violet" },
      { id: "harbor-fruit", x: 245, y: 392, r: 40, label: "Apples became oranges" },
      { id: "harbor-gull", x: 132, y: 122, r: 36, label: "A gull flew away" },
      { id: "harbor-sign", x: 516, y: 368, r: 50, label: "The fish sign points the other way" },
    ],
  },
  {
    id: "greenhouse",
    title: "The Glasshouse",
    subtitle: "Scene 2 · sunlit greenhouse",
    blurb: "Shelves of herbs, a lily pond and a clock that lies. Nine differences hide among the leaves.",
    seconds: 145,
    paint: drawGreenhouse,
    differences: [
      { id: "glass-planter", x: 112, y: 112, r: 42, label: "The hanging flowers turned violet" },
      { id: "glass-butterfly", x: 404, y: 158, r: 36, label: "The orange butterfly vanished" },
      { id: "glass-can", x: 478, y: 412, r: 44, label: "The watering can turned coral" },
      { id: "glass-frog", x: 96, y: 400, r: 36, label: "The frog left its lily pad" },
      { id: "glass-clock", x: 300, y: 96, r: 36, label: "The clock tells a different time" },
      { id: "glass-mushroom", x: 208, y: 430, r: 36, label: "A third mushroom sprouted" },
      { id: "glass-snail", x: 96, y: 338, r: 34, label: "The snail slid away" },
      { id: "glass-bulb", x: 420, y: 101, r: 32, label: "One string-light bulb turned red" },
      { id: "glass-tulip", x: 426, y: 418, r: 32, label: "A red tulip turned yellow" },
    ],
  },
  {
    id: "nightmarket",
    title: "Lantern Night Market",
    subtitle: "Scene 3 · festival street",
    blurb: "Rooftops, drums, masks and a steaming noodle cart. Eleven differences — the sneakiest set.",
    seconds: 140,
    paint: drawNightMarket,
    differences: [
      { id: "market-moon", x: 522, y: 62, r: 38, label: "The crescent moon filled out" },
      { id: "market-lantern", x: 337, y: 138, r: 36, label: "One lantern on the string turned green" },
      { id: "market-kite", x: 140, y: 96, r: 44, label: "The kite is gone" },
      { id: "market-mask", x: 66, y: 322, r: 42, label: "The red mask turned teal" },
      { id: "market-drum", x: 238, y: 386, r: 50, label: "The drum's rings became a star" },
      { id: "market-egg", x: 548, y: 318, r: 34, label: "The egg left the noodle bowl" },
      { id: "market-cat", x: 478, y: 150, r: 36, label: "The roof cat slipped away" },
      { id: "market-banner", x: 566, y: 284, r: 42, label: "The banner lost a gold star" },
      { id: "market-fish", x: 292, y: 142, r: 44, label: "The goldfish windsock turned teal" },
      { id: "market-bowls", x: 330, y: 414, r: 40, label: "An extra bowl joined the stack" },
      { id: "market-fireflies", x: 113, y: 386, r: 36, label: "The fireflies escaped their jar" },
    ],
  },
];
