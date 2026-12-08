import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUnit } from 'effector-react';

import { createNotification, translate } from '@/shared';

import { $status, setStatus } from '../model';
import { CycleStatus } from '../types';

import { ExerciseReturnOptions } from './types';
import useCycle from './useCycle';

export default function useExercise({
	countRepeats = 0,
	timeExercise = 0,
	delayExercise = 0,
	deltaTime = 0,
	timePause = 0,
	title,
	onSetStatus,
	onSetMessage = () => {},
}: ExerciseReturnOptions) {
	const handleEndExercise = async () => {
		try {
			onSetMessage(null);
			await createNotification({
				body: `Вы успешно выполнили упражнение "${title}"! Приступайте к новому.`,
				title: translate('ExerciseText', 'endExercise'),
				onClick: () => navigate('/'),
			});
		} catch (error) {
			onSetMessage((error as Error).message);
		}
	};

	const status = useUnit($status);
	const { start, step, time, play, resetTimer } = useCycle({
		countRepeats,
		timeExercise,
		delayExercise,
		timePause,
		deltaTime,
		onCycleOver: handleEndExercise,
		onSetStatus,
	});
	const navigate = useNavigate();

	const handleStartExercise = async () => {
		start();
		try {
			onSetMessage(null);
			await createNotification({
				title: translate('ExerciseText', 'startExercise'),
				body: `Запущено новое упражнение "${title}".`,
			});
		} catch (error) {
			onSetMessage((error as Error).message);
		}
	};

	useEffect(() => {
		return () => {
			resetTimer();
			setStatus(CycleStatus.AFTER_LOADED);
		};
	}, []);

	return {
		play,
		step,
		time,
		status,
		handleStartExercise,
		handleEndExercise,
	};
}
