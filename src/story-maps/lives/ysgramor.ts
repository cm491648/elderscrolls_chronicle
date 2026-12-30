import { army, land, note, person, place, route, type Both, type Point, type StoryMap } from '../../lib/story-marks';

const SAARTHAL: Point = [1640, 205];
const LANDING: Point = [1662, 146];
const BARROW: Point = [1733, 312];
const WINDHELM: Point = [1676, 330];
const WHITERUN: Point = [1424, 416];
const TOMB: Point = [1532, 168];
const WINTERHOLD: Point = [1656, 185];
const RED: Point = [2108, 450];

const SKYRIM = [920, -20, 2060, 720] as const;
const COAST = [1340, -10, 1980, 420] as const;
const SEA = [1300, -40, 2100, 480] as const;
const SOUTHWARD = [1240, 100, 1900, 540] as const;

const LATE: Both = ['神話紀元末年', 'Late Merethic Era'];
const RETURN: Both = ['歸來之後', 'After the Return'];
const saarthal: Both = ['薩瑟爾城', 'Saarthal'];
const ruins: Both = ['薩瑟爾城遺址', 'Ruins of Saarthal'];
const windhelm: Both = ['風舵城', 'Windhelm'];
const whiterun: Both = ['白漫城', 'Whiterun'];
const barrow: Both = ['英格爾冢', 'Yngol Barrow'];
const jorrvaskr: Both = ['月瓦斯卡', 'Jorrvaskr'];
const atmora = note([1560, 60], ['↑ 阿特摩拉', '↑ Atmora'], { sea: true });

const story: StoryMap = {
  opening: {
    0: {
      view: SKYRIM,
      when: ['每年的亡者之宴', 'The yearly Feast of the Dead'],
      title: ['五百個名字', 'Five hundred names'],
      text: ['風舵城每年都會念出五百位勇士的名字。率領他們渡海而來的，是伊斯格拉謨。', 'Every year the names of the Five Hundred are read aloud in Windhelm. The man who led them across the sea was Ysgramor.'],
      marks: [land([1420, 480], ['天際', 'Skyrim']), place(WINDHELM, windhelm, 's'), person('ysgramor', [1676, 290], 'n', { d: 0.5 })],
    },
    1: {
      view: SEA,
      when: LATE,
      title: ['更北方的故鄉', 'A home farther north'],
      text: ['他的故鄉阿特摩拉在天際以北的海上，不在這張地圖裡。', 'His home, Atmora, lay across the sea to the north of Skyrim, beyond this map.'],
      marks: [atmora, land([1500, 330], ['天際', 'Skyrim'])],
    },
  },
  saarthal: {
    0: {
      view: COAST,
      when: LATE,
      title: ['人類在天際的第一座城', 'The first city of Men in Skyrim'],
      text: ['移民船隊在天際最北端登岸，建起薩瑟爾城。這片土地屬於雪精靈。', 'The settlers landed at the northern tip of Skyrim and built Saarthal. The land belonged to the Snow Elves.'],
      event: 'atmoran-migration',
      marks: [
        atmora,
        route([[1600, 50], [1640, 95], [1662, 140]], 'red', { sea: true, d: 0.3 }),
        place(SAARTHAL, saarthal, 's', { d: 1 }),
        note([1500, 270], ['雪精靈的土地', 'Land of the Snow Elves'], { d: 1.2 }),
      ],
    },
    1: {
      view: COAST,
      when: LATE,
      title: ['埋回去的東西', 'What they buried again'],
      text: ['城基底下挖出一件東西，移民又把它埋了回去。消息還是傳到精靈耳中。', 'Digging the foundations, the settlers found something and buried it again. Word of it still reached the elves.'],
      marks: [{ t: 'pulse', at: SAARTHAL, r: 60, tone: 'gold' }, place(SAARTHAL, saarthal, 's'), note([1500, 270], ['雪精靈', 'Snow Elves'], { d: 0.6 })],
    },
  },
  tears: {
    0: {
      view: COAST,
      when: LATE,
      title: ['淚之夜', 'The Night of Tears'],
      text: ['精靈焚毀全城，只有伊斯格拉謨父子三人搭船逃走。路線只表示方向。', 'The elves burned the city. Only Ysgramor and his two sons escaped by ship. The line shows the direction only.'],
      event: 'night-of-tears',
      marks: [
        { t: 'haze', at: SAARTHAL, r: 70, hot: true },
        army([[1500, 280], [1560, 250], [1615, 220]], 'grey'),
        place(SAARTHAL, saarthal, 's'),
        route([[1662, 146], [1640, 95], [1600, 50]], 'red', { sea: true, d: 0.6 }),
        person('ysgramor', [1700, 80], 'e', { sea: true, d: 0.9 }),
        atmora,
      ],
    },
  },
  'five-hundred': {
    0: {
      view: SEA,
      when: LATE,
      title: ['五百人的船隊', 'A fleet of five hundred'],
      text: ['兩個兒子走遍阿特摩拉召集戰士。五百人分乘多艘船，往天際出發。', 'His two sons gathered warriors from all over Atmora. The Five Hundred sailed for Skyrim in many ships.'],
      marks: [
        atmora,
        army([[1480, 10], [1540, 60], [1590, 105]], 'red', { sea: true, d: 0.3 }),
        army([[1620, 0], [1640, 50], [1655, 100]], 'red', { sea: true, d: 0.5 }),
        army([[1760, 10], [1730, 60], [1700, 105]], 'red', { sea: true, d: 0.7 }),
        land([1500, 330], ['天際', 'Skyrim']),
      ],
    },
    1: {
      view: COAST,
      when: LATE,
      title: ['失去長子', 'The loss of a son'],
      text: ['暴風雨打散船隊，英格爾死在海上。父親把他葬在海岸邊的墓塚。', 'A storm scattered the fleet and Yngol died at sea. His father buried him in a barrow on the shore.'],
      marks: [
        { t: 'haze', at: [1800, 200], r: 90 },
        note([1800, 160], ['英格爾的船失散', 'Yngol’s ship is lost'], { sea: true }),
        { t: 'cross', at: BARROW, d: 0.8 },
        place(BARROW, barrow, 'e', { d: 0.8 }),
      ],
    },
  },
  return: {
    0: {
      view: COAST,
      when: LATE,
      title: ['奪回薩瑟爾城', 'Saarthal retaken'],
      text: ['船隊在廢墟附近登陸，強攻奪回了城。伊斯格拉謨下令各隊深入內陸。', 'The fleet landed near the ruins and stormed the city. Ysgramor ordered the companies to push on into the land.'],
      event: 'ysgramor-return',
      marks: [
        army([[1600, 60], [1645, 100], [1660, 142]], 'red', { sea: true }),
        { t: 'pulse', at: SAARTHAL, r: 60, tone: 'red', d: 0.6 },
        place(SAARTHAL, ruins, 's'),
        person('ysgramor', [1550, 225], 'w', { d: 0.6 }),
      ],
    },
    1: {
      view: SOUTHWARD,
      when: LATE,
      title: ['各走各的路', 'Each crew its own way'],
      text: ['船長們議定分頭前進，立誓以兄弟姊妹相待。箭頭只示意分散，不是實際路線。', 'The captains agreed to part and swore to treat one another as kin. The arrows only show that they spread out, not their routes.'],
      marks: [
        place(LANDING, ['擱在岸上的船隊', 'The beached fleet'], 'n'),
        army([[1610, 215], [1540, 260], [1470, 280]], 'red', { d: 0.3 }),
        army([[1640, 225], [1620, 300], [1600, 370]], 'red', { d: 0.5 }),
        army([[1660, 215], [1690, 250], [1700, 290]], 'red', { d: 0.7 }),
      ],
    },
  },
  jorrvaskr: {
    0: {
      view: SOUTHWARD,
      when: RETURN,
      title: ['二十二人往南走', 'Twenty-two go south'],
      text: ['河之伊克的船員一路向南，在平原上發現一尊眼中燃火的石雕巨鳥。', 'Jeek of the River’s crew went south and found a great stone bird on the plain, with fire in its eyes.'],
      marks: [
        place(SAARTHAL, ruins, 'n'),
        army([[1620, 225], [1560, 320], [1500, 380], [1440, 412]], 'red', { d: 0.3 }),
        { t: 'pulse', at: WHITERUN, r: 45, tone: 'gold', d: 1.3 },
        note([1424, 460], ['石雕巨鳥', 'The stone bird'], { d: 1.3 }),
      ],
    },
    1: {
      view: [1160, 280, 1720, 600],
      when: RETURN,
      title: ['用船木蓋的大廳', 'A hall built from a ship'],
      text: ['船員把船拆了，在雕像腳下蓋起月瓦斯卡大廳。後來圍著它長出了白漫城。', 'The crew took their ship apart and built the hall of Jorrvaskr at the statue’s feet. Whiterun later grew up around it.'],
      marks: [place(WHITERUN, whiterun, 's'), note([1424, 380], jorrvaskr, { d: 0.5 })],
    },
  },
  windhelm: {
    0: {
      view: COAST,
      when: RETURN,
      title: ['望得見兒子的地方', 'In sight of his son'],
      text: ['伊斯格拉謨走到兒子的墓塚前，看中南方的河口，下令在那裡建城。', 'Ysgramor came to his son’s barrow, chose the river mouth to the south, and ordered a city built there.'],
      marks: [place(BARROW, barrow, 'e'), place(WINDHELM, windhelm, 'w', { d: 0.8 }), person('ysgramor', [1700, 265], 'n', { d: 0.4 })],
    },
    1: {
      view: COAST,
      when: RETURN,
      title: ['第一位國王', 'The first king'],
      text: ['被俘的精靈採石築城。他在河上架起長橋，成為諾德人的第一位國王。', 'Captured elves quarried the stone. He bridged the river and became the first king of the Nords.'],
      marks: [{ t: 'pulse', at: WINDHELM, r: 50, tone: 'gold' }, place(WINDHELM, windhelm, 's'), place(BARROW, barrow, 'e'), person('ysgramor', [1640, 285], 'w', { d: 0.4 })],
    },
  },
  line: {
    0: {
      view: [1300, 60, 2300, 640],
      when: LATE,
      title: ['面朝故鄉', 'Facing home'],
      text: ['他的死訊由傳令一路送到紅山附近的營地。他葬在北方海岸，面朝阿特摩拉。', 'Messengers carried the news of his death as far as a camp near Red Mountain. He was buried on the northern shore, facing Atmora.'],
      marks: [
        { t: 'cross', at: TOMB },
        place(TOMB, ['伊斯格拉謨的墓', 'Ysgramor’s tomb'], 'n'),
        note([2110, 560], ['紅山附近的營地（大略位置）', 'A camp near Red Mountain (rough place)'], { d: 0.6 }),
        place(RED, ['紅山', 'Red Mountain'], 'n', { d: 0.6 }),
        person('ysgramor', [1532, 230], 's', { lost: true }),
      ],
    },
    1: {
      view: SKYRIM,
      when: ['第一紀元 143–369 年', '1E 143–369'],
      title: ['第十三代子孫', 'The thirteenth of his line'],
      text: ['哈拉爾德加冕前仍在和最後的法莫作戰。369 年，至高王遇害，這條血脈斷絕。', 'Harald was still fighting the last of the Falmer before he was crowned. In 369 a High King was killed and the line ended.'],
      event: 'harald-crowned-high-king',
      marks: [land([1420, 480], ['天際', 'Skyrim']), person('harald', [1620, 300], 'n', { d: 0.4 }), place(WINDHELM, windhelm, 'e')],
    },
  },
  companions: {
    0: {
      view: SOUTHWARD,
      when: ['他死後幾百年', 'Centuries after his death'],
      title: ['第一位先驅者', 'The first Harbinger'],
      text: ['白漫城的戰友團把他當成源頭，稱他為第一位先驅者。', 'The Companions of Whiterun look back to him as their origin and call him the first Harbinger.'],
      marks: [place(WHITERUN, whiterun, 's'), note([1424, 370], ['戰友團', 'The Companions'], { d: 0.4 })],
    },
    1: {
      view: SOUTHWARD,
      when: ['第四紀元 201 年', '4E 201'],
      title: ['斧頭回到他手中', 'The axe comes back to him'],
      text: ['戰友團重鑄精靈屠戮者，帶到海岸邊的陵墓，放回他雕像的手中。', 'The Companions reforged Wuuthrad, carried it to the tomb on the shore and put it back in his statue’s hands.'],
      marks: [
        place(WHITERUN, whiterun, 's'),
        route([[1430, 400], [1470, 300], [1520, 215], [1530, 178]], 'red', { d: 0.3 }),
        place(TOMB, ['伊斯格拉謨的墓', 'Ysgramor’s tomb'], 'n', { d: 1.3 }),
        place(WINTERHOLD, ['冬堡', 'Winterhold'], 'e'),
      ],
    },
    2: {
      view: SOUTHWARD,
      when: ['第四紀元 201 年', '4E 201'],
      title: ['守在大廳門前', 'At the door of the hall'],
      text: ['依諾德人的信仰，他死後去了沉睡淨土，在那裡迎接最後的龍裔。', 'In the faith of the Nords he went to Sovngarde after death, and there he welcomed the Last Dragonborn.'],
      event: 'last-dragonborn-defeats-alduin',
      marks: [
        land([1500, 330], ['天際', 'Skyrim']),
        { t: 'inset', who: 'ysgramor', name: ['伊斯格拉謨', 'Ysgramor'], where: ['沉睡淨土，諾德勇士死後的歸宿', 'Sovngarde, where Nord heroes go after death'], d: 0.4 },
      ],
    },
  },
};
export default story;
