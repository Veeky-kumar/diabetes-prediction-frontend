import React, { useState } from 'react';

const InputField = ({ label, name, value, onChange, type = "number", step = "any" }) => (
  <div className="flex flex-col">
    <label className="mb-1 text-sm font-medium text-gray-700">{label}</label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      step={step}
      required
      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-gray-50 hover:bg-white"
    />
  </div>
);

const PredictionForm = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({
    Pregnancies: 0,
    Glucose: 120,
    BloodPressure: 70,
    SkinThickness: 20,
    Insulin: 79,
    BMI: 25.0,
    DiabetesPedigreeFunction: 0.5,
    Age: 30
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: parseFloat(value)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InputField label="Pregnancies" name="Pregnancies" value={formData.Pregnancies} onChange={handleChange} step="1" />
        <InputField label="Glucose Level" name="Glucose" value={formData.Glucose} onChange={handleChange} />
        <InputField label="Blood Pressure" name="BloodPressure" value={formData.BloodPressure} onChange={handleChange} />
        <InputField label="Skin Thickness" name="SkinThickness" value={formData.SkinThickness} onChange={handleChange} />
        <InputField label="Insulin Level" name="Insulin" value={formData.Insulin} onChange={handleChange} />
        <InputField label="BMI" name="BMI" value={formData.BMI} onChange={handleChange} />
        <InputField label="Diabetes Pedigree Function" name="DiabetesPedigreeFunction" value={formData.DiabetesPedigreeFunction} onChange={handleChange} step="0.001" />
        <InputField label="Age" name="Age" value={formData.Age} onChange={handleChange} step="1" />
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className={`w-full py-3 px-6 text-white font-semibold rounded-lg shadow-md transition-all transform hover:scale-[1.02] active:scale-[0.98] ${
          isLoading 
            ? 'bg-gray-400 cursor-not-allowed' 
            : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-blue-500/30'
        }`}
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Processing...
          </span>
        ) : (
          'Predict Diabetes Risk'
        )}
      </button>
    </form>
  );
};

export default PredictionForm;
