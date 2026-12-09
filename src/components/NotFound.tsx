import { Link } from 'react-router-dom'

export default function NotFound() {
  return <p>Listing not found. <Link className="underline" to="/">Back to search</Link></p>
}
