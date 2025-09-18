import { useState } from "react";

export default function Login() {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="flex justify-center items-center min-h-screen min-w-screen bg-gray-100 w-full">
            <div className="w-[320px] md:w-md shadow-lg shadow-slate-200 rounded-xl p-6 flex flex-col bg-white">
                <div className="text-center text-2xl text-orange-400 font-sans p-2">
                    <h3>Log in / Sign in</h3>
                    <div className="border-b-2 rounded-2xl border-orange-500 mt-2"></div>
                </div>

                <form className="mt-4">
                    <div className="flex flex-col space-y-4">
                        <label className="text-gray-600 font-medium">Your email</label>
                        <input
                            type="text"
                            placeholder="Ex: abc@gmail.com"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300 transition duration-300"
                        />

                        <label className="text-gray-600 font-medium">Your Password</label>
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter password"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300 transition duration-300"
                        />

                        <button className="rounded-md p-3 bg-orange-400 text-white hover:bg-orange-600 transition duration-600">
                            Submit
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
