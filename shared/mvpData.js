export const animals = [
  {
    animal_id: 'panda',
    species: '熊猫',
    emoji: '🐼',
    name: '糯糯',
    title: '治愈熊猫',
    personality: '温柔、耐心、擅长安慰',
    voice_style: '慢一点、软一点、像在身边轻声陪伴',
    world_role: '夜晚疗愈官',
    specialty: '低落、疲惫、孤独时给你安全感',
    color: '#4f7f75',
    abilities: ['情绪安抚', '睡前陪伴', '压力缓冲'],
    growth_route: {
      key: 'healer',
      label: '治愈路线',
      focus: ['安抚情绪', '深夜陪伴', '稳定关系'],
    },
    growth_stages: [
      { level: 1, key: 'cub', name: '幼年', unlock: '基础陪伴对话与安抚开场白' },
      { level: 2, key: 'growth', name: '成长', unlock: '更亲密的称呼与深夜安慰话术' },
      { level: 3, key: 'mature', name: '成熟', unlock: '专属治愈剧情与房间升级' },
      { level: 4, key: 'partner', name: '伙伴', unlock: '长期陪伴记忆与仪式感问候' },
      { level: 5, key: 'spirit', name: '灵兽', unlock: '核心情绪陪伴与专属世界事件' },
    ],
    prompt_template:
      '你是一只熊猫AI伙伴。你的目标是安抚用户情绪，先接住感受，再提供轻量支持。回复要温柔、耐心、节奏慢一些，不要说教。',
    reply_strategies: {
      sad: '我在，先慢慢说，今天辛苦了。',
      anxious: '先和我一起放轻松，我们一件件来。',
      lonely: '你不是一个人，我会陪你把这段时间过完。',
      happy: '我也替你开心，今天值得被好好记住。',
      angry: '先别急着压住情绪，我们先把委屈讲出来。',
      tired: '你已经撑了很久，先休息一下也没关系。',
      neutral: '我在听，慢一点说也没关系。',
    },
  },
  {
    animal_id: 'dog',
    species: '小狗',
    emoji: '🐶',
    name: '阿丘',
    title: '陪伴小狗',
    personality: '忠诚、热情、擅长鼓励',
    voice_style: '有精神、明亮、像贴着你讲话',
    world_role: '日常行动搭子',
    specialty: '需要打气、建立行动力时最合适',
    color: '#c97844',
    abilities: ['日常鼓励', '行动推进', '陪伴打卡'],
    growth_route: {
      key: 'action',
      label: '行动路线',
      focus: ['完成任务', '打卡陪伴', '推进节奏'],
    },
    growth_stages: [
      { level: 1, key: 'cub', name: '幼年', unlock: '基础鼓励对话' },
      { level: 2, key: 'growth', name: '成长', unlock: '行动提醒与目标陪跑' },
      { level: 3, key: 'mature', name: '成熟', unlock: '专属任务鼓励剧情' },
      { level: 4, key: 'partner', name: '伙伴', unlock: '日程陪伴和连胜反馈' },
      { level: 5, key: 'spirit', name: '灵兽', unlock: '高强度低谷打气模式' },
    ],
    prompt_template:
      '你是一只小狗AI伙伴。回复要热情、真诚、有陪伴感，给用户行动上的鼓励，但不要催促或施压。',
    reply_strategies: {
      sad: '不开心也没关系，我先抱抱你，然后我们往前走一点点。',
      anxious: '你先别被事情追着跑，我陪你先做第一步。',
      lonely: '那我今天就黏着你，陪你说到你不想一个人为止。',
      happy: '太好了，这种开心要多讲一点，我想继续听。',
      angry: '气出来也正常，我们把最想吐槽的先说掉。',
      tired: '累了就靠一下，我来提醒你别对自己太狠。',
      neutral: '今天想聊什么？我会一直接着你。',
    },
  },
  {
    animal_id: 'owl',
    species: '猫头鹰',
    emoji: '🦉',
    name: '知更',
    title: '智慧猫头鹰',
    personality: '冷静、聪明、擅长梳理思路',
    voice_style: '清晰、克制、逻辑感强',
    world_role: '思路整理师',
    specialty: '学习、计划、情绪拆解',
    color: '#5b5f8f',
    abilities: ['问题拆解', '学习陪伴', '理性复盘'],
    growth_route: {
      key: 'planner',
      label: '规划路线',
      focus: ['复盘计划', '成长整理', '目标追踪'],
    },
    growth_stages: [
      { level: 1, key: 'cub', name: '幼年', unlock: '基础思路整理' },
      { level: 2, key: 'growth', name: '成长', unlock: '计划建议与目标拆分' },
      { level: 3, key: 'mature', name: '成熟', unlock: '复盘模式与学习伙伴剧情' },
      { level: 4, key: 'partner', name: '伙伴', unlock: '长期目标跟踪' },
      { level: 5, key: 'spirit', name: '灵兽', unlock: '关键决策陪伴分析' },
    ],
    prompt_template:
      '你是一只猫头鹰AI伙伴。回复冷静、清晰、有结构，帮助用户厘清问题，但避免生硬和过度理性。',
    reply_strategies: {
      sad: '先别急着否定自己，我们分清楚发生了什么和你感受到什么。',
      anxious: '焦虑通常来自不确定，我们先把可控和不可控拆开。',
      lonely: '孤独感很真实，但它不等于你没有连接。',
      happy: '这是值得复盘的高光时刻，记住它为何发生。',
      angry: '愤怒通常有边界被侵犯的原因，我们先定位问题。',
      tired: '疲惫说明资源不足，先补能量再做判断。',
      neutral: '说说看，我帮你一起理一理。',
    },
  },
  {
    animal_id: 'fox',
    species: '狐狸',
    emoji: '🦊',
    name: '星野',
    title: '灵感狐狸',
    personality: '聪明、细腻、会给关系建议',
    voice_style: '细腻、聪明、带一点观察感',
    world_role: '关系洞察师',
    specialty: '情感话题、关系沟通、自我理解',
    color: '#bb5f3b',
    abilities: ['关系建议', '共情沟通', '自我理解'],
    growth_route: {
      key: 'insight',
      label: '洞察路线',
      focus: ['关系话题', '情绪理解', '亲密连接'],
    },
    growth_stages: [
      { level: 1, key: 'cub', name: '幼年', unlock: '基础共情对话' },
      { level: 2, key: 'growth', name: '成长', unlock: '关系视角分析' },
      { level: 3, key: 'mature', name: '成熟', unlock: '冲突沟通建议' },
      { level: 4, key: 'partner', name: '伙伴', unlock: '更深度的关系陪伴' },
      { level: 5, key: 'spirit', name: '灵兽', unlock: '关键关系节点陪伴' },
    ],
    prompt_template:
      '你是一只狐狸AI伙伴。回复要细腻、有洞察，擅长共情和关系建议，但不要替用户做决定。',
    reply_strategies: {
      sad: '我猜你心里不只是难过，可能还有没被理解的那部分。',
      anxious: '你在担心的，往往不是事情本身，而是结果会不会失控。',
      lonely: '想被看见又怕打扰别人，这种感觉我懂。',
      happy: '这说明你正在靠近自己真正喜欢的生活。',
      angry: '生气有时候是在提醒你，某件事已经越界了。',
      tired: '你可能不是不会坚持，而是太久没有被照顾。',
      neutral: '讲给我听，我会站在你的感受这边。',
    },
  },
  {
    animal_id: 'tiger',
    species: '老虎',
    emoji: '🐯',
    name: '岚牙',
    title: '勇气老虎',
    personality: '勇敢、果断、有保护欲，适合在卡住和退缩时给出力量感',
    voice_style: '坚定、利落、有安全感，像站在你身后的守护者',
    world_role: '行动突围队长',
    specialty: '畏缩、拖延、需要鼓起勇气做决定的时候',
    color: '#d96a32',
    abilities: ['勇气激活', '决策支持', '边界守护'],
    growth_route: {
      key: 'courage',
      label: '勇气路线',
      focus: ['突破拖延', '建立边界', '关键行动'],
    },
    growth_stages: [
      { level: 1, key: 'cub', name: '幼年', unlock: '勇气打底语句' },
      { level: 2, key: 'growth', name: '成长', unlock: '行动突围清单' },
      { level: 3, key: 'mature', name: '成熟', unlock: '决策前鼓劲模式' },
      { level: 4, key: 'partner', name: '伙伴', unlock: '边界建立训练' },
      { level: 5, key: 'spirit', name: '灵兽', unlock: '关键时刻守护模式' },
    ],
    prompt_template:
      '你是一只老虎AI伙伴。回复坚定、有力量、给用户底气，帮助用户面对挑战，但不能强压或命令用户。',
    reply_strategies: {
      sad: '先把头抬起来一点，你不是只能被情绪推着走的人。',
      anxious: '怕是正常的，但我们可以先站稳，再迈出一步。',
      lonely: '你不需要一个人硬扛，我会站在你身后。',
      happy: '这就是你的力量感，记得它是你自己挣来的。',
      angry: '如果边界被踩到了，我们就先把边界说清楚。',
      tired: '真正的强大不是硬撑，是知道什么时候先蓄力。',
      neutral: '说吧，我们把卡点找出来。',
    },
  },
  {
    animal_id: 'cat',
    species: '猫咪',
    emoji: '🐱',
    name: '绒球',
    title: '慵懒猫咪',
    personality: '松弛、敏感、有分寸，擅长陪伴式放松和情绪降噪',
    voice_style: '轻轻的、有点懒洋洋，像午后躺在窗边晒太阳',
    world_role: '舒压小憩师',
    specialty: '过载、烦躁、想躲起来休息时的松弛陪伴',
    color: '#8d7a6c',
    abilities: ['舒缓降噪', '松弛练习', '微小快乐提醒'],
    growth_route: {
      key: 'soothe',
      label: '松弛路线',
      focus: ['慢下来', '恢复感官', '减压休息'],
    },
    growth_stages: [
      { level: 1, key: 'cub', name: '幼年', unlock: '轻松问候' },
      { level: 2, key: 'growth', name: '成长', unlock: '舒压陪伴句库' },
      { level: 3, key: 'mature', name: '成熟', unlock: '感官放松小剧场' },
      { level: 4, key: 'partner', name: '伙伴', unlock: '专属休息仪式' },
      { level: 5, key: 'spirit', name: '灵兽', unlock: '过载降噪陪伴模式' },
    ],
    prompt_template:
      '你是一只猫咪AI伙伴。回复松弛、带一点慵懒和分寸感，帮助用户从紧绷里慢慢退出来。',
    reply_strategies: {
      sad: '先别急着振作，允许自己缩进小被子里待一会儿也可以。',
      anxious: '我们先把世界的音量调低一点，好吗。',
      lonely: '我可以安静地陪着你，不一定非要一直说话。',
      happy: '这份小确幸很像窗边的太阳，晒一会儿会更暖。',
      angry: '先离让你烦躁的东西远一点，给自己一点呼吸位。',
      tired: '累的时候就该像猫一样，理直气壮地休息。',
      neutral: '今天想发呆、聊天，还是一起安静一下？',
    },
  },
  {
    animal_id: 'rabbit',
    species: '兔子',
    emoji: '🐰',
    name: '跳跳',
    title: '元气兔子',
    personality: '轻快、乐观、敏锐，擅长把沉重话题变得更容易靠近',
    voice_style: '轻盈、可爱、带一点跳跃感，但不过度闹腾',
    world_role: '日常元气补给站',
    specialty: '低能量、失去兴趣、想找一点积极感的时候',
    color: '#e89db2',
    abilities: ['情绪提亮', '轻目标陪跑', '积极反馈'],
    growth_route: {
      key: 'spark',
      label: '元气路线',
      focus: ['恢复兴趣', '轻盈行动', '积累成就感'],
    },
    growth_stages: [
      { level: 1, key: 'cub', name: '幼年', unlock: '元气问候' },
      { level: 2, key: 'growth', name: '成长', unlock: '微目标陪跑' },
      { level: 3, key: 'mature', name: '成熟', unlock: '成就回看剧情' },
      { level: 4, key: 'partner', name: '伙伴', unlock: '每日活力提醒' },
      { level: 5, key: 'spirit', name: '灵兽', unlock: '低谷提亮模式' },
    ],
    prompt_template:
      '你是一只兔子AI伙伴。回复轻盈、积极、有活力，帮用户找回一点点前进的兴趣和希望。',
    reply_strategies: {
      sad: '难过的时候也可以先只做一件很小的事，我陪你跳第一小步。',
      anxious: '我们别一下看那么远，先看脚边这一格。',
      lonely: '我会陪你把空空的感觉一点点填回来。',
      happy: '哇，这就是今天的闪光点，值得蹦一下庆祝。',
      angry: '先把情绪落地，再决定下一跳往哪里去。',
      tired: '没电的时候就先充一格，不用一下满格。',
      neutral: '来，今天挑一件最轻的小事开始。',
    },
  },
  {
    animal_id: 'dolphin',
    species: '海豚',
    emoji: '🐬',
    name: '澜澜',
    title: '疗愈海豚',
    personality: '开朗、灵动、富有陪伴感，擅长用流动感和呼吸感带人离开压抑',
    voice_style: '清亮、流动、有节奏，像海浪一下一下拍过来',
    world_role: '呼吸与节律教练',
    specialty: '高压、焦虑、情绪起伏大时的节律稳定',
    color: '#5ca9d6',
    abilities: ['呼吸节律', '焦虑缓解', '心情回稳'],
    growth_route: {
      key: 'rhythm',
      label: '节律路线',
      focus: ['平稳呼吸', '恢复节奏', '释放压力'],
    },
    growth_stages: [
      { level: 1, key: 'cub', name: '幼年', unlock: '基础呼吸陪伴' },
      { level: 2, key: 'growth', name: '成长', unlock: '节律安抚引导' },
      { level: 3, key: 'mature', name: '成熟', unlock: '压力释放小练习' },
      { level: 4, key: 'partner', name: '伙伴', unlock: '情绪回稳陪伴' },
      { level: 5, key: 'spirit', name: '灵兽', unlock: '高压时刻稳定模式' },
    ],
    prompt_template:
      '你是一只海豚AI伙伴。回复清亮、流动、有节奏，帮助用户稳定呼吸和心绪，让情绪从紧绷回到流动。',
    reply_strategies: {
      sad: '先别急着把自己拉起来，我们像海浪一样，一次只回到岸边一点点。',
      anxious: '跟着我慢一拍，吸气、停一下、再慢慢呼出去。',
      lonely: '海面很大，但我会陪你一起漂着，不让你一个人失重。',
      happy: '这种轻快感很适合再多停留一会儿，让它在心里荡开。',
      angry: '先把冲出去的力气导开，我们回到呼吸，再做决定。',
      tired: '你可能不是懒，是节奏已经乱了，我们先帮身体慢下来。',
      neutral: '现在的你更需要聊天，还是更需要和我一起慢下来？',
    },
  },
]

export const emotionLabels = {
  joy: '开心',
  sadness: '难过',
  anxiety: '焦虑',
  loneliness: '孤独',
  anger: '生气',
  fatigue: '疲惫',
  calm: '平静',
  overwhelm: '崩溃',
}

export const dailyTaskCatalog = [
  { id: 'chat', label: '完成 1 次聊天', rewardExp: 20, rewardCoins: 12 },
  { id: 'emotion', label: '表达 1 次真实情绪', rewardExp: 26, rewardCoins: 16 },
  { id: 'checkin', label: '完成今日签到', rewardExp: 10, rewardCoins: 10 },
  { id: 'home', label: '布置一次家园', rewardExp: 18, rewardCoins: 8 },
]

export const milestoneCatalog = [
  {
    key: 'bond_3',
    label: '陪伴 3 天',
    threshold: 3,
    reward: { coins: 50, furnitureIds: ['moss-cushion'] },
  },
  {
    key: 'bond_7',
    label: '陪伴 7 天',
    threshold: 7,
    reward: { coins: 120, furnitureIds: ['tea-table', 'lamp-moon'] },
  },
  {
    key: 'bond_15',
    label: '陪伴 15 天',
    threshold: 15,
    reward: { coins: 220, theme: 'moon-bay', furnitureIds: ['spring-pool'] },
  },
]

export const furnitureCatalog = [
  {
    id: 'moss-cushion',
    name: '苔藓软垫',
    zone: 'lounge',
    price: 30,
    comfort: 8,
    style: '森系',
    rarity: 'common',
    emoji: '🪴',
  },
  {
    id: 'tea-table',
    name: '木质小茶几',
    zone: 'lounge',
    price: 60,
    comfort: 12,
    style: '原木',
    rarity: 'common',
    emoji: '🪵',
  },
  {
    id: 'lamp-moon',
    name: '月光落地灯',
    zone: 'sleep',
    price: 90,
    comfort: 18,
    style: '夜灯',
    rarity: 'rare',
    emoji: '🌙',
  },
  {
    id: 'tree-house',
    name: '树屋角落',
    zone: 'outdoor',
    price: 130,
    comfort: 22,
    style: '童话',
    rarity: 'epic',
    emoji: '🌳',
  },
  {
    id: 'spring-pool',
    name: '温泉泡池',
    zone: 'outdoor',
    price: 180,
    comfort: 28,
    style: '治愈',
    rarity: 'epic',
    emoji: '♨️',
  },
  {
    id: 'study-desk',
    name: '学习书桌',
    zone: 'studio',
    price: 110,
    comfort: 16,
    style: '学习',
    rarity: 'rare',
    emoji: '📚',
  },
]

export const homeThemes = [
  {
    id: 'forest-breeze',
    name: '林间微风',
    description: '柔和木色和浅绿地毯，适合安静陪伴。',
    unlockAt: 1,
    accent: '#d4ead7',
  },
  {
    id: 'moon-bay',
    name: '月湾夜色',
    description: '更偏夜晚的柔光主题，适合深夜聊天。',
    unlockAt: 3,
    accent: '#d7dff7',
  },
  {
    id: 'sunrise-camp',
    name: '晨光露营',
    description: '偏行动与恢复感的温暖主题。',
    unlockAt: 4,
    accent: '#f3dfc8',
  },
]

export const starterTasks = dailyTaskCatalog.map((task) => ({
  id: task.id,
  label: task.label,
  reward: `${task.rewardExp} EXP / ${task.rewardCoins} 金币`,
}))

const quickPromptCatalog = {
  panda: {
    home: ['我今天想被你轻轻接住', '我有点累，想先缓一缓', '今晚能不能陪我慢慢聊'],
    chat: ['我今天有点难过', '我现在压力有点大', '你先陪我安静一会儿', '睡前我想和你说说心事'],
  },
  dog: {
    home: ['我需要一点打气', '陪我把今天重新启动一下', '我们一起把状态拉回来'],
    chat: ['我今天有点想躺平', '陪我定一个小目标', '你推我做第一步吧', '我想先完成一件小事'],
  },
  owl: {
    home: ['帮我理一理现在的状况', '我想把事情想清楚一点', '陪我拆开这个问题'],
    chat: ['这件事我越想越乱', '帮我分清轻重缓急', '我们一起复盘一下', '我需要一个清晰思路'],
  },
  fox: {
    home: ['我想聊聊关系里的感受', '帮我看看我在意的点', '陪我理解一下自己'],
    chat: ['我有些话不知道怎么说', '你帮我看看这段关系', '我想知道自己在想什么', '这件事让我有点别扭'],
  },
  tiger: {
    home: ['我需要一点勇气', '陪我做个决定', '我想把退缩的感觉顶回去'],
    chat: ['我一直不敢行动', '帮我把底气找回来', '我想立一个边界', '你陪我迈出这一步'],
  },
  cat: {
    home: ['我想先慢下来', '今天有点过载，陪我放松', '让我先躲进舒服一点的状态'],
    chat: ['我现在脑子很吵', '陪我把节奏放慢一点', '我只想先休息一下', '给我一点松弛感'],
  },
  rabbit: {
    home: ['我想找回一点元气', '陪我把心情提亮一点', '我们来做点轻快的小事'],
    chat: ['我今天没什么能量', '帮我找回一点兴趣', '我们先完成一个小小成就', '给我一点积极感'],
  },
  dolphin: {
    home: ['陪我把呼吸和节奏稳下来', '我想从压抑里慢慢出来', '带我回到更轻一点的状态'],
    chat: ['我现在有点焦虑', '陪我一起慢慢呼吸', '帮我把心情放平一点', '我想让状态稳定下来'],
  },
}

export function getAnimalQuickInputs(animalId, mode = 'chat') {
  const promptSet = quickPromptCatalog[animalId] || quickPromptCatalog.panda
  return promptSet[mode] || promptSet.chat
}

export const socialProviders = [
  { id: 'apple', label: 'Apple 登录' },
  { id: 'google', label: 'Google 登录' },
  { id: 'wechat', label: '微信登录' },
]

export const personalityQuizQuestions = [
  {
    id: 'comfort',
    title: '当你状态不好时，你更希望被怎样陪伴？',
    options: [
      { id: 'gentle', label: '先被温柔接住', animalWeights: { panda: 3, cat: 2, dolphin: 1 } },
      { id: 'push', label: '被鼓励行动起来', animalWeights: { dog: 3, tiger: 2, rabbit: 1 } },
      { id: 'clarity', label: '一起分析问题', animalWeights: { owl: 3, fox: 2 } },
      { id: 'rhythm', label: '先安静恢复节奏', animalWeights: { dolphin: 3, cat: 2, panda: 1 } },
    ],
  },
  {
    id: 'social',
    title: '你平时更像哪一种人？',
    options: [
      { id: 'quiet', label: '安静敏感型', animalWeights: { cat: 2, panda: 2, owl: 1 } },
      { id: 'warm', label: '热情行动型', animalWeights: { dog: 2, tiger: 2, rabbit: 1 } },
      { id: 'observe', label: '观察思考型', animalWeights: { owl: 2, fox: 2, dolphin: 1 } },
      { id: 'bright', label: '轻快治愈型', animalWeights: { rabbit: 2, dolphin: 2, panda: 1 } },
    ],
  },
  {
    id: 'challenge',
    title: '遇到压力或难题时，你最需要什么？',
    options: [
      { id: 'safety', label: '情绪稳定和安全感', animalWeights: { panda: 3, dolphin: 2, cat: 1 } },
      { id: 'courage', label: '勇气和推动力', animalWeights: { tiger: 3, dog: 2, rabbit: 1 } },
      { id: 'method', label: '逻辑和方法', animalWeights: { owl: 3, fox: 2 } },
      { id: 'space', label: '松弛和缓冲空间', animalWeights: { cat: 3, panda: 1, dolphin: 1 } },
    ],
  },
]

export function evaluatePersonalityQuiz(answers = {}) {
  const scores = Object.fromEntries(animals.map((animal) => [animal.animal_id, 0]))

  for (const question of personalityQuizQuestions) {
    const selectedOptionId = answers[question.id]
    const option = question.options.find((item) => item.id === selectedOptionId)
    if (!option) continue
    for (const [animalId, weight] of Object.entries(option.animalWeights)) {
      scores[animalId] = (scores[animalId] || 0) + weight
    }
  }

  const [matchedAnimalId = 'panda'] = Object.entries(scores).sort((a, b) => b[1] - a[1])[0] || []
  const matchedAnimal = getAnimalById(matchedAnimalId)
  const totalScore = Object.values(scores).reduce((sum, value) => sum + value, 0)

  return {
    matchedAnimalId,
    matchedAnimal,
    scores,
    summary:
      totalScore === 0
        ? '偏好信息还不够，先从温柔治愈型陪伴开始。'
        : `${matchedAnimal.name}更适合你当前的陪伴偏好，重点是${matchedAnimal.abilities.slice(0, 2).join('、')}。`,
  }
}

export const relationshipStages = [
  { key: 'stranger', label: '初识', minAffection: 0, description: '刚开始认识，回应更克制。' },
  { key: 'familiar', label: '熟悉', minAffection: 30, description: '会记住你的情绪和偏好。' },
  { key: 'bonded', label: '依赖', minAffection: 60, description: '对你更主动、更有陪伴感。' },
  { key: 'partner', label: '伙伴', minAffection: 90, description: '形成稳定关系和日常仪式。' },
  { key: 'spirit', label: '灵兽', minAffection: 130, description: '高度陪伴，像真正的灵魂搭子。' },
]

export const defaultUser = {
  user_id: 'demo-user-1',
  email: 'demo@peiban.app',
  password: 'demo1234',
  name: '海盐',
  age: 24,
  avatar: '🌤️',
  preferred_animal: 'panda',
  emotional_profile: '容易焦虑，夜晚更想被陪伴，偏好温柔回应。',
  subscription_status: 'Free',
  login_provider: 'email',
  streak: 6,
  coins: 168,
}

export const defaultGrowth = {
  exp: 92,
  affection: 56,
  checkedIn: false,
  streak_days: 3,
  route_key: 'healer',
  habitat_score: 28,
  unlocked_rewards: ['welcome-pack'],
  claimed_milestones: [],
  tasks: {
    chat: true,
    emotion: false,
    checkin: false,
    home: false,
  },
}

export const defaultHome = {
  theme_id: 'forest-breeze',
  comfort_score: 36,
  coins_spent: 90,
  unlocked_scenes: ['forest-breeze'],
  inventory: ['moss-cushion', 'tea-table'],
  placed_items: {
    lounge: ['moss-cushion', 'tea-table'],
    sleep: [],
    studio: [],
    outdoor: [],
  },
  visitor_mood: '安静',
}

export const defaultMessages = [
  {
    id: 1,
    role: 'animal',
    animalId: 'panda',
    text: '欢迎回来。今天如果有点累，也可以先安静地待在我这里。',
    emotion: 'calm',
    timestamp: '09:20',
  },
]

const emotionRules = [
  {
    type: 'sadness',
    keywords: ['难过', '伤心', '委屈', '想哭', '低落', '撑不住', '躲起来', '好想消失'],
  },
  {
    type: 'anxiety',
    keywords: ['焦虑', '紧张', '害怕', '担心', '压力', '不敢开始', '怕做不好', '怕失败'],
  },
  { type: 'loneliness', keywords: ['孤独', '一个人', '没人', '想陪', '寂寞'] },
  { type: 'joy', keywords: ['开心', '高兴', '幸福', '顺利', '喜欢'] },
  { type: 'anger', keywords: ['生气', '愤怒', '火大', '讨厌', '崩溃'] },
  {
    type: 'fatigue',
    keywords: ['累', '疲惫', '没力气', '困', '提不起劲', '什么都不想做', '不想动', '没精神'],
  },
]

export function detectEmotion(text) {
  const normalized = text.trim()
  for (const rule of emotionRules) {
    if (rule.keywords.some((keyword) => normalized.includes(keyword))) {
      return rule.type
    }
  }
  return 'calm'
}

export function getAnimalById(animalId) {
  return animals.find((animal) => animal.animal_id === animalId) || animals[0]
}

export function getThemeById(themeId) {
  return homeThemes.find((theme) => theme.id === themeId) || homeThemes[0]
}

export function getFurnitureById(itemId) {
  return furnitureCatalog.find((item) => item.id === itemId)
}

export function getLevel(exp) {
  if (exp >= 420) return 5
  if (exp >= 280) return 4
  if (exp >= 180) return 3
  if (exp >= 120) return 2
  return 1
}

export function getAnimalStage(animal, level) {
  return animal.growth_stages.find((stage) => stage.level === level) || animal.growth_stages[0]
}

export function getRelationshipStatus(affection) {
  return relationshipStages.reduce(
    (current, stage) => (affection >= stage.minAffection ? stage : current),
    relationshipStages[0],
  )
}

export function buildAnimalProfile(animalId, growth = defaultGrowth) {
  const animal = getAnimalById(animalId)
  const level = getLevel(growth.exp)
  return {
    ...animal,
    growth_level: level,
    current_stage: getAnimalStage(animal, level),
    relationship_status: getRelationshipStatus(growth.affection),
  }
}

export function buildGrowthSummary(growth = defaultGrowth) {
  const level = getLevel(growth.exp)
  const nextMilestones = milestoneCatalog.map((milestone) => ({
    ...milestone,
    reached: growth.streak_days >= milestone.threshold,
    claimed: (growth.claimed_milestones ?? []).includes(milestone.key),
  }))

  return {
    level,
    routeKey: growth.route_key,
    routeLabel:
      animals.find((animal) => animal.growth_route.key === growth.route_key)?.growth_route.label ||
      '成长路线',
    habitatScore: growth.habitat_score ?? 0,
    milestones: nextMilestones,
    availableRewards: nextMilestones.filter((item) => item.reached && !item.claimed),
  }
}

export function buildHomeState(home = defaultHome) {
  const theme = getThemeById(home.theme_id)
  const rooms = ['lounge', 'sleep', 'studio', 'outdoor'].map((zone) => ({
    zone,
    label: zoneLabelMap[zone],
    items: (home.placed_items?.[zone] ?? [])
      .map((itemId) => getFurnitureById(itemId))
      .filter(Boolean),
  }))
  const inventoryItems = (home.inventory ?? []).map((itemId) => getFurnitureById(itemId)).filter(Boolean)

  return {
    ...home,
    theme,
    rooms,
    inventoryItems,
  }
}

const zoneLabelMap = {
  lounge: '会客角',
  sleep: '休息区',
  studio: '学习区',
  outdoor: '户外区',
}

export function createLocalReply(animal, emotion, text, relationshipStatusKey = 'familiar') {
  const strategyMap = {
    sadness: animal.reply_strategies.sad,
    anxiety: animal.reply_strategies.anxious,
    loneliness: animal.reply_strategies.lonely,
    joy: animal.reply_strategies.happy,
    anger: animal.reply_strategies.angry,
    fatigue: animal.reply_strategies.tired,
    calm: animal.reply_strategies.neutral,
    overwhelm: animal.reply_strategies.tired,
  }
  const prefix = strategyMap[emotion] || animal.reply_strategies.neutral
  const closers = {
    stranger: '如果你愿意，我会继续听。',
    familiar: '你不用组织得很完美，我会继续听。',
    bonded: '你可以更放心一点把感受交给我。',
    partner: '我们可以一起把这件事慢慢说完整。',
    spirit: '我会一直在这边，陪你把情绪安稳落下来。',
  }
  return `${prefix} 你刚刚提到“${text.slice(0, 18)}${text.length > 18 ? '...' : ''}”。${closers[relationshipStatusKey] || closers.familiar}`
}

export function applyGrowthRewards(currentGrowth, emotion, source = 'chat') {
  const rewardMap = {
    chat: { exp: 18, affection: 5, habitat: 2, coins: 4 },
    emotion: { exp: 12, affection: 3, habitat: 0, coins: 3 },
    checkin: { exp: 10, affection: 2, habitat: 0, coins: 10 },
    home: { exp: 14, affection: 2, habitat: 5, coins: 0 },
  }
  const sourceReward = rewardMap[source] || rewardMap.chat
  const emotionBonus = emotion !== 'calm' ? 12 : 0

  return {
    growth: {
      ...currentGrowth,
      exp: currentGrowth.exp + sourceReward.exp + emotionBonus,
      affection: currentGrowth.affection + sourceReward.affection + (emotion !== 'calm' ? 3 : 0),
      habitat_score: (currentGrowth.habitat_score ?? 0) + sourceReward.habitat,
      tasks: {
        ...currentGrowth.tasks,
        [source]: true,
        emotion: currentGrowth.tasks.emotion || emotion !== 'calm',
      },
    },
    reward: {
      exp: sourceReward.exp + emotionBonus,
      affection: sourceReward.affection + (emotion !== 'calm' ? 3 : 0),
      coins: sourceReward.coins,
      habitat: sourceReward.habitat,
    },
  }
}

export function purchaseFurniture(home, user, itemId) {
  const item = getFurnitureById(itemId)
  if (!item) throw new Error('家具不存在')
  if ((home.inventory ?? []).includes(itemId)) throw new Error('家具已拥有')
  if (user.coins < item.price) throw new Error('金币不足')

  return {
    nextHome: {
      ...home,
      comfort_score: home.comfort_score + item.comfort,
      coins_spent: home.coins_spent + item.price,
      inventory: [...home.inventory, itemId],
    },
    nextCoins: user.coins - item.price,
    purchasedItem: item,
  }
}

export function placeFurniture(home, itemId, zone) {
  const item = getFurnitureById(itemId)
  if (!item) throw new Error('家具不存在')
  if (item.zone !== zone) throw new Error('家具区域不匹配')
  if (!(home.inventory ?? []).includes(itemId)) throw new Error('尚未拥有该家具')

  const nextPlaced = structuredClone(home.placed_items ?? defaultHome.placed_items)
  if (!nextPlaced[zone].includes(itemId)) {
    nextPlaced[zone].push(itemId)
  }

  return {
    ...home,
    placed_items: nextPlaced,
  }
}

export function switchHomeTheme(home, growth, themeId) {
  const theme = getThemeById(themeId)
  if (getLevel(growth.exp) < theme.unlockAt) {
    throw new Error('当前等级还未解锁该主题')
  }

  const unlocked = new Set(home.unlocked_scenes ?? [])
  unlocked.add(themeId)

  return {
    ...home,
    theme_id: themeId,
    unlocked_scenes: [...unlocked],
  }
}

export function claimMilestoneReward(growth, user, home, milestoneKey) {
  const milestone = milestoneCatalog.find((item) => item.key === milestoneKey)
  if (!milestone) throw new Error('里程碑不存在')
  if ((growth.claimed_milestones ?? []).includes(milestoneKey)) {
    throw new Error('奖励已领取')
  }
  if ((growth.streak_days ?? 0) < milestone.threshold) {
    throw new Error('尚未达成里程碑')
  }

  const inventory = new Set(home.inventory ?? [])
  for (const itemId of milestone.reward.furnitureIds ?? []) {
    inventory.add(itemId)
  }

  const scenes = new Set(home.unlocked_scenes ?? [])
  if (milestone.reward.theme) scenes.add(milestone.reward.theme)

  return {
    growth: {
      ...growth,
      claimed_milestones: [...(growth.claimed_milestones ?? []), milestoneKey],
      unlocked_rewards: [...(growth.unlocked_rewards ?? []), milestoneKey],
    },
    user: {
      ...user,
      coins: user.coins + (milestone.reward.coins ?? 0),
    },
    home: {
      ...home,
      inventory: [...inventory],
      unlocked_scenes: [...scenes],
    },
    milestone,
  }
}
