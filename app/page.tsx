'use client'
import { useState } from 'react'

export default function Home() {
  const [budget, setBudget] = useState(30)
  const [subs, setSubs] = useState([
    { name: 'Netflix', price: 15.49 },
    { name: 'Prime Video', price: 14.99 },
  ])
  const [newName, setNewName] = useState('')
  const [newPrice, setNewPrice] = useState('')

  const total = subs.reduce((sum, s) => sum + s.price, 0)
  const remaining = (budget - total).toFixed(2)

  function addSub() {
    if (!newName || !newPrice) return
    setSubs([...subs, { name: newName, price: parseFloat(newPrice) }])
    setNewName('')
    setNewPrice('')
  }

  function removeSub(i: number) {
    setSubs(subs.filter((_, index) => index !== i))
  }

  return (
    <main style={{ padding: 24, fontFamily: 'system-ui' }}>
      <h1>StreamBudget</h1>
      <p>Find where to stream anything and control how much you spend.</p>

      <section>
        <h2>Monthly Budget</h2>
        <input
          type="number"
          value={budget}
          onChange={(e) => setBudget(Number(e.target.value))}
        />
        <p>
          Remaining:{' '}
          <strong style={{ color: Number(remaining) < 0 ? 'red' : 'green' }}>
            ${remaining}
          </strong>
        </p>
      </section>

      <section>
        <h2>Your Subscriptions</h2>
        <ul>
          {subs.map((s, i) => (
            <li key={i}>
              {s.name} – ${s.price}{' '}
              <button onClick={() => removeSub(i)}>Remove</button>
            </li>
          ))}
        </ul>

        <input
          placeholder="Service"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />
        <input
          placeholder="$"
          value={newPrice}
          onChange={(e) => setNewPrice(e.target.value)}
        />
        <button onClick={addSub}>Add</button>
      </section>

      <footer style={{ marginTop: 40, fontSize: 12, color: '#666' }}>
        This is a budget tracker only. No payments or subscriptions are processed.
      </footer>
    </main>
  )
}
