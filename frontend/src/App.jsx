import React, { useEffect, useState } from 'react';
import './App.css';

const initialFormState = {
  name: '',
  rollNumber: '',
  course: '',
  email: '',
  description: ''
};

function App() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(initialFormState);
  const [editingId, setEditingId] = useState('');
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
    const isEditing = Boolean(editingId);

    try {
      const response = await fetch(isEditing ? `/api/items/${editingId}` : '/api/items', {
        method: isEditing ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(form)
      });
      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.message || 'Unable to save item');
      }

      setItems((currentItems) =>
        isEditing
          ? currentItems.map((item) => (item._id === editingId ? payload.data : item))
          : [payload.data, ...currentItems]
      );
      setForm(initialFormState);
      setEditingId('');
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  }

  function startEdit(item) {
    setEditingId(item._id);
    setForm({
      name: item.name,
      rollNumber: item.rollNumber || '',
      course: item.course || '',
      email: item.email || '',
      description: item.description || ''
    });
    setError('');
  }

  function cancelEdit() {
    setEditingId('');
    setForm(initialFormState);
    setError('');
  }

  async function deleteItem(itemId) {
    setError('');

    try {
      const response = await fetch(`/api/items/${itemId}`, {
        method: 'DELETE'
      });
      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.message || 'Unable to delete item');
      }

      setItems((currentItems) => currentItems.filter((item) => item._id !== itemId));

      if (editingId === itemId) {
        cancelEdit();
      }
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  return (
    <main className="app">
      <div className="shell">
        <header className="header">
          <h1>Student CRUD Operations</h1>
          <p>Add students, view student records, update details, and delete records from MongoDB.</p>
        </header>

        <section className="layout" aria-label="CRUD interface">
          <form className="panel form" onSubmit={handleSubmit}>
            <div>
              <h2>{editingId ? 'Update Student' : 'Add Student'}</h2>
              <p>{editingId ? 'Edit student details and save changes.' : 'Create a new student record.'}</p>
            </div>

            <label className="field">
              <span>Student Name</span>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                maxLength="120"
                required
                placeholder="Student name"
              />
            </label>

            <label className="field">
              <span>Roll Number</span>
              <input
                name="rollNumber"
                value={form.rollNumber}
                onChange={handleChange}
                maxLength="40"
                placeholder="Roll number"
              />
            </label>

            <label className="field">
              <span>Course</span>
              <input
                name="course"
                value={form.course}
                onChange={handleChange}
                maxLength="120"
                placeholder="Course"
              />
            </label>

            <label className="field">
              <span>Email</span>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                maxLength="160"
                placeholder="student@example.com"
              />
            </label>

            <label className="field">
              <span>Notes</span>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                maxLength="500"
                placeholder="Optional student notes"
              />
            </label>

            <div className="form-actions">
              <button className="submit" type="submit" disabled={submitting}>
                {submitting ? 'Saving...' : editingId ? 'Save Student' : 'Add Student'}
              </button>

              {editingId ? (
                <button className="secondary" type="button" onClick={cancelEdit}>
                  Cancel
                </button>
              ) : null}
            </div>

            {error ? <p className="error">{error}</p> : null}
          </form>

          <div className="panel list">
            <div className="list-header">
              <div>
                <h2>Student Records</h2>
                <p>View, edit, and delete student details.</p>
              </div>
              <span className="count">{items.length}</span>
            </div>

            {loading ? <p className="muted">Loading items...</p> : null}

            {!loading && items.length === 0 ? <p className="muted">No students yet.</p> : null}

            <ul className="items">
              {items.map((item) => (
                <li className="item" key={item._id}>
                  <div className="item-content">
                    <h3>{item.name}</h3>
                    <p>
                      Roll: {item.rollNumber || 'Not added'} | Course: {item.course || 'Not added'}
                    </p>
                    {item.email ? <p>Email: {item.email}</p> : null}
                    <p>{item.description || 'No notes added.'}</p>
                  </div>

                  <div className="item-actions">
                    <button className="secondary" type="button" onClick={() => startEdit(item)}>
                      Edit
                    </button>
                    <button className="danger" type="button" onClick={() => deleteItem(item._id)}>
                      Delete
                    </button>
                  </div>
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
