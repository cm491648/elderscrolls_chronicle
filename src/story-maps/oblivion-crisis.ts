import { army, land, note, person, place, route, type Both, type Point, type Step, type StoryMap } from '../lib/story-marks';

const CITY: Point = [1580, 914];
const KVATCH: Point = [1142, 1090];
const BRUMA: Point = [1502, 674];
const CHORROL: Point = [1304, 814];
const CLOUD: Point = [1470, 655];
const SHRINE: Point = [1800, 710];
const ANVIL: Point = [1036, 1120];
const ALDRUHN: Point = [2060, 420];
const CRYSTAL_TOWER: Point = [470, 1370];

const CYRODIIL = [960, 580, 2120, 1340] as const;
const WEST = [980, 620, 1780, 1240] as const;
const NORTH = [1180, 580, 1960, 1080] as const;
const TAMRIEL = [180, 90, 2700, 1800] as const;

const imperialCity: Both = ['帝都', 'Imperial City'];
const kvatch: Both = ['科瓦奇', 'Kvatch'];
const bruma: Both = ['布魯瑪', 'Bruma'];
const cloud: Both = ['凌雲神殿', 'Cloud Ruler Temple'];
const uriel: Both = ['尤利爾七世', 'Uriel VII'];
const dagon = { t: 'inset', who: 'mehrunes-dagon', name: ['梅魯涅斯·大袞', 'Mehrunes Dagon'], where: ['死亡大地，湮滅之中', 'The Deadlands, in Oblivion'] } as const;
const gate = (at: Point, d = 0, r = 60) => ({ t: 'haze', at, r, hot: true, d }) as const;

const story: Record<string, Record<number, Step>> = {
  opening: {
    0: {
      view: CYRODIIL,
      when: ['第三紀元', 'Third Era'],
      title: ['皇帝與龍火', 'The emperor and the Dragonfires'],
      text: ['每位新皇帝都要在帝都點燃龍火，維持凡界與湮滅之間的屏障。', 'Each new emperor lit the Dragonfires in the capital to uphold the barrier between the mortal world and Oblivion.'],
      marks: [{ t: 'pulse', at: CITY, r: 80, tone: 'gold' }, place(CITY, imperialCity, 's'), person('uriel-septim-vii', [1580, 790], 'n', { name: uriel })],
    },
    1: {
      view: TAMRIEL,
      when: ['第三紀元 433 年', '3E 433'],
      title: ['火焰之門', 'Gates of fire'],
      text: ['皇帝一死，湮滅之門便在各省開啟。位置只是示意。', 'With the Emperor dead, gates to Oblivion opened in every province. The sites are a sketch.'],
      event: 'oblivion-crisis',
      marks: [gate(KVATCH), gate([1500, 690], 0.15), gate(ALDRUHN, 0.3), gate([1620, 380], 0.45), gate([500, 1400], 0.6), gate([2060, 1380], 0.75), gate([820, 780], 0.9), place(CITY, imperialCity, 's'), dagon],
    },
  },
  dawn: {
    0: {
      view: CYRODIIL,
      when: ['第三紀元 433 年以前', 'Before 3E 433'],
      title: ['藏在湖邊的教團', 'A cult by a lake'],
      text: ['破曉神教的據點在賽洛迪爾東部湖邊的洞窟裡。首領是曼卡·卡莫蘭。', 'The Mythic Dawn had its hiding place in a cave by a lake in eastern Cyrodiil. Mankar Camoran was its leader.'],
      marks: [{ t: 'pulse', at: SHRINE, r: 40, tone: 'red' }, place(SHRINE, ['教團據點', 'The cult’s shrine'], 'e'), place(CITY, imperialCity, 's')],
    },
    2: {
      view: CYRODIIL,
      when: ['433 年末種月 27 日', '27 Last Seed, 433'],
      title: ['一夜之間', 'In one night'],
      text: ['三位皇子遇害，皇帝死在帝都地底的密道裡。', 'Three princes were killed, and the Emperor died in the passages under the capital.'],
      event: 'oblivion-crisis',
      marks: [{ t: 'cross', at: CITY }, place(CITY, imperialCity, 's'), person('uriel-septim-vii', [1580, 790], 'n', { name: uriel, lost: true })],
    },
  },
  kvatch: {
    0: {
      view: WEST,
      when: ['第三紀元 433 年', '3E 433'],
      title: ['護符的路', 'The road of the Amulet'],
      text: ['囚犯帶著護符從帝都走到科洛爾附近的修道院，再前往科瓦奇。', 'The prisoner carried the Amulet from the capital to a priory near Chorrol, and went on to Kvatch.'],
      marks: [
        place(CITY, imperialCity, 's'),
        route([[1545, 895], [1440, 850], [1330, 830]], 'gold'),
        place([1318, 832], ['修道院', 'The priory'], 'n', { d: 0.4 }),
        route([[1300, 850], [1240, 960], [1160, 1070]], 'gold', { d: 0.6 }),
        place(KVATCH, kvatch, 's', { d: 0.9 }),
      ],
    },
    1: {
      view: WEST,
      when: ['第三紀元 433 年', '3E 433'],
      title: ['科瓦奇陷落', 'The fall of Kvatch'],
      text: ['一夜之間，魔族燒毀整座城，大部分居民喪命。', 'In a single night the Daedra burned the city, and most of its people died.'],
      marks: [gate(KVATCH, 0, 100), { t: 'cross', at: KVATCH }, place(KVATCH, kvatch, 's')],
    },
    2: {
      view: WEST,
      when: ['第三紀元 433 年', '3E 433'],
      title: ['關上第一扇門', 'The first gate is closed'],
      text: ['囚犯走進死亡大地，關上了門。最後一位繼承人馬丁在禮拜堂裡獲救。', 'The prisoner entered the Deadlands and closed the gate. Martin, the last heir, was found alive in the chapel.'],
      marks: [place(KVATCH, kvatch, 's'), person('martin-septim', [1142, 1010], 'n'), dagon],
    },
  },
  heir: {
    0: {
      view: WEST,
      when: ['第三紀元 433 年', '3E 433'],
      title: ['農夫的兒子', 'A farmer’s son'],
      text: ['馬丁一直以為自己出身農家，不知道父親就是皇帝。', 'Martin had always thought that he came from a farm, and did not know that the Emperor was his father.'],
      marks: [place(KVATCH, kvatch, 's'), person('martin-septim', [1142, 1010], 'n')],
    },
    1: {
      view: [980, 580, 1780, 1180],
      when: ['第三紀元 433 年', '3E 433'],
      title: ['撤往雪山', 'Into the mountains'],
      text: ['護符被搶走，馬丁一行退到布魯瑪附近的凌雲神殿。', 'The Amulet was stolen, and Martin fell back on Cloud Ruler Temple near Bruma.'],
      marks: [
        place(KVATCH, kvatch, 's'),
        route([[1160, 1060], [1240, 940], [1310, 840]], 'blue'),
        { t: 'cross', at: [1318, 832], d: 0.4 },
        route([[1330, 810], [1400, 730], [1455, 670]], 'blue', { d: 0.6 }),
        place(CLOUD, cloud, 'n', { d: 0.9 }),
        place(CHORROL, ['科洛爾', 'Chorrol'], 'w'),
      ],
    },
    2: {
      view: NORTH,
      when: ['第三紀元 433 年', '3E 433'],
      title: ['從教團手中奪來的書', 'A book taken from the cult'],
      text: ['英雄潛入教團據點，帶回他們的聖典。', 'The Hero found a way into the shrine and brought back the cult’s holy book.'],
      marks: [
        place(SHRINE, ['教團據點', 'The cult’s shrine'], 's'),
        route([[1775, 700], [1640, 660], [1500, 658]], 'gold', { d: 0.4 }),
        place(CLOUD, cloud, 'w', { d: 0.8 }),
      ],
    },
  },
  provinces: {
    0: {
      view: TAMRIEL,
      when: ['第三紀元 433 年', '3E 433'],
      title: ['戰火蔓延', 'The fire spreads'],
      text: ['天際東部遭到蹂躪，晨風的奧德魯恩毀於魔族之手。', 'The east of Skyrim was laid waste, and Ald’ruhn in Morrowind was destroyed.'],
      marks: [gate([1620, 380], 0, 90), land([1440, 460], ['天際', 'Skyrim']), gate(ALDRUHN, 0.3), { t: 'cross', at: ALDRUHN, d: 0.5 }, place(ALDRUHN, ['奧德魯恩', 'Ald’ruhn'], 's', { d: 0.5 })],
    },
    1: {
      view: [180, 960, 1500, 1880],
      when: ['第三紀元 433 年', '3E 433'],
      title: ['水晶塔倒塌', 'The Crystal Tower falls'],
      text: ['高精靈失去了學問與信仰的象徵。塔的位置只是示意。', 'The High Elves lost the symbol of their learning and faith. The site of the tower is a sketch.'],
      marks: [gate(CRYSTAL_TOWER, 0, 90), { t: 'cross', at: CRYSTAL_TOWER, d: 0.3 }, place(CRYSTAL_TOWER, ['水晶塔', 'Crystal Tower'], 'n', { d: 0.3 })],
    },
    2: {
      view: [1560, 900, 2560, 1800],
      when: ['第三紀元 433 年', '3E 433'],
      title: ['黑沼的說法', 'The story from Black Marsh'],
      text: ['安希雷爾宣稱，阿爾貢蜥人反攻湮滅，逼得魔族把門關上。', 'The An-Xileel claim that the Argonians attacked Oblivion itself, until the Daedra had to shut the gates.'],
      marks: [
        { t: 'region', ids: ['black-marsh'], tone: 'gold' },
        gate([2060, 1330]),
        army([[1930, 1400], [1980, 1370], [2030, 1345]], 'gold', { d: 0.4 }),
        army([[2190, 1360], [2140, 1350], [2090, 1337]], 'gold', { d: 0.5 }),
        land([2080, 1480], ['黑沼', 'Black Marsh']),
      ],
    },
  },
  bruma: {
    0: {
      view: NORTH,
      when: ['第三紀元 433 年', '3E 433'],
      title: ['下一個目標', 'The next target'],
      text: ['大袞打算在布魯瑪城外開啟巨門，摧毀城市與山上的神殿。', 'Dagon meant to open a great gate outside Bruma and destroy the city and the temple above it.'],
      marks: [place(BRUMA, bruma, 's'), place(CLOUD, cloud, 'w'), dagon],
    },
    1: {
      view: CYRODIIL,
      when: ['第三紀元 433 年', '3E 433'],
      title: ['各城的援軍', 'Help from the cities'],
      text: ['賽洛迪爾各城的守軍前來協防布魯瑪。', 'Guards from the cities of Cyrodiil came to help defend Bruma.'],
      marks: [
        army([[1310, 805], [1390, 760], [1480, 695]], 'blue'),
        army([[1770, 765], [1660, 720], [1530, 685]], 'blue', { d: 0.15 }),
        army([[1300, 1030], [1370, 880], [1485, 705]], 'blue', { d: 0.3 }),
        army([[1050, 1115], [1230, 900], [1470, 700]], 'blue', { d: 0.45 }),
        army([[1722, 1390], [1760, 1050], [1530, 700]], 'blue', { d: 0.6 }),
        place(BRUMA, bruma, 'n'),
      ],
    },
    2: {
      view: NORTH,
      when: ['第三紀元 433 年', '3E 433'],
      title: ['布魯瑪之戰', 'The battle of Bruma'],
      text: ['馬丁率軍在門前死守，英雄從門裡奪走巨印石。', 'Martin held the line before the gate while the Hero took the great sigil stone from inside.'],
      event: 'oblivion-crisis',
      marks: [gate([1560, 720], 0, 70), place(BRUMA, bruma, 'n'), person('martin-septim', [1440, 750], 'w'), army([[1470, 735], [1500, 730], [1530, 725]], 'blue', { d: 0.4 })],
    },
  },
  paradise: {
    0: {
      view: NORTH,
      when: ['第三紀元 433 年', '3E 433'],
      title: ['通往異界的門', 'A door to another world'],
      text: ['馬丁在凌雲神殿開啟通往曼卡樂園的門。那地方不在凡間地圖上。', 'At Cloud Ruler Temple Martin opened a way to Mankar’s Paradise, which lies on no mortal map.'],
      marks: [
        { t: 'pulse', at: CLOUD, r: 50, tone: 'gold' },
        place(CLOUD, cloud, 'w'),
        { t: 'inset', who: 'mankar-camoran', name: ['曼卡·卡莫蘭', 'Mankar Camoran'], where: ['樂園，凡間地圖上找不到', 'Paradise, on no mortal map'] },
        route([[1500, 640], [1640, 600], 'inset'], 'gold', { d: 0.6 }),
      ],
    },
    2: {
      view: NORTH,
      when: ['第三紀元 433 年', '3E 433'],
      title: ['護符回到馬丁手中', 'The Amulet returns'],
      text: ['曼卡被殺，樂園瓦解。馬丁終於能前往帝都點燃龍火。', 'Mankar was killed and his Paradise fell apart. Martin could go to the capital at last and light the Dragonfires.'],
      marks: [
        place(CLOUD, cloud, 'w'),
        { t: 'inset', who: 'mankar-camoran', name: ['曼卡·卡莫蘭', 'Mankar Camoran'], where: ['樂園瓦解', 'His Paradise is gone'], lost: true },
        route([[1490, 690], [1540, 780], [1570, 880]], 'blue', { d: 0.5 }),
        place(CITY, imperialCity, 's', { d: 0.9 }),
      ],
    },
  },
  avatar: {
    0: {
      view: CYRODIIL,
      when: ['第三紀元 433 年', '3E 433'],
      title: ['大袞踏進凡界', 'Dagon enters the world'],
      text: ['加冕以前，帝都各處的門同時開啟，大袞本人現身。', 'Before the coronation gates opened all over the capital, and Dagon himself appeared.'],
      event: 'oblivion-crisis',
      marks: [gate(CITY, 0, 130), place(CITY, imperialCity, 's'), person('martin-septim', [1470, 830], 'w'), person('mehrunes-dagon', [1690, 830], 'e', { d: 0.5 })],
    },
    1: {
      view: CYRODIIL,
      when: ['第三紀元 433 年', '3E 433'],
      title: ['擊碎護符', 'The Amulet is broken'],
      text: ['馬丁在至一神殿擊碎護符，化為阿卡托什的化身。', 'In the Temple of the One Martin broke the Amulet and became the living form of Akatosh.'],
      event: 'oblivion-crisis',
      marks: [{ t: 'pulse', at: CITY, r: 130, tone: 'gold' }, place(CITY, imperialCity, 's'), person('martin-septim', [1470, 830], 'w'), person('mehrunes-dagon', [1690, 830], 'e')],
    },
    2: {
      view: CYRODIIL,
      when: ['第三紀元 433 年', '3E 433'],
      title: ['石化的龍', 'A dragon of stone'],
      text: ['大袞被逐回湮滅。馬丁沒有活下來，巨龍化為石像。', 'Dagon was driven back into Oblivion. Martin did not survive, and the dragon turned to stone.'],
      marks: [place(CITY, imperialCity, 's'), person('martin-septim', [1470, 830], 'w', { lost: true }), { ...dagon, where: ['逐回湮滅', 'Driven back to Oblivion'], lost: true }],
    },
  },
  'same-year': {
    0: {
      view: WEST,
      when: ['第三紀元 433 年', '3E 433'],
      title: ['安維爾的血案', 'Blood in Anvil'],
      text: ['侍奉烏瑪瑞爾的魔族襲擊安維爾的禮拜堂。', 'Daedra in the service of Umaril attacked the chapel in Anvil.'],
      event: 'umaril-the-unfeathered-returns',
      marks: [{ t: 'cross', at: ANVIL }, place(ANVIL, ['安維爾', 'Anvil'], 'n')],
    },
    1: {
      view: CYRODIIL,
      when: ['第三紀元 433 年', '3E 433'],
      title: ['失竊的卷軸與海灣中的門', 'A stolen scroll and a door in the bay'],
      text: ['灰狐的手下從皇宮偷走上古卷軸；海灣小島上出現通往瘋神國度的門。', 'The Gray Fox had an Elder Scroll stolen from the palace. On an island in the bay a door to the mad god’s realm appeared.'],
      event: 'gray-fox-steals-an-elder-scroll',
      marks: [
        place(CITY, ['帝都：上古卷軸失竊', 'Imperial City: the stolen scroll'], 'n'),
        { t: 'pulse', at: [1700, 1190], r: 36, tone: 'gold', d: 0.4 },
        note([1700, 1240], ['通往瘋神國度的門', 'Door to the mad god’s realm'], { sea: true, d: 0.4 }),
      ],
    },
  },
  after: {
    0: {
      view: TAMRIEL,
      when: ['第四紀元元年', '4E 1'],
      title: ['新的紀元', 'A new era'],
      text: ['馬丁之死結束了第三紀元。各地的武裝團體四處搜捕破曉神教的餘黨。', 'Martin’s death closed the Third Era. Armed bands hunted down what was left of the Mythic Dawn.'],
      marks: [{ t: 'region', ids: ['cyrodiil', 'skyrim', 'high-rock', 'hammerfell', 'valenwood', 'elsweyr', 'morrowind', 'summerset', 'black-marsh'], tone: 'red' }, place(CITY, imperialCity, 's')],
    },
    1: {
      view: TAMRIEL,
      when: ['第四紀元初年', 'Early Fourth Era'],
      title: ['開始鬆動的邊緣', 'The edges give way'],
      text: ['奧卡托代理國政，黑沼不久便脫離帝國，夏暮島的梭默則日漸得勢。', 'While Ocato governed in place of an emperor, Black Marsh soon left the empire, and in Summerset the Thalmor were gaining ground.'],
      marks: [
        { t: 'region', ids: ['black-marsh'], tone: 'grey' },
        { t: 'region', ids: ['summerset'], tone: 'gold' },
        land([2060, 1370], ['黑沼', 'Black Marsh']),
        land([540, 1420], ['夏暮島', 'Summerset Isles']),
        place(CITY, imperialCity, 's'),
      ],
    },
  },
};

export default story satisfies StoryMap;
