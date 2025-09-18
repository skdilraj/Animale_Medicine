import { useState } from "react";

export default function Register() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const validate = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = "Name is required";
        }

        if (!formData.email) {
            newErrors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = "Email is invalid";
        }

        if (!formData.password) {
            newErrors.password = "Password is required";
        } else if (formData.password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        }

        if (!formData.confirmPassword) {
            newErrors.confirmPassword = "Please confirm your password";
        } else if (formData.confirmPassword !== formData.password) {
            newErrors.confirmPassword = "Passwords do not match";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            // Submit logic here
            console.log("Registration successful:", formData);
            alert("Registered successfully!");
            setFormData({
                name: "",
                email: "",
                password: "",
                confirmPassword: "",
            });
            setErrors({});
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen min-w-screen bg-gray-100 w-full">
            <div className="w-[320px] md:w-md shadow-lg shadow-slate-200 rounded-xl p-6 flex flex-col bg-white">
                <div className="text-center text-2xl text-orange-400 font-sans p-2">
                    <h3>Register / Sign Up</h3>
                    <div className="border-b-2 rounded-2xl border-orange-500 mt-2"></div>
                </div>

                <form onSubmit={handleSubmit} className="mt-4">
                    <div className="flex flex-col space-y-4">
                        {/* Name */}
                        <label className="text-gray-600 font-medium">Your Name</label>
                        <input
                            type="text"
                            name="name"
                            placeholder="Ex: John Doe"
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300 transition duration-300"
                        />
                        {errors.name && <span className="text-red-500 text-sm">{errors.name}</span>}

                        {/* Email */}
                        <label className="text-gray-600 font-medium">Your Email</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="Ex: abc@gmail.com"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300 transition duration-300"
                        />
                        {errors.email && <span className="text-red-500 text-sm">{errors.email}</span>}

                        {/* Password */}
                        <label className="text-gray-600 font-medium">Password</label>
                        <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            placeholder="Create password"
                            value={formData.password}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300 transition duration-300"
                        />
                        {errors.password && <span className="text-red-500 text-sm">{errors.password}</span>}

                        {/* Confirm Password */}
                        <label className="text-gray-600 font-medium">Confirm Password</label>
                        <input
                            type={showConfirmPassword ? "text" : "password"}
                            name="confirmPassword"
                            placeholder="Confirm password"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300 transition duration-300"
                        />
                        {errors.confirmPassword && (
                            <span className="text-red-500 text-sm">{errors.confirmPassword}</span>
                        )}

                        {/* Submit */}
                        <button
                            type="submit"
                            className="rounded-md p-3 bg-orange-400 text-white hover:bg-orange-600 transition duration-600"
                        >
                            Register
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
