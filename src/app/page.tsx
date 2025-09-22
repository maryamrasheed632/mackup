import { JSX } from "react";

export default function Page(): JSX.Element {
  return (
    <main className="flex flex-col items-center justify-center">
      {/* Navbar */}
      <nav className="w-full flex justify-center gap-6 p-4 bg-pink-600 text-white sticky top-0 z-10">
        <a href="#home" className="hover:text-yellow-300">Home</a>
        <a href="#about" className="hover:text-yellow-300">About</a>
        <a href="#contact" className="hover:text-yellow-300">Contact</a>
      </nav>

      {/* Home Section */}
      <section
        id="home"
        className="relative min-h-screen w-full flex flex-col items-center justify-center text-white"
        style={{
          backgroundImage: "url('https://picsum.photos/1200/800?random=50')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40" />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl font-bold mb-4">Glamour Makeup Studio</h1>
          <p className="max-w-2xl mx-auto text-lg">
            Transform your look with our professional makeup services for every occasion.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="min-h-screen flex flex-col items-center justify-center p-10 bg-pink-100"
      >
        <h2 className="text-3xl font-semibold mb-4">About Us</h2>
        <p className="mb-6 text-center max-w-xl">
          At Glamour Makeup Studio, we believe beauty is an art. With years of experience,
          our skilled artists specialize in bridal makeup, party glam, and creative looks
          tailored just for you.
        </p>
        <img
          src="https://picsum.photos/600/300?random=51"
          alt="About Makeup Studio"
          className="rounded-xl shadow-lg"
        />
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="min-h-screen flex flex-col items-center justify-center p-10"
      >
        <h2 className="text-3xl font-semibold mb-4">Contact Us</h2>
        <p className="mb-6 text-center">
          Book your appointment today and let us create the perfect look for you.
        </p>
        <img
          src="https://picsum.photos/500/250?random=52"
          alt="Contact Makeup Studio"
          className="rounded-xl shadow-lg mb-6"
        />

        <div className="text-center">
          <p>📍 Address: Glamour Studio, Beauty Street, City Center</p>
          <p>📞 Phone: +92 300 4567890</p>
          <p>📧 Email: info@glamourstudio.com</p>
        </div>
      </section>
    </main>
  );
}
