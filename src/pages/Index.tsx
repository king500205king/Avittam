import { useState } from "react";
import Navbar from "@/components/Navbar";
import ProgramCard from "@/components/ProgramCard";
import MentorCard from "@/components/MentorCard";
import BookingModal from "@/components/BookingModal";
import AuthModal from "@/components/AuthModal";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import { programs } from "@/data/programs";
import { mentors } from "@/data/mentors";

const Index = () => {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingSession, setBookingSession] = useState("");
  const [authOpen, setAuthOpen] = useState(false);

  const openBooking = (session: string) => {
    setBookingSession(session);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar onLoginClick={() => setAuthOpen(true)} />

      {/* Hero Section */}
      <section id="home" className="relative flex items-center justify-center min-h-screen pt-16 overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_hsl(43_80%_55%_/_0.08)_0%,_transparent_70%)]" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />

        <div className="relative z-10 container mx-auto px-4 text-center max-w-3xl">
          <div className="animate-fade-in">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight">
              <span className="text-gold-gradient">Grow Your Skills.</span>
              <br />
              <span className="text-foreground">Build Your Future.</span>
            </h1>
          </div>
          <p className="mt-5 text-lg text-muted-foreground max-w-xl mx-auto animate-fade-in" style={{ animationDelay: "200ms" }}>
            Mentorship from top IITians &amp; AIIMS achievers. Personalized guidance to help you crack JEE, NEET &amp; more.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: "400ms" }}>
            <button
              onClick={() => openBooking("Free Demo Session")}
              className="px-8 py-3 rounded-lg bg-gold-gradient text-primary-foreground font-bold text-base hover:opacity-90 transition-all shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 active:scale-95"
            >
              Book Free Demo
            </button>
            <a
              href="#programs"
              className="px-8 py-3 rounded-lg border border-primary text-primary font-bold text-base hover:bg-primary hover:text-primary-foreground transition-all active:scale-95"
            >
              Explore Programs
            </a>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-6 max-w-md mx-auto animate-fade-in" style={{ animationDelay: "600ms" }}>
            {[
              { num: "500+", label: "Students" },
              { num: "50+", label: "Mentors" },
              { num: "95%", label: "Success Rate" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-2xl font-bold text-primary">{s.num}</div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-20">
        <div className="container mx-auto px-4">
          <AnimateOnScroll animation="animate-fade-in">
            <h2 className="text-3xl font-bold text-center mb-2">
              <span className="text-gold-gradient">Our Programs</span>
            </h2>
            <p className="text-center text-muted-foreground mb-10">Choose the path that fits your goal</p>
          </AnimateOnScroll>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {programs.map((p, i) => (
              <AnimateOnScroll key={p.id} animation="animate-slide-up" delay={i * 100}>
                <ProgramCard program={p} onBook={openBooking} />
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Mentors Section */}
      <section id="mentors" className="py-20 bg-card/20">
        <div className="container mx-auto px-4">
          <AnimateOnScroll animation="animate-fade-in">
            <h2 className="text-3xl font-bold text-center mb-2">
              <span className="text-gold-gradient">Meet Your Mentors</span>
            </h2>
            <p className="text-center text-muted-foreground mb-10">Learn from those who've been there</p>
          </AnimateOnScroll>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {mentors.map((m, i) => (
              <AnimateOnScroll key={m.id} animation="animate-scale-in" delay={i * 120}>
                <MentorCard mentor={m} onBook={openBooking} />
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <ContactSection />

      <Footer />

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} sessionName={bookingSession} />
      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </div>
  );
};

export default Index;
