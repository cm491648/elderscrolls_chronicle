import { army, land, note, person, place, route, type Both, type Mark, type Point, type StoryMap } from '../../lib/story-marks';

const RED: Point = [2108, 450];
const FENCE = { t: 'fence', at: [2108, 458], rx: 112, ry: 74, still: true } as const;

const MORROWIND = [1600, 130, 2560, 1010] as const;
const VVARDENFELL = [1830, 250, 2400, 760] as const;
const MOUNTAIN = [1900, 300, 2320, 640] as const;

const WAR: Both = ['約第一紀元 700 年', 'Around 1E 700'];
const Y427: Both = ['第三紀元 427 年', '3E 427'];
const redMountain = place(RED, ['紅山', 'Red Mountain'], 's');
const vvardenfell = land([2070, 560], ['瓦登費爾', 'Vvardenfell']);
/** `wide`: farther apart, for a map that shows all of Morrowind. */
const three = (d = 0, wide = false): Mark<Both>[] => [
  person('almalexia', wide ? [1985, 545] : [1985, 545], 's', { d }),
  person('sotha-sil', wide ? [2090, 590] : [2055, 560], 's', { d: d + 0.2 }),
  person('vivec', wide ? [2190, 545] : [2125, 575], 's', { d: d + 0.4 }),
];

const story: StoryMap = {
  opening: {
    0: {
      view: MORROWIND,
      when: ['第一紀元', 'First Era'],
      title: ['兩個民族的和平', 'Two peoples at peace'],
      text: ['奇莫由尼瑞瓦率領，鍛莫由杜馬克治理。兩族趕走諾德人之後，和平相處了好幾個世紀。', 'Nerevar led the Chimer and Dumac ruled the Dwemer. After driving out the Nords they lived in peace for centuries.'],
      marks: [{ t: 'region', ids: ['morrowind'], tone: 'gold' }, land([2240, 930], ['瑞斯戴恩', 'Resdayn']), person('nerevar', [2270, 780], 's', { d: 0.3 }), person('dumac', [2108, 440], 'n', { d: 0.5 })],
    },
    1: {
      view: MORROWIND,
      when: ['第一紀元', 'First Era'],
      title: ['兩邊都信任的人', 'Trusted by both'],
      text: ['達格斯·烏爾是達格斯家族的家主，尼瑞瓦與鍛莫都把他當朋友。', 'Dagoth Ur was the head of House Dagoth, a friend to Nerevar and to the Dwemer alike.'],
      marks: [person('dagoth-ur', [2190, 600], 'e'), person('nerevar', [2270, 800], 's', { d: 0.3 }), person('dumac', [2090, 440], 'n', { d: 0.5 })],
    },
  },
  tools: {
    0: {
      view: VVARDENFELL,
      when: WAR,
      title: ['帶來消息的人', 'The man who brought the news'],
      text: ['他握有證據：卡格納克在紅山底下找到洛克汗之心，要拿它造出一尊新神。', 'He had proof that Kagrenac had found the Heart of Lorkhan under Red Mountain and meant to make a new god of it.'],
      marks: [{ t: 'heart', at: RED }, { t: 'pulse', at: RED, r: 120, tone: 'red' }, person('dagoth-ur', [2200, 420], 'e', { d: 0.4 }), redMountain],
    },
    1: {
      view: MOUNTAIN,
      when: WAR,
      title: ['潛入密室', 'Into the chamber'],
      text: ['他跟著尼瑞瓦潛入密室，看見卡格納克消失，拿起三件工具，主張立刻銷毀。', 'He followed Nerevar into the chamber, saw Kagrenac vanish, took up the three tools and argued that they be destroyed at once.'],
      event: 'battle-of-red-mountain',
      marks: [
        { t: 'heart', at: RED },
        route([[2020, 570], [2050, 510], [2095, 465]], 'red', { d: 0.3 }),
        person('nerevar', [2010, 480], 'w', { d: 0.4 }),
        person('dagoth-ur', [2180, 420], 'e', { d: 0.6 }),
      ],
    },
    2: {
      view: VVARDENFELL,
      when: WAR,
      title: ['只有他信得過', 'No one else to trust'],
      text: ['尼瑞瓦帶著三位謀士回來，他卻不肯交出工具。眾人動武奪回，他從此消失。', 'When Nerevar came back with his three counselors he would not give the tools up. They took them by force, and he was gone.'],
      marks: [{ t: 'heart', at: RED }, person('dagoth-ur', [2108, 385], 'n', { lost: true, d: 1 }), person('nerevar', [2215, 540], 'e'), ...three()],
    },
    3: {
      view: MORROWIND,
      when: ['幾年之後', 'Some years later'],
      title: ['三位新的神', 'Three new gods'],
      text: ['三位謀士用這些工具成了在世的神，奇莫也在那時變成丹莫。', 'With those tools the three counselors became living gods, and the Chimer became the Dunmer.'],
      event: 'tribunal-apotheosis',
      marks: [{ t: 'region', ids: ['morrowind'], tone: 'ash' }, { t: 'heart', at: RED }, { t: 'pulse', at: RED, r: 150, tone: 'gold' }, ...three(0.3, true)],
    },
  },
  waking: {
    0: {
      view: MORROWIND,
      when: ['第二紀元 882 年起', 'From 2E 882'],
      title: ['在山裡等著三神', 'Waiting for the three'],
      text: ['三神照例到心臟旁補充神力，中伏敗退。皇帝的大軍當時已逼近邊境，晨風後來依停火協議加入帝國。', 'The three came to the Heart as they did every year and were beaten in an ambush. An emperor’s army already stood at the border, and Morrowind joined his Empire under the Armistice.'],
      marks: [
        { t: 'heart', at: RED },
        person('dagoth-ur', [2108, 385], 'n'),
        army([[2110, 500], [2100, 560], [2085, 610]], 'red', { d: 0.4 }),
        note([2060, 640], ['三神敗退', 'The three fall back'], { d: 0.6, sea: true }),
        person('tiber-septim', [1760, 860], 's', { d: 0.9 }),
      ],
    },
    1: {
      view: VVARDENFELL,
      when: ['到第三紀元 417 年為止', 'Until 3E 417'],
      title: ['困在屏障裡', 'Shut behind a barrier'],
      text: ['心臟總會讓他復活，三神只能築起屏障把他困住。417 年，他的族人奪走了兩件工具。', 'The Heart always brought him back, so the three shut him in with a barrier. In 417 his kin took two of the tools.'],
      marks: [FENCE, { t: 'haze', at: RED, r: 150 }, { t: 'heart', at: RED }, person('dagoth-ur', [2108, 400], 'n')],
    },
  },
  'sixth-house': {
    0: {
      view: VVARDENFELL,
      when: ['第三紀元 417–427 年', '3E 417–427'],
      title: ['怪夢與怪病', 'Strange dreams, strange sickness'],
      text: ['達格斯·烏爾的教團在島上蔓延。生還的士兵說，第六家族已經崛起。', 'Dagoth Ur’s cult spread across the island. A soldier who came back said that the Sixth House had risen.'],
      marks: [
        FENCE,
        person('dagoth-ur', [2108, 430], 'n'),
        vvardenfell,
        { t: 'pulse', at: RED, r: 190, tone: 'red', d: 0.3 },
        { t: 'pulse', at: RED, r: 250, tone: 'red', d: 0.8 },
      ],
    },
    1: {
      view: VVARDENFELL,
      when: Y427,
      title: ['呼喚舊主', 'Calling his old lord'],
      text: ['他把被奉為尼瑞瓦因的外來者當成尼瑞瓦，藉祭司、書信和夢境要對方來紅山。', 'He took the outsider called the Nerevarine for Nerevar himself, and through priests, letters and dreams called the stranger to Red Mountain.'],
      marks: [
        FENCE,
        person('dagoth-ur', [2108, 430], 'n'),
        person('nerevarine', [2040, 610], 'w', { d: 0.5 }),
        route([[2100, 480], [2085, 540], [2050, 590]], 'grey', { d: 0.6 }),
        land([2010, 335], ['灰燼人', 'Ashlanders']),
      ],
    },
  },
  end: {
    0: {
      view: MOUNTAIN,
      when: Y427,
      title: ['第二尊機械神', 'The second machine god'],
      text: ['英雄深入山腹，解除束縛心臟的魔法。達格斯·烏爾隨之死去，他打造的巨像也毀了。', 'The hero went deep into the mountain and undid the enchantments on the Heart. Dagoth Ur died with them, and the giant he was building fell.'],
      event: 'nerevarine-defeats-dagoth-ur',
      marks: [
        { t: 'pulse', at: RED, r: 150, tone: 'gold', d: 1 },
        { t: 'heart', at: RED, gone: true },
        route([[2030, 590], [2060, 530], [2095, 470]], 'red', { d: 0.2 }),
        person('nerevarine', [2010, 500], 'w', { d: 0.3 }),
        person('dagoth-ur', [2190, 420], 'e', { lost: true, d: 0.8 }),
      ],
    },
    1: {
      view: VVARDENFELL,
      when: ['他死後', 'After his death'],
      title: ['假的作夢者', 'The false dreamer'],
      text: ['灰燼人稱他為夏瑪特。維威克說，他是一位時而清醒、時而錯亂的瘋神。', 'The Ashlanders call him the Sharmat. Vivec called him a mad god, lucid at times and at times deranged.'],
      marks: [redMountain, person('dagoth-ur', [2108, 400], 'n', { lost: true }), land([2010, 335], ['灰燼人', 'Ashlanders']), person('vivec', [2140, 640], 'e', { d: 0.4 })],
    },
  },
};
export default story;
