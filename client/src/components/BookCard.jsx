import { useState } from 'react';
import BookForm from './BookForm';

export default function BookCard({ book, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);

  const handleUpdate = async (updatedData) => {
    await onUpdate(book._id, updatedData);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 mb-4">
        <button
          onClick={() => setIsEditing(false)}
          className="mb-4 text-sm text-gray-600 hover:text-gray-800"
        >
          ← Back
        </button>
        <BookForm onSubmit={handleUpdate} initialData={book} />
      </div>
    );
  }

  const statusColors = {
    'plan-to-read': 'bg-yellow-100 text-yellow-800',
    'reading': 'bg-blue-100 text-blue-800',
    'completed': 'bg-green-100 text-green-800'
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-4 hover:shadow-lg transition">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-gray-800">{book.title}</h3>
          <p className="text-gray-600">by {book.author}</p>
          <p className="text-sm text-indigo-600 font-medium mt-1">{book.genre}</p>
          {book.notes && <p className="text-sm text-gray-500 mt-2">Note: {book.notes}</p>}
          {book.rating > 0 && <p className="text-sm text-yellow-500 mt-1">⭐ {book.rating}/5</p>}
          <span className={`inline-block mt-3 px-3 py-1 rounded-full text-sm font-medium ${statusColors[book.status]}`}>
            {book.status.replace('-', ' ').charAt(0).toUpperCase() + book.status.slice(1).replace('-', ' ')}
          </span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setIsEditing(true)}
            className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm transition"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(book._id)}
            className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}