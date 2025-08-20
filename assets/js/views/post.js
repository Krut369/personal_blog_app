import { getAppState, findAuthorById, findPostBySlug } from '../store.js';
import { formatDateShort } from '../utils/date.js';
import { renderPostList } from '../components/postList.js';

export async function postView({ params }) {
	const { posts } = getAppState();
	const post = findPostBySlug(params.slug);
	if (!post) {
		return `
		<div class="py-20 text-center animate-fade-in-up">
			<div class="w-24 h-24 mx-auto mb-6 rounded-full bg-gray-100 flex items-center justify-center">
				<svg class="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.47-.881-6.08-2.33"/></svg>
			</div>
			<h1 class="text-3xl font-bold mb-4">Project not found</h1>
			<p class="text-gray-600 mb-6">The project you're looking for doesn't exist.</p>
			<a href="#/posts" class="inline-flex items-center gap-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white px-6 py-3 font-medium transition-colors duration-200">Back to Projects</a>
		</div>`;
	}
	const author = findAuthorById(post.authorId);
	const related = posts.filter(p => p.slug !== post.slug && p.category === post.category).slice(0,3);
	return `
	<article class="prose prose-lg max-w-none animate-fade-in-up">
		<a href="#/posts" class="inline-flex items-center gap-2 text-sm text-brand-700 hover:text-brand-800 font-medium mb-8 hover:scale-105 transition-transform duration-200">
			<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
			Back to Projects
		</a>
		<header class="mb-8">
			<h1 class="text-4xl sm:text-5xl font-black tracking-tight mb-4 gradient-text">${post.title}</h1>
			<div class="flex flex-wrap items-center gap-4 text-gray-600 mb-6">
				<span class="flex items-center gap-2"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>${formatDateShort(post.date)}</span>
				<span class="flex items-center gap-2"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>${post.readMinutes} min read</span>
			</div>
		</header>
		${post.coverImage ? `<div class="mb-8 rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-shadow duration-500"><img src="${post.coverImage}" alt="" class="w-full h-64 sm:h-80 object-cover hover:scale-105 transition-transform duration-700"/></div>` : ''}
		<div class="prose-brand prose-headings:font-bold prose-h1:text-3xl prose-h2:text-2xl prose-h3:text-xl prose-p:text-gray-700 prose-p:leading-relaxed prose-li:text-gray-700 prose-strong:text-gray-900">
			${post.content}
		</div>
		${author ? `<div class="mt-12 p-6 glass rounded-2xl border border-white/20 animate-fade-in-up" style="animation-delay: 0.2s;"><h3 class="font-semibold text-lg mb-4 text-gray-900">About the Developer</h3><div class="flex items-center gap-4"><img src="${author.avatar}" alt="${author.name}" class="w-16 h-16 rounded-full object-cover border-4 border-white shadow-lg"/><div><p class="font-bold text-gray-900 text-lg">${author.name}</p><p class="text-gray-600">${author.title || 'Full-Stack Developer'}</p></div></div></div>` : ''}
	</article>
	${related.length > 0 ? `<section class="mt-16 animate-fade-in-up" style="animation-delay: 0.4s;"><div class="flex items-center gap-4 mb-8"><h2 class="text-2xl font-bold text-gray-900">Related Projects</h2><div class="h-px flex-1 bg-gradient-to-r from-brand-200 to-transparent"></div></div><div class="animate-stagger">${renderPostList(related)}</div></section>` : ''}
	`;
} 