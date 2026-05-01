import React from 'react';
import "animate.css";
import Image from 'next/image';
import Link from 'next/link';


const Hero = () => {
    return (
        <div className="hero bg-base-100 py-10">
				<div className="hero-content flex-col lg:flex-row-reverse">
					<Image
						src="https://plus.unsplash.com/premium_photo-1664297584153-1e4382c9eb59"
						alt="Hero-Image"
						width={300}
						height={200}
						className='max-w-sm rounded-lg shadow-2xl'
					/>
					<div>
						<h1 className="text-5xl font-bold animate__animated animate__fadeInDown">Find Your Perfect Qurbani Animal</h1>
						<p className="py-6">
							সহজেই আপনার কুরবানির পশু বুক করুন
						</p>
						<Link href={'/animals'} >
							<button className="btn bg-purple-500 text-white">See All Animal</button>
						</Link>
					</div>
				</div>
			</div>
    );
};

export default Hero;