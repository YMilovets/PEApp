import { useLocation } from 'react-router-dom';
import clsx from 'clsx';

import { useGlobalSearch } from '@/shared';
import { ExercisesList } from '@/widgets/exercises';

import styles from './SearchLayout.module.css';

function SearchLayout() {
	const { search } = useGlobalSearch();
	const { pathname } = useLocation();

	const isSearchExercises = search && search !== '';
	const isRoot = pathname === '/';
	const isHideSearch = !isSearchExercises || isRoot;

	return (
		<div
			className={clsx(styles.search, {
				[styles.searchHide]: isHideSearch,
			})}
		>
			{!isHideSearch && (
				<ExercisesList className={styles.searchExercises} />
			)}
		</div>
	);
}

export default SearchLayout;
