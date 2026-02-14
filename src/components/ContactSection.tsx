import { useState } from "react";
import AnimateOnScroll from "./AnimateOnScroll";

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm({ name: "", email: "", message: "" });
    }, 3000);
  };

  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <AnimateOnScroll animation="animate-fade-in">
          <h2 className="text-3xl font-bold text-center mb-2">
            <span className="text-gold-gradient">Get In Touch</span>
          </h2>
          <p className="text-center text-muted-foreground mb-10">
            Have questions? We'd love to hear from you.
          </p>
        </AnimateOnScroll>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Info side */}
          <AnimateOnScroll animation="animate-fade-in-left" className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center shrink-0 text-primary">
                📧
              </div>
              <div>
                <h4 className="font-semibold text-foreground">Email Us</h4>
                <p className="text-sm text-muted-foreground">hello@avittam.com</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center shrink-0 text-primary">
                📞
              </div>
              <div>
                <h4 className="font-semibold text-foreground">Call Us</h4>
                <p className="text-sm text-muted-foreground">+91 98765 43210</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center shrink-0 text-primary">
                📍
              </div>
              <div>
                <h4 className="font-semibold text-foreground">Location</h4>
                <p className="text-sm text-muted-foreground">Kerala, India</p>
              </div>
            </div>
          </AnimateOnScroll>

          {/* Form side */}
          <AnimateOnScroll animation="animate-fade-in-right">
            {sent ? (
              <div className="flex items-center justify-center h-full animate-scale-in">
                <div className="text-center">
                  <div className="text-4xl mb-3">✉️</div>
                  <h3 className="text-xl font-bold text-primary">Message Sent!</h3>
                  <p className="text-sm text-muted-foreground mt-1">We'll get back to you soon.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  placeholder="Your Name"
                  className="w-full rounded-md border border-input bg-secondary px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                  placeholder="Email Address"
                  className="w-full rounded-md border border-input bg-secondary px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                  rows={4}
                  placeholder="Your Message"
                  className="w-full rounded-md border border-input bg-secondary px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                />
                <button
                  type="submit"
                  className="w-full px-4 py-2.5 rounded-md bg-gold-gradient text-primary-foreground text-sm font-bold hover:opacity-90 transition-opacity"
                >
                  Send Message
                </button>
              </form>
            )}
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
