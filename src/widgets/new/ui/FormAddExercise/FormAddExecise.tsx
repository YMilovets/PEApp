import {
	forwardRef,
	ForwardRefRenderFunction,
	RefObject,
	useCallback,
} from 'react';

import { FormExercise } from '@/entities/new';
import { Button, ButtonGroup, translate } from '@/shared';

import useForm from '../../hooks/useForm';
import { saveImage } from '../../model';

import styles from './FormAddExercise.module.css';

function FormAddExecise(_: unknown, ref: RefObject<HTMLFormElement>) {
	const {
		handleSendExercise,
		formMessage: message,
		image,
		handleMessage,
	} = useForm();

	const handleResetMessage = useCallback(() => handleMessage(''), []);

	return (
		<form className={styles.form} ref={ref} onSubmit={handleSendExercise}>
			{message && (
				<p
					className={styles.formItemAlert}
					role="alert"
					aria-live="assertive"
				>
					{message}
				</p>
			)}
			<FormExercise
				image={image}
				onMessage={handleMessage}
				onSetImage={saveImage}
			/>
			<div className={styles.formManagerBtn}>
				<ButtonGroup className={styles.formBtn}>
					<Button type="submit">
						{translate('ExerciseText', 'sendButton')}
					</Button>
				</ButtonGroup>
				<ButtonGroup className={styles.formBtn}>
					<Button
						tabIndex={-1}
						className={styles.formBtnReset}
						type="reset"
						onClick={handleResetMessage}
					>
						{translate('ExerciseText', 'clearButton')}
					</Button>
				</ButtonGroup>
			</div>
		</form>
	);
}

export default forwardRef(
	FormAddExecise as ForwardRefRenderFunction<HTMLFormElement | null>,
);
