const fs = require("fs-extra");

module.exports = {
	config: {
		name: "help",
		aliases: ["menu", "commands"],
		version: "5.1",
		author: "TONMOY ⚡",
		shortDescription: "Show all available commands",
		longDescription: "Hacker-styled terminal help with typing animation effect",
		category: "system"
	},

	onChat: async function({ message, event }) {
		if (!event.body) return;
		const text = event.body.toLowerCase();

		if (text !== "help") return; // Trigger only on "help"

		const allCommands = global.GoatBot.commands;
		const categories = {};

		const emojiMap = {
			ai: "💻", "ai-image": "🖼️", group: "👥", system: "⚙️",
			fun: "🎮", owner: "👑", config: "🔧", economy: "💰",
			media: "🎬", "18+": "🔞", tools: "🛠️", utility: "📦",
			info: "ℹ️", image: "🖼️", game: "🎲", admin: "🔑",
			rank: "🏆", boxchat: "📦", others: "❓"
		};

		const cleanCategoryName = (text) => {
			if (!text) return "others";
			return text
				.normalize("NFKD")
				.replace(/[^\w\s-]/g, "")
				.replace(/\s+/g, " ")
				.trim()
				.toLowerCase();
		};

		for (const [name, cmd] of allCommands) {
			const cat = cleanCategoryName(cmd.config.category);
			if (!categories[cat]) categories[cat] = [];
			categories[cat].push(cmd.config.name);
		}

		const formatCommands = (cmds) =>
			cmds.sort().map((c) => `× ${c}`).join(' ');

		// 🔥 Initial typing effect
		const loadingMsg = await message.reply("⏳ Initializing Hacker Terminal...");

		setTimeout(async () => {
			let msg = `╔═════════════════════════╗\n`;
			msg += `☠️ TONMOY MODE TERMINAL ☠️\n`;
			msg += `╚═════════════════════════╝\n\n`;

			const sortedCategories = Object.keys(categories).sort();
			for (const cat of sortedCategories) {
				const emoji = emojiMap[cat] || "➥";
				msg += `╭─[ ${emoji} ${cat.toUpperCase()} ]\n`;
				msg += `${formatCommands(categories[cat])}\n`;
				msg += `╰────────────◊\n\n`;
			}

			msg += `➥ Owner: TONMOY 👑\n`;
			msg += `➥ Use 'help [command]' for details\n`;
			msg += `➥ Welcome to the Hacker Terminal 😈\n`;

			// 🔥 Simulate typing effect by editing message
			await message.edit(msg, loadingMsg.messageID);
		}, 1500); // Delay for animation feel
	}
};
