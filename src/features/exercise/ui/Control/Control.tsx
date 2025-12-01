import { useParams } from 'react-router-dom';
import clsx from 'clsx';
import { useUnit } from 'effector-react';

import {
	$exerciseState,
	Button,
	ButtonGroup,
	PauseIcon,
	StartIcon,
	translate,
} from '@/shared';

import useAudio from '../../hooks/useAudio';
import useExercise from '../../hooks/useExercise';
import {
	$exerciseDelay,
	$volume,
	setMessage,
	setStatus,
	setVolumeNotification,
} from '../../model';
import { CycleStatus } from '../../types';
import { getTimeDisplay } from '../../utils';

import { ControlProps } from './types';

import styles from './Control.module.css';

function Control({ className }: ControlProps) {
	const { id } = useParams();

	const exercises = useUnit($exerciseState);
	const exerciseDelay = useUnit($exerciseDelay);

	const { countRepeat, timeProgress, title, deltaTime, timePause } = {
		...(exercises.find(({ link }) => link === id) ?? exercises[0]),
	};

	const {
		handleStartExercise: start,
		status,
		time,
		play,
		step,
	} = useExercise({
		countRepeats: countRepeat,
		timeExercise: timeProgress,
		delayExercise: exerciseDelay,
		timePause,
		deltaTime,
		title,
		onSetMessage: setMessage,
		onSetStatus: setStatus,
	});

	const volume = useUnit($volume);

	const handleChangeVolume = (changedVol: number) => {
		if (changedVol <= 100 && changedVol >= 0)
			setVolumeNotification(changedVol);
	};

	useAudio(
		[
			{
				source: '/audio/end.wav',
				excludedStatus: [CycleStatus.AFTER_LOADED],
				includedStatus: [CycleStatus.PAUSED],
			},
			{
				source: '/audio/start.wav',
				excludedStatus: [CycleStatus.AFTER_LOADED],
				includedStatus: [CycleStatus.STARTED],
			},
			{
				source: '/audio/end.wav',
				includedStatus: [CycleStatus.FINISHED],
			},
		],
		status,
		volume,
	);

	document.onkeyup = (e) => {
		if ((e.target as Element)?.nodeName.toLowerCase() === 'input') return;
		if (
			(e.key.toLowerCase() === 's' || e.key.toLowerCase() === 'ы') &&
			(status === CycleStatus.FINISHED ||
				status === CycleStatus.AFTER_LOADED)
		) {
			start();
		}
		if (e.key.toLowerCase() === 'p' || e.key.toLowerCase() === 'з')
			play(status);
		if (e.key === '+') handleChangeVolume(volume + 1);
		if (e.key === '-') handleChangeVolume(volume - 1);
	};

	return (
		<div className={clsx(className, styles.exercisePageTimerContainer)}>
			<ButtonGroup className={styles.exercisePageTimerStartBtn}>
				<Button
					disabled={
						status !== CycleStatus.AFTER_LOADED &&
						status !== CycleStatus.FINISHED
					}
					onClick={start}
					className={styles.exercisePageStartBtn}
				>
					<StartIcon height={40} width={40} />
					<span>{translate('ExerciseText', 'startButton')}</span>
				</Button>
			</ButtonGroup>
			<ButtonGroup className={styles.exercisePageTimerPausetn}>
				<Button
					onClick={() => play(status)}
					className={styles.exercisePagePauseBtn}
					disabled={
						status === CycleStatus.FINISHED ||
						status === CycleStatus.AFTER_LOADED
					}
				>
					<PauseIcon height={40} width={40} />
					<span>
						{status === CycleStatus.STOPPED
							? translate('ExerciseText', 'playButton')
							: translate('ExerciseText', 'pauseButton')}{' '}
						(P)
					</span>
				</Button>
			</ButtonGroup>
			<div className={styles.exercisePageTimer}>
				<small
					dangerouslySetInnerHTML={{
						__html: translate('ExerciseText', 'lastTimeRepeat'),
					}}
				/>
				<h1 className={styles.exercisePageValue}>
					{getTimeDisplay(status, time, timeProgress)}
				</h1>
			</div>
			<div className={styles.exercisePageTimer}>
				<small
					dangerouslySetInnerHTML={{
						__html: translate('ExerciseText', 'countRepeat'),
					}}
				/>
				<h1 className={styles.exercisePageValue}>
					{status === CycleStatus.FINISHED ||
					status === CycleStatus.AFTER_LOADED
						? '-'
						: step}
				</h1>
			</div>
		</div>
	);
}

export default Control;
