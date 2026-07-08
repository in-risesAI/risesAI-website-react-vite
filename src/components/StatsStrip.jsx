const stats = [
  { num: '75+', lbl: 'Research papers' },
  { num: '19', lbl: 'WHO-indexed papers' },
  { num: 'Top\u00a010', lbl: 'Startup India AI, of 1,000+' },
  { num: '45', lbl: "Startups in AIM's AI-Preneurs book" },
  { num: '25+', lbl: 'Conferences, panels & keynotes' },
];

export default function StatsStrip() {
  return (
    <div className="hl-stats">
      <div className="wrap">
        <div className="row">
          {stats.map(s => (
            <div className="hl-stat" key={s.lbl}>
              <div className="num">{s.num}</div>
              <div className="lbl">{s.lbl}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
