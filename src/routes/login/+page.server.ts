import { fail, redirect } from '@sveltejs/kit';

const VALID_EMAIL = 'john@doe.com';
const VALID_PASSWORD = 'Password123!';

export const actions = {
  default: async ({ cookies, request }) => {
    const data = await request.formData();
    const email = data.get('email');
    const password = data.get('password');

    if (!email || !password) {
      return fail(400, {
        email,
        error: 'Email and password are required'
      });
    }

    if (email !== VALID_EMAIL || password !== VALID_PASSWORD) {
      return fail(400, {
        email,
        error: 'Invalid email or password'
      });
    }

    cookies.set('session', 'authenticated', {
      path: '/',
      httpOnly: true,
      sameSite: 'strict',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7
    });

    redirect(303, '/dashboard');
  }
};
