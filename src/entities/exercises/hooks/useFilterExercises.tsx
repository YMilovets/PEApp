import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useUnit } from 'effector-react';

import { $exerciseSliderPosition } from '@/entities/exercises';
import { $exerciseState } from '@/shared';

export default function useFilterExercises() {
	const [searchParams] = useSearchParams();
	const search = searchParams.get('search')?.toLowerCase();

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
