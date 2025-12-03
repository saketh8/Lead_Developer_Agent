import { Agent } from '@google/antigravity';

async function main() {
  const agent = new Agent({
    name: 'LeadDeveloper',
    configFile: './agent.yaml',
  });

  agent.on('message', async (message) => {
    console.log(`Received message: ${message.content}`);

    if (message.content.includes('research') || message.content.includes('design')) {
      console.log('Delegating to Designer...');
      const response = await agent.subAgents['Designer'].sendMessage(message.content);
      return response;
    } else if (message.content.includes('code') || message.content.includes('html') || message.content.includes('css')) {
      console.log('Delegating to Coder...');
      const response = await agent.subAgents['Coder'].sendMessage(message.content);
      return response;
    } else {
      return "I can help you with designing and coding. Please specify if you want me to research designs or write code.";
    }
  });

  await agent.start();
  console.log('LeadDeveloper agent started.');
}

main().catch(console.error);
