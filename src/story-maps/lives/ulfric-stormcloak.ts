import { army, land, note, person, place, route, type Both, type Point, type StoryMap } from '../../lib/story-marks';

const THROAT: Point = [1520, 422];
const WINDHELM: Point = [1676, 330];
const SOLITUDE: Point = [1252, 206];
const MARKARTH: Point = [1067, 404];
const HELGEN: Point = [1407, 578];
const WHITERUN: Point = [1424, 416];
const CITY: Point = [1580, 914];
const AMBUSH: Point = [1690, 470];

const TAMRIEL = [180, 90, 2700, 1800] as const;
const SKYRIM = [920, -20, 2060, 720] as const;
const SUMMIT = [1200, 240, 1860, 640] as const;
const SOUTHWARD = [1080, 260, 2100, 1100] as const;
const REACH = [900, 240, 1480, 620] as const;

const Y176: Both = ['第四紀元 176 年', '4E 176'];
const Y201: Both = ['第四紀元 201 年', '4E 201'];
const windhelm = place(WINDHELM, ['風舵城', 'Windhelm'], 's');
const solitude = place(SOLITUDE, ['獨孤城', 'Solitude'], 's');
const markarth = place(MARKARTH, ['馬卡斯城', 'Markarth'], 's');
const throat = place(THROAT, ['世界之喉', 'Throat of the World'], 's');
const helgen = place(HELGEN, ['海爾根', 'Helgen'], 's');
const whiterun = place(WHITERUN, ['白漫城', 'Whiterun'], 's');
const imperialCity = place(CITY, ['帝都', 'Imperial City'], 's');
const him = (at: Point = [1676, 290], d = 0) => person('ulfric-stormcloak', at, 'n', { d });

const story: StoryMap = {
  opening: {
    0: {
      view: TAMRIEL,
      when: ['第四紀元以前', 'Before the Fourth Era'],
      title: ['諾德人的行省', 'The province of the Nords'],
      text: ['天際分成九個領，領主們推選至高王，至高王再效忠帝都的皇帝。', 'Skyrim is divided into nine holds. Their jarls choose a High King, who serves the emperor in the Imperial City.'],
      marks: [{ t: 'region', ids: ['skyrim'], tone: 'blue' }, land([1420, 380], ['天際', 'Skyrim']), imperialCity],
    },
    1: {
      view: TAMRIEL,
      when: ['第四紀元', 'Fourth Era'],
      title: ['容不下塔洛斯的精靈', 'Elves who would not suffer Talos'],
      text: ['西南方的梭默日漸強盛。烏弗瑞克在這個時代出生，父親是風舵城的領主。', 'In the southwest the Thalmor grew stronger. Ulfric was born in these years, the son of the Jarl of Windhelm.'],
      marks: [
        { t: 'region', ids: ['summerset', 'valenwood', 'elsweyr'], tone: 'gold' },
        note([1080, 1420], ['梭默', 'The Thalmor']),
        windhelm,
        him([1660, 200], 0.5),
      ],
    },
  },
  pupil: {
    0: {
      view: SUMMIT,
      when: ['約第四紀元 161 年', 'About 4E 161'],
      title: ['被灰鬍子選中', 'Chosen by the Greybeards'],
      text: ['烏弗瑞克還是少年時，就被召到世界之喉上的高吼修道院。', 'While still a boy Ulfric was called to High Hrothgar, on the Throat of the World.'],
      marks: [windhelm, route([[1660, 345], [1610, 380], [1535, 415]], 'blue', { d: 0.4 }), throat, person('ulfric-stormcloak', [1520, 385], 'n', { d: 1.2 })],
    },
    1: {
      view: SUMMIT,
      when: ['約第四紀元 161–171 年', 'About 4E 161–171'],
      title: ['山上十年', 'Ten years on the mountain'],
      text: ['他準備成為灰鬍子的一員。灰鬍子相信吼聲只該用來敬拜神靈，從不過問山下的事。', 'He was to become a Greybeard. They hold that the Voice is for worship alone, and take no part in the world below.'],
      marks: [{ t: 'pulse', at: THROAT, r: 60, tone: 'blue' }, throat, person('ulfric-stormcloak', [1520, 385], 'n')],
    },
    2: {
      view: SOUTHWARD,
      when: ['第四紀元 171 年', '4E 171'],
      title: ['下山從軍', 'Down to war'],
      text: ['浩大戰爭爆發，他放下修行，加入帝國軍團。路線只表示方向。', 'When the Great War broke out he gave up his training and joined the Imperial Legion. The line shows the direction only.'],
      event: 'great-war',
      marks: [throat, route([[1520, 440], [1500, 600], [1530, 760], [1572, 895]], 'blue', { d: 0.3 }), him([1420, 640], 0.6), imperialCity],
    },
  },
  captive: {
    0: {
      view: SOUTHWARD,
      when: ['第四紀元 171–175 年', '4E 171–175'],
      title: ['被俘', 'Taken prisoner'],
      text: ['他在帝都一帶被俘，受過酷刑後開了口。審問官說，帝都就是因為他才陷落。', 'He was captured in the fighting around the Imperial City, and under torture he talked. His interrogator told him that the city fell because of it.'],
      marks: [{ t: 'haze', at: CITY, r: 80, hot: true }, imperialCity, him([1480, 850], 0.4)],
    },
    1: {
      view: SOUTHWARD,
      when: ['第四紀元 171–175 年', '4E 171–175'],
      title: ['一句謊話', 'A lie'],
      text: ['城在他招供之前就已經失守。梭默故意讓他逃走，因為這個人日後還有用處。', 'The city had fallen before he said a word. The Thalmor let him escape, because he might be useful later.'],
      marks: [imperialCity, him([1590, 740], 0.6)],
    },
    2: {
      view: [1160, 640, 2000, 1200],
      when: ['第四紀元 175 年', '4E 175'],
      title: ['反攻帝都', 'The counterattack'],
      text: ['帝國分三路奪回帝都。東邊這一路大多是諾德人。', 'The Empire came from three sides to win its capital back. The army in the east was made up mostly of Nords.'],
      event: 'great-war',
      marks: [
        army([[1310, 850], [1390, 880], [1470, 910]], 'red'),
        army([[1790, 830], [1800, 930], [1740, 1030]], 'red', { d: 0.2 }),
        army([[1530, 700], [1550, 750], [1560, 805]], 'red', { d: 0.4 }),
        imperialCity,
      ],
    },
    3: {
      view: SOUTHWARD,
      when: ['第四紀元 173–175 年', '4E 173–175'],
      title: ['一批接一批南下', 'Legion after legion'],
      text: ['天際的軍團先增援帝都，隔年又南下接應皇帝。反攻時，諾德人渡河合圍，用盾牆擋住突圍的精靈。', 'Troops from Skyrim came to strengthen the capital, and others the next year to meet the Emperor. In the counterattack the Nords crossed the river and stopped the elves’ breakout with a wall of shields.'],
      marks: [
        army([[1440, 560], [1470, 700], [1530, 800]], 'red'),
        army([[1790, 830], [1800, 930], [1740, 1030], [1620, 1040]], 'red', { d: 0.4 }),
        imperialCity,
        land([1500, 400], ['天際', 'Skyrim']),
      ],
    },
    4: {
      view: SOUTHWARD,
      when: ['第四紀元 175 年底', 'Late 4E 175'],
      title: ['拿信仰換和平', 'A faith for a peace'],
      text: ['皇帝簽下和約，禁止崇拜塔洛斯。替他奪回帝都的諾德人，失去了自己的神。', 'The emperor signed the treaty and forbade the worship of Talos. The Nords who had won his capital back lost their god.'],
      event: 'white-gold-concordat',
      marks: [
        { t: 'region', ids: ['skyrim'], tone: 'ash' },
        imperialCity,
        person('titus-mede-ii', [1660, 830], 'n', { d: 0.4 }),
        land([1500, 400], ['天際', 'Skyrim']),
      ],
    },
    5: {
      view: SKYRIM,
      when: ['第四紀元 175 年以後', 'After 4E 175'],
      title: ['回到陌生的家鄉', 'A homeland grown strange'],
      text: ['烏弗瑞克回到天際。他不願再為帝國流血。', 'Ulfric came home to Skyrim. He would not bleed for the Empire again.'],
      marks: [windhelm, him([1676, 290], 0.4)],
    },
  },
  markarth: {
    0: {
      view: REACH,
      when: Y176,
      title: ['失守兩年的石城', 'A city two years lost'],
      text: ['邊峪人起事，趕走馬卡斯城的諾德領主。帝國抽不出兵力，領主便來找烏弗瑞克。', 'The Reachmen had risen and driven out the Nord jarl of Markarth. The Empire had no troops to spare, and the jarl turned to Ulfric.'],
      event: 'forsworn-uprising',
      marks: [{ t: 'pulse', at: MARKARTH, r: 50, tone: 'grey' }, markarth, land([1170, 470], ['邊峪領', 'The Reach']), him([1280, 380], 0.4)],
    },
    1: {
      view: REACH,
      when: Y176,
      title: ['用吼聲攻城', 'The Voice against the walls'],
      text: ['民兵攻破城門。帝國軍團隨後到來，直到同意讓人自由崇拜塔洛斯，他才開門。', 'His militia broke in. When the legion came, he kept the gates shut until it too agreed to the free worship of Talos.'],
      event: 'markarth-incident',
      marks: [army([[1290, 410], [1200, 416], [1100, 406]], 'blue'), markarth, him([1150, 345], 0.6)],
    },
    2: {
      view: [880, 160, 1900, 1040],
      when: Y176,
      title: ['帝國的牢房', 'An Imperial cell'],
      text: ['梭默威脅再度開戰，帝國回過頭來逮捕了烏弗瑞克和他的部下。', 'The Thalmor threatened war again, and the Empire turned around and arrested Ulfric and his men.'],
      marks: [markarth, imperialCity, route([[1550, 890], [1350, 700], [1088, 424]], 'red', { d: 0.4 }), him([1150, 345])],
    },
    3: {
      view: REACH,
      when: Y176,
      title: ['兩種說法', 'Two accounts'],
      text: ['《馬卡斯之熊》指控他濫殺；他的追隨者說，這是一次光榮的收復。', 'The Bear of Markarth accuses him of slaughter. His followers call it a glorious liberation.'],
      marks: [markarth, him([1150, 345])],
    },
  },
  throne: {
    0: {
      view: SKYRIM,
      when: ['第四紀元 183 年', '4E 183'],
      title: ['獄中寫的悼詞', 'A eulogy from prison'],
      text: ['父親霍格去世，他不能送葬，只能託人把悼詞偷帶出去。', 'His father Hoag died. Unable to attend the funeral, he had a eulogy smuggled out of prison.'],
      marks: [{ t: 'cross', at: WINDHELM }, windhelm],
    },
    1: {
      view: SKYRIM,
      when: ['第四紀元 183 年', '4E 183'],
      title: ['伊斯格拉謨的王座', 'The throne of Ysgramor'],
      text: ['他獲釋回到風舵城，人群高喊著要公道、要開戰，把他推上領主的位子。', 'He came home to a city in mourning. The crowd called for justice and war, and made him Jarl.'],
      marks: [{ t: 'pulse', at: WINDHELM, r: 60, tone: 'blue' }, windhelm, him(undefined, 0.4)],
    },
    2: {
      view: SKYRIM,
      when: ['第四紀元 183 年以後', 'After 4E 183'],
      title: ['風暴斗篷', 'The Stormcloaks'],
      text: ['他當年的民兵主張恢復對塔洛斯的崇拜，讓天際脫離帝國。起初響應的人不多。', 'His old militia wanted the worship of Talos restored and Skyrim out of the Empire. At first few joined them.'],
      marks: [windhelm, him(), land([1420, 480], ['天際', 'Skyrim'])],
    },
    3: {
      view: [1480, 160, 2000, 520],
      when: ['第四紀元 183 年以後', 'After 4E 183'],
      title: ['城裡的外人', 'Strangers in the city'],
      text: ['阿爾貢蜥人只能待在碼頭，丹莫擠在破敗的灰民區，受到欺侮也得不到他的過問。', 'The Argonians had to stay on the docks. The Dunmer crowded into the run-down Gray Quarter, and he did nothing about their mistreatment.'],
      marks: [windhelm, note([1770, 300], ['碼頭：阿爾貢蜥人', 'Docks: Argonians'], { d: 0.3, sea: true }), note([1770, 390], ['灰民區：丹莫', 'Gray Quarter: Dunmer'], { d: 0.5 }), him()],
    },
  },
  'high-king': {
    0: {
      view: SKYRIM,
      when: Y201,
      title: ['領主集會', 'The Moot'],
      text: ['至高王去世，烏弗瑞克在會上大談獨立。領主們依慣例推選先王的兒子托依格。', 'The High King died, and at the Moot Ulfric spoke of independence. The jarls chose the late king’s son, Torygg, as was their custom.'],
      marks: [solitude, windhelm, him()],
    },
    1: {
      view: SKYRIM,
      when: ['第四紀元 201 年初', 'Early 4E 201'],
      title: ['到獨孤城求見', 'To Solitude'],
      text: ['宮廷以為他要勸國王獨立，他提出的卻是決鬥。', 'The court thought that he had come to urge independence. He demanded a duel instead.'],
      marks: [windhelm, route([[1650, 340], [1467, 330], [1290, 230]], 'blue', { d: 0.3 }), him([1470, 290], 0.8), solitude],
    },
    2: {
      view: SKYRIM,
      when: ['第四紀元 201 年初', 'Early 4E 201'],
      title: ['國王之死', 'The death of a king'],
      text: ['他以吼聲擊倒托依格，奪走他的性命，隨後逃出城門。帝國稱這是謀殺。', 'He struck Torygg down with the Voice, killed him and escaped through the gates. The Empire called it murder.'],
      event: 'death-of-torygg',
      marks: [{ t: 'cross', at: SOLITUDE }, solitude, route([[1290, 230], [1467, 330], [1650, 340]], 'blue', { d: 0.5 }), windhelm],
    },
  },
  block: {
    0: {
      view: SKYRIM,
      when: ['第四紀元 201 年末種月 15 日', '15 Last Seed, 4E 201'],
      title: ['中了埋伏', 'The ambush'],
      text: ['東部各領支持他，西部支持帝國。圖留斯將軍在風舵城南方抓到了他。位置只是示意。', 'The east stood with him and the west with the Empire. South of Windhelm General Tullius caught him. The place is a sketch.'],
      marks: [
        windhelm,
        note([1800, 400], ['風暴斗篷', 'Stormcloaks']),
        note([1200, 330], ['帝國', 'Empire']),
        { t: 'cross', at: AMBUSH, d: 0.6 },
        note([1690, 510], ['埋伏', 'The ambush'], { d: 0.6 }),
      ],
    },
    1: {
      view: SUMMIT,
      when: ['第四紀元 201 年末種月', 'Last Seed, 4E 201'],
      title: ['改在海爾根處決', 'Execution at Helgen'],
      text: ['囚車原本要開往賽洛迪爾，將軍臨時決定在邊境的海爾根就地處決。', 'The carts had been bound for Cyrodiil, but the general chose to have it done at once in Helgen, on the border.'],
      marks: [route([[1690, 480], [1580, 560], [1425, 580]], 'red', { d: 0.3 }), helgen, him([1500, 520], 0.8)],
    },
    2: {
      view: SUMMIT,
      when: ['第四紀元 201 年末種月 17 日', '17 Last Seed, 4E 201'],
      title: ['刑場上的龍', 'A dragon at the block'],
      text: ['奧杜因從天而降，把全鎮燒成灰燼。烏弗瑞克趁亂逃回風舵城。', 'Alduin came down out of the sky and burned the town to ashes. In the chaos Ulfric escaped to Windhelm.'],
      event: 'return-of-alduin',
      marks: [
        { t: 'haze', at: HELGEN, r: 55, hot: true },
        helgen,
        person('alduin', [1330, 530], 'w'),
        route([[1430, 560], [1560, 470], [1650, 350]], 'blue', { d: 0.6 }),
        place(WINDHELM, ['風舵城', 'Windhelm'], 'n'),
      ],
    },
  },
  unwritten: {
    0: {
      view: SKYRIM,
      when: Y201,
      title: ['還缺一個名分', 'An army without a crown'],
      text: ['部將勸他去找古代至高王的鋸齒王冠。王冠最後落入誰手中，沒有記載。', 'His lieutenant urged him to find the Jagged Crown of the ancient High Kings. Who got it is not recorded.'],
      marks: [windhelm, him()],
    },
    1: {
      view: SUMMIT,
      when: Y201,
      title: ['大軍圍城', 'The siege of Whiterun'],
      text: ['白漫城倒向帝國，他派兵圍攻。勝負與整場戰爭的結局都沒有記載。', 'Whiterun went over to the Empire and he sent an army against it. Neither that battle’s outcome nor the war’s is recorded.'],
      marks: [army([[1650, 350], [1560, 350], [1450, 400]], 'blue'), whiterun, windhelm],
    },
    2: {
      view: TAMRIEL,
      when: Y201,
      title: ['樂見其戰的旁觀者', 'Those who watched'],
      text: ['梭默的檔案寫著，無論誰贏都不好；只要諾德人繼續自相殘殺，就再好不過。', 'The files of the Thalmor say that no victory would suit them, and that nothing suited them better than Nords killing Nords.'],
      marks: [{ t: 'region', ids: ['skyrim'], tone: 'blue' }, { t: 'region', ids: ['summerset', 'valenwood', 'elsweyr'], tone: 'gold' }, note([1080, 1420], ['梭默', 'The Thalmor']), him(undefined, 0.3)],
    },
  },
};
export default story;
