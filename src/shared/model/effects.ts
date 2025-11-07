import { createEffect } from 'effector';

export const getExercisesRequestFx = createEffect(async () => {
	const url = `${import.meta.env.VITE_GLOBAL_API}/${
		import.meta.env.VITE_GLOBAL_FILE
	}`;
	const exercises = await fetch(url);
	return exercises.json();
});
