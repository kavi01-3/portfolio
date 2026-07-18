import React from 'react'
import Resume from "../assets/Kaviyarasu_Resume_260620_103629.pdf"
import Img from '../assets/st-me-removebg-preview.png'

export default function About() {
    return (
        <section className="bg-white pt-24 pb-60 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col lg:flex-row items-center justify-center gap-16">
                    <div className="flex justify-center flex-1">
                        <div className="relative">
                            <div className="absolute -z-10 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-70"></div>
                            <img
                                src={Img}
                                alt="Kaviyarasu"
                                className="w-72 md:w-80 drop-shadow-2xl hover:scale-105 transition duration-500"
                            />
                        </div>
                    </div>
                    <div className="flex-1">
                        <div className="bg-[#F8FAFC] border border-slate-200 rounded-3xl shadow-lg p-10">

                            <span className="text-blue-600 font-semibold uppercase tracking-wider">
                                About Me
                            </span>

                            <h2 className="text-4xl font-bold text-slate-900 mt-3">
                                Passionate Frontend Developer
                            </h2>

                            <p className="text-slate-600 leading-8 mt-6">
                                I'm a passionate frontend developer who enjoys building
                                modern, responsive, and interactive web applications using
                                React.js and the latest frontend technologies.
                            </p>

                            <p className="text-slate-600 leading-8 mt-4">
                                I focus on creating clean, scalable, and user-friendly
                                interfaces that provide an excellent user experience.
                                As a recent M.Sc. Computer Science graduate, I'm always
                                eager to learn new technologies and improve my skills.
                            </p>

                            <div className="grid grid-cols-2 gap-5 mt-10">

                                <div className="bg-white rounded-2xl p-5 shadow-md">
                                    <h3 className="text-3xl font-bold text-blue-600">
                                        3+
                                    </h3>
                                    <p className="text-slate-500 mt-2">
                                        Projects Completed
                                    </p>
                                </div>

                                <div className="bg-white rounded-2xl p-5 shadow-md">
                                    <h3 className="text-3xl font-bold text-blue-600">
                                        2
                                    </h3>
                                    <p className="text-slate-500 mt-2">
                                        Months Learning
                                    </p>
                                </div>

                            </div>

                            <a href={Resume} download>
                                <button className="mt-10 px-8 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition duration-300 shadow-lg">
                                    Download Resume
                                </button>
                            </a>

                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}