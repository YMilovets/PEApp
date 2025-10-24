import { Suspense } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { Outlet } from 'react-router-dom';

import ErrorMessage from '../ErrorMessage/ErrorMessage';
import Header from '../Header';

function Layout() {
	return (
		<>
			<Header />
			<ErrorBoundary FallbackComponent={ErrorMessage}>
				<Suspense fallback="Загрузка...">
					<Outlet />
				</Suspense>
			</ErrorBoundary>
		</>
	);
}

export default Layout;
