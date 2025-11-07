import { createEffect } from 'effector';

import { fetchExecuteExercise, setExecuteExercise } from './database';

export const getExecuteExerciseFx = createEffect(fetchExecuteExercise);

export const setExecuteExerciseFx = createEffect(setExecuteExercise);
