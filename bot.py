
import os
from telegram import (
    Update,
    InlineKeyboardButton,
    InlineKeyboardMarkup,
    WebAppInfo
)
from telegram.ext import (
    Application,
    CommandHandler,
    ContextTypes
)

BOT_TOKEN = os.getenv("BOT_TOKEN")

# Replace this with your published HTTPS website URL
WEB_APP_URL = "https://mahammedh369-spec.github.io/-I_AI_platform_bot/"

async def start(
    update: Update,
    context: ContextTypes.DEFAULT_TYPE
):
    keyboard = [
        [
            InlineKeyboardButton(
                "📖 Open ILM & IMAN",
                web_app=WebAppInfo(url=WEB_APP_URL)
            )
        ],
        [
            InlineKeyboardButton(
                "📚 Courses",
                callback_data="courses"
            )
        ]
    ]

    reply_markup = InlineKeyboardMarkup(keyboard)

    await update.message.reply_text(
        "السلام عليكم ورحمة الله وبركاته\n\n"
        "Welcome to ILM & IMAN 📖🤍\n\n"
        "Learn Islam, increase your knowledge "
        "and strengthen your faith.\n\n"
        "Knowledge • Faith • Character",
        reply_markup=reply_markup
    )

async def help_command(
    update: Update,
    context: ContextTypes.DEFAULT_TYPE
):
    await update.message.reply_text(
        "Welcome to ILM & IMAN Support 📖🤍\n"
        "Use /start to open the learning platform."
    )

def main():
    if not BOT_TOKEN:
        raise RuntimeError("BOT_TOKEN environment variable is missing.")

    app = Application.builder().token(BOT_TOKEN).build()

    app.add_handler(CommandHandler("start", start))
    app.add_handler(CommandHandler("help", help_command))

    print("ILM & IMAN Bot is running...")

    app.run_polling()

if __name__ == "__main__":
    main()
