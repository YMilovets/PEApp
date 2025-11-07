import { useRef } from 'react';

import { CloseIcon, useOutsideClick } from '@/shared';
import useFixedScroll from '@/shared/hooks/useFixedScroll';

import Button from '../Button';

import { ModalProps } from './types';

import style from './Modal.module.css';

function Modal({ children, header, onClose }: ModalProps) {
	const modalContainer = useRef(null);

	useOutsideClick({ onClick: onClose, excluded: [modalContainer] });
	useFixedScroll();

	return (
		<div className={style.modalContainer}>
			<section
				ref={modalContainer}
				className={style.modal}
				aria-labelledby="formTitle"
				role="dialog"
				aria-modal
			>
				<div className={style.modalHeader}>
					<h2 id="formTitle" className={style.modalTitle}>
						{header}
					</h2>
					<Button
						className={style.modalCloseBtn}
						type="button"
						aria-label="Закрыть"
						onClick={onClose}
					>
						<CloseIcon
							className={style.modalCloseIcon}
							width={24}
							height={24}
						/>
					</Button>
				</div>

				{children}
			</section>
		</div>
	);
}

export default Modal;
