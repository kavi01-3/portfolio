import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
export default function Nav() {
    const [menuOpen, setMenuOpen] = useState(false);
    return (
        <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
            <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
                <h2 className="text-2xl font-bold text-slate-900">
                    Portfolio
                </h2>
                <div className="hidden md:flex items-center gap-8">
                    <Link to="/" className="hover:text-blue-600 transition">
                        Home
                    </Link>
                    <Link to="/About" className="hover:text-blue-600 transition">
                        About
                    </Link>
                    <Link to="/Project" className="hover:text-blue-600 transition">
                        Projects
                    </Link>
                    <Link to="/Skills" className="hover:text-blue-600 transition">
                        Skills
                    </Link>
                </div>
                <button
                    className="md:hidden"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    {menuOpen ? (
                        <X size={28} />
                    ) : (
                        <Menu size={28} />
                    )}
                </button>
            </div>
            {menuOpen && (
                <div className="md:hidden bg-white border-t">
                    <Link
                        to="/"
                        className="block px-6 py-4 hover:bg-slate-100"
                        onClick={() => setMenuOpen(false)}
                    >
                        Home
                    </Link>
                    <Link
                        to="/About"
                        className="block px-6 py-4 hover:bg-slate-100"
                        onClick={() => setMenuOpen(false)}
                    >
                        About
                    </Link>
                    <Link
                        to="/Project"
                        className="block px-6 py-4 hover:bg-slate-100"
                        onClick={() => setMenuOpen(false)}
                    >
                        Projects
                    </Link>
                    <Link
                        to="/Skills"
                        className="block px-6 py-4 hover:bg-slate-100"
                        onClick={() => setMenuOpen(false)}
                    >
                        Skills
                    </Link>
                </div>
            )}
        </nav>
    );
}