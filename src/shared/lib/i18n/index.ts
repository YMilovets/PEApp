import ExerciseText from './exerciseText';
import NotificationText from './notificationText';
import { TranslateProp, TranslateValue } from './types';

export default function translate(
	root: string,
	layerProp: TranslateProp,
): string {
	const listDictionaries: Record<
		string,
		Map<TranslateProp, TranslateValue>
	> = { NotificationText, ExerciseText };
	return (
		listDictionaries[root]
			? listDictionaries[root].get(layerProp) || layerProp
			: layerProp
	).toString();
}
