import { ExerciseItem } from '@/shared';

export type ExercisesListProps = Omit<
	ExerciseItem,
	'delay_exercise' | 'startDelay' | 'id'
>;
