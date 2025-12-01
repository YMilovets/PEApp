export type ExerciseItem = {
	img: string;
	title: string;
	action: string;
	link?: string;
	countRepeat?: number;
	timeProgress?: number;
	timePause?: number;
	deltaTime?: number;
	startDelay: number;
	id: number | string;
	exerciseId?: number;
};

export type ExercisesType = Array<ExerciseItem>;
