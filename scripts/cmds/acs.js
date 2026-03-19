const axios = require("axios");
const fs = require("fs-extra");
const path = require("path");

module.exports = {
  config: {
    name: "acs",
    version: "2.0",
    author: "Tonmoy X Gok",
    countDown: 2,
    role: 0,
    shortDescription: "Cyber Reply",
    longDescription: "Auto hacker-style media response",
    category: "reply",
  },

  onStart: async function () {},

  onChat: async function ({ event, message }) {
    if (!event.body) return;

    const trigger = event.body.toLowerCase().trim();

    if (trigger === "acs") {

      const mediaLinks = [
        "https://files.catbox.moe/ovi0y8.mp4",
        "https://files.catbox.moe/56c13m.mp4",
        "https://files.catbox.moe/jcdom0.mp4",
        "https://files.catbox.moe/di7uim.mp4",
        "https://files.catbox.moe/7inhxp.mp4",
        "https://files.catbox.moe/o5exmv.mp4",
        "https://files.catbox.moe/isirrv.mp4",
        "https://files.catbox.moe/948ocd.mp4",
        "https://files.catbox.moe/58pxep.mp4",
        "https://files.catbox.moe/1jjx82.mp4",
        "https://files.catbox.moe/922bjs.mp4",
        "https://files.catbox.moe/u8vbu0.mp4",
        "https://files.catbox.moe/q39ytz.mp4",
        "https://files.catbox.moe/oo036f.mp4",
        "https://files.catbox.moe/x39p7h.mp4",
        "https://files.catbox.moe/6twqxl.mp4"
      ];

      const hackerMessages = [
        "⚠️ SYSTEM BREACHED...",
        "💀 ACCESS GRANTED...",
        "🧠 DATA EXTRACTING...",
        "🔥 FIREWALL BYPASSED...",
        "📡 SIGNAL INTERCEPTED...",
        "👁️ TRACKING TARGET...",
        "🛑 SECURITY OVERRIDE..."
      ];

      const randomLink = mediaLinks[Math.floor(Math.random() * mediaLinks.length)];
      const randomText = hackerMessages[Math.floor(Math.random() * hackerMessages.length)];

      const fileName = `acs_${Date.now()}.mp4`;
      const filePath = path.join(__dirname, fileName);

      try {
        const response = await axios.get(randomLink, { responseType: "arraybuffer" });
        await fs.writeFile(filePath, Buffer.from(response.data));

        await message.reply({
          body: `
╔═══『 𝗔𝗖𝗦 - 𝗖𝗬𝗕𝗘𝗥 𝗠𝗢𝗗𝗘 』═══╗
${randomText}
━━━━━━━━━━━━━━━━━━
👨‍💻 SYSTEM: ACTIVE
⚡ STATUS: ONLINE
🧬 USER: UNKNOWN
━━━━━━━━━━━━━━━━━━
⚔️ 𝗔𝗧𝗧𝗔𝗖𝗞 𝗟𝗔𝗨𝗡𝗖𝗛𝗘𝗗...
╚════════════════════╝
          `,
          attachment: fs.createReadStream(filePath)
        });

      } catch (err) {
        console.error(err);
        await message.reply("❌ SYSTEM ERROR: MEDIA FAILED");
      } finally {
        fs.unlink(filePath, () => {});
      }
    }
  }
};
