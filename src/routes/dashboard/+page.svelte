<script>
	import { enhance } from '$app/forms';

	let { data } = $props();
</script>

<div class="min-h-screen bg-gray-50">
	<div class="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
		<div class="bg-white shadow rounded-lg p-8">
			<div class="flex justify-between items-center mb-6">
				<h1 class="text-3xl font-bold text-gray-900">Dashboard</h1>
				<form method="POST" action="?/logout" use:enhance>
					<button
						type="submit"
						class="px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
					>
						Logout
					</button>
				</form>
			</div>

			<div class="bg-green-50 border border-green-200 rounded-md p-6">
				<div class="flex">
					<div class="flex-shrink-0">
						<svg class="h-6 w-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
						</svg>
					</div>
					<div class="ml-3">
						<h3 class="text-lg font-medium text-green-800">
							Successfully logged in!
						</h3>
						<div class="mt-2 text-sm text-green-700">
							<p>Welcome back, <strong>{data.user.email}</strong></p>
							<p class="mt-2">You have successfully authenticated and can now access protected content.</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</div>
