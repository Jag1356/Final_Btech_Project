import React, { useState } from 'react';
import { CheckCircle } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setShowSuccess(true);
    setTimeout(() => {
      alert(`Logged in as ${username}`);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#e0f7fa] via-[#e3f2fd] to-[#f3e5f5]">
      {/* Navbar */}
      <Navbar />

      {/* Adjusted padding to avoid overlap */}
      <main className="flex-grow flex justify-center items-start pt-36 pb-16 px-4">
        <div className="bg-white/60 backdrop-blur-xl p-10 rounded-3xl shadow-2xl w-full max-w-md border border-white/30 transition-all transform hover:scale-105 duration-500 ease-in-out">
          <h2 className="text-3xl font-extrabold text-center text-[#005f6b] mb-8 tracking-wide">
            Login to <span className="text-[#0288d1]">PreCare Predict</span>
          </h2>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label htmlFor="username" className="block text-[#004d40] font-medium mb-2">
                Username
              </label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-2 rounded-xl border border-[#b2ebf2] focus:outline-none focus:ring-2 focus:ring-[#00acc1] bg-white/90 transition duration-300"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-[#004d40] font-medium mb-2">
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 rounded-xl border border-[#b2ebf2] focus:outline-none focus:ring-2 focus:ring-[#00acc1] bg-white/90 transition duration-300"
                required
              />
            </div>

            <div className="flex items-center text-sm">
              <input
                type="checkbox"
                id="rememberMe"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="mr-2 accent-[#00838f]"
              />
              <label htmlFor="rememberMe" className="text-[#004d40]">
                Remember Me
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-2 bg-gradient-to-r from-[#00acc1] to-[#00796b] text-white font-bold rounded-xl shadow-md hover:shadow-lg hover:opacity-90 transition duration-300"
            >
              Login
            </button>

            {showSuccess && (
              <div className="flex justify-center mt-4 animate-bounce">
                <CheckCircle className="text-green-600 w-8 h-8" />
              </div>
            )}
          </form>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Login;
