export function html(strings, ...values) {
	return String.raw({ raw: strings }, ...values);
}

export function escapeHtml(unsafe) {
	return unsafe
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&#039;');
}

export function clsx(...classes) {
	return classes.filter(Boolean).join(' ');
} 