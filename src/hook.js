import fs from 'fs/promises';
import path from 'path';

export async function getGitPaths() {
    const cwd = process.cwd();
    const hooksPath = path.join(cwd, '.git', 'hooks');
    const hookFile = path.join(hooksPath, 'prepare-commit-msg');
    return { hooksPath, hookFile };
}

export async function hookInstall() {
    const { hooksPath, hookFile } = await getGitPaths();
    
    try {
        await fs.access(hooksPath);
    } catch {
        throw new Error('Not a git repository, or .git/hooks directory missing.');
    }

    const script = `#!/bin/sh
# git-scribe hook
# The commit message is stored in $1.
MESSAGE_FILE=$1
COMMIT_SOURCE=$2

# Only run if no commit source is provided (e.g. not a merge commit, not an amend, etc.)
if [ -z "$COMMIT_SOURCE" ]; then
  # Automatically generate commit message using git-scribe CLI
  git-scribe generate --hook > "$MESSAGE_FILE"
fi
`;

    await fs.writeFile(hookFile, script, { encoding: 'utf8', mode: 0o755 });
}

export async function hookUninstall() {
    const { hookFile } = await getGitPaths();
    try {
        await fs.unlink(hookFile);
    } catch (err) {
        if (err.code !== 'ENOENT') throw err;
    }
}
