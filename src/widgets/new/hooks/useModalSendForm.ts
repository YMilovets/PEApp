import { FormEvent, RefObject, useCallback } from 'react';
import { useUnit } from 'effector-react';

import { translate } from '@/shared';
import {
	$formParams,
	$isOpenModal,
	$modalAuthError,
	$savedImage,
	getTokenAuth,
	sendNewExercise,
	sendNewImageExercise,
	setFormMessage,
	setFormParameters,
	setIsOpenModal,
	setModalAuthError,
} from '@/widgets/new';

export default function useModalSendForm(
	addFormRef?: RefObject<HTMLFormElement>,
) {
	const formParams = useUnit($formParams);
	const modalError = useUnit($modalAuthError);
	const isOpen = useUnit($isOpenModal);
	const image = useUnit($savedImage);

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
					throw new Error(translate('NotificationText', '0x000'));
				}

				if (authCode) {
					throw new Error(translate('NotificationText', authCode));
				}

				try {
					setIsOpenModal(false);
					if (image) {
						formParams?.set('file', image);
						setFormParameters(formParams);
					}
					const { name: imageInputName, message: imageMessage } =
						await sendNewImageExercise({
							formData: formParams,
							token,
						});
					if (imageInputName && addFormRef) {
						(
							addFormRef.current?.elements[
								imageInputName
							] as HTMLInputElement
						).focus();
						throw new Error(imageMessage);
					}
					const { message, name } = await sendNewExercise({
						formData: formParams,
						token,
					});
					if (name && addFormRef) {
						(
							addFormRef.current?.elements[
								name
							] as HTMLInputElement
						).focus();
						throw new Error(message);
					}
					setFormMessage(message);

					if (addFormRef) {
						addFormRef.current?.reset();
					}

					setModalAuthError('');
				} catch (err) {
					setFormMessage((err as Error).message);
				}
			} catch (err) {
				setModalAuthError((err as Error).message);
			}
		},
		[formParams],
	);

	const handleCancel = useCallback(() => {
		setIsOpenModal(false);
		setModalAuthError('');
	}, []);

	return {
		onCancel: handleCancel,
		onSubmit: handleSignAuth,
		modalError,
		isOpen,
	};
}
