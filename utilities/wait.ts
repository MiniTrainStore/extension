/**
 * Waits until `isReady` returns true. Gives up after `attempts` checks, so that
 * a page that never shows the expected element does not keep a timer forever.
 */
export function waitUntil(
  isReady: () => boolean,
  { interval = 500, attempts = 60, delay = 1000 } = {},
): Promise<boolean> {
  return new Promise((resolve) => {
    let remaining = attempts;
    const check = () => {
      if (isReady()) {
        resolve(true);
      } else if (--remaining <= 0) {
        resolve(false);
      } else {
        setTimeout(check, interval);
      }
    };

    setTimeout(check, delay);
  });
}
