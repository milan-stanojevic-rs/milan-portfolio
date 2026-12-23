function Footer() {
  return (
    <footer className="portfolio-footer">
      <div className="footer-shell">
        <div className="footer-identity">
          <p>Milan Stanojević</p>
          <p>Full-Stack &amp; AI Product Engineer</p>
        </div>
        <p className="footer-location">Belgrade, Serbia</p>
        <p className="footer-year">© {new Date().getFullYear()} Milan Stanojević</p>
      </div>
    </footer>
  )
}

export default Footer