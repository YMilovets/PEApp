import { restore } from 'effector';

import {
	saveImage,
	setFormMessage,
	setFormParameters,
	setIsOpenModal,
	setModalAuthError,
} from './events';

export const $isOpenModal = restore<boolean>(setIsOpenModal, false);

export const $modalAuthError = restore<string | null>(setModalAuthError, null);
export const $formMessage = restore<string | null>(setFormMessage, null);
export const $formParams = restore<FormData | null>(setFormParameters, null);

export const $savedImage = restore<Blob | null>(saveImage, null);
