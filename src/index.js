/**
 * HH Quote Builder bundle. Loaded deferred, before Alpine (see
 * includes/assets.php). Each part is isolated so one failure doesn't take
 * down the rest.
 */
import { initStore } from "./store.js";
import { initSteps } from "./steps.js";
import { initBridge } from "./bridge.js";

for (const [name, init] of Object.entries({ store: initStore, steps: initSteps, bridge: initBridge })) {
  try {
    init();
  } catch (err) {
    console.error(`[HH Quote Builder] "${name}" failed:`, err);
  }
}
