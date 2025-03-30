import { ChangeEvent, useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { CycleProps, CycleStatus } from '../../Hooks/types';
import useCycle from '../../Hooks/useCycle';
import translate from '../../i18n';
import { createNotification } from '../../Shared';
import { setDelayExercise, setVolumeNotification } from '../../Store/events';

export default function useExercise({
	countRepeats = 0,
	timeExercise = 0,
	delayExercise = 0,
	deltaTime = 0,
	timePause = 0,
	title,
}: Partial<CycleProps> & { title?: string }) {
	const handleEndExercise = useCallback(async () => {
		try {
			setMessage(null);
			await createNotification({
				body: `Вы успешно выполнили упражнение "${title}"! Приступайте к новому.`,
				title: translate('ExerciseText', 'endExercise'),
				onClick: () => navigate('/'),
			});
		} catch (error) {
			setMessage((error as Error).message);
		}
	}, [title]);

	const { start, step, status, time, play } = useCycle({
		countRepeats,
		timeExercise,
		delayExercise,
		timePause,
		deltaTime,
		onCycleOver: handleEndExercise,
	});
	const navigate = useNavigate();
	const [message, setMessage] = useState<string | null>();

	const handleStartExercise = useCallback(async () => {
		start();
		try {
			setMessage(null);
			await createNotification({
				title: translate('ExerciseText', 'startExercise'),
				body: `Запущено новое упражнение "${title}".`,
			});
		} catch (error) {
			setMessage((error as Error).message);
		}
	}, [title]);

	const handleChangeDelay = useCallback(
		(e: ChangeEvent<HTMLInputElement>) => {
			e.preventDefault();
			if (status === CycleStatus.AFTER_LOADED) {
				setDelayExercise(+e.currentTarget.value);
			}
		},
		[status],
	);

	const handleChangeVolume = useCallback(
		(e: ChangeEvent<HTMLInputElement>) => {
			e.preventDefault();
			setVolumeNotification(+e.currentTarget.value);
		},
		[],
	);

	return {
		play,
		step,
		time,
		message,
		status,
		handleStartExercise,
		handleEndExercise,
		handleChangeVolume,
		handleChangeDelay,
	};
}
