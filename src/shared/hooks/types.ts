import { MutableRefObject, SyntheticEvent } from 'react';

export type OutsideClickProps<TElement = Element> = Partial<{
	excluded: Array<MutableRefObject<HTMLElement | null>>;
	onClick: (e?: SyntheticEvent<TElement>) => void;
}>;
