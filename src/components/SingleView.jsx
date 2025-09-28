// src/components/SingleView.jsx
import { useParams, Link } from 'react-router-dom'

export default function SingleView({ data }) {
  const { id } = useParams()
  const product = data.find(p => String(p.id) === String(id))

  if (!product) {
    return (
      <div className="pa4 tc">
        <p>Product not found.</p>
        <Link to="/" className="link underline">Back to list</Link>
      </div>
    )
  }

  const {
    user = {},
    urls = {},
    likes = 0,
    description,
    alt_description
  } = product

  const title = description ?? alt_description ?? 'Untitled'
  const style = { backgroundImage: `url(${urls.regular || urls.small || ''})` }

  const first = user.first_name || ''
  const last = user.last_name || ''
  const avatar = user.profile_image?.medium
  const ig = user.instagram_username || `${first}${last}` || 'artist'

  return (
    <article className="bg-white center mw7 ba b--black-10 mv4">
      <div className="pv2 ph3">
        <div className="flex items-center">
          {avatar ? (
            <img src={avatar} className="br-100 h3 w3 dib" alt={ig} />
          ) : null}
          <h1 className="ml3 f4">{first} {last}</h1>
        </div>
      </div>

      <div className="aspect-ratio aspect-ratio--4x3">
        <div className="aspect-ratio--object cover" style={style}></div>
      </div>

      <div className="pa3 flex justify-between">
        <div className="mw6">
          <h1 className="f6 ttu tracked">Product ID: {id}</h1>
          <Link to={`/product/${id}`} className="link dim lh-title">{title}</Link>
        </div>
        <div className="gray db pv2">
          &hearts;<span className="ml1">{likes}</span>
        </div>
      </div>
    </article>
  )
}