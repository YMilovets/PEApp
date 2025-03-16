import clsx from 'clsx';

import { ButtonWrapperProps } from './Button.type';

import style from './Button.module.css';

export default function ButtonWrapper({
	children,
	className,
}: ButtonWrapperProps) {
	return (
		<div className={clsx(style.buttonWrapper, className)}>{children}</div>
	);
}
