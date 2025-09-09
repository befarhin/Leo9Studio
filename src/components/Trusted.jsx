export default function Trusted() {
  const logos = [
    "/tata.png",
    "/sony.png",
    "/p&g.png",
    "/kpit.png",
    "/huggies.png",
    "/kimirica.png",
    "/Star_Television_logo.svg.png",
    "/indium.jfif",
    "/fab1.png",
    "/bmw.png",
    "/eton.jfif",
  ];

  return (
    <section className="w-full py-12 bg-transparent overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Heading */}
        <h2 className="text-xl md:text-2xl font-serif text-blue-300 mb-8">
          Trusted by leading companies
        </h2>

        {/* Scrolling logos */}
        <div className="relative flex overflow-hidden">
          <div className="flex space-x-10 animate-scroll">
            {/* Repeat twice for infinite effect */}
            {[...logos, ...logos].map((logo, i) => (
              <img
                key={i}
                src={logo}
                alt="Company Logo"
                className="h-8 w-auto opacity-80 hover:opacity-100 transition"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
