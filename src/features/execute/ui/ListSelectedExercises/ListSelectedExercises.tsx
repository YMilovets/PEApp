import clsx from 'clsx';
import { useUnit } from 'effector-react';

import { DragListItem, MultiSelectList } from '@/shared';

import useDragDrop from '../../hooks/useDragDrop';
import { $autoExecute } from '../../model';

import styles from './ListSelectedExercises.module.css';

function ListExercises() {
	const selectedAutoExercise = useUnit($autoExecute);

	const { handleDrop, setDragElementId } = useDragDrop();

	return (
		<MultiSelectList
			isDisableSelected
			title="Список выбранных упражнений"
			className={clsx(styles.selectedExercises, styles.selectedList)}
			style={{
				'--select-label-padding': 0,
				'--select-label-box-shadow': 'none',
				'--select-label-border-radius': '0.5rem',
			}}
			data={selectedAutoExercise.map(({ link, title, img, action }) => ({
				id: link ?? '',
				children: (titleId, descriptionId) => (
					<DragListItem
						action={action}
						link={link}
						img={img}
						title={title}
						onDragStart={setDragElementId}
						onDrop={handleDrop}
						titleId={`${titleId}-${link}`}
						descriptionId={`${descriptionId}-${link}`}
					/>
				),
			}))}
		/>
	);
}

export default ListExercises;
