import { Suspense } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { Outlet } from 'react-router-dom';

import { ErrorMessage } from '@/shared';
import { Header } from '@/widgets/header';

function AppLayout() {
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

export default AppLayout;
