import { useSearchParams } from 'react-router-dom';

export default function useGlobalSearch() {
	const [searchParams, setSearchParams] = useSearchParams();
	const search = searchParams.get('search')?.toLowerCase() ?? '';

	return { search, setSearchParams };
}
