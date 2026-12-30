import { army, land, note, person, place, route, type Both, type Point, type Step, type StoryMap } from '../lib/story-marks';

const WINDHELM: Point = [1676, 330];
const WHITERUN: Point = [1424, 416];
const SOLITUDE: Point = [1252, 206];
const WINTERHOLD: Point = [1656, 185];
const THROAT: Point = [1530, 440];
const RED: Point = [2108, 450];
const TOWER: Point = [1580, 914];

const TAMRIEL = [180, 90, 2700, 1800] as const;
const SKYRIM = [920, -20, 2060, 720] as const;
const HIGH_ROCK = [340, 160, 1480, 800] as const;
const MORROWIND = [1560, 130, 2560, 910] as const;

const skyrim = land([1330, 500], ['天際', 'Skyrim']);
const windhelm: Both = ['風舵城', 'Windhelm'];
const whiterun: Both = ['白漫城', 'Whiterun'];
const solitude: Both = ['獨孤城', 'Solitude'];
const redMountain: Both = ['紅山', 'Red Mountain'];
const whiteGold: Both = ['白金塔', 'White-Gold Tower'];

const story: Record<string, Record<number, Step>> = {
  opening: {
    0: {
      view: TAMRIEL,
      when: ['第一紀元初年', 'Early First Era'],
      title: ['精靈的大陸', 'A continent of elves'],
      text: ['泰姆瑞爾大部分地方由精靈統治，只有最北邊的天際屬於人類。', 'Elves ruled most of Tamriel. Only Skyrim, in the far north, belonged to men.'],
      marks: [
        { t: 'region', ids: ['skyrim'], tone: 'blue' },
        { t: 'region', ids: ['high-rock', 'cyrodiil', 'morrowind', 'valenwood', 'summerset'], tone: 'gold' },
        land([1420, 420], ['天際', 'Skyrim']),
        place([800, 430], ['高岩', 'High Rock'], 's'),
        place([1500, 960], ['賽洛迪爾', 'Cyrodiil'], 's'),
        place([2200, 860], ['瑞斯戴恩', 'Resdayn'], 's'),
      ],
    },
  },
  crown: {
    0: {
      view: SKYRIM,
      when: ['第一紀元 143 年', '1E 143'],
      title: ['一個王國，許多領地', 'One kingdom, many holds'],
      text: ['哈拉爾德把各自為政的領地編成一個王國，以風舵城為都城。', 'Harald bound the separate holds into one kingdom, with Windhelm as its capital.'],
      event: 'harald-crowned-high-king',
      marks: [
        { t: 'region', ids: ['skyrim'], tone: 'blue' },
        person('harald', WINDHELM, 'e'),
        place(WHITERUN, whiterun, 's', { d: 0.4 }),
        place(SOLITUDE, solitude, 's', { d: 0.6 }),
        place(WINTERHOLD, ['冬堡', 'Winterhold'], 'w', { d: 0.8 }),
      ],
    },
    1: {
      view: SKYRIM,
      when: ['約第一紀元 184 年', 'About 1E 184'],
      title: ['領主集會', 'The Moot'],
      text: ['各領地的代表來到風舵城，從王室成員中選出下一任國王。', 'Delegates from the holds came to Windhelm to choose the next king from the royal house.'],
      marks: [
        place(WINDHELM, windhelm, 'e'),
        army([[1270, 226], [1440, 280], [1650, 326]], 'blue'),
        army([[1440, 410], [1540, 370], [1650, 336]], 'blue', { d: 0.2 }),
        army([[1656, 200], [1660, 250], [1672, 306]], 'blue', { d: 0.4 }),
        army([[1750, 570], [1710, 470], [1684, 356]], 'blue', { d: 0.6 }),
      ],
    },
  },
  'three-fronts': {
    0: {
      view: TAMRIEL,
      when: ['第一紀元 222–272 年', '1E 222–272'],
      title: ['往西、往東、往南', 'West, east and south'],
      text: ['弗雷格最先進攻高岩。諾德人的軍隊也往東翻進瑞斯戴恩，往南深入尼貝內河谷。', "Vrage struck at High Rock first. Nord armies also went east into Resdayn and south into the Nibenay valley."],
      marks: [
        { t: 'region', ids: ['skyrim'], tone: 'blue' },
        army([[1240, 400], [1050, 430], [850, 460]], 'blue', { d: 0.2 }),
        army([[1660, 420], [1850, 540], [2050, 800]], 'blue', { d: 0.8 }),
        army([[1580, 560], [1660, 720], [1690, 900]], 'blue', { d: 1.4 }),
        note([800, 400], ['高岩', 'High Rock'], { d: 0.8 }),
        note([2160, 840], ['瑞斯戴恩', 'Resdayn'], { d: 1.4 }),
        note([1760, 980], ['尼貝內河谷', 'Nibenay valley'], { d: 2 }),
      ],
    },
    1: {
      view: HIGH_ROCK,
      when: ['第一紀元三世紀', '3rd century of the First Era'],
      title: ['不用攻城槌的軍隊', 'An army without rams'],
      text: ['發聲者一聲吼開城門，步兵隨後衝入。諾德人往西一路打到喬爾賽河。', 'The Tongues shouted the gates open and the axemen went in. The Nords pushed west to the Bjoulsae River.'],
      marks: [
        army([[1240, 400], [1120, 430], [1000, 460], [880, 480]], 'blue'),
        note([830, 560], ['喬爾賽河一帶', 'Toward the Bjoulsae River'], { d: 1 }),
        land([700, 420], ['高岩', 'High Rock']),
      ],
    },
    2: {
      view: MORROWIND,
      when: ['約第一紀元 240 年起', 'From about 1E 240'],
      title: ['打得最久的東方', 'The long war in the east'],
      text: ['諾德人占領了大陸本土，瓦登費爾島上的鍛莫城市卻始終攻不下來。', 'The Nords took the mainland, but never the Dwemer cities on the island of Vvardenfell.'],
      marks: [
        army([[1700, 400], [1800, 520], [1930, 660], [2080, 820]], 'blue'),
        place(RED, ['瓦登費爾：鍛莫的城市', 'Vvardenfell: cities of the Dwemer'], 's', { d: 0.8 }),
      ],
    },
  },
  rule: {
    0: {
      view: TAMRIEL,
      when: ['第一紀元 240–369 年', '1E 240–369'],
      title: ['帝國的版圖', 'The empire at its height'],
      text: ['天際、高岩、瑞斯戴恩與部分尼貝內河谷。圖上以整個省份表示，實際控制的範圍較小。', 'Skyrim, High Rock, Resdayn and part of the Nibenay. Whole provinces are shaded here; the land actually held was smaller.'],
      marks: [
        { t: 'region', ids: ['skyrim', 'high-rock', 'morrowind'], tone: 'blue' },
        land([1420, 420], ['天際', 'Skyrim']),
        note([800, 400], ['高岩', 'High Rock'], { d: 0.3 }),
        note([2160, 840], ['瑞斯戴恩', 'Resdayn'], { d: 0.6 }),
        note([1720, 860], ['尼貝內', 'Nibenay'], { d: 0.9 }),
      ],
    },
    1: {
      view: HIGH_ROCK,
      when: ['第一紀元三世紀', '3rd century of the First Era'],
      title: ['認出失散的遠親', 'Lost kin'],
      text: ['高岩的布萊頓人是尼德人與精靈通婚的後代，諾德人起初把他們當成精靈。', 'The Bretons of High Rock descend from Nedes and elves. The Nords at first took them for elves.'],
      marks: [{ t: 'region', ids: ['high-rock'], tone: 'blue' }, land([760, 440], ['布萊頓人', 'The Bretons'])],
    },
    2: {
      view: [1160, 260, 2200, 1100],
      when: ['第一紀元 242–243 年', '1E 242–243'],
      title: ['南方的盟友', 'Allies in the south'],
      text: ['天際派兵南下，協助起義的奴隸攻下白金塔。兩個人類國家從此結盟。', 'Skyrim sent troops south to help the rebel slaves take White-Gold Tower. The two human states became allies.'],
      event: 'alessian-slave-rebellion',
      marks: [
        army([[1500, 520], [1470, 650], [1500, 780], [1566, 886]], 'blue'),
        person('alessia', TOWER, 'e', { d: 0.6 }),
        place([1500, 480], ['天際', 'Skyrim'], 'n'),
      ],
    },
  },
  borgas: {
    0: {
      view: [1160, 100, 2200, 1100],
      when: ['四世紀', '4th century'],
      title: ['往北傳的教義', 'A doctrine moving north'],
      text: ['艾萊西亞教會的教義從賽洛迪爾傳進天際，連至高王博加斯也成了信徒。', 'The doctrine of the Alessian Order came from Cyrodiil into Skyrim and won over High King Borgas himself.'],
      marks: [
        place(TOWER, ['艾萊西亞教會', 'The Alessian Order'], 's'),
        route([[1560, 880], [1500, 760], [1470, 640], [1520, 520], [1650, 360]], 'gold'),
        place(WINDHELM, windhelm, 'n', { d: 1 }),
      ],
    },
    1: {
      view: TAMRIEL,
      when: ['第一紀元 369 年', '1E 369'],
      title: ['勸人出兵的旅程', 'A journey to ask for war'],
      text: ['博加斯動身去賽洛迪爾，想說服盟友一起攻打木精靈的威木。', 'Borgas set out for Cyrodiil to persuade his allies to attack Valenwood, the land of the Wood Elves.'],
      marks: [
        place(WINDHELM, windhelm, 'n'),
        route([[1660, 350], [1540, 520], [1460, 640], [1520, 800], [1570, 890]], 'blue'),
        place(TOWER, ['賽洛迪爾', 'Cyrodiil'], 'e', { d: 0.8 }),
        { t: 'region', ids: ['valenwood'], tone: 'red' },
        land([1000, 1450], ['威木', 'Valenwood']),
      ],
    },
    2: {
      view: TAMRIEL,
      when: ['第一紀元 369 年', '1E 369'],
      title: ['狂獵', 'The Wild Hunt'],
      text: ['木精靈召來狂獵，在途中殺死了博加斯。地點與狂獵的路線都沒有記載，圖上的標記只是示意。', 'The Wood Elves called up the Wild Hunt, which killed Borgas on his journey. Neither the place nor the path of the Hunt is recorded; the mark only stands for his death.'],
      marks: [
        { t: 'region', ids: ['valenwood'], tone: 'red' },
        { t: 'haze', at: [1400, 930], r: 130, hot: true, d: 0.9 },
        note([1400, 930], ['博加斯死於途中', 'Borgas dies on the way'], { d: 0.9 }),
        land([1000, 1450], ['威木', 'Valenwood']),
      ],
    },
  },
  succession: {
    0: {
      view: SKYRIM,
      when: ['第一紀元 369–420 年', '1E 369–420'],
      title: ['各領地互相攻打', 'Hold against hold'],
      text: ['冬堡領主漢斯落選，內戰爆發，連風舵城也遭洗劫。', 'Jarl Hanse of Winterhold was passed over, and civil war followed. Windhelm itself was sacked.'],
      marks: [
        place(WINTERHOLD, ['冬堡：漢斯', 'Winterhold: Hanse'], 'w'),
        { t: 'pulse', at: WINDHELM, r: 60, tone: 'red', d: 0.5 },
        { t: 'cross', at: WINDHELM, d: 0.5 },
        place(WINDHELM, windhelm, 'e', { d: 0.5 }),
        { t: 'pulse', at: WHITERUN, r: 60, tone: 'red', d: 0.9 },
        place(WHITERUN, whiterun, 's', { d: 0.9 }),
        { t: 'pulse', at: SOLITUDE, r: 60, tone: 'red', d: 1.2 },
        place(SOLITUDE, solitude, 's', { d: 1.2 }),
      ],
    },
    1: {
      view: TAMRIEL,
      when: ['第一紀元 401–416 年', '1E 401–416'],
      title: ['三面的土地都丟了', 'Lost on three sides'],
      text: ['奇莫與鍛莫聯手，在紅山附近擊潰諾德大軍。高岩與尼貝內的領地也先後失去。', 'Chimer and Dwemer together broke the Nord host near Red Mountain. High Rock and the Nibenay were lost as well.'],
      event: 'first-council-expels-nords',
      marks: [
        { t: 'region', ids: ['skyrim'], tone: 'blue' },
        place(RED, redMountain, 'n'),
        { t: 'cross', at: RED },
        army([[2040, 480], [1880, 480], [1720, 420]], 'grey', { d: 0.4 }),
        army([[860, 470], [1040, 440], [1220, 410]], 'grey', { d: 0.8 }),
        army([[1690, 880], [1650, 720], [1580, 560]], 'grey', { d: 1.2 }),
      ],
    },
  },
  olaf: {
    0: {
      view: [1080, 60, 1900, 640],
      when: ['第一紀元 420 年', '1E 420'],
      title: ['關在宮裡的龍', 'A dragon in the palace'],
      text: ['奧拉夫把活捉的龍帶回白漫城。同一年，首領們推舉他為至高王。', 'Olaf brought a living dragon home to Whiterun. That year the chieftains made him High King.'],
      event: 'olaf-one-eye-becomes-high-king',
      marks: [
        place([1530, 268], ['安索爾山', 'Mount Anthor'], 'n'),
        army([[1520, 290], [1480, 350], [1436, 400]], 'gold', { d: 0.3 }),
        person('olaf-one-eye', WHITERUN, 's', { d: 1 }),
      ],
    },
    2: {
      view: SKYRIM,
      when: ['第一紀元 420–452 年', '1E 420–452'],
      title: ['始終不服的獨孤城', 'Solitude never bowed'],
      text: ['奧拉夫往西征服邊峪領。獨孤城的詩人卻寫詩罵他是騙子。', 'Olaf conquered the Reach in the west. A bard of Solitude called him a fraud in verse.'],
      marks: [
        army([[1400, 420], [1260, 420], [1100, 408]], 'blue'),
        place([1068, 406], ['邊峪領', 'The Reach'], 'n', { d: 0.8 }),
        place(SOLITUDE, solitude, 'n', { d: 1.2 }),
        person('olaf-one-eye', WHITERUN, 's'),
      ],
    },
  },
  jurgen: {
    0: {
      view: TAMRIEL,
      when: ['第一紀元 416 年之後', 'After 1E 416'],
      title: ['從紅山回來的人', 'Home from Red Mountain'],
      text: ['約根想弄懂聲音為什麼會失靈，獨自沉思了七年。', 'Jurgen wanted to know why the Voice had failed. He thought about it alone for seven years.'],
      marks: [
        place(RED, redMountain, 'n'),
        { t: 'cross', at: RED },
        army([[2040, 480], [1850, 500], [1600, 450]], 'grey', { d: 0.4 }),
        place(THROAT, ['世界之喉', 'Throat of the World'], 'w', { d: 1 }),
      ],
    },
    2: {
      view: [1180, 200, 1860, 690],
      when: ['五世紀', '5th century'],
      title: ['高吼修道院', 'High Hrothgar'],
      text: ['約根與門徒登上世界之喉，在接近山頂處建起修道院。最會打仗的一群人從此離開戰場。', "Jurgen and his disciples climbed the Throat of the World and built a monastery near the top. The kingdom's best fighters had left the field."],
      event: 'jurgen-windcaller-founds-the-way-of-the-voice',
      marks: [person('jurgen-windcaller', THROAT, 'e'), { t: 'pulse', at: THROAT, r: 70, tone: 'blue' }, place(WHITERUN, whiterun, 'w', { d: 0.5 })],
    },
  },
  order: {
    0: {
      view: SKYRIM,
      when: ['第一紀元 452 年之後', 'After 1E 452'],
      title: ['會認人的王冠', 'A crown that judges'],
      text: ['各領地的法師合力打造真實之冠。它拒絕了阿蘇恩，接受了喬里克。', 'Mages from every hold made the Crown of Verity. It refused Asurn and accepted Kjoric.'],
      marks: [skyrim, { t: 'pulse', at: WINDHELM, r: 60, tone: 'gold' }, place(WINDHELM, windhelm, 'e')],
    },
    1: {
      view: [1160, 260, 2200, 1100],
      when: ['第一紀元 478 年', '1E 478'],
      title: ['森加德戰敗', 'Defeat at Sungard'],
      text: ['喬里克戰死，教會掌控的帝國奪回天際南部。森加德的位置在圖上只是大概。', 'Kjoric fell, and the empire of the Order took back the south of Skyrim. Sungard is placed only roughly on the map.'],
      marks: [
        army([[1560, 880], [1470, 740], [1400, 610]], 'red'),
        { t: 'cross', at: [1330, 520], d: 0.9 },
        place([1330, 520], ['森加德', 'Sungard'], 'n', { d: 0.9 }),
        place(TOWER, whiteGold, 's'),
      ],
    },
    2: {
      view: TAMRIEL,
      when: ['第一紀元 482 年', '1E 482'],
      title: ['格倫布拉荒原', 'The moors of Glenumbra'],
      text: ['諾德人遠赴西方，與布萊頓人、精靈並肩擊敗教會大軍。霍格戰死。', 'The Nords marched far to the west and, beside Bretons and elves, broke the army of the Order. Hoag fell.'],
      event: 'battle-of-glenumbra-moors',
      marks: [
        army([[1640, 340], [1250, 400], [850, 470], [520, 580]], 'blue'),
        army([[1540, 900], [1180, 800], [820, 540], [500, 600]], 'red', { d: 0.4 }),
        place([440, 600], ['格倫布拉', 'Glenumbra'], 's', { d: 1.2 }),
        { t: 'pulse', at: [440, 600], r: 90, tone: 'gold', d: 1.2 },
      ],
    },
  },
  wulfharth: {
    0: {
      view: SKYRIM,
      when: ['第一紀元 482 年', '1E 482'],
      title: ['把外來的信仰燒掉', 'The foreign faith burned out'],
      text: ['武夫哈斯的第一道法令，就是恢復諾德人的古神。', "Wulfharth's first law brought back the old gods of the Nords."],
      event: 'wulfharth-restores-the-old-gods',
      marks: [{ t: 'region', ids: ['skyrim'], tone: 'blue' }, person('wulfharth', WINDHELM, 'e')],
    },
    2: {
      view: TAMRIEL,
      when: ['第一紀元 533 年之後', 'After 1E 533'],
      title: ['縮回雪山以內', 'Back within the mountains'],
      text: ['帝國成為往事。諾德人後來再次東征，又一次敗在紅山腳下。', 'The empire was over. The Nords marched east once more, and lost again at the foot of Red Mountain.'],
      marks: [
        { t: 'region', ids: ['skyrim'], tone: 'blue' },
        land([1420, 420], ['天際', 'Skyrim']),
        route([[1720, 420], [1880, 480], [2050, 470]], 'grey', { d: 0.4 }),
        place(RED, redMountain, 'n', { d: 1 }),
      ],
    },
  },
};

export default story satisfies StoryMap;
