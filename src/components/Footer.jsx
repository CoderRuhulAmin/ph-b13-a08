import Link from 'next/link';
import React from 'react';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-200 mt-10">
            <div className="container mx-auto px-4 py-10 grid md:grid-cols-3 gap-8">

                {/* About */}
                <div>
                    <h2 className="text-xl font-semibold mb-3">About</h2>
                    <p className="text-sm text-gray-400">
                        QurbaniHat is a livestock booking platform where you can easily
                        browse and book animals for Qurbani in a simple way.
                    </p>
                </div>

                {/* Contact */}
                <div>
                    <h2 className="text-xl font-semibold mb-3">Contact</h2>
                    <ul className="text-sm text-gray-400 space-y-2">
                        <li>Email: support@qurbanihat.com</li>
                        <li>Phone: +880 1610707071</li>
                        <li>Location: Dhaka, Bangladesh</li>
                    </ul>
                </div>

                {/* Social Links */}
                <div>
                    <h2 className="text-xl font-semibold mb-3">Social Links</h2>

                    <div className="flex gap-4">
                        <Link href="https://facebook.com" target="_blank">
                            <span className="p-2 bg-gray-800 rounded-full hover:bg-blue-600 transition inline-flex">
                                <FaFacebookF />
                            </span>
                        </Link>

                        <Link href="https://twitter.com" target="_blank">
                            <span className="p-2 bg-gray-800 rounded-full hover:bg-sky-500 transition inline-flex">
                                <FaTwitter />
                            </span>
                        </Link>

                        <Link href="https://instagram.com" target="_blank">
                            <span className="p-2 bg-gray-800 rounded-full hover:bg-pink-600 transition inline-flex">
                                <FaInstagram />
                            </span>
                        </Link>

                        <Link href="https://linkedin.com" target="_blank">
                            <span className="p-2 bg-gray-800 rounded-full hover:bg-blue-700 transition inline-flex">
                                <FaLinkedinIn />
                            </span>
                        </Link>
                    </div>
                </div>

            </div>

            <div className="border-t border-gray-800 text-center py-4 text-sm text-gray-500">
                © {new Date().getFullYear()} QurbaniHat. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;