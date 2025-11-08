import { useRef } from 'react';

import { Panel } from '@/shared';
import { FormAddExercise, ModalFormSend } from '@/widgets/new';

function PageNewExercise() {
	const formRef = useRef<HTMLFormElement | null>(null);
	return (
		<Panel title="Добавить новое упражнение">
			<FormAddExercise ref={formRef} />
			<ModalFormSend addFormRef={formRef} />
		</Panel>
	);
}

export default PageNewExercise;
