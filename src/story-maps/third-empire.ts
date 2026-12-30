import { army, land, note, person, place, route, type Both, type Point, type Step, type StoryMap } from '../lib/story-marks';

const CITY: Point = [1580, 914];
const SANCRE_TOR: Point = [1400, 760];
const SOLITUDE: Point = [1252, 206];
const STROS: Point = [617, 1032];
const MOURNHOLD: Point = [2271, 860];
const ALINOR: Point = [430, 1540];
const LILMOTH: Point = [2157, 1680];
const DWYNNEN: Point = [520, 545];
const RIHAD: Point = [1000, 950];

const TAMRIEL = [180, 90, 2700, 1800] as const;
const CYRODIIL = [960, 580, 2120, 1340] as const;
const NORTH = [560, 120, 1820, 960] as const;
const WEST = [330, 480, 1650, 1700] as const;
const ILIAC = [330, 380, 1250, 1050] as const;

const ALL = ['cyrodiil', 'skyrim', 'high-rock', 'hammerfell', 'valenwood', 'elsweyr', 'morrowind', 'summerset', 'black-marsh'] as const;

const imperialCity: Both = ['帝都', 'Imperial City'];
const solitude: Both = ['獨孤城', 'Solitude'];
const uriel: Both = ['尤利爾七世', 'Uriel VII'];

const story: Record<string, Record<number, Step>> = {
  opening: {
    0: {
      view: TAMRIEL,
      when: ['第二紀元 430–854 年', '2E 430–854'],
      title: ['沒有共主的大陸', 'A continent without a ruler'],
      text: ['第二帝國瓦解後，各地自立，連中央的賽洛迪爾也四分五裂。', 'After the Second Empire fell every land went its own way, and even Cyrodiil at the center broke apart.'],
      marks: [{ t: 'haze', at: CITY, r: 260 }, land([1600, 1060], ['賽洛迪爾', 'Cyrodiil']), land([1460, 380], ['天際', 'Skyrim']), land([2200, 700], ['晨風', 'Morrowind'])],
    },
    1: {
      view: TAMRIEL,
      when: ['第二紀元 854 年–第三紀元 433 年', '2E 854–3E 433'],
      title: ['賽普汀家的四百年', 'Four centuries of Septims'],
      text: ['泰伯·賽普汀統一各省，他的家族此後統治整片大陸。', 'Tiber Septim united the provinces, and from then on his family ruled the continent.'],
      marks: [{ t: 'region', ids: ALL, tone: 'red' }, person('tiber-septim', [1580, 780], 'n', { d: 0.4 }), place(CITY, imperialCity, 's')],
    },
  },
  contracts: {
    0: {
      view: [560, 120, 1900, 1160],
      when: ['第二紀元 852–864 年', '2E 852–864'],
      title: ['北方與沙漠', 'The north and the desert'],
      text: ['桑卡托一戰之後，天際與高岩歸順；落錘則是先請他出兵，後來起義談成和約。', 'Skyrim and High Rock came over after the battle of Sancre Tor. Hammerfell asked for his troops, then rose and made its own terms.'],
      event: 'battle-of-sancre-tor',
      marks: [
        { t: 'region', ids: ['cyrodiil', 'skyrim', 'high-rock', 'hammerfell'], tone: 'red' },
        { t: 'cross', at: SANCRE_TOR },
        place(SANCRE_TOR, ['桑卡托', 'Sancre Tor'], 'w'),
        place(STROS, ['斯圖爾斯·邁凱', 'Stros M’Kai'], 'e', { d: 0.4 }),
        place(CITY, imperialCity, 's'),
      ],
    },
    1: {
      view: TAMRIEL,
      when: ['第二紀元 896 年', '2E 896'],
      title: ['黃銅巨像上場', 'The brass colossus'],
      text: ['晨風以條約加入並交出努米迪安，精靈諸國隨後投降。黑沼只有外緣歸帝國管轄。', 'Morrowind joined by treaty and gave up Numidium. The elven lands then surrendered. Only the edges of Black Marsh were held.'],
      event: 'tamriel-unified-by-numidium',
      marks: [
        { t: 'region', ids: ['cyrodiil', 'skyrim', 'high-rock', 'hammerfell'], tone: 'red' },
        { t: 'region', ids: ['morrowind'], tone: 'gold' },
        place(MOURNHOLD, ['哀傷之城', 'Mournhold'], 's'),
        route([[2240, 850], [1960, 820], [1620, 900]], 'gold'),
        army([[1507, 973], [1330, 1120], [1160, 1290]], 'red', { d: 0.5 }),
        army([[1060, 1380], [820, 1460], [540, 1500]], 'red', { d: 0.9 }),
        place(ALINOR, ['艾琳諾', 'Alinor'], 's', { d: 1.1 }),
      ],
    },
    2: {
      view: TAMRIEL,
      when: ['第三紀元開始', 'The Third Era begins'],
      title: ['一面旗幟，不同的心思', 'One flag, many minds'],
      text: ['有的省戰敗，有的受邀，有的談成條件，有的被巨像嚇倒。', 'Some provinces had been beaten, some invited, some had made terms, and some had been cowed by the colossus.'],
      marks: [
        { t: 'region', ids: ALL, tone: 'red' },
        note([1420, 380], ['戰敗後歸順', 'Beaten, then loyal']),
        note([860, 800], ['受邀，後來談和', 'Invited, then a treaty'], { d: 0.2 }),
        note([2200, 760], ['以條約加入', 'Joined by treaty'], { d: 0.4 }),
        note([1080, 1330], ['被巨像降服', 'Cowed by the colossus'], { d: 0.6 }),
        note([2050, 1370], ['只有外緣', 'The edges only'], { d: 0.8 }),
      ],
    },
  },
  heirs: {
    0: {
      view: TAMRIEL,
      when: ['第三紀元 1–38 年', '3E 1–38'],
      title: ['從皇帝到神明', 'From emperor to god'],
      text: ['泰伯統治了三十八年的太平歲月，死後被奉為塔洛斯。', 'Tiber reigned over thirty-eight years of peace, and after his death he was worshipped as Talos.'],
      event: 'talos-ascends',
      marks: [{ t: 'region', ids: ALL, tone: 'red' }, person('tiber-septim', [1580, 780], 'n'), place(CITY, imperialCity, 's')],
    },
    1: {
      view: CYRODIIL,
      when: ['第三紀元 38–41 年', '3E 38–41'],
      title: ['直系斷絕', 'The direct line ends'],
      text: ['孫子佩拉吉烏斯一世在帝都遇刺，皇位轉到泰伯弟弟的女兒手上。', 'His grandson Pelagius I was murdered in the capital, and the throne went to the daughter of Tiber’s brother.'],
      marks: [{ t: 'cross', at: CITY }, place(CITY, imperialCity, 's')],
    },
  },
  treasury: {
    0: {
      view: CYRODIIL,
      when: ['第三紀元 64–98 年', '3E 64–98'],
      title: ['花錢買回席位', 'Seats for sale'],
      text: ['國庫見底，佩拉吉烏斯二世解散議會，向想回來的議員收取鉅款。', 'With the treasury empty, Pelagius II dismissed the Council and charged its members a fortune to return.'],
      marks: [{ t: 'pulse', at: CITY, r: 80, tone: 'gold' }, place(CITY, imperialCity, 's')],
    },
    1: {
      view: [180, 960, 1500, 1880],
      when: ['第三紀元 110 年', '3E 110'],
      title: ['來自南海的敵人', 'An enemy from the southern sea'],
      text: ['潘多尼亞的艦隊從地圖外的南方來襲，被風暴擊沉。', 'The fleet of Pyandonea came from the south, beyond the edge of this map, and a storm sank it.'],
      event: 'war-of-the-isle',
      marks: [
        land([540, 1420], ['夏暮島', 'Summerset Isles']),
        army([[620, 1860], [570, 1780], [520, 1700]], 'grey', { sea: true }),
        army([[760, 1850], [700, 1760], [640, 1680]], 'grey', { sea: true, d: 0.3 }),
        { t: 'haze', at: [600, 1760], r: 130, d: 0.8 },
      ],
    },
    2: {
      view: TAMRIEL,
      when: ['第三紀元 120 年', '3E 120'],
      title: ['每個繼承人都有軍隊', 'Every heir has an army'],
      text: ['先帝的妹妹與弟弟分別在天際、落錘和黑沼稱王，女兒則在帝都。', 'The late emperor’s sister and brothers ruled in Skyrim, Hammerfell and Black Marsh. His daughter was in the capital.'],
      marks: [
        place(CITY, ['帝都：金泰拉二世', 'Imperial City: Kintyra II'], 's'),
        place(SOLITUDE, ['獨孤城：波特瑪', 'Solitude: Potema'], 'e', { d: 0.3 }),
        place([736, 838], ['吉蘭：塞弗勒斯', 'Gilane: Cephorus'], 'e', { d: 0.5 }),
        place(LILMOTH, ['利爾摩斯：瑪格努斯', 'Lilmoth: Magnus'], 'n', { d: 0.7 }),
      ],
    },
  },
  'red-diamond': {
    0: {
      view: NORTH,
      when: ['第三紀元 120–123 年', '3E 120–123'],
      title: ['北方起兵', 'The north rises'],
      text: ['女皇在高岩戰敗被俘，另一支帝國軍隊中了埋伏。波特瑪的兒子攻入帝都稱帝。', 'The empress was beaten and captured in High Rock, and another imperial army was ambushed. Potema’s son took the capital.'],
      event: 'war-of-the-red-diamond',
      marks: [
        { t: 'region', ids: ['skyrim'], tone: 'blue' },
        place(SOLITUDE, solitude, 'e'),
        army([[1290, 260], [1400, 520], [1540, 860]], 'blue'),
        army([[1520, 880], [1240, 660], [900, 520]], 'red', { d: 0.4 }),
        { t: 'cross', at: [860, 500], d: 0.8 },
        place(CITY, imperialCity, 's'),
      ],
    },
    1: {
      view: TAMRIEL,
      when: ['第三紀元 123–127 年', '3E 123–127'],
      title: ['兩位叔父出兵', 'The two uncles march'],
      text: ['塞弗勒斯在落錘俘虜尤利爾三世，群眾在途中把他燒死。', 'Cephorus took Uriel III prisoner in Hammerfell, and a mob burned him on the way.'],
      marks: [
        { t: 'region', ids: ['skyrim'], tone: 'blue' },
        army([[1540, 860], [1320, 760], [1080, 740]], 'blue'),
        army([[760, 830], [860, 790], [980, 750]], 'gold', { d: 0.3 }),
        army([[2120, 1620], [2230, 1060], [2040, 720], [1680, 450]], 'gold', { d: 0.5 }),
        { t: 'cross', at: [1030, 740], d: 0.9 },
        place(CITY, imperialCity, 's'),
      ],
    },
    2: {
      view: NORTH,
      when: ['第三紀元 127–137 年', '3E 127–137'],
      title: ['狼心女王的最後十年', 'The Wolf Queen’s last ten years'],
      text: ['波特瑪以魔族與亡者守著獨孤城，在圍城中死去。', 'Potema held Solitude with Daedra and the dead, and died in the siege.'],
      marks: [
        { t: 'haze', at: SOLITUDE, r: 90 },
        place(SOLITUDE, solitude, 'e'),
        army([[1420, 560], [1360, 420], [1298, 241]], 'gold', { d: 0.4 }),
      ],
    },
  },
  katariah: {
    0: {
      view: NORTH,
      when: ['第三紀元 137–153 年', '3E 137–153'],
      title: ['瘋子佩拉吉烏斯', 'Pelagius the Mad'],
      text: ['他從獨孤城的國王當上皇帝，兩年後被送進療養院。', 'From king in Solitude he became emperor. Two years later he was in an asylum.'],
      marks: [place(SOLITUDE, solitude, 'e'), route([[1270, 250], [1400, 560], [1550, 870]], 'grey', { d: 0.3 }), place(CITY, imperialCity, 's', { d: 0.8 })],
    },
    1: {
      view: TAMRIEL,
      when: ['第三紀元 153 年', '3E 153'],
      title: ['來自瓦登費爾的女皇', 'An empress from Vvardenfell'],
      text: ['卡塔莉雅在丈夫死後稱帝，成為第三帝國唯一的精靈皇帝。', 'After her husband’s death Katariah became the only elf to rule the Third Empire.'],
      marks: [
        note([2100, 470], ['瓦登費爾', 'Vvardenfell']),
        route([[2080, 560], [1900, 780], [1620, 900]], 'gold', { d: 0.3 }),
        place(CITY, imperialCity, 's', { d: 0.8 }),
      ],
    },
    2: {
      view: TAMRIEL,
      when: ['第三紀元 153–200 年', '3E 153–200'],
      title: ['走遍各省', 'On the road'],
      text: ['她常年巡行各省，最後在黑沼喪生。行程沒有留下紀錄，圖上只是示意。', 'She travelled the provinces for decades and died in Black Marsh. No record gives her routes; these are only a sketch.'],
      marks: [
        place(CITY, imperialCity, 's'),
        route([[1540, 880], [1420, 640], [1430, 430]], 'gold'),
        route([[1530, 910], [1200, 820], [900, 760]], 'gold', { d: 0.2 }),
        route([[1550, 954], [1380, 1140], [1190, 1300]], 'gold', { d: 0.4 }),
        route([[1620, 960], [1850, 1160], [2020, 1330]], 'gold', { d: 0.6 }),
        { t: 'cross', at: [2050, 1370], d: 1 },
      ],
    },
  },
  council: {
    0: {
      view: CYRODIIL,
      when: ['第三紀元 200–256 年', '3E 200–256'],
      title: ['議會挑選皇帝', 'The Council picks the emperor'],
      text: ['議會排除尤利爾四世的兒子，改立塞弗勒斯二世，引發九年內戰。', 'The Council passed over the son of Uriel IV and chose Cephorus II. Nine years of civil war followed.'],
      marks: [{ t: 'pulse', at: CITY, r: 90, tone: 'grey' }, place(CITY, imperialCity, 's')],
    },
    1: {
      view: WEST,
      when: ['第三紀元 249–266 年', '3E 249–266'],
      title: ['死者的軍隊北上', 'The army of the dead moves north'],
      text: ['卡莫蘭篡位者橫掃威木，再一城一城吞下大半個落錘。', 'The Camoran Usurper swept through Valenwood and then took most of Hammerfell city by city.'],
      event: 'camoran-usurper',
      marks: [
        { t: 'region', ids: ['valenwood'], tone: 'ash' },
        { t: 'haze', at: [1130, 1360], r: 150 },
        army([[1140, 1290], [1130, 1140], [1030, 970]], 'ash', { d: 0.3 }),
        place(RIHAD, ['里哈德', 'Rihad'], 'e', { d: 0.6 }),
        army([[970, 910], [880, 800], [760, 700]], 'ash', { d: 0.8 }),
      ],
    },
    2: {
      view: ILIAC,
      when: ['第三紀元 267 年', '3E 267'],
      title: ['西方自己得救', 'The west saves itself'],
      text: ['德維尼的歐斯洛克說動鄰國，在伊利亞克灣一帶消滅了篡位者。', 'Othrok of Dwynnen rallied his neighbors, and they destroyed the usurper by the Iliac Bay.'],
      event: 'camoran-usurper',
      marks: [
        place(DWYNNEN, ['德維尼', 'Dwynnen'], 'n'),
        army([[545, 580], [570, 620], [580, 660]], 'blue', { sea: true, d: 0.3 }),
        army([[780, 720], [720, 690], [660, 660]], 'ash', { sea: true, d: 0.3 }),
        { t: 'pulse', at: [610, 645], r: 46, tone: 'red', d: 0.9 },
      ],
    },
  },
  akavir: {
    0: {
      view: TAMRIEL,
      when: ['第三紀元 268–284 年', '3E 268–284'],
      title: ['向海外擴張', 'Conquests overseas'],
      text: ['尤利爾五世接連征服四個島國。它們遠在海上，不在這張地圖內。', 'Uriel V conquered four island realms. They lie far out at sea, beyond this map.'],
      marks: [{ t: 'region', ids: ALL, tone: 'red' }, place(CITY, imperialCity, 's')],
    },
    1: {
      view: [1300, 200, 2860, 1500],
      when: ['第三紀元 288–290 年', '3E 288–290'],
      title: ['東征阿卡維爾', 'East to Akavir'],
      text: ['艦隊駛向東方的另一片大陸。皇帝在艾俄尼斯城外戰死。', 'The fleet sailed for another continent in the east. The Emperor fell outside Ionith.'],
      event: 'failed-invasion-of-akavir',
      marks: [
        army([[2620, 1000], [2720, 980], [2830, 950]], 'red', { sea: true }),
        note([2700, 1080], ['往阿卡維爾', 'To Akavir'], { sea: true, d: 0.4 }),
        { t: 'haze', at: [2740, 880], r: 90, d: 0.8 },
      ],
    },
  },
  mending: {
    0: {
      view: CYRODIIL,
      when: ['第三紀元 307–313 年', '3E 307–313'],
      title: ['馴服議會', 'Taming the Council'],
      text: ['尤利爾六世只有否決權和一批密探，六年內收回了大權。', 'Uriel VI had only a veto and some spies. In six years he had won back his power.'],
      marks: [{ t: 'pulse', at: CITY, r: 80, tone: 'gold' }, place(CITY, imperialCity, 's')],
    },
    1: {
      view: TAMRIEL,
      when: ['莫里哈薩在位到第三紀元 339 年', 'Morihatha, until 3E 339'],
      title: ['一次只打一場仗', 'One war at a time'],
      text: ['莫里哈薩一個省一個省地收復。她遇刺後，黑沼的議員洛馬斯被認為是主使，他至死否認。', 'Morihatha won back one province at a time. After her murder Romus, a councilor from Black Marsh, was held to be behind it. He denied it to the last.'],
      marks: [
        { t: 'pulse', at: CITY, r: 110, tone: 'red' },
        { t: 'pulse', at: CITY, r: 230, tone: 'red', d: 0.5 },
        place(CITY, imperialCity, 's'),
        land([2050, 1370], ['黑沼', 'Black Marsh']),
      ],
    },
    2: {
      view: TAMRIEL,
      when: ['第三紀元 368 年', '3E 368'],
      title: ['將近統一', 'Close to unity'],
      text: ['佩拉吉烏斯四世去世時，大陸比過去三百年都更接近統一。', 'When Pelagius IV died the continent was closer to unity than for three hundred years.'],
      marks: [{ t: 'region', ids: ALL, tone: 'red' }, place(CITY, imperialCity, 's')],
    },
  },
  'last-septim': {
    0: {
      view: TAMRIEL,
      when: ['第三紀元 368–432 年', '3E 368–432'],
      title: ['尤利爾七世的六十五年', 'The sixty-five years of Uriel VII'],
      text: ['先有冒牌皇帝與各省戰爭，再有伊利亞克灣的三天，最後帝國在晨風擴大影響。', 'First a false emperor and wars in the provinces, then three days by the Iliac Bay, and at last more influence in Morrowind.'],
      marks: [
        person('uriel-septim-vii', [1580, 780], 'n', { name: uriel }),
        place(CITY, imperialCity, 's'),
        { t: 'pulse', at: [590, 640], r: 90, tone: 'gold', d: 0.4 },
        note([600, 470], ['伊利亞克灣', 'Iliac Bay'], { d: 0.4 }),
        { t: 'pulse', at: [2110, 500], r: 110, tone: 'gold', d: 0.8 },
        note([2110, 500], ['晨風', 'Morrowind'], { d: 0.8 }),
      ],
    },
    2: {
      view: TAMRIEL,
      when: ['第三紀元 433 年', '3E 433'],
      title: ['血脈斷絕', 'The line ends'],
      text: ['皇帝與三位皇子遇刺，各地打開異界之門。最後的繼承人以性命關上了門。', 'The Emperor and three sons were murdered, and gates opened everywhere. The last heir shut them with his life.'],
      event: 'oblivion-crisis',
      marks: [
        { t: 'haze', at: [1142, 1090], r: 70, hot: true },
        { t: 'haze', at: [1500, 690], r: 70, hot: true, d: 0.2 },
        { t: 'haze', at: [2150, 640], r: 90, hot: true, d: 0.4 },
        { t: 'haze', at: [500, 1400], r: 80, hot: true, d: 0.6 },
        { t: 'haze', at: [2060, 1380], r: 90, hot: true, d: 0.8 },
        person('uriel-septim-vii', [1580, 780], 'n', { name: uriel, lost: true }),
        place(CITY, imperialCity, 's'),
      ],
    },
  },
  'no-dragonborn': {
    0: {
      view: TAMRIEL,
      when: ['第四紀元 1–15 年', '4E 1–15'],
      title: ['契約鬆動', 'The bargains come loose'],
      text: ['奧卡托代理國政，黑沼首先離去。', 'Ocato governed in place of an emperor. Black Marsh was the first to leave.'],
      marks: [{ t: 'region', ids: ['black-marsh'], tone: 'grey' }, land([2050, 1370], ['黑沼', 'Black Marsh']), place(CITY, imperialCity, 's')],
    },
    1: {
      view: CYRODIIL,
      when: ['第四紀元 15–22 年', '4E 15–22'],
      title: ['軍閥攻進帝都', 'A warlord takes the capital'],
      text: ['科洛文的提圖斯·邁德攻下帝都，開創新的王朝。', 'Titus Mede of Colovia took the capital and founded a new dynasty.'],
      event: 'founding-of-mede-dynasty',
      marks: [note([1260, 940], ['科洛文', 'Colovia']), army([[1330, 960], [1430, 950], [1540, 920]], 'red', { d: 0.3 }), place(CITY, imperialCity, 's')],
    },
    2: {
      view: TAMRIEL,
      when: ['第四紀元 2 世紀', '4E, second century'],
      title: ['變小的帝國', 'A smaller empire'],
      text: ['帝國延續下來，卻不再擁有整個泰姆瑞爾。', 'The empire went on, but it no longer held all of Tamriel.'],
      marks: [{ t: 'region', ids: ['cyrodiil', 'skyrim', 'high-rock', 'hammerfell'], tone: 'red' }, place(CITY, imperialCity, 's')],
    },
  },
};

export default story satisfies StoryMap;
