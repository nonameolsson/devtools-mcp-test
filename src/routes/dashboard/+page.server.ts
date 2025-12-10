import { redirect } from '@sveltejs/kit';

export function load({ cookies }) {
  const session = cookies.get('session');

  if (!session || session !== 'authenticated') {
    redirect(303, '/login');
  }

  return {
    user: {
      email: 'john@doe.com'
    }
  };
}

export const actions = {
  logout: async ({ cookies }) => {
    cookies.delete('session', { path: '/' });
    redirect(303, '/login');
  }
};
