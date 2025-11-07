import { useCallback } from 'react';
import { useStore, useUnit } from 'effector-react';

import { $exerciseState, MultiSelectList } from '@/shared';

import {
	$autoExecute,
	setExecuteExerciseFx,
	setSelectedExercise,
} from '../../model';

function ListExercises() {
	const listExercise = useStore($exerciseState);
	const selectedAutoExercise = useUnit($autoExecute);

	const handleSelect = useCallback(
		(selectedType: number | string) => {
			const findExercise = listExercise.find(
				({ link }) => selectedType === link,
			);
			if (findExercise) {
				setSelectedExercise(findExercise);
				setExecuteExerciseFx(findExercise);
			}
		},
		[listExercise],
	);

	const defaultSelectIndexes = new Set(
		selectedAutoExercise.map(({ link }) => link),
	);
	return (
		<MultiSelectList
			onSelect={handleSelect}
			title="Список упражнений для выбора"
			data={listExercise.map(({ link, title }) => ({
				id: link ?? '',
				children: () => title,
			}))}
			style={{
				'--select-label-cursor': 'pointer',
			}}
			defaultSelectIndexes={defaultSelectIndexes}
		/>
	);
}

export default ListExercises;
