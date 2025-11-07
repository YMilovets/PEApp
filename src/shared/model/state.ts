import { createStore, restore } from 'effector';

import { exercisesRequestAdapters } from '../api';

import { getExercisesRequestFx } from './effects';
import { setRenderSliderStatus } from './events';
import { ExercisesType } from './types';

export const $exerciseState = createStore<ExercisesType>([]).on(
	getExercisesRequestFx.doneData,
	(_, payload) => exercisesRequestAdapters(payload),
);

export const $exerciseStateError = restore(
	getExercisesRequestFx.failData,
	null,
);

export const $isRenderSlider = createStore(false).on(
	setRenderSliderStatus,
	() => true,
);
