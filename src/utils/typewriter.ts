/** Types `value` into `setValue` one character at a time and tracks its timers so they can be cancelled together. */
export function createTypewriter(charDelay = 55) {
  const timeouts: number[] = [];
  const intervals: number[] = [];

  function typeText(value: string, setValue: (value: string) => void, delay = 0, onComplete?: () => void) {
    const start = () => {
      let length = 0;
      const timer = window.setInterval(() => {
        length += 1;
        setValue(value.slice(0, length));
        if (length >= value.length) {
          window.clearInterval(timer);
          onComplete?.();
        }
      }, charDelay);
      intervals.push(timer);
    };
    setValue("");
    if (delay) timeouts.push(window.setTimeout(start, delay));
    else start();
  }

  function cancel() {
    timeouts.forEach((timer) => window.clearTimeout(timer));
    intervals.forEach((timer) => window.clearInterval(timer));
  }

  return { typeText, cancel, timeouts, intervals };
}
