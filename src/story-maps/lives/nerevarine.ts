import { army, land, note, person, place, route, type Both, type Mark, type Point, type StoryMap } from '../../lib/story-marks';

const RED: Point = [2108, 450];
const VIVEC_CITY: Point = [2123, 656];
const MOURNHOLD: Point = [2271, 860];
const LANDING: Point = [2048, 652];
const CAMP: Point = [2014, 345];
const CAVERN: Point = [2130, 352];
const FYR: Point = [2247, 512];
const HOLAMAYAN: Point = [2291, 640];
const FROSTMOTH: Point = [1920, 230];
const SKAAL: Point = [1926, 172];
const GLACIER: Point = [1862, 158];
const FENCE = { t: 'fence', at: [2108, 458], rx: 112, ry: 74, still: true } as const;

const VVARDENFELL = [1830, 250, 2400, 760] as const;
const NORTH = [1880, 250, 2330, 600] as const;
const MORROWIND = [1600, 130, 2560, 1010] as const;
const MAINLAND = [1960, 600, 2690, 1000] as const;
const SOLSTHEIM = [1730, 90, 2090, 340] as const;

const Y427: Both = ['第三紀元 427 年', '3E 427'];
const vvardenfell = land([2090, 420], ['瓦登費爾', 'Vvardenfell']);
const redMountain: Both = ['紅山', 'Red Mountain'];
const camp = place(CAMP, ['烏希拉庫部落', 'Urshilaku camp'], 'n');
const hero = (at: Point, side: 'n' | 'e' | 's' | 'w' = 's', d = 0) => person('nerevarine', at, side, { d });
const prisoner = (at: Point, side: 'n' | 'e' | 's' | 'w' = 's', d = 0) => person('nerevarine', at, side, { d, name: ['獲釋的囚犯', 'The released prisoner'] });
const clockwork = (who: string, name: Both, d: number, lost = false): Mark<Both> => ({
  t: 'inset', who, name, where: ['發條城，凡間地圖上找不到', 'Clockwork City, on no mortal map'], d, ...(lost && { lost }),
});

const story: StoryMap = {
  opening: {
    0: {
      view: MORROWIND,
      when: ['故事開始以前', 'Before the story begins'],
      title: ['三位神與一則預言', 'Three gods and a prophecy'],
      text: ['丹莫的家鄉晨風由三位在世的神守護。阿祖拉預言，死去的尼瑞瓦會回來懲罰他們。', 'Three living gods watched over Morrowind, the home of the Dunmer. Azura foretold that the dead Nerevar would return to punish them.'],
      marks: [
        { t: 'region', ids: ['morrowind'], tone: 'red' },
        person('almalexia', MOURNHOLD, 's', { d: 0.4 }),
        clockwork('sotha-sil', ['索薩·希爾', 'Sotha Sil'], 0.6),
        person('vivec', VIVEC_CITY, 's', { d: 0.8 }),
        person('nerevar', [2108, 440], 'n', { d: 1.4, lost: true }),
      ],
    },
    1: {
      view: VVARDENFELL,
      when: Y427,
      title: ['灰燼風暴裡的島', 'An island under ash'],
      text: ['紅山吹出夾帶瘟疫的灰燼風暴，灰燼人仍在荒野裡等著尼瑞瓦因。', 'Red Mountain breathed out ash storms that carried a plague. In the wastes the Ashlanders still waited for the Nerevarine.'],
      marks: [
        { t: 'haze', at: RED, r: 150 },
        place([2108, 480], redMountain, 's'),
        land([2000, 350], ['灰燼人', 'Ashlanders'], { d: 0.6 }),
        land([2210, 590], ['瓦登費爾', 'Vvardenfell']),
      ],
    },
  },
  prisoner: {
    0: {
      view: [1360, 180, 2460, 1080],
      when: Y427,
      title: ['從帝都到瓦登費爾', 'From the Imperial City to Vvardenfell'],
      text: ['皇帝下令釋放一名囚犯，用船送到瓦登費爾。虛線只表示方向，不是實際航線。', 'The emperor had a prisoner released and shipped to Vvardenfell. The dashed line shows the direction, not the actual course.'],
      marks: [
        place([1580, 914], ['帝都', 'Imperial City'], 's'),
        route([[1600, 900], [1780, 850], [1950, 760], [2046, 654]], 'red', { d: 0.4 }),
        vvardenfell,
        prisoner(LANDING, 's', 1.6),
      ],
    },
    1: {
      view: VVARDENFELL,
      when: Y427,
      title: ['替刀鋒衛士辦事', 'Working for the Blades'],
      text: ['囚犯先四處打聽預言，再走進北方的荒野，找到最信奉預言的烏希拉庫部落。', 'The prisoner first asked about the prophecy, then walked into the northern wastes to the tribe that held to it most firmly, the Urshilaku.'],
      marks: [
        place(LANDING, ['上岸', 'Landing'], 'w'),
        route([[2042, 642], [2020, 595], [1985, 500], [1985, 420], [2008, 358]], 'red', { d: 0.3 }),
        place(CAMP, ['烏希拉庫部落', 'Urshilaku camp'], 'n', { d: 1.4 }),
      ],
    },
    2: {
      view: NORTH,
      when: Y427,
      title: ['有可能成為的人', 'Someone who might become'],
      text: ['女智者妮巴妮·梅薩說，囚犯還不是尼瑞瓦因，但有可能成為尼瑞瓦因。', 'The wise woman Nibani Maesa said that the prisoner was not the Nerevarine, but might become the Nerevarine.'],
      marks: [camp, prisoner([2060, 400], 's', 0.3)],
    },
  },
  disease: {
    0: {
      view: VVARDENFELL,
      when: Y427,
      title: ['瘟疫的考驗', 'The trial of the plague'],
      text: ['預言說，瘟疫傷不了尼瑞瓦因。瘟疫正從紅山往外擴散。', 'The prophecy said that no plague could harm the Nerevarine, and a plague was spreading from Red Mountain.'],
      marks: [
        { t: 'pulse', at: RED, r: 230, tone: 'red', d: 0.4 },
        { t: 'haze', at: RED, r: 170, hot: true },
        place([2108, 480], redMountain, 's'),
      ],
    },
    1: {
      view: VVARDENFELL,
      when: Y427,
      title: ['達格斯·烏爾的據點', "Dagoth Ur's hidden base"],
      text: ['囚犯到西海岸剿滅一處據點。祭司臨死前下了詛咒，把病傳了過來。', 'The prisoner destroyed a base on the west coast. Its dying priest laid a curse and passed the disease on.'],
      marks: [
        person('dagoth-ur', [2140, 440], 'n'),
        { t: 'heart', at: [2140, 505] },
        route([[2024, 600], [2000, 560], [1992, 520]], 'red', { d: 0.5 }),
        prisoner([2030, 610], 's', 0.3),
        { t: 'cross', at: [1988, 505], d: 1.5 },
        note([1965, 470], ['西海岸的據點', 'Hidden base'], { d: 1.5 }),
      ],
    },
    2: {
      view: VVARDENFELL,
      when: Y427,
      title: ['法師的塔', "The wizard's tower"],
      text: ['迪維斯·菲爾的塔在東岸外的小島上。他的藥消去了痛苦與潰爛，病卻留了下來。', "Divayth Fyr's tower stood on an islet off the east coast. His potion took away the pain and the rotting, but the disease stayed."],
      marks: [
        route([[2030, 600], [2130, 575], [2210, 540], [2240, 516]], 'red', { d: 0.3 }),
        place(FYR, ['迪維斯·菲爾的塔', "Divayth Fyr's tower"], 'n', { d: 1.3 }),
        prisoner([2110, 590], 's', 0.3),
      ],
    },
    3: {
      view: VVARDENFELL,
      when: Y427,
      title: ['失傳的一段預言', 'The lost part of the prophecy'],
      text: ['囚犯救出一名遭關押的祭司，在東岸的修道院讀到禁書：尼瑞瓦因會是外地人。', 'The prisoner freed a priestess from her cell and read the forbidden books in a monastery on the east coast: the Nerevarine would be an outlander.'],
      marks: [
        place(VIVEC_CITY, ['祭司關押處', 'Where the priestess was held'], 's'),
        route([[2136, 650], [2190, 610], [2250, 612], [2282, 632]], 'red', { d: 0.4 }),
        place(HOLAMAYAN, ['霍拉瑪揚修道院', 'Holamayan monastery'], 'n', { d: 1.4 }),
      ],
    },
  },
  ring: {
    0: {
      view: NORTH,
      when: Y427,
      title: ['黎明與黃昏的門', 'The door of dawn and dusk'],
      text: ['謎語指向北方荒野的一個洞窟，門只在黎明與黃昏打開。', 'The riddle led to a cave in the northern wastes, whose door opened only at dawn and at dusk.'],
      marks: [
        camp,
        route([[2028, 350], [2070, 372], [2118, 358]], 'red', { d: 0.4 }),
        place(CAVERN, ['化身洞窟', 'Cavern of the Incarnate'], 'e', { d: 1.3 }),
      ],
    },
    1: {
      view: NORTH,
      when: Y427,
      title: ['戴上月與星', 'Putting on Moon-and-Star'],
      text: ['除了尼瑞瓦，任何人戴上這枚戒指都會死。囚犯戴上，平安無事。', 'The ring killed anyone but Nerevar who put it on. The prisoner put it on, and lived.'],
      marks: [
        { t: 'pulse', at: CAVERN, r: 90, tone: 'gold', d: 0.6 },
        prisoner(CAVERN, 's'),
      ],
    },
    2: {
      view: NORTH,
      when: Y427,
      title: ['尼瑞瓦轉世', 'Nerevar reborn'],
      text: ['阿祖拉稱這名外地人為尼瑞瓦轉世。歷代失敗者的亡魂也把自己的東西送了出來。', 'Azura named the outlander Nerevar reborn, and the ghosts of those who had failed gave up the things they had owned.'],
      marks: [
        person('nerevar', [2060, 352], 's', { lost: true }),
        hero([2200, 352], 's', 0.6),
      ],
    },
  },
  houses: {
    0: {
      view: VVARDENFELL,
      when: Y427,
      title: ['互不信任的丹莫', 'Dunmer who did not trust one another'],
      text: ['城鎮裡的各大家族與荒野上的灰燼人，都要承認同一個外地人。', 'The Great Houses in the towns and the Ashlanders in the wastes all had to accept the same outlander.'],
      marks: [
        land([2080, 335], ['灰燼人', 'Ashlanders']),
        land([2080, 590], ['各大家族', 'Great Houses'], { d: 0.4 }),
        hero([2108, 450], 's', 0.8),
      ],
    },
    1: {
      view: VVARDENFELL,
      when: Y427,
      title: ['三個家族', 'Three Houses'],
      text: ['瑞多然在西，泰爾瓦尼在東岸的島上，赫拉魯在西南。三家最後都推舉外地人為統帥。', 'Redoran sat in the west, Telvanni on the islands in the east, Hlaalu in the southwest. In the end all three named the outlander Hortator.'],
      marks: [
        place([2010, 478], ['瑞多然家族', 'House Redoran'], 'n'),
        place([2022, 595], ['赫拉魯家族', 'House Hlaalu'], 's', { d: 0.4 }),
        place([2292, 478], ['泰爾瓦尼家族', 'House Telvanni'], 's', { d: 0.8 }),
        hero([2190, 585], 's', 1.2),
      ],
    },
    2: {
      view: VVARDENFELL,
      when: Y427,
      title: ['四個部落', 'Four tribes'],
      text: ['四個部落散居荒野，各出一道難題；全部解決之後，都承認這就是尼瑞瓦因。', 'The four tribes lived scattered across the wastes and each set a hard task. When all were done, all four acknowledged the Nerevarine.'],
      marks: [
        place(CAMP, ['烏希拉庫', 'Urshilaku'], 'n'),
        place([2222, 345], ['阿赫姆薩', 'Ahemmusa'], 'n', { d: 0.3 }),
        place([2195, 412], ['扎伊納布', 'Zainab'], 's', { d: 0.6 }),
        place([2205, 566], ['埃拉貝尼姆蘇恩', 'Erabenimsun'], 's', { d: 0.9 }),
        hero([2070, 470], 's', 1.3),
      ],
    },
    3: {
      view: VVARDENFELL,
      when: Y427,
      title: ['去見維威克', 'To meet Vivec'],
      text: ['大主教私下安排尼瑞瓦因去見維威克。三神當中，只剩他還守著這座島。', 'The archcanon privately arranged a meeting with Vivec, the only one of the three gods still guarding the island.'],
      marks: [
        FENCE,
        route([[2070, 480], [2030, 560], [2060, 625], [2108, 650]], 'red', { d: 0.3 }),
        hero([2060, 470], 'w'),
        person('vivec', VIVEC_CITY, 's', { d: 1 }),
      ],
    },
  },
  'red-mountain': {
    0: {
      view: VVARDENFELL,
      when: Y427,
      title: ['維威克交出「怨靈守衛」', 'Vivec hands over Wraithguard'],
      text: ['維威克承認當年的背誓，把能安全拿起錘與刃的護手交給尼瑞瓦因。', 'Vivec admitted the broken oath and gave the Nerevarine the gauntlet that made it safe to hold the hammer and the blade.'],
      marks: [
        FENCE,
        person('vivec', VIVEC_CITY, 's'),
        hero([2030, 610], 'w', 0.4),
      ],
    },
    1: {
      view: [1900, 300, 2320, 640],
      when: Y427,
      title: ['越過魔法屏障', 'Through the barrier'],
      text: ['尼瑞瓦因攻下山中據點，奪回錘與刃，拒絕了達格斯·烏爾聯手的提議。', "The Nerevarine stormed the citadels, took back the hammer and the blade, and refused Dagoth Ur's offer to join forces."],
      marks: [
        FENCE,
        army([[2090, 590], [2100, 545], [2108, 492]], 'red', { d: 0.5 }),
        hero([2060, 590], 's'),
        person('dagoth-ur', [2108, 432], 'n', { d: 0.3 }),
      ],
    },
    2: {
      view: [1900, 300, 2320, 640],
      when: Y427,
      title: ['達格斯·烏爾的結局', 'The end of Dagoth Ur'],
      text: ['錘與刃解開束縛心臟的魔法，達格斯·烏爾隨巨像毀滅，瘟疫停止。', 'Hammer and blade undid the enchantment on the Heart. Dagoth Ur perished with his giant, and the plague was over.'],
      event: 'nerevarine-defeats-dagoth-ur',
      marks: [
        { t: 'pulse', at: RED, r: 150, tone: 'gold', d: 1.2 },
        { t: 'heart', at: RED, gone: true },
        person('dagoth-ur', [2190, 440], 's', { lost: true }),
        hero([2020, 440], 's'),
      ],
    },
  },
  mournhold: {
    0: {
      view: MORROWIND,
      when: Y427,
      title: ['刺客的線索', "The assassins' trail"],
      text: ['黑暗兄弟會派刺客夜襲，線索指向大陸上的首都哀傷之城。', 'Assassins of the Dark Brotherhood struck by night, and the trail led to the capital on the mainland, Mournhold.'],
      marks: [
        vvardenfell,
        route([[2130, 640], [2200, 720], [2250, 800], [2268, 848]], 'red', { d: 0.4 }),
        hero([2115, 640], 'w'),
        place(MOURNHOLD, ['哀傷之城', 'Mournhold'], 's', { d: 1.4 }),
      ],
    },
    1: {
      view: MAINLAND,
      when: Y427,
      title: ['女神的請求', "The goddess's request"],
      text: ['阿瑪萊西亞公開承認尼瑞瓦因，接著要對方進入發條城，殺了索薩·希爾。', 'Almalexia publicly acknowledged the Nerevarine, then asked for the death of Sotha Sil in his Clockwork City.'],
      marks: [
        person('almalexia', MOURNHOLD, 's'),
        hero([2110, 860], 's', 0.3),
        route([[2300, 842], [2400, 780], 'inset'], 'red', { d: 0.9 }),
        clockwork('sotha-sil', ['索薩·希爾', 'Sotha Sil'], 0.6),
      ],
    },
    2: {
      view: MAINLAND,
      when: Y427,
      title: ['女神倒下', 'The goddess falls'],
      text: ['索薩·希爾早已死在阿瑪萊西亞手中。她想讓尼瑞瓦因也死在這裡，倒下的卻是自己。', "Sotha Sil was already dead by Almalexia's hand. She meant the Nerevarine to die here too, but it was she who fell."],
      event: 'almalexia-murders-sotha-sil',
      marks: [
        place(MOURNHOLD, ['哀傷之城', 'Mournhold'], 's'),
        route([[2286, 850], [2400, 780], 'inset']),
        hero([2380, 800], 's', 0.4),
        clockwork('almalexia', ['阿瑪萊西亞', 'Almalexia'], 1.1, true),
      ],
    },
  },
  hunt: {
    0: {
      view: SOLSTHEIM,
      when: Y427,
      title: ['冰雪之島', 'The island of ice'],
      text: ['索瑟海姆在瓦登費爾西北方的海上。狼人襲擊島嶼東南岸的霜蛾堡壘，隊長失蹤。', 'Solstheim lies in the sea northwest of Vvardenfell. Werewolves attacked Fort Frostmoth on its southeastern shore, and the captain disappeared.'],
      marks: [
        land([1888, 112], ['索瑟海姆', 'Solstheim']),
        { t: 'pulse', at: FROSTMOTH, r: 40, tone: 'red', d: 0.8 },
        place(FROSTMOTH, ['霜蛾堡壘', 'Fort Frostmoth'], 's'),
        hero([1880, 185], 'w', 0.4),
      ],
    },
    1: {
      view: SOLSTHEIM,
      when: Y427,
      title: ['斯卡爾人的考驗', 'The tests of the Skaal'],
      text: ['尼瑞瓦因到東北方的村子，通過考驗，聽見狩獵魔神每個紀元降臨一次的預言。', 'In a village in the northeast the Nerevarine passed the tests and heard the prophecy of the Daedric Prince who came to hunt once in every era.'],
      marks: [
        place(FROSTMOTH, ['霜蛾堡壘', 'Fort Frostmoth'], 's'),
        route([[1920, 222], [1914, 200], [1924, 180]], 'red', { d: 0.3 }),
        place(SKAAL, ['斯卡爾人的村子', 'Skaal village'], 'n', { d: 1.2 }),
        hero([1870, 195], 'w'),
      ],
    },
    2: {
      view: SOLSTHEIM,
      when: Y427,
      title: ['大狩獵', 'The Great Hunt'],
      text: ['月亮轉紅，尼瑞瓦因被帶進冰川裡的迷宮，擊敗海爾辛的一個化身才脫身。', "The moon turned red. Taken into a maze inside a glacier, the Nerevarine got out only after defeating one of Hircine's aspects."],
      event: 'bloodmoon-prophecy',
      marks: [
        { t: 'pulse', at: GLACIER, r: 60, tone: 'red', d: 0.5 },
        place(GLACIER, ['盟泰格冰川', 'Mortrag Glacier'], 'n'),
        hero([1905, 200], 'e', 0.6),
      ],
    },
  },
  east: {
    0: {
      view: MORROWIND,
      when: ['第三紀元末', 'End of the Third Era'],
      title: ['三神的時代結束', 'The end of the Tribunal'],
      text: ['兩位神死了，維威克也失去蹤影。神殿撤回對預言的禁令。', 'Two of the gods were dead and Vivec had disappeared. The Temple lifted its ban on the prophecy.'],
      marks: [
        person('almalexia', MOURNHOLD, 's', { lost: true }),
        clockwork('sotha-sil', ['索薩·希爾', 'Sotha Sil'], 0.2, true),
        person('vivec', VIVEC_CITY, 's', { lost: true, d: 0.4 }),
        hero([2108, 440], 'n', 0.9),
      ],
    },
    1: {
      view: [1800, 200, 2860, 1000],
      when: ['第三紀元末', 'End of the Third Era'],
      title: ['渡海東去', 'Across the sea'],
      text: ['傳言說尼瑞瓦因去了東方的大陸阿卡維爾，從此沒有消息。', 'Rumor said that the Nerevarine had sailed for Akavir, the continent in the east. Nothing more was heard.'],
      marks: [
        land([2160, 900], ['晨風', 'Morrowind']),
        route([[2290, 600], [2450, 640], [2620, 560], 'inset'], 'red', { d: 0.4 }),
        { t: 'inset', who: 'nerevarine', name: ['尼瑞瓦因', 'The Nerevarine'], where: ['阿卡維爾，在這張地圖之外', 'Akavir, beyond this map'], d: 1.4 },
      ],
    },
  },
};
export default story;
