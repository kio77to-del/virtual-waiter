
// База вопросов экспертной системы
// "Виртуальный официант"

export const questions = [

    // НАЧАЛЬНЫЙ ВОПРОС

    {
        id: "Q01",
        text: "Насколько сильно вы сейчас голодны?",
        conditions: {},
        fact: "hunger",
        options: [
            {
                label: "Сильно голоден, хочу полноценно поесть",
                value: "high"
            },
            {
                label: "Умеренно голоден",
                value: "medium"
            },
            {
                label: "Хочу немного перекусить",
                value: "snack"
            },
            {
                label: "Не могу определиться",
                value: "unknown"
            }
        ]
    },

    // ВЕТВЬ A. СИЛЬНЫЙ ГОЛОД

    {
        id: "Q02",
        text: "Хотите избежать тяжести после еды?",
        conditions: { P01: true },
        fact: "heaviness",
        options: [
            {
                label: "Да, хочется сытно поесть без чрезмерной тяжести",
                value: "avoid"
            },
            {
                label: "Тяжелая пища допустима",
                value: "allow"
            }
        ]
    },
    {
        id: "Q03",
        text: "Насколько важно попробовать что-нибудь новое?",
        conditions: { P04: true },
        fact: "novelty",
        options: [
            {
                label: "Хочется разнообразия, но боюсь разочароваться",
                value: "careful"
            },
            {
                label: "Новизна не является приоритетом",
                value: "notImportant"
            }
        ]
    },
    {
        id: "Q04",
        text: "Что именно хотелось бы изменить в привычной еде?",
        conditions: { P06: true },
        fact: "noveltyProfile",
        options: [
            {
                label: "Попробовать новые вкусовые сочетания со знакомой основой. Умеренная острота и специи допустимы",
                value: "newTaste"
            },
            {
                label: "Попробовать другой формат блюда, сохранив привычный мясной вкус и сочность",
                value: "newFormat"
            }
        ]
    },
    {
        id: "Q05",
        text: "За счет чего хотелось бы насытиться?",
        conditions: { P07: true },
        fact: "fillingProfile",
        options: [
            {
                label: "Преимущественно за счет мяса, без теста и плотного гарнира",
                value: "meatWithoutDough"
            },
            {
                label: "За счет сочетания мягкого теста и сочной мясной начинки",
                value: "juicyFilling"
            }
        ]
    },
    {
        id: "Q06",
        text: "Насколько важна экономия при выборе блюда?",
        conditions: { P05: true },
        fact: "economy",
        options: [
            {
                label: "Хочу полноценно поесть и потратить как можно меньше",
                value: "save"
            },
            {
                label: "Готов потратить больше ради желаемого вкуса",
                value: "tastePriority"
            }
        ]
    },
    {
        id: "Q07",
        text: "Что для вас важнее с учетом особенностей доставки?",
        conditions: { P08: true },
        fact: "deliveryProfile",
        options: [
            {
                label: "Сохранение вкуса и качества блюда после транспортировки важнее",
                value: "qualityPriority"
            },
            {
                label: "Доставка будет недолгой, хочется мясного и сырного вкуса, небольшое ухудшение текстуры допустимо",
                value: "burgerCompromise"
            }
        ]
    },
    {
        id: "Q08",
        text: "Какого насыщенного вкуса сейчас больше хочется?",
        conditions: { P09: true },
        fact: "richTaste",
        options: [
            {
                label: "Выраженного сырного и сливочного вкуса",
                value: "cheese"
            },
            {
                label: "Сочной мясной начинки в мягком тесте",
                value: "meatFilling"
            }
        ]
    },

    // ВЕТВЬ B. УМЕРЕННЫЙ ГОЛОД

    {
        id: "Q09",
        text: "Какое ощущение от еды сейчас кажется наиболее привлекательным?",
        conditions: { P02: true },
        fact: "mediumProfile",
        options: [
            {
                label: "Хочется согреться горячей едой",
                value: "warm"
            },
            {
                label: "Хочется холодного блюда с нежным вкусом. Рыбные ингредиенты и высокая стоимость допустимы",
                value: "coldMild"
            },
            {
                label: "Температура блюда не имеет значения",
                value: "anyTemperature"
            }
        ]
    },
    {
        id: "Q10",
        text: "Насколько выраженного вкуса хочется?",
        conditions: { P10: true },
        fact: "warmTaste",
        options: [
            {
                label: "Нежного, мягкого и спокойного вкуса",
                value: "mild"
            },
            {
                label: "Ярких и насыщенных вкусовых ощущений",
                value: "intense"
            }
        ]
    },
    {
        id: "Q11",
        text: "Что важнее: выраженность вкуса или дополнительная сытность?",
        conditions: { P12: true },
        fact: "intenseProfile",
        options: [
            {
                label: "Яркость вкуса важнее максимальной сытности. Кислота, высокая острота и высокая стоимость допустимы",
                value: "brightWithoutHeavyMeal"
            },
            {
                label: "Хочется плотного и сытного блюда с насыщенным вкусом и умеренной остротой",
                value: "denseModerate"
            }
        ]
    },
    {
        id: "Q12",
        text: "Какое вкусовое сочетание вам ближе?",
        conditions: { P11: true },
        fact: "anyTaste",
        options: [
            {
                label: "Нежное рыбно-сливочное сочетание. Высокая стоимость допустима",
                value: "fishCream"
            },
            {
                label: "Насыщенный мясной вкус по доступной цене. Высокая сытность и тяжесть допустимы",
                value: "cheapMeat"
            }
        ]
    },

    // ВЕТВЬ C. ЛЕГКИЙ ПЕРЕКУС

    {
        id: "Q13",
        text: "Чего вам сейчас больше хочется от перекуса?",
        conditions: { P03: true },
        fact: "snackProfile",
        options: [
            {
                label: "Согреться теплой или горячей пищей",
                value: "warm"
            },
            {
                label: "Прохладного блюда с нежным рыбным вкусом. Высокая стоимость допустима",
                value: "coldFish"
            },
            {
                label: "Недорого перекусить плотной пищей без необходимости есть мясо. Температура не принципиальна",
                value: "cheapMeatless"
            }
        ]
    },
    {
        id: "Q14",
        text: "Какие ощущения от теплого перекуса предпочтительнее?",
        conditions: { P13: true },
        fact: "warmSnackProfile",
        options: [
            {
                label: "Легкая жидкая пища с нежным вкусом",
                value: "liquid"
            },
            {
                label: "Мягкая плотная пища без мяса",
                value: "denseMeatless"
            },
            {
                label: "Яркий кислый и острый вкус. Экономия не важна, высокая стоимость допустима",
                value: "bright"
            }
        ]
    },

    // ВЕТВЬ D. НЕОПРЕДЕЛЕННОСТЬ

    {
        id: "Q15",
        text: "Какое из следующих ощущений кажется вам наиболее привлекательным?",
        conditions: { hunger: "unknown" },
        fact: "unknownProfile",
        options: [
            {
                label: "Сытно и недорого поесть. Тяжелая пища допустима",
                value: "cheapFilling"
            },
            {
                label: "Согреться, получить нежный вкус и избежать тяжести",
                value: "warmLight"
            },
            {
                label: "Получить яркие кислые и острые вкусовые ощущения. Высокая стоимость допустима",
                value: "bright"
            }
        ]
    }
];
