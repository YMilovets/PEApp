import { CycleStatus } from '../types';

export type AudioProps = Array<{
	source: string;
	excludedStatus?: Array<CycleStatus>;
	includedStatus?: Array<CycleStatus>;
}>;

export type TimerProps = {
	initialTime: number;
	stepTime?: number;
	onTimeOver?: () => unknown | void;
	onTimeStart?: () => unknown | void;
};

export type CycleProps = {
	countRepeats: number;
	timeExercise: number;
	delayExercise: number;
	timePause: number;
	deltaTime: number;
	onCycleOver?: () => void;
	onSetStatus?: (status: CycleStatus) => void;
};

export type TimerStatus = 'stopped' | 'actived';

export type ExerciseReturnOptions = Partial<
	Omit<CycleProps, 'onCycleOver'> & {
		title: string;
		onSetMessage: (message: string | null) => void;
	}
>;
