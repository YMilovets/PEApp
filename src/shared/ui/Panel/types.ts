import { DetailedHTMLProps, HTMLAttributes, ReactNode } from 'react';

export interface PanelProps
	extends Omit<
		DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement>,
		'title'
	> {
	className?: string;
	children: ReactNode;
	title: ReactNode;
}
