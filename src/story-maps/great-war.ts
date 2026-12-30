import { army, land, note, person, place, route, type Both, type Point, type Step, type StoryMap } from '../lib/story-marks';

const CITY: Point = [1580, 914];
const BRUMA: Point = [1502, 674];
const ANVIL: Point = [1036, 1120];
const BRAVIL: Point = [1590, 1140];
const LEYAWIIN: Point = [1700, 1440];
const SENTINEL: Point = [560, 700];
const HEGATHE: Point = [540, 870];
const SKAVEN: Point = [880, 650];
const STROS: Point = [617, 1032];
const ALINOR: Point = [430, 1540];
const MARKARTH: Point = [1067, 404];
const WINDHELM: Point = [1676, 330];
const SOLITUDE: Point = [1252, 206];

const TAMRIEL = [180, 90, 2700, 1800] as const;
const CYRODIIL = [960, 580, 2120, 1340] as const;
const WAR = [420, 560, 1980, 1620] as const;
const HAMMERFELL = [420, 520, 1300, 1120] as const;
const HEARTLAND = [1160, 640, 2000, 1200] as const;
const SKYRIM = [920, -20, 2060, 720] as const;

const imperialCity: Both = ['帝都', 'Imperial City'];
const bruma: Both = ['布魯瑪', 'Bruma'];
const hegathe: Both = ['赫加瑟', 'Hegathe'];
const sentinel: Both = ['哨兵城', 'Sentinel'];
const skaven: Both = ['斯卡文', 'Skaven'];
const markarth: Both = ['馬卡斯城', 'Markarth'];
const naarifin: Both = ['納里芬', 'Naarifin'];
const EMPIRE = ['cyrodiil', 'skyrim', 'high-rock', 'hammerfell'] as const;
const DOMINION = ['summerset', 'valenwood', 'elsweyr'] as const;

const story: Record<string, Record<number, Step>> = {
  opening: {
    0: {
      view: TAMRIEL,
      when: ['第四紀元 168 年', '4E 168'],
      title: ['兩股勢力', 'Two powers'],
      text: ['帝國只剩四個行省，西南三省屬於先祖神洲。', 'Four provinces were left to the Empire. The three in the southwest belonged to the Aldmeri Dominion.'],
      marks: [
        { t: 'region', ids: EMPIRE, tone: 'red' },
        { t: 'region', ids: DOMINION, tone: 'gold' },
        place(CITY, imperialCity, 'n'),
        note([1080, 1420], ['先祖神洲', 'Aldmeri Dominion'], { d: 0.4 }),
      ],
    },
    1: {
      view: TAMRIEL,
      when: ['第四紀元 171–175 年', '4E 171–175'],
      title: ['四年戰爭', 'Four years of war'],
      text: ['精靈從南方攻進賽洛迪爾與落錘，帝都一度失守。', 'The elves attacked Cyrodiil and Hammerfell from the south, and for a time they held the capital.'],
      event: 'great-war',
      marks: [
        { t: 'region', ids: DOMINION, tone: 'gold' },
        army([[1560, 1360], [1660, 1200], [1600, 980]], 'gold'),
        army([[1080, 1300], [1090, 1080], [900, 800]], 'gold', { d: 0.3 }),
        { t: 'haze', at: CITY, r: 90, hot: true, d: 0.8 },
        place(CITY, imperialCity, 'n'),
      ],
    },
  },
  patience: {
    0: {
      view: [280, 960, 1900, 1800],
      when: ['第四紀元 22–29 年', '4E 22–29'],
      title: ['先祖神洲重生', 'The Dominion returns'],
      text: ['梭默在夏暮島掌權，七年後又藉政變取得威木。', 'The Thalmor took power in Summerset, and seven years later they gained Valenwood through a coup.'],
      event: 'thalmor-seize-summerset',
      marks: [
        { t: 'region', ids: ['summerset'], tone: 'gold' },
        place(ALINOR, ['艾琳諾', 'Alinor'], 'n'),
        army([[790, 1430], [880, 1410], [1000, 1380]], 'gold', { d: 0.5, sea: true }),
        land([1140, 1420], ['威木', 'Valenwood']),
      ],
    },
    1: {
      view: [280, 960, 1900, 1800],
      when: ['第四紀元 98–115 年', '4E 98–115'],
      title: ['消失的月亮', 'The missing moons'],
      text: ['月亮重現後，艾斯維爾分成兩國，追隨先祖神洲。', 'After the moons returned Elsweyr broke up into two kingdoms, and both followed the Dominion.'],
      event: 'void-nights',
      marks: [
        { t: 'region', ids: DOMINION, tone: 'gold' },
        { t: 'pulse', at: [1560, 1360], r: 120, tone: 'ash' },
        note([1540, 1250], ['阿納奎那', 'Anequina'], { d: 0.6 }),
        note([1540, 1530], ['佩勒庭', 'Pelletine'], { d: 0.8 }),
      ],
    },
    2: {
      view: TAMRIEL,
      when: ['第四紀元 168 年', '4E 168'],
      title: ['新皇帝接手的帝國', 'What the new emperor inherited'],
      text: ['晨風與黑沼也已失去。落錘名義上仍屬帝國，內部卻分裂成兩派。', 'Morrowind and Black Marsh were lost too. Hammerfell still belonged to the Empire, but it was split in two.'],
      marks: [
        { t: 'region', ids: EMPIRE, tone: 'red' },
        person('titus-mede-ii', [1580, 760], 'n'),
        place(CITY, imperialCity, 's'),
        note([780, 700], ['皇冠派與先祖派', 'Crowns and Forebears'], { d: 0.6 }),
      ],
    },
  },
  cart: {
    0: {
      view: TAMRIEL,
      when: ['第四紀元 171 年霜落月 30 日', '30 Frostfall, 4E 171'],
      title: ['使節的清單', 'The envoy’s list'],
      text: ['先祖神洲要求貢金、落錘南部，並要帝國解散刀鋒衛士、禁止崇拜塔洛斯。', 'The Dominion demanded tribute, southern Hammerfell, the end of the Blades and a ban on Talos.'],
      event: 'great-war',
      marks: [
        { t: 'region', ids: DOMINION, tone: 'gold' },
        route([[470, 1500], [980, 1200], [1540, 930]], 'gold', { d: 0.3 }),
        place(ALINOR, ['艾琳諾', 'Alinor'], 's'),
        place(CITY, imperialCity, 'n'),
        note([760, 840], ['要求割讓的土地', 'The land demanded'], { d: 0.9 }),
      ],
    },
    2: {
      view: CYRODIIL,
      when: ['第四紀元 171 年霜落月 30 日', '30 Frostfall, 4E 171'],
      title: ['皇帝拒絕', 'The Emperor refuses'],
      text: ['使節掀翻馬車，裡面是一百多名刀鋒衛士的頭顱。', 'The ambassador tipped over the cart. In it were the heads of more than a hundred agents of the Blades.'],
      marks: [
        { t: 'pulse', at: CITY, r: 90, tone: 'red' },
        person('titus-mede-ii', [1500, 830], 'w'),
        place(CITY, imperialCity, 's'),
      ],
    },
  },
  'two-roads': {
    0: {
      view: [1040, 700, 2060, 1560],
      when: ['第四紀元 171 年', '4E 171'],
      title: ['從南方來的大軍', 'The army from the south'],
      text: ['納里芬從艾斯維爾北部出兵，攻下萊雅文，圍困布拉維爾。', 'Naarifin marched out of northern Elsweyr, took Leyawiin and besieged Bravil.'],
      marks: [
        army([[1480, 1300], [1580, 1400], [1670, 1430]], 'gold'),
        army([[1500, 1260], [1560, 1230], [1580, 1180]], 'gold', { d: 0.4 }),
        note([1420, 1280], naarifin),
        { t: 'cross', at: LEYAWIIN, d: 0.6 },
        place(LEYAWIIN, ['萊雅文', 'Leyawiin'], 'e'),
        place(BRAVIL, ['布拉維爾', 'Bravil'], 'w', { d: 0.4 }),
        place(CITY, imperialCity, 'n'),
      ],
    },
    1: {
      view: [420, 560, 1500, 1500],
      when: ['第四紀元 171 年', '4E 171'],
      title: ['飢渴行軍', 'The March of Thirst'],
      text: ['阿冉娜莉亞穿過賽洛迪爾西部進入落錘，帝國軍團橫越沙漠撤退。', 'Arannelya crossed western Cyrodiil into Hammerfell, and the legions retreated through the desert.'],
      marks: [
        army([[1080, 1310], [1150, 1130], [1060, 900], [940, 790]], 'gold'),
        note([1090, 1370], ['阿冉娜莉亞', 'Arannelya']),
        army([[600, 1010], [610, 930], [590, 880]], 'gold', { sea: true, d: 0.4 }),
        route([[850, 800], [760, 740], [700, 650]], 'red', { d: 0.8 }),
        note([790, 640], ['撤退的帝國軍團', 'The retreating legions'], { d: 1 }),
      ],
    },
    2: {
      view: CYRODIIL,
      when: ['第四紀元 172 年', '4E 172'],
      title: ['兵臨帝都', 'Before the capital'],
      text: ['布拉維爾與安維爾失守，納里芬在年底抵達帝都。', 'Bravil and Anvil fell, and by the end of the year Naarifin had reached the capital.'],
      marks: [
        { t: 'cross', at: ANVIL },
        place(ANVIL, ['安維爾', 'Anvil'], 'e'),
        { t: 'cross', at: BRAVIL },
        place(BRAVIL, ['布拉維爾', 'Bravil'], 'w'),
        army([[1570, 1110], [1520, 1060], [1500, 1010]], 'gold', { d: 0.4 }),
        place(CITY, imperialCity, 'n'),
      ],
    },
  },
  siege: {
    0: {
      view: HEARTLAND,
      when: ['第四紀元 173 年', '4E 173'],
      title: ['只剩北邊的路', 'Only the road north'],
      text: ['精靈渡過大河，沿東岸推進。帝都三面受困，補給全靠布魯瑪。', 'The elves crossed the river and came up the east bank. The capital was shut in on three sides and lived by the road to Bruma.'],
      marks: [
        army([[1850, 1130], [1810, 1040], [1720, 950]], 'gold'),
        army([[1400, 1080], [1420, 990], [1460, 950]], 'gold', { d: 0.2 }),
        route([[1510, 700], [1530, 770], [1570, 880]], 'red', { d: 0.6 }),
        place(BRUMA, bruma, 'w'),
        place(CITY, imperialCity, 's'),
      ],
    },
    1: {
      view: HAMMERFELL,
      when: ['第四紀元 173 年', '4E 173'],
      title: ['兩派和解', 'The rivals make peace'],
      text: ['哨兵城的先祖派替赫加瑟解圍。斯卡文一戰，雙方都無力再進。赫加瑟、斯卡文與路線只是示意。', 'Forebears from Sentinel relieved Hegathe. At Skaven both sides fought themselves to exhaustion. Hegathe, Skaven and the route are a sketch.'],
      marks: [
        army([[560, 725], [545, 780], [540, 835]], 'red'),
        place(SENTINEL, sentinel, 'n'),
        place(HEGATHE, hegathe, 'e'),
        { t: 'haze', at: SKAVEN, r: 60, hot: true, d: 0.6 },
        place(SKAVEN, skaven, 'n', { d: 0.6 }),
      ],
    },
    2: {
      view: HEARTLAND,
      when: ['第四紀元 174 年次種月 12 日', '12 Second Seed, 4E 174'],
      title: ['帝都之劫', 'The Sack of the Imperial City'],
      text: ['提圖斯率主力往北突圍，第八軍團留下斷後，帝都陷落。', 'Titus broke out to the north with the main army. The Eighth Legion stayed behind, and the city fell.'],
      event: 'great-war',
      marks: [
        { t: 'haze', at: CITY, r: 110, hot: true },
        army([[1570, 870], [1540, 800], [1515, 710]], 'red', { d: 0.4 }),
        person('titus-mede-ii', [1390, 780], 's', { d: 0.6 }),
        place(BRUMA, bruma, 'e'),
        place(CITY, imperialCity, 's'),
      ],
    },
  },
  'red-ring': {
    0: {
      view: WAR,
      when: ['第四紀元 174 年', '4E 174'],
      title: ['悄悄離開的軍團', 'The legions slip away'],
      text: ['迪恰努斯前往賽洛迪爾，留下的老兵把阿冉娜莉亞趕回沙漠另一頭。', 'Decianus left for Cyrodiil. The veterans who stayed drove Arannelya back across the desert.'],
      marks: [
        route([[920, 660], [1120, 680], [1290, 790]], 'red'),
        note([1270, 850], ['迪恰努斯', 'Decianus'], { d: 0.6 }),
        army([[850, 670], [790, 730], [740, 800]], 'red', { d: 0.4 }),
        place(SKAVEN, skaven, 'n'),
        place(CITY, imperialCity, 'n'),
      ],
    },
    1: {
      view: HEARTLAND,
      when: ['第四紀元 174–175 年冬', 'Winter 4E 174–175'],
      title: ['藏起來的軍隊', 'Hidden armies'],
      text: ['皇帝假意求和，兵力分成三路：西邊科洛爾附近的迪恰努斯、東邊的喬娜，以及北方的主力。', 'The Emperor let the enemy hope for his surrender and split his forces in three: Decianus near Chorrol in the west, Jonna in the east, and the main army in the north.'],
      marks: [
        note([1290, 810], ['迪恰努斯', 'Decianus']),
        note([1810, 800], ['喬娜', 'Jonna'], { d: 0.3 }),
        note([1520, 675], ['皇帝的主力', 'The Emperor’s army'], { d: 0.6 }),
        place(CITY, imperialCity, 's'),
      ],
    },
    2: {
      view: HEARTLAND,
      when: ['第四紀元 175 年惠雨月 30 日起', 'From 30 Rain’s Hand, 4E 175'],
      title: ['紅環合攏', 'The ring closes'],
      text: ['迪恰努斯從西面進攻，喬娜沿東岸南下，渡河後轉向西邊。第五天包圍完成，主力從北面攻城。', 'Decianus attacked from the west. Jonna came down the eastern shore, crossed the river and turned west. On the fifth day the ring was closed, and the main army attacked from the north.'],
      event: 'great-war',
      marks: [
        army([[1310, 840], [1390, 880], [1470, 910]], 'red'),
        note([1290, 810], ['迪恰努斯', 'Decianus']),
        army([[1790, 830], [1800, 960], [1720, 1040], [1610, 1030]], 'red', { d: 0.3 }),
        note([1810, 800], ['喬娜', 'Jonna'], { d: 0.3 }),
        army([[1530, 700], [1550, 750], [1560, 805]], 'red', { d: 0.8 }),
        note([1520, 675], ['皇帝的主力', 'The Emperor’s army'], { d: 0.8 }),
        place(CITY, imperialCity, 's'),
      ],
    },
    3: {
      view: CYRODIIL,
      when: ['第四紀元 175 年', '4E 175'],
      title: ['兩個版本的英雄', 'Two versions of the hero'],
      text: ['一說皇帝親自擒下納里芬，一說是穿著他盔甲的無名戰士。', 'One account has the Emperor capture Naarifin himself. In the other it was a nameless fighter in his armor.'],
      marks: [
        person('titus-mede-ii', [1580, 830], 'n'),
        place(CITY, imperialCity, 's'),
      ],
    },
  },
  concordat: {
    0: {
      view: CYRODIIL,
      when: ['第四紀元 175 年底', 'Late 4E 175'],
      title: ['贏家求和', 'The victor asks for peace'],
      text: ['帝國僅存的兵力全在賽洛迪爾，已經無力再戰。', 'All that was left of the Empire’s army stood in Cyrodiil, and it could not fight on.'],
      event: 'white-gold-concordat',
      marks: [
        { t: 'region', ids: ['cyrodiil'], tone: 'red' },
        person('titus-mede-ii', [1580, 830], 'n'),
        place(CITY, imperialCity, 's'),
      ],
    },
    1: {
      view: TAMRIEL,
      when: ['第四紀元 175 年', '4E 175'],
      title: ['和約的條件', 'The terms'],
      text: ['禁止崇拜塔洛斯，解散刀鋒衛士，割讓落錘南部。', 'Talos was forbidden, the Blades were disbanded, and southern Hammerfell was given up.'],
      event: 'white-gold-concordat',
      marks: [
        { t: 'region', ids: EMPIRE, tone: 'red' },
        { t: 'region', ids: DOMINION, tone: 'gold' },
        { t: 'pulse', at: [760, 830], r: 120, tone: 'gold', d: 0.4 },
        note([760, 760], ['割讓的土地', 'The land given up'], { d: 0.6 }),
        place(CITY, imperialCity, 'n'),
      ],
    },
  },
  hammerfell: {
    0: {
      view: TAMRIEL,
      when: ['第四紀元 175 年', '4E 175'],
      title: ['不再是帝國的行省', 'No longer a province'],
      text: ['落錘拒絕和約，皇帝宣布與它斷絕關係。', 'Hammerfell refused the treaty, and the Emperor renounced it.'],
      marks: [
        { t: 'region', ids: ['cyrodiil', 'skyrim', 'high-rock'], tone: 'red' },
        { t: 'region', ids: DOMINION, tone: 'gold' },
        { t: 'region', ids: ['hammerfell'], tone: 'blue' },
        land([800, 720], ['落錘', 'Hammerfell'], { d: 0.4 }),
      ],
    },
    1: {
      view: HAMMERFELL,
      when: ['第四紀元 175–180 年', '4E 175–180'],
      title: ['打成平手', 'Fought to a standstill'],
      text: ['皇冠派與先祖派並肩作戰五年，先祖神洲終於撤軍。', 'Crowns and Forebears fought side by side for five years, until the Dominion withdrew.'],
      event: 'second-treaty-of-stros-mkai',
      marks: [
        { t: 'region', ids: ['hammerfell'], tone: 'blue' },
        { t: 'haze', at: [700, 820], r: 110 },
        place(SENTINEL, sentinel, 'n'),
        place(HEGATHE, hegathe, 'e'),
        place(STROS, ['斯圖爾斯·邁凱', 'Stros M’Kai'], 'e', { d: 0.5 }),
      ],
    },
  },
  betrayal: {
    0: {
      view: [900, 0, 2060, 1160],
      when: ['第四紀元 173–175 年', '4E 173–175'],
      title: ['從天際南下的軍團', 'The legions from Skyrim'],
      text: ['增援帝都、接應皇帝、擋住突圍的精靈，每一次都有諾德人。', 'They strengthened the capital, met the fleeing Emperor and stopped the elves’ breakout. Each time there were Nords among them.'],
      marks: [
        army([[1440, 500], [1470, 680], [1540, 840]], 'red'),
        army([[1660, 420], [1760, 640], [1790, 830]], 'red', { d: 0.3 }),
        land([1420, 330], ['天際', 'Skyrim']),
        place(CITY, imperialCity, 's'),
      ],
    },
    1: {
      view: TAMRIEL,
      when: ['第四紀元 175 年', '4E 175'],
      title: ['一位神成了罪名', 'A god becomes a crime'],
      text: ['許多諾德人格外敬愛的塔洛斯，在自己開創的帝國裡遭到禁止。', 'Talos, a god especially dear to many Nords, was forbidden in the Empire that he had founded.'],
      event: 'white-gold-concordat',
      marks: [
        { t: 'region', ids: ['cyrodiil', 'high-rock'], tone: 'red' },
        { t: 'region', ids: ['skyrim'], tone: 'ash', d: 0.3 },
        land([1420, 330], ['天際', 'Skyrim']),
        place(CITY, imperialCity, 'n'),
      ],
    },
    3: {
      view: SKYRIM,
      when: ['第四紀元 175 年以後', 'After 4E 175'],
      title: ['老戰友分道揚鑣', 'Comrades part ways'],
      text: ['加爾瑪認為帝國已死，瑞姬副官留在帝國軍團。', 'For Galmar the Empire was dead. Rikke stayed with the Legion.'],
      marks: [
        place(WINDHELM, ['風舵城', 'Windhelm'], 'n'),
        note([1640, 400], ['加爾瑪', 'Galmar'], { d: 0.3 }),
        place(SOLITUDE, ['獨孤城', 'Solitude'], 'w'),
        note([1290, 290], ['瑞姬副官', 'Rikke'], { d: 0.6 }),
      ],
    },
  },
  markarth: {
    0: {
      view: SKYRIM,
      when: ['第四紀元 174 年', '4E 174'],
      title: ['邊峪人的王國', 'The kingdom of the Reachmen'],
      text: ['軍團離開後，邁德納奇率邊峪人攻下馬卡斯城。', 'With the legions gone, Madanach and the Reachmen took Markarth.'],
      event: 'forsworn-uprising',
      marks: [
        { t: 'pulse', at: MARKARTH, r: 110, tone: 'blue' },
        place(MARKARTH, markarth, 'e'),
        route([[1110, 432], [1210, 590], [1290, 690]], 'red', { d: 0.4 }),
        note([1330, 600], ['離開的帝國軍團', 'The departing legions'], { d: 0.8 }),
      ],
    },
    1: {
      view: SKYRIM,
      when: ['第四紀元 176 年', '4E 176'],
      title: ['烏弗瑞克的條件', 'Ulfric’s price'],
      text: ['烏弗瑞克的民兵奪回馬卡斯城，換取公開崇拜塔洛斯。', 'Ulfric’s militia won Markarth back in exchange for the open worship of Talos.'],
      event: 'markarth-incident',
      marks: [
        army([[1290, 410], [1200, 416], [1100, 406]], 'blue'),
        person('ulfric-stormcloak', [1340, 400], 'e'),
        place(MARKARTH, markarth, 's'),
      ],
    },
    2: {
      view: TAMRIEL,
      when: ['第四紀元 176 年', '4E 176'],
      title: ['梭默的要求', 'What the Thalmor demanded'],
      text: ['梭默以開戰要脅，帝國逮捕烏弗瑞克，並准許梭默搜捕信徒。', 'The Thalmor threatened war. The Empire arrested Ulfric and let them hunt down the worshippers.'],
      marks: [
        route([[1080, 1330], [1360, 1150], [1550, 950]], 'gold'),
        route([[1560, 880], [1320, 640], [1088, 426]], 'red', { d: 0.6 }),
        place(CITY, imperialCity, 'e'),
        place(MARKARTH, markarth, 'n', { d: 0.8 }),
      ],
    },
  },
  after: {
    0: {
      view: SKYRIM,
      when: ['第四紀元 183 年', '4E 183'],
      title: ['從囚犯到領主', 'From prisoner to jarl'],
      text: ['烏弗瑞克獲釋，繼承風舵城。風暴斗篷要恢復塔洛斯信仰，脫離帝國。', 'Ulfric was released and became Jarl of Windhelm. The Stormcloaks wanted Talos back and the Empire gone.'],
      marks: [
        { t: 'pulse', at: WINDHELM, r: 70, tone: 'blue' },
        place(WINDHELM, ['風舵城', 'Windhelm'], 'n'),
        person('ulfric-stormcloak', [1610, 400], 'w', { d: 0.3 }),
      ],
    },
    1: {
      view: SKYRIM,
      when: ['第四紀元 201 年', '4E 201'],
      title: ['天際內戰', 'Civil war in Skyrim'],
      text: ['烏弗瑞克在獨孤城殺死至高王，東部各領地起兵反抗帝國。', 'Ulfric killed the High King in Solitude, and the east of Skyrim rose against the Empire.'],
      event: 'death-of-torygg',
      marks: [
        { t: 'cross', at: SOLITUDE },
        place(SOLITUDE, ['獨孤城', 'Solitude'], 'w'),
        person('ulfric-stormcloak', [1610, 400], 'w', { d: 0.3 }),
        place(WINDHELM, ['風舵城', 'Windhelm'], 'n'),
      ],
    },
    3: {
      view: TAMRIEL,
      when: ['第四紀元 201 年', '4E 201'],
      title: ['戰爭留下的版圖', 'What the war left behind'],
      text: ['落錘已經獨立，天際陷入內戰，先祖神洲仍在等待。', 'Hammerfell stood alone, Skyrim was at war with itself, and the Dominion was waiting.'],
      marks: [
        { t: 'region', ids: ['cyrodiil', 'high-rock'], tone: 'red' },
        { t: 'region', ids: ['hammerfell'], tone: 'blue' },
        { t: 'region', ids: ['skyrim'], tone: 'ash' },
        { t: 'region', ids: DOMINION, tone: 'gold' },
      ],
    },
  },
};

export default story satisfies StoryMap;
