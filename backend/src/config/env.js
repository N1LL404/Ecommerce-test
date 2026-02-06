export const env = {
  port: process.env.PORT || 4000,
  jwtSecret: process.env.JWT_SECRET || 'replace-in-production',
  defaultLanguage: process.env.DEFAULT_LANGUAGE || 'en',
  defaultTheme: process.env.DEFAULT_THEME || 'light'
};
