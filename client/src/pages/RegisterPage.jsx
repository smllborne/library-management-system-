import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useReadingList } from '../context/useReadingList.js'
import { AUTH_TOKEN_KEY, mergeGuestReadingList, postApi } from '../lib/api.js'

function RegisterPage() {
  const navigate = useNavigate()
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
      const result = await postApi('/auth/register', { email, password })
      if (typeof result.access_token !== 'string' || !result.access_token) {
        throw new Error('The registration response did not include an access token.')
      }
      const mergedList = await mergeGuestReadingList(result.access_token, readingList)
      window.localStorage.setItem(AUTH_TOKEN_KEY, result.access_token)
      replaceList(mergedList)
      navigate('/', { replace: true })
    } catch (requestError) {
      setError(requestError.message || 'Unable to create your account.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="form-page">
      <section className="form-panel" aria-labelledby="register-heading">
        <span className="eyebrow">Join the library</span>
        <h1 id="register-heading">Create your account</h1>
        <form className="app-form" onSubmit={handleSubmit}>
          <label>
            Email
            <input type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} />
          </label>
          <label>
            Password
            <input type="password" autoComplete="new-password" minLength={8} required value={password} onChange={(event) => setPassword(event.target.value)} />
            <span className="field-hint">Use at least 8 characters.</span>
          </label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="detail-cta" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Creating account…' : 'Create account'}
          </button>
        </form>
        <p className="form-footnote">Already registered? <Link to="/login">Sign in</Link></p>
      </section>
    </main>
  )
}

export default RegisterPage
