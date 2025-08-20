import { getAppState } from '../store.js';
import { renderPostList } from '../components/postList.js';

export async function homeView() {
	const { posts, categories } = getAppState();
	const latest = posts.slice(0, 6);
	return `
	<section class="space-y-16">
		<div class="text-center py-20 animate-fade-in-up">
			<div class="max-w-4xl mx-auto">
				<h1 class="text-4xl sm:text-6xl font-black tracking-tight mb-6">
					<span class="gradient-text">Insights on</span><br/>
					<span class="text-gray-900">Web, Mobile, Cloud & Data</span>
				</h1>
				<p class="text-xl text-gray-600 mb-8 leading-relaxed max-w-2xl mx-auto">
					Notes from projects, case studies, and tutorials. Building solutions that are efficient, scalable, and user-friendly.
				</p>
				<div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
					<a href="#/posts" class="btn-modern inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-700 hover:to-brand-800 text-white px-8 py-4 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105">
						Explore Posts
						<svg class="w-5 h-5 animate-pulse-slow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
					</a>
					<a href="#/about" class="inline-flex items-center gap-2 rounded-xl border-2 border-gray-300 hover:border-brand-300 text-gray-700 hover:text-brand-700 px-8 py-4 font-semibold text-lg transition-all duration-300 hover:scale-105">About Me</a>
				</div>
			</div>
		</div>

		<div class="animate-fade-in-up" style="animation-delay: 0.2s;">
			<div class="flex items-center gap-4 mb-8">
				<h2 class="text-3xl font-bold text-gray-900">Latest Projects</h2>
				<div class="h-px flex-1 bg-gradient-to-r from-brand-200 to-transparent"></div>
			</div>
			<div class="animate-stagger">
				${renderPostList(latest)}
			</div>
		</div>

		<div class="animate-fade-in-up" style="animation-delay: 0.4s;">
			<div class="flex items-center gap-4 mb-8">
				<h2 class="text-3xl font-bold text-gray-900">Topics</h2>
				<div class="h-px flex-1 bg-gradient-to-r from-brand-200 to-transparent"></div>
			</div>
			<div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
				${categories.map((c, index) => `
					<a href="#/posts?category=${encodeURIComponent(c.slug)}" class="group glass rounded-2xl p-6 text-center hover-lift transition-all duration-500 hover:scale-105" style="animation-delay: ${0.1 * (index + 1)}s">
						<div class="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-brand-100 to-brand-200 flex items-center justify-center group-hover:from-brand-200 group-hover:to-brand-300 transition-all duration-300">
							<span class="text-2xl font-bold text-brand-700">${c.name.charAt(0)}</span>
						</div>
						<h3 class="font-semibold text-gray-900 group-hover:text-brand-700 transition-colors duration-300">${c.name}</h3>
					</a>
				`).join('')}
			</div>
		</div>

		<div class="animate-fade-in-up" style="animation-delay: 0.6s;">
			<div class="glass rounded-3xl p-8 text-center">
				<div class="grid grid-cols-1 sm:grid-cols-3 gap-8">
					<div class="group">
						<div class="text-4xl font-bold text-brand-600 mb-2 group-hover:scale-110 transition-transform duration-300">${posts.length}</div>
						<div class="text-gray-600">Projects Completed</div>
					</div>
					<div class="group">
						<div class="text-4xl font-bold text-brand-600 mb-2 group-hover:scale-110 transition-transform duration-300">${categories.length}</div>
						<div class="text-gray-600">Tech Domains</div>
					</div>
					<div class="group">
						<div class="text-4xl font-bold text-brand-600 mb-2 group-hover:scale-110 transition-transform duration-300">100+</div>
						<div class="text-gray-600">Users Served</div>
					</div>
				</div>
			</div>
		</div>
	</section>
	`;
} 