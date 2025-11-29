import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="bg-gray-800 shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-3xl font-bold">Satellite AOI Creator</h1>
          <p className="text-gray-400">Interactive satellite imagery with AOI creation</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-gray-800 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Welcome!</h2>
          <p className="mb-6">This is a satellite imagery viewer with interactive AOI tools.</p>
          <div className="inline-block bg-teal-600 px-6 py-3 rounded hover:bg-teal-700">
            <button onClick={() => setCount(count + 1)}>
              Click me: {count}
            </button>
          </div>
          <p className="mt-8 text-gray-400">
            For full documentation, see README.md
          </p>
        </div>
      </main>

      <footer className="bg-gray-800 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-gray-400">
          <p>Satellite AOI Creator v1.0.0</p>
        </div>
      </footer>
    </div>
  )
}
