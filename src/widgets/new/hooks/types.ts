export type ModalAuthParams = {
	onMessage: (message: string) => void;
	sendParams: FormData | null;
	image: Blob | null;
};
