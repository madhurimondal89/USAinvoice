import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center text-center px-4">
      <p className="text-6xl font-bold text-indigo-600">404</p>
      <h1 className="text-2xl md:text-3xl font-semibold text-gray-900 mt-4">
        Page Not Found
      </h1>
      <p className="mt-3 text-base md:text-lg text-gray-600 max-w-md">
        The page you are looking for does not exist or has been moved.
      </p>
      <div className="mt-6 flex items-center gap-4">
        <Link
          href="/"
          className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium"
        >
          Go Home
        </Link>
        <Link
          href="/generator"
          className="bg-white text-gray-700 border border-gray-300 px-5 py-2.5 rounded-lg hover:bg-gray-100 transition-colors text-sm font-medium"
        >
          Open Generator
        </Link>
      </div>
    </div>
  );
}