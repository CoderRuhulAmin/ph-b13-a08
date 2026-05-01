import Link from 'next/link';
import React from 'react';
import { FcGoogle } from 'react-icons/fc';

export const metadata = {
    title: "QurbaniHat – User Register",
    description: "One of the Best QurbaniHat in Bangladesh",
};

const RegisterPage = () => {
    return (
        <main className='bg-base-200 min-h-screen flex items-center justify-center px-4'>
            <div className="grid md:grid-cols-2 bg-base-100 shadow-2xl rounded-2xl overflow-hidden max-w-5xl w-full">

                <div className="hidden md:flex flex-col justify-center items-center bg-primary text-white p-10">
                    <h1 className="text-4xl font-bold mb-4">Join QurbaniHat 🐄</h1>
                    <p className="text-center">Create your account and book your perfect Qurbani animal easily.</p>
                </div>

                <div className="p-8">

                    <h2 className="text-3xl font-bold text-center mb-6">Create Account</h2>

                    <form className="space-y-4">
                        <div>
                            <label className="label">Full Name</label>
                            <input type="text" placeholder="Enter your name" className="input input-bordered w-full" />
                        </div>

                        <div>
                            <label className="label">Email</label>
                            <input type="email" placeholder="Enter your email" className="input input-bordered w-full" />
                        </div>

                        <div>
                            <label className="label">Photo URL</label>
                            <input type="text" placeholder="Enter photo link" className="input input-bordered w-full" />
                        </div>

                        <div>
                            <label className="label">Password</label>
                            <input type="password" placeholder="Enter password" className="input input-bordered w-full" />
                        </div>

                        <button className="btn btn-primary w-full mt-2">Register</button>
                        <div className="divider">OR</div>
                        <button
                            // onClick={handleGoogleLogin}
                            className="btn w-full bg-white text-black border hover:bg-gray-100"
                        >
                            <FcGoogle className="text-xl" />Continue with Google
                        </button>

                        <p className="text-center mt-3">
                            Already have an account?{" "}
                            <Link href="/login" className="text-primary font-semibold">
                                Login
                            </Link>
                        </p>

                    </form>
                </div>
            </div>
        </main>
    );
};

export default RegisterPage;