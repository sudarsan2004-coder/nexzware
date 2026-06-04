import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { services, whyChoose } from "../data/services.js";

export default function ServicePage() {
  const { slug } = useParams();
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return <main className="page"><h1>Service not found</h1></main>;
  }

  const Icon = service.icon;

  return (
    <motion.main className="page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <section className={`serviceHero ${service.gradient}`}>
        <div>
          <span className="pill">{service.tagline}</span>
          <h1>{service.title}</h1>
          <p>{service.short}</p>
          <Link className="primaryBtn" to="/contact">Start Project</Link>
        </div>
        <motion.div className="serviceHeroIcon" animate={{ rotateY: 360 }} transition={{ repeat: Infinity, duration: 7, ease: "linear" }}>
          <Icon size={120} />
        </motion.div>
      </section>

      <section className="contentPanel">
        <h2>Our {service.title} Services</h2>
        <div className="pointGrid">
          {service.points.map((point) => <div className="pointCard" key={point}>✅ {point}</div>)}
        </div>
      </section>

      <section className="contentPanel">
        <h2>Technologies & Tools We Use</h2>
        <div className="techGrid">
          {service.tech.map((tech) => <span key={tech}>{tech}</span>)}
        </div>
      </section>

      <section className="contentPanel twoCol">
        <div>
          <h2>Ideal For</h2>
          <div className="miniList">
            {service.ideal.map((item) => <p key={item}>● {item}</p>)}
          </div>
        </div>
        <div>
          <h2>Why Choose Nexzware?</h2>
          <div className="miniList">
            {whyChoose.slice(0, 6).map((item) => <p key={item}>● {item}</p>)}
          </div>
        </div>
      </section>
    </motion.main>
  );
}
