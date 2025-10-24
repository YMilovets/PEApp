import clsx from 'clsx';

import { PanelProps } from './Panel.type';

import style from './Panel.module.css';

function Panel({ children, title, className, ...props }: PanelProps) {
	return (
		<section {...props} className={clsx(style.panel_content, className)}>
			<header className={style.panel_content_header}>
				<h1 className={style.panel_content_title}>{title}</h1>
			</header>
			{children}
		</section>
	);
}

export default Panel;
