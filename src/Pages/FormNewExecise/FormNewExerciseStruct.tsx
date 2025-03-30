import {
	ChangeEventHandler,
	HTMLInputTypeAttribute,
	useCallback,
	useState,
} from 'react';
import clsx from 'clsx';

import Button from '../../Components/Button';
import { PasteIcon } from '../../Components/Icons';
import { Input, InputGroup, InputLabel } from '../../Components/InputGroup';
import useClipboard from '../../Hooks/useClipboard';
import translate from '../../i18n';

import formConstructor from './constants';
import { FormNewExerciseStructProps } from './types';

import style from './FormNewExecise.module.css';

function FormNewExerciseStruct({
	onMessage,
	onSetImage,
	image,
}: FormNewExerciseStructProps) {
	const [fileName, setFileName] = useState('');

	const handleCopyClick = useClipboard(onSetImage, onMessage);
	const handleChange = useCallback<ChangeEventHandler<HTMLInputElement>>(
		(e) => {
			return (type: HTMLInputTypeAttribute) => {
				if (type === 'file') {
					setFileName(
						Array.from(e.currentTarget.files ?? [])[0].name,
					);
					onSetImage(null);
					onMessage?.('');
				}
			};
		},
		[],
	);

	return formConstructor.map(
		({
			id,
			label,
			description,
			required,
			type,
			name,
			max,
			min,
			value,
			step,
		}) => (
			<div
				className={clsx(style.formItem, {
					[style.formItemLast]: id === 'img-exercise',
				})}
				key={id}
			>
				<small
					id={`label-description-${id}`}
					className={style.formCaption}
				>
					{description}
				</small>
				<InputGroup className={style.formGroup}>
					<InputLabel
						className={clsx(style.formLabel)}
						linkedId={id}
						position="left"
					>
						{label}
					</InputLabel>
					<Input
						className={clsx(style.formInput, {
							[style.formInputFile]: type === 'file',
						})}
						type={type}
						id={id}
						required={required}
						name={name}
						max={max}
						min={min}
						defaultValue={value}
						step={step}
						aria-describedby={`label-description-${id}`}
						onChange={handleChange}
					/>
					{type === 'file' && (
						<>
							<span className={style.formInputLabelFile}>
								{image
									? translate('NotificationText', '0x007')
									: fileName}
							</span>
							<Button
								className={style.formInputCopyBtn}
								onClick={handleCopyClick}
							>
								<PasteIcon />
								{translate('ExerciseText', 'pasteButton')}
							</Button>
						</>
					)}
				</InputGroup>
			</div>
		),
	);
}

export default FormNewExerciseStruct;
