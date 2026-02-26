import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { loadProfile, updateProfile, toggleEditMode } from './profileSlice';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

const Profile = () => {
    const dispatch = useDispatch();
    const { name, email, isEditing } = useSelector((state) => state.profile);
    const [form, setForm] = useState({ name: '', email: '', password: '' });
    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        dispatch(loadProfile());
    }, [dispatch]);

    useEffect(() => {
        setForm({ name, email, password: '' });
    }, [name, email]);

    const validate = () => {
        const newErrors = {};
        if (!form.name.trim()) newErrors.name = 'Name is required.';
        if (!form.email.trim()) newErrors.email = 'Email is required.';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
            newErrors.email = 'Enter a valid email.';
        if (form.password && form.password.length < 6)
            newErrors.password = 'Password must be at least 6 characters.';
        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        setErrors({});
        dispatch(
            updateProfile({
                name: form.name,
                email: form.email,
                password: form.password || undefined,
            })
        );
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
    };

    const handleChange = (e) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
        if (errors[e.target.name]) {
            setErrors((prev) => ({ ...prev, [e.target.name]: '' }));
        }
    };

    const handleCancel = () => {
        setForm({ name, email, password: '' });
        setErrors({});
        dispatch(toggleEditMode());
    };

    // Avatar initials
    const initials = name
        ? name
            .split(' ')
            .map((n) => n[0])
            .join('')
            .toUpperCase()
            .slice(0, 2)
        : '?';

    return (
        <div className="max-w-lg mx-auto">
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Profile</h2>
                <p className="text-sm text-gray-500 mt-1">Manage your account details</p>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
                {/* Avatar */}
                <div className="flex flex-col items-center mb-8">
                    <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center mb-3">
                        <span className="text-2xl font-bold text-blue-600">{initials}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">{name || 'User'}</h3>
                    <p className="text-sm text-gray-500">{email}</p>
                </div>

                {success && (
                    <div className="mb-6 p-3 rounded-xl bg-green-50 border border-green-200 text-sm text-green-600">
                        Profile updated successfully!
                    </div>
                )}

                {!isEditing ? (
                    /* View mode */
                    <div className="flex flex-col gap-4">
                        <div className="flex flex-col gap-1.5">
                            <span className="text-xs font-medium text-gray-500">Full Name</span>
                            <p className="text-sm text-gray-900 bg-gray-50 rounded-xl px-3 py-2">{name}</p>
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <span className="text-xs font-medium text-gray-500">Email Address</span>
                            <p className="text-sm text-gray-900 bg-gray-50 rounded-xl px-3 py-2">{email}</p>
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <span className="text-xs font-medium text-gray-500">Password</span>
                            <p className="text-sm text-gray-900 bg-gray-50 rounded-xl px-3 py-2">••••••••</p>
                        </div>
                        <Button
                            onClick={() => dispatch(toggleEditMode())}
                            className="mt-2 w-full"
                        >
                            Edit Profile
                        </Button>
                    </div>
                ) : (
                    /* Edit mode */
                    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                        <Input
                            id="profile-name"
                            label="Full Name"
                            name="name"
                            type="text"
                            value={form.name}
                            onChange={handleChange}
                            error={errors.name}
                        />
                        <Input
                            id="profile-email"
                            label="Email Address"
                            name="email"
                            type="email"
                            value={form.email}
                            onChange={handleChange}
                            error={errors.email}
                        />
                        <Input
                            id="profile-password"
                            label="New Password"
                            name="password"
                            type="password"
                            placeholder="Leave blank to keep current"
                            value={form.password}
                            onChange={handleChange}
                            error={errors.password}
                            helperText="Leave blank to keep your current password"
                        />
                        <div className="flex gap-3 mt-2">
                            <Button type="submit" className="flex-1">
                                Save Changes
                            </Button>
                            <Button
                                type="button"
                                variant="secondary"
                                onClick={handleCancel}
                                className="flex-1"
                            >
                                Cancel
                            </Button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
};

export default Profile;
