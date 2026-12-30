import { army, land, note, person, place, route, type Both, type Point, type Step, type StoryMap } from '../lib/story-marks';

const CITY: Point = [1580, 914];
const PALE_PASS: Point = [1440, 620];
const SANCRE: Point = [1400, 760];
const WINTERHOLD: Point = [1656, 210];
const SKY_HAVEN: Point = [1130, 430];
const DAWNSTAR: Point = [1470, 215];
const SENCHAL: Point = [1688, 1625];

const TAMRIEL = [180, 90, 2700, 1800] as const;
const CYRODIIL = [960, 580, 2120, 1340] as const;
const HEARTLAND = [1160, 640, 2000, 1200] as const;
const SKYRIM = [960, 120, 2060, 800] as const;
const EAST = [1400, 330, 2560, 1130] as const;

const imperialCity: Both = ['帝國城', 'Imperial City'];
const palePass: Both = ['蒼白小徑', 'Pale Pass'];
const senchal: Both = ['森查爾', 'Senchal'];

const story: Record<string, Record<number, Step>> = {
  opening: {
    0: {
      view: CYRODIIL,
      when: ['第一紀元 2331–2703 年', '1E 2331–2703'],
      title: ['沒有皇帝的四百年', 'Four centuries without an emperor'],
      text: ['東邊的尼貝內由商人與法師把持，西邊的科洛文由各地國王割據。', 'Merchants and mages held the Nibenay in the east. Petty kings divided Colovia in the west.'],
      marks: [
        place(CITY, imperialCity, 'n'),
        land([1180, 930], ['科洛文', 'Colovia']),
        land([1790, 1080], ['尼貝內', 'Nibenay']),
      ],
    },
    1: {
      view: TAMRIEL,
      when: ['第一紀元 2703 年', '1E 2703'],
      title: ['敵人從海上來', 'An enemy from across the sea'],
      text: ['阿卡維爾人從東方的大陸渡海，在北方海岸登陸。箭頭只表示大略方向。', 'The Akaviri crossed from a continent in the east and landed on the northern coast. The arrow shows only the rough direction.'],
      marks: [
        note([2480, 200], ['阿卡維爾人', 'The Akaviri'], { sea: true }),
        army([[2520, 250], [2360, 290], [2230, 400]], 'red', { sea: true }),
        place(CITY, imperialCity, 's'),
      ],
    },
  },
  'pale-pass': {
    0: {
      view: HEARTLAND,
      when: ['傳說', 'Legend'],
      title: ['桑卡托的嬰兒', 'The child of Sancre Tor'],
      text: ['《雷曼納達》說，雷曼生於桑卡托的山頂，隨後被抱上白金塔的王座。', 'In the Remanada, Reman was born on the hilltop of Sancre Tor and carried to the throne in White-Gold Tower.'],
      marks: [
        place(SANCRE, ['桑卡托', 'Sancre Tor'], 'w'),
        { t: 'pulse', at: SANCRE, r: 50, tone: 'gold' },
        route([[1420, 780], [1500, 850], [1560, 896]], 'gold', { d: 0.5 }),
        place(CITY, ['白金塔', 'White-Gold Tower'], 's', { d: 1 }),
      ],
    },
    1: {
      view: [1160, 180, 2600, 1140],
      when: ['第一紀元 2703 年', '1E 2703'],
      title: ['一路向南', 'The road south'],
      text: ['入侵者穿過晨風與天際。雷曼集結東西兩邊的軍隊北上，維威克也同意聯手。', 'The invaders crossed Morrowind and Skyrim. Reman led east and west north to meet them, with Vivec as an ally.'],
      marks: [
        army([[2230, 420], [2000, 480], [1750, 470], [1560, 540], [1466, 600]], 'red'),
        army([[1570, 890], [1510, 780], [1456, 660]], 'gold', { d: 0.6 }),
        place(PALE_PASS, palePass, 'n', { d: 1 }),
        place(CITY, imperialCity, 's'),
      ],
    },
    2: {
      view: [1160, 400, 1760, 800],
      when: ['第一紀元 2703 年', '1E 2703'],
      title: ['跪下的敵軍', 'The enemy kneels'],
      text: ['兩軍在邊境山口決戰。阿卡維爾人聽見雷曼的聲音，放下武器效忠。', 'The armies met in the mountain pass on the border. At the sound of Reman’s voice the Akaviri laid down their arms.'],
      event: 'reman-repels-akaviri',
      marks: [
        { t: 'pulse', at: PALE_PASS, r: 60, tone: 'gold' },
        place(PALE_PASS, palePass, 'n'),
        person('reman', [1470, 680], 's', { d: 0.4 }),
      ],
    },
  },
  'new-army': {
    0: {
      view: SKYRIM,
      when: ['第一紀元 2703 年以後', 'After 1E 2703'],
      title: ['獵龍的護衛', 'A bodyguard of dragon hunters'],
      text: ['神龍衛護衛雷曼，也繼續在山中追獵巨龍，天際是主要的獵場。', 'The Dragonguard protected Reman and went on hunting dragons in the mountains, above all in Skyrim.'],
      marks: [
        { t: 'region', ids: ['skyrim'], tone: 'gold' },
        place(SKY_HAVEN, ['天佑神殿', 'Sky Haven Temple'], 's'),
        place(PALE_PASS, palePass, 'e', { d: 0.4 }),
      ],
    },
    1: {
      view: TAMRIEL,
      when: ['第一紀元 2703–2762 年', '1E 2703–2762'],
      title: ['一國接一國', 'One kingdom after another'],
      text: ['雷曼逐步收服各國，威木抵抗到 2714 年。他的繼承人繼續擴張，到王朝末年只剩晨風在帝國之外。', 'Reman won land after land. Valenwood held out until 2714. His heirs went on, and by the end of the dynasty Morrowind alone was outside the empire.'],
      marks: [
        { t: 'region', ids: ['cyrodiil', 'skyrim', 'high-rock', 'hammerfell', 'valenwood', 'elsweyr'], tone: 'gold' },
        { t: 'region', ids: ['morrowind'], tone: 'grey' },
        note([1060, 1400], ['威木，2714 年', 'Valenwood, 2714'], { d: 0.6 }),
        note([900, 440], ['一分為二的邊峪領', 'The Reach, split in two'], { d: 1 }),
        note([2180, 800], ['晨風', 'Morrowind']),
      ],
    },
    2: {
      view: HEARTLAND,
      when: ['第一紀元 2762 年', '1E 2762'],
      title: ['皇帝的陵墓', 'The tomb of the emperors'],
      text: ['雷曼葬在桑卡托。後來王朝的皇帝也葬在這裡，護符隨最後一人入土。', 'Reman was buried at Sancre Tor. His dynasty was laid there after him, and the Amulet went into the ground with the last of them.'],
      marks: [person('reman', [1470, 720], 'e'), place(SANCRE, ['桑卡托', 'Sancre Tor'], 'w'), place(CITY, imperialCity, 's')],
    },
  },
  'golden-age': {
    0: {
      view: SKYRIM,
      when: ['第一紀元 2804–2806 年', '1E 2804–2806'],
      title: ['冬堡起兵', 'Winterhold rises'],
      text: ['卡斯塔夫強徵人質，激起反抗。他被罷黜後，雷曼二世以談判收場。', 'Kastav’s hostages drove the north to revolt. He was deposed, and Reman II ended it by talking.'],
      marks: [
        { t: 'haze', at: WINTERHOLD, r: 60, hot: true },
        place(WINTERHOLD, ['冬堡', 'Winterhold'], 's'),
        place(SKY_HAVEN, ['天佑神殿', 'Sky Haven Temple'], 's', { d: 0.5 }),
      ],
    },
    1: {
      view: [960, 240, 1560, 640],
      when: ['第一紀元 2812–2818 年', '1E 2812–2818'],
      title: ['奧杜因之牆', 'Alduin’s Wall'],
      text: ['神龍衛把對龍的知識與預言刻在天佑神殿的牆上，工程歷時六年。', 'The Dragonguard carved what they knew of dragons, and a prophecy, on a wall in Sky Haven Temple. It took six years.'],
      marks: [
        { t: 'pulse', at: SKY_HAVEN, r: 50, tone: 'gold' },
        place(SKY_HAVEN, ['天佑神殿', 'Sky Haven Temple'], 's'),
        land([1290, 520], ['邊峪領', 'The Reach']),
      ],
    },
    2: {
      view: TAMRIEL,
      when: ['第一紀元 2811 年或 2830 年代–2837 年', '1E 2811 or the 2830s, to 2837'],
      title: ['沼澤裡的軍團', 'Legions in the marsh'],
      text: ['軍團開頭連勝，之後深陷沼澤。2837 年宣布併吞時，只控制了邊緣地帶。', 'The legions won at first, then sank into the marsh. When it was annexed in 2837 they held only the edges.'],
      marks: [
        { t: 'region', ids: ['black-marsh'], tone: 'red' },
        army([[1640, 1100], [1740, 1290], [1880, 1430]], 'gold'),
        note([2060, 1560], ['黑沼', 'Black Marsh'], { d: 0.8 }),
        note([2180, 800], ['晨風', 'Morrowind'], { d: 1.2 }),
        place(CITY, imperialCity, 'n'),
      ],
    },
  },
  'four-score': {
    0: {
      view: EAST,
      when: ['第一紀元 2840–2843 年', '1E 2840–2843'],
      title: ['向東出兵', 'War in the east'],
      text: ['雷曼二世攻打晨風，三年後戰死，戰爭卻繼續了將近八十年。', 'Reman II attacked Morrowind and fell three years later. The war went on for nearly eighty years.'],
      marks: [
        army([[1600, 880], [1780, 780], [1960, 740]], 'gold'),
        place([2271, 860], ['哀傷之城', 'Mournhold'], 'e'),
        place(CITY, imperialCity, 's'),
        land([2160, 620], ['晨風', 'Morrowind']),
      ],
    },
    2: {
      view: CYRODIIL,
      when: ['第一紀元 2843–2877 年', '1E 2843–2877'],
      title: ['權力換了地方', 'Power moves house'],
      text: ['布拉佐勒斯·多爾住在別墅裡，朝政交給大領主。雷曼三世登基後，把朝廷遷回帝國城。', 'Brazollus Dor lived at his villa and left government to the Potentate. Reman III brought the court back to the Imperial City.'],
      marks: [place(CITY, imperialCity, 's'), { t: 'pulse', at: CITY, r: 70, tone: 'gold' }],
    },
  },
  'last-year': {
    0: {
      view: EAST,
      when: ['第一紀元 2920 年春夏', '1E 2920, spring and summer'],
      title: ['水壩與湖底', 'A dam and a lake bed'],
      text: ['皇帝在波德魯姆慘敗，太子則奪下艾達邁拉克。這些戰場的確切位置不明，圖上不標。', 'The emperor was routed at Bodrum; the prince took Ald Marak. Where exactly these battlefields lay is not known, so they are not marked.'],
      marks: [
        army([[1640, 880], [1800, 790], [1940, 740]], 'gold'),
        army([[2250, 830], [2120, 780], [1990, 740]], 'red', { d: 0.4 }),
        place(CITY, imperialCity, 's'),
        place([2271, 860], ['哀傷之城', 'Mournhold'], 's'),
        person('vivec', [2130, 640], 'n', { d: 0.8 }),
      ],
    },
    1: {
      view: HEARTLAND,
      when: ['第一紀元 2920 年十二月六日', '6 December, 1E 2920'],
      title: ['簽約那天', 'The day of the treaty'],
      text: ['莫拉格幫的刺客在皇宮殺死雷曼三世，雷曼王朝就此斷絕。', 'An assassin of the Morag Tong killed Reman III in the palace. The line of Reman was ended.'],
      event: 'assassination-of-reman-iii',
      marks: [{ t: 'cross', at: CITY }, place(CITY, imperialCity, 's')],
    },
    2: {
      view: TAMRIEL,
      when: ['第一紀元 2920 年十二月', 'December, 1E 2920'],
      title: ['停戰，換了紀元', 'A truce and a new era'],
      text: ['大領主與維威克停戰，接著宣布由他治理帝國，並從新年起改稱第二紀元。', 'The Potentate made a truce with Vivec, took over the empire, and declared that the Second Era would begin with the new year.'],
      marks: [
        place(CITY, imperialCity, 'w'),
        route([[1600, 900], [1900, 860], [2240, 860]], 'gold'),
        place([2271, 860], ['哀傷之城', 'Mournhold'], 'e', { d: 0.6 }),
      ],
    },
  },
  potentate: {
    0: {
      view: HEARTLAND,
      when: ['第二紀元 1 年起', 'From 2E 1'],
      title: ['空著的王座', 'The empty throne'],
      text: ['貝西多·夏爾在帝國城統治三百多年，始終只稱大領主。', 'Versidue-Shaie ruled from the Imperial City for more than three hundred years, and never as more than Potentate.'],
      marks: [{ t: 'pulse', at: CITY, r: 80, tone: 'grey' }, place(CITY, imperialCity, 's')],
    },
    1: {
      view: TAMRIEL,
      when: ['第二紀元 4–27 年', '2E 4–27'],
      title: ['追捕舊王室的支持者', 'Hunting the loyalists'],
      text: ['搜捕遍及高岩、天際、晨風與沙漠地區。', 'The hunt reached High Rock, Skyrim, Morrowind and the desert lands.'],
      marks: [
        place(CITY, imperialCity, 's'),
        route([[1560, 890], [1500, 700], [1450, 480]], 'grey'),
        route([[1550, 890], [1200, 720], [840, 500]], 'grey', { d: 0.3 }),
        route([[1610, 900], [1860, 820], [2140, 760]], 'grey', { d: 0.6 }),
      ],
    },
    2: {
      view: SKYRIM,
      when: ['第二紀元 283 年', '2E 283'],
      title: ['晨星城的要塞', 'The fortress in Dawnstar'],
      text: ['大領主在北方的要塞被毀。他在晨星城南邊的小鎮召開會議，宣布全境戒嚴。', 'The Potentate’s northern fortress was destroyed. In a town south of Dawnstar he called a council and declared martial law.'],
      marks: [
        { t: 'haze', at: DAWNSTAR, r: 60, hot: true },
        place(DAWNSTAR, ['晨星城', 'Dawnstar'], 's'),
      ],
    },
  },
  'one-army': {
    0: {
      view: TAMRIEL,
      when: ['第二紀元 283–320 年', '2E 283–320'],
      title: ['鎮壓戰爭', 'The War of Subjugation'],
      text: ['大領主逐一擊潰各國軍隊。箭頭表示從中央向外用兵，不是確切路線。', 'The Potentate broke the armies of the kingdoms one by one. The arrows show war going out from the center, not exact routes.'],
      marks: [
        place(CITY, imperialCity, 's'),
        army([[1550, 870], [1490, 700], [1440, 500]], 'red'),
        army([[1530, 890], [1200, 740], [860, 520]], 'red', { d: 0.3 }),
        army([[1540, 950], [1330, 1120], [1090, 1340]], 'red', { d: 0.6 }),
        army([[1620, 890], [1860, 820], [2120, 780]], 'red', { d: 0.9 }),
      ],
    },
    2: {
      view: CYRODIIL,
      when: ['第二紀元 321 年', '2E 321'],
      title: ['公會法', 'The Guild Act'],
      text: ['受雇的戰士組織成為正式公會，先在賽洛迪爾與鄰近各國設立據點。', 'The order of hired warriors became a lawful guild, first in Cyrodiil and the kingdoms around it.'],
      event: 'founding-of-fighters-guild',
      marks: [
        place(CITY, imperialCity, 's'),
        route([[1550, 890], [1430, 840], [1320, 820]], 'gold'),
        route([[1610, 890], [1700, 830], [1780, 770]], 'gold', { d: 0.3 }),
        route([[1600, 950], [1650, 1040], [1664, 1130]], 'gold', { d: 0.6 }),
      ],
    },
  },
  end: {
    0: {
      view: [1000, 780, 2300, 1720],
      when: ['第二紀元 324 年', '2E 324'],
      title: ['森查爾的血字', 'Writing in blood at Senchal'],
      text: ['貝西多·夏爾在南方海岸的宮殿遇刺，莫拉格幫在牆上留下名字。', 'Versidue-Shaie was murdered in his palace on the southern coast, and the Morag Tong left its name on the wall.'],
      marks: [{ t: 'cross', at: SENCHAL }, place(SENCHAL, senchal, 'n'), place(CITY, imperialCity, 'n')],
    },
    1: {
      view: TAMRIEL,
      when: ['第二紀元 324–430 年', '2E 324–430'],
      title: ['第二位大領主', 'The second Potentate'],
      text: ['賽爾瓦因·朱拉克讓各地重新組軍，也承認奧辛紐姆為帝國的一省。', 'Savirien-Chorak let local armies form again, and recognized Orsinium as a province.'],
      marks: [place(CITY, imperialCity, 's'), place([900, 400], ['奧辛紐姆', 'Orsinium'], 'n', { d: 0.5 })],
    },
    2: {
      view: TAMRIEL,
      when: ['第二紀元 430 年', '2E 430'],
      title: ['帝國散了', 'The empire falls apart'],
      text: ['大領主遇刺，繼承人也遭到追殺。不到兩星期帝國瓦解，各行省各自為政，賽洛迪爾則由軍閥輪流稱帝。', 'The Potentate was assassinated and his heirs hunted down. Within two weeks the empire had fallen apart. The provinces went their own ways, and warlords took turns on the throne in Cyrodiil.'],
      event: 'end-of-akaviri-potentate',
      marks: [
        { t: 'cross', at: CITY },
        place(CITY, imperialCity, 's'),
        { t: 'haze', at: [1500, 900], r: 420, d: 0.4 },
      ],
    },
  },
};

export default story satisfies StoryMap;
