import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-sm shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <span className="text-2xl font-bold text-blue-600">Portfolio Builder</span>
            <div className="flex gap-4">
              <Link
                href="/auth/signin"
                className="text-gray-700 hover:text-gray-900 px-4 py-2 font-medium"
              >
                Sign In
              </Link>
              <Link
                href="/auth/signin"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Build Your Developer Portfolio
            <span className="block text-blue-600 mt-2">with Block-Style Editor</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Create stunning portfolio projects with our intuitive drag-and-drop block editor.
            Showcase your work, connect your GitHub repos, and share with the world.
          </p>
          <Link
            href="/auth/signin"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-medium text-lg shadow-lg hover:shadow-xl transition-all"
          >
            Start Building Now
          </Link>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="text-4xl mb-4">🎨</div>
            <h3 className="text-xl font-bold mb-3">Block-Style Editor</h3>
            <p className="text-gray-600">
              Drag and drop content blocks to create beautiful project pages. Add text, images,
              code snippets, and more.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="text-4xl mb-4">🔐</div>
            <h3 className="text-xl font-bold mb-3">Secure Authentication</h3>
            <p className="text-gray-600">
              Sign in with email or Google. Your data is secure and only accessible to you.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="text-4xl mb-4">🚀</div>
            <h3 className="text-xl font-bold mb-3">GitHub Integration</h3>
            <p className="text-gray-600">
              Link your GitHub repositories directly to your projects and showcase your code.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="text-4xl mb-4">📱</div>
            <h3 className="text-xl font-bold mb-3">Responsive Design</h3>
            <p className="text-gray-600">
              Your portfolio looks great on all devices - mobile, tablet, and desktop.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="text-4xl mb-4">🌐</div>
            <h3 className="text-xl font-bold mb-3">Easy Sharing</h3>
            <p className="text-gray-600">
              Share your portfolio with a simple link. Make it public or keep it private.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-bold mb-3">Fast & Modern</h3>
            <p className="text-gray-600">
              Built with Next.js 14 for blazing-fast performance and modern web standards.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-12 text-center text-white shadow-2xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Showcase Your Work?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join developers who are building amazing portfolios
          </p>
          <Link
            href="/auth/signin"
            className="inline-block bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-medium text-lg shadow-lg hover:shadow-xl transition-all"
          >
            Create Your Portfolio
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-gray-600">
            © 2024 Portfolio Builder. Built with Next.js, Prisma, and NextAuth.
          </p>
        </div>
      </footer>
    </div>
  )
}
