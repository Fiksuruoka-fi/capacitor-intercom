import { afterEach, describe, expect, it, vi } from 'vitest';
import { IntercomWeb } from '@foodello/intercom/dist/esm/web.js';

describe('Intercom web authentication', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it.each([
    ['setUserHash', { hmac: 'test-hash' }, 'user_hash', 'test-hash'],
    ['setUserJwt', { jwt: 'test-jwt' }, 'intercom_user_jwt', 'test-jwt'],
  ])('%s waits for the identified boot before sending credentials', async (method, options, key, value) => {
    // Exercise the real Messenger SDK up to its browser command queue.
    const messenger = vi.fn();
    vi.stubGlobal('Intercom', messenger);
    vi.stubGlobal('intercomSettings', undefined);
    const plugin = new IntercomWeb();
    await plugin.load({ app_id: 'test-app' });
    expect(messenger).toHaveBeenCalledWith('boot', { app_id: 'test-app' });
    messenger.mockClear();

    await plugin[method](options);
    expect(messenger).not.toHaveBeenCalled();
    await plugin.loginIdentifiedUser({ userId: 'test-user' });
    expect(messenger.mock.calls).toEqual([
      ['shutdown'],
      ['boot', { app_id: 'test-app', user_id: 'test-user', [key]: value }],
    ]);
    expect(await plugin.isUserLoggedIn()).toEqual({ isLoggedIn: true });

    await plugin.logout();
    expect(messenger).toHaveBeenLastCalledWith('shutdown');
    expect(await plugin.isUserLoggedIn()).toEqual({ isLoggedIn: false });
  });
});
