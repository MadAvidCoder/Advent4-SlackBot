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
        await say(
            `Run, run as fast as you can, you'll never catch me, I'm the GINGERBREAD MAN! :gingerbread-man:`,
        );
    });

    await app.start(process.env.PORT || 3000);
    app.logger.info("Gingebread man is running! (haha get it)");
})();
