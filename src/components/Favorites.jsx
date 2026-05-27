import { useSelector, useDispatch } from 'react-redux';
import { unitCategories } from '../utils/conversionUtils';
import { removeFromFavorites, clearFavorites } from '../redux/slices/favoritesSlice';
import { setAll } from '../redux/slices/conversionSlice';

function Favorites() {
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.favorites);

  const handleRemove = (id) => {
    dispatch(removeFromFavorites(id));
  };

  const handleClearAll = () => {
    dispatch(clearFavorites());
  };

  const handleLoadConversion = (item) => {
    dispatch(setAll(item));
  };

  const formatDate = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleDateString();
  };

  return (
    <div className="mt-8 sm:mt-12 md:mt-16 py-8 sm:py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 sm:mb-8 gap-3">
            <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Favorite Conversions
            </h1>
            {items.length > 0 && (
              <button
                onClick={handleClearAll}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all font-medium shadow-md"
              >
                Clear All
              </button>
            )}
          </div>

          {items.length === 0 ? (
            <div className="text-center py-12">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-16 w-16 mx-auto text-gray-400 mb-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                />
              </svg>
              <p className="text-gray-500 dark:text-gray-400 text-lg">No favorite conversions yet</p>
              <p className="text-gray-400 dark:text-gray-500 text-sm mt-2">
                Save your frequently used conversions here
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => {
                const categoryData = unitCategories[item.category];
                const fromUnitName = categoryData.units[item.fromUnit].name;
                const toUnitName = categoryData.units[item.toUnit].name;

                return (
                  <div
                    key={item.id}
                    className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/30 dark:to-pink-900/30 rounded-xl border border-purple-200 dark:border-purple-800 hover:shadow-md transition-all"
                  >
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                          <span className="px-2 py-1 bg-purple-500 text-white text-xs rounded-full font-medium whitespace-nowrap">
                            {categoryData.name}
                          </span>
                          <span className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">
                            Saved {formatDate(item.timestamp)}
                          </span>
                        </div>
                        <div className="text-base sm:text-lg font-semibold text-gray-800 dark:text-gray-200 truncate">
                          {item.value} {fromUnitName} = {item.result} {toUnitName}
                        </div>
                      </div>
                      <div className="flex gap-2 flex-shrink-0 sm:ml-4 w-full sm:w-auto justify-end">
                        <button
                          onClick={() => handleLoadConversion(item)}
                          className="p-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-all"
                          title="Load this conversion"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                            />
                          </svg>
                        </button>
                        <button
                          onClick={() => handleRemove(item.id)}
                          className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all"
                          title="Remove from favorites"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                            />
                          </svg>
                        </button>
                      </div>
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

export default Favorites;
