import React from 'react'
import Vec from '../assets/vec.png'
import Tra from '../assets/tra.png'
import App from '../assets/app.png'
export default function Project() {
    const projects = [
        {
            title: "Report Riser App",
            description: "A mobile application for raising and tracking queries on societal problems. Built using Kotlin for the Android platform as a 3rd semester project.",
            image: [App],
            link: "https://github.com/kavi01-3/report-riser",
        },
        {
            title: "Intelligent Traffic Flow Optimization",
            description: "Developed a system using Machine Learning algorithms and IoT sensor nodes to dynamically optimize traffic signal timings and reduce congestion.",
            image: [Tra],
            link: "https://github.com/kavi01-3/smart_traffic_v3",
        },
        {
            title: "Smart Vehicle Service Management",
            description: "A vehicle service booking website enabling customers to schedule maintenance, track service status, and manage their vehicle service history online.",
            image: [Vec],
            link: "https://autocare-pro-zeta.vercel.app/",
        },
    ];
    return (
        <section className="bg-[#F8FAFC] py-24 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <p className="text-blue-600 font-semibold uppercase tracking-widest">
                        My Projects
                    </p>
                    <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-3">
                        Featured Projects
                    </h2>
                    <p className="text-slate-500 mt-5 max-w-2xl mx-auto leading-7">
                        Here are some of the projects I've developed during my
                        academic journey and internship, focusing on creating
                        practical and user-friendly solutions.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-3xl shadow-lg overflow-hidden border border-slate-200 hover:-translate-y-3 hover:shadow-2xl transition-all duration-300"
                        >
                            <div className="h-56 bg-slate-100 flex items-center justify-center">
                                {project.image ? (
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <span className="text-6xl">💻</span>
                                )}
                            </div>
                            <div className="p-7">
                                <h3 className="text-2xl font-bold text-slate-900 mb-4">
                                    {project.title}
                                </h3>
                                <p className="text-slate-600 leading-7">
                                    {project.description}
                                </p>
                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer">
                                    <button className="mt-8 px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition duration-300">
                                        View Project →
                                    </button></a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}