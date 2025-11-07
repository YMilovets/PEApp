import * as React from 'react';
import { AriaAttributes, FormHTMLAttributes, InputHTMLAttributes } from 'react';

interface InputGroupProps extends FormHTMLAttributes<HTMLFormElement> {
	children: React.ReactNode;
	className?: string;
}

interface InputProps
	extends InputHTMLAttributes<HTMLInputElement & AriaAttributes> {
	className?: string;
}

export type { InputGroupProps, InputProps };
