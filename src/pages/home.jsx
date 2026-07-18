import React from 'react'
import { Link } from 'react-router-dom'
import Img from '../assets/ChatGPT_Image_Jul_18__2026__06_15_22_PM-removebg-preview.png'

export default function Home() {
    return (
        <section className="min-h-screen bg-[#F8FAFC] pt-32 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-16">
                    <div className="flex-1 text-center lg:text-left">
                        <p className="text-blue-600 font-semibold mb-3 tracking-wide">
                            Welcome to my Portfolio
                        </p>
                        <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight">
                            Hello I'm
                            <br />
                            <span className="text-blue-600">
                                Kaviyarasu
                            </span>
                        </h1>
                        <h2 className="text-2xl font-semibold text-slate-700 mt-4">
                            Frontend Developer
                        </h2>
                        <p className="text-slate-500 mt-6 leading-8 max-w-lg">
                            Building modern, responsive, and user-friendly web
                            applications using React.js, Next.js, and Tailwind CSS.
                            Passionate about creating beautiful UI with smooth user
                            experiences.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 mt-10 justify-center lg:justify-start">
                            <Link to='/Project'><button className="px-8 py-4 rounded-xl bg-blue-600 text-white font-semibold shadow-lg hover:bg-blue-700 transition duration-300 hover:-translate-y-1">
                                View Projects
                            </button></Link>
                            <a
                                href="mailto:kaviyarasuselvaraj01@gmail.com"
                                className="flex items-center gap-1 hover:text-blue-400 transition"
                            ><button className="px-8 py-4 rounded-xl border-2 border-slate-300 text-slate-700 font-semibold hover:border-blue-600 hover:text-blue-600 transition duration-300 hover:-translate-y-1">
                                    Contact Me
                                </button></a>
                        </div>
                    </div>
                    <div className="flex-1 flex justify-center">
                        <div className="relative">
                            <div className="absolute inset-0 w-80 h-80 bg-blue-100 rounded-full blur-3xl opacity-60"></div>
                            <img
                                src={Img}
                                alt="Kaviyarasu"
                                className="relative w-[320px] md:w-[420px] drop-shadow-2xl hover:scale-105 transition duration-500"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}