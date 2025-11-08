import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';

import { getExecuteExerciseFx } from '@/features/execute';
import { Button, getExercisesRequestFx, Panel, Spoiler } from '@/shared';

import { PanelExecuteProps } from './types';

import styles from './PanelExecute.module.css';

function PanelExecute({
	children,
	floatingButton,
	spoilerList,
	onScrollUpClick,
}: PanelExecuteProps) {
	const spoilerRef = useRef<HTMLDivElement>(null);

	const [isSpoilered, setIsSpoilered] = useState(false);

	useEffect(() => {
		getExercisesRequestFx();
		getExecuteExerciseFx();
	}, []);

	return (
		<Panel
			className={styles.executePage}
			title={<span>Настроить автоматический запуск упражнений</span>}
		>
			<Button
				onClick={(e) => {
					e.stopPropagation();
					spoilerRef.current?.click();
				}}
				className={clsx(styles.executePageSpoilerLabel, {
					[styles.executePageSpoilerLabelSticky]: isSpoilered,
				})}
			>
				Выбрать упражнения
			</Button>
			<div
				className={clsx(styles.executePageContainer, {
					[styles.executePageContainerSpoilered]: isSpoilered,
				})}
			>
				<div className={styles.executePageSpoilerContainer}>
					<Spoiler
						customCaption={'\u00A0'}
						style={{
							'--spoiler-body-margin': '1rem 0 0',
							'--spoiler-border-radius': '0.45rem',
							'--height-spoiler': 'calc(100vh - 4rem)',
						}}
						className={styles.executePageSpoiler}
						onClick={() => {
							setIsSpoilered(!isSpoilered);
							if (isSpoilered && window.scrollY > 0) {
								onScrollUpClick?.();
							}
						}}
						ref={spoilerRef}
					>
						<div className={styles.executePageList}>
							<div>{spoilerList}</div>
						</div>
					</Spoiler>
				</div>
				{children}
			</div>
			{floatingButton}
		</Panel>
	);
}

export default PanelExecute;
