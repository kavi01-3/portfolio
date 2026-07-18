import React from 'react'
import Reactlogo from '../assets/Reactjs-removebg-preview.png'
import JS from '../assets/js.png'
import Tailwind from '../assets/tailwindcss.png'
import Mongo from '../assets/mongodb.png'
import Figma from '../assets/figma.png'
export default function Skills() {
    const skills = [
        {
            image: [Reactlogo],
            title: "React.js",
        },
        {
            image: [JS],
            title: "JavaScript",
        },
        {
            image: [Tailwind],
            title: "Tailwind CSS",
        },
        {
            image: [Mongo],
            title: "MongoDB",
        },
        {
            image: [Figma],
            title: "Figma",
        },
    ];
    return (
        <section className="bg-slate-900 py-24 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <p className="text-blue-500 font-semibold uppercase tracking-widest">
                        My Skills
                    </p>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
                        Technologies I Work With
                    </h2>
                    <p className="text-slate-400 mt-5 max-w-2xl mx-auto leading-7">
                        I enjoy building modern web applications using the latest
                        frontend technologies while continuously learning new tools
                        and frameworks.
                    </p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
                    {skills.map((skill, index) => (
                        <div
                            key={index}
                            className="bg-slate-800 rounded-3xl p-8 flex flex-col items-center justify-center shadow-lg border border-slate-700 hover:border-blue-500 hover:-translate-y-2 hover:shadow-blue-500/20 transition-all duration-300"
                        >
                            <div className="w-20 h-20 rounded-full bg-slate-700 flex items-center justify-center mb-6">
                                {skill.image ? (
                                    <img
                                        src={skill.image}
                                        alt={skill.title}
                                        className="w-12 h-12 object-contain"
                                    />
                                ) : (
                                    <span className="text-3xl">💻</span>
                                )}
                            </div>
                            <h3 className="text-lg font-semibold text-white text-center">
                                {skill.title}
                            </h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}