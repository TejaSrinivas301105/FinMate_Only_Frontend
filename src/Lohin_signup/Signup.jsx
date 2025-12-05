import React from 'react';

const SignUp = () => {
    return (
        <div className="min-h-screen flex items-center justify-center gradient-bg">
        <div className="w-full max-w-md p-8 glassmorphism rounded-3xl shadow-2xl">
            <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white">Fintech</h1>
            <p className="text-gray-200 mt-2 text-base">
                Create your account to start your financial journey
            </p>
            </div>
            <div className="space-y-6">
            <div>
                <label htmlFor="username" className="block text-xs font-medium text-gray-100">Username</label>
                <input
                type="text"
                id="username"
                className="mt-1 w-full px-4 py-3 bg-gray-900/30 border border-gray-500 rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition duration-300"
                placeholder="Choose a username"
                />
            </div>
            <div>
                <label htmlFor="email" className="block text-xs font-medium text-gray-100">Email</label>
                <input
                type="email"
                id="email"
                className="mt-1 w-full px-4 py-3 bg-gray-900/30 border border-gray-500 rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition duration-300"
                placeholder="Enter your email"
                />
            </div>
            <div>
                <label htmlFor="password" className="block text-xs font-medium text-gray-100">Password</label>
                <input
                type="password"
                id="password"
                className="mt-1 w-full px-4 py-3 bg-gray-900/30 border border-gray-500 rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition duration-300"
                placeholder="Create a password"
                />
            </div>
            <button
                className="w-full py-3 bg-blue-700 text-white font-semibold text-sm rounded-xl hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-transparent transition duration-300"
            >
                Sign Up
            </button>
            </div>
        </div>
        </div>
    );
};

export default SignUp;
