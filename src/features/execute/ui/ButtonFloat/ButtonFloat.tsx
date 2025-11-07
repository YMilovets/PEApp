import { forwardRef, ForwardRefRenderFunction, RefObject } from 'react';

import { Button } from '@/shared';

import useScroll from '../../hooks/useScroll';

import styles from './ButtonFloat.module.css';

function ButtonFloat(_: unknown, ref: RefObject<HTMLButtonElement>) {
	const { handleScrollPage, isScrollBtn, isBottom, scrollPos, isScrolling } =
		useScroll();

	if (scrollPos > 0 && isScrollBtn)
		return (
			<Button
				onClick={handleScrollPage}
				className={styles.buttonFloat}
				type="button"
				disabled={isScrolling}
				ref={ref}
			>
				{isBottom ? 'Вверх' : 'Вниз'}
			</Button>
		);

	return null;
}

export default forwardRef(
	ButtonFloat as ForwardRefRenderFunction<HTMLButtonElement>,
);
