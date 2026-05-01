import React from 'react';

export const metadata = {
	title: "QurbaniHat – User Register",
    description: "One of the Best QurbaniHat in Bangladesh",
};

const RegisterPage = () => {
    return (
        <main className='bg-base-200'>
            <section className="py-12">
                <div className="container mx-auto bg-base-100">
                    <div className="grid grid-cols-12 gap-4">
                        <div className="col-span-12 shadow-sm">
                            <div className="bg-red-200 px-4 py-2 font-medium">
                                <div className="flex justify-center items-center min-h-50">
                                    <h2 className='text-2xl font-bold'>User Register page</h2>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default RegisterPage;