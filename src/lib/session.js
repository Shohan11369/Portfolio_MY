// Session config shared across API routes and middleware
export const sessionOptions = {
  password: process.env.SESSION_SECRET,
  cookieName: 'portfolio-admin-session',
  cookieOptions: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    sameSite: 'lax',
    maxAge: 60 * 60 * 8, // 8 hours
  },
};
