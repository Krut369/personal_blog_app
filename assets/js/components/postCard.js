import { formatDateShort } from '../utils/date.js';
import { findAuthorById } from '../store.js';

export function renderPostCard(post) {
	const author = findAuthorById(post.authorId);
	return `
	<article class="bg-white/80 backdrop-blur-sm rounded-2xl border border-white/20 hover-lift hover-glow overflow-hidden group transition-all duration-500">
		<a href="#/post/${post.slug}" class="block">
			<div class="relative overflow-hidden">
				${post.coverImage ? `<img src="${post.coverImage}" alt="" class="w-full h-48 object-cover transition-transform duration-700 group-hover:scale-110"/>` : ''}
				<div class="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
			</div>
			<div class="p-6">
				<div class="flex items-center gap-2 text-xs text-gray-500 mb-3">
					<span class="px-2 py-1 bg-brand-50 text-brand-700 rounded-full font-medium">${formatDateShort(post.date)}</span>
					<span class="px-2 py-1 bg-gray-100 text-gray-600 rounded-full">${post.readMinutes} min read</span>
				</div>
				<h3 class="text-xl font-bold leading-tight line-clamp-2 mb-3 group-hover:text-brand-700 transition-colors duration-300">${post.title}</h3>
				<p class="text-gray-600 line-clamp-2 mb-4 leading-relaxed">${post.excerpt || ''}</p>
				<div class="flex flex-wrap gap-2 mb-4">
					${(post.tags || []).slice(0,3).map(t => `<span class="px-3 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-medium hover:bg-brand-100 transition-colors duration-200">${t}</span>`).join('')}
				</div>
				<div class="flex items-center justify-between">
					${author ? `<div class="flex items-center gap-2">
						<img src="${author.avatar}" alt="${author.name}" class="w-8 h-8 rounded-full object-cover border-2 border-white shadow-sm"/>
						<span class="text-sm font-medium text-gray-700">${author.name}</span>
					</div>` : ''}
					<div class="text-brand-600 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
						<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
					</div>
				</div>
			</div>
		</a>
	</article>
	`;
} 