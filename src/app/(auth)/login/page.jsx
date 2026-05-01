import Link from 'next/link';
import React from 'react';
import { FaGoogle } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';

export const metadata = {
    title: "QurbaniHat – Login",
    description: "One of the Best QurbaniHat in Bangladesh",
};

const LoginPage = () => {
    return (
        <main className="bg-base-200 min-h-screen flex items-center justify-center px-4">
            <div className="w-full max-w-md bg-base-100 shadow-2xl rounded-2xl p-8 space-y-5">

                <h2 className="text-3xl font-bold text-center">Welcome Back</h2>
                <p className="text-center text-gray-500 text-sm">Login to your account</p>

                <input type="email" placeholder="Email" className="input input-bordered w-full" />
                <input type="password" placeholder="Password" className="input input-bordered w-full" />

                <button className="btn btn-primary w-full">Login</button>
                <div className="divider">OR</div>
                <button
                    // onClick={handleGoogleLogin}
                    className="btn w-full bg-white text-black border hover:bg-gray-100"
                >
                    <FcGoogle className="text-xl" />Continue with Google
                </button>

                <p className="text-center mt-3">
                    Don’t have an account?{" "}
                    <Link href="/register" className="text-primary font-semibold">
                        Register
                    </Link>
                </p>
            </div>
        </main>
    );
};

export default LoginPage;