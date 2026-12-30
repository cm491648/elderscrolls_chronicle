import { army, land, note, person, place, route, type Both, type Point, type Step, type StoryMap } from '../lib/story-marks';

const CITY: Point = [1580, 914];
const ALINOR: Point = [418, 1541];
const TOWER: Point = [540, 1440];
const FIRSTHOLD: Point = [661, 1208];
const SKYWATCH: Point = [770, 1397];
const VULKHEL: Point = [780, 1490];
const ELDEN_ROOT: Point = [1230, 1458];
const MARBRUK: Point = [1130, 1430];
const DUNE: Point = [1383, 1180];
const RIMMEN: Point = [1620, 1230];
const SENTINEL: Point = [537, 700];
const ANVIL: Point = [1040, 1122];
const MARKARTH: Point = [1067, 404];

const TAMRIEL = [180, 90, 2700, 1800] as const;
const SOUTHWEST = [280, 960, 1900, 1800] as const;
const ISLES = [270, 1090, 1270, 1760] as const;
const FOREST = [820, 1080, 1720, 1690] as const;
const CATS = [1000, 1060, 1900, 1680] as const;
const HEARTLAND = [960, 760, 2120, 1520] as const;

const alinor: Both = ['艾琳諾', 'Alinor'];
const firsthold: Both = ['第一要塞', 'Firsthold'];
const skywatch: Both = ['天望城', 'Skywatch'];
const eldenRoot: Both = ['艾爾登之根', 'Elden Root'];
const imperialCity: Both = ['帝都', 'Imperial City'];
const summerset: Both = ['夏暮島', 'Summerset Isles'];
const valenwood: Both = ['威木', 'Valenwood'];
const elsweyr: Both = ['艾斯維爾', 'Elsweyr'];
const auridon: Both = ['奧瑞頓', 'Auridon'];
const DOMINION = ['summerset', 'valenwood', 'elsweyr'] as const;
const COVENANT = ['high-rock', 'hammerfell'] as const;
const PACT = ['skyrim', 'morrowind'] as const;
const EMPIRE = ['cyrodiil', 'skyrim', 'high-rock', 'hammerfell'] as const;

const story: Record<string, Record<number, Step>> = {
  opening: {
    0: {
      view: SOUTHWEST,
      when: ['大陸西南角', 'The southwest corner'],
      title: ['三個鄰居', 'Three neighbors'],
      text: ['高精靈的群島、木精靈的雨林，以及凱季特人的草原、沙漠與叢林。', 'The isles of the High Elves, the rainforest of the Wood Elves, and the grassland, desert and jungle of the Khajiit.'],
      marks: [
        land([540, 1420], summerset),
        land([1130, 1380], valenwood, { d: 0.3 }),
        land([1560, 1400], elsweyr, { d: 0.6 }),
      ],
    },
    1: {
      view: TAMRIEL,
      when: ['第二紀元 580 年至第四紀元', '2E 580 to the Fourth Era'],
      title: ['三次結盟', 'Three times allied'],
      text: ['同一個名字，前後用了三次，領導者都是高精靈。', 'One name was used three times, and each time High Elves led the alliance.'],
      marks: [
        { t: 'region', ids: DOMINION, tone: 'gold' },
        note([1080, 1420], ['先祖神洲', 'Aldmeri Dominion'], { d: 0.4 }),
      ],
    },
  },
  queen: {
    0: {
      view: ISLES,
      when: ['第二紀元 555 年', '2E 555'],
      title: ['艾琳諾的公主', 'A princess of Alinor'],
      text: ['國王的第一個孩子艾瑞恩出生，據說全島慶祝了五十五天。', 'The king’s eldest child, Ayrenn, was born. The isles are said to have celebrated for fifty-five days.'],
      marks: [place(ALINOR, alinor, 's'), { t: 'pulse', at: ALINOR, r: 80, tone: 'gold' }],
    },
    1: {
      view: ISLES,
      when: ['第二紀元 573 年夜星月', 'Evening Star, 2E 573'],
      title: ['沒有抵達的人', 'She never arrived'],
      text: ['王室在水晶塔等候，公主卻在路上失蹤。弟弟納埃蒙後來成了王儲。', 'The royal family waited at the Crystal Tower, but the princess vanished on the way. Her brother Naemon later became heir.'],
      marks: [
        place(ALINOR, alinor, 's'),
        route([[424, 1530], [480, 1490]], 'gold', { d: 0.3 }),
        { t: 'cross', at: [490, 1482], d: 0.7 },
        place(TOWER, ['水晶塔', 'Crystal Tower'], 'e'),
      ],
    },
    2: {
      view: TAMRIEL,
      when: ['第二紀元 573–580 年', '2E 573–580'],
      title: ['七年遊歷', 'Seven years of travel'],
      text: ['她在巴爾菲拉跟迪仁尼家族習武，也到過帝都。其餘傳說，她只承認了幾件。', 'She trained with the Direnni on Balfiera and visited the Imperial City. Of the other tales she confirmed only a few.'],
      marks: [
        person('ayrenn', [900, 900], 'n'),
        note([690, 480], ['巴爾菲拉', 'Balfiera'], { d: 0.3 }),
        { t: 'pulse', at: [652, 520], r: 40, tone: 'gold', d: 0.3 },
        place(CITY, imperialCity, 's', { d: 0.6 }),
      ],
    },
    3: {
      view: SOUTHWEST,
      when: ['第二紀元 580 年霜落月 7 日', '7 Frostfall, 2E 580'],
      title: ['無人料到的女王', 'The queen nobody expected'],
      text: ['她從威木的維林港動身返鄉，宮廷趕到第一要塞迎接。', 'She set out for home from Velyn Harbor in Valenwood. The court hurried to Firsthold to meet her.'],
      marks: [
        route([[930, 1400], [820, 1300], [690, 1215]], 'gold', { sea: true }),
        note([1010, 1455], ['維林港', 'Velyn Harbor']),
        person('ayrenn', [745, 1375], 'e', { d: 0.5 }),
        place(FIRSTHOLD, firsthold, 'n'),
        place(ALINOR, alinor, 's'),
        route([[440, 1520], [540, 1360], [640, 1220]], 'blue', { d: 0.3 }),
      ],
    },
  },
  accord: {
    0: {
      view: FOREST,
      when: ['第二紀元 580 年', '2E 580'],
      title: ['黑樹液叛亂', 'The Blacksap Rebellion'],
      text: ['科洛文人從北方支持叛軍，國王艾拉丹向艾瑞恩求援後才扭轉戰局。', 'Colovians in the north backed the rebels. King Aeradan was losing until Ayrenn’s army came.'],
      marks: [
        place(ELDEN_ROOT, eldenRoot, 's'),
        army([[1200, 1120], [1220, 1220], [1230, 1330]], 'grey'),
        army([[905, 1440], [1010, 1440], [1130, 1450]], 'gold', { d: 0.5 }),
        note([1130, 1130], ['科洛文人', 'Colovians']),
      ],
    },
    1: {
      view: CATS,
      when: ['約第二紀元 560 年以後', 'After about 2E 560'],
      title: ['瘟疫與醫師', 'Plague and physicians'],
      text: ['克納哈坦流感肆虐艾斯維爾，高精靈送來醫師和物資。', 'The Knahaten Flu ravaged Elsweyr, and the High Elves sent physicians and supplies.'],
      marks: [
        { t: 'haze', at: [1560, 1400], r: 190 },
        land([1560, 1330], elsweyr),
        route([[1090, 1500], [1260, 1510], [1460, 1450]], 'gold', { d: 0.5 }),
      ],
    },
    2: {
      view: SOUTHWEST,
      when: ['第二紀元 580 年', '2E 580'],
      title: ['三方結盟', 'Three sign'],
      text: ['女王、威木國王與代表艾斯維爾的加雷什里簽訂協定，首都設在艾爾登之根。', 'The queen, the king of Valenwood and Gharesh-ri for Elsweyr signed the accord. Elden Root became the capital.'],
      marks: [
        { t: 'region', ids: DOMINION, tone: 'gold' },
        route([[430, 1535], [800, 1520], [1200, 1460]], 'gold', { d: 0.3 }),
        route([[1560, 1360], [1400, 1420], [1260, 1455]], 'gold', { d: 0.3 }),
        place(ELDEN_ROOT, eldenRoot, 's'),
      ],
    },
    3: {
      view: TAMRIEL,
      when: ['第二紀元 580 年', '2E 580'],
      title: ['目標：白金塔', 'The goal: White-Gold'],
      text: ['艾瑞恩要替精靈奪回大陸中央的高塔。', 'Ayrenn meant to win back the tower in the middle of the continent.'],
      marks: [
        { t: 'region', ids: DOMINION, tone: 'gold' },
        person('ayrenn', ELDEN_ROOT, 's'),
        route([[1260, 1400], [1400, 1150], [1550, 950]], 'gold', { d: 0.4 }),
        place(CITY, imperialCity, 'n'),
      ],
    },
  },
  veil: {
    0: {
      view: ISLES,
      when: ['第二紀元 580–582 年', '2E 580–582'],
      title: ['自家人的反對', 'Opposition at home'],
      text: ['蒙面遺族要除掉女王、趕走外族。首領的身分沒有幾個人知道。', 'The Veiled Heritance wanted the queen dead and foreigners gone. Few knew who led it.'],
      marks: [land([520, 1420], summerset), land([740, 1300], auridon), { t: 'haze', at: [730, 1310], r: 130, d: 0.4 }],
    },
    1: {
      view: [500, 1140, 1000, 1580],
      when: ['第二紀元 582 年', '2E 582'],
      title: ['女王巡島', 'The queen’s progress'],
      text: ['艾瑞恩巡視奧瑞頓，途中兩度險遭暗殺。', 'As Ayrenn traveled through Auridon, two attempts were made on her life.'],
      event: 'veiled-heritance-strikes-auridon',
      marks: [
        place(VULKHEL, ['弗克爾衛城', 'Vulkhel Guard'], 'w'),
        route([[780, 1484], [772, 1440], [770, 1405]], 'gold'),
        place(SKYWATCH, skywatch, 'e'),
        person('ayrenn', [745, 1375], 'n', { d: 0.4 }),
      ],
    },
    2: {
      view: [500, 1140, 1000, 1580],
      when: ['第二紀元 582 年', '2E 582'],
      title: ['蒙面女王的末路', 'The end of the Veiled Queen'],
      text: ['埃斯特帶著魔族大軍占領第一要塞，最後死在大袞的國度。', 'Estre took Firsthold with an army of Daedra, and died in Dagon’s realm.'],
      event: 'veiled-heritance-strikes-auridon',
      marks: [
        place(SKYWATCH, skywatch, 'e'),
        army([[765, 1380], [730, 1300], [675, 1225]], 'ash'),
        { t: 'haze', at: FIRSTHOLD, r: 70, hot: true, d: 0.6 },
        place(FIRSTHOLD, firsthold, 'n'),
      ],
    },
  },
  brother: {
    0: {
      view: FOREST,
      when: ['第二紀元 582 年', '2E 582'],
      title: ['樹根下的星象儀', 'The orrery under the roots'],
      text: ['納埃蒙搶在姊姊之前走進星象儀，被變成怪物。', 'Naemon went into the orrery before his sister and was turned into a monster.'],
      event: 'shade-of-naemon-and-the-shadow-wood',
      marks: [person('ayrenn', [1150, 1330], 'n'), place(ELDEN_ROOT, eldenRoot, 's'), { t: 'cross', at: [1262, 1440], d: 0.6 }],
    },
    1: {
      view: FOREST,
      when: ['第二紀元 582 年', '2E 582'],
      title: ['失蹤的遺體', 'The missing body'],
      text: ['佩里迪爾護送遺體到馬布魯克後失蹤，把王子變成了巫妖。', 'Pelidil brought the body to Marbruk, vanished with it, and raised the prince as a lich.'],
      event: 'shade-of-naemon-and-the-shadow-wood',
      marks: [
        place(ELDEN_ROOT, eldenRoot, 's'),
        route([[1222, 1455], [1180, 1440], [1140, 1432]], 'grey'),
        place(MARBRUK, ['馬布魯克', 'Marbruk'], 's', { d: 0.4 }),
        { t: 'haze', at: [1060, 1320], r: 110, d: 0.8 },
        note([1060, 1300], ['暗影之森', 'Shadow Wood'], { d: 0.8 }),
      ],
    },
    2: {
      view: FOREST,
      when: ['第二紀元 582 年', '2E 582'],
      title: ['森林的回答', 'The forest’s answer'],
      text: ['因達尼爾承受了黑暗，死而復生，成為新的席爾文納。', 'Indaenir took the darkness upon himself, died, and came back as the new Silvenar.'],
      event: 'shade-of-naemon-and-the-shadow-wood',
      marks: [{ t: 'pulse', at: [1060, 1320], r: 110, tone: 'gold' }, land([1140, 1420], valenwood)],
    },
  },
  soul: {
    0: {
      view: CATS,
      when: ['第二紀元 582 年', '2E 582'],
      title: ['被附身的鬃首', 'The Mane possessed'],
      text: ['阿卡祖里在前往威木的路上，被古代鬃首的惡靈附身。', 'On the road to Valenwood the spirit of an ancient Mane took hold of Akkhuz-ri.'],
      event: 'dark-mane-of-reapers-march',
      marks: [
        land([1580, 1400], elsweyr),
        route([[1520, 1300], [1430, 1230], [1350, 1200]], 'gold'),
        { t: 'haze', at: [1350, 1200], r: 60, d: 0.6 },
        note([1290, 1130], ['收割者之境', 'Reaper’s March'], { d: 0.3 }),
      ],
    },
    1: {
      view: [1100, 760, 1920, 1420],
      when: ['第二紀元 582 年', '2E 582'],
      title: ['薩恩家族', 'The Tharns'],
      text: ['賈瓦德的家族在帝都掌權，母親統治瑞曼。', 'Javad’s family was powerful in the capital, and his mother ruled Rimmen.'],
      marks: [place(CITY, imperialCity, 'n'), place(RIMMEN, ['瑞曼', 'Rimmen'], 'e', { d: 0.3 }), { t: 'pulse', at: RIMMEN, r: 50, tone: 'red', d: 0.3 }],
    },
    2: {
      view: CATS,
      when: ['第二紀元 582 年', '2E 582'],
      title: ['雙月之路', 'The path of the moons'],
      text: ['一位姊妹犧牲自己，另一位從沙丘城的神殿走完試煉，成為鬃首。', 'One sister gave herself up. The other walked the path from the temple in Dune and became the Mane.'],
      event: 'dark-mane-of-reapers-march',
      marks: [place(DUNE, ['沙丘城', 'Dune'], 's'), { t: 'pulse', at: DUNE, r: 70, tone: 'gold', d: 0.4 }],
    },
  },
  war: {
    0: {
      view: TAMRIEL,
      when: ['第二紀元 580 年以後', 'From 2E 580'],
      title: ['三面旗幟', 'Three banners'],
      text: ['三個聯盟從三個方向攻進賽洛迪爾，爭奪帝都的王座。', 'Three alliances marched into Cyrodiil from three sides to fight for the throne in the Imperial City.'],
      event: 'three-banners-war',
      marks: [
        { t: 'region', ids: DOMINION, tone: 'gold' },
        { t: 'region', ids: COVENANT, tone: 'blue' },
        { t: 'region', ids: PACT, tone: 'red' },
        note([2130, 1270], ['黑沼的協定部族', 'Pact tribes of Black Marsh']),
        army([[1400, 1190], [1470, 1100], [1530, 990]], 'gold', { d: 0.3 }),
        army([[1200, 720], [1350, 790], [1520, 890]], 'blue', { d: 0.3 }),
        army([[1980, 760], [1810, 820], [1640, 900]], 'red', { d: 0.3 }),
        place(CITY, imperialCity, 'n'),
      ],
    },
    1: {
      view: [1300, 1000, 2500, 1840],
      when: ['第二紀元 582 年', '2E 582'],
      title: ['沼澤裡的陰謀', 'A plot in the marsh'],
      text: ['先祖神洲在影沼企圖切斷阿爾貢蜥人與希思特的連結，沒有成功。', 'In Shadowfen the Dominion tried to cut the Argonians off from the Hist. It failed.'],
      event: 'dominion-strikes-at-the-hist',
      marks: [
        land([2080, 1420], ['黑沼', 'Black Marsh']),
        { t: 'pulse', at: [2050, 1220], r: 80, tone: 'gold' },
        note([2050, 1170], ['影沼', 'Shadowfen']),
      ],
    },
    2: {
      view: TAMRIEL,
      when: ['第二紀元 582 年', '2E 582'],
      title: ['海上的和談', 'Talks across the sea'],
      text: ['三方在高島談和，結果不明。這座島在大陸以西的海上，不在這張地圖內。', 'The three sides held talks on High Isle. The outcome is unknown. The island lies in the western sea, beyond this map.'],
      event: 'ascendant-order-at-high-isle',
      marks: [
        note([330, 1130], ['往高島', 'To High Isle'], { sea: true }),
        route([[800, 1240], [560, 1130], [380, 1090]], 'gold', { sea: true }),
        route([[500, 740], [420, 880], [340, 1020]], 'blue', { sea: true, d: 0.3 }),
      ],
    },
  },
  throne: {
    0: {
      view: SOUTHWEST,
      when: ['第二紀元 864 年', '2E 864'],
      title: ['敵人寫的書', 'A book by the enemy'],
      text: ['這段歷史大多出自泰伯·賽普汀帝國的宣傳書，以及一名高精靈的批註。', 'Most of this comes from a propaganda book of Tiber Septim’s empire, and from the notes a High Elf wrote in it.'],
      marks: [land([540, 1420], summerset), land([1130, 1380], valenwood)],
    },
    1: {
      view: [280, 960, 1700, 1760],
      when: ['第二紀元 830 年', '2E 830'],
      title: ['威木的王位', 'The throne of Valenwood'],
      text: ['高精靈出兵趕走科洛文人，立安納克瑟姆斯為王。', 'The High Elves drove the Colovians off and made Anaxemes king.'],
      marks: [
        { t: 'region', ids: ['summerset', 'valenwood'], tone: 'gold' },
        army([[780, 1430], [870, 1420], [960, 1400]], 'gold', { sea: true }),
        army([[1230, 1330], [1230, 1240], [1220, 1130]], 'grey', { d: 0.5 }),
        note([1130, 1120], ['科洛文人', 'Colovians'], { d: 0.5 }),
        place(ELDEN_ROOT, eldenRoot, 's'),
      ],
    },
    2: {
      view: [280, 800, 1700, 1760],
      when: ['第二紀元 830 年以後', 'After 2E 830'],
      title: ['海盜的藏身處', 'Pirate havens'],
      text: ['高精靈也想清除海盜在威木與落錘南部的藏身處。', 'The High Elves also wanted to deny pirates their havens in Valenwood and southern Hammerfell.'],
      marks: [
        { t: 'pulse', at: [930, 1470], r: 60, tone: 'gold' },
        { t: 'pulse', at: [830, 960], r: 70, tone: 'gold', d: 0.3 },
        land([540, 1420], summerset),
        note([830, 900], ['落錘南岸', 'Southern Hammerfell'], { d: 0.3 }),
      ],
    },
    3: {
      view: TAMRIEL,
      when: ['第二紀元 896 年', '2E 896'],
      title: ['巨像來到艾琳諾', 'The colossus at Alinor'],
      text: ['努米迪安從艾斯維爾出發，一小時內就攻下艾琳諾。', 'Numidium set out from Elsweyr and took Alinor within an hour.'],
      event: 'tamriel-unified-by-numidium',
      marks: [
        { t: 'region', ids: ['summerset', 'valenwood'], tone: 'gold' },
        { t: 'region', ids: ['cyrodiil', 'skyrim', 'high-rock', 'hammerfell', 'elsweyr', 'morrowind'], tone: 'red' },
        person('tiber-septim', CITY, 'n'),
        army([[1600, 1240], [1100, 1340], [440, 1530]], 'red', { d: 0.4 }),
        { t: 'cross', at: ALINOR, d: 1 },
        place(ALINOR, alinor, 's'),
      ],
    },
  },
  saviors: {
    0: {
      view: ISLES,
      when: ['第三紀元 433 年', '3E 433'],
      title: ['水晶塔倒下', 'The Crystal Tower falls'],
      text: ['魔族攻進群島。危機過後，梭默說救了大家的是他們。', 'Daedra overran the isles. Afterwards the Thalmor said that they had saved everyone.'],
      marks: [
        { t: 'haze', at: TOWER, r: 90, hot: true },
        { t: 'cross', at: TOWER, d: 0.4 },
        place(TOWER, ['水晶塔', 'Crystal Tower'], 'e'),
        land([430, 1560], summerset),
      ],
    },
    1: {
      view: SOUTHWEST,
      when: ['第四紀元初年', 'The early Fourth Era'],
      title: ['逃到安維爾的人', 'Flight to Anvil'],
      text: ['雷南多爾沒有抵達安維爾。拉森雷爾到了，並寫下《新的威脅》。', 'Rynandor never reached Anvil. Lathenil did, and he wrote Rising Threat.'],
      marks: [
        route([[650, 1493], [860, 1320], [1030, 1140]], 'blue', { sea: true }),
        place(ANVIL, ['安維爾', 'Anvil'], 'n'),
        land([500, 1420], summerset),
      ],
    },
    2: {
      view: ISLES,
      when: ['第四紀元 22 年', '4E 22'],
      title: ['推翻王室', 'The kings overthrown'],
      text: ['梭默奪下群島，改國名為艾琳諾。', 'The Thalmor took the isles and renamed the country Alinor.'],
      event: 'thalmor-seize-summerset',
      marks: [{ t: 'region', ids: ['summerset'], tone: 'gold' }, { t: 'pulse', at: ALINOR, r: 90, tone: 'ash' }, place(ALINOR, alinor, 's')],
    },
    3: {
      view: SOUTHWEST,
      when: ['第四紀元 29 年', '4E 29'],
      title: ['第三次', 'The third time'],
      text: ['與梭默結盟的木精靈在威木奪權，兩地宣布合併。', 'Wood Elves allied with the Thalmor seized Valenwood, and the two lands declared a union.'],
      event: 'thalmor-seize-summerset',
      marks: [
        { t: 'region', ids: ['summerset', 'valenwood'], tone: 'gold' },
        army([[780, 1430], [900, 1420], [1100, 1430]], 'gold', { sea: true, d: 0.3 }),
        place(ALINOR, alinor, 's'),
        place(ELDEN_ROOT, eldenRoot, 's', { d: 0.6 }),
      ],
    },
  },
  'green-fire': {
    0: {
      view: [280, 560, 1500, 1700],
      when: ['第四紀元 42 年', '4E 42'],
      title: ['逃往哨兵城', 'Refuge in Sentinel'],
      text: ['反對梭默的高精靈逃到落錘，住進哨兵城的難民區。', 'High Elves who opposed the Thalmor fled to Hammerfell and settled in Sentinel.'],
      marks: [
        { t: 'region', ids: ['summerset', 'valenwood'], tone: 'gold' },
        route([[420, 1530], [300, 1200], [390, 860], [520, 710]], 'blue', { d: 0.2 }),
        place(SENTINEL, ['哨兵城', 'Sentinel'], 'e'),
      ],
    },
    1: {
      view: [280, 420, 1130, 1060],
      when: ['第四紀元 42 年', '4E 42'],
      title: ['綠火之夜', 'The Night of Green Fire'],
      text: ['一夜之間，難民區成了廢墟。巴爾菲拉的難民也受到騷擾。', 'In a single night the refugee quarter was destroyed. Refugees on Balfiera were hounded too.'],
      marks: [
        { t: 'haze', at: SENTINEL, r: 60, hot: true },
        place(SENTINEL, ['哨兵城', 'Sentinel'], 'e'),
        { t: 'pulse', at: [652, 520], r: 30, tone: 'ash', d: 0.6 },
        note([600, 470], ['巴爾菲拉', 'Balfiera'], { d: 0.6 }),
      ],
    },
    2: {
      view: SOUTHWEST,
      when: ['第四紀元 98–100 年', '4E 98–100'],
      title: ['沒有月亮的兩年', 'Two years without moons'],
      text: ['雙月消失又重現，梭默把功勞攬到自己身上。', 'The moons vanished and came back, and the Thalmor took the credit.'],
      event: 'void-nights',
      marks: [{ t: 'haze', at: [1560, 1400], r: 200 }, land([1560, 1360], elsweyr)],
    },
    3: {
      view: SOUTHWEST,
      when: ['第四紀元 115 年', '4E 115'],
      title: ['三個地方再度會合', 'The three together again'],
      text: ['艾斯維爾分成兩國，都歸附先祖神洲。', 'Elsweyr split into two kingdoms, and both became clients of the Dominion.'],
      event: 'void-nights',
      marks: [
        { t: 'region', ids: DOMINION, tone: 'gold' },
        note([1540, 1250], ['阿納奎那', 'Anequina'], { d: 0.4 }),
        note([1540, 1530], ['佩勒庭', 'Pelletine'], { d: 0.6 }),
      ],
    },
  },
  treaties: {
    0: {
      view: TAMRIEL,
      when: ['第四紀元 171 年', '4E 171'],
      title: ['最後通牒', 'The ultimatum'],
      text: ['先祖神洲要貢金、土地，還要帝國放棄塔洛斯。', 'The Dominion demanded tribute, land and an end to the worship of Talos.'],
      event: 'great-war',
      marks: [
        { t: 'region', ids: DOMINION, tone: 'gold' },
        { t: 'region', ids: EMPIRE, tone: 'red' },
        person('titus-mede-ii', [1580, 780], 'n'),
        place(CITY, imperialCity, 's'),
        route([[440, 1520], [980, 1240], [1540, 930]], 'gold', { d: 0.3 }),
      ],
    },
    1: {
      view: HEARTLAND,
      when: ['第四紀元 174–175 年', '4E 174–175'],
      title: ['得手又失去', 'Won and lost'],
      text: ['帝國在紅環戰役中收復帝都，殲滅精靈在賽洛迪爾的主力。', 'The Empire won back its capital in the Battle of the Red Ring and destroyed the elves’ main army in Cyrodiil.'],
      event: 'great-war',
      marks: [
        army([[1560, 1380], [1640, 1200], [1595, 960]], 'gold'),
        { t: 'haze', at: CITY, r: 80, hot: true, d: 0.5 },
        { t: 'cross', at: [1560, 1010], d: 1 },
        place(CITY, imperialCity, 'n'),
      ],
    },
    2: {
      view: [280, 560, 1500, 1700],
      when: ['第四紀元 180 年', '4E 180'],
      title: ['撤出落錘', 'Out of Hammerfell'],
      text: ['落錘獨自再戰五年，先祖神洲只得撤軍。', 'Hammerfell fought on alone for five years, and the Dominion withdrew.'],
      event: 'second-treaty-of-stros-mkai',
      marks: [
        { t: 'region', ids: DOMINION, tone: 'gold' },
        { t: 'region', ids: ['hammerfell'], tone: 'blue' },
        army([[820, 900], [700, 1160], [500, 1420]], 'gold', { sea: true, d: 0.4 }),
        place([614, 1032], ['斯圖爾斯·邁凱', 'Stros M’Kai'], 'w'),
      ],
    },
  },
  robes: {
    0: {
      view: [880, -40, 1880, 700],
      when: ['第四紀元 176 年以後', 'After 4E 176'],
      title: ['執法官走進天際', 'Justiciars in Skyrim'],
      text: ['馬卡斯城的事件之後，梭默獲准在天際抓人，大使館設在西北部。', 'After the affair at Markarth the Thalmor were free to make arrests in Skyrim. Their embassy stood in the northwest.'],
      event: 'markarth-incident',
      marks: [
        place(MARKARTH, ['馬卡斯城', 'Markarth'], 'e'),
        place([1180, 225], ['梭默大使館', 'Thalmor Embassy'], 'e', { d: 0.4 }),
      ],
    },
    1: {
      view: [880, -40, 1880, 700],
      when: ['第四紀元 201 年', '4E 201'],
      title: ['最好誰也別贏', 'Better that no one wins'],
      text: ['內戰拖得愈久，對梭默愈有利。', 'The longer the civil war lasted, the better for the Thalmor.'],
      marks: [
        person('ulfric-stormcloak', [1676, 330], 's'),
        place([1252, 206], ['獨孤城：帝國軍', 'Solitude: the Legion'], 'e'),
        army([[1330, 300], [1400, 370], [1450, 410]], 'red', { d: 0.3 }),
        army([[1620, 350], [1560, 390], [1500, 410]], 'blue', { d: 0.3 }),
      ],
    },
    2: {
      view: TAMRIEL,
      when: ['第四紀元 201 年', '4E 201'],
      title: ['等待下一場戰爭', 'Waiting for the next war'],
      text: ['先祖神洲仍在梭默手中，落錘已經獨立，帝國只剩三個行省。', 'The Dominion is still in the hands of the Thalmor, Hammerfell stands alone, and the Empire is down to three provinces.'],
      marks: [
        { t: 'region', ids: DOMINION, tone: 'gold' },
        { t: 'region', ids: ['cyrodiil', 'skyrim', 'high-rock'], tone: 'red' },
        note([1080, 1420], ['先祖神洲', 'Aldmeri Dominion'], { d: 0.3 }),
      ],
    },
  },
};

export default story satisfies StoryMap;
