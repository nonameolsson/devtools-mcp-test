import { redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ cookies }) => {
  const session = cookies.get('session');

  if (!session || session !== 'authenticated') {
    redirect(303, '/login');
  }

  return {
    user: {
      email: 'john@doe.com'
    }
  };
};

export const actions: Actions = {
  logout: async ({ cookies }) => {
    cookies.delete('session', { path: '/' });
    redirect(303, '/login');
  }
};
