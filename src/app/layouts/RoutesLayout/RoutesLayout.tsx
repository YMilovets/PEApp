import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';

import AppLayout from '../AppLayout';

const PageExercise = lazy(() => import('@/pages/exercise'));
const PageExecuteExercise = lazy(() => import('@/pages/execute'));
const PageNewExercise = lazy(() => import('@/pages/new'));
const PageNotFound = lazy(() => import('@/pages/default'));
const PageMain = lazy(() => import('@/pages/main'));

function RoutesLayout() {
	return (
		<Routes>
			<Route path="/" element={<AppLayout />}>
				<Route index element={<PageMain />} />
				<Route path="exercise/:id" element={<PageExercise />} />
				<Route path="new" element={<PageNewExercise />} />
				<Route path="execute" element={<PageExecuteExercise />} />
				<Route path="*" element={<PageNotFound />} />
			</Route>
		</Routes>
	);
}

export default RoutesLayout;
