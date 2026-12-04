import { afterEach, describe, expect, it, jest } from '@jest/globals';

const ENV_KEY = 'EXPO_PUBLIC_CHURCH_CENTER_URL';
const CANTON_ORG = 'https://crestviewbaptistchurch.churchcenter.com';
const previousOrg = process.env[ENV_KEY];

type AppConfig = typeof import('./config').config;

/**
 * config.ts reads the env var at import time, so every case gets a fresh copy
 * of the module after the variable has been set or cleared.
 */
function loadConfig(value?: string): AppConfig {
  if (value === undefined) {
    delete process.env[ENV_KEY];
  } else {
    process.env[ENV_KEY] = value;
  }

  let loaded: AppConfig | undefined;
  jest.isolateModules(() => {
    loaded = jest.requireActual<typeof import('./config')>('./config').config;
  });

  if (!loaded) {
    throw new Error('constants/config.ts did not load');
  }
  return loaded;
}

afterEach(() => {
  if (previousOrg === undefined) {
    delete process.env[ENV_KEY];
  } else {
    process.env[ENV_KEY] = previousOrg;
  }
});

describe('Church Center configuration', () => {
  it('defaults to the claimed Canton org when the env var is missing', () => {
    const config = loadConfig();

    expect(config.churchCenterUrl).toBe(CANTON_ORG);
    expect(config.pages.calendar).toBe(`${CANTON_ORG}/calendar`);
  });

  it('defaults to Canton when the env var contains only whitespace', () => {
    const config = loadConfig('   ');

    expect(config.pages.groups).toBe(`${CANTON_ORG}/groups`);
  });

  it('builds tab URLs from the configured org root', () => {
    const org = 'https://crestview-canton.churchcenter.com';
    const config = loadConfig(org);

    expect(config.churchCenterUrl).toBe(org);
    expect(config.pages).toEqual({
      calendar: `${org}/calendar`,
      groups: `${org}/groups`,
      classes: `${org}/registrations`,
    });
  });

  it('strips trailing slashes so paths do not double up', () => {
    const config = loadConfig(`  ${CANTON_ORG}/  `);

    expect(config.churchCenterUrl).toBe(CANTON_ORG);
    expect(config.pages.classes).toBe(`${CANTON_ORG}/registrations`);
  });
});
