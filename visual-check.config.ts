import { defineConfig } from '@visual-check/cli';

export default defineConfig({
  storybooks: {
    'twenty-front': {
      dir: 'packages/twenty-front',
      url: 'http://127.0.0.1:6006',
      // These stories files fail to load from twenty's static build
      // (`n.div is not a function`, a chunk-order problem in the build).
      // They load in `storybook dev`, which twenty's vitest uses.
      exclude: [
        'src/modules/advanced-text-editor/components/__stories__/AdvancedTextEditor.stories.tsx',
        'src/modules/advanced-text-editor/components/__stories__/FormAdvancedTextFieldInput.stories.tsx',
        'src/modules/workflow/workflow-steps/filters/components/__stories__/WorkflowStepFilterAddFilterRuleSelect.stories.tsx',
        'src/modules/workflow/workflow-steps/filters/components/__stories__/WorkflowStepFilterAddRootStepFilterButton.stories.tsx',
        'src/modules/workflow/workflow-steps/filters/components/__stories__/WorkflowStepFilterBuilder.stories.tsx',
        'src/modules/workflow/workflow-steps/filters/components/__stories__/WorkflowStepFilterColumn.stories.tsx',
        'src/modules/workflow/workflow-steps/filters/components/__stories__/WorkflowStepFilterFieldSelect.stories.tsx',
        'src/modules/workflow/workflow-steps/filters/components/__stories__/WorkflowStepFilterLogicalOperatorCell.stories.tsx',
        'src/modules/workflow/workflow-steps/filters/components/__stories__/WorkflowStepFilterOperandSelect.stories.tsx',
        'src/modules/workflow/workflow-steps/filters/components/__stories__/WorkflowStepFilterValueInput.stories.tsx',
        'src/modules/workflow/workflow-steps/workflow-actions/code-action/components/__stories__/WorkflowEditActionCode.stories.tsx',
        'src/modules/workflow/workflow-steps/workflow-actions/components/__stories__/WorkflowEditActionCreateCalendarEvent.stories.tsx',
        'src/modules/workflow/workflow-steps/workflow-actions/components/__stories__/WorkflowEditActionCreateRecord.stories.tsx',
        'src/modules/workflow/workflow-steps/workflow-actions/components/__stories__/WorkflowEditActionDeleteRecord.stories.tsx',
        'src/modules/workflow/workflow-steps/workflow-actions/components/__stories__/WorkflowEditActionEmailBase.stories.tsx',
        'src/modules/workflow/workflow-steps/workflow-actions/components/__stories__/WorkflowEditActionFindRecords.stories.tsx',
        'src/modules/workflow/workflow-steps/workflow-actions/components/__stories__/WorkflowEditActionUpdateRecord.stories.tsx',
        'src/modules/workflow/workflow-steps/workflow-actions/filter-action/components/__stories__/WorkflowEditActionFilter.stories.tsx',
        'src/modules/workflow/workflow-steps/workflow-actions/form-action/components/__stories__/WorkflowEditActionFormBuilder.stories.tsx',
        'src/modules/workflow/workflow-steps/workflow-actions/form-action/components/__stories__/WorkflowEditActionFormFieldSettings.stories.tsx',
        'src/modules/workflow/workflow-steps/workflow-actions/form-action/components/__stories__/WorkflowEditActionFormFiller.stories.tsx',
        'src/modules/workflow/workflow-steps/workflow-actions/http-request-action/components/__stories__/WorkflowEditActionHttpRequest.stories.tsx',
        'src/modules/workflow/workflow-steps/workflow-actions/pick-record-action/components/__stories__/WorkflowEditActionPickRecord.stories.tsx',
        'src/modules/workflow/workflow-trigger/components/__stories__/WorkflowEditTriggerDatabaseEventForm.stories.tsx',
      ],
    },
  },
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
});
