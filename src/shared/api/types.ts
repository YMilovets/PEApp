export type ExerciseApiResponse = {
	img: { url: string };
	title: string;
	action: string;
	link?: string;
	count_repeat?: number;
	time_progress?: number;
	time_pause?: number;
	delta_time?: number;
	delay_exercise: number;
	id: number | string;
};
