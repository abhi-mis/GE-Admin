import { Database, Sparkles } from 'lucide-react';
import { FormDataList } from './components/FormDataList';
import { useFormData } from './hooks/useFormData';

function App() {
  const { formData, loading, error, deleteFormData } = useFormData();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-lg border-b border-white/20 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg">
              <Database className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Galaxy Enterprise</h1>
              <p className="text-gray-600">View and manage form submissions in real-time</p>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-yellow-500" />
              <span className="text-sm text-gray-600 font-medium">Real-time sync</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Error Message */}
        {error && (
          <div className="mb-6">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <h3 className="text-red-800 font-medium mb-2">Firebase Connection Error</h3>
              <p className="text-red-600 text-sm mb-2">{error}</p>
              <p className="text-red-500 text-xs">Check the browser console for more details</p>
              <button
                onClick={() => window.location.reload()}
                className="mt-3 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Retry Connection
              </button>
            </div>
          </div>
        )}

        {/* Form Data List Section */}
        <div className="max-w-full mx-auto">
          <FormDataList
            data={formData}
            onDelete={deleteFormData}
            loading={loading}
          />
        </div>

      </main>

      {/* Footer */}
      <footer className="bg-white/60 backdrop-blur-lg border-t border-white/20 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-gray-500">
            <p className="text-sm">
              Built by GALAXY Enterprise &copy; {new Date().getFullYear()}. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;