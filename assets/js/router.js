let routes = [];

function pathToRegex(path) {
	const pattern = path.replace(/\//g, '\\/').replace(/:(\w+)/g, '(?<$1>[^/]+)');
	return new RegExp(`^${pattern}$`);
}

function getParams(match) {
	return match?.groups ? { ...match.groups } : {};
}

function parseLocation() {
	const hash = window.location.hash || '#/';
	const fullPath = hash.slice(1);
	const [pathname, queryString] = fullPath.split('?');
	const query = Object.fromEntries(new URLSearchParams(queryString || ''));
	return { pathname, query };
}

export function initRouter(routeDefs) {
	routes = routeDefs.map(r => ({ ...r, regex: pathToRegex(r.path) }));
	async function handleRouteChange() {
		const { pathname, query } = parseLocation();
		const match = routes.map(r => ({ ...r, match: pathname.match(r.regex) })).find(r => r.match);
		const appEl = document.querySelector('#app');
		if (!appEl) return;
		if (!match) {
			appEl.innerHTML = `<div class="py-20 text-center">
				<h1 class="text-3xl font-bold mb-2">404</h1>
				<p class="text-gray-600">Page not found</p>
				<a href="#/" class="text-brand-600 hover:text-brand-700 font-medium">Go home</a>
			</div>`;
			return;
		}
		const params = getParams(match.match);
		const html = await match.view({ params, query });
		appEl.innerHTML = html;
		window.scrollTo({ top: 0, behavior: 'smooth' });
	}
	window.addEventListener('hashchange', handleRouteChange);
	window.addEventListener('load', handleRouteChange);
	handleRouteChange();
} 