// Page replacement: when memory is full, which page should make room for the next one?

export const REQUESTS = [7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 3];
export const FRAMES = 3;

// Each rule returns the frame to clear. `loaded` and `used` hold the step of the last load and use.
const RULES = {
  FIFO: ({ loaded }) => smallest(loaded),
  LRU: ({ used }) => smallest(used),
  Optimal: ({ frames, requests, step }) =>
    smallest(frames.map((page) => {
      const next = requests.indexOf(page, step + 1);
      return next === -1 ? -Infinity : -next;
    })),
};
export const RULE_NAMES = Object.keys(RULES);

const smallest = (values) => values.indexOf(Math.min(...values));

/** Runs the whole string and returns one entry per request: the frames after it, and what changed. */
export function simulate(rule, requests = REQUESTS, size = FRAMES) {
  const frames = Array(size).fill(null);
  const loaded = Array(size).fill(-1);
  const used = Array(size).fill(-1);

  return requests.map((page, step) => {
    let slot = frames.indexOf(page);
    const fault = slot === -1;
    let evicted = null;
    if (fault) {
      slot = frames.indexOf(null);
      if (slot === -1) {
        slot = RULES[rule]({ frames, loaded, used, requests, step });
        evicted = frames[slot];
      }
      frames[slot] = page;
      loaded[slot] = step;
    }
    used[slot] = step;
    return { page, fault, slot, evicted, frames: [...frames] };
  });
}

export const countFaults = (steps) => steps.filter((s) => s.fault).length;
