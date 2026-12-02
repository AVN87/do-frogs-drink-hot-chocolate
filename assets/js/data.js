/* ============================================================
   DO FROGS DRINK HOT CHOCOLATE? — interactive workbook
   Content data: book facts, vocabulary, grammar, logic tasks
   ============================================================ */

const ANIMALS = {
  frog: {
    id: "frog",
    name: "Alaskan wood frog",
    plural: "frogs",
    short: "Frog",
    color: "#D8DB4F",
    dark: "#B7BE36",
    question: "Do frogs drink hot chocolate to keep warm?",
    answer: "NO",
    word: "frogsicle",
    wordRu: "лягушка-сосулька",
    fact: "Some frogs don't even try to keep warm. The Alaskan wood frog turns into a frogsicle! It spends the winter with most of its body frozen. When the air warms up, the frog warms up, too.",
    shortFact: "It freezes in winter and thaws in spring.",
    clue: "freezes like a frogsicle",
    createYes: {}
  },
  penguin: {
    id: "penguin",
    name: "Emperor penguin",
    plural: "penguins",
    short: "Penguin",
    color: "#3E4A4A",
    dark: "#26302F",
    question: "Do penguins snuggle with a friend?",
    answer: "YES",
    word: "huddle",
    wordRu: "сбиваться в кучу",
    fact: "In winter, thousands of emperor penguins come together in a giant huddle. It's warm in the middle, but cold on the outside. So what do they do? The penguin shuffle! Taking small steps, they slowly change places. That way, they all get a turn in the middle.",
    shortFact: "Thousands huddle and shuffle to take turns in the warm middle.",
    clue: "huddles and shuffles",
    createYes: { huddle: "YES" }
  },
  butterfly: {
    id: "butterfly",
    name: "Monarch butterfly",
    plural: "butterflies",
    short: "Butterfly",
    color: "#F08A24",
    dark: "#2E2A26",
    question: "Do butterflies sunbathe?",
    answer: "YES",
    word: "flight muscles",
    wordRu: "мышцы для полёта",
    fact: "Butterflies can't fly if they are cold. And they can't make their own heat. So what do they do? Catch some rays! If it's cold, a butterfly will sit on a rock or log and stretch its wings. Then the sun warms up its flight muscles.",
    shortFact: "It sits in the sun and stretches its wings to warm its flight muscles.",
    clue: "sunbathes on a rock",
    createYes: { sunbathe: "YES" }
  },
  fox: {
    id: "fox",
    name: "Arctic fox",
    plural: "arctic foxes",
    short: "Arctic fox",
    color: "#F4EFE3",
    dark: "#D8D0BE",
    question: "Do foxes wear earmuffs?",
    answer: "NO",
    word: "heat",
    wordRu: "тепло",
    fact: "Arctic foxes have small, furry ears. The fur helps, but so does the size. Ears stick out into the cold air. A fox's body can lose heat that way. Smaller ears don't stick out as much as big ears, so they lose less heat.",
    shortFact: "Small, furry ears stick out less, so less heat escapes.",
    clue: "has small, furry ears",
    createYes: {}
  },
  turtle: {
    id: "turtle",
    name: "Pond turtle",
    plural: "turtles",
    short: "Turtle",
    color: "#8B9B6B",
    dark: "#66754B",
    question: "Do turtles jump up and down to keep warm?",
    answer: "NO",
    word: "burrow",
    wordRu: "зарываться",
    fact: "Many turtles will burrow into the mud and dead leaves at the bottom of a pond. The water there is cold, but it never freezes. It usually stays at about 39°F (3.8°C). That's the perfect temperature for turtles who like to snooze while they wait for spring!",
    shortFact: "It snoozes in the mud at the bottom of a pond until spring.",
    clue: "snoozes in the pond mud",
    createYes: {}
  },
  polarBear: {
    id: "polarBear",
    name: "Polar bear",
    plural: "polar bears",
    short: "Polar bear",
    color: "#F6F1E4",
    dark: "#D9D4C6",
    question: "Do polar bears build homes?",
    answer: "YES",
    word: "den",
    wordRu: "берлога",
    fact: "Pregnant polar bears build dens. But not with wood and hammers! Instead, a mama bear uses her sharp claws to dig out a cave in the snow. When it's finished, she crawls inside to have her babies. The den keeps them all safe and warm until spring.",
    shortFact: "A mama bear digs a den in the snow for her babies.",
    clue: "digs a den in the snow",
    createYes: { "build-home": "YES", "dig-den": "YES" }
  },
  whale: {
    id: "whale",
    name: "Whale",
    plural: "whales",
    short: "Whale",
    color: "#7E8E8C",
    dark: "#5C6B69",
    question: "Do whales wear snowsuits?",
    answer: "NO",
    word: "blubber",
    wordRu: "китовый жир",
    fact: "Whales have blubber under their skin. This layer of fat keeps their body heat in and the cold out. Whale blubber can be up to 12 inches (30 cm) thick! It also stores energy, so whales can keep going for a long time without eating.",
    shortFact: "A thick layer of blubber keeps heat in and the cold out.",
    clue: "has a thick layer of blubber",
    createYes: {}
  },
  squirrel: {
    id: "squirrel",
    name: "Squirrel",
    plural: "squirrels",
    short: "Squirrel",
    color: "#B9A17E",
    dark: "#8E7858",
    question: "Do squirrels curl up under blankets?",
    answer: "YES_SORT",
    word: "built-in blanket",
    wordRu: "встроенное одеяло",
    fact: "Squirrels have built-in blankets. When it's cold out, they wrap their long, bushy tails around themselves so their body heat won't escape. And that's not all! As the temperature drops, less blood flows into their tails. Instead, it stays in their bodies to help keep them warm.",
    shortFact: "Its bushy tail wraps around it like a built-in blanket.",
    clue: "wraps its bushy tail around itself",
    createYes: { blanket: "YES_SORT" }
  },
  macaque: {
    id: "macaque",
    name: "Japanese macaque",
    plural: "monkeys",
    short: "Macaque",
    color: "#A9774F",
    dark: "#7C5336",
    question: "Do monkeys take hot baths to keep warm?",
    answer: "YES",
    word: "hot pools",
    wordRu: "горячие источники",
    fact: "Japanese macaques love to take warm baths! There are places in Japan where hot water bubbles up naturally from the ground to form pools. After playing in the snow, the macaques will jump into these hot pools to warm up.",
    shortFact: "It relaxes in natural hot pools after playing in the snow.",
    clue: "relaxes in a natural hot pool",
    createYes: { "hot-bath": "YES" }
  },
  tuatara: {
    id: "tuatara",
    name: "Tuatara",
    plural: "tuataras",
    short: "Tuatara",
    color: "#9DB67A",
    dark: "#738A54",
    question: "Do tuataras sit by a campfire?",
    answer: "NO",
    word: "sleepover",
    wordRu: "ночёвка в гостях",
    fact: "Tuataras' bodies cannot make heat. But birds' bodies can. So what does a tuatara do? It has a sleepover with a little bird called a fairy prion. The heat from the bird helps keep the tuatara from getting too chilly overnight.",
    shortFact: "It sleeps next to a fairy prion and borrows the bird's heat.",
    clue: "sleeps next to a little bird",
    createYes: {}
  },
  bee: {
    id: "bee",
    name: "Honeybee",
    plural: "honeybees",
    short: "Honeybee",
    color: "#F2C84B",
    dark: "#3A332B",
    question: "Do honeybees use teamwork?",
    answer: "YES",
    word: "cluster",
    wordRu: "скопление, клубок",
    fact: "In the winter, honeybees form a cluster around the queen bee. Then they shiver together. By vibrating their wing muscles, they raise the air temperature in the hive. This keeps the queen toasty warm. How do bees have energy for all this shivering? They eat honey!",
    shortFact: "They cluster, shiver and vibrate their wing muscles to warm the hive.",
    clue: "shivers with the colony",
    createYes: { huddle: "YES" }
  },
  bird: {
    id: "bird",
    name: "Bird",
    plural: "birds",
    short: "Bird",
    color: "#F2A23A",
    dark: "#C97C1F",
    question: "Do birds fly south?",
    answer: "BOTH",
    word: "fluffed up",
    wordRu: "распушённый",
    fact: "In winter, some birds fly south in search of food and warmth. Other birds survive wintry weather by eating as much as possible. This gives their bodies energy to keep warm. Feathers help, too. When they're fluffed up, they trap warm air next to a bird's skin.",
    shortFact: "Some fly south; others stay, eat a lot and fluff up their feathers.",
    clue: "flies south or fluffs up its feathers",
    createYes: { "fly-south": "BOTH" }
  },
  guanaco: {
    id: "guanaco",
    name: "Guanaco",
    plural: "guanacos",
    short: "Guanaco",
    color: "#D89B3E",
    dark: "#A97224",
    question: "Do guanacos wear leg warmers to keep warm?",
    answer: "YES_SORT",
    word: "tucked",
    wordRu: "поджатый",
    fact: "Guanacos have thick, woolly coats. But there is very little fur on their legs. When it's cold outside, chilly guanacos lie down with their legs tucked under their bodies. That keeps them nice and warm.",
    shortFact: "It lies down and tucks its bare legs under its woolly body.",
    clue: "tucks its legs under its body",
    createYes: { "leg-warmers": "YES_SORT" }
  },
  beaver: {
    id: "beaver",
    name: "Beaver",
    plural: "beavers",
    short: "Beaver",
    color: "#E8812E",
    dark: "#C05E16",
    question: "When it gets cold out, do animals turn up the heat?",
    answer: "NO",
    word: "turn up the heat",
    wordRu: "включить отопление",
    fact: "Animals don't have radiators or heating controls. They survive the chilly weather in clever ways — with fur, fat, feathers, huddles, dens and even frozen bodies. Let's find out how!",
    shortFact: "Animals don't turn up the heat. They have clever adaptations.",
    clue: "turns up the heat",
    createYes: {}
  }
};

const QUIZ_IDS = [
  "frog", "penguin", "butterfly", "fox", "turtle", "polarBear", "whale",
  "squirrel", "macaque", "tuatara", "bee", "bird", "guanaco"
];

const ANSWER_LABEL = {
  YES: "YES!",
  NO: "NO!",
  YES_SORT: "YES! (SORT OF)",
  BOTH: "YES AND NO!"
};

const ANSWER_RU = {
  YES: "Да!",
  NO: "Нет!",
  YES_SORT: "Да! (не совсем)",
  BOTH: "И да, и нет!"
};

/* ---------------- WORD LAB ---------------- */

const MATCH_PAIRS = [
  { animal: "frog", clue: "freezes like a frogsicle" },
  { animal: "penguin", clue: "huddles and shuffles" },
  { animal: "butterfly", clue: "sunbathes on a rock" },
  { animal: "fox", clue: "has small, furry ears" },
  { animal: "turtle", clue: "snoozes in the pond mud" },
  { animal: "polarBear", clue: "digs a den in the snow" },
  { animal: "whale", clue: "has a thick layer of blubber" },
  { animal: "squirrel", clue: "wraps its bushy tail around itself" }
];

const GAP_FILL = [
  { before: "Emperor penguins", after: "together to keep warm.", answer: "huddle" },
  { before: "A whale's", after: "keeps its body heat in.", answer: "blubber" },
  { before: "Turtles", after: "into the mud at the bottom of a pond.", answer: "burrow" },
  { before: "Butterflies", after: "on a warm rock in the sun.", answer: "sunbathe" },
  { before: "Bees", after: "to raise the temperature in the hive.", answer: "shiver" },
  { before: "A bird's feathers are", after: "up to trap warm air.", answer: "fluffed" },
  { before: "A polar bear digs a", after: "in the snow.", answer: "den" },
  { before: "A squirrel wraps its bushy", after: "around itself.", answer: "tail" }
];

const GAP_WORDS = [
  "huddle", "blubber", "burrow", "sunbathe", "shiver", "fluffed", "den", "tail",
  "scarf", "mittens"
];

const SORT_GROUPS = [
  { id: "body", title: "Body coverings", ru: "Покровы тела", words: ["fur", "blubber", "feathers"] },
  { id: "action", title: "Actions", ru: "Действия", words: ["huddle", "burrow", "shiver"] },
  { id: "home", title: "Animal homes", ru: "Жилища", words: ["den", "pond", "hive"] }
];

const SORT_WORDS = [
  { word: "fur", group: "body" },
  { word: "huddle", group: "action" },
  { word: "den", group: "home" },
  { word: "blubber", group: "body" },
  { word: "burrow", group: "action" },
  { word: "pond", group: "home" },
  { word: "feathers", group: "body" },
  { word: "shiver", group: "action" },
  { word: "hive", group: "home" }
];

/* ---------------- GRAMMAR CAMP ---------------- */

const DO_DOES = [
  {
    sentence: "___ frogs drink hot chocolate to keep warm?",
    answer: "Do",
    why: "“Frogs” is plural, so we use do."
  },
  {
    sentence: "___ an emperor penguin snuggle with a friend?",
    answer: "Does",
    why: "“An emperor penguin” is one animal (he / she / it), so we use does."
  },
  {
    sentence: "___ butterflies make their own heat?",
    answer: "Do",
    why: "“Butterflies” is plural, so we use do."
  },
  {
    sentence: "___ an arctic fox have small ears?",
    answer: "Does",
    why: "“An arctic fox” is one animal, so we use does."
  },
  {
    sentence: "___ a honeybee use teamwork?",
    answer: "Does",
    why: "“A honeybee” is one animal, so we use does."
  },
  {
    sentence: "___ polar bears dig dens in the snow?",
    answer: "Do",
    why: "“Polar bears” is plural, so we use do."
  }
];

const LINK_IT = [
  {
    before: "Butterflies can't fly",
    after: "they are cold.",
    answer: "if",
    options: ["if", "so", "because"],
    why: "“If” introduces the condition: cold wings = no flying."
  },
  {
    before: "The penguins shuffle",
    after: "they all get a turn in the middle.",
    answer: "so",
    options: ["so", "when", "until"],
    why: "“So” shows the result of the shuffling."
  },
  {
    before: "",
    after: "the air warms up, the frog warms up, too.",
    answer: "When",
    options: ["When", "Because", "Instead"],
    why: "“When” tells us the time: air warms → frog warms."
  },
  {
    before: "Squirrels wrap their tails around themselves",
    after: "their body heat won't escape.",
    answer: "so",
    options: ["so", "if", "until"],
    why: "“So” explains the result: the tail stops heat from escaping."
  },
  {
    before: "Polar bears don't use wood and hammers.",
    after: "they dig a den in the snow.",
    answer: "Instead",
    options: ["Instead", "When", "Because"],
    why: "“Instead” replaces one idea with another: not a wooden house, but a snow den."
  },
  {
    before: "The den keeps the baby bears safe",
    after: "spring.",
    answer: "until",
    options: ["until", "if", "so"],
    why: "“Until” means “up to the time when spring comes”."
  }
];

const COMPARE_IT = [
  {
    sentence: "A fox's ears are ___ than a rabbit's ears.",
    answer: "smaller",
    options: ["small", "smaller", "smallest"],
    why: "We compare two things, so we use the comparative: smaller."
  },
  {
    sentence: "Small ears lose ___ heat than big ears.",
    answer: "less",
    options: ["little", "less", "least"],
    why: "“Less” is the comparative of “little”: less heat."
  },
  {
    sentence: "The middle of a penguin huddle is ___ than the outside.",
    answer: "warmer",
    options: ["warm", "warmer", "warmest"],
    why: "We compare two places, so we use warmer."
  },
  {
    sentence: "A fox's ears don't stick out as ___ as big ears.",
    answer: "much",
    options: ["much", "more", "many"],
    why: "The structure is “not as much as”: they stick out less."
  },
  {
    sentence: "A whale's blubber can be 12 inches ___.",
    answer: "thick",
    options: ["thick", "thicker", "thickest"],
    why: "There is no comparison here — we just describe the size: 12 inches thick."
  }
];

/* ---------------- LOGIC LODGE ---------------- */

const RIDDLES = [
  {
    clue: "I am a bird, but I don't fly south. Thousands of us huddle together and shuffle for a turn in the middle.",
    answer: "penguin",
    options: ["penguin", "fox", "bee"],
    why: "Emperor penguins huddle in a giant group and take turns in the warm middle."
  },
  {
    clue: "My body can freeze in winter. When the air warms up, I warm up, too.",
    answer: "frog",
    options: ["turtle", "frog", "whale"],
    why: "The Alaskan wood frog becomes a “frogsicle” and thaws in spring."
  },
  {
    clue: "I dig a den in the snow with my sharp claws. My babies are born inside.",
    answer: "polarBear",
    options: ["polarBear", "fox", "guanaco"],
    why: "A pregnant polar bear digs a snowy den with her sharp claws."
  },
  {
    clue: "I can't make my own heat, so I have a sleepover with a little bird called a fairy prion.",
    answer: "tuatara",
    options: ["tuatara", "penguin", "bee"],
    why: "The tuatara borrows the bird's body heat overnight."
  },
  {
    clue: "I don't wear leg warmers. I lie down and tuck my bare legs under my woolly body.",
    answer: "guanaco",
    options: ["guanaco", "macaque", "squirrel"],
    why: "Guanacos have thick coats but little fur on their legs, so they tuck them under."
  }
];

const CHAINS = [
  {
    id: "butterfly",
    title: "Butterfly",
    steps: [
      "The butterfly is cold.",
      "It sits on a rock in the sun.",
      "The sun warms its flight muscles.",
      "It can fly again."
    ],
    sentence: "The butterfly is cold, so it sits on a rock in the sun. The sun warms its flight muscles, and it can fly again."
  },
  {
    id: "penguin",
    title: "Penguin",
    steps: [
      "The middle of the huddle is warm.",
      "The penguins take small steps.",
      "They slowly change places.",
      "Every penguin gets a turn in the middle."
    ],
    sentence: "The middle of the huddle is warm. The penguins take small steps and slowly change places, so every penguin gets a turn in the middle."
  },
  {
    id: "frog",
    title: "Frog",
    steps: [
      "Winter comes and the air gets cold.",
      "Most of the frog's body freezes.",
      "Spring comes and the air warms up.",
      "The frog warms up, too."
    ],
    sentence: "Winter comes and the air gets cold, so most of the frog's body freezes. When spring comes and the air warms up, the frog warms up, too."
  }
];

const ODD_ONE = [
  {
    words: ["fur", "blubber", "feathers", "huddle"],
    answer: "huddle",
    why: "Fur, blubber and feathers are body coverings. A huddle is a group behaviour."
  },
  {
    words: ["den", "hive", "pond", "hot chocolate"],
    answer: "hot chocolate",
    why: "A den, a hive and a pond are animal homes. Hot chocolate is a drink!"
  },
  {
    words: ["shiver", "huddle", "sunbathe", "snowsuit"],
    answer: "snowsuit",
    why: "To shiver, huddle and sunbathe are actions. A snowsuit is a piece of clothing."
  },
  {
    words: ["cold", "chilly", "wintry", "warm"],
    answer: "warm",
    why: "Cold, chilly and wintry all describe low temperatures. Warm is the opposite."
  },
  {
    words: ["smaller", "warmer", "thicker", "blubber"],
    answer: "blubber",
    why: "Smaller, warmer and thicker are comparative adjectives. Blubber is a noun."
  }
];

/* ---------------- CREATE A PAGE ---------------- */

const ACTIONS = [
  { id: "hot-chocolate", text: "drink hot chocolate" },
  { id: "earmuffs", text: "wear earmuffs" },
  { id: "trampoline", text: "jump on a trampoline" },
  { id: "hot-bath", text: "take a hot bath" },
  { id: "campfire", text: "sit by a campfire" },
  { id: "blanket", text: "sleep under a blanket" },
  { id: "build-home", text: "build a home" },
  { id: "build-house", text: "build a house with a hammer" },
  { id: "leg-warmers", text: "wear leg warmers" },
  { id: "fly-south", text: "fly south" },
  { id: "turn-heat", text: "turn up the heat" },
  { id: "sunbathe", text: "sunbathe" },
  { id: "huddle", text: "huddle with friends" },
  { id: "snowsuit", text: "wear a snowsuit" },
  { id: "dig-den", text: "dig a den" }
];

const CREATE_ANIMALS = [
  "frog", "penguin", "butterfly", "fox", "turtle", "polarBear", "whale",
  "squirrel", "macaque", "tuatara", "bee", "bird", "guanaco"
];

/* Each animal gets its real book behaviour (if it has one) plus
   clearly silly human actions. This keeps every generated page
   factually consistent with the book. */
const CREATE_OPTIONS = {
  frog: ["hot-chocolate", "earmuffs", "trampoline", "campfire", "snowsuit", "turn-heat"],
  penguin: ["huddle", "hot-chocolate", "earmuffs", "trampoline", "snowsuit", "campfire"],
  butterfly: ["sunbathe", "earmuffs", "hot-chocolate", "snowsuit", "campfire", "trampoline"],
  fox: ["earmuffs", "hot-chocolate", "trampoline", "snowsuit", "campfire", "build-house"],
  turtle: ["trampoline", "hot-chocolate", "earmuffs", "snowsuit", "campfire", "build-house"],
  polarBear: ["dig-den", "build-home", "hot-chocolate", "earmuffs", "trampoline", "campfire"],
  whale: ["snowsuit", "hot-chocolate", "earmuffs", "trampoline", "campfire", "turn-heat"],
  squirrel: ["blanket", "hot-chocolate", "earmuffs", "trampoline", "snowsuit", "campfire"],
  macaque: ["hot-bath", "earmuffs", "hot-chocolate", "snowsuit", "campfire", "trampoline"],
  tuatara: ["campfire", "hot-chocolate", "earmuffs", "trampoline", "snowsuit", "build-house"],
  bee: ["huddle", "hot-chocolate", "earmuffs", "trampoline", "snowsuit", "campfire"],
  bird: ["fly-south", "hot-chocolate", "earmuffs", "trampoline", "snowsuit", "campfire"],
  guanaco: ["leg-warmers", "hot-chocolate", "earmuffs", "trampoline", "snowsuit", "campfire"]
};

/* ---------------- GLOSSARY ---------------- */

const GLOSSARY = [
  { en: "huddle", ru: "сбиваться в кучу, прижиматься", def: "to come close together in a group" },
  { en: "blubber", ru: "китовый жир", def: "a thick layer of fat under a whale's skin" },
  { en: "burrow", ru: "зарываться, рыть нору", def: "to dig a hole and hide inside it" },
  { en: "shiver", ru: "дрожать", def: "to shake because you are cold" },
  { en: "fluffed up", ru: "распушённый", def: "made soft and full of air" },
  { en: "sunbathe", ru: "греться на солнце", def: "to sit in the sun to get warm" },
  { en: "den", ru: "берлога, нора", def: "a home in the snow or a cave" },
  { en: "frogsicle", ru: "лягушка-сосулька", def: "a funny word for a frozen frog" },
  { en: "flight muscles", ru: "мышцы для полёта", def: "the muscles a butterfly uses to fly" },
  { en: "built-in blanket", ru: "встроенное одеяло", def: "something that works like a blanket" },
  { en: "tuck", ru: "поджимать, подгибать", def: "to push something under or into something" },
  { en: "woolly", ru: "шерстистый, пушистый", def: "covered with thick, soft wool" },
  { en: "chilly", ru: "прохладный, зябкий", def: "a little cold" },
  { en: "survive", ru: "выживать", def: "to stay alive in a difficult situation" },
  { en: "trap", ru: "удерживать", def: "to keep something in one place" },
  { en: "escape", ru: "улетучиваться", def: "to get out and go away" },
  { en: "layer", ru: "слой", def: "one thickness of something" },
  { en: "up to", ru: "до (какого-то размера)", def: "as much as a maximum number" },
  { en: "take turns", ru: "делать по очереди", def: "one by one, then repeat" },
  { en: "catch some rays", ru: "ловить солнечные лучи", def: "a funny way to say “sit in the sun”" }
];
