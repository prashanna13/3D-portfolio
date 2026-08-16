export default function Footer() {
  return (
    <footer>
      <div className="wrap footer-inner">
        <div>
          <div className="footer-brand">Prashanna Maharjan</div>
          <div className="footer-role">Frontend Developer / Photographer</div>
        </div>
        <div className="footer-social">
          <a href="https://github.com/prashanna13" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/prashanna-maharjan-32443b342" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://www.instagram.com/_prashanna.maharjan/" target="_blank" rel="noreferrer">Instagram</a>
        </div>
        <div className="footer-copy">© {new Date().getFullYear()} — All rights reserved.</div>
      </div>
      <div className="wrap" style={{ marginTop: 16 }}>
        <div className="footer-copy" style={{ opacity: 0.6 }}>
          3D camera model: "Antique wet plate camera on tripod" by Lorenzo Drago, via Sketchfab (CC — Sketchfab Standard).
        </div>
        <div className="footer-copy" style={{ opacity: 0.6, marginTop: 6 }}>
          3D workstation model: "Programmer desktop 3d PC" by abdullahdlpr, via Sketchfab (CC — Sketchfab Standard).
        </div>
      </div>
    </footer>
  );
}
