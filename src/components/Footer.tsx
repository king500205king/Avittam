const Footer = () => (
  <footer id="contact" className="border-t border-border bg-card/30 py-10">
    <div className="container mx-auto px-4 text-center space-y-3">
      <p className="text-gold-gradient text-lg font-bold">AVITTAM — The Beginning</p>
      <p className="text-sm text-muted-foreground">Empowering students to crack their dream entrance exams with world-class mentorship.</p>
      <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Avittam. All rights reserved.</p>
    </div>
  </footer>
);

export default Footer;
