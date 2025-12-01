import { useParams } from 'react-router-dom';
import { useUnit } from 'effector-react';

import { $message } from '@/features/exercise';
import { $exerciseState } from '@/shared';

import { ExerciseItemProps } from './types';

import styles from './ExerciseItem.module.css';

export default function ExerciseItem({
	controlItems,
	settings,
}: ExerciseItemProps) {
	const { id } = useParams();

	const message = useUnit($message);

	const exercises = useUnit($exerciseState);
	const selectedExercise =
		exercises.find(({ link }) => link === id) ?? exercises[0];

	const { title, action, img } = selectedExercise || {};

	return (
		<section className={styles.exercisePage}>
			<article className={styles.exercisePageContainer}>
				<header className={styles.exercisePageHeader}>
					<h1 className={styles.exercisePageTitle}>{title}</h1>
				</header>
				{settings}
				{message && (
					<p className={styles.exercisePageMessage} role="alert">
						{message}
					</p>
				)}
				<div className={styles.exercisePageManager}>
					<div className={styles.exercisePageManagerContainer}>
						<figure className={styles.exercisePageImgContainer}>
							<img
								className={styles.exercisePageImg}
								src={img}
								alt=""
							/>
						</figure>
						{controlItems}
					</div>
				</div>
				<div
					className={styles.exercisePageText}
					dangerouslySetInnerHTML={{ __html: action || '' }}
				/>
			</article>
		</section>
	);
}
