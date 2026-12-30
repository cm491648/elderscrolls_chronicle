import { army, land, note, person, place, route, type Both, type Point, type StoryMap } from '../../lib/story-marks';

const RED: Point = [2108, 450];
const CITY: Point = [1580, 914];
const VOLENFELL: Point = [690, 830];

const MORROWIND = [1600, 130, 2560, 1010] as const;
const VVARDENFELL = [1830, 250, 2400, 760] as const;
const MOUNTAIN = [1900, 300, 2320, 640] as const;

const WAR: Both = ['約第一紀元 700 年', 'Around 1E 700'];
const DEATH: Both = ['眾說紛紜', 'Accounts differ'];
const PACT: Both = ['第一紀元 416 年以後', 'After 1E 416'];
const redMountain = place(RED, ['紅山', 'Red Mountain'], 's');

const story: StoryMap = {
  opening: {
    0: {
      view: MORROWIND,
      when: ['鍛莫消失以後', 'After the Dwemer vanished'],
      title: ['好幾種死法的國王', 'A king who died many deaths'],
      text: ['只剩別族還記得矮人王杜馬克，名字有好幾個，死法也有好幾種。', 'Only other peoples still remember Dumac Dwarfking, under several names and with several deaths.'],
      marks: [{ t: 'region', ids: ['morrowind'], tone: 'gold' }, person('dumac', RED, 'n', { d: 0.4, lost: true })],
    },
    1: {
      view: MORROWIND,
      when: ['第一紀元', 'First Era'],
      title: ['地底的城市', 'Cities under the ground'],
      text: ['鍛莫住在地底城市，打造機械，信奉理性，和同源的奇莫交戰了好幾代。', 'The Dwemer lived in cities underground, built machines and trusted in reason. They had fought their kin the Chimer for generations.'],
      marks: [note([2108, 520], ['鍛莫的地底城市', 'Dwemer cities']), note([2280, 800], ['奇莫', 'Chimer'], { d: 0.3 }), person('dumac', [2108, 440], 'n')],
    },
  },
  alliance: {
    0: {
      view: MORROWIND,
      when: ['第一紀元 369 年以後', 'After 1E 369'],
      title: ['敵人前來結盟', 'An enemy asks for an alliance'],
      text: ['諾德人始終攻不下鍛莫的城市。剛團結起來的奇莫前來結盟，杜馬克答應了。', 'The Nords never took the Dwemer cities. The Chimer, newly united, asked for an alliance, and Dumac agreed.'],
      marks: [
        note([1790, 560], ['諾德人', 'Nords']),
        person('dumac', [2090, 470], 'w'),
        person('nerevar', [2270, 790], 's'),
        route([[2280, 770], [2190, 620], [2130, 500]], 'gold', { d: 0.5 }),
      ],
    },
    1: {
      view: MORROWIND,
      when: ['第一紀元 416 年', '1E 416'],
      title: ['第一議會', 'The First Council'],
      text: ['兩軍在紅山擊敗諾德人。杜馬克與尼瑞瓦同為第一議會之首。', 'The two armies beat the Nords at Red Mountain. Dumac and Nerevar headed the First Council together.'],
      event: 'first-council-expels-nords',
      marks: [
        army([[2040, 440], [1930, 400], [1810, 420]], 'grey', { sea: true, d: 0.5 }),
        redMountain,
        land([2240, 930], ['瑞斯戴恩', 'Resdayn'], { d: 0.8 }),
        person('dumac', [2010, 520], 'w'),
        person('nerevar', [2220, 520], 'e', { d: 0.2 }),
      ],
    },
  },
  pact: {
    0: {
      view: [300, 260, 2500, 1500],
      when: PACT,
      title: ['離開的氏族', 'The clan that left'],
      text: ['魯爾肯氏族不肯加入議會，往西走到巨錘落下的地方，建立瓦倫菲爾。路線只表示方向。', 'Clan Rourken refused to join the council and went west to where their great hammer fell, at Volenfell. The line shows the direction only.'],
      marks: [
        person('dumac', RED, 'e'),
        route([[2060, 480], [1500, 560], [1000, 720], [705, 822]], 'gold', { d: 0.3 }),
        place(VOLENFELL, ['瓦倫菲爾', 'Volenfell'], 's', { d: 1.5 }),
      ],
    },
    1: {
      view: MORROWIND,
      when: PACT,
      title: ['維繫和平的禮物', 'Gifts to keep the peace'],
      text: ['杜馬克把島上一座鍛莫城市的一翼送給索薩·希爾，又送給尼瑞瓦夫妻兩把燃火的劍。', 'Dumac gave Sotha Sil a wing of a Dwemer city on the island, and Nerevar and his bride two swords of flame.'],
      marks: [
        land([2060, 575], ['瓦登費爾', 'Vvardenfell']),
        person('dumac', [2108, 440], 'n'),
        person('sotha-sil', [2210, 470], 'e', { d: 0.4 }),
        person('nerevar', [2205, 800], 'w', { d: 0.7 }),
        person('almalexia', [2330, 800], 's', { d: 0.9 }),
      ],
    },
    2: {
      view: [1400, 260, 2600, 1100],
      when: ['第一紀元 461 年', '1E 461'],
      title: ['同去賽洛迪爾', 'To Cyrodiil together'],
      text: ['兩人以使節身分出席皇帝戈里厄斯的加冕典禮。當時的帝國仇視所有精靈。', 'The two went as envoys to the coronation of Gorieus, emperor of a realm that hated every elf.'],
      marks: [
        route([[2060, 520], [1860, 720], [1610, 895]], 'gold', { d: 0.4 }),
        place(CITY, ['加冕典禮（地點為推測）', 'The coronation (place assumed)'], 's'),
        person('dumac', [1750, 850], 'n', { d: 1 }),
        person('nerevar', [1910, 850], 's', { d: 1.2 }),
        redMountain,
      ],
    },
  },
  'red-mountain': {
    0: {
      view: VVARDENFELL,
      when: WAR,
      title: ['首席工匠的計畫', 'The chief craftsman’s plan'],
      text: ['卡格納克在紅山底下用洛克汗之心打造新神。兩位老友爭吵之後，戰爭爆發。', 'Under Red Mountain Kagrenac was building a god with the Heart of Lorkhan. The two old friends quarreled, and war followed.'],
      marks: [{ t: 'heart', at: RED }, { t: 'pulse', at: RED, r: 110, tone: 'red' }, person('dumac', [2030, 530], 's'), person('nerevar', [2190, 530], 's', { d: 0.3 })],
    },
    1: {
      view: MOUNTAIN,
      when: WAR,
      title: ['倒在密室裡', 'Down in the chamber'],
      text: ['大軍被引到野外，杜馬克與尼瑞瓦在密室交手，雙雙重傷。卡格納克動用工具，鍛莫隨即消失。', 'With his army drawn away, Dumac fought Nerevar in the chamber until both fell. Kagrenac used his tools and the Dwemer vanished.'],
      event: 'battle-of-red-mountain',
      marks: [
        { t: 'heart', at: RED },
        note([2226, 400], ['鍛莫大軍', 'Dwemer host']),
        route([[2020, 570], [2050, 510], [2095, 465]], 'red', { d: 0.3 }),
        person('nerevar', [2010, 480], 'w', { d: 0.3 }),
        person('dumac', [2108, 385], 'n', { lost: true, d: 0.8 }),
      ],
    },
  },
  death: {
    0: {
      view: MORROWIND,
      when: DEATH,
      title: ['沒有交代的下場', 'An end left untold'],
      text: ['維威克的紀錄再也沒有提到他。灰燼人說，兩位國王都重傷倒下，鍛莫化為塵土。', 'Vivec’s account never mentions him again. The Ashlanders say that both kings fell wounded and the Dwemer turned to dust.'],
      marks: [redMountain, person('dumac', [2108, 405], 'n', { lost: true }), person('vivec', [2260, 640], 'e', { d: 0.3 }), land([1960, 420], ['灰燼人', 'Ashlanders'], { d: 0.6 })],
    },
    1: {
      view: MORROWIND,
      when: DEATH,
      title: ['三個可能的人', 'Three possible hands'],
      text: ['維威克的《講道》說是尼瑞瓦，諾德人的歌謠說是武夫哈斯，一首祕歌則說是達格斯·烏爾。', 'Vivec’s sermons name Nerevar, the Nord songs name Wulfharth, and a secret song names Dagoth Ur.'],
      marks: [
        person('dumac', [2108, 405], 'n', { lost: true }),
        person('nerevar', [2250, 520], 'e', { d: 0.3 }),
        person('wulfharth', [1960, 520], 'w', { d: 0.5 }),
        person('dagoth-ur', [2230, 380], 'e', { d: 0.7 }),
      ],
    },
    2: {
      view: MOUNTAIN,
      when: DEATH,
      title: ['都說他死在紅山', 'All agree on Red Mountain'],
      text: ['凡是講到他結局的，都說他死在紅山。', 'Every account of his end places his death at Red Mountain.'],
      marks: [{ t: 'cross', at: [2108, 420] }, redMountain],
    },
  },
  gift: {
    0: {
      view: MORROWIND,
      when: WAR,
      title: ['空下來的王國', 'An empty kingdom'],
      text: ['卡格納克動用工具的那一刻，各地城市裡的鍛莫全都消失。', 'The moment Kagrenac used his tools, the Dwemer in every city disappeared.'],
      marks: [{ t: 'haze', at: RED, r: 130 }, note([2108, 540], ['空無一人的城市', 'Empty cities'], { d: 0.4 }), redMountain],
    },
    1: {
      view: MORROWIND,
      when: ['第三紀元 427 年', '3E 427'],
      title: ['兩把劍再度相遇', 'The two swords meet again'],
      text: ['當年送給新人的兩把劍，在索薩·希爾的發條城裡交鋒。', 'The two swords given to the couple crossed in Sotha Sil’s Clockwork City.'],
      event: 'almalexia-murders-sotha-sil',
      marks: [
        place([2271, 860], ['哀傷之城', 'Mournhold'], 's'),
        person('nerevarine', [2360, 850], 'e', { d: 0.3 }),
        route([[2390, 830], [2470, 780], 'inset'], 'red', { d: 0.5 }),
        { t: 'inset', who: 'almalexia', name: ['阿瑪萊西亞', 'Almalexia'], where: ['發條城，凡間地圖上找不到', 'Clockwork City, on no mortal map'], d: 0.6 },
      ],
    },
  },
};
export default story;
