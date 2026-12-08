import { ExercisesType } from '../../model/types';
import { ExerciseApiResponse } from '../types';

export default function exercisesRequestFacades(payload: {
	docs: Array<ExerciseApiResponse>;
}): ExercisesType {
	return payload.docs.map(
		({
			img: { url },
			delay_exercise,
			count_repeat,
			delta_time,
			time_pause,
			time_progress,
			...props
		}) => ({
			img: new URL(url, import.meta.env.VITE_GLOBAL_API).toString(),
			countRepeat: count_repeat,
			timeProgress: time_progress,
			timePause: time_pause,
			startDelay: delay_exercise,
			deltaTime: delta_time,
			...props,
		}),
	);
}
