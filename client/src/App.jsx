import { useState, useEffect } from 'react';
import { bookAPI } from './services/api';
import BookForm from './components/BookForm';
import BookCard from './components/BookCard';
import './App.css';

function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const response = await bookAPI.getAllBooks();
      setBooks(response.data.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch books');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddBook = async (bookData) => {
    try {
      const response = await bookAPI.createBook(bookData);
      setBooks([response.data.data, ...books]);
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Failed to add book');
    }
  };

  const handleUpdateBook = async (id, bookData) => {
    try {
      const response = await bookAPI.updateBook(id, bookData);
      setBooks(books.map(book => book._id === id ? response.data.data : book));
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Failed to update book');
    }
  };

  const handleDeleteBook = async (id) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await bookAPI.deleteBook(id);
        setBooks(books.filter(book => book._id !== id));
      } catch (err) {
        alert('Failed to delete book');
      }
    }
  };

  const filteredBooks = filter === 'all' 
    ? books 
    : books.filter(book => book.status === filter);

  const stats = {
    'plan-to-read': books.filter(b => b.status === 'plan-to-read').length,
    'reading': books.filter(b => b.status === 'reading').length,
    'completed': books.filter(b => b.status === 'completed').length
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">📚 Book Tracker</h1>
        <p className="text-gray-600 mb-8">Track your reading journey</p>

        {error && <div className="mb-4 p-4 bg-red-100 text-red-700 rounded-lg">{error}</div>}

        <BookForm onSubmit={handleAddBook} />

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="text-2xl font-bold text-yellow-600">{stats['plan-to-read']}</div>
            <div className="text-gray-600">Plan to Read</div>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="text-2xl font-bold text-blue-600">{stats.reading}</div>
            <div className="text-gray-600">Reading</div>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="text-2xl font-bold text-green-600">{stats.completed}</div>
            <div className="text-gray-600">Completed</div>
          </div>
        </div>

        {/* Filter */}
        <div className="mb-6 flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg transition ${filter === 'all' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-800'}`}
          >
            All Books
          </button>
          <button
            onClick={() => setFilter('plan-to-read')}
            className={`px-4 py-2 rounded-lg transition ${filter === 'plan-to-read' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-800'}`}
          >
            Plan to Read
          </button>
          <button
            onClick={() => setFilter('reading')}
            className={`px-4 py-2 rounded-lg transition ${filter === 'reading' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-800'}`}
          >
            Reading
          </button>
          <button
            onClick={() => setFilter('completed')}
            className={`px-4 py-2 rounded-lg transition ${filter === 'completed' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-800'}`}
          >
            Completed
          </button>
        </div>

        {/* Books List */}
        {loading ? (
          <div className="text-center py-8 text-gray-600">Loading...</div>
        ) : filteredBooks.length === 0 ? (
          <div className="text-center py-8 text-gray-600">No books found</div>
        ) : (
          <div>
            {filteredBooks.map(book => (
              <BookCard
                key={book._id}
                book={book}
                onDelete={handleDeleteBook}
                onUpdate={handleUpdateBook}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;