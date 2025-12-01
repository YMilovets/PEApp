import { useEffect, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';

import { SliderOptions, SliderReturnType } from './types';

export default function useSlider({
	loadingData,
	sliderID,
	gapSize,
	onMove,
}: SliderOptions): SliderReturnType {
	const [xPos, setXPos] = useState<number>(0);
	const [currentPos, setCurrentPos] = useState<number>(0);
	const [listItemCoords, setListItemCoords] = useState<Array<number>>();
	const [isDisableLeft, setIsDisableLeft] = useState(false);
	const [searchParams] = useSearchParams();

	const { pathname } = useLocation();

	const GAP = gapSize || 12;

	const handleMove = (position: number) => {
		onMove?.(position);
		setXPos(position);
	};

	const getLastSliderItemParams = () => {
		const slider = document.getElementById(sliderID);
		const lastSliderItem = listItemCoords?.slice(currentPos) ?? [];

		const lastSliderWidth = lastSliderItem.reduce(
			(sum, currentWidth) => sum + currentWidth + GAP,
			0,
		);

		return { lastSliderItem, lastSliderWidth, slider };
	};

	const handleDisableButtonLeft = (
		lastSliderItem: Array<number>,
		lastSliderWidth: number,
	) => {
		const slider = document.getElementById(sliderID);

		const lastCurrentSliderItem = lastSliderItem.at(-1);
		const isLastCurrentSliderPos =
			!!slider &&
			!!lastSliderItem &&
			!!lastCurrentSliderItem &&
			slider.clientWidth >= lastSliderWidth - lastCurrentSliderItem - GAP;

		setIsDisableLeft(isLastCurrentSliderPos);
	};

	useEffect(() => {
		const slider = document.getElementById(sliderID);
		const sliderItem = slider ? Array.from(slider?.children) : [];
		const sliderItemLength = sliderItem.map((elem) => elem.clientWidth);
		setListItemCoords(sliderItemLength);
		handleMove(0);
		// Исправлена ошибка неверной прокрутки слайдера при переходе на другую странцу
		setCurrentPos(0);
	}, [loadingData, sliderID, pathname, searchParams]);

	useEffect(() => {
		const { lastSliderWidth, lastSliderItem } = getLastSliderItemParams();
		handleDisableButtonLeft(lastSliderItem, lastSliderWidth);
	}, [listItemCoords]);

	const moveLeftSlider = () => {
		const { lastSliderItem, lastSliderWidth, slider } =
			getLastSliderItemParams();

		if (!slider || slider.clientWidth >= lastSliderWidth) {
			return;
		}
		setCurrentPos(currentPos + 1);

		if (listItemCoords) {
			handleDisableButtonLeft(lastSliderItem, lastSliderWidth);
			handleMove(xPos - listItemCoords[currentPos] - GAP);
		}
	};

	const moveRightSlider = () => {
		setIsDisableLeft(false);
		if (currentPos === 0) return;
		if (!listItemCoords) return;
		if (currentPos + 1 >= listItemCoords.length) {
			handleMove(xPos + listItemCoords[currentPos - 1] + GAP);
			setCurrentPos(currentPos - 1);
			return;
		}
		if (currentPos + 1 < listItemCoords.length && currentPos !== 1) {
			setCurrentPos(currentPos - 1);
			handleMove(xPos + listItemCoords[currentPos + 1] + GAP);
			return;
		}
		setCurrentPos(0);
		handleMove(0);
	};

	return {
		xPos,
		moveLeftSlider,
		moveRightSlider,
		isDisableRight: currentPos === 0,
		isDisableLeft,
	};
}
