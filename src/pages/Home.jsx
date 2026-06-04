import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { services, whyChoose } from "../data/services.js";
import Hero3D from "../components/Hero3D.jsx";
import SectionTitle from "../components/SectionTitle.jsx";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <motion.div className="heroCopy" initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }}>
          <div className="pill">We Code Solutions. You Grow Business.</div>
          <h1>Smart Solutions For <span>Real Growth</span></h1>
          <p>
            From software development to cloud, cyber security, AI automation,
            digital marketing and IT support — Nexzware builds modern digital solutions.
          </p>
          <div className="heroActions">
            <Link to="/contact" className="primaryBtn">Get Free Consultation</Link>
            <a href="#services" className="ghostBtn">View Services</a>
          </div>
          <div className="trustBar">
            <span>AWS</span><span>Microsoft</span><span>Google Cloud</span><span>Zoho</span><span>TATA</span>
          </div>
        </motion.div>
        <Hero3D />
      </section>

      <section className="section" id="services">
        <SectionTitle eyebrow="What We Do" title="End-to-end IT solutions for every business need" />
        <div className="serviceGrid">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                className="serviceCard glass"
                key={service.slug}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
              >
                <div className={`serviceIcon ${service.gradient}`}><Icon size={30} /></div>
                <h3>{service.title}</h3>
                <p>{service.short}</p>
                <Link to={`/services/${service.slug}`}>View Details →</Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="section">
        <SectionTitle eyebrow="Why Choose Nexzware?" title="Smart Solutions. Stronger Businesses." />
        <div className="whyGrid">
          {whyChoose.map((item) => <div className="whyCard" key={item}>⭐ {item}</div>)}
        </div>
      </section>

      <section className="cta">
        <h2>Need a service or know someone who does?</h2>
        <p>Let’s connect and create something amazing together.</p>
        <Link to="/contact" className="primaryBtn">Call / WhatsApp 97910 70214</Link>
      </section>
    </main>
  );
}
