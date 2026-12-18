import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event("member_joined_channel", async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`Welcome to the bakery, <@${event.user}>!`);
        }
    });
    app.message(/.*catch him.*/i, async ({ message, say }) => {
        if (
            message.subtype === undefined ||
            message.subtype === "bot_message" ||
            message.subtype === "file_share" ||
            message.subtype === "thread_broadcast"
        ) {
            await say(
                `Run, run as fast as you can, you'll never catch me, I'm the G̵͖̗̬̈ï̶̤̭͊̍ň̵̳̿̾̄ḡ̸̼͒͘e̵̺̿ŕ̵̲̽b̷̬͗͐͊̃r̶̼̰͛̾̽͂ẻ̷̝̣ͅä̷̭́d̷̞͍̆́̑͜͝ ̴̭̹̀̒̃M̷͈̓͒̕a̶͈̻̐n̶͓̚! :gingerbread-man:`,
            );
        }
    });

    app.message(
        /.*(cook)|(bake)|(oven).*/i,
        async ({ message, say, client }) => {
            client.reactions.add({
                channel: message.channel,
                name: "runner",
                timestamp: message.ts,
            });
        },
    );
    app.message(/.*(ginger).*/i, async ({ message, say, client }) => {
        client.reactions.add({
            channel: message.channel,
            name: "gingerbread-man",
            timestamp: message.ts,
        });
    });
    app.message(/.*(catch).*/i, async ({ message, say, client }) => {
        client.reactions.add({
            channel: message.channel,
            name: "gingerbread-man-cooked",
            timestamp: message.ts,
        });
    });

    app.command("/bake", async ({ command, ack, respond }) => {
        await ack();

        await respond({
            text: "NOOOO DON'T COOK ME PLS :heavysob::heavysob::gingerbread-man-cooked:",
            blocks: [
                {
                    type: "section",
                    block_id: "section567",
                    text: {
                        type: "mrkdwn",
                        text: "NOOOO DON'T COOK ME PLS :heavysob::heavysob::gingerbread-man-cooked:",
                    },
                    accessory: {
                        type: "image",
                        image_url:
                            "https://cdn.hackclub.com/01a28935-25d7-7da4-bca0-6bdc052929e4/gingerbread_man_alt.png",
                        alt_text: "mwahahaha",
                    },
                },
            ],
        });
    });

    await app.start(process.env.PORT || 3000);
    app.logger.info("Gingebread man is running! (haha get it)");
})();
