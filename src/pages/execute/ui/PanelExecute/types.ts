import { ReactNode } from 'react';

export interface PanelExecuteProps {
	children: ReactNode;
	floatingButton?: ReactNode;
	spoilerList?: ReactNode;
	onScrollUpClick?: () => void;
}
