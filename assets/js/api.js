import { setAuthors, setCategories, setPosts } from './store.js';

async function fetchJson(path) {
	const res = await fetch(path, { headers: { 'Content-Type': 'application/json' } });
	if (!res.ok) throw new Error(`Failed to load ${path}`);
	return res.json();
}

function computeReadTime(html) {
	const text = html.replace(/<[^>]+>/g, ' ');
	const words = text.trim().split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.round(words / 200));
}

export async function fetchAllData() {
	const [posts, authors, categories] = await Promise.all([
		fetchJson('./data/posts.json'),
		fetchJson('./data/authors.json'),
		fetchJson('./data/categories.json'),
	]);
	const normalizedPosts = posts.map(p => ({
		...p,
		readMinutes: computeReadTime(p.content || ''),
		dateIso: p.date,
		date: new Date(p.date),
	})).sort((a, b) => b.date - a.date);
	setPosts(normalizedPosts);
	setAuthors(authors);
	setCategories(categories);
} 