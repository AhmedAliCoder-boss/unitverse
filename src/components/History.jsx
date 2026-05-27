import { useSelector, useDispatch } from 'react-redux';
import { unitCategories } from '../utils/conversionUtils';
import { removeFromHistory, clearHistory } from '../redux/slices/historySlice';
import { setAll } from '../redux/slices/conversionSlice';
import { setCurrentView } from '../redux/slices/uiSlice';

function History() {
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.history);

  const handleRemove = (id) => {
    dispatch(removeFromHistory(id));
  };

  const handleClearAll = () => {
    dispatch(clearHistory());
  };

  const handleLoadConversion = (item) => {
    dispatch(setAll(item));
    dispatch(setCurrentView('converter'));
  };

  return (
    <div className="mt-8 sm:mt-12 md:mt-16 py-8 sm:py-10 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-white">
              History
            </h1>
            {items.length > 0 && (
              <button
                onClick={handleClearAll}
                className="px-2 py-1 text-xs bg-red-500 text-white rounded hover:bg-red-600"
              >
                Clear
              </button>
            )}
          </div>

          {items.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400 text-center py-4 text-sm">
              No history
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {items.map((item) => {
                const categoryData = unitCategories[item.category];
                const fromUnitName = categoryData.units[item.fromUnit].name;
                const toUnitName = categoryData.units[item.toUnit].name;

                return (
                  <div
                    key={item.id}
                    className="flex flex-col p-2 bg-gray-50 dark:bg-gray-700 rounded"
                  >
                    <div className="text-xs text-gray-800 dark:text-white truncate">
                      {item.value} {fromUnitName} = {item.result} {toUnitName}
                    </div>
                    <div className="flex gap-1 mt-1">
                      <button
                        onClick={() => handleLoadConversion(item)}
                        className="flex-1 px-1 py-0.5 text-xs bg-blue-500 text-white rounded hover:bg-blue-600"
                      >
                        Load
                      </button>
                      <button
                        onClick={() => handleRemove(item.id)}
                        className="flex-1 px-1 py-0.5 text-xs bg-red-500 text-white rounded hover:bg-red-600"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default History;
