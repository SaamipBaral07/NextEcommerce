"use client";

export default function Subscribe() {
  const handleSubmit = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    localStorage.setItem("subscribedEmail", email);
    alert("Subscribed successfully!");
    e.target.reset();
  };

  return (
    <section className="container mx-auto py-24 px-4">
      <div className="bg-gray-100 rounded-2xl p-12 text-center relative overflow-hidden">
        
        {/* Decorative shape */}
        <div className="absolute right-0 top-0 w-32 h-32 bg-cyan-100 rounded-bl-full" />

        <h3 className="text-3xl font-semibold">
          Subscribe to get the first news
        </h3>

        <p className="text-gray-500 mt-3">
          Get updates about new products and exclusive offers.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <input
            name="email"
            type="email"
            required
            placeholder="Enter your email"
            className="px-5 py-3 rounded-full border w-full sm:w-80 outline-none"
          />
          <button className="bg-black text-white px-8 py-3 rounded-full">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
