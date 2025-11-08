import { createEffect } from 'effector';

export const getTokenAuth = createEffect(async (params: FormData) => {
	const url = `${import.meta.env.VITE_LOCAL_API}/auth`;
	const token = await fetch(url, { method: 'POST', body: params });
	return token.json();
});

export const sendNewExercise = createEffect(
	async ({
		formData,
		token,
	}: {
		formData: FormData | null;
		token: string;
	}) => {
		const url = `${import.meta.env.VITE_LOCAL_API}/add`;

		const result = await fetch(url, {
			method: 'POST',
			body: formData,
			headers: new Headers({
				Authorization: `Bearer ${token}`,
			}),
		});
		return result.json();
	},
);

export const sendNewImageExercise = createEffect(
	async ({
		formData,
		token,
	}: {
		formData: FormData | null;
		token: string;
	}) => {
		const url = `${import.meta.env.VITE_LOCAL_API}/imageload`;

		const result = await fetch(url, {
			method: 'POST',
			body: formData,
			headers: new Headers({
				Authorization: `Bearer ${token}`,
			}),
		});
		return result.json();
	},
);
