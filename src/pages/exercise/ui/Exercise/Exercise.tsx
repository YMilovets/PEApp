import { useParams } from 'react-router-dom';
import { useUnit } from 'effector-react';

import { Control, Settings } from '@/features/exercise';
import PageNotFound from '@/pages/default';
import { $exerciseState, useClearSearch } from '@/shared';

import ExerciseItem from '../ExerciseItem';

function Exercise() {
	const { id } = useParams();

	const exercises = useUnit($exerciseState);
	const selectedExercise =
		exercises.find(({ link }) => link === id) ?? exercises[0];

	useClearSearch('#global-search');

	if (!selectedExercise) {
		return <PageNotFound />;
	}

	return <ExerciseItem controlItems={<Control />} settings={<Settings />} />;
}

export default Exercise;
