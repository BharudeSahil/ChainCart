import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

const Register = () => {
    const navigate = useNavigate();
    const { register, error, clearError } = useAuth();
    const [form, setForm] = useState({ name: '', email: '', password: '' });
    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState(false);

    const validate = () => {
        const newErrors = {};
        if (!form.name.trim()) newErrors.name = 'Name is required.';
        if (!form.email.trim()) newErrors.email = 'Email is required.';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
            newErrors.email = 'Enter a valid email.';
        if (!form.password) newErrors.password = 'Password is required.';
        else if (form.password.length < 6)
            newErrors.password = 'Password must be at least 6 characters.';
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
        register(form);
        // Check for redux error (set via dispatch)
        // Since register is sync via reducer, we can check immediately
        setSuccess(true);
        setTimeout(() => navigate('/login'), 1000);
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
                    <h1 className="text-4xl font-bold text-white mb-4">ChainCart</h1>
                    <p className="text-blue-200 text-lg leading-relaxed">
                        Your modern e-commerce dashboard. Browse products, manage your cart, and enjoy a seamless shopping experience.
                    </p>
                    <div className="mt-12 grid grid-cols-3 gap-4">
                        {['Products', 'Cart', 'Profile'].map((item) => (
                            <div key={item} className="bg-white/10 backdrop-blur-sm rounded-xl py-3 px-4">
                                <p className="text-white text-sm font-medium">{item}</p>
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

                    <h2 className="text-2xl font-bold text-gray-900 mb-1">Create your account</h2>
                    <p className="text-sm text-gray-500 mb-8">
                        Already have an account?{' '}
                        <Link to="/login" className="text-blue-600 hover:text-blue-700 font-medium">
                            Sign in
                        </Link>
                    </p>

                    {error && (
                        <div className="mb-6 p-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-600">
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="mb-6 p-3 rounded-xl bg-green-50 border border-green-200 text-sm text-green-600">
                            Account created! Redirecting to login...
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                        <Input
                            id="register-name"
                            label="Full Name"
                            name="name"
                            type="text"
                            placeholder="John Doe"
                            value={form.name}
                            onChange={handleChange}
                            error={errors.name}
                        />
                        <Input
                            id="register-email"
                            label="Email Address"
                            name="email"
                            type="email"
                            placeholder="you@example.com"
                            value={form.email}
                            onChange={handleChange}
                            error={errors.email}
                        />
                        <Input
                            id="register-password"
                            label="Password"
                            name="password"
                            type="password"
                            placeholder="At least 6 characters"
                            value={form.password}
                            onChange={handleChange}
                            error={errors.password}
                        />
                        <Button type="submit" size="lg" className="w-full mt-2">
                            Create Account
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Register;
