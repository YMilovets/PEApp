import { DragEvent, useCallback, useState } from 'react';

import { setOrderExercise } from '../model/events';

export default function useDragDrop() {
	const [dragElementId, setDragElementId] = useState<
		string | undefined | null
	>(null);

	const handleDrop = useCallback(
		(e: DragEvent<HTMLElement>) => {
			const dropElementId = e.currentTarget.dataset.id;
			if (dragElementId && dropElementId) {
				setOrderExercise({
					dragElementId,
					dropElementId,
				});
			}
		},
		[dragElementId],
	);

	return { handleDrop, setDragElementId };
}
