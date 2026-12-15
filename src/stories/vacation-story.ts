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
    body: `You wake up somewhere you do not recognize, with the boy already sitting up beside you. He looks around at the unfamiliar place, then back at you. "Okay," he says. "Where do you think we are?"

    There are two ways to get your bearings.`,
    choices: [
      { label: 'If you sit up slowly and take in the whole strange place,', target: 7 },
      { label: 'If you push open the curtains and look outside,', target: 12 },
    ],
  },

  // ---------- Season ----------

  7: {
    id: 7,
    body: `The boy is already at the window, squinting at the light outside. "First things first," he says. "What kind of air do you think we're in?"`,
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
    body: `You step outside and warmth settles on your shoulders. The boy watches you for a second, then asks, "How warm is it where we've woken up?"`,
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
    body: `The air has a bite to it, and the boy pulls his sleeves down over his hands. "How warm — or crisp — is it here?" he asks.`,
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
    body: `You can see your breath in little clouds. The boy grins and wraps his coat tighter. "How cold do you think it is?"`,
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
    body: `Somewhere past the edge of where you woke up, a path splits in two under the sky. The boy looks around, then back at you. "Is Hannah here with us, or did she stay home?"`,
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
    body: `You both walk a little further into the view, trying to get your bearings. The boy looks thoughtful, then asks, "How long are we staying here?"`,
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
    body: `You pass a little shop window with the prices rubbed away. The boy checks his pockets, then asks, "What's the budget vibe for this trip?"`,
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
    body: `The two of you pause under a sky that does not look quite like home. "How fast do you want to move while we're here?" the boy asks, drawing three tiny footprints in the dust with his shoe.`,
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
    body: `The boy turns to you, and for a second the whole strange place seems to hold its breath. "If you could keep just one perfect moment from this trip," he asks, "which one would you frame?"`,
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
    body: `The boy glances back the way you came, then at you. "How did we get here?" he asks.`,
    choices: [
      {
        label: 'If you drove, windows down and snacks within reach,',
        target: 88,
        answer: { key: 'transport', label: 'Transport', value: 'Driving' },
      },
      {
        label: 'If you flew and watched clouds out of a tiny window,',
        target: 89,
        answer: { key: 'transport', label: 'Transport', value: 'Flying' },
      },
      {
        label: 'If you took the train and heard the rails click along,',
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
    body: `The boy checks his pockets like he is making an invisible packing list — he brought sunscreen this time. "What did you bring?"`,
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
        label: 'If Hannah’s favorite toy is tucked in your bag for luck,',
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
    body: `You both stop at the edge of the view, where the road splits one last time. The boy turns to you. "Last question," he says. "Which way does your heart pull?"`,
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
    imageOrientation: 'landscape',
    epilogueTarget: 130,
    body: `The trees open onto a cabin with a crooked chimney and a porch swing that is still swaying. Someone has left the kettle on, and there is a blanket with your name on it.

    The boy lets out a breath beside you and smiles. You both found it.`,
    destinationNote:
      'TODO: Personal note for Mountain Cabin. A cozy place to unplug, drink too much cocoa, and go on long walks with nowhere to be. Add the real cabin name and booking details here.',
  },

  112: {
    id: 112,
    isEnding: true,
    destination: 'Beach Resort',
    image: 'destinations/beach.jpg',
    imageOrientation: 'portrait',
    epilogueTarget: 130,
    body: `The boardwalk gives way to pale sand and water that looks like a postcard someone dropped. An umbrella is waiting, and nobody asks you to do anything.

    You feel your shoulders drop two whole inches. The boy is grinning beside you.`,
    destinationNote:
      'TODO: Personal note for Beach Resort. Add the real resort or beach town here, plus something sweet about warm sand, long dinners, and doing absolutely no work.',
  },

  116: {
    id: 116,
    isEnding: true,
    destination: 'Big City',
    image: 'destinations/city.jpg',
    imageOrientation: 'landscape',
    epilogueTarget: 130,
    body: `The street spills out into a whirl of lights, music, and tiny tables with candles. You order something you cannot pronounce, and it is the best decision of the trip.

    Somewhere a rooftop is glowing just for you. The boy raises his glass.`,
    destinationNote:
      'TODO: Personal note for Big City. Name the real city and add the things you want to do there: late dinners, a show, a museum, or simply walking around until you get lost.',
  },

  120: {
    id: 120,
    isEnding: true,
    destination: 'Road Trip',
    image: 'destinations/road-trip.jpg',
    imageOrientation: 'portrait',
    epilogueTarget: 130,
    body: `The road unspools ahead of you, dotted with diners and roadside signs. The playlist is on, you have made sure the Mini is out of eco mode, and there is nowhere to be. The horizon keeps saying "one more mile."

    The boy rides shotgun.`,
    destinationNote:
      'TODO: Personal note for Road Trip. Add the real route, the first stop, or a promise to take the scenic road and split the driving fairly (mostly).',
  },

  // ---------- Epilogue ----------

  130: {
    id: 130,
    isEpilogue: true,
    body: `You both stay a little longer, taking in the view. Wherever we are, I’m just glad we get to be here together.

    You have comfy shoes, a book for the journey, and a little room in the suitcase for a ridiculous souvenir.

    The boy looks over and smiles as you prepare for another adventure.`,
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
