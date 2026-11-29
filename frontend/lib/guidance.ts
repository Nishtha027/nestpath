// Age-by-age parenting guidance for the Guide page and Home's stage card.
// This is the ONE place this content lives. Everything is paraphrased from
// official public sources (CDC "Learn the Signs. Act Early." milestones,
// CDC infant and toddler nutrition, CDC Positive Parenting Tips, NIH Safe
// to Sleep, AAP healthychildren.org), read on GUIDE_LAST_VERIFIED. Re-check
// against those pages, not a third-party summary, before changing anything.
// Tested in lib/guidance.test.ts.

export const GUIDE_LAST_VERIFIED = "2026-11-29";

export type Source = { label: string; url: string };

export type MilestoneGroup = "Social and emotional" | "Talking and understanding" | "Thinking and learning" | "Moving";

export type GuideStage = {
  key: string;
  /** Completed months: the stage covers fromMonth <= age < toMonth. */
  fromMonth: number;
  toMonth: number;
  label: string;
  /** One line on what this stage is about. */
  focus: string;
  /** "By 2 months" -- the CDC checklist this stage works towards. */
  milestonesBy: string;
  milestonesUrl: string;
  milestones: Record<MilestoneGroup, string[]>;
  play: string[];
  feeding: string[];
  sleep: string[];
  safety: string[];
  /** Stage-specific reasons to call the doctor, on top of the shared ones. */
  callDoctor: string[];
  /** A developmental screening the AAP recommends at this stage's checkups. */
  screening?: string;
  sources: Source[];
};

const CDC_MILESTONES = "https://www.cdc.gov/act-early/milestones";
const SRC = {
  solids: { label: "CDC: when, what and how to introduce solid foods", url: "https://www.cdc.gov/infant-toddler-nutrition/foods-and-drinks/when-what-and-how-to-introduce-solid-foods.html" },
  avoid: { label: "CDC: foods and drinks to avoid or limit", url: "https://www.cdc.gov/infant-toddler-nutrition/foods-and-drinks/foods-and-drinks-to-avoid-or-limit.html" },
  milk: { label: "CDC: cow's milk and milk alternatives", url: "https://www.cdc.gov/infant-toddler-nutrition/foods-and-drinks/cows-milk-and-milk-alternatives.html" },
  newborn: { label: "CDC: breastfeeding a newborn", url: "https://www.cdc.gov/infant-toddler-nutrition/breastfeeding/newborn-basics.html" },
  sleep: { label: "NIH Safe to Sleep: ways to reduce baby's risk", url: "https://safetosleep.nichd.nih.gov/reduce-risk/reduce" },
  tummy: { label: "NIH Safe to Sleep: tummy time", url: "https://safetosleep.nichd.nih.gov/reduce-risk/tummy-time" },
  infants: { label: "CDC Positive Parenting Tips: infants (0 to 1 year)", url: "https://www.cdc.gov/child-development/positive-parenting-tips/infants.html" },
  toddlers: { label: "CDC Positive Parenting Tips: toddlers (1 to 2 years)", url: "https://www.cdc.gov/child-development/positive-parenting-tips/toddlers-1-2-years.html" },
  fever: { label: "AAP (healthychildren.org): fever and your baby", url: "https://www.healthychildren.org/English/health-issues/conditions/fever/Pages/Fever-and-Your-Baby.aspx" },
  whenToCall: { label: "AAP (healthychildren.org): when to call the pediatrician", url: "https://www.healthychildren.org/English/health-issues/conditions/fever/Pages/When-to-Call-the-Pediatrician.aspx" },
};
const milestonesSource = (age: string, page: string): Source => ({ label: `CDC milestones: ${age}`, url: `${CDC_MILESTONES}/${page}.html` });

// Shared by several stages.
const SAFE_SLEEP = [
  "Back to sleep for every nap and every night until 1 year, even for babies with reflux.",
  "A firm, flat crib, bassinet or play yard with only a fitted sheet. No pillows, blankets, bumpers or toys.",
  "Share a room, not a bed: their own sleep space in your room for at least the first 6 months.",
  "A couch or armchair is never a safe place to sleep, and car seats, swings and slings aren't for regular naps.",
];
const INFANT_SAFETY = [
  "Never shake a baby. If the crying gets too much, lay them on their back in the crib and step away for a few minutes.",
  "Rear-facing car seat in the back seat, every ride.",
  "Keep them away from secondhand smoke, and never carry a hot drink while holding them.",
];
const NO_HONEY_MILK_JUICE =
  "Before 12 months: no honey (botulism risk), no cow's milk or plant milk as a drink, and no juice.";

export const GUIDE_STAGES: GuideStage[] = [
  {
    key: "0-2",
    fromMonth: 0,
    toMonth: 2,
    label: "Newborn to 2 months",
    focus: "Feeding, sleeping and getting to know each other. Holding and answering them can't spoil them.",
    milestonesBy: "By 2 months",
    milestonesUrl: `${CDC_MILESTONES}/2-months.html`,
    milestones: {
      "Social and emotional": ["Calms down when spoken to or picked up", "Looks at your face", "Seems happy to see you", "Smiles when you talk to or smile at them"],
      "Talking and understanding": ["Makes sounds other than crying", "Reacts to loud sounds"],
      "Thinking and learning": ["Watches you as you move", "Looks at a toy for several seconds"],
      Moving: ["Holds head up during tummy time", "Moves both arms and both legs", "Opens hands briefly"],
    },
    play: [
      "Answer their coos with smiles and words. It's their first back-and-forth conversation.",
      "Talk, read and sing every day, even though they can't answer yet.",
      "Cuddle and hold them as much as you like.",
      "Tummy time while they're awake and watched: start with 2 or 3 short sessions of 3 to 5 minutes a day, working up to 15 to 30 minutes a day by about 2 months.",
      "No screens except video calls.",
    ],
    feeding: [
      "Breast milk or formula is all they need. Newborns may feed every 1 to 3 hours, day and night.",
      "Breastfed babies usually feed 8 to 12 times in 24 hours, and are back to birth weight by day 10 to 14.",
      "By day 5, expect about 6 wet diapers and 3 dirty ones a day. Logging diapers here makes that easy to check.",
    ],
    sleep: [
      ...SAFE_SLEEP,
      "Offer a pacifier for sleep once breastfeeding is going well (or right away with formula). Don't tie it to clothing.",
      "Dress them for the room, keep hats off indoors and keep their head and face uncovered.",
      "Stop swaddling once they start trying to roll, usually around 3 months.",
    ],
    safety: [...INFANT_SAFETY, "Keep anything that could cover their face away from them."],
    callDoctor: [
      "A rectal temperature of 100.4°F (38°C) or higher in a baby 3 months or younger: call your pediatrician right away, even if they seem fine otherwise.",
      "Fewer than 8 feeds a day most days, still losing weight after day 5, too few wet diapers, or yellowing skin: contact your provider right away.",
    ],
    sources: [milestonesSource("2 months", "2-months"), SRC.newborn, SRC.sleep, SRC.tummy, SRC.infants, SRC.fever],
  },
  {
    key: "2-4",
    fromMonth: 2,
    toMonth: 4,
    label: "2 to 4 months",
    focus: "Smiles turn social, and they start reaching for things.",
    milestonesBy: "By 4 months",
    milestonesUrl: `${CDC_MILESTONES}/4-months.html`,
    milestones: {
      "Social and emotional": ["Smiles on their own to get your attention", "Chuckles when you try to make them laugh", "Looks at you, moves or makes sounds to get or keep your attention"],
      "Talking and understanding": ['Coos ("oooo", "aahh")', "Makes sounds back when you talk", "Turns head towards your voice"],
      "Thinking and learning": ["Opens mouth when hungry at the sight of breast or bottle", "Looks at their hands with interest"],
      Moving: ["Holds head steady without support", "Holds a toy you put in their hand", "Swings an arm at toys", "Brings hands to mouth", "Pushes up onto elbows during tummy time"],
    },
    play: [
      "Floor time on a blanket so they can reach for and kick at toys.",
      "Let them explore safe toys with their mouth, as long as nothing is small enough to choke on.",
      "Peek-a-boo, gentle bouncing games, and calling them by name.",
      "Keep talking, reading and singing. Still no screens except video calls.",
    ],
    feeding: [
      "Still breast milk or formula only. Solids aren't recommended before 4 months.",
      "Watch for hunger cues like opening their mouth when they see the breast or bottle.",
    ],
    sleep: [...SAFE_SLEEP, "Stop swaddling once they start trying to roll over.", "From 4 months, babies need about 12 to 16 hours of sleep in 24 hours, naps included."],
    safety: [...INFANT_SAFETY, "They can wriggle and roll suddenly: keep a hand on them on the changing table, bed or sofa."],
    callDoctor: [
      "Under 3 months: a rectal temperature of 100.4°F (38°C) or higher means calling your pediatrician right away.",
      "From 3 to 6 months, the AAP says you may need to call at 101°F (38.3°C) or higher.",
    ],
    sources: [milestonesSource("4 months", "4-months"), SRC.solids, SRC.sleep, SRC.infants, SRC.fever],
  },
  {
    key: "4-6",
    fromMonth: 4,
    toMonth: 6,
    label: "4 to 6 months",
    focus: "Laughing, rolling and getting ready for first foods.",
    milestonesBy: "By 6 months",
    milestonesUrl: `${CDC_MILESTONES}/6-months.html`,
    milestones: {
      "Social and emotional": ["Knows familiar people", "Likes to look at themselves in a mirror", "Laughs"],
      "Talking and understanding": ["Takes turns making sounds with you", "Blows raspberries", "Squeals"],
      "Thinking and learning": ["Puts things in their mouth to explore them", "Reaches for a toy they want", "Closes lips to show they don't want more food"],
      Moving: ["Rolls from tummy to back", "Pushes up on straight arms during tummy time", "Leans on hands to support themselves when sitting"],
    },
    play: [
      "Copy their sounds and smiles, and wait for them to answer.",
      "Look at picture books together and name what you see on walks.",
      "Put a toy just out of reach to encourage rolling.",
      "Hold them sitting up, or standing with support, and name the things around you.",
    ],
    feeding: [
      "Most babies start solids at about 6 months. Signs they're ready: sitting up with support, good head control, opening their mouth for food and swallowing it instead of pushing it out.",
      "Iron-fortified infant cereals made from oat, barley or mixed grains are good first foods. Don't rely on rice cereal alone.",
      NO_HONEY_MILK_JUICE,
    ],
    sleep: [...SAFE_SLEEP, "About 12 to 16 hours of sleep in 24 hours, naps included."],
    safety: [...INFANT_SAFETY, "Lower the crib mattress before they can pull up, and keep small objects off the floor."],
    callDoctor: ["From 3 to 6 months, the AAP says you may need to call at a temperature of 101°F (38.3°C) or higher."],
    sources: [milestonesSource("6 months", "6-months"), SRC.solids, SRC.avoid, SRC.sleep, SRC.infants, SRC.fever],
  },
  {
    key: "6-9",
    fromMonth: 6,
    toMonth: 9,
    label: "6 to 9 months",
    focus: "First foods, babbling, and wariness of strangers.",
    milestonesBy: "By 9 months",
    milestonesUrl: `${CDC_MILESTONES}/9-months.html`,
    milestones: {
      "Social and emotional": ["Is shy, clingy or fearful around strangers", "Shows several facial expressions", "Looks when you call their name", "Reacts when you leave", "Smiles or laughs at peek-a-boo"],
      "Talking and understanding": ['Makes lots of sounds like "mamamama" and "bababa"', "Lifts arms up to be picked up"],
      "Thinking and learning": ["Looks for things when they drop out of sight", "Bangs two things together"],
      Moving: ["Gets to a sitting position alone", "Moves things from one hand to the other", "Rakes food towards themselves with their fingers", "Sits without support"],
    },
    play: [
      "Repeat their sounds and say simple words back.",
      'Teach "bye-bye" and shaking the head for "no".',
      "Peek-a-boo, dumping and refilling blocks, and passing a toy back and forth.",
      "Put toys just out of reach to encourage crawling, scooting or rolling.",
    ],
    feeding: [
      "Keep breast milk or formula going while you add solids.",
      "Start with mashed or puréed single foods, one new food every 3 to 5 days, then move to thicker, lumpier textures.",
      "Common allergens like egg, nut butters, wheat and shellfish can be offered alongside other foods. With severe eczema or an egg allergy, ask your doctor first about peanut foods.",
      "By 7 to 8 months: vegetables, fruit, meat and other proteins, plain yogurt and cheese, and whole grains.",
      NO_HONEY_MILK_JUICE,
    ],
    sleep: [...SAFE_SLEEP, "About 12 to 16 hours of sleep in 24 hours, naps included."],
    safety: [
      "Baby-proof before they crawl: lock away medicines and cleaners, and save Poison Help: 800-222-1222.",
      "Cut food into small pieces and keep small toys away.",
      "Rear-facing car seat in the back seat, every ride.",
    ],
    callDoctor: ["Over 6 months, the AAP says to call at a temperature of 103°F (39.4°C) or higher."],
    screening: "The AAP recommends a general developmental screening at the 9-month checkup.",
    sources: [milestonesSource("9 months", "9-months"), SRC.solids, SRC.avoid, SRC.sleep, SRC.infants, SRC.fever],
  },
  {
    key: "9-12",
    fromMonth: 9,
    toMonth: 12,
    label: "9 to 12 months",
    focus: "Pulling up, cruising, and first words.",
    milestonesBy: "By 12 months",
    milestonesUrl: `${CDC_MILESTONES}/1-year.html`,
    milestones: {
      "Social and emotional": ["Plays games with you, like pat-a-cake"],
      "Talking and understanding": ["Waves bye-bye", 'Calls a parent "mama", "dada" or another special name', 'Understands "no"'],
      "Thinking and learning": ["Puts something into a container", "Looks for things they saw you hide"],
      Moving: ["Pulls up to stand", "Walks holding on to furniture", "Drinks from a cup without a lid when you hold it", "Picks up small things between thumb and finger"],
    },
    play: [
      "Praise the behavior you want with words and hugs.",
      'Build on their attempts at words: if they say "ta", say "Yes, truck!"',
      'Save "no" for danger, and redirect them quickly the rest of the time.',
      "Let them push an empty box or a push toy to practice walking. Baby walkers aren't recommended.",
    ],
    feeding: [
      "Keep offering a variety of soft family foods cut small, alongside breast milk or formula.",
      "Plain yogurt is fine before 12 months. Water and plain milk are the best drinks once they're 1.",
      NO_HONEY_MILK_JUICE,
    ],
    sleep: [...SAFE_SLEEP.slice(0, 2), "About 12 to 16 hours of sleep in 24 hours, naps included."],
    safety: [
      "Gate the stairs, cover unused outlets and anchor heavy furniture.",
      "Lock away medicines, cleaners and poisons. Poison Help: 800-222-1222.",
      "Rear-facing car seat in the back seat, every ride.",
    ],
    callDoctor: ["Over 6 months, the AAP says to call at a temperature of 103°F (39.4°C) or higher."],
    sources: [milestonesSource("1 year", "1-year"), SRC.avoid, SRC.milk, SRC.sleep, SRC.infants, SRC.fever],
  },
  {
    key: "12-15",
    fromMonth: 12,
    toMonth: 15,
    label: "12 to 15 months",
    focus: "First steps, first words, and big feelings.",
    milestonesBy: "By 15 months",
    milestonesUrl: `${CDC_MILESTONES}/15-months.html`,
    milestones: {
      "Social and emotional": ["Copies other children while playing", "Shows you something they like", "Claps when excited", "Hugs a stuffed toy", "Shows you affection"],
      "Talking and understanding": ['Says one or two words besides "mama" or "dada"', "Looks at a familiar object when you name it", "Follows directions given with a gesture and words", "Points to ask for something or get help"],
      "Thinking and learning": ["Tries to use things the right way, like a phone, cup or book", "Stacks at least two small objects"],
      Moving: ["Takes a few steps on their own", "Feeds themselves with their fingers"],
    },
    play: [
      "Repeat and expand their words, and name things all day.",
      "Let them help with small jobs, like fetching shoes.",
      "Songs with actions, pretend phone calls with a teddy, and simple signs.",
      "Expect tantrums. Stay calm, and distraction often works.",
    ],
    feeding: [
      "Whole cow's milk can start at 12 months (not before): pasteurized, plain and unsweetened. About 2 servings of dairy a day is enough. Too much milk crowds out other foods.",
      "Juice isn't needed. If you give it, the AAP limit for ages 1 to 3 is 4 oz of 100% juice a day.",
      "No added sugar, sugary drinks or caffeine before age 2.",
    ],
    sleep: ["About 11 to 14 hours of sleep in 24 hours, naps included.", "Steady bedtime and mealtime routines help."],
    safety: [
      "Never leave them near water without watching. Drowning is a leading cause of injury and death at this age.",
      "Keep the car seat rear-facing until they reach the seat's top height or weight limit.",
      "Never leave them alone in a car, even for a minute.",
    ],
    callDoctor: ["A fever lasting more than 24 hours in a child under 2 is a reason to call the doctor."],
    sources: [milestonesSource("15 months", "15-months"), SRC.milk, SRC.avoid, SRC.toddlers, SRC.whenToCall],
  },
  {
    key: "15-18",
    fromMonth: 15,
    toMonth: 18,
    label: "15 to 18 months",
    focus: "Walking well, pretend play, and wanting to do it themselves.",
    milestonesBy: "By 18 months",
    milestonesUrl: `${CDC_MILESTONES}/18-months.html`,
    milestones: {
      "Social and emotional": ["Moves away from you but checks you're nearby", "Points to show you something interesting", "Puts hands out to be washed", "Looks at a few pages of a book with you", "Helps you dress them by pushing an arm through a sleeve or lifting a foot"],
      "Talking and understanding": ['Says three or more words besides "mama" or "dada"', "Follows one-step directions without gestures"],
      "Thinking and learning": ["Copies chores, like sweeping", "Plays with toys simply, like pushing a toy car"],
      Moving: ["Walks without holding on", "Scribbles", "Drinks from an open cup, maybe spilling", "Feeds themselves with fingers", "Tries to use a spoon", "Climbs on and off a couch or chair"],
    },
    play: [
      "Pretend play, like feeding a stuffed animal with a spoon.",
      "Talk about feelings: bring a teddy to a sad friend.",
      "Ask simple questions and give simple choices.",
      "Get down to their eye level, name body parts, and make a calm spot for upset moments.",
    ],
    feeding: [
      "Let them practice with a spoon and an open cup. Expect mess.",
      "Picky eating is normal. Keep offering new foods without battles.",
      "Water and plain milk are the best drinks. No sugary drinks or caffeine before age 2.",
    ],
    sleep: ["About 11 to 14 hours of sleep in 24 hours, naps included."],
    safety: [
      "Block stairs, lock garage and basement doors, and turn pot handles inwards.",
      "Keep sharp objects, medicines and cleaners locked away. Store guns locked, out of reach.",
      "No screens before 18 months except video calls.",
    ],
    callDoctor: [
      "A fever lasting more than 24 hours in a child under 2 is a reason to call the doctor.",
      "Most children aren't ready for toilet training until 2 to 3 years. Ask your doctor if you're unsure.",
    ],
    screening: "The AAP recommends a general developmental screening and an autism screening at the 18-month checkup.",
    sources: [milestonesSource("18 months", "18-months"), SRC.avoid, SRC.toddlers, SRC.whenToCall],
  },
  {
    key: "18-24",
    fromMonth: 18,
    toMonth: 24,
    label: "18 to 24 months",
    focus: "Two-word sentences, running, and learning to share.",
    milestonesBy: "By 2 years",
    milestonesUrl: `${CDC_MILESTONES}/2-years.html`,
    milestones: {
      "Social and emotional": ["Notices when others are hurt or upset", "Looks at your face to see how to react to something new"],
      "Talking and understanding": ["Points to things in a book when you ask", 'Says at least two words together, like "more milk"', "Points to at least two body parts", "Uses gestures beyond waving and pointing, like blowing a kiss or nodding"],
      "Thinking and learning": ["Holds something in one hand while using the other", "Tries switches, knobs or buttons on toys", "Plays with more than one toy at a time"],
      Moving: ["Kicks a ball", "Runs", "Walks up a few stairs, with or without help", "Eats with a spoon"],
    },
    play: [
      "Repeat and expand their words into short sentences.",
      "Supervised playdates to practice sharing and taking turns.",
      "Let them help at mealtimes and with simple chores.",
      "Balls to kick, roll and throw, and simple puzzles.",
      "From 18 months, keep screen time small and watch together.",
    ],
    feeding: [
      "By 2, most toddlers can eat what the family eats, cut to a safe size.",
      "About 2 servings of dairy a day. Water and plain milk are the best drinks.",
      "No added sugar, sugary drinks or caffeine before age 2.",
    ],
    sleep: ["About 11 to 14 hours of sleep in 24 hours, naps included."],
    safety: [
      "Always watch them near water, including baths and paddling pools.",
      "Keep the car seat rear-facing until they reach the seat's top height or weight limit, then a forward-facing seat with a harness.",
      "Lock away medicines, cleaners and poisons. Poison Help: 800-222-1222.",
    ],
    callDoctor: ["A fever lasting more than 24 hours in a child under 2 is a reason to call the doctor."],
    screening: "The AAP recommends an autism screening at the 24-month checkup.",
    sources: [milestonesSource("2 years", "2-years"), SRC.milk, SRC.avoid, SRC.toddlers, SRC.whenToCall],
  },
];

/** For every stage: when development itself is the worry. */
export const ACT_EARLY = {
  points: [
    "If your child hasn't reached one or more of these milestones, has lost skills they had, or something just feels off, don't wait. Talk to their doctor and ask about a developmental screening.",
    "Every child grows at their own pace. These are things most children do by this age, so missing one is a reason to ask, not to panic.",
    "If you're still worried, ask for a referral to a specialist, and contact your state's early intervention program (cdc.gov/FindEI). You don't need a doctor's referral to call them.",
  ],
  source: { label: "CDC: Act early", url: `${CDC_MILESTONES}/index.html` },
};

/** For every stage, alongside its own reasons. */
export const CALL_RIGHT_AWAY = [
  "With a fever, call right away if they seem very ill, unusually drowsy or very fussy, have trouble breathing, a stiff neck, an unexplained rash, repeated vomiting or diarrhea, or a seizure.",
  "If you think it's an emergency, call 911.",
];

/** Whole calendar months between two YYYY-MM-DD dates, so a stage turns
 * over on the day (the first birthday is 12, not 11.99). */
export function completedMonths(birthDate: string, today: string): number {
  const [by, bm, bd] = birthDate.split("-").map(Number);
  const [ty, tm, td] = today.split("-").map(Number);
  return (ty - by) * 12 + (tm - bm) - (td < bd ? 1 : 0);
}

/** The stage for a child born on `birthDate`, on `today` (YYYY-MM-DD).
 * Before birth it's the newborn stage; from 2 years on, the last stage. */
export function stageFor(birthDate: string, today: string): GuideStage {
  const months = completedMonths(birthDate, today);
  return GUIDE_STAGES.find((s) => months < s.toMonth) ?? GUIDE_STAGES[GUIDE_STAGES.length - 1];
}

/** True once a child is past the guide's range (2 years and up). */
export function pastGuide(birthDate: string, today: string): boolean {
  return completedMonths(birthDate, today) >= GUIDE_STAGES[GUIDE_STAGES.length - 1].toMonth;
}

export function stageIndex(key: string): number {
  return GUIDE_STAGES.findIndex((s) => s.key === key);
}

/** `birthDate` plus `months` calendar months, as YYYY-MM-DD. A day the
 * month doesn't have is pulled back to its last day (Jan 31 + 1 = Feb 28). */
export function addMonthsISO(birthDate: string, months: number): string {
  const [y, m, d] = birthDate.split("-").map(Number);
  const total = m - 1 + months;
  const year = y + Math.floor(total / 12);
  const month = ((total % 12) + 12) % 12;
  const last = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(Math.min(d, last)).padStart(2, "0")}`;
}

function daysBetween(from: string, to: string): number {
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000);
}

export type StageTiming = {
  /** When the stage starts and ends for this child (YYYY-MM-DD). */
  starts: string;
  ends: string;
  /** How far through the stage the child is today, 0 to 1. */
  fraction: number;
  /** Days until the stage starts (0 once it has). */
  daysUntil: number;
  /** Days left in the stage (0 once it's over). */
  daysLeft: number;
};

/** Where a child is in `stage` on `today`: for the "Day 12 of 61" bar and
 * the "starts in 3 weeks" line on stages ahead. */
export function stageTiming(birthDate: string, stage: GuideStage, today: string): StageTiming {
  const starts = addMonthsISO(birthDate, stage.fromMonth);
  const ends = addMonthsISO(birthDate, stage.toMonth);
  const length = Math.max(1, daysBetween(starts, ends));
  const into = daysBetween(starts, today);
  return {
    starts,
    ends,
    fraction: Math.min(1, Math.max(0, into / length)),
    daysUntil: Math.max(0, -into),
    daysLeft: Math.max(0, daysBetween(today, ends)),
  };
}
