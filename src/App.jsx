import { useState } from 'react'
import PredictionForm from './components/PredictionForm'
import ResultCard from './components/ResultCard'
import { predictDiabetes } from './services/api'
import './App.css'

function App() {
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handlePrediction = async (formData) => {
    setLoading(true)
    setError(null)
    setResult(null)
    
    try {
      const data = await predictDiabetes(formData)
      setResult(data)
    } catch (err) {
      setError(err.detail || "Failed to get prediction. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl tracking-tight">
            <span className="block text-blue-600">Diabetes Prediction</span>
            <span className="block text-2xl mt-2 text-gray-600 font-medium">AI-Powered Health Analysis</span>
          </h1>
          <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
            Enter your health metrics below to get an instant assessment using our machine learning model.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          <div className="p-8 sm:p-10">
            <PredictionForm onSubmit={handlePrediction} isLoading={loading} />
            
            {error && (
              <div className="mt-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700">
                <p className="font-medium">Error</p>
                <p>{error}</p>
              </div>
            )}

            {result && (
              <ResultCard 
                result={result.prediction} 
                probability={result.probability} 
              />
            )}
          </div>
        </div>
        
        <footer className="mt-12 text-center text-gray-400 text-sm">
          <p>© {new Date().getFullYear()} Diabetes Prediction App. Not for medical diagnosis.</p>
        </footer>
      </div>
    </div>
  )
}

export default App

