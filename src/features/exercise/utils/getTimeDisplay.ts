import { PauseIcon } from '@/shared';

import { CycleStatus } from '../types';

export default function getTimeDisplay(
	status: CycleStatus,
	time?: number,
	defaultTime: number | string = '-',
) {
	if (
		status === CycleStatus.FINISHED ||
		status === CycleStatus.AFTER_LOADED
	) {
		return '-';
	}
	if (
		status === CycleStatus.PAUSED ||
		status === CycleStatus.STOPPED ||
		time === 0
	) {
		return PauseIcon({
			height: 58,
			width: 58,
			style: { '--icon-fill-color': 'var(--root-text-color)' },
		});
	}
	return Number(time || defaultTime);
}
