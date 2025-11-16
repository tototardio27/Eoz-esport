require("dotenv").config();
const { Client, GatewayIntentBits } = require("discord.js");
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers]
});

const GUILD_ID = process.env.GUILD_ID;

const staffRoles = [
  "👑 ›› Fondateur",
  "⚖️ ›› Gérant Serveur",
  "🔮 ›› Directeur eSport",
  "📌 ›› Directeur Staff",
  "🕶 ›› Directeur AudioVisuel",
  "⚡ ››  Administrateur",
  "🎉 ›› Animateur"
];

client.once("ready", async () => {
  console.log(`Bot connecté en tant que ${client.user.tag}`);

  const guild = await client.guilds.fetch(GUILD_ID);
  await guild.members.fetch();

  app.get("/api/staff", (req, res) => {
    const staff = guild.members.cache
      .filter(member =>
        member.roles.cache.some(role => staffRoles.includes(role.name))
      )
      .map(member => ({
        username: member.user.username,
        role: member.roles.cache.find(role => staffRoles.includes(role.name))?.name || "Aucun rôle trouvé",
        avatar: member.user.displayAvatarURL({ dynamic: true })
      }));

    res.json(staff);
  });

  app.listen(3000, () => console.log("API démarrée sur http://localhost:3000/api/staff"));
});

client.login(process.env.TOKEN);