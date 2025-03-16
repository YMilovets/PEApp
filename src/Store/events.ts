import { createEvent } from 'effector';

import { ExerciseItem } from '../Types';

const updateErrorEvent = createEvent();
const getSelectedExerciseEvent = createEvent<string | undefined>();

const setSliderPos = createEvent<number>();

const setDelayExercise = createEvent<number>();
const setVolumeNotification = createEvent<number>();

const setSelectedExercise = createEvent<ExerciseItem>();
const clearExercise = createEvent();

const setOrderExercise = createEvent<{
	dragElementId: string;
	dropElementId: string;
}>();

export {
	clearExercise,
	getSelectedExerciseEvent,
	setDelayExercise,
	setOrderExercise,
	setSelectedExercise,
	setSliderPos,
	setVolumeNotification,
	updateErrorEvent,
};
