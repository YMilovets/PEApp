import { ExercisesType } from '../../model/types';
import { ExerciseApiResponse } from '../types';

export default function exercisesRequestFacades(
	payload: Array<ExerciseApiResponse>,
): ExercisesType {
	return payload.map(
		({
			img,
			delay_exercise,
			count_repeat,
			delta_time,
			time_pause,
			time_progress,
			...props
		}) => ({
			img: [
				import.meta.env.VITE_GLOBAL_API,
				import.meta.env.VITE_PATH_IMAGES,
				img,
			].join('/'),
			countRepeat: count_repeat,
			timeProgress: time_progress,
			timePause: time_pause,
			startDelay: delay_exercise,
			deltaTime: delta_time,
			...props,
		}),
	);
}
