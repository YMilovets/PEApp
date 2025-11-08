import { FormEvent, useCallback } from 'react';
import { useUnit } from 'effector-react';

import {
	$formMessage,
	$savedImage,
	setFormMessage,
	setFormParameters,
	setIsOpenModal,
} from '@/widgets/new';

export default function useForm() {
	const formMessage = useUnit($formMessage);
	const image = useUnit($savedImage);

	const handleSendExercise = useCallback((e: FormEvent) => {
		e.preventDefault();
		const formData = new FormData(e.currentTarget as HTMLFormElement);

		setFormParameters(formData);
		setIsOpenModal(true);
		setFormMessage('');
	}, []);

	return {
		handleMessage: setFormMessage,
		handleSendExercise,
		formMessage,
		image,
	};
}
