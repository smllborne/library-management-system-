const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/+$/, '')
export const AUTH_TOKEN_KEY = 'access_token'

export async function fetchApi(path, signal) {
  const response = await fetch(`${API_BASE_URL}${path}`, { signal })
  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`)
  }
  return response.json()
}

export async function postApi(path, body, token) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(body),
  })

  const result = await response.json()
  if (!response.ok) {
    const message = Array.isArray(result.message) ? result.message.join(', ') : result.message
    throw new Error(message || `Request failed (${response.status})`)
  }

  return result
}

export async function mergeGuestReadingList(token, books) {
  const bookIds = [...new Set(books.map((book) => Number(book.id)))]
  if (bookIds.some((bookId) => !Number.isInteger(bookId) || bookId < 1)) {
    throw new Error('The guest reading list contains an invalid book.')
  }

  const result = await postApi('/reading-list/merge', { bookIds }, token)
  if (!Array.isArray(result)) {
    throw new Error('The reading-list merge response was not valid.')
  }
  return result
}
