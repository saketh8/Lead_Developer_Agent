import 'dotenv/config';
import express from 'express';
import { Agent } from '@google/antigravity';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 3000;

app.use(express.static('public'));
app.use(express.json());

const agent = new Agent({
    name: 'LeadDeveloper',
    configFile: './agent.yaml',
});

// Initialize agent but don't start the loop in the same way as CLI
// We just want to use the sub-agents or the message handler logic
// For this mock, we'll manually trigger the logic we defined in the mock

app.post('/chat', async (req, res) => {
    const userMessage = req.body.message;
    console.log(`Received message: ${userMessage}`);

    let response = "I didn't understand that.";

    // Replicating the logic from index.js for the web interface
    if (userMessage.includes('research') || userMessage.includes('design')) {
        console.log('Delegating to Designer...');
        response = await agent.subAgents['Designer'].sendMessage(userMessage);
    } else if (userMessage.includes('code') || userMessage.includes('html') || userMessage.includes('css')) {
        console.log('Delegating to Coder...');
        response = await agent.subAgents['Coder'].sendMessage(userMessage);
    } else {
        response = "I can help you with designing and coding. Please specify if you want me to research designs or write code.";
    }

    res.json({ response });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
