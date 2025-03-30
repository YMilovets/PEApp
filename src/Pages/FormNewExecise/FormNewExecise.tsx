import { useCallback } from 'react';

import Button from '../../Components/Button';
import ButtonWrapper from '../../Components/Button/ButtonWrapper';
import ModalAuth from '../../Components/ModalAuth';
import Panel from '../../Components/Panel/Panel';
import Portal from '../../Components/Portal';
import useSendForm from '../../Hooks/useSendForm';
import translate from '../../i18n';

import FormNewExerciseStruct from './FormNewExerciseStruct';

import style from './FormNewExecise.module.css';

function FormNewExecise() {
	const {
		handleCancel,
		handleMessage,
		handleSendExercise,
		handleSignAuth,
		modalError: authError,
		formMessage: message,
		addFormRef,
		image,
		setImage,
		isOpen,
	} = useSendForm();

	const handleResetMessage = useCallback(() => handleMessage(''), []);

	return (
		<Panel title="Добавить новое упражнение">
			<form
				className={style.form}
				ref={addFormRef}
				onSubmit={handleSendExercise}
			>
				{message && (
					<p
						className={style.formItemAlert}
						role="alert"
						aria-live="assertive"
					>
						{message}
					</p>
				)}
				<FormNewExerciseStruct
					image={image}
					onMessage={handleMessage}
					onSetImage={setImage}
				/>
				<div className={style.formManagerBtn}>
					<ButtonWrapper className={style.formBtn}>
						<Button type="submit">
							{translate('ExerciseText', 'sendButton')}
						</Button>
					</ButtonWrapper>
					<ButtonWrapper className={style.formBtn}>
						<Button
							tabIndex={-1}
							className={style.formBtnReset}
							type="reset"
							onClick={handleResetMessage}
						>
							{translate('ExerciseText', 'clearButton')}
						</Button>
					</ButtonWrapper>
				</div>
			</form>
			<Portal>
				{isOpen && (
					<ModalAuth
						onCancel={handleCancel}
						onSubmit={handleSignAuth}
						errorMsg={authError}
					/>
				)}
			</Portal>
		</Panel>
	);
}

export default FormNewExecise;
