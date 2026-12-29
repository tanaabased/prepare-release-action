import assert from 'node:assert/strict';

import checkoutSyncBranch from '../utils/checkout-sync-branch.js';

describe('utils/checkout-sync-branch', () => {
  const setup = (actual, context = { eventName: 'release', sha: 'release-sha' }) => {
    const calls = [];
    const dependencies = {
      context,
      exec: { exec: async (command, args) => calls.push([command, ...args]) },
      getStdOut: (command) => {
        assert.equal(command, 'git rev-parse FETCH_HEAD');
        return actual;
      },
    };
    return { calls, dependencies };
  };

  it('stops before checkout when origin has advanced', async () => {
    const { calls, dependencies } = setup('later-sha');
    await assert.rejects(
      checkoutSyncBranch('main', dependencies),
      /main.*expected release-sha.*actual later-sha/,
    );
    assert.deepEqual(calls, [['git', 'fetch', '--no-tags', 'origin', 'refs/heads/main']]);
  });

  it('pins checkout and targets only matching branch without forcing updates', async () => {
    const { calls, dependencies } = setup('release-sha');
    const ref = await checkoutSyncBranch('refs/heads/release', dependencies);
    assert.equal(ref, 'HEAD:refs/heads/release');
    assert.deepEqual(calls, [
      ['git', 'fetch', '--no-tags', 'origin', 'refs/heads/release'],
      ['git', 'checkout', '--detach', 'release-sha'],
    ]);
  });

  it('rejects missing release SHA', async () => {
    const { dependencies } = setup('later-sha', { eventName: 'release' });
    await assert.rejects(checkoutSyncBranch('main', dependencies), /Missing GitHub release SHA/);
  });

  it('keeps branch checkout and push for non-release events', async () => {
    const { calls, dependencies } = setup('later-sha', { eventName: 'pull_request' });
    assert.equal(await checkoutSyncBranch('main', dependencies), 'main');
    assert.deepEqual(calls, [['git', 'checkout', 'main']]);
  });
});
