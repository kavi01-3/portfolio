import React from "react";
import { FaGithub } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { CiLocationOn } from "react-icons/ci";
export default function Footer() {
    return (
        <footer className="bg-slate-950 text-slate-300 py-10 px-6">
            <div className="max-w-7xl mx-auto text-center">
                <h2 className="text-3xl font-bold text-white">
                    Kaviyarasu
                </h2>
                <p className="mt-2 text-slate-400">
                    Frontend Developer | React.js Enthusiast
                </p>
                <div className="mt-8 flex flex-col items-center gap-4">
                    <a
                        href="mailto:kaviyarasuselvaraj01@gmail.com"
                        className="flex items-center gap-1 hover:text-blue-400 transition"
                    >
                        <MdEmail className="text-xl text-blue-500" />
                        <span>kaviyarasuselvaraj01@gmail.com</span>
                    </a>
                    <div className="flex items-center gap-1">
                        <CiLocationOn className="text-xl text-blue-500" />
                        <span>Dharapuram, Tamil Nadu, India</span>
                    </div>
                    <a
                        href="https://github.com/kavi01-3"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 hover:text-blue-400 transition"
                    >
                        <FaGithub className="text-xl text-blue-500" />
                        <span>github.com/kavi01-3</span>
                    </a>
                </div>
                <div className="border-t border-slate-800 mt-8 pt-6">
                    <p className="text-sm text-slate-500">
                        © {new Date().getFullYear()} Kaviyarasu. All Rights Reserved.
                    </p>
                </div>

            </div>
        </footer>
    );
}