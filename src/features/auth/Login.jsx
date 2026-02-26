import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

const Login = () => {
    const navigate = useNavigate();
    const { login, isAuthenticated, error, clearError } = useAuth();
    const [form, setForm] = useState({ email: '', password: '' });
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (isAuthenticated) {
            navigate('/dashboard/products', { replace: true });
        }
    }, [isAuthenticated, navigate]);

    const validate = () => {
        const newErrors = {};
        if (!form.email.trim()) newErrors.email = 'Email is required.';
        if (!form.password) newErrors.password = 'Password is required.';
        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        clearError();
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        setErrors({});
        login(form);
    };

    const handleChange = (e) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
        if (errors[e.target.name]) {
            setErrors((prev) => ({ ...prev, [e.target.name]: '' }));
        }
    };

    return (
        <div className="min-h-screen flex">
            {/* Left brand panel — hidden on mobile */}
            <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 items-center justify-center p-12">
                <div className="max-w-md text-center">
                    <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-8">
                        <span className="text-3xl font-bold text-white">C</span>
                    </div>
                    <h1 className="text-4xl font-bold text-white mb-4">Welcome Back</h1>
                    <p className="text-blue-200 text-lg leading-relaxed">
                        Sign in to your ChainCart dashboard and continue shopping where you left off.
                    </p>
                    <div className="mt-12 flex flex-col gap-4">
                        {[
                            { label: 'Browse Products', desc: 'Discover our curated collection' },
                            { label: 'Manage Cart', desc: 'Review and checkout items' },
                            { label: 'Session Security', desc: '5-minute auto-expiry for safety' },
                        ].map((item) => (
                            <div key={item.label} className="bg-white/10 backdrop-blur-sm rounded-xl py-3 px-5 text-left">
                                <p className="text-white text-sm font-medium">{item.label}</p>
                                <p className="text-blue-200 text-xs mt-0.5">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right form panel */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 bg-gray-50">
                <div className="w-full max-w-md">
                    {/* Mobile brand */}
                    <div className="lg:hidden flex items-center gap-3 mb-8">
                        <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center">
                            <span className="text-xl font-bold text-white">C</span>
                        </div>
                        <span className="text-2xl font-bold text-gray-900">ChainCart</span>
                    </div>

                    <h2 className="text-2xl font-bold text-gray-900 mb-1">Sign in</h2>
                    <p className="text-sm text-gray-500 mb-8">
                        Don&apos;t have an account?{' '}
                        <Link to="/register" className="text-blue-600 hover:text-blue-700 font-medium">
                            Create one
                        </Link>
                    </p>

                    {error && (
                        <div className="mb-6 p-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-600">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                        <Input
                            id="login-email"
                            label="Email Address"
                            name="email"
                            type="email"
                            placeholder="you@example.com"
                            value={form.email}
                            onChange={handleChange}
                            error={errors.email}
                        />
                        <Input
                            id="login-password"
                            label="Password"
                            name="password"
                            type="password"
                            placeholder="Enter your password"
                            value={form.password}
                            onChange={handleChange}
                            error={errors.password}
                        />
                        <Button type="submit" size="lg" className="w-full mt-2">
                            Sign In
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;
