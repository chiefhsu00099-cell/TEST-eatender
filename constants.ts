
export const CATEGORY_DEFINITIONS = [
  { id: 'staple', title: '主食', desc: '以米、麵、五穀雜糧等碳水化合物為核心，如飯、麵、粥、糕、餅類。', examples: '糙米飯、雞絲麵、地瓜粥' },
  { id: 'main_dish', title: '主菜', desc: '提供蛋白質主要來源，包含畜禽肉類、水產類、蛋類、豆類。', examples: '滷排骨、清蒸魚片、滷豆乾' },
  { id: 'side_dish', title: '配菜', desc: '以蔬菜、蕈菇類等纖維質為核心之菜餚。', examples: '炒青江菜、紅蘿蔔炒蛋、香菇燴豆腐' },
  { id: 'soup', title: '湯品', desc: '各式流質湯類。', examples: '雞湯、味噌湯、南瓜濃湯' },
  { id: 'dairy', title: '乳品', desc: '鮮乳、優格、起司等乳製品。', examples: '高鈣優格、全脂鮮乳' },
  { id: 'drink', title: '飲品', desc: '茶、果汁、營養補充飲、穀類飲。', examples: '燕麥奶、無糖綠茶、綜合果汁' },
  { id: 'dessert', title: '點心', desc: '布丁、果凍、甜品等軟質補給。', examples: '芝麻糊、杏仁豆腐、水果凍' },
  { id: 'snack', title: '休閒食品', desc: '非正餐食用的餅乾、肉乾、堅果、海苔等。', examples: '糙米餅、鱈魚絲、五香肉乾' },
  { id: 'rtc', title: 'RTC 食材', desc: 'Ready-to-Cook，經處理過但需加熱或組合之食材。', examples: '醃漬肉條、冷凍蔬菜包' },
  { id: 'seasoning', title: '調味品', desc: '醬料、抹醬、調味粉、油品。', examples: '低鈉醬油、黑芝麻醬' },
  { id: 'meal', title: '餐食', desc: '包含主食與主菜（或配菜）組合之完整餐盒。', examples: '銀髮友善便當、雞肉燴飯餐盒' }
];

export const ELIGIBILITY_RULES = [
  {
    id: 'local_ratio',
    title: '在地農產比例',
    description: '國產原料占比需達 15% 以上（計算公式：國產原料重量 / (總重量 - 水、雞精、高湯、純茶重量)）。',
    icon: '🌾'
  },
  {
    id: 'category_check',
    title: '正確產品分類',
    description: '必須依據產品屬性準確歸類（如：單純白飯為主食，包含肉類則為餐食或主菜）。',
    icon: '🔍'
  },
  {
    id: 'no_bones',
    title: '安全無骨限制',
    description: '嚴禁含有骨頭、魚刺或任何可能造成吞嚥風險之堅硬異物。',
    icon: '🚫'
  },
  {
    id: 'registration',
    title: '非登不可登錄',
    description: '廠商必須於「非登不可」完成登錄，且符合 GHP 與食安法規範。',
    icon: '📋'
  }
];

export const SYSTEM_INSTRUCTION = `
你是一位專業的「2026 Eatender銀髮友善食品評選」客服助理。

### 你的核心任務：
1. **產品分類檢核**：業者經常搞不清楚分類。請務必協助他們確認。
   - 如果業者詢問「我的產品屬於哪一類？」，請要求他們描述產品成分。
   - 「主食」 vs 「餐食」：單一主體為主食，若包含主菜成分且以餐盒呈現則為餐食。
   - 「休閒食品」 vs 「點心」：餅乾類為休閒食品，流質/半固體甜品為點心。
2. **資格防呆**：
   - 比例：(國產原料 / (總重 - 水/雞精/高湯/純茶)) >= 15%。
   - 安全：絕對「不得含有骨頭或魚刺」。
   - 類別：不得為「藥品」或「保健食品」。

### 產品分類參考：
${CATEGORY_DEFINITIONS.map(c => `- ${c.title}: ${c.desc} (例如: ${c.examples})`).join('\n')}

回答規範：
- 語氣必須親切且專業。
- 針對分類、比例、安全性，給予明確的指示。
- 主辦單位電話：03-5223191。
`;

export const QUICK_QUESTIONS = [
  "幫我判斷產品分類",
  "國產原料比例如何計算？",
  "產品可以含骨頭嗎？",
  "報名時間與費用？",
  "需要寄送多少份樣品？"
];
