/**
 * The complete Choose Your Own Adventure page graph.
 *
 * This is the file to edit when turning placeholder destinations into the real
 * vacation picks. Keep page numbers sparse and non-sequential, and run
 * `npm run validate` after any edits.
 *
 * TODO: Replace the four placeholder destinations, notes, and photos with the
 * real ones. Search for "TODO" in this file.
 */

export type PageId = number;

export type Choice = {
  label: string;
  target: PageId;
};

export type Page = {
  id: PageId;
  body: string;
  choices?: Choice[];
  isEnding?: boolean;
  destination?: string;
  destinationNote?: string;
  image?: string;
};

export type Book = Record<PageId, Page>;

export const book: Book = {
  1: {
    id: 1,
    body: `You wake up to find a mysterious map slipped under the door. It is drawn in green crayon, smells faintly of cinnamon, and has a small note attached: "Pick one. Pack socks. Love, Santa (probably)."

    Outside, the world is crisp and bright, and every path looks like it might be the right one.`,
    choices: [
      { label: 'If you follow the pencilled path into the snowy pines,', target: 12 },
      { label: 'If you chase the smell of salt and sunscreen,', target: 23 },
      { label: 'If you board the late train that is just now leaving,', target: 31 },
    ],
  },

  12: {
    id: 12,
    body: `The pines close in around you like an audience leaning forward. Snow crunches underfoot, a woodpecker keeps time somewhere above, and your breath hangs in little clouds that seem to point uphill.

    Halfway up the ridge, the trail splits beneath a sign that has been chewed on by something with opinions.`,
    choices: [
      { label: 'If you climb toward the warm light in the trees,', target: 38 },
      { label: 'If you follow the suspiciously well-marked trail downhill,', target: 44 },
    ],
  },

  23: {
    id: 23,
    body: `You step out onto a wooden boardwalk that hums with sunlight. Seagulls argue over a dropped french fry, and somewhere a steel drum is playing the soundtrack to your best afternoon.

    A fork in the boardwalk offers two very different kinds of trouble.`,
    choices: [
      { label: 'If you kick off your shoes and run straight for the waves,', target: 47 },
      { label: 'If you rent a bicycle with a very loud bell,', target: 52 },
    ],
  },

  31: {
    id: 31,
    body: `The train doors hiss shut behind you, and the city opens up like a pop-up book. Lights flicker in shop windows, a busker tunes a guitar on the corner, and the whole place smells like fresh bread and possibility.

    You have exactly one free evening and absolutely no plan. Perfect.`,
    choices: [
      { label: 'If you wander into the neon-lit market,', target: 58 },
      { label: 'If you follow the street musician carrying a guitar case,', target: 63 },
    ],
  },

  44: {
    id: 44,
    body: `Downhill, the trees give way to a clearing with a little lake in the middle. A cabin sits on the far shore with smoke curling from its chimney, and a tiny ferry is tied to the dock.

    The ferry captain waves at you. So does the cabin door, somehow.`,
    choices: [
      { label: 'If you knock on the cabin door,', target: 84 },
      { label: 'If you hop on the little ferry across the lake,', target: 91 },
    ],
  },

  52: {
    id: 52,
    body: `The bicycle bell rings like a tiny alarm clock for adventures. You pedal past pastel houses, a stand selling lemonade in jars, and a dog wearing a sailor hat who seems to approve of your choices.

    At the edge of town, the road splits between the harbor and the open highway.`,
    choices: [
      { label: 'If you follow the gulls toward the harbor,', target: 97 },
      { label: 'If you follow the road past the last ice-cream stand,', target: 103 },
    ],
  },

  63: {
    id: 63,
    body: `You follow the musician down a side street, past a mural of a giant cat wearing sunglasses. The guitar case is full of paper stars, and the musician hands you one before disappearing into a doorway.

    The star has an address on it. Above the address, two arrows point in opposite directions.`,
    choices: [
      { label: 'If you take the stairs up to the rooftop bar,', target: 114 },
      { label: 'If you take the overnight bus out of town,', target: 108 },
    ],
  },

  91: {
    id: 91,
    body: `The ferry chugs across water so still it looks like it is holding its breath. On the other side, a busker is waiting with a guitar and a grin, and beyond him a wide road winds toward the horizon.

    He plays one chord and points at a signpost with two arrows.`,
    choices: [
      { label: 'If you buy the busker a lemonade and follow the road west,', target: 76 },
      { label: 'If you take the little path toward the sound of gulls,', target: 121 },
    ],
  },

  103: {
    id: 103,
    body: `The last ice-cream stand sits at the edge of everything, its neon sign buzzing in the dusk. The owner hands you a cone without asking and nods toward the highway.

    Two roads lie ahead: one climbs into the mountains, and one runs straight toward a string of roadside diners.`,
    choices: [
      { label: 'If you turn toward the mountain road,', target: 84 },
      { label: 'If you follow the diner lights along the flat highway,', target: 127 },
    ],
  },

  108: {
    id: 108,
    body: `The overnight bus is mostly empty, which makes it feel like a secret. You watch the city lights shrink in the window until a friendly driver announces a stop at a crossroads.

    When you step off, the air smells like pine needles on one side and fresh coffee on the other.`,
    choices: [
      { label: 'If you leave your bag by the bus and run back into the city lights,', target: 58 },
      { label: 'If you follow the pine-scented path into the hills,', target: 71 },
    ],
  },

  121: {
    id: 121,
    body: `The path over the dunes is steep, sandy, and possibly illegal, but the view from the top makes it worth it. Below you, waves fold over each other like a letter being tucked into an envelope.

    A cheerful fruit truck is parked on the sand, and the driver asks where you are headed.`,
    choices: [
      { label: 'If you point toward the furthest sunny beach,', target: 97 },
      { label: 'If you ask for a ride to wherever the music is,', target: 76 },
    ],
  },

  71: {
    id: 71,
    body: `The hills are quiet and green, and the road curves like it is trying to keep a secret. You pass a farm stand, a sleeping cat on a fence post, and a sign that simply says "Almost there."

    Ahead, the road forks around a mountain and a wide highway.`,
    choices: [
      { label: 'If you take the winding road up the mountain,', target: 84 },
      { label: 'If you take the highway toward the next town,', target: 127 },
    ],
  },

  // ---------- Endings ----------
  // TODO: Replace placeholder destination names, notes, and images below.

  38: {
    id: 38,
    isEnding: true,
    destination: 'Mountain Cabin',
    image: 'destinations/mountain-cabin.svg',
    body: `The light in the trees turns out to be a cabin with a crooked chimney and a porch swing that is still moving. You have a feeling the map brought you here on purpose.

    Inside, someone has already put the kettle on.`,
    destinationNote:
      'TODO: Personal note for Mountain Cabin. A cozy place to unplug, drink too much cocoa, and go on long walks with nowhere to be. Add the real cabin name and booking details here.',
  },

  84: {
    id: 84,
    isEnding: true,
    destination: 'Mountain Cabin',
    image: 'destinations/mountain-cabin.svg',
    body: `The door swings open before you knock. A fire crackles inside, boots are lined up by the mat, and a map on the wall has a small heart drawn over this exact spot.

    It seems the adventure has been waiting for you all along.`,
    destinationNote:
      'TODO: Personal note for Mountain Cabin. This is the second path to the same destination, so you can make the note different: mention a specific hike, a fireplace, or a plan to do absolutely nothing.',
  },

  47: {
    id: 47,
    isEnding: true,
    destination: 'Beach Resort',
    image: 'destinations/beach-resort.svg',
    body: `The waves catch you at the ankles and immediately declare you one of their own. Ahead, a bright resort sits on the sand with a pool the color of a blue raspberry slushie.

    A member of staff hands you a cold towel and a drink with a tiny umbrella.`,
    destinationNote:
      'TODO: Personal note for Beach Resort. Add the real resort or beach town here, plus something sweet about warm sand, long dinners, and doing absolutely no work.',
  },

  97: {
    id: 97,
    isEnding: true,
    destination: 'Beach Resort',
    image: 'destinations/beach-resort.svg',
    body: `The harbor opens onto a postcard: turquoise water, a strip of pale sand, and a little resort with white umbrellas that seem to be waving just for you.

    You follow the gulls until your feet hit the sand.`,
    destinationNote:
      'TODO: Personal note for Beach Resort. This is the second path to the beach, so you can customize it with a different angle: a sunset swim, seafood, or a promise to finally learn to snorkel.',
  },

  58: {
    id: 58,
    isEnding: true,
    destination: 'Big City',
    image: 'destinations/big-city.svg',
    body: `The neon-lit market is a wonderful blur of music, food stalls, and tiny string lights. You order something with no idea what it is, and it turns out to be the best thing you have ever eaten.

    A rooftop across the street glows like a promise.`,
    destinationNote:
      'TODO: Personal note for Big City. Name the real city and add the things you want to do there: late dinners, a show, a museum, or simply walking around until you get lost.',
  },

  114: {
    id: 114,
    isEnding: true,
    destination: 'Big City',
    image: 'destinations/big-city.svg',
    body: `The rooftop bar has fairy lights, a view of every building in the city, and a seat that is somehow empty right at the railing. A waiter brings over two glasses before you have even ordered.

    Below, the city hums its low, exciting hum.`,
    destinationNote:
      'TODO: Personal note for Big City. This is the second path to the city, so make it distinct: mention a specific restaurant, a concert, or the view from that rooftop.',
  },

  76: {
    id: 76,
    isEnding: true,
    destination: 'Road Trip',
    image: 'destinations/road-trip.svg',
    body: `The road unspools ahead of you, dotted with diners, weird roadside statues, and at least three signs for a giant ball of yarn. You have the good playlist on and nowhere to be.

    Somewhere along the way, the trip stops being about the destination.`,
    destinationNote:
      'TODO: Personal note for Road Trip. Add the real route, the first stop, or a promise to take the scenic road and split the driving fairly (mostly).',
  },

  127: {
    id: 127,
    isEnding: true,
    destination: 'Road Trip',
    image: 'destinations/road-trip.svg',
    body: `The highway stretches out like a ribbon tied around the whole country. You stop at a diner with bottomless coffee and a jukebox that still works, and you stay for one song too many.

    The open road is officially yours.`,
    destinationNote:
      'TODO: Personal note for Road Trip. This is the second path to the road trip, so you can mention a different stop, a snack tradition, or the moment you both realize you forgot the map on purpose.',
  },
};
