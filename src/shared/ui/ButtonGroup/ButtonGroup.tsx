import clsx from 'clsx';

import { ButtonGroupProps } from './ButtonGroup.type';

import styles from './ButtonGroup.module.css';

function ButtonGroup({ children, className }: ButtonGroupProps) {
	return <div className={clsx(styles.group, className)}>{children}</div>;
}

export default ButtonGroup;
