import { Link } from 'react-router-dom'
import { useReadingList } from '../context/useReadingList.js'

function Navbar() {
  const { readingList } = useReadingList()

  return (
    <header className="site-header">
      <Link className="brand" to="/">
        <span className="brand-mark" aria-hidden="true">B</span>
        <span>Between <em>the</em> Lines</span>
      </Link>
      <nav className="site-nav" aria-label="Main navigation">
        <Link to="/spaces/book">Book a space</Link>
        <Link to="/login">Sign in</Link>
        <Link className="reading-list-link" to="/" aria-label={`Reading list: ${readingList.length} books`}>
          Reading list <span className="reading-list-count">{readingList.length}</span>
        </Link>
      </nav>
    </header>
  )
}

export default Navbar
