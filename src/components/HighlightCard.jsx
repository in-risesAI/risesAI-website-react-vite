import { asset } from '../utils/assets';

export default function HighlightCard({ category, img, alt, title, description, year, sourceUrl, sourceLabel }) {
  const src = asset(img);
  return (
    <div className={`hlcard ${category}`}>
      <div className="shotwrap" style={{ backgroundImage: `url('${src}')` }}>
        <img className="shot" src={src} alt={alt} />
      </div>
      <div className="body">
        <h4>{title}</h4>
        <p>{description}</p>
        <div className="meta">
          <span className="yr">{year}</span>
          {sourceUrl
            ? <a className="src" href={sourceUrl} target="_blank" rel="noopener">{sourceLabel || 'View →'}</a>
            : <span />}
        </div>
      </div>
    </div>
  );
}
