import * as exec from '@actions/exec';
import * as github from '@actions/github';

import getStdOut from './get-stdout.js';

export const syncParent = (context, branch, actual) => {
  if (context.eventName !== 'release') return actual;
  if (!context.sha) throw new Error('Missing GitHub release SHA');
  if (context.sha !== actual) {
    throw new Error(`Sync branch ${branch}: expected ${context.sha}, actual ${actual}`);
  }
  return context.sha;
};

export default async (branch, dependencies = {}) => {
  const context = dependencies.context ?? github.context;
  const git = dependencies.exec ?? exec;
  const stdout = dependencies.getStdOut ?? getStdOut;

  if (context.eventName !== 'release') {
    await git.exec('git', ['checkout', branch]);
    return branch;
  }

  const ref = branch.startsWith('refs/heads/') ? branch : `refs/heads/${branch}`;
  await git.exec('git', ['fetch', '--no-tags', 'origin', ref]);
  const sha = syncParent(context, branch, stdout('git rev-parse FETCH_HEAD'));
  await git.exec('git', ['checkout', '--detach', sha]);
  return `HEAD:${ref}`;
};
