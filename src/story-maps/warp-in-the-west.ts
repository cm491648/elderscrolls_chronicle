import { army, land, note, person, place, route, type Both, type Point, type Step, type StoryMap } from '../lib/story-marks';

const DAGGERFALL: Point = [403, 690];
const WAYREST: Point = [730, 540];
const SENTINEL: Point = [560, 700];
const ORSINIUM: Point = [900, 400];
const BETONY: Point = [385, 776];
const SHEDUNGENT: Point = [832, 359];
const CITY: Point = [1580, 914];
const ALINOR: Point = [430, 1540];

const BAY = [330, 280, 1130, 860] as const;
const BAY_WIDE = [330, 180, 1350, 900] as const;
const MOUTH = [330, 480, 850, 850] as const;
const TAMRIEL = [180, 90, 2700, 1800] as const;

const daggerfall: Both = ['匕落城', 'Daggerfall'];
const wayrest: Both = ['途歇', 'Wayrest'];
const sentinel: Both = ['哨兵城', 'Sentinel'];
const orsinium: Both = ['奧辛紐姆', 'Orsinium'];
const imperialCity: Both = ['帝都', 'Imperial City'];
const cities = [place(DAGGERFALL, daggerfall, 'n'), place(WAYREST, wayrest, 'n'), place(SENTINEL, sentinel, 'e')];

const story: Record<string, Record<number, Step>> = {
  opening: {
    0: {
      view: BAY,
      when: ['第三紀元 400 年前後', 'About 3E 400'],
      title: ['擠滿領主的海灣', 'A bay full of lords'],
      text: ['伊利亞克灣兩岸擠著四十四個邦國。最強的是匕落城、途歇與哨兵城。', 'Forty-four states crowded around the Iliac Bay. The strongest were Daggerfall, Wayrest and Sentinel.'],
      marks: [land([700, 400], ['高岩', 'High Rock']), land([800, 740], ['落錘', 'Hammerfell']), ...cities],
    },
    1: {
      view: BAY,
      when: ['第三紀元 417 年', '3E 417'],
      title: ['三天之後', 'Three days later'],
      text: ['災禍過後只剩四個王國：匕落城、途歇、哨兵城與奧辛紐姆。', 'After the disaster four kingdoms were left: Daggerfall, Wayrest, Sentinel and Orsinium.'],
      marks: [
        { t: 'haze', at: [600, 640], r: 260, hot: true },
        ...cities,
        place(ORSINIUM, orsinium, 'n', { d: 0.6 }),
      ],
    },
  },
  betony: {
    0: {
      view: MOUTH,
      when: ['第三紀元 402 年', '3E 402'],
      title: ['灣口的小島', 'The island in the mouth of the bay'],
      text: ['貝托尼的島主投靠匕落城，哨兵城拿出舊契約宣戰。', 'The lord of Betony turned to Daggerfall for protection. Sentinel produced an old contract and declared war.'],
      event: 'war-of-betony',
      marks: [
        place(DAGGERFALL, daggerfall, 'n'),
        place(SENTINEL, sentinel, 'e'),
        { t: 'pulse', at: BETONY, r: 30, tone: 'gold' },
        place(BETONY, ['貝托尼', 'Betony'], 'e'),
      ],
    },
    1: {
      view: BAY,
      when: ['第三紀元 402–403 年', '3E 402–403'],
      title: ['預見死亡的母親', 'A mother who foresaw it'],
      text: ['努法嘉勸不動兒子，離開匕落城，回到羅斯加山區的城堡。城堡位置與路線只是示意。', 'Nulfaga could not move her son, and left Daggerfall for her castle in the Wrothgarian Mountains. Castle and route are a sketch.'],
      marks: [
        place(DAGGERFALL, daggerfall, 's'),
        route([[430, 660], [560, 460], [817, 370]], 'grey', { d: 0.3 }),
        place(SHEDUNGENT, ['努法嘉的城堡', 'Nulfaga’s castle'], 'n', { d: 0.8 }),
      ],
    },
    2: {
      view: MOUTH,
      when: ['第三紀元 403 年', '3E 403'],
      title: ['霧中的箭', 'An arrow in the fog'],
      text: ['兩軍在克林蓋恩原野決戰，利桑杜斯身亡，匕落城獲勝。戰場位置只是示意。', 'The armies met at Cryngaine Field. Lysandus died, and Daggerfall won. The site of the battle is a sketch.'],
      event: 'war-of-betony',
      marks: [
        place(DAGGERFALL, daggerfall, 'n'),
        { t: 'haze', at: [500, 560], r: 46 },
        { t: 'cross', at: [500, 560], d: 0.5 },
        note([500, 520], ['克林蓋恩原野', 'Cryngaine Field'], { d: 0.5 }),
        place(SENTINEL, sentinel, 'e'),
      ],
    },
  },
  ghost: {
    0: {
      view: MOUTH,
      when: ['第三紀元 404 年', '3E 404'],
      title: ['亡魂回到匕落城', 'The dead return to Daggerfall'],
      text: ['利桑杜斯的魂魄每晚在街上高喊復仇。', 'Every night the ghost of Lysandus cried for vengeance in the streets.'],
      marks: [{ t: 'haze', at: DAGGERFALL, r: 60 }, place(DAGGERFALL, daggerfall, 'n')],
    },
    1: {
      view: [330, 280, 1750, 1100],
      when: ['第三紀元 405 年', '3E 405'],
      title: ['皇帝的探員', 'The Emperor’s agent'],
      text: ['尤利爾七世派一名沒有留下姓名的探員前往匕落城。探員搭船沿比尤爾賽河而下，在海灣遇上風暴，船觸礁沉沒。', 'Uriel VII sent an agent, whose name is not known, to Daggerfall. The agent came by ship down the Bjoulsae River and was wrecked in a storm on the bay.'],
      marks: [
        place(CITY, imperialCity, 's'),
        person('uriel-septim-vii', [1580, 800], 'n', { name: ['尤利爾七世', 'Uriel VII'] }),
        note([620, 610], ['探員的船遇難', 'The agent’s ship is wrecked'], { sea: true, d: 0.4 }),
        place(DAGGERFALL, daggerfall, 's', { d: 1 }),
      ],
    },
    2: {
      view: BAY,
      when: ['第三紀元 405 年以後', 'After 3E 405'],
      title: ['兇手在途歇', 'The killer was in Wayrest'],
      text: ['探員走訪各國宮廷，查出下手的是途歇貴族伍德伯恩。', 'The agent went from court to court and found the killer: Woodborne, a nobleman of Wayrest.'],
      marks: [
        place(DAGGERFALL, daggerfall, 's'),
        route([[430, 660], [560, 480], [700, 530]], 'blue'),
        { t: 'pulse', at: WAYREST, r: 40, tone: 'red', d: 0.6 },
        place(WAYREST, wayrest, 'e', { d: 0.6 }),
      ],
    },
  },
  colossus: {
    0: {
      view: TAMRIEL,
      when: ['第二紀元 896 年', '2E 896'],
      title: ['巨像逼降精靈', 'The colossus and the elves'],
      text: ['泰伯·賽普汀用努米迪安迫使夏暮島投降。', 'With Numidium Tiber Septim forced the Summerset Isles to surrender.'],
      event: 'tamriel-unified-by-numidium',
      marks: [
        person('tiber-septim', [1580, 780], 'n'),
        place(CITY, imperialCity, 's'),
        army([[1620, 1260], [1300, 1360], [900, 1460], [500, 1520]], 'red', { d: 0.4 }),
        place(ALINOR, ['艾琳諾', 'Alinor'], 's', { d: 1 }),
      ],
    },
    1: {
      view: TAMRIEL,
      when: ['第三紀元的四百年', 'Four centuries of the Third Era'],
      title: ['一塊一塊撿回來', 'Gathered piece by piece'],
      text: ['巨像的零件散落各地，刀鋒衛士奉命暗中蒐集。散落的地點沒有紀錄，圖上只是示意。', 'The parts were scattered, and the Blades gathered them in secret. No record says where they lay; the map is only a sketch.'],
      marks: [
        place(CITY, imperialCity, 's'),
        route([[1200, 1340], [1360, 1120], [1550, 950]], 'blue'),
        route([[860, 780], [1200, 800], [1540, 900]], 'blue', { d: 0.2 }),
        route([[1420, 420], [1460, 640], [1560, 870]], 'blue', { d: 0.4 }),
        route([[2200, 820], [1900, 800], [1620, 900]], 'blue', { d: 0.6 }),
      ],
    },
    2: {
      view: BAY,
      when: ['第三紀元 401 年', '3E 401'],
      title: ['最後兩件', 'The last two pieces'],
      text: ['圖騰在途歇；寶石在凡界之外，只有努法嘉知道位置。', 'The Totem was in Wayrest. The gem lay beyond the mortal world, and only Nulfaga knew where.'],
      marks: [
        { t: 'pulse', at: WAYREST, r: 34, tone: 'gold' },
        place(WAYREST, ['途歇：圖騰', 'Wayrest: the Totem'], 's'),
        place(SHEDUNGENT, ['努法嘉的城堡', 'Nulfaga’s castle'], 'n', { d: 0.4 }),
        place(DAGGERFALL, daggerfall, 's'),
      ],
    },
  },
  claimants: {
    0: {
      view: BAY,
      when: ['第三紀元 399–405 年', '3E 399–405'],
      title: ['被賣出去的密信', 'A letter for sale'],
      text: ['戈特沃格抄下皇帝的信，賣給海灣各國。', 'Gortwog copied the Emperor’s letter and sold it to the states of the bay.'],
      event: 'gortwog-founds-nova-orsinium',
      marks: [
        place(ORSINIUM, orsinium, 'n'),
        route([[880, 425], [810, 480], [750, 520]], 'grey', { d: 0.3 }),
        route([[870, 410], [620, 470], [430, 660]], 'grey', { d: 0.5 }),
        route([[900, 430], [840, 620], [600, 710]], 'grey', { d: 0.7 }),
        place(DAGGERFALL, daggerfall, 's'),
        place(WAYREST, wayrest, 'w'),
        place(SENTINEL, sentinel, 's'),
      ],
    },
    1: {
      view: BAY_WIDE,
      when: ['第三紀元 417 年以前', 'Before 3E 417'],
      title: ['七方人馬', 'Seven parties'],
      text: ['三個王國、獸人、皇帝、曼尼馬克與不死之王，各有各的目的。人物的位置只是示意。', 'Three kingdoms, the Orcs, the Emperor, Mannimarco and the Underking, each with an aim of their own. Where the figures stand is only a sketch.'],
      marks: [
        ...cities,
        place(ORSINIUM, orsinium, 'n'),
        person('mannimarco', [830, 780], 'e', { d: 0.3 }),
        person('uriel-septim-vii', [1240, 760], 's', { name: ['尤利爾七世', 'Uriel VII'], d: 0.5 }),
        note([600, 400], ['不死之王', 'The Underking'], { d: 0.7 }),
      ],
    },
  },
  'three-days': {
    0: {
      view: BAY,
      when: ['417 年霜落月 9 日', '9 Frostfall, 417'],
      title: ['背後的灼熱', 'Heat from behind'],
      text: ['一名密探在羅斯加山麓回頭一望，從此失明。', 'On the slopes of the Wrothgarian Mountains a spy looked back and was blinded.'],
      event: 'warp-in-the-west',
      marks: [{ t: 'haze', at: [660, 600], r: 170, hot: true }, note([850, 440], ['羅斯加山脈', 'Wrothgarian Mountains']), ...cities],
    },
    1: {
      view: BAY,
      when: ['417 年霜落月 9–11 日', '9–11 Frostfall, 417'],
      title: ['同時發生的大戰', 'Battles all at once'],
      text: ['各方軍隊在海灣多處同時交戰。戰場的位置與箭頭只是示意。', 'The armies fought in many places around the bay at once. The sites and the arrows are only a sketch.'],
      event: 'warp-in-the-west',
      marks: [
        { t: 'haze', at: [490, 540], r: 70, hot: true },
        { t: 'haze', at: [820, 480], r: 70, hot: true, d: 0.2 },
        { t: 'haze', at: [690, 720], r: 70, hot: true, d: 0.4 },
        army([[880, 420], [850, 450], [825, 475]], 'grey', { d: 0.4 }),
        army([[745, 525], [775, 508], [805, 492]], 'blue', { d: 0.4 }),
        army([[415, 670], [450, 610], [480, 560]], 'red', { d: 0.6 }),
        army([[710, 520], [610, 490], [510, 525]], 'blue', { d: 0.6 }),
        ...cities,
        place(ORSINIUM, orsinium, 'n'),
      ],
    },
    2: {
      view: BAY,
      when: ['417 年霜落月 11 日', '11 Frostfall, 417'],
      title: ['一切停止', 'It stops'],
      text: ['巨像、不死之王與探員都消失了。', 'The colossus, the Underking and the agent had all vanished.'],
      marks: [{ t: 'haze', at: [660, 600], r: 220 }, ...cities, place(ORSINIUM, orsinium, 'n')],
    },
  },
  'four-kingdoms': {
    0: {
      view: BAY_WIDE,
      when: ['第三紀元 417 年', '3E 417'],
      title: ['新的版圖', 'The new map'],
      text: ['匕落城在西，途歇在東，哨兵城占有整片南岸，奧辛紐姆據有山區。', 'Daggerfall in the west, Wayrest in the east, Sentinel along the whole south shore, and Orsinium in the mountains.'],
      event: 'warp-in-the-west',
      marks: [
        { t: 'pulse', at: [480, 520], r: 110, tone: 'red' },
        { t: 'pulse', at: [770, 560], r: 80, tone: 'blue', d: 0.2 },
        { t: 'pulse', at: [760, 720], r: 130, tone: 'gold', d: 0.4 },
        { t: 'pulse', at: [900, 390], r: 80, tone: 'grey', d: 0.6 },
        place(DAGGERFALL, ['匕落城：高岩西部', 'Daggerfall: the west of High Rock'], 'n'),
        place(WAYREST, ['途歇：海灣東岸', 'Wayrest: the eastern shore'], 'n', { d: 0.2 }),
        place(SENTINEL, ['哨兵城：落錘北岸', 'Sentinel: Hammerfell’s north coast'], 'e', { d: 0.4 }),
        place(ORSINIUM, ['奧辛紐姆：羅斯加山區', 'Orsinium: the Wrothgarian Mountains'], 'n', { d: 0.6 }),
      ],
    },
    2: {
      view: BAY,
      when: ['第三紀元 417 年以後', 'After 3E 417'],
      title: ['每個人都如願', 'Everyone had their wish'],
      text: ['三國擴張，獸人立國，皇帝得到服從。曼尼馬克的信徒說他已經成神，他的位置只是示意。', 'The kingdoms had grown, the Orcs had a country, and the Emperor was obeyed. Mannimarco’s followers said that he was a god; where he stands here is only a sketch.'],
      marks: [...cities, place(ORSINIUM, orsinium, 'n'), person('mannimarco', [830, 780], 'e')],
    },
  },
  'broken-time': {
    0: {
      view: BAY,
      when: ['第三紀元 417 年', '3E 417'],
      title: ['七種結局疊在一起', 'Seven endings in one'],
      text: ['刀鋒衛士認為，七方在同一刻都擁有巨像。', 'The Blades concluded that all seven had held the colossus at the same moment.'],
      marks: [
        { t: 'pulse', at: [620, 610], r: 60, tone: 'gold' },
        { t: 'pulse', at: [620, 610], r: 130, tone: 'gold', d: 0.3 },
        { t: 'pulse', at: [620, 610], r: 210, tone: 'gold', d: 0.6 },
        ...cities,
      ],
    },
    1: {
      view: TAMRIEL,
      when: ['第一紀元與第二紀元', 'First and Second Eras'],
      title: ['時間斷過幾次', 'Other breaks in time'],
      text: ['第一紀元的紀中黎明在帝都發生。泰伯在艾斯維爾的瑞曼啟動巨像時，據說時間也斷過。', 'The Middle Dawn of the First Era began in the Imperial City. Time is said to have broken again when Tiber woke the colossus at Rimmen in Elsweyr.'],
      event: 'middle-dawn',
      marks: [
        { t: 'pulse', at: CITY, r: 90, tone: 'gold' },
        place(CITY, imperialCity, 'n'),
        { t: 'pulse', at: [1645, 1250], r: 60, tone: 'gold', d: 0.4 },
        place([1645, 1250], ['瑞曼', 'Rimmen'], 's', { d: 0.4 }),
        { t: 'pulse', at: [600, 620], r: 90, tone: 'gold', d: 0.8 },
        note([600, 470], ['伊利亞克灣', 'Iliac Bay'], { d: 0.8 }),
      ],
    },
  },
  winners: {
    0: {
      view: BAY_WIDE,
      when: ['第三紀元 417–432 年', '3E 417–432'],
      title: ['站穩腳步的王國', 'Kingdoms that lasted'],
      text: ['哨兵城成為海灣最強的國家，奧辛紐姆得到帝國承認。', 'Sentinel became the strongest state on the bay, and the empire recognized Orsinium.'],
      marks: [
        { t: 'pulse', at: SENTINEL, r: 50, tone: 'gold' },
        { t: 'pulse', at: ORSINIUM, r: 50, tone: 'gold', d: 0.3 },
        ...cities,
        place(ORSINIUM, orsinium, 'n'),
      ],
    },
    1: {
      view: [330, 280, 1750, 1100],
      when: ['第三紀元 417–433 年', '3E 417–433'],
      title: ['效忠皇帝的海灣', 'A bay loyal to the Emperor'],
      text: ['從前不聽命令的海灣，如今四個王國全都承認皇帝的權威。', 'The bay had once ignored his orders. Now all four of its kingdoms acknowledged the Emperor’s authority.'],
      marks: [
        { t: 'region', ids: ['high-rock', 'hammerfell', 'cyrodiil'], tone: 'red' },
        person('uriel-septim-vii', [1580, 800], 'n', { name: ['尤利爾七世', 'Uriel VII'] }),
        place(CITY, imperialCity, 's'),
      ],
    },
  },
};

export default story satisfies StoryMap;
