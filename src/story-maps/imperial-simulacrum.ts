import { army, land, note, person, place, route, type Both, type Point, type Step, type StoryMap } from '../lib/story-marks';

const CITY: Point = [1580, 914];
const MOURNHOLD: Point = [2271, 860];
const WAYREST: Point = [730, 544];
const RED: Point = [2108, 450];
const LABYRINTHIAN: Point = [1345, 328];
const CRYSTAL_TOWER: Point = [470, 1370];
const COLOSSUS: Point = [1540, 1560];
const ELDEN_GROVE: Point = [1110, 1330];
const TORVAL: Point = [1436, 1530];
const WOODHEARTH: Point = [935, 1440];
const ORSINIUM: Point = [900, 400];
const DAGGERFALL: Point = [403, 690];
const SENTINEL: Point = [560, 700];
const BETONY: Point = [385, 776];

const TAMRIEL = [180, 90, 2700, 1800] as const;
const CYRODIIL = [960, 580, 2120, 1340] as const;
const EAST = [1400, 330, 2560, 1130] as const;
const SOUTH = [280, 960, 1900, 1800] as const;
const NORTH = [560, 120, 1820, 900] as const;
const HIGH_ROCK = [330, 280, 1130, 800] as const;

const imperialCity: Both = ['帝都', 'Imperial City'];
const mournhold: Both = ['哀傷之城', 'Mournhold'];
const wayrest: Both = ['途歇', 'Wayrest'];
const uriel: Both = ['尤利爾七世', 'Uriel VII'];
const inOblivion: Both = ['囚禁在湮滅', 'Held in Oblivion'];
const prisoner = { t: 'inset', who: 'uriel-septim-vii', name: uriel, where: inOblivion } as const;

export const staffFragments: Step['marks'] = [
  place(CITY, imperialCity, 's'),
  route([[1560, 880], [1450, 600], [1350, 350]], 'grey'),
  route([[1550, 880], [1200, 640], [880, 440]], 'grey', { d: 0.15 }),
  route([[1540, 900], [1230, 780], [930, 720]], 'grey', { d: 0.3 }),
  route([[1540, 940], [1100, 1100], [600, 1290]], 'grey', { d: 0.45 }),
  route([[1550, 950], [1330, 1150], [1110, 1320]], 'grey', { d: 0.6 }),
  route([[1580, 960], [1560, 1260], [1540, 1530]], 'grey', { d: 0.75 }),
  route([[1615, 953], [1830, 1180], [2020, 1400]], 'grey', { d: 0.9 }),
  route([[1612, 895], [1880, 700], [2090, 480]], 'grey', { d: 1.05 }),
];

const story: Record<string, Record<number, Step>> = {
  opening: {
    0: {
      view: TAMRIEL,
      when: ['第三紀元 368 年', '3E 368'],
      title: ['一個帝國，各地的王', 'One empire, many kings'],
      text: ['各省多半由本地王室治理，向帝都的皇帝效忠。尤利爾七世把鬆散的各省重新拉攏在一起。', 'Local royal houses governed most provinces under the emperor in the capital. Uriel VII drew the loosened provinces together again.'],
      marks: [
        { t: 'region', ids: ['cyrodiil', 'skyrim', 'high-rock', 'hammerfell', 'valenwood', 'elsweyr', 'morrowind', 'summerset', 'black-marsh'], tone: 'gold' },
        place(CITY, imperialCity, 's'),
        person('uriel-septim-vii', [1580, 780], 'n', { name: uriel, d: 0.4 }),
      ],
    },
    1: {
      view: TAMRIEL,
      when: ['第三紀元 389–399 年', '3E 389–399'],
      title: ['假皇帝的十年', 'Ten years of a false emperor'],
      text: ['王座上換成了賈加·薩恩。東、南、西、北先後爆發戰爭。', 'Jagar Tharn sat on the throne. War broke out in the east, the south, the west and the north.'],
      marks: [
        place(CITY, imperialCity, 's'),
        { t: 'haze', at: [2130, 1180], r: 130, hot: true, d: 0.3 },
        { t: 'haze', at: [1390, 1440], r: 130, hot: true, d: 0.6 },
        { t: 'haze', at: [880, 1400], r: 120, hot: true, d: 0.9 },
        { t: 'haze', at: [1080, 440], r: 140, hot: true, d: 1.2 },
      ],
    },
  },
  theft: {
    0: {
      view: TAMRIEL,
      when: ['第三紀元 376 年以前', 'Before 3E 376'],
      title: ['神殿裡的祕密', 'Secrets from a temple'],
      text: ['薩恩在高岩的神殿得知，混沌之杖藏在大陸另一頭的哀傷之城。', 'In a temple in High Rock Tharn learned that the Staff of Chaos lay in Mournhold, at the other end of the continent.'],
      marks: [
        place([457, 500], ['高岩的卡姆隆', 'Camlorn in High Rock'], 'e'),
        route([[470, 480], [1100, 300], [1800, 620], [2240, 840]], 'grey', { d: 0.4 }),
        place(MOURNHOLD, mournhold, 's', { d: 1 }),
      ],
    },
    1: {
      view: EAST,
      when: ['約第三紀元 376 年', 'About 3E 376'],
      title: ['夜鶯偷走法杖', 'The Nightingale takes the Staff'],
      text: ['《真實的巴蘭茲雅》說，外號夜鶯的吟遊詩人靠著女王同行進入礦坑，偷走了法杖。', 'The Real Barenziah tells that a bard called the Nightingale got into the mines at the queen’s side and stole the Staff.'],
      marks: [
        { t: 'pulse', at: MOURNHOLD, r: 60, tone: 'gold' },
        place(MOURNHOLD, mournhold, 'e'),
        land([2150, 700], ['晨風', 'Morrowind']),
      ],
    },
    2: {
      view: EAST,
      when: ['約第三紀元 376 年', 'About 3E 376'],
      title: ['主謀負責辦案', 'The culprit investigates'],
      text: ['哀傷之城的報告送到帝都，負責追查的正是薩恩。', 'The reports from Mournhold went to the capital. The man in charge of the search was Tharn.'],
      marks: [
        place(MOURNHOLD, mournhold, 'e'),
        route([[2240, 860], [1960, 830], [1615, 903]], 'grey'),
        place(CITY, imperialCity, 's', { d: 0.4 }),
        person('jagar-tharn', [1580, 800], 'n', { d: 0.8 }),
      ],
    },
  },
  'false-emperor': {
    0: {
      view: CYRODIIL,
      when: ['第三紀元 389 年年中', 'Midsummer, 3E 389'],
      title: ['宴會上的故事', 'A story at a feast'],
      text: ['一則用幻術冒充盜匪頭子的趣聞，讓薩恩想到了奪位的辦法。', 'A tale of a man who passed for a bandit chief by illusion showed Tharn how to take the throne.'],
      marks: [place(CITY, imperialCity, 's'), person('jagar-tharn', [1500, 830], 'w'), person('uriel-septim-vii', [1660, 830], 'e', { name: uriel })],
    },
    1: {
      view: CYRODIIL,
      when: ['第三紀元 389 年', '3E 389'],
      title: ['皇帝換了人', 'A change of emperor'],
      text: ['薩恩把皇帝關進湮滅，殺死察覺真相的希爾曼，再換上皇帝的面孔。', 'Tharn shut the Emperor away in Oblivion, killed Silmane, who had found out, and put on the Emperor’s face.'],
      event: 'imperial-simulacrum',
      marks: [{ t: 'cross', at: CITY }, place(CITY, imperialCity, 's'), person('jagar-tharn', [1500, 830], 'w'), prisoner],
    },
    2: {
      view: TAMRIEL,
      when: ['第三紀元 389 年', '3E 389'],
      title: ['法杖拆成八塊', 'The Staff in eight pieces'],
      text: ['薩恩抽乾法杖的力量，把碎片分藏到八個省。', 'Tharn drained the Staff and hid the pieces in eight provinces.'],
      marks: staffFragments,
    },
  },
  queen: {
    0: {
      view: EAST,
      when: ['約第三紀元 391 年', 'About 3E 391'],
      title: ['認出來的那一刻', 'The moment she knew'],
      text: ['巴蘭茲雅從哀傷之城來到帝都陳情，認出皇帝就是夜鶯。', 'Barenziah came from Mournhold to plead with the Emperor, and saw that he was the Nightingale.'],
      marks: [
        route([[2240, 860], [1960, 830], [1615, 903]], 'gold'),
        place(CITY, imperialCity, 's'),
        { t: 'haze', at: MOURNHOLD, r: 70, hot: true, d: 0.8 },
        place(MOURNHOLD, mournhold, 'e'),
      ],
    },
    1: {
      view: TAMRIEL,
      when: ['約第三紀元 391 年', 'About 3E 391'],
      title: ['夢中的來客', 'A visitor in dreams'],
      text: ['途歇國王艾德威爾在夢中聽希爾曼的魂魄說出真相，前來與巴蘭茲雅聯手。', 'The spirit of Silmane told Eadwyre of Wayrest the truth in his dreams. He came to join forces with Barenziah.'],
      marks: [
        place(WAYREST, wayrest, 's'),
        route([[770, 550], [1160, 620], [1540, 890]], 'gold', { d: 0.4 }),
        place(CITY, imperialCity, 's', { d: 0.8 }),
      ],
    },
    2: {
      view: TAMRIEL,
      when: ['第三紀元 389 年或約 391 年', '3E 389 or about 391'],
      title: ['逃往途歇', 'Flight to Wayrest'],
      text: ['囚犯逃出帝都，年份記載不一。巴蘭茲雅查到碎片的下落後，也與艾德威爾逃往途歇。', 'The prisoner escaped; accounts differ on the year. When Barenziah had learned where the pieces were, she too fled, with Eadwyre, to Wayrest.'],
      marks: [
        place(CITY, imperialCity, 's'),
        route([[1540, 890], [1160, 620], [770, 550]], 'gold'),
        place(WAYREST, wayrest, 's', { d: 0.8 }),
      ],
    },
  },
  east: {
    1: {
      view: [1560, 640, 2560, 1500],
      when: ['第三紀元 396 年', '3E 396'],
      title: ['德拉司家族的奴隸', 'The slaves of House Dres'],
      text: ['阿爾貢蜥人奴隸在晨風南部起事，殺死不肯放棄信仰的商人羅里斯。', 'Argonian slaves rose in southern Morrowind and killed the merchant Roris, who would not give up his faith.'],
      marks: [
        { t: 'haze', at: [2290, 1070], r: 80, hot: true },
        note([2290, 1010], ['德拉司家族的土地', 'Lands of House Dres']),
        place(MOURNHOLD, mournhold, 'e'),
        land([2090, 1360], ['黑沼', 'Black Marsh']),
      ],
    },
    2: {
      view: [1560, 640, 2560, 1500],
      when: ['第三紀元 396 年', '3E 396'],
      title: ['邊界往南推', 'The border moves south'],
      text: ['丹莫軍隊擊敗阿爾貢蜥人，佔領沼澤北部的土地。', 'The Dunmer beat the Argonians and took land in the north of the marsh.'],
      event: 'arnesian-war',
      marks: [
        { t: 'region', ids: ['black-marsh'], tone: 'red' },
        army([[2220, 900], [2190, 1050], [2170, 1210]], 'grey'),
        army([[2330, 900], [2340, 1060], [2290, 1230]], 'grey', { d: 0.3 }),
        place(MOURNHOLD, mournhold, 'e'),
        note([2230, 1290], ['阿內席亞', 'Arnesia'], { d: 0.8 }),
      ],
    },
    0: {
      view: TAMRIEL,
      when: ['第三紀元 389–396 年', '3E 389–396'],
      title: ['沒有人管的帝國', 'An empire no one governed'],
      text: ['中央的權威一鬆，各省壓了幾百年的舊怨便浮上檯面。', 'As the authority of the capital slackened, grudges held down for centuries came to the surface.'],
      marks: [place(CITY, imperialCity, 's'), { t: 'pulse', at: CITY, r: 90, tone: 'grey' }],
    },
  },
  south: {
    0: {
      view: SOUTH,
      when: ['第三紀元 394–395 年', '3E 394–395'],
      title: ['被搶的木材商隊', 'The timber caravans'],
      text: ['木精靈說凱季特人先打劫商隊，凱季特人說是木精靈先攻打托爾瓦。', 'The Wood Elves say that Khajiit bandits robbed their caravans first. The Khajiit say that the Wood Elves attacked Torval.'],
      marks: [
        land([1060, 1230], ['威木', 'Valenwood']),
        land([1580, 1330], ['艾斯維爾', 'Elsweyr']),
        army([[1250, 1430], [1330, 1470], [1410, 1510]], 'blue'),
        place(TORVAL, ['托爾瓦', 'Torval'], 'e', { d: 0.6 }),
      ],
    },
    1: {
      view: SOUTH,
      when: ['第三紀元 396 或 397 年', '3E 396 or 397'],
      title: ['來自海上的盟友', 'Old allies from the sea'],
      text: ['夏暮島的艦隊摧毀港口，包圍爐火之森。', 'The fleet of Summerset wrecked the harbors and surrounded Woodhearth.'],
      marks: [
        land([560, 1330], ['夏暮島', 'Summerset Isles']),
        army([[790, 1440], [840, 1450], [890, 1455]], 'gold', { sea: true }),
        army([[800, 1330], [860, 1350], [930, 1340]], 'gold', { sea: true, d: 0.3 }),
        { t: 'haze', at: WOODHEARTH, r: 60, hot: true, d: 0.6 },
        place(WOODHEARTH, ['爐火之森', 'Woodhearth'], 'e'),
      ],
    },
    2: {
      view: SOUTH,
      when: ['第三紀元 399 年', '3E 399'],
      title: ['兩面受敵', 'War on two sides'],
      text: ['威木輸掉沿海島嶼，東邊的界河兩岸也歸了艾斯維爾。', 'Valenwood lost islands along its coast, and Elsweyr took both banks of the river in the east.'],
      marks: [
        { t: 'region', ids: ['valenwood'], tone: 'red' },
        army([[760, 1400], [820, 1420], [890, 1440]], 'gold', { sea: true }),
        army([[1470, 1360], [1400, 1370], [1320, 1390]], 'gold', { d: 0.3 }),
        land([1060, 1230], ['威木', 'Valenwood']),
      ],
    },
  },
  north: {
    0: {
      view: NORTH,
      when: ['第三紀元 397 年', '3E 397'],
      title: ['諾德人向西推進', 'The Nords push west'],
      text: ['天際奪下高岩與落錘東部的土地，包括傑漢納與埃林希爾。', 'Skyrim took the eastern parts of High Rock and Hammerfell, Jehanna and Elinhir among them.'],
      marks: [
        army([[1300, 300], [1200, 280], [1110, 262]], 'blue'),
        army([[1400, 470], [1330, 540], [1296, 594]], 'blue', { d: 0.3 }),
        place([1080, 250], ['傑漢納', 'Jehanna'], 'w', { d: 0.6 }),
        place([1285, 625], ['埃林希爾', 'Elinhir'], 's', { d: 0.6 }),
        land([1450, 400], ['天際', 'Skyrim']),
        land([760, 440], ['高岩', 'High Rock']),
        land([960, 680], ['落錘', 'Hammerfell']),
      ],
    },
    1: {
      view: NORTH,
      when: ['第三紀元 397 年', '3E 397'],
      title: ['衝突的影子', 'The shadow of a conflict'],
      text: ['薩恩用錢讓戰爭打得更久，好培養出能供他使用的影子。', 'Tharn paid to keep the war going, so that its shadow would grow strong enough to use.'],
      marks: [
        { t: 'haze', at: [1130, 440], r: 220 },
        note([1130, 440], ['烏姆布拉·凱斯', 'Umbra’ Keth'], { d: 0.6 }),
      ],
    },
    2: {
      view: NORTH,
      when: ['戰後，直到第三紀元末', 'After the war, to the end of the era'],
      title: ['一分為二的城', 'A city cut in two'],
      text: ['影子被毀，戰爭也結束了，諾德人卻沒有歸還土地。龍星城隔著一道牆，分成兩半。', 'The shadow was destroyed and the war ended, but the Nords kept the land. A wall cut Dragonstar in two.'],
      marks: [place([1040, 462], ['龍星城', 'Dragonstar'], 's'), { t: 'pulse', at: [1040, 462], r: 44, tone: 'grey' }],
    },
  },
  battlespire: {
    0: {
      view: CYRODIIL,
      when: ['第三紀元 396 年以前', 'Before 3E 396'],
      title: ['不在凡間的要塞', 'A fortress outside the world'],
      text: ['戰鬥神塔懸在凡界與異界之間，只能從傳送門進去，地圖上沒有它的位置。', 'The Battlespire hung between the mortal world and the realms beyond. Only a gate led there, and no map shows it.'],
      marks: [place(CITY, imperialCity, 's'), { t: 'pulse', at: CITY, r: 90, tone: 'blue' }, person('jagar-tharn', [1500, 830], 'w')],
    },
    1: {
      view: CYRODIIL,
      when: ['第三紀元 396–398 年', '3E 396–398'],
      title: ['與魔神的交易', 'A bargain with a Prince'],
      text: ['薩恩把神塔讓給梅魯涅斯·大袞，換取對手的性命。', 'Tharn gave the Battlespire to Mehrunes Dagon in exchange for the lives of his rivals.'],
      marks: [
        place(CITY, imperialCity, 's'),
        person('jagar-tharn', [1500, 830], 'w'),
        { t: 'inset', who: 'mehrunes-dagon', name: ['梅魯涅斯·大袞', 'Mehrunes Dagon'], where: ['湮滅', 'Oblivion'] },
        { t: 'pulse', at: CITY, r: 90, tone: 'red', d: 0.5 },
      ],
    },
    2: {
      view: CYRODIIL,
      when: ['第三紀元 398 年', '3E 398'],
      title: ['被一個學徒逐回', 'Driven back by an apprentice'],
      text: ['無名的學徒用真名把大袞逐回湮滅，神塔化為廢墟。', 'A nameless apprentice used Dagon’s true name to drive him back into Oblivion. The Battlespire was left in ruins.'],
      marks: [
        place(CITY, imperialCity, 's'),
        person('jagar-tharn', [1500, 830], 'w'),
        { t: 'inset', who: 'mehrunes-dagon', name: ['梅魯涅斯·大袞', 'Mehrunes Dagon'], where: ['逐回湮滅', 'Driven back to Oblivion'], lost: true },
      ],
    },
  },
  shards: {
    0: {
      view: TAMRIEL,
      when: ['第三紀元 389–399 年', '3E 389–399'],
      title: ['走遍八個省', 'Through eight provinces'],
      text: ['八塊碎片分散各地。沒有標出名字的幾處，確切位置不明，圖上只表示在哪一省。', 'The pieces lay far apart. Where no site is named, its exact place is not known and the mark shows only the province.'],
      marks: [
        place(LABYRINTHIAN, ['迷城', 'Labyrinthian'], 'n'),
        place(CRYSTAL_TOWER, ['水晶塔', 'Crystal Tower'], 'n', { d: 0.15 }),
        place(COLOSSUS, ['巨像殿堂', 'Halls of Colossus'], 's', { d: 0.3 }),
        place(ELDEN_GROVE, ['長者林', 'Elden Grove'], 'n', { d: 0.45 }),
        place([930, 720], ['落錘', 'Hammerfell'], 's', { d: 0.6 }),
        place([760, 400], ['高岩', 'High Rock'], 'n', { d: 0.75 }),
        place([2030, 1430], ['黑沼', 'Black Marsh'], 'n', { d: 0.9 }),
        place(RED, ['紅山', 'Red Mountain'], 'e', { d: 1.05 }),
      ],
    },
    2: {
      view: EAST,
      when: ['第三紀元 399 年', '3E 399'],
      title: ['最後一塊', 'The last piece'],
      text: ['第八塊碎片藏在紅山。法杖拼好了，卻是空的，力量還在帝都。', 'The eighth piece lay in Red Mountain. The Staff was whole, but empty. Its power was still in the capital.'],
      marks: [
        { t: 'pulse', at: RED, r: 50, tone: 'gold' },
        place(RED, ['紅山', 'Red Mountain'], 'e'),
        route([[2060, 500], [1860, 720], [1612, 895]], 'gold', { d: 0.6 }),
        place(CITY, imperialCity, 's', { d: 1 }),
      ],
    },
  },
  palace: {
    0: {
      view: CYRODIIL,
      when: ['第三紀元 399 年', '3E 399'],
      title: ['回到起點', 'Back to where it began'],
      text: ['囚犯回到當年逃出的皇宮，希爾曼的魂魄就此消散。', 'The prisoner went back to the palace from which the escape had begun. The spirit of Silmane was gone.'],
      marks: [place(CITY, imperialCity, 's'), person('jagar-tharn', [1500, 830], 'w'), prisoner],
    },
    1: {
      view: CYRODIIL,
      when: ['第三紀元 399 年', '3E 399'],
      title: ['薩恩之死', 'The death of Tharn'],
      text: ['法杖收回寶石裡的力量，薩恩的生命隨之耗盡。', 'The Staff drew back the power in the jewel, and Tharn’s life went with it.'],
      event: 'imperial-simulacrum',
      marks: [place(CITY, imperialCity, 's'), person('jagar-tharn', [1500, 830], 'w', { lost: true }), prisoner],
    },
    2: {
      view: CYRODIIL,
      when: ['第三紀元 399 年', '3E 399'],
      title: ['真皇帝歸來', 'The true Emperor returns'],
      text: ['尤利爾回到王座，封救命恩人為永恆冠軍。', 'Uriel came back to his throne and named his rescuer the Eternal Champion.'],
      marks: [{ t: 'pulse', at: CITY, r: 80, tone: 'gold' }, place(CITY, imperialCity, 's'), person('uriel-septim-vii', [1660, 830], 'e', { name: uriel })],
    },
  },
  after: {
    0: {
      view: TAMRIEL,
      when: ['第三紀元 399 年以後', 'After 3E 399'],
      title: ['改變了的邊界', 'Borders that had moved'],
      text: ['戰爭改變了各省的邊界，許多失地沒有歸還。晨風與黑沼之間的爭奪還在繼續。', 'The wars had moved the borders, and much land was never given back. Morrowind and Black Marsh went on fighting over theirs.'],
      marks: [
        note([1150, 330], ['天際向西擴張', 'Skyrim reaches west']),
        note([2200, 1230], ['晨風向南擴張', 'Morrowind reaches south'], { d: 0.3 }),
        note([1330, 1450], ['艾斯維爾向西擴張', 'Elsweyr reaches west'], { d: 0.6 }),
        place(CITY, imperialCity, 's'),
      ],
    },
    1: {
      view: HIGH_ROCK,
      when: ['第三紀元 399–403 年', '3E 399–403'],
      title: ['下一場風暴', 'The next storm'],
      text: ['獸人在羅斯加山區重建奧辛紐姆；匕落城與哨兵城為貝托尼島開戰。', 'The Orcs rebuilt Orsinium in the Wrothgarian Mountains. Daggerfall and Sentinel fought over the island of Betony.'],
      event: 'gortwog-founds-nova-orsinium',
      marks: [
        place(ORSINIUM, ['奧辛紐姆', 'Orsinium'], 'n'),
        place(DAGGERFALL, ['匕落城', 'Daggerfall'], 'n', { d: 0.3 }),
        place(SENTINEL, ['哨兵城', 'Sentinel'], 'e', { d: 0.3 }),
        place(BETONY, ['貝托尼', 'Betony'], 'e', { d: 0.6 }),
      ],
    },
    2: {
      view: CYRODIIL,
      when: ['約第三紀元 427 年', 'About 3E 427'],
      title: ['假繼承人的謠言', 'The rumor of false heirs'],
      text: ['群眾相信皇子已被替身調包，禁衛軍衝入人群，許多人喪命。', 'A crowd believed that the Emperor’s sons had been replaced by doubles. The Imperial Guard charged, and many died.'],
      marks: [{ t: 'haze', at: CITY, r: 70, hot: true }, place(CITY, imperialCity, 's')],
    },
  },
};

export default story satisfies StoryMap;
