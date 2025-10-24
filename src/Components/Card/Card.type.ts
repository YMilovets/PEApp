import { ExerciseItem } from '../../Types';

export type ExercisesListProps = Omit<
	ExerciseItem,
	'delay_exercise' | 'startDelay' | 'id'
>;
