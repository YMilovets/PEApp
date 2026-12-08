import { createEffect } from 'effector';

import { attachSearchParams } from '@/shared';

const EXERCISES_POINT = 'exercises';

export const getExercisesRequestFx = createEffect(
	async (limit: number = 100) => {
		const searchParams = new URLSearchParams({
			limit: limit.toString(),
			sort: 'id',
		});

		const request = new Request(
			[
				import.meta.env.VITE_GLOBAL_API,
				import.meta.env.VITE_GLOBAL_API_PATH,
				attachSearchParams(EXERCISES_POINT, searchParams),
			].join('/'),
			{ method: 'GET' },
		);

		const exercises = await fetch(request);
		return exercises.json();
	},
);
