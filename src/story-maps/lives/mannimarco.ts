import { army, land, note, person, place, route, type Both, type Point, type StoryMap } from '../../lib/story-marks';

const CITY: Point = [1580, 914];
const CHORROL: Point = [1304, 814];
const SANCRE_TOR: Point = [1400, 760];
const BRUMA: Point = [1502, 674];
const ECHO: Point = [1445, 655];

const TAMRIEL = [180, 90, 2700, 1800] as const;
const HEARTLAND = [1160, 640, 2000, 1200] as const;
const CYRODIIL = [960, 580, 2120, 1340] as const;
const ILIAC = [300, 280, 1180, 880] as const;

const REGENCY: Both = ['第二紀元 578–580 年', '2E 578–580'];
const Y582: Both = ['第二紀元 582 年', '2E 582'];
const Y433: Both = ['第三紀元 433 年', '3E 433'];
const LATER: Both = ['來到大陸之後', 'On the mainland'];
const imperialCity = place(CITY, ['帝都', 'Imperial City'], 's');
const him = (at: Point = [1580, 860], d = 0, lost = false) => person('mannimarco', at, 'n', { d, lost });
const away = (where: Both, d = 0, lost = false) => ({ t: 'inset', who: 'mannimarco', name: ['曼尼馬克', 'Mannimarco'], where, d, ...(lost && { lost }) }) as const;
const artaeum: Both = ['阿塔尤姆島，賽伊克教團所在', 'Artaeum, isle of the Psijic Order'];
const coldharbour: Both = ['冷港，莫拉格·巴爾的國度', 'Coldharbour, realm of Molag Bal'];

const story: StoryMap = {
  opening: {
    0: {
      view: TAMRIEL,
      when: ['月光灑落的夜裡', 'On moonlit nights'],
      title: ['向一顆月亮祈求', 'Prayers to a moon'],
      text: ['死靈法師說，天上有一顆月亮是蛆蟲之神的神體，而祂曾經是凡人。', 'Necromancers say that one of the moons is the body of the God of Worms, and that he was once a mortal.'],
      marks: [away(['天上的一顆月亮', 'A moon in the sky'])],
    },
    1: {
      view: [180, 1060, 1500, 1880],
      when: ['第二紀元初年', 'Early Second Era'],
      title: ['島上的學生', 'A student on the isle'],
      text: ['法師公會還沒有出現。曼尼馬克在阿塔尤姆島上跟著賽伊克教團求學。', 'There was no Mages Guild yet. Mannimarco studied with the Psijic Order on the isle of Artaeum.'],
      marks: [land([540, 1420], ['夏暮島', 'Summerset Isles']), away(artaeum, 0.4)],
    },
  },
  artaeum: {
    0: {
      view: [180, 1060, 1500, 1880],
      when: ['第二紀元 230 年前後', 'Around 2E 230'],
      title: ['兩個同窗', 'Two students'],
      text: ['曼尼馬克暗中鑽研死靈術，被同窗瓦努斯·加列昂撞見。', 'Mannimarco secretly studied necromancy, and his fellow student Vanus Galerion caught him at it.'],
      marks: [land([540, 1420], ['夏暮島', 'Summerset Isles']), away(artaeum)],
    },
    1: {
      view: [180, 960, 1900, 1880],
      when: ['第二紀元 230 年前後', 'Around 2E 230'],
      title: ['放逐到大陸', 'Banished to the mainland'],
      text: ['儀式長剝去他的長袍，把他放逐到大陸。加列昂不久也離島，創立法師公會。', 'The Ritemaster stripped him of his robes and banished him to the mainland. Galerion soon left too, and founded the Mages Guild.'],
      event: 'founding-of-mages-guild',
      marks: [route(['inset', [700, 1300], [980, 1330]], 'red', { d: 0.5 }), away(artaeum), land([1300, 1300], ['大陸', 'The mainland']), land([540, 1420], ['夏暮島', 'Summerset Isles'])],
    },
  },
  worm: {
    0: {
      view: TAMRIEL,
      when: LATER,
      title: ['收集禁忌的文字', 'Forbidden writings'],
      text: ['各地的死靈法師替他帶來受詛咒的器物。他愈來愈強大，身體卻漸漸成了屍骸。', 'Necromancers from all over brought him cursed things. He grew stronger while his body slowly became a corpse.'],
      marks: [
        him([1400, 860]),
        route([[1000, 480], [1150, 640], [1350, 830]], 'grey', { d: 0.4 }),
        route([[1140, 1350], [1230, 1150], [1370, 920]], 'grey', { d: 0.6 }),
        route([[2060, 1360], [1800, 1120], [1460, 900]], 'grey', { d: 0.8 }),
      ],
    },
    1: {
      view: TAMRIEL,
      when: LATER,
      title: ['蛆蟲之王', 'King of Worms'],
      text: ['叛離的法師、女巫與邊峪人組成黑蟲教，藏身地下，只聽命於他。', 'Renegade mages, witches and Reachmen made up the Worm Cult. It stayed underground and obeyed him alone.'],
      marks: [him([1400, 860]), land([1060, 410], ['邊峪領', 'The Reach']), { t: 'pulse', at: [1400, 860], r: 260, tone: 'ash', d: 0.4 }],
    },
    2: {
      view: TAMRIEL,
      when: LATER,
      title: ['公會的追剿', 'The guild hunts the cult'],
      text: ['加列昂花了許多年拔除教團的據點，還提醒公會提防靈魂困縛。', 'Galerion spent years rooting out the cult’s hiding places, and warned the guild about the trapping of souls.'],
      marks: [
        him([1400, 860]),
        { t: 'cross', at: [1080, 620], d: 0.3 },
        { t: 'cross', at: [1240, 1340], d: 0.5 },
        { t: 'cross', at: [1760, 1080], d: 0.7 },
        note([1060, 1000], ['示意：各地的據點', 'A sketch: hiding places across the land'], { d: 0.8 }),
      ],
    },
  },
  throne: {
    0: {
      view: HEARTLAND,
      when: ['第二紀元 576 年', '2E 576'],
      title: ['替叛軍出謀劃策', 'Adviser to a rebel'],
      text: ['科洛爾公爵瓦倫起兵反抗末代長屋皇帝，替他出謀劃策的就是曼尼馬克。', 'Duke Varen of Chorrol rose against the last of the Longhouse Emperors, and Mannimarco was his adviser.'],
      marks: [place(CHORROL, ['科洛爾', 'Chorrol'], 'w'), him([1345, 745]), army([[1340, 830], [1440, 870], [1545, 905]], 'red', { d: 0.4 }), imperialCity],
    },
    1: {
      view: HEARTLAND,
      when: ['第二紀元 577 年', '2E 577'],
      title: ['新皇帝的首席顧問', 'The new emperor’s first adviser'],
      text: ['瓦倫自立為帝。曼尼馬克勸他找回帝王護符，舉行一場改過的加冕儀式。', 'Varen made himself emperor. Mannimarco urged him to find the Amulet of Kings and hold an altered coronation.'],
      marks: [imperialCity, him(), note([1700, 860], ['皇帝瓦倫', 'Emperor Varen'], { d: 0.4 })],
    },
    2: {
      view: CYRODIIL,
      when: ['第二紀元 578 年', '2E 578'],
      title: ['撕開屏障', 'The barrier torn'],
      text: ['儀式在帝都舉行。他事先寫進去的符文，撕開了世界與湮滅之間的屏障。', 'The rite was held in the Imperial City. The runes he had written into it tore the barrier between the world and Oblivion.'],
      event: 'soulburst',
      marks: [{ t: 'pulse', at: CITY, r: 200, tone: 'ash', d: 0.3 }, { t: 'pulse', at: CITY, r: 110, tone: 'red' }, imperialCity, him()],
    },
  },
  regency: {
    0: {
      view: HEARTLAND,
      when: REGENCY,
      title: ['沒有皇帝的首都', 'A capital without an emperor'],
      text: ['瓦倫失蹤，賽·薩汗帶走護符。反對曼尼馬克的人被逮捕、處決。', 'Varen was missing and Sai Sahan had taken the Amulet. Those who opposed Mannimarco were arrested and executed.'],
      marks: [{ t: 'haze', at: CITY, r: 80 }, imperialCity, him(), note([1580, 1010], ['護符的下落不明', 'The Amulet, whereabouts unknown'], { d: 0.6 })],
    },
    1: {
      view: HEARTLAND,
      when: REGENCY,
      title: ['教團取代公會', 'The cult replaces the guild'],
      text: ['希利維亞·薩恩當上攝政皇后，實權在他手裡。黑蟲教佔據了帝都的奧術學院。', 'Clivia Tharn became empress regent while the power was his. The Worm Cult took over the Arcane University in the capital.'],
      marks: [imperialCity, him([1560, 780]), note([1690, 960], ['奧術學院：黑蟲教', 'Arcane University: the Worm Cult'], { d: 0.4 })],
    },
    2: {
      view: HEARTLAND,
      when: REGENCY,
      title: ['用完就丟的盟友', 'Allies while they were useful'],
      text: ['他把阿布努爾·薩恩關進冷港的城堡，又答應教希利維亞黑暗法術，讓父女反目。', 'He locked Abnur Tharn in his castle in Coldharbour and promised Clivia dark magic, setting daughter against father.'],
      marks: [imperialCity, route([[1592, 905], [1740, 830], 'inset'], 'grey', { d: 0.4 }), away(coldharbour, 0.6)],
    },
    3: {
      view: TAMRIEL,
      when: ['第二紀元 580 年', '2E 580'],
      title: ['三面旗幟', 'Three banners'],
      text: ['三個聯盟出兵賽洛迪爾，要推翻聽命於他的政府。', 'Three alliances marched on Cyrodiil to bring down the government he controlled.'],
      event: 'three-banners-war',
      marks: [
        army([[900, 560], [1120, 700], [1380, 820]], 'blue'),
        army([[1980, 620], [1850, 740], [1700, 850]], 'red', { d: 0.3 }),
        army([[1180, 1380], [1320, 1200], [1480, 1010]], 'gold', { d: 0.6 }),
        imperialCity,
        him([1580, 780]),
      ],
    },
  },
  betrayal: {
    0: {
      view: TAMRIEL,
      when: Y582,
      title: ['魔神的僕從', 'Servant of a Prince'],
      text: ['莫拉格·巴爾要把奈恩拖進冷港，曼尼馬克是他在凡間的頭號僕從。', 'Molag Bal was dragging Nirn into Coldharbour, and Mannimarco was his first servant among mortals.'],
      event: 'planemeld',
      marks: [
        { t: 'pulse', at: CITY, r: 160, tone: 'ash' },
        { t: 'pulse', at: [900, 640], r: 120, tone: 'ash', d: 0.3 },
        { t: 'pulse', at: [2150, 800], r: 120, tone: 'ash', d: 0.5 },
        { t: 'pulse', at: [1140, 1380], r: 120, tone: 'ash', d: 0.7 },
        imperialCity,
        him([1580, 780]),
      ],
    },
    1: {
      view: HEARTLAND,
      when: Y582,
      title: ['桑卡托', 'Sancre Tor'],
      text: ['他說出真正的打算：用帝王護符吸乾主人的力量，自己成神。他死在這裡。', 'Here he told his true aim, to drain his master’s power with the Amulet of Kings and become a god himself. Here he was killed.'],
      marks: [{ t: 'pulse', at: SANCRE_TOR, r: 60, tone: 'red' }, place(SANCRE_TOR, ['桑卡托', 'Sancre Tor'], 's'), him([1400, 730], 0.4, true), imperialCity],
    },
    2: {
      view: HEARTLAND,
      when: Y582,
      title: ['拖進冷港', 'Dragged to Coldharbour'],
      text: ['莫拉格·巴爾早就知道他要背叛，把他的靈魂鎖在石桌上受刑。', 'Molag Bal had known of the betrayal all along, and chained his soul to a stone table to be tortured.'],
      marks: [place(SANCRE_TOR, ['桑卡托', 'Sancre Tor'], 's'), route([[1420, 745], [1600, 720], 'inset'], 'grey', { d: 0.3 }), away(coldharbour, 0.6, true)],
    },
  },
  moon: {
    0: {
      view: ILIAC,
      when: ['第三紀元 417 年以前', 'Before 3E 417'],
      title: ['落錘山區的古墓', 'A barrow in Hammerfell'],
      text: ['他重獲自由，在落錘山區的一座古墓裡經營勢力，爭奪能號令巨像的圖騰。位置只是示意。', 'Free again, he gathered his strength in a barrow in the mountains of Hammerfell and joined the contest for the totem that commands Numidium. The place is a sketch.'],
      marks: [land([760, 760], ['落錘', 'Hammerfell']), him([900, 620]), note([620, 610], ['伊利亞克灣', 'Iliac Bay'], { sea: true })],
    },
    1: {
      view: ILIAC,
      when: ['第三紀元 417 年', '3E 417'],
      title: ['天上多了一顆月亮', 'A new moon in the sky'],
      text: ['西方扭曲之中，他得到了這股力量。後來天上出現一顆新的月亮，追隨者說那就是他。', 'In the Warp in the West he gained that power. Afterwards a new moon appeared, and his followers said that it was he.'],
      event: 'warp-in-the-west',
      marks: [{ t: 'pulse', at: [620, 610], r: 230, tone: 'gold' }, him([900, 620], 0, true), route([[930, 590], [1010, 500], 'inset'], 'gold', { d: 0.6 }), away(['天上的一顆新月亮', 'A new moon in the sky'], 0.9)],
    },
  },
  'echo-cave': {
    0: {
      view: HEARTLAND,
      when: Y433,
      title: ['對公會開戰', 'War on the guild'],
      text: ['首席法師漢尼拔·特拉汶禁絕死靈術，許多法師轉投黑蟲教。曼尼馬克要毀掉公會。', 'Arch-Mage Hannibal Traven banned necromancy, and many mages went over to the Worm Cult. Mannimarco meant to destroy the guild.'],
      marks: [imperialCity, note([1580, 1000], ['法師公會', 'The Mages Guild']), army([[1450, 690], [1490, 780], [1550, 870]], 'grey', { d: 0.4 }), him([1430, 720])],
    },
    1: {
      view: [1180, 560, 1880, 1000],
      when: Y433,
      title: ['回聲洞穴', 'Echo Cave'],
      text: ['特拉汶把自己的靈魂封進黑色靈魂石。新任首席法師帶著它走進洞穴，斬殺了曼尼馬克。', 'Traven sealed his own soul in a black soul gem. The new Arch-Mage carried it into the cave and killed Mannimarco.'],
      event: 'mannimarco-falls-in-the-mages-guild-war',
      marks: [
        place(BRUMA, ['布魯瑪', 'Bruma'], 'e'),
        route([[1560, 890], [1540, 780], [1480, 700], [1455, 668]], 'red', { d: 0.4 }),
        place(ECHO, ['回聲洞穴', 'Echo Cave'], 'w', { d: 1.2 }),
        him([1370, 730], 1.4, true),
        imperialCity,
      ],
    },
    2: {
      view: TAMRIEL,
      when: ['直到第四紀元', 'Into the Fourth Era'],
      title: ['月亮照常升起', 'The moon still rises'],
      text: ['死靈法師仍會帶著靈魂石到他的祭壇。教團的傳單說，他終有一天會歸來。', 'Necromancers still bring soul gems to his altars. A leaflet of the cult says that one day he will return.'],
      marks: [away(['天上的一顆月亮', 'A moon in the sky'])],
    },
  },
};
export default story;
