import { army, land, note, person, place, route, type Both, type Point, type Step, type StoryMap } from '../lib/story-marks';

const CITY: Point = [1580, 914];
const SENTINEL: Point = [537, 700];
const HEGATHE: Point = [558, 897];
const HERNE: Point = [326, 925];
const STROS_MKAI: Point = [614, 1032];
const GILANE: Point = [726, 845];
const TANETH: Point = [908, 836];
const RIHAD: Point = [1000, 958];
const SKAVEN: Point = [925, 592];
const ELINHIR: Point = [1294, 613];
const DRAGONSTAR: Point = [1030, 455];
const DAGGERFALL: Point = [388, 674];
const WAYREST: Point = [729, 541];
const ORSINIUM: Point = [900, 400];
const BANGKORAI: Point = [898, 470];
const WHITERUN: Point = [1392, 395];

const TAMRIEL = [180, 90, 2700, 1800] as const;
const OCEAN = [0, 460, 1220, 1190] as const;
const HAMMERFELL = [270, 400, 1440, 1160] as const;
const COAST = [270, 580, 1150, 1130] as const;
const BAY = [280, 370, 1200, 960] as const;
const ISLAND = [380, 640, 1120, 1130] as const;

const hammerfell: Both = ['落錘', 'Hammerfell'];
const yokuda: Both = ['往西：尤庫達', 'Westward: Yokuda'];
const sentinel: Both = ['哨兵城', 'Sentinel'];
const hegathe: Both = ['赫加瑟', 'Hegathe'];
const herne: Both = ['赫恩', 'Herne'];
const strosMkai: Both = ['斯圖爾斯·邁凱', 'Stros M’Kai'];
const taneth: Both = ['塔內斯', 'Taneth'];
const rihad: Both = ['里哈德', 'Rihad'];
const elinhir: Both = ['埃林希爾', 'Elinhir'];
const alikr: Both = ['阿利克爾沙漠', 'Alik’r Desert'];
const imperialCity: Both = ['帝都', 'Imperial City'];
/** Yokuda is on no map of the continent: a note at the western edge of the sea stands for it. */
const west = (d = 0) => note([125, 780], yokuda, { sea: true, d });

const story: Record<string, Record<number, Step>> = {
  opening: {
    0: {
      view: TAMRIEL,
      when: ['大陸西部', 'The west of the continent'],
      title: ['沙漠之地', 'A land of desert'],
      text: ['北邊隔海是高岩，東邊是天際與賽洛迪爾。', 'High Rock lies across the bay to the north, Skyrim and Cyrodiil to the east.'],
      marks: [{ t: 'region', ids: ['hammerfell'], tone: 'gold' }, land([860, 700], hammerfell, { d: 0.3 })],
    },
    1: {
      view: OCEAN,
      when: ['第一紀元起', 'From the First Era on'],
      title: ['從海上來的人', 'The people from the sea'],
      text: ['戰士先到，貴族後到。兩邊的後代，後來成了敵視彼此的兩派。', 'The warriors came first and the nobles after. Their descendants became two hostile parties.'],
      marks: [west(), route([[210, 800], [330, 830], [480, 880]], 'red', { sea: true, d: 0.4 }), land([820, 700], hammerfell, { d: 0.6 })],
    },
  },
  yokuda: {
    0: {
      view: OCEAN,
      when: ['第一紀元以前', 'Before the First Era'],
      title: ['地圖外的大陸', 'A continent off the map'],
      text: ['尤庫達在西方的大海上，這張泰姆瑞爾地圖畫不到。', 'Yokuda lay out in the western ocean, beyond the edge of this map of Tamriel.'],
      marks: [west(), { t: 'pulse', at: [125, 780], r: 90, tone: 'gold', sea: true }],
    },
    2: {
      view: OCEAN,
      when: ['第一紀元 376 年以後', 'After 1E 376'],
      title: ['劍聖與靈魂之劍', 'Saints and spirit swords'],
      text: ['三百年內戰之中，有人把劍當成修行的路。', 'Through three hundred years of civil war, some made the sword a path to enlightenment.'],
      marks: [west(), { t: 'haze', at: [125, 780], r: 90, hot: true, sea: true, d: 0.3 }],
    },
  },
  singers: {
    0: {
      view: OCEAN,
      when: ['第一紀元 720–780 年', '1E 720–780'],
      title: ['戰無不勝的劍客', 'The undefeated swordsman'],
      text: ['弗蘭達決鬥九十多次，最後隱居哈圖山，寫下《圓之書》。', 'Frandar fought more than ninety duels, then withdrew to Mount Hattu and wrote the Book of Circles.'],
      marks: [west()],
    },
    3: {
      view: OCEAN,
      when: ['第一紀元 780–785 年', '1E 780–785'],
      title: ['贏了戰爭，離開家鄉', 'They won, and had to leave'],
      text: ['劍客們往東航行，在西斯忒斯群島遇上左手精靈的殘部。', 'The singers sailed east, and in the Systres came upon the last of the Lefthanded Elves.'],
      event: 'war-of-the-singers',
      marks: [west(), route([[210, 800], [330, 830], [480, 880]], 'red', { sea: true, d: 0.4 })],
    },
  },
  sinking: {
    0: {
      view: OCEAN,
      when: ['約第一紀元 792 年', 'c. 1E 792'],
      title: ['大陸沉沒', 'The continent sinks'],
      text: ['尤庫達大半沒入海中，能逃的人往東航行。', 'Most of Yokuda went under the sea. Those who could escape sailed east.'],
      event: 'sinking-of-yokuda',
      marks: [
        west(),
        { t: 'haze', at: [125, 780], r: 110, sea: true },
        route([[210, 830], [260, 880], [306, 915]], 'red', { sea: true, d: 0.6 }),
        place(HERNE, herne, 's', { d: 0.9 }),
      ],
    },
  },
  volenfell: {
    0: {
      view: HAMMERFELL,
      when: ['第一紀元初', 'Early First Era'],
      title: ['死地', 'The Deathland'],
      text: ['內陸屬於獸人與怪物，外人只在北岸設了幾處據點。', 'The interior belonged to Orcs and monsters. Outsiders kept only a few outposts on the north coast.'],
      marks: [
        land([860, 690], ['赫加瑟（死地）', 'Hegathe, the Deathland']),
        { t: 'pulse', at: SENTINEL, r: 45, tone: 'grey', d: 0.5 },
      ],
    },
    1: {
      view: TAMRIEL,
      when: ['第一紀元 420 年', '1E 420'],
      title: ['跟著鎚子往西走', 'West after the hammer'],
      text: ['魯爾肯氏族離開瑞斯戴恩，橫越賽洛迪爾，走進沙漠。', 'The Rourken clan left Resdayn, crossed Cyrodiil and came to the desert.'],
      event: 'first-council-expels-nords',
      marks: [
        land([2150, 560], ['瑞斯戴恩', 'Resdayn']),
        route([[2060, 640], [1820, 830], [1500, 850], [1160, 860], [800, 830]], 'gold', { d: 0.4 }),
        place(GILANE, ['瓦倫菲爾', 'Volenfell'], 's', { d: 1 }),
      ],
    },
    2: {
      view: HAMMERFELL,
      when: ['約第一紀元 700 年', 'c. 1E 700'],
      title: ['空無一人的城', 'Empty cities'],
      text: ['巨型哥布林湧入，鍛莫消失，城市埋進沙裡。瓦倫菲爾的位置有兩種說法，這裡標在吉蘭附近。', 'Giant goblins poured in, the Dwemer vanished, and sand buried their cities. Accounts differ on where Volenfell stood; here it is marked near Gilane.'],
      marks: [
        { t: 'haze', at: [820, 700], r: 150 },
        place(GILANE, ['瓦倫菲爾', 'Volenfell'], 's'),
        { t: 'cross', at: [726, 820], d: 0.6 },
        place(STROS_MKAI, strosMkai, 's', { d: 0.3 }),
      ],
    },
  },
  wave: {
    0: {
      view: COAST,
      when: ['第一紀元 785 年以後', 'After 1E 785'],
      title: ['第一波：對付哥布林', 'The first wave: against the goblins'],
      text: ['弗蘭達戰死，迪瓦德接手，拿下阿利克爾沙漠。', 'Frandar fell. Divad took over and won the Alik’r.'],
      marks: [army([[500, 870], [560, 820], [640, 770]], 'red'), land([690, 740], alikr, { d: 0.4 })],
    },
    1: {
      view: COAST,
      when: ['第一紀元 808 年', '1E 808'],
      title: ['第二波：登陸赫加瑟', 'The second wave: landing at Hegathe'],
      text: ['貴族留在赫恩等候，戰士先上岸，從這裡沿著海岸散開。', 'The nobles waited on Herne while the warriors went ashore and spread along the coasts.'],
      event: 'ra-gada-conquer-hammerfell',
      marks: [
        place(HERNE, herne, 's'),
        route([[352, 922], [440, 925], [535, 905]], 'red', { sea: true, d: 0.4 }),
        place(HEGATHE, hegathe, 'e', { d: 0.8 }),
      ],
    },
    2: {
      view: COAST,
      when: ['第一紀元九世紀初', 'Early ninth century of the First Era'],
      title: ['守望者之城', 'The watchman’s city'],
      text: ['雅古布的船隊繞過海岬，進入伊利亞克灣，建立哨兵城。', 'Yaghoub’s fleet rounded the cape into the Iliac Bay and founded Sentinel.'],
      marks: [
        route([[440, 910], [420, 800], [490, 710], [515, 670]], 'blue', { sea: true }),
        place(SENTINEL, sentinel, 'e', { d: 0.8 }),
        place(HEGATHE, hegathe, 'e'),
      ],
    },
    3: {
      view: HAMMERFELL,
      when: ['征服之後', 'After the conquest'],
      title: ['原來的居民', 'Those who lived there'],
      text: ['獸族與尼德人遭到屠殺或奴役。不久以後，史料裡就不再有尼德人這個民族。', 'Beastfolk and Nedes were slaughtered or enslaved. Soon the records no longer speak of the Nedes as a people.'],
      marks: [
        army([[620, 870], [860, 780], [1160, 660]], 'red'),
        note([1230, 640], ['荒崖', 'Craglorn'], { d: 0.6 }),
        { t: 'haze', at: [1230, 660], r: 110, d: 0.8 },
      ],
    },
  },
  bangkorai: {
    0: {
      view: BAY,
      when: ['第一紀元 950 年', '1E 950'],
      title: ['仇敵聯手', 'Enemies join hands'],
      text: ['匕落城、哨兵城與迪亞格納騎士團一起包圍奧辛紐姆。', 'Daggerfall, Sentinel and the Order of Diagna besieged Orsinium together.'],
      event: 'siege-of-orsinium',
      marks: [
        place(DAGGERFALL, ['匕落城', 'Daggerfall'], 'w'),
        place(SENTINEL, sentinel, 's'),
        place(ORSINIUM, ['奧辛紐姆', 'Orsinium'], 'n'),
        army([[760, 510], [820, 460], [872, 415]], 'blue', { d: 0.5 }),
        army([[640, 650], [800, 540], [880, 430]], 'red', { d: 0.5 }),
      ],
    },
    1: {
      view: BAY,
      when: ['第一紀元 973 年', '1E 973'],
      title: ['喬伊爾轉頭南下', 'Joile turns south'],
      text: ['圍城還沒結束，匕落城國王就攻向通往落錘的山口。', 'With the siege still going on, the king of Daggerfall made for the pass into Hammerfell.'],
      marks: [
        place(ORSINIUM, ['奧辛紐姆', 'Orsinium'], 'n'),
        army([[850, 405], [860, 435], [885, 458]], 'blue', { d: 0.4 }),
        place(BANGKORAI, ['邦科萊山口', 'Bangkorai Pass'], 'e', { d: 0.6 }),
      ],
    },
    3: {
      view: BAY,
      when: ['年中節之夜', 'The night of the Midyear Festival'],
      title: ['六個人的防線', 'Six against an army'],
      text: ['最後只剩瑪凱拉。她喚出靈魂之劍，擊退大軍。', 'In the end only Makela was left. She called up her spirit sword and drove the army back.'],
      marks: [
        place(BANGKORAI, ['邦科萊山口', 'Bangkorai Pass'], 'e'),
        { t: 'pulse', at: BANGKORAI, r: 60, tone: 'gold', d: 0.3 },
        army([[886, 455], [862, 432], [850, 402]], 'blue', { d: 0.8 }),
      ],
    },
  },
  hallin: {
    0: {
      view: HAMMERFELL,
      when: ['第一紀元，年分不詳', 'First Era, years unknown'],
      title: ['哥布林再次來襲', 'The goblins return'],
      text: ['戰士們早已放下劍，巨型哥布林又從裂縫湧入。', 'The warriors had put down their swords, and the giant goblins came through the rift again.'],
      marks: [land([860, 690], hammerfell), { t: 'haze', at: [860, 700], r: 170, hot: true, d: 0.4 }],
    },
    2: {
      view: HAMMERFELL,
      when: ['後來', 'Later'],
      title: ['守城十七天', 'Seventeen days'],
      text: ['最後的劍聖守住奧吉萬布，城從此以他為名。地圖上只標出大概的位置。', 'The last of the Ansei held Ojwambu, and the city now bears his name. The map shows only roughly where it stands.'],
      marks: [{ t: 'pulse', at: [870, 585], r: 60, tone: 'gold' }, note([870, 585], ['哈林要塞', 'Hallin’s Stand'], { d: 0.3 })],
    },
  },
  crowns: {
    0: {
      view: HAMMERFELL,
      when: ['第二帝國時期', 'Under the Second Empire'],
      title: ['兩個黨派', 'Two parties'],
      text: ['皇冠派的首都是赫加瑟，哨兵城則是先祖派的重鎮。', 'The Crowns had their capital at Hegathe. Sentinel was a stronghold of the Forebears.'],
      marks: [
        place(HEGATHE, ['赫加瑟：皇冠派', 'Hegathe: the Crowns'], 'e'),
        place(SENTINEL, ['哨兵城：先祖派', 'Sentinel: the Forebears'], 'e', { d: 0.4 }),
      ],
    },
    2: {
      view: COAST,
      when: ['第二紀元 430 年以後', 'After 2E 430'],
      title: ['王座北移', 'The throne moves north'],
      text: ['至高王把王座從赫加瑟搬進先祖派的哨兵城。', 'The High King moved his throne from Hegathe into Sentinel, on Forebear ground.'],
      marks: [
        place(HEGATHE, hegathe, 'e'),
        route([[552, 870], [560, 790], [545, 725]], 'gold', { d: 0.3 }),
        place(SENTINEL, sentinel, 'e', { d: 0.7 }),
      ],
    },
    3: {
      view: BAY,
      when: ['第二紀元 560–567 年', '2E 560–567'],
      title: ['跨海的婚事', 'A marriage across the bay'],
      text: ['法哈拉賈德把女兒嫁到途歇，與高岩結盟。', 'Fahara’jad married his daughter to the king of Wayrest and allied himself with High Rock.'],
      marks: [
        place(SENTINEL, sentinel, 's'),
        route([[565, 670], [640, 610], [705, 556]], 'gold', { sea: true, d: 0.3 }),
        place(WAYREST, ['途歇', 'Wayrest'], 'n', { d: 0.6 }),
        { t: 'region', ids: ['high-rock', 'hammerfell'], tone: 'blue', d: 0.9 },
      ],
    },
  },
  'hunding-bay': {
    0: {
      view: COAST,
      when: ['第二紀元 852 年起', 'From 2E 852'],
      title: ['哨兵城的一家人', 'A family in Sentinel'],
      text: ['賽勒斯的父親是皇冠派，姊夫是先祖派。', 'Cyrus’s father was a Crown, his brother-in-law a Forebear.'],
      marks: [person('cyrus', [620, 770], 's'), place(SENTINEL, sentinel, 'n')],
    },
    2: {
      view: COAST,
      when: ['第二紀元 862 年', '2E 862'],
      title: ['先祖派奪城', 'The Forebears take the city'],
      text: ['至高王去世，沃拉格奪下哨兵城。王子退到斯圖爾斯·邁凱，再往回打。', 'The High King died and Volag seized Sentinel. The prince fell back to Stros M’Kai, then fought his way back.'],
      marks: [
        place(SENTINEL, sentinel, 'e'),
        { t: 'haze', at: SENTINEL, r: 60, hot: true },
        place(STROS_MKAI, strosMkai, 's', { d: 0.4 }),
        army([[620, 1010], [610, 930], [600, 840], [560, 750]], 'gold', { sea: true, d: 0.7 }),
      ],
    },
    3: {
      view: ISLAND,
      when: ['第二紀元 864 年', '2E 864'],
      title: ['亨丁灣之戰', 'The Battle of Hunding Bay'],
      text: ['帝國艦隊帶著巨龍而來，王子戰死，舊城區化為廢墟。', 'The imperial fleet came with a dragon. The prince fell, and the Old Quarter burned to ruins.'],
      event: 'battle-of-hunding-bay',
      marks: [
        army([[900, 1080], [790, 1060], [665, 1035]], 'red', { sea: true }),
        place(STROS_MKAI, strosMkai, 's'),
        { t: 'haze', at: STROS_MKAI, r: 60, hot: true, d: 0.7 },
      ],
    },
  },
  cyrus: {
    0: {
      view: ISLAND,
      when: ['三個月後', 'Three months later'],
      title: ['一封信', 'A letter'],
      text: ['姊姊失蹤了，賽勒斯前往斯圖爾斯·邁凱尋找她。', 'His sister had disappeared, and Cyrus came to Stros M’Kai to look for her.'],
      marks: [person('cyrus', STROS_MKAI, 'n'), note([614, 1108], strosMkai, { sea: true })],
    },
    2: {
      view: ISLAND,
      when: ['第二紀元 864 年', '2E 864'],
      title: ['攻進王宮', 'Into the palace'],
      text: ['王子的靈魂附在劍上，賽勒斯舉著它帶頭起義。', 'With the prince’s soul in the sword, Cyrus raised it and led the rising.'],
      event: 'stros-mkai-uprising',
      marks: [
        person('cyrus', STROS_MKAI, 'n'),
        note([614, 1108], strosMkai, { sea: true }),
        { t: 'pulse', at: STROS_MKAI, r: 70, tone: 'gold', d: 0.3 },
      ],
    },
    3: {
      view: TAMRIEL,
      when: ['第二紀元 864 年', '2E 864'],
      title: ['皇帝親自上島', 'The emperor comes in person'],
      text: ['全省響應起義，泰伯·賽普汀只好讓步。', 'The whole province rose, and Tiber Septim had to give way.'],
      marks: [
        { t: 'region', ids: ['hammerfell'], tone: 'gold' },
        place(CITY, imperialCity, 'e'),
        person('tiber-septim', STROS_MKAI, 's', { d: 0.9 }),
      ],
    },
  },
  dragonstar: {
    0: {
      view: HAMMERFELL,
      when: ['第三紀元 249–253 年', '3E 249–253'],
      title: ['埃林希爾沒有動', 'Elinhir did not stir'],
      text: ['篡位者從南方打來，里哈德與塔內斯孤軍作戰。', 'The Usurper came from the south. Rihad and Taneth fought alone.'],
      event: 'camoran-usurper',
      marks: [
        army([[1130, 1110], [1060, 1030], [1015, 975]], 'red'),
        place(RIHAD, rihad, 'e', { d: 0.4 }),
        place(TANETH, taneth, 'e', { d: 0.4 }),
        place(ELINHIR, elinhir, 's', { d: 0.8 }),
      ],
    },
    1: {
      view: HAMMERFELL,
      when: ['第三紀元 397 年', '3E 397'],
      title: ['換南方袖手旁觀', 'Now the south looks on'],
      text: ['諾德人占領埃林希爾，龍星城被牆分成兩半。', 'The Nords took Elinhir, and a wall cut Dragonstar in two.'],
      marks: [
        army([[1340, 450], [1330, 520], ELINHIR], 'blue'),
        place(ELINHIR, elinhir, 's', { d: 0.4 }),
        army([[1130, 420], [1085, 435], [1050, 450]], 'blue', { d: 0.3 }),
        place(DRAGONSTAR, ['龍星城', 'Dragonstar'], 'w', { d: 0.6 }),
      ],
    },
    2: {
      view: BAY,
      when: ['第三紀元 417 年以後', 'After 3E 417'],
      title: ['第三條路', 'A third way'],
      text: ['哨兵城得到整條北岸，國王想兼顧兩派，結果兩邊都不滿意。', 'Sentinel gained the whole north coast. Its king tried to honor both ways and pleased neither side.'],
      event: 'warp-in-the-west',
      marks: [
        place(SENTINEL, sentinel, 's'),
        { t: 'pulse', at: SENTINEL, r: 80, tone: 'gold', d: 0.3 },
        note([700, 650], ['北岸', 'The north coast'], { d: 0.6 }),
      ],
    },
  },
  hegathe: {
    0: {
      view: HAMMERFELL,
      when: ['第四紀元 171–172 年', '4E 171–172'],
      title: ['只剩一座城', 'One city left'],
      text: ['先祖神洲從陸上與海上進攻，南岸只剩赫加瑟還在抵抗。', 'The Dominion attacked by land and sea. On the south coast only Hegathe still held out.'],
      event: 'great-war',
      marks: [
        army([[1160, 1090], [1060, 990], [940, 850]], 'ash'),
        army([[700, 1090], [660, 980], [600, 915]], 'ash', { sea: true, d: 0.3 }),
        place(HEGATHE, hegathe, 'w', { d: 0.6 }),
        { t: 'pulse', at: HEGATHE, r: 55, tone: 'red', d: 0.7 },
      ],
    },
    1: {
      view: COAST,
      when: ['第四紀元 173 年', '4E 173'],
      title: ['哨兵城來了', 'Sentinel comes'],
      text: ['先祖派的軍隊替皇冠派的古都解圍，兩派和解。', 'A Forebear army freed the old capital of the Crowns, and the two parties were reconciled.'],
      marks: [
        place(SENTINEL, sentinel, 'e'),
        army([[545, 725], [570, 800], [562, 870]], 'gold', { d: 0.4 }),
        place(HEGATHE, hegathe, 'e', { d: 0.6 }),
      ],
    },
  },
  alone: {
    0: {
      view: TAMRIEL,
      when: ['第四紀元 175 年', '4E 175'],
      title: ['帝國放手', 'The Empire lets go'],
      text: ['落錘不接受割地，皇帝便宣布它不再屬於帝國。', 'Hammerfell refused to give up its land, and the emperor declared it no longer part of the Empire.'],
      event: 'white-gold-concordat',
      marks: [
        { t: 'region', ids: ['cyrodiil', 'skyrim', 'high-rock'], tone: 'red' },
        { t: 'region', ids: ['hammerfell'], tone: 'gold', d: 0.5 },
        person('titus-mede-ii', CITY, 's'),
        land([860, 700], hammerfell, { d: 0.6 }),
      ],
    },
    1: {
      view: HAMMERFELL,
      when: ['第四紀元 175–180 年', '4E 175–180'],
      title: ['五年，一紙條約', 'Five years and a treaty'],
      text: ['雙方打成僵局，先祖神洲全數撤軍，落錘獨立。', 'It ended in stalemate. The Dominion withdrew all its forces, and Hammerfell was independent.'],
      event: 'second-treaty-of-stros-mkai',
      marks: [
        place(HEGATHE, hegathe, 'n'),
        place(TANETH, taneth, 'e'),
        place(RIHAD, rihad, 'e'),
        place(SKAVEN, ['斯卡文', 'Skaven'], 'e'),
      ],
    },
    2: {
      view: TAMRIEL,
      when: ['第四紀元 201 年', '4E 201'],
      title: ['追到天際', 'As far as Skyrim'],
      text: ['阿利克爾戰士在白漫城尋找一名女子，雙方各執一詞。', 'Alik’r warriors looked for a woman in Whiterun. It was their word against hers.'],
      marks: [
        place(TANETH, taneth, 's'),
        place(WHITERUN, ['白漫城', 'Whiterun'], 'e', { d: 0.8 }),
      ],
    },
  },
};

export default story satisfies StoryMap;
