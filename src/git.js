import { execa } from 'execa';

export async function isGitRepository() {
  try {
    await execa('git', ['rev-parse', '--is-inside-work-tree']);
    return true;
  } catch {
    return false;
  }
}

export async function getStagedDiff() {
  try {
    const { stdout } = await execa('git', ['diff', '--cached']);
    return stdout;
  } catch (error) {
    throw new Error('Failed to get staged git diff: ' + error.message);
  }
}

export async function getUnstagedDiff() {
    try {
        const { stdout } = await execa('git', ['diff']);
        return stdout;
    } catch (error) {
        throw new Error('Failed to get unstaged git diff: ' + error.message);
    }
}
