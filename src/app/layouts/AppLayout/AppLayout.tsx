import { Suspense } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { Outlet } from 'react-router-dom';

import { ErrorMessage } from '@/shared';
import { Header } from '@/widgets/header';

import SearchLayout from '../SearchLayout';

import styles from './AppLayout.module.css';

function AppLayout() {
	return (
		<div className={styles.root}>
			<Header />
			<ErrorBoundary FallbackComponent={ErrorMessage}>
				<Suspense fallback="Загрузка...">
					<div className={styles.outlet}>
						<Outlet />
					</div>
					<SearchLayout />
				</Suspense>
			</ErrorBoundary>
		</div>
	);
}

export default AppLayout;
