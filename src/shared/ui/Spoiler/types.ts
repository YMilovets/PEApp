import { ReactNode } from 'react';

interface SpoilerProps {
	children: ReactNode;
	caption?: string | ReactNode;
	className?: string;
	style?: Record<string, string>;
	customCaption?: ReactNode;
	onClick?: () => void;
}

export default SpoilerProps;
