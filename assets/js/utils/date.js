export function formatDateShort(date) {
	try {
		return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(date);
	} catch {
		return '' + date;
	}
} 