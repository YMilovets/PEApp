import { ChangeEvent } from 'react';
import clsx from 'clsx';
import { useUnit } from 'effector-react';

import { Input, InputGroup, InputLabel, Spoiler } from '@/shared';

import {
	$exerciseDelay,
	$status,
	$volume,
	setExerciseDelay,
	setVolumeNotification,
} from '../../model';
import { CycleStatus } from '../../types';

import styles from './Settings.module.css';

function Settings() {
	const exerciseDelay = useUnit($exerciseDelay);
	const volume = useUnit($volume);
	const status = useUnit($status);

	const handleChangeDelay = (e: ChangeEvent<HTMLInputElement>) => {
		e.preventDefault();
		if (
			status === CycleStatus.AFTER_LOADED ||
			status === CycleStatus.FINISHED
		) {
			setExerciseDelay(+e.currentTarget.value);
		}
	};

	const handleChangeVolume = (e: ChangeEvent<HTMLInputElement>) => {
		e.preventDefault();
		setVolumeNotification(+e.currentTarget.value);
	};

	return (
		<Spoiler
			className={styles.exercisePageSpoilerContainer}
			style={{
				'--spoiler-padding': '0.2rem 0.55rem',
				'--spoiler-border-radius': '0.45rem',
			}}
			customCaption={
				<p className={styles.exercisePageSpoilerLabel}>Настройки</p>
			}
		>
			<div className={styles.exercisePageSpoiler}>
				<div>
					<small className={styles.exercisePageCaption}>
						Укажите время задержки от 0 до 10 секунд
					</small>
					<InputGroup className={styles.exercisePageDelay}>
						<InputLabel
							className={clsx(styles.exercisePageLabel, {
								[styles.exercisePageLabelActive]:
									status !== CycleStatus.FINISHED &&
									status !== CycleStatus.AFTER_LOADED,
							})}
							linkedId="time-delay-exercise"
							position="left"
						>
							Время задержки
						</InputLabel>
						<Input
							className={styles.exercisePageDelayInput}
							type="number"
							min="0"
							max="10"
							value={exerciseDelay}
							id="time-delay-exercise"
							onChange={handleChangeDelay}
							disabled={
								status !== CycleStatus.FINISHED &&
								status !== CycleStatus.AFTER_LOADED
							}
						/>
					</InputGroup>
					<small className={styles.exercisePageCaption}>
						Настройка громкости звука уведомления
					</small>
					<InputGroup className={styles.exercisePageDelay}>
						<InputLabel
							className={clsx(styles.exercisePageLabel)}
							linkedId="volume-sound"
							position="left"
						>
							Громкость
						</InputLabel>
						<Input
							className={styles.exercisePageDelayInput}
							type="range"
							min="0"
							max="100"
							value={volume}
							id="volume-sound"
							onChange={handleChangeVolume}
						/>
					</InputGroup>
				</div>
			</div>
		</Spoiler>
	);
}

export default Settings;
