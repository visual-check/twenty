import '@fontsource/dm-mono/400.css';
import '@fontsource/dm-mono/500.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';

import { i18n } from '@lingui/core';
import { I18nProvider } from '@lingui/react';
import { Globals } from '@react-spring/web';
import { type Preview } from '@storybook/react-vite';
import { MotionGlobalConfig } from 'framer-motion';
import { configure } from 'storybook/test';
import { http, HttpResponse } from 'msw';
import { initialize, mswLoader } from 'msw-storybook-addon';
import { SOURCE_LOCALE } from 'twenty-shared/translations';
import { MOCKED_DATE } from '~/testing/constants/MockedDate';

// oxlint-disable-next-line no-restricted-imports
import { DateFormat } from '../src/modules/localization/constants/DateFormat';
// oxlint-disable-next-line no-restricted-imports
import { TimeFormat } from '../src/modules/localization/constants/TimeFormat';
// oxlint-disable-next-line no-restricted-imports
import { FileUploadProvider } from '../src/modules/file-upload/components/FileUploadProvider';
// oxlint-disable-next-line no-restricted-imports
import { RootDecorator } from '../src/testing/decorators/RootDecorator';
// oxlint-disable-next-line no-restricted-imports
import { resetJotaiStore } from '../src/modules/ui/utilities/state/jotai/jotaiStore';
// oxlint-disable-next-line no-restricted-imports
import { UserContext } from '../src/modules/users/contexts/UserContext';
// Monaco's worker factory for CodeEditor / GraphiQL stories, normally set up in src/index.tsx.
// oxlint-disable-next-line no-restricted-imports
import '../src/modules/app/utils/setupMonacoEnvironment';

import 'twenty-ui/style.css';
import 'twenty-ui/theme-light.css';
import 'twenty-ui/theme-dark.css';
import { GRAY_SCALE_LIGHT, ThemeProvider } from 'twenty-ui/theme';
import { waitForStorybookFontsLoaded } from 'twenty-ui/testing';
// oxlint-disable-next-line no-restricted-imports
import { messages as enMessages } from '../src/locales/generated/en';
import { waitForRequests, watchRequests } from '@visual-check/storybook';
import { visualCheck } from './visual-check';
import { waitForServiceWorkerToControlPage } from './waitForServiceWorkerToControlPage';

i18n.load({ [SOURCE_LOCALE]: enMessages });
i18n.activate(SOURCE_LOCALE);
// oxlint-disable-next-line no-restricted-imports
import { ClickOutsideListenerContext } from '../src/modules/ui/utilities/pointer-event/contexts/ClickOutsideListenerContext';

const MOCK_IMAGE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="192" height="192"><rect width="192" height="192" fill="${GRAY_SCALE_LIGHT.gray6}"/></svg>`;

const respondWithMockImage = () =>
  new HttpResponse(MOCK_IMAGE_SVG, {
    headers: { 'Content-Type': 'image/svg+xml' },
  });

const remoteImageMockHandlers = [
  http.get('https://picsum.photos/*', respondWithMockImage),
  http.get('https://twenty-icons.com/*', respondWithMockImage),
  http.get('https://twentyhq.github.io/*', respondWithMockImage),
  http.get('https://via.placeholder.com/*', respondWithMockImage),
  http.get(
    'https://twenty-front-screenshots.s3.eu-west-3.amazonaws.com/*',
    respondWithMockImage,
  ),
];

initialize(
  {
    onUnhandledRequest: async (request: Request) => {
      const fileExtensionsToIgnore =
        /\.(ts|tsx|js|jsx|svg|css|png|jpe?g|gif|webp|avif|woff2)(\?v=[a-zA-Z0-9]+)?/;

      if (fileExtensionsToIgnore.test(request.url)) {
        return;
      }

      if (request.url.startsWith('http://localhost:3000/files/')) {
        return;
      }

      try {
        const requestBody = await request.json();

        // oxlint-disable-next-line no-console
        console.warn(`Unhandled ${request.method} request to ${request.url}
        with payload ${JSON.stringify(requestBody)}\n
        This request should be mocked with MSW`);
      } catch (error) {
        // oxlint-disable-next-line no-console
        console.error(`Cannot parse msw request body : ${error}`);
      }

      // oxlint-disable-next-line no-console
      console.warn(
        `Unhandled ${request.method} request to ${request.url} \n  This request should be mocked with MSW`,
      );
    },
    quiet: true,
  },
  remoteImageMockHandlers,
);

// visual-check captures through this preview, not vitest.setup.ts, so its
// pages get the same test-only setup here, behind visual-check's user agent.
const isVisualCheck = navigator.userAgent.includes('StorybookTestRunner');

if (isVisualCheck) {
  // Pages captured side by side run slower than vitest's, past findBy's 1 s default.
  configure({ asyncUtilTimeout: 5000 });
  MotionGlobalConfig.skipAnimations = true;
  Globals.assign({ skipAnimation: true });

  const disableCssAnimationsStyle = document.createElement('style');
  disableCssAnimationsStyle.innerHTML = `*, *::before, *::after {
  animation-duration: 0s !important;
  animation-delay: 0s !important;
  transition-duration: 0s !important;
  transition-delay: 0s !important;
}`;
  document.head.appendChild(disableCssAnimationsStyle);
}

watchRequests();

// Resolves once the DOM hasn't changed for quietMs, or after maxMs (#289).
const waitForQuietDom = (quietMs = 300, maxMs = 5000) =>
  new Promise<void>((resolve) => {
    let timer: ReturnType<typeof setTimeout>;
    const observer = new MutationObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(done, quietMs);
    });
    const done = () => {
      observer.disconnect();
      clearTimeout(limit);
      resolve();
    };
    const limit = setTimeout(done, maxMs);
    observer.observe(document.body, {
      subtree: true,
      childList: true,
      attributes: true,
      characterData: true,
    });
    timer = setTimeout(done, quietMs);
  });

const visualCheckLoader = async () => {
  if (!isVisualCheck) {
    return {};
  }

  await waitForServiceWorkerToControlPage();
  await Promise.all([
    import('~/testing/utils/getTestEnrichedObjectMetadataItemsMock'),
    import('react-markdown'),
    import('remark-gfm'),
    import('@/activities/components/ActivityRichTextEditor'),
    import('@/object-record/record-field/ui/meta-types/input/components/RichTextFieldEditor'),
    import('@/navigation-menu-item/display/sections/favorites/components/FavoritesSectionDispatcher'),
    import('@/navigation-menu-item/display/sections/workspace/components/WorkspaceSectionDispatcher'),
  ]);

  return {};
};

// Date-aware components need a real IANA timeZone, not UserContext's default `{}`; nest a UserContext.Provider to override.
const STORYBOOK_DEFAULT_USER_CONTEXT = {
  dateFormat: DateFormat.DAY_FIRST,
  timeFormat: TimeFormat.HOUR_24,
  timeZone: 'UTC',
};

const preview: Preview = {
  decorators: [
    (Story) => {
      return (
        <I18nProvider i18n={i18n}>
          <ThemeProvider colorScheme="light">
            <FileUploadProvider>
              <ClickOutsideListenerContext.Provider
                value={{ excludedClickOutsideId: undefined }}
              >
                <UserContext.Provider value={STORYBOOK_DEFAULT_USER_CONTEXT}>
                  <Story />
                </UserContext.Provider>
              </ClickOutsideListenerContext.Provider>
            </FileUploadProvider>
          </ThemeProvider>
        </I18nProvider>
      );
    },
    RootDecorator,
  ],

  beforeEach: () => {
    resetJotaiStore();
  },

  loaders: [mswLoader, visualCheckLoader, waitForStorybookFontsLoaded],

  parameters: {
    ...visualCheck({
      // Iframe and video stories show remote pages and decoded frames. A host mask misses a frame that's still loading (#277).
      masks: {
        frames: { selector: 'iframe, video' },
        exampleImages: { host: 'example.com' },
      },
      wait: async () => {
        await waitForRequests();
        await waitForQuietDom();
      },
    }),
    argos: {
      // CSS zoom combined with viewport-sized stories makes the iframe grow during capture.
      fitToContent: { zoom: 1 },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
    mockingDate: new Date(MOCKED_DATE),
    options: {
      storySort: {
        order: ['UI', 'Modules', 'Pages'],
      },
    },
  },
};

export default preview;
