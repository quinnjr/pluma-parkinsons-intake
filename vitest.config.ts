import { defineConfig } from 'vitest/config';

// Read by the Angular test builder through `runnerConfig` in angular.json.
export default defineConfig({
  test: {
    // The builder shares one module cache between spec files by default. A `vi.mock()` then
    // has no effect when an earlier spec on the same worker already loaded the module, so
    // webauthn.service.spec.ts passed or failed depending on the order.
    isolate: true,
  },
});
