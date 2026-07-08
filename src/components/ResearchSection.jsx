import HighlightCard from './HighlightCard';

const card = {
  img: '/images/highlights/75-research-papers-who.jpg',
  alt: '75 plus research papers on AI ML for COVID-19 and pulmonary conditions',
  title: 'AI/ML/DL Research for Pulmonary & COVID-19 Conditions',
  description: 'Topics span pathology detection on chest X-rays, COVID-19 forecasting and death-rate modelling, hospital bed-utilisation prediction, high-risk patient screening from blood exams, and comorbidity impact analysis — among 19 papers indexed by WHO.',
  year: '2020–2022',
};

export default function ResearchSection() {
  return (
    <section className="hl-cat" id="research">
      <div className="hl-cat-head">
        <h2>Research &amp; Publications</h2>
        <span className="hl-cat-count">1 spotlight</span>
      </div>
      <p className="hl-cat-sub">The science underneath the product — peer-reviewed, and indexed by the World Health Organization.</p>

      <div className="hl-research-box">
        <div>
          <h3>75+ research papers, and more in process</h3>
          <p>AI, ML, Deep Learning and BigData work for clinical-workflow optimisation and better patient care — spanning evidence-based management, treatment-response assessment and predictive analytics for pulmonary conditions and COVID-19. Nineteen of these papers are indexed on the WHO's global-literature database, authored by Dr Narayana Darapaneni (PhD, Pierre &amp; Marie Curie University, Paris), Chief Data Scientist at Rises.</p>
        </div>
        <a className="btn btn-primary" href="https://pesquisa.bvsalud.org/global-literature-on-novel-coronavirus-2019-ncov/?lang=en&q=au:%22Darapaneni,%20N.%22" target="_blank" rel="noopener">View WHO-indexed papers</a>
      </div>

      <div className="hl-grid">
        <HighlightCard category="cat-research" {...card} />
      </div>
    </section>
  );
}
