import React, { useState } from 'react';
import { 
  Mail, 
  Lock, 
  User, 
  Eye, 
  EyeOff, 
  AlertCircle, 
  CheckCircle2, 
  BookOpen,
  Smartphone,
  Check,
  Layout,
  FileText,
  BarChart2
} from 'lucide-react';

// --- MOCK DATABASE ---
const MOCK_DB = {
  users: [
    { email: 'student@cognita.com', password: 'Password123!' }
  ]
};

// --- SHARED COMPONENTS ---
const SocialAuth = () => (
  <div className="grid grid-cols-2 gap-4 mb-6">
    <button type="button" className="flex items-center justify-center py-2.5 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors font-medium text-sm text-gray-700">
      <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
      </svg>
      Google
    </button>
    <button type="button" className="flex items-center justify-center py-2.5 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors font-medium text-sm text-gray-700">
      <svg className="w-5 h-5 mr-2" fill="#1877F2" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
      Facebook
    </button>
  </div>
);

const Divider = () => (
  <div className="flex items-center mb-6">
    <div className="flex-1 h-px bg-gray-200"></div>
    <span className="px-4 text-xs text-gray-400 bg-white">or continue with email</span>
    <div className="flex-1 h-px bg-gray-200"></div>
  </div>
);

// --- LOGIN COMPONENT ---
const LoginForm = ({ onToggleMode, onSuccess }: { onToggleMode: () => void, onSuccess: (msg: string) => void }) => {
  const [formData, setFormData] = useState({ emailOrPhone: '', password: '' });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [globalError, setGlobalError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    setGlobalError('');
  };

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    let isValid = true;

    if (!formData.emailOrPhone.trim()) {
      newErrors.emailOrPhone = 'Email or mobile number is required.';
      isValid = false;
    }

    if (!formData.password) {
      newErrors.password = 'Password is required.';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    setGlobalError('');
    await new Promise(resolve => setTimeout(resolve, 1500));

    const existingUser = MOCK_DB.users.find(u => u.email.toLowerCase() === formData.emailOrPhone.toLowerCase());

    if (!existingUser) {
      setGlobalError('No account found with this email/phone. Please register.');
    } else if (existingUser.password !== formData.password) {
      setGlobalError('Incorrect password. Please try again.');
    } else {
      onSuccess('Login successful! Redirecting to Dashboard...');
    }
    setIsLoading(false);
  };

  return (
    <div className="w-full flex flex-col justify-center animate-in fade-in slide-in-from-left-4 duration-500">
      <h1 className="text-3xl font-bold text-gray-900 mb-2 tracking-tight">Log in to your Account</h1>
      <p className="text-gray-500 text-sm mb-8">Welcome back! Select method to log in:</p>

      <SocialAuth />
      <Divider />

      {globalError && (
        <div className="mb-4 p-3 bg-red-50 border border-red-100 rounded-lg flex items-center animate-in slide-in-from-top-2">
          <AlertCircle className="w-4 h-4 text-red-500 mr-2 shrink-0" />
          <p className="text-xs font-medium text-red-700">{globalError}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
            {formData.emailOrPhone.match(/^[0-9+]/) ? (
              <Smartphone className={`w-4 h-4 ${errors.emailOrPhone ? 'text-red-400' : 'text-gray-400'}`} />
            ) : (
              <Mail className={`w-4 h-4 ${errors.emailOrPhone ? 'text-red-400' : 'text-gray-400'}`} />
            )}
          </div>
          <input
            type="text" name="emailOrPhone" placeholder="Email or Mobile"
            value={formData.emailOrPhone} onChange={handleInputChange}
            className={`w-full pl-10 pr-4 py-3 bg-white border rounded-lg text-sm focus:ring-2 focus:outline-none transition-all placeholder-gray-400 ${errors.emailOrPhone ? 'border-red-300 focus:ring-red-200' : 'border-gray-200 focus:ring-blue-100 focus:border-blue-500'}`}
          />
          {errors.emailOrPhone && <p className="text-[10px] text-red-500 font-medium absolute -bottom-4 left-1">{errors.emailOrPhone}</p>}
        </div>

        <div className="relative mt-2">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
            <Lock className={`w-4 h-4 ${errors.password ? 'text-red-400' : 'text-gray-400'}`} />
          </div>
          <input
            type={showPassword ? "text" : "password"} name="password" placeholder="Password"
            value={formData.password} onChange={handleInputChange}
            className={`w-full pl-10 pr-10 py-3 bg-white border rounded-lg text-sm focus:ring-2 focus:outline-none transition-all placeholder-gray-400 ${errors.password ? 'border-red-300 focus:ring-red-200' : 'border-gray-200 focus:ring-blue-100 focus:border-blue-500'}`}
          />
          <button
            type="button" onClick={() => setShowPassword(!showPassword)}
            className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-400 hover:text-gray-600 focus:outline-none"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
          {errors.password && <p className="text-[10px] text-red-500 font-medium absolute -bottom-4 left-1">{errors.password}</p>}
        </div>

        <div className="flex items-center justify-between pt-2">
          <label className="flex items-center cursor-pointer group">
            <div className="relative flex items-center justify-center w-4 h-4 mr-2">
              <input 
                type="checkbox" 
                className="peer appearance-none w-4 h-4 border border-gray-300 rounded focus:ring-2 focus:ring-blue-200 checked:bg-blue-600 checked:border-blue-600 transition-all cursor-pointer"
                checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)}
              />
              <Check className="absolute w-3 h-3 text-white pointer-events-none opacity-0 peer-checked:opacity-100" strokeWidth={3} />
            </div>
            <span className="text-xs text-gray-600 font-medium group-hover:text-gray-800">Remember me</span>
          </label>
          <button type="button" className="text-xs font-semibold text-blue-600 hover:text-blue-800 transition-colors">
            Forgot Password?
          </button>
        </div>

        <button
          type="submit" disabled={isLoading}
          className="w-full mt-6 bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-all flex items-center justify-center disabled:opacity-70"
        >
          {isLoading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : 'Log in'}
        </button>
      </form>

      <div className="mt-8 text-center">
        <p className="text-xs text-gray-500">
          Don't have an account?
          <button onClick={onToggleMode} className="ml-1.5 font-semibold text-blue-600 hover:text-blue-800 transition-colors">
            Create an account
          </button>
        </p>
      </div>
    </div>
  );
};

// --- REGISTER COMPONENT ---
const RegisterForm = ({ onToggleMode, onSuccess }: { onToggleMode: () => void, onSuccess: (msg: string) => void }) => {
  const [formData, setFormData] = useState({ fullName: '', emailOrPhone: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [globalError, setGlobalError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    setGlobalError('');
  };

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    let isValid = true;

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required.';
      isValid = false;
    }

    if (!formData.emailOrPhone.trim()) {
      newErrors.emailOrPhone = 'Email or mobile number is required.';
      isValid = false;
    } else {
      const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.emailOrPhone);
      const isPhone = /^\+?[0-9]{10,13}$/.test(formData.emailOrPhone.replace(/[\s-]/g, ''));
      if (!isEmail && !isPhone) {
        newErrors.emailOrPhone = 'Please enter a valid email or mobile number.';
        isValid = false;
      }
    }

    if (!formData.password) {
      newErrors.password = 'Password is required.';
      isValid = false;
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters long.';
      isValid = false;
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match.';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    setGlobalError('');
    await new Promise(resolve => setTimeout(resolve, 1500));

    const existingUser = MOCK_DB.users.find(u => u.email.toLowerCase() === formData.emailOrPhone.toLowerCase());

    if (existingUser) {
      setGlobalError('An account with this email/phone already exists. Please log in.');
    } else {
      const isEmail = formData.emailOrPhone.includes('@');
      const nextStep = isEmail ? 'Email Verification link sent!' : 'OTP sent via SMS!';
      onSuccess(`Registration successful. ${nextStep} Please verify to continue.`);
    }
    setIsLoading(false);
  };

  return (
    <div className="w-full flex flex-col justify-center animate-in fade-in slide-in-from-right-4 duration-500">
      <h1 className="text-3xl font-bold text-gray-900 mb-2 tracking-tight">Create an Account</h1>
      <p className="text-gray-500 text-sm mb-8">Start your preparation journey today:</p>

      <SocialAuth />
      <Divider />

      {globalError && (
        <div className="mb-4 p-3 bg-red-50 border border-red-100 rounded-lg flex items-center animate-in slide-in-from-top-2">
          <AlertCircle className="w-4 h-4 text-red-500 mr-2 shrink-0" />
          <p className="text-xs font-medium text-red-700">{globalError}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
            <User className={`w-4 h-4 ${errors.fullName ? 'text-red-400' : 'text-gray-400'}`} />
          </div>
          <input
            type="text" name="fullName" placeholder="Full Name"
            value={formData.fullName} onChange={handleInputChange}
            className={`w-full pl-10 pr-4 py-3 bg-white border rounded-lg text-sm focus:ring-2 focus:outline-none transition-all placeholder-gray-400 ${errors.fullName ? 'border-red-300 focus:ring-red-200' : 'border-gray-200 focus:ring-blue-100 focus:border-blue-500'}`}
          />
          {errors.fullName && <p className="text-[10px] text-red-500 font-medium absolute -bottom-4 left-1">{errors.fullName}</p>}
        </div>

        <div className="relative mt-2">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
            {formData.emailOrPhone.match(/^[0-9+]/) ? (
              <Smartphone className={`w-4 h-4 ${errors.emailOrPhone ? 'text-red-400' : 'text-gray-400'}`} />
            ) : (
              <Mail className={`w-4 h-4 ${errors.emailOrPhone ? 'text-red-400' : 'text-gray-400'}`} />
            )}
          </div>
          <input
            type="text" name="emailOrPhone" placeholder="Email or Mobile"
            value={formData.emailOrPhone} onChange={handleInputChange}
            className={`w-full pl-10 pr-4 py-3 bg-white border rounded-lg text-sm focus:ring-2 focus:outline-none transition-all placeholder-gray-400 ${errors.emailOrPhone ? 'border-red-300 focus:ring-red-200' : 'border-gray-200 focus:ring-blue-100 focus:border-blue-500'}`}
          />
          {errors.emailOrPhone && <p className="text-[10px] text-red-500 font-medium absolute -bottom-4 left-1">{errors.emailOrPhone}</p>}
        </div>

        <div className="relative mt-2">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
            <Lock className={`w-4 h-4 ${errors.password ? 'text-red-400' : 'text-gray-400'}`} />
          </div>
          <input
            type={showPassword ? "text" : "password"} name="password" placeholder="Password"
            value={formData.password} onChange={handleInputChange}
            className={`w-full pl-10 pr-10 py-3 bg-white border rounded-lg text-sm focus:ring-2 focus:outline-none transition-all placeholder-gray-400 ${errors.password ? 'border-red-300 focus:ring-red-200' : 'border-gray-200 focus:ring-blue-100 focus:border-blue-500'}`}
          />
          <button
            type="button" onClick={() => setShowPassword(!showPassword)}
            className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-400 hover:text-gray-600 focus:outline-none"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
          {errors.password && <p className="text-[10px] text-red-500 font-medium absolute -bottom-4 left-1">{errors.password}</p>}
        </div>

        <div className="relative mt-2">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
            <Lock className={`w-4 h-4 ${errors.confirmPassword ? 'text-red-400' : 'text-gray-400'}`} />
          </div>
          <input
            type={showPassword ? "text" : "password"} name="confirmPassword" placeholder="Confirm Password"
            value={formData.confirmPassword} onChange={handleInputChange}
            className={`w-full pl-10 pr-4 py-3 bg-white border rounded-lg text-sm focus:ring-2 focus:outline-none transition-all placeholder-gray-400 ${errors.confirmPassword ? 'border-red-300 focus:ring-red-200' : 'border-gray-200 focus:ring-blue-100 focus:border-blue-500'}`}
          />
          {errors.confirmPassword && <p className="text-[10px] text-red-500 font-medium absolute -bottom-4 left-1">{errors.confirmPassword}</p>}
        </div>

        <button
          type="submit" disabled={isLoading}
          className="w-full mt-8 bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-all flex items-center justify-center disabled:opacity-70"
        >
          {isLoading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : 'Create account'}
        </button>
      </form>

      <div className="mt-8 text-center">
        <p className="text-xs text-gray-500">
          Already have an account?
          <button onClick={onToggleMode} className="ml-1.5 font-semibold text-blue-600 hover:text-blue-800 transition-colors">
            Log in
          </button>
        </p>
      </div>
    </div>
  );
};

// --- MAIN LAYOUT COMPONENT ---
const AuthScreen = () => {
  const [view, setView] = useState<'login' | 'register'>('login');
  const [successState, setSuccessState] = useState<{ active: boolean; message: string }>({ active: false, message: '' });

  if (successState.active) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 font-sans">
        <div className="bg-white p-10 rounded-2xl max-w-md w-full text-center shadow-xl border border-gray-100 animate-in zoom-in-95 duration-500">
          <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-green-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Success</h2>
          <p className="text-gray-500 text-sm mb-8 leading-relaxed">{successState.message}</p>
          <button 
            onClick={() => setSuccessState({ active: false, message: '' })}
            className="w-full bg-blue-600 text-white font-semibold py-3.5 rounded-xl hover:bg-blue-700 transition-colors"
          >
            Continue to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F7FE] flex items-center justify-center p-4 sm:p-8 font-sans text-gray-900">
      
      {/* Test Account Helper */}
      <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-md p-4 rounded-xl text-xs max-w-xs shadow-sm border border-gray-200 z-50">
        <p className="font-bold text-gray-700 mb-1">🧪 Testing Credentials:</p>
        <p className="text-gray-500">Email: <span className="font-mono text-blue-600">student@cognita.com</span></p>
        <p className="text-gray-500">Pass: <span className="font-mono text-blue-600">Password123!</span></p>
      </div>

      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col lg:flex-row min-h-[650px]">
        
        {/* LEFT PANEL: Dynamic Form Rendering */}
        <div className="w-full lg:w-1/2 p-8 sm:p-12 xl:p-16 flex flex-col justify-center overflow-y-auto">
          {/* Logo */}
          <div className="flex items-center text-blue-600 font-bold text-xl mb-10 shrink-0">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center mr-2">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            cognita
          </div>

          {view === 'login' ? (
            <LoginForm 
              onToggleMode={() => setView('register')} 
              onSuccess={(msg) => setSuccessState({ active: true, message: msg })} 
            />
          ) : (
            <RegisterForm 
              onToggleMode={() => setView('login')} 
              onSuccess={(msg) => setSuccessState({ active: true, message: msg })} 
            />
          )}
        </div>

        {/* RIGHT PANEL: Illustration area */}
        <div className="hidden lg:flex lg:w-1/2 bg-blue-600 relative flex-col items-center justify-center p-12 overflow-hidden">
          {/* Abstract Concentric Background */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-blue-500/30 rounded-full" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] border border-blue-500/40 rounded-full bg-blue-500/10" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-blue-500/20 rounded-full" />

          {/* Central Mock Illustration (Dashboard/App Concept) */}
          <div className="relative z-10 w-full max-w-[320px] flex items-center justify-center mb-16">
            {/* Mock Dashboard Window */}
            <div className="bg-white/95 backdrop-blur rounded-xl shadow-2xl w-full h-[220px] p-4 flex flex-col translate-x-12 relative z-20">
              <div className="flex gap-1.5 mb-4">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
              </div>
              <div className="w-1/2 h-2.5 bg-gray-200 rounded-full mb-6" />
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center"><User className="w-4 h-4 text-blue-600"/></div>
                  <div className="flex-1 border-b border-gray-100 pb-2"><div className="w-3/4 h-2 bg-gray-200 rounded-full" /></div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center"><FileText className="w-4 h-4 text-purple-600"/></div>
                  <div className="flex-1 border-b border-gray-100 pb-2"><div className="w-2/3 h-2 bg-gray-200 rounded-full" /></div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center"><BarChart2 className="w-4 h-4 text-green-600"/></div>
                  <div className="flex-1"><div className="w-1/2 h-2 bg-gray-200 rounded-full" /></div>
                </div>
              </div>
            </div>

            {/* Connecting lines / App nodes */}
            <div className="absolute -left-12 top-1/2 -translate-y-1/2 flex flex-col gap-6 z-30">
              <div className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center translate-x-4 relative">
                <div className="absolute w-8 h-1 bg-blue-400/30 right-[-32px] top-1/2 -translate-y-1/2" />
                <Layout className="w-5 h-5 text-blue-600" />
              </div>
              <div className="w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center relative">
                <div className="absolute w-12 h-1 bg-blue-400/30 right-[-48px] top-1/2 -translate-y-1/2" />
                <BookOpen className="w-7 h-7 text-indigo-600" />
              </div>
              <div className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center translate-x-4 relative">
                <div className="absolute w-8 h-1 bg-blue-400/30 right-[-32px] top-1/2 -translate-y-1/2" />
                <BarChart2 className="w-5 h-5 text-green-500" />
              </div>
            </div>
          </div>

          {/* Text Area */}
          <div className="relative z-10 text-center mt-auto">
            <h2 className="text-white text-2xl font-bold mb-3 tracking-tight">Connect with your future.</h2>
            <p className="text-blue-100 text-sm max-w-xs mx-auto opacity-90">
              Everything you need in an easily customizable preparation dashboard.
            </p>
            <div className="flex justify-center gap-2 mt-10">
              <div className="w-2 h-2 rounded-full bg-white" />
              <div className="w-2 h-2 rounded-full bg-blue-400/50" />
              <div className="w-2 h-2 rounded-full bg-blue-400/50" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthScreen;