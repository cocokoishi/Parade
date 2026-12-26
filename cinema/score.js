// Each camera has its own name and blocking. Adjacent cameras sometimes share
// a physical set, so the subject can finish a movement across the edit.
// Times are media seconds. A dissolve is not simulated by running two clocks.
export const chapters=[
  [0,      '灯守',     'The keeper',       '守灯人'],
  [20.43,  '水没線',   'The drowned line', '沉没线'],
  [78.33,  '海の底',   'The lower city',   '海底之城'],
  [138.03, '百鬼の列', 'Night procession', '夜行'],
  [187.53, '息継ぎ',   'One breath',       '换气'],
  [207.93, '鎖の塔',   'The mooring',      '锚塔'],
  [265.53, '離水',     'Liftoff',          '离水'],
  [313.53, '帰路',     'Homecoming',       '归途']
];
export const cuts=[
  // The last lamp. A signal crosses the sea, answered by a low call.
  [0,      'wick',      'kindle'],
  [5.13,   'wick',      'lift'],
  [8.73,   'rooftop',   'island'],
  [13.53,  'rooftop',   'captive'],
  [18.33,  'hawser',    'tension'],
  // The moving train awakens the flooded district, household by household.
  [20.43,  'drum',      'tutti'],
  [21.93,  'tram',      'headlights'],
  [24.33,  'tram',      'viaduct'],
  [30.33,  'carriage',  'straps'],
  [33.93,  'carriage',  'reflection'],
  [39.93,  'arcade',    'awnings'],
  [45.93,  'arcade',    'paper'],
  [49.53,  'flotilla',  'oars'],
  [53.13,  'flotilla',  'confluence'],
  [59.13,  'spire',     'height'],
  [66.33,  'beacons',   'relay'],
  [71.13,  'gates',     'part'],
  [75.93,  'gates',     'plunge'],
  // A descent through bells and submerged streets into a petrified forest.
  [78.33,  'soundings', 'surface'],
  [83.13,  'belfry',    'abyss'],
  [87.93,  'belfry',    'clapper'],
  [90.33,  'drift',     'shoal'],
  [96.33,  'drift',     'underside'],
  [102.33, 'library',   'pages'],
  [105.93, 'library',   'stacks'],
  [111.93, 'medusae',   'tentacles'],
  [116.73, 'medusae',   'ascent'],
  [122.73, 'mangrove',  'roots'],
  [128.73, 'hart',      'pursuit'],
  [133.53, 'hart',      'crown'],
  // The procession gathers speed, crossing a salt flat over a chasm.
  [138.03, 'drum',      'mallet'],
  [141.63, 'drum',      'answer'],
  [145.23, 'drum',      'brass'],
  [145.98, 'silk',      'gust'],
  [147.93, 'salt',      'colossi'],
  [153.93, 'salt',      'footfall'],
  [157.53, 'pilgrims',  'masks'],
  [161.13, 'pilgrims',  'ribbon'],
  [167.13, 'kites',     'flight'],
  [171.93, 'kites',     'bank'],
  [176.73, 'bridge',    'precipice'],
  [181.53, 'bridge',    'run'],
  [185.13, 'bridge',    'fracture'],
  // The music drops away. The lost light is returned by a living animal.
  [187.53, 'fall',      'inversion'],
  [193.53, 'fall',      'reach'],
  [198.33, 'breath',    'recognition'],
  [204.33, 'breath',    'rescue'],
  // Ascend the anchor tower. Its mechanism consumes the lantern's light.
  [207.93, 'cage',      'counterweight'],
  [211.53, 'cage',      'shaft'],
  [217.53, 'furnace',   'pour'],
  [222.33, 'furnace',   'hammers'],
  [227.13, 'loom',      'threads'],
  [233.13, 'loom',      'shuttle'],
  [236.73, 'circuit',   'switchyard'],
  [241.53, 'circuit',   'contact'],
  [246.33, 'sanctum',   'altar'],
  [252.33, 'sanctum',   'offering'],
  [255.93, 'cocoon',    'latch'],
  [259.53, 'cocoon',    'wings'],
  [263.13, 'cocoon',    'departure'],
  // The chain yields. Rain runs uphill. A city takes flight.
  [265.53, 'shackle',   'strain'],
  [270.33, 'shackle',   'hairline'],
  [273.93, 'shackle',   'release'],
  [275.13, 'rupture',   'recoil'],
  [278.73, 'inundation','reverse'],
  [284.73, 'breach',    'leviathan'],
  [290.73, 'breach',    'flukes'],
  [294.33, 'uplift',    'cascades'],
  [299.13, 'uplift',    'among'],
  [303.93, 'firmament', 'crest'],
  [308.73, 'firmament', 'fleet'],
  // A small trace left on the seabed.
  [313.53, 'prairie',   'poppies'],
  [318.33, 'prairie',   'path'],
  [323.13, 'seed',      'relic'],
  [329.13, 'seed',      'sprout'],
  [335.13, 'titles',    'afterglow'],
  [344.067]
];
export function shotAt(time) {
  let a=0,b=cuts.length-1;
  while(b-a>1) {
    const m=(a+b)>>1;
    if(time<cuts[m][0])b=m;else a=m;
  }
  return a;
}
