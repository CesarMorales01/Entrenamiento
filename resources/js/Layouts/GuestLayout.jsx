import { Link } from "@inertiajs/react";

export default function GuestLayout({ children }) {

    function goHome() {
        window.location.href = "/";
    }
    return (
        <div className="flex min-h-screen flex-col items-center pt-6 sm:justify-center sm:pt-0">
            <header className="fixed top-0 w-full z-50 backdrop-blur-sm shadow-xl border-b-4 border-yellow-500/50">
                <div style={{cursor: 'pointer'}} onClick={goHome} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                        {/* Logo usando el SVG del rayo */}
                        <svg
                            style={{ color: "yellow" }}
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                        </svg>
                        <span className="text-2xl font-extrabold tracking-tight text-white">
                            Be<span className="text-yellow-400">Fit</span>
                        </span>
                    </div>
                </div>
            </header>
            <div style={{marginTop: '4em'}} className="mt-6 w-full overflow-hidden bg-white px-6 py-4 shadow-md sm:max-w-md sm:rounded-lg pt-20">
                {children}
            </div>
        </div>
    );
}
