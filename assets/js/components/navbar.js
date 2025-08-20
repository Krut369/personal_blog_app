export function renderNavbar() {
	return `
	<nav class="flex items-center justify-between h-16 glass border-b border-white/20">
		<a href="#/" class="flex items-center gap-2 text-xl font-extrabold tracking-tight hover-scale transition-transform duration-300">
			<span class="text-brand-600 animate-float">{</span>
			<span class="gradient-text">Krutarth</span>
			<span class="text-brand-600 animate-float">}</span>
			<span class="sr-only">Home</span>
		</a>
		<div class="hidden md:flex items-center gap-6 text-sm font-medium">
			<a href="#/posts" class="hover:text-brand-700 text-gray-700 transition-colors duration-200 hover:scale-110 transform">Posts</a>
			<a href="#/about" class="hover:text-brand-700 text-gray-700 transition-colors duration-200 hover:scale-110 transform">About</a>
			<a href="#/contact" class="hover:text-brand-700 text-gray-700 transition-colors duration-200 hover:scale-110 transform">Contact</a>
		</div>
		<div class="md:hidden">
			<button id="mobile-menu-btn" class="p-2 rounded-lg hover:bg-white/20 transition-all duration-200 hover:scale-110" aria-label="Open menu" onclick="document.getElementById('mobile-menu').classList.toggle('hidden')">
				<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
					<path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
				</svg>
			</button>
		</div>
	</nav>
	<div id="mobile-menu" class="md:hidden hidden pb-4 animate-fade-in-up">
		<div class="flex flex-col gap-2 text-sm font-medium">
			<a href="#/posts" class="hover:text-brand-700 text-gray-700 transition-colors duration-200 hover:bg-white/10 rounded-lg px-3 py-2">Posts</a>
			<a href="#/about" class="hover:text-brand-700 text-gray-700 transition-colors duration-200 hover:bg-white/10 rounded-lg px-3 py-2">About</a>
			<a href="#/contact" class="hover:text-brand-700 text-gray-700 transition-colors duration-200 hover:bg-white/10 rounded-lg px-3 py-2">Contact</a>
		</div>
	</div>
	`;
} 