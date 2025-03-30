export interface FormNewExerciseStructProps {
	onSetImage: (image: Blob | null) => void;
	onMessage?: (message: string) => void;
	image: Blob | null;
}
