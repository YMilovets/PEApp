import { DetailedHTMLProps, ReactNode } from 'react';

export interface PanelProps
	extends Omit<
		DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>,
		'title'
	> {
	className?: string;
	children: ReactNode;
	title: ReactNode;
}
