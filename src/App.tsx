import { useState } from 'react'

const catalogue = ['Pocket notebook', 'Graph paper', 'Ink pen']

export default function App() {
  const [query, setQuery] = useState('')
  const term = query.trim().toLowerCase()
  const products = catalogue.filter((name) => name.toLowerCase().includes(term))
  return (
    <main>
      <h1>Fern Stationery</h1>
      <label htmlFor="search">Search the catalogue</label>
      <input
        id="search"
        type="search"
        placeholder="Try Ink pen"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      {products.length ? (
        <ul>
          {products.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      ) : (
        <p role="status">No products found.</p>
      )}
      {query && (
        <button type="button" onClick={() => setQuery('')}>
          Clear search
        </button>
      )}
    </main>
  )
}
