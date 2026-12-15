import type { Book, Story } from './types.ts';

/**
 * The "vacation questions" story graph.
 *
 * Required question order:
 *   Season → Temperature → Hannah → Trip length → [Budget → Pace → Perfect moment]
 *   → Transport → Must-bring → Final fork → Ending → Epilogue
 *
 * Each choice carries an `answer` tag so the ending page can show a summary of
 * everything the reader picked. Page numbers stay sparse/non-sequential.
 *
 * Alias pages (`{ id, aliasOf }`) let several page numbers render the same
 * underlying page, so every choice on a page can point to a distinct page
 * number while the underlying DAG stays compact.
 *
 * TODO: Replace the four placeholder destinations, notes, and photos with the
 * real vacation picks. Search for "TODO" in this file.
 */

export const book: Book = {
  1: {
    id: 1,
    body: `A folded map slides out of the Christmas card and lands in your lap. It is drawn in green crayon, smells faintly of cinnamon, and has a note clipped to the corner: "Answer honestly. Pack socks. Love, Santa (probably)."

    There are two ways to begin, and both look suspiciously like a good idea.`,
    choices: [
      { label: 'If you curl up by the fire and open the map on your knees,', target: 7 },
      { label: 'If you pull on your boots and take the map out to the porch,', target: 12 },
    ],
  },

  // ---------- Season ----------

  7: {
    id: 7,
    body: `The fire pops and the map warms in your hands. The first question appears in ink that wiggles like it is trying not to laugh: what kind of air are you chasing?`,
    choices: [
      {
        label: 'If you picture warm sun on your shoulders and a breeze that smells like summer,',
        target: 19,
        answer: { key: 'season', label: 'Season', value: 'Warm' },
      },
      {
        label: 'If you want sweater weather, crunchy leaves, and a scarf with dramatic flair,',
        target: 24,
        answer: { key: 'season', label: 'Season', value: 'Crisp' },
      },
      {
        label: 'If your heart says snow, cocoa, and an unreasonable amount of wool,',
        target: 31,
        answer: { key: 'season', label: 'Season', value: 'Cold' },
      },
    ],
  },

  12: {
    id: 12,
    aliasOf: 7,
  },

  // ---------- Temperature ----------

  19: {
    id: 19,
    body: `Warm air it is. The map draws a little sun in the corner and then asks a follow-up: how warm are we talking, exactly?`,
    choices: [
      {
        label: 'If you want real heat — the kind that makes you order something frozen,',
        target: 40,
        answer: { key: 'temperature', label: 'Temperature', value: 'Hot' },
      },
      {
        label: 'If you want warm enough for short sleeves and long dinners,',
        target: 45,
        answer: { key: 'temperature', label: 'Temperature', value: 'Warm' },
      },
    ],
  },

  24: {
    id: 24,
    body: `Crisp it is. The map sketches a leaf in the margin, looks at it, and adds a scarf. Then it asks how warm or crisp the actual air should be.`,
    choices: [
      {
        label: 'If you want warm enough for short sleeves and long dinners,',
        target: 45,
        answer: { key: 'temperature', label: 'Temperature', value: 'Warm' },
      },
      {
        label: 'If you want crisp mornings and sunshine by lunch,',
        target: 52,
        answer: { key: 'temperature', label: 'Temperature', value: 'Crisp' },
      },
    ],
  },

  31: {
    id: 31,
    body: `Cold it is. The map adds a tiny pair of mittens to its own corner and asks you to be more specific about the cold.`,
    choices: [
      {
        label: 'If you want crisp mornings and sunshine by lunch,',
        target: 52,
        answer: { key: 'temperature', label: 'Temperature', value: 'Crisp' },
      },
      {
        label: 'If you want snow — the deeper the better,',
        target: 40,
        answer: { key: 'temperature', label: 'Temperature', value: 'Snow' },
      },
    ],
  },

  // ---------- Hannah coming? ----------

  40: {
    id: 40,
    body: `The weather question settles into the map like a stamp. Now the map wants to know about your plus-one — specifically, whether Hannah is coming.`,
    choices: [
      {
        label: 'If Hannah is absolutely coming and already has her new fleece,',
        target: 61,
        answer: { key: 'hannah', label: 'Hannah coming?', value: 'Yes' },
      },
      {
        label: 'If Hannah is staying home with a very good dog-sitter,',
        target: 66,
        answer: { key: 'hannah', label: 'Hannah coming?', value: 'No' },
      },
    ],
  },

  45: {
    id: 45,
    aliasOf: 40,
  },

  52: {
    id: 52,
    aliasOf: 40,
  },

  // ---------- Trip length ----------

  61: {
    id: 61,
    body: `Excellent — the map makes a tiny check mark and draws a dog bowl with “Hannah” on it in the margin. Then it asks how long you plan to disappear for, with three calendars growing steadily more reckless.`,
    choices: [
      {
        label: 'If you want a long weekend — just enough to feel sneaky about it,',
        target: 64,
        answer: { key: 'length', label: 'Trip length', value: 'Long weekend' },
      },
      {
        label: 'If a full week sounds like the sweet spot,',
        target: 68,
        answer: { key: 'length', label: 'Trip length', value: 'Full week' },
      },
      {
        label: 'If you are ready for a two-week epic with souvenirs and a new accent,',
        target: 70,
        answer: { key: 'length', label: 'Trip length', value: 'Two-week epic' },
        condition: { key: 'season', value: 'Warm' },
      },
    ],
  },

  66: {
    id: 66,
    aliasOf: 61,
  },

  // ---------- Budget vibe ----------

  64: {
    id: 64,
    body: `The map opens a little wallet, peeks inside, and quickly closes it again. It asks what kind of budget vibe we are going for — not to be nosy, just to pack accordingly.`,
    choices: [
      {
        label: 'If you are happiest cozy and thrifty: a kettle, a blanket, a good window,',
        target: 74,
        answer: { key: 'budget', label: 'Budget vibe', value: 'Cozy' },
      },
      {
        label: 'If this trip deserves a proper splurge,',
        target: 80,
        answer: { key: 'budget', label: 'Budget vibe', value: 'Splurge' },
      },
      {
        label: 'If you are happy to spend wherever the food is excellent,',
        target: 82,
        answer: { key: 'budget', label: 'Budget vibe', value: 'Eat well regardless' },
      },
    ],
  },

  68: {
    id: 68,
    aliasOf: 64,
  },

  70: {
    id: 70,
    aliasOf: 64,
  },

  // ---------- Pace ----------

  74: {
    id: 74,
    body: `Now the map wants to know how fast you want to move. It draws three tiny footprints in a row, then a fourth that stops for a snack.`,
    choices: [
      {
        label: 'If you want every day packed with things to see,',
        target: 83,
        answer: { key: 'pace', label: 'Pace', value: 'Packed' },
      },
      {
        label: 'If you want slow mornings and one good thing a day,',
        target: 86,
        answer: { key: 'pace', label: 'Pace', value: 'Slow' },
      },
      {
        label: 'If you want a mix — some plans, some room to wander,',
        target: 92,
        answer: { key: 'pace', label: 'Pace', value: 'Mix' },
      },
    ],
  },

  80: {
    id: 80,
    aliasOf: 74,
  },

  82: {
    id: 82,
    aliasOf: 74,
  },

  // ---------- One perfect moment ----------

  83: {
    id: 83,
    body: `The map takes a dramatic breath. If you could keep just one perfect moment from this trip, which one would you frame?`,
    choices: [
      {
        label: 'If it is a sunset that makes you forget your phone exists,',
        target: 73,
        answer: { key: 'moment', label: 'One perfect moment', value: 'Sunset' },
      },
      {
        label: 'If it is a long dinner with something delicious and nowhere to rush,',
        target: 76,
        answer: { key: 'moment', label: 'One perfect moment', value: 'Meal' },
      },
      {
        label: 'If it is a view you had to climb a bit to earn,',
        target: 78,
        answer: { key: 'moment', label: 'One perfect moment', value: 'View' },
      },
      {
        label: 'If it is a slow morning with absolutely nowhere to be,',
        target: 84,
        answer: {
          key: 'moment',
          label: 'One perfect moment',
          value: 'Morning with nowhere to be',
        },
      },
    ],
  },

  86: {
    id: 86,
    aliasOf: 83,
  },

  92: {
    id: 92,
    aliasOf: 83,
  },

  // ---------- Transport ----------

  73: {
    id: 73,
    body: `Almost there, says the map, which is clearly enjoying this. How do you want to get to the mystery place?`,
    choices: [
      {
        label: 'If you would rather drive, windows down and snacks within reach,',
        target: 88,
        answer: { key: 'transport', label: 'Transport', value: 'Driving' },
      },
      {
        label: 'If you would rather fly and watch clouds out of a tiny window,',
        target: 89,
        answer: { key: 'transport', label: 'Transport', value: 'Flying' },
      },
      {
        label: 'If you would rather take the train and hear the rails click along,',
        target: 90,
        answer: { key: 'transport', label: 'Transport', value: 'Train' },
      },
    ],
  },

  76: {
    id: 76,
    aliasOf: 73,
  },

  78: {
    id: 78,
    aliasOf: 73,
  },

  84: {
    id: 84,
    aliasOf: 73,
  },

  // ---------- Must-bring item ----------

  88: {
    id: 88,
    body: `The map checks its packing list twice. It wants to know the one non-negotiable thing you are bringing with you.`,
    choices: [
      {
        label: 'If your camera is already slung around your neck,',
        target: 91,
        answer: { key: 'must-bring', label: 'Must-bring item', value: 'Camera' },
      },
      {
        label: 'If your headphones are charged for the journey,',
        target: 94,
        answer: { key: 'must-bring', label: 'Must-bring item', value: 'Headphones' },
      },
      {
        label: 'If your bag has a dedicated fancy-snacks pocket,',
        target: 97,
        answer: { key: 'must-bring', label: 'Must-bring item', value: 'Fancy snacks' },
      },
      {
        label: 'If Hannah’s favorite toy is coming along for luck,',
        target: 101,
        answer: { key: 'must-bring', label: 'Must-bring item', value: 'Hannah’s toy' },
      },
    ],
  },

  89: {
    id: 89,
    aliasOf: 88,
  },

  90: {
    id: 90,
    aliasOf: 88,
  },

  // ---------- Final fork ----------

  91: {
    id: 91,
    body: `The map folds itself into a little arrow. One last fork in the road, and then the ink goes quiet. Which way does your heart pull?`,
    choices: [
      { label: 'If you follow the woodsmoke curling up from the trees,', target: 108 },
      {
        label: 'If you follow the sound of waves folding over each other,',
        target: 112,
        condition: { key: 'temperature', value: ['Hot', 'Warm'] },
      },
      {
        label: 'If you take the street that glows and hums with music,',
        target: 116,
        condition: { key: 'temperature', value: ['Warm', 'Crisp', 'Snow'] },
      },
      { label: 'If you point at the horizon and say "that way,"', target: 120 },
    ],
  },

  94: {
    id: 94,
    aliasOf: 91,
  },

  97: {
    id: 97,
    aliasOf: 91,
  },

  101: {
    id: 101,
    aliasOf: 91,
  },

  // ---------- Endings ----------
  // TODO: Replace placeholder destination names, notes, and images below.

  108: {
    id: 108,
    isEnding: true,
    destination: 'Mountain Cabin',
    image: 'destinations/moutains.jpg',
    epilogueTarget: 130,
    body: `The trees open onto a cabin with a crooked chimney and a porch swing that is still swaying. Someone has left the kettle on, and there is a blanket with your name on it.

    The map folds itself up, satisfied.`,
    destinationNote:
      'TODO: Personal note for Mountain Cabin. A cozy place to unplug, drink too much cocoa, and go on long walks with nowhere to be. Add the real cabin name and booking details here.',
  },

  112: {
    id: 112,
    isEnding: true,
    destination: 'Beach Resort',
    image: 'destinations/beach.jpg',
    epilogueTarget: 130,
    body: `The boardwalk gives way to pale sand and water that looks like a postcard someone dropped. An umbrella is waiting, and nobody is going to ask you to do anything.

    You feel your shoulders drop two whole inches.`,
    destinationNote:
      'TODO: Personal note for Beach Resort. Add the real resort or beach town here, plus something sweet about warm sand, long dinners, and doing absolutely no work.',
  },

  116: {
    id: 116,
    isEnding: true,
    destination: 'Big City',
    image: 'destinations/city.jpg',
    epilogueTarget: 130,
    body: `The street spills out into a whirl of lights, music, and tiny tables with candles. You order something you cannot pronounce, and it is the best decision of the trip.

    Somewhere a rooftop is glowing just for you.`,
    destinationNote:
      'TODO: Personal note for Big City. Name the real city and add the things you want to do there: late dinners, a show, a museum, or simply walking around until you get lost.',
  },

  120: {
    id: 120,
    isEnding: true,
    destination: 'Road Trip',
    image: 'destinations/road-trip.jpg',
    epilogueTarget: 130,
    body: `The road unspools ahead of you, dotted with diners and roadside signs. You have the playlist on and nowhere to be, and the horizon keeps saying "one more mile."

    The map rides shotgun.`,
    destinationNote:
      'TODO: Personal note for Road Trip. Add the real route, the first stop, or a promise to take the scenic road and split the driving fairly (mostly).',
  },

  // ---------- Epilogue ----------

  130: {
    id: 130,
    isEpilogue: true,
    body: `You close the map, and it folds itself neatly back into the Christmas card. Wherever you are going, the best part is who is going with you.

    Pack comfy shoes, bring a book for the journey, and leave a little room in the suitcase for a ridiculous souvenir.

    TODO: Replace this epilogue with your real closing message, booking link, or packing list.`,
  },
};

export const vacationStory: Story = {
  id: 'vacation-story',
  cover: {
    kicker: 'Choose Your Own Adventure®',
    tagline: 'A Christmas adventure for Stephanie Amico — choose from 4 possible endings',
    title: 'Where to Next?',
    author: 'by Corbin Kilmer',
    // TODO: Use your own cover image by putting the file in public/ and
    // setting this to its filename (e.g. 'cover.jpg').
    // Best results: portrait ~5:6 (e.g. 1000x1200), subject centered — the
    // image is cropped to fit the arched frame. You can also paste a full URL.
    image: 'vacation-cover.jpg',
  },
  book,
  endingKicker: 'The End?',
  endingLead: 'You picked {destination}.',
  summaryOrder: [
    'season',
    'temperature',
    'hannah',
    'length',
    'transport',
    'must-bring',
    'budget',
    'pace',
    'moment',
  ],
  restartPage: 1,
  epilogueButtonLabel: 'One more thing...',
};
