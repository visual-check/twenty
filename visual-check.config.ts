import { defineConfig } from '@visual-check/cli'

export default defineConfig({
  storybooks: {
    'twenty-front': { dir: 'packages/twenty-front', url: 'http://127.0.0.1:6006' },
  },
  // #292: the options read loads every stories file within one readyTimeout.
  readyTimeout: 30_000,
  // twenty's MOCKED_DATE: some stories read the time outside storybook-addon-mock-date.
  clock: '2024-03-12T09:30:00.000Z',
  // AiChatSuggestedPrompts picks its prompts with Math.random.
  randomSeed: 1,
  // twenty's own noise, which its vitest run tolerates: API calls no MSW handler answers
  // (the static server rejects the POST), storybook-addon-pseudo-states' rules, MSW's logging.
  expectedPageErrors: [
    /^http:\/\/127\.0\.0\.1:6006\/(graphql|metadata|rest\/|files\/)/,
    /Received status code 405/,
    /Failed to execute 'insertRule' on 'CSSStyleSheet'/,
    /^Cannot parse msw request body/,
    /^ResizeObserver loop completed with undelivered notifications/,
  ],
})
