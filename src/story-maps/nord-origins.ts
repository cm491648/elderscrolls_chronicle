import { army, land, note, person, place, route, type Both, type Point, type Step, type StoryMap } from '../lib/story-marks';

const HSAARIK: Point = [1662, 146];
const SAARTHAL: Point = [1640, 205];
const WINDHELM: Point = [1676, 330];
const WHITERUN: Point = [1424, 416];
const RIFT: Point = [1740, 562];
const MOESRING: Point = [1892, 195];
const THROAT: Point = [1530, 440];

const TAMRIEL = [180, 90, 2700, 1800] as const;
const SKYRIM = [920, -20, 2060, 720] as const;
const COAST = [1330, -20, 1990, 470] as const;

const skyrim = land([1330, 500], ['天際', 'Skyrim']);
/** It lies off the map: the arrow stands on the open sea. */
const atmora = note([1660, 22], ['↑ 阿特摩拉', '↑ Atmora'], { sea: true });
const saarthal: Both = ['薩瑟爾城', 'Saarthal'];
const windhelm: Both = ['風舵城', 'Windhelm'];
const ysgramor: Both = ['伊斯格拉謨', 'Ysgramor'];
/** The crossing from the north, off the map. */
const crossing: Point[] = [[1720, 6], [1700, 70], [1668, 138]];

const story: Record<string, Record<number, Step>> = {
  opening: {
    0: {
      view: TAMRIEL,
      when: ['故事的舞台', 'The setting'],
      title: ['大陸最北端', 'The far north of the continent'],
      text: ['天際在泰姆瑞爾最北邊。諾德人的故鄉阿特摩拉，還在這張地圖以外的北方。', 'Skyrim is the north of Tamriel. Atmora, the old country of the Nords, lies farther north still, off this map.'],
      marks: [
        { t: 'region', ids: ['skyrim'], tone: 'blue' },
        land([1240, 1000], ['泰姆瑞爾', 'Tamriel']),
        place([1424, 416], ['天際', 'Skyrim'], 's'),
        note([1560, 118], ['↑ 阿特摩拉', '↑ Atmora'], { d: 0.6, sea: true }),
      ],
    },
    1: {
      view: SKYRIM,
      when: ['神話紀元–第一紀元 143 年', 'Merethic Era – 1E 143'],
      title: ['歌謠裡的主角', 'The hero of the songs'],
      text: ['歌謠的主角是伊斯格拉謨，很少提到比他更早的移民，也很少替戰敗的一方說話。', 'The songs are about Ysgramor. Of the settlers before him, and of the side that lost, they say little.'],
      marks: [atmora, skyrim, route(crossing, 'blue', { sea: true }), person('ysgramor', HSAARIK, 's', { d: 0.8 })],
    },
  },
  'first-ships': {
    0: {
      view: TAMRIEL,
      when: ['神話紀元', 'Merethic Era'],
      title: ['一批批南下的船', 'Ship after ship to the south'],
      text: ['在阿特摩拉待不下去的人，幾百年間陸續南下。航線沒有紀錄，虛線只表示方向。', 'For centuries people who could not stay in Atmora sailed south. No route is recorded; the dashed lines show the direction only.'],
      event: 'atmoran-migration',
      marks: [
        note([1300, 118], ['↑ 阿特摩拉', '↑ Atmora'], { sea: true }),
        route([[1180, 100], [700, 170], [420, 360]], 'blue', { d: 0.3, sea: true }),
        route([[1300, 150], [1330, 190], [1380, 250]], 'blue', { d: 0.6, sea: true }),
        route([[1420, 100], [1980, 100], [2080, 180]], 'blue', { d: 0.9, sea: true }),
      ],
    },
    1: {
      view: TAMRIEL,
      when: ['比伊斯格拉謨早幾百年', 'Centuries before Ysgramor'],
      title: ['尼德人的早期聚落', 'Early settlements of the Nedes'],
      text: ['考古學家在三個地區找到早期人類聚落。標記只表示所在的省份，不是遺址的確切位置。', 'Archaeologists have found early human settlements in three regions. The marks show the province, not the exact sites.'],
      marks: [
        { t: 'region', ids: ['high-rock', 'hammerfell', 'cyrodiil'], tone: 'gold' },
        place([800, 430], ['高岩', 'High Rock'], 's'),
        place([880, 800], ['落錘', 'Hammerfell'], 's', { d: 0.3 }),
        place([1400, 960], ['賽洛迪爾', 'Cyrodiil'], 's', { d: 0.6 }),
      ],
    },
    2: {
      view: SKYRIM,
      when: ['神話紀元晚期', 'Late Merethic Era'],
      title: ['離故鄉最近的一支', 'The branch nearest home'],
      text: ['落腳天際的移民離阿特摩拉最近，援兵隨時能到。', 'Those who settled in Skyrim were nearest to Atmora, and more could always come.'],
      marks: [atmora, skyrim, route([[1560, 6], [1580, 90], [1600, 176]], 'blue', { sea: true }), route([[1760, 6], [1740, 90], [1690, 165]], 'blue', { d: 0.4, sea: true })],
    },
  },
  'snow-elves': {
    0: {
      view: SKYRIM,
      when: ['移民到來之前', 'Before the settlers came'],
      title: ['雪精靈與鍛莫', 'Snow Elves and Dwemer'],
      text: ['雪精靈住在地面上，鍛莫的都市開鑿在地底。兩族的領地疆界都沒有留下紀錄。', 'The Snow Elves lived above ground, the Dwemer in cities cut out below. No record shows where their borders ran.'],
      marks: [
        { t: 'region', ids: ['skyrim'], tone: 'grey' },
        land([1400, 300], ['雪精靈法莫', 'The Falmer, or Snow Elves']),
        note([1380, 560], ['地底：鍛莫的都市', 'Underground: cities of the Dwemer'], { d: 0.5 }),
      ],
    },
    1: {
      view: COAST,
      when: ['神話紀元晚期', 'Late Merethic Era'],
      title: ['薩理克岬登岸', 'Landfall at Hsaarik Head'],
      text: ['逃離內戰的船隊在天際最北端登岸。他們用精靈的名字，把這裡叫做梅瑞斯。', 'A fleet fleeing civil war landed at the northern tip of Skyrim. They named the land Mereth, after the elves.'],
      marks: [atmora, route(crossing, 'blue', { sea: true }), place(HSAARIK, ['薩理克岬', 'Hsaarik Head'], 'e', { d: 0.8 })],
    },
    2: {
      view: COAST,
      when: ['神話紀元晚期', 'Late Merethic Era'],
      title: ['冰原上的城', 'A city on the ice fields'],
      text: ['薩瑟爾城是人類在天際的第一座城，遺址在今天的冬堡附近。', 'Saarthal, the first city of men in Skyrim. Its ruins lie near Winterhold.'],
      marks: [
        place(SAARTHAL, saarthal, 'w'),
        { t: 'pulse', at: SAARTHAL, r: 60, tone: 'blue' },
        note([1540, 330], ['雪精靈的土地', 'Land of the Snow Elves'], { d: 0.4 }),
      ],
    },
  },
  night: {
    0: {
      view: COAST,
      when: ['神話紀元末年', 'End of the Merethic Era'],
      title: ['淚之夜', 'The Night of Tears'],
      text: ['精靈攻入薩瑟爾城，焚城屠殺。伊斯格拉謨父子三人搭船逃回阿特摩拉。精靈從哪裡來沒有記載，箭頭只是示意。', 'The elves broke into Saarthal, burned it and killed its people. Ysgramor and two sons escaped by ship to Atmora. Where the elves came from is not recorded; the arrows only stand for the attack.'],
      event: 'night-of-tears',
      marks: [
        atmora,
        { t: 'haze', at: SAARTHAL, r: 60, hot: true },
        place(SAARTHAL, saarthal, 'w'),
        army([[1520, 340], [1570, 280], [1622, 222]], 'red', { d: 0.3 }),
        army([[1470, 250], [1540, 220], [1616, 204]], 'red', { d: 0.5 }),
        route([[1668, 150], [1706, 80], [1720, 6]], 'blue', { d: 1.4, sea: true }),
        note([1800, 100], ['父子三人逃生', 'Three escape'], { d: 1.4, sea: true }),
      ],
    },
    2: {
      view: COAST,
      when: ['第四紀元 201 年', '4E 201'],
      title: ['城底的巨球', 'The orb under the city'],
      text: ['冬堡學院的法師在薩瑟爾城遺址深處，掘出瑪格努斯之眼。', 'Deep under the ruins of Saarthal the mages of the College of Winterhold dug up the Eye of Magnus.'],
      event: 'eye-of-magnus-at-winterhold',
      marks: [
        { t: 'pulse', at: SAARTHAL, r: 46, tone: 'gold' },
        place(SAARTHAL, ['薩瑟爾城遺址', 'Ruins of Saarthal'], 'w'),
        place([1684, 214], ['冬堡學院', 'College of Winterhold'], 's', { d: 0.4 }),
      ],
    },
  },
  return: {
    0: {
      view: SKYRIM,
      when: ['神話紀元末年', 'End of the Merethic Era'],
      title: ['五百人的船隊', 'A fleet of five hundred'],
      text: ['兄弟二人募得五百名戰士，從阿特摩拉南端的船塢出海。', 'The two brothers raised five hundred warriors, who sailed from the yards on the southern shore of Atmora.'],
      event: 'ysgramor-return',
      marks: [
        atmora,
        army([[1600, 0], [1610, 60], [1645, 120]], 'blue', { sea: true }),
        army([[1700, 0], [1695, 60], [1668, 130]], 'blue', { d: 0.3, sea: true }),
        army([[1800, 0], [1770, 70], [1700, 140]], 'blue', { d: 0.6, sea: true }),
        note([1960, 130], ['五百勇士團', 'The Five Hundred'], { d: 0.6, sea: true }),
      ],
    },
    1: {
      view: COAST,
      when: ['渡海途中', 'On the crossing'],
      title: ['失去長子的船隊', 'The storm'],
      text: ['暴風雨打散船隊。英格爾的船沒有靠岸，他後來葬在海邊的墓塚。', "A storm scattered the fleet. Yngol's ship never landed; he was later buried in a barrow by the sea."],
      marks: [
        atmora,
        route([[1660, 6], [1650, 70], [1658, 136]], 'blue', { sea: true }),
        route([[1780, 6], [1800, 80], [1790, 150]], 'grey', { d: 0.4, sea: true }),
        { t: 'cross', at: [1790, 160], d: 1.4, sea: true },
        note([1880, 128], ['英格爾的船失散', "Yngol's ship lost"], { d: 1.4, sea: true }),
      ],
    },
    2: {
      view: COAST,
      when: ['神話紀元末年', 'End of the Merethic Era'],
      title: ['攻下薩瑟爾城', 'Saarthal retaken'],
      text: ['倖存的戰士強攻廢墟，奪回了城。復仇從這裡變成征服。', 'The rest stormed the ruins and took the city back. From here on, revenge became conquest.'],
      marks: [
        army([[1690, 176], [1680, 192], [1654, 206]], 'blue'),
        person('ysgramor', [1712, 235], 'e', { name: ysgramor }),
        place(SAARTHAL, saarthal, 'w'),
        army([[1600, 240], [1550, 290], [1500, 350]], 'red', { d: 1 }),
        note([1470, 390], ['精靈撤退', 'The elves fall back'], { d: 1 }),
      ],
    },
  },
  crews: {
    0: {
      view: SKYRIM,
      when: ['歸來之後', 'After the Return'],
      title: ['船長的圓環', 'The circle of captains'],
      text: ['每艘船的人馬各自上路。能從歌謠裡指出落腳處的，只有少數幾隊。', 'Each crew set out on its own. The songs let us place only a few of them.'],
      marks: [place(SAARTHAL, saarthal, 'n'), { t: 'pulse', at: SAARTHAL, r: 90, tone: 'blue' }, skyrim],
    },
    1: {
      view: SKYRIM,
      when: ['歸來之後', 'After the Return'],
      title: ['月瓦斯卡、荒火與風舵城', 'Jorrvaskr, Fallowfire and Windhelm'],
      text: ['三隊人馬各建起一座大廳或城市。箭頭只連接起點與終點，中途路線沒有記載。', 'Three crews each raised a hall or a city. The arrows only join start and end; the ways between are not recorded.'],
      marks: [
        army([[1600, 226], [1500, 300], [1438, 398]], 'blue'),
        place(WHITERUN, ['白漫城：月瓦斯卡號', 'Whiterun: the Jorrvaskr'], 'w', { d: 0.8 }),
        army([[1650, 240], [1620, 420], [1722, 548]], 'gold', { d: 0.5 }),
        place(RIFT, ['裂谷領：荒火號', 'The Rift: the Fallowfire'], 's', { d: 1.4 }),
        army([[1660, 236], [1650, 280], [1668, 316]], 'red', { d: 1 }),
        place(WINDHELM, ['風舵城：伊斯格拉謨的船員', "Windhelm: Ysgramor's own crew"], 'e', { d: 1.8 }),
      ],
    },
    2: {
      view: TAMRIEL,
      when: ['歸來之後', 'After the Return'],
      title: ['走得最遠的兩艘船', 'The two that went farthest'],
      text: ['克里洛特·洛克號往西繞行，最後到了南方沼澤；克里昂號的人在紅山附近聽到國王的死訊。', "The Krilot Lok sailed west and around to the southern marshes. The Chrion's crew heard of the king's death near Red Mountain."],
      marks: [
        route([[1560, 110], [1000, 100], [420, 130], [220, 640], [560, 1000], [760, 1560], [1300, 1760], [1800, 1720], [2010, 1580]], 'blue', { sea: true }),
        note([470, 215], ['克里洛特·洛克號', 'The Krilot Lok'], { sea: true }),
        place([2030, 1540], ['南方沼澤', 'The southern marshes'], 'n', { d: 1.6 }),
        place([2108, 450], ['紅山', 'Red Mountain'], 'n', { d: 1.6 }),
        note([2110, 560], ['克里昂號在附近紮營', 'The Chrion camped nearby'], { d: 1.6 }),
      ],
    },
  },
  'snow-prince': {
    0: {
      view: [1530, 20, 2130, 460],
      when: ['神話紀元末年', 'End of the Merethic Era'],
      title: ['精靈的最後抵抗', 'The last stand of the elves'],
      text: ['戰火延伸到索瑟海姆島，島上的精靈在莫瑟林山脈作最後抵抗。', 'The war reached the island of Solstheim, where the elves made their last stand in the Moesring mountains.'],
      marks: [
        army([[1700, 310], [1770, 270], [1884, 212]], 'blue', { d: 0.3 }),
        place(MOESRING, ['索瑟海姆島：莫瑟林山脈', 'Solstheim: the Moesring'], 'n'),
        place(WINDHELM, windhelm, 's'),
      ],
    },
    1: {
      view: [1700, 60, 2090, 340],
      when: ['神話紀元末年', 'End of the Merethic Era'],
      title: ['雪王子倒下', 'The Snow Prince falls'],
      text: ['一個十二歲的女孩擲出母親的劍，結束了這場戰役。', "A girl of twelve threw her mother's sword and ended the battle."],
      marks: [{ t: 'pulse', at: MOESRING, r: 36, tone: 'red' }, { t: 'cross', at: MOESRING }, note([1892, 236], ['莫瑟林山脈之戰', 'Battle of the Moesring'])],
    },
  },
  underground: {
    0: {
      view: SKYRIM,
      when: ['戰敗之後', 'After the defeat'],
      title: ['躲進鍛莫的城市', 'Into the cities of the Dwemer'],
      text: ['倖存者分頭逃入地底。圖上的入口是示意，沒有記載說他們從哪裡進去。', 'The survivors fled underground. The ways in are only indicated; no record says where they went down.'],
      marks: [
        { t: 'haze', at: [1430, 330], r: 150 },
        army([[1610, 230], [1560, 270], [1510, 300]], 'grey', { d: 0.3 }),
        army([[1650, 440], [1580, 400], [1530, 350]], 'grey', { d: 0.5 }),
        note([1430, 330], ['地底的鍛莫都市', 'Dwemer cities underground'], { d: 0.8 }),
      ],
    },
    1: {
      view: SKYRIM,
      when: ['約第一紀元 700 年為止', 'Until about 1E 700'],
      title: ['沒有人知道的戰爭', 'A war no one knew of'],
      text: ['失明的雪精靈在地底反抗鍛莫，打了幾十年，直到對手從各座城市消失。', 'Underground the blinded elves fought the Dwemer for decades, until their enemy disappeared from the cities.'],
      marks: [{ t: 'haze', at: [1430, 340], r: 190 }, { t: 'pulse', at: [1430, 340], r: 80, tone: 'red' }, note([1430, 340], ['地底深處的戰爭', 'War in the deep']), place(WINDHELM, windhelm, 'e'), place(WHITERUN, ['白漫城', 'Whiterun'], 's')],
    },
  },
  dragons: {
    0: {
      view: SKYRIM,
      when: ['神話紀元晚期', 'Late Merethic Era'],
      title: ['龍祭司的都城', 'The capital of the dragon priests'],
      text: ['龍祭司在今天的迷城聚會議事，與國王平起平坐。', 'The dragon priests held council at what is now Labyrinthian, and ruled as the equals of kings.'],
      event: 'dragon-war',
      marks: [place([1345, 328], ['迷城', 'Labyrinthian'], 'w'), { t: 'pulse', at: [1345, 328], r: 80, tone: 'gold' }, place(WINDHELM, windhelm, 'e', { d: 0.4 })],
    },
    1: {
      view: [1180, 200, 1860, 690],
      when: ['巨龍戰爭', 'The Dragon War'],
      title: ['世界之喉', 'The Throat of the World'],
      text: ['最後一戰在天際最高的山頂。奧杜因從此消失，直到幾千年後才回來。', "The last battle was fought on Skyrim's highest peak. Alduin vanished there, not to return for thousands of years."],
      marks: [place(THROAT, ['世界之喉', 'Throat of the World'], 's'), { t: 'pulse', at: THROAT, r: 80, tone: 'red' }],
    },
  },
  kingdom: {
    0: {
      view: SKYRIM,
      when: ['第一紀元 68 年', '1E 68'],
      title: ['載滿屍體的兩艘船', 'Two ships of the dead'],
      text: ['兩艘載滿屍體的阿特摩拉船隻請求入港，史書稱為最後一次「入侵」。往後只剩零星移民。', 'Two Atmoran ships full of corpses begged for harbor. The chronicles call it the last “invasion”; after it only single migrants came.'],
      marks: [atmora, route([[1690, 6], [1700, 60], [1710, 110]], 'grey', { sea: true }), route([[1740, 6], [1750, 60], [1755, 115]], 'grey', { d: 0.3, sea: true }), skyrim],
    },
    1: {
      view: [1400, 290, 1960, 720],
      when: ['第一紀元 139–140 年', '1E 139–140'],
      title: ['舊時代的兩個主人', 'The two old masters of the land'],
      text: ['哈拉爾德的軍隊把雪精靈逼過霍尼奇湖，又在山中攻陷佛若豪斯。', "Harald's army drove the Snow Elves over Lake Honrich and then took Forelhost in the mountains."],
      marks: [
        army([[1660, 350], [1650, 460], [1690, 570]], 'blue'),
        place(WINDHELM, windhelm, 'n'),
        note([1650, 604], ['霍尼奇湖', 'Lake Honrich'], { d: 0.6 }),
        place([1768, 655], ['佛若豪斯', 'Forelhost'], 'e', { d: 1.1 }),
        { t: 'cross', at: [1768, 655], d: 1.1 },
      ],
    },
    2: {
      view: SKYRIM,
      when: ['第一紀元 143 年', '1E 143'],
      title: ['天際王國', 'The kingdom of Skyrim'],
      text: ['哈拉爾德加冕為至高王，放棄阿特摩拉的領地，以風舵城為都城。', 'Harald was crowned High King, gave up his holdings in Atmora, and ruled from Windhelm.'],
      event: 'harald-crowned-high-king',
      marks: [{ t: 'region', ids: ['skyrim'], tone: 'blue' }, person('harald', WINDHELM, 'e'), skyrim],
    },
  },
};

export default story satisfies StoryMap;
