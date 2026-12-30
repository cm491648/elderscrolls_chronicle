import { army, land, note, person, place, route, type Both, type Point, type StoryMap } from '../../lib/story-marks';

const CITY: Point = [1580, 914];
const DAGGERFALL: Point = [403, 690];
const WAYREST: Point = [730, 540];
const SENTINEL: Point = [560, 700];
const ORSINIUM: Point = [900, 400];
const LANDING: Point = [2048, 652];
const RED: Point = [2108, 450];
const KVATCH: Point = [1142, 1090];
const PRIORY: Point = [1318, 832];

const TAMRIEL = [180, 90, 2700, 1800] as const;
const HEARTLAND = [1160, 640, 2000, 1200] as const;
const CYRODIIL = [960, 580, 2120, 1340] as const;
const EAST = [1360, 180, 2460, 1080] as const;
const ILIAC = [300, 280, 1180, 880] as const;

const ALL = ['cyrodiil', 'skyrim', 'high-rock', 'hammerfell', 'valenwood', 'elsweyr', 'morrowind', 'summerset', 'black-marsh'] as const;

const uriel: Both = ['尤利爾七世', 'Uriel VII'];
const LAST: Both = ['第三紀元 433 年末種月 27 日', '27 Last Seed, 3E 433'];
const Y433: Both = ['第三紀元 433 年', '3E 433'];
const imperialCity = place(CITY, ['帝都', 'Imperial City'], 's');
const him = (at: Point = [1580, 860], d = 0, lost = false) => person('uriel-septim-vii', at, 'n', { d, name: uriel, lost });
const limbo = (d = 0) => ({ t: 'inset', who: 'uriel-septim-vii', name: uriel, where: ['湮滅中的一處空間', 'A pocket of Oblivion'], d }) as const;

const story: StoryMap = {
  opening: {
    0: {
      view: TAMRIEL,
      when: ['第三紀元', 'Third Era'],
      title: ['賽普汀家的帝國', 'The Empire of the Septims'],
      text: ['每位皇帝登基都要戴上帝王護符，點燃龍火。盟約還在，魔族就不能大舉入侵。', 'Each new emperor wore the Amulet of Kings and lit the Dragonfires. While that covenant held, the Daedra could not invade in force.'],
      marks: [{ t: 'region', ids: ALL, tone: 'red' }, { t: 'pulse', at: CITY, r: 90, tone: 'gold' }, imperialCity],
    },
    1: {
      view: TAMRIEL,
      when: ['第三紀元 368 年', '3E 368'],
      title: ['二十二歲的繼承人', 'An heir of twenty-two'],
      text: ['許多行省早已不太聽命於皇帝。尤利爾就在這時繼位，他常夢見未來的事。', 'Many provinces hardly obeyed the emperor any more. Uriel, who often dreamed of things to come, inherited that throne.'],
      marks: [{ t: 'region', ids: ALL, tone: 'grey' }, imperialCity, him([1580, 780], 0.4)],
    },
  },
  young: {
    0: {
      view: TAMRIEL,
      when: ['第三紀元 368–389 年', '3E 368–389'],
      title: ['把勢力推向東方', 'Pushing east'],
      text: ['他一手威嚇、一手拉攏，重新掌握各省，在晨風則由赫拉魯家族替帝國打頭陣。', 'With threats and with favors he tightened his hold on the provinces. In Morrowind House Hlaalu led the way for the Empire.'],
      marks: [imperialCity, him([1580, 780]), army([[1650, 880], [1850, 800], [2030, 740]], 'red', { d: 0.4 }), land([2200, 700], ['晨風', 'Morrowind'])],
    },
    1: {
      view: HEARTLAND,
      when: ['第三紀元 368–389 年', '3E 368–389'],
      title: ['出主意的老臣', 'The old adviser'],
      text: ['帝國戰鬥法師賈加·薩恩助長他的驕傲，贏得他的信任。', 'Jagar Tharn, the Imperial Battlemage, fed his pride and won his trust.'],
      marks: [imperialCity, him([1520, 860]), person('jagar-tharn', [1660, 860], 'n', { d: 0.5 })],
    },
  },
  nightmares: {
    0: {
      view: HEARTLAND,
      when: ['第三紀元 389 年', '3E 389'],
      title: ['皇帝不見了', 'The emperor disappears'],
      text: ['薩恩用混沌之杖把他推進湮滅中的一處空間，再變成他的模樣坐上王座。', 'With the Staff of Chaos Tharn cast him into a pocket of Oblivion, then took his shape and his throne.'],
      event: 'imperial-simulacrum',
      marks: [imperialCity, person('jagar-tharn', [1580, 860], 'n'), route([[1592, 905], [1740, 830], 'inset'], 'grey', { d: 0.4 }), limbo(0.8)],
    },
    1: {
      view: TAMRIEL,
      when: ['第三紀元 389–399 年', '3E 389–399'],
      title: ['假皇帝的十年', 'Ten years of a false emperor'],
      text: ['他在惡夢裡分不清時間。外面的政務荒廢，各省彼此開戰。', 'Among his nightmares he lost all sense of time. Outside, government was neglected and the provinces went to war with one another.'],
      marks: [
        { t: 'region', ids: ALL, tone: 'ash' },
        person('jagar-tharn', [1580, 860], 'n'),
        { t: 'pulse', at: [1000, 660], r: 110, tone: 'red', d: 0.3 },
        { t: 'pulse', at: [1850, 480], r: 110, tone: 'red', d: 0.5 },
        { t: 'pulse', at: [1300, 1390], r: 110, tone: 'red', d: 0.7 },
        limbo(),
      ],
    },
    2: {
      view: HEARTLAND,
      when: ['第三紀元 399 年', '3E 399'],
      title: ['永恆冠軍', 'The Eternal Champion'],
      text: ['皇宮地牢裡的一名囚犯找回混沌之杖，擊敗薩恩，尤利爾才得以回來。', 'A prisoner from the palace dungeon recovered the Staff of Chaos and defeated Tharn, and Uriel could return.'],
      marks: [imperialCity, person('jagar-tharn', [1680, 860], 'e', { lost: true }), him([1540, 860], 0.6), { t: 'pulse', at: CITY, r: 60, tone: 'gold', d: 0.6 }],
    },
  },
  'hidden-hand': {
    0: {
      view: TAMRIEL,
      when: ['第三紀元 399 年以後', 'After 3E 399'],
      title: ['改由密探布局', 'Working through spies'],
      text: ['回來的是嚴肅又謹慎的老人。他不再揮軍威嚇，改由刀鋒衛士在暗中布局。', 'The man who came back was old, grave and careful. He gave up threats of war and worked in secret through the Blades.'],
      marks: [
        imperialCity,
        him([1580, 780]),
        route([[1520, 890], [1200, 760], [860, 600]], 'grey', { d: 0.4 }),
        route([[1640, 890], [1850, 780], [2040, 740]], 'grey', { d: 0.6 }),
        note([1180, 700], ['刀鋒衛士', 'The Blades'], { d: 0.8 }),
      ],
    },
    1: {
      view: [280, 260, 1800, 1100],
      when: ['第三紀元 405 年', '3E 405'],
      title: ['派往海灣的探員', 'An agent for the bay'],
      text: ['他派一名探員到匕落城，查清國王的鬼魂為何作祟，並銷毀一封遺失的密信。路線只表示方向。', 'He sent an agent to Daggerfall to learn why a king’s ghost walked, and to destroy a letter that had gone astray. The line shows the direction only.'],
      marks: [imperialCity, him(), place(DAGGERFALL, ['匕落城', 'Daggerfall'], 's'), route([[1540, 890], [1100, 700], [760, 640], [420, 685]], 'grey', { d: 0.4 }), note([620, 610], ['伊利亞克灣', 'Iliac Bay'], { sea: true })],
    },
    2: {
      view: ILIAC,
      when: ['第三紀元 417 年', '3E 417'],
      title: ['三天之內', 'Within three days'],
      text: ['巨像甦醒，四十四個小邦只剩下四個王國，全部效忠帝國。', 'The giant awoke. Of forty-four small states four kingdoms were left, all loyal to the Empire.'],
      event: 'warp-in-the-west',
      marks: [
        { t: 'pulse', at: [620, 610], r: 230, tone: 'gold' },
        place(DAGGERFALL, ['匕落城', 'Daggerfall'], 's', { d: 0.4 }),
        place(WAYREST, ['途歇', 'Wayrest'], 'n', { d: 0.5 }),
        place(SENTINEL, ['哨兵城', 'Sentinel'], 's', { d: 0.6 }),
        place(ORSINIUM, ['奧辛紐姆', 'Orsinium'], 'n', { d: 0.7 }),
      ],
    },
  },
  prisoner: {
    0: {
      view: EAST,
      when: ['第三紀元 427 年', '3E 427'],
      title: ['東方的威脅', 'Trouble in the east'],
      text: ['丹莫不太理會帝國。紅山裡的達格斯·烏爾散播瘟疫，揚言把外人趕出去。', 'The Dunmer paid the Empire little heed, and in Red Mountain Dagoth Ur spread a plague and threatened to drive out all foreigners.'],
      marks: [{ t: 'haze', at: RED, r: 130 }, person('dagoth-ur', [2108, 430], 'n'), imperialCity, him(), land([2200, 800], ['晨風', 'Morrowind'])],
    },
    1: {
      view: EAST,
      when: ['第三紀元 427 年', '3E 427'],
      title: ['合乎預言的囚犯', 'A prisoner who fit the prophecy'],
      text: ['他釋放一名囚犯，送往瓦登費爾。這名囚犯後來被奉為尼瑞瓦因。虛線只表示方向。', 'He freed a prisoner and sent the prisoner to Vvardenfell, where the Nerevarine was found at last. The dashed line shows the direction only.'],
      event: 'nerevarine-defeats-dagoth-ur',
      marks: [
        imperialCity,
        him(),
        route([[1600, 900], [1780, 850], [1950, 760], [2046, 654]], 'red', { d: 0.4 }),
        person('nerevarine', LANDING, 's', { d: 1.4 }),
        land([2090, 480], ['瓦登費爾', 'Vvardenfell']),
      ],
    },
    2: {
      view: HEARTLAND,
      when: ['第三紀元 427 年', '3E 427'],
      title: ['八十一歲的皇帝', 'An emperor of eighty-one'],
      text: ['外面傳言他年老多病，真正作主的是首相奧卡托與上古議會。', 'People said that he was old and ill, and that Chancellor Ocato and the Elder Council made the decisions.'],
      marks: [imperialCity, him(), note([1580, 1010], ['奧卡托與上古議會', 'Ocato and the Elder Council'], { d: 0.4 })],
    },
  },
  'last-night': {
    0: {
      view: HEARTLAND,
      when: LAST,
      title: ['三位皇子遇害', 'Three sons murdered'],
      text: ['破曉神教同時對皇室下手。刀鋒衛士護送皇帝離開皇宮，要從監獄牢房裡的密道出城。', 'The Mythic Dawn struck at the whole family at once. The Blades led the emperor to a secret way out through a prison cell.'],
      marks: [{ t: 'pulse', at: CITY, r: 80, tone: 'red' }, imperialCity, him()],
    },
    1: {
      view: HEARTLAND,
      when: LAST,
      title: ['夢裡見過的臉', 'A face from his dreams'],
      text: ['牢裡關著一名囚犯。尤利爾認出這張臉，知道夢中的那一天已經到了。', 'There was a prisoner in the cell. Uriel knew the face, and knew that the day from his dreams had come.'],
      marks: [imperialCity, him([1530, 860]), note([1690, 860], ['牢房裡的囚犯', 'The prisoner in the cell'], { d: 0.5 })],
    },
    2: {
      view: HEARTLAND,
      when: LAST,
      title: ['交出護符', 'The amulet handed on'],
      text: ['他把帝王護符交給囚犯，要對方去找喬弗里。不久，他死在刺客手下。', 'He gave the Amulet of Kings to the prisoner, to be taken to Jauffre. Soon after, an assassin killed him.'],
      marks: [
        imperialCity,
        him(undefined, 0, true),
        place(PRIORY, ['喬弗里所在的修道院', 'The priory where Jauffre was'], 'n', { d: 0.8 }),
        route([[1550, 905], [1440, 870], [1335, 838]], 'gold', { d: 0.5 }),
      ],
    },
  },
  'last-son': {
    0: {
      view: CYRODIIL,
      when: Y433,
      title: ['龍火熄滅', 'The Dragonfires go out'],
      text: ['沒有人能點燃龍火，盟約失效，湮滅之門在各地開啟。第一座被毀的城市是科瓦奇。', 'No one was left to light the Dragonfires. The covenant lapsed and Oblivion Gates opened. Kvatch was the first city destroyed.'],
      event: 'oblivion-crisis',
      marks: [{ t: 'haze', at: KVATCH, r: 70, hot: true }, { t: 'cross', at: KVATCH, d: 0.4 }, place(KVATCH, ['科瓦奇', 'Kvatch'], 's'), imperialCity],
    },
    1: {
      view: CYRODIIL,
      when: Y433,
      title: ['託付出去的孩子', 'The child he gave away'],
      text: ['馬丁是科瓦奇的祭司，自己也不知道父親是誰。囚犯在廢墟中找到了他。', 'Martin was a priest in Kvatch and did not know who his father was. The prisoner found him in the ruins.'],
      marks: [place(KVATCH, ['科瓦奇', 'Kvatch'], 's'), person('martin-septim', [1142, 1040], 'n', { d: 0.4 }), imperialCity],
    },
    2: {
      view: CYRODIIL,
      when: Y433,
      title: ['以性命關上門', 'The gates shut at the cost of a life'],
      text: ['馬丁擊碎護符，把梅魯涅斯·大袞逐回湮滅。賽普汀王朝到此為止。', 'Martin shattered the Amulet and drove Mehrunes Dagon back to Oblivion. The Septim dynasty ended there.'],
      marks: [{ t: 'pulse', at: CITY, r: 110, tone: 'gold' }, imperialCity, person('martin-septim', [1530, 860], 'n', { lost: true, d: 0.6 }), person('mehrunes-dagon', [1690, 850], 'e', { lost: true, d: 0.3 })],
    },
  },
};
export default story;
