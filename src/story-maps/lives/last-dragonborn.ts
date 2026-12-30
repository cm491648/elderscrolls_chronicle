import { land, note, person, place, route, type Both, type Point, type StoryMap } from '../../lib/story-marks';

const THROAT: Point = [1520, 422];
const WHITERUN: Point = [1424, 416];
const HELGEN: Point = [1407, 578];
const USTENGRAV: Point = [1330, 270];
const TEMPLE: Point = [1130, 430];
const EMBASSY: Point = [1210, 170];
const PORTAL: Point = [1760, 446];
const CASTLE: Point = [1066, 181];
const SOLSTHEIM: Point = [1933, 230];

const SKYRIM = [920, -20, 2060, 720] as const;
const SUMMIT = [1200, 240, 1860, 640] as const;
const WEST = [940, 60, 1520, 460] as const;
const SEA = [1480, 60, 2320, 700] as const;

const Y201: Both = ['第四紀元 201 年', '4E 201'];
const throat = place(THROAT, ['世界之喉', 'Throat of the World'], 's');
const whiterun = place(WHITERUN, ['白漫城', 'Whiterun'], 's');
const helgen = place(HELGEN, ['海爾根', 'Helgen'], 's');
const solstheim = place(SOLSTHEIM, ['索瑟海姆', 'Solstheim'], 's');
const traveler: Both = ['越境的旅人', 'The traveler'];
const dragonborn: Both = ['龍裔', 'The Dragonborn'];
const hero = (at: Point, d = 0) => person('last-dragonborn', at, 'n', { d, name: dragonborn });

const story: StoryMap = {
  opening: {
    0: {
      view: [180, 90, 2700, 1800],
      when: ['數千年來的傳說', 'Legends thousands of years old'],
      title: ['只剩傳說的龍', 'Dragons of legend'],
      text: ['巨龍曾統治天際的人類，後來幾乎死絕。擁有龍之靈魂的龍裔，也同樣留在傳說裡。', 'Dragons once ruled the people of Skyrim, then all but died out. The Dragonborn, mortals with a dragon’s soul, had become a legend too.'],
      marks: [{ t: 'region', ids: ['skyrim'], tone: 'blue' }, land([1420, 380], ['天際', 'Skyrim'])],
    },
    1: {
      view: [1000, 60, 2000, 960],
      when: ['第四紀元 201 年夏末', 'Late summer, 4E 201'],
      title: ['越過邊界的人', 'Someone crosses the border'],
      text: ['天際正在內戰。一名旅人從賽洛迪爾越過邊界，闖進帝國軍的埋伏。位置只是示意。', 'Skyrim was at civil war. A traveler crossed over from Cyrodiil and walked into an Imperial ambush. The place is a sketch.'],
      marks: [
        note([1180, 330], ['效忠帝國', 'For the Empire']),
        note([1780, 400], ['風暴斗篷', 'Stormcloaks']),
        route([[1500, 850], [1570, 660], [1676, 495]], 'gold', { d: 0.4 }),
        { t: 'cross', at: [1690, 470], d: 1.2 },
        person('last-dragonborn', [1650, 700], 'e', { d: 0.6, name: traveler }),
      ],
    },
  },
  helgen: {
    0: {
      view: SUMMIT,
      when: ['第四紀元 201 年末種月 15 日', '15 Last Seed, 4E 201'],
      title: ['一起押走', 'Taken along'],
      text: ['埋伏要抓的是烏弗瑞克。旅人不在死刑名冊上，仍被一併押走。', 'The ambush was meant for Ulfric. The traveler was on no list of the condemned, and was taken along all the same.'],
      marks: [person('ulfric-stormcloak', [1620, 520], 'e'), person('last-dragonborn', [1540, 540], 'w', { name: traveler, d: 0.3 }), route([[1680, 480], [1590, 600], [1425, 582]], 'red', { d: 0.6 }), helgen],
    },
    1: {
      view: SUMMIT,
      when: ['第四紀元 201 年末種月 17 日', '17 Last Seed, 4E 201'],
      title: ['黑龍降臨', 'The black dragon'],
      text: ['斧頭還沒落下，一頭黑龍落在塔樓上，整座鎮陷入火海。旅人逃了出去。', 'Before the axe fell a black dragon landed on the tower and the whole town went up in flames. The traveler got away.'],
      event: 'return-of-alduin',
      marks: [{ t: 'haze', at: HELGEN, r: 55, hot: true }, helgen, person('alduin', [1330, 530], 'w', { name: ['黑龍', 'The black dragon'] }), person('last-dragonborn', [1500, 540], 'e', { name: traveler, d: 0.5 })],
    },
    2: {
      view: SKYRIM,
      when: Y201,
      title: ['喚醒死去的龍', 'Waking the dead'],
      text: ['那頭黑龍就是奧杜因。他飛過一座座古墓，讓死去的巨龍復生。位置只是示意。', 'The black dragon was Alduin. He flew from mound to mound and raised the dead dragons. The places are a sketch.'],
      marks: [
        person('alduin', [1430, 330], 'n'),
        { t: 'pulse', at: [1300, 480], r: 40, tone: 'ash', d: 0.3 },
        { t: 'pulse', at: [1560, 500], r: 40, tone: 'ash', d: 0.6 },
        { t: 'pulse', at: [1590, 270], r: 40, tone: 'ash', d: 0.9 },
        { t: 'pulse', at: [1740, 560], r: 40, tone: 'ash', d: 1.2 },
      ],
    },
  },
  soul: {
    0: {
      view: SUMMIT,
      when: Y201,
      title: ['白漫城外的龍', 'A dragon outside Whiterun'],
      text: ['旅人隨衛兵殺死一條龍，龍的靈魂化成光流進體內。', 'The traveler helped the guards kill a dragon, and its soul flowed into the traveler as light.'],
      marks: [helgen, route([[1405, 560], [1395, 500], [1418, 435]], 'gold', { d: 0.2 }), whiterun, { t: 'pulse', at: [1385, 390], r: 45, tone: 'gold', d: 1 }, person('last-dragonborn', [1330, 380], 'w', { name: traveler, d: 0.8 })],
    },
    1: {
      view: SUMMIT,
      when: Y201,
      title: ['龍裔的標記', 'The mark of the Dragonborn'],
      text: ['有些衛兵認出這是龍裔的標記，也有人不肯相信。', 'Some of the guards knew it for the mark of the Dragonborn. Others would not believe it.'],
      marks: [whiterun, hero([1424, 375])],
    },
    2: {
      view: SUMMIT,
      when: Y201,
      title: ['響徹全境的呼喚', 'A call across the land'],
      text: ['世界之喉上的灰鬍子齊聲呼喚。上一次被這樣召喚的，是泰伯·賽普汀。', 'From the Throat of the World the Greybeards called. The last man called in this way was Tiber Septim.'],
      marks: [{ t: 'pulse', at: THROAT, r: 150, tone: 'gold' }, throat, hero([1400, 385]), whiterun],
    },
  },
  greybeards: {
    0: {
      view: [1160, 180, 1820, 620],
      when: Y201,
      title: ['七千階與一支號角', 'Seven thousand steps and a horn'],
      text: ['灰鬍子教導吼聲，也教導克制，派龍裔到炙燃墓取回祖師的號角。', 'The Greybeards taught the Voice, and restraint, and sent the Dragonborn to Ustengrav for their founder’s horn.'],
      marks: [throat, hero([1520, 385]), route([[1500, 400], [1420, 330], [1345, 280]], 'gold', { d: 0.4 }), place(USTENGRAV, ['炙燃墓', 'Ustengrav'], 'n', { d: 1.2 })],
    },
    1: {
      view: WEST,
      when: Y201,
      title: ['刀鋒衛士的倖存者', 'A survivor of the Blades'],
      text: ['戴爾菲娜要龍裔潛入梭默的大使館。巨龍復活與梭默無關，他們卻正在搜捕老學者艾思本。', 'Delphine sent the Dragonborn into the Thalmor embassy. They had nothing to do with the dragons, but they were hunting an old scholar, Esbern.'],
      marks: [place(EMBASSY, ['梭默大使館', 'Thalmor embassy'], 'w'), route([[1400, 400], [1320, 310], [1230, 190]], 'gold', { d: 0.3 }), hero([1330, 260], 0.6), whiterun],
    },
    2: {
      view: SKYRIM,
      when: Y201,
      title: ['牆上的預言', 'The prophecy on the wall'],
      text: ['荒廢神殿的浮雕上，古代英雄以一種吼聲把奧杜因打落。灰鬍子要龍裔去問山頂的導師。', 'In a ruined temple a carving shows ancient heroes bringing Alduin down with a Shout. The Greybeards told the Dragonborn to ask their master on the summit.'],
      marks: [{ t: 'pulse', at: TEMPLE, r: 45, tone: 'gold' }, place(TEMPLE, ['荒廢的神殿', 'The ruined temple'], 's'), route([[1150, 425], [1320, 470], [1500, 428]], 'gold', { d: 0.5 }), hero([1300, 400], 0.6), throat],
    },
  },
  'time-wound': {
    0: {
      view: SUMMIT,
      when: Y201,
      title: ['山頂的老龍', 'The old dragon on the summit'],
      text: ['帕圖納克斯說，三位英雄曾在這裡用上古卷軸把奧杜因拋向未來，留下一道時間的裂縫。', 'Paarthurnax said that here three heroes had cast Alduin into the future with an Elder Scroll, and left a wound in time.'],
      event: 'dragon-war',
      marks: [{ t: 'pulse', at: THROAT, r: 60, tone: 'ash' }, throat, hero([1460, 400], 0.3), note([1610, 400], ['帕圖納克斯', 'Paarthurnax'], { d: 0.5 })],
    },
    1: {
      view: SUMMIT,
      when: Y201,
      title: ['展開卷軸', 'Reading the scroll'],
      text: ['龍裔在地底的鍛莫廢墟找到上古卷軸，回到山頂，親眼看見古老的戰鬥。', 'The Dragonborn found the Elder Scroll in Dwemer ruins deep underground, came back to the summit, and saw the ancient battle.'],
      marks: [note([1420, 320], ['地底：鍛莫的廢墟', 'Underground: Dwemer ruins']), route([[1430, 335], [1470, 380], [1510, 412]], 'gold', { d: 0.4 }), throat, hero([1600, 400], 0.8)],
    },
    2: {
      view: SUMMIT,
      when: Y201,
      title: ['擊退奧杜因', 'Alduin driven off'],
      text: ['龍裔用剛學會的龍魂撕裂把奧杜因拉下地面，與帕圖納克斯一起將他擊退。', 'With the newly learned Dragonrend the Dragonborn pulled Alduin out of the sky and, with Paarthurnax, drove him off.'],
      marks: [throat, hero([1460, 400]), person('alduin', [1590, 390], 'n')],
    },
  },
  sovngarde: {
    0: {
      view: SKYRIM,
      when: Y201,
      title: ['被困住的龍', 'A dragon in a trap'],
      text: ['龍裔在龍臨堡困住奧杜因的手下傲達威英，由他載往高山上的古神殿。', 'In Dragonsreach the Dragonborn trapped Odahviing, one of Alduin’s dragons, who agreed to fly to an old temple in the high mountains.'],
      marks: [place(WHITERUN, ['白漫城：龍臨堡', 'Whiterun: Dragonsreach'], 's'), hero([1424, 375]), route([[1440, 430], [1600, 420], [1740, 444]], 'gold', { d: 0.6 }), place(PORTAL, ['高山上的古神殿', 'The temple in the mountains'], 's', { d: 1.4 })],
    },
    1: {
      view: SKYRIM,
      when: Y201,
      title: ['霧中的英雄', 'Heroes in the mist'],
      text: ['龍裔在沉睡淨土見到當年的三位英雄，四人並肩吹散濃霧，迎戰奧杜因。', 'In Sovngarde the Dragonborn met the three heroes of old. Together the four cleared the mist and faced Alduin.'],
      marks: [
        place(PORTAL, ['高山上的古神殿', 'The temple in the mountains'], 's'),
        { t: 'inset', who: 'last-dragonborn', name: dragonborn, where: ['沉睡淨土，諾德勇士死後的國度', 'Sovngarde, where Nord heroes go after death'], d: 0.4 },
      ],
    },
    2: {
      view: SUMMIT,
      when: Y201,
      title: ['舊主已敗', 'The old master beaten'],
      text: ['奧杜因碎裂消散，靈魂沒有流進龍裔體內。群龍盤旋在山頂，宣告舊主已敗。', 'Alduin broke apart, but his soul did not pass to the Dragonborn. Over the summit the dragons circled and proclaimed their old master’s defeat.'],
      event: 'last-dragonborn-defeats-alduin',
      marks: [{ t: 'pulse', at: THROAT, r: 110, tone: 'gold' }, throat, hero([1520, 385])],
    },
  },
  night: {
    0: {
      view: SKYRIM,
      when: Y201,
      title: ['石棺裡的吸血鬼', 'The vampire in the stone'],
      text: ['獵人組成黎明守衛。龍裔替他們探查古墓，找到抱著上古卷軸沉睡的瑟拉娜。', 'Hunters had formed the Dawnguard. For them the Dragonborn searched a crypt and found Serana asleep in it with an Elder Scroll in her arms.'],
      marks: [land([1440, 480], ['天際', 'Skyrim']), hero([1420, 330])],
    },
    1: {
      view: WEST,
      when: Y201,
      title: ['哈孔的預言', 'Harkon’s prophecy'],
      text: ['瑟拉娜的父親哈孔要遮蔽太陽，需要奧瑞爾之弓，也需要女兒的血。', 'Serana’s father Harkon meant to blot out the sun. For that he needed Auriel’s Bow, and his daughter’s blood.'],
      marks: [{ t: 'haze', at: CASTLE, r: 60 }, place(CASTLE, ['沃奇哈氏族的城堡', 'Castle of the Volkihar'], 's')],
    },
    2: {
      view: WEST,
      when: Y201,
      title: ['回到城堡', 'Back to the castle'],
      text: ['兩人在雪精靈的神殿取得神弓，回到城堡殺死了哈孔。路線只表示方向。', 'The two won the bow in a temple of the Snow Elves, went back to the castle and killed Harkon. The line shows the direction only.'],
      event: 'tyranny-of-the-sun',
      marks: [route([[1240, 380], [1150, 290], [1085, 195]], 'gold', { d: 0.3, sea: true }), hero([1250, 330]), { t: 'cross', at: CASTLE, d: 1.2 }, place(CASTLE, ['沃奇哈氏族的城堡', 'Castle of the Volkihar'], 's')],
    },
  },
  first: {
    0: {
      view: SEA,
      when: Y201,
      title: ['渡海到索瑟海姆', 'Across the sea to Solstheim'],
      text: ['蒙面信徒說龍裔是冒牌貨。龍裔循線渡海，發現島民在睡夢中替某人建造神龕。', 'Masked cultists called the Dragonborn a false one. The trail led across the sea, to people who built shrines in their sleep.'],
      event: 'miraak-returns',
      marks: [route([[1690, 318], [1810, 220], [1915, 226]], 'gold', { sea: true, d: 0.3 }), solstheim, hero([1800, 330], 0.6)],
    },
    1: {
      view: SEA,
      when: Y201,
      title: ['史上第一個龍裔', 'The first Dragonborn'],
      text: ['密拉克背叛巨龍，在赫麥尤斯·莫拉的國度困了數千年，想借島民的力量重返人間。', 'Miraak had betrayed the dragons and spent thousands of years in the realm of Hermaeus Mora. He meant to return through the strength of the islanders.'],
      marks: [solstheim, { t: 'pulse', at: SOLSTHEIM, r: 70, tone: 'gold' }, note([2140, 330], ['密拉克：困在晦明識界', 'Miraak: held in Apocrypha'], { d: 0.4 })],
    },
    2: {
      view: [1730, 90, 2090, 340],
      when: Y201,
      title: ['斯卡爾人的祕密', 'The secret of the Skaal'],
      text: ['薩滿史東為了救族人交出祕密，莫拉也取走了他的性命。', 'To save his people their shaman, Storn, gave up the secret, and Mora took his life as well.'],
      marks: [place([1926, 172], ['斯卡爾人的村子', 'Skaal village'], 'n'), hero([1880, 200], 0.3), { t: 'cross', at: [1926, 190], d: 0.8 }],
    },
    3: {
      view: SEA,
      when: Y201,
      title: ['塔頂的決戰', 'The battle on the tower'],
      text: ['龍裔騎龍上塔，與密拉克決戰。莫拉親手殺了密拉克，他的靈魂流進龍裔體內。', 'The Dragonborn rode a dragon to the tower and fought Miraak. Mora killed Miraak himself, and his soul passed to the Dragonborn.'],
      marks: [solstheim, route([[1945, 215], [2050, 180], 'inset'], 'gold', { d: 0.3, sea: true }), { t: 'inset', who: 'last-dragonborn', name: dragonborn, where: ['晦明識界，赫麥尤斯·莫拉的國度', 'Apocrypha, realm of Hermaeus Mora'], d: 0.6 }],
    },
  },
  unwritten: {
    0: {
      view: SKYRIM,
      when: ['第四紀元 201 年以後', 'After 4E 201'],
      title: ['沒有記下來的事', 'What was not written down'],
      text: ['龍裔替內戰的哪一邊出力，後來有沒有在某處安家，都沒有記載。', 'Which side the Dragonborn took in the civil war, and whether the hero ever settled down, is not recorded.'],
      marks: [land([1420, 480], ['天際', 'Skyrim']), person('last-dragonborn', [1420, 340], 'n', { lost: true, name: dragonborn })],
    },
    1: {
      view: SKYRIM,
      when: ['第四紀元 201 年以後', 'After 4E 201'],
      title: ['是不是最後一個', 'The last of them?'],
      text: ['浮雕只刻到龍裔迎戰奧杜因為止。沒有人知道這是不是真的最後一個。', 'The carving ends with the Dragonborn facing Alduin. No one can say whether this was truly the last.'],
      marks: [place(TEMPLE, ['荒廢的神殿', 'The ruined temple'], 's'), { t: 'pulse', at: TEMPLE, r: 45, tone: 'gold' }],
    },
  },
};
export default story;
