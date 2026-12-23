import { Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div className="flex min-h-screen">
      {/* Left side - Image */}
      <div className="relative hidden w-1/2 lg:block">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 to-primary-dark/90" />
        <img
          src="https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1200&q=80"
          alt="Highway"
          className="h-full w-full object-cover mix-blend-overlay opacity-60"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-12">
          <div className="mb-8 rounded-2xl bg-white/20 p-4 backdrop-blur-sm">
            <svg className="h-16 w-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
            </svg>
          </div>
          <h1 className="mb-4 text-4xl font-bold text-center">
            Highway Material
          </h1>
          <h1 className="mb-6 text-4xl font-bold text-center">
            Tracking System
          </h1>
          <p className="text-center text-lg text-white/80 max-w-md">
            Enterprise-grade logistics and supply chain management for infrastructure projects
          </p>
          <div className="mt-12 grid grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-3xl font-bold">140+</p>
              <p className="text-sm text-white/70">Active Tickets</p>
            </div>
            <div>
              <p className="text-3xl font-bold">42</p>
              <p className="text-sm text-white/70">Trucks</p>
            </div>
            <div>
              <p className="text-3xl font-bold">4</p>
              <p className="text-sm text-white/70">Projects</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="flex w-full items-center justify-center lg:w-1/2 bg-surface">
        <div className="w-full max-w-md px-8">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
