import { createEvent } from 'effector';

import { ExerciseItem } from '@/shared';

export const clearExercise = createEvent();

export const setOrderExercise = createEvent<{
	dragElementId: string;
	dropElementId: string;
}>();

export const setSelectedExercise = createEvent<ExerciseItem>();
