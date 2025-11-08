import { useEffect } from 'react';
import clsx from 'clsx';

import {
	Button,
	ButtonGroup,
	Input,
	InputGroup,
	InputLabel,
	Modal,
	Portal,
} from '@/shared';

import useModalSendForm from '../../hooks/useModalSendForm';

import { ModalFromSendProps } from './ModalFormSend.type';

import styles from './ModalFormSend.module.css';

function ModalFormSend({ addFormRef }: ModalFromSendProps) {
	const {
		modalError: errorMsg,
		isOpen,
		onCancel,
		onSubmit,
	} = useModalSendForm(addFormRef);

	useEffect(() => {
		const handleKeydown = ({ key }: KeyboardEvent) => {
			if (key === 'Escape') onCancel?.();
		};

		document.body.addEventListener('keydown', handleKeydown);
		return () => {
			document.body.removeEventListener('keydown', handleKeydown);
		};
	}, []);

	return (
		<Portal>
			{isOpen && (
				<Modal header="Авторизация" onClose={onCancel}>
					{errorMsg && (
						<p
							aria-label="Сообщение об ошибке"
							role="alert"
							aria-live="assertive"
							dangerouslySetInnerHTML={{ __html: errorMsg }}
						/>
					)}
					<form onSubmit={onSubmit}>
						<small id="loginLabel" className={styles.formCaption}>
							Введите имя пользователя системы
						</small>
						<InputGroup className={styles.formGroup}>
							<InputLabel
								className={clsx(styles.formLabel)}
								linkedId="login"
								position="left"
							>
								Логин
							</InputLabel>
							<Input
								className={styles.formInput}
								type="text"
								id="login"
								required
								name="login"
								aria-describedby="loginLabel"
								autoComplete="nickname"
							/>
						</InputGroup>

						<small id="passLabel" className={styles.formCaption}>
							Введите пароль
						</small>
						<InputGroup className={styles.formGroup}>
							<InputLabel
								className={clsx(styles.formLabel)}
								linkedId="password"
								position="left"
							>
								Пароль
							</InputLabel>
							<Input
								className={styles.formInput}
								type="password"
								id="password"
								required
								name="password"
								aria-describedby="passLabel"
								autoComplete="current-password"
							/>
						</InputGroup>
						<div className={styles.formAuthManager}>
							<ButtonGroup className={styles.formAuthContainer}>
								<Button
									type="submit"
									className={styles.formAuthBtn}
								>
									Войти
								</Button>
							</ButtonGroup>
							<ButtonGroup className={styles.formAuthContainer}>
								<Button
									onClick={onCancel}
									className={clsx(
										styles.formAuthBtn,
										styles.formAuthBtnReset,
									)}
								>
									Отмена
								</Button>
							</ButtonGroup>
						</div>
					</form>
				</Modal>
			)}
		</Portal>
	);
}

export default ModalFormSend;
