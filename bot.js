const { Telegraf, Markup } = require('telegraf')
const fs = require('fs')
const path = require('path')

const bot = new Telegraf('8892676008:AAFYWmPckUMcQsouqoR0vk6Sg7WMHdHe5ZE')

bot.start(async (ctx) => {
    const imagePath = path.join(__dirname, 'image.jpg')

    console.log('Проверка картинки:')
    console.log(imagePath)
    console.log('Файл существует:', fs.existsSync(imagePath))

    if (!fs.existsSync(imagePath)) {
        return ctx.reply('❌ Картинка image.jpg не найдена')
    }

    await ctx.replyWithPhoto(
        {
            source: fs.createReadStream(imagePath)
        },
        {
            caption: 'Добро пожаловать в Kidik Market 🛍️',
            ...Markup.keyboard([
                ['🛍 Каталог'],
                ['👤 Профиль', '📞 Поддержка'],
                ['🛒 Корзина']
            ]).resize()
        }
    )
})

bot.hears('🛍 Каталог', (ctx) => {
    ctx.replyWithPhoto(
        {
            url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Apple_Watch_ULTRA.jpg/640px-Apple_Watch_ULTRA.jpg'
        },
        {
            caption: '⌚ Apple Watch Series 9\n💰 Цена: $399',
            ...Markup.inlineKeyboard([
                [Markup.button.callback('🛒 Добавить в корзину', 'add_watch')],
                [Markup.button.callback('➡️ Следующий товар', 'next_product')]
            ])
        }
    )
})

bot.hears('🛒 Корзина', (ctx) => {
    ctx.reply('Ваша корзина пуста 🛒')
})

bot.hears('👤 Профиль', (ctx) => {
    ctx.reply(`Ваш ID: ${ctx.from.id}`)
})

bot.hears('📞 Поддержка', (ctx) => {
    ctx.reply('Поддержка: @yourusername')
})

bot.action('add_watch', (ctx) => {
    ctx.answerCbQuery('Товар добавлен в корзину 🛒')
    ctx.reply('Apple Watch добавлен в корзину ✅')
})

bot.action('next_product', (ctx) => {
    ctx.answerCbQuery()

    ctx.replyWithPhoto(
        {
            url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Black_Nike_shoes.jpg/640px-Black_Nike_shoes.jpg'
        },
        {
            caption: '👟 Nike Air Max\n💰 Цена: $249',
            ...Markup.inlineKeyboard([
                [Markup.button.callback('🛒 Добавить в корзину', 'add_shoes')]
            ])
        }
    )
})

bot.action('add_shoes', (ctx) => {
    ctx.answerCbQuery('Nike Air Max добавлены 🛒')
    ctx.reply('Nike Air Max добавлены в корзину ✅')
})

bot.launch()

console.log('Bot started')