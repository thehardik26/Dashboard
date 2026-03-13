import React, { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import * as Yup from 'yup';

export default function Login() {
    const [apiError, setApiError] = useState("");
    const navigate = useNavigate();

    // Validation Schema
    const loginSchema = Yup.object().shape({
        username: Yup.string().required('Username required'),
        password: Yup.string().required('Password required'),
    });

    const LogoIcon = () => (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-gray-700"
        >
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
            <line x1="3" x2="21" y1="6" y2="6" />
            <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
    );

    return (
        <div className="min-h-screen flex items-center justify-center bg-blue-100 px-4">
            <div className="bg-white rounded-3xl shadow-xl w-full max-w-md overflow-hidden border border-gray-100">
                <div className="bg-linear-to-br from-gray-50 via-emerald-50 to-emerald-100 p-10">

                    {/* Logo Section */}
                    <div className="flex flex-col items-center mb-8">
                        <div className="flex items-center gap-2 mb-2">
                            <LogoIcon />
                            <h1 className="text-3xl font-serif tracking-tighter text-gray-800">SH</h1>
                        </div>
                        <p className="text-xs uppercase tracking-[0.3em] text-gray-500 font-semibold">Style Hub</p>
                    </div>

                    <h2 className="text-center text-xl font-bold text-gray-800 mb-6">Welcome Back</h2>

                    <Formik
                        initialValues={{ username: '', password: '' }}
                        validationSchema={loginSchema}
                        onSubmit={async (values, { setSubmitting }) => {
                            setApiError(""); // Clear previous errors
                            try {
                                const res = await axios.post(
                                    "https://dummyjson.com/auth/login",
                                    values
                                );

                                const token = res.data.accessToken;
                                if (token) {
                                    sessionStorage.setItem("token", token);
                                    navigate('/dashboard');
                                }
                            } catch (err) {
                                setApiError(err.response?.data?.message || "Login failed");
                            } finally {
                                setSubmitting(false);
                            }
                        }}
                    >
                        {({ isSubmitting }) => (
                            <Form className="space-y-6">
                                {/* Username Field */}
                                <div className="relative">
                                    <label className="text-xs font-bold text-gray-400 uppercase ml-1">Username</label>
                                    <Field
                                        name="username"
                                        type="text"
                                        className="w-full bg-transparent border-b-2 border-emerald-200 py-2 outline-none focus:border-emerald-500 transition-colors"
                                        placeholder="Enter username"
                                    />
                                    <ErrorMessage name="username" component="div" className="text-red-500 text-xs mt-1" />
                                </div>

                                {/* Password Field */}
                                <div className="relative">
                                    <label className="text-xs font-bold text-gray-400 uppercase ml-1">Password</label>
                                    <Field
                                        name="password"
                                        type="password"
                                        className="w-full bg-transparent border-b-2 border-emerald-200 py-2 outline-none focus:border-emerald-500 transition-colors"
                                        placeholder="Enter password"
                                    />
                                    <ErrorMessage name="password" component="div" className="text-red-500 text-xs mt-1" />
                                </div>

                                {/* API Error Message */}
                                {apiError && (
                                    <div className="text-red-600 text-sm text-center bg-red-50 py-2 rounded-lg">
                                        {apiError}
                                    </div>
                                )}

                                {/* Submit Button */}
                                <div className="pt-4 text-center">
                                    <Button
                                        type="submit"
                                        disabled={isSubmitting}
                                        style={{ backgroundColor: '#065f46' }} 
                                        className="w-full border-none py-3 rounded-xl transition-all font-semibold uppercase tracking-widest text-sm text-white shadow-lg shadow-emerald-900/20"
                                    >
                                        {isSubmitting ? "Signing in..." : "Sign In"}
                                    </Button>
                                </div>

                                {/* Register Link */}
                                <p className="text-center text-sm text-gray-500 mt-4">
                                    Don't have an account? 
                                    <span className="text-emerald-700 font-semibold cursor-pointer ml-1">Register</span>
                                </p>
                            </Form>
                        )}
                    </Formik>
                </div>
            </div>
        </div>
    );
}