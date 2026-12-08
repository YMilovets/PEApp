export default function attachSearchParams(
	url: string,
	searchParams: URLSearchParams,
): string {
	const stringifySearchParams: string = searchParams.toString();
	return [url, stringifySearchParams].filter(Boolean).join('?');
}
