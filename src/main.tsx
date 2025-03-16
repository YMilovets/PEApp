import React from 'react';
import ReactDOM from 'react-dom/client';

import App from './Components/App';
import { getExercisesRequestFx } from './Store/exercise';

import './index.css';

getExercisesRequestFx();
ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
	<React.StrictMode>
		<App />
	</React.StrictMode>,
);
