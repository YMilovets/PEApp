import { AriaAttributes, InputHTMLAttributes } from 'react';

interface InputProps
	extends InputHTMLAttributes<HTMLInputElement & AriaAttributes> {
	className?: string;
}

export type { InputProps };
