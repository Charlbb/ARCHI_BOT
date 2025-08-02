import dotenv from 'dotenv';
dotenv.config();

import { Client, GatewayIntentBits } from 'discord.js';

const client = new Client({
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent]
});

// ✅ Remplace par ton vrai token dans Railway > Variables
client.once('ready', () => {
    console.log(`☑️ ARCH_BOT connecté en tant que ${client.user.tag}`);
});

client.on('messageCreate', message => {
    if (message.content === '!ping') {
        message.channel.send('ARCH ONLINE // SYSTÈME ACTIF ☑️');
    }
    if (message.content === '!aide') {
        message.channel.send(`🗂 Commandes disponibles :
!ping – Vérifie si le système est actif
!aide – Affiche cette liste`);
    }
});

client.login(process.env.DISCORD_TOKEN);
