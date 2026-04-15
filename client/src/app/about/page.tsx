'use client';

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold mb-6 text-center">About Us</h1>

      <p className="text-lg mb-4">
        Welcome to <span className="font-semibold">OurStore</span> — your one-stop destination for quality products and seamless shopping experience. We are passionate about bringing you the best of fashion, electronics, and everyday essentials at unbeatable prices.
      </p>

      <p className="text-lg mb-4">
        Our journey began with a simple mission: to make online shopping more personal, reliable, and enjoyable. Built with modern technologies like React, Next.js, and Tailwind CSS, our platform ensures fast performance, user-friendly design, and mobile responsiveness.
      </p>

      <p className="text-lg mb-4">
        Whether you're a returning customer or browsing for the first time, we're here to serve you with secure payments, fast delivery, and friendly support.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">What Makes Us Different?</h2>
      <ul className="list-disc pl-6 space-y-2 text-base">
        <li>Modern UI with a fast and smooth experience</li>
        <li>Curated product collections from trusted vendors</li>
        <li>Easy checkout and secure payment gateways (Stripe, Razorpay, etc.)</li>
        <li>Responsive design for mobile, tablet, and desktop</li>
        <li>Customer-first support and transparent policies</li>
      </ul>

      <div className="mt-10 text-center">
        <p className="text-lg">Thank you for choosing <span className="font-semibold">OurStore</span>. We’re glad you’re here.</p>
      </div>
    </div>
  );
}
