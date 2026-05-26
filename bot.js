const { Telegraf, Markup } = require('telegraf')
const fs = require('fs')
const path = require('path')

const bot = new Telegraf('8892676008:AAFYWmPckUMcQsouqoR0vk6Sg7WMHdHe5ZE')

bot.start(async (ctx) => {
    const imagePath = path.join(__dirname, 'image.jpg')

    if (!fs.existsSync(imagePath)) {
        return ctx.reply('❌ Картинка image.jpg не найдена')
    }

    await ctx.replyWithPhoto(
        {
            source: fs.createReadStream(imagePath)
        },
        {
            caption: `
🛍 Добро пожаловать в Kidik Market

💎 СИСТЕМА БОНУСОВ KIDIK MARKET

🎁 Дополнительные гемы
⚡ Эксклюзивные бонусы
🔥 Специальные предложения
💚 Подарки постоянным клиентам

🚀 Каждая покупка делает ваш аккаунт ещё выгоднее

⚡ Моментальная выдача
🛡️ Гарантия 24/7
`,
            ...Markup.keyboard([
                ['🛍 Каталог'],
                ['👤 Профиль', '📞 Поддержка'],
                ['🛒 Корзина']
            ]).resize()
        }
    )
})

bot.hears('🛍 Каталог', async (ctx) => {
    await ctx.reply(
        `
🛍 KIDIK MARKET

Выберите категорию 👇
        `,
        Markup.inlineKeyboard([
            [
                Markup.button.callback('💎 Гемы', 'gems')
            ],
            [
                Markup.button.callback('🎟️ Brawl Pass', 'pass')
            ]
        ])
    )
})

bot.action('gems', async (ctx) => {
    const products = [
        {
            image: '1image.jpg',
            title: '💚 30 гемов',
            price: '199₽',
            bonus: '+3',
            action: 'buy_30'
        },
        {
            image: '2image.jpg',
            title: '💚 80 гемов',
            price: '399₽',
            bonus: '+8',
            action: 'buy_80'
        },
        {
            image: '3image.jpg',
            title: '💚 170 гемов',
            price: '799₽',
            bonus: '+17',
            action: 'buy_170'
        },
        {
            image: '4image.jpg',
            title: '💚 360 гемов',
            price: '1590₽',
            bonus: '+36',
            action: 'buy_360'
        },
        {
            image: '5image.jpg',
            title: '💚 950 гемов',
            price: '3790₽',
            bonus: '+95',
            action: 'buy_950'
        },
        {
            image: '6image.jpg',
            title: '💚 2000 гемов',
            price: '7490₽',
            bonus: '+200',
            action: 'buy_2000'
        }
    ]

    for (const product of products) {
        await ctx.replyWithPhoto(
            {
                source: fs.createReadStream(
                    path.join(__dirname, product.image)
                )
            },
            {
                caption: `
${product.title}

💵 Цена: ${product.price}
🎁 Бонус: ${product.bonus}

💎 СИСТЕМА БОНУСОВ KIDIK MARKET

🎁 Дополнительные гемы
⚡ Эксклюзивные бонусы
🔥 Специальные предложения
💚 Подарки постоянным клиентам

🚀 Каждая покупка делает ваш аккаунт ещё выгоднее

⚡ Моментальная выдача
🛡️ Гарантия 24/7
                `,
                ...Markup.inlineKeyboard([
                    [
                        Markup.button.callback(
                            `Купить • ${product.price}`,
                            product.action
                        )
                    ]
                ])
            }
        )
    }
})

bot.action('pass', async (ctx) => {
    await ctx.replyWithPhoto(
        {
            source: fs.createReadStream(
                path.join(__dirname, 'image.jpg')
            )
        },
        {
            caption: `
🎟️ BRAWL PASS

🔥 Полный боевой пропуск
💵 Цена: 899₽

💎 СИСТЕМА БОНУСОВ KIDIK MARKET

🎁 Дополнительные гемы
⚡ Эксклюзивные бонусы
🔥 Специальные предложения
💚 Подарки постоянным клиентам

🚀 Каждая покупка делает ваш аккаунт ещё выгоднее

⚡ Моментальная выдача
🛡️ Гарантия 24/7
            `,
            ...Markup.inlineKeyboard([
                [
                    Markup.button.callback(
                        'Купить • 899₽',
                        'buy_pass'
                    )
                ]
            ])
        }
    )
})

bot.action('buy_pass', (ctx) => {
    ctx.reply(`
✅ Brawl Pass добавлен

🎟️ Brawl Pass
💵 Цена: 899₽

📞 Для покупки:
👉 @yourusername
    `)
})

bot.hears('🛒 Корзина', (ctx) => {
    ctx.reply(`
🛒 Корзина пока пустая

Добавьте товары из каталога 💚
    `)
})

bot.hears('👤 Профиль', (ctx) => {
    ctx.reply(`
👤 Профиль пользователя

🆔 ID: ${ctx.from.id}
👤 Имя: ${ctx.from.first_name}

🛍 Спасибо за использование Kidik Market
    `)
})

bot.hears('📞 Поддержка', (ctx) => {
    ctx.reply(`
📞 Поддержка Kidik Market

По всем вопросам:
👉 @yourusername

⏰ Работаем 24/7
⚡ Отвечаем быстро
    `)
})

bot.action('buy_30', (ctx) => {
    ctx.reply(`
✅ Товар добавлен

💚 30 кристаллов
💵 Цена: 199₽
🎁 Бонус: +3

📞 Для покупки напишите: @yourusername
    `)
})

bot.action('buy_80', (ctx) => {
    ctx.reply(`
✅ Товар добавлен

💚 80 кристаллов
💵 Цена: 399₽
🎁 Бонус: +8

📞 Для покупки напишите: @yourusername
    `)
})

bot.action('buy_170', (ctx) => {
    ctx.reply(`
✅ Товар добавлен

💚 170 кристаллов
💵 Цена: 799₽
🎁 Бонус: +17

📞 Для покупки напишите: @yourusername
    `)
})

bot.action('buy_360', (ctx) => {
    ctx.reply(`
✅ Товар добавлен

💚 360 кристаллов
💵 Цена: 1590₽
🎁 Бонус: +36

📞 Для покупки напишите: @yourusername
    `)
})

bot.action('buy_950', (ctx) => {
    ctx.reply(`
✅ Товар добавлен

💚 950 кристаллов
💵 Цена: 3790₽
🎁 Бонус: +95

📞 Для покупки напишите: @yourusername
    `)
})

bot.action('buy_2000', (ctx) => {
    ctx.reply(`
✅ Товар добавлен

💚 2000 кристаллов
💵 Цена: 7490₽
🎁 Бонус: +200

📞 Для покупки напишите: @yourusername
    `)
})

bot.launch()

console.log('Bot started')