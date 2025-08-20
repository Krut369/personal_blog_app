export function renderFooter() {
	const year = new Date().getFullYear();
	return `
	<div class="py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
		<p class="text-sm text-gray-600">© ${year} Krutarth Solanki — Web • Mobile • Cloud • Data</p>
		<div class="flex items-center gap-4 text-gray-500">
			<a href="https://stackoverflow.com/users/20620479/krutarth-solanki" target="_blank" rel="noopener" aria-label="Stack Overflow" class="hover:text-brand-600 transition-colors duration-200 hover:scale-110 transform">
				<svg class="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M4 18h11v3H4v-3zm12.7-8.9l-.9 1.8 3.5 1.7.9-1.8-3.5-1.7zM9.9 4.2L8.8 6l6.1 4 .9-1.8-6-4zM7.6 8.5l-.5 1.9 6.9 2 .5-1.9-6.9-2zM7 13.6l.1 2 7.2-.3-.1-2-7.2.3z"/></svg>
			</a>
			<a href="https://github.com/Krut369" target="_blank" rel="noopener" aria-label="GitHub" class="hover:text-gray-900 transition-colors duration-200 hover:scale-110 transform">
				<svg class="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.7.5.9 5.3.9 11.6c0 4.9 3.2 9 7.6 10.4.6.1.8-.3.8-.6v-2.2c-3.1.7-3.7-1.3-3.7-1.3-.6-1.3-1.4-1.7-1.4-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.2 1.9 1.2 1.1 1.8 2.9 1.3 3.6 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.4-1.3-5.4-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2 1-.3 2-.4 3-.4s2 .1 3 .4c2.3-1.6 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6 4.5-1.5 7.6-5.6 7.6-10.5C23.1 5.3 18.3.5 12 .5z"/></svg>
			</a>
			<a href="https://profiles.wordpress.org/krutarth19/" target="_blank" rel="noopener" aria-label="WordPress" class="hover:text-blue-600 transition-colors duration-200 hover:scale-110 transform">
				<svg class="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm0 22C6.48 22 2 17.52 2 12S6.48 2 12 2s10 4.48 10 10-4.48 10-10 10z"/><path d="M5 12a7 7 0 0013.6 2.6L15 7l-1.4 3.7L12 7l-1.6 3.8L8.9 7 5 14.6A7 7 0 005 12z"/></svg>
			</a>
			<a href="https://www.linkedin.com/in/krutarth21/" target="_blank" rel="noopener" aria-label="LinkedIn" class="hover:text-blue-700 transition-colors duration-200 hover:scale-110 transform">
				<svg class="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
			</a>
		</div>
	</div>
	`;
} 