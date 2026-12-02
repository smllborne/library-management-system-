import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useReadingList } from '../context/useReadingList.js'
import { AUTH_TOKEN_KEY, mergeGuestReadingList, postApi } from '../lib/api.js'

function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { readingList, replaceList } = useReadingList()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      const result = await postApi('/auth/login', { email, password })
      if (typeof result.access_token !== 'string' || !result.access_token) {
        throw new Error('The login response did not include an access token.')
      }
      const mergedList = await mergeGuestReadingList(result.access_token, readingList)
      window.localStorage.setItem(AUTH_TOKEN_KEY, result.access_token)
      replaceList(mergedList)
      navigate(location.state?.from?.pathname || '/', { replace: true })
    } catch (requestError) {
      setError(requestError.message || 'Unable to sign in.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="form-page">
      <section className="form-panel" aria-labelledby="login-heading">
        <span className="eyebrow">Welcome back</span>
        <h1 id="login-heading">Sign in to your account</h1>
        <form className="app-form" onSubmit={handleSubmit}>
          <label>
            Email
            <input type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} />
          </label>
          <label>
            Password
            <input type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} />
          </label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="detail-cta" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
        <p className="form-footnote">New to the library? <Link to="/register">Create an account</Link></p>
      </section>
    </main>
  )
}

export default LoginPage
