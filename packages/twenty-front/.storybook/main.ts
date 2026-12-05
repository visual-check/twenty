import type { StorybookConfig } from '@storybook/react-vite';

const BROKEN_IN_STATIC_BUILD = [
  'AdvancedTextEditor',
  'FormAdvancedTextFieldInput',
  'WorkflowStepFilterAddFilterRuleSelect',
  'WorkflowStepFilterAddRootStepFilterButton',
  'WorkflowStepFilterBuilder',
  'WorkflowStepFilterColumn',
  'WorkflowStepFilterFieldSelect',
  'WorkflowStepFilterLogicalOperatorCell',
  'WorkflowStepFilterOperandSelect',
  'WorkflowStepFilterValueInput',
  'WorkflowEditActionCode',
  'WorkflowEditActionCreateCalendarEvent',
  'WorkflowEditActionCreateRecord',
  'WorkflowEditActionDeleteRecord',
  'WorkflowEditActionEmailBase',
  'WorkflowEditActionFindRecords',
  'WorkflowEditActionUpdateRecord',
  'WorkflowEditActionFilter',
  'WorkflowEditActionFormBuilder',
  'WorkflowEditActionFormFieldSettings',
  'WorkflowEditActionFormFiller',
  'WorkflowEditActionHttpRequest',
  'WorkflowEditActionPickRecord',
  'WorkflowEditTriggerDatabaseEventForm',
];

const computeStoriesGlob = () => {
  if (process.env.STORYBOOK_SCOPE === 'pages') {
    return [
      '../src/pages/**/*.stories.@(js|jsx|ts|tsx)',
      '../src/__stories__/*.stories.@(js|jsx|ts|tsx)',
      '../src/pages/**/*.docs.mdx',
      '../src/__stories__/*.docs.mdx',
    ];
  }

  if (process.env.STORYBOOK_SCOPE === 'modules') {
    return [
      '../src/modules/**/!(perf)/*.stories.@(js|jsx|ts|tsx)',
      '../src/modules/**/*.docs.mdx',
    ];
  }

  if (process.env.STORYBOOK_SCOPE === 'performance') {
    return ['../src/modules/**/perf/*.perf.stories.@(js|jsx|ts|tsx)'];
  }

  if (process.env.STORYBOOK_SCOPE === 'ui-docs') {
    return ['../src/modules/ui/**/*.docs.mdx'];
  }

  if (process.env.VISUAL_CHECK_BUILD === 'true') {
    // These stories files fail to load in a static build (`n.div is not a
    // function` in WorkflowStepActionDrawerDecorator's chunk), so visual-check
    // can't capture them. They load in `storybook dev`, which vitest uses.
    return [
      `../src/**/!(${BROKEN_IN_STATIC_BUILD.join('|')}).stories.@(js|jsx|ts|tsx)`,
      // `!(…)` above also drops names that start with a listed one.
      '../src/modules/workflow/workflow-steps/workflow-actions/code-action/components/__stories__/WorkflowEditActionCodeFields.stories.tsx',
    ];
  }

  return ['../src/**/*.docs.mdx', '../src/**/*.stories.@(js|jsx|ts|tsx)'];
};

const isCoverageEnabled = process.env.STORYBOOK_COVERAGE === 'true';

const config: StorybookConfig = {
  stories: computeStoriesGlob(),

  build: {
    test: {
      disabledAddons: [
        '@storybook/addon-docs',
        '@storybook/addon-essentials/docs',
      ],
    },
  },

  addons: [
    '@storybook-community/storybook-addon-cookie',
    '@storybook/addon-links',
    ...(isCoverageEnabled ? ['@storybook/addon-coverage'] : []),
    'storybook-addon-pseudo-states',
    'storybook-addon-mock-date',
    '@storybook/addon-vitest',
    '@visual-check/storybook-addon',
  ],

  framework: '@storybook/react-vite',

  viteFinal: async (viteConfig) => {
    const { mergeConfig } = await import('vite');

    return mergeConfig(viteConfig, {
      logLevel: 'warn',
    });
  },

  logLevel: 'error',

  docs: {},
};

export default config;
