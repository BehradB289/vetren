export const ANDROID_TIP_DISMISSED_KEY = 'seasonal-expo-android-tip-dismissed';

/**
 * Pure detector for Android user-agent strings.
 */
export function isAndroidUserAgent(userAgent: string): boolean {
  return /android/i.test(userAgent);
}

/**
 * Determines whether the Android press-and-hold preview banner should be shown.
 * Matches genuine Android devices and optionally supports `?android=1` for previewing.
 */
export function shouldShowAndroidTouchTip(
  userAgent: string,
  search = '',
): boolean {
  if (isAndroidUserAgent(userAgent)) {
    return true;
  }
  if (search) {
    const params = new URLSearchParams(search);
    if (params.get('android') === '1') {
      return true;
    }
  }
  return false;
}

export function isAndroidTipDismissed(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.sessionStorage.getItem(ANDROID_TIP_DISMISSED_KEY) === '1';
  } catch {
    return false;
  }
}

export function dismissAndroidTip(): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(ANDROID_TIP_DISMISSED_KEY, '1');
  } catch {
    // Ignore restricted storage contexts
  }
}
