export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="bg-danger-50 border border-danger-200 rounded-lg p-4">
      <div className="flex items-start space-x-3">
        <svg
          className="w-6 h-6 text-danger-600 flex-shrink-0"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <div className="flex-1">
          <h3 className="text-danger-800 font-semibold mb-1">오류 발생</h3>
          <p className="text-danger-700 text-sm">{message}</p>
          {onRetry && (
            <button
              onClick={onRetry}
              className="mt-3 text-sm text-danger-700 font-medium hover:text-danger-800 underline"
            >
              다시 시도
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
