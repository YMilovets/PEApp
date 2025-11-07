import { restore } from 'effector';

import { setSliderPosition } from './events';

export const $exerciseSliderPosition = restore<number>(setSliderPosition, 0);
