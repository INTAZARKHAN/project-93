export default function HomePage() {
  const pages = [
    { title: "Causes", desc: "Explore root causes of the global food crisis.", link: "/causes" },
    { title: "Impact", desc: "Understand its impact on people and nations.", link: "/impact" },
    { title: "Solutions", desc: "Possible strategies to fight hunger.", link: "/solutions" },
    { title: "Future", desc: "What does the future hold?", link: "/future" },
    { title: "Contact", desc: "Reach out for awareness campaigns.", link: "/contact" },
  ]

  return (
    <div>
      {/* Hero */}
      <section className="text-center py-16 bg-gradient-to-r from-red-800 to-red-500 text-white rounded-lg shadow-lg">
        <h1 className="text-5xl font-extrabold mb-4">Global Food Crisis</h1>
        <p className="text-lg max-w-3xl mx-auto">
          Millions of people worldwide face hunger and malnutrition. This project explores the 
          causes, impact, and solutions to one of humanity’s biggest challenges.
        </p>
      </section>

      {/* Links */}
      <section className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pages.map((p, i) => (
          <a
            key={i}
            href={p.link}
            className="p-6 bg-white border rounded shadow hover:border-red-600 hover:shadow-lg transition"
          >
            <h3 className="font-bold text-xl mb-2">{p.title}</h3>
            <p className="text-gray-600">{p.desc}</p>
          </a>
        ))}
      </section>
    </div>
  )
}
