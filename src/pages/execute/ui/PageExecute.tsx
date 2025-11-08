import { useRef } from 'react';

import {
	ButtonFloat,
	ListExercises,
	ListSelectedExercises,
} from '@/features/execute';

import PanelExecute from './PanelExecute/PanelExecute';

function PageExecute() {
	const floatBtnRef = useRef<HTMLButtonElement | null>(null);

	return (
		<PanelExecute
			floatingButton={<ButtonFloat ref={floatBtnRef} />}
			spoilerList={<ListExercises />}
			onScrollUpClick={() => {
				floatBtnRef.current?.click();
			}}
		>
			<ListSelectedExercises />
		</PanelExecute>
	);
}

export default PageExecute;
