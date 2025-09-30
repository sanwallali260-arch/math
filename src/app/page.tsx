// app/page.tsx

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center flex-grow text-center p-8">
        <h1 className="text-4xl font-bold text-emerald-700 mb-4">
          Welcome to My Site
        </h1>
        <p className="text-gray-600 mb-6 max-w-xl">
          A simple homepage with a clean structure and a footer.
        </p>
        <img
          src="lali1"
          alt="Sample"
          className="rounded-xl shadow-lg max-w-md w-full"
        />
      </section>

      {/* Footer Section */}
      <footer className="bg-white border-t py-4 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} My Website. All rights reserved.
      </footer>
    </main>
  );
}
