// Ten additional locations for the Blackwood case campaign.
// Every place is built from the same helper toolkit: walls with door gaps,
// themed floors/ceilings, point lights, props, colliders and anchor points.
import * as THREE from '../vendor/three.module.min.js';
import * as T from './textures.js';

export const WALL_H = 3.6;

// ---------------------------------------------------------------------------
// PLACE METADATA (order = campaign order after Blackwood Asylum)
// ---------------------------------------------------------------------------
export const PLACES = [
  {
    id: 'cathedral', name: "St. Aldric's Cathedral", short: 'ST. ALDRIC\'S', mapLabel: "ST. ALDRIC'S · FLOOR PLAN",
    kicker: 'NIGHT 02 · ST. ALDRIC\'S CATHEDRAL',
    blurb: 'The diocese sealed St. Aldric\'s after the choir stopped singing mid-verse. Four parish ledgers were hidden inside before the doors were bricked shut.',
    itemSingular: 'parish ledger', itemPlural: 'parish ledgers', itemTag: 'LEDGERS', markerLabel: 'LEDGER',
    radioLabel: 'sacristy radio', holdName: 'nave', extractionSeconds: 30,
    enemyCount: 8, enemySpeed: 1.30,
    intro: [
      'Dispatch to Cole. St. Aldric\'s is the second address on the ledger. Four parish books are still inside — recover them and radio from the sacristy.',
      'The bells have been ringing since midnight, Cole. Nobody is in the tower.',
    ],
    outro: 'The ledgers are locked in the evidence box. Behind you, the cathedral bells begin to toll by themselves.',
    bounds: [-22, 22, -18, 18], sky: 0x050607, fogColor: 0x080b0a, fog: 0.032,
    hemi: { sky: 0x4a5f7a, ground: 0x1a1410, intensity: 0.42 },
    walls: {
      stone: { plaster: '#676a62', plasterDark: '#3b3e39', tile: '#4d514b', tileAlt: '#5a5f57', grout: '#1f2320', rail: '#2c2721', wainscot: 0.5, tileSize: 84, seed: 101 },
      dark: { plaster: '#3f423d', plasterDark: '#242724', tile: '#343833', tileAlt: '#3c413b', grout: '#161917', rail: '#1d1a16', wainscot: 0.55, tileSize: 76, seed: 102 },
      wood: { plaster: '#55402f', plasterDark: '#34261c', tile: '#423021', tileAlt: '#503b28', grout: '#1d140e', rail: '#241810', wainscot: 0.55, tileSize: 72, seed: 103 },
    },
    floors: {
      base: { a: '#625c50', b: '#3d3a33', grout: '#1c1b18', tiles: 6, seed: 111 },
      nave: { a: '#807a68', b: '#4d4a3f', grout: '#23211c', tiles: 8, seed: 112 },
      wood: { planks: true, seed: 113, grime: 0.75 },
      crypt: { concrete: true, a: '#474540', seed: 114, grime: 0.85 },
      vestry: { a: '#6c5a45', b: '#45392d', grout: '#211a14', tiles: 4, seed: 115 },
    },
    ceilings: { base: { seed: 121, base: '#2f2d29' }, wood: { seed: 122, base: '#2c221a' } },
    build: buildCathedral,
  },
  {
    id: 'hotel', name: 'The Grand Excelsior Hotel', short: 'GRAND EXCELSIOR', mapLabel: 'GRAND EXCELSIOR · FLOOR PLAN',
    kicker: 'NIGHT 03 · THE GRAND EXCELSIOR',
    blurb: 'The Excelsior closed its doors after the owner vanished during a banquet. Four guest ledgers were never handed to the auditors — they are still somewhere inside.',
    itemSingular: 'guest ledger', itemPlural: 'guest ledgers', itemTag: 'LEDGERS', markerLabel: 'LEDGER',
    radioLabel: 'reception radio', holdName: 'lobby', extractionSeconds: 30,
    enemyCount: 8, enemySpeed: 1.33,
    intro: [
      'Cole, the Excelsior is next. Four guest ledgers are hidden in the lobby, ballroom, kitchen and manager\'s office.',
      'Every room is booked solid tonight. Nobody has checked out in twenty years.',
    ],
    outro: 'You carry the ledgers out past the bellhop cart. Upstairs, a ballroom phonograph starts playing to an empty floor.',
    bounds: [-22, 22, -18, 18], sky: 0x040506, fogColor: 0x0b0806, fog: 0.03,
    hemi: { sky: 0x6a5b4a, ground: 0x1a120c, intensity: 0.46 },
    walls: {
      lobby: { plaster: '#7c6847', plasterDark: '#4b3e2b', tile: '#4a3826', tileAlt: '#5b4630', grout: '#241a11', rail: '#b08d4f', wainscot: 0.58, tileSize: 84, seed: 201 },
      ballroom: { plaster: '#6d3c36', plasterDark: '#42221f', tile: '#4a2824', tileAlt: '#59312b', grout: '#1f0f0e', rail: '#b38f52', wainscot: 0.6, tileSize: 82, seed: 202 },
      corridor: { plaster: '#7b7457', plasterDark: '#4a4635', tile: '#3e4d45', tileAlt: '#48584f', grout: '#1d2420', rail: '#2c2a21', wainscot: 0.55, tileSize: 66, seed: 203 },
      room: { plaster: '#877c63', plasterDark: '#534c3c', tile: '#4f5d55', tileAlt: '#5a6a61', grout: '#222b27', rail: '#2e2a21', wainscot: 0.42, tileSize: 62, seed: 204 },
      kitchen: { plaster: '#8b9288', plasterDark: '#59615a', tile: '#8b958d', tileAlt: '#99a39a', grout: '#3a423c', rail: '#262c28', wainscot: 1, tileSize: 56, seed: 205 },
      office: { plaster: '#65513c', plasterDark: '#3f3225', tile: '#4d3b29', tileAlt: '#5b4631', grout: '#231910', rail: '#a3824b', wainscot: 0.55, tileSize: 72, seed: 206 },
    },
    floors: {
      base: { a: '#5b4a3b', b: '#3a2e24', grout: '#1d1610', tiles: 6, seed: 211 },
      lobby: { a: '#8d8775', b: '#2f3331', grout: '#151817', tiles: 6, seed: 212 },
      ballroom: { planks: true, seed: 213, grime: 0.7 },
      corridor: { a: '#6a3c36', b: '#43231f', grout: '#22110f', tiles: 3, seed: 214 },
      room: { planks: true, seed: 215, grime: 0.65 },
      kitchen: { a: '#8c958c', b: '#667069', grout: '#34403a', tiles: 8, seed: 216 },
      office: { planks: true, seed: 217, grime: 0.6 },
    },
    ceilings: { base: { seed: 221, base: '#2f2a22' }, gold: { seed: 222, base: '#3c3223' }, kitchen: { seed: 223, base: '#323a35' } },
    build: buildHotel,
  },
  {
    id: 'motel', name: 'Route 9 Motor Lodge', short: 'ROUTE 9 MOTEL', mapLabel: 'ROUTE 9 MOTOR LODGE · SITE PLAN',
    kicker: 'NIGHT 04 · ROUTE 9 MOTOR LODGE',
    blurb: 'A neon motel on an empty stretch of Route 9. The No Vacancy sign has burned for years, and four guests never checked out. Their ledgers are scattered across the rooms.',
    itemSingular: 'guest ledger', itemPlural: 'guest ledgers', itemTag: 'LEDGERS', markerLabel: 'LEDGER',
    radioLabel: 'office radio', holdName: 'motel office', extractionSeconds: 30,
    enemyCount: 9, enemySpeed: 1.35,
    intro: [
      'Route 9 Motor Lodge, Cole. The office radio is your way out. Find four guest ledgers in the rooms, laundry and ice house.',
      'The neon sign is still lit. That means something has been paying the power bill.',
    ],
    outro: 'The office radio goes quiet as the cruiser turns onto Route 9. In the rear-view mirror, every motel room light snaps on at once.',
    bounds: [-22, 22, -18, 18], sky: 0x04060d, fogColor: 0x080b14, fog: 0.024,
    hemi: { sky: 0x3f5378, ground: 0x12100d, intensity: 0.5 },
    walls: {
      brick: { plaster: '#5e4a3c', plasterDark: '#3b2d25', tile: '#5c4133', tileAlt: '#6b4c3d', grout: '#2a1e18', rail: '#291d16', wainscot: 0.3, tileSize: 44, seed: 301 },
      room: { plaster: '#90866e', plasterDark: '#5b5444', tile: '#4f5f57', tileAlt: '#5b6b62', grout: '#242d29', rail: '#2f2a21', wainscot: 0.45, tileSize: 60, seed: 302 },
      office: { plaster: '#6f5a42', plasterDark: '#453628', tile: '#503d2b', tileAlt: '#5d4833', grout: '#241a11', rail: '#96794a', wainscot: 0.5, tileSize: 66, seed: 303 },
      laundry: { plaster: '#7d857d', plasterDark: '#4f5751', tile: '#808b83', tileAlt: '#8f9a92', grout: '#37413b', rail: '#252c28', wainscot: 1, tileSize: 54, seed: 304 },
      shed: { plaster: '#62645c', plasterDark: '#3b3d37', tile: '#4d5049', tileAlt: '#585c54', grout: '#22251f', rail: '#262821', wainscot: 0.9, tileSize: 62, seed: 305 },
    },
    floors: {
      ground: { concrete: true, a: '#3b3d3c', seed: 311, grime: 0.8 },
      room: { a: '#7d7663', b: '#4e4a3e', grout: '#222019', tiles: 4, seed: 312 },
      office: { planks: true, seed: 313, grime: 0.7 },
      laundry: { a: '#828c85', b: '#5e6862', grout: '#313a35', tiles: 8, seed: 314 },
      pool: { a: '#3f7b86', b: '#2a5661', grout: '#1a3339', tiles: 6, seed: 315 },
    },
    ceilings: { base: { seed: 321, base: '#2c2e2b' }, room: { seed: 322, base: '#34312b' }, office: { seed: 323, base: '#30281f' } },
    build: buildMotel,
  },
  {
    id: 'lighthouse', name: 'Harrow Point Lighthouse', short: 'HARROW POINT', mapLabel: 'HARROW POINT · GROUND PLAN',
    kicker: 'NIGHT 05 · HARROW POINT LIGHTHOUSE',
    blurb: 'The lighthouse went dark forty years ago, but the keeper\'s logs keep being updated. Four pages of the final log are hidden around the station.',
    itemSingular: 'keeper log page', itemPlural: 'keeper log pages', itemTag: 'LOG PAGES', markerLabel: 'LOG PAGE',
    radioLabel: 'tower radio', holdName: 'tower base', extractionSeconds: 32,
    enemyCount: 9, enemySpeed: 1.37,
    intro: [
      'Harrow Point, Cole. The lantern room is dark but the tower radio still carries. Recover four pages of the keeper\'s final log.',
      'Keep the beam in sight. The rocks are slippery and the tide comes in fast.',
    ],
    outro: 'You pocket the last page as the lighthouse beam sweeps over the rocks. For one turn, it lights a figure standing on the water.',
    bounds: [-22, 22, -18, 18], sky: 0x050a12, fogColor: 0x0a121c, fog: 0.025,
    hemi: { sky: 0x48648a, ground: 0x14161a, intensity: 0.52 },
    walls: {
      stone: { plaster: '#8a8a80', plasterDark: '#55564f', tile: '#6a6c66', tileAlt: '#767871', grout: '#333530', rail: '#2c2c28', wainscot: 0.75, tileSize: 74, seed: 401 },
      tower: { plaster: '#75766e', plasterDark: '#484a45', tile: '#5d605a', tileAlt: '#696c65', grout: '#2a2d29', rail: '#252623', wainscot: 0.9, tileSize: 70, seed: 402 },
      wood: { plaster: '#5e4b39', plasterDark: '#3a2d21', tile: '#4a3828', tileAlt: '#584431', grout: '#20170f', rail: '#281c13', wainscot: 0.6, tileSize: 68, seed: 403 },
      shed: { plaster: '#59615c', plasterDark: '#363c38', tile: '#48504b', tileAlt: '#535c56', grout: '#202522', rail: '#242926', wainscot: 0.85, tileSize: 62, seed: 404 },
    },
    floors: {
      rock: { concrete: true, a: '#3a403c', seed: 411, grime: 0.9 },
      wood: { planks: true, seed: 412, grime: 0.75 },
      tower: { a: '#5e625d', b: '#3f433f', grout: '#1d201e', tiles: 8, seed: 413 },
      shed: { concrete: true, a: '#494d49', seed: 414, grime: 0.8 },
    },
    ceilings: { base: { seed: 421, base: '#2b2d2a' }, wood: { seed: 422, base: '#2c2219' }, tower: { seed: 423, base: '#262927' } },
    build: buildLighthouse,
  },
  {
    id: 'camp', name: 'Camp Wren', short: 'CAMP WREN', mapLabel: 'CAMP WREN · GROUND PLAN',
    kicker: 'NIGHT 06 · CAMP WREN',
    blurb: 'Camp Wren shut down after the last summer session. The camp radio still works, and four counselor logs are hidden across the cabins, mess hall and boathouse.',
    itemSingular: 'counselor log', itemPlural: 'counselor logs', itemTag: 'LOGS', markerLabel: 'LOG',
    radioLabel: 'mess hall radio', holdName: 'mess hall', extractionSeconds: 30,
    enemyCount: 10, enemySpeed: 1.38,
    intro: [
      'Camp Wren, Cole. The mess hall radio is your extraction line. Four counselor logs are stashed in the cabins, mess hall and boathouse.',
      'The campfire is still burning. Do not let it go out — or whatever is feeding it.',
    ],
    outro: 'The cruiser idles by the dock as the campfire collapses into embers. Out on the lake, a canoe drifts away with nobody in it.',
    bounds: [-22, 22, -18, 18], sky: 0x04070c, fogColor: 0x0a0f0d, fog: 0.026,
    hemi: { sky: 0x3b5370, ground: 0x12150f, intensity: 0.48 },
    walls: {
      cabin: { plaster: '#6e5a3f', plasterDark: '#443626', tile: '#503f2c', tileAlt: '#5e4a34', grout: '#221a11', rail: '#281d13', wainscot: 0.8, tileSize: 58, seed: 501 },
      mess: { plaster: '#7c6a4c', plasterDark: '#4c4030', tile: '#574632', tileAlt: '#665239', grout: '#251c12', rail: '#2c2116', wainscot: 0.72, tileSize: 62, seed: 502 },
      infirm: { plaster: '#8a8a7a', plasterDark: '#565749', tile: '#7c847c', tileAlt: '#8a938a', grout: '#343b35', rail: '#2a2e29', wainscot: 0.85, tileSize: 54, seed: 503 },
      dock: { plaster: '#5a4a37', plasterDark: '#372d21', tile: '#473827', tileAlt: '#544330', grout: '#1f170f', rail: '#251b12', wainscot: 0.85, tileSize: 60, seed: 504 },
    },
    floors: {
      ground: { concrete: true, a: '#333b2f', seed: 511, grime: 0.85 },
      cabin: { planks: true, seed: 512, grime: 0.72 },
      mess: { planks: true, seed: 513, grime: 0.7 },
      infirm: { a: '#858b7d', b: '#5c6257', grout: '#2e332c', tiles: 6, seed: 514 },
      dock: { planks: true, seed: 515, grime: 0.8 },
    },
    ceilings: { base: { seed: 521, base: '#28251f' }, wood: { seed: 522, base: '#2a2118' } },
    build: buildCamp,
  },
  {
    id: 'polaris', name: 'Polaris Outpost 7', short: 'POLARIS OUTPOST', mapLabel: 'POLARIS OUTPOST 7 · DECK PLAN',
    kicker: 'NIGHT 07 · POLARIS OUTPOST 7',
    blurb: 'A remote research station that went silent mid-experiment. Four research logs are locked inside its modules. The station reactor is still humming.',
    itemSingular: 'research log', itemPlural: 'research logs', itemTag: 'LOGS', markerLabel: 'LOG',
    radioLabel: 'comms console', holdName: 'central corridor', extractionSeconds: 32,
    enemyCount: 10, enemySpeed: 1.40,
    intro: [
      'Polaris Outpost 7, Cole. The comms console sits at the north end of the central corridor. Recover four research logs before the reactor cycles.',
      'Thermal shows movement in every module. The staff roster says nobody has been here for six months.',
    ],
    outro: 'The comms console crackles with static as the reactor spins down behind you. In the greenhouse, something presses against the glass.',
    bounds: [-22, 22, -18, 18], sky: 0x020507, fogColor: 0x050b0e, fog: 0.028,
    hemi: { sky: 0x3f657a, ground: 0x0f1618, intensity: 0.48 },
    walls: {
      panel: { plaster: '#64727a', plasterDark: '#39444b', tile: '#3e4c54', tileAlt: '#485860', grout: '#1a2328', rail: '#202b31', wainscot: 0.86, tileSize: 74, seed: 601 },
      lab: { plaster: '#7c8d93', plasterDark: '#48575c', tile: '#5a6f75', tileAlt: '#677d83', grout: '#24333a', rail: '#2a3a41', wainscot: 0.9, tileSize: 66, seed: 602 },
      reactor: { plaster: '#525f6b', plasterDark: '#2e3841', tile: '#394650', tileAlt: '#42525d', grout: '#161e24', rail: '#1c262e', wainscot: 0.92, tileSize: 70, seed: 603 },
      quarters: { plaster: '#7a7566', plasterDark: '#4a463c', tile: '#4c4e47', tileAlt: '#575a52', grout: '#20231f', rail: '#262823', wainscot: 0.55, tileSize: 62, seed: 604 },
      green: { plaster: '#566b62', plasterDark: '#31403a', tile: '#3c4f47', tileAlt: '#475c53', grout: '#18241f', rail: '#1d2a25', wainscot: 0.8, tileSize: 68, seed: 605 },
    },
    floors: {
      base: { a: '#566164', b: '#384245', grout: '#1a2124', tiles: 6, seed: 611 },
      reactor: { a: '#46525a', b: '#2d373d', grout: '#141b1f', tiles: 4, seed: 612 },
      lab: { a: '#7b8b8e', b: '#526268', grout: '#28343a', tiles: 8, seed: 613 },
      quarters: { concrete: true, a: '#4e4d45', seed: 614, grime: 0.7 },
      green: { a: '#3f5a4c', b: '#2a4036', grout: '#14221c', tiles: 8, seed: 615 },
    },
    ceilings: { base: { seed: 621, base: '#272f33' }, lab: { seed: 622, base: '#333e42' }, green: { seed: 623, base: '#243028' } },
    build: buildPolaris,
  },
  {
    id: 'theatre', name: 'The Orpheus Theatre', short: 'THE ORPHEUS', mapLabel: 'THE ORPHEUS THEATRE · FLOOR PLAN',
    kicker: 'NIGHT 08 · THE ORPHEUS THEATRE',
    blurb: 'The Orpheus closed on opening night of its final production. Four prompt books and ledgers were left backstage. The seats are full, but nobody is sitting in them.',
    itemSingular: 'prompt book', itemPlural: 'prompt books', itemTag: 'BOOKS', markerLabel: 'BOOK',
    radioLabel: 'box office radio', holdName: 'lobby', extractionSeconds: 32,
    enemyCount: 11, enemySpeed: 1.42,
    intro: [
      'The Orpheus Theatre, Cole. Four prompt books are missing — they are somewhere on stage, backstage and in the wings.',
      'The box office radio still has a line out. Reach it once you have every book.',
    ],
    outro: 'The lobby doors swing shut behind you. Through the glass, the stage curtains draw closed on their own.',
    bounds: [-22, 22, -18, 18], sky: 0x060405, fogColor: 0x0c0708, fog: 0.03,
    hemi: { sky: 0x5a4652, ground: 0x18100f, intensity: 0.44 },
    walls: {
      velvet: { plaster: '#642f2d', plasterDark: '#3c1a19', tile: '#4b2421', tileAlt: '#582b27', grout: '#200e0d', rail: '#b38e4c', wainscot: 0.52, tileSize: 74, seed: 701 },
      lobby: { plaster: '#7d6a4c', plasterDark: '#4a3e2c', tile: '#4c3928', tileAlt: '#5c4631', grout: '#231a11', rail: '#b99653', wainscot: 0.58, tileSize: 80, seed: 702 },
      back: { plaster: '#585754', plasterDark: '#343432', tile: '#464644', tileAlt: '#51514e', grout: '#1e1e1d', rail: '#262625', wainscot: 0.68, tileSize: 66, seed: 703 },
      wood: { plaster: '#5c4632', plasterDark: '#372a1e', tile: '#463425', tileAlt: '#54402d', grout: '#1e150e', rail: '#281c12', wainscot: 0.68, tileSize: 68, seed: 704 },
    },
    floors: {
      base: { concrete: true, a: '#3e3a36', seed: 711, grime: 0.8 },
      lobby: { a: '#8a816d', b: '#2e302d', grout: '#151716', tiles: 6, seed: 712 },
      auditorium: { a: '#5b2626', b: '#3c1717', grout: '#230c0c', tiles: 2, seed: 713 },
      stage: { planks: true, seed: 714, grime: 0.65 },
      wing: { planks: true, seed: 715, grime: 0.78 },
      back: { concrete: true, a: '#44423e', seed: 716, grime: 0.85 },
    },
    ceilings: { base: { seed: 721, base: '#262120' }, red: { seed: 722, base: '#332020' }, gold: { seed: 723, base: '#3a2f20' } },
    build: buildTheatre,
  },
  {
    id: 'mill', name: 'Blackpine Grain Mill', short: 'BLACKPINE MILL', mapLabel: 'BLACKPINE GRAIN MILL · FLOOR PLAN',
    kicker: 'NIGHT 09 · BLACKPINE GRAIN MILL',
    blurb: 'The mill has stood empty since the silo collapse. Four shipment ledgers are still in the office, dock, silos and warehouse. Something still moves grain in the dark.',
    itemSingular: 'shipment ledger', itemPlural: 'shipment ledgers', itemTag: 'LEDGERS', markerLabel: 'LEDGER',
    radioLabel: 'mill office radio', holdName: 'mill office', extractionSeconds: 32,
    enemyCount: 11, enemySpeed: 1.45,
    intro: [
      'Blackpine Grain Mill, Cole. The office radio is your extraction line. Recover four shipment ledgers from the dock, silos, warehouse and yard tunnel.',
      'Do not trust the conveyor. It has been running without power for thirty years.',
    ],
    outro: 'The office radio falls silent. Outside, the silo vents sigh once and the whole mill settles into darkness.',
    bounds: [-22, 22, -18, 18], sky: 0x050605, fogColor: 0x0a0b08, fog: 0.03,
    hemi: { sky: 0x59635c, ground: 0x161510, intensity: 0.44 },
    walls: {
      metal: { plaster: '#66706c', plasterDark: '#3a4340', tile: '#4c5854', tileAlt: '#57645f', grout: '#232b29', rail: '#262e2c', wainscot: 0.9, tileSize: 62, seed: 801 },
      silo: { plaster: '#74786f', plasterDark: '#454840', tile: '#5e635b', tileAlt: '#6b7067', grout: '#2b2e29', rail: '#2c2f2a', wainscot: 0.92, tileSize: 58, seed: 802 },
      office: { plaster: '#74664d', plasterDark: '#473e2f', tile: '#4f4231', tileAlt: '#5c4d3a', grout: '#251e15', rail: '#8e7649', wainscot: 0.55, tileSize: 66, seed: 803 },
      dock: { plaster: '#5a625f', plasterDark: '#343b39', tile: '#434c49', tileAlt: '#4c5753', grout: '#1e2422', rail: '#232927', wainscot: 0.88, tileSize: 60, seed: 804 },
    },
    floors: {
      base: { concrete: true, a: '#484a44', seed: 811, grime: 0.85 },
      hall: { planks: true, seed: 812, grime: 0.8 },
      silo: { concrete: true, a: '#4d4a3f', seed: 813, grime: 0.9 },
      office: { planks: true, seed: 814, grime: 0.68 },
      warehouse: { concrete: true, a: '#42463f', seed: 815, grime: 0.8 },
    },
    ceilings: { base: { seed: 821, base: '#24282a' }, wood: { seed: 822, base: '#28231c' }, office: { seed: 823, base: '#2d2a22' } },
    build: buildMill,
  },
  {
    id: 'mine', name: 'Hollow Creek Mine', short: 'HOLLOW CREEK', mapLabel: 'HOLLOW CREEK MINE · WORKINGS',
    kicker: 'NIGHT 10 · HOLLOW CREEK MINE',
    blurb: 'Hollow Creek was abandoned after a collapse buried nine miners. Four shift ledgers were never recovered. The foreman\'s office still has power.',
    itemSingular: 'shift ledger', itemPlural: 'shift ledgers', itemTag: 'LEDGERS', markerLabel: 'LEDGER',
    radioLabel: 'foreman\'s radio', holdName: 'foreman\'s office', extractionSeconds: 34,
    enemyCount: 12, enemySpeed: 1.47,
    intro: [
      'Hollow Creek Mine, Cole. Use the foreman\'s radio in the yard office to call extraction. Four shift ledgers are down in the tunnels.',
      'Gas is not your problem tonight. Stay in the lamplight and keep moving.',
    ],
    outro: 'The foreman\'s radio crackles as the cage lifts you out of Hollow Creek. Below, a pickaxe starts swinging in the dark.',
    bounds: [-22, 22, -18, 18], sky: 0x04060b, fogColor: 0x090c0b, fog: 0.03,
    hemi: { sky: 0x3b4c66, ground: 0x12110d, intensity: 0.42 },
    walls: {
      rock: { plaster: '#574e42', plasterDark: '#332d26', tile: '#443d34', tileAlt: '#4f473c', grout: '#1c1814', rail: '#211c17', wainscot: 0, seed: 901 },
      deep: { plaster: '#413b34', plasterDark: '#26221e', tile: '#352f29', tileAlt: '#3d3730', grout: '#15130f', rail: '#191612', wainscot: 0, seed: 902 },
      timber: { plaster: '#5d4933', plasterDark: '#392c1f', tile: '#4a3827', tileAlt: '#584431', grout: '#1f160e', rail: '#271c12', wainscot: 0.7, tileSize: 64, seed: 903 },
      shed: { plaster: '#70736a', plasterDark: '#444740', tile: '#59605a', tileAlt: '#666e67', grout: '#292e2a', rail: '#282d29', wainscot: 0.85, tileSize: 60, seed: 904 },
    },
    floors: {
      ground: { concrete: true, a: '#3b3a33', seed: 911, grime: 0.9 },
      dirt: { concrete: true, a: '#463f35', seed: 912, grime: 0.95 },
      deep: { concrete: true, a: '#34302b', seed: 913, grime: 0.95 },
      office: { planks: true, seed: 914, grime: 0.7 },
      shed: { concrete: true, a: '#45463f', seed: 915, grime: 0.8 },
    },
    ceilings: { base: { seed: 921, base: '#241f1a' }, deep: { seed: 922, base: '#1b1815' }, office: { seed: 923, base: '#2a261f' } },
    build: buildMine,
  },
  {
    id: 'ship', name: 'The Meridian Freighter', short: 'THE MERIDIAN', mapLabel: 'S.S. MERIDIAN · WEATHER DECK',
    kicker: 'NIGHT 11 · THE MERIDIAN FREIGHTER',
    blurb: 'The Meridian has drifted at anchor for a decade. Four logbooks are still aboard. The bridge radio is your only way off before the tide turns.',
    itemSingular: 'manifest log', itemPlural: 'manifest logs', itemTag: 'LOGS', markerLabel: 'LOG',
    radioLabel: 'bridge radio', holdName: 'bridge', extractionSeconds: 34,
    enemyCount: 12, enemySpeed: 1.50,
    intro: [
      'Cole, you are aboard the Meridian. The bridge radio is your extraction line at the north end of the ship.',
      'Four manifest logs are somewhere aboard. Watch the containers — you are not the only thing on deck.',
    ],
    outro: 'The bridge radio sparks as the coast guard cutter pulls alongside. On the Meridian\'s empty deck, a container door slams shut.',
    bounds: [-22, 22, -18, 18], sky: 0x03070e, fogColor: 0x081019, fog: 0.024,
    hemi: { sky: 0x3d5a7c, ground: 0x0e1418, intensity: 0.5 },
    walls: {
      steel: { plaster: '#6a7573', plasterDark: '#3c4644', tile: '#4e5a58', tileAlt: '#596765', grout: '#222b2a', rail: '#262e2d', wainscot: 0.9, tileSize: 58, seed: 1001 },
      bridge: { plaster: '#5f6c72', plasterDark: '#374247', tile: '#48565c', tileAlt: '#526268', grout: '#202a2e', rail: '#232d31', wainscot: 0.8, tileSize: 66, seed: 1002 },
      galley: { plaster: '#868b80', plasterDark: '#555a52', tile: '#7c857d', tileAlt: '#8a938a', grout: '#353c37', rail: '#2a302b', wainscot: 1, tileSize: 54, seed: 1003 },
      cabin: { plaster: '#6e5c45', plasterDark: '#44382a', tile: '#4d3d2c', tileAlt: '#5a4835', grout: '#21190f', rail: '#2a2015', wainscot: 0.6, tileSize: 64, seed: 1004 },
    },
    floors: {
      ground: { planks: true, seed: 1011, grime: 0.8 },
      deck: { planks: true, seed: 1012, grime: 0.82 },
      bridge: { concrete: true, a: '#4a5254', seed: 1013, grime: 0.7 },
      galley: { a: '#858d85', b: '#606a63', grout: '#333c37', tiles: 8, seed: 1014 },
      cabin: { planks: true, seed: 1015, grime: 0.7 },
      engine: { a: '#4f5452', b: '#343937', grout: '#181c1b', tiles: 4, seed: 1016 },
      cargo: { concrete: true, a: '#3f3d37', seed: 1017, grime: 0.9 },
    },
    ceilings: { base: { seed: 1021, base: '#262d2f' }, bridge: { seed: 1022, base: '#2d383b' }, cargo: { seed: 1023, base: '#201f1b' } },
    build: buildShip,
  },
];

// ---------------------------------------------------------------------------
// WORLD BUILDER
// ---------------------------------------------------------------------------
function makeWorld(scene, spec) {
  const [bx0, bx1, bz0, bz1] = spec.bounds;
  const bounds = { x0: bx0, x1: bx1, z0: bz0, z1: bz1 };
  scene.background = new THREE.Color(spec.sky ?? 0x030506);
  scene.fog = new THREE.FogExp2(spec.fogColor ?? 0x060b0d, spec.fog ?? 0.026);

  const root = new THREE.Group();
  root.name = 'place-' + spec.id;
  scene.add(root);

  const colliders = [], shootBlockers = [], wallSegments = [], dynamic = [];
  const anchors = { files: [], supplies: [], spawnPoints: [] };
  const lights = {};
  const unitBox = new THREE.BoxGeometry(1, 1, 1);
  const std = (color, rough = 0.85, metal = 0, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra });

  const M = {
    metalDark: std(0x2a2f31, 0.55, 0.75), metalGray: std(0x596265, 0.6, 0.6), metalRust: std(0x6a4f3c, 0.85, 0.35),
    brass: std(0xb18a48, 0.38, 0.8), gold: std(0xc7a45a, 0.4, 0.7),
    woodDark: std(0x33231a, 0.86, 0), woodMid: std(0x573b28, 0.82, 0), woodPale: std(0x8c7052, 0.86, 0),
    black: std(0x080a0a, 0.9, 0), rubber: std(0x111313, 0.95, 0),
    porcelain: std(0xc9c6b6, 0.38, 0.05), sheet: std(0xa9a698, 0.96, 0), sheetStained: std(0x7e7c6d, 0.96, 0),
    fabricDark: std(0x1d2422, 0.95, 0), redFabric: std(0x5a1b1c, 0.95, 0), blueFabric: std(0x1c2d42, 0.95, 0),
    fabricCream: std(0xa39c86, 0.95, 0), olive: std(0x414a38, 0.9, 0), canvas: std(0x8a7c5e, 0.95, 0),
    leather: std(0x241813, 0.66, 0.05), leatherStrap: std(0x17100d, 0.72, 0.05),
    paper: std(0xc3bca3, 0.9, 0), card: std(0x7b6b4d, 0.9, 0),
    redPaint: std(0x7d1a16, 0.75, 0.1), blood: new THREE.MeshStandardMaterial({ color: 0x350808, roughness: 0.45, transparent: true, opacity: 0.86 }),
    candle: std(0xc5bca0, 0.8, 0), water: std(0x0e3034, 0.12, 0.55),
    glassDark: new THREE.MeshStandardMaterial({ color: 0x0b181c, roughness: 0.15, metalness: 0.25, transparent: true, opacity: 0.78 }),
    mirror: std(0x46565a, 0.12, 0.9), foliage: std(0x1c3327, 0.95, 0), rope: std(0x6f6048, 0.95, 0),
  };

  // ---------- themed surfaces ----------
  const wMats = {}, fMats = {}, cMats = {};
  const wBase = {};
  for (const [k, o] of Object.entries(spec.walls || {})) { wBase[k] = T.makeWallTexture(o); wMats[k] = new THREE.MeshStandardMaterial({ map: wBase[k], roughness: 0.94, metalness: 0.02 }); }
  for (const [k, o] of Object.entries(spec.floors || {})) fMats[k] = new THREE.MeshStandardMaterial({ map: T.makeFloorTexture(o), roughness: 0.92, metalness: 0.02 });
  for (const [k, o] of Object.entries(spec.ceilings || {})) cMats[k] = new THREE.MeshStandardMaterial({ map: T.makeCeilingTexture(o.seed ?? 5, o.base ?? '#353e3b'), roughness: 1, color: 0x9aa19e });

  const wOf = (m) => (typeof m === 'string' ? wMats[m] : m);
  const fOf = (m) => (typeof m === 'string' ? fMats[m] : m);
  const cOf = (m) => (typeof m === 'string' ? cMats[m] : m);
  function matTex(tex, rx, ry, opts = {}) {
    const t = tex.clone(); t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry);
    return new THREE.MeshStandardMaterial({ map: t, roughness: 0.95, metalness: 0, ...opts });
  }

  // ---------- drawing helpers ----------
  function addColliderAABB(x0, x1, z0, z1) {
    if (x0 > x1) [x0, x1] = [x1, x0];
    if (z0 > z1) [z0, z1] = [z1, z0];
    colliders.push({ x0, x1, z0, z1 });
  }
  function colliderRect(x, z, w, d, ry = 0, pad = 0) {
    const c = Math.abs(Math.cos(ry)), s = Math.abs(Math.sin(ry));
    const hx = (w * c + d * s) / 2 + pad, hz = (w * s + d * c) / 2 + pad;
    addColliderAABB(x - hx, x + hx, z - hz, z + hz);
  }
  function box(w, h, d, mat, x, y, z, o = {}) {
    const m = new THREE.Mesh(o.geo || unitBox, mat);
    m.scale.set(w, h, d); m.position.set(x, y, z);
    if (o.rx) m.rotation.x = o.rx; if (o.ry) m.rotation.y = o.ry; if (o.rz) m.rotation.z = o.rz;
    (o.p || root).add(m);
    if (o.block) shootBlockers.push(m);
    return m;
  }
  function cyl(rt, rb, h, seg, mat, x, y, z, o = {}) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg, 1, !!o.open), mat);
    m.position.set(x, y, z);
    if (o.rx) m.rotation.x = o.rx; if (o.ry) m.rotation.y = o.ry; if (o.rz) m.rotation.z = o.rz;
    (o.p || root).add(m); if (o.block) shootBlockers.push(m);
    return m;
  }
  function sphere(r, mat, x, y, z, o = {}) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, o.seg || 10, o.seg2 || 8), mat);
    m.position.set(x, y, z); if (o.sx || o.sy || o.sz) m.scale.set(o.sx || 1, o.sy || 1, o.sz || 1);
    if (o.ry) m.rotation.y = o.ry; (o.p || root).add(m); return m;
  }
  function cone(r, h, seg, mat, x, y, z, o = {}) {
    const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, seg, 1, !!o.open), mat);
    m.position.set(x, y, z);
    if (o.rx) m.rotation.x = o.rx; if (o.ry) m.rotation.y = o.ry; if (o.rz) m.rotation.z = o.rz;
    (o.p || root).add(m); return m;
  }
  function torus(r, tube, mat, x, y, z, o = {}) {
    const m = new THREE.Mesh(new THREE.TorusGeometry(r, tube, o.rs || 6, o.ts || 14, o.arc || Math.PI * 2), mat);
    m.position.set(x, y, z); m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); (o.p || root).add(m); return m;
  }
  const glowTex = T.makeGlowTexture();
  function glow(color, x, y, z, size, opacity = 0.55, p = root) {
    const gm = new THREE.SpriteMaterial({ map: glowTex, color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, fog: true });
    const s = new THREE.Sprite(gm); s.position.set(x, y, z); s.scale.set(size, size, 1); p.add(s); return s;
  }
  function decal(tex, x, y, z, w, h, ry = 0, o = {}) {
    const dm = o.basic
      ? new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, opacity: o.opacity ?? 1, side: THREE.DoubleSide, toneMapped: o.toneMapped ?? true, color: o.color ?? 0xffffff })
      : new THREE.MeshStandardMaterial({ map: tex, transparent: true, depthWrite: false, roughness: 0.95, metalness: 0, emissive: 0x111111, emissiveMap: tex, emissiveIntensity: o.emissive ?? 0.12, polygonOffset: true, polygonOffsetFactor: -2, alphaTest: o.alphaTest ?? 0 });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), dm);
    m.position.set(x, y, z); m.rotation.y = ry; if (o.rx) m.rotation.x = o.rx; if (o.rz) m.rotation.z = o.rz;
    m.renderOrder = o.order ?? 2;
    root.add(m); return m;
  }

  // ---------- walls ----------
  const DOOR_H = 2.6;
  function wallMesh(x1, z1, x2, z2, mat, o = {}) {
    const dx = x2 - x1, dz = z2 - z1, len = Math.hypot(dx, dz);
    if (len < 0.01) return null;
    const h = o.h ?? WALL_H, thick = o.thick ?? 0.26, y0 = o.y0 ?? 0;
    const geo = new THREE.BoxGeometry(len, h, thick);
    const us = len / 3.4, vs = h / 3.4, uv = geo.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * us, uv.getY(i) * vs);
    const m = new THREE.Mesh(geo, mat);
    m.position.set((x1 + x2) / 2, y0 + h / 2, (z1 + z2) / 2);
    m.rotation.y = -Math.atan2(dz, dx);
    root.add(m);
    if (o.block !== false) shootBlockers.push(m);
    return m;
  }
  function segColliders(x1, z1, x2, z2, thick) {
    const len = Math.hypot(x2 - x1, z2 - z1), n = Math.max(2, Math.ceil(len / 0.45));
    const h = thick / 2 + 0.03;
    for (let i = 0; i <= n; i++) {
      const t = i / n, x = x1 + (x2 - x1) * t, z = z1 + (z2 - z1) * t;
      addColliderAABB(x - h, x + h, z - h, z + h);
    }
  }
  function wall(x1, z1, x2, z2, mat, o = {}) {
    const thick = o.thick ?? 0.26, y0 = o.y0 ?? 0;
    const m = wallMesh(x1, z1, x2, z2, wOf(mat), o);
    if (o.collide === false || y0 >= 1.0) return m;
    const dx = x2 - x1, dz = z2 - z1;
    const axis = Math.abs(dx) < 0.02 || Math.abs(dz) < 0.02;
    if (axis) {
      if (Math.abs(dx) >= Math.abs(dz)) addColliderAABB(Math.min(x1, x2), Math.max(x1, x2), z1 - thick / 2, z1 + thick / 2);
      else addColliderAABB(x1 - thick / 2, x1 + thick / 2, Math.min(z1, z2), Math.max(z1, z2));
      if (y0 === 0) wallSegments.push({ x1, z1, x2, z2 });
    } else {
      segColliders(x1, z1, x2, z2, thick);
      if (y0 === 0) wallSegments.push({ x1, z1, x2, z2 });
    }
    return m;
  }
  function wallGaps(axis, fixed, start, end, gaps, mat, o = {}) {
    const thick = o.thick ?? 0.28, h = o.h ?? WALL_H;
    const gs = [...gaps].sort((a, b) => a[0] - b[0]);
    let cur = start;
    const seg = (a, b, yy, hh) => {
      if (b - a < 0.02) return;
      if (axis === 'x') wall(a, fixed, b, fixed, mat, { thick, y0: yy, h: hh, block: o.block });
      else wall(fixed, a, fixed, b, mat, { thick, y0: yy, h: hh, block: o.block });
    };
    for (const [g0, g1] of gs) {
      seg(cur, g0, 0, h);
      seg(g0, g1, DOOR_H, h - DOOR_H);
      cur = g1;
    }
    seg(cur, end, 0, h);
  }
  function perimeter(mat, o = {}) {
    const t = o.thick ?? 0.3;
    wall(bx0, bz0, bx1, bz0, mat, { thick: t });
    wall(bx0, bz1, bx1, bz1, mat, { thick: t });
    wall(bx0, bz0, bx0, bz1, mat, { thick: t });
    wall(bx1, bz0, bx1, bz1, mat, { thick: t });
  }
  function pillar(x, z, w, d, mat = 'stone', o = {}) {
    const h = o.h ?? WALL_H;
    box(w, h, d, wOf(mat), x, (o.y0 ?? 0) + h / 2, z, { ry: o.ry, block: true });
    if (o.collide !== false) colliderRect(x, z, w, d, o.ry || 0);
  }

  // ---------- floors / ceilings ----------
  function floor(k, ax, bx, az, bz, y = 0.008) {
    const w = Math.abs(bx - ax), d = Math.abs(bz - az);
    const base = fOf(k);
    const mat = base.clone();
    mat.map = base.map.clone(); mat.map.needsUpdate = true;
    mat.map.wrapS = mat.map.wrapT = THREE.RepeatWrapping; mat.map.repeat.set(Math.max(0.25, w / 4), Math.max(0.25, d / 4));
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat);
    m.rotation.x = -Math.PI / 2; m.position.set((ax + bx) / 2, y, (az + bz) / 2);
    root.add(m); return m;
  }
  function ceil(k, ax, bx, az, bz, y = WALL_H) {
    const w = Math.abs(bx - ax), d = Math.abs(bz - az);
    const base = cOf(k);
    const mat = base.clone();
    mat.map = base.map.clone(); mat.map.needsUpdate = true;
    mat.map.wrapS = mat.map.wrapT = THREE.RepeatWrapping; mat.map.repeat.set(Math.max(0.25, w / 2.4), Math.max(0.25, d / 2.4));
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat);
    m.rotation.x = Math.PI / 2; m.position.set((ax + bx) / 2, y, (az + bz) / 2);
    root.add(m); return m;
  }

  function disc(k, cx, cz, r, y = 0.014) {
    const base = fOf(k);
    const mat = base.clone(); mat.map = base.map.clone(); mat.map.needsUpdate = true;
    mat.map.wrapS = mat.map.wrapT = THREE.RepeatWrapping; mat.map.repeat.set(Math.max(0.25, r * 2 / 4), Math.max(0.25, r * 2 / 4));
    const m = new THREE.Mesh(new THREE.CircleGeometry(r, 24), mat);
    m.rotation.x = -Math.PI / 2; m.position.set(cx, y, cz); root.add(m); return m;
  }
  function discCeil(k, cx, cz, r, y = WALL_H) {
    const base = cOf(k);
    const mat = base.clone(); mat.map = base.map.clone(); mat.map.needsUpdate = true;
    mat.map.wrapS = mat.map.wrapT = THREE.RepeatWrapping; mat.map.repeat.set(Math.max(0.25, r * 2 / 2.4), Math.max(0.25, r * 2 / 2.4));
    const m = new THREE.Mesh(new THREE.CircleGeometry(r, 24), mat);
    m.rotation.x = Math.PI / 2; m.position.set(cx, y, cz); root.add(m); return m;
  }

  // ---------- lights ----------
  const hemi = new THREE.HemisphereLight(spec.hemi?.sky ?? 0x4f6c84, spec.hemi?.ground ?? 0x1b1611, spec.hemi?.intensity ?? 0.5);
  scene.add(hemi);
  function pLight(key, color, intensity, distance, decay, x, y, z) {
    const l = new THREE.PointLight(color, intensity, distance, decay);
    l.position.set(x, y, z); l.userData.base = intensity; root.add(l); lights[key] = l; return l;
  }
  function bulb(x, y, z, color, size = 0.5, opacity = 0.5) { return glow(color, x, y, z, size, opacity); }
  function flicker(light, mode = 'flicker', extra = null) {
    const base = light.userData.base || light.intensity;
    const ph = Math.random() * 10;
    dynamic.push((t) => {
      let v = 1;
      if (mode === 'flicker') {
        const n = Math.sin(t * 13.1 + ph) * Math.sin(t * 5.7 + ph * 2);
        v = n > 0.45 ? 0.08 : n > 0.1 ? 0.55 + 0.3 * Math.sin(t * 41 + ph) : 0.92 + 0.08 * Math.sin(t * 3.1 + ph);
        if (Math.random() < 0.01) v = 0.04;
      } else if (mode === 'pulse') v = 0.62 + 0.38 * Math.sin(t * 1.9 + ph);
      else if (mode === 'buzz') v = 0.8 + 0.2 * Math.sin(t * 27 + ph) + (Math.sin(t * 2.1 + ph) > 0.88 ? -0.65 : 0);
      else if (mode === 'fade') v = 0.55 + 0.45 * Math.sin(t * 0.55 + ph);
      light.intensity = base * Math.max(0.03, v);
      if (extra) extra(v);
    });
  }

  // ---------- sky helpers (outdoor levels) ----------
  function stars(count = 520, seed = 7) {
    const rnd = T.rng(seed);
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = bx0 - 25 + rnd() * (bx1 - bx0 + 50);
      pos[i * 3 + 1] = 9 + rnd() * 20;
      pos[i * 3 + 2] = bz0 - 25 + rnd() * (bz1 - bz0 + 50);
    }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xcfd9e6, size: 0.14, transparent: true, opacity: 0.82, depthWrite: false, fog: false }));
    root.add(pts); return pts;
  }
  function moon(x, y, z, color = 0xbfd2ee, size = 9) {
    glow(color, x, y, z, size, 0.5);
    sphere(size * 0.045, new THREE.MeshBasicMaterial({ color: 0xe6edf8, fog: false }), x, y, z);
  }

  // ---------- reusable props ----------
  function crate(x, z, w = 0.85, h = 0.75, d = w, ry = 0, mat = M.woodMid, o = {}) {
    const y0 = o.y ?? 0;
    box(w, h, d, mat, x, y0 + h / 2, z, { ry, block: o.block !== false });
    if (o.slat !== false) {
      const trim = o.trim || M.woodDark;
      box(w + 0.05, 0.06, d + 0.05, trim, x, y0 + h - 0.04, z, { ry });
      box(w + 0.05, 0.06, d + 0.05, trim, x, y0 + 0.05, z, { ry });
      box(0.06, h, d + 0.05, trim, x, y0 + h / 2, z, { ry });
    }
    if (o.collide !== false) colliderRect(x, z, w, d, ry);
  }
  function barrel(x, z, o = {}) {
    const r = o.r ?? 0.32, h = o.h ?? 0.92, mat = o.mat ?? M.metalRust;
    cyl(r * 0.94, r, h, 12, mat, x, (o.y ?? 0) + h / 2, z, { block: true });
    torus(r * 0.97, 0.028, o.band || M.metalDark, x, (o.y ?? 0) + h * 0.27, z, { rx: Math.PI / 2 });
    torus(r * 0.97, 0.028, o.band || M.metalDark, x, (o.y ?? 0) + h * 0.76, z, { rx: Math.PI / 2 });
    if (o.collide !== false) colliderRect(x, z, r * 1.9, r * 1.9, 0);
  }
  function table(x, z, w, d, h = 0.82, ry = 0, mat = M.woodDark, o = {}) {
    box(w, 0.07, d, mat, x, h - 0.035, z, { ry, block: o.block !== false });
    if (o.legs !== false) {
      const c = Math.cos(ry), s = Math.sin(ry), legMat = o.legMat || mat;
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
        const lx = sx * (w / 2 - 0.1), lz = sz * (d / 2 - 0.1);
        box(o.legW ?? 0.08, h - 0.07, o.legW ?? 0.08, legMat, x + lx * c + lz * s, (h - 0.07) / 2, z - lx * s + lz * c, { ry });
      }
    }
    if (o.collide !== false) colliderRect(x, z, w, d, ry);
  }
  function cabinet(x, z, w, d, h, ry = 0, mat = M.metalGray, o = {}) {
    const y0 = o.y ?? 0;
    box(w, h, d, mat, x, y0 + h / 2, z, { ry, block: true });
    if (o.detail !== false) {
      const c = Math.cos(ry), s = Math.sin(ry), fz = d / 2 + 0.02;
      for (const sx of [-1, 1]) {
        const lx = sx * w * 0.24;
        box(w * 0.4, h * 0.36, 0.025, o.doorMat || M.metalDark, x + lx * c + fz * s, y0 + h * 0.66, z - lx * s + fz * c, { ry });
        box(w * 0.4, h * 0.36, 0.025, o.doorMat || M.metalDark, x + lx * c + fz * s, y0 + h * 0.26, z - lx * s + fz * c, { ry });
        box(0.03, 0.14, 0.05, M.brass, x + lx * c + (fz + 0.02) * s, y0 + h * 0.46, z - lx * s + (fz + 0.02) * c, { ry });
      }
    }
    if (o.collide !== false) colliderRect(x, z, w, d, ry);
  }
  function shelfUnit(x, z, w, d, h, ry = 0, mat = M.woodDark, o = {}) {
    const y0 = o.y ?? 0, levels = o.levels ?? 4, c = Math.cos(ry), s = Math.sin(ry);
    const px = (lx, lz) => [x + lx * c + lz * s, z - lx * s + lz * c];
    for (const sx of [-1, 1]) { const [lx, lz] = px(sx * (w / 2 - 0.04), 0); box(0.07, h, d, mat, lx, y0 + h / 2, lz, { ry }); }
    const [bx, bz] = px(0, -d / 2 + 0.02); box(w, h, 0.04, mat, bx, y0 + h / 2, bz, { ry });
    for (let i = 0; i < levels; i++) {
      const y = y0 + 0.1 + i * ((h - 0.2) / (levels - 1));
      const [lx, lz] = px(0, 0); box(w - 0.06, 0.05, d, o.board || M.woodPale, lx, y, lz, { ry });
      if (i < levels - 1 && o.fill !== false) {
        const n = Math.max(1, Math.floor(w / 0.42));
        for (let k = 0; k < n; k++) {
          const bx2 = -w / 2 + 0.28 + k * ((w - 0.56) / Math.max(1, n - 1));
          const hh = 0.2 + ((k * 7 + i * 3) % 4) * 0.035, ww = 0.24 + ((k + i) % 3) * 0.04;
          const [cx2, cz2] = px(bx2, 0);
          box(ww, hh, d * 0.68, [M.card, M.paper, M.olive, M.woodMid][(k + i) % 4], cx2, y + 0.03 + hh / 2, cz2, { ry });
        }
      }
    }
    if (o.collide !== false) colliderRect(x, z, w, d, ry);
  }
  function pew(x, z, len, ry = 0, mat = M.woodMid) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; root.add(g);
    box(len, 0.08, 0.48, mat, 0, 0.46, 0, { p: g });
    box(len, 0.62, 0.09, mat, 0, 0.82, 0.25, { p: g, rx: -0.06 });
    for (const sx of [-1, 1]) box(0.09, 1.02, 0.56, M.woodDark, sx * (len / 2 - 0.045), 0.51, 0.02, { p: g });
    colliderRect(x, z, len, 0.62, ry);
  }
  function bed(x, z, ry = 0, o = {}) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; root.add(g);
    box(0.98, 0.22, 1.98, M.woodDark, 0, 0.24, 0, { p: g });
    box(0.92, 0.16, 1.88, o.stained ? M.sheetStained : M.sheet, 0, 0.43, 0, { p: g });
    box(0.62, 0.09, 0.36, o.stained ? M.fabricCream : M.sheet, 0, 0.55, -0.72, { p: g });
    if (o.blanket) box(0.94, 0.06, 1.1, o.blanket, 0, 0.52, 0.36, { p: g });
    box(1.02, 0.72, 0.07, M.woodDark, 0, 0.62, -1.0, { p: g });
    colliderRect(x, z, 1.06, 2.08, ry);
  }
  function bunk(x, z, ry = 0) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; root.add(g);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(0.07, 1.9, 0.07, M.metalDark, sx * 0.46, 0.95, sz * 0.98, { p: g });
    for (const yy of [0.42, 1.28]) {
      box(0.92, 0.09, 1.96, M.woodMid, 0, yy, 0, { p: g });
      box(0.86, 0.12, 1.86, M.sheetStained, 0, yy + 0.1, 0, { p: g });
      box(0.54, 0.08, 0.3, M.fabricCream, 0, yy + 0.2, -0.72, { p: g });
    }
    colliderRect(x, z, 1.02, 2.08, ry);
  }
  function tree(x, z, s = 1, o = {}) {
    cyl(0.14 * s, 0.2 * s, 1.7 * s, 7, M.woodDark, x, 0.85 * s, z);
    for (let i = 0; i < 3; i++) cone((1.5 - i * 0.34) * s, (1.95 - i * 0.25) * s, 8, o.mat || M.foliage, x, (2.05 + i * 1.02) * s, z, { ry: i * 0.7 + (o.seed || 0) });
    if (o.collide !== false) colliderRect(x, z, 0.48 * s, 0.48 * s, 0);
  }
  function fenceLine(x1, z1, x2, z2, o = {}) {
    const h = o.h ?? 1.5, mat = o.mat ?? M.metalDark, dx = x2 - x1, dz = z2 - z1, len = Math.hypot(dx, dz), ang = -Math.atan2(dz, dx);
    const n = Math.max(1, Math.round(len / (o.step ?? 2.2)));
    for (let i = 0; i <= n; i++) { const t = i / n; box(o.post ?? 0.09, h, o.post ?? 0.09, mat, x1 + dx * t, h / 2, z1 + dz * t, { block: true }); }
    for (const y of o.rails ?? [h * 0.35, h * 0.7, h * 0.95]) box(len, 0.05, 0.05, o.railMat ?? mat, (x1 + x2) / 2, y, (z1 + z2) / 2, { ry: ang });
    if (o.collide !== false) {
      const th = o.thick ?? 0.16;
      if (Math.abs(dx) >= Math.abs(dz)) addColliderAABB(Math.min(x1, x2), Math.max(x1, x2), z1 - th / 2, z1 + th / 2);
      else addColliderAABB(x1 - th / 2, x1 + th / 2, Math.min(z1, z2), Math.max(z1, z2));
    }
  }
  function container(x, z, w, d, h, ry, color = 0x5a3328) {
    const mat = std(color, 0.78, 0.35);
    box(w, h, d, mat, x, h / 2, z, { ry, block: true });
    const c = Math.cos(ry), s = Math.sin(ry), ribMat = std(new THREE.Color(color).multiplyScalar(0.72).getHex(), 0.82, 0.3);
    for (let i = -4; i <= 4; i++) {
      const lx = i * (w / 10);
      for (const side of [-1, 1]) {
        const lz = side * (d / 2 + 0.03);
        box(0.07, h * 0.9, 0.06, ribMat, x + lx * c + lz * s, h / 2, z - lx * s + lz * c, { ry });
      }
    }
    for (const side of [-1, 1]) {
      const lx = side * (w / 2 + 0.02);
      box(0.05, h * 0.86, 0.08, ribMat, x + lx * c, h / 2, z - lx * s, { ry });
    }
    colliderRect(x, z, w, d, ry);
  }
  function car(x, z, ry = 0, color = 0x394852, o = {}) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; root.add(g);
    const paint = std(color, 0.42, 0.55), dark = M.metalDark;
    box(1.82, 0.5, 4.05, paint, 0, 0.56, 0, { p: g, block: true });
    box(1.7, 0.22, 1.2, paint, 0, 0.9, -1.2, { p: g });
    box(1.58, 0.5, 1.85, paint, 0, 1.06, 0.18, { p: g });
    box(1.46, 0.42, 0.04, M.glassDark, 0, 1.08, -0.75, { p: g, rx: -0.42 });
    box(1.46, 0.42, 0.04, M.glassDark, 0, 1.08, 1.11, { p: g, rx: 0.38 });
    for (const sx of [-1, 1]) {
      box(0.04, 0.36, 1.5, M.glassDark, sx * 0.79, 1.1, 0.18, { p: g });
      for (const sz of [-1.25, 1.3]) {
        cyl(0.33, 0.33, 0.22, 12, M.rubber, sx * 0.86, 0.34, sz, { p: g, rz: Math.PI / 2 });
        cyl(0.17, 0.17, 0.24, 10, M.metalGray, sx * 0.86, 0.34, sz, { p: g, rz: Math.PI / 2 });
      }
    }
    if (o.trunkOpen) box(1.6, 0.04, 0.9, paint, 0, 1.22, 1.62, { p: g, rx: 0.9 });
    colliderRect(x, z, 1.92, 4.18, ry);
  }
  function rock(x, z, s = 1, o = {}) {
    const m = sphere(0.75 * s, o.mat || std(0x4a4b45, 0.95, 0), x, 0.42 * s, z, { seg: 6, seg2: 4, sx: 1 + (o.w || 0), sy: o.sy || 0.72, sz: 1 + (o.d || 0), ry: o.ry || 0 });
    m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0);
    if (o.collide !== false) colliderRect(x, z, 1.3 * s, 1.2 * s, 0);
  }

  // ---------- anchor helpers ----------
  const anchorsApi = {
    file(id, room, title, name, x, y, z, blurb) { anchors.files.push({ id, room, title, name, pos: new THREE.Vector3(x, y, z), blurb }); },
    supply(type, x, y, z) { anchors.supplies.push({ type, pos: new THREE.Vector3(x, y, z) }); },
    spawn(x, z) { anchors.spawnPoints.push({ x, z }); },
    player(x, z, yaw) { anchors.playerSpawn = { x, z, yaw }; },
    radio(x, y, z) { anchors.radio = new THREE.Vector3(x, y, z); },
  };

  const ctx = {
    THREE, spec, root, scene, M, colliders, shootBlockers, wallSegments, dynamic, anchors, lights, hemi, tex: T, std, matTex,
    addColliderAABB, colliderRect, box, cyl, sphere, cone, torus, decal, glow, wall, wallGaps, perimeter, pillar,
    floor, ceil, disc, discCeil, pLight, bulb, flicker, stars, moon, unitBox, glowTex,
    crate, barrel, table, cabinet, shelfUnit, pew, bed, bunk, tree, fenceLine, container, car, rock, anchorsApi,
  };

  dynamic.length = 0;
  spec.build(ctx);

  function update(time, dt) {
    for (const fn of dynamic) fn(time, dt);
  }

  return { root, colliders, shootBlockers, wallSegments, dynamic, anchors, lights, hemi, update, M, bounds };
}

export function buildPlace(scene, spec) {
  return makeWorld(scene, spec);
}

// ===========================================================================
// 02 · ST. ALDRIC'S CATHEDRAL
// ===========================================================================
function buildCathedral(c) {
  const { wall, wallGaps, floor, ceil, perimeter, pillar, box, cyl, sphere, torus, decal, glow, pLight, flicker, table, cabinet, shelfUnit, pew, crate, M, std, tex: T, anchorsApi: A, colliderRect, root } = c;
  const PI = Math.PI;

  // surfaces ---------------------------------------------------------------
  floor('base', -22, 22, -18, 18); ceil('base', -22, 22, -18, 18);
  floor('nave', -7, 7, -10, 18, 0.014); ceil('wood', -7, 7, -10, 18, 3.586);
  floor('nave', -17, 17, -18, -10, 0.014);
  floor('wood', -22, -7, -10, 6, 0.014); ceil('wood', -22, -7, -10, 6, 3.586);
  floor('wood', 7, 22, -10, 6, 0.014); ceil('wood', 7, 22, -10, 6, 3.586);
  floor('wood', -22, -7, 6, 18, 0.014); ceil('wood', -22, -7, 6, 18, 3.586);
  floor('wood', 7, 22, 6, 18, 0.014); ceil('wood', 7, 22, 6, 18, 3.586);
  floor('vestry', -22, -17, -18, -10, 0.016); ceil('wood', -22, -17, -18, -10, 3.586);
  floor('crypt', 17, 22, -18, -10, 0.016);

  // walls ------------------------------------------------------------------
  perimeter('stone');
  wallGaps('x', -10, -17, 17, [[-12.6, -10.4], [-5, 5], [10.4, 12.6]], 'stone');
  wallGaps('z', -17, -18, -10, [[-14.6, -12.4]], 'stone');
  wallGaps('z', 17, -18, -10, [[-14.6, -12.4]], 'stone');
  wallGaps('z', -7, 6, 18, [[10, 12]], 'stone');
  wallGaps('z', 7, 6, 18, [[10, 12]], 'stone');
  wallGaps('x', 6, -22, -7, [[-17, -15]], 'stone');
  wallGaps('x', 6, 7, 22, [[15, 17]], 'stone');
  // nave arcades: pillars + beams
  for (const sx of [-1, 1]) {
    for (const z of [-8, -5, -2, 1, 4]) {
      pillar(sx * 7, z, 0.78, 0.78, 'stone');
      box(1.02, 0.22, 1.02, M.woodDark, sx * 7, 0.11, z);
      box(1.06, 0.2, 1.06, M.woodDark, sx * 7, WALL_H - 0.1, z);
    }
    box(0.5, 0.34, 16, M.woodDark, sx * 7, 3.38, -2);
    // arched braces
    box(0.24, 0.24, 2.2, M.woodDark, sx * 7, 2.95, -9.1, { ry: 0.5, rx: 0.3 });
    box(0.24, 0.24, 2.2, M.woodDark, sx * 7, 2.95, 5.1, { ry: 0.5, rx: -0.3 });
  }

  // helpers ----------------------------------------------------------------
  function candle(x, y, z, h = 0.28) {
    cyl(0.03, 0.036, h, 7, M.candle, x, y + h / 2, z);
    const fm = new THREE.MeshBasicMaterial({ color: 0xffc76a, fog: false });
    const f = sphere(0.032, fm, x, y + h + 0.05, z, { sy: 1.9, sz: 1 });
    glow(0xffb35c, x, y + h + 0.06, z, 0.7, 0.5);
    return f;
  }
  function stained(seed, x, y, z, w, h, ry) {
    decal(T.makeStainedGlassTexture(seed), x, y, z, w, h, ry, { basic: true, opacity: 0.94 });
  }
  function chandelier(x, z, y = 2.75, color = 0xffb864) {
    cyl(0.03, 0.03, 3.6 - y, 5, M.metalDark, x, (3.6 + y) / 2, z);
    torus(0.82, 0.045, M.metalDark, x, y, z, { rx: PI / 2, ts: 18 });
    torus(0.45, 0.035, M.metalDark, x, y + 0.16, z, { rx: PI / 2, ts: 14 });
    for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; candle(x + Math.cos(a) * 0.82, y + 0.03, z + Math.sin(a) * 0.82, 0.16); }
    glow(color, x, y + 0.12, z, 4.4, 0.32);
  }

  // nave: pews, chandeliers, entrance -------------------------------------------------
  for (const z of [-6.4, -4.4, -2.4, -0.4, 1.6, 3.6, 5.6, 7.6, 9.6]) {
    pew(-3.25, z, 4.05, 0, M.woodMid);
    pew(3.25, z, 4.05, 0, M.woodMid);
  }
  chandelier(0, -1.5, 2.8); chandelier(0, 6.5, 2.8); chandelier(0, 13.2, 2.85);
  // holy water fonts
  for (const sx of [-1, 1]) {
    cyl(0.12, 0.34, 0.95, 8, M.porcelain, sx * 5.5, 0.48, 15.4);
    sphere(0.34, M.porcelain, sx * 5.5, 0.98, 15.4, { sy: 0.45, seg: 12, seg2: 6 });
    colliderRect(sx * 5.5, 15.4, 0.68, 0.68, 0);
  }
  // radio table (south-east corner of nave)
  table(4.7, 15.9, 1.5, 0.85, 0.88, 0, M.woodDark);
  box(0.5, 0.3, 0.34, std(0x2d3231, 0.5, 0.5), 4.7, 1.03, 15.9);
  box(0.22, 0.16, 0.04, std(0x141817, 0.4, 0.3), 4.52, 1.06, 15.71);
  cyl(0.012, 0.012, 0.7, 5, M.metalGray, 4.98, 1.5, 15.95);
  glow(0x6fe0d6, 4.55, 1.08, 15.68, 0.45, 0.5);
  A.radio(4.7, 1.03, 15.9);
  A.player(0, 15.3, 0);
  crate(1.9, 15.95, 0.72, 0.56, 0.72, 0.15, M.woodMid);
  A.supply('ammo', 1.9, 0.62, 15.95);
  crate(-5.8, 12.4, 0.7, 0.5, 0.7, 0.2, M.woodMid);

  // transept + sanctuary -------------------------------------------------------
  table(0, -16.5, 3.8, 1.05, 1.08, 0, M.woodDark);
  box(3.2, 0.02, 0.86, std(0x6a2a24, 0.95), 0, 1.1, -16.5);
  for (const dx of [-1.55, -0.95, 0, 0.95, 1.55]) candle(dx, 1.1, -16.5, 0.3 + (Math.abs(dx) < 0.5 ? 0.12 : 0));
  // cross on the north wall
  box(0.28, 2.2, 0.16, M.woodDark, 0, 2.75, -17.72);
  box(1.35, 0.28, 0.16, M.woodDark, 0, 3.12, -17.72);
  // choir stalls
  pew(-13, -15.6, 3.4, PI / 2, M.woodDark); pew(13, -15.6, 3.4, -PI / 2, M.woodDark);
  // braziers at the transept crossing
  for (const sx of [-1, 1]) {
    cyl(0.06, 0.09, 1.1, 8, M.metalDark, sx * 10.5, 0.55, -11.8);
    cyl(0.34, 0.2, 0.24, 10, M.metalRust, sx * 10.5, 1.2, -11.8);
    glow(0xff7d3a, sx * 10.5, 1.45, -11.8, 2.1, 0.45);
    sphere(0.16, new THREE.MeshBasicMaterial({ color: 0xffa24a, fog: false }), sx * 10.5, 1.38, -11.8, { sy: 1.5 });
    colliderRect(sx * 10.5, -11.8, 0.5, 0.5, 0);
  }
  decal(T.makeBloodTexture(131), 4.2, 0.03, -13.2, 2.4, 2.0, 0.7, { rx: -PI / 2, emissive: 0 });
  decal(T.makeScrawlTexture('THE BELLS REMEMBER', { seed: 132, color: '#5c0f0c', size: 118 }), 0.2, 2.55, -17.7, 5.4, 2.3, 0, { emissive: 0.04 });
  stained(141, -9.6, 2.3, -17.82, 2.2, 3.0, 0);
  stained(142, 9.6, 2.3, -17.82, 2.2, 3.0, 0);
  stained(143, 0, 2.35, -17.82, 1.8, 2.5, 0);

  // west chapel (votive candles + altar) ---------------------------------------
  table(-18.4, -3.6, 2.2, 0.9, 0.95, 0, M.woodDark);
  for (const dx of [-0.8, -0.3, 0.25, 0.8]) candle(-18.4 + dx, 0.95, -3.85, 0.26);
  // statue of a saint
  cyl(0.18, 0.4, 1.7, 8, std(0x8d8a7d, 0.8, 0), -18.4, 0.85, -8.0);
  sphere(0.24, std(0x8d8a7d, 0.8, 0), -18.4, 1.88, -8.0);
  sphere(0.3, std(0x8d8a7d, 0.8, 0), -18.4, 1.62, -7.9, { sx: 1.2, sy: 0.9, sz: 0.8 });
  colliderRect(-18.4, -7.9, 0.9, 0.9, 0);
  for (const z of [-7, -5.5, -1.8, 0.2]) { box(0.36, 0.08, 0.36, M.metalRust, -21.1, 1.0, z); for (let k = 0; k < 3; k++) candle(-21.1 + (k - 1) * 0.1, 1.04, z + 0.06, 0.14); }
  box(1.2, 0.9, 0.5, M.woodDark, -21.3, 0.45, 4.4);
  decal(T.makeScrawlTexture('LUX AETERNA', { seed: 133, color: '#5e100d', size: 130 }), -21.82, 2.45, -1.5, 4.2, 2.0, PI / 2, { emissive: 0.04 });
  stained(144, -21.82, 2.4, 2.8, 1.7, 2.7, PI / 2);
  crate(-20.6, 4.2, 0.72, 0.56, 0.72, 0.15, M.woodMid); A.supply('medkit', -20.6, 0.62, 4.2);
  A.file('sacristy_ledger', 'WEST CHAPEL', 'PARISH LEDGER 02', 'A. MORROW', -18.4, 1.03, -3.6, 'The tithe ledger stops on the night of the flood. One entry is written in a hand that is not the priest\'s.');

  // east sacristy (vestments, cabinets) ------------------------------------------
  for (const z of [-6.5, -1.2, 3.8]) cabinet(21.2, z, 1.4, 0.62, 2.05, PI / 2, M.woodMid, { doorMat: M.woodDark });
  table(14.2, -1.6, 2.6, 1.05, 0.9, 0, M.woodDark);
  box(1.1, 0.05, 0.8, std(0x6a2a24, 0.95), 14.2, 0.94, -1.6, { ry: 0.12 });
  for (const dx of [-1.0, 0.95]) candle(14.2 + dx, 0.9, -1.9, 0.2);
  crate(8.4, 4.6, 0.8, 0.62, 0.8, 0.1, M.woodMid); A.supply('ammo', 8.4, 0.72, 4.6);
  shelfUnit(8.6, -6.8, 3.2, 0.55, 2.2, 0, M.woodMid);
  decal(T.makeScrawlTexture('VENITE ADOREMUS', { seed: 134, color: '#5a0f0c', size: 120 }), 21.82, 2.6, -4.0, 4.0, 1.8, -PI / 2, { emissive: 0.04 });
  stained(145, 21.82, 2.4, 1.6, 1.8, 2.7, -PI / 2);

  // chapter library (west south) ------------------------------------------------
  shelfUnit(-21.15, 9.2, 5.4, 0.55, 2.5, PI / 2, M.woodDark, { levels: 5 });
  shelfUnit(-21.15, 15.2, 4.6, 0.55, 2.5, PI / 2, M.woodDark, { levels: 5 });
  table(-13.6, 11.6, 2.6, 1.1, 0.86, 0, M.woodDark);
  for (let i = 0; i < 4; i++) box(0.22, 0.08, 0.3, [M.card, M.woodMid, M.olive, M.redPaint][i], -14.6 + i * 0.48, 0.94, 11.55 + (i % 2) * 0.08, { ry: 0.2 * i });
  candle(-12.6, 0.86, 11.9, 0.22);
  crate(-8.2, 16.6, 0.9, 0.72, 0.9, 0.15, M.woodMid); A.supply('ammo', -8.2, 0.84, 16.6);
  decal(T.makeWindowTexture(151), -16.8, 2.6, 17.82, 1.5, 2.2, PI, { basic: true, opacity: 0.85 });
  for (const dx of [-16.8]) box(0.08, 2.4, 0.08, M.woodDark, dx, 2.6, 17.76);

  // choir room (east south) -------------------------------------------------------
  table(16.4, 13.2, 1.2, 0.85, 1.02, 0, M.woodDark);
  box(0.56, 0.07, 0.4, M.paper, 16.3, 1.09, 13.2, { ry: 0.15 });
  box(0.5, 0.3, 0.34, M.woodDark, 16.4, 0.32, 13.2);
  candle(17.1, 1.02, 13.4, 0.24);
  for (const z of [8.4, 10.2]) pew(11.6, z, 3.2, PI / 2, M.woodMid);
  decal(T.makeScrawlTexture('CANTATE DOMINO', { seed: 135, color: '#5d100c', size: 130 }), 21.82, 2.5, 12.2, 4.4, 2.0, -PI / 2, { emissive: 0.04 });
  stained(146, 21.82, 2.4, 16.0, 1.5, 2.6, -PI / 2);
  box(0.9, 0.62, 0.5, M.woodMid, 9.0, 0.31, 16.9, { ry: 0.2 }); colliderRect(9.0, 16.9, 0.9, 0.56, 0.2);
  A.file('choir_ledger', 'CHOIR ROOM', 'PARISH LEDGER 04', 'S. VALE', 16.35, 1.12, 13.2, 'The choir roster has one name circled on every page. The same name signs the burial register — forty years apart.');

  // vestry --------------------------------------------------------------------------
  table(-20.2, -15.0, 2.4, 1.05, 0.95, PI / 2, M.woodDark);
  box(1.4, 0.03, 0.8, std(0xded8c4, 0.95), -20.2, 0.99, -15.0, { ry: 0.1 });
  candle(-19.6, 0.95, -16.2, 0.22); candle(-20.6, 0.98, -14.0, 0.2);
  for (const z of [-17.3, -13.1]) cabinet(-21.2, z, 1.5, 0.55, 2.0, PI / 2, M.woodMid, { doorMat: M.woodDark });
  crate(-18.2, -11.0, 0.7, 0.55, 0.7, 0.1, M.woodMid);
  decal(T.makeScrawlTexture('WHO RANG THE BELL?', { seed: 136, color: '#5e110d', size: 106 }), -21.82, 2.35, -16.8, 3.8, 1.8, PI / 2, { emissive: 0.04 });
  A.file('vestry_ledger', 'VESTRY', 'PARISH LEDGER 01', 'T. HARLOW', -20.15, 1.04, -15.0, 'Baptisms, marriages, burials — all in the same ink. The final page lists nine names dated tomorrow.');

  // crypt ----------------------------------------------------------------------------
  box(2.5, 0.95, 1.25, std(0x6b6e68, 0.9), 19.6, 0.475, -15.3, { block: true });
  box(2.7, 0.16, 1.45, std(0x787b74, 0.88), 19.6, 1.03, -15.3, { block: true });
  box(1.9, 0.05, 0.7, std(0x55584f, 0.9), 19.6, 1.13, -15.3);
  colliderRect(19.6, -15.3, 2.75, 1.5, 0);
  for (const z of [-12.6, -17.1]) { box(0.5, 0.85, 0.5, std(0x5d6059, 0.9), 21.2, 0.42, z); colliderRect(21.2, z, 0.55, 0.55, 0); }
  for (const sx of [-1, 1]) { // wall niches with bones
    box(0.35, 0.5, 0.9, std(0x2a2b27, 0.95), 19.3 + sx * 0.6, 1.9, -17.55);
    for (let k = 0; k < 3; k++) sphere(0.09, std(0xbcb59f, 0.9), 19.0 + k * 0.6, 1.82, -17.35, { sy: 0.9 });
  }
  decal(T.makeScrawlTexture('MEMENTO MORI', { seed: 137, color: '#4e0d0b', size: 128 }), 21.82, 2.4, -12.4, 4.4, 1.8, -PI / 2, { emissive: 0.04 });
  decal(T.makeBloodTexture(138), 19.4, 0.03, -11.4, 2.2, 1.8, 0.4, { rx: -PI / 2, emissive: 0 });
  A.file('crypt_ledger', 'CRYPT', 'PARISH LEDGER 03', 'M. ASHE', 19.6, 1.18, -15.3, 'The burial record counts ten graves in a crypt built for nine. The extra grave is marked only with tonight\'s date.');

  // side window on the west outer wall
  stained(147, -21.82, 2.4, -6.0, 1.8, 2.8, PI / 2);

  // lights -------------------------------------------------------------------------
  pLight('naveN', 0xffc07a, 20, 15, 1.8, 0, 2.95, -1.5); flicker(c.lights.naveN, 'flicker');
  pLight('naveS', 0xffc07a, 16, 14, 1.8, 0, 2.95, 9.5);
  pLight('altar', 0xffb060, 17, 15, 1.8, 0, 3.0, -14.5);
  pLight('chapel', 0xff6438, 13, 12, 1.7, -18.4, 2.4, -3.4); flicker(c.lights.chapel, 'pulse');
  pLight('sacristy', 0xa9d4c0, 11, 12, 1.8, 15.0, 2.9, 0.5); flicker(c.lights.sacristy, 'flicker');
  pLight('vestry', 0xffd39a, 10, 11, 1.8, -19.8, 2.8, -13.2);
  pLight('crypt', 0x6f9be0, 13, 11, 1.8, 19.4, 2.7, -13.6);

  // ambient dust / motes in the nave ------------------------------------------------
  c.dynamic.push((t) => {
    // slow candle shimmer handled by fixed glow sprites; nothing heavy here
  });

  // spawn points ---------------------------------------------------------------------
  for (const p of [[-11.5, -13.0], [11.5, -13.0], [0, -12.6], [-19.6, -12.4], [19.6, -12.4], [-17.2, -0.6], [17.2, -0.6], [-14.0, 14.2], [11.6, 15.2], [0, -8.4], [0, 6.0], [-4.4, 13.0]]) A.spawn(p[0], p[1]);
}

// ===========================================================================
// 03 · THE GRAND EXCELSIOR HOTEL
// ===========================================================================
function buildHotel(c) {
  const { wall, wallGaps, floor, ceil, perimeter, pillar, box, cyl, sphere, torus, decal, glow, pLight, flicker, table, cabinet, shelfUnit, crate, barrel, bed, pew, M, std, tex: T, anchorsApi: A, colliderRect, addColliderAABB } = c;
  const PI = Math.PI;

  // surfaces ---------------------------------------------------------------
  floor('base', -22, 22, -18, 18); ceil('base', -22, 22, -18, 18);
  floor('corridor', -22, 22, -2, 2, 0.014);
  floor('lobby', -22, 0, 2, 18, 0.014); ceil('gold', -22, 0, 2, 18, 3.586);
  floor('ballroom', 0, 22, 2, 18, 0.014); ceil('gold', 0, 22, 2, 18, 3.586);
  floor('room', -22, 0, -18, -2, 0.014);
  floor('kitchen', 0, 12, -18, -2, 0.014); ceil('kitchen', 0, 12, -18, -2, 3.586);
  floor('office', 12, 22, -18, -2, 0.014); ceil('gold', 12, 22, -18, -2, 3.586);

  // walls ------------------------------------------------------------------
  perimeter('corridor');
  wallGaps('x', 2, -22, 22, [[-15, -11], [8, 11]], 'corridor');
  wallGaps('x', -2, -22, 22, [[-18.2, -16.6], [-5.2, -3.6], [5, 6.8], [16.5, 18.1]], 'corridor');
  wallGaps('z', 0, 2, 18, [[8.5, 11.5]], 'lobby');
  wallGaps('z', -11, -18, -2, [[-9, -7.5]], 'room');
  wall(0, -18, 0, -2, 'room');
  wall(12, -18, 12, -2, 'kitchen');
  // doorway trim / gold columns
  for (const [x, z] of [[-15, 2], [-11, 2], [8, 2], [11, 2], [0, 8.5], [0, 11.5]]) {
    box(0.36, 2.9, 0.36, M.gold, x, 1.45, z, { block: true });
  }

  // lobby ---------------------------------------------------------------------
  // reception desk along the west part of the corridor wall
  box(4.8, 1.08, 0.85, M.woodDark, -17.7, 0.54, 4.2, { block: true });
  box(5.0, 0.08, 1.05, M.gold, -17.7, 1.12, 4.2);
  box(4.7, 0.5, 0.06, std(0x3d2c1e, 0.7), -17.7, 0.62, 4.64);
  for (let i = 0; i < 6; i++) box(0.045, 0.95, 0.07, M.woodMid, -19.85 + i * 0.86, 0.56, 4.65);
  colliderRect(-17.7, 4.2, 5.0, 1.05, 0);
  // key rack + room cubbies behind desk
  box(2.6, 1.5, 0.16, M.woodDark, -17.7, 2.25, 2.18);
  for (let i = 0; i < 12; i++) {
    const kx = -18.75 + (i % 6) * 0.42, ky = 2.55 - Math.floor(i / 6) * 0.62;
    box(0.3, 0.44, 0.05, i % 5 === 0 ? std(0x151515, 0.95) : M.woodMid, kx, ky, 2.28);
    box(0.04, 0.12, 0.05, M.brass, kx, ky - 0.08, 2.31);
  }
  // radio on the desk
  box(0.56, 0.34, 0.36, std(0x2f3534, 0.5, 0.5), -16.3, 1.33, 4.25, { ry: 0.16 });
  box(0.24, 0.18, 0.04, std(0x121615, 0.4, 0.3), -16.45, 1.36, 4.07, { ry: 0.16 });
  cyl(0.012, 0.012, 0.75, 5, M.metalGray, -16.05, 1.88, 4.38);
  glow(0x6fe0d6, -16.44, 1.38, 4.06, 0.45, 0.5);
  A.radio(-16.3, 1.33, 4.25);
  crate(-20.3, 3.15, 0.85, 0.64, 0.8, 0.05, M.woodMid); A.supply('medkit', -20.3, 0.72, 3.15);
  // seating area around a low table
  table(-7.0, 10.6, 1.7, 0.95, 0.62, 0.12, M.woodMid);
  box(0.52, 0.02, 0.36, M.paper, -7.1, 0.64, 10.55, { ry: 0.3 });
  box(0.3, 0.05, 0.22, std(0x6a2018, 0.8), -6.6, 0.66, 10.8, { ry: -0.2 });
  A.file('lobby_ledger', 'LOBBY', 'GUEST LEDGER 01', 'THE RECEPTIONIST', -7.0, 0.72, 10.6, 'Room 237 is booked every night since 1986. The guest signature is always the same, and always in fresh ink.');
  // sofas and armchairs
  const sofa = (x, z, ry, mat = c.std(0x5a2b28, 0.95)) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; c.root.add(g);
    box(2.1, 0.42, 0.85, mat, 0, 0.32, 0, { p: g });
    box(2.1, 0.62, 0.24, mat, 0, 0.72, -0.36, { p: g });
    for (const sx of [-1, 1]) box(0.22, 0.6, 0.85, mat, sx * 0.98, 0.5, 0, { p: g });
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(0.08, 0.12, 0.08, M.woodDark, sx * 0.9, 0.06, sz * 0.32, { p: g });
    colliderRect(x, z, 2.2, 0.95, ry);
  };
  sofa(-7.0, 8.2, 0, std(0x5a2b28, 0.95));
  sofa(-7.0, 13.1, PI, std(0x3c4a3c, 0.95));
  sofa(-11.6, 10.6, PI / 2, std(0x5a2b28, 0.95));
  sofa(-2.8, 10.6, -PI / 2, std(0x3c4a3c, 0.95));
  // fireplace on the west wall
  box(0.5, 1.9, 2.6, std(0x6d6b63, 0.9), -21.55, 0.95, 9.6, { block: true });
  box(0.2, 1.0, 1.5, M.black, -21.26, 0.62, 9.6);
  glow(0xff7a2e, -20.9, 0.72, 9.6, 3.2, 0.5);
  sphere(0.18, new THREE.MeshBasicMaterial({ color: 0xffa64a, fog: false }), -21.05, 0.3, 9.3, { sy: 1.5 });
  sphere(0.14, new THREE.MeshBasicMaterial({ color: 0xff8a3a, fog: false }), -21.05, 0.26, 9.9, { sy: 1.6 });
  box(0.22, 0.26, 2.6, M.woodDark, -21.6, 2.02, 9.6);
  for (const dz of [-1.2, 1.2]) { box(0.24, 1.05, 0.24, std(0x6d6b63, 0.9), -21.55, 1.0, 9.6 + dz); colliderRect(-21.55, 9.6 + dz, 0.36, 0.36, 0); }
  // chandelier
  cyl(0.03, 0.03, 0.9, 5, M.metalDark, -9.5, 3.15, 9.5);
  torus(1.05, 0.05, M.gold, -9.5, 2.7, 9.5, { rx: PI / 2, ts: 20 });
  for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2; sphere(0.085, new THREE.MeshBasicMaterial({ color: 0xffd58a, fog: false }), -9.5 + Math.cos(a) * 1.05, 2.72, 9.5 + Math.sin(a) * 1.05); glow(0xffc27a, -9.5 + Math.cos(a) * 0.9, 2.7, 9.5 + Math.sin(a) * 0.9, 0.5, 0.38); }
  glow(0xffc27a, -9.5, 2.7, 9.5, 5.0, 0.3);
  // luggage cart
  box(1.3, 0.08, 0.75, M.gold, -3.0, 0.3, 4.4, { ry: 0.3 });
  box(1.3, 0.08, 0.75, M.gold, -3.0, 1.5, 4.4, { ry: 0.3 });
  for (const sx of [-1, 1]) box(0.06, 1.5, 0.06, M.gold, -3.0 + sx * 0.62 * Math.cos(0.3), 0.85, 4.4 - sx * 0.62 * Math.sin(0.3));
  crate(-3.05, 4.42, 0.9, 0.55, 0.62, 0.3, M.leather, { slat: false, trim: M.leatherStrap, y: 0.38 });
  colliderRect(-3.0, 4.4, 1.45, 0.95, 0.3);
  // potted palms
  for (const [x, z] of [[-19.4, 15.8], [-1.2, 15.8], [-19.4, 6.4]]) {
    cyl(0.3, 0.24, 0.55, 10, M.woodDark, x, 0.28, z);
    for (let k = 0; k < 5; k++) { const a = k / 5 * PI * 2; box(0.08, 0.08, 1.15, M.foliage, x + Math.cos(a) * 0.42, 1.05, z + Math.sin(a) * 0.42, { ry: -a, rz: 0.5 }); }
    colliderRect(x, z, 0.65, 0.65, 0);
  }
  // grandfather clock
  box(0.55, 1.9, 0.36, M.woodDark, 0.9, 0.95, 16.8, { ry: -0.4 });
  decal(T.makeClockTexture(), 0.73, 1.62, 16.6, 0.34, 0.34, -0.4 + PI, { emissive: 0.1 });
  colliderRect(0.9, 16.8, 0.6, 0.45, -0.4);
  // decals
  decal(T.makeSignTexture('THE GRAND EXCELSIOR', 'HOTEL · EST. 1889', { seed: 241, bg: '#2e2418', fg: '#d8b36c', accent: '#8a6a34' }), -11, 2.7, 17.83, 5.6, 1.5, PI, { emissive: 0.16 });
  decal(T.makeScrawlTexture('NO VACANCY', { seed: 242, color: '#5f100d', size: 150 }), -18.3, 2.55, 17.82, 4.4, 2.0, PI, { emissive: 0.04 });
  decal(T.makeWindowTexture(243), -16.8, 2.3, 17.84, 1.8, 2.6, PI, { basic: true, opacity: 0.85 });
  decal(T.makeWindowTexture(244), -12.6, 2.3, 17.84, 1.8, 2.6, PI, { basic: true, opacity: 0.85 });

  // ballroom ------------------------------------------------------------------------
  // round banquet tables
  const roundTable = (x, z, r = 0.82) => {
    cyl(0.09, 0.12, 0.72, 8, M.woodDark, x, 0.36, z);
    cyl(0.34, 0.4, 0.06, 12, M.woodDark, x, 0.03, z);
    cyl(r, r, 0.07, 18, M.woodMid, x, 0.78, z);
    const cloth = cyl(r * 0.94, r * 0.94, 0.025, 18, std(0xd8d2c0, 0.95), x, 0.825, z);
    for (let i = 0; i < 5; i++) {
      const a = i / 5 * PI * 2 + x;
      cyl(0.04, 0.05, 0.2, 6, M.candle, x + Math.cos(a) * 0.25, 0.94, z + Math.sin(a) * 0.25);
      glow(0xffb35c, x + Math.cos(a) * 0.25, 1.1, z + Math.sin(a) * 0.25, 0.45, 0.4);
    }
    colliderRect(x, z, r * 2, r * 2, 0);
    // chairs around
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * PI * 2 + 0.3;
      const cx = x + Math.cos(a) * (r + 0.42), cz = z + Math.sin(a) * (r + 0.42);
      box(0.46, 0.07, 0.46, std(0x5a2b28, 0.95), cx, 0.46, cz, { ry: -a + PI / 2 });
      box(0.46, 0.52, 0.07, std(0x5a2b28, 0.95), cx + Math.cos(a) * 0.2, 0.76, cz + Math.sin(a) * 0.2, { ry: -a + PI / 2 });
      box(0.06, 0.46, 0.06, M.woodDark, cx, 0.23, cz);
    }
  };
  for (const [x, z] of [[5.8, 6.2], [11.2, 6.2], [16.4, 8.2], [5.8, 12.4], [11.2, 12.4]]) roundTable(x, z);
  // grand piano on a small riser at the south-east
  box(3.2, 0.14, 2.2, M.woodDark, 18.6, 0.07, 14.4, { block: true }); colliderRect(18.6, 14.4, 3.2, 2.2, 0);
  box(1.55, 0.34, 2.15, std(0x141414, 0.35, 0.2), 18.9, 0.86, 14.4, { ry: 0.12, block: true });
  box(1.65, 0.05, 2.25, std(0x1d1d1d, 0.3, 0.25), 19.05, 1.32, 14.28, { ry: 0.12, rz: 0.62 });
  for (const [dx, dz] of [[-0.6, -0.85], [-0.6, 0.85], [0.55, -0.7]]) cyl(0.045, 0.06, 0.7, 7, M.black, 18.9 + dx, 0.49, 14.4 + dz);
  box(1.35, 0.08, 0.3, std(0xe6e1d2, 0.5), 18.05, 0.86, 14.5, { ry: 0.12 });
  colliderRect(18.6, 14.4, 2.0, 2.4, 0.12);
  A.file('ballroom_ledger', 'BALLROOM', 'GUEST LEDGER 02', 'THE PIANIST', 18.9, 1.12, 14.7, 'Every banquet menu ends with the same dessert: a black cake with nine candles. The guest list for the final dinner has eleven names.');
  // chandeliers (visual)
  for (const [x, z] of [[6.5, 9], [14.5, 9]]) {
    cyl(0.03, 0.03, 0.8, 5, M.metalDark, x, 3.2, z);
    torus(0.95, 0.05, M.gold, x, 2.8, z, { rx: PI / 2, ts: 18 });
    for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; glow(0xffc27a, x + Math.cos(a) * 0.95, 2.8, z + Math.sin(a) * 0.95, 0.55, 0.4); }
    glow(0xffbf74, x, 2.8, z, 4.4, 0.28);
  }
  // curtains + backdrop
  for (const x of [0.4, 21.6]) { box(0.35, 3.0, 1.4, std(0x5b1e1e, 0.95), x, 1.7, 17.5, { ry: 0.1 }); }
  box(3.0, 2.6, 0.1, std(0x2a1512, 0.9), 12.6, 2.0, 17.72);
  decal(T.makeSignTexture('EXCELSIOR BALLROOM', 'DANCE · SUPPER · MIDNIGHT', { seed: 245, bg: '#2a1d12', fg: '#d8b36c', accent: '#7a5a2a' }), 12.6, 2.4, 17.65, 2.6, 1.2, PI, { emissive: 0.14 });
  decal(T.makeBloodTexture(247), 8.4, 0.03, 15.4, 2.6, 2.1, 0.6, { rx: -PI / 2, emissive: 0 });
  decal(T.makeScrawlTexture('WE ARE ALL STILL DANCING', { seed: 246, color: '#5e100d', size: 96 }), 22 - 0.16, 2.4, 5.0, 5.0, 1.7, -PI / 2, { emissive: 0.04 });
  // decorative pillars in the ballroom
  for (const [x, z] of [[3.4, 4.0], [8.6, 4.0], [14.0, 4.0], [3.4, 15.6]]) { pillar(x, z, 0.5, 0.5, 'lobby'); box(0.65, 0.2, 0.65, M.gold, x, 0.1, z); box(0.65, 0.2, 0.65, M.gold, x, 3.5, z); }

  // kitchen ---------------------------------------------------------------------------
  // counters along north wall
  for (const [x, w] of [[2.0, 3.4], [5.8, 3.4], [9.6, 3.2]]) {
    box(w, 0.9, 0.72, std(0x6c7570, 0.55, 0.45), x, 0.45, -17.35, { block: true });
    box(w + 0.04, 0.06, 0.78, M.metalGray, x, 0.93, -17.35);
    colliderRect(x, -17.35, w, 0.78, 0);
  }
  // sink + taps + stove burners
  box(0.8, 0.05, 0.5, M.metalDark, 5.0, 0.965, -17.33);
  cyl(0.025, 0.025, 0.34, 6, M.metalGray, 5.0, 1.14, -17.6, { rx: -0.5 });
  for (const dx of [-0.45, 0.45]) { torus(0.14, 0.025, M.black, 9.6 + dx, 0.97, -17.35, { rx: PI / 2 }); }
  A.supply('ammo', 2.3, 1.02, -17.3);
  // shelves along east wall
  shelfUnit(11.35, -13.6, 4.4, 0.55, 2.3, PI / 2, M.woodDark, { levels: 4 });
  shelfUnit(11.35, -8.2, 4.2, 0.55, 2.3, PI / 2, M.woodDark, { levels: 4 });
  // prep table in the middle with file
  box(3.2, 0.08, 1.25, M.metalGray, 5.2, 0.9, -12.4, { block: true });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(0.08, 0.86, 0.08, M.metalDark, 5.2 + sx * 1.4, 0.43, -12.4 + sz * 0.48);
  colliderRect(5.2, -12.4, 3.2, 1.3, 0);
  box(0.5, 0.03, 0.36, std(0x8a7f68, 0.9), 4.6, 0.955, -12.4, { ry: 0.2 });
  box(0.34, 0.22, 0.26, M.porcelain, 5.8, 1.06, -12.6);
  A.file('kitchen_ledger', 'KITCHEN', 'GUEST LEDGER 03', 'CHEF R. DUNNE', 4.6, 1.0, -12.4, 'The banquet orders are dated the 13th of every month. The final order is for eleven guests — but the kitchen prepared twelve plates.');
  // hanging pots + stove hood
  box(3.2, 0.5, 0.9, M.metalDark, 9.6, 2.9, -17.1);
  for (const dx of [-0.9, -0.3, 0.4, 1.0]) { cyl(0.014, 0.014, 0.55, 5, M.metalDark, 9.6 + dx, 2.4, -16.8); cyl(0.16, 0.14, 0.2, 9, M.metalGray, 9.6 + dx, 2.02, -16.8); }
  // pots on stove + crates + barrel
  cyl(0.2, 0.18, 0.26, 10, M.metalGray, 1.4, 1.09, -17.35);
  crate(1.0, -7.6, 0.9, 0.7, 0.9, 0.2, M.woodMid); crate(1.5, -5.9, 0.8, 0.55, 0.8, -0.15, M.woodMid);
  barrel(10.6, -4.2, { mat: M.metalRust });
  // walk-in meat locker / pantry door visual
  box(1.6, 2.3, 0.2, std(0x7b8580, 0.5, 0.5), 8.9, 1.15, -3.0, { ry: 0 });
  cyl(0.03, 0.03, 0.3, 6, M.metalDark, 8.2, 1.15, -3.13, { rx: PI / 2 });
  colliderRect(8.9, -3.0, 1.6, 0.26, 0);
  decal(T.makeScrawlTexture('SECONDS?', { seed: 248, color: '#5c0f0c', size: 150 }), 6.0, 2.3, -2.18, 2.6, 1.6, PI, { emissive: 0.04 });

  // suites ----------------------------------------------------------------------------
  // Suite 201 (west): bed, nightstand, wardrobe, dresser
  bed(-18.6, -14.8, 0, { blanket: std(0x4b2a26, 0.95) });
  box(0.56, 0.58, 0.5, M.woodDark, -17.2, 0.29, -16.9, { block: true }); colliderRect(-17.2, -16.9, 0.6, 0.55, 0);
  box(0.28, 0.05, 0.2, M.brass, -17.2, 0.6, -16.9);
  cyl(0.12, 0.16, 0.3, 9, M.porcelain, -17.2, 0.75, -17.02); glow(0xffcb80, -17.2, 0.92, -17.02, 1.6, 0.4);
  cabinet(-21.3, -11.2, 1.8, 0.6, 2.15, PI / 2, M.woodDark, { doorMat: M.woodMid });
  box(1.4, 0.9, 0.55, M.woodMid, -15.0, 0.45, -17.45, { block: true }); colliderRect(-15.0, -17.45, 1.4, 0.6, 0);
  A.supply('medkit', -15.0, 1.04, -17.4);
  box(0.55, 1.1, 0.5, M.leather, -19.4, 0.55, -5.6, { ry: 0.2 }); colliderRect(-19.4, -5.6, 0.58, 0.54, 0.2);
  decal(T.makeWindowTexture(249), -18.6, 2.3, -17.84, 2.0, 2.4, 0, { basic: true, opacity: 0.85 });
  decal(T.makeScrawlTexture('CHECK OUT', { seed: 250, color: '#5e100d', size: 150 }), -12.2, 2.35, -17.83, 3.4, 1.8, 0, { emissive: 0.04 });
  // Suite 202 (middle)
  bed(-6.3, -14.9, 0, { blanket: std(0x2e3d4c, 0.95) });
  box(0.5, 0.58, 0.5, M.woodDark, -4.9, 0.29, -16.9, { block: true }); colliderRect(-4.9, -16.9, 0.54, 0.54, 0);
  box(1.5, 0.84, 0.6, M.woodMid, -1.9, 0.42, -9.4, { ry: PI / 2, block: true }); colliderRect(-1.9, -9.4, 0.65, 1.5, 0);
  A.supply('ammo', -1.9, 0.96, -9.4);
  box(0.9, 0.7, 0.85, M.leather, -9.6, 0.35, -4.6, { ry: 0.15 }); colliderRect(-9.6, -4.6, 0.95, 0.95, 0.15);
  cabinet(-11.3, -11.6, 1.5, 0.58, 2.0, -PI / 2, M.woodDark, { doorMat: M.woodMid });
  decal(T.makeWindowTexture(251), -6.3, 2.3, -17.84, 2.0, 2.4, 0, { basic: true, opacity: 0.85 });
  decal(T.makePosterTexture({ title: 'EXCELSIOR', sub: 'HOUSE RULES', body: ['No guests after midnight.', 'Do not open the door to Room 237.', 'The elevator stops on floors that do not exist.'], footer: 'MANAGEMENT', seed: 252, dark: true, accent: '#b08a48' }), -10.8, 2.2, -17.82, 1.5, 2.1, 0, { emissive: 0.05 });

  // manager's office -------------------------------------------------------------------
  box(3.2, 0.08, 1.25, M.woodDark, 17.6, 0.86, -14.4, { block: true });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(0.1, 0.82, 0.1, M.woodDark, 17.6 + sx * 1.4, 0.41, -14.4 + sz * 0.5);
  box(3.1, 0.6, 0.05, M.woodMid, 17.6, 0.5, -13.72);
  colliderRect(17.6, -14.4, 3.25, 1.3, 0);
  // banker's chair
  box(0.62, 0.08, 0.6, M.leather, 17.7, 0.5, -15.35);
  box(0.62, 0.8, 0.1, M.leather, 17.7, 0.95, -15.66);
  cyl(0.05, 0.05, 0.42, 6, M.metalDark, 17.7, 0.25, -15.35);
  colliderRect(17.7, -15.4, 0.66, 0.66, 0);
  box(0.85, 0.03, 0.55, M.paper, 17.2, 0.915, -14.35, { ry: 0.12 });
  box(0.32, 0.05, 0.24, std(0x141414, 0.8), 18.3, 0.93, -14.5, { ry: -0.2 });
  cyl(0.016, 0.022, 0.16, 6, M.brass, 18.55, 0.98, -14.25);
  glow(0xffc27a, 18.6, 1.08, -14.2, 1.4, 0.38);
  A.file('office_ledger', 'MANAGER\'S OFFICE', 'GUEST LEDGER 04', 'M. HALE', 17.2, 0.96, -14.25, 'The final balance sheet lists one permanent guest in Room 237. The charges have been paid nightly, in cash, since 1911.');
  cabinet(21.35, -8.6, 1.7, 0.62, 1.34, PI / 2, M.metalGray);
  cabinet(21.35, -6.4, 1.7, 0.62, 1.34, PI / 2, M.metalGray);
  shelfUnit(17.6, -17.35, 4.6, 0.55, 2.35, 0, M.woodDark, { levels: 4 });
  box(1.2, 1.25, 0.85, std(0x434b49, 0.5, 0.6), 13.4, 0.625, -16.9, { block: true });
  cyl(0.07, 0.07, 0.05, 10, M.brass, 13.4, 1.02, -16.45, { rx: PI / 2 });
  colliderRect(13.4, -16.9, 1.25, 0.9, 0);
  decal(T.makeWindowTexture(253), 17.4, 2.3, -17.84, 2.0, 2.4, 0, { basic: true, opacity: 0.85 });
  decal(T.makeScrawlTexture('ROOM 237', { seed: 254, color: '#5e100d', size: 190 }), 15.2, 2.35, -17.83, 2.6, 1.8, 0, { emissive: 0.04 });

  // corridor dressing -------------------------------------------------------------------
  for (const x of [-18.5, -12.5, -6.5, 6.5, 12.5, 18.5]) {
    for (const sz of [-1.74, 1.74]) {
      box(0.5, 0.9, 0.16, std(0x2b2c2a, 0.5, 0.4), x, 2.15, sz, { ry: sz > 0 ? PI : 0 });
      box(0.3, 0.5, 0.04, new THREE.MeshStandardMaterial({ color: 0xffcf8a, emissive: 0xffb45c, emissiveIntensity: 1.4, roughness: 0.6 }), x, 2.15, sz - Math.sign(sz) * 0.09);
      glow(0xffbf74, x, 2.14, sz - Math.sign(sz) * 0.3, 2.0, 0.4);
    }
  }
  // corridor runner carpet
  box(40, 0.02, 1.15, std(0x4a1f1c, 0.96), 0, 0.026, 0);
  // console tables + dead flowers
  for (const x of [-9.4, 9.8]) {
    table(x, -1.55, 1.6, 0.42, 0.8, 0, M.woodDark);
    cyl(0.11, 0.08, 0.24, 8, M.porcelain, x, 0.96, -1.55);
    box(0.05, 0.45, 0.05, M.foliage, x, 1.28, -1.55);
  }
  decal(T.makeScrawlTexture('THE LIFT ONLY GOES DOWN', { seed: 255, color: '#5e100d', size: 98 }), -3.2, 2.2, 1.83, 4.2, 1.5, PI, { emissive: 0.04 });
  decal(T.makeScrawlTexture('WELCOME HOME', { seed: 256, color: '#5e100d', size: 140 }), 14.8, 2.2, 1.84, 3.6, 1.6, PI, { emissive: 0.04 });

  // lights -----------------------------------------------------------------------------
  pLight('lobby', 0xffc47c, 22, 16, 1.72, -9.6, 2.85, 9.2);
  pLight('ballroom', 0xffb062, 24, 18, 1.72, 10.8, 2.95, 9.0); flicker(c.lights.ballroom, 'flicker');
  pLight('kitchen', 0xcfe3dd, 15, 13, 1.8, 5.6, 2.85, -11.2); flicker(c.lights.kitchen, 'buzz');
  pLight('corridorW', 0xffc07a, 13, 13, 1.8, -11.5, 2.7, 0);
  pLight('corridorE', 0xffc07a, 13, 13, 1.8, 11.0, 2.7, 0); flicker(c.lights.corridorE, 'flicker');
  pLight('office', 0xffbf80, 12, 12, 1.8, 17.2, 2.75, -11.4);
  pLight('suite', 0xffc78a, 9, 11, 1.85, -15.8, 2.7, -8.8);

  // spawn points -------------------------------------------------------------------------
  for (const p of [[-14.2, 0], [14.6, 0], [-11.4, 14.8], [-4.8, 5.6], [4.0, 15.6], [8.4, 9.0], [13.6, 10.4], [7.2, -5.4], [3.0, -8.2], [14.6, -5.6], [-13.0, -5.4], [-9.4, -15.0]]) A.spawn(p[0], p[1]);
  A.player(-19.2, 0, -PI / 2);
}

// ===========================================================================
// 04 · ROUTE 9 MOTOR LODGE
// ===========================================================================
function buildMotel(c) {
  const { wall, wallGaps, floor, ceil, fenceLine, box, cyl, sphere, torus, decal, glow, pLight, flicker, table, cabinet, shelfUnit, crate, barrel, bed, car, rock, stars, moon, M, std, tex: T, anchorsApi: A, colliderRect, addColliderAABB } = c;
  const PI = Math.PI;

  // surfaces ---------------------------------------------------------------
  floor('ground', -22, 22, -18, 18);
  stars(520, 307); moon(-12, 14, -30, 0xc6d8f2, 11);
  // outer chain-link fence
  fenceLine(-21.6, -17.6, 21.6, -17.6, { h: 1.6, step: 2.4 });
  fenceLine(-21.6, 17.6, 21.6, 17.6, { h: 1.6, step: 2.4 });
  fenceLine(-21.6, -17.6, -21.6, 17.6, { h: 1.6, step: 2.4 });
  fenceLine(21.6, -17.6, 21.6, 17.6, { h: 1.6, step: 2.4 });

  // motel room block (west) ---------------------------------------------------
  const RX0 = -21.4, RX1 = -13, RZ0 = -15.5, RZ1 = 11.5;
  wall(RX0, RZ0, RX1, RZ0, 'brick'); wall(RX0, RZ1, RX1, RZ1, 'brick');
  wall(RX0, RZ0, RX0, RZ1, 'brick');
  wallGaps('z', RX1, RZ0, RZ1, [[-12.8, -11.4], [-6.1, -4.7], [0.7, 2.1], [7.4, 8.8]], 'brick');
  wall(RX0, -8.75, RX1, -8.75, 'room', { thick: 0.2 });
  wall(RX0, -2, RX1, -2, 'room', { thick: 0.2 });
  wall(RX0, 4.75, RX1, 4.75, 'room', { thick: 0.2 });
  const roomZ = [[RZ0, -8.75], [-8.75, -2], [-2, 4.75], [4.75, RZ1]];
  roomZ.forEach(([z0, z1]) => {
    floor('room', RX0, RX1, z0, z1, 0.014);
    ceil('room', RX0, RX1, z0, z1, 3.586);
  });
  // flat roof lip + room number signs
  box(RX1 - RX0 + 0.5, 0.2, RZ1 - RZ0 + 0.5, std(0x2b2a26, 0.95), (RX0 + RX1) / 2, 3.72, (RZ0 + RZ1) / 2);
  const roomCenters = [-12.1, -5.4, 1.4, 8.1];
  roomCenters.forEach((zc, i) => {
    decal(T.makeSignTexture('0' + (i + 1), 'ROOM', { seed: 330 + i, bg: '#2b2a24', fg: '#e2d1a2', accent: '#8a6a34' }), RX1 + 0.15, 2.55, zc, 0.95, 0.55, PI / 2, { emissive: 0.14 });
    // wall sconce beside the door
    box(0.1, 0.22, 0.14, std(0x25251f, 0.6, 0.4), RX1 + 0.08, 2.2, zc + 1.05);
    glow(0xffbf74, RX1 + 0.24, 2.2, zc + 1.05, 1.8, 0.36);
  });

  // Room 01 ---------------------------------------------------------------
  bed(-18.5, -13.6, 0, { blanket: std(0x4a3328, 0.95), stained: true });
  box(0.55, 0.58, 0.5, M.woodDark, -16.8, 0.29, -14.7, { block: true }); colliderRect(-16.8, -14.7, 0.6, 0.55, 0);
  cyl(0.1, 0.14, 0.24, 8, M.porcelain, -16.8, 0.7, -14.82); glow(0xffc27a, -16.8, 0.9, -14.82, 1.5, 0.35);
  A.file('motel_ledger1', 'ROOM 01', 'GUEST LEDGER 01', 'J. VALE', -16.8, 0.66, -14.68, 'The register lists a guest who checked in forty years ago and never checked out. The bill is still being paid, in exact change, every morning.');
  cabinet(-20.8, -13.8, 0.55, 0.9, 1.9, PI / 2, M.woodMid, { doorMat: M.woodDark });
  decal(T.makeWindowTexture(341), -18.0, 2.25, -15.34, 1.8, 1.3, 0, { basic: true, opacity: 0.8 });
  decal(T.makeScrawlTexture('DO NOT DISTURB', { seed: 342, color: '#5c0f0c', size: 108 }), -15.0, 2.4, -15.33, 3.4, 1.4, 0, { emissive: 0.04 });
  crate(-15.2, -9.5, 0.7, 0.5, 0.7, 0.2, M.woodMid, { slat: false, trim: M.woodDark });

  // Room 02 ---------------------------------------------------------------
  bed(-18.5, -5.8, 0, { blanket: std(0x2d3d4a, 0.95) });
  box(0.55, 0.58, 0.5, M.woodDark, -16.8, 0.29, -7.5, { block: true }); colliderRect(-16.8, -7.5, 0.6, 0.55, 0);
  box(0.55, 0.58, 0.5, M.woodDark, -16.8, 0.29, -3.6, { block: true }); colliderRect(-16.8, -3.6, 0.6, 0.55, 0);
  crate(-16.8, -3.6, 0.62, 0.42, 0.5, 0.05, M.woodMid, { y: 0.58, collide: false, slat: false, trim: M.woodDark });
  A.supply('ammo', -16.8, 1.02, -3.6);
  decal(T.makeWindowTexture(343), -18.0, 2.25, -15.34, 1.8, 1.3, 0, { basic: true, opacity: 0.8 });
  decal(T.makePosterTexture({ title: 'MOTOR LODGE', sub: 'ROUTE 9', body: ['Check-out is at 11.', 'Late check-out is never.', 'If the TV turns itself on, do not answer it.'], footer: 'ROUTE 9 MOTOR LODGE', seed: 344, dark: true, accent: '#c08a3a' }), -15.1, 2.3, -8.66, 1.5, 1.9, PI, { emissive: 0.05 });
  box(0.9, 0.62, 0.42, M.leather, -14.6, 0.31, -2.6, { ry: 0.2 }); colliderRect(-14.6, -2.6, 0.94, 0.6, 0.2);

  // Room 03 ---------------------------------------------------------------
  bed(-18.5, 1.8, 0, { blanket: std(0x3a3a30, 0.95), stained: true });
  box(0.55, 0.58, 0.5, M.woodDark, -16.8, 0.29, 0.4, { block: true }); colliderRect(-16.8, 0.4, 0.6, 0.55, 0);
  table(-16.2, -1.25, 1.7, 0.72, 0.82, 0, M.woodMid);
  box(0.34, 0.03, 0.26, M.paper, -16.5, 0.87, -1.25, { ry: 0.2 });
  box(0.26, 0.2, 0.2, std(0x2c3231, 0.5, 0.4), -15.8, 0.95, -1.3, { ry: -0.15 });
  A.file('motel_ledger2', 'ROOM 03', 'GUEST LEDGER 02', 'THE NIGHT CLERK', -16.45, 0.9, -1.25, 'The night ledger has one line written over and over: ROOM 3, NO NAME, PAID IN FULL. The ink is fresh on every page.');
  decal(T.makeWindowTexture(345), -18.0, 2.25, 11.34, 1.8, 1.3, PI, { basic: true, opacity: 0.8 });
  decal(T.makeScrawlTexture('STILL CHECKED IN', { seed: 346, color: '#5c0f0c', size: 118 }), -15.0, 2.35, 4.86, 3.5, 1.4, 0, { emissive: 0.04 });
  box(0.8, 0.7, 0.7, M.leather, -14.4, 0.35, 3.9, { ry: -0.2 }); colliderRect(-14.4, 3.9, 0.86, 0.86, -0.2);

  // Room 04 ---------------------------------------------------------------
  bed(-18.5, 8.4, 0, { blanket: std(0x42302c, 0.95) });
  box(0.55, 0.58, 0.5, M.woodDark, -16.8, 0.29, 7.0, { block: true }); colliderRect(-16.8, 7.0, 0.6, 0.55, 0);
  box(1.4, 0.86, 0.52, M.woodMid, -18.6, 0.43, 10.9, { block: true }); colliderRect(-18.6, 10.9, 1.45, 0.58, 0);
  A.supply('medkit', -18.6, 0.98, 10.9);
  cabinet(-14.0, 10.6, 1.2, 0.5, 1.9, 0, M.woodMid, { doorMat: M.woodDark });
  decal(T.makeWindowTexture(347), -18.0, 2.25, 11.34, 1.8, 1.3, PI, { basic: true, opacity: 0.8 });
  decal(T.makeScrawlTexture('VACANCY', { seed: 348, color: '#5c0f0c', size: 150 }), -14.9, 2.35, 4.86, 2.7, 1.4, 0, { emissive: 0.04 });
  // TV on cabinet
  box(0.8, 0.55, 0.18, std(0x151615, 0.6, 0.3), -14.0, 1.2, 10.42);
  box(0.62, 0.4, 0.04, std(0x1e3536, 0.25, 0.2, { emissive: 0x1e5c5a, emissiveIntensity: 0.9 }), -14.0, 1.2, 10.31);
  glow(0x6fd8d2, -14.0, 1.2, 10.2, 1.7, 0.28);

  // swimming pool ----------------------------------------------------------
  floor('pool', -4.2, 4.2, -14.4, -5.2, 0.016);
  addColliderAABB(-4.2, 4.2, -14.4, -5.2);
  box(8.8, 0.12, 0.34, std(0x9a978a, 0.9), 0, 0.09, -14.55);
  box(8.8, 0.12, 0.34, std(0x9a978a, 0.9), 0, 0.09, -5.05);
  box(0.34, 0.12, 9.5, std(0x9a978a, 0.9), -4.36, 0.09, -9.8);
  box(0.34, 0.12, 9.5, std(0x9a978a, 0.9), 4.36, 0.09, -9.8);
  const water = new THREE.Mesh(new THREE.PlaneGeometry(8.1, 8.9), new THREE.MeshStandardMaterial({ color: 0x1b6b74, roughness: 0.15, metalness: 0.45, emissive: 0x0a3d42, emissiveIntensity: 0.7 }));
  water.rotation.x = -PI / 2; water.position.set(0, 0.035, -9.8); c.root.add(water);
  glow(0x54d8d2, 0, 1.1, -9.8, 5.5, 0.18);
  // pool ladder
  for (const dx of [-0.28, 0.28]) {
    cyl(0.025, 0.025, 1.0, 6, M.metalGray, 4.15 + dx, 0.35, -4.85);
    torus(0.1, 0.025, M.metalGray, 4.15 + dx, 0.85, -4.98, { rx: 0.2 });
  }
  // sun loungers
  for (const z of [-3.4, 1.0]) {
    box(0.75, 0.1, 1.9, std(0x7c8d86, 0.9), 6.0, 0.32, z, { ry: 0.1 });
    box(0.75, 0.1, 0.85, std(0x7c8d86, 0.9), 6.0, 0.62, z - 1.05, { rx: 0.55 });
    colliderRect(6.0, z, 0.85, 2.05, 0.1);
  }
  // neon sign post at the lot entrance
  cyl(0.09, 0.12, 3.3, 8, M.metalDark, 9.0, 1.65, 15.9);
  box(3.4, 0.9, 0.18, std(0x1a1414, 0.7, 0.3), 7.4, 3.1, 15.9);
  decal(T.makeSignTexture('MOTOR LODGE', 'VACANCY · ROUTE 9', { seed: 349, bg: '#1c1114', fg: '#ff8f6a', accent: '#c4463a' }), 7.4, 3.1, 15.79, 3.25, 0.78, PI, { emissive: 0.55 });
  glow(0xff6a52, 7.0, 3.1, 15.5, 4.6, 0.35);
  colliderRect(9.0, 15.9, 0.35, 0.35, 0);

  // office ------------------------------------------------------------------
  wall(8, -15, 18, -15, 'office'); wall(8, -7, 18, -7, 'office');
  wall(18, -15, 18, -7, 'office');
  wallGaps('z', 8, -15, -7, [[-12.2, -10.8]], 'office');
  floor('office', 8, 18, -15, -7, 0.014); ceil('office', 8, 18, -15, -7, 3.586);
  box(3.0, 0.88, 0.95, M.woodDark, 13.2, 0.44, -8.1, { block: true });
  box(3.15, 0.07, 1.1, M.woodMid, 13.2, 0.915, -8.1);
  colliderRect(13.2, -8.1, 3.15, 1.1, 0);
  box(0.56, 0.34, 0.36, std(0x2f3534, 0.5, 0.5), 12.1, 1.15, -8.1, { ry: 0.1 });
  box(0.24, 0.18, 0.04, std(0x121615, 0.4, 0.3), 11.96, 1.18, -8.28, { ry: 0.1 });
  cyl(0.012, 0.012, 0.75, 5, M.metalGray, 12.38, 1.68, -8.0);
  glow(0x6fe0d6, 11.96, 1.2, -8.29, 0.5, 0.55);
  A.radio(12.1, 1.15, -8.1);
  A.file('motel_ledger3', 'MOTEL OFFICE', 'GUEST LEDGER 03', 'THE OWNER', 14.6, 0.96, -8.1, 'The ledger balances to the cent, except for one line repeated since 1968: ROOM 4 — LONG TERM — NO CHECKOUT DATE.');
  box(0.3, 0.05, 0.22, M.paper, 14.9, 0.97, -7.9, { ry: -0.2 });
  cabinet(17.55, -11.0, 1.5, 0.55, 1.6, -PI / 2, M.metalGray);
  cabinet(17.55, -13.6, 1.5, 0.55, 1.6, -PI / 2, M.metalGray);
  box(0.6, 0.85, 0.6, M.leather, 13.2, 0.47, -9.4, { ry: 0.15 }); colliderRect(13.2, -9.4, 0.64, 0.7, 0.15);
  decal(T.makeWindowTexture(350), 13.0, 2.2, -14.84, 2.2, 1.4, 0, { basic: true, opacity: 0.8 });
  decal(T.makePosterTexture({ title: 'ROUTE 9', sub: 'MOTOR LODGE', body: ['Vacancy always.', 'Please leave your keys at the desk.', 'Do not knock on Room 4.'], footer: 'OFFICE', seed: 351, dark: true, accent: '#c08a3a' }), 10.2, 2.4, -14.83, 1.4, 1.9, 0, { emissive: 0.05 });

  // laundry / ice house -------------------------------------------------------
  wall(8, 4, 18, 4, 'laundry'); wall(8, 13, 18, 13, 'laundry');
  wall(18, 4, 18, 13, 'laundry');
  wallGaps('z', 8, 4, 13, [[7.7, 9.1]], 'laundry');
  floor('laundry', 8, 18, 4, 13, 0.014); ceil('base', 8, 18, 4, 13, 3.586);
  for (const z of [5.6, 7.3]) {
    box(0.9, 0.95, 0.95, std(0xa9b0a8, 0.5, 0.35), 17.2, 0.48, z, { block: true });
    cyl(0.28, 0.28, 0.06, 14, M.metalDark, 16.72, 0.62, z, { rz: PI / 2 });
    colliderRect(17.2, z, 0.98, 0.98, 0);
  }
  for (const z of [10.2, 11.8]) {
    box(0.9, 0.95, 0.95, std(0x9aa29c, 0.55, 0.35), 17.2, 0.48, z, { block: true });
    cyl(0.27, 0.27, 0.06, 14, M.metalDark, 16.72, 0.62, z, { rz: PI / 2 });
    colliderRect(17.2, z, 0.98, 0.98, 0);
  }
  table(12.6, 8.4, 2.3, 1.0, 0.86, 0, M.woodMid);
  box(0.36, 0.04, 0.28, M.paper, 12.2, 0.93, 8.35, { ry: 0.15 });
  box(0.5, 0.36, 0.4, M.canvas, 13.5, 1.0, 8.5, { ry: -0.12 });
  A.file('motel_ledger4', 'LAUNDRY', 'GUEST LEDGER 04', 'MRS. PRYCE', 12.2, 0.97, 8.35, 'Stained linen receipts fill the ledger. Every sheet is returned with the same dark red spots that never wash out.');
  crate(9.3, 6.0, 0.85, 0.7, 0.85, 0.15, M.woodMid);
  crate(9.4, 11.4, 0.85, 0.6, 0.85, -0.1, M.woodMid);
  A.supply('ammo', 9.4, 0.72, 11.4);
  barrel(16.8, 4.8, { mat: M.metalRust });
  decal(T.makeScrawlTexture('ICE', { seed: 352, color: '#5c0f0c', size: 190 }), 17.82, 2.4, 9.0, 2.6, 1.5, -PI / 2, { emissive: 0.04 });

  // lot dressing -------------------------------------------------------------
  car(-6.2, 2.6, 0.14, 0x4a3a2e); car(2.8, 9.8, -0.28, 0x2f4048, { trunkOpen: true });
  car(-9.6, 13.6, 0.05, 0x3c3f42);
  for (const [x, z, s] of [[19.4, -16.0, 1.1], [-20.2, 16.6, 1.2], [19.0, 15.8, 0.9], [-9.0, -16.4, 1.0]]) rock(x, z, s, { mat: std(0x45463f, 0.95) });
  // ice machine + vending glow
  box(1.0, 1.9, 0.8, std(0x7f8a86, 0.55, 0.4), 7.4, 0.95, -3.0, { block: true }); colliderRect(7.4, -3.0, 1.05, 0.85, 0);
  box(0.62, 1.1, 0.05, new THREE.MeshStandardMaterial({ color: 0x1f4c52, emissive: 0x3fa8b0, emissiveIntensity: 1.2, roughness: 0.3 }), 7.4, 1.15, -2.58);
  glow(0x68d6dc, 7.4, 1.2, -2.3, 2.2, 0.35);
  // trash bins and pallets
  for (const [x, z] of [[-11.2, -1.0], [-11.2, 5.2], [9.5, 14.8], [18.4, 1.0]]) barrel(x, z, { h: 0.78, r: 0.26, mat: std(0x3a4341, 0.7, 0.3) });
  crate(-2.8, 12.6, 1.0, 0.72, 0.9, 0.12, M.woodMid);
  crate(-3.9, 13.7, 0.8, 0.5, 0.8, -0.2, M.woodMid);
  A.supply('medkit', -2.8, 0.84, 12.6);
  // swimming pool sign
  decal(T.makeSignTexture('SWIMMING POOL', 'GUESTS ONLY · NO LIFEGUARD', { seed: 353, bg: '#1c2c30', fg: '#bfe4e0', accent: '#3b7f86' }), 6.6, 1.75, -4.9, 2.4, 0.7, 0.15, { emissive: 0.2 });
  cyl(0.04, 0.04, 1.7, 6, M.metalDark, 5.5, 0.85, -4.9); cyl(0.04, 0.04, 1.7, 6, M.metalDark, 7.8, 0.85, -4.9);

  // lights --------------------------------------------------------------------
  pLight('lot', 0x7f9cc8, 14, 22, 1.6, 0, 4.6, 6);
  pLight('neon', 0xff6f55, 16, 15, 1.7, 6.8, 3.1, 13.5); flicker(c.lights.neon, 'buzz');
  pLight('pool', 0x4fd3d0, 13, 13, 1.8, 0, 1.8, -9.8); flicker(c.lights.pool, 'pulse');
  pLight('office', 0xffc078, 13, 11, 1.8, 13.0, 2.75, -10.8);
  pLight('laundry', 0xd7e7e2, 11, 10, 1.8, 13.0, 2.75, 8.6); flicker(c.lights.laundry, 'flicker');
  pLight('room1', 0xffbb70, 8, 9, 1.9, -17.2, 2.4, -12.1);
  pLight('room2', 0xffbb70, 7, 9, 1.9, -17.2, 2.4, -5.4);
  pLight('room3', 0xffb060, 8, 9, 1.9, -17.2, 2.4, 1.4); flicker(c.lights.room3, 'flicker');
  pLight('room4', 0x9fd0e6, 8, 9, 1.9, -17.0, 2.3, 8.1);

  // spawn points ----------------------------------------------------------------
  for (const p of [[-11.8, -12.1], [-11.8, 1.4], [-11.8, 8.1], [5.5, -12.5], [16.0, -11.0], [7.0, 8.5], [14.5, 11.0], [-8.5, 8.0], [-10.0, -5.0], [6.0, 6.0], [-6.0, 15.2], [12.0, 15.6]]) A.spawn(p[0], p[1]);
  A.player(0, 14.8, 0);
}

// ===========================================================================
// 05 · HARROW POINT LIGHTHOUSE
// ===========================================================================
function buildLighthouse(c) {
  const { wall, wallGaps, floor, ceil, fenceLine, box, cyl, sphere, cone, torus, decal, glow, pLight, flicker, table, cabinet, shelfUnit, crate, barrel, bed, rock, stars, moon, M, std, tex: T, anchorsApi: A, colliderRect, addColliderAABB, root } = c;
  const PI = Math.PI;

  // rock island + sea ---------------------------------------------------------
  floor('rock', -22, 22, -18, 18);
  const seaMat = new THREE.MeshStandardMaterial({ color: 0x081c26, roughness: 0.25, metalness: 0.5, emissive: 0x03101a, emissiveIntensity: 0.6 });
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(150, 150), seaMat);
  sea.rotation.x = -PI / 2; sea.position.set(0, -0.32, 0); root.add(sea);
  stars(560, 407); moon(-14, 15, -28, 0xcfe0f5, 12);
  // safety rail around the station
  fenceLine(-21.6, -17.6, 21.6, -17.6, { h: 1.15, step: 2.4, mat: M.metalRust, railMat: M.metalRust });
  fenceLine(-21.6, 17.6, 21.6, 17.6, { h: 1.15, step: 2.4, mat: M.metalRust, railMat: M.metalRust });
  fenceLine(-21.6, -17.6, -21.6, 17.6, { h: 1.15, step: 2.4, mat: M.metalRust, railMat: M.metalRust });
  fenceLine(21.6, -17.6, 21.6, 17.6, { h: 1.15, step: 2.4, mat: M.metalRust, railMat: M.metalRust });

  // water coves flanking the south dock -----------------------------------------
  const waterMat = new THREE.MeshStandardMaterial({ color: 0x0d3040, roughness: 0.18, metalness: 0.5, emissive: 0x062230, emissiveIntensity: 0.7 });
  for (const [x0, x1] of [[-21.5, -2.2], [2.2, 21.5]]) {
    const wm = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, 6.0), waterMat);
    wm.rotation.x = -PI / 2; wm.position.set((x0 + x1) / 2, 0.022, 14.6); root.add(wm);
    addColliderAABB(x0, x1, 11.6, 17.6);
  }
  floor('wood', -2.2, 2.2, 11.6, 17.6, 0.03);
  for (const [x, z] of [[-2.1, 12.0], [2.1, 12.0], [-2.1, 15.2], [2.1, 15.2], [-2.1, 17.4], [2.1, 17.4]]) {
    cyl(0.11, 0.13, 0.62, 8, M.woodDark, x, 0.31, z);
    box(0.5, 0.08, 0.5, M.woodDark, x, 0.05, z);
  }
  for (const z of [12.4, 14.4, 16.4]) {
    cyl(0.04, 0.04, 0.9, 6, M.metalDark, 1.85, 0.5, z);
    box(0.08, 0.06, 0.08, M.metalDark, 1.85, 0.98, z);
  }

  // lighthouse tower base (north) ------------------------------------------------
  const TX0 = -4.5, TX1 = 4.5, TZ0 = -14.5, TZ1 = -5.5;
  wall(TX0, TZ0, TX1, TZ0, 'stone'); wall(TX0, TZ1, TX1, TZ1, 'stone');
  wall(TX0, TZ0, TX0, TZ1, 'stone');
  wallGaps('z', TX1, TZ0, TZ1, [[-11.0, -9.6]], 'stone');
  floor('tower', TX0, TX1, TZ0, TZ1, 0.016); ceil('tower', TX0, TX1, TZ0, TZ1, 3.586);
  // corner quoins
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    for (let i = 0; i < 5; i++) box(0.65, 0.32, 0.65, std(0x9b9a8f, 0.9), sx * 4.25, 0.3 + i * 0.72, sz * 4.25 - 10.0);
  }
  // spiral stair core
  for (let i = 0; i < 9; i++) {
    const a = i * 0.62;
    box(1.1, 0.14, 0.5, M.metalDark, 2.9 + Math.cos(a) * 0.75, 0.24 + i * 0.3, -12.7 + Math.sin(a) * 0.75, { ry: -a });
  }
  cyl(0.11, 0.11, 3.2, 8, M.metalDark, 2.9, 1.6, -12.7);
  colliderRect(3.2, -12.7, 1.5, 2.4, 0.4);
  // radio console + chart table
  table(0.4, -12.9, 2.4, 0.85, 0.92, 0, M.woodDark);
  box(0.62, 0.36, 0.4, std(0x2d3332, 0.5, 0.5), 0.0, 1.24, -12.95, { ry: 0.1 });
  box(0.26, 0.2, 0.04, std(0x111514, 0.4, 0.3), -0.16, 1.27, -13.15, { ry: 0.1 });
  cyl(0.012, 0.012, 0.85, 5, M.metalGray, 0.28, 1.85, -12.8);
  glow(0x6fe0d6, -0.17, 1.29, -13.16, 0.5, 0.55);
  A.radio(0.0, 1.24, -12.95);
  A.file('keeper_log1', 'TOWER BASE', 'KEEPER LOG · PAGE 1', 'E. HARROW', 1.15, 0.98, -12.85, 'The final log begins mid-sentence: "The lamp will not go dark while it is watched." The rest of the page is water-stained.');
  // brass lamp machinery by the north wall
  for (const sx of [-1.0, 1.0]) {
    cyl(0.34, 0.4, 0.72, 12, M.metalRust, sx * 2.1, 0.36, -13.37);
    torus(0.36, 0.05, M.brass, sx * 2.1, 0.58, -13.37, { rx: PI / 2 });
  }
  colliderRect(-2.1, -13.37, 0.85, 0.85, 0); colliderRect(2.1, -13.37, 0.85, 0.85, 0);
  crate(-3.4, -6.9, 0.75, 0.58, 0.75, 0.1, M.woodMid); A.supply('ammo', -3.4, 0.7, -6.9);
  decal(T.makeScrawlTexture('KEEP THE LIGHT', { seed: 411, color: '#5a0f0c', size: 104 }), -4.34, 2.45, -10.0, 3.4, 1.5, PI / 2, { emissive: 0.04 });
  // tower crown + rotating lantern beam (above the play space)
  const crownY = 3.82;
  cyl(4.9, 4.9, 0.26, 8, std(0x7c7d75, 0.9), 0, crownY, -10.0, {});
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) cyl(0.08, 0.08, 1.4, 6, M.metalDark, sx * 1.35, crownY + 0.83, -10.0 + sz * 1.35);
  const lampMat = new THREE.MeshBasicMaterial({ color: 0xd9f6ee, fog: false });
  cyl(1.18, 1.18, 1.1, 14, new THREE.MeshBasicMaterial({ color: 0xbfe8de, transparent: true, opacity: 0.45, fog: false }), 0, crownY + 0.82, -10.0);
  sphere(0.48, lampMat, 0, crownY + 0.82, -10.0);
  cone(1.65, 1.35, 10, std(0x2f3b3a, 0.8, 0.3), 0, crownY + 2.12, -10.0);
  glow(0xcff4ea, 0, crownY + 0.82, -10.0, 8.5, 0.55);
  const beamGroup = new THREE.Group(); beamGroup.position.set(0, crownY + 0.82, -10.0); root.add(beamGroup);
  for (const sx of [-1, 1]) {
    const bm = new THREE.Mesh(new THREE.PlaneGeometry(15, 1.6), new THREE.MeshBasicMaterial({ color: 0xbdf2e4, transparent: true, opacity: 0.13, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
    bm.position.x = sx * 7.5; bm.rotation.x = -PI / 2 + 0.1; beamGroup.add(bm);
  }
  c.dynamic.push((t) => { beamGroup.rotation.y = t * 0.55; });

  // keeper's cottage (south-west) -------------------------------------------------
  wall(-19, 1.5, -9, 1.5, 'wood'); wall(-19, 10.5, -9, 10.5, 'wood');
  wall(-19, 1.5, -19, 10.5, 'wood');
  wallGaps('z', -9, 1.5, 10.5, [[5.3, 6.7]], 'wood');
  floor('wood', -19, -9, 1.5, 10.5, 0.016); ceil('wood', -19, -9, 1.5, 10.5, 3.586);
  table(-16.2, 3.5, 2.0, 0.95, 0.86, 0, M.woodMid);
  box(0.4, 0.03, 0.3, M.paper, -16.6, 0.91, 3.45, { ry: 0.14 });
  cyl(0.05, 0.06, 0.26, 8, M.brass, -15.6, 0.99, 3.3);
  glow(0xffc27a, -15.6, 1.2, 3.3, 1.8, 0.4);
  A.file('keeper_log2', 'KEEPER\'S COTTAGE', 'KEEPER LOG · PAGE 2', 'M. HARROW', -16.6, 0.95, 3.45, 'A tally of ships passing the point. The last entry is not a ship: "It walks the rocks at low tide. It has no lantern. It does not need one."');
  bed(-17.4, 8.3, 0, { blanket: std(0x3a3f4a, 0.95), stained: true });
  cabinet(-18.55, 5.4, 1.6, 0.55, 1.9, PI / 2, M.woodMid, { doorMat: M.woodDark });
  box(0.8, 0.8, 0.55, M.woodDark, -10.4, 0.4, 9.9, { block: true }); colliderRect(-10.4, 9.9, 0.85, 0.6, 0);
  A.supply('medkit', -10.4, 0.92, 9.9);
  decal(T.makeWindowTexture(421), -14.0, 2.3, 1.64, 1.9, 1.4, 0, { basic: true, opacity: 0.82 });
  decal(T.makeScrawlTexture('THE TIDE REMEMBERS', { seed: 422, color: '#570e0b', size: 92 }), -14.0, 2.6, 10.34, 4.2, 1.5, PI, { emissive: 0.04 });
  crate(-12.2, 2.4, 0.7, 0.55, 0.7, 0.2, M.woodMid);

  // boathouse (south-east) ---------------------------------------------------------
  wall(9, 1.5, 19, 1.5, 'shed'); wall(9, 10.5, 19, 10.5, 'shed');
  wall(19, 1.5, 19, 10.5, 'shed');
  wallGaps('z', 9, 1.5, 10.5, [[5.3, 6.7]], 'shed');
  floor('shed', 9, 19, 1.5, 10.5, 0.016); ceil('base', 9, 19, 1.5, 10.5, 3.586);
  // overturned rowboat + workbench
  box(1.25, 0.5, 3.6, M.woodMid, 13.2, 0.26, 7.4, { ry: 0.14, block: true });
  box(1.05, 0.1, 3.2, M.woodPale, 13.2, 0.53, 7.4, { ry: 0.14 });
  for (const dz of [-1.2, 0, 1.2]) box(1.3, 0.08, 0.1, M.woodDark, 13.2, 0.3, 7.4 + dz, { ry: 0.14 });
  colliderRect(13.2, 7.4, 1.35, 3.7, 0.14);
  table(17.6, 3.4, 2.2, 0.9, 0.88, PI / 2, M.woodMid);
  cyl(0.12, 0.16, 0.28, 10, M.metalRust, 17.4, 1.04, 3.1);
  box(0.35, 0.07, 0.5, M.paper, 17.5, 0.94, 4.0, { ry: 0.1 });
  A.file('keeper_log3', 'BOATHOUSE', 'KEEPER LOG · PAGE 3', 'D. WREN', 17.45, 0.98, 4.0, 'A boat was logged leaving the point at 03:10; another was logged arriving at 03:10. There is only one set of oars in the boathouse.');
  // nets + barrels + oars
  for (const [x, z] of [[15.2, 2.5], [11.6, 2.4]]) crate(x, z, 0.75, 0.6, 0.75, 0.15, M.woodMid, { mat: M.canvas });
  barrel(18.2, 9.2, { mat: M.metalRust });
  A.supply('ammo', 15.2, 0.72, 2.5);
  for (const x of [10.2, 10.7]) box(0.07, 3.1, 0.07, M.woodPale, x, 1.55, 9.9, { rz: 0.08 });
  decal(T.makeScrawlTexture('IT BOARDED AT 03:10', { seed: 423, color: '#570e0b', size: 84 }), 18.84, 2.5, 9.0, 4.0, 1.6, -PI / 2, { emissive: 0.04 });

  // cliff-side supply cache (north-east) ---------------------------------------------
  wall(11, -15.5, 17.5, -15.5, 'stone'); wall(11, -11.5, 17.5, -11.5, 'stone');
  wall(11, -15.5, 11, -11.5, 'stone');
  wallGaps('z', 17.5, -15.5, -11.5, [[-13.9, -12.5]], 'stone');
  floor('shed', 11, 17.5, -15.5, -11.5, 0.014);
  box(1.3, 0.72, 1.0, M.woodDark, 15.4, 0.36, -14.0, { block: true }); colliderRect(15.4, -14.0, 1.35, 1.05, 0);
  A.file('keeper_log4', 'CLIFF CACHE', 'KEEPER LOG · PAGE 4', 'THE LAST KEEPER', 15.4, 0.82, -14.0, 'The final page is a hand-drawn map of the point. Every rock is labelled with a name, except one. That one is labelled "HERE" and circled twice.');
  crate(12.0, -12.4, 0.65, 0.5, 0.65, 0.2, M.woodMid);
  decal(T.makeScrawlTexture('DO NOT COUNT THE BELLS', { seed: 424, color: '#570e0b', size: 88 }), 11.16, 2.4, -13.5, 3.4, 1.5, PI / 2, { emissive: 0.04 });
  // scattered rocks on the island
  for (const [x, z, s] of [[19.6, -6.0, 1.4], [-19.0, -14.5, 1.3], [-7.2, -16.2, 1.0], [7.5, 15.0, 1.1], [-15.4, 13.4, 1.2], [19.2, 14.8, 1.3], [-9.4, -6.8, 0.8]]) rock(x, z, s, { mat: std(0x5a5c55, 0.95) });

  // lights -----------------------------------------------------------------------
  pLight('moon', 0x6d8dbb, 13, 26, 1.6, 0, 7.0, 4);
  pLight('lamp', 0xcff4ea, 22, 28, 1.6, 0, 4.65, -10.0); flicker(c.lights.lamp, 'pulse');
  pLight('tower', 0xffc27a, 12, 11, 1.8, 0, 2.75, -10.6);
  pLight('cottage', 0xffb86c, 12, 12, 1.8, -14.0, 2.75, 6.2);
  pLight('boathouse', 0xaedbd2, 12, 12, 1.8, 14.0, 2.75, 6.2); flicker(c.lights.boathouse, 'flicker');
  pLight('cliff', 0x6fa7dc, 11, 12, 1.8, 14.2, 2.8, -13.4);

  // spawn points -------------------------------------------------------------------
  for (const p of [[-7.5, -3.0], [7.5, -3.0], [-14.0, 4.5], [-14.0, 8.6], [14.0, 4.8], [14.0, 8.8], [-16.5, -10.0], [16.0, -9.5], [-6.5, 9.0], [6.5, 9.0], [0, -2.5], [-10.5, 0.0]]) A.spawn(p[0], p[1]);
  A.player(0, 15.4, 0);
}

// ===========================================================================
// 06 · CAMP WREN
// ===========================================================================
function buildCamp(c) {
  const { wall, wallGaps, floor, ceil, fenceLine, box, cyl, sphere, torus, decal, glow, pLight, flicker, table, cabinet, shelfUnit, crate, barrel, bed, bunk, tree, rock, stars, moon, M, std, tex: T, anchorsApi: A, colliderRect, addColliderAABB, root } = c;
  const PI = Math.PI;

  floor('ground', -22, 22, -18, 18);
  stars(600, 507); moon(13, 14, -30, 0xcfe0f2, 12);
  fenceLine(-21.6, -17.6, 21.6, -17.6, { h: 1.5, step: 2.4, mat: M.woodDark, railMat: M.woodDark });
  fenceLine(-21.6, 17.6, 21.6, 17.6, { h: 1.5, step: 2.4, mat: M.woodDark, railMat: M.woodDark });
  fenceLine(-21.6, -17.6, -21.6, 17.6, { h: 1.5, step: 2.4, mat: M.woodDark, railMat: M.woodDark });
  fenceLine(21.6, -17.6, 21.6, 17.6, { h: 1.5, step: 2.4, mat: M.woodDark, railMat: M.woodDark });

  // lake along the south edge, with the boathouse pier cutting through ------------
  const lakeMat = new THREE.MeshStandardMaterial({ color: 0x0b2630, roughness: 0.2, metalness: 0.45, emissive: 0x05141c, emissiveIntensity: 0.7 });
  for (const [x0, x1] of [[-21.5, 12], [16, 21.5]]) {
    const wm = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, 5.5), lakeMat);
    wm.rotation.x = -PI / 2; wm.position.set((x0 + x1) / 2, 0.024, 14.85); root.add(wm);
    addColliderAABB(x0, x1, 12.1, 17.6);
  }
  floor('dock', 12, 16, 12, 17.6, 0.032);
  for (const x of [12.15, 15.85]) for (const z of [12.4, 14.6, 16.8]) {
    cyl(0.1, 0.12, 0.7, 7, M.woodDark, x, 0.35, z);
  }
  for (const z of [13.2, 15.2, 17.0]) {
    cyl(0.035, 0.035, 0.8, 5, M.metalDark, 12.35, 0.48, z);
    cyl(0.035, 0.035, 0.8, 5, M.metalDark, 15.65, 0.48, z);
  }

  // mess hall (north centre) -------------------------------------------------------
  const MX0 = -8, MX1 = 8, MZ0 = -16, MZ1 = -6;
  wall(MX0, MZ0, MX1, MZ0, 'mess'); wall(MX0, MZ0, MX0, MZ1, 'mess'); wall(MX1, MZ0, MX1, MZ1, 'mess');
  wallGaps('x', MZ1, MX0, MX1, [[-1.1, 1.1], [4.8, 6.2]], 'mess');
  floor('mess', MX0, MX1, MZ0, MZ1, 0.014); ceil('wood', MX0, MX1, MZ0, MZ1, 3.586);
  // long dining tables and benches
  for (const z of [-12.6, -9.2]) {
    table(-2.4, z, 6.0, 0.95, 0.84, 0, M.woodMid);
    for (const sz of [-0.8, 0.8]) box(6.0, 0.08, 0.3, M.woodDark, -2.4, 0.46, z + sz);
    box(0.42, 0.06, 0.3, M.paper, -1.0, 0.9, z + 0.12, { ry: 0.14 });
    box(0.3, 0.06, 0.24, std(0x6a6e60, 0.9), -3.6, 0.9, z - 0.1, { ry: -0.2 });
  }
  // serving counter with radio along north wall
  box(5.2, 0.94, 0.8, M.woodDark, 5.2, 0.47, -15.35, { block: true });
  box(5.35, 0.08, 0.92, M.woodPale, 5.2, 0.98, -15.35);
  colliderRect(5.2, -15.35, 5.35, 0.95, 0);
  box(0.58, 0.36, 0.38, std(0x2d3332, 0.5, 0.5), 4.0, 1.22, -15.3, { ry: 0.08 });
  box(0.24, 0.19, 0.04, std(0x111514, 0.4, 0.3), 3.85, 1.25, -15.5, { ry: 0.08 });
  cyl(0.012, 0.012, 0.8, 5, M.metalGray, 4.28, 1.78, -15.2);
  glow(0x6fe0d6, 3.86, 1.27, -15.5, 0.5, 0.55);
  A.radio(4.0, 1.22, -15.3);
  // pots and plates on the counter
  cyl(0.2, 0.22, 0.26, 10, M.metalGray, 6.4, 1.15, -15.35);
  for (let i = 0; i < 4; i++) cyl(0.14, 0.14, 0.025, 10, M.porcelain, 5.2 + (i - 1.5) * 0.3, 1.04, -15.3);
  // stone fireplace on west wall
  box(0.55, 1.7, 2.1, std(0x62645c, 0.92), -7.62, 0.85, -9.2, { block: true });
  box(0.2, 0.8, 1.2, M.black, -7.36, 0.5, -9.2);
  glow(0xff7a2e, -7.05, 0.65, -9.2, 2.8, 0.5);
  sphere(0.16, new THREE.MeshBasicMaterial({ color: 0xffa24a, fog: false }), -7.2, 0.25, -9.4, { sy: 1.5 });
  sphere(0.13, new THREE.MeshBasicMaterial({ color: 0xff8a3a, fog: false }), -7.2, 0.22, -9.0, { sy: 1.5 });
  crate(-6.3, -15.2, 0.8, 0.62, 0.8, 0.15, M.woodMid);
  A.supply('medkit', -6.3, 0.74, -15.2);
  decal(T.makeSignTexture('CAMP WREN', 'MESS HALL · EST. 1954', { seed: 511, bg: '#2f2618', fg: '#e2d1a2', accent: '#8a6a34' }), 0, 2.75, -15.83, 3.8, 1.1, 0, { emissive: 0.14 });
  decal(T.makeScrawlTexture('NO ONE LEAVES AFTER TAPS', { seed: 512, color: '#590f0c', size: 82 }), -1.5, 2.5, -6.15, 5.2, 1.8, PI, { emissive: 0.04 });
  decal(T.makeWindowTexture(513), -4.8, 2.2, -15.82, 1.8, 1.3, 0, { basic: true, opacity: 0.82 });
  decal(T.makeWindowTexture(514), 1.8, 2.2, -15.82, 1.8, 1.3, 0, { basic: true, opacity: 0.82 });

  // Cabin A (north-west) -------------------------------------------------------------
  wall(-21, -14, -15, -14, 'cabin'); wall(-21, -6, -15, -6, 'cabin'); wall(-21, -14, -21, -6, 'cabin');
  wallGaps('z', -15, -14, -6, [[-10.8, -9.4]], 'cabin');
  floor('cabin', -21, -15, -14, -6, 0.014); ceil('wood', -21, -15, -14, -6, 3.586);
  bunk(-19.3, -12.2, 0);
  bunk(-19.3, -8.2, 0);
  box(0.55, 0.56, 0.55, M.woodDark, -16.0, 0.28, -13.2, { block: true }); colliderRect(-16.0, -13.2, 0.6, 0.6, 0);
  crate(-16.1, -13.2, 0.7, 0.52, 0.52, 0.05, M.woodMid, { y: 0.56, collide: false, slat: false, trim: M.woodDark });
  A.file('camp_log1', 'CABIN A', 'COUNSELOR LOG · CABIN A', 'L. FINCH', -16.1, 1.1, -13.2, 'The cabin roster has twelve names. The camp only ever had eleven bunks. Every night at lights-out, the twelfth bed is found unmade.');
  box(0.9, 0.1, 0.6, M.woodDark, -17.6, 0.5, -7.2, { ry: 0.15 });
  decal(T.makeWindowTexture(515), -18.2, 2.25, -13.82, 1.8, 1.3, 0, { basic: true, opacity: 0.82 });
  decal(T.makeScrawlTexture('TAPS', { seed: 516, color: '#590f0c', size: 170 }), -16.2, 2.45, -6.16, 2.8, 1.5, PI, { emissive: 0.04 });

  // Cabin B (north-east) -------------------------------------------------------------
  wall(15, -14, 21, -14, 'cabin'); wall(15, -6, 21, -6, 'cabin'); wall(21, -14, 21, -6, 'cabin');
  wallGaps('z', 15, -14, -6, [[-10.8, -9.4]], 'cabin');
  floor('cabin', 15, 21, -14, -6, 0.014); ceil('wood', 15, 21, -14, -6, 3.586);
  bunk(19.3, -12.2, 0);
  bunk(19.3, -8.2, 0);
  box(1.3, 0.72, 0.65, M.woodMid, 17.6, 0.36, -13.2, { block: true }); colliderRect(17.6, -13.2, 1.35, 0.7, 0);
  crate(17.4, -13.2, 0.62, 0.36, 0.5, 0.05, M.woodDark, { y: 0.72, collide: false, slat: false, trim: M.woodDark });
  A.supply('ammo', 17.4, 1.16, -13.2);
  box(0.9, 0.1, 0.6, M.woodDark, 16.4, 0.5, -7.2, { ry: -0.15 });
  crate(16.2, -7.3, 0.55, 0.36, 0.55, 0.2, M.woodDark, { y: 0.55, collide: false, slat: false, trim: M.woodDark });
  A.file('camp_log2', 'CABIN B', 'COUNSELOR LOG · CABIN B', 'R. OAKE', 16.2, 1.0, -7.3, 'The last counselor wrote that a camper kept leaving footprints from the lake to the mess hall, always soaking wet, always at 03:10.');
  decal(T.makeWindowTexture(517), 18.2, 2.25, -13.82, 1.8, 1.3, 0, { basic: true, opacity: 0.82 });
  decal(T.makeScrawlTexture('COUNT THE BUNKS', { seed: 518, color: '#590f0c', size: 112 }), 17.2, 2.45, -6.16, 3.6, 1.5, PI, { emissive: 0.04 });

  // infirmary (south-west) ------------------------------------------------------------
  wall(-20, 4, -10, 4, 'infirm'); wall(-20, 4, -20, 12, 'infirm');
  wallGaps('x', 12, -20, -10, [], 'infirm');
  wallGaps('z', -10, 4, 12, [[7.3, 8.7]], 'infirm');
  floor('infirm', -20, -10, 4, 12, 0.014); ceil('base', -20, -10, 4, 12, 3.586);
  bed(-18.4, 6.0, 0, { stained: true });
  bed(-18.4, 10.0, 0, { stained: true, blanket: std(0x374a4a, 0.95) });
  box(2.2, 0.86, 0.85, M.woodMid, -12.4, 0.43, 10.8, { block: true }); colliderRect(-12.4, 10.8, 2.25, 0.9, 0);
  box(0.4, 0.03, 0.28, M.paper, -12.9, 0.9, 10.8, { ry: 0.15 });
  cyl(0.03, 0.03, 0.24, 6, M.porcelain, -11.8, 1.0, 10.7); glow(0xffd08a, -11.8, 1.2, 10.7, 1.4, 0.35);
  A.file('camp_log3', 'INFIRMARY', 'COUNSELOR LOG · INFIRMARY', 'NURSE HALE', -12.9, 0.95, 10.8, 'The medical log records a camper pulled from the lake with no heartbeat. Three hours later he asked for supper. Nobody wrote down what he ate.');
  shelfUnit(-19.6, 8.2, 2.4, 0.5, 2.1, PI / 2, M.metalGray, { fill: true, board: M.metalGray });
  A.supply('medkit', -18.2, 1.0, 5.5);
  decal(T.makeScrawlTexture('HE CAME BACK WRONG', { seed: 519, color: '#590f0c', size: 94 }), -19.86, 2.45, 8.0, 4.2, 1.6, PI / 2, { emissive: 0.04 });
  decal(T.makeWindowTexture(520), -15.0, 2.25, 4.16, 1.8, 1.3, PI, { basic: true, opacity: 0.82 });

  // boathouse (south-east) -------------------------------------------------------------
  wall(9, 4, 19, 4, 'dock'); wall(9, 4, 9, 12, 'dock'); wall(19, 4, 19, 12, 'dock');
  wallGaps('z', 9, 4, 12, [[7.3, 8.7]], 'dock');
  wallGaps('x', 12, 9, 19, [[13.2, 14.8]], 'dock');
  floor('dock', 9, 19, 4, 12, 0.014); ceil('wood', 9, 19, 4, 12, 3.586);
  box(1.1, 0.45, 3.4, M.woodMid, 11.3, 0.24, 6.0, { ry: 0.1, block: true });
  box(0.92, 0.08, 3.0, M.woodPale, 11.3, 0.49, 6.0, { ry: 0.1 });
  colliderRect(11.3, 6.0, 1.2, 3.5, 0.1);
  table(17.4, 10.4, 2.4, 0.95, 0.88, PI / 2, M.woodMid);
  box(0.36, 0.04, 0.28, M.paper, 17.35, 0.93, 10.6, { ry: 0.15 });
  cyl(0.09, 0.12, 0.3, 8, M.metalRust, 17.4, 1.06, 9.8);
  A.file('camp_log4', 'BOATHOUSE', 'COUNSELOR LOG · BOATHOUSE', 'THE DOCKMASTER', 17.35, 0.98, 10.6, 'Every canoe is accounted for except one. The dockmaster noted that at night he can hear it being paddled out, and then, hours later, paddled back in.');
  // canoes on wall rack + paddles
  for (const y of [1.4, 2.4]) box(3.6, 0.26, 0.5, std(0x4a3524, 0.92), 14.2, y, 4.45, { ry: 0.02 });
  for (const x of [10.2, 10.7]) box(0.06, 2.8, 0.06, M.woodPale, x, 1.45, 11.3, { rz: 0.06 });
  barrel(18.2, 5.2, { mat: M.metalRust });
  crate(15.4, 6.2, 0.85, 0.64, 0.85, 0.15, M.woodMid);
  A.supply('ammo', 15.4, 0.76, 6.2);
  decal(T.makeScrawlTexture('ONE CANOE MISSING', { seed: 521, color: '#590f0c', size: 88 }), 18.84, 2.45, 8.0, 4.0, 1.6, -PI / 2, { emissive: 0.04 });
  decal(T.makeWindowTexture(522), 14.0, 2.2, 4.16, 2.0, 1.3, PI, { basic: true, opacity: 0.82 });

  // campfire ring in the yard ------------------------------------------------------------
  for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2; sphere(0.2, std(0x55564f, 0.95), Math.cos(a) * 0.82, 0.12, 1.8 + Math.sin(a) * 0.82, { sy: 0.7 }); }
  for (let i = 0; i < 4; i++) { const a = i / 4 * PI; box(1.1, 0.14, 0.16, M.woodDark, 0, 0.16, 1.8, { ry: a }); }
  sphere(0.28, new THREE.MeshBasicMaterial({ color: 0xffa646, fog: false }), 0, 0.34, 1.8, { sy: 1.6 });
  glow(0xff7c32, 0, 0.55, 1.8, 4.4, 0.55);
  colliderRect(0, 1.8, 1.8, 1.8, 0);
  // log seats
  for (const [x, z, ry] of [[-1.9, 1.8, PI / 2], [1.9, 1.8, PI / 2], [0, 3.5, 0], [0, 0.1, 0]]) {
    cyl(0.24, 0.26, 1.5, 8, M.woodDark, x, 0.24, z, { rz: ry, ry: ry === 0 ? 0 : 0 });
    colliderRect(x, z, ry === 0 ? 1.4 : 0.6, ry === 0 ? 0.6 : 1.4, 0);
  }
  // flagpole, canoes on shore
  cyl(0.06, 0.08, 4.2, 8, M.woodPale, -4.8, 2.1, 6.2);
  box(1.3, 0.8, 0.04, std(0x7a2a22, 0.9), -4.1, 3.7, 6.2, { ry: 0.1 });
  colliderRect(-4.8, 6.2, 0.3, 0.3, 0);
  box(0.9, 0.4, 2.8, std(0x4a3524, 0.92), -8.8, 0.22, 8.4, { ry: 0.4, block: true }); colliderRect(-8.8, 8.4, 1.0, 2.9, 0.4);
  box(0.9, 0.4, 2.8, std(0x3f3024, 0.92), 8.2, 0.22, 9.2, { ry: -0.35, block: true }); colliderRect(8.2, 9.2, 1.0, 2.9, -0.35);

  // trees + rocks around the clearing -------------------------------------------------------
  for (const [x, z, s] of [[-12, -15.8, 1.1], [-12.5, 12.5, 1.0], [12.5, -16.2, 1.1], [20.4, -16.4, 0.9], [-20.8, 15.6, 1.0], [20.6, 11.0, 0.9], [-11.4, -1.2, 0.9], [11.6, 0.2, 0.95], [4.0, -3.6, 0.8]]) tree(x, z, s, { seed: x * 3 + z, collide: false });
  for (const [x, z, s] of [[-20.8, -9.0, 0.9], [20.8, -3.0, 0.8], [-20.4, 1.8, 0.9], [20.6, 1.4, 0.7], [10.8, -3.8, 0.7]]) rock(x, z, s, { mat: std(0x484a44, 0.95) });

  // lights -----------------------------------------------------------------------------------
  pLight('yard', 0x6f8fb8, 14, 25, 1.6, 0, 5.5, 6);
  pLight('moon', 0x8fb0d8, 11, 24, 1.6, 0, 8.5, -2);
  pLight('fire', 0xff8438, 17, 14, 1.7, 0, 0.9, 1.8); flicker(c.lights.fire, 'flicker');
  pLight('mess', 0xffc078, 16, 15, 1.8, 0, 2.9, -11.0);
  pLight('cabinA', 0xffb060, 8, 9, 1.9, -18.2, 2.4, -10.0);
  pLight('cabinB', 0xffb060, 8, 9, 1.9, 18.2, 2.4, -10.0); flicker(c.lights.cabinB, 'flicker');
  pLight('infirm', 0xc8ddd4, 11, 11, 1.8, -15.2, 2.75, 8.0);
  pLight('boat', 0xffbe74, 11, 11, 1.8, 14.2, 2.75, 8.0); flicker(c.lights.boat, 'flicker');

  // spawn points --------------------------------------------------------------------------------
  for (const p of [[-12.0, -10.0], [12.0, -10.0], [-14.0, 8.0], [14.0, 8.0], [4.0, -11.0], [-4.5, -7.6], [4.8, 4.6], [-4.6, 4.8], [8.0, 1.5], [-7.0, 7.0], [2.0, 10.0], [14.0, 14.8]]) A.spawn(p[0], p[1]);
  A.player(0, 9.2, 0);
}

// ===========================================================================
// 07 · POLARIS OUTPOST 7
// ===========================================================================
function buildPolaris(c) {
  const { wall, wallGaps, floor, ceil, perimeter, box, cyl, sphere, cone, torus, decal, glow, pLight, flicker, table, cabinet, shelfUnit, crate, barrel, bunk, bed, M, std, tex: T, anchorsApi: A, colliderRect, root } = c;
  const PI = Math.PI;

  // surfaces ------------------------------------------------------------------
  floor('base', -22, 22, -18, 18); ceil('base', -22, 22, -18, 18);
  floor('base', -10, 10, -7, 7, 0.012); ceil('base', -10, 10, -7, 7, 3.586);
  floor('lab', -10, 10, -18, -7, 0.014); ceil('lab', -10, 10, -18, -7, 3.586);
  floor('quarters', -22, -10, -7, 7, 0.014); ceil('base', -22, -10, -7, 7, 3.586);
  floor('reactor', 10, 22, -7, 7, 0.014); ceil('base', 10, 22, -7, 7, 3.586);
  floor('green', -10, 10, 7, 18, 0.014); ceil('green', -10, 10, 7, 18, 3.586);
  perimeter('panel', { thick: 0.34 });

  // hub walls with four doorways ------------------------------------------------
  wallGaps('x', -7, -10, 10, [[-1.3, 1.3]], 'panel');
  wallGaps('x', 7, -10, 10, [[-1.3, 1.3]], 'panel');
  wallGaps('z', -10, -7, 7, [[-1.3, 1.3]], 'panel');
  wallGaps('z', 10, -7, 7, [[-1.3, 1.3]], 'panel');

  // lab (north) --------------------------------------------------------------------
  wall(-10, -18, 10, -18, 'lab'); wall(-10, -18, -10, -7, 'lab'); wall(10, -18, 10, -7, 'lab');
  // workbenches against north wall
  box(5.4, 0.9, 0.8, std(0x58666b, 0.5, 0.5), -4.6, 0.45, -17.15, { block: true });
  box(5.5, 0.06, 0.9, M.metalGray, -4.6, 0.93, -17.15);
  colliderRect(-4.6, -17.15, 5.5, 0.95, 0);
  box(4.2, 0.9, 0.8, std(0x58666b, 0.5, 0.5), 5.8, 0.45, -17.15, { block: true });
  box(4.3, 0.06, 0.9, M.metalGray, 5.8, 0.93, -17.15);
  colliderRect(5.8, -17.15, 4.3, 0.95, 0);
  // microscopes and sample trays
  for (const [x, c1] of [[-6.6, 0x82e0d0], [-4.4, 0x8fd4ea], [5.0, 0xd9e06a]]) {
    box(0.22, 0.34, 0.18, std(0x222829, 0.4, 0.6), x, 1.13, -17.15);
    cyl(0.035, 0.035, 0.3, 8, M.metalGray, x + 0.03, 1.22, -17.05, { rx: 0.3 });
    cyl(0.06, 0.06, 0.14, 8, new THREE.MeshStandardMaterial({ color: c1, emissive: c1, emissiveIntensity: 0.9, roughness: 0.3 }), x - 0.14, 1.05, -17.1);
  }
  for (let i = 0; i < 5; i++) {
    const jx = 4.6 + i * 0.52;
    cyl(0.11, 0.11, 0.3, 9, std(0x93b5b4, 0.25, 0.1, { transparent: true, opacity: 0.72 }), jx, 1.11, -17.1);
    cyl(0.085, 0.085, 0.19, 8, std([0x7ac7a2, 0xa5d177, 0x62a9c9, 0xc77a7a, 0xbfae62][i], 0.5, 0), jx, 1.08, -17.1);
  }
  // central lab benches
  for (const x of [-4.6, 4.6]) {
    box(3.4, 0.9, 1.15, std(0x5d6d72, 0.5, 0.5), x, 0.45, -12.0, { block: true });
    box(3.5, 0.07, 1.25, M.metalGray, x, 0.93, -12.0);
    colliderRect(x, -12.0, 3.5, 1.25, 0);
  }
  box(0.5, 0.35, 0.4, std(0x2a3032, 0.4, 0.5), 4.2, 1.14, -12.0);
  box(0.3, 0.22, 0.04, std(0x72e3d4, 0.3, 0.2, { emissive: 0x35b0a4, emissiveIntensity: 1.2 }), 4.15, 1.17, -11.78);
  glow(0x6fe0d6, 4.15, 1.17, -11.7, 1.4, 0.3);
  box(0.36, 0.04, 0.28, M.paper, 5.35, 0.98, -12.1, { ry: 0.2 });
  A.file('polaris_log1', 'BIOLOGY LAB', 'RESEARCH LOG · BIOLOGY', 'DR. E. SOREN', 5.35, 1.03, -12.1, 'Sample 7 was recovered from beneath the ice shelf. It has no cells, no DNA, and yet it grows whenever the lights are switched off.');
  shelfUnit(-9.4, -11.0, 3.2, 0.55, 2.3, PI / 2, M.metalGray, { fill: true, board: M.metalGray });
  A.supply('ammo', -8.9, 1.15, -13.8);
  crate(-8.8, -8.3, 0.85, 0.66, 0.85, 0.12, M.metalGray, { slat: false, trim: M.metalDark });
  decal(T.makePosterTexture({ title: 'POLARIS', sub: 'BIOLOGY LAB · B2', body: ['Sterilise all samples before leaving.', 'Do not expose Sample 7 to darkness.', 'Report any growth to the duty officer.'], footer: 'POLARIS OUTPOST 7', seed: 601, dark: true, accent: '#5bb8ad' }), 0, 2.55, -17.82, 1.7, 2.0, 0, { emissive: 0.05 });
  decal(T.makeScrawlTexture('IT LEARNED OUR NAMES', { seed: 602, color: '#5c0f0c', size: 94 }), 9.84, 2.45, -9.5, 3.8, 1.5, -PI / 2, { emissive: 0.04 });

  // quarters (west) ------------------------------------------------------------------
  for (let i = 0; i < 3; i++) bunk(-18.4, -4.2 + i * 3.4, 0);
  for (const z of [-5.4, -1.6, 2.2, 5.4]) cabinet(-21.2, z, 1.4, 0.52, 1.9, PI / 2, std(0x48565c, 0.55, 0.4), { doorMat: M.metalDark });
  table(-13.4, 5.5, 2.2, 0.95, 0.84, 0, M.woodMid);
  box(0.36, 0.04, 0.28, M.paper, -13.9, 0.9, 5.5, { ry: 0.15 });
  cyl(0.08, 0.1, 0.22, 8, M.porcelain, -12.7, 0.97, 5.6); glow(0xffd08a, -12.7, 1.15, 5.6, 1.5, 0.35);
  A.file('polaris_log2', 'CREW QUARTERS', 'RESEARCH LOG · CREW', 'T. KOVAC', -13.9, 0.95, 5.5, 'Nobody on the roster remembers being hired. We all woke up in the same bunk room with the same uniform and a key card with our name on it.');
  box(0.9, 0.8, 0.6, std(0x3f4a50, 0.6, 0.35), -12.1, 0.4, -5.8, { block: true }); colliderRect(-12.1, -5.8, 0.95, 0.65, 0);
  A.supply('medkit', -12.1, 0.94, -5.8);
  decal(T.makeWindowTexture(603), -14.0, 2.3, -6.82, 2.0, 1.4, PI, { basic: true, opacity: 0.85 });
  decal(T.makeScrawlTexture('WHO HIRED US?', { seed: 604, color: '#5c0f0c', size: 108 }), -15.4, 2.45, 6.82, 3.8, 1.5, 0, { emissive: 0.04 });

  // reactor (east) ---------------------------------------------------------------------
  cyl(1.5, 1.5, 0.28, 18, std(0x3a444b, 0.6, 0.6), 16.0, 0.14, 0.0);
  for (let i = 0; i < 5; i++) torus(1.36, 0.07, M.metalDark, 16.0, 0.55 + i * 0.62, 0.0, { rx: PI / 2, ts: 20 });
  cyl(0.84, 0.84, 3.15, 16, new THREE.MeshStandardMaterial({ color: 0x3b7f86, roughness: 0.3, metalness: 0.4, emissive: 0x2c9aa4, emissiveIntensity: 1.3 }), 16.0, 1.6, 0.0);
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * PI * 2, x = 16.0 + Math.cos(a) * 1.22, z = Math.sin(a) * 1.22;
    box(0.12, 3.2, 0.12, M.metalGray, x, 1.6, z);
  }
  glow(0x62e6de, 16.0, 1.6, 0.0, 6.2, 0.42);
  colliderRect(16.0, 0.0, 3.05, 3.05, 0);
  // control console along the north wall
  box(4.2, 0.92, 0.85, std(0x4f5b61, 0.5, 0.5), 16.4, 0.46, -6.25, { block: true });
  box(4.35, 0.08, 0.95, M.metalDark, 16.4, 0.96, -6.25);
  colliderRect(16.4, -6.25, 4.4, 1.0, 0);
  for (let i = 0; i < 5; i++) {
    const bx = 14.6 + i * 0.9;
    box(0.66, 0.36, 0.06, std(0x11191b, 0.3, 0.2), bx, 1.35, -6.66, { rx: -0.28 });
    box(0.5, 0.24, 0.02, new THREE.MeshStandardMaterial({ color: 0x27626a, emissive: [0x4fd8cc, 0xd9c25e, 0x4fd8cc, 0x6fdc86, 0xd96f5e][i], emissiveIntensity: 1.2, roughness: 0.3 }), bx, 1.35, -6.61, { rx: -0.28 });
  }
  box(0.36, 0.04, 0.28, M.paper, 17.8, 1.02, -6.25, { ry: -0.15 });
  A.file('polaris_log3', 'REACTOR ROOM', 'RESEARCH LOG · REACTOR', 'M. HALE', 17.8, 1.06, -6.25, 'The reactor has run for eleven years without fuel. The engineers sealed the door after noticing the core was not consuming anything — it was listening.');
  decal(T.makeScrawlTexture('IT IS STILL RUNNING', { seed: 605, color: '#5c0f0c', size: 96 }), 21.82, 2.45, 1.0, 4.4, 1.6, -PI / 2, { emissive: 0.04 });
  decal(T.makeSignTexture('REACTOR CORE', 'DANGER · NO ENTRY', { seed: 606, bg: '#5a1b16', fg: '#f0d6a2', accent: '#201211' }), 16.0, 2.7, -6.82, 2.4, 0.8, 0, { emissive: 0.12 });

  // greenhouse (south) --------------------------------------------------------------------
  for (const z of [10.2, 13.4, 16.4]) for (const x of [-5.0, 5.0]) {
    box(3.2, 0.5, 0.9, std(0x5c5847, 0.92), x, 0.3, z, { block: true });
    box(3.1, 0.12, 0.8, std(0x332a1f, 0.95), x, 0.6, z);
    colliderRect(x, z, 3.2, 0.95, 0);
    for (let k = 0; k < 5; k++) {
      const px = x - 1.2 + k * 0.6;
      if ((k + Math.round(z)) % 3 === 0) {
        cyl(0.025, 0.035, 0.55, 5, M.foliage, px, 0.9, z);
        for (let j = 0; j < 4; j++) sphere(0.15 + (k % 2) * 0.05, std([0x35553a, 0x4c6b3a, 0x6c7c42][(k + j) % 3], 0.95), px + Math.cos(j * 1.6) * 0.1, 1.05 + j * 0.14, z + Math.sin(j * 1.6) * 0.12);
      } else {
        cone(0.13, 0.42, 5, M.foliage, px, 0.8, z);
      }
    }
  }
  // potting bench with file
  table(7.6, 9.2, 2.2, 0.95, 0.88, 0, M.woodMid);
  box(0.36, 0.04, 0.28, M.paper, 7.7, 0.93, 9.2, { ry: 0.15 });
  cyl(0.13, 0.16, 0.24, 9, M.metalRust, 6.9, 1.0, 9.0);
  A.file('polaris_log4', 'GREENHOUSE', 'RESEARCH LOG · GREENHOUSE', 'S. VOSS', 7.7, 0.97, 9.2, 'We planted tomatoes in the thawed soil. They grew in three days. When we cut one open, it had teeth.');
  A.supply('medkit', 6.9, 1.2, 9.0);
  decal(T.makeScrawlTexture('IT GROWS IN THE DARK', { seed: 607, color: '#5c0f0c', size: 96 }), 0, 2.55, 17.82, 4.6, 1.6, PI, { emissive: 0.04 });

  // hub -----------------------------------------------------------------------------------
  // central hologram projector
  cyl(0.55, 0.68, 0.12, 14, M.metalDark, 0, 0.06, 0);
  cyl(0.12, 0.2, 0.85, 10, M.metalGray, 0, 0.48, 0);
  cyl(0.34, 0.42, 0.1, 14, M.metalDark, 0, 0.94, 0);
  glow(0x67d9e6, 0, 1.35, 0, 3.2, 0.38);
  const holo = torus(0.48, 0.025, new THREE.MeshBasicMaterial({ color: 0x7be6ee, transparent: true, opacity: 0.7, fog: false }), 0, 1.35, 0, { rx: PI / 2, ts: 24 });
  const holo2 = torus(0.34, 0.02, new THREE.MeshBasicMaterial({ color: 0x7be6ee, transparent: true, opacity: 0.55, fog: false }), 0, 1.35, 0, { rx: 0.5, ts: 20 });
  c.dynamic.push((t) => { holo.rotation.z = t * 0.7; holo2.rotation.y = t * 0.9; holo2.position.y = 1.35 + Math.sin(t * 1.4) * 0.07; });
  colliderRect(0, 0, 1.2, 1.2, 0);
  // radio console by the north-west of the hub
  box(2.4, 0.9, 0.82, M.woodDark, -6.2, 0.45, -6.35, { block: true });
  box(2.52, 0.07, 0.94, M.woodMid, -6.2, 0.94, -6.35);
  colliderRect(-6.2, -6.35, 2.55, 0.98, 0);
  box(0.6, 0.36, 0.38, std(0x2d3332, 0.5, 0.5), -6.0, 1.2, -6.35, { ry: 0.06 });
  box(0.25, 0.19, 0.04, std(0x111514, 0.4, 0.3), -6.16, 1.23, -6.55);
  cyl(0.012, 0.012, 0.8, 5, M.metalGray, -5.72, 1.78, -6.28);
  glow(0x6fe0d6, -6.16, 1.25, -6.56, 0.5, 0.55);
  A.radio(-6.0, 1.2, -6.35);
  // hub crates
  crate(-8.6, 4.6, 0.9, 0.68, 0.9, 0.12, M.metalGray, { slat: false, trim: M.metalDark });
  A.supply('ammo', 8.2, 0.72, 4.6);
  crate(8.2, 4.6, 0.9, 0.6, 0.9, -0.1, M.metalGray, { slat: false, trim: M.metalDark });
  decal(T.makeSignTexture('POLARIS OUTPOST 7', 'ARCTIC RESEARCH STATION · 68°N', { seed: 608, bg: '#1c2c31', fg: '#bfe0e2', accent: '#3f7f88' }), 0, 2.85, 6.82, 3.4, 1.0, 0, { emissive: 0.14 });
  decal(T.makeBloodTexture(609), 2.6, 0.03, -3.2, 2.2, 1.8, 0.5, { rx: -PI / 2, emissive: 0 });

  // lights ----------------------------------------------------------------------------------
  pLight('hub', 0xbfe4ea, 19, 15, 1.75, 0, 2.95, 0);
  pLight('lab', 0xd6ecf2, 20, 15, 1.75, 0, 2.9, -12.4);
  pLight('reactor', 0x5fe0da, 23, 15, 1.7, 16.0, 2.6, 0.4); flicker(c.lights.reactor, 'pulse');
  pLight('quarters', 0xffc07a, 12, 13, 1.8, -16.0, 2.75, 0.0);
  pLight('green', 0x7fd28a, 17, 15, 1.75, 0, 2.9, 12.4); flicker(c.lights.green, 'flicker');
  pLight('labDoor', 0x8fc6d6, 8, 9, 1.9, -7.6, 2.6, -8.4);

  // spawn points -----------------------------------------------------------------------------
  for (const p of [[-6.0, -10.5], [5.0, -14.8], [-3.4, -15.5], [6.0, -9.6], [-16.0, -4.0], [-16.0, 2.6], [-13.0, 0.0], [12.8, 4.0], [19.6, 4.4], [13.0, -4.4], [-5.4, 11.0], [5.4, 14.8], [0, 10.4], [-6.8, 0.0], [6.8, 0.0]]) A.spawn(p[0], p[1]);
  A.player(0, 5.2, 0);
}

// ===========================================================================
// 08 · THE ORPHEUS THEATRE
// ===========================================================================
function buildTheatre(c) {
  const { wall, wallGaps, floor, ceil, perimeter, pillar, box, cyl, sphere, torus, decal, glow, pLight, flicker, table, cabinet, shelfUnit, crate, barrel, pew, M, std, tex: T, anchorsApi: A, colliderRect, addColliderAABB } = c;
  const PI = Math.PI;

  // surfaces ------------------------------------------------------------------
  floor('base', -22, 22, -18, 18); ceil('base', -22, 22, -18, 18);
  floor('lobby', -22, 22, 8, 18, 0.014); ceil('gold', -22, 22, 8, 18, 3.586);
  floor('auditorium', -14, 14, -8, 8, 0.014); ceil('red', -14, 14, -8, 8, 3.586);
  floor('stage', -14, 14, -16, -8, 0.026); ceil('base', -14, 14, -16, -8, 3.586);
  floor('wing', -22, -14, -14, -3, 0.014); ceil('base', -22, -14, -14, -3, 3.586);
  floor('wing', 14, 22, -14, -3, 0.014); ceil('base', 14, 22, -14, -3, 3.586);
  perimeter('lobby', { thick: 0.34 });

  // shell walls ---------------------------------------------------------------
  // lobby / auditorium divide
  wallGaps('x', 8, -22, 22, [[-12, -10], [10, 12]], 'lobby');
  // auditorium side walls + proscenium + backstage dividers
  wallGaps('z', -14, -16, 8, [[-13.2, -11.8], [-6.4, -5.0]], 'velvet');
  wallGaps('z', 14, -16, 8, [[-13.2, -11.8], [-6.4, -5.0]], 'velvet');
  wallGaps('x', -8, -14, 14, [[-10, 10]], 'velvet', { thick: 0.34 });
  // stage back wall
  wall(-14, -16, 14, -16, 'velvet');
  // backstage outer walls
  wall(-22, -14, -14, -14, 'back'); wall(-22, -3, -14, -3, 'back');
  wall(14, -14, 22, -14, 'back'); wall(14, -3, 22, -3, 'back');
  // gilded proscenium columns
  for (const sx of [-1, 1]) {
    pillar(sx * 10.25, -8, 0.6, 0.6, 'velvet');
    box(0.8, 0.24, 0.8, M.gold, sx * 10.25, 0.12, -8);
    box(0.8, 0.24, 0.8, M.gold, sx * 10.25, 3.48, -8);
    box(0.5, 2.4, 0.12, std(0x6b1e1e, 0.95), sx * 9.4, 1.7, -7.72);
  }
  box(20, 0.36, 0.5, M.gold, 0, 2.85, -8);

  // lobby ---------------------------------------------------------------------
  // red carpet runner
  box(4.2, 0.02, 9.2, std(0x5a1a1a, 0.96), 0, 0.026, 13.4);
  box(18, 0.02, 1.4, std(0x5a1a1a, 0.96), 0, 0.026, 11.6);
  // box office along east wall
  box(1.0, 1.1, 4.2, M.woodDark, 20.65, 0.55, 13.0, { block: true });
  box(1.15, 0.09, 4.5, M.woodMid, 20.6, 1.14, 13.0);
  for (let i = 0; i < 4; i++) box(0.06, 0.9, 0.08, M.gold, 19.9, 0.62, 11.2 + i * 1.15);
  colliderRect(20.65, 13.0, 1.15, 4.5, 0);
  // radio on the box office counter
  box(0.6, 0.36, 0.42, std(0x2d3332, 0.5, 0.5), 20.3, 1.37, 12.3, { ry: -0.15 });
  box(0.25, 0.19, 0.04, std(0x111514, 0.4, 0.3), 20.12, 1.4, 12.15, { ry: -0.15 });
  cyl(0.012, 0.012, 0.85, 5, M.metalGray, 20.55, 1.96, 12.45);
  glow(0x6fe0d6, 20.1, 1.42, 12.14, 0.55, 0.55);
  A.radio(20.3, 1.37, 12.3);
  box(0.4, 0.04, 3.0, std(0xe2d8bf, 0.9), 20.4, 1.2, 14.4, { ry: 0.02 });
  aryTicketTrays: for (let i = 0; i < 3; i++) box(0.3, 0.06, 0.22, M.card, 20.3, 1.24, 14.1 + i * 0.34, { ry: 0.08 * i });
  // box office grille / sign
  decal(T.makeSignTexture('BOX OFFICE', 'TICKETS · WILL CALL', { seed: 701, bg: '#2a1e12', fg: '#e2c07a', accent: '#8a6a34' }), 21.82, 2.55, 13.0, 3.4, 0.95, -PI / 2, { emissive: 0.14 });
  // lobby ledger on a velvet bench table
  table(-13.6, 12.6, 1.7, 0.95, 0.66, 0.1, M.woodDark);
  box(0.36, 0.04, 0.28, M.paper, -13.7, 0.71, 12.6, { ry: 0.25 });
  box(0.3, 0.05, 0.22, std(0x6b1e1e, 0.9), -13.2, 0.73, 12.85, { ry: -0.2 });
  A.file('theatre_book1', 'LOBBY', 'PROMPT BOOK 01', 'THE STAGE MANAGER', -13.7, 0.75, 12.6, 'The final production was scheduled for eleven performances. The prompt book has twelve closing-night pages, all dated the same evening.');
  // lobby seating + stanchions
  for (const x of [-18.2, -9.2]) {
    box(2.6, 0.45, 0.9, std(0x5a1b1b, 0.96), x, 0.32, 16.9, { block: true });
    box(2.6, 0.7, 0.24, std(0x5a1b1b, 0.96), x, 0.78, 17.25);
    for (const sx of [-1, 1]) box(0.22, 0.6, 0.9, std(0x5a1b1b, 0.96), x + sx * 1.2, 0.5, 16.9);
    colliderRect(x, 16.9, 2.7, 0.98, 0);
  }
  for (const x of [-8.4, -4.2, 4.2, 8.4]) {
    cyl(0.04, 0.05, 0.95, 7, M.brass, x, 0.48, 10.2);
    sphere(0.075, M.brass, x, 0.99, 10.2);
    box(2.4, 0.05, 0.05, std(0x5a1a1a, 0.95), x + 2.4, 0.88, 10.2);
  }
  // lobby chandelier
  cyl(0.04, 0.04, 1.0, 6, M.metalDark, -4.0, 3.15, 13.4);
  torus(1.25, 0.055, M.gold, -4.0, 2.6, 13.4, { rx: PI / 2, ts: 22 });
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * PI * 2;
    sphere(0.075, new THREE.MeshBasicMaterial({ color: 0xffd98a, fog: false }), -4.0 + Math.cos(a) * 1.25, 2.63, 13.4 + Math.sin(a) * 1.25);
    glow(0xffc57a, -4.0 + Math.cos(a) * 1.1, 2.6, 13.4 + Math.sin(a) * 1.1, 0.5, 0.34);
  }
  glow(0xffc57a, -4.0, 2.6, 13.4, 5.8, 0.28);
  crate(19.0, 17.1, 0.85, 0.62, 0.85, 0.15, M.woodMid);
  A.supply('medkit', 19.0, 0.74, 17.1);
  decal(T.makeSignTexture('THE ORPHEUS', 'EST. 1911 · FINAL SEASON', { seed: 702, bg: '#2a1814', fg: '#e0b56a', accent: '#8a6a34' }), -2.0, 2.75, 8.17, 5.4, 1.35, 0, { emissive: 0.15 });
  decal(T.makeScrawlTexture('EVERY SEAT IS TAKEN', { seed: 703, color: '#5c0f0c', size: 98 }), -16.0, 2.55, 17.82, 4.6, 1.7, PI, { emissive: 0.04 });
  decal(T.makeWindowTexture(704), 18.8, 2.3, 17.84, 2.1, 2.4, PI, { basic: true, opacity: 0.82 });

  // auditorium ----------------------------------------------------------------
  for (const z of [5.4, 2.8, 0.2, -2.4, -5.0]) {
    pew(-6.5, z, 6.4, 0, M.woodMid);
    pew(6.5, z, 6.4, 0, M.woodMid);
    // aisle floor lights
    for (const x of [-11.9, 11.9]) glow(0xff5a3c, x, 0.42, z, 0.9, 0.5);
  }
  // wall sconces
  for (const x of [-13.8, 13.8]) for (const z of [4.5, 0, -4.5]) {
    box(0.1, 0.34, 0.22, std(0x8a6a34, 0.6, 0.5), x, 2.3, z);
    glow(0xff8a52, x + Math.sign(-x) * 0.2, 2.34, z, 1.8, 0.45);
  }
  decal(T.makeScrawlTexture('SIT. WATCH. STAY.', { seed: 705, color: '#5c0f0c', size: 120 }), -13.82, 2.55, 1.8, 4.4, 1.8, PI / 2, { emissive: 0.04 });
  decal(T.makeBloodTexture(706), 0, 0.03, 4.4, 3.0, 2.4, 0.3, { rx: -PI / 2, emissive: 0 });
  // chandelier dead center of auditorium
  cyl(0.05, 0.05, 1.2, 6, M.metalDark, 0, 3.0, -1.0);
  torus(1.45, 0.05, M.metalRust, 0, 2.4, -1.0, { rx: PI / 2, ts: 22 });

  // stage ---------------------------------------------------------------------
  // heavy side curtains
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 5; i++) {
      box(0.42, 3.4, 0.5, std(0x551717, 0.96), sx * (13.4 - i * 0.2), 1.72, -8.35 - i * 0.28, { ry: sx * 0.18 });
    }
  }
  // backdrop + scrawls
  box(22, 3.2, 0.16, std(0x30201f, 0.95), 0, 1.85, -15.75);
  decal(T.makeScrawlTexture('THE FINAL ACT IS YOURS', { seed: 707, color: '#6a1210', size: 88 }), 0, 2.25, -15.64, 9.5, 2.6, 0, { emissive: 0.05 });
  decal(T.makeStainedGlassTexture(708), 0, 2.1, -15.66, 2.4, 3.0, 0, { basic: true, opacity: 0.75 });
  // prop altar table with candles
  table(0, -14.2, 3.6, 1.05, 0.9, 0, M.woodDark);
  for (const dx of [-1.45, -0.95, 0.95, 1.45]) {
    cyl(0.04, 0.055, 0.34, 7, M.candle, dx, 1.07, -14.3);
    sphere(0.032, new THREE.MeshBasicMaterial({ color: 0xffc76a, fog: false }), dx, 1.27, -14.3, { sy: 1.9 });
    glow(0xffb35c, dx, 1.28, -14.3, 0.7, 0.5);
  }
  box(0.42, 0.05, 0.32, M.paper, 0.15, 0.95, -14.2, { ry: 0.15 });
  A.file('theatre_book2', 'STAGE', 'PROMPT BOOK 02', 'THE LEAD ACTOR', 0.15, 0.99, -14.2, 'The script ends with a stage direction underlined three times: "The understudy steps out of the wings. Do not look at the understudy."');
  // trapdoor on stage floor
  box(2.0, 0.04, 1.7, M.woodDark, -5.6, 0.05, -12.0, { ry: 0.04 });
  torus(0.14, 0.025, M.metalDark, -5.0, 0.09, -12.0, { rx: PI / 2 });
  // standing mirror + pedestal
  box(0.95, 2.2, 0.14, M.woodDark, 7.6, 1.12, -15.3);
  box(0.76, 1.85, 0.04, M.mirror, 7.6, 1.15, -15.21);
  cyl(0.26, 0.38, 1.05, 10, std(0x8d887a, 0.85), -8.2, 0.52, -14.6);
  sphere(0.24, std(0x8d887a, 0.85), -8.2, 1.28, -14.6);
  colliderRect(-8.2, -14.6, 0.75, 0.75, 0);
  // stacked old set pieces
  for (const [x, z, w, h] of [[-12.2, -10.2, 1.5, 1.1], [11.9, -10.4, 1.2, 1.7], [2.8, -15.0, 1.0, 0.7]]) {
    box(w, h, 0.7, M.woodMid, x, h / 2, z, { ry: 0.15 }); colliderRect(x, z, w, 0.74, 0.15);
  }

  // left wing: costume room ----------------------------------------------------------
  for (const z of [-12.4, -9.4, -6.6]) {
    box(0.25, 2.3, 2.2, M.woodDark, -21.45, 1.15, z, { block: true });
    for (let i = 0; i < 4; i++) box(0.5, 1.25 + (i % 2) * 0.3, 0.34, std([0x4d1d22, 0x27343f, 0x5b4a2c, 0x2f3a2a][i], 0.95), -21.1, 1.65 - (i % 2) * 0.16, z - 0.72 + i * 0.48, { ry: 0.06 * i });
  }
  table(-17.4, -10.8, 2.6, 0.8, 0.86, PI / 2, M.woodDark);
  box(0.8, 0.06, 0.56, std(0x887b65, 0.6, 0.5), -17.4, 0.9, -10.8);
  box(0.46, 0.04, 0.3, M.paper, -17.4, 0.95, -10.9, { ry: 0.12 });
  A.file('theatre_book3', 'COSTUME ROOM', 'PROMPT BOOK 03', 'THE UNDERSTUDY', -17.4, 0.99, -10.9, 'A costume list is tucked into the book. Every costume is sized for the same actor. The actor\'s name has been scraped away and rewritten identically on every page.');
  // lit vanity mirror
  box(0.9, 1.6, 0.16, M.woodDark, -21.55, 1.65, -4.4);
  box(0.72, 1.3, 0.04, M.mirror, -21.45, 1.68, -4.4);
  for (let i = 0; i < 5; i++) { sphere(0.05, new THREE.MeshBasicMaterial({ color: 0xffe0a2, fog: false }), -21.38, 2.36, -5.02 + i * 0.31); glow(0xffcf8a, -21.3, 2.36, -5.02 + i * 0.31, 0.5, 0.4); }
  crate(-15.4, -12.9, 0.85, 0.62, 0.85, 0.1, M.woodMid); A.supply('ammo', -15.4, 0.74, -12.9);
  decal(T.makeScrawlTexture('SHE IS WAITING IN THE WINGS', { seed: 709, color: '#5c0f0c', size: 78 }), -21.82, 2.5, -13.0, 4.2, 1.7, PI / 2, { emissive: 0.04 });

  // right wing: prop store ------------------------------------------------------------
  for (const z of [-12.4, -9.0]) {
    shelfUnit(21.35, z, 2.4, 0.55, 2.35, -PI / 2, M.woodDark, { levels: 4 });
  }
  // two dress mannequins
  for (const [x, z, ry] of [[16.6, -12.0, 0.4], [19.0, -11.2, -0.6]]) {
    cyl(0.09, 0.34, 1.25, 10, std(0x9d9786, 0.85), x, 0.95, z);
    cyl(0.07, 0.1, 0.42, 8, std(0x9d9786, 0.85), x, 0.22, z);
    sphere(0.14, std(0x9d9786, 0.85), x, 1.72, z);
    box(0.42, 0.72, 0.28, std(0x3a1e22, 0.95), x, 1.22, z, { ry });
    colliderRect(x, z, 0.6, 0.6, 0);
  }
  crate(16.2, -7.4, 1.0, 0.72, 0.85, 0.12, M.woodMid);
  box(0.55, 0.05, 0.4, M.paper, 16.2, 0.76, -7.4, { ry: 0.2 });
  A.file('theatre_book4', 'PROP STORE', 'PROMPT BOOK 04', 'THE PROP MASTER', 16.2, 0.8, -7.4, 'The prop inventory lists one noose, one dagger, and one crown. Each prop is marked "RETURNED AFTER EVERY PERFORMANCE — BY SOMEONE."');
  A.supply('medkit', 20.2, 0.72, -5.0);
  crate(20.2, -5.2, 0.8, 0.58, 0.8, -0.12, M.woodMid);
  box(1.8, 0.9, 0.9, M.woodDark, 18.0, 0.45, -4.2, { ry: 0.06, block: true }); colliderRect(18.0, -4.2, 1.86, 0.96, 0.06);
  decal(T.makeScrawlTexture('BREAK A LEG', { seed: 710, color: '#5c0f0c', size: 160 }), 21.82, 2.45, -6.6, 3.4, 1.6, -PI / 2, { emissive: 0.04 });

  // lights -----------------------------------------------------------------------------
  pLight('lobby', 0xffc684, 23, 17, 1.72, -2.0, 2.9, 13.0);
  pLight('boxoffice', 0xffb464, 11, 11, 1.8, 18.6, 2.6, 12.6);
  pLight('audience', 0xc94a3c, 15, 16, 1.75, 0, 2.9, 1.0); flicker(c.lights.audience, 'pulse');
  pLight('stage', 0xffe0b0, 22, 17, 1.75, 0, 3.0, -12.0);
  pLight('foot', 0xff9c58, 12, 12, 1.8, 0, 1.1, -8.4);
  pLight('costume', 0xffb06a, 11, 11, 1.8, -18.2, 2.75, -9.2);
  pLight('props', 0xa7c8b4, 10, 11, 1.8, 18.2, 2.75, -8.4); flicker(c.lights.props, 'flicker');

  // spawn points --------------------------------------------------------------------------
  for (const p of [[-11.0, 5.4], [11.0, 5.4], [0, 2.8], [-11.0, 0.2], [11.0, 0.2], [0, -2.4], [-11.0, -5.0], [11.0, -5.0], [-4.5, -11.6], [4.5, -11.6], [-18.0, -9.0], [18.0, -8.0], [-15.0, 12.0], [15.5, 15.0], [-5.0, 11.4], [6.4, -13.4]]) A.spawn(p[0], p[1]);
  A.player(0, 16.4, 0);
}

// ===========================================================================
// 09 · BLACKPINE GRAIN MILL
// ===========================================================================
function buildMill(c) {
  const { wall, wallGaps, floor, ceil, perimeter, pillar, box, cyl, sphere, cone, torus, decal, glow, pLight, flicker, table, cabinet, shelfUnit, crate, barrel, M, std, tex: T, anchorsApi: A, colliderRect, addColliderAABB } = c;
  const PI = Math.PI;

  // surfaces ------------------------------------------------------------------
  floor('base', -22, 22, -18, 18); ceil('base', -22, 22, -18, 18);
  floor('warehouse', -8, 8, -2, 17, 0.014); ceil('base', -8, 8, -2, 17, 3.586);
  floor('silo', -22, 8, -16, -2, 0.014); ceil('base', -22, 8, -16, -2, 3.586);
  floor('base', -22, -8, 4, 17, 0.014); ceil('base', -22, -8, 4, 17, 3.586);
  floor('office', 8, 22, 7, 17, 0.014); ceil('office', 8, 22, 7, 17, 3.586);
  floor('hall', 8, 22, -16, 7, 0.014); ceil('base', 8, 22, -16, 7, 3.586);
  perimeter('metal', { thick: 0.34 });

  // partition walls with doorways ------------------------------------------------
  wallGaps('x', -2, -22, 8, [[-2, 0]], 'metal');
  wall(-8, -2, -8, 4, 'metal');
  wallGaps('z', -8, 4, 17, [[9.0, 10.6]], 'metal');
  wallGaps('z', 8, -16, 17, [[1.0, 2.6], [9.5, 11.1]], 'metal');
  wallGaps('x', 7, 8, 22, [[14.0, 15.6]], 'metal');
  wall(-22, 4, -8, 4, 'metal');
  // structural I-beams in the warehouse
  for (const [x, z] of [[-7.4, 3.0], [7.4, 3.0], [-7.4, -1.4], [7.4, -1.4], [-7.4, 16.4], [7.4, 16.4]]) {
    pillar(x, z, 0.42, 0.42, 'metal');
    box(0.6, 0.2, 0.6, M.metalDark, x, 0.1, z);
    box(0.6, 0.2, 0.6, M.metalDark, x, 3.48, z);
  }

  // silo room --------------------------------------------------------------------
  const silos = [[-14.6, -9.6, 2.35], [-5.8, -11.4, 2.15]];
  for (const [x, z, r] of silos) {
    cyl(r, r, 3.25, 22, std(0x7a7b70, 0.72, 0.45), x, 1.63, z);
    for (const y of [0.5, 1.45, 2.4, 3.15]) torus(r + 0.03, 0.08, M.metalDark, x, y, z, { rx: PI / 2, ts: 26 });
    cone(r * 0.96, 0.9, 20, std(0x4c4d46, 0.85, 0.4), x, 0.3, z, { open: true });
    // dust chute rising to the ceiling
    cyl(0.22, 0.3, 0.4, 10, M.metalDark, x, 3.36, z);
    glow(0xd9bb7a, x, 2.9, z + r + 0.4, 2.4, 0.16);
    colliderRect(x, z, r * 2.05, r * 2.05, 0);
  }
  // catwalk / ladder between silos
  for (let i = 0; i < 6; i++) box(0.08, 0.06, 2.6, M.metalDark, -10.1, 0.5 + i * 0.45, -10.4);
  for (const dz of [-11.6, -9.2]) cyl(0.035, 0.035, 3.1, 6, M.metalDark, -10.1, 1.55, dz);
  // control desk + ledger
  table(-20.2, -13.0, 2.2, 0.95, 0.88, PI / 2, M.woodDark);
  box(0.36, 0.04, 0.28, M.paper, -20.2, 0.93, -13.4, { ry: 0.2 });
  box(0.5, 0.32, 0.34, std(0x2a3031, 0.5, 0.45), -20.2, 1.06, -12.3, { ry: 0.1 });
  glow(0x6fe0d6, -20.05, 1.1, -12.2, 0.5, 0.4);
  A.file('mill_ledger1', 'SILO ROOM', 'SHIPMENT LEDGER 01', 'FOREMAN G. ROSS', -20.2, 0.97, -13.4, 'Shipment after shipment of unlabelled grain leaves at midnight. The destination on every manifest is the same: BLACKWOOD STATE ASYLUM.');
  crate(-20.8, -8.6, 0.95, 0.72, 0.95, 0.1, M.woodMid); A.supply('ammo', -20.8, 0.84, -8.6);
  for (let i = 0; i < 4; i++) crate(-18.6 + (i % 2) * 0.85, -4.0 - Math.floor(i / 2) * 0.85, 0.8, 0.52 + (i % 3) * 0.1, 0.8, i * 0.14, M.canvas, { trim: M.rope });
  decal(T.makeScrawlTexture('THE GRAIN REMEMBERS', { seed: 801, color: '#5c0f0c', size: 108 }), -21.82, 2.6, -10.2, 5.2, 1.9, PI / 2, { emissive: 0.04 });
  decal(T.makeSignTexture('SILO 1 · 2', 'NO SMOKING · GRAIN DUST', { seed: 802, bg: '#3a3a28', fg: '#e2d5a2', accent: '#8a7a3a' }), -16.2, 2.75, -15.82, 3.2, 0.9, 0, { emissive: 0.12 });

  // grain hall / conveyor -----------------------------------------------------------
  // conveyor run along the east side
  box(0.86, 0.16, 18.4, M.metalDark, 20.2, 1.32, -6.6, { block: true });
  box(0.62, 0.04, 18.4, std(0x2a2620, 0.95), 20.2, 1.42, -6.6);
  for (const z of [-15.0, -11.0, -7.0, -3.0, 1.0]) {
    box(0.1, 1.3, 0.1, M.metalGray, 19.85, 0.65, z);
    box(0.1, 1.3, 0.1, M.metalGray, 20.55, 0.65, z);
    torus(0.16, 0.04, M.metalGray, 20.2, 1.42, z, { rz: PI / 2 });
  }
  colliderRect(20.2, -6.6, 0.95, 18.4, 0);
  for (const z of [-13.4, -11.2, -5.0, -1.6, 2.4]) {
    box(0.5, 0.34, 0.72, M.canvas, 20.2, 1.62, z, { ry: 0.1 });
  }
  // overhead pipes and chutes
  for (const z of [-11.0, -5.5, 0.5]) {
    cyl(0.16, 0.16, 14, 8, M.metalGray, 14.2, 3.15, z, { rz: PI / 2 });
    box(0.7, 0.3, 0.7, M.metalDark, 14.2, 3.0, z);
  }
  cyl(0.22, 0.34, 2.6, 10, std(0x6a6b60, 0.8, 0.4), 10.6, 2.3, -14.6);
  box(0.9, 0.5, 0.9, M.metalDark, 10.6, 0.35, -14.6, { block: true }); colliderRect(10.6, -14.6, 0.95, 0.95, 0);
  // sacks stacked in the corners
  for (let i = 0; i < 6; i++) crate(10.0 + (i % 3) * 0.86, 5.2 - Math.floor(i / 3) * 0.82, 0.8, 0.55 + (i % 2) * 0.1, 0.78, i * 0.1, M.canvas, { trim: M.rope });
  crate(12.4, -1.4, 0.95, 0.72, 0.95, 0.12, M.woodMid);
  box(0.4, 0.04, 0.3, M.paper, 12.4, 0.76, -1.4, { ry: 0.2 });
  A.file('mill_ledger2', 'GRAIN HALL', 'SHIPMENT LEDGER 02', 'MILLWRIGHT T. FENN', 12.4, 0.8, -1.4, 'The conveyor was switched off after the silo collapse. The log shows it has run continuously every night since, moving grain into a hopper that was welded shut.');
  A.supply('ammo', 10.2, 0.74, 5.2);
  decal(T.makeScrawlTexture('IT STILL TURNS', { seed: 803, color: '#5c0f0c', size: 128 }), 21.82, 2.6, 4.2, 3.8, 1.8, -PI / 2, { emissive: 0.04 });
  decal(T.makeSignTexture('GRAIN HALL', 'KEEP CLEAR OF CONVEYOR', { seed: 804, bg: '#2e332b', fg: '#d9d2a8', accent: '#7a7a3a' }), 15.0, 2.7, 6.83, 2.8, 0.85, PI, { emissive: 0.1 });

  // warehouse ------------------------------------------------------------------------
  // pallet stacks and crates
  for (const [x, z, n] of [[-5.8, 5.0, 3], [5.6, 6.2, 2], [4.6, 11.4, 2], [-4.8, 12.6, 2]]) {
    for (let i = 0; i < n; i++) crate(x + (i % 2) * 0.12, z + (i % 2) * 0.1, 1.0, 0.72, 1.0, i * 0.06, i % 2 ? M.woodMid : M.woodDark, { y: i * 0.74 });
    A.supply('medkit', x + 0.1, n * 0.74 + 0.04, z + 0.05);
  }
  // central floor scale + spilled grain
  box(2.6, 0.08, 2.2, std(0x3c3f3b, 0.8, 0.5), 0, 0.05, 6.0, { block: true }); colliderRect(0, 6.0, 2.6, 2.2, 0);
  box(0.7, 0.4, 0.5, M.metalRust, 0, 0.3, 6.0, { ry: 0.2 });
  for (let i = 0; i < 9; i++) {
    const a = i / 9 * PI * 2;
    cone(0.28 + (i % 3) * 0.08, 0.16, 7, std(0xb8a572, 0.95), Math.cos(a) * (1.0 + (i % 2) * 0.4), 0.09, 6.0 + Math.sin(a) * (0.8 + (i % 2) * 0.3));
  }
  box(0.6, 0.04, 0.42, M.paper, 0.5, 0.08, 4.6, { ry: 0.3 });
  decal(T.makeBloodTexture(805), -2.4, 0.03, 1.2, 2.6, 2.2, 0.6, { rx: -PI / 2, emissive: 0 });
  decal(T.makeSignTexture('BLACKPINE GRAIN', 'RECEIVING · SHIPPING · STORAGE', { seed: 806, bg: '#2a2d26', fg: '#d9d0a4', accent: '#7a6a34' }), 0, 2.78, 16.82, 4.2, 1.1, PI, { emissive: 0.2 });
  decal(T.makeScrawlTexture('COUNT THE SACKS', { seed: 807, color: '#5c0f0c', size: 110 }), -7.84, 2.55, 8.4, 3.8, 1.7, PI / 2, { emissive: 0.04 });

  // loading dock ---------------------------------------------------------------------
  // dock edge markings + loading door on the west/south wall
  box(0.5, 0.02, 12.0, std(0x6a5c2e, 0.95), -8.8, 0.035, 10.4);
  decal(T.makeSignTexture('LOADING DOCK', 'BAY 02', { seed: 808, bg: '#2a2f2d', fg: '#d9d6c0', accent: '#6a7a3a' }), -21.82, 2.75, 12.5, 3.4, 1.0, PI / 2, { emissive: 0.15 });
  // big shutter door panel
  box(0.16, 3.0, 4.6, std(0x565d59, 0.7, 0.5), -21.75, 1.55, 8.0);
  for (let i = 0; i < 8; i++) box(0.05, 0.08, 4.6, M.metalDark, -21.66, 0.3 + i * 0.36, 8.0);
  // freight pallets + crates + drums
  for (const [x, z, w] of [[-18.6, 6.6, 1.2], [-16.6, 6.5, 1.0], [-12.2, 6.4, 1.2]]) crate(x, z, w, 0.8, w, 0.12, M.woodMid);
  crate(-18.6, 6.6, 0.9, 0.6, 0.9, 0.05, M.woodDark, { y: 0.8 });
  box(0.42, 0.04, 0.3, M.paper, -13.0, 0.86, 14.4, { ry: 0.2 });
  crate(-13.0, 14.4, 1.0, 0.78, 0.95, 0.08, M.woodMid);
  A.file('mill_ledger3', 'LOADING DOCK', 'SHIPMENT LEDGER 03', 'DOCKHAND E. VOSS', -13.0, 0.86, 14.4, 'The dock log records forty crates loaded onto a truck that never had a driver. The weight on the axle was exactly the weight of the crates, plus one man.');
  A.supply('medkit', -16.6, 0.94, 6.5);
  for (const [x, z] of [[-10.4, 15.4], [-11.3, 15.2], [-10.8, 14.4], [-20.4, 14.6], [-20.2, 15.5]]) barrel(x, z, { mat: M.metalRust, h: 0.9 });
  decal(T.makeScrawlTexture('NO DRIVER', { seed: 809, color: '#5c0f0c', size: 150 }), -21.82, 2.5, 15.8, 3.2, 1.5, PI / 2, { emissive: 0.04 });

  // mill office -----------------------------------------------------------------------
  // desk with radio and ledger along the south wall
  box(3.2, 0.9, 1.0, M.woodDark, 16.2, 0.45, 16.15, { block: true });
  box(3.35, 0.08, 1.12, M.woodMid, 16.2, 0.94, 16.15);
  colliderRect(16.2, 16.15, 3.4, 1.15, 0);
  box(0.6, 0.36, 0.4, std(0x2d3332, 0.5, 0.5), 15.1, 1.18, 16.1, { ry: 0.06 });
  box(0.25, 0.19, 0.04, std(0x111514, 0.4, 0.3), 14.94, 1.21, 15.9);
  cyl(0.012, 0.012, 0.85, 5, M.metalGray, 15.4, 1.78, 16.2);
  glow(0x6fe0d6, 14.95, 1.23, 15.89, 0.55, 0.55);
  A.radio(15.1, 1.18, 16.1);
  box(0.38, 0.04, 0.28, M.paper, 17.4, 1.02, 16.1, { ry: 0.15 });
  A.file('mill_ledger4', 'MILL OFFICE', 'SHIPMENT LEDGER 04', 'OWNER A. BLACKPINE', 17.4, 1.06, 16.1, 'The final ledger balances the mill\'s books for the first time in thirty years. Every debt is marked paid in kind. The last line simply reads: ONE MILL, PAID IN FULL.');
  // desk lamp, telephone, chair
  cyl(0.05, 0.08, 0.24, 8, M.brass, 18.0, 1.12, 16.3);
  cyl(0.09, 0.13, 0.22, 8, std(0x2c3d34, 0.8), 18.0, 1.4, 16.3);
  glow(0xffd08a, 18.0, 1.42, 16.1, 1.6, 0.4);
  box(0.56, 0.8, 0.6, M.leather, 16.2, 0.52, 15.15, { ry: 0.1 }); colliderRect(16.2, 15.15, 0.62, 0.66, 0.1);
  shelfUnit(13.6, 7.45, 4.0, 0.55, 2.25, 0, M.woodDark, { levels: 4 });
  cabinet(21.3, 10.4, 1.6, 0.6, 1.6, -PI / 2, M.metalGray);
  cabinet(21.3, 12.4, 1.6, 0.6, 1.6, -PI / 2, M.metalGray);
  crate(9.3, 15.6, 0.85, 0.65, 0.85, 0.15, M.woodMid); A.supply('ammo', 9.3, 0.77, 15.6);
  decal(T.makeWindowTexture(810), 12.0, 2.2, 7.16, 2.0, 1.4, PI, { basic: true, opacity: 0.85 });
  decal(T.makeScrawlTexture('PAID IN FULL', { seed: 811, color: '#5c0f0c', size: 140 }), 19.4, 2.5, 7.16, 3.4, 1.5, PI, { emissive: 0.04 });
  decal(T.makePosterTexture({ title: 'BLACKPINE MILL', sub: 'SAFETY FIRST', body: ['No loose clothing near the conveyor.', 'Report all grain dust clouds.', 'Do not enter the silos alone.', 'The mill never stops.'], footer: 'MANAGEMENT', seed: 812, dark: true, accent: '#b09a54' }), 21.82, 2.4, 9.9, 1.7, 2.1, -PI / 2, { emissive: 0.05 });

  // lights ---------------------------------------------------------------------------
  pLight('warehouse', 0xffc684, 20, 17, 1.75, 0, 2.95, 7.6);
  pLight('whN', 0xffb86a, 13, 14, 1.8, 0, 2.95, 0.6); flicker(c.lights.whN, 'flicker');
  pLight('silo', 0xffb264, 18, 16, 1.75, -12.4, 2.95, -9.6);
  pLight('hall', 0xd3e3cc, 18, 16, 1.75, 15.0, 2.9, -7.0); flicker(c.lights.hall, 'buzz');
  pLight('dock', 0x8fb4da, 15, 16, 1.75, -15.0, 2.95, 11.0);
  pLight('office', 0xffc070, 15, 13, 1.8, 15.6, 2.75, 12.2);

  // spawn points ------------------------------------------------------------------------
  for (const p of [[-3.4, 9.2], [3.8, 2.6], [-3.0, -0.6], [4.6, 14.8], [-12.5, -6.6], [-16.6, -3.8], [0, -4.6], [-13.4, -12.6], [-15.0, 8.0], [-19.2, 11.4], [11.8, -9.6], [16.6, -3.8], [15.8, 2.6], [11.4, 9.0], [18.4, 12.6], [13.4, 14.4]]) A.spawn(p[0], p[1]);
  A.player(0, 15.2, 0);
}

// ===========================================================================
// 10 · HOLLOW CREEK MINE
// ===========================================================================
function buildMine(c) {
  const { wall, wallGaps, floor, ceil, perimeter, pillar, box, cyl, sphere, cone, torus, decal, glow, pLight, flicker, table, cabinet, shelfUnit, crate, barrel, car, rock, stars, moon, M, std, tex: T, anchorsApi: A, colliderRect, addColliderAABB, root } = c;
  const PI = Math.PI;

  // surfaces ------------------------------------------------------------------
  floor('ground', -22, 22, -18, 18);
  floor('ground', -22, 22, 8, 18, 0.014);
  floor('deep', -4, 4, -3, 8, 0.014); ceil('deep', -4, 4, -3, 8, 3.586);
  floor('dirt', -22, -4, -3, 3, 0.014); ceil('deep', -22, -4, -3, 3, 3.586);
  floor('dirt', 4, 22, -3, 3, 0.014); ceil('deep', 4, 22, -3, 3, 3.586);
  floor('deep', -10, 10, -16, -3, 0.014); ceil('deep', -10, 10, -16, -3, 3.586);
  stars(540, 907); moon(-11, 14, -28, 0xc9d8ee, 11);
  perimeter('rock', { thick: 0.36 });

  // yard / mine boundary with gated opening ----------------------------------------
  wallGaps('x', 8, -22, 22, [[-1.5, 1.5]], 'shed');
  // junction walls with openings to all three galleries
  wallGaps('z', -4, -3, 8, [[-1.0, 1.0]], 'timber');
  wallGaps('z', 4, -3, 8, [[-1.0, 1.0]], 'timber');
  // deep chamber
  wallGaps('x', -3, -10, 10, [[-1.2, 1.2]], 'timber');
  wall(-10, -16, -10, -3, 'rock'); wall(10, -16, 10, -3, 'rock');
  // galleries
  wall(-22, -3, -10, -3, 'timber'); wall(-22, 3, -4, 3, 'timber');
  wall(10, -3, 22, -3, 'timber'); wall(4, 3, 22, 3, 'timber');
  // timber support frames underground
  function frame(x, z, w = 7.4, ry = 0) {
    const cc = Math.cos(ry), ss = Math.sin(ry);
    for (const s of [-1, 1]) {
      box(0.3, 3.5, 0.3, M.woodDark, x + s * w / 2 * cc, 1.75, z - s * w / 2 * ss, { ry });
      box(0.52, 0.22, 0.52, M.woodMid, x + s * w / 2 * cc, 0.11, z - s * w / 2 * ss, { ry });
    }
    box(w + 0.7, 0.3, 0.34, M.woodMid, x, 3.32, z, { ry });
    box(0.3, 0.7, 0.24, M.woodDark, x - w * 0.32, 3.0, z, { ry, rz: 0 });
    box(0.3, 0.7, 0.24, M.woodDark, x + w * 0.32, 3.0, z, { ry, rz: 0 });
  }
  frame(-18, 0, 5.6, PI / 2); frame(-12.5, 0, 5.6, PI / 2); frame(-7.4, 0, 5.6, PI / 2);
  frame(7.4, 0, 5.6, PI / 2); frame(12.5, 0, 5.6, PI / 2); frame(18, 0, 5.6, PI / 2);
  frame(-4.4, -8.6, 6.2, PI / 2); frame(4.4, -8.6, 6.2, PI / 2); frame(0, -12.0, 9.4, 0);
  frame(-3.0, 2.0, 6.2, 0); frame(3.0, 5.0, 6.2, 0);

  // rail tracks ----------------------------------------------------------------------
  function rails(x0, z0, x1, z1) {
    const dx = x1 - x0, dz = z1 - z0, len = Math.hypot(dx, dz), ang = -Math.atan2(dz, dx), nx = -dz / len, nz = dx / len, mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;
    for (const s of [-0.42, 0.42]) box(len, 0.06, 0.07, M.metalGray, mx + nx * s, 0.05, mz + nz * s, { ry: ang });
    const n = Math.floor(len / 1.2);
    for (let i = 0; i <= n; i++) { const t = i / n; box(0.16, 0.06, 1.3, M.woodDark, x0 + dx * t, 0.035, z0 + dz * t, { ry: ang }); }
  }
  rails(-21.2, 0.2, -4, 0.2); rails(4, 0.2, 21.2, 0.2);
  rails(0, 8, 0, -2.6);
  function mineCart(x, z, ry = 0) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; root.add(g);
    box(1.0, 0.14, 1.55, M.metalRust, 0, 0.52, 0, { p: g, block: true });
    box(1.0, 0.1, 0.08, M.metalDark, 0, 0.86, -0.74, { p: g });
    box(1.0, 0.1, 0.08, M.metalDark, 0, 0.86, 0.74, { p: g });
    for (const sx of [-1, 1]) {
      box(0.08, 0.42, 1.55, M.metalRust, sx * 0.48, 0.73, 0, { p: g });
      for (const sz of [-0.48, 0.48]) cyl(0.16, 0.16, 0.1, 10, M.metalDark, sx * 0.52, 0.24, sz, { p: g, rz: PI / 2 });
    }
    // ore load
    for (let i = 0; i < 5; i++) sphere(0.2, std(0x4c4a42, 0.95), -0.3 + (i % 3) * 0.3, 0.82, -0.4 + Math.floor(i / 3) * 0.6, { p: g, sy: 0.7 });
    const cc = Math.cos(ry), ss = Math.sin(ry);
    addColliderAABB(x - 0.62 * Math.abs(cc) - 0.85 * Math.abs(ss), x + 0.62 * Math.abs(cc) + 0.85 * Math.abs(ss), z - 0.62 * Math.abs(ss) - 0.85 * Math.abs(cc), z + 0.62 * Math.abs(ss) + 0.85 * Math.abs(cc));
  }
  mineCart(-15.4, 0.2, PI / 2);
  mineCart(14.6, 0.2, PI / 2);
  mineCart(1.4, 4.4, 0);

  // yard ------------------------------------------------------------------------------
  car(-14.2, 13.2, 0.25, 0x6a5a32, { trunkOpen: true });
  car(-8.2, 15.0, 0.1, 0x3d4846);
  // crates, barrels, lamp posts
  crate(8.4, 9.8, 0.95, 0.7, 0.95, 0.1, M.woodMid); A.supply('ammo', 8.4, 0.82, 9.8);
  crate(9.2, 14.6, 0.85, 0.58, 0.85, -0.15, M.woodMid);
  for (const [x, z] of [[5.4, 15.4], [6.2, 15.6], [18.2, 15.2], [-19.2, 9.6], [-18.0, 16.6]]) barrel(x, z, { mat: M.metalRust, h: 0.9 });
  for (const [x, z] of [[-4.2, 11.4], [5.0, 11.6], [-12.0, 9.2], [12.6, 15.8]]) {
    cyl(0.06, 0.08, 3.1, 7, M.woodDark, x, 1.55, z);
    box(0.26, 0.34, 0.26, M.metalDark, x, 3.15, z);
    box(0.18, 0.24, 0.18, new THREE.MeshStandardMaterial({ color: 0xffd08a, emissive: 0xffb45c, emissiveIntensity: 1.5, roughness: 0.5 }), x, 3.15, z);
    glow(0xffbe6e, x, 3.15, z, 2.8, 0.42);
    colliderRect(x, z, 0.3, 0.3, 0);
  }
  for (const [x, z, s] of [[-20.6, 17.0, 1.0], [20.6, 16.8, 1.1], [20.4, 9.0, 0.9], [-20.8, 10.4, 0.8]]) rock(x, z, s, { mat: std(0x55544c, 0.95) });
  decal(T.makeSignTexture('HOLLOW CREEK MINE', 'SHAFT 3 · NO UNAUTHORISED ENTRY', { seed: 901, bg: '#2b271e', fg: '#e0d3a6', accent: '#8a6a34' }), 0, 2.75, 8.2, 6.4, 1.4, PI, { emissive: 0.2 });
  cyl(0.09, 0.11, 3.2, 8, M.woodDark, 4.2, 1.6, 8.4); cyl(0.09, 0.11, 3.2, 8, M.woodDark, -4.2, 1.6, 8.4);
  box(8.8, 0.24, 0.34, M.woodDark, 0, 3.15, 8.4); colliderRect(4.2, 8.4, 0.32, 0.32, 0); colliderRect(-4.2, 8.4, 0.32, 0.32, 0);

  // foreman's office (yard, north-east) --------------------------------------------------
  wall(10, 9, 21, 9, 'shed'); wall(10, 16, 21, 16, 'shed'); wall(21, 9, 21, 16, 'shed');
  wallGaps('z', 10, 9, 16, [[11.7, 13.1]], 'shed');
  floor('office', 10, 21, 9, 16, 0.016); ceil('office', 10, 21, 9, 16, 3.586);
  box(3.0, 0.9, 1.0, M.woodDark, 16.4, 0.45, 9.75, { block: true });
  box(3.15, 0.08, 1.12, M.woodMid, 16.4, 0.94, 9.75);
  colliderRect(16.4, 9.75, 3.2, 1.15, 0);
  box(0.6, 0.36, 0.4, std(0x2d3332, 0.5, 0.5), 15.3, 1.18, 9.75, { ry: 0.06 });
  box(0.25, 0.19, 0.04, std(0x111514, 0.4, 0.3), 15.14, 1.21, 9.55);
  cyl(0.012, 0.012, 0.85, 5, M.metalGray, 15.6, 1.78, 9.85);
  glow(0x6fe0d6, 15.15, 1.23, 9.54, 0.55, 0.55);
  A.radio(15.3, 1.18, 9.75);
  box(0.38, 0.04, 0.28, M.paper, 17.6, 1.02, 9.72, { ry: 0.15 });
  A.file('mine_ledger4', 'FOREMAN\'S OFFICE', 'SHIFT LEDGER 04', 'FOREMAN J. CALE', 17.6, 1.06, 9.72, 'The foreman\'s final entry is dated the day of the collapse. All nine miners were accounted for underground. The tenth name on the shift roster has been scratched out and rewritten every night since.');
  box(0.6, 0.85, 0.6, M.leather, 16.4, 0.48, 11.0, { ry: 0.15 }); colliderRect(16.4, 11.0, 0.65, 0.7, 0.15);
  shelfUnit(20.3, 12.4, 3.0, 0.55, 2.2, -PI / 2, M.woodDark, { levels: 4 });
  crate(11.2, 15.2, 0.85, 0.62, 0.85, 0.1, M.woodMid); A.supply('medkit', 11.2, 0.74, 15.2);
  decal(T.makeWindowTexture(911), 13.4, 2.2, 9.16, 1.9, 1.4, PI, { basic: true, opacity: 0.82 });
  decal(T.makeScrawlTexture('TEN MEN WENT DOWN', { seed: 912, color: '#5c0f0c', size: 96 }), 18.6, 2.5, 16.34, 4.0, 1.6, PI, { emissive: 0.04 });

  // west gallery ---------------------------------------------------------------------------
  table(-19.6, 1.9, 1.6, 0.8, 0.84, 0.1, M.woodDark);
  box(0.34, 0.04, 0.26, M.paper, -19.8, 0.9, 1.85, { ry: 0.2 });
  cyl(0.04, 0.05, 0.22, 7, M.candle, -18.95, 0.97, 1.7);
  sphere(0.03, new THREE.MeshBasicMaterial({ color: 0xffc76a, fog: false }), -18.95, 1.11, 1.7, { sy: 1.8 });
  glow(0xffb35c, -18.95, 1.12, 1.7, 0.7, 0.45);
  A.file('mine_ledger1', 'WEST GALLERY', 'SHIFT LEDGER 01', 'MINER T. OAK', -19.8, 0.94, 1.85, 'The west crew logged the same seam every shift for six years. On the last page the seam is gone, and the wall where it used to be is breathing.');
  crate(-12.8, 2.1, 0.8, 0.58, 0.8, 0.12, M.woodMid); A.supply('medkit', -12.8, 0.7, 2.1);
  for (const z of [-2.2, 2.2]) { box(0.3, 0.3, 0.3, std(0x4f4d45, 0.95), -9.2, 0.15, z); colliderRect(-9.2, z, 0.34, 0.34, 0); }
  box(2.4, 0.012, 1.4, M.water, -7.2, 0.028, -1.4, { ry: 0.2 });
  decal(T.makeScrawlTexture('IT KNOCKS BACK', { seed: 913, color: '#5c0f0c', size: 112 }), -6.6, 2.3, 2.84, 3.6, 1.5, PI, { emissive: 0.04 });

  // east gallery ----------------------------------------------------------------------------
  table(19.6, -1.8, 1.8, 0.8, 0.84, -0.1, M.woodDark);
  box(0.34, 0.04, 0.26, M.paper, 19.7, 0.9, -1.78, { ry: -0.18 });
  A.file('mine_ledger2', 'EAST GALLERY', 'SHIFT LEDGER 02', 'MINER R. DUNN', 19.7, 0.94, -1.78, 'The east crew hit a pocket of black water. Three men drank from it. After that, none of them cast a shadow in the lamplight.');
  crate(8.6, -2.0, 0.85, 0.6, 0.85, 0.15, M.woodMid); A.supply('ammo', 8.6, 0.72, -2.0);
  for (let i = 0; i < 5; i++) rock(16.6 + (i % 3) * 1.1, 1.4 + Math.floor(i / 3) * 1.2, 0.55 + (i % 2) * 0.15, { mat: std(0x504f47, 0.95), collide: i < 2 });
  box(2.0, 0.012, 1.6, M.water, 10.2, 0.028, 1.7, { ry: -0.15 });
  decal(T.makeScrawlTexture('THEY HAVE NO SHADOWS', { seed: 914, color: '#5c0f0c', size: 90 }), 9.2, 2.3, -2.84, 3.8, 1.5, 0, { emissive: 0.04 });
  // collapsed tunnel rocks in the north-east corner (visual only, out of the path)
  for (let i = 0; i < 6; i++) rock(17.4 + (i % 2) * 0.85, -2.2 + Math.floor(i / 3) * 0.55, 0.55, { mat: std(0x44443e, 0.96), collide: false });

  // deep chamber ------------------------------------------------------------------------------
  // dark underground pool
  const pool = new THREE.Mesh(new THREE.CircleGeometry(2.15, 22), new THREE.MeshStandardMaterial({ color: 0x0b2428, roughness: 0.15, metalness: 0.5, emissive: 0x08181c, emissiveIntensity: 0.8 }));
  pool.rotation.x = -PI / 2; pool.position.set(4.6, 0.03, -8.8); root.add(pool);
  addColliderAABB(2.5, 6.7, -10.9, -6.7);
  for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2; sphere(0.22, std(0x4b4a43, 0.95), 4.6 + Math.cos(a) * 2.2, 0.1, -8.8 + Math.sin(a) * 2.2, { sy: 0.6 }); }
  crate(-6.6, -13.4, 1.0, 0.72, 0.9, 0.12, M.woodMid);
  box(0.4, 0.04, 0.3, M.paper, -6.6, 0.78, -13.4, { ry: 0.2 });
  A.file('mine_ledger3', 'DEEP CHAMBER', 'SHIFT LEDGER 03', 'THE NIGHT SHIFT', -6.6, 0.82, -13.4, 'Nine names sign the final roll call. A tenth signature appears beneath them, identical to the foreman\'s, written in his own blood.');
  crate(-4.4, -14.6, 0.85, 0.6, 0.85, -0.12, M.woodMid); A.supply('ammo', -4.4, 0.72, -14.6);
  for (const [x, z, s] of [[-8.4, -10.2, 1.1], [8.2, -13.6, 1.0], [-8.0, -15.0, 0.9], [8.4, -5.0, 0.9]]) rock(x, z, s, { mat: std(0x47463f, 0.95) });
  for (const [x, z] of [[-5.8, -7.2], [6.8, -12.4], [-1.6, -10.0]]) { crate(x, z, 0.8, 0.58, 0.8, 0.2, M.woodMid); }
  decal(T.makeScrawlTexture('TEN WENT DOWN', { seed: 915, color: '#5c0f0c', size: 120 }), 0, 2.4, -15.82, 5.4, 1.8, 0, { emissive: 0.04 });
  decal(T.makeScrawlTexture('NINE CAME UP', { seed: 916, color: '#5c0f0c', size: 120 }), 0, 2.4, -15.5, 5.4, 1.8, 0, { emissive: 0.04 });

  // lights ------------------------------------------------------------------------------------
  pLight('yard', 0x6f8cb8, 14, 26, 1.6, 0, 6.2, 13.0);
  pLight('office', 0xffc070, 14, 12, 1.8, 15.4, 2.75, 12.2);
  pLight('junction', 0xffa85a, 12, 12, 1.8, 0, 2.7, 3.0); flicker(c.lights.junction, 'flicker');
  pLight('west', 0xffb264, 17, 18, 1.72, -13.0, 2.8, 0.0);
  pLight('east', 0xff6a4a, 15, 17, 1.75, 12.6, 2.75, 0.0); flicker(c.lights.east, 'pulse');
  pLight('deep', 0x5fc9b0, 16, 17, 1.75, 0.0, 2.8, -10.4);

  // spawn points -------------------------------------------------------------------------------
  for (const p of [[-7.0, 11.4], [3.6, 10.0], [15.6, 13.8], [12.0, 11.8], [0, 5.4], [-2.2, -0.8], [2.2, 0.8], [-10.4, 0.0], [-16.4, -1.2], [-20.2, -0.6], [9.6, -0.8], [16.2, 0.4], [20.2, 0.6], [-4.2, -6.4], [3.4, -5.6], [-6.4, -11.4], [6.0, -14.0]]) A.spawn(p[0], p[1]);
  A.player(0, 14.6, 0);
}

// ===========================================================================
// 11 · THE MERIDIAN FREIGHTER
// ===========================================================================
function buildShip(c) {
  const { wall, wallGaps, floor, ceil, perimeter, box, cyl, sphere, cone, torus, decal, glow, pLight, flicker, table, cabinet, shelfUnit, crate, barrel, bunk, container, rock, stars, moon, M, std, tex: T, anchorsApi: A, colliderRect, addColliderAABB, root } = c;
  const PI = Math.PI;

  // deck + sea --------------------------------------------------------------------
  floor('deck', -22, 22, -18, 18);
  const seaMat = new THREE.MeshStandardMaterial({ color: 0x081c2a, roughness: 0.22, metalness: 0.5, emissive: 0x03101a, emissiveIntensity: 0.65 });
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(170, 170), seaMat);
  sea.rotation.x = -PI / 2; sea.position.set(0, -0.5, 0); root.add(sea);
  stars(640, 1007); moon(14, 15, -30, 0xcfe0f5, 12);
  perimeter('steel', { thick: 0.36 });

  // raised interior floors + ceilings
  floor('bridge', -10, 10, -18, -9, 0.016); ceil('bridge', -10, 10, -18, -9, 3.586);
  floor('galley', -20, -8, 2, 12, 0.016); ceil('base', -20, -8, 2, 12, 3.586);
  floor('cabin', 8, 20, 2, 12, 0.016); ceil('base', 8, 20, 2, 12, 3.586);
  floor('engine', -20, -8, -7, 0, 0.016); ceil('base', -20, -8, -7, 0, 3.586);

  // bridge walls -------------------------------------------------------------------
  wall(-10, -18, -10, -9, 'bridge'); wall(10, -18, 10, -9, 'bridge');
  wallGaps('x', -9, -10, 10, [[-1.4, 1.4]], 'bridge');
  // galley walls
  wall(-20, 2, -8, 2, 'galley'); wall(-20, 12, -8, 12, 'galley'); wall(-20, 2, -20, 12, 'galley');
  wallGaps('z', -8, 2, 12, [[6.2, 7.8]], 'galley');
  // crew cabin walls
  wall(8, 2, 20, 2, 'cabin'); wall(8, 12, 20, 12, 'cabin'); wall(20, 2, 20, 12, 'cabin');
  wallGaps('z', 8, 2, 12, [[6.2, 7.8]], 'cabin');
  // engine room walls
  wall(-20, -7, -8, -7, 'steel'); wall(-20, 0, -8, 0, 'steel'); wall(-20, -7, -20, 0, 'steel');
  wallGaps('z', -8, -7, 0, [[-4.2, -2.6]], 'steel');

  // bridge interior -------------------------------------------------------------------
  box(12.4, 1.05, 0.8, std(0x4a565b, 0.5, 0.5), 0, 0.52, -17.3, { block: true });
  box(12.6, 0.08, 0.95, M.metalDark, 0, 1.08, -17.3);
  colliderRect(0, -17.3, 12.6, 1.0, 0);
  // radio set at the centre of the console
  box(0.66, 0.4, 0.42, std(0x2d3332, 0.5, 0.5), 0.0, 1.34, -17.28, { ry: 0.04 });
  box(0.27, 0.2, 0.04, std(0x111514, 0.4, 0.3), -0.17, 1.37, -17.5, { ry: 0.04 });
  cyl(0.012, 0.012, 0.9, 5, M.metalGray, 0.3, 2.0, -17.2);
  glow(0x6fe0d6, -0.18, 1.39, -17.51, 0.55, 0.55);
  A.radio(0.0, 1.34, -17.28);
  // instrument screens
  for (let i = 0; i < 6; i++) {
    const x = -5.2 + i * 1.7; if (Math.abs(x) < 0.9) continue;
    box(0.9, 0.52, 0.08, std(0x11191b, 0.3, 0.2), x, 1.42, -17.55, { rx: -0.3 });
    box(0.74, 0.38, 0.03, new THREE.MeshStandardMaterial({ color: 0x1e4a52, emissive: [0x4fd8cc, 0xd9c25e, 0x4fd8cc, 0x6fdc86][i % 4], emissiveIntensity: 1.15, roughness: 0.3 }), x, 1.42, -17.5, { rx: -0.3 });
  }
  // ship's wheel
  cyl(0.11, 0.16, 0.95, 9, M.woodDark, 0, 0.48, -14.3);
  torus(0.44, 0.045, M.brass, 0, 1.18, -14.3, { ts: 20 });
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * PI * 2;
    box(0.045, 0.62, 0.045, M.woodMid, 0, 1.18, -14.3, { rz: a });
    sphere(0.05, M.brass, Math.sin(a) * 0.52, 1.18 + Math.cos(a) * 0.52, -14.3);
  }
  colliderRect(0, -14.3, 0.6, 0.6, 0);
  // chart table + logbook
  table(5.4, -12.6, 2.6, 1.15, 0.88, 0, M.woodMid);
  box(0.9, 0.02, 0.62, std(0xc9c0a4, 0.9), 5.1, 0.9, -12.5, { ry: 0.12 });
  box(0.36, 0.04, 0.28, M.paper, 6.2, 0.93, -12.7, { ry: -0.2 });
  box(0.3, 0.05, 0.22, std(0x263c4a, 0.9), 5.2, 0.92, -12.75, { ry: 0.25 });
  A.file('ship_log1', 'BRIDGE', 'MANIFEST LOG 01', 'CAPTAIN E. MERRIDAN', 6.2, 0.97, -12.7, 'The Meridian left port with a crew of nine and a cargo of forty sealed crates. The manifest lists the crates as "AGRICULTURAL EQUIPMENT — DO NOT OPEN AT SEA".');
  box(1.2, 0.95, 0.65, std(0x3c4a4f, 0.6, 0.4), -5.4, 0.48, -12.0, { ry: 0.1, block: true }); colliderRect(-5.4, -12.0, 1.25, 0.7, 0.1);
  A.supply('ammo', -5.4, 1.0, -12.0);
  // windows across the front of the bridge
  decal(T.makeWindowTexture(1011), -6.6, 2.35, -17.82, 2.6, 1.6, 0, { basic: true, opacity: 0.86 });
  decal(T.makeWindowTexture(1012), 6.6, 2.35, -17.82, 2.6, 1.6, 0, { basic: true, opacity: 0.86 });
  decal(T.makeScrawlTexture('THE SEA IS LISTENING', { seed: 1013, color: '#5c0f0c', size: 94 }), -10.16, 2.45, -12.8, 4.2, 1.7, PI / 2, { emissive: 0.04 });
  // chart wall on the east side
  decal(T.makePosterTexture({ title: 'S.S. MERIDIAN', sub: 'NORTH ATLANTIC ROUTE', body: ['Captain: E. Merridan', 'Crew: 9', 'Cargo: 40 sealed crates', 'Do not open crates at sea.', 'Do not answer knocking from inside crates.'], footer: 'MERIDIAN SHIPPING CO.', seed: 1014, dark: true, accent: '#6aa6b2' }), 10.16, 2.3, -13.0, 1.9, 2.2, -PI / 2, { emissive: 0.05 });

  // galley ------------------------------------------------------------------------------
  for (const z of [4.4, 8.8]) {
    box(0.85, 0.92, 3.2, std(0x6c7570, 0.55, 0.45), -19.3, 0.46, z, { block: true });
    box(0.95, 0.06, 3.3, M.metalGray, -19.3, 0.95, z);
    colliderRect(-19.3, z, 1.0, 3.3, 0);
  }
  // stove + pots
  for (const dz of [-0.6, 0.1, 0.8]) torus(0.14, 0.025, M.black, -19.25, 0.99, 4.4 + dz, { rx: PI / 2 });
  cyl(0.22, 0.19, 0.28, 10, M.metalGray, -19.25, 1.14, 4.5);
  cyl(0.18, 0.16, 0.24, 10, M.metalGray, -19.25, 1.12, 5.2);
  // sink + tap
  box(0.8, 0.05, 0.55, M.metalDark, -19.25, 0.99, 8.4);
  cyl(0.03, 0.03, 0.34, 6, M.metalGray, -19.6, 1.17, 8.4, { rz: 0.7 });
  // mess table with logbook
  table(-12.6, 6.9, 4.2, 1.3, 0.86, 0, M.woodMid);
  box(0.36, 0.04, 0.28, M.paper, -12.4, 0.92, 6.9, { ry: 0.16 });
  for (let i = 0; i < 4; i++) cyl(0.13, 0.13, 0.025, 10, M.porcelain, -14.0 + i * 0.9, 0.9, 7.3);
  A.file('ship_log2', 'GALLEY', 'MANIFEST LOG 02', 'COOK B. TAMSIN', 13.0 * -1 + 0.6, 0.96, 6.9, 'The cook\'s log notes that the sealed crates in the hold were being opened at night. Whatever was inside ate everything in the pantry — and then asked for more.');
  for (let i = 0; i < 4; i++) {
    const x = -14.2 + i * 1.05;
    box(0.44, 0.07, 0.44, M.metalDark, x, 0.44, 5.9);
    box(0.44, 0.5, 0.07, M.metalDark, x, 0.7, 5.66);
  }
  crate(-18.8, 11.2, 0.85, 0.62, 0.85, 0.15, M.woodMid); A.supply('medkit', -18.8, 0.74, 11.2);
  crate(-9.4, 10.2, 0.8, 0.58, 0.8, -0.1, M.woodMid);
  decal(T.makeScrawlTexture('IT ASKED FOR MORE', { seed: 1015, color: '#5c0f0c', size: 108 }), -20.82, 2.5, 9.0, 4.0, 1.6, PI / 2, { emissive: 0.04 });
  decal(T.makeWindowTexture(1016), -14.0, 2.3, 2.16, 1.9, 1.3, PI, { basic: true, opacity: 0.8 });

  // crew cabin -----------------------------------------------------------------------------
  bunk(18.4, 3.6, 0);
  bunk(18.4, 7.8, 0);
  bunk(14.6, 3.6, 0);
  for (const z of [4.0, 5.5, 7.0, 8.5, 10.0]) cabinet(8.55, z, 1.3, 0.5, 2.0, PI / 2, std(0x4c5a5f, 0.55, 0.4), { doorMat: M.metalDark });
  table(12.4, 10.6, 2.0, 0.95, 0.84, 0, M.woodMid);
  box(0.36, 0.04, 0.28, M.paper, 12.4, 0.9, 10.6, { ry: 0.12 });
  box(0.55, 0.68, 0.5, M.leather, 10.2, 0.34, 9.4, { ry: 0.15 }); colliderRect(10.2, 9.4, 0.6, 0.55, 0.15);
  crate(10.3, 4.2, 0.85, 0.6, 0.85, 0.12, M.woodMid); A.supply('ammo', 10.3, 0.72, 4.2);
  A.file('ship_log3', 'CREW CABIN', 'MANIFEST LOG 03', 'FIRST MATE S. ORR', 12.4, 0.94, 10.6, 'The crew roster has nine bunks assigned, but there are ten mattresses. The tenth is always warm, and the blanket is always thrown back as if someone just left it.');
  decal(T.makeScrawlTexture('COUNT THE BUNKS', { seed: 1017, color: '#5c0f0c', size: 110 }), 20.16, 2.45, 6.4, 3.6, 1.5, -PI / 2, { emissive: 0.04 });
  // porthole
  torus(0.5, 0.07, M.brass, 19.82, 2.2, 6.6, { ry: -PI / 2 });
  sphere(0.46, M.glassDark, 19.8, 2.2, 6.6, { sx: 0.12, sz: 1, sy: 1 });
  glow(0x547a8e, 19.7, 2.2, 6.6, 1.8, 0.25);

  // engine room -----------------------------------------------------------------------------
  box(4.2, 1.8, 2.4, std(0x4a5356, 0.55, 0.55), -15.6, 0.9, -3.8, { block: true });
  box(4.4, 0.16, 2.6, M.metalDark, -15.6, 1.86, -3.8);
  for (let i = 0; i < 5; i++) {
    cyl(0.16, 0.16, 1.2, 9, M.metalGray, -17.2 + i * 0.8, 1.75, -4.4);
    cyl(0.2, 0.2, 0.3, 10, M.metalDark, -17.2 + i * 0.8, 2.4, -4.4);
    glow(0xff7a2e, -17.2 + i * 0.8, 2.15, -4.2, 0.9, 0.35);
  }
  colliderRect(-15.6, -3.8, 4.3, 2.6, 0);
  // gauges + glowing pressure vessel
  box(1.6, 2.2, 1.2, std(0x5a4a3c, 0.6, 0.5), -18.8, 1.1, -1.0, { block: true }); colliderRect(-18.8, -1.0, 1.65, 1.25, 0);
  for (const dz of [-0.25, 0.25]) {
    cyl(0.18, 0.18, 0.08, 12, M.brass, -17.95, 1.6, -1.0 + dz, { rz: PI / 2 });
    sphere(0.1, new THREE.MeshBasicMaterial({ color: 0xff5a3c, fog: false }), -17.9, 1.6, -1.0 + dz, { sx: 0.3 });
  }
  // control console with logbook
  box(2.6, 0.95, 0.9, std(0x3d474a, 0.5, 0.5), -11.4, 0.48, -1.2, { ry: 0.08, block: true });
  box(2.7, 0.07, 1.0, M.metalDark, -11.4, 0.98, -1.2, { ry: 0.08 });
  colliderRect(-11.4, -1.2, 2.75, 1.05, 0.08);
  for (let i = 0; i < 3; i++) {
    box(0.52, 0.3, 0.05, std(0x11191b, 0.35, 0.2), -12.2 + i * 0.8, 1.22, -1.32 + (i - 1) * 0.06, { ry: 0.08 });
    glow([0x6fe0d6, 0xffb45c, 0xff6a4a][i], -12.2 + i * 0.8, 1.24, -1.22, 0.7, 0.35);
  }
  box(0.36, 0.04, 0.28, M.paper, -10.6, 1.03, -1.05, { ry: 0.1 });
  A.file('ship_log4', 'ENGINE ROOM', 'MANIFEST LOG 04', 'CHIEF A. VOSS', 10.6 * -1, 1.07, -1.05, 'The chief engineer shut down the engine eleven years ago. The log\'s final entry says the propeller has been turning on its own ever since — and that the ship is no longer drifting where the charts say it should.');
  for (const z of [-6.2, -5.4]) cyl(0.12, 0.12, 0.3, 8, M.metalRust, -9.2, 0.2, z, { rz: PI / 2 });
  barrel(-9.2, -6.0, { mat: M.metalRust, h: 0.85 });
  decal(T.makeScrawlTexture('KEEP THE ENGINE RUNNING', { seed: 1018, color: '#5c0f0c', size: 86 }), -19.82, 2.45, -5.2, 4.2, 1.6, PI / 2, { emissive: 0.04 });

  // weather deck ----------------------------------------------------------------------------
  // cargo containers
  container(-3.4, -1.0, 5.8, 2.5, 2.6, 0.04, 0x6a3a2c);
  container(5.6, -3.2, 5.0, 2.45, 2.6, -0.07, 0x2f4858);
  container(2.8, 2.3, 4.8, 2.4, 2.6, 0.05, 0x4c5a3a);
  container(-4.2, 9.8, 5.2, 2.4, 2.6, -0.04, 0x6a5a2e);
  crate(-10.4, 9.4, 1.0, 0.72, 1.0, 0.12, M.woodMid); A.supply('ammo', -10.4, 0.84, 9.4);
  crate(-10.6, 8.2, 0.85, 0.55, 0.85, -0.15, M.woodMid);
  crate(9.4, 13.6, 0.95, 0.68, 0.95, 0.1, M.woodMid);
  crate(10.5, 14.2, 0.8, 0.5, 0.8, -0.2, M.woodMid);
  for (const [x, z] of [[7.4, 13.4], [8.1, 14.2], [16.4, 14.6], [17.2, 15.0], [-16.4, 14.0], [-15.6, 14.6]]) barrel(x, z, { mat: M.metalRust, h: 0.88 });
  // deck hatch
  box(3.0, 0.08, 3.0, M.metalDark, -8.6, 0.05, 5.8, { ry: 0.05, block: true });
  box(2.6, 0.04, 2.6, std(0x3a4446, 0.6, 0.5), -8.6, 0.1, 5.8, { ry: 0.05 });
  colliderRect(-8.6, 5.8, 3.05, 3.05, 0.05);
  // lifeboat on davits
  box(1.5, 0.55, 4.4, std(0xd8d2c0, 0.85), 17.4, 1.75, 8.0, { ry: 0.06 });
  box(1.2, 0.4, 3.8, std(0x9a9280, 0.9), 17.4, 2.05, 8.0, { ry: 0.06 });
  for (const dz of [-1.8, 1.8]) {
    box(0.18, 2.4, 0.18, M.metalDark, 16.4, 1.2, 8.0 + dz);
    box(0.18, 2.4, 0.18, M.metalDark, 18.4, 1.2, 8.0 + dz);
  }
  colliderRect(17.4, 8.0, 1.8, 4.6, 0.06);
  // mast + cargo boom + deck lamps
  cyl(0.16, 0.22, 4.4, 10, M.metalGray, 0, 0.0, 7.4);
  // mast actually rises above the play space
  box(0.3, 0.3, 0.3, M.metalDark, 0, 3.35, 7.4);
  glow(0xff5a3c, 0, 3.5, 7.4, 2.2, 0.5);
  colliderRect(0, 7.4, 0.5, 0.5, 0);
  for (const [x, z] of [[-7.2, 14.4], [7.2, 14.4], [-12.6, -7.4], [12.6, -7.4], [-11.6, 2.0], [11.6, 2.0]]) {
    cyl(0.07, 0.09, 3.3, 7, M.metalDark, x, 1.65, z);
    box(0.3, 0.26, 0.3, M.metalDark, x, 3.3, z);
    sphere(0.13, new THREE.MeshBasicMaterial({ color: 0xffd08a, fog: false }), x, 3.24, z);
    glow(0xffbe6e, x, 3.2, z, 3.0, 0.42);
    colliderRect(x, z, 0.28, 0.28, 0);
  }
  // mooring bollards along the stern
  for (const x of [-15.0, -5.0, 5.0, 15.0]) {
    cyl(0.16, 0.2, 0.55, 9, M.metalRust, x, 0.28, 16.9);
    torus(0.2, 0.06, M.metalRust, x, 0.55, 16.9, { rx: PI / 2 });
    colliderRect(x, 16.9, 0.5, 0.5, 0);
  }
  // ship name on stern bulwark
  decal(T.makeSignTexture('S.S. MERIDIAN', 'PANAMA · FREIGHTER · 1961', { seed: 1019, bg: '#181f22', fg: '#d8d2b4', accent: '#7a3a2c' }), 0, 2.55, 17.8, 6.2, 1.4, PI, { emissive: 0.16 });
  decal(T.makeScrawlTexture('SHE NEVER REACHED PORT', { seed: 1020, color: '#5c0f0c', size: 92 }), 14.4, 2.4, 12.16, 4.4, 1.6, 0, { emissive: 0.04 });

  // lights ------------------------------------------------------------------------------------
  pLight('deck', 0xffbf74, 18, 24, 1.65, 0, 5.0, 7.4);
  pLight('stern', 0xffb060, 12, 18, 1.7, 0, 3.2, 15.0);
  pLight('bridge', 0x9fc6d8, 18, 15, 1.75, 0, 2.9, -13.2);
  pLight('bridgeRed', 0xff5a3c, 9, 10, 1.9, -5.5, 2.4, -16.2); flicker(c.lights.bridgeRed, 'pulse');
  pLight('galley', 0xe0ece4, 14, 12, 1.8, -14.0, 2.75, 7.0); flicker(c.lights.galley, 'flicker');
  pLight('cabin', 0xffc684, 13, 12, 1.8, 13.8, 2.7, 7.0);
  pLight('engine', 0xff7c38, 16, 12, 1.75, -14.4, 2.6, -3.4); flicker(c.lights.engine, 'pulse');

  // spawn points -------------------------------------------------------------------------------
  for (const p of [[-6.6, -5.6], [6.8, -6.8], [-11.8, 2.2], [11.8, 2.0], [-12.4, 13.8], [12.2, 15.0], [-7.0, 15.6], [-2.0, 5.6], [8.6, 8.2], [-13.8, -2.8], [-17.6, -5.8], [-15.0, 5.0], [14.0, 5.2], [16.0, 9.8], [0, -11.4], [7.0, -14.0], [4.2, 8.2], [-8.6, 12.8]]) A.spawn(p[0], p[1]);
  A.player(0, 15.6, 0);
}

// __BUILDERS__

