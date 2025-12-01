import {
	createElement,
	forwardRef,
	ForwardRefRenderFunction,
	RefObject,
} from 'react';
import clsx from 'clsx';

import { ButtonProp } from './Button.type';

import style from './Button.module.css';

function Button(
	{
		children,
		onClick,
		className,
		type,
		tabIndex,
		'aria-label': ariaLabel,
		title,
		isDisabled,
		...props
	}: ButtonProp,
	ref: RefObject<HTMLElement>,
) {
	const settingButton = {
		disabled: isDisabled,
		className: clsx(style.button, className),
		onClick,
		tabIndex,
		'aria-label': ariaLabel,
		title,
		ref,
	};
	if (type === 'reset') {
		return createElement('input', {
			...settingButton,
			type: 'reset',
			value: children?.toString(),
			...props,
		});
	}
	if (type === 'submit') {
		return createElement(
			'button',
			{ ...settingButton, type: 'submit', ...props },
			children,
		);
	}
	return createElement(
		'button',
		{ ...settingButton, type: 'button', ...props },
		children,
	);
}

export default forwardRef(
	Button as ForwardRefRenderFunction<HTMLElement, ButtonProp>,
);
