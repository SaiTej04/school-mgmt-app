'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { Cross, Loader2, Building2, GraduationCap, ChevronDown, ChevronUp } from 'lucide-react';
import { mockSchools } from '@/lib/demo-data';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showDemoLogins, setShowDemoLogins] = useState(false);

  // Get first 10 schools for demo display
  const demoSchools = mockSchools.slice(0, 10);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await login(email, password);
      router.push('/admin');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const selectSchool = (schoolEmail: string) => {
    setEmail(schoolEmail);
    setPassword('school123');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-orange-100 p-4">
      <div className="bg-white p-8 rounded-xl shadow-xl w-full max-w-md">
        <div className="flex items-center justify-center mb-6">
          <div className="bg-amber-700 p-3 rounded-lg">
            <Cross className="w-8 h-8 text-white" />
          </div>
        </div>
        <h1 className="text-2xl font-bold text-center text-gray-900 mb-1">
          CSSA Hyderabad Province
        </h1>
        <p className="text-center text-amber-700 font-medium mb-2">
          Digital Archive System
        </p>
        <p className="text-center text-gray-500 text-sm mb-6">
          {mockSchools.length} Schools • Admin & School Portals
        </p>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              placeholder="Enter email or select from below"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              placeholder="Enter password"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-amber-700 text-white py-2 rounded-lg hover:bg-amber-800 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Signing in...
              </>
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        {/* Demo Logins Section */}
        <div className="mt-6 border-t pt-4">
          <button
            onClick={() => setShowDemoLogins(!showDemoLogins)}
            className="flex items-center justify-between w-full text-sm text-gray-600 hover:text-gray-800"
          >
            <span className="font-medium">Demo Login Credentials</span>
            {showDemoLogins ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {showDemoLogins && (
            <div className="mt-4 space-y-3">
              {/* Admin Login */}
              <div 
                className="bg-amber-50 rounded-lg p-3 cursor-pointer hover:bg-amber-100 transition-colors"
                onClick={() => {
                  setEmail('admin@cssa-hyderabad.org');
                  setPassword('admin123');
                }}
              >
                <div className="flex items-center">
                  <Building2 className="w-5 h-5 text-amber-700 mr-2" />
                  <div className="flex-1">
                    <p className="font-medium text-sm text-gray-900">Provincial Admin</p>
                    <p className="text-xs text-gray-600">admin@cssa-hyderabad.org / admin123</p>
                  </div>
                  <span className="text-xs bg-amber-200 text-amber-800 px-2 py-1 rounded">Access: All {mockSchools.length} Schools</span>
                </div>
              </div>

              <div className="border-t pt-3">
                <p className="text-xs text-gray-500 mb-2 font-medium">School Logins (Click to select):</p>
                <div className="max-h-48 overflow-y-auto space-y-2">
                  {demoSchools.map((school) => (
                    <div
                      key={school.id}
                      className="bg-gray-50 rounded-lg p-2 cursor-pointer hover:bg-gray-100 transition-colors text-sm"
                      onClick={() => selectSchool(school.email)}
                    >
                      <div className="flex items-center">
                        <GraduationCap className="w-4 h-4 text-gray-500 mr-2" />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-gray-900 truncate">{school.name}</p>
                          <p className="text-xs text-gray-500 truncate">{school.email} / school123</p>
                        </div>
                        <span className="text-xs text-gray-400 ml-2">{school.sisterCount} sisters</span>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-gray-400 mt-2 text-center">
                  Showing 10 of {mockSchools.length} schools
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="mt-4 text-center text-xs text-gray-400">
          <p>Each school login can only view their own school's data</p>
          <p>Admin can view all schools under the province</p>
        </div>
      </div>
    </div>
  );
}
