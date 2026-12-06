
// Продукционная база знаний экспертной системы
// "Виртуальный официант"

export const rules = [

    // НАЧАЛЬНОЕ ОПРЕДЕЛЕНИЕ ПОТРЕБНОСТИ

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
        explanation: "Для небольшого перекуса высокая сытность не требуется."
    },

    // ВЕТВЬ A. СИЛЬНЫЙ ГОЛОД

    {
        id: "R04",
        conditions: { P01: true, heaviness: "avoid" },
        conclusion: { P04: true },
        explanation: "Необходимо сытное блюдо, которое не вызывает чрезмерного ощущения тяжести."
    },
    {
        id: "R05",
        conditions: { P01: true, heaviness: "allow" },
        conclusion: { P05: true },
        explanation: "При сильном голоде и отсутствии ограничений по тяжести доступен более широкий выбор сытных блюд."
    },
    {
        id: "R06",
        conditions: { P04: true, novelty: "careful" },
        conclusion: { P06: true },
        explanation: "Чтобы разнообразить питание и снизить риск разочарования, следует сохранить относительно знакомые вкусовые сочетания."
    },
    {
        id: "R07",
        conditions: { P04: true, novelty: "notImportant" },
        conclusion: { P07: true },
        explanation: "Если новизна не является приоритетом, выбор можно основывать на желаемых вкусовых ощущениях."
    },
    {
        id: "R08",
        conditions: { P06: true, noveltyProfile: "newTaste" },
        conclusion: { recommendation: "D08" },
        explanation: "Вок сочетает знакомые ингредиенты с пряным вкусовым профилем, обеспечивая разнообразие при высокой сытности и умеренной тяжести."
    },
    {
        id: "R09",
        conditions: { P06: true, noveltyProfile: "newFormat" },
        conclusion: { recommendation: "D05" },
        explanation: "Хинкали позволяют попробовать другой формат блюда, сохранив относительно привычный мясной вкус и сочность."
    },
    {
        id: "R10",
        conditions: { P07: true, fillingProfile: "meatWithoutDough" },
        conclusion: { recommendation: "D03" },
        explanation: "Куриный шашлык с овощами обеспечивает высокую сытность без необходимости употреблять тесто или плотный гарнир."
    },
    {
        id: "R11",
        conditions: { P07: true, fillingProfile: "juicyFilling" },
        conclusion: { recommendation: "D05" },
        explanation: "Хинкали сочетают высокую сытность, умеренную тяжесть и сочную мясную начинку в тесте."
    },
    {
        id: "R12",
        conditions: { P05: true, economy: "save" },
        conclusion: { P08: true },
        explanation: "При сильном голоде и желании сэкономить необходимо выбирать доступные полноценные блюда, а не просто самые дешевые перекусы."
    },
    {
        id: "R13",
        conditions: { P05: true, economy: "tastePriority" },
        conclusion: { P09: true },
        explanation: "Если экономия не является основным приоритетом, выбор сытного блюда определяется желаемыми вкусовыми ощущениями."
    },
    {
        id: "R14",
        conditions: { P08: true, deliveryProfile: "qualityPriority" },
        conclusion: { recommendation: "D07" },
        explanation: "Плов сочетает высокую сытность, доступную стоимость и хорошую устойчивость к транспортировке."
    },
    {
        id: "R15",
        conditions: { P08: true, deliveryProfile: "burgerCompromise" },
        conclusion: { recommendation: "D10" },
        explanation: "При короткой доставке и приоритете мясного и сырного вкуса чизбургер является допустимым экономичным вариантом, несмотря на возможное ухудшение текстуры."
    },
    {
        id: "R16",
        conditions: { P09: true, richTaste: "cheese" },
        conclusion: { recommendation: "D06" },
        explanation: "Хачапури по-аджарски обеспечивает высокую сытность и выраженный сырно-сливочный вкус."
    },
    {
        id: "R17",
        conditions: { P09: true, richTaste: "meatFilling" },
        conclusion: { recommendation: "D05" },
        explanation: "Хинкали подходят пользователю, который хочет сытное блюдо с сочной мясной начинкой и не ставит экономию на первое место."
    },

    // ВЕТВЬ B. УМЕРЕННЫЙ ГОЛОД

    {
        id: "R18",
        conditions: { P02: true, mediumProfile: "warm" },
        conclusion: { P10: true },
        explanation: "При умеренном голоде и желании согреться следует рассматривать горячие блюда."
    },
    {
        id: "R19",
        conditions: { P02: true, mediumProfile: "coldMild" },
        conclusion: { recommendation: "D09" },
        explanation: "Роллы Филадельфия позволяют удовлетворить умеренный голод без горячего основного блюда и обладают нежным рыбно-сливочным вкусом."
    },
    {
        id: "R20",
        conditions: { P02: true, mediumProfile: "anyTemperature" },
        conclusion: { P11: true },
        explanation: "Если температура блюда не имеет значения, основным критерием становится вкусовой профиль."
    },
    {
        id: "R21",
        conditions: { P10: true, warmTaste: "mild" },
        conclusion: { recommendation: "D01" },
        explanation: "Тукмас сочетает горячий бульон, нежный вкус и достаточную для умеренного голода сытность."
    },
    {
        id: "R22",
        conditions: { P10: true, warmTaste: "intense" },
        conclusion: { P12: true },
        explanation: "При желании получить выраженные вкусовые ощущения необходимо учитывать отношение пользователя к остроте и дополнительной сытности."
    },
    {
        id: "R23",
        conditions: { P12: true, intenseProfile: "brightWithoutHeavyMeal" },
        conclusion: { recommendation: "D02" },
        explanation: "Том-ям обеспечивает выраженные вкусовые ощущения благодаря кислому и острому бульону без необходимости выбирать блюдо максимальной сытности."
    },
    {
        id: "R24",
        conditions: { P12: true, intenseProfile: "denseModerate" },
        conclusion: { recommendation: "D08" },
        explanation: "Вок сочетает насыщенный пряный вкус, умеренную остроту, плотную консистенцию и высокую сытность."
    },
    {
        id: "R25",
        conditions: { P11: true, anyTaste: "fishCream" },
        conclusion: { recommendation: "D09" },
        explanation: "При отсутствии требований к температуре роллы Филадельфия подходят благодаря нежному рыбно-сливочному сочетанию."
    },
    {
        id: "R26",
        conditions: { P11: true, anyTaste: "cheapMeat" },
        conclusion: { recommendation: "D07" },
        explanation: "Плов позволяет получить насыщенный мясной вкус и высокую сытность при относительно небольшой стоимости."
    },

    // ВЕТВЬ C. ЛЕГКИЙ ПЕРЕКУС

    {
        id: "R27",
        conditions: { P03: true, snackProfile: "warm" },
        conclusion: { P13: true },
        explanation: "Если пользователь хочет немного перекусить и согреться, предпочтительны теплые или горячие блюда умеренной сытности."
    },
    {
        id: "R28",
        conditions: { P03: true, snackProfile: "coldFish" },
        conclusion: { recommendation: "D09" },
        explanation: "Роллы Филадельфия подходят для прохладного перекуса с нежным рыбным вкусом."
    },
    {
        id: "R29",
        conditions: { P03: true, snackProfile: "cheapMeatless" },
        conclusion: { recommendation: "D04" },
        explanation: "При небольшом голоде и желании сэкономить необязательно покупать полноценное мясное блюдо. Кыстыбый обеспечивает доступный перекус."
    },
    {
        id: "R30",
        conditions: { P13: true, warmSnackProfile: "liquid" },
        conclusion: { recommendation: "D01" },
        explanation: "Тукмас позволяет согреться и перекусить, сохраняя легкость и нежный вкус."
    },
    {
        id: "R31",
        conditions: { P13: true, warmSnackProfile: "denseMeatless" },
        conclusion: { recommendation: "D04" },
        explanation: "Кыстыбый подходит для теплого перекуса, когда предпочтительна мягкая плотная пища без мяса."
    },
    {
        id: "R32",
        conditions: { P13: true, warmSnackProfile: "bright" },
        conclusion: { recommendation: "D02" },
        explanation: "Если вкусовые ощущения важнее экономии и максимальной сытности, том-ям позволяет получить яркое сочетание кислоты и остроты."
    },

    // ВЕТВЬ D. НЕОПРЕДЕЛЕННОСТЬ

    {
        id: "R33",
        conditions: { hunger: "unknown", unknownProfile: "cheapFilling" },
        conclusion: { recommendation: "D07" },
        explanation: "Если степень голода не определена, но пользователь хочет сытно и недорого поесть и допускает тяжелую пищу, плов является подходящим вариантом."
    },
    {
        id: "R34",
        conditions: { hunger: "unknown", unknownProfile: "warmLight" },
        conclusion: { recommendation: "D01" },
        explanation: "Если пользователь не определился с голодом, но хочет согреться и избежать тяжести, подходит нежный куриный бульон с лапшой."
    },
    {
        id: "R35",
        conditions: { hunger: "unknown", unknownProfile: "bright" },
        conclusion: { recommendation: "D02" },
        explanation: "Если степень голода неизвестна, но сформировано желание получить яркий кислый и острый вкус, том-ям удовлетворяет эту потребность."
    }
];
