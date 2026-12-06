// Виртуальный официант. Продукционная база знаний.
export const rules = [
    {
        id: "R01",
        conditions: { hunger: "high" },
        conclusion: { P01: true },
        explanation: "При сильном голоде требуется высокая сытность блюда."
    },
    {
        id: "R02",
        conditions: { hunger: "medium" },
        conclusion: { P02: true },
        explanation: "При умеренном голоде достаточно средней сытности, но допустима и высокая."
    },
    {
        id: "R03",
        conditions: { hunger: "snack" },
        conclusion: { P03: true },
        explanation: "Для перекуса высокая сытность не обязательна."
    },
    {
        id: "R04",
        conditions: { P01: true, heaviness: "avoid" },
        conclusion: { P04: true },
        explanation: "Сытность и тяжесть — разные характеристики: нужно сытное блюдо умеренной тяжести."
    },
    {
        id: "R05",
        conditions: { P01: true, heaviness: "allow" },
        conclusion: { P05: true },
        explanation: "При сильном голоде допустимы сытные блюда разной тяжести."
    },
    {
        id: "R06",
        conditions: { P04: true, novelty: "careful", noveltyRisk: "low" },
        conclusion: { P06: true },
        explanation: "Небольшое изменение привычного вкуса или формата позволяет разнообразить выбор без резкого эксперимента."
    },
    {
        id: "R07",
        conditions: { P04: true, novelty: "notImportant" },
        conclusion: { P07: true },
        explanation: "При предпочтении привычной еды выбор определяется желаемым форматом сытного блюда."
    },
    {
        id: "R08",
        conditions: { P06: true, noveltyProfile: "newTaste", noveltySpice: "moderate" },
        conclusion: { recommendation: "D08" },
        explanation: "Вок сочетает знакомые ингредиенты с пряным соусом и умеренной остротой при высокой сытности."
    },
    {
        id: "R09",
        conditions: { P06: true, noveltyProfile: "newFormat", noveltyTaste: "meat" },
        conclusion: { recommendation: "D05" },
        explanation: "Хинкали позволяют изменить формат блюда, сохранив знакомый мясной вкус."
    },
    {
        id: "R10",
        conditions: { P07: true, fillingProfile: "meatWithoutDough" },
        conclusion: { recommendation: "D03" },
        explanation: "Куриный шашлык с овощами обеспечивает сытность за счёт мяса без плотного гарнира или теста."
    },
    {
        id: "R11",
        conditions: { P07: true, fillingProfile: "juicyFilling" },
        conclusion: { recommendation: "D05" },
        explanation: "Хинкали сочетают мясную начинку, мягкое тесто и высокую сытность."
    },
    {
        id: "R12",
        conditions: { P05: true, economy: "save" },
        conclusion: { P08: true },
        explanation: "При сильном голоде и приоритете экономии нужно доступное полноценное блюдо, а не просто дешёвый перекус."
    },
    {
        id: "R13",
        conditions: { P05: true, economy: "tastePriority" },
        conclusion: { P09: true },
        explanation: "Приоритет вкуса позволяет выбирать сытное блюдо по вкусовым предпочтениям в пределах бюджета."
    },
    {
        id: "R14",
        conditions: { P08: true, deliveryProfile: "qualityPriority" },
        conclusion: { recommendation: "D07" },
        explanation: "Плов сочетает высокую сытность, доступную стоимость и хорошую устойчивость к перевозке в нашей модели."
    },
    {
        id: "R15",
        conditions: { P08: true, deliveryProfile: "burgerCompromise", deliveryTime: "short", deliveryTaste: "meatCheese" },
        conclusion: { recommendation: "D10" },
        explanation: "При короткой доставке и приоритете мясного вкуса с сыром чизбургер допустим, несмотря на риск изменения текстуры."
    },
    {
        id: "R16",
        conditions: { P09: true, richTaste: "cheese" },
        conclusion: { recommendation: "D06" },
        explanation: "Хачапури по-аджарски обеспечивает высокую сытность и выраженный сырный вкус."
    },
    {
        id: "R17",
        conditions: { P09: true, richTaste: "meatFilling" },
        conclusion: { recommendation: "D05" },
        explanation: "Хинкали подходят для сытного приёма пищи с приоритетом сочного мясного вкуса."
    },
    {
        id: "R18",
        conditions: { P02: true, mediumProfile: "warm" },
        conclusion: { P10: true },
        explanation: "При умеренном голоде и желании горячей еды рассматриваем горячие блюда."
    },
    {
        id: "R19",
        conditions: { P02: true, mediumProfile: "coldMild", coldTaste: "fishCream" },
        conclusion: { recommendation: "D09" },
        explanation: "Роллы Филадельфия подходят при умеренном голоде, предпочтении прохладной еды и нежного рыбно-сливочного вкуса."
    },
    {
        id: "R20",
        conditions: { P02: true, mediumProfile: "anyTemperature" },
        conclusion: { P11: true },
        explanation: "Если температура не важна, основным критерием становится вкусовой профиль."
    },
    {
        id: "R21",
        conditions: { P10: true, warmTaste: "mild" },
        conclusion: { recommendation: "D01" },
        explanation: "Тукмас сочетает горячий бульон, нежный вкус и умеренную сытность."
    },
    {
        id: "R22",
        conditions: { P10: true, warmTaste: "intense" },
        conclusion: { P12: true },
        explanation: "Выраженность вкуса и сытность — разные потребности, поэтому уточняем приоритет и вкусовой профиль."
    },
    {
        id: "R23",
        conditions: { P12: true, intenseProfile: "brightWithoutHeavyMeal", intenseTaste: "sourHot" },
        conclusion: { recommendation: "D02" },
        explanation: "Том-ям даёт яркий кислый и острый вкус без необходимости выбирать блюдо максимальной сытности."
    },
    {
        id: "R24",
        conditions: { P12: true, intenseProfile: "denseModerate", intenseTaste: "spicedModerate" },
        conclusion: { recommendation: "D08" },
        explanation: "Вок сочетает пряный вкус, умеренную остроту и высокую сытность."
    },
    {
        id: "R25",
        conditions: { P11: true, anyTaste: "fishCream" },
        conclusion: { recommendation: "D09" },
        explanation: "При отсутствии требований к температуре Филадельфия подходит благодаря нежному рыбно-сливочному вкусу."
    },
    {
        id: "R26",
        conditions: { P11: true, anyTaste: "cheapMeat", anyHeaviness: "allow" },
        conclusion: { recommendation: "D07" },
        explanation: "Плов даёт насыщенный мясной вкус и высокую сытность при относительно небольшой стоимости, если тяжесть допустима."
    },
    {
        id: "R27",
        conditions: { P03: true, snackProfile: "warm" },
        conclusion: { P13: true },
        explanation: "Для тёплого перекуса предпочтительны блюда умеренной сытности."
    },
    {
        id: "R28",
        conditions: { P03: true, snackProfile: "coldFish", snackColdTaste: "fishCream" },
        conclusion: { recommendation: "D09" },
        explanation: "Филадельфия подходит для прохладного перекуса с нежным рыбно-сливочным вкусом."
    },
    {
        id: "R29",
        conditions: { P03: true, snackProfile: "cheapMeatless", snackFormat: "dense", snackMeat: "no" },
        conclusion: { recommendation: "D04" },
        explanation: "При небольшом голоде плотный перекус без мяса может быть доступной альтернативой полноценному мясному блюду."
    },
    {
        id: "R30",
        conditions: { P13: true, warmSnackProfile: "liquid", warmSnackTaste: "mild" },
        conclusion: { recommendation: "D01" },
        explanation: "Тукмас подходит для тёплого жидкого перекуса с нежным вкусом."
    },
    {
        id: "R31",
        conditions: { P13: true, warmSnackProfile: "denseMeatless", warmSnackMeat: "no" },
        conclusion: { recommendation: "D04" },
        explanation: "Кыстыбый подходит для тёплого плотного перекуса без мяса."
    },
    {
        id: "R32",
        conditions: { P13: true, warmSnackProfile: "liquid", warmSnackTaste: "bright" },
        conclusion: { recommendation: "D02" },
        explanation: "Том-ям позволяет получить яркие кислые и острые вкусовые ощущения в формате супа."
    },
    {
        id: "R33",
        conditions: { hunger: "unknown", unknownProfile: "cheapFilling", unknownHeaviness: "allow" },
        conclusion: { recommendation: "D07" },
        explanation: "Если степень голода не определена, но хочется насытиться и тяжесть допустима, плов — доступный сытный вариант."
    },
    {
        id: "R34",
        conditions: { hunger: "unknown", unknownProfile: "warmLight", unknownWarmTaste: "mild" },
        conclusion: { recommendation: "D01" },
        explanation: "Если хочется согреться и получить нежный вкус, подходит лёгкий куриный бульон с лапшой."
    },
    {
        id: "R35",
        conditions: { hunger: "unknown", unknownProfile: "bright", unknownTaste: "sourHot" },
        conclusion: { recommendation: "D02" },
        explanation: "Если степень голода неизвестна, но хочется яркого кислого и острого вкуса, подходит том-ям."
    },
];
