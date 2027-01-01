import { staffFragments } from './imperial-simulacrum';
import { army, land, note, person, place, route, type Both, type Point, type Step, type StoryMap } from '../lib/story-marks';

const CITY: Point = [1580, 914];
const THROAT: Point = [1520, 422];
const SKY_HAVEN: Point = [1130, 430];
const SOLITUDE: Point = [1252, 206];
const WINDHELM: Point = [1676, 330];
const WHITERUN: Point = [1424, 416];
const HELGEN: Point = [1407, 578];
const WINTERHOLD: Point = [1656, 185];
const RIVERWOOD: Point = [1402, 478];
const RIFTEN: Point = [1756, 586];
const EMBASSY: Point = [1206, 176];
const ICE_CAVE: Point = [1662, 116];
const ALFTAND: Point = [1590, 236];
const MZARK: Point = [1512, 262];
const SKULDAFN: Point = [1760, 446];
const LABYRINTHIAN: Point = [1345, 328];
const FORELHOST: Point = [1768, 655];
const PALE_PASS: Point = [1440, 620];
const TEMPLE: Point = [1896, 200];
const SKAAL: Point = [1926, 172];
const SOLSTHEIM: Point = [1933, 230];
const RED: Point = [2108, 450];
const VIVEC_CITY: Point = [2123, 656];

const TAMRIEL = [180, 90, 2700, 1800] as const;
const SKYRIM = [920, -20, 2060, 720] as const;
const SUMMIT = [1200, 240, 1860, 640] as const;
const NORTH = [1300, 40, 1860, 460] as const;
const ISLAND = [1480, 60, 2320, 700] as const;

const throat: Both = ['世界之喉', 'Throat of the World'];
const solitude: Both = ['獨孤城', 'Solitude'];
const windhelm: Both = ['風舵城', 'Windhelm'];
const whiterun: Both = ['白漫城', 'Whiterun'];
const winterhold: Both = ['冬堡', 'Winterhold'];
const helgen: Both = ['海爾根', 'Helgen'];
const solstheim: Both = ['索瑟海姆島', 'Solstheim'];
const skuldafn: Both = ['斯庫達芬神殿', 'Skuldafn'];
const sovngarde: Both = ['沉睡淨土', 'Sovngarde'];
const hrothgar: Both = ['高吼修道院', 'High Hrothgar'];
const dragonborn: Both = ['最後的龍裔', 'The Last Dragonborn'];
const alduin: Both = ['奧杜因', 'Alduin'];

const story: Record<string, Record<number, Step>> = {
  opening: {
    0: {
      view: TAMRIEL,
      when: ['第三紀元 389 年', '3E 389'],
      title: ['世界八方', 'The eight corners of the world'],
      text: ['賈加·薩恩用混沌之杖囚禁皇帝，冒名登上王座。為了不讓人救出皇帝，他將法杖拆成八段，分藏在泰姆瑞爾的八個行省。', 'Jagar Tharn used the Staff of Chaos to imprison the Emperor and took his place on the throne. To prevent a rescue, he broke the Staff into eight pieces and hid one in each of eight provinces.'],
      event: 'imperial-simulacrum',
      marks: staffFragments,
    },
    1: {
      view: TAMRIEL,
      when: ['古老的預言', 'An old prophecy'],
      title: ['塔一座座生變', 'The towers stir'],
      text: ['西方的黃銅巨人、東方的紅山、帝國中心的白塔，都會在末日之前生變。', 'The brass giant in the west, the red mountain in the east and the white tower in the heart of the Empire all stir before the end.'],
      marks: [
        { t: 'haze', at: [650, 620], r: 150 },
        note([680, 690], ['黃銅之塔', 'Tower of brass']),
        { t: 'haze', at: RED, r: 120, hot: true, d: 0.6 },
        place(RED, ['紅塔：紅山', 'Red tower: Red Mountain'], 's', { d: 0.6 }),
        { t: 'pulse', at: CITY, r: 90, tone: 'gold', d: 1.2 },
        place(CITY, ['白塔：白金塔', 'White tower: White-Gold'], 's', { d: 1.2 }),
      ],
    },
    2: {
      view: SKYRIM,
      when: ['古老的預言', 'An old prophecy'],
      title: ['最後一座，終年積雪', 'The last, covered in snow'],
      text: ['當雪山下的土地沒有國王，流著自己人的血，黑龍就會醒來。', 'When the land beneath the snowy mountain has no king and sheds its own blood, the black dragon will wake.'],
      marks: [
        { t: 'pulse', at: THROAT, r: 90, tone: 'ash' },
        place(THROAT, ['雪塔：世界之喉', 'Tower of snow: Throat of the World'], 's'),
      ],
    },
    3: {
      view: TAMRIEL,
      when: ['第四紀元 201 年', '4E 201'],
      title: ['北方的行省', 'The province in the north'],
      text: ['天際的諾德人稱奧杜因為世界吞噬者，相信他會在時代盡頭歸來。', 'The Nords of Skyrim call Alduin the World-Eater, and believe that he returns at the end of the age.'],
      marks: [
        { t: 'region', ids: ['skyrim'], tone: 'blue' },
        land([1420, 330], ['天際', 'Skyrim']),
        place(CITY, ['帝都', 'Imperial City'], 's', { d: 0.4 }),
      ],
    },
    4: {
      view: ISLAND,
      when: ['神話紀元晚期', 'Late Merethic Era'],
      title: ['兩筆舊帳', 'Two old debts'],
      text: ['奧杜因被逐出那個時代，擁有龍魂的祭司下落不明。兩個都沒有死。', 'Alduin was driven out of that age, and the priest with the soul of a dragon disappeared. Neither was dead.'],
      marks: [
        place(THROAT, throat, 's'),
        person('alduin', [1650, 370], 'n', { d: 0.3, lost: true }),
        { t: 'haze', at: TEMPLE, r: 80, d: 0.6 },
        place(SOLSTHEIM, solstheim, 's', { d: 0.6 }),
      ],
    },
    5: {
      view: SKYRIM,
      when: ['第四紀元 201 年', '4E 201'],
      title: ['舊帳上門', 'The debts come due'],
      text: ['最後一道徵兆應驗：天際失去國王，陷入內戰。龍也在同一年回來。', 'The last sign came true: Skyrim lost its king and went to war with itself. In the same year the dragons came back.'],
      marks: [
        { t: 'pulse', at: SOLITUDE, r: 50, tone: 'red' },
        { t: 'pulse', at: THROAT, r: 60, tone: 'ash', d: 0.4 },
        { t: 'pulse', at: SOLSTHEIM, r: 45, tone: 'gold', d: 0.8 },
        place(SOLITUDE, solitude, 's'),
        place(THROAT, throat, 's', { d: 0.4 }),
        place(SOLSTHEIM, solstheim, 's', { d: 0.8 }),
      ],
    },
  },
  cult: {
    0: {
      view: SKYRIM,
      when: ['神話紀元晚期', 'Late Merethic Era'],
      title: ['海的另一邊', 'Across the sea'],
      text: ['諾德人的祖先住在北方的阿特摩拉。他們敬拜動物模樣的神，龍的地位最高。', 'The forefathers of the Nords lived in Atmora in the north. Their gods had the shape of animals, and the dragon stood above them all.'],
      marks: [note([1560, 60], ['↑ 阿特摩拉', '↑ Atmora'], { sea: true }), land([1420, 330], ['天際', 'Skyrim'])],
    },
    2: {
      view: SKYRIM,
      when: ['神話紀元晚期', 'Late Merethic Era'],
      title: ['拜龍教的都城', 'The capital of the Dragon Cult'],
      text: ['祭司隨移民來到天際，在布羅姆瓊那商議統治。斯庫達芬是奧杜因自己的神殿。', 'The priests came to Skyrim with the settlers and met in Bromjunaar to discuss their rule. Skuldafn was Alduin’s own temple.'],
      event: 'atmoran-migration',
      marks: [
        note([1700, 40], ['↑ 阿特摩拉', '↑ Atmora'], { sea: true }),
        route([[1690, 60], [1680, 100], [1662, 146]], 'grey', { sea: true }),
        { t: 'pulse', at: LABYRINTHIAN, r: 60, tone: 'gold', d: 0.5 },
        place(LABYRINTHIAN, ['布羅姆瓊那（今日的迷城）', 'Bromjunaar, today Labyrinthian'], 's', { d: 0.5 }),
        place(SKULDAFN, skuldafn, 's', { d: 0.9 }),
        person('alduin', [1700, 400], 'n', { d: 1.1 }),
      ],
    },
  },
  traitor: {
    0: {
      view: ISLAND,
      when: ['神話紀元晚期', 'Late Merethic Era'],
      title: ['替龍治理的祭司', 'A priest who ruled for the dragons'],
      text: ['密拉克治理索瑟海姆。他是史上第一個擁有龍魂的凡人。', 'Miraak ruled Solstheim. He was the first mortal known to have the soul of a dragon.'],
      marks: [
        { t: 'pulse', at: TEMPLE, r: 50, tone: 'gold' },
        place(TEMPLE, ['密拉克的神殿', 'Temple of Miraak'], 's'),
      ],
    },
    3: {
      view: ISLAND,
      when: ['神話紀元晚期', 'Late Merethic Era'],
      title: ['叛徒與獄卒', 'The Traitor and the Jailor'],
      text: ['瓦羅科擊敗密拉克。傳說這場對決把島嶼從大陸上撕裂開來。', 'Vahlok defeated Miraak. Legend has it that their duel tore the island from the mainland.'],
      marks: [
        { t: 'haze', at: TEMPLE, r: 90, hot: true },
        { t: 'cross', at: TEMPLE, d: 0.6 },
        place(TEMPLE, ['被燒毀的神殿', 'The burned temple'], 's', { d: 0.6 }),
        note([2090, 120], ['密拉克被帶往晦明識界', 'Miraak is taken to Apocrypha'], { d: 1, sea: true }),
      ],
    },
  },
  postponed: {
    0: {
      view: SKYRIM,
      when: ['神話紀元晚期', 'Late Merethic Era'],
      title: ['人類起而反抗', 'The people rise'],
      text: ['起初成千上萬的人死去。奧杜因的弟弟帕圖納克斯倒向人類，教他們龍吼。', 'At first people died by the thousands. Then Alduin’s younger brother Paarthurnax came over to them and taught them the Voice.'],
      event: 'dragon-war',
      marks: [
        { t: 'region', ids: ['skyrim'], tone: 'ash' },
        person('alduin', [1760, 400], 's'),
        place(THROAT, throat, 'w', { d: 0.5 }),
      ],
    },
    2: {
      view: SUMMIT,
      when: ['神話紀元晚期', 'Late Merethic Era'],
      title: ['山頂的挑戰', 'The challenge on the summit'],
      text: ['山下的軍隊節節敗退。三位英雄登上世界之喉，把一切押在這一戰上。', 'The army below was giving ground. Three heroes climbed the Throat of the World and staked everything on one fight.'],
      event: 'dragon-war',
      marks: [
        { t: 'haze', at: [1430, 520], r: 70, hot: true },
        place(THROAT, throat, 'n'),
        note([1410, 440], ['葛姆雷絲', 'Gormlaith'], { d: 0.3 }),
        note([1440, 340], ['獨眼哈孔', 'Hakon One-Eye'], { d: 0.5 }),
        note([1540, 520], ['老費迪爾', 'Felldir the Old'], { d: 0.7 }),
        person('alduin', [1660, 380], 'e', { d: 1 }),
      ],
    },
    3: {
      view: SUMMIT,
      when: ['神話紀元晚期', 'Late Merethic Era'],
      title: ['時間的裂縫', 'The wound in time'],
      text: ['奧杜因被拋向未來。帕圖納克斯留在裂縫旁，等他回來。', 'Alduin had been hurled into the future. Paarthurnax stayed beside the wound and waited for him.'],
      event: 'dragon-war',
      marks: [
        { t: 'haze', at: THROAT, r: 80 },
        { t: 'pulse', at: THROAT, r: 90, tone: 'gold', d: 0.6 },
        place(THROAT, throat, 's'),
        person('alduin', [1660, 380], 'e', { d: 0.4, lost: true }),
      ],
    },
  },
  remnant: {
    0: {
      view: SKYRIM,
      when: ['巨龍戰爭之後', 'After the Dragon War'],
      title: ['葬龍的土塚', 'Graves for dragons'],
      text: ['拜龍教的信徒四處築起土塚，埋葬死去的龍。位置只是示意。', 'The believers of the Dragon Cult raised mounds over the dead dragons all over the country. The places are a sketch.'],
      marks: [
        { t: 'haze', at: [1310, 390], r: 30 },
        { t: 'haze', at: [1467, 481], r: 30, d: 0.3 },
        { t: 'haze', at: [1700, 420], r: 30, d: 0.6 },
        { t: 'haze', at: [1520, 600], r: 30, d: 0.9 },
        { t: 'haze', at: [1160, 350], r: 30, d: 1.2 },
        land([1420, 330], ['天際', 'Skyrim']),
      ],
    },
    1: {
      view: [1460, 260, 2000, 760],
      when: ['第一紀元 139–140 年', '1E 139–140'],
      title: ['佛若豪斯圍城', 'The siege of Forelhost'],
      text: ['哈拉爾德的部隊追擊精靈時，在山中發現還有拜龍教的信徒。', 'While hunting elves, Harald’s soldiers found believers of the Dragon Cult still living in the mountains.'],
      marks: [
        { t: 'pulse', at: FORELHOST, r: 40, tone: 'red', d: 0.8 },
        place(FORELHOST, ['佛若豪斯', 'Forelhost'], 's', { d: 0.8 }),
      ],
    },
    2: {
      view: SKYRIM,
      when: ['第一紀元 2703 年以後', 'After 1E 2703'],
      title: ['獵龍的人', 'The dragon hunters'],
      text: ['阿卡維爾人在蒼白小徑認出雷曼是龍裔，向他效忠，成為他的神龍衛，此後在天際獵龍。路線只是示意。', 'At Pale Pass the Akaviri knew Reman for a Dragonborn, swore loyalty to him, and from then on hunted dragons in Skyrim as his Dragonguard. The route is a sketch.'],
      event: 'reman-repels-akaviri',
      marks: [
        place(PALE_PASS, ['蒼白小徑', 'Pale Pass'], 's'),
        person('reman', [1530, 650], 'e', { d: 0.3 }),
        route([[1430, 600], [1340, 520], [1160, 440]], 'gold', { d: 0.8 }),
        place(SKY_HAVEN, ['神龍衛的據點', 'An outpost of the Dragonguard'], 'n', { d: 1.2 }),
      ],
    },
  },
  signs: {
    0: {
      view: SKYRIM,
      when: ['第一紀元 2818 年', '1E 2818'],
      title: ['奧杜因之牆', 'Alduin’s Wall'],
      text: ['屠龍武士在天佑神殿，把過去與未來刻在同一面牆上。', 'In Sky Haven Temple the dragon hunters had past and future carved on the same wall.'],
      marks: [
        { t: 'pulse', at: SKY_HAVEN, r: 50, tone: 'gold' },
        place(SKY_HAVEN, ['天佑神殿', 'Sky Haven Temple'], 's'),
      ],
    },
    1: {
      view: TAMRIEL,
      when: ['第三紀元 389–399 年', '3E 389–399'],
      title: ['第一道徵兆：亂政', 'The first sign: Misrule'],
      text: ['假皇帝在帝都坐了十年王座。一名囚犯走遍八省，找齊八段混沌之杖，才救出了尤利爾七世。', 'For ten years an impostor sat on the throne. A prisoner crossed eight provinces to recover the pieces of the Staff of Chaos and free Uriel VII.'],
      event: 'imperial-simulacrum',
      marks: staffFragments,
    },
    2: {
      view: TAMRIEL,
      when: ['第三紀元約 417 年', 'Around 3E 417'],
      title: ['第二道徵兆：黃銅之塔', 'The second sign: The Brass Tower'],
      text: ['黃銅巨人甦醒，西方七股勢力同時號令它，彼此矛盾的結局同時成真。', 'The brass giant woke. Seven powers in the west commanded it at once, and conflicting outcomes all came to pass.'],
      event: 'warp-in-the-west',
      marks: [
        { t: 'haze', at: [650, 620], r: 170, d: 0.6 },
        note([700, 700], ['西方扭曲', 'Warp in the West'], { d: 0.8 }),
      ],
    },
    3: {
      view: [1700, 200, 2560, 900],
      when: ['第三紀元 427 年–第四紀元 5 年', '3E 427 – 4E 5'],
      title: ['第三道徵兆', 'The third sign'],
      text: ['活神失去神力，懸空的巨岩墜落，紅山隨之爆發。', 'The living gods lost their divinity. The rock in the sky fell, and Red Mountain erupted.'],
      event: 'red-year',
      marks: [
        { t: 'rock', at: VIVEC_CITY, falls: true },
        { t: 'haze', at: RED, r: 200, hot: true, d: 1.4 },
        place(VIVEC_CITY, ['維威克城', 'Vivec City'], 's'),
        place([2108, 425], ['紅山', 'Red Mountain'], 'n', { d: 1.2 }),
      ],
    },
    4: {
      view: TAMRIEL,
      when: ['第三紀元 433 年–第四紀元 174 年', '3E 433 – 4E 174'],
      title: ['第四道徵兆', 'The fourth sign'],
      text: ['皇帝遇刺，王朝斷絕。一百七十四年後，白金塔也遭到洗劫。', 'The Emperor was murdered and his dynasty died out. A hundred and seventy-four years later the White-Gold Tower was looted.'],
      event: 'great-war',
      marks: [
        { t: 'haze', at: CITY, r: 100, hot: true },
        place(CITY, ['白塔：白金塔', 'White Tower: White-Gold'], 's'),
      ],
    },
    5: {
      view: SKYRIM,
      when: ['第四紀元 174 年以後', 'After 4E 174'],
      title: ['只差最後一道', 'One sign left'],
      text: ['牆上刻著世界之喉裂成兩半，兩邊的人正在廝殺。', 'On the wall the Throat of the World is split in two, and people on both sides are killing each other.'],
      marks: [
        { t: 'pulse', at: THROAT, r: 90, tone: 'blue' },
        place(THROAT, ['雪塔：世界之喉', 'Tower of snow: Throat of the World'], 's'),
        place(SKY_HAVEN, ['奧杜因之牆', 'Alduin’s Wall'], 's', { d: 0.5 }),
      ],
    },
  },
  kingless: {
    0: {
      view: [900, 0, 2060, 1160],
      when: ['第四紀元 175 年', '4E 175'],
      title: ['南下打仗的諾德人', 'The Nords who went south'],
      text: ['許多諾德人替皇帝奪回帝都，戰後卻得知塔洛斯信仰遭到禁止。', 'Many Nords helped the Emperor retake his capital, and then learned that the worship of Talos was forbidden.'],
      event: 'white-gold-concordat',
      marks: [
        army([[1440, 520], [1470, 680], [1555, 860]], 'blue'),
        { t: 'pulse', at: CITY, r: 60, tone: 'red', d: 0.8 },
        place(CITY, ['帝都', 'Imperial City'], 's'),
        land([1420, 330], ['天際', 'Skyrim']),
      ],
    },
    1: {
      view: SKYRIM,
      when: ['第四紀元 176 年以後', 'After 4E 176'],
      title: ['東部的領主', 'The Jarl in the east'],
      text: ['梭默的執法官在天際搜捕塔洛斯信徒。烏弗瑞克要天際脫離帝國。', 'Thalmor Justiciars hunted the followers of Talos in Skyrim. Ulfric wanted the country to leave the Empire.'],
      marks: [
        person('ulfric-stormcloak', [1610, 420], 's'),
        place(WINDHELM, windhelm, 'n'),
        place(SOLITUDE, solitude, 's', { d: 0.4 }),
      ],
    },
    3: {
      view: SKYRIM,
      when: ['第四紀元 201 年初', 'Early 4E 201'],
      title: ['國王之死', 'The death of the King'],
      text: ['烏弗瑞克到獨孤城挑戰托依格，以龍吼擊敗他。', 'Ulfric went to Solitude, challenged Torygg and defeated him with the Voice.'],
      event: 'death-of-torygg',
      marks: [
        route([[1650, 340], [1467, 330], [1290, 230]], 'blue'),
        { t: 'cross', at: SOLITUDE, d: 0.8 },
        place(SOLITUDE, solitude, 's'),
        place(WINDHELM, windhelm, 'e'),
      ],
    },
    4: {
      view: SKYRIM,
      when: ['第四紀元 201 年', '4E 201'],
      title: ['分裂的天際', 'Skyrim divided'],
      text: ['東部支持風暴斗篷，西部支持帝國，白漫城保持中立。', 'The east stood with the Stormcloaks and the west with the Empire. Whiterun stayed out of it.'],
      marks: [
        { t: 'haze', at: [1690, 400], r: 190 },
        note([1720, 520], ['風暴斗篷', 'Stormcloaks']),
        note([1130, 330], ['帝國', 'Empire']),
        place(SOLITUDE, solitude, 'e'),
        place(WINDHELM, windhelm, 'n'),
        place(WHITERUN, whiterun, 's', { d: 0.4 }),
      ],
    },
  },
  helgen: {
    0: {
      view: SUMMIT,
      when: ['第四紀元 201 年末種月 17 日', '17 Last Seed, 4E 201'],
      title: ['海爾根的刑場', 'The execution at Helgen'],
      text: ['圖留斯抓到烏弗瑞克，要在南方小鎮將他斬首。', 'Tullius had caught Ulfric and was going to have him beheaded in a small town in the south.'],
      marks: [
        place(HELGEN, helgen, 's'),
        person('ulfric-stormcloak', [1500, 540], 'e', { d: 0.3 }),
      ],
    },
    1: {
      view: SUMMIT,
      when: ['第四紀元 201 年末種月 17 日', '17 Last Seed, 4E 201'],
      title: ['黑龍降臨', 'The black dragon'],
      text: ['奧杜因從山頂的時間裂縫裡出來，把海爾根燒成廢墟。', 'Alduin came out of the wound in time on the summit and burned Helgen to the ground.'],
      event: 'return-of-alduin',
      marks: [
        army([[1510, 440], [1490, 510], [1425, 565]], 'gold'),
        { t: 'haze', at: HELGEN, r: 60, hot: true, d: 0.7 },
        place(HELGEN, helgen, 's'),
        place(THROAT, throat, 'n'),
        person('alduin', [1620, 500], 'e', { d: 0.3 }),
      ],
    },
    2: {
      view: SKYRIM,
      when: ['第四紀元 201 年末種月', 'Last Seed, 4E 201'],
      title: ['吃亡魂的龍', 'The eater of souls'],
      text: ['烏弗瑞克逃脫，內戰繼續。戰死者的靈魂成了奧杜因的食物。', 'Ulfric escaped and the war went on. The souls of the fallen fed Alduin.'],
      marks: [
        { t: 'inset', who: 'alduin', name: alduin, where: sovngarde },
        route([[1430, 560], [1560, 470], [1650, 350]], 'blue'),
        person('ulfric-stormcloak', [1560, 330], 'w', { d: 0.6 }),
        place(WINDHELM, windhelm, 'e'),
        place(HELGEN, helgen, 's'),
      ],
    },
  },
  mounds: {
    0: {
      view: SKYRIM,
      when: ['第四紀元 201 年', '4E 201'],
      title: ['喚醒死去的龍', 'Waking the dead'],
      text: ['奧杜因飛過一座座墳塚，讓死龍復生。位置只是示意。', 'Alduin flew from mound to mound and brought the dead dragons back to life. The places are a sketch.'],
      marks: [
        { t: 'haze', at: [1310, 390], r: 30, hot: true },
        { t: 'pulse', at: [1310, 390], r: 40, tone: 'ash' },
        { t: 'haze', at: [1467, 481], r: 30, hot: true, d: 0.3 },
        { t: 'pulse', at: [1467, 481], r: 40, tone: 'ash', d: 0.3 },
        { t: 'haze', at: [1700, 420], r: 30, hot: true, d: 0.6 },
        { t: 'pulse', at: [1700, 420], r: 40, tone: 'ash', d: 0.6 },
        { t: 'haze', at: [1520, 600], r: 30, hot: true, d: 0.9 },
        { t: 'pulse', at: [1520, 600], r: 40, tone: 'ash', d: 0.9 },
        { t: 'haze', at: [1130, 330], r: 30, hot: true, d: 1.2 },
        { t: 'pulse', at: [1130, 330], r: 40, tone: 'ash', d: 1.2 },
        person('alduin', [1600, 420], 'n'),
      ],
    },
    1: {
      view: SUMMIT,
      when: ['第四紀元 201 年', '4E 201'],
      title: ['第一個龍魂', 'The first soul'],
      text: ['白漫城外的一條龍死後，靈魂流進了一名陌生人體內。', 'When a dragon died outside Whiterun its soul passed into a stranger.'],
      marks: [
        { t: 'pulse', at: WHITERUN, r: 60, tone: 'gold' },
        person('last-dragonborn', [1350, 480], 's'),
        place(WHITERUN, whiterun, 'n'),
        place(THROAT, throat, 'e', { d: 0.4 }),
      ],
    },
    2: {
      view: SKYRIM,
      when: ['第四紀元 201 年', '4E 201'],
      title: ['山上的召喚', 'The call from the mountain'],
      text: ['灰鬍子的呼喊像雷聲滾過天際。龍裔上山，學習龍吼。', 'The call of the Greybeards rolled over Skyrim like thunder. The Dragonborn climbed the mountain to learn the Voice.'],
      marks: [
        { t: 'pulse', at: THROAT, r: 160, tone: 'gold' },
        { t: 'pulse', at: THROAT, r: 80, tone: 'gold', d: 0.4 },
        place(THROAT, ['灰鬍子的高吼修道院', 'High Hrothgar of the Greybeards'], 's'),
        person('last-dragonborn', [1390, 480], 's', { d: 0.6 }),
      ],
    },
  },
  wall: {
    0: {
      view: SUMMIT,
      when: ['第四紀元 201 年', '4E 201'],
      title: ['旅店裡的刀鋒衛士', 'A Blade behind the bar'],
      text: ['戴爾菲娜在河木鎮開旅店，躲避梭默，也在尋找龍裔。', 'Delphine kept an inn in Riverwood, in hiding from the Thalmor and in search of the Dragonborn.'],
      marks: [
        { t: 'pulse', at: RIVERWOOD, r: 40, tone: 'blue' },
        place(RIVERWOOD, ['河木鎮', 'Riverwood'], 's'),
        place(WHITERUN, whiterun, 'n'),
      ],
    },
    1: {
      view: SKYRIM,
      when: ['第四紀元 201 年', '4E 201'],
      title: ['宴會與下水道', 'A party and a sewer'],
      text: ['龍裔潛入梭默大使館，再趕往裂谷城，搶先找到老史官艾思本。', 'The Dragonborn stole into the Thalmor embassy, and then found the old chronicler Esbern in Riften before they did.'],
      marks: [
        place(EMBASSY, ['梭默大使館', 'Thalmor Embassy'], 'n'),
        { t: 'pulse', at: EMBASSY, r: 34, tone: 'grey' },
        route([[1212, 182], [1310, 330], [1420, 440], [1560, 560], [1725, 575]], 'gold', { d: 0.5 }),
        place(RIFTEN, ['裂谷城', 'Riften'], 'n', { d: 1 }),
      ],
    },
    2: {
      view: SKYRIM,
      when: ['第四紀元 201 年', '4E 201'],
      title: ['龍裔的血', 'The blood of a Dragonborn'],
      text: ['封印認出龍裔的血。奧杜因之牆說，古代的英雄用一道吼聲對付他。', 'The seal knew the blood of a Dragonborn. Alduin’s Wall says that the heroes of old used a shout against him.'],
      marks: [
        { t: 'pulse', at: SKY_HAVEN, r: 60, tone: 'gold' },
        place(SKY_HAVEN, ['天佑神殿', 'Sky Haven Temple'], 's'),
        person('last-dragonborn', [1240, 380], 'n', { d: 0.4 }),
      ],
    },
  },
  brother: {
    0: {
      view: SUMMIT,
      when: ['第四紀元 201 年', '4E 201'],
      title: ['灰鬍子的顧慮', 'What the Greybeards feared'],
      text: ['艾恩蓋爾不願談論那道吼聲，但讓龍裔上山去問他們的導師。', 'Arngeir did not want to speak of that shout, but he let the Dragonborn go up to their master.'],
      marks: [
        place(THROAT, hrothgar, 's'),
        person('last-dragonborn', [1420, 470], 's', { d: 0.3 }),
      ],
    },
    1: {
      view: [1330, 290, 1710, 560],
      when: ['第四紀元 201 年', '4E 201'],
      title: ['山頂的老龍', 'The old dragon'],
      text: ['帕圖納克斯在時間的裂縫旁守了幾千年。', 'Paarthurnax had kept watch beside the wound in time for thousands of years.'],
      marks: [
        { t: 'pulse', at: THROAT, r: 60, tone: 'gold' },
        { t: 'haze', at: THROAT, r: 40 },
        place(THROAT, throat, 's'),
      ],
    },
  },
  scroll: {
    0: {
      view: NORTH,
      when: ['第四紀元 201 年', '4E 201'],
      title: ['去問法師', 'Ask the mages'],
      text: ['線索從冬堡學院開始，指向一個在冰上獨居的學者。', 'The trail began at the College of Winterhold and led to a scholar who lived alone in the ice.'],
      marks: [
        route([[1540, 400], [1600, 300], [1645, 205]], 'gold'),
        place(THROAT, throat, 's'),
        place(WINTERHOLD, winterhold, 'e', { d: 0.6 }),
      ],
    },
    1: {
      view: NORTH,
      when: ['第四紀元 201 年', '4E 201'],
      title: ['冰洞裡的學者', 'The scholar in the ice'],
      text: ['賽普汀默斯知道卷軸在哪裡：鍛莫人的城市底下。位置只是示意。', 'Septimus knew where the scroll was: beneath the cities of the Dwemer. The place is a sketch.'],
      marks: [
        { t: 'pulse', at: ICE_CAVE, r: 30, tone: 'blue', sea: true },
        place(ICE_CAVE, ['賽普汀默斯的冰洞', 'Septimus’s ice cave'], 'e', { sea: true }),
        place(WINTERHOLD, winterhold, 'e'),
      ],
    },
    2: {
      view: NORTH,
      when: ['第四紀元 201 年', '4E 201'],
      title: ['往地底去', 'Into the deep'],
      text: ['入口在冬堡西南方的冰川，下面是巨大的地底世界黑境。', 'The way in lies in the glaciers southwest of Winterhold. Below them is the vast cavern of Blackreach.'],
      marks: [
        { t: 'haze', at: [1540, 280], r: 110 },
        note([1500, 340], ['黑境（地底）', 'Blackreach, underground'], { d: 0.5 }),
        place(ALFTAND, ['鍛莫廢墟', 'Dwemer ruin'], 'e'),
        place(WINTERHOLD, winterhold, 'e'),
      ],
    },
    3: {
      view: NORTH,
      when: ['第四紀元 201 年', '4E 201'],
      title: ['姆扎克之塔', 'The Tower of Mzark'],
      text: ['龍裔轉動機關的鏡片，取得封存在裡面的上古卷軸。', 'The Dragonborn turned the lenses of the machine and took out the Elder Scroll sealed inside.'],
      marks: [
        { t: 'haze', at: [1540, 280], r: 110 },
        { t: 'pulse', at: MZARK, r: 46, tone: 'gold', d: 0.4 },
        place(MZARK, ['姆扎克之塔（地底）', 'Tower of Mzark, underground'], 'w', { d: 0.4 }),
        person('last-dragonborn', [1600, 350], 's', { d: 0.6 }),
      ],
    },
  },
  vision: {
    0: {
      view: [1330, 290, 1710, 560],
      when: ['第四紀元 201 年', '4E 201'],
      title: ['展開卷軸', 'The scroll is opened'],
      text: ['在時間的裂縫旁，龍裔看見幾千年前的同一座山頂。', 'Beside the wound in time the Dragonborn saw the same summit thousands of years earlier.'],
      marks: [
        { t: 'pulse', at: THROAT, r: 80, tone: 'gold' },
        place(THROAT, throat, 's'),
        person('last-dragonborn', [1430, 470], 's'),
      ],
    },
    2: {
      view: [1330, 290, 1710, 560],
      when: ['神話紀元晚期', 'Late Merethic Era'],
      title: ['那一天的真相', 'What happened that day'],
      text: ['葛姆雷絲戰死。費迪爾用上古卷軸，把奧杜因逐出時代。', 'Gormlaith fell. With the Elder Scroll Felldir banished Alduin from their age.'],
      event: 'dragon-war',
      marks: [
        { t: 'haze', at: THROAT, r: 70, hot: true },
        place(THROAT, throat, 's'),
        note([1410, 440], ['葛姆雷絲', 'Gormlaith']),
        note([1440, 350], ['獨眼哈孔', 'Hakon One-Eye'], { d: 0.2 }),
        note([1545, 350], ['老費迪爾', 'Felldir the Old'], { d: 0.4 }),
        person('alduin', [1630, 420], 's', { d: 0.8, lost: true }),
      ],
    },
    4: {
      view: SUMMIT,
      when: ['第四紀元 201 年', '4E 201'],
      title: ['山頂再戰', 'The summit once more'],
      text: ['龍裔以龍魂撕裂擊敗奧杜因，但在凡間沒有人殺得了他。他逃走了。', 'With Dragonrend the Dragonborn beat Alduin, but in this world no one could kill him. He fled.'],
      marks: [
        { t: 'pulse', at: THROAT, r: 80, tone: 'gold' },
        place(THROAT, throat, 'n'),
        person('last-dragonborn', [1407, 500], 's'),
        person('alduin', [1700, 480], 's', { d: 0.3 }),
      ],
    },
  },
  council: {
    0: {
      view: SKYRIM,
      when: ['第四紀元 201 年', '4E 201'],
      title: ['夾在兩軍之間', 'Between two armies'],
      text: ['白漫城的城堡能困住一條龍，但領主要戰爭先停下來。', 'The castle of Whiterun could hold a dragon, but first the Jarl wanted the war to stop.'],
      marks: [
        { t: 'pulse', at: WHITERUN, r: 50, tone: 'red' },
        place(WHITERUN, ['白漫城的龍臨堡', 'Dragonsreach in Whiterun'], 's'),
        note([1690, 400], ['風暴斗篷', 'Stormcloaks'], { d: 0.4 }),
        note([1130, 330], ['帝國', 'Empire'], { d: 0.4 }),
      ],
    },
    1: {
      view: SKYRIM,
      when: ['第四紀元 201 年', '4E 201'],
      title: ['灰鬍子的邀請', 'The Greybeards’ invitation'],
      text: ['圖留斯從獨孤城來，烏弗瑞克從風舵城來，在世界之喉的山腰會面。', 'Tullius came from Solitude and Ulfric from Windhelm, to meet on the slopes of the Throat of the World.'],
      marks: [
        route([[1275, 225], [1380, 340], [1495, 412]], 'red'),
        route([[1660, 345], [1600, 390], [1548, 412]], 'blue', { d: 0.4 }),
        place(THROAT, hrothgar, 's', { d: 0.8 }),
        note([1290, 300], ['圖留斯', 'Tullius']),
        person('ulfric-stormcloak', [1660, 440], 's', { d: 0.4 }),
        place(SOLITUDE, solitude, 'n'),
        place(WINDHELM, windhelm, 'n'),
      ],
    },
    5: {
      view: SUMMIT,
      when: ['第四紀元 201 年', '4E 201'],
      title: ['暫時停戰', 'A truce'],
      text: ['雙方同意停戰，直到奧杜因被打敗為止。', 'Both sides agreed to a truce until Alduin was defeated.'],
      marks: [
        { t: 'pulse', at: THROAT, r: 70, tone: 'gold' },
        place(THROAT, hrothgar, 'n'),
        note([1400, 480], ['圖留斯', 'Tullius']),
        person('last-dragonborn', [1520, 510], 's', { d: 0.3 }),
        person('ulfric-stormcloak', [1640, 480], 's'),
      ],
    },
  },
  trap: {
    0: {
      view: SKYRIM,
      when: ['第四紀元 201 年', '4E 201'],
      title: ['名字就是戰帖', 'A name is a challenge'],
      text: ['艾思本查出一條龍的名字。只要喊出來，牠就會應戰。', 'Esbern had found the name of a dragon. Whoever shouts it challenges the dragon, and it will come.'],
      marks: [
        place(SKY_HAVEN, ['天佑神殿', 'Sky Haven Temple'], 's'),
        place(WHITERUN, whiterun, 's', { d: 0.4 }),
      ],
    },
    1: {
      view: SUMMIT,
      when: ['第四紀元 201 年', '4E 201'],
      title: ['捕龍', 'Catching a dragon'],
      text: ['龍裔喊出傲達威英的名字。紅龍應戰而來，被木軛扣住。', 'The Dragonborn shouted Odahviing’s name. The red dragon came to the challenge, and the yoke closed on him.'],
      marks: [
        { t: 'pulse', at: WHITERUN, r: 60, tone: 'red' },
        place(WHITERUN, ['龍臨堡', 'Dragonsreach'], 'n'),
        note([1530, 470], ['傲達威英', 'Odahviing'], { d: 0.4 }),
        person('last-dragonborn', [1330, 480], 's'),
      ],
    },
    3: {
      view: SKYRIM,
      when: ['第四紀元 201 年', '4E 201'],
      title: ['飛往東方', 'Flight to the east'],
      text: ['傲達威英重獲自由，載龍裔飛往只有龍能到達的斯庫達芬。', 'Set free, Odahviing carried the Dragonborn to Skuldafn, which only dragons can reach.'],
      marks: [
        route([[1440, 430], [1600, 420], [1740, 444]], 'gold'),
        place(WHITERUN, whiterun, 'n'),
        note([1590, 350], ['傲達威英', 'Odahviing'], { d: 0.3 }),
        place(SKULDAFN, skuldafn, 's', { d: 0.6 }),
      ],
    },
  },
  sovngarde: {
    0: {
      view: [1480, 260, 2040, 660],
      when: ['第四紀元 201 年', '4E 201'],
      title: ['通往亡者國度的門', 'The gate to the dead'],
      text: ['斯庫達芬的龍祭司守著大門。龍裔擊敗他，進入沉睡淨土。', 'A dragon priest guarded the gate at Skuldafn. The Dragonborn defeated him and entered Sovngarde.'],
      marks: [
        { t: 'pulse', at: SKULDAFN, r: 45, tone: 'ash' },
        place(SKULDAFN, ['斯庫達芬神殿，通往沉睡淨土', 'Skuldafn, the way to Sovngarde'], 's'),
        person('last-dragonborn', [1690, 400], 'w', { d: 0.4 }),
      ],
    },
    1: {
      view: SKYRIM,
      when: ['第四紀元 201 年', '4E 201'],
      title: ['吞食亡魂', 'Feeding on the dead'],
      text: ['沉睡淨土籠罩在霧裡，兩軍的亡魂都成了獵物。', 'Sovngarde lay under a mist, and the dead of both armies were prey.'],
      marks: [
        { t: 'inset', who: 'alduin', name: alduin, where: sovngarde },
        { t: 'pulse', at: SKULDAFN, r: 45, tone: 'ash' },
        place(SKULDAFN, skuldafn, 's'),
      ],
    },
    3: {
      view: SKYRIM,
      when: ['第四紀元 201 年', '4E 201'],
      title: ['奧杜因落敗', 'The end of Alduin'],
      text: ['龍裔與三位英雄三度吼散濃霧，擊敗了世界吞噬者。', 'Three times the Dragonborn and the three heroes shouted the mist away, and then they defeated the World-Eater.'],
      event: 'last-dragonborn-defeats-alduin',
      marks: [
        { t: 'inset', who: 'alduin', name: alduin, where: sovngarde, lost: true },
        { t: 'pulse', at: SKULDAFN, r: 60, tone: 'gold' },
        place(SKULDAFN, skuldafn, 's'),
      ],
    },
  },
  after: {
    0: {
      view: SKYRIM,
      when: ['第四紀元 201 年', '4E 201'],
      title: ['群龍無主', 'Dragons without a lord'],
      text: ['群龍宣告奧杜因落敗後陸續飛走。帕圖納克斯如果還活著，便打算教牠們約束自己。', 'The dragons proclaimed Alduin’s defeat and flew off one by one. If he was still alive, Paarthurnax wanted to teach them to rule themselves.'],
      marks: [
        { t: 'pulse', at: THROAT, r: 90, tone: 'gold' },
        place(THROAT, throat, 's'),
      ],
    },
    1: {
      view: SKYRIM,
      when: ['第四紀元 201 年', '4E 201'],
      title: ['沒有結局的戰爭', 'A war without an ending'],
      text: ['白漫城選了帝國，風暴斗篷隨即攻城。內戰最後怎麼結束，沒有記載。', 'Whiterun chose the Empire, and the Stormcloaks attacked it. How the civil war ended is not recorded.'],
      marks: [
        army([[1650, 350], [1560, 350], [1450, 400]], 'blue'),
        { t: 'pulse', at: WHITERUN, r: 50, tone: 'red', d: 0.6 },
        place(WHITERUN, whiterun, 's'),
        place(WINDHELM, windhelm, 'e'),
        place(SOLITUDE, solitude, 's', { d: 0.4 }),
      ],
    },
  },
  solstheim: {
    0: {
      view: ISLAND,
      when: ['第四紀元 201 年', '4E 201'],
      title: ['夢遊的工人', 'Builders in their sleep'],
      text: ['龍裔循著襲擊者的線索渡海。島上的人在睡夢中重建一座燒毀的神殿。', 'The Dragonborn followed the attackers’ trail across the sea. People on the island were rebuilding a burned temple in their sleep.'],
      event: 'miraak-returns',
      marks: [
        route([[1690, 318], [1810, 220], [1880, 222]], 'gold', { sea: true }),
        place(WINDHELM, windhelm, 's'),
        { t: 'pulse', at: TEMPLE, r: 60, tone: 'ash', d: 0.6 },
        place(TEMPLE, ['密拉克的神殿', 'Temple of Miraak'], 's', { d: 0.6 }),
      ],
    },
    1: {
      view: ISLAND,
      when: ['第四紀元 201 年', '4E 201'],
      title: ['書庫裡的祭司', 'The priest in the library'],
      text: ['密拉克困在晦明識界數千年，如今能把力量伸進人間。', 'Miraak had been held in Apocrypha for thousands of years. Now his power reached into the world.'],
      marks: [
        { t: 'haze', at: TEMPLE, r: 110 },
        place(SOLSTHEIM, solstheim, 's'),
        note([2090, 120], ['密拉克在晦明識界，凡間地圖上找不到', 'Miraak in Apocrypha, on no mortal map'], { d: 0.4, sea: true }),
      ],
    },
    2: {
      view: [1700, 90, 2160, 400],
      when: ['第四紀元 201 年', '4E 201'],
      title: ['最後一個字的代價', 'The price of the last word'],
      text: ['斯卡爾人的薩滿交出祕密，也失去性命。龍裔學會了密拉克的吼聲。', 'The shaman of the Skaal gave up the secrets and lost his life. The Dragonborn learned Miraak’s shout.'],
      marks: [
        { t: 'pulse', at: SKAAL, r: 34, tone: 'blue' },
        place(SKAAL, ['斯卡爾人的村子', 'Skaal village'], 'e'),
        person('last-dragonborn', [1880, 200], 'w', { d: 0.4 }),
      ],
    },
    3: {
      view: ISLAND,
      when: ['第四紀元 201 年', '4E 201'],
      title: ['兩個龍裔的對決', 'Dragonborn against Dragonborn'],
      text: ['龍裔騎著薩羅塔飛上高塔。密拉克落敗，死在自己的主人手裡。', 'The Dragonborn flew to the tower on Sahrotaar’s back. Miraak lost, and died at the hand of his own master.'],
      event: 'miraak-returns',
      marks: [
        { t: 'inset', who: 'last-dragonborn', name: dragonborn, where: ['晦明識界，凡間地圖上找不到', 'Apocrypha, on no mortal map'] },
        { t: 'pulse', at: TEMPLE, r: 70, tone: 'gold', d: 0.6 },
        place(SOLSTHEIM, solstheim, 's'),
      ],
    },
  },
};

export default story satisfies StoryMap;
