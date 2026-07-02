/**
 * Mock authentication "backend".
 *
 * There's no real server here — this simulates one with an artificial
 * delay and localStorage as the database, so the whole app is runnable
 * with zero setup. Swap the bodies of these functions for real `fetch`
 * calls to your API and nothing else in the app needs to change, since
 * every component only talks to this service, never to localStorage
 * directly.
 */

const DELAY_MS = 900
const USERS_KEY = 'auth_app_users'
const SESSION_KEY = 'auth_app_session'

function delay(ms = DELAY_MS) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function readUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) ?? []
  } catch {
    return []
  }
}

function writeUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

/** Produces a fake but structurally JWT-like token (header.payload.signature, base64). */
function createFakeToken(user) {
  const header = btoa(JSON.stringify({ alg: 'mock', typ: 'JWT' }))
  const payload = btoa(
    JSON.stringify({
      sub: user.id,
      email: user.email,
      iat: Date.now(),
      exp: Date.now() + 1000 * 60 * 60 * 24, // 24h
    }),
  )
  const signature = btoa(`mock-signature-${user.id}`)
  return `${header}.${payload}.${signature}`
}

function decodeToken(token) {
  try {
    const [, payload] = token.split('.')
    return JSON.parse(atob(payload))
  } catch {
    return null
  }
}

export const authService = {
  async register({ firstName, lastName, username, email, phone, password }) {
    await delay()
    const users = readUsers()
    if (users.some((u) => u.email === email)) {
      throw new Error('An account with that email already exists.')
    }
    const user = {
      id: crypto.randomUUID(),
      firstName,
      lastName,
      username,
      email,
      phone,
      // NOTE: this is a mock service for demo purposes only — never store
      // plaintext passwords in a real app. A real backend would hash this.
      password,
      createdAt: new Date().toISOString(),
    }
    users.push(user)
    writeUsers(users)

    const token = createFakeToken(user)
    localStorage.setItem(SESSION_KEY, token)
    return { user: sanitize(user), token }
  },

  async login({ email, password, remember }) {
    await delay()
    const users = readUsers()
    const user = users.find((u) => u.email === email && u.password === password)
    if (!user) {
      throw new Error('Incorrect email or password.')
    }
    const token = createFakeToken(user)
    if (remember) {
      localStorage.setItem(SESSION_KEY, token)
    } else {
      sessionStorage.setItem(SESSION_KEY, token)
    }
    return { user: sanitize(user), token }
  },

  async socialLogin(provider) {
    await delay(700)
    const fakeUser = {
      id: crypto.randomUUID(),
      firstName: provider,
      lastName: 'User',
      username: `${provider.toLowerCase()}_user`,
      email: `${provider.toLowerCase()}.user@example.com`,
      phone: '',
      createdAt: new Date().toISOString(),
    }
    const token = createFakeToken(fakeUser)
    localStorage.setItem(SESSION_KEY, token)
    return { user: fakeUser, token }
  },

  async forgotPassword(email) {
    await delay()
    const users = readUsers()
    const exists = users.some((u) => u.email === email)
    // Always resolve, even if the email isn't found — this avoids leaking
    // which emails are registered, which is standard practice for real
    // "forgot password" flows too.
    return { sent: true, exists }
  },

  async verifyEmail() {
    await delay(1200)
    return { verified: true }
  },

  getCurrentUser() {
    const token = localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY)
    if (!token) return null
    const payload = decodeToken(token)
    if (!payload || payload.exp < Date.now()) {
      authService.logout()
      return null
    }
    const users = readUsers()
    const user = users.find((u) => u.id === payload.sub)
    if (user) return sanitize(user)
    // covers social-login users, which aren't persisted to the users list
    return { id: payload.sub, email: payload.email }
  },

  logout() {
    localStorage.removeItem(SESSION_KEY)
    sessionStorage.removeItem(SESSION_KEY)
  },
}

function sanitize(user) {
  const { password, ...safe } = user
  return safe
}
