export default function Home() {
  return (
    <main className="font-sans text-gray-800">

      {/*  Navbar */}
      <header className="flex justify-between items-center px-8 py-4 shadow">
        <h1 className="text-xl font-bold">LOGO</h1>
        <nav className="space-x-6">
          <a href="#" className="hover:text-blue-500">Home</a>
          <a href="#" className="hover:text-blue-500">About</a>
          <a href="#" className="hover:text-blue-500">Services</a>
          <a href="#" className="hover:text-blue-500">Contact</a>
        </nav>
      </header>

      {/*  Hero Section */}
      <section className="text-center py-20 bg-gray-100">
        <h2 className="text-4xl font-bold mb-4">
          Welcome to Our Company
        </h2>
        <p className="mb-6 text-lg">
          We provide best services for your business
        </p>
        <div className="space-x-4">
          <button className="bg-blue-500 text-white px-6 py-2 rounded">
            Get Started
          </button>
          <button className="border px-6 py-2 rounded">
            Contact Us
          </button>
        </div>
      </section>

      {/*  About Section */}
      <section className="px-8 py-16 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h3 className="text-2xl font-bold mb-4">About Us</h3>
          <p>
            We are a professional company providing high-quality services
            to help your business grow.
          </p>
        </div>
        <img
          src="https://via.placeholder.com/400"
          alt="about"
          className="rounded"
        />
      </section>

      {/*  Services Section */}
      <section className="bg-gray-100 px-8 py-16 text-center">
        <h3 className="text-2xl font-bold mb-10">Our Services</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {["Web Design", "Development", "Marketing"].map((service, i) => (
            <div key={i} className="p-6 shadow rounded bg-white">
              <h4 className="font-semibold text-lg mb-2">{service}</h4>
              <p>High quality {service.toLowerCase()} solutions.</p>
            </div>
          ))}
        </div>
      </section>

      {/*  CTA */}
      <section className="text-center py-16">
        <h3 className="text-2xl font-bold mb-4">
          Ready to work with us?
        </h3>
        <button className="bg-blue-500 text-white px-6 py-2 rounded">
          Contact Now
        </button>
      </section>

      {/*  Contact */}
      <section className="px-8 py-16 bg-gray-100">
        <h3 className="text-2xl font-bold text-center mb-8">Contact Us</h3>
        <form className="max-w-xl mx-auto space-y-4">
          <input
            type="text"
            placeholder="Name"
            className="w-full border p-3 rounded"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full border p-3 rounded"
          />
          <textarea
            placeholder="Message"
            className="w-full border p-3 rounded"
          ></textarea>
          <button className="bg-blue-500 text-white px-6 py-2 rounded w-full">
            Submit
          </button>
        </form>
      </section>

      {/*  Footer */}
      <footer className="text-center py-6 border-t">
        <p>© 2026 Company Name</p>
      </footer>

    </main>
  );
}