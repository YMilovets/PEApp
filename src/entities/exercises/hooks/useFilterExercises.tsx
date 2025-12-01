import { useMemo } from 'react';
import { useUnit } from 'effector-react';

import { $exerciseSliderPosition } from '@/entities/exercises';
import { $exerciseState, useGlobalSearch } from '@/shared';

export default function useFilterExercises() {
	const { search } = useGlobalSearch();

	const sliderPosition = useUnit($exerciseSliderPosition);

	const items = useUnit($exerciseState);

	const itemWithSearchFilter = useMemo(
		() =>
			items.filter(
				(post) => !search || post.title.toLowerCase().includes(search),
			),
		[search, items],
	);

	return { itemWithSearchFilter, sliderPosition };
}
