import { army, land, note, person, place, route, type Both, type Point, type StoryMap } from '../../lib/story-marks';

const CITY: Point = [1580, 914];
const BRUMA: Point = [1502, 674];
const BRAVIL: Point = [1590, 1140];
const LEYAWIIN: Point = [1700, 1440];
const ALINOR: Point = [430, 1540];
const STROS: Point = [617, 1032];
const SENTINEL: Point = [560, 700];
const MARKARTH: Point = [1067, 404];
const SOLITUDE: Point = [1252, 206];
const WINDHELM: Point = [1676, 330];

const TAMRIEL = [180, 90, 2700, 1800] as const;
const WAR = [420, 560, 1980, 1620] as const;
const HEARTLAND = [1160, 640, 2000, 1200] as const;
const HAMMERFELL = [420, 520, 1300, 1120] as const;
const SKYRIM = [920, -20, 2060, 720] as const;
const HARBOR = [1040, 60, 1480, 360] as const;

const EMPIRE = ['cyrodiil', 'skyrim', 'high-rock', 'hammerfell'] as const;
const LEFT = ['cyrodiil', 'skyrim', 'high-rock'] as const;
const DOMINION = ['summerset', 'valenwood', 'elsweyr'] as const;

const Y171: Both = ['第四紀元 171 年霜落月 30 日', '30 Frostfall, 4E 171'];
const Y175: Both = ['第四紀元 175 年', '4E 175'];
const Y201: Both = ['第四紀元 201 年', '4E 201'];
const imperialCity = place(CITY, ['帝都', 'Imperial City'], 's');
const solitude = place(SOLITUDE, ['獨孤城', 'Solitude'], 's');
const him = (at: Point = [1580, 860], d = 0, lost = false) => person('titus-mede-ii', at, 'n', { d, lost });

const story: StoryMap = {
  opening: {
    0: {
      view: TAMRIEL,
      when: ['第四紀元初年', 'Early Fourth Era'],
      title: ['一省接一省離去', 'One province after another'],
      text: ['邁德王朝讓帝國勉強站穩。黑沼、晨風不再聽命，西南方的精靈重建了先祖神洲。', 'The Mede dynasty steadied the Empire. Black Marsh and Morrowind no longer obeyed, and in the southwest the elves rebuilt the Aldmeri Dominion.'],
      event: 'founding-of-mede-dynasty',
      marks: [
        { t: 'region', ids: EMPIRE, tone: 'red' },
        { t: 'region', ids: DOMINION, tone: 'gold' },
        imperialCity,
        land([2200, 760], ['晨風', 'Morrowind'], { d: 0.3 }),
        land([2050, 1370], ['黑沼', 'Black Marsh'], { d: 0.4 }),
        note([1080, 1420], ['先祖神洲', 'Aldmeri Dominion'], { d: 0.6 }),
      ],
    },
    1: {
      view: TAMRIEL,
      when: ['第四紀元 168 年', '4E 168'],
      title: ['新皇帝接手的帝國', 'What the new emperor inherited'],
      text: ['還算安穩的只剩賽洛迪爾、高岩與天際。落錘忙於內鬥。', 'Only Cyrodiil, High Rock and Skyrim were still secure. Hammerfell was busy fighting itself.'],
      marks: [{ t: 'region', ids: LEFT, tone: 'red' }, { t: 'region', ids: ['hammerfell'], tone: 'ash' }, land([820, 760], ['落錘', 'Hammerfell']), imperialCity, him([1580, 780], 0.4)],
    },
  },
  cart: {
    0: {
      view: TAMRIEL,
      when: Y171,
      title: ['使節的馬車', 'The envoy’s cart'],
      text: ['先祖神洲要求貢金、落錘南部，並要帝國解散刀鋒衛士、禁止崇拜塔洛斯。', 'The Dominion demanded tribute, southern Hammerfell, the end of the Blades and a ban on the worship of Talos.'],
      marks: [
        { t: 'region', ids: DOMINION, tone: 'gold' },
        route([[470, 1500], [980, 1200], [1540, 930]], 'gold', { d: 0.3 }),
        place(ALINOR, ['艾琳諾', 'Alinor'], 's'),
        imperialCity,
        note([760, 840], ['要求割讓的土地', 'The land demanded'], { d: 0.9 }),
      ],
    },
    1: {
      view: HEARTLAND,
      when: Y171,
      title: ['皇帝拒絕', 'The Emperor refuses'],
      text: ['使節掀翻馬車，一百多名刀鋒衛士的人頭滾落在地。', 'The ambassador tipped over the cart, and the heads of more than a hundred Blades rolled out.'],
      marks: [{ t: 'pulse', at: CITY, r: 80, tone: 'red' }, imperialCity, him()],
    },
    2: {
      view: WAR,
      when: ['第四紀元 171 年', '4E 171'],
      title: ['兵分兩路', 'Two armies'],
      text: ['阿冉娜莉亞攻入落錘，納里芬從南方直取賽洛迪爾。', 'Arannelya struck into Hammerfell, and Naarifin came at Cyrodiil from the south.'],
      event: 'great-war',
      marks: [
        army([[1080, 1310], [1150, 1130], [1060, 900], [940, 790]], 'gold'),
        note([1060, 1370], ['阿冉娜莉亞', 'Arannelya']),
        army([[1500, 1260], [1560, 1230], [1580, 1180]], 'gold', { d: 0.4 }),
        note([1440, 1290], ['納里芬', 'Naarifin'], { d: 0.4 }),
        imperialCity,
      ],
    },
  },
  breakout: {
    0: {
      view: [1040, 620, 2060, 1560],
      when: ['第四紀元 172–173 年', '4E 172–173'],
      title: ['三面被圍', 'Surrounded on three sides'],
      text: ['南方的城市接連失守，帝都只剩北邊一條補給線。', 'The cities of the south fell one after another, and the capital was left with a single supply line to the north.'],
      marks: [
        { t: 'cross', at: LEYAWIIN },
        place(LEYAWIIN, ['萊雅文', 'Leyawiin'], 'e'),
        { t: 'cross', at: BRAVIL, d: 0.2 },
        place(BRAVIL, ['布拉維爾', 'Bravil'], 'w', { d: 0.2 }),
        army([[1400, 1080], [1420, 990], [1460, 950]], 'gold', { d: 0.4 }),
        army([[1850, 1130], [1810, 1040], [1720, 950]], 'gold', { d: 0.6 }),
        route([[1510, 700], [1530, 770], [1572, 895]], 'red', { d: 0.8 }),
        imperialCity,
      ],
    },
    1: {
      view: HEARTLAND,
      when: ['第四紀元 174 年春天', 'Spring, 4E 174'],
      title: ['守城，或是保住軍隊', 'The city or the army'],
      text: ['精靈發動總攻。沒有一位將軍敢勸皇帝棄城，決定是他自己下的。', 'The elves threw in everything. No general dared advise giving up the city, and the emperor decided alone.'],
      marks: [
        army([[1380, 1020], [1430, 970], [1480, 935]], 'gold'),
        army([[1800, 1030], [1750, 980], [1690, 940]], 'gold', { d: 0.2 }),
        army([[1600, 1110], [1595, 1060], [1590, 1010]], 'gold', { d: 0.4 }),
        imperialCity,
        him(),
      ],
    },
    2: {
      view: HEARTLAND,
      when: ['第四紀元 174 年春天', 'Spring, 4E 174'],
      title: ['往北殺出重圍', 'Breaking out to the north'],
      text: ['第八軍團留下斷後，全軍覆沒。提圖斯與天際來的援軍會合，身後的帝都隨即陷落。', 'The Eighth Legion stayed behind and was destroyed. Titus joined the relief army from Skyrim while the city fell behind him.'],
      marks: [
        { t: 'haze', at: CITY, r: 80, hot: true },
        army([[1572, 890], [1540, 800], [1515, 710]], 'red', { d: 0.4 }),
        place(BRUMA, ['布魯瑪', 'Bruma'], 'w'),
        him([1590, 740], 0.6),
        imperialCity,
      ],
    },
  },
  'red-ring': {
    0: {
      view: HEARTLAND,
      when: ['第四紀元 174 年冬天', 'Winter, 4E 174'],
      title: ['假裝準備投降', 'Pretending to surrender'],
      text: ['梭默派人來談條件。提圖斯暗中把兵力分成西、東、北三路。', 'The Thalmor sent men to talk terms. In secret Titus divided what was left of his army into three, west, east and north.'],
      marks: [
        note([1290, 830], ['迪恰努斯', 'Decianus']),
        note([1800, 810], ['喬娜', 'Jonna'], { d: 0.2 }),
        him([1520, 720], 0.4),
        imperialCity,
      ],
    },
    1: {
      view: HEARTLAND,
      when: ['第四紀元 175 年惠雨月 30 日起', 'From 30 Rain’s Hand, 4E 175'],
      title: ['紅環合攏', 'The ring closes'],
      text: ['西路軍先攻，東路軍沿紅環大道南下。第五天帝都被圍，北方的主力攻入城中。', 'The western army struck first, and the eastern came south along the Red Ring Road. On the fifth day the city was surrounded and the main army broke in from the north.'],
      marks: [
        army([[1310, 850], [1390, 880], [1470, 910]], 'red'),
        army([[1790, 830], [1800, 930], [1740, 1030]], 'red', { d: 0.3 }),
        army([[1530, 700], [1550, 750], [1560, 805]], 'red', { d: 0.8 }),
        { t: 'pulse', at: CITY, r: 90, tone: 'gold', d: 1.2 },
        imperialCity,
      ],
    },
    2: {
      view: HEARTLAND,
      when: Y175,
      title: ['領軍的是誰', 'Who led the charge'],
      text: ['有的說皇帝親自率兵；有的說他受了傷，由一名勇士穿上他的鎧甲代替出戰。', 'One account has the emperor lead in person. In another he was wounded, and a hero fought in his armor.'],
      marks: [imperialCity, him([1500, 850]), note([1690, 850], ['被遺忘的英雄？', 'The Forgotten Hero?'], { d: 0.5 })],
    },
  },
  concordat: {
    0: {
      view: HEARTLAND,
      when: Y175,
      title: ['打贏了，也垮了', 'Won, and worn out'],
      text: ['沒有一個軍團能作戰的士兵超過半數。提圖斯在年底簽下白金協約。', 'Not one legion had more than half its soldiers fit to fight. At the end of the year Titus signed the White-Gold Concordat.'],
      event: 'white-gold-concordat',
      marks: [imperialCity, him(), { t: 'pulse', at: CITY, r: 60, tone: 'grey' }],
    },
    1: {
      view: TAMRIEL,
      when: Y175,
      title: ['四年前拒絕過的條件', 'The terms he had refused'],
      text: ['禁止崇拜塔洛斯，解散刀鋒衛士，割讓落錘南部。', 'No worship of Talos, no more Blades, and southern Hammerfell given up.'],
      marks: [
        { t: 'region', ids: DOMINION, tone: 'gold' },
        { t: 'region', ids: LEFT, tone: 'red' },
        note([760, 840], ['割讓的土地', 'The land given up'], { d: 0.4 }),
        imperialCity,
      ],
    },
    2: {
      view: TAMRIEL,
      when: ['戰後的爭論', 'The argument afterwards'],
      title: ['值不值得', 'Was it worth it'],
      text: ['有人替他辯護，說帝國換到喘息的時間；有人指出，敵人要的幾乎全都到手了。', 'His defenders say that he won the Empire time to breathe. His critics say that the enemy got almost all it had asked for.'],
      marks: [{ t: 'region', ids: DOMINION, tone: 'gold' }, { t: 'region', ids: LEFT, tone: 'red' }, him()],
    },
  },
  provinces: {
    0: {
      view: HAMMERFELL,
      when: ['第四紀元 175–180 年', '4E 175–180'],
      title: ['獨自作戰的落錘', 'Hammerfell fights alone'],
      text: ['紅衛人不肯交出土地，提圖斯宣布落錘不再是帝國行省。五年後，精靈簽約撤軍。', 'The Redguards would not give up their land, and Titus declared that Hammerfell was no longer a province. Five years later the elves signed a treaty and left.'],
      event: 'second-treaty-of-stros-mkai',
      marks: [
        { t: 'region', ids: ['hammerfell'], tone: 'ash' },
        place(SENTINEL, ['哨兵城', 'Sentinel'], 'n'),
        place(STROS, ['斯圖爾斯·邁凱', 'Stros M’Kai'], 's', { d: 0.4 }),
        army([[760, 940], [710, 990], [660, 1060]], 'gold', { d: 0.8, sea: true }),
      ],
    },
    1: {
      view: [880, 160, 1900, 1040],
      when: ['第四紀元 176 年', '4E 176'],
      title: ['馬卡斯的條件', 'The bargain at Markarth'],
      text: ['諾德民兵奪回馬卡斯城，換得公開崇拜塔洛斯。梭默質問帝都，提圖斯只好下令逮捕他們。', 'A Nord militia retook Markarth in return for the open worship of Talos. The Thalmor protested in the capital, and Titus had the men arrested.'],
      event: 'markarth-incident',
      marks: [
        { t: 'pulse', at: MARKARTH, r: 50, tone: 'red' },
        place(MARKARTH, ['馬卡斯城', 'Markarth'], 's'),
        person('ulfric-stormcloak', [1150, 345], 'e', { d: 0.3 }),
        route([[1550, 890], [1350, 700], [1088, 424]], 'red', { d: 0.8 }),
        imperialCity,
      ],
    },
    2: {
      view: SKYRIM,
      when: ['第四紀元 176 年以後', 'After 4E 176'],
      title: ['獄中的怨恨', 'A grudge in prison'],
      text: ['烏弗瑞克在獄中認定，自己為之作戰的帝國背叛了他。', 'In prison Ulfric concluded that the Empire he had fought for had betrayed him.'],
      marks: [land([1440, 460], ['天際', 'Skyrim']), person('ulfric-stormcloak', [1420, 330], 'n')],
    },
  },
  'civil-war': {
    0: {
      view: SKYRIM,
      when: Y201,
      title: ['天際叛亂', 'Skyrim rebels'],
      text: ['烏弗瑞克殺死至高王托依格，率領風暴斗篷，要讓天際脫離帝國。', 'Ulfric killed High King Torygg and led the Stormcloaks to take Skyrim out of the Empire.'],
      event: 'death-of-torygg',
      marks: [
        { t: 'cross', at: SOLITUDE },
        solitude,
        place(WINDHELM, ['風舵城', 'Windhelm'], 's'),
        person('ulfric-stormcloak', [1676, 290], 'n', { d: 0.4 }),
      ],
    },
    1: {
      view: [880, 60, 2020, 1060],
      when: Y201,
      title: ['寥寥幾個軍團', 'A handful of legions'],
      text: ['他派圖留斯將軍北上，自己盡量不介入，連表親在獨孤城的婚禮都取消出席。路線只表示方向。', 'He sent General Tullius north with a few legions and stayed out of it himself, even cancelling his visit to a cousin’s wedding in Solitude. The line shows the direction only.'],
      marks: [imperialCity, him(), army([[1540, 860], [1470, 700], [1420, 600]], 'red', { d: 0.4 }), note([1420, 550], ['圖留斯將軍', 'General Tullius'], { d: 0.7 }), solitude],
    },
  },
  katariah: {
    0: {
      view: [880, 60, 2020, 1060],
      when: Y201,
      title: ['引皇帝北上', 'Luring him north'],
      text: ['一名議員雇了黑暗兄弟會。刺客在婚禮上殺死他的表親，他果然北上。路線只表示方向。', 'A member of his own council hired the Dark Brotherhood. They killed his cousin at her wedding, and he came north. The line shows the direction only.'],
      marks: [{ t: 'cross', at: SOLITUDE }, solitude, imperialCity, route([[1560, 890], [1470, 640], [1350, 400], [1254, 208]], 'red', { d: 0.4 }), him([1590, 640], 0.8)],
    },
    1: {
      view: HARBOR,
      when: Y201,
      title: ['死的是替身', 'The wrong man'],
      text: ['刺客在城堡裡殺死的只是替身。倖存的刺客登上港外的皇帝座船，卡塔莉雅號。', 'In the castle the assassin killed only a double. The survivor of the Brotherhood boarded the emperor’s ship, the Katariah, off the harbor.'],
      marks: [solitude, { t: 'pulse', at: [1300, 200], r: 24, tone: 'red', d: 0.6 }, note([1340, 175], ['卡塔莉雅號', 'The Katariah'], { d: 0.6, sea: true })],
    },
    2: {
      view: HARBOR,
      when: Y201,
      title: ['早就在等這一天', 'He had been waiting'],
      text: ['他沒有呼救，只請求把買凶的人也殺了，然後轉過身去。', 'He did not call for help. He asked only that the man who had paid be killed as well, and turned his back.'],
      marks: [solitude, note([1330, 235], ['卡塔莉雅號', 'The Katariah'], { sea: true }), person('titus-mede-ii', [1330, 190], 'n', { d: 0.4, lost: true, sea: true })],
    },
  },
};
export default story;
