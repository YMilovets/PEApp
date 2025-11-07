import { HTMLInputTypeAttribute } from 'react';

export interface FormNewExerciseStructProps {
	onSetImage: (image: Blob | null) => void;
	onMessage?: (message: string) => void;
	image: Blob | null;
}

type CommonFormElementType = {
	label: string;
	description?: string;
	id: string;
	type?: HTMLInputTypeAttribute;
	required?: boolean;
	name: string;
	value?: string | number;
};

type NumberInputFormElementType = {
	min?: number;
	max?: number;
	step?: number;
};

export type FormConstructorType = CommonFormElementType &
	NumberInputFormElementType;
