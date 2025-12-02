function NavRail() {
  return (
    <div className="hidden md:flex flex-col items-center justify-start pt-4 pb-6 w-16 bg-black/30">
      {/* Compass / navigation chevron icon */}
      <button
        type="button"
        className="mb-6 h-12 w-12 flex items-center justify-center rounded-full bg-gradient-to-b from-orange-400 to-orange-500 shadow-lg border border-orange-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-400"
        aria-label="Navigation"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          className="h-7 w-7 text-white"
          fill="currentColor"
        >
          <path d="M12 2c-.5 0-.9.3-1.1.7L7 13l10.3-3.9c.5-.2.8-.6.7-1.1L13.3 2.7C13.1 2.3 12.6 2 12 2z" />
        </svg>
      </button>

      {/* Home icon */}
      <button
        type="button"
        className="mb-4 h-9 w-9 flex items-center justify-center rounded-xl bg-white/90 shadow-sm text-gray-700 hover:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
        aria-label="Home"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="currentColor"
        >
          <path d="M12 3 3 10h2v9h5v-6h4v6h5v-9h2L12 3z" />
        </svg>
      </button>

      {/* Grid / layers icon */}
      <button
        type="button"
        className="h-9 w-9 flex items-center justify-center rounded-xl bg-white/90 shadow-sm text-gray-700 hover:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
        aria-label="AOI tools"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="currentColor"
        >
          <path d="M4 4h7v7H4V4zm9 0h7v7h-7V4zM4 13h7v7H4v-7zm9 0h7v7h-7v-7z" />
        </svg>
      </button>
    </div>
  );
}

export default NavRail;


