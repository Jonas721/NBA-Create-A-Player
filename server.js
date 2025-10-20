import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
dotenv.config();


const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const apiKey = process.env.API_KEY;


// Serve static files from the "public" folder
app.use(express.static(path.join(__dirname, 'public')));

// Proxy endpoint for player stats
app.get('/player-stats', async (req, res) => {
  const url = `http://b8c40s8.143.198.70.30.sslip.io/api/PlayerDataAdvancedPlayoffs/name/Kyrie Irving`;
  try {
    console.log('Fetching player stats from:', url);
    const response = await fetch(url);

    const text = await response.text();
    console.log('Raw response:', text);

    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error('Error fetching player stats:', err);
    res.status(500).json({ error: '\n\n\nFailed to fetch player stats' });
  }
});

// a proxy endpoint to get all players
app.get('/get-all-players', async (req, res) => {
    var allPlayers = [];

    // do it pentupply
    for (let i = 0; i < 5; i++) {
        // make and await the fetch request
        const response = await fetch('https://api.balldontlie.io/v1/players?per_page=100&cursor=' + (i * 100), { 
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': '' + apiKey
            }
        });
        // process the data
        const allData = await response.json();
        allData.data.forEach(player => {
            console.log("adding player:", player.first_name + " " + player.last_name);
            // make unknown weights and heights a ridiculously high number so they don't get picked later
            if (player.weight === null) {
                player.weight = 1000;
                console.log("unknown weight for player:", player.first_name + " " + player.last_name);
            }
            if (player.height === null) {
                player.heightInInches = 1000;
                console.log("unknown height for player:", player.first_name + " " + player.last_name);
            } else {
                player.heightInInches = (player.height.split('-')[0] * 12) + (player.height.split('-')[1]);
            }
            allPlayers.push(player);
        });
    }
    res.json({ players: allPlayers });
});

// Start the server
app.listen(3000, () => console.log('Server running at http://localhost:3000'));
