// Виртуальный официант. Вопросы и исходные факты.
export const questions = [
    {
        id: "Q01",
        text: "Насколько вы сейчас голодны?",
        conditions: {},
        fact: "hunger",
        options: [
            { label: "Очень голоден", value: "high" },
            { label: "Умеренно голоден", value: "medium" },
            { label: "Хочу перекусить", value: "snack" },
            { label: "Не могу определиться", value: "unknown" }
        ]
    },
    {
        id: "Q02",
        text: "Важно ли избежать тяжести после еды?",
        conditions: { P01: true },
        fact: "heaviness",
        options: [
            { label: "Да, важно", value: "avoid" },
            { label: "Нет, это не принципиально", value: "allow" }
        ]
    },
    {
        id: "Q03",
        text: "Хочется попробовать что-то новое?",
        conditions: { P04: true },
        fact: "novelty",
        options: [
            { label: "Да, хочется разнообразия", value: "careful" },
            { label: "Нет, хочется привычной еды", value: "notImportant" }
        ]
    },
    {
        id: "Q04",
        text: "Что хотелось бы изменить в привычной еде?",
        conditions: { P06: true },
        fact: "noveltyProfile",
        options: [
            { label: "Вкус", value: "newTaste" },
            { label: "Формат блюда", value: "newFormat" }
        ]
    },
    {
        id: "Q05",
        text: "Какой формат сытного блюда вам ближе?",
        conditions: { P07: true },
        fact: "fillingProfile",
        options: [
            { label: "Мясо без плотного гарнира", value: "meatWithoutDough" },
            { label: "Мясо в мягком тесте", value: "juicyFilling" },
            { label: "Другой вариант", value: "other" }
        ]
    },
    {
        id: "Q06",
        text: "Что важнее при выборе сытного блюда?",
        conditions: { P05: true },
        fact: "economy",
        options: [
            { label: "Сэкономить", value: "save" },
            { label: "Получить желаемый вкус", value: "tastePriority" }
        ]
    },
    {
        id: "Q07",
        text: "Что для вас важнее при доставке?",
        conditions: { P08: true },
        fact: "deliveryProfile",
        options: [
            { label: "Сохранить качество блюда", value: "qualityPriority" },
            { label: "Вкус важнее сохранения текстуры", value: "burgerCompromise" }
        ]
    },
    {
        id: "Q08",
        text: "Какой вкус сейчас хочется сильнее?",
        conditions: { P09: true },
        fact: "richTaste",
        options: [
            { label: "Насыщенный сырный", value: "cheese" },
            { label: "Сочный мясной", value: "meatFilling" },
            { label: "Другой вкус", value: "other" }
        ]
    },
    {
        id: "Q09",
        text: "Какой температуры хочется еду?",
        conditions: { P02: true },
        fact: "mediumProfile",
        options: [
            { label: "Горячую", value: "warm" },
            { label: "Прохладную", value: "coldMild" },
            { label: "Без разницы", value: "anyTemperature" }
        ]
    },
    {
        id: "Q10",
        text: "Насколько выраженного вкуса хочется?",
        conditions: { P10: true },
        fact: "warmTaste",
        options: [
            { label: "Нежного и мягкого", value: "mild" },
            { label: "Яркого и насыщенного", value: "intense" }
        ]
    },
    {
        id: "Q11",
        text: "Что сейчас важнее?",
        conditions: { P12: true },
        fact: "intenseProfile",
        options: [
            { label: "Яркость вкуса", value: "brightWithoutHeavyMeal" },
            { label: "Дополнительная сытность", value: "denseModerate" }
        ]
    },
    {
        id: "Q12",
        text: "Какой вкус вам ближе?",
        conditions: { P11: true },
        fact: "anyTaste",
        options: [
            { label: "Нежный рыбно-сливочный", value: "fishCream" },
            { label: "Насыщенный мясной", value: "cheapMeat" },
            { label: "Другой вкус", value: "other" }
        ]
    },
    {
        id: "Q13",
        text: "Какой температуры хочется перекус?",
        conditions: { P03: true },
        fact: "snackProfile",
        options: [
            { label: "Тёплый или горячий", value: "warm" },
            { label: "Прохладный", value: "coldFish" },
            { label: "Без разницы", value: "cheapMeatless" }
        ]
    },
    {
        id: "Q14",
        text: "Какой формат тёплого перекуса ближе?",
        conditions: { P13: true },
        fact: "warmSnackProfile",
        options: [
            { label: "Жидкая еда", value: "liquid" },
            { label: "Плотная еда", value: "denseMeatless" }
        ]
    },
    {
        id: "Q15",
        text: "Чего сейчас хочется больше всего?",
        conditions: { hunger: "unknown" },
        fact: "unknownProfile",
        options: [
            { label: "Хорошо насытиться", value: "cheapFilling" },
            { label: "Согреться", value: "warmLight" },
            { label: "Получить яркие вкусовые ощущения", value: "bright" }
        ]
    },
    {
        id: "Q16",
        text: "Насколько готовы к экспериментам?",
        conditions: { P04: true, novelty: "careful" },
        fact: "noveltyRisk",
        options: [
            { label: "Предпочитаю небольшие изменения", value: "low" },
            { label: "Готов к совсем непривычным вкусам", value: "high" }
        ]
    },
    {
        id: "Q17",
        text: "Как относитесь к остроте?",
        conditions: { P06: true, noveltyProfile: "newTaste" },
        fact: "noveltySpice",
        options: [
            { label: "Немного остроты — хорошо", value: "moderate" },
            { label: "Не люблю острое", value: "none" },
            { label: "Люблю очень острое", value: "hot" }
        ]
    },
    {
        id: "Q18",
        text: "Какой вкус хотелось бы сохранить?",
        conditions: { P06: true, noveltyProfile: "newFormat" },
        fact: "noveltyTaste",
        options: [
            { label: "Привычный мясной вкус", value: "meat" },
            { label: "Другой вкус", value: "other" }
        ]
    },
    {
        id: "Q19",
        text: "Как долго предстоит ждать доставку?",
        conditions: { P08: true, deliveryProfile: "burgerCompromise" },
        fact: "deliveryTime",
        options: [
            { label: "Недолго", value: "short" },
            { label: "Довольно долго", value: "long" },
            { label: "Пока не знаю", value: "unknown" }
        ]
    },
    {
        id: "Q20",
        text: "Какого вкуса сейчас хочется?",
        conditions: { P08: true, deliveryProfile: "burgerCompromise", deliveryTime: "short" },
        fact: "deliveryTaste",
        options: [
            { label: "Мясного с сыром", value: "meatCheese" },
            { label: "Другого", value: "other" }
        ]
    },
    {
        id: "Q21",
        text: "Какой вкус вам ближе?",
        conditions: { P02: true, mediumProfile: "coldMild" },
        fact: "coldTaste",
        options: [
            { label: "Нежный рыбно-сливочный", value: "fishCream" },
            { label: "Другой вкус", value: "other" }
        ]
    },
    {
        id: "Q22",
        text: "Какой вкус вам ближе?",
        conditions: { P12: true },
        fact: "intenseTaste",
        options: [
            { label: "Кислый и острый", value: "sourHot" },
            { label: "Пряный, умеренно острый", value: "spicedModerate" },
            { label: "Другой вкус", value: "other" }
        ]
    },
    {
        id: "Q23",
        text: "Допустима ли тяжёлая пища?",
        conditions: { P11: true, anyTaste: "cheapMeat" },
        fact: "anyHeaviness",
        options: [
            { label: "Да, допустима", value: "allow" },
            { label: "Нет, хочется чего-то полегче", value: "avoid" }
        ]
    },
    {
        id: "Q24",
        text: "Какой вкус вам ближе?",
        conditions: { P03: true, snackProfile: "coldFish" },
        fact: "snackColdTaste",
        options: [
            { label: "Нежный рыбно-сливочный", value: "fishCream" },
            { label: "Другой вкус", value: "other" }
        ]
    },
    {
        id: "Q25",
        text: "Что удобнее для перекуса?",
        conditions: { P03: true, snackProfile: "cheapMeatless" },
        fact: "snackFormat",
        options: [
            { label: "Плотная еда", value: "dense" },
            { label: "Жидкая еда", value: "liquid" }
        ]
    },
    {
        id: "Q26",
        text: "Хочется ли мяса?",
        conditions: { P03: true, snackProfile: "cheapMeatless", snackFormat: "dense" },
        fact: "snackMeat",
        options: [
            { label: "Нет, можно без мяса", value: "no" },
            { label: "Да, хочется мяса", value: "yes" }
        ]
    },
    {
        id: "Q27",
        text: "Какой вкус хочется?",
        conditions: { P13: true, warmSnackProfile: "liquid" },
        fact: "warmSnackTaste",
        options: [
            { label: "Нежный и мягкий", value: "mild" },
            { label: "Кислый и острый", value: "bright" },
            { label: "Другой вкус", value: "other" }
        ]
    },
    {
        id: "Q28",
        text: "Хочется ли мяса?",
        conditions: { P13: true, warmSnackProfile: "denseMeatless" },
        fact: "warmSnackMeat",
        options: [
            { label: "Нет, можно без мяса", value: "no" },
            { label: "Да, хочется мяса", value: "yes" }
        ]
    },
    {
        id: "Q29",
        text: "Важно ли избежать тяжести после еды?",
        conditions: { hunger: "unknown", unknownProfile: "cheapFilling" },
        fact: "unknownHeaviness",
        options: [
            { label: "Нет, тяжёлая пища допустима", value: "allow" },
            { label: "Да, важно", value: "avoid" }
        ]
    },
    {
        id: "Q30",
        text: "Какой вкус вам ближе?",
        conditions: { hunger: "unknown", unknownProfile: "warmLight" },
        fact: "unknownWarmTaste",
        options: [
            { label: "Нежный и мягкий", value: "mild" },
            { label: "Другой вкус", value: "other" }
        ]
    },
    {
        id: "Q31",
        text: "Какой яркий вкус хотелось бы?",
        conditions: { hunger: "unknown", unknownProfile: "bright" },
        fact: "unknownTaste",
        options: [
            { label: "Кислый и острый", value: "sourHot" },
            { label: "Другой вкус", value: "other" }
        ]
    },
];
