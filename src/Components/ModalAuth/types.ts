import { FormEvent } from 'react';

export interface ModalAuthProps {
	onCancel?: () => void;
	onSubmit?: (e: FormEvent) => void;
	errorMsg?: string;
}
