export async function contactView() {
	return `
	<section class="animate-fade-in-up">
		<h1 class="text-2xl font-bold mb-4">Contact</h1>
		<form class="max-w-xl glass rounded-2xl border border-white/20 p-6" onsubmit="event.preventDefault(); const name=this.name.value; const subject='Inquiry from '+name; const body=this.message.value + '\n\n' + 'From: ' + this.email.value; window.location.href='mailto:you@example.com?'+new URLSearchParams({ subject, body });">
			<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
				<div>
					<label class="block text-sm font-medium text-gray-700">Name</label>
					<input name="name" required class="mt-1 w-full border border-gray-300 rounded-xl px-3 py-2 bg-white/80 backdrop-blur-sm" />
				</div>
				<div>
					<label class="block text-sm font-medium text-gray-700">Email</label>
					<input type="email" name="email" required class="mt-1 w-full border border-gray-300 rounded-xl px-3 py-2 bg-white/80 backdrop-blur-sm" />
				</div>
			</div>
			<div class="mt-4">
				<label class="block text-sm font-medium text-gray-700">Message</label>
				<textarea name="message" rows="5" required class="mt-1 w-full border border-gray-300 rounded-xl px-3 py-2 bg-white/80 backdrop-blur-sm"></textarea>
			</div>
			<button class="mt-4 btn-modern inline-flex items-center rounded-xl bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-700 hover:to-brand-800 text-white px-6 py-3">Send</button>
		</form>
	</section>`;
} 