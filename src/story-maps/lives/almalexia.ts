import { army, land, note, person, place, route, type Both, type Mark, type Point, type StoryMap } from '../../lib/story-marks';

const RED: Point = [2108, 450];
const MOURNHOLD: Point = [2271, 860];
const ANTLERS: Point = [2062, 768];

const MORROWIND = [1600, 130, 2560, 1010] as const;
const VVARDENFELL = [1830, 250, 2400, 760] as const;
const MAINLAND = [1960, 600, 2690, 1000] as const;

const WAR: Both = ['約第一紀元 700 年', 'Around 1E 700'];
const LATER: Both = ['幾年之後', 'Some years later'];
const GODDESS: Both = ['成神以後', 'As a living goddess'];
const Y427: Both = ['第三紀元 427 年', '3E 427'];
const mournhold = place(MOURNHOLD, ['哀傷之城', 'Mournhold'], 's');
const redMountain = place(RED, ['紅山', 'Red Mountain'], 's');
const her = (at: Point = [2271, 820], d = 0) => person('almalexia', at, 'n', { d });
const clockwork = (who: string, name: Both, d = 0, lost = false): Mark<Both> => ({
  t: 'inset', who, name, where: ['發條城，凡間地圖上找不到', 'Clockwork City, on no mortal map'], d, ...(lost && { lost }),
});

const story: StoryMap = {
  opening: {
    0: {
      view: MORROWIND,
      when: ['第一紀元', 'First Era'],
      title: ['互相看不起的兩族', 'Two peoples, little love'],
      text: ['奇莫敬拜魔族，鍛莫只信賴自己的金屬造物。阿瑪萊西亞是奇莫。', 'The Chimer worshipped the Daedra, the Dwemer trusted only what they built of metal. Almalexia was a Chimer.'],
      marks: [{ t: 'region', ids: ['morrowind'], tone: 'gold' }, note([2300, 700], ['奇莫', 'Chimer']), note([2108, 520], ['鍛莫', 'Dwemer'], { d: 0.3 }), person('almalexia', [2200, 800], 's', { d: 0.6 })],
    },
    1: {
      view: MORROWIND,
      when: ['往後三千多年', 'For more than three thousand years'],
      title: ['走在街上的女神', 'A goddess in the streets'],
      text: ['她在聖城哀傷之城醫治病人，子民稱她慈悲夫人。', 'In her holy city of Mournhold she healed the sick, and her people called her the Lady of Mercy.'],
      marks: [mournhold, { t: 'pulse', at: MOURNHOLD, r: 80, tone: 'gold' }, her(undefined, 0.4)],
    },
  },
  queen: {
    0: {
      view: MORROWIND,
      when: ['第一紀元 416 年以後', 'After 1E 416'],
      title: ['統帥的王后', 'The Hortator’s queen'],
      text: ['尼瑞瓦與杜馬克聯手趕走諾德人。成婚那天，杜馬克送給新人一對燃火的劍。', 'Nerevar and Dumac drove out the Nords together. On the wedding day Dumac gave the couple a pair of flaming swords.'],
      event: 'first-council-expels-nords',
      marks: [person('nerevar', [2170, 790], 'w'), person('almalexia', [2290, 790], 's', { d: 0.2 }), person('dumac', [2108, 440], 'n', { d: 0.5 }), route([[2130, 480], [2190, 620], [2230, 740]], 'gold', { d: 0.7, sea: true })],
    },
    1: {
      view: MORROWIND,
      when: ['第一紀元 416 年以後', 'After 1E 416'],
      title: ['從不信任鍛莫', 'No trust in the Dwemer'],
      text: ['她與索薩·希爾、維威克同為謀士。她從一開始就不相信和平能長久。', 'She was a counselor with Sotha Sil and Vivec, and from the start she did not believe that the peace would last.'],
      marks: [person('almalexia', [2090, 850], 's'), person('sotha-sil', [2200, 870], 's', { d: 0.2 }), person('vivec', [2310, 850], 's', { d: 0.4 }), note([2108, 520], ['鍛莫', 'Dwemer'], { d: 0.7 })],
    },
    2: {
      view: VVARDENFELL,
      when: WAR,
      title: ['主戰的人', 'A voice for war'],
      text: ['達格斯·烏爾說，鍛莫要拿洛克汗之心造出新神。她力主開戰。', 'Dagoth Ur said that the Dwemer meant to make a new god from the Heart of Lorkhan. She pressed for war.'],
      marks: [{ t: 'heart', at: RED }, { t: 'pulse', at: RED, r: 120, tone: 'red' }, person('dagoth-ur', [2200, 420], 'e', { d: 0.3 }), person('almalexia', [2060, 580], 's', { d: 0.6 }), person('nerevar', [2200, 585], 's', { d: 0.8 })],
    },
  },
  war: {
    0: {
      view: MAINLAND,
      when: WAR,
      title: ['十一道城門', 'Eleven gates'],
      text: ['維威克的《講道》說，鍛莫的戰爭機械攻破十一道城門，她換上群蛇纏繞的戰爭面容迎敵。', 'Vivec’s sermons say that Dwemer machines broke eleven gates, and that she met them wearing a war face wreathed in snakes.'],
      marks: [army([[2130, 740], [2190, 790], [2245, 840]], 'gold', { d: 0.3, sea: true }), { t: 'pulse', at: MOURNHOLD, r: 60, tone: 'red', d: 0.8 }, mournhold, person('almalexia', [2350, 830], 'e', { d: 0.6 })],
    },
    1: {
      view: VVARDENFELL,
      when: WAR,
      title: ['山坡上的誓言', 'An oath on the mountainside'],
      text: ['尼瑞瓦重傷被抬出來。三位謀士向阿祖拉立誓，他才肯讓步留下工具。', 'Nerevar was carried out badly wounded, and gave way on keeping the tools only once the three had sworn to Azura.'],
      event: 'battle-of-red-mountain',
      marks: [{ t: 'heart', at: RED }, person('nerevar', [2215, 540], 'e'), person('almalexia', [1985, 545], 's', { d: 0.4 }), person('sotha-sil', [2055, 560], 's', { d: 0.6 }), person('vivec', [2125, 575], 's', { d: 0.8 })],
    },
    2: {
      view: VVARDENFELL,
      when: WAR,
      title: ['丈夫去世', 'Her husband dies'],
      text: ['達格斯·烏爾交戰後失蹤，尼瑞瓦不久去世，斷劍真實之焰下落不明。', 'Dagoth Ur vanished after the fight, Nerevar died soon after, and the pieces of the broken Trueflame were lost.'],
      marks: [{ t: 'heart', at: RED }, person('dagoth-ur', [2108, 385], 'n', { lost: true }), person('nerevar', [2215, 540], 'e', { lost: true, d: 0.4 }), person('almalexia', [2050, 560], 's')],
    },
  },
  goddess: {
    0: {
      view: VVARDENFELL,
      when: LATER,
      title: ['前往心臟', 'To the Heart'],
      text: ['索薩·希爾參透了工具的奧祕。三人一同前往紅山底下，用工具改造了自己。', 'Sotha Sil worked out how to use the tools. Together the three went under Red Mountain and remade themselves.'],
      event: 'tribunal-apotheosis',
      marks: [
        { t: 'heart', at: RED },
        { t: 'pulse', at: RED, r: 120, tone: 'gold', d: 0.8 },
        route([[2060, 610], [2070, 540], [2098, 475]], 'gold', { d: 0.3, sea: true }),
        person('sotha-sil', [2000, 520], 'w'),
        person('almalexia', [2108, 385], 'n', { d: 0.4 }),
        person('vivec', [2210, 520], 'e', { d: 0.6 }),
      ],
    },
    1: {
      view: MORROWIND,
      when: LATER,
      title: ['只有她回復金色', 'She alone turned gold again'],
      text: ['阿祖拉降下詛咒，奇莫都變成灰膚的丹莫。阿瑪萊西亞替自己選回了奇莫的金色。', 'Azura cursed them, and all Chimer became grey Dunmer. Almalexia chose the gold of the Chimer for herself.'],
      marks: [{ t: 'region', ids: ['morrowind'], tone: 'ash' }, note([2150, 740], ['奇莫 → 丹莫', 'Chimer → Dunmer'], { d: 0.4, sea: true }), her([2290, 830], 0.7)],
    },
  },
  mercy: {
    0: {
      view: MORROWIND,
      when: GODDESS,
      title: ['三位一體', 'Three in one'],
      text: ['她與維威克、索薩·希爾合稱阿瑪希維，象徵慈悲、寬恕與守護。', 'With Vivec and Sotha Sil she made up Almsivi, and she stood for mercy, forgiveness and protection.'],
      marks: [her(), person('vivec', [2123, 620], 'n', { d: 0.3 }), clockwork('sotha-sil', ['索薩·希爾', 'Sotha Sil'], 0.5), mournhold],
    },
    1: {
      view: MAINLAND,
      when: GODDESS,
      title: ['聖城哀傷之城', 'The holy city'],
      text: ['她的聖城位在英多里爾家族的領地上。她在街道上醫治病人，救濟窮人。', 'Her holy city stood on the lands of House Indoril. She walked its streets, healing the sick and helping the poor.'],
      marks: [{ t: 'pulse', at: MOURNHOLD, r: 60, tone: 'gold' }, land([2400, 900], ['英多里爾家族', 'House Indoril']), mournhold, her()],
    },
  },
  defender: {
    0: {
      view: MAINLAND,
      when: ['第一紀元末年', 'Late First Era'],
      title: ['從廢墟中重建', 'Rebuilt from the ruins'],
      text: ['梅魯涅斯·大袞把哀傷之城夷為廢墟。她與索薩·希爾把他趕回湮滅。', 'Mehrunes Dagon laid Mournhold in ruins. She and Sotha Sil drove him back to Oblivion.'],
      marks: [
        { t: 'haze', at: MOURNHOLD, r: 70, hot: true },
        mournhold,
        person('mehrunes-dagon', [2360, 790], 'e'),
        person('almalexia', [2190, 850], 'w', { d: 0.4 }),
        person('sotha-sil', [2230, 780], 'n', { d: 0.6 }),
      ],
    },
    1: {
      view: MORROWIND,
      when: ['第二紀元 572 年', '2E 572'],
      title: ['海灘上的防線', 'A line on the beach'],
      text: ['她的軍團在海灘守住陣地。諾德人從背後殺到，黑沼的援軍趕來，維威克掀起巨浪。', 'Her legion held the beach. The Nords struck from behind, help came from Black Marsh, and Vivec raised a wave.'],
      event: 'second-akaviri-invasion',
      marks: [
        army([[1760, 540], [1880, 660], [2020, 760]], 'grey'),
        army([[1700, 440], [1770, 500], [1830, 590]], 'blue', { d: 0.8 }),
        army([[2130, 990], [2110, 900], [2085, 810]], 'gold', { d: 1 }),
        person('almalexia', [2200, 800], 'e', { d: 0.4 }),
        { t: 'pulse', at: [2090, 725], r: 60, tone: 'blue', d: 1.4 },
        place(ANTLERS, ['維威克之角', 'Vivec’s Antlers'], 's'),
      ],
    },
  },
  waning: {
    0: {
      view: MORROWIND,
      when: ['第二紀元 882 年–第三紀元', '2E 882–Third Era'],
      title: ['再也到不了心臟', 'Barred from the Heart'],
      text: ['達格斯·烏爾把三人逐退。她一季又一季地征討紅山，力量卻一點一點流失。', 'Dagoth Ur drove the three away. Season after season she marched on Red Mountain while her power ebbed.'],
      marks: [
        { t: 'heart', at: RED },
        person('dagoth-ur', [2108, 385], 'n'),
        mournhold,
        her([2330, 820]),
        army([[2265, 820], [2280, 660], [2200, 540], [2150, 480]], 'red', { d: 0.5 }),
      ],
    },
    1: {
      view: MORROWIND,
      when: ['第三紀元 417 年', '3E 417'],
      title: ['不再露面', 'Out of sight'],
      text: ['她與索薩·希爾在山中失去兩件工具，靠維威克才脫身。她回到城裡，不再在子民面前露面。', 'She and Sotha Sil lost two of the tools in the mountain and escaped only through Vivec. Back in her city she was seen no more.'],
      marks: [redMountain, route([[2130, 480], [2200, 560], [2280, 680], [2275, 840]], 'grey', { d: 0.3 }), mournhold, { t: 'haze', at: MOURNHOLD, r: 70, d: 1 }],
    },
  },
  trueflame: {
    0: {
      view: MAINLAND,
      when: Y427,
      title: ['外來者進城', 'A stranger comes to the city'],
      text: ['一名外來者來到哀傷之城，有人說對方就是尼瑞瓦因。女神重新露面，說的話卻陰暗苦澀。', 'A stranger came to Mournhold, and some said it was the Nerevarine. The goddess showed herself again, but her words were dark and bitter.'],
      marks: [mournhold, her(), person('nerevarine', [2170, 860], 'w', { d: 0.5 })],
    },
    1: {
      view: MAINLAND,
      when: Y427,
      title: ['落在城裡的灰燼', 'Ash over the city'],
      text: ['她派英雄啟動地底的天候機械，讓灰燼風暴落在她認為不夠虔誠的子民頭上。', 'She sent the hero to start a weather machine under the city, and ash storms fell on people she thought lacking in faith.'],
      marks: [{ t: 'haze', at: MOURNHOLD, r: 100, d: 0.4 }, mournhold, her()],
    },
    2: {
      view: MAINLAND,
      when: Y427,
      title: ['當成歸來的丈夫', 'Taken for her husband'],
      text: ['她要英雄重鑄真實之焰，好讓丈夫再次站在她身旁，接著派英雄去殺索薩·希爾。', 'She had the hero reforge Trueflame so that her husband might stand beside her again, then sent the hero to kill Sotha Sil.'],
      marks: [mournhold, her(), person('nerevarine', [2360, 850], 'e', { d: 0.3 }), route([[2390, 830], [2470, 780], 'inset'], 'red', { d: 0.8 }), clockwork('sotha-sil', ['索薩·希爾', 'Sotha Sil'], 0.6)],
    },
  },
  'clockwork-city': {
    0: {
      view: MAINLAND,
      when: Y427,
      title: ['她說出自己做過的事', 'She tells what she did'],
      text: ['索薩·希爾早已死在她手中。她原本要英雄也死在這裡，成為她的殉道者。', 'Sotha Sil had already died by her hand. She meant the hero to die here too, as her martyr.'],
      event: 'almalexia-murders-sotha-sil',
      marks: [mournhold, clockwork('sotha-sil', ['索薩·希爾', 'Sotha Sil'], 0.2, true)],
    },
    1: {
      view: MAINLAND,
      when: Y427,
      title: ['希望之火對真實之焰', 'Hopesfire against Trueflame'],
      text: ['兩把雙生劍交鋒。她從心臟得來的力量已經離她而去，英雄殺了她。', 'The twin swords crossed. The power she had drawn from the Heart was gone, and the hero killed her.'],
      marks: [mournhold, person('nerevarine', [2360, 850], 'e'), route([[2390, 830], [2470, 780], 'inset'], 'red', { d: 0.2 }), clockwork('almalexia', ['阿瑪萊西亞', 'Almalexia'], 0.4, true)],
    },
    2: {
      view: MAINLAND,
      when: Y427,
      title: ['風暴停歇', 'The storms stop'],
      text: ['籠罩哀傷之城的灰燼風暴停了。阿祖拉說，她的死是晨風的福分。', 'The ash storms over Mournhold ceased. Azura called her death a blessing for Morrowind.'],
      marks: [mournhold, { t: 'pulse', at: MOURNHOLD, r: 80, tone: 'gold' }, person('nerevarine', [2170, 860], 'w', { d: 0.3 })],
    },
  },
  saint: {
    0: {
      view: MAINLAND,
      when: ['第三紀元 427 年以後', 'After 3E 427'],
      title: ['沒有人相信', 'No one believed it'],
      text: ['城裡幾乎沒有人相信英雄的話。神殿裡只傳言她暫時離開了城市。', 'Almost no one in the city believed the hero. In the temple it was only whispered that she had gone away for a time.'],
      marks: [mournhold, person('almalexia', [2271, 820], 'n', { lost: true })],
    },
    1: {
      view: [1700, 60, 2560, 1010],
      when: ['第四紀元 5 年以後', 'After 4E 5'],
      title: ['只剩聖人的名分', 'Only a saint'],
      text: ['紅山噴發後，她只以聖人的身分受人紀念。索瑟海姆仍有一小群信徒暗中崇拜她。', 'After Red Mountain erupted she was remembered only as a saint. On Solstheim a handful of followers worshipped her in secret.'],
      event: 'red-year',
      marks: [{ t: 'haze', at: RED, r: 170, hot: true }, redMountain, mournhold, land([1892, 190], ['索瑟海姆', 'Solstheim'], { d: 0.6 })],
    },
  },
};
export default story;
