import fs from 'fs/promises';
import path from 'path';
import os from 'os';

const CONFIG_PATH = path.join(os.homedir(), '.git-scribe-config.json');

export async function getConfig() {
  try {
    const data = await fs.readFile(CONFIG_PATH, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    if (error.code === 'ENOENT') {
      return {};
    }
    throw error;
  }
}

export async function setConfig(key, value) {
  const config = await getConfig();
  config[key] = value;
  await fs.writeFile(CONFIG_PATH, JSON.stringify(config, null, 2), 'utf-8');
}

export async function getApiKey() {
  const config = await getConfig();
  return config.ANTHROPIC_API_KEY || null;
}

export async function setApiKey(key) {
  await setConfig('ANTHROPIC_API_KEY', key);
}
