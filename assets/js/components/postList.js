import { renderPostCard } from './postCard.js';

export function renderPostList(posts) {
	if (!posts || posts.length === 0) {
		return `
		<div class="text-center py-16">
			<p class="text-gray-600">No posts found.</p>
		</div>`;
	}
	return `
	<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
		${posts.map(renderPostCard).join('')}
	</div>`;
} 