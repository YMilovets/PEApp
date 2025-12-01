import { ChangeEventHandler, HTMLInputTypeAttribute, useState } from 'react';
import clsx from 'clsx';

import {
	Button,
	Input,
	InputGroup,
	InputLabel,
	PasteIcon,
	translate,
	useClipboardImage,
} from '@/shared';

import formConstructor from './constants';
import { FormNewExerciseStructProps } from './types';

import style from './FormExercise.module.css';

function FormExercise({
	onMessage,
	onSetImage,
	image,
}: FormNewExerciseStructProps) {
	const [fileName, setFileName] = useState('');

	const handleCopyClick = useClipboardImage(onSetImage, onMessage);
	const handleChange: ChangeEventHandler<HTMLInputElement> = (e) => {
		return (type: HTMLInputTypeAttribute) => {
			if (type === 'file') {
				setFileName(Array.from(e.currentTarget.files ?? [])[0].name);
				onSetImage(null);
				onMessage?.('');
			}
		};
	};

	return (
		<>
			{formConstructor.map(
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
											? translate(
													'NotificationText',
													'0x007',
											  )
											: fileName}
									</span>
									<Button
										className={style.formInputCopyBtn}
										onClick={handleCopyClick}
										title={translate(
											'ExerciseText',
											'pasteButton',
										)}
									>
										<PasteIcon />
										<span
											className={
												style.formInputCopyBtnTitle
											}
										>
											{translate(
												'ExerciseText',
												'pasteButton',
											)}
										</span>
									</Button>
								</>
							)}
						</InputGroup>
					</div>
				),
			)}
		</>
	);
}

export default FormExercise;
