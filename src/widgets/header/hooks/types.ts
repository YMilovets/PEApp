import { MouseEventHandler } from 'react';

export type SliderOptions = {
	loadingData: unknown;
	sliderID: string;
	gapSize?: number;
	onMove?: (position: number) => void;
};

export type SliderReturnType = {
	xPos: number;
	isDisableRight: boolean;
	isDisableLeft: boolean;
	moveLeftSlider: MouseEventHandler;
	moveRightSlider: MouseEventHandler;
};
