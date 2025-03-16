import { HashRouter, Route, Routes } from 'react-router-dom';

import Exercise from '../../Pages/Exercise';
import FormExecuteExercise from '../../Pages/FormExecuteExercise';
import FormNewExecise from '../../Pages/FormNewExecise';
import NotFoundPage from '../../Pages/NotFoundPage';
import ExercisesList from '../ExercisesList/ExercisesList';
import Layout from '../Layout';

function App() {
	return (
		<HashRouter>
			<Routes>
				<Route path="/" element={<Layout />}>
					<Route index element={<ExercisesList />} />
					<Route path="exercise/:id" element={<Exercise />} />
					<Route path="new" element={<FormNewExecise />} />
					<Route path="*" element={<NotFoundPage />} />
					<Route path="execute" element={<FormExecuteExercise />} />
				</Route>
			</Routes>
		</HashRouter>
	);
}

export default App;
