"use client";
import { useSearchParams } from 'next/navigation';

export default function OutputPage() {
  const searchParams = useSearchParams();
  const result = searchParams.get('result');

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Output Result</h1>
      {result ? (
        <pre className="bg-gray-800 text-white p-4 rounded">{decodeURIComponent(result)}</pre>
      ) : (
        <p>No output available.</p>
      )}
      <button
        onClick={() => window.history.back()}
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Back
      </button>
    </div>
  );
}