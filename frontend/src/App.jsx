import { useEffect, useState } from 'react';
import './App.css';

const initialFormState = {
  name: '',
  description: ''
};

function App() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(initialFormState);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  async function fetchItems() {
    setError('');

    try {
      const response = await fetch('/api/items');
      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.message || 'Unable to load items');
      }

      setItems(payload.data);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchItems();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((currentForm) => ({
      ...currentForm,
      [name]: value
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const response = await fetch('/api/items', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(form)
      });
      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.message || 'Unable to add item');
      }

      setItems((currentItems) => [payload.data, ...currentItems]);
      setForm(initialFormState);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="app">
      <div className="shell">
        <header className="header">
          <h1>Docker CRUD App</h1>
          <p>Add items in React, store them through an Express API, and persist them in MongoDB.</p>
        </header>

        <section className="layout" aria-label="CRUD interface">
          <form className="panel form" onSubmit={handleSubmit}>
            <label className="field">
              <span>Name</span>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                maxLength="120"
                required
                placeholder="Item name"
              />
            </label>

            <label className="field">
              <span>Description</span>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                maxLength="500"
                placeholder="Optional details"
              />
            </label>

            <button className="submit" type="submit" disabled={submitting}>
              {submitting ? 'Adding...' : 'Add item'}
            </button>

            {error ? <p className="error">{error}</p> : null}
          </form>

          <div className="panel list">
            <div className="list-header">
              <h2>Items</h2>
              <span className="count">{items.length}</span>
            </div>

            {loading ? <p className="muted">Loading items...</p> : null}

            {!loading && items.length === 0 ? <p className="muted">No items yet.</p> : null}

            <ul className="items">
              {items.map((item) => (
                <li className="item" key={item._id}>
                  <h3>{item.name}</h3>
                  {item.description ? <p>{item.description}</p> : null}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}

export default App;

