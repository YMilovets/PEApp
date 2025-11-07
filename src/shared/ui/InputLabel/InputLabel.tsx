import clsx from 'clsx';

import { InputLabelProps } from './InputLabel.type';

import style from './InputLabel.module.css';

function InputLabel({
	children,
	className,
	position,
	linkedId,
}: InputLabelProps) {
	return (
		<label
			style={{
				background: 'var(--input-label-background)',
			}}
			htmlFor={linkedId}
			className={clsx(
				style.inputLabel,
				{ [style.inputLabelLeft]: position === 'left' },
				{ [style.inputLabelRight]: position === 'right' },
				className,
			)}
		>
			{children}
		</label>
	);
}

export default InputLabel;
