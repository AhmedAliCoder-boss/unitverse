function ResultDetails({ formula, steps }) {
  if (!formula && !steps) return null;

  return (
    <div className="mt-4 p-4 bg-gray-700 rounded-xl border border-gray-600 text-sm text-gray-300 space-y-3">
      {formula && (
        <div>
          <h4 className="text-white font-semibold mb-1">Formula</h4>
          <p>{formula}</p>
        </div>
      )}
      {steps && (
        <div>
          <h4 className="text-white font-semibold mb-1">Steps</h4>
          <p>{steps}</p>
        </div>
      )}
    </div>
  );
}

export default ResultDetails;
