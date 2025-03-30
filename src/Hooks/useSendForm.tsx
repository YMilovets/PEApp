import { FormEvent, useCallback, useRef, useState } from 'react';

import translate from '../i18n';
import {
	getTokenAuth,
	sendNewExercise,
	sendNewImageExercise,
} from '../Store/effects';

export default function useSendForm() {
	const [modalError, setAuthError] = useState<string>();
	const [formMessage, setFormMessage] = useState<string>();
	const [sendParams, setSendParams] = useState<FormData | null>(null);
	const [isOpen, setIsModalActive] = useState(false);

	const addFormRef = useRef<HTMLFormElement>(null);
	const [image, setImage] = useState<Blob | null>(null);

	const handleSignAuth = useCallback(
		async (e: FormEvent) => {
			e.preventDefault();
			const authFormData = new FormData(
				e.currentTarget as HTMLFormElement,
			);

			try {
				let token = '';
				let authCode = '';
				try {
					const { key, code } = await getTokenAuth(authFormData);
					authCode = code;
					token = key;
				} catch {
					throw new Error(
						translate('NotificationText', '0x000') as string,
					);
				}

				if (authCode) {
					throw new Error(
						translate('NotificationText', authCode) as string,
					);
				}

				try {
					setIsModalActive(false);
					if (image) sendParams?.set('file', image);
					const { name: imageInputName, message: imageMessage } =
						await sendNewImageExercise({
							formData: sendParams,
							token,
						});
					if (imageInputName) {
						(
							addFormRef.current?.elements[
								imageInputName
							] as HTMLInputElement
						).focus();
						throw new Error(imageMessage);
					}
					const { message, name } = await sendNewExercise({
						formData: sendParams,
						token,
					});
					if (name) {
						(
							addFormRef.current?.elements[
								name
							] as HTMLInputElement
						).focus();
						throw new Error(message);
					}
					setFormMessage(message);
					addFormRef.current?.reset();
					setAuthError('');
				} catch (err) {
					setFormMessage((err as Error).message);
				}
			} catch (err) {
				setAuthError((err as Error).message);
			}
		},
		[sendParams],
	);

	const handleCancel = useCallback(() => {
		setIsModalActive(false);
		setAuthError('');
	}, []);

	const handleSendExercise = useCallback((e: FormEvent) => {
		e.preventDefault();
		const formData = new FormData(e.currentTarget as HTMLFormElement);

		setSendParams(formData);
		setIsModalActive(true);
		setFormMessage('');
	}, []);

	return {
		handleCancel,
		handleMessage: setFormMessage,
		handleSendExercise,
		handleSignAuth,
		modalError,
		formMessage,
		addFormRef,
		image,
		setImage,
		isOpen,
	};
}
