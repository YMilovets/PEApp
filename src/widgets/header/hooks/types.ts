import { MouseEventHandler } from 'react';

export type SliderOptions = {
	loadingData: unknown;
	sliderID: string;
	gapSize?: number;
	onMove?: (position: number) => void;
};

export type SliderReturnType = {
	xPos: number;
	moveLeftSlider: MouseEventHandler;
	moveRightSlider: MouseEventHandler;
};
