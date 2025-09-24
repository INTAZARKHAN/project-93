export default function ContactPage() {
  return (
    <div>
      <h2 className="text-3xl font-bold text-red-900 mb-4">Contact Us</h2>
      <p className="mb-6">
        Join us in raising awareness and working together to solve the global food crisis. 
        Fill in the form below to get in touch.
      </p>
      <form className="space-y-4 max-w-lg">
        <input type="text" placeholder="Your Name" className="w-full p-3 border rounded" />
        <input type="email" placeholder="Your Email" className="w-full p-3 border rounded" />
        <textarea placeholder="Your Message" className="w-full p-3 border rounded h-32" />
        <button type="submit" className="bg-red-700 text-white px-6 py-2 rounded hover:bg-red-800">
          Send Message
        </button>
      </form>
    </div>
  )
}
