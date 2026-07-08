import HighlightCard from './HighlightCard';

export default function HighlightSection({ id, title, count, subtitle, cards, category, gridClass }) {
  return (
    <section className="hl-cat" id={id}>
      <div className="hl-cat-head">
        <h2>{title}</h2>
        <span className="hl-cat-count">{count}</span>
      </div>
      <p className="hl-cat-sub">{subtitle}</p>
      <div className={`hl-grid${gridClass ? ` ${gridClass}` : ''}`}>
        {cards.map((card, i) => (
          <HighlightCard key={i} category={category} {...card} />
        ))}
      </div>
    </section>
  );
}
