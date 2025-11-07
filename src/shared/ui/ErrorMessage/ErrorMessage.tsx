import { useCallback } from 'react';

import { translate } from '@/shared';

import Button from '../Button';

import { ErrorMessageProps } from './types';

import style from './ErrorMessage.module.css';

function ErrorMessage({ error: { message } }: ErrorMessageProps) {
	const handleClickReloadPage = useCallback(
		() => window.location.reload(),
		[],
	);
	return (
		<div className={style.errorContainer}>
			<p dangerouslySetInnerHTML={{ __html: message }} />
			<Button onClick={handleClickReloadPage}>
				{translate('NotificationText', 'reloadPageBtn')}
			</Button>
		</div>
	);
}

export default ErrorMessage;
