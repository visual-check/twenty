import { defineConfig } from '@visual-check/cli';

export default defineConfig({
  storybooks: {
    'twenty-front': {
      dir: 'packages/twenty-front',
      url: 'http://127.0.0.1:6006',
    },
  },
});
