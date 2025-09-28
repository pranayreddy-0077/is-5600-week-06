// src/components/CardList.jsx
import { useMemo, useState, useEffect } from 'react'
import Card from './Card'
import Button from './Button'
import Search from './Search'

const PAGE_SIZE = 10

export default function CardList({ data }) {
  const [query, setQuery] = useState('')
  const [offset, setOffset] = useState(0)

  // filter by tags (case-insensitive)
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return data
    return data.filter(p =>
      Array.isArray(p.tags) && p.tags.some(t => String(t).toLowerCase().includes(q))
    )
  }, [data, query])

  // reset to first page on filter change
  useEffect(() => { setOffset(0) }, [query])

  const page = useMemo(
    () => filtered.slice(offset, offset + PAGE_SIZE),
    [filtered, offset]
  )

  // single handler for prev/next
  const paginate = (step) => {
    if (step < 0) {
      if (offset === 0) return
      setOffset(Math.max(0, offset - PAGE_SIZE))
    } else {
      if (offset + PAGE_SIZE >= filtered.length) return
      setOffset(offset + PAGE_SIZE)
    }
  }

  const canPrev = offset > 0
  const canNext = offset + PAGE_SIZE < filtered.length

  const handleSearch = (value) => setQuery(value)

  return (
    <div className="cf pa2">
      {/* search above the cards */}
      <div className="mt3 mb3">
        <Search handleSearch={handleSearch} />
      </div>

      {/* cards */}
      <div className="mt2 mb2">
        {page.length === 0 ? (
          <p className="tc i">No products match that tag.</p>
        ) : (
          page.map(product => <Card key={product.id} {...product} />)
        )}
      </div>

      {/* pagination */}
      <div className="flex items-center justify-center pa4">
        <Button text="Previous" handleClick={() => paginate(-1)} disabled={!canPrev} />
        <span className="mh3">
          Page {Math.floor(offset / PAGE_SIZE) + 1} of {Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))}
        </span>
        <Button text="Next" handleClick={() => paginate(1)} disabled={!canNext} />
      </div>
    </div>
  )
}