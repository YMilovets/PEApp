import { ReactNode } from 'react';

type MultiSelectListData = {
	id: number | string;
	children: (headerIdAria: string, descriptionIdAria: string) => ReactNode;
};

export interface SelectListProps {
	className?: string;
	style?: Record<string, string | number>;
	data: Array<MultiSelectListData>;
	onSelect?: (selectId: string | number) => void;
	isDisableSelected?: boolean;
	title?: string;
	defaultSelectIndexes?: Set<string | number | undefined>;
}
