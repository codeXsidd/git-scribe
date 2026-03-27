#!/usr/bin/env node

import { Command } from 'commander';
import pc from 'picocolors';
import ora from 'ora';
import fs from 'fs';
import { setApiKey, getApiKey } from '../src/config.js';
import { isGitRepository, getStagedDiff } from '../src/git.js';
import { generateCommitMessage } from '../src/ai.js';
import { hookInstall, hookUninstall } from '../src/hook.js';

const program = new Command();

program
  .name('git-scribe')
  .description('AI commit message generator CLI')
  .version('1.0.0');

program
  .command('config')
  .description('Manage configuration')
  .argument('<action>', 'Action to perform: set')
  .argument('[value]', 'API key value')
  .action(async (action, value) => {
    if (action === 'set') {
      if (!value) {
        console.error(pc.red('Error: value is required. Usage: git-scribe config set <API_KEY>'));
        process.exit(1);
      }
      await setApiKey(value);
      console.log(pc.green('API key successfully saved.'));
    } else {
      console.error(pc.red('Unknown action. Supported actions: set'));
      process.exit(1);
    }
  });

program
  .command('generate')
  .description('Generate commit message for staged changes')
  .option('--hook', 'Run within a git hook (outputs raw text or does nothing on failure)')
  .action(async (options) => {
    const isGit = await isGitRepository();
    if (!isGit) {
      if (options.hook) process.exit(0);
      console.error(pc.red('Error: Not a git repository.'));
      process.exit(1);
    }

    const key = await getApiKey();
    if (!key) {
      if (options.hook) process.exit(0);
      console.error(pc.red('Error: API key is not set. Please run: git-scribe config set <API_KEY>'));
      process.exit(1);
    }

    let diff;
    try {
      diff = await getStagedDiff();
    } catch (error) {
       if (options.hook) process.exit(0);
       console.error(pc.red('Error getting git diff: ' + error.message));
       process.exit(1);
    }

    if (!diff) {
      if (options.hook) process.exit(0);
      console.log(pc.yellow('No staged changes found. Did you forget to git add?'));
      process.exit(0);
    }

    let spinner;
    if (!options.hook) {
        spinner = ora('Generating commit message...').start();
    }

    try {
      const message = await generateCommitMessage(diff);
      if (options.hook) {
        // Output only the message for the git hook to capture
        console.log(message);
      } else {
        spinner.succeed('Commit message generated:\n');
        console.log(pc.green(message));
      }
    } catch (error) {
      if (!options.hook) spinner.fail('Failed to generate commit message.');
      if (options.hook) process.exit(0); // Better to not fail commit completely
      console.error(pc.red(error.message));
      process.exit(1);
    }
  });

program
  .command('hook')
  .description('Manage git hook')
  .argument('<action>', 'Action to perform: install or uninstall')
  .action(async (action) => {
    if (action === 'install') {
      try {
        await hookInstall();
        console.log(pc.green('Git hook explicitly installed into .git/hooks/prepare-commit-msg'));
      } catch (error) {
        console.error(pc.red('Error installing git hook: ' + error.message));
      }
    } else if (action === 'uninstall') {
        try {
            await hookUninstall();
            console.log(pc.green('Git hook uninstalled.'));
        } catch(error) {
            console.error(pc.red('Error uninstalling git hook: ' + error.message));
        }
    } else {
        console.error(pc.red('Unknown action. Supported actions: install, uninstall'));
    }
  });

program.parse(process.argv);
