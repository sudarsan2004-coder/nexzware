import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <h2>NEXZWARE</h2>
        <p>Your vision. Our technology. Limitless possibilities.</p>
      </div>
      <div>
        <b>Call / WhatsApp</b>
        <a href="tel:9791070214">97910 70214</a>
      </div>
      <div>
        <b>Address</b>
        <p>32/20, Railway Colony 3rd Street, Aminjikarai, Chennai 600 029.</p>
      </div>
      <Link className="footerBtn" to="/contact">Get Free Consultation</Link>
    </footer>
  );
}
