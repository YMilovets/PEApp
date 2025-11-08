import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';

import { getExercisesRequestFx } from '@/shared';

import RoutesLayout from './layouts/RoutesLayout';

import './index.css';

getExercisesRequestFx();
createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<HashRouter>
			<RoutesLayout />
		</HashRouter>
	</StrictMode>,
);
