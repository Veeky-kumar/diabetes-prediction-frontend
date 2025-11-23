import React from 'react';

const ResultCard = ({ result, probability }) => {
  const isDiabetic = result === "Diabetic";
  const percentage = (probability * 100).toFixed(1);
  
  return (
    <div className={`mt-8 p-6 rounded-xl border-2 ${
      isDiabetic 
        ? 'bg-red-50 border-red-100' 
        : 'bg-green-50 border-green-100'
    } animate-fade-in`}>
      <h3 className="text-lg font-semibold text-gray-700 mb-2">Prediction Result</h3>
      
      <div className="flex items-center justify-between mb-4">
        <span className={`text-3xl font-bold ${
          isDiabetic ? 'text-red-600' : 'text-green-600'
        }`}>
          {result}
        </span>
        <div className={`px-4 py-1 rounded-full text-sm font-medium ${
          isDiabetic ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
        }`}>
          {percentage}% Confidence
        </div>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-2.5 mb-2">
        <div 
          className={`h-2.5 rounded-full transition-all duration-1000 ease-out ${
            isDiabetic ? 'bg-red-500' : 'bg-green-500'
          }`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
      
      <p className="text-sm text-gray-600 mt-3">
        {isDiabetic 
          ? "The model suggests a high likelihood of diabetes. Please consult a healthcare professional."
          : "The model suggests a low likelihood of diabetes. Maintain a healthy lifestyle!"}
      </p>
    </div>
  );
};

export default ResultCard;
