// Everyday parenting questions for the Questions page (and "ask" by voice).
// This is the ONE place these answers live. Each is paraphrased from the
// official pages in its `sources` (CDC, NIH Safe to Sleep, and the American
// Academy of Pediatrics' healthychildren.org), read on ANSWERS_LAST_VERIFIED.
// Re-check against those pages before changing a fact or a number. A
// question no official page answered is left out rather than guessed.
// Tested in lib/questions.test.ts.

import { WELLBEING_ENABLED } from "./features.ts";
import { SUPPORT_RESOURCES } from "./support-resources.ts";

export const ANSWERS_LAST_VERIFIED = "2026-11-29";

// Support lines come from the one checked list the Wellbeing page uses.
const US = SUPPORT_RESOURCES.US;
const crisisLine = US.crisisLine;
const maternalLine = US.postpartumLines[0];

export type Topic = "Feeding" | "Sleep" | "Crying" | "Body and care" | "Health" | "Growing" | "Safety";
export const TOPICS: Topic[] = ["Feeding", "Sleep", "Crying", "Body and care", "Health", "Growing", "Safety"];

export type Source = { label: string; url: string };

/** Where an answer can send the parent next, inside NestPath. */
export type AppLink = "guide" | "wellbeing" | "appointments" | "log" | "vaccines" | "growth";

export type Answer = {
  id: string;
  question: string;
  topic: Topic;
  /** Completed months the answer is most useful for (inclusive from, exclusive to). */
  ages: [number, number];
  /** One or two sentences: the answer itself. */
  short: string;
  details: string[];
  callDoctor?: string[];
  /** Extra words parents use for this, for search. */
  keywords: string[];
  sources: Source[];
  link?: AppLink;
};

const AAP = "https://www.healthychildren.org/English";
const CDC_NUT = "https://www.cdc.gov/infant-toddler-nutrition";
const S = {
  formulaHow: { label: "CDC: how much and how often to feed formula", url: `${CDC_NUT}/formula-feeding/how-much-and-how-often.html` },
  formulaPrep: { label: "CDC: preparing and storing formula", url: `${CDC_NUT}/formula-feeding/preparation-and-storage.html` },
  newborn: { label: "CDC: breastfeeding a newborn", url: `${CDC_NUT}/breastfeeding/newborn-basics.html` },
  cues: { label: "CDC: signs your child is hungry or full", url: `${CDC_NUT}/mealtime/signs-your-child-is-hungry-or-full.html` },
  solids: { label: "CDC: when, what and how to introduce solid foods", url: `${CDC_NUT}/foods-and-drinks/when-what-and-how-to-introduce-solid-foods.html` },
  howMuchFood: { label: "CDC: how much and how often to feed", url: `${CDC_NUT}/foods-and-drinks/how-much-and-how-often-to-feed.html` },
  avoid: { label: "CDC: foods and drinks to avoid or limit", url: `${CDC_NUT}/foods-and-drinks/foods-and-drinks-to-avoid-or-limit.html` },
  milk: { label: "CDC: cow's milk and milk alternatives", url: `${CDC_NUT}/foods-and-drinks/cows-milk-and-milk-alternatives.html` },
  choking: { label: "CDC: choking hazards", url: `${CDC_NUT}/foods-and-drinks/choking-hazards.html` },
  vitD: { label: "CDC: vitamin D", url: `${CDC_NUT}/vitamins-minerals/vitamin-d.html` },
  iron: { label: "CDC: iron", url: `${CDC_NUT}/vitamins-minerals/iron.html` },
  breastMilk: { label: "CDC: handling and storing breast milk", url: "https://www.cdc.gov/breastfeeding/breast-milk-preparation-and-storage/handling-breastmilk.html" },
  bottle: { label: "CDC: bottle feeding basics", url: `${CDC_NUT}/bottle-feeding/index.html` },
  safeSleep: { label: "NIH Safe to Sleep: ways to reduce baby's risk", url: "https://safetosleep.nichd.nih.gov/reduce-risk/reduce" },
  sleepFaq: { label: "NIH Safe to Sleep: FAQ", url: "https://safetosleep.nichd.nih.gov/reduce-risk/FAQ" },
  backSleep: { label: "NIH Safe to Sleep: about back sleeping", url: "https://safetosleep.nichd.nih.gov/reduce-risk/back-sleeping" },
  tummy: { label: "NIH Safe to Sleep: tummy time", url: "https://safetosleep.nichd.nih.gov/reduce-risk/tummy-time" },
  infants: { label: "CDC Positive Parenting Tips: infants", url: "https://www.cdc.gov/child-development/positive-parenting-tips/infants.html" },
  toddlers: { label: "CDC Positive Parenting Tips: toddlers", url: "https://www.cdc.gov/child-development/positive-parenting-tips/toddlers-1-2-years.html" },
  milestones: { label: "CDC: milestones and acting early", url: "https://www.cdc.gov/act-early/milestones/index.html" },
  spitUp: { label: "AAP: why babies spit up", url: `${AAP}/ages-stages/baby/feeding-nutrition/Pages/Why-Babies-Spit-Up.aspx` },
  colic: { label: "AAP: colic relief tips for parents", url: `${AAP}/ages-stages/baby/crying-colic/Pages/Colic.aspx` },
  crying: { label: "AAP: crying and colic", url: `${AAP}/ages-stages/baby/crying-colic/Pages/default.aspx` },
  pacifier: { label: "AAP: pacifiers and thumb sucking", url: `${AAP}/ages-stages/baby/crying-colic/Pages/Pacifiers-and-Thumb-Sucking.aspx` },
  sleepHub: { label: "AAP: baby sleep", url: `${AAP}/ages-stages/baby/sleep/Pages/default.aspx` },
  throughNight: { label: "AAP: sleeping through the night", url: `${AAP}/ages-stages/baby/sleep/Pages/Sleeping-Through-the-Night.aspx` },
  bath: { label: "AAP: bathing your baby", url: `${AAP}/ages-stages/baby/bathing-skin-care/Pages/Bathing-Your-Newborn.aspx` },
  cord: { label: "AAP: umbilical cord care", url: `${AAP}/ages-stages/baby/bathing-skin-care/Pages/Umbilical-Cord-Care.aspx` },
  newbornConditions: { label: "AAP: common conditions in newborns", url: `${AAP}/ages-stages/baby/Pages/Common-Conditions-in-Newborns.aspx` },
  poop: { label: "AAP: the many colors of baby poop", url: `${AAP}/ages-stages/baby/Pages/The-Many-Colors-of-Poop.aspx` },
  diaperRash: { label: "AAP: common diaper rashes and treatments", url: `${AAP}/ages-stages/baby/diapers-clothing/Pages/Diaper-Rash.aspx` },
  cradleCap: { label: "AAP: what is cradle cap?", url: `${AAP}/ages-stages/baby/bathing-skin-care/Pages/Cradle-Cap.aspx` },
  jaundice: { label: "AAP: jaundice in newborns", url: `${AAP}/ages-stages/baby/Pages/jaundice.aspx` },
  sun: { label: "AAP: baby sunburn prevention", url: `${AAP}/ages-stages/baby/bathing-skin-care/Pages/Baby-Sunburn-Prevention.aspx` },
  teething: { label: "AAP: teething pain relief", url: `${AAP}/ages-stages/baby/teething-tooth-care/Pages/Teething-Pain.aspx` },
  necklaces: { label: "AAP: teething necklaces, a caution", url: `${AAP}/ages-stages/baby/teething-tooth-care/Pages/Amber-Teething-Necklaces.aspx` },
  fever: { label: "AAP: fever and your baby", url: `${AAP}/health-issues/conditions/fever/Pages/Fever-and-Your-Baby.aspx` },
  whenToCall: { label: "AAP: when to call the pediatrician", url: `${AAP}/health-issues/conditions/fever/Pages/When-to-Call-the-Pediatrician.aspx` },
};

const ALL: [number, number] = [0, 24];
const FIRST_YEAR: [number, number] = [0, 12];

export const ANSWERS: Answer[] = [
  // ---------------------------------------------------------------- Feeding
  {
    id: "formula-amount",
    question: "How much formula should my baby drink?",
    topic: "Feeding",
    ages: FIRST_YEAR,
    short: "In the first days, about 1 to 2 ounces every 2 to 3 hours. The gaps get longer as they grow, and they'll show you when they're full.",
    details: [
      "Most formula-fed newborns feed 8 to 12 times in 24 hours.",
      "In the first weeks and months, feeds are usually about every 3 to 4 hours. You may need to wake a newborn to feed.",
      "From 6 to 12 months, formula and solid food together come about 5 to 6 times in 24 hours.",
      "Stop when they show they're full, even if the bottle isn't empty.",
    ],
    callDoctor: ["Talk to your doctor or nurse if you're unsure how much formula they need or how they're growing."],
    keywords: ["bottle", "ounces", "oz", "ml", "how often", "feeds", "amount", "formula fed"],
    sources: [S.formulaHow],
    link: "log",
  },
  {
    id: "breastfeeding-enough",
    question: "How do I know my breastfed baby is getting enough?",
    topic: "Feeding",
    ages: [0, 3],
    short: "Look for about 8 to 12 feeds in 24 hours, swallowing you can see and hear, a content baby, and enough wet and dirty diapers.",
    details: [
      "In the first weeks a newborn may want to feed as often as every 1 to 3 hours, day and night.",
      "Most babies are back to their birth weight by day 10 to 14.",
      "By days 5 to 7, expect at least 6 wet diapers and 3 poopy ones a day.",
    ],
    callDoctor: [
      "Fewer than 8 feeds a day most days, fussiness after feeds, a poor latch, still losing weight after day 5, or yellowing skin: contact your provider right away.",
    ],
    keywords: ["breast milk", "nursing", "latch", "milk supply", "enough milk", "wet diapers", "weight gain", "breastfeeding"],
    sources: [S.newborn],
    link: "log",
  },
  {
    id: "hunger-cues",
    question: "How can I tell if my baby is hungry or full?",
    topic: "Feeding",
    ages: ALL,
    short: "Before 6 months: hands to mouth, turning towards the breast or bottle, lip smacking. Full: closing their mouth, turning away, relaxed hands. Crying is a late sign of hunger.",
    details: [
      "From 6 months on, hungry babies reach or point at food, open their mouth for the spoon and get excited at mealtimes.",
      "Full babies and toddlers push food away, close their mouth or turn their head.",
      "Let them decide how much. They don't need to finish the bottle or the plate.",
    ],
    callDoctor: ["Talk to your child's doctor or nurse if you're worried about how much or how little they eat."],
    keywords: ["signs", "cues", "hungry", "full", "overfeeding", "how much", "finish bottle"],
    sources: [S.cues],
  },
  {
    id: "spit-up",
    question: "Is it normal that my baby spits up?",
    topic: "Feeding",
    ages: FIRST_YEAR,
    short: "Yes. All babies spit up, often with a burp, and it gets less frequent as their muscles mature. Forceful vomiting is different.",
    details: [
      "Spit-up is an easy flow of a small amount, without distress. Vomiting is forceful and often uncomfortable.",
      "To reduce it: smaller, more frequent feeds, burp during and after, and keep them upright and calm for about 20 to 30 minutes after a feed.",
      "Babies don't choke on spit-up when they sleep on their back. They should still always sleep on their back.",
    ],
    callDoctor: ["Vomiting that is forceful and happens after every feed, or any blood in the spit-up or vomit: call your pediatrician right away."],
    keywords: ["spitting", "spit up", "vomit", "vomiting", "throwing up", "throw up", "reflux", "puke", "burp", "sick after feeding"],
    sources: [S.spitUp, S.backSleep],
  },
  {
    id: "solids-when",
    question: "When can my baby start solid foods?",
    topic: "Feeding",
    ages: [3, 9],
    short: "At about 6 months, once they show they're ready. Starting before 4 months isn't recommended.",
    details: [
      "Signs of readiness: sitting up alone or with support, good head and neck control, opening their mouth when food comes, and swallowing it instead of pushing it out.",
      "Breast milk or formula stays their main food until 12 months.",
    ],
    keywords: ["solids", "food", "eat", "weaning", "puree", "cereal", "start eating", "baby food", "ready"],
    sources: [S.solids],
    link: "guide",
  },
  {
    id: "first-foods",
    question: "What are good first foods, and how do I start?",
    topic: "Feeding",
    ages: [5, 12],
    short: "Start with 1 or 2 tablespoons of a single food, one new food every 3 to 5 days, moving from smooth purées to thicker, lumpier textures.",
    details: [
      "Iron-fortified infant cereals made from oat, barley or mixed grains are good first foods. Don't rely on rice cereal alone.",
      "By 7 to 8 months they can have vegetables, fruit, meat and other proteins, plain yogurt and cheese, and whole grains.",
      "As they grow, aim for something to eat or drink every 2 to 3 hours: about 3 meals and 2 to 3 snacks.",
    ],
    keywords: ["first food", "purees", "puree", "cereal", "rice cereal", "baby food", "menu", "what to feed", "texture", "solids"],
    sources: [S.solids, S.howMuchFood],
  },
  {
    id: "allergens",
    question: "When can my baby have peanut, egg and other allergy foods?",
    topic: "Feeding",
    ages: [4, 12],
    short: "Foods like egg, nut butters, wheat and shellfish can be offered along with other foods once your baby has started solids.",
    details: ["Introduce one new food at a time, waiting 3 to 5 days before the next, so you can spot a reaction."],
    callDoctor: ["If your baby has severe eczema or an egg allergy, ask the doctor when and how to introduce peanut foods first."],
    keywords: ["allergy", "allergic", "peanut", "peanuts", "nuts", "egg", "eggs", "shellfish", "wheat", "allergens", "eczema"],
    sources: [S.solids],
  },
  {
    id: "honey-milk-juice",
    question: "Can my baby have honey, cow's milk or juice?",
    topic: "Feeding",
    ages: FIRST_YEAR,
    short: "Not before 12 months. Honey can cause botulism, cow's milk isn't the right food for a baby's body yet, and juice isn't needed.",
    details: [
      "Don't add honey to food, water, formula or a pacifier.",
      "No plant milks (soy, oat, rice) as a drink before 12 months either.",
      "No added sugar, sugary drinks or caffeine before age 2. Water and plain milk are the best drinks once they're older.",
    ],
    keywords: ["honey", "cows milk", "cow milk", "milk", "juice", "sugar", "soda", "tea", "almond milk", "oat milk", "drinks"],
    sources: [S.avoid, S.milk],
  },
  {
    id: "cows-milk",
    question: "When can my toddler switch to cow's milk, and how much?",
    topic: "Feeding",
    ages: [10, 24],
    short: "From 12 months, not before: plain, pasteurized, unsweetened whole milk. About 2 servings of dairy a day is enough.",
    details: [
      "You can switch gradually from formula at 12 months.",
      "Too much milk can crowd out other foods and make iron harder to absorb.",
      "Fortified, unsweetened dairy alternatives count too. Juice isn't needed; the AAP limit for ages 1 to 3 is 4 oz of 100% juice a day.",
    ],
    keywords: ["whole milk", "cows milk", "milk", "switch from formula", "toddler milk", "dairy", "how much milk"],
    sources: [S.milk, S.formulaHow, S.avoid],
  },
  {
    id: "choking",
    question: "Which foods are choking hazards?",
    topic: "Feeding",
    ages: [5, 24],
    short: "Anything small, round, hard or sticky: whole grapes, nuts, popcorn, hot dogs, chunks of meat or cheese, hard raw vegetables, candy.",
    details: [
      "Cut grapes, cherries, berries and cherry tomatoes small, and slice hot dogs, sausages and string cheese into short, thin strips.",
      "Avoid spoonfuls or chunks of nut butter, whole beans, raisins, popcorn, chips and hard candy.",
      "Always sit them upright to eat, never lying down, walking or in the car, and stay with them.",
    ],
    callDoctor: ["Ask your doctor or nurse what to do if your child chokes, before it happens."],
    keywords: ["choke", "choking", "grapes", "nuts", "popcorn", "hot dog", "finger food", "gagging", "safe foods"],
    sources: [S.choking, S.solids],
  },
  {
    id: "vitamin-d",
    question: "Does my baby need vitamin D drops?",
    topic: "Feeding",
    ages: ALL,
    short: "Breastfed babies (and babies on breast milk plus formula) need 400 IU of vitamin D every day, starting soon after birth. Babies on formula alone usually don't.",
    details: [
      "Formula-only babies drinking 32 ounces or more a day get enough from the formula.",
      "From 12 to 24 months the daily amount is 600 IU.",
    ],
    callDoctor: ["Ask about vitamin D at your baby's checkups."],
    keywords: ["vitamin", "vitamin d", "drops", "supplement", "supplements", "400 iu"],
    sources: [S.vitD],
  },
  {
    id: "iron",
    question: "Does my baby need iron?",
    topic: "Feeding",
    ages: ALL,
    short: "Every baby needs iron. Formula usually gives enough in the first year; breastfed babies may need iron drops, so ask the doctor before 6 months.",
    details: [
      "Start iron-rich solid foods at around 6 months: meat, poultry, fish, eggs, iron-fortified infant cereal, beans, lentils and tofu.",
      "Pair plant sources with vitamin C foods like citrus, berries, tomatoes or broccoli.",
      "Babies born early may need extra iron. Around 12 months the doctor will likely check for anemia.",
    ],
    keywords: ["iron", "anemia", "supplement", "iron drops", "iron rich"],
    sources: [S.iron],
  },
  {
    id: "breast-milk-storage",
    question: "How long can pumped breast milk be kept?",
    topic: "Feeding",
    ages: FIRST_YEAR,
    short: "Fresh milk: up to 4 hours at room temperature, 4 days in the fridge, and about 6 months in the freezer (12 months at most).",
    details: [
      "Thaw it in the fridge overnight or in lukewarm water. Never thaw or heat it in a microwave: hot spots can burn their mouth.",
      "Use fridge-thawed milk within 24 hours, and warmed milk within 2 hours. Never refreeze it.",
      "Milk left over after a feed should be used within 2 hours, then thrown away.",
    ],
    keywords: ["pump", "pumped", "pumping", "expressed", "breast milk", "fridge", "freezer", "storage", "thaw", "microwave"],
    sources: [S.breastMilk],
  },
  {
    id: "formula-prep",
    question: "How long can a bottle of formula sit out?",
    topic: "Feeding",
    ages: FIRST_YEAR,
    short: "Use it within 2 hours of making it, and within 1 hour once the feed starts. Throw away what's left after a feed.",
    details: [
      "If it isn't used within 2 hours, put it in the fridge and use it within 24 hours.",
      "Tap water is fine for most babies. For babies under 2 months, born early or with weak immune systems, boil the water, let it sit about 5 minutes, then mix and cool.",
      "Never microwave a bottle. Warm it under warm running water and test a few drops on your wrist.",
    ],
    keywords: ["formula", "bottle", "sit out", "room temperature", "leftover", "prepare", "mix", "water", "boil", "warm bottle"],
    sources: [S.formulaPrep],
  },
  {
    id: "bottle-tips",
    question: "Any tips for bottle feeding?",
    topic: "Feeding",
    ages: FIRST_YEAR,
    short: "Hold your baby close, tilt the bottle so milk only flows when they suck, let them take breaks, and stop when they're full.",
    details: [
      "Never prop the bottle or leave it in their mouth: it raises the risk of choking, ear infections and tooth decay.",
      "Don't put your baby to bed with a bottle.",
      "Don't add cereal to a bottle. It won't help them sleep and can make choking more likely.",
    ],
    keywords: ["bottle", "paced feeding", "prop", "cereal in bottle", "bottle feeding", "nipple"],
    sources: [S.bottle],
  },

  // ------------------------------------------------------------------ Sleep
  {
    id: "safe-sleep",
    question: "What's the safest way for my baby to sleep?",
    topic: "Sleep",
    ages: FIRST_YEAR,
    short: "On their back, for every nap and every night, on a firm flat surface with only a fitted sheet, in their own space in your room.",
    details: [
      "Back to sleep until 1 year, even for babies with reflux or born early.",
      "No pillows, blankets, bumpers or toys in the crib. A couch or armchair is never safe for sleep.",
      "Share a room, not a bed, for at least the first 6 months.",
      "Dress them for the room and keep their head and face uncovered.",
    ],
    keywords: ["sids", "crib", "bassinet", "co sleeping", "cosleeping", "bed sharing", "sleep position", "blanket", "safe sleep", "back"],
    sources: [S.safeSleep],
  },
  {
    id: "rolling-in-sleep",
    question: "My baby rolls onto their tummy in their sleep. What do I do?",
    topic: "Sleep",
    ages: [2, 12],
    short: "Always put them down on their back. Once they can roll both ways on their own, you can let them stay in the position they choose.",
    details: [
      "If they can only roll one way, gently turn them back when they roll onto their tummy.",
      "Stop swaddling as soon as they start trying to roll, usually around 3 months.",
    ],
    keywords: ["rolling", "rolls over", "tummy sleeping", "stomach", "flips", "rolling over"],
    sources: [S.sleepFaq, S.backSleep],
  },
  {
    id: "sleep-hours",
    question: "How much sleep does my baby need?",
    topic: "Sleep",
    ages: ALL,
    short: "Newborns sleep about 16 to 17 hours a day in short stretches; from 4 to 12 months it's about 12 to 16 hours, and from 1 to 2 years about 11 to 14 hours, naps included.",
    details: [
      "Babies don't have regular sleep cycles until about 6 months.",
      "Steady bedtime and nap routines help.",
    ],
    keywords: ["hours", "naps", "nap", "how long sleep", "sleep schedule", "routine", "bedtime"],
    sources: [S.sleepHub, S.infants, S.toddlers],
    link: "log",
  },
  {
    id: "through-the-night",
    question: "When will my baby sleep through the night?",
    topic: "Sleep",
    ages: FIRST_YEAR,
    short: "Waking at night is normal for babies. A good sleeper is one who wakes and can settle back to sleep, and a healthy, growing baby usually doesn't need waking to feed.",
    details: [
      "Regular sleep cycles develop at around 6 months, and it's normal for a 6-month-old to wake and fall back asleep after a few minutes.",
    ],
    callDoctor: [
      "Check with your pediatrician about night waking if your baby isn't gaining weight steadily, isn't feeding often enough, or has fewer than 4 wet diapers a day.",
    ],
    keywords: ["night waking", "wakes up", "waking", "sleep through", "night feeds", "sleep training", "won't sleep"],
    sources: [S.throughNight, S.sleepHub],
  },
  {
    id: "swaddling",
    question: "Can I swaddle my baby?",
    topic: "Sleep",
    ages: [0, 4],
    short: "Yes, if it helps them settle, but stop as soon as they start trying to roll over, usually around 3 months. Swaddling doesn't lower SIDS risk.",
    details: ["Weighted swaddles and weighted blankets aren't recommended.", "A swaddled baby still goes down on their back."],
    keywords: ["swaddle", "swaddling", "wrap", "sleep sack", "weighted blanket"],
    sources: [S.sleepFaq, S.safeSleep],
  },
  {
    id: "pacifier",
    question: "Is a pacifier OK?",
    topic: "Sleep",
    ages: ALL,
    short: "Yes. Offering one at naps and bedtime lowers the risk of SIDS. If you're breastfeeding, wait until it's going well, usually 3 to 4 weeks.",
    details: [
      "Never tie a pacifier to the crib, or around their neck or hand, and don't coat it with anything like honey.",
      "Choose a one-piece pacifier with a shield at least 1½ inches wide, and replace it when the rubber changes color or tears.",
      "Strong sucking past 2 to 4 years of age can affect how teeth line up.",
    ],
    keywords: ["pacifier", "dummy", "binky", "soother", "thumb sucking", "thumb"],
    sources: [S.pacifier, S.safeSleep],
  },

  // ----------------------------------------------------------------- Crying
  {
    id: "crying-colic",
    question: "How much crying is normal? Is it colic?",
    topic: "Crying",
    ages: [0, 6],
    short: "Crying usually peaks at about 3 hours a day by 6 weeks and drops to 1 or 2 hours by 3 to 4 months. Colic is regular, hard-to-soothe crying that affects about 1 in 5 babies and usually ends by 3 to 4 months.",
    details: [
      "Check the basics first: fed, burped, warm, clean diaper.",
      "Things that often help: rocking, a carrier, white noise, a pacifier, rubbing their back while they lie tummy-down across your lap, or swaddling in a large thin blanket.",
      "You can't spoil a young baby by holding and comforting them.",
    ],
    callDoctor: ["Crying that sounds like shrieks of pain, goes on unusually long, or keeps getting worse: ask your pediatrician to check for a medical cause."],
    keywords: ["crying", "cry", "cries", "colic", "colicky", "fussy", "screaming", "won't stop crying", "inconsolable", "soothe", "calm"],
    sources: [S.colic, S.crying, S.newbornConditions],
  },
  {
    id: "overwhelmed",
    question: "The crying is too much and I'm overwhelmed. What can I do?",
    topic: "Crying",
    ages: ALL,
    short: "It's OK to take a break. Hand your baby to another adult, or lay them on their back in a safe crib and step out of the room for a few minutes. Never shake a baby.",
    details: [
      "Feeling frustrated with a crying baby is common and doesn't make you a bad parent.",
      "If you feel low or depressed, tell your own doctor.",
      `You can also call or text the ${maternalLine.name} any time: ${maternalLine.display}. It's free and confidential.`,
    ],
    callDoctor: [`If you feel you might hurt yourself or your baby, call or text ${crisisLine.display} now, or call ${US.emergencyNumber} in an emergency.`],
    keywords: ["overwhelmed", "frustrated", "angry", "exhausted", "tired", "cant cope", "break", "shake", "stress", "breaking point", "depressed", "sad", "postpartum"],
    sources: [S.colic, S.infants, { label: maternalLine.name, url: maternalLine.sourceUrl }, { label: crisisLine.name, url: crisisLine.sourceUrl }],
    link: WELLBEING_ENABLED ? "wellbeing" : undefined,
  },

  // ---------------------------------------------------------- Body and care
  {
    id: "bathing",
    question: "How often should I bathe my baby?",
    topic: "Body and care",
    ages: FIRST_YEAR,
    short: "Sponge baths until the cord stump falls off, then about three baths a week in the first year is plenty.",
    details: [
      "Use about 2 inches of warm, not hot, water and test it with your wrist or elbow.",
      "Use soap sparingly; washing too often dries their skin. Clean the diaper area well at every change.",
      "Never leave a baby alone in the bath, even for a moment, and avoid bath seats.",
    ],
    keywords: ["bath", "bathe", "bathing", "wash", "sponge bath", "soap", "shampoo", "tub"],
    sources: [S.bath],
  },
  {
    id: "cord-stump",
    question: "How do I care for the umbilical cord stump?",
    topic: "Body and care",
    ages: [0, 2],
    short: "Keep it clean and dry, and fold the diaper below it. It should dry up and fall off by 3 weeks. No alcohol is needed.",
    details: ["A few drops of blood when it falls off are normal."],
    callDoctor: [
      "Active bleeding: call the doctor right away.",
      "A yellowish, bad-smelling discharge, red skin around the base, crying when you touch it, or a stump still there after 3 weeks: call your baby's doctor.",
    ],
    keywords: ["umbilical", "cord", "stump", "belly button", "navel"],
    sources: [S.cord, S.newbornConditions],
  },
  {
    id: "poop-colors",
    question: "What color should my baby's poop be?",
    topic: "Body and care",
    ages: FIRST_YEAR,
    short: "After the first few dark, tarry stools, yellow, brown and green poop are all normal. Black, white or red poop needs the doctor.",
    details: [
      "Breastfed babies' poop is usually mustard yellow; formula-fed babies' is more yellow-tan, with some green.",
      "Colors change a lot once solid food starts.",
    ],
    callDoctor: [
      "Any red or bloody poop should be checked by your pediatrician.",
      "White or very pale poop: see a doctor as soon as possible.",
      "Black poop after the first few days, since blood can turn black.",
    ],
    keywords: ["poop", "poo", "stool", "stools", "bowel", "diaper", "nappy", "green poop", "color", "colour"],
    sources: [S.poop],
    link: "log",
  },
  {
    id: "diaper-rash",
    question: "How do I treat diaper rash?",
    topic: "Body and care",
    ages: ALL,
    short: "Change diapers often, clean gently with water or fragrance-free wipes, and put on a thick layer of zinc oxide or petroleum jelly paste.",
    details: [
      "Use an absorbent diaper that isn't fastened too tightly.",
      "Don't use antibiotic ointment on diaper rash: it can make the skin worse.",
      "A rash worst in the skin folds, often after antibiotics, may be yeast and need a prescription cream.",
    ],
    callDoctor: [
      "Not better, or worse, after 2 to 3 days of treatment; blisters, pus, oozing or crusty sores; a very painful rash; or fever with the rash: call your doctor.",
    ],
    keywords: ["diaper rash", "nappy rash", "rash", "red bottom", "sore bottom", "zinc", "cream", "yeast"],
    sources: [S.diaperRash],
  },
  {
    id: "cradle-cap",
    question: "What's the flaky, crusty skin on my baby's scalp?",
    topic: "Body and care",
    ages: [0, 12],
    short: "Probably cradle cap: a common, harmless scalp rash that usually clears up by itself by about 1 year.",
    details: [
      "It often starts between 3 weeks and 2 months; about 70% of 3-month-olds have it.",
      "If you want to treat it, wash their hair every other day with a mild baby shampoo and loosen the scales with a soft brush. A little mineral oil overnight can help.",
      "Don't pick at the scales.",
    ],
    callDoctor: ["Crusty, weepy or pus-filled bumps, or a rash that spreads, smells, oozes or seems painful: call your pediatrician."],
    keywords: ["cradle cap", "flaky", "scalp", "dandruff", "crusty", "scales", "head"],
    sources: [S.cradleCap],
  },
  {
    id: "jaundice",
    question: "My newborn looks yellow. Is that jaundice?",
    topic: "Body and care",
    ages: [0, 2],
    short: "Probably. Most babies get some jaundice in the first few days, and most of it is harmless, but levels need checking because high ones can be dangerous.",
    details: [
      "Frequent feeds help: at least 8 to 12 breastfeeds a day in the first few days.",
      "Babies who leave the hospital before 48 hours old should be seen within 2 days.",
      "Don't put your baby in sunlight to treat it.",
    ],
    callDoctor: [
      "Yellow skin in the first 24 hours needs a test right away.",
      "Call if the yellow deepens or spreads to the belly, arms or legs, the whites of the eyes turn yellow, or your baby is hard to wake, fussy or not feeding well.",
      "Also call if it lasts more than 2 weeks (formula-fed) or more than 4 weeks (mostly breastfed).",
    ],
    keywords: ["jaundice", "yellow", "yellow skin", "yellow eyes", "bilirubin"],
    sources: [S.jaundice],
  },
  {
    id: "sunscreen",
    question: "Can my baby wear sunscreen?",
    topic: "Body and care",
    ages: ALL,
    short: "Under 6 months, keep them out of direct and indirect sun altogether. From 6 months, use a broad-spectrum mineral sunscreen, SPF 15 or higher, on uncovered skin.",
    details: [
      "Avoid the sun between 10 a.m. and 4 p.m., and use shade, light long sleeves and a wide-brimmed hat.",
      "Zinc oxide or titanium dioxide sunscreens are preferred; skip sprays.",
      "Put it on 15 to 30 minutes before going out and reapply every 90 minutes to 2 hours, or after water.",
    ],
    callDoctor: ["A bad sunburn on a baby is a medical emergency: get care right away."],
    keywords: ["sun", "sunscreen", "sunburn", "sunblock", "spf", "summer", "beach", "heat"],
    sources: [S.sun],
  },
  {
    id: "teething",
    question: "When does teething start, and how can I help?",
    topic: "Body and care",
    ages: [3, 24],
    short: "First teeth usually arrive somewhere between 4 and 10 months. Cold and gentle pressure help most: a chilled teether, a cold damp washcloth, or rubbing their gums with a clean finger.",
    details: [
      "Signs include drooling, chewing on everything and a rash around the mouth.",
      "Teething doesn't cause fever, diarrhea or lots of extra crying.",
      "Skip numbing gels with benzocaine or lidocaine, homeopathic teething tablets, liquid-filled teethers and teething necklaces or bracelets: they're unsafe.",
      "Ask your pediatrician before giving acetaminophen.",
    ],
    callDoctor: ["Fever, diarrhea or a lot of extra crying aren't from teething, so call your pediatrician if they happen."],
    keywords: ["teething", "teeth", "tooth", "gums", "drooling", "amber necklace", "teether", "orajel"],
    sources: [S.teething, S.necklaces],
  },

  // ----------------------------------------------------------------- Health
  {
    id: "fever",
    question: "When is a fever an emergency?",
    topic: "Health",
    ages: ALL,
    short: "For a baby 3 months or younger, a rectal temperature of 100.4°F (38°C) or higher means calling your pediatrician right away, even if they seem fine.",
    details: [
      "From 3 to 6 months, you may need to call at 101°F (38.3°C) or higher; over 6 months, at 103°F (39.4°C) or higher.",
      "A rectal reading is the most accurate for young babies. Avoid ear thermometers under 6 months, and feeling their forehead isn't reliable.",
      "A fever lasting more than 24 hours in a child under 2 is also a reason to call.",
    ],
    callDoctor: [
      "With a fever, call right away if they seem very ill, unusually drowsy or very fussy, have trouble breathing, a stiff neck, an unexplained rash, repeated vomiting or diarrhea, or a seizure.",
      "If you think it's an emergency, call 911.",
    ],
    keywords: ["fever", "temperature", "temp", "hot", "thermometer", "100.4", "38", "sick", "warm"],
    sources: [S.fever, S.whenToCall],
    link: "appointments",
  },

  // ---------------------------------------------------------------- Growing
  {
    id: "tummy-time",
    question: "How much tummy time does my baby need?",
    topic: "Growing",
    ages: [0, 6],
    short: "Start a day or two after birth with 2 or 3 short sessions of 3 to 5 minutes, working up to 15 to 30 minutes a day by about 2 months.",
    details: [
      "Only while they're awake and you're watching.",
      "It builds neck, shoulder and arm strength and helps prevent flat spots on the head.",
      "Try a blanket on the floor, a rolled towel under their arms and a toy in reach.",
    ],
    keywords: ["tummy time", "tummy", "flat head", "neck", "head control", "floor time"],
    sources: [S.tummy],
    link: "guide",
  },
  {
    id: "screens",
    question: "Can my baby watch TV or videos?",
    topic: "Growing",
    ages: ALL,
    short: "Under 18 months, no screens except video calls. From 2 years, no more than 1 hour a day of children's programs, watched with an adult.",
    details: ["Talking, reading and singing together does more for their language than any screen."],
    keywords: ["screen", "screens", "tv", "television", "ipad", "tablet", "phone", "videos", "youtube", "cartoons", "screen time"],
    sources: [S.infants, S.toddlers, { label: "CDC milestones: 2 years", url: "https://www.cdc.gov/act-early/milestones/2-years.html" }],
  },
  {
    id: "milestones-worry",
    question: "My baby isn't doing something yet. Should I worry?",
    topic: "Growing",
    ages: ALL,
    short: "Every child grows at their own pace, but don't wait and see. If they've missed a milestone, lost a skill or something feels off, talk to their doctor and ask about a developmental screening.",
    details: [
      "The Guide shows what most children do by each age, from the CDC's checklists.",
      "You can also contact your state's early intervention program yourself (cdc.gov/FindEI).",
    ],
    keywords: ["milestone", "milestones", "delay", "behind", "not crawling", "not walking", "not talking", "not rolling", "worried", "development"],
    sources: [S.milestones],
    link: "guide",
  },

  // ----------------------------------------------------------------- Safety
  {
    id: "car-seat",
    question: "Which way should the car seat face?",
    topic: "Safety",
    ages: ALL,
    short: "Rear-facing, in the back seat, until your child reaches the top height or weight limit of their seat. Then a forward-facing seat with a harness.",
    details: ["Never leave a baby or toddler alone in a car, even for a minute.", "Car seats are for traveling, not for regular naps."],
    keywords: ["car seat", "carseat", "rear facing", "forward facing", "car", "travel"],
    sources: [S.infants, S.toddlers, S.safeSleep],
  },
];

// ---------------------------------------------------------------- search

const STOP = new Set(
  "a an and are at be can could do does for from get has have how hows i im ive if in is it its me my of on or our should so that the their them they this to too what whats when whens where which who why will with you your baby babys infant newborn toddler child kid he she her his him normal okay ok".split(
    " "
  )
);

export function tokens(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9.]+/g, " ")
    .split(" ")
    .map((t) => t.replace(/^\.+|\.+$/g, ""))
    .filter((t) => t.length > 1 && !STOP.has(t));
}

/** A rough stem, so "rolls", "rolling" and "roll" meet. */
function stem(t: string): string {
  return t.replace(/(ing|ed|es|s)$/, "").replace(/(.)\1$/, "$1");
}

function hits(queryStem: string, field: string[]): boolean {
  return field.some((w) => {
    const s = stem(w);
    return s === queryStem || (queryStem.length >= 4 && (s.startsWith(queryStem) || (queryStem.startsWith(s) && s.length >= 4)));
  });
}

const MIN_SCORE = 2.5;

const indexCache = new Map<string, { q: string[]; k: string[]; body: string[] }>();
function indexOf(a: Answer) {
  let entry = indexCache.get(a.id);
  if (!entry) {
    entry = {
      q: tokens(a.question),
      k: tokens(a.keywords.join(" ")),
      body: tokens([a.short, ...a.details, a.topic].join(" ")),
    };
    indexCache.set(a.id, entry);
  }
  return entry;
}

/** Answers for a free-text question, best first. Every query word is
 * looked for in the question (most weight), the keywords, then the answer
 * text; whole keyword phrases ("spit up", "car seat") count extra. A small
 * bonus goes to answers that fit the child's age. Empty when nothing fits. */
export function searchAnswers(query: string, ageMonths?: number): Answer[] {
  const qTokens = tokens(query);
  if (qTokens.length === 0) return [];
  const lower = ` ${query.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9.]+/g, " ")} `;
  const scored = ANSWERS.map((a) => {
    const idx = indexOf(a);
    let score = 0;
    let matched = 0;
    for (const t of qTokens) {
      const s = stem(t);
      const inQ = hits(s, idx.q);
      const inK = hits(s, idx.k);
      const inBody = hits(s, idx.body);
      if (inQ) score += 3;
      if (inK) score += 2.5;
      if (inBody) score += 0.75;
      if (inQ || inK || inBody) matched++;
    }
    for (const phrase of a.keywords) {
      if (phrase.includes(" ") && lower.includes(` ${phrase} `)) score += 4;
    }
    if (matched === 0) return { a, score: 0 };
    score *= 0.5 + 0.5 * (matched / qTokens.length);
    // The age bonus only reorders answers that already match well enough.
    if (score >= MIN_SCORE && ageMonths !== undefined && ageMonths >= a.ages[0] && ageMonths < a.ages[1]) score += 0.5;
    return { a, score };
  });
  return scored
    .filter((s) => s.score >= MIN_SCORE)
    .sort((x, y) => y.score - x.score)
    .map((s) => s.a);
}

/** Questions to suggest before anything is typed: the ones that fit the
 * child's age, narrowest age range first (the most specific to now). */
export function popularFor(ageMonths: number, count = 6): Answer[] {
  return ANSWERS.filter((a) => ageMonths >= a.ages[0] && ageMonths < a.ages[1])
    .sort((x, y) => x.ages[1] - x.ages[0] - (y.ages[1] - y.ages[0]))
    .slice(0, count);
}

export function answerById(id: string): Answer | undefined {
  return ANSWERS.find((a) => a.id === id);
}
