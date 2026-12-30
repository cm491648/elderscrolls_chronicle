import { army, land, note, person, place, route, type Both, type Mark, type Point, type Side, type Step, type StoryMap } from '../lib/story-marks';

const RED: Point = [2108, 450];
const VIVEC_CITY: Point = [2123, 656];
const MOURNHOLD: Point = [2271, 860];
const HOLAMAYAN: Point = [2291, 640];
const FENCE = { t: 'fence', at: [2108, 458], rx: 112, ry: 74 } as const;

const TAMRIEL = [180, 90, 2700, 1800] as const;
const MORROWIND = [1600, 130, 2560, 1010] as const;
const VVARDENFELL = [1830, 250, 2400, 760] as const;
const MOUNTAIN = [1900, 300, 2320, 640] as const;
const SOUTH = [1880, 300, 2420, 780] as const;
const MAINLAND = [1960, 600, 2690, 1000] as const;

const vvardenfell = land([2040, 528], ['瓦登費爾', 'Vvardenfell']);
const redMountain: Both = ['紅山', 'Red Mountain'];
const vivecCity: Both = ['維威克城', 'Vivec City'];
const holamayan = (side: Side, d = 0) => place(HOLAMAYAN, ['霍拉瑪揚修道院', 'Holamayan monastery'], side, { d });
/** The Clockwork City lies on no mortal map: it stands in a frame in the corner. */
const clockwork = (who: string, name: Both, o: { d?: number; lost?: boolean } = {}): Mark<Both> => ({
  t: 'inset', who, name, where: ['發條城，凡間地圖上找不到', 'Clockwork City, on no mortal map'], ...o,
});
const sothaSil: Both = ['索薩·希爾', 'Sotha Sil'];

const story: Record<string, Record<number, Step>> = {
  opening: {
    0: {
      view: TAMRIEL,
      when: ['故事的舞台', 'The setting'],
      title: ['晨風與紅山', 'Morrowind and Red Mountain'],
      text: ['晨風在泰姆瑞爾的東北角。外海的大島是瓦登費爾，紅山聳立在島的中央。', 'Morrowind lies in the northeast corner of Tamriel. The great island off its coast is Vvardenfell, with Red Mountain at its center.'],
      marks: [
        { t: 'region', ids: ['morrowind'], tone: 'red' },
        land([1180, 1020], ['泰姆瑞爾', 'Tamriel']),
        place([2250, 900], ['晨風', 'Morrowind']),
        place(RED, redMountain, 'n', { d: 0.6 }),
      ],
    },
    1: {
      view: VVARDENFELL,
      when: ['故事的核心', 'The heart of the story'],
      title: ['紅山底下的心臟', 'The heart under Red Mountain'],
      text: ['三神的力量來自這裡。信徒聽到的，卻是另一個故事。', 'The power of the three came from here. The faithful were told another story.'],
      marks: [land([2070, 575], ['瓦登費爾', 'Vvardenfell']), { t: 'heart', at: RED }, place([2108, 470], redMountain, 's')],
    },
  },
  prophet: {
    0: {
      view: TAMRIEL,
      when: ['神話紀元中期', 'Middle Merethic Era'],
      title: ['維洛斯出走', "Veloth's exodus"],
      text: ['先知帶著追隨者離開夏暮島，遠走東北，在後來稱為晨風的土地落腳。虛線只表示方向，實際路線沒有記載。', 'The prophet led his followers from the Summerset Isles far to the northeast, to the land later called Morrowind. The dashed line shows the direction only; the actual route is not recorded.'],
      event: 'velothi-exodus',
      marks: [
        place([560, 1390], ['夏暮島', 'Summerset Isles'], 's'),
        route([[600, 1330], [870, 1170], [1180, 860], [1560, 700], [1830, 610], [2010, 800]], 'red', { d: 0.3 }),
        place([2010, 800], ['瑞斯戴恩（後來的晨風）', 'Resdayn (later Morrowind)'], 'n', { d: 1.6 }),
      ],
    },
    1: {
      view: [1330, 130, 2560, 1010],
      when: ['第一紀元 416 年', '1E 416'],
      title: ['趕走諾德人', 'The Nords driven out'],
      text: ['諾德人從西邊入侵並統治此地。奇莫與鍛莫聯手，把他們逐出瑞斯戴恩。', 'The Nords had invaded from the west and ruled the land. Together the Chimer and the Dwemer drove them out of Resdayn.'],
      event: 'first-council-expels-nords',
      marks: [
        land([1530, 420], ['天際', 'Skyrim']),
        land([2240, 930], ['瑞斯戴恩', 'Resdayn']),
        army([[1500, 520], [1690, 560], [1870, 610]], 'grey'),
        note([1590, 590], ['諾德人入侵', 'The Nords invade']),
        army([[2060, 560], [1960, 440], [1720, 330]], 'red', { d: 1.2 }),
        note([2110, 596], ['奇莫與鍛莫聯軍', 'Chimer and Dwemer allies'], { d: 1.2 }),
      ],
    },
  },
  oath: {
    0: {
      view: VVARDENFELL,
      when: ['約第一紀元 700 年', 'About 1E 700'],
      title: ['紅山之戰', 'The Battle of Red Mountain'],
      text: ['奇莫的將領引出鍛莫大軍，尼瑞瓦與達格斯·烏爾趁機帶少數人潛入心臟所在的密室。兵力位置為示意。', 'The Chimer generals drew out the Dwemer host while Nerevar and Dagoth Ur slipped with a few others into the chamber of the Heart. The positions are only indicative.'],
      event: 'battle-of-red-mountain',
      marks: [
        place([2108, 425], ['鍛莫的要塞', 'Dwemer stronghold'], 'n'),
        army([[2120, 470], [2170, 520], [2196, 572]], 'grey', { d: 0.3 }),
        note([2226, 520], ['鍛莫主力', 'Dwemer host'], { d: 0.3 }),
        army([[2050, 646], [2110, 638], [2176, 602]], 'red', { d: 0.9 }),
        note([2126, 664], ['奇莫大軍', 'Chimer host'], { d: 0.9 }),
        route([[2004, 546], [2040, 505], [2090, 468]], 'red', { d: 1.7 }),
        person('nerevar', [1998, 560], 's', { d: 1.7, name: ['尼瑞瓦的小隊', "Nerevar's party"] }),
      ],
    },
    1: {
      view: MOUNTAIN,
      when: ['紅山決戰後', 'After the battle'],
      title: ['鍛莫消失，工具留下', 'The Dwemer vanish, the tools remain'],
      text: ['三件工具先由達格斯·烏爾看守。他拒絕交出，眾人動武奪回，他從此下落不明。', 'Dagoth Ur was left to guard the three tools. He would not give them up; they were taken by force, and he disappeared.'],
      marks: [
        { t: 'heart', at: RED },
        { t: 'pulse', at: RED, r: 120, tone: 'gold' },
        person('dagoth-ur', [2200, 400], 'e', { d: 0.4 }),
        person('nerevar', [1990, 560], 's', { d: 0.8, name: ['尼瑞瓦', 'Nerevar'] }),
        person('almalexia', [2070, 575], 's', { d: 1, name: null }),
        person('sotha-sil', [2140, 575], 's', { d: 1.2, name: null }),
        person('vivec', [2210, 575], 's', { d: 1.4, name: null }),
        note([2140, 622], ['三位謀士', 'The three counselors'], { d: 1.4 }),
      ],
    },
  },
  gods: {
    0: {
      view: MOUNTAIN,
      when: ['戰後幾年', 'A few years after the war'],
      title: ['審判席封神', 'The Tribunal become gods'],
      text: ['三人違背誓言回到紅山，用卡格納克的工具汲取心臟的力量。', "The three broke their oath, went back to Red Mountain and drew on the Heart with Kagrenac's tools."],
      event: 'tribunal-apotheosis',
      marks: [
        route([[2000, 590], [2050, 530], [2094, 470]]),
        route([[2108, 600], [2110, 540], [2108, 474]], 'red', { d: 0.2 }),
        route([[2220, 590], [2170, 530], [2122, 470]], 'red', { d: 0.4 }),
        person('almalexia', [1994, 590]),
        person('sotha-sil', [2108, 600]),
        person('vivec', [2222, 590]),
        { t: 'heart', at: RED, d: 1 },
      ],
    },
    1: {
      view: MORROWIND,
      when: ['同一時刻', 'At that moment'],
      title: ['奇莫變成丹莫', 'The Chimer become Dunmer'],
      text: ['阿祖拉斥責三人背誓。整個民族的膚色變成灰燼一般，眼睛轉紅。', "Azura rebuked the three for breaking their oath. The whole people's skin turned the color of ash and their eyes turned red."],
      marks: [
        { t: 'region', ids: ['morrowind'], tone: 'ash' },
        { t: 'pulse', at: RED, r: 520, tone: 'red' },
        place(RED, redMountain, 'n'),
        note([2250, 850], ['奇莫 → 丹莫', 'Chimer → Dunmer'], { d: 1 }),
      ],
    },
  },
  nation: {
    0: {
      view: MORROWIND,
      when: ['第一紀元到第二紀元', 'First Era to Second Era'],
      title: ['三位神，三個地方', 'Three gods, three places'],
      text: ['阿瑪萊西亞在哀傷之城，維威克在瓦登費爾，索薩·希爾則在凡間地圖上找不到的發條城。', 'Almalexia was in Mournhold, Vivec on Vvardenfell, and Sotha Sil in the Clockwork City, which no mortal map shows.'],
      marks: [
        vvardenfell,
        person('almalexia', MOURNHOLD, 's', { name: ['哀傷之城・阿瑪萊西亞', 'Almalexia, Mournhold'] }),
        person('vivec', VIVEC_CITY, 's', { d: 0.4 }),
        clockwork('sotha-sil', sothaSil, { d: 0.8 }),
      ],
    },
    2: {
      view: [1330, 90, 2560, 1010],
      when: ['第一紀元 2703 年到第二紀元 572 年', '1E 2703 to 2E 572'],
      title: ['三場對外戰爭', 'Three foreign wars'],
      text: ['阿卡維爾人兩度入侵，晨風也和雷曼王朝打了八十年，始終沒有被征服。箭頭只表示方向。', 'The Akaviri invaded twice, and Morrowind fought the Reman dynasty for eighty years. It was never conquered. The arrows show directions only.'],
      key: [
        { n: '1', tone: 'blue', when: ['第一紀元 2703 年', '1E 2703'], text: ['第一次阿卡維爾入侵', 'The first Akaviri invasion'], event: 'reman-repels-akaviri' },
        { n: '2', tone: 'grey', when: ['到第一紀元 2920 年', 'Until 1E 2920'], text: ['與雷曼王朝的八十年戰爭', 'Eighty years of war with the Reman dynasty'], event: 'assassination-of-reman-iii' },
        { n: '3', tone: 'red', when: ['第二紀元 572 年', '2E 572'], text: ['第二次入侵，維威克以巨浪淹沒敵軍', 'The second invasion: Vivec drowns the enemy under a great wave'], event: 'second-akaviri-invasion' },
      ],
      marks: [
        army([[2330, 110], [2080, 215], [1830, 330], [1640, 520], [1500, 640]], 'blue', { sea: true }),
        { t: 'number', at: [2330, 125], text: '1', tone: 'blue', sea: true },
        army([[1560, 880], [1740, 830], [1950, 820]], 'grey', { d: 1, sea: true }),
        { t: 'number', at: [1560, 880], text: '2', tone: 'grey', d: 1, sea: true },
        army([[1700, 260], [1670, 400], [1760, 590], [1890, 715], [1990, 735]], 'red', { d: 2 }),
        { t: 'number', at: [1705, 255], text: '3', tone: 'red', d: 2 },
        { t: 'pulse', at: [2000, 735], r: 70, tone: 'blue', d: 3 },
      ],
    },
  },
  armistice: {
    0: {
      view: VVARDENFELL,
      when: ['第二紀元 882 年', '2E 882'],
      title: ['紅山伏擊', 'Ambush at Red Mountain'],
      text: ['達格斯·烏爾帶著族人甦醒，占據心臟密室。前來補充神力的三神敗退。', 'Dagoth Ur and his kin woke and seized the chamber of the Heart. The three had come to renew their power and were driven off.'],
      marks: [
        person('dagoth-ur', [2108, 420], 'n'),
        route([[2054, 650], [2062, 590], [2090, 510]], 'blue'),
        route([[2184, 622], [2162, 575], [2125, 510]], 'blue', { d: 0.2 }),
        { t: 'cross', at: [2106, 505], d: 1.2 },
        note([2124, 612], ['三神每年的行程', 'The yearly journey of the three']),
      ],
    },
    1: {
      view: TAMRIEL,
      when: ['第二紀元末', 'End of the Second Era'],
      title: ['停火協議', 'The Armistice'],
      text: ['帝國軍團逼近邊境，維威克選擇談和。晨風成為行省，黃銅神像努米迪安交給帝國，後來用來攻打先祖神洲。', 'With the legions at the border, Vivec chose to make terms. Morrowind became a province, and the Empire received the brass god Numidium, later used against the Aldmeri Dominion.'],
      event: 'tamriel-unified-by-numidium',
      marks: [
        { t: 'region', ids: ['skyrim', 'high-rock', 'hammerfell', 'cyrodiil'], tone: 'gold' },
        land([1290, 930], ['帝國', 'The Empire']),
        army([[1480, 480], [1640, 500], [1770, 560]], 'gold', { d: 0.3 }),
        army([[1560, 780], [1730, 790], [1880, 830]], 'gold', { d: 0.3 }),
        route([[2100, 690], [2000, 800], [1800, 900], [1610, 905]], 'red', { d: 1.5, sea: true }),
        person('vivec', VIVEC_CITY, 'e', { d: 0.6 }),
        army([[1566, 923], [1330, 1340], [900, 1420], [610, 1380]], 'red', { d: 2.3 }),
        note([1160, 1470], ['努米迪安南下', 'Numidium marches south'], { d: 2.3 }),
      ],
    },
  },
  ghostfence: {
    0: {
      view: [1880, 280, 2340, 640],
      when: ['第二紀元末以後', 'From the end of the Second Era'],
      title: ['鬼牆', 'The Ghostfence'],
      text: ['三神殺不死達格斯·烏爾，只能沿著山腳築起魔法屏障，把他關在裡面。牆的走向為示意。', 'The three could not kill Dagoth Ur for good, so they shut him in with a magical barrier around the foot of the mountain. Its course here is only indicative.'],
      marks: [
        FENCE,
        place([2108, 532], ['鬼門：通往紅山的關口', 'Ghostgate, the way in to Red Mountain'], 's', { d: 1.4 }),
        person('dagoth-ur', [2108, 440], 'n', { d: 0.4 }),
      ],
    },
    2: {
      view: VVARDENFELL,
      when: ['第三紀元 417 年', '3E 417'],
      title: ['失去兩件工具', 'Two tools lost'],
      text: ['阿瑪萊西亞與索薩·希爾丟了錘子「離散」與短刃「哀慟」。三神從此很少露面，灰燼風暴與疫病越過鬼牆。', 'Almalexia and Sotha Sil lost Sunder and Keening. From then on the three were rarely seen, and ash storms and sickness spread past the Ghostfence.'],
      marks: [
        { t: 'haze', at: RED, r: 250 },
        { ...FENCE, still: true },
        person('dagoth-ur', [2108, 440], 'n', { name: ['奪走錘與刃', 'Takes the hammer and the blade'] }),
        note([2060, 590], ['疫病與灰燼風暴', 'Sickness and ash storms'], { d: 0.6 }),
      ],
    },
  },
  doubt: {
    0: {
      view: SOUTH,
      when: ['第三紀元末', 'Late Third Era'],
      title: ['異議祭司的藏身處', "The Dissident Priests' refuge"],
      text: ['質疑教義的祭司被迫逃亡，躲進東岸霍拉瑪揚的修道院。', 'Priests who questioned doctrine had to flee, and hid in the monastery of Holamayan on the east coast.'],
      marks: [
        place(VIVEC_CITY, vivecCity, 'w'),
        route([[2134, 664], [2180, 712], [2240, 700], [2288, 652]], 'red', { d: 0.3, sea: true }),
        holamayan('n', 1.3),
      ],
    },
    1: {
      view: SOUTH,
      when: ['第三紀元末', 'Late Third Era'],
      title: ['真理部', 'The Ministry of Truth'],
      text: ['被捕的人關在懸於維威克城上空的巨石巴爾道裡。相信尼瑞瓦因預言的灰燼人，也成了追捕的對象。', 'Prisoners were held inside Baar Dau, the rock that hung over Vivec City. Ashlanders who believed in the prophecy of the Nerevarine were hunted as well.'],
      marks: [
        { t: 'rock', at: [2123, 634] },
        note([2123, 604], ['巴爾道（真理部）', 'Baar Dau, the Ministry of Truth']),
        place(VIVEC_CITY, vivecCity, 's'),
        land([2010, 335], ['灰燼人', 'Ashlanders'], { d: 0.5 }),
        land([2185, 545], ['灰燼人', 'Ashlanders'], { d: 0.7 }),
        holamayan('s'),
      ],
    },
  },
  surrender: {
    0: {
      view: VVARDENFELL,
      when: ['第三紀元 427 年', '3E 427'],
      title: ['外地來的尼瑞瓦因', 'A Nerevarine from abroad'],
      text: ['一名囚犯在瓦登費爾上岸，得到灰燼人承認，再到維威克城見到維威克。', 'A prisoner landed on Vvardenfell, won the acceptance of the Ashlanders, and then met Vivec in Vivec City.'],
      marks: [
        place([2048, 652], ['上岸', 'Landing'], 'w'),
        route([[2042, 642], [1996, 555], [1985, 430], [2010, 352]]),
        place([2014, 345], ['灰燼人的營地', 'Ashlander camp'], 'n', { d: 1 }),
        route([[2030, 350], [2190, 430], [2190, 580], [2132, 642]], 'red', { d: 1.5 }),
        person('vivec', VIVEC_CITY, 's', { d: 2.4 }),
      ],
    },
    1: {
      view: [1880, 280, 2340, 720],
      when: ['第三紀元 427 年', '3E 427'],
      title: ['尼瑞瓦因擊敗達格斯·烏爾', 'The Nerevarine defeats Dagoth Ur'],
      text: ['英雄帶著護手「怨靈守衛」穿過鬼牆，奪回錘與刃，解開束縛心臟的魔法。達格斯·烏爾死去，三神也失去力量的來源。', 'With Wraithguard in hand the hero passed the Ghostfence, won back the hammer and the blade, and undid the enchantments that bound the Heart. Dagoth Ur died, and the three lost the source of their power.'],
      event: 'nerevarine-defeats-dagoth-ur',
      marks: [
        { ...FENCE, still: true },
        army([[2118, 652], [2106, 580], [2108, 480]], 'red', { d: 0.3 }),
        person('nerevarine', [2034, 605], 's', { d: 0.3 }),
        { t: 'pulse', at: RED, r: 150, tone: 'gold', d: 1.5 },
        { t: 'heart', at: RED, d: 0.2, gone: true },
      ],
    },
  },
  'last-goddess': {
    0: {
      view: MAINLAND,
      when: ['第三紀元 427 年', '3E 427'],
      title: ['哀傷之城的灰燼風暴', 'Ash storms over Mournhold'],
      text: ['阿瑪萊西亞殺了索薩·希爾，把機械怪物放進自己的城市，又讓灰燼風暴籠罩全城。', 'Almalexia killed Sotha Sil, let his machines loose in her own city, and covered it in ash storms.'],
      marks: [
        { t: 'haze', at: MOURNHOLD, r: 130 },
        route([[2296, 842], [2400, 780], 'inset'], 'red', { d: 0.6 }),
        person('almalexia', MOURNHOLD, 's', { name: ['哀傷之城・阿瑪萊西亞', 'Almalexia, Mournhold'] }),
        clockwork('sotha-sil', sothaSil, { lost: true }),
      ],
    },
    1: {
      view: MAINLAND,
      when: ['第三紀元 427 年', '3E 427'],
      title: ['阿瑪萊西亞之死', 'The death of Almalexia'],
      text: ['她把尼瑞瓦因騙進發條城，打算讓英雄死在那裡，最後自己喪命。', 'She lured the Nerevarine into the Clockwork City, planning for the hero to die there, but was killed herself.'],
      event: 'almalexia-murders-sotha-sil',
      marks: [
        place(MOURNHOLD, ['哀傷之城', 'Mournhold'], 's'),
        route([[2280, 850], [2400, 780], 'inset']),
        person('nerevarine', [2380, 800], 's', { d: 0.4 }),
        clockwork('almalexia', ['阿瑪萊西亞', 'Almalexia'], { d: 1.1, lost: true }),
      ],
    },
    2: {
      view: MORROWIND,
      when: ['第三紀元末', 'End of the Third Era'],
      title: ['三位神都不在了', 'All three gods are gone'],
      text: ['索薩·希爾與阿瑪萊西亞已死，維威克失去蹤影。', 'Sotha Sil and Almalexia were dead, and Vivec had disappeared.'],
      marks: [
        person('almalexia', MOURNHOLD, 's', { lost: true }),
        person('vivec', VIVEC_CITY, 's', { lost: true, d: 0.3 }),
        clockwork('sotha-sil', sothaSil, { lost: true, d: 0.6 }),
      ],
    },
  },
  'new-temple': {
    0: {
      view: [1800, 130, 2420, 780],
      when: ['第四紀元 5 年', '4E 5'],
      title: ['紅色之年', 'The Red Year'],
      text: ['巴爾道砸進維威克城，紅山隨之噴發，瓦登費爾受到重創。', 'Baar Dau fell on Vivec City, Red Mountain erupted, and Vvardenfell was devastated.'],
      event: 'red-year',
      marks: [
        { t: 'haze', at: RED, r: 300, d: 1.8, hot: true },
        { t: 'pulse', at: VIVEC_CITY, r: 60, tone: 'red', d: 0.9 },
        { t: 'pulse', at: RED, r: 330, tone: 'red', d: 1.6 },
        place(VIVEC_CITY, vivecCity, 's'),
        { t: 'rock', at: VIVEC_CITY, falls: true },
        place([2108, 425], redMountain, 'n', { d: 1.6 }),
      ],
    },
    1: {
      view: MORROWIND,
      when: ['紅色之年以後', 'After the Red Year'],
      title: ['新神殿', 'The New Temple'],
      text: ['異議祭司掌握神殿，信仰回到阿祖拉、波耶西亞與梅法拉。三神降為聖人。', 'The Dissident Priests took over the Temple, and worship returned to Azura, Boethiah and Mephala. The three were reduced to saints.'],
      marks: [{ t: 'region', ids: ['morrowind'], tone: 'ash' }, land([2150, 930], ['晨風', 'Morrowind']), vvardenfell],
    },
    2: {
      view: [1760, 110, 2420, 800],
      when: ['約兩百年後', 'Some two hundred years later'],
      title: ['洞穴裡的三神信徒', 'The last faithful, in a cave'],
      text: ['索瑟海姆島上，還有人躲在洞穴裡崇拜阿瑪萊西亞。', 'On the island of Solstheim a few still worshipped Almalexia, hidden in a cave.'],
      marks: [
        person('almalexia', [1892, 200], 'e', { name: ['索瑟海姆的石像', 'The statue on Solstheim'] }),
        land([2100, 560], ['瓦登費爾', 'Vvardenfell']),
      ],
    },
  },
};

export default story satisfies StoryMap;
