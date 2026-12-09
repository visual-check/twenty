import { setProjectAnnotations } from '@storybook/react-vite';
import { beforeAll } from 'vitest';
import * as projectAnnotations from './preview';
import { setUpForTests } from './test-setup';

beforeAll(setUpForTests);
setProjectAnnotations([projectAnnotations]);
