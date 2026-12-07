import Drip from './Drip';
import DeveloperIntro, { DeveloperCredit } from './developer-intro';

export default function Footer() {
  return (
    <footer className="footer">
      <Drip color="#120327" />
      <div className="container footer-inner">
        <div>
          <span className="script gold-text footer-logo">Cadbury</span>
          <p>Kuch meetha ho jaaye.</p>
        </div>
        <nav>
          <a href="#variants">Variants</a>
          <a href="#experience">Experience</a>
          <a href="#collection">Collection</a>
          <a href="#story">Story</a>
        </nav>
      </div>
      <div className="container footer-bottom">
        <p className="disclaimer">Fan-made concept site for demonstration only. Cadbury and Dairy Milk are trademarks of their respective owners.</p>
        <DeveloperCredit prefix="© 2026 · " />
      </div>
      <DeveloperIntro />
    </footer>
  );
}
