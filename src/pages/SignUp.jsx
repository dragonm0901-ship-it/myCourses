import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Mail, Lock, User, ArrowRight, ArrowLeft, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';

const SignUp = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  /** @param {React.FormEvent} e */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const { error, data } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: name,
        }
      }
    });

    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      // Success - usually requires email confirmation or redirects
      window.location.href = "/";
    }
  };

  return (
    <div className="flex min-h-screen w-full font-satoshi items-center justify-center p-6 relative overflow-hidden transition-colors">
      
      {/* Animated Gradient Mesh Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-950 dark:via-gray-950 dark:to-gray-950" />
      <div className="absolute top-[-15%] left-[-10%] w-[500px] h-[500px] rounded-full bg-brand-blue/[0.12] dark:hidden blur-[100px] animate-pulse" style={{ animationDuration: '8s' }} />
      <div className="absolute bottom-[-15%] right-[-10%] w-[600px] h-[600px] rounded-full bg-brand-orange/[0.10] dark:hidden blur-[120px] animate-pulse" style={{ animationDuration: '10s' }} />
      <div className="absolute top-[40%] right-[20%] w-[300px] h-[300px] rounded-full bg-purple-400/[0.07] dark:hidden blur-[80px] animate-pulse" style={{ animationDuration: '12s' }} />
      
      {/* Floating Grid Dots Pattern */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(circle, #1A1A1A 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <motion.div 
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, type: "spring", bounce: 0.3 }}
        className="w-full max-w-[480px] relative z-10"
      >



        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-[40px] p-10 md:p-12 shadow-2xl shadow-black/[0.04] dark:shadow-black/30 border border-white/60 dark:border-gray-700/60">
          <div className="flex items-center gap-3 mb-10">
            <img src="/coursify-logo.svg" alt="myCourses" className="w-10 h-10" />
            <span className="text-2xl font-black text-brand-black dark:text-white">myCourses</span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-brand-black dark:text-white mb-2">Create Account</h1>
          <p className="text-gray-500 dark:text-gray-400 mb-6">Sign up to access our premium curriculum.</p>

          {error && (
            <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800 rounded-2xl text-red-600 dark:text-red-400 text-sm font-medium animate-shake">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-brand-black dark:text-gray-200 block">Full name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="text" placeholder="Enter your full name" value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white/60 dark:bg-gray-700/60 backdrop-blur-sm border border-gray-200 dark:border-gray-600 rounded-xl py-3.5 pl-12 pr-4 text-brand-black dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue transition-all"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-brand-black dark:text-gray-200 block">Email address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="email" placeholder="Enter your email" value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/60 dark:bg-gray-700/60 backdrop-blur-sm border border-gray-200 dark:border-gray-600 rounded-xl py-3.5 pl-12 pr-4 text-brand-black dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue transition-all"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-brand-black dark:text-gray-200 block">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="password" placeholder="Create a password" value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white/60 dark:bg-gray-700/60 backdrop-blur-sm border border-gray-200 dark:border-gray-600 rounded-xl py-3.5 pl-12 pr-4 text-brand-black dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue transition-all"
                  required
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-brand-blue text-white font-bold text-base py-4 rounded-xl shadow-lg shadow-brand-blue/20 hover:shadow-brand-blue/30 transition-all hover:-translate-y-0.5 mt-4 flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : <>Get Started <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" /></>}
            </button>
            <p className="text-xs text-center text-gray-400 dark:text-gray-500 font-medium">By signing up, you agree to our Terms and Privacy Policy.</p>
          </form>

          <p className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400 font-medium">
            Already have an account?{' '}
            <Link to="/signin" className="font-bold text-brand-blue hover:underline">Sign in</Link>
          </p>

          <div className="mt-6 text-center">
            <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-brand-black dark:text-gray-400 dark:hover:text-white transition-colors">
              <ArrowLeft size={16} /> Back to Home
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default SignUp;
