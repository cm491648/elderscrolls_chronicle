import { army, land, note, person, place, route, type Both, type Mark, type Point, type Side, type Step, type StoryMap } from '../lib/story-marks';

const TOWER: Point = [1580, 914];
const SANCRE: Point = [1400, 760];
const SKINGRAD: Point = [1298, 1040];
const ANVIL: Point = [1036, 1130];
const GLENUMBRA: Point = [440, 600];
const BANGKORAI: Point = [898, 470];
const CANULUS: Point = [1800, 900];

const TAMRIEL = [180, 90, 2700, 1800] as const;
const CYRODIIL = [960, 580, 2120, 1340] as const;
const HEARTLAND = [1160, 640, 2000, 1200] as const;
const NORTHWEST = [330, 160, 1500, 920] as const;

const whiteGold: Both = ['白金塔', 'White-Gold Tower'];
const skingrad: Both = ['斯金格拉德', 'Skingrad'];
const cyrodiil = land([1420, 1120], ['賽洛迪爾', 'Cyrodiil']);
const tower = (side: Side, o: { d?: number } = {}): Mark<Both> => place(TOWER, whiteGold, side, o);

const story: Record<string, Record<number, Step>> = {
  opening: {
    0: {
      view: TAMRIEL,
      when: ['故事的舞台', 'The setting'],
      title: ['大陸的中央', 'The middle of the continent'],
      text: ['賽洛迪爾位在泰姆瑞爾中央。湖心島上的白金塔，是精靈與後來人類帝國的權力中心。', 'Cyrodiil lies at the center of Tamriel. White-Gold Tower, on its island in the lake, was the seat of power for elves and later for men.'],
      marks: [{ t: 'region', ids: ['cyrodiil'], tone: 'gold' }, tower('n'), land([1380, 1090], ['賽洛迪爾', 'Cyrodiil'])],
    },
    1: {
      view: CYRODIIL,
      when: ['第一紀元 243–2331 年', '1E 243–2331'],
      title: ['兩千年的帝國', 'An empire of two thousand years'],
      text: ['東邊是尼貝內河谷，西邊是科洛文高地。兩邊的差異貫穿了整個帝國的歷史。', 'In the east is the Nibenay valley, in the west the Colovian highlands. The difference between them runs through the whole history of the empire.'],
      marks: [tower('n'), land([1180, 930], ['科洛文', 'Colovia']), land([1790, 1080], ['尼貝內', 'Nibenay'])],
    },
  },
  slavery: {
    0: {
      view: CYRODIIL,
      when: ['第一紀元 243 年以前', 'Before 1E 243'],
      title: ['各自為王的城邦', 'Cities with kings of their own'],
      text: ['亞歷德人沒有統一的國家。占有白金塔的王勢力最大。', 'The Ayleids had no single state. The king who held White-Gold Tower was the most powerful.'],
      marks: [
        { t: 'region', ids: ['cyrodiil'], tone: 'gold' },
        tower('n'),
        { t: 'pulse', at: TOWER, r: 90, tone: 'gold' },
        place([1172, 968], ['米斯卡坎德', 'Miscarcand'], 's', { d: 0.4 }),
        place([1960, 1210], ['奈納拉塔', 'Nenalata'], 's', { d: 0.7 }),
      ],
    },
    2: {
      view: [1000, 260, 2160, 1200],
      when: ['第一紀元三世紀初', 'Early 3rd century of the First Era'],
      title: ['北方的人類王國', 'A kingdom of men in the north'],
      text: ['天際已有強大的人類王國，後來成為起義軍的盟友。', 'Skyrim already had a powerful kingdom of men. It would become an ally of the rebels.'],
      marks: [
        place([1500, 480], ['天際', 'Skyrim'], 'n'),
        tower('e', { d: 0.6 }),
      ],
    },
  },
  rebellion: {
    0: {
      view: HEARTLAND,
      when: ['第一紀元 242 年', '1E 242'],
      title: ['先拿下河的東岸', 'East of the river first'],
      text: ['艾萊西亞在桑卡托得到啟示，隨後起義。裴倫納爾加入後，起義軍占領尼本河以東。', 'Alessia had her vision at Sancre Tor and rose in revolt. With Pelinal the rebels won the land east of the Niben.'],
      marks: [
        place(SANCRE, ['桑卡托', 'Sancre Tor'], 'w'),
        person('alessia', [1760, 860], 'n', { d: 0.4 }),
        person('pelinal-whitestrake', [1810, 1010], 's', { d: 0.8 }),
        tower('w'),
      ],
    },
    1: {
      view: [1160, 300, 2200, 1160],
      when: ['第一紀元 243 年', '1E 243'],
      title: ['三方圍城', 'Three allies around the tower'],
      text: ['奴隸、諾德人與倒戈的亞歷德城主，一起包圍了白金塔。箭頭只表示來向。', 'Slaves, Nords and rebel Ayleid lords surrounded White-Gold Tower. The arrows show only where they came from.'],
      marks: [
        army([[1770, 880], [1700, 896], [1672, 905]], 'red'),
        army([[1480, 560], [1480, 700], [1558, 872]], 'blue', { d: 0.4 }),
        army([[1330, 960], [1430, 940], [1530, 920]], 'gold', { d: 0.8 }),
        note([1880, 850], ['奴隸', 'Slaves'], { d: 0.6 }),
        note([1480, 520], ['諾德人', 'Nords'], { d: 1 }),
        note([1300, 1000], ['亞歷德城主', 'Ayleid lords'], { d: 1.4 }),
        tower('s'),
      ],
    },
    2: {
      view: [1360, 740, 1860, 1080],
      when: ['第一紀元 243 年', '1E 243'],
      title: ['高塔易主', 'The tower falls'],
      text: ['裴倫納爾獨闖高塔，殺死巫王烏瑪瑞爾，自己也喪命。艾萊西亞自立為女皇。', 'Pelinal went in alone, killed the sorcerer-king Umaril, and died there. Alessia declared herself Empress.'],
      event: 'alessian-slave-rebellion',
      marks: [{ t: 'pulse', at: TOWER, r: 60, tone: 'gold' }, person('alessia', TOWER, 's')],
    },
  },
  covenant: {
    0: {
      view: TAMRIEL,
      when: ['第一紀元 243 年之後', 'After 1E 243'],
      title: ['兩邊的神放在一起', 'Two sets of gods made one'],
      text: ['本地百姓習慣精靈的神，天際的盟友卻痛恨它們。八聖靈是雙方的折衷。', 'Her people were used to the gods of the elves; her allies in Skyrim hated them. The Eight Divines were the compromise.'],
      marks: [
        { t: 'region', ids: ['cyrodiil'], tone: 'gold' },
        { t: 'region', ids: ['skyrim'], tone: 'blue' },
        place([1440, 430], ['諾德人的神', 'Gods of the Nords'], 'n'),
        place(TOWER, ['精靈的神', 'Gods of the elves'], 's'),
        route([[1450, 470], [1470, 640], [1550, 860]], 'blue', { d: 0.6 }),
      ],
    },
    2: {
      view: CYRODIIL,
      when: ['第一紀元 266 年以前', 'Before 1E 266'],
      title: ['仍有精靈領主的帝國', 'An empire with elven lords'],
      text: ['支持起義的亞歷德城主保住領地，以藩屬身分繼續統治。圖上只標出兩座留有名字的城。', 'Ayleid lords who had backed the revolt ruled on as vassals. Only two cities whose names survive are marked.'],
      marks: [
        person('alessia', TOWER, 'n'),
        place([1172, 968], ['米斯卡坎德', 'Miscarcand'], 's', { d: 0.4 }),
        place([1960, 1210], ['奈納拉塔', 'Nenalata'], 's', { d: 0.6 }),
        cyrodiil,
      ],
    },
  },
  prophet: {
    0: {
      view: CYRODIIL,
      when: ['四世紀初', 'Early 4th century'],
      title: ['從西岸叢林開始', 'It began in the western jungle'],
      text: ['瑪魯克在西部海岸的叢林裡傳道。教義後來在尼貝內的窮人之間扎根，《帝國袖珍指南》說是沿著北方的河運商路傳進去的。', 'Marukh preached in the coastal jungle of the west. His doctrine took root among the poor of the Nibenay; the Pocket Guide says it came down the river trade routes from the north.'],
      marks: [
        place([1110, 1160], ['瑪魯克傳道的西岸', 'The west coast of Marukh'], 's'),
        tower('n', { d: 0.6 }),
        land([1800, 1080], ['尼貝內', 'Nibenay']),
      ],
    },
    2: {
      view: TAMRIEL,
      when: ['第一紀元 361–393 年', '1E 361–393'],
      title: ['亞歷德人離開', 'The Ayleids leave'],
      text: ['教義成為法律，藩屬領地遭廢除。大部分亞歷德人逃往威木與高岩。', 'The doctrines became law and the vassal lordships were abolished. Most Ayleids fled to Valenwood and High Rock.'],
      marks: [
        { t: 'region', ids: ['cyrodiil'], tone: 'red' },
        army([[1460, 1020], [1260, 1160], [1060, 1320]], 'grey', { d: 0.3 }),
        army([[1440, 880], [1160, 740], [880, 540]], 'grey', { d: 0.5 }),
        note([980, 1420], ['威木', 'Valenwood'], { d: 1.1 }),
        note([800, 440], ['高岩', 'High Rock'], { d: 1.3 }),
        tower('e'),
      ],
    },
  },
  resistance: {
    0: {
      view: [1000, 260, 2160, 1200],
      when: ['第一紀元 461–478 年', '1E 461–478'],
      title: ['往北擴張', 'Pushing north'],
      text: ['皇帝戈里厄斯擊敗天際國王喬里克，奪走天際南部。', 'The emperor Gorieus defeated Kjoric, king of Skyrim, and took the south of the country.'],
      marks: [
        army([[1560, 880], [1470, 740], [1400, 610], [1370, 560]], 'red'),
        note([1390, 520], ['天際南部', 'Southern Skyrim'], { d: 0.9 }),
        tower('s'),
      ],
    },
    1: {
      view: [1000, 780, 1760, 1240],
      when: ['第一紀元 478 年', '1E 478'],
      title: ['隘口的埋伏', 'The ambush in the pass'],
      text: ['瑞斯拉夫把皇帝的大軍引進隘口，再引往科瓦奇的援軍。教會軍敗退。', 'Rislav drew the great army into a pass and on toward the men of Kvatch. The Order was beaten back.'],
      marks: [
        army([[1550, 920], [1450, 960], [1350, 1010]], 'red'),
        place(SKINGRAD, skingrad, 's'),
        army([[1270, 1030], [1210, 1050], [1160, 1080]], 'blue', { d: 0.6 }),
        place([1142, 1090], ['科瓦奇', 'Kvatch'], 's', { d: 1 }),
        tower('n'),
      ],
    },
    2: {
      view: NORTHWEST,
      when: ['第一紀元 482 年，另說 480 年', '1E 482, or 480'],
      title: ['格倫布拉荒原之戰', 'The battle of Glenumbra Moors'],
      text: ['精靈、諾德人與布萊頓人聯手，在西方盡頭擊潰教會大軍。', 'Elves, Nords and Bretons together broke the army of the Order at the western end of the land.'],
      event: 'battle-of-glenumbra-moors',
      marks: [
        army([[1460, 860], [1160, 740], [820, 540], [500, 600]], 'red'),
        army([[1300, 400], [900, 420], [560, 540], [480, 580]], 'blue', { d: 0.4 }),
        place(GLENUMBRA, ['格倫布拉荒原', 'Glenumbra Moors'], 's', { d: 1 }),
        { t: 'pulse', at: GLENUMBRA, r: 60, tone: 'gold', d: 1 },
        place([654, 520], ['迪仁尼的巴爾菲拉島', 'Balfiera, isle of the Direnni'], 'n', { d: 0.6 }),
      ],
    },
  },
  'east-west': {
    0: {
      view: CYRODIIL,
      when: ['五世紀起', 'From the 5th century'],
      title: ['同一個國家，兩個世界', 'One land, two worlds'],
      text: ['東邊的河谷富裕，由教會統治；西邊是高地，由戰士與地方國王掌權。', 'The eastern valley was rich and ruled by priests; the western highlands were held by warriors and local kings.'],
      marks: [
        tower('n'),
        land([1800, 1060], ['尼貝內：教會與商人', 'Nibenay: priests and merchants']),
        land([1190, 930], ['科洛文：戰士', 'Colovia: warriors']),
      ],
    },
    1: {
      view: [420, 460, 1700, 1300],
      when: ['九世紀初以前', 'Before the early 9th century'],
      title: ['西部的海上劫掠', 'The western raiders'],
      text: ['科洛文人占領沿海城市，每年出海搶劫伊利亞克灣的港口。', 'The Colovians took the coastal towns and raided the ports of the Iliac Bay each year.'],
      marks: [
        place(ANVIL, ['安維爾', 'Anvil'], 'e'),
        route([[1000, 1120], [760, 1040], [560, 860], [520, 700]], 'red', { d: 0.4, sea: true }),
        note([620, 620], ['伊利亞克灣', 'Iliac Bay'], { d: 1.2, sea: true }),
        place(SKINGRAD, skingrad, 'e', { d: 0.6 }),
      ],
    },
    2: {
      view: TAMRIEL,
      when: ['第一紀元 1029–1033 年', '1E 1029–1033'],
      title: ['海斯特拉的帝國', "Hestra's empire"],
      text: ['女皇的軍團追擊吸血鬼國王到邦科萊山口，高岩因此加入帝國；四年後又出兵黑沼。', 'The legions chased a vampire king to the pass of Bangkorai, and High Rock joined the empire. Four years later they marched into Black Marsh.'],
      marks: [
        { t: 'region', ids: ['cyrodiil', 'high-rock'], tone: 'gold' },
        army([[1130, 440], [1030, 455], [926, 470]], 'red'),
        place(BANGKORAI, ['邦科萊山口', 'Bangkorai Pass'], 's', { d: 0.8 }),
        army([[1650, 1120], [1760, 1330], [1920, 1490]], 'red', { d: 1.2 }),
        note([2060, 1560], ['黑沼', 'Black Marsh'], { d: 1.8 }),
      ],
    },
  },
  'broken-time': {
    0: {
      view: HEARTLAND,
      when: ['第一紀元約 1200 年', 'About 1E 1200'],
      title: ['塔上的舞蹈', 'The dance on the tower'],
      text: ['受選者想切除時間之神身上屬於精靈的部分。史料沒有說明是哪座塔，圖上以白金塔表示。', 'The Selectives meant to cut the elven part out of the god of time. The sources do not say which tower it was; White-Gold stands for it here.'],
      marks: [tower('s'), { t: 'pulse', at: TOWER, r: 130, tone: 'blue' }, { t: 'pulse', at: TOWER, r: 60, tone: 'gold', d: 0.5 }],
    },
    1: {
      view: TAMRIEL,
      when: ['第一紀元約 1200–2208 年', 'About 1E 1200–2208'],
      title: ['沒有先後的一千零八年', 'A thousand and eight years without order'],
      text: ['時間破碎，整個大陸都受到影響。人們只能數著墜落的八顆星過日子。', 'Time broke over the whole continent. People could only count the fall of eight stars.'],
      event: 'middle-dawn',
      marks: [
        { t: 'haze', at: [1500, 900], r: 420 },
        { t: 'haze', at: [900, 1000], r: 320, d: 0.4 },
        { t: 'haze', at: [2150, 900], r: 320, d: 0.8 },
        tower('n'),
      ],
    },
  },
  plague: {
    0: {
      view: [180, 260, 2300, 1840],
      when: ['第一紀元 2200 年', '1E 2200'],
      title: ['瘟疫登岸', 'The plague lands'],
      text: ['疫情從西部海岸往內陸蔓延，一直傳到艾斯維爾。色雷司在西南方外海，不在圖中。', 'The plague moved inland from the western coasts as far as Elsweyr. Thras lies out at sea to the southwest, off this map.'],
      marks: [
        { t: 'haze', at: [470, 640], r: 150, hot: true, d: 0.4 },
        { t: 'haze', at: [1050, 1130], r: 160, hot: true, d: 0.7 },
        { t: 'haze', at: [560, 1390], r: 170, hot: true, d: 1 },
        { t: 'haze', at: [1520, 1460], r: 170, hot: true, d: 1.4 },
        note([240, 1690], ['↙ 色雷司', '↙ Thras'], { sea: true }),
        note([1520, 1460], ['艾斯維爾', 'Elsweyr'], { d: 1.6 }),
      ],
    },
    1: {
      view: [180, 260, 2300, 1840],
      when: ['第一紀元 2241–2260 年', '1E 2241–2260'],
      title: ['聯合艦隊出征', 'The All Flags Navy sails'],
      text: ['安維爾國王班度·歐洛率領各族艦隊，把色雷司沉入海底。', 'Bendu Olo, king of Anvil, led the fleets of many peoples and sank Thras beneath the sea.'],
      event: 'thrassian-plague',
      marks: [
        place(ANVIL, ['安維爾', 'Anvil'], 'e'),
        army([[980, 1140], [620, 1190], [330, 1480], [250, 1640]], 'blue', { sea: true }),
        army([[440, 720], [330, 1000], [260, 1400], [230, 1620]], 'blue', { d: 0.4, sea: true }),
        note([240, 1720], ['↙ 色雷司', '↙ Thras'], { sea: true }),
      ],
    },
  },
  fall: {
    0: {
      view: NORTHWEST,
      when: ['第一紀元 2305–2319 年', '1E 2305–2319'],
      title: ['一樁不准舉行的婚事', 'A forbidden marriage'],
      text: ['高岩退出帝國。斯金格拉德與途歇打算聯姻，大主教出面禁止。', 'High Rock left the empire. Skingrad and Wayrest planned a marriage, and the Arch-Prelate forbade it.'],
      marks: [
        { t: 'region', ids: ['high-rock'], tone: 'blue' },
        place([730, 544], ['途歇', 'Wayrest'], 'n'),
        route([[1280, 900], [1040, 760], [760, 560]], 'gold', { d: 0.4 }),
        note([1290, 860], ['斯金格拉德方向', 'From Skingrad'], { d: 0.4 }),
      ],
    },
    1: {
      view: [330, 300, 2120, 1340],
      when: ['第一紀元 2321–2331 年', '1E 2321–2331'],
      title: ['正義戰爭', 'The War of Righteousness'],
      text: ['教會先攻打西部城邦，戰場隨後轉移到伊利亞克灣。海灣沿岸人口死了一半。', 'The Order attacked the western estates first; then the war moved to the Iliac Bay, where half the people died.'],
      marks: [
        army([[1540, 920], [1430, 970], [1330, 1026]], 'red'),
        place(SKINGRAD, skingrad, 's'),
        army([[1480, 860], [1160, 740], [820, 560]], 'red', { d: 0.6 }),
        { t: 'haze', at: [700, 560], r: 150, hot: true, d: 1.4 },
        note([760, 470], ['伊利亞克灣沿岸', 'Shores of the Iliac Bay'], { d: 1.4 }),
      ],
    },
    2: {
      view: HEARTLAND,
      when: ['第一紀元 2331 年', '1E 2331'],
      title: ['大修道院的火', 'The monastery burns'],
      text: ['東部各城倒戈，叛軍燒毀卡努勒斯湖旁的修道院。教會與帝國一起結束。湖的位置只是大概。', 'The eastern cities rose and burned the monastery at Lake Canulus. The Order ended, and the empire with it. The lake is placed only roughly.'],
      event: 'war-of-righteousness',
      marks: [
        { t: 'haze', at: CANULUS, r: 60, hot: true },
        place(CANULUS, ['卡努勒斯湖', 'Lake Canulus'], 's'),
        tower('w', { d: 0.6 }),
      ],
    },
  },
};

export default story satisfies StoryMap;
