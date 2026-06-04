import { motion } from "framer-motion";

export default function Contact() {
  return (
    <motion.main className="page" initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }}>
      <section className="contactPanel">
        <span className="pill">Let’s Build Your Next Big Solution</span>
        <h1>Contact Nexzware</h1>
        <p>Smart digital solutions for businesses of every size.</p>

        <div className="contactGrid">
          <div>
            <h2>Call / WhatsApp</h2>
            <a className="phone" href="tel:9791070214">97910 70214</a>
          </div>
          <div>
            <h2>Address</h2>
            <p>32/20, Railway Colony 3rd Street, Aminjikarai, Chennai 600 029.</p>
          </div>
          <div>
            <h2>Services</h2>
            <p>Software, Website, Mobile App, AI, Cloud, Cyber Security, Marketing and IT Support.</p>
          </div>
        </div>
      </section>
    </motion.main>
  );
}
