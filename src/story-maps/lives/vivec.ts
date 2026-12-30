import { army, land, note, person, place, route, type Both, type Mark, type Point, type StoryMap } from '../../lib/story-marks';

const RED: Point = [2108, 450];
const VIVEC_CITY: Point = [2123, 656];
const MOURNHOLD: Point = [2271, 860];
const PALE_PASS: Point = [1440, 620];
const CITY: Point = [1580, 914];
const ANTLERS: Point = [2062, 768];
const FENCE = { t: 'fence', at: [2108, 458], rx: 112, ry: 74, still: true } as const;

const MORROWIND = [1600, 130, 2560, 1010] as const;
const VVARDENFELL = [1830, 250, 2400, 760] as const;

const WAR: Both = ['約第一紀元 700 年', 'Around 1E 700'];
const Y427: Both = ['第三紀元 427 年', '3E 427'];
const redMountain = place(RED, ['紅山', 'Red Mountain'], 's');
const vivecCity = place(VIVEC_CITY, ['維威克城', 'Vivec City'], 's');
const clockwork = (d = 0, lost = false): Mark<Both> => ({
  t: 'inset', who: 'sotha-sil', name: ['索薩·希爾', 'Sotha Sil'], where: ['發條城，凡間地圖上找不到', 'Clockwork City, on no mortal map'], d, ...(lost && { lost }),
});

const story: StoryMap = {
  opening: {
    0: {
      view: MORROWIND,
      when: ['第一紀元', 'First Era'],
      title: ['從前叫瑞斯戴恩', 'When it was called Resdayn'],
      text: ['晨風從前叫瑞斯戴恩。統帥尼瑞瓦與鍛莫結盟趕走諾德人，兩族和平共處了好幾個世紀。', 'Morrowind was once called Resdayn. Its Hortator, Nerevar, drove out the Nords with the Dwemer, and the two peoples lived in peace for centuries.'],
      marks: [{ t: 'region', ids: ['morrowind'], tone: 'red' }, land([2240, 930], ['瑞斯戴恩', 'Resdayn']), person('nerevar', [2180, 780], 's', { d: 0.4 }), redMountain],
    },
    1: {
      view: MORROWIND,
      when: ['第一紀元', 'First Era'],
      title: ['三位謀士', 'Three counselors'],
      text: ['維威克是三位謀士中資歷最淺的一位。三人後來成了神，最後只剩他還在。', 'Vivec was the youngest in standing of three counselors. They became gods, and in the end only he was left.'],
      marks: [
        person('nerevar', [2200, 740], 'n'),
        person('almalexia', [2090, 850], 's', { d: 0.3 }),
        person('sotha-sil', [2200, 870], 's', { d: 0.5 }),
        person('vivec', [2310, 850], 's', { d: 0.7 }),
      ],
    },
  },
  oath: {
    0: {
      view: VVARDENFELL,
      when: WAR,
      title: ['火山底下的消息', 'Word from under the volcano'],
      text: ['達格斯·烏爾說，卡格納克在紅山底下找到洛克汗之心，正用它打造新神。戰爭隨即爆發。', 'Dagoth Ur said that Kagrenac had found the Heart of Lorkhan under Red Mountain and was making a new god. War followed.'],
      marks: [{ t: 'heart', at: RED }, { t: 'pulse', at: RED, r: 120, tone: 'red' }, person('dagoth-ur', [2200, 420], 'e', { d: 0.4 }), redMountain],
    },
    1: {
      view: VVARDENFELL,
      when: WAR,
      title: ['三人立誓', 'Three swear an oath'],
      text: ['尼瑞瓦重傷，被抬出山外。三位謀士向阿祖拉立誓絕不使用工具，他才答應留下它們。', 'Nerevar was carried out badly wounded. Only when his three counselors swore to Azura never to use the tools did he let them be kept.'],
      event: 'battle-of-red-mountain',
      marks: [
        { t: 'heart', at: RED },
        person('nerevar', [2220, 560], 'e'),
        person('almalexia', [1985, 545], 's', { d: 0.4 }),
        person('sotha-sil', [2055, 560], 's', { d: 0.6 }),
        person('vivec', [2125, 575], 's', { d: 0.8 }),
      ],
    },
    2: {
      view: VVARDENFELL,
      when: WAR,
      title: ['不肯交出工具', 'The tools withheld'],
      text: ['看守工具的達格斯·烏爾不肯交還，動手之後失蹤。不久，尼瑞瓦也去世了。', 'Dagoth Ur, who guarded the tools, would not return them, and vanished after the fight. Soon Nerevar died too.'],
      marks: [{ t: 'heart', at: RED }, person('dagoth-ur', [2108, 385], 'n', { lost: true }), person('nerevar', [2220, 560], 'e', { d: 0.6, lost: true }), person('vivec', [2030, 540], 's')],
    },
  },
  god: {
    0: {
      view: MORROWIND,
      when: ['幾年之後', 'Some years later'],
      title: ['一半金，一半灰', 'Half gold, half grey'],
      text: ['三人背誓成神，奇莫變成灰膚的丹莫。維威克讓自己的身體一半是金色，一半是灰色。', 'The three broke their oath and became gods, and the Chimer turned into the grey Dunmer. Vivec kept half his body gold and half grey.'],
      event: 'tribunal-apotheosis',
      marks: [
        { t: 'region', ids: ['morrowind'], tone: 'ash' },
        { t: 'pulse', at: RED, r: 150, tone: 'gold' },
        note([2280, 820], ['奇莫 → 丹莫', 'Chimer → Dunmer'], { d: 0.6 }),
        person('vivec', [2060, 540], 's', { d: 0.4 }),
      ],
    },
  },
  city: {
    0: {
      view: VVARDENFELL,
      when: ['成神以後', 'As a living god'],
      title: ['懸在城上的巨石', 'The rock above the city'],
      text: ['維威克守護瓦登費爾，把巨石巴爾道撐在半空，懸在自己的聖城上方。', 'Vivec guarded Vvardenfell and held the great rock Baar Dau in the air above his holy city.'],
      marks: [
        land([2070, 560], ['瓦登費爾', 'Vvardenfell']),
        { t: 'rock', at: [2123, 634] },
        vivecCity,
        person('vivec', [2210, 600], 'e', { d: 0.4 }),
        redMountain,
      ],
    },
  },
  wars: {
    0: {
      view: [1300, 60, 2560, 1010],
      when: ['第一紀元 2703–2920 年', '1E 2703–2920'],
      title: ['切斷退路', 'Cutting off the retreat'],
      text: ['阿卡維爾人從北岸登陸，維威克從背後切斷補給，敵軍停在蒼白小徑。後來他又率丹莫與帝國打了八十年。', 'The Akaviri landed in the north. Vivec cut their supplies behind them, and they halted at Pale Pass. Later he led the Dunmer through eighty years of war with the Empire.'],
      event: 'reman-repels-akaviri',
      marks: [
        army([[1700, 90], [1640, 220], [1540, 480], [1455, 605]], 'grey', { sea: true }),
        place(PALE_PASS, ['蒼白小徑', 'Pale Pass'], 'w', { d: 0.8 }),
        army([[1980, 420], [1840, 330], [1690, 250]], 'red', { d: 1 }),
        person('vivec', [2020, 480], 's', { d: 1 }),
        person('reman', [1480, 760], 's', { d: 1.3 }),
        place(CITY, ['帝都', 'Imperial City'], 's'),
      ],
    },
    1: {
      view: MORROWIND,
      when: ['第二紀元 572 年', '2E 572'],
      title: ['從海中掀起的巨浪', 'A wave out of the sea'],
      text: ['卡瑪律的雪魔被困在黑檀心城西邊的海灘，維威克掀起巨浪擊潰他們。', 'The snow demons of Kamal were trapped on the beach west of Ebonheart, and Vivec raised a wave that destroyed them.'],
      event: 'second-akaviri-invasion',
      marks: [
        army([[1740, 520], [1880, 660], [2040, 762]], 'grey'),
        { t: 'pulse', at: [2090, 725], r: 70, tone: 'blue', d: 0.8 },
        place(ANTLERS, ['維威克之角', 'Vivec’s Antlers'], 's', { d: 1.1 }),
        person('vivec', [2123, 640], 'e', { d: 0.6 }),
      ],
    },
  },
  barrier: {
    0: {
      view: MORROWIND,
      when: ['第二紀元 882 年起', 'From 2E 882'],
      title: ['逐離心臟', 'Driven from the Heart'],
      text: ['達格斯·烏爾回來，在紅山伏擊三神。三神失去力量來源，選擇與泰伯·賽普汀簽訂停火協議。', 'Dagoth Ur came back and ambushed the three at Red Mountain. Cut off from their power, they signed the Armistice with Tiber Septim.'],
      marks: [
        { t: 'heart', at: RED },
        person('dagoth-ur', [2108, 385], 'n'),
        person('vivec', [2150, 640], 's', { d: 0.3 }),
        person('tiber-septim', [1760, 860], 's', { d: 0.8 }),
        army([[1780, 800], [1840, 760], [1900, 730]], 'grey', { d: 0.9 }),
      ],
    },
    1: {
      view: VVARDENFELL,
      when: ['第三紀元 417 年', '3E 417'],
      title: ['山邊的屏障', 'A barrier around the mountain'],
      text: ['三神早已在山的四周築起魔法屏障。這一年，阿瑪萊西亞與索薩·希爾在山中受困，是維威克救了他們。', 'The three had long since raised a barrier around the mountain. In this year Almalexia and Sotha Sil were pinned down inside, and Vivec brought them out.'],
      marks: [
        FENCE,
        person('dagoth-ur', [2108, 420], 'n'),
        person('almalexia', [2165, 480], 'e', { d: 0.4 }),
        person('sotha-sil', [2050, 485], 'w', { d: 0.5 }),
        route([[2120, 480], [2100, 530], [2090, 580]], 'gold', { d: 0.7 }),
        person('vivec', [2085, 600], 's', { d: 0.9 }),
      ],
    },
  },
  last: {
    0: {
      view: VVARDENFELL,
      when: Y427,
      title: ['交出護手', 'Handing over the gauntlet'],
      text: ['維威克知道心臟一旦解放，三神就會失去神性，仍把護手交給尼瑞瓦因。', 'Vivec knew that freeing the Heart would end the gods’ divinity, and still he gave the gauntlet to the Nerevarine.'],
      event: 'nerevarine-defeats-dagoth-ur',
      marks: [
        vivecCity,
        person('vivec', [2180, 625], 'e'),
        person('nerevarine', [2060, 590], 'w', { d: 0.3 }),
        route([[2085, 570], [2090, 520], [2102, 475]], 'red', { d: 0.6 }),
        { t: 'heart', at: RED, gone: true },
        person('dagoth-ur', [2108, 385], 'n', { d: 1.2, lost: true }),
      ],
    },
    1: {
      view: MORROWIND,
      when: ['第三紀元 427 年至紀元末', '3E 427 to the end of the era'],
      title: ['三神只剩一位', 'One of three'],
      text: ['阿瑪萊西亞與索薩·希爾在同一年相繼死去。第三紀元末，維威克也消失了。', 'Almalexia and Sotha Sil died within the same year. By the end of the Third Era Vivec had disappeared too.'],
      event: 'almalexia-murders-sotha-sil',
      marks: [
        place(MOURNHOLD, ['哀傷之城', 'Mournhold'], 's'),
        clockwork(0, true),
        person('almalexia', [2271, 820], 'n', { lost: true, d: 0.3 }),
        person('vivec', [2123, 620], 'n', { lost: true, d: 1 }),
      ],
    },
  },
  fall: {
    0: {
      view: VVARDENFELL,
      when: ['第四紀元 5 年', '4E 5'],
      title: ['巨石墜落', 'The rock falls'],
      text: ['巴爾道墜落，維威克城毀於一旦，紅山隨之噴發。', 'Baar Dau fell, Vivec City was destroyed, and Red Mountain erupted.'],
      event: 'red-year',
      marks: [
        { t: 'rock', at: [2123, 634], falls: true },
        { t: 'cross', at: VIVEC_CITY, d: 1 },
        vivecCity,
        { t: 'haze', at: RED, r: 170, hot: true, d: 1.3 },
        place(RED, ['紅山', 'Red Mountain'], 's'),
      ],
    },
  },
};
export default story;
