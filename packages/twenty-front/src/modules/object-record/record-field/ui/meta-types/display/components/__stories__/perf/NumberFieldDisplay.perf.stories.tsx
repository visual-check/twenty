import { type Meta, type StoryObj } from '@storybook/react-vite';

import { NumberFieldDisplay } from '@/object-record/record-field/ui/meta-types/display/components/NumberFieldDisplay';
import { ComponentDecorator } from 'twenty-ui/testing';
import { MemoryRouterDecorator } from '~/testing/decorators/MemoryRouterDecorator';
import { getFieldDecorator } from '~/testing/decorators/getFieldDecorator';
import { getProfilingStory } from '~/testing/profiling/utils/getProfilingStory';

const meta: Meta = {
  title: 'UI/Data/Field/Display/NumberFieldDisplay',
  decorators: [
    MemoryRouterDecorator,
    getFieldDecorator('company', 'employees'),
    ComponentDecorator,
  ],
  component: NumberFieldDisplay,
  args: {},
  parameters: {
    chromatic: { disableSnapshot: true },
  },
};

export default meta;

type Story = StoryObj<typeof NumberFieldDisplay>;

export const Default: Story = {
  args: {
    value: 100,
  },
};

export const Elipsis: Story = {
  decorators: [getFieldDecorator('company', 'employees', 1e100)],
  parameters: {
    container: { width: 100 },
  },
};

export const Negative: Story = {
  decorators: [getFieldDecorator('company', 'employees', -1000)],
};

export const Float: Story = {
  decorators: [getFieldDecorator('company', 'employees', 3.14159)],
};

export const Performance = getProfilingStory({
  componentName: 'NumberFieldDisplay',
  averageThresholdInMs: 1,
  numberOfRuns: 50,
  numberOfTestsPerRun: 100,
});

// oxlint-disable-next-line no-restricted-imports
import { visualCheck } from '../../../../../../../../../../.storybook/visual-check';

// Measures rendering with React's Profiler, which only Vitest can run.
Performance.parameters = {
  ...Performance.parameters,
  ...visualCheck({ disable: true }),
};
