import { army, land, note, person, place, route, type Both, type Point, type StoryMap } from '../../lib/story-marks';

const CITY: Point = [1580, 914];
const THROAT: Point = [1520, 422];
const HROLDAN: Point = [1122, 452];
const SANCRE_TOR: Point = [1400, 760];
const STROS: Point = [617, 1032];
const MOURNHOLD: Point = [2271, 860];
const ALINOR: Point = [430, 1540];

const TAMRIEL = [180, 90, 2700, 1800] as const;
const SKYRIM = [920, -20, 2060, 720] as const;
const CYRODIIL = [960, 580, 2120, 1340] as const;
const NORTH = [560, 120, 1820, 960] as const;
const HAMMERFELL = [420, 520, 1300, 1120] as const;
const HEARTLAND = [1160, 640, 2000, 1200] as const;

const ALL = ['cyrodiil', 'skyrim', 'high-rock', 'hammerfell', 'valenwood', 'elsweyr', 'morrowind', 'summerset', 'black-marsh'] as const;
const HUMAN = ['cyrodiil', 'skyrim', 'high-rock', 'hammerfell'] as const;

const talos: Both = ['塔洛斯', 'Talos'];
const YOUTH: Both = ['第二紀元 828 年–約 850 年', '2E 828–about 850'];
const imperialCity = place(CITY, ['帝都', 'Imperial City'], 's');
const sancreTor = place(SANCRE_TOR, ['桑卡托', 'Sancre Tor'], 'w');
const skyrim = land([1440, 540], ['天際', 'Skyrim']);

const story: StoryMap = {
  opening: {
    0: {
      view: TAMRIEL,
      when: ['第二紀元 430 年以後', 'After 2E 430'],
      title: ['沒有皇帝的四百年', 'Four centuries without an emperor'],
      text: ['第二帝國瓦解後，大陸上沒有公認的皇帝，各地由不同的人類民族與精靈統治。', 'After the Second Empire fell no emperor was recognized. Men and elves each ruled their own lands.'],
      marks: [
        { t: 'haze', at: CITY, r: 220 },
        land([1600, 1060], ['賽洛迪爾', 'Cyrodiil']),
        land([1460, 380], ['天際', 'Skyrim']),
        land([760, 420], ['高岩', 'High Rock']),
        land([820, 760], ['落錘', 'Hammerfell']),
        land([2200, 760], ['晨風', 'Morrowind']),
        land([1100, 1430], ['威木', 'Valenwood']),
        land([540, 1420], ['夏暮島', 'Summerset Isles']),
      ],
    },
    1: {
      view: TAMRIEL,
      when: ['第二紀元 854 年–第三紀元 38 年', '2E 854–3E 38'],
      title: ['納入同一個帝國', 'One empire'],
      text: ['泰伯·賽普汀用四十多年把整片大陸納入帝國。他死後，人們奉他為塔洛斯。', 'In a little over forty years Tiber Septim brought the whole continent into one Empire. After his death he was worshipped as Talos.'],
      marks: [{ t: 'region', ids: ALL, tone: 'red' }, imperialCity, person('tiber-septim', [1580, 780], 'n', { d: 0.4 })],
    },
  },
  greybeards: {
    0: {
      view: SKYRIM,
      when: YOUTH,
      title: ['渡海南下的少年', 'A boy from across the sea'],
      text: ['官方說法是，他生於阿特摩拉，在天際長大。二十歲那年，他攻下古赫洛登。', 'The official story says that he was born in Atmora and grew up in Skyrim. At twenty he took Old Hrol’dan.'],
      marks: [
        note([1560, 60], ['↑ 阿特摩拉', '↑ Atmora'], { sea: true }),
        skyrim,
        { t: 'pulse', at: HROLDAN, r: 60, tone: 'red', d: 0.6 },
        place(HROLDAN, ['古赫洛登', 'Old Hrol’dan'], 's', { d: 0.6 }),
        person('tiber-septim', [1200, 395], 'n', { name: talos, d: 0.9 }),
      ],
    },
    1: {
      view: [1160, 200, 1880, 680],
      when: YOUTH,
      title: ['山上的呼喚', 'A call from the mountain'],
      text: ['灰鬍子在世界之喉喊出他的名字，說他將統治泰姆瑞爾，但必須先往南走。', 'From the Throat of the World the Greybeards spoke his name. He would rule Tamriel, they said, but first he must go south.'],
      marks: [
        { t: 'pulse', at: THROAT, r: 90, tone: 'gold' },
        place(THROAT, ['世界之喉', 'Throat of the World'], 'n'),
        person('tiber-septim', [1440, 480], 's', { name: talos, d: 0.4 }),
        army([[1500, 520], [1490, 580], [1480, 640]], 'red', { d: 1 }),
      ],
    },
    2: {
      view: [330, 200, 1480, 860],
      when: YOUTH,
      title: ['另一種出身', 'Another birth'],
      text: ['《星靈異端》說，這名青年其實是高岩阿爾凱瑞島出身的希雅提。', 'The Arcturian Heresy says that the young man was really Hjalti, from the isle of Alcaire in High Rock.'],
      marks: [land([760, 420], ['高岩', 'High Rock']), person('tiber-septim', [560, 430], 'n', { name: ['希雅提？', 'Hjalti?'], d: 0.4 }), place(HROLDAN, ['古赫洛登', 'Old Hrol’dan'], 'n')],
    },
  },
  general: {
    0: {
      view: CYRODIIL,
      when: ['不到一年之內', 'In less than a year'],
      title: ['卡利欽的將軍', 'Cuhlecain’s general'],
      text: ['塔洛斯往南來到賽洛迪爾，替西部的國王卡利欽打下半數以上的土地，也攻下帝都。', 'Talos came south to Cyrodiil. For Cuhlecain, a king in the west, he won more than half the land and the Imperial City.'],
      marks: [
        note([1260, 940], ['卡利欽的領地', 'Cuhlecain’s lands']),
        army([[1330, 950], [1430, 930], [1540, 915]], 'red', { d: 0.5 }),
        imperialCity,
        person('tiber-septim', [1420, 860], 'n', { name: talos, d: 0.4 }),
      ],
    },
    1: {
      view: [1100, 460, 1820, 1000],
      when: ['第二紀元 852 年', '2E 852'],
      title: ['要塞背後的小徑', 'The path behind the citadel'],
      text: ['天際與高岩的聯軍佔領桑卡托。他留一支弱旅在山下，自己從背後潛入。', 'The armies of Skyrim and High Rock held Sancre Tor. He left a weak force below and slipped in from behind.'],
      event: 'battle-of-sancre-tor',
      marks: [
        army([[1440, 560], [1430, 640], [1410, 735]], 'grey'),
        sancreTor,
        army([[1470, 870], [1455, 835], [1430, 795]], 'red', { d: 0.5 }),
        route([[1500, 830], [1530, 760], [1480, 715], [1418, 742]], 'red', { d: 0.9 }),
        person('tiber-septim', [1590, 780], 'e', { name: talos, d: 0.9 }),
      ],
    },
    2: {
      view: HEARTLAND,
      when: ['第二紀元 852 年', '2E 852'],
      title: ['墓中的護符', 'The amulet in the tomb'],
      text: ['桑卡托也是前朝皇帝的陵寢。他說自己在異象中看見帝王護符躺在雷曼三世的墓裡。', 'Sancre Tor was also the tomb of earlier emperors. He said that in a vision he had seen the Amulet of Kings in the tomb of Reman III.'],
      marks: [{ t: 'pulse', at: SANCRE_TOR, r: 60, tone: 'gold' }, sancreTor, person('tiber-septim', [1470, 760], 'e', { name: talos, d: 0.4 })],
    },
  },
  whisper: {
    0: {
      view: HEARTLAND,
      when: ['第二紀元 854 年', '2E 854'],
      title: ['皇宮起火', 'Fire in the palace'],
      text: ['依官方說法，刺客殺死卡利欽，也割開了塔洛斯的喉嚨。他活了下來，卻再也無法使用吼聲。', 'The official story says that an assassin killed Cuhlecain and cut Talos’s throat. He lived, but never used the Voice again.'],
      marks: [{ t: 'haze', at: CITY, r: 70, hot: true }, imperialCity, person('tiber-septim', [1680, 860], 'e', { name: talos, d: 0.6 })],
    },
    1: {
      view: CYRODIIL,
      when: ['第二紀元 854 年', '2E 854'],
      title: ['改名登基', 'A new name, a crown'],
      text: ['他以泰伯·賽普汀之名登基。替他加冕的祖林·阿克圖斯成為帝國戰鬥法師。', 'He took the throne as Tiber Septim. Zurin Arctus, who crowned him, became Imperial Battlemage.'],
      event: 'tiber-septim-crowned',
      marks: [{ t: 'region', ids: ['cyrodiil'], tone: 'red' }, imperialCity, person('tiber-septim', [1580, 860], 'n')],
    },
  },
  hammerfell: {
    0: {
      view: NORTH,
      when: ['第二紀元 862 年以前', 'Before 2E 862'],
      title: ['還沒低頭的沙漠之國', 'The desert land holds out'],
      text: ['天際與高岩歸順之後，人類王國只剩落錘。年老的至高王不讓帝國踏進一步。', 'Skyrim and High Rock had come over. Of the human kingdoms only Hammerfell was left, and its old High King let the Empire in nowhere.'],
      marks: [{ t: 'region', ids: ['cyrodiil', 'skyrim', 'high-rock'], tone: 'red' }, land([820, 760], ['落錘', 'Hammerfell']), person('tiber-septim', [1580, 860], 'n')],
    },
    1: {
      view: HAMMERFELL,
      when: ['第二紀元 862–864 年', '2E 862–864'],
      title: ['島外的海戰', 'A battle off the island'],
      text: ['先祖派以土地交換援兵。帝國艦隊在斯圖爾斯·邁凱島外擊敗皇冠派的王子。路線只表示方向。', 'The Forebears offered land for troops. Off Stros M’Kai the Imperial fleet beat the prince of the Crowns. The line shows the direction only.'],
      event: 'battle-of-hunding-bay',
      marks: [
        army([[880, 1110], [780, 1090], [670, 1060]], 'red', { sea: true }),
        { t: 'pulse', at: [640, 1060], r: 45, tone: 'red', d: 0.6 },
        place(STROS, ['斯圖爾斯·邁凱', 'Stros M’Kai'], 'w'),
        note([800, 760], ['皇冠派與先祖派', 'Crowns and Forebears']),
      ],
    },
    2: {
      view: HAMMERFELL,
      when: ['第二紀元 864 年', '2E 864'],
      title: ['平等的一省', 'A province among equals'],
      text: ['島上起事殺了總督，全省響應。泰伯親自前來簽約，承認落錘與其他行省平等。', 'The island rose and killed its governor, and the province followed. Tiber came in person and signed a treaty that made Hammerfell an equal province.'],
      event: 'stros-mkai-uprising',
      marks: [
        { t: 'pulse', at: STROS, r: 60, tone: 'gold' },
        place(STROS, ['斯圖爾斯·邁凱', 'Stros M’Kai'], 'w'),
        land([820, 760], ['落錘', 'Hammerfell']),
        person('tiber-septim', [760, 900], 'e', { d: 0.5 }),
      ],
    },
  },
  numidium: {
    0: {
      view: [1400, 260, 2600, 1100],
      when: ['第二紀元末年', 'Late in the Second Era'],
      title: ['以條約加入', 'Joined by treaty'],
      text: ['泰伯與晨風的神維威克談成停火協議，得到巨大的黃銅神像努米迪安。', 'Tiber agreed the Armistice with Vivec, one of the gods of Morrowind, and received the giant brass god Numidium.'],
      marks: [
        { t: 'region', ids: ['morrowind'], tone: 'gold' },
        person('tiber-septim', [1580, 860], 'n'),
        place(MOURNHOLD, ['哀傷之城', 'Mournhold'], 's'),
        route([[2240, 850], [1960, 820], [1592, 908]], 'gold', { d: 0.4 }),
        note([1950, 780], ['努米迪安', 'Numidium'], { d: 0.9 }),
      ],
    },
    1: {
      view: HEARTLAND,
      when: ['第二紀元 896 年以前', 'Before 2E 896'],
      title: ['代替心臟的寶石', 'A gem in place of a heart'],
      text: ['巨像原本要靠一位神的心臟驅動。祖林·阿克圖斯造出曼特拉來代替。', 'The giant had been meant to run on the heart of a god. Zurin Arctus made the Mantella to take its place.'],
      marks: [{ t: 'pulse', at: CITY, r: 60, tone: 'gold' }, imperialCity, person('tiber-septim', [1680, 860], 'e')],
    },
    2: {
      view: TAMRIEL,
      when: ['第二紀元 896 年', '2E 896'],
      title: ['走向精靈的土地', 'Into the elven lands'],
      text: ['努米迪安在艾斯維爾甦醒，夏暮島的首都不到一小時就陷落。', 'Numidium woke in Elsweyr, and the capital of Summerset fell in less than an hour.'],
      event: 'tamriel-unified-by-numidium',
      marks: [
        { t: 'region', ids: [...HUMAN, 'morrowind'], tone: 'red' },
        army([[1500, 1380], [1300, 1400], [1120, 1420]], 'gold', { d: 0.3 }),
        army([[980, 1430], [780, 1470], [520, 1520]], 'gold', { d: 0.8, sea: true }),
        place(ALINOR, ['艾琳諾', 'Alinor'], 's', { d: 1.2 }),
        note([1540, 1450], ['努米迪安', 'Numidium']),
      ],
    },
  },
  underking: {
    0: {
      view: TAMRIEL,
      when: ['約第二紀元 896 年', 'About 2E 896'],
      title: ['停不下來的巨像', 'The giant does not stop'],
      text: ['大陸統一後，泰伯仍用巨像剷除各地沒有表態的王室。後來，他失去了它。', 'With the continent united, Tiber still used the giant against royal houses that had not declared themselves. Then he lost it.'],
      marks: [{ t: 'region', ids: ALL, tone: 'red' }, { t: 'pulse', at: [1580, 900], r: 380, tone: 'gold', d: 0.4 }, person('tiber-septim', [1580, 860], 'n')],
    },
    1: {
      view: TAMRIEL,
      when: ['約第二紀元 896 年', 'About 2E 896'],
      title: ['第一種記載：祖林', 'One account: Zurin Arctus'],
      text: ['不死之王在信中說，寶石裡是他自己的心，他想奪回來，與巨像同歸於盡。', 'The Underking wrote that the heart in the gem was his own. He tried to take it back, and he and the giant destroyed each other.'],
      marks: [person('tiber-septim', [1580, 860], 's'), note([1160, 720], ['祖林·阿克圖斯，不死之王', 'Zurin Arctus, the Underking'], { d: 0.4 })],
    },
    2: {
      view: TAMRIEL,
      when: ['約第二紀元 896 年', 'About 2E 896'],
      title: ['第二種記載：武夫哈斯', 'Another account: Wulfharth'],
      text: ['《星靈異端》說，寶石收走的是武夫哈斯的心魂；征服夏暮島之後，巨像才被擊毀。', 'The Arcturian Heresy says that the gem took the heart of Wulfharth, and that the giant was destroyed after Summerset fell.'],
      marks: [person('wulfharth', [1460, 420], 'n', { lost: true }), person('tiber-septim', [1580, 860], 's', { d: 0.4 }), place(ALINOR, ['艾琳諾', 'Alinor'], 's', { d: 0.8 })],
    },
    3: {
      view: TAMRIEL,
      when: ['約第二紀元 896 年', 'About 2E 896'],
      title: ['留下的帝國', 'The Empire remained'],
      text: ['無論哪一種說法才對，泰伯都保住帝國，卻失去了巨像與戰鬥法師。', 'Whichever is true, Tiber kept the Empire but lost the giant and his battlemage.'],
      marks: [{ t: 'region', ids: ALL, tone: 'red' }, imperialCity, person('tiber-septim', [1580, 780], 'n')],
    },
  },
  reign: {
    0: {
      view: [1400, 560, 2600, 1240],
      when: ['第三紀元初年', 'Early Third Era'],
      title: ['重建帝都', 'The capital rebuilt'],
      text: ['他用稅金與晨風的黑檀礦重建帝都，把丹莫王族巴蘭茲雅接進皇宮，成年後送她回哀傷之城。', 'Taxes and the ebony of Morrowind paid for a new Imperial City. He took in Barenziah, a Dunmer princess, and later sent her back to rule Mournhold.'],
      marks: [
        imperialCity,
        person('tiber-septim', [1580, 860], 'n'),
        route([[2230, 830], [1950, 770], [1592, 908]], 'gold', { d: 0.4 }),
        route([[1592, 922], [1950, 980], [2240, 880]], 'red', { d: 1 }),
        place(MOURNHOLD, ['哀傷之城', 'Mournhold'], 'e'),
      ],
    },
    1: {
      view: HEARTLAND,
      when: ['他的晚年', 'His last years'],
      title: ['四人沒有回來', 'Four who did not return'],
      text: ['桑卡托遭邪惡侵染。他派出四名最強的刀鋒衛士，沒有一人回來。', 'An evil settled on Sancre Tor. He sent four of his strongest Blades, and none came back.'],
      marks: [{ t: 'haze', at: SANCRE_TOR, r: 60 }, sancreTor, route([[1560, 900], [1500, 840], [1420, 775]], 'red', { d: 0.4 }), imperialCity],
    },
    2: {
      view: TAMRIEL,
      when: ['第三紀元 38 年', '3E 38'],
      title: ['在位八十一年', 'Eighty-one years on the throne'],
      text: ['泰伯以一百零八歲高齡去世，把整片大陸的皇位傳給佩拉吉烏斯一世。', 'Tiber died at a hundred and eight and left the throne of a whole continent to Pelagius I.'],
      event: 'talos-ascends',
      marks: [{ t: 'region', ids: ALL, tone: 'red' }, imperialCity, person('tiber-septim', [1580, 780], 'n', { lost: true })],
    },
  },
  talos: {
    0: {
      view: TAMRIEL,
      when: ['他死後', 'After his death'],
      title: ['第九位聖靈', 'The ninth Divine'],
      text: ['信徒相信他升上艾瑟瑞斯，坐在阿卡托什的右手邊。聖靈從此有了九位。', 'The faithful believed that he rose to Aetherius and sat at the right hand of Akatosh. The Divines were now nine.'],
      marks: [
        { t: 'region', ids: ALL, tone: 'gold' },
        { t: 'inset', who: 'tiber-septim', name: talos, where: ['艾瑟瑞斯，神靈的國度', 'Aetherius, the realm of the gods'], d: 0.5 },
      ],
    },
    1: {
      view: CYRODIIL,
      when: ['第三紀元 433 年', '3E 433'],
      title: ['王朝斷絕', 'The line ends'],
      text: ['馬丁·賽普汀死後，他開創的王朝斷了血脈，再沒有人能戴上帝王護符。', 'With the death of Martin Septim his dynasty ended, and no one was left who could wear the Amulet of Kings.'],
      marks: [imperialCity, person('martin-septim', [1580, 860], 'n', { lost: true })],
    },
    2: {
      view: TAMRIEL,
      when: ['第四紀元 175 年', '4E 175'],
      title: ['被禁止的神', 'A forbidden god'],
      text: ['梭默打完大戰，逼帝國禁止崇拜塔洛斯。在天際，許多人只能私下祈禱。', 'After a great war the Thalmor forced the Empire to ban the worship of Talos. In Skyrim many could pray only in secret.'],
      marks: [{ t: 'region', ids: ['summerset', 'valenwood', 'elsweyr'], tone: 'gold' }, { t: 'region', ids: ['skyrim'], tone: 'blue' }, land([1460, 380], ['天際', 'Skyrim']), note([1080, 1420], ['梭默', 'The Thalmor'], { d: 0.4 }), imperialCity],
    },
  },
};
export default story;
