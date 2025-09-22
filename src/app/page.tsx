import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="bg-blue-600 text-white py-4 shadow-md">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Abdul Basit</h1>
          
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-8">
        <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-4">
          Welcome to Our Amazing Platform
        </h2>
        <p className="text-lg text-center text-gray-600 mb-8 max-w-2xl mx-auto">
          Discover a world of possibilities with our cutting-edge solutions. We provide top-notch services to help you achieve your goals with ease and efficiency.
        </p>

        {/* Image Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="relative h-64">
            <Image
              src="/ttt.png"
              alt="Scenic Landscape"
              fill
              className="object-cover rounded-lg shadow-md"
            />
          </div>
          <div className="relative h-64">
            <Image
              src="/uuu.png"
              alt="City Skyline"
              fill
              className="object-cover rounded-lg shadow-md"
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-4">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; {new Date().getFullYear()} My Website. All rights reserved.</p>
          <div className="mt-2 space-x-4">
            <Link href="/privacy" className="hover:underline">Privacy Policy</Link>
            <Link href="/terms" className="hover:underline">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}