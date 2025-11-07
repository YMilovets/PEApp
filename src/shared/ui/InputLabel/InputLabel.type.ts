import { LabelHTMLAttributes, ReactNode } from 'react';

export interface InputLabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
	children: ReactNode;
	className?: string;
	position: 'left' | 'right';
	linkedId?: string;
}
