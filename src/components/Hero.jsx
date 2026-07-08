import { Link } from 'react-router-dom';
import { asset } from '../utils/assets';

export default function Hero() {
  return (
    <header className="hl-hero">
      <img className="bg" src={asset('images/highlights/cover-banner.jpg')} alt="" />
      <div className="wrap">
        <div className="breadcrumb">
          <Link to="/#home">rises.AI</Link> &nbsp;/&nbsp; Highlights
        </div>
        <span className="eyebrow">In the news &middot; On global platforms &middot; Recognised by institutions</span>
        <h1>Highlights from the rises.AI journey</h1>
        <p>From NITI Aayog and ICMR to TiE Global, the Stop TB Partnership in Geneva, and the India AI Impact Summit — a running record of the recognition, collaborations and platforms that have shaped rises.AI since 2017.</p>
      </div>
    </header>
  );
}
