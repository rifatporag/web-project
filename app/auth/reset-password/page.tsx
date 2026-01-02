import Link from 'next/link';

export default function ResetPasswordPage() {
  return (
    <div className="flex items-center justify-center min-h-screen px-8 py-12 bg-[#f5f5f0]">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="mb-8">
            <div className="flex items-center gap-2 text-sm mb-6">
              <span className="text-xl">🐾</span>
              <span className="font-semibold">Paw Match</span>
            </div>

            {/* Heading */}
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Reset your password
            </h1>
            <p className="text-gray-600 text-sm">
              Enter your new password below to secure your account.
            </p>
          </div>

          {/* Form */}
          <form className="space-y-5">
            {/* New Password Input */}
            <div>
              <label 
                htmlFor="password" 
                className="block text-sm font-medium text-gray-700 mb-1.5"
              >
                New Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="Enter your new password"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white"
                required
              />
              <p className="mt-1.5 text-xs text-gray-500">
                Must be at least 8 characters long
              </p>
            </div>

            {/* Confirm Password Input */}
            <div>
              <label 
                htmlFor="confirmPassword" 
                className="block text-sm font-medium text-gray-700 mb-1.5"
              >
                Confirm New Password
              </label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                placeholder="Confirm your new password"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white"
                required
              />
            </div>

            {/* Password Requirements */}
            <div className="p-4 bg-white rounded-lg border border-gray-200">
              <p className="text-sm font-semibold text-gray-900 mb-2">
                Password requirements:
              </p>
              <ul className="text-xs text-gray-600 space-y-1">
                <li className="flex items-center gap-2">
                  <span className="text-gray-400">•</span>
                  At least 8 characters long
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-gray-400">•</span>
                  Contains uppercase and lowercase letters
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-gray-400">•</span>
                  Contains at least one number
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-gray-400">•</span>
                  Contains at least one special character
                </li>
              </ul>
            </div>

            {/* Reset Password Button */}
            <button
              type="submit"
              className="w-full bg-[#22c55e] hover:bg-[#16a34a] text-white font-semibold py-3 rounded-lg transition-colors duration-200"
            >
              Reset Password
            </button>
          </form>

          {/* Back to Login Link */}
          <div className="mt-8 text-center">
            <Link 
              href="/auth/login" 
              className="text-sm text-gray-600 hover:text-gray-900 inline-flex items-center gap-1"
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-4 w-4" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M10 19l-7-7m0 0l7-7m-7 7h18" 
                />
              </svg>
              Back to Login
            </Link>
          </div>
        </div>
    </div>
  );
}
