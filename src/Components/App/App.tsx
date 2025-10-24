import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';

import Layout from '../Layout';

const Exercise = lazy(() => import('../../Pages/Exercise'));
const FormExecuteExercise = lazy(
	() => import('../../Pages/FormExecuteExercise'),
);
const FormNewExecise = lazy(() => import('../../Pages/FormNewExecise'));
const NotFoundPage = lazy(() => import('../../Pages/NotFoundPage'));
const ExercisesList = lazy(() => import('../ExercisesList/ExercisesList'));

function App() {
	return (
		<Routes>
			<Route path="/" element={<Layout />}>
				<Route index element={<ExercisesList />} />
				<Route path="exercise/:id" element={<Exercise />} />
				<Route path="new" element={<FormNewExecise />} />
				<Route path="execute" element={<FormExecuteExercise />} />
				<Route path="*" element={<NotFoundPage />} />
			</Route>
		</Routes>
	);
}

export default App;
