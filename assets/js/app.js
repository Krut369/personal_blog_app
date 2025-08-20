import { initializeStore } from './store.js';
import { fetchAllData } from './api.js';
import { initRouter } from './router.js';
import { renderNavbar } from './components/navbar.js';
import { renderFooter } from './components/footer.js';
import { homeView } from './views/home.js';
import { postsView } from './views/posts.js';
import { postView } from './views/post.js';
import { aboutView } from './views/about.js';
import { contactView } from './views/contact.js';

function setInnerHTML(selector, html) {
	const target = document.querySelector(selector);
	if (!target) return;
	target.innerHTML = html;
}

async function bootstrap() {
	initializeStore();
	setInnerHTML('#navbar', renderNavbar());
	setInnerHTML('#footer', renderFooter());
	await fetchAllData();
	initRouter([
		{ path: '/', view: homeView },
		{ path: '/posts', view: postsView },
		{ path: '/post/:slug', view: postView },
		{ path: '/about', view: aboutView },
		{ path: '/contact', view: contactView }
	]);
}

bootstrap(); 