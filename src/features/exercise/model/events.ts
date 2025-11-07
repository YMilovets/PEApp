import { createEvent } from 'effector';

import { CycleStatus } from '../types';

export const setExerciseDelay = createEvent<number>();

export const setVolumeNotification = createEvent<number>();

export const setStatus = createEvent<CycleStatus>();

export const setMessage = createEvent<string | null>();
