const speeches = [
  { ico: '▶', title: 'AI for Chronic & Critical Care — Treatment Response Assessment & Predictions', meta: 'Ajit Deshpande, Founder CEO · World Health Parliament, Session 6 · Jan 2021', link: 'https://fb.watch/3zc9Iuaay5/', linkLabel: 'Watch →' },
  { ico: '▶', title: 'Digital Technologies & Challenges in Pharma Sector in the Post-Pandemic World', meta: 'Ajit Deshpande, Founder CEO · 62nd IIIE National Convention · Jan 2021', link: 'https://fb.watch/3zcuY9wOD3/', linkLabel: 'Watch →' },
  { ico: '🎤', title: 'AI for Tracking Cancer Treatment using Diagnostic Imaging Data', meta: 'Ajit Deshpande · Tata Memorial Centre, Mumbai — EBM Conference · 2021', noLink: 'Recording on request' },
  { ico: '🎤', title: 'Role of Artificial Intelligence in Healthcare: COVID-19, Pandemic and Beyond', meta: 'Panel with Dr Akash Doshi & Dolar Adesara · AIM incubator panel discussion · May 2020', noLink: 'Recording on request' },
  { ico: '🎤', title: 'Revolutionizing Diagnostics Imaging with Semi-Supervised Learning and Gen AI Techniques', meta: 'Ajit Deshpande · Innoplexus GPU Meetup, Computer Vision in Healthcare · Dec 2023', noLink: 'Recording on request' },
  { ico: '🎤', title: 'Revolutionizing Healthcare: The AI Advantage', meta: 'Ajit Avinash Deshpande · NIT Raipur, Dept. of Biomedical Engineering · Sep 2025', noLink: 'Recording on request' },
];

const papers = [
  { num: '01', title: 'Deep Convolutional Neural Network (CNN) Design for Pathology Detection of COVID-19 in Chest X-Ray Images', url: 'https://pesquisa.bvsalud.org/global-literature-on-novel-coronavirus-2019-ncov/resource/en/covidwho-1437104' },
  { num: '02', title: 'COVID Predictions and Responsible Weather Parameters for Infections in US', url: 'https://pesquisa.bvsalud.org/global-literature-on-novel-coronavirus-2019-ncov/resource/en/covidwho-1402808' },
  { num: '03', title: 'COVID-19 India: Forecast the COVID-19 Pandemic and Death Rate Modelling', url: 'https://pesquisa.bvsalud.org/global-literature-on-novel-coronavirus-2019-ncov/resource/en/covidwho-1402804' },
  { num: '04', title: 'Forecasting Vaccination Drive in India for Herd Immunity using SIR and Prophet Model', url: 'https://pesquisa.bvsalud.org/global-literature-on-novel-coronavirus-2019-ncov/resource/en/covidwho-1393648' },
  { num: '05', title: 'Assessment of Risk Estimates and Fatalities Involved with Covid-19', url: 'https://pesquisa.bvsalud.org/global-literature-on-novel-coronavirus-2019-ncov/resource/en/covidwho-1361893' },
  { num: '06', title: 'Machine Learning Approach For Clustering Of Countries To Identify The Best Strategies To Combat Covid-19', url: 'https://pesquisa.bvsalud.org/global-literature-on-novel-coronavirus-2019-ncov/resource/en/covidwho-1361889' },
  { num: '07', title: 'Predicting Hospital Beds Utilization For COVID-19 In Telangana, India', url: 'https://pesquisa.bvsalud.org/global-literature-on-novel-coronavirus-2019-ncov/resource/en/covidwho-1361885' },
  { num: '08', title: 'A Novel Machine Learning Based Screening Method For High-Risk Covid-19 Patients Based On Simple Blood Exams', url: 'https://pesquisa.bvsalud.org/global-literature-on-novel-coronavirus-2019-ncov/resource/en/covidwho-1361882' },
  { num: '09', title: 'Predicting the Impact of Covid-19 Pandemic in India', url: 'https://pesquisa.bvsalud.org/global-literature-on-novel-coronavirus-2019-ncov/resource/en/covidwho-1361877' },
  { num: '10', title: 'Analysis and Prediction of COVID-19 Pandemic in India', url: 'https://pesquisa.bvsalud.org/global-literature-on-novel-coronavirus-2019-ncov/resource/en/covidwho-1142772' },
  { num: '11', title: 'Comorbidity Impact on COVID-19', url: 'https://pesquisa.bvsalud.org/global-literature-on-novel-coronavirus-2019-ncov/resource/en/covidwho-1132765' },
  { num: '12', title: 'COVID-19 OUTBREAK in INDIA — Flattening the Curve and Raising the Line', url: 'https://pesquisa.bvsalud.org/global-literature-on-novel-coronavirus-2019-ncov/resource/en/covidwho-1132764' },
  { num: '13', title: 'Inception C-Net (IC-Net): Altered Inception Module for Detection of Covid-19 and Pneumonia using Chest X-rays', url: 'https://pesquisa.bvsalud.org/global-literature-on-novel-coronavirus-2019-ncov/resource/en/covidwho-1112165' },
  { num: '14', title: 'COVID-19 Severity of Pneumonia Analysis Using Chest X-Rays', url: 'https://pesquisa.bvsalud.org/global-literature-on-novel-coronavirus-2019-ncov/resource/en/covidwho-1112162' },
  { num: '15', title: 'COVID-19 Infection Dynamics for India — Forecasting the Disease using SIR Models', url: 'https://pesquisa.bvsalud.org/global-literature-on-novel-coronavirus-2019-ncov/resource/en/covidwho-1112161' },
  { num: '16', title: 'A Machine Learning Approach to Predicting Covid-19 Cases Amongst Suspected Cases and Their Category of Admission', url: 'https://pesquisa.bvsalud.org/global-literature-on-novel-coronavirus-2019-ncov/resource/en/covidwho-1112160' },
  { num: '17', title: 'Effects of Lockdown and Post-Lockdown on Covid-19 Cases Across India using Supervised Learning Techniques', url: 'https://pesquisa.bvsalud.org/global-literature-on-novel-coronavirus-2019-ncov/resource/en/covidwho-1054492' },
  { num: '18', title: 'Coronavirus Outburst Prediction in India using SEIRD, Logistic Regression and ARIMA Model', url: 'https://pesquisa.bvsalud.org/global-literature-on-novel-coronavirus-2019-ncov/resource/en/covidwho-1054491' },
  { num: '19', title: 'Forecasting of COVID-19 in India Using ARIMA Model', url: 'https://pesquisa.bvsalud.org/global-literature-on-novel-coronavirus-2019-ncov/resource/en/covidwho-1054488' },
];

export default function ThoughtLeadership() {
  return (
    <section className="hl-cat" id="thought-leadership">
      <div className="hl-cat-head">
        <h2>Thought Leadership</h2>
        <span className="hl-cat-count">Speeches &middot; publications &middot; papers</span>
      </div>
      <p className="hl-cat-sub">Founder and team perspectives on AI in healthcare — recorded talks, the peer-reviewed research behind the platform, and the whitepapers we're preparing next.</p>

      <div className="tl-sub">
        <h3>Speeches &amp; Recorded Talks</h3>
        <p className="tl-sub-note">A selection of keynotes and panel talks by Rises leadership — recordings linked where publicly available.</p>
        <div className="tl-list">
          {speeches.map((s, i) => (
            <div className="tl-row" key={i}>
              <div className="tl-ico">{s.ico}</div>
              <div className="tl-body">
                <h4>{s.title}</h4>
                <div className="tl-meta">{s.meta}</div>
              </div>
              {s.link
                ? <a className="tl-link" href={s.link} target="_blank" rel="noopener">{s.linkLabel}</a>
                : <span className="tl-meta" style={{ alignSelf: 'center' }}>{s.noLink}</span>}
            </div>
          ))}
        </div>
      </div>

      <div className="tl-sub">
        <h3>R&amp;D Publications — WHO-Indexed (19 of 75+)</h3>
        <p className="tl-sub-note">Peer-reviewed papers on AI/ML/Deep Learning for COVID-19 and pulmonary-condition detection, authored by Dr Narayana Darapaneni (PhD, Pierre &amp; Marie Curie University, Paris), Chief Data Scientist at Rises — indexed on the WHO global-literature database.</p>
        <div className="tl-pub-list">
          {papers.map(p => (
            <div className="tl-pub-row" key={p.num}>
              <span className="tl-pub-num">{p.num}</span>
              <span className="tl-pub-title">{p.title}</span>
              <a href={p.url} target="_blank" rel="noopener">View →</a>
            </div>
          ))}
          <div className="tl-pub-more">
            + 56 further papers in process across clinical-workflow optimisation, treatment-response assessment and predictive analytics.{' '}
            <a href="https://pesquisa.bvsalud.org/global-literature-on-novel-coronavirus-2019-ncov/?lang=en&q=au:%22Darapaneni,%20N.%22" target="_blank" rel="noopener" style={{ color: 'var(--teal)', fontWeight: 700 }}>See all WHO-indexed papers →</a>
          </div>
        </div>
      </div>

      <div className="tl-sub">
        <h3>White Papers &amp; Position Papers</h3>
        <p className="tl-sub-note">Longer-form perspectives on AI policy, clinical validation and deployment at scale — in preparation.</p>
        <div className="tl-placeholder">
          <span className="badge-soon">Coming soon</span>
          <p>We're preparing whitepapers and position papers on AI-assisted TB &amp; breast-cancer screening at population scale, and on regulatory pathways for clinical-decision-support software in India. Have a paper, report or slide deck you'd like added here now? Send it our way and we'll get it live.</p>
        </div>
      </div>
    </section>
  );
}
