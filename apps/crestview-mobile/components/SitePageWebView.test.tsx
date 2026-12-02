import { afterEach, describe, expect, it, jest } from '@jest/globals';
import { render } from '@testing-library/react-native';
import { Linking } from 'react-native';

import { config } from '@/constants/config';
import { SitePageWebView } from './SitePageWebView';

jest.mock('expo-router', () => ({ useFocusEffect: jest.fn() }));
jest.mock('expo-linear-gradient', () => ({ LinearGradient: 'LinearGradient' }));
jest.mock('@/components/BrandMark', () => ({ BrandMark: () => null }));
jest.mock('react-native-webview', () => {
  const React = jest.requireActual<typeof import('react')>('react');
  return {
    WebView: (props: Record<string, unknown>) =>
      React.createElement('WebView', { ...props, ref: null, testID: 'site-webview' }),
  };
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe('SitePageWebView', () => {
  it('uses shared cookies for Church Center and keeps first-party sign-in in the WebView', async () => {
    const { getByTestId } = await render(<SitePageWebView url={config.pages.groups} />);
    const { source, sharedCookiesEnabled, thirdPartyCookiesEnabled, onShouldStartLoadWithRequest } =
      getByTestId('site-webview').props;

    expect(source).toEqual({ uri: config.pages.groups });
    expect(sharedCookiesEnabled).toBe(true);
    expect(thirdPartyCookiesEnabled).toBe(true);
    expect(onShouldStartLoadWithRequest({ url: config.pages.calendar })).toBe(true);
    expect(onShouldStartLoadWithRequest({ url: 'https://api.planningcenteronline.com/' })).toBe(true);
  });

  it('opens other sites in the device browser', async () => {
    const openURL = jest.spyOn(Linking, 'openURL').mockResolvedValue(undefined);
    const { getByTestId } = await render(<SitePageWebView url={config.pages.groups} />);
    const { onShouldStartLoadWithRequest } = getByTestId('site-webview').props;
    const url = 'https://example.com/';

    expect(onShouldStartLoadWithRequest({ url })).toBe(false);
    expect(openURL).toHaveBeenCalledWith(url);
  });

  it('keeps Church Center cookie sharing scoped to Church Center screens', async () => {
    const { getByTestId } = await render(<SitePageWebView url={config.privacyUrl} />);
    const { sharedCookiesEnabled, thirdPartyCookiesEnabled } = getByTestId('site-webview').props;

    expect(sharedCookiesEnabled).toBe(false);
    expect(thirdPartyCookiesEnabled).toBe(false);
  });
});
