import { defineConfig } from '@visual-check/cli'

export default defineConfig({
  storybooks: {
    'twenty-front': { dir: 'packages/twenty-front', url: 'http://127.0.0.1:6006' },
  },
  // #292: the options read loads every stories file within one readyTimeout.
  readyTimeout: 30_000,
  // twenty's MOCKED_DATE: some stories read the time outside storybook-addon-mock-date.
  clock: '2024-03-12T09:30:00.000Z',
})
