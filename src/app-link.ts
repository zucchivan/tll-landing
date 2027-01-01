/** Where the school's application is. The build stops when it is not set. See vite.config.ts. */
const app = import.meta.env.VITE_APP_URL ?? ''

export const offersUrl = new URL('/offers', app).href
export const placementTestUrl = new URL('/placement-test', app).href
export const signInUrl = new URL('/sign-in', app).href
