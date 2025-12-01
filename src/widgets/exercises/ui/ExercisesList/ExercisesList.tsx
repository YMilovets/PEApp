import { memo, useEffect } from 'react';
import clsx from 'clsx';
import { useUnit } from 'effector-react';

import { CardExercise, useFilterExercises } from '@/entities/exercises';
import {
	$exerciseStateError,
	getExercisesRequestFx,
	setRenderSliderStatus,
	translate,
	useClearSearch,
} from '@/shared';

import { ExercisesListProps } from './types';

import style from './ExercisesList.module.css';

export default function ExercisesList({ className }: ExercisesListProps) {
	const { itemWithSearchFilter, sliderPosition } = useFilterExercises();

	const error = useUnit($exerciseStateError);
	const loading = useUnit(getExercisesRequestFx.pending);

	useClearSearch('#global-search');

	const CardContainer = memo(CardExercise);
	const isExistItems = itemWithSearchFilter.length > 0;

	useEffect(() => {
		setRenderSliderStatus();
	}, []);

	if (error) {
		throw new Error(
			`${translate(
				'NotificationText',
				error.message,
			)}<br /><b>Код ошибки:</b> ${error.message}`,
		);
	}

	if (loading) {
		return <p>{translate('NotificationText', '0x001')}</p>;
	}

	return (
		<section className={clsx(className, style.listExercises)}>
			<div
				style={{ transform: `translateX(${sliderPosition}px)` }}
				id="slider-exercises"
				className={clsx(style.listExercisesContainer, {
					[style.listExercisesContainerExist]: isExistItems,
					[style.listExercisesContainerNonExist]: !isExistItems,
				})}
			>
				{isExistItems ? (
					itemWithSearchFilter.map(({ img, title, action, link }) => (
						<CardContainer
							key={link}
							img={img}
							title={title}
							action={action}
							link={link}
						/>
					))
				) : (
					<p
						role="alert"
						className={style.message}
						dangerouslySetInnerHTML={{
							__html: translate('NotificationText', '0x002'),
						}}
					/>
				)}
			</div>
		</section>
	);
}
