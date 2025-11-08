import { createEvent } from 'effector';

export const setIsOpenModal = createEvent<boolean>();
export const setModalAuthError = createEvent<string | null>();
export const setFormMessage = createEvent<string | null>();
export const setFormParameters = createEvent<FormData | null>();
export const saveImage = createEvent<Blob | null>();
