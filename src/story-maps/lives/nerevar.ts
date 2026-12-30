import { army, land, note, person, place, route, type Both, type Mark, type Point, type StoryMap } from '../../lib/story-marks';

const RED: Point = [2108, 450];
const CITY: Point = [1580, 914];

const MORROWIND = [1600, 130, 2560, 1010] as const;
const VVARDENFELL = [1830, 250, 2400, 760] as const;
const MOUNTAIN = [1900, 300, 2320, 640] as const;

const PEACE: Both = ['第一紀元 416 年以後', 'After 1E 416'];
const WAR: Both = ['約第一紀元 700 年', 'Around 1E 700'];
const DEATH: Both = ['眾說紛紜', 'Accounts differ'];
const Y427: Both = ['第三紀元 427 年', '3E 427'];
const redMountain = place(RED, ['紅山', 'Red Mountain'], 's');
const resdayn = land([2240, 930], ['瑞斯戴恩', 'Resdayn']);
const chimer = (at: Point, d = 0) => note(at, ['奇莫', 'Chimer'], { d });
const dwemer = (at: Point, d = 0) => note(at, ['鍛莫', 'Dwemer'], { d });
/** `wide`: farther apart, for a map that shows all of Morrowind. */
const counselors = (d = 0, lost = false, wide = false): Mark<Both>[] => [
  person('almalexia', wide ? [1985, 545] : [1985, 545], 's', { d, lost }),
  person('sotha-sil', wide ? [2090, 590] : [2055, 560], 's', { d: d + 0.2, lost }),
  person('vivec', wide ? [2190, 545] : [2125, 575], 's', { d: d + 0.4, lost }),
];

const story: StoryMap = {
  opening: {
    0: {
      view: MORROWIND,
      when: ['灰燼人的記憶', 'What the Ashlanders remember'],
      title: ['等一個人回來', 'Waiting for one man'],
      text: ['灰燼人一直在等尼瑞瓦回來。連他是戰死還是遭人謀害，各族都說法不一。', 'The Ashlanders have always waited for Nerevar. His peoples cannot agree even on whether he fell in battle or was murdered.'],
      marks: [
        { t: 'region', ids: ['morrowind'], tone: 'red' },
        land([2200, 780], ['晨風', 'Morrowind']),
        land([2010, 335], ['灰燼人', 'Ashlanders'], { d: 0.4 }),
        person('nerevar', RED, 'n', { d: 0.8, lost: true }),
      ],
    },
    1: {
      view: MORROWIND,
      when: ['第一紀元', 'First Era'],
      title: ['同一片土地，兩個民族', 'One land, two peoples'],
      text: ['奇莫崇拜魔族，鍛莫只信奉理性。兩族同源，卻長年交戰。', 'The Chimer worshipped the Daedra, the Dwemer only reason and logic. They were kin, and at war for generations.'],
      marks: [chimer([2280, 800]), dwemer([2108, 520], 0.4), redMountain],
    },
  },
  hortator: {
    0: {
      view: MORROWIND,
      when: ['第一紀元 369 年以後', 'After 1E 369'],
      title: ['各家族的統帥', 'A leader for every House'],
      text: ['諾德人統治這裡，卻為王位自相殘殺。尼瑞瓦趁機團結奇莫各家族。', 'The Nords who ruled here fell to fighting over their throne. Nerevar used the time to unite the Houses of the Chimer.'],
      marks: [note([1790, 560], ['諾德人', 'Nords']), person('nerevar', [2220, 800], 's', { d: 0.5 }), { t: 'pulse', at: [2220, 800], r: 130, tone: 'gold', d: 0.9 }],
    },
    2: {
      view: MORROWIND,
      when: ['第一紀元 416 年', '1E 416'],
      title: ['聯手趕走諾德人', 'Driving out the Nords'],
      text: ['尼瑞瓦與杜馬克結盟，兩族在紅山擊敗諾德人。', 'Nerevar allied with Dumac, and the two peoples defeated the Nords at Red Mountain.'],
      event: 'first-council-expels-nords',
      marks: [
        army([[2280, 770], [2180, 640], [2130, 520]], 'red', { d: 0.3 }),
        army([[2040, 440], [1930, 400], [1810, 420]], 'grey', { sea: true, d: 0.9 }),
        redMountain,
        person('nerevar', [2220, 520], 'e', { d: 0.3 }),
        person('dumac', [2030, 525], 'w', { d: 0.5 }),
      ],
    },
  },
  peace: {
    0: {
      view: [1400, 260, 2600, 1100],
      when: PEACE,
      title: ['血盟兄弟', 'Blood brothers'],
      text: ['兩人並列第一議會之首，結為血盟兄弟。461 年，他們一起到賽洛迪爾出席皇帝的加冕典禮。', 'The two led the First Council together and became blood brothers. In 461 they went to Cyrodiil for an emperor’s coronation.'],
      marks: [
        resdayn,
        person('nerevar', [2150, 700], 'w'),
        person('dumac', [2255, 705], 'e', { d: 0.2 }),
        route([[2080, 760], [1860, 800], [1610, 895]], 'gold', { d: 0.7 }),
        place(CITY, ['加冕典禮（地點為推測）', 'The coronation (place assumed)'], 's', { d: 1.4 }),
      ],
    },
    1: {
      view: VVARDENFELL,
      when: WAR,
      title: ['山底下的心臟', 'The Heart under the mountain'],
      text: ['達格斯·烏爾帶來消息：卡格納克在紅山底下找到洛克汗之心，正用它打造新神。', 'Dagoth Ur brought word that Kagrenac had found the Heart of Lorkhan under Red Mountain and was building a new god with it.'],
      marks: [{ t: 'heart', at: RED }, { t: 'pulse', at: RED, r: 110, tone: 'red' }, person('dagoth-ur', [2200, 420], 'e', { d: 0.4 }), person('nerevar', [2130, 620], 's')],
    },
    2: {
      view: VVARDENFELL,
      when: WAR,
      title: ['最後一次求和', 'The last plea for peace'],
      text: ['尼瑞瓦又去見了杜馬克一次，兩位老友激烈爭吵，戰爭隨即爆發。', 'Nerevar went to Dumac once more. The two old friends quarreled bitterly, and war broke out.'],
      marks: [{ t: 'heart', at: RED }, person('nerevar', [2190, 520], 's'), person('dumac', [2030, 520], 's'), { t: 'cross', at: [2110, 530], d: 0.6 }],
    },
  },
  'red-mountain': {
    0: {
      view: MOUNTAIN,
      when: WAR,
      title: ['祕密通道', 'The secret way in'],
      text: ['鍛莫大軍被牽制在野外，尼瑞瓦與少數同伴潛入密室，和杜馬克雙雙重傷倒下。', 'While the Dwemer host was held in the open, Nerevar and a few companions entered the chamber. He and Dumac both fell, badly wounded.'],
      event: 'battle-of-red-mountain',
      marks: [
        { t: 'heart', at: RED },
        dwemer([2226, 400]),
        army([[2240, 560], [2225, 505], [2205, 465]], 'red', { d: 0.3 }),
        route([[2020, 570], [2050, 510], [2095, 465]], 'red', { d: 0.6 }),
        person('nerevar', [2010, 480], 'w', { d: 0.6 }),
        person('dumac', [2108, 385], 'n'),
      ],
    },
    1: {
      view: VVARDENFELL,
      when: WAR,
      title: ['對阿祖拉立誓', 'An oath to Azura'],
      text: ['尼瑞瓦把工具交給達格斯·烏爾看守，三位謀士立誓絕不像鍛莫那樣使用它們。', 'Nerevar left the tools with Dagoth Ur. His three counselors swore never to use them as the Dwemer had.'],
      marks: [{ t: 'heart', at: RED }, person('dagoth-ur', [2108, 385], 'n'), person('nerevar', [2220, 560], 'e', { d: 0.3 }), ...counselors(0.6)],
    },
    2: {
      view: VVARDENFELL,
      when: WAR,
      title: ['兩個人都消失了', 'Both men gone'],
      text: ['達格斯·烏爾不肯交出工具，在衝突之後消失。不久，尼瑞瓦也去世了。', 'Dagoth Ur would not give the tools back, and after the fight he disappeared. Soon Nerevar was dead too.'],
      marks: [{ t: 'heart', at: RED }, person('dagoth-ur', [2108, 385], 'n', { lost: true }), person('nerevar', [2220, 560], 'e', { lost: true, d: 0.6 }), ...counselors()],
    },
  },
  curse: {
    0: {
      view: MORROWIND,
      when: ['幾年之後', 'Some years later'],
      title: ['謀士成了神', 'The counselors become gods'],
      text: ['三人背棄誓言，用工具汲取心臟的力量。阿祖拉預言，尼瑞瓦終將歸來。', 'The three broke their oath and used the tools on the Heart. Azura foretold that Nerevar would return.'],
      event: 'tribunal-apotheosis',
      marks: [{ t: 'heart', at: RED }, { t: 'pulse', at: RED, r: 150, tone: 'gold' }, ...counselors(0.4, false, true)],
    },
    1: {
      view: MORROWIND,
      when: ['幾年之後', 'Some years later'],
      title: ['奇莫變成丹莫', 'Chimer become Dunmer'],
      text: ['每一個奇莫的皮膚都變成灰燼般的顏色，雙眼轉紅。', 'The skin of every Chimer turned the color of ash, and their eyes turned red.'],
      marks: [{ t: 'region', ids: ['morrowind'], tone: 'ash' }, note([2240, 820], ['奇莫 → 丹莫', 'Chimer → Dunmer'], { d: 0.6 })],
    },
  },
  death: {
    0: {
      view: MORROWIND,
      when: DEATH,
      title: ['神殿的說法', 'What the Temple says'],
      text: ['神殿的一本小冊子說，他與達格斯·烏爾交戰時受了致命傷；另一本說他在戰勝鍛莫之際殉道。', 'One Temple booklet says that Dagoth Ur gave him his fatal wound. Another says that he died a martyr as the Dwemer were beaten.'],
      marks: [redMountain, person('nerevar', [2108, 405], 'n', { lost: true }), person('dagoth-ur', [2240, 430], 'e', { d: 0.4 })],
    },
    1: {
      view: MORROWIND,
      when: DEATH,
      title: ['灰燼人的說法', 'What the Ashlanders say'],
      text: ['灰燼人說，三位謀士用毒害死了他。維威克後來否認。', 'The Ashlanders say that his three counselors poisoned him. Vivec later denied it.'],
      marks: [land([1960, 420], ['灰燼人', 'Ashlanders']), person('nerevar', [2108, 405], 'n', { lost: true }), ...counselors(0.4, false, true)],
    },
    2: {
      view: MORROWIND,
      when: DEATH,
      title: ['其他記載', 'Other accounts'],
      text: ['有的說是各大家族的汗王下的手，有的說他戰死，諾德人則說殺他的是洛克汗。', 'Some blame the khans of the Great Houses, some say that he fell in battle, and a Nord song says that Lorkhan killed him.'],
      marks: [
        redMountain,
        person('nerevar', [2108, 405], 'n', { lost: true }),
        note([2280, 780], ['各大家族的汗王？', 'The khans of the Houses?'], { d: 0.3 }),
        note([2250, 560], ['戰死？', 'Fallen in battle?'], { d: 0.6 }),
        note([1800, 520], ['洛克汗？', 'Lorkhan?'], { d: 0.9 }),
      ],
    },
  },
  return: {
    0: {
      view: MORROWIND,
      when: ['往後三千多年', 'For more than three thousand years'],
      title: ['聖人與大汗', 'Saint and Ashkhan'],
      text: ['神殿奉他為聖人；灰燼人記得的，是那位答應尊重部族祖靈與土地的統帥。', 'The Temple made him a saint. The Ashlanders remember a leader who swore to honor their ancestors and their land.'],
      marks: [land([2280, 800], ['神殿', 'The Temple']), land([2010, 335], ['灰燼人', 'Ashlanders'], { d: 0.3 }), redMountain],
    },
    1: {
      view: VVARDENFELL,
      when: Y427,
      title: ['戒指再度出現', 'The ring appears again'],
      text: ['戴著月與星的外來者被奉為尼瑞瓦因，消滅了達格斯·烏爾。', 'An outsider wearing Moon-and-Star was hailed as the Nerevarine and destroyed Dagoth Ur.'],
      event: 'nerevarine-defeats-dagoth-ur',
      marks: [{ t: 'heart', at: RED, gone: true }, { t: 'pulse', at: RED, r: 120, tone: 'gold', d: 0.6 }, person('nerevarine', [2040, 520], 's'), person('dagoth-ur', [2170, 400], 'n', { lost: true })],
    },
  },
};
export default story;
