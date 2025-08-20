import { getAppState, getAllTags } from '../store.js';
import { renderPostList } from '../components/postList.js';

function filterPosts(posts, { q, category, tag }) {
	let filtered = posts;
	if (q) {
		const term = q.toLowerCase();
		filtered = filtered.filter(p => (
			p.title.toLowerCase().includes(term) ||
			(p.excerpt || '').toLowerCase().includes(term) ||
			(p.content || '').toLowerCase().includes(term)
		));
	}
	if (category) filtered = filtered.filter(p => p.category === category);
	if (tag) filtered = filtered.filter(p => (p.tags || []).includes(tag));
	return filtered;
}

export async function postsView({ query }) {
	const { posts, categories } = getAppState();
	const tags = getAllTags();
	const q = query.q || '';
	const selectedCategory = query.category || '';
	const selectedTag = query.tag || '';
	const result = filterPosts(posts, { q, category: selectedCategory, tag: selectedTag });

	return `
	<section class="space-y-8">
		<div class="animate-fade-in-up">
			<div class="text-center mb-8">
				<h1 class="text-4xl font-bold text-gray-900 mb-4">All Projects</h1>
				<p class="text-xl text-gray-600">${result.length} project${result.length === 1 ? '' : 's'} found</p>
			</div>
		</div>
		<div class="animate-fade-in-up" style="animation-delay: 0.1s;">
			<div class="glass rounded-2xl p-6">
				<form class="space-y-4" onsubmit="event.preventDefault(); const q=this.q.value; const category=this.category.value; const tag=this.tag.value; window.location.hash = '#/posts' + (q||category||tag ? '?' + new URLSearchParams({ q, category, tag }) : '');">
					<div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
						<div class="relative">
							<div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
								<svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
							</div>
							<input type="search" name="q" value="${q}" placeholder="Search projects..." class="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:border-brand-400 focus:ring-2 focus:ring-brand-400/20 transition-all duration-200 bg-white/80 backdrop-blur-sm" />
						</div>
						<select name="category" class="px-4 py-3 border border-gray-200 rounded-xl focus:border-brand-400 focus:ring-2 focus:ring-brand-400/20 transition-all duration-200 bg-white/80 backdrop-blur-sm">
							<option value="">All categories</option>
							${categories.map(c => `<option value="${c.slug}" ${c.slug === selectedCategory ? 'selected' : ''}>${c.name}</option>`).join('')}
						</select>
						<select name="tag" class="px-4 py-3 border border-gray-200 rounded-xl focus:border-brand-400 focus:ring-2 focus:ring-brand-400/20 transition-all duration-200 bg-white/80 backdrop-blur-sm">
							<option value="">All tags</option>
							${tags.map(t => `<option value="${t}" ${t === selectedTag ? 'selected' : ''}>${t}</option>`).join('')}
						</select>
					</div>
					<div class="flex justify-center">
						<button type="submit" class="btn-modern inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-700 hover:to-brand-800 text-white px-8 py-3 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
							<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.207A1 1 0 013 6.5V4z"/></svg>
							Apply Filters
						</button>
					</div>
				</form>
			</div>
		</div>
		<div class="animate-fade-in-up" style="animation-delay: 0.2s;">
			${result.length > 0 ? `<div class="animate-stagger">${renderPostList(result)}</div>` : `
			<div class="text-center py-20">
				<div class="w-24 h-24 mx-auto mb-6 rounded-full bg-gray-100 flex items-center justify-center">
					<svg class="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.47-.881-6.08-2.33"/></svg>
				</div>
				<h3 class="text-xl font-semibold text-gray-900 mb-2">No projects found</h3>
				<p class="text-gray-600 mb-6">Try adjusting your search criteria or browse all projects.</p>
				<a href="#/posts" class="inline-flex items-center gap-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white px-6 py-3 font-medium transition-colors duration-200">View All Projects</a>
			</div>`}
		</div>
	</section>
	`;
} 