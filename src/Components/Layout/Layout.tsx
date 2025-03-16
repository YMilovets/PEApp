import { ErrorBoundary } from 'react-error-boundary';
import { Outlet } from 'react-router-dom';

import ErrorMessage from '../ErrorMessage/ErrorMessage';
import Header from '../Header';

function Layout() {
	return (
		<>
			<Header />
			<ErrorBoundary FallbackComponent={ErrorMessage}>
				<Outlet />
			</ErrorBoundary>
		</>
	);
}

export default Layout;
