import { restore } from 'effector';

import { CycleStatus } from '../types';

import {
	setExerciseDelay,
	setMessage,
	setStatus,
	setVolumeNotification,
} from './events';

export const $exerciseDelay = restore(setExerciseDelay, 0);
export const $volume = restore(setVolumeNotification, 100);

export const $status = restore(setStatus, CycleStatus.AFTER_LOADED);
export const $message = restore<string | null>(setMessage, null);
