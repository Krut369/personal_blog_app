const appState = {
	isInitialized: false,
	posts: [],
	authors: [],
	categories: [],
};

export function initializeStore() {
	if (appState.isInitialized) return;
	appState.isInitialized = true;
}

export function setPosts(posts) { appState.posts = posts; }
export function setAuthors(authors) { appState.authors = authors; }
export function setCategories(categories) { appState.categories = categories; }

export function getAppState() { return appState; }

export function findAuthorById(authorId) {
	return appState.authors.find(a => String(a.id) === String(authorId));
}

export function findPostBySlug(slug) {
	return appState.posts.find(p => p.slug === slug);
}

export function getAllTags() {
	const tagSet = new Set();
	appState.posts.forEach(p => (p.tags || []).forEach(t => tagSet.add(t)));
	return Array.from(tagSet).sort((a, b) => a.localeCompare(b));
} 