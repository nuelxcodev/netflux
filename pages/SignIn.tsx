import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const SignIn: React.FC = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (isSignUp) {
        await register(email, password);
      } else {
        await login(email, password);
      }
      navigate('/');
    } catch (err: any) {
      setError('Failed to authenticate. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-black md:bg-opacity-50">
      {/* Background Image - only visible on md+ screens to match Netflix style */}
      <div className="hidden md:block absolute inset-0 z-0">
        <img 
          src="https://assets.nflxext.com/ffe/siteui/vlv3/f841d4c7-10e1-40af-bcae-07a3f8dc141a/f6d7434e-d6de-4185-a6d4-c77a2d08737b/US-en-20220502-popsignuptwoweeks-perspective_alpha_website_medium.jpg" 
          alt="background" 
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Header Logo */}
      <div className="absolute top-0 left-0 w-full p-6 z-20 flex justify-between items-center">
        <Link to="/" className="text-red-600 text-4xl font-bold tracking-tighter">
          NETFLUX
        </Link>
      </div>

      {/* Login Card */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-black/75 p-8 md:p-16 rounded-md w-full max-w-[450px] text-white"
        >
          <h1 className="text-3xl font-bold mb-8">
            {isSignUp ? 'Sign Up' : 'Sign In'}
          </h1>

          {error && (
            <div className="bg-[#e87c03] p-3 rounded text-sm mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <input
                type="email"
                placeholder="Email or phone number"
                className="w-full p-4 bg-[#333] rounded text-white placeholder-gray-400 focus:outline-none focus:bg-[#454545] transition"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <input
                type="password"
                placeholder="Password"
                className="w-full p-4 bg-[#333] rounded text-white placeholder-gray-400 focus:outline-none focus:bg-[#454545] transition"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={4}
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-red-600 text-white font-bold py-3.5 rounded mt-6 hover:bg-red-700 transition disabled:opacity-50"
            >
              {isLoading ? 'Processing...' : (isSignUp ? 'Sign Up' : 'Sign In')}
            </button>

            <div className="flex justify-between text-sm text-gray-400 mt-2">
              <label className="flex items-center gap-1 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 bg-[#333] border-none" />
                <span>Remember me</span>
              </label>
              <a href="#" className="hover:underline">Need help?</a>
            </div>
          </form>

          <div className="mt-16 text-gray-400">
            <p>
              {isSignUp ? 'Already have an account?' : 'New to Netflux?'}{' '}
              <button 
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-white hover:underline font-medium ml-1"
              >
                {isSignUp ? 'Sign in now.' : 'Sign up now.'}
              </button>
            </p>
            <p className="text-xs mt-4">
              This page is protected by Google reCAPTCHA to ensure you're not a bot.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default SignIn;