import { asset } from '../utils/assets';
import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <>
      {/* ============ HERO ============ */}
      <header className="hero" id="home">
        <div className="wrap">
          <div>
            <span className="eyebrow">High-tech medical diagnostics AI</span>
            <h1>Bridging the gap between patients and timely medical intervention.</h1>
            <p className="tagline">Early detection saves lives · Disease control and eradication</p>
            <p>The rises.AI platform, many algorithms, many products — deployed across government screening programmes, hospital diagnostics, and joint medical research, so clinicians can serve patients with efficacy and at scale.</p>
            <div className="cta-row">
              <a className="btn btn-primary" href="#business-lines">Explore our business lines</a>
              <a className="btn btn-ghost-light" href="#partners">For investors & collaborators</a>
            </div>
          </div>
          {/* <div className="ph">[ Hero illustration — clinician + AI overlay on chest X-ray / mammogram, brand-gradient background ]</div> */}
      	<div className="ph">
      	<img src={asset('images/banner2.jpeg')} alt="AI Assist" width="444" height="250" />
      	</div>	
        </div>
      </header>

      {/* ============ TRUST STRIP ============ */}
      <div className="trust">
        <div className="wrap">
          <span className="trust-label">Validated & Recognised by</span>
          <div className="trust-logos">
            {/* <div className="ph">ICMR</div> */}
      		<div className="ph">
      			<img src={asset('images/icmr3.png')} alt="ICMR Indian Council of Medical Research" width="120" height="50" />
      		</div>	
      	  
            {/* <div className="ph">NITI Aayog / AIM</div> */}
      	  
      	  	<div className="ph">
      			<img src={asset('images/nitiaim3.png')} alt="Atal Innovation Mission AIM NITI Aayog" width="120" height="50" />
      		</div>
      		


      		
            {/* <div className="ph">Startup India Top 10 AI</div>  
      	  
      	  	 <div className="ph">
      			<img src={asset('images/startupindia3.png')} alt="Startup India" width="120" height="50" />
      		</div> */}
      	  
            {/* <div className="ph">AIC-LMCP Foundation</div> */}
      	    <div className="ph">
      			<img src={asset('images/iria2.png')} alt="IRIA - Indian Radiological And Imaging Association" width="120" height="50" />
      		</div>
      	  
            {/* <div className="ph">TCS NASSCOM</div> */}
      		<div className="ph">
      			<img src={asset('images/nhsrc.png')} alt="NHS" width="120" height="50" />
      		</div>
      		
      		      {/* <div className="ph">Stop TB Partnership</div> */}
      	  	<div className="ph">
      			<img src={asset('images/stopTB3.png')} alt="stop TB" width="120" height="50" />
      		</div>
          </div>
        </div>
      </div>

      {/* ============ PLATFORM ============ */}
      <section className="platform">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">The Platform rises.AI</span>
            <h2>One platform. Many products and Solutions.</h2>
            <p>The rises.AI platform holds the algorithms. Algorithms combine into products focused on specific diseases. Products combine into solutions for real-world use cases — sold and deployed through three business lines.</p>
          </div>
          <div className="row">
            <div className="pcard">
              <div className="num">01</div>
              <h4>Platform</h4>
              <p>Deep Learning · Machine Learning · GenAI models trained on medical imaging and clinical dataset —  X-rays, CT, mammography and more. Solution elements include Rises CDS and Rises GenAI Guru.</p>
            </div>
            <div className="pcard">
              <div className="num">02</div>
              <h4>Products</h4>
              <p>Disease focused field validated products e.g. Rises ThorDx™ for AI based detection on CXR for Pulmonary Conditions, Rises MammoDx™ for breast cancer 2D mammography. </p>
            </div>
            <div className="pcard">
              <div className="num">03</div>
              <h4>Solutions</h4>
              <p>Products bundled for an use case — public-health screening, women’s health — screening to survivorship, occupational and climate-linked health risk.</p>
            </div>
          </div>
        </div>
      </section>



      {/* ============ BUSINESS LINES ============ */}
      <section className="lines" id="business-lines">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Business Lines</span>
            <h2>Three lines. One platform.</h2>
            <p>Each line has its own customer, its own commercial model, and its own way of putting rises.AI to work.</p>
          </div>

          {/* LINE 1 */}
          <div className="line-card">
            <div className="line-visual">
      		  <div className="ph"> 
      		  <img src={asset('images/line1.png')} alt="Rises TB CXR AI MMU" width="400" height="500" />
      		  </div>
      	  </div>
            <div>
              <span className="line-tag tag-navy">Line 1 — Preventive Screening</span>
              <h3>Public-health screening, at population scale</h3>
              <p className="sub">"Early detection saves lives."  ·  "Disease control and eradication."</p>
              <p style={{ fontSize: '14px', color: 'var(--text2)', marginBottom: '.8rem' }}>We design and provide the technology; operations are typically run by Government, social-impact organisations, NGOs or diagnostic companies — funded by Government, CSR and corporate-support pools.</p>
              <ul>
                <li><b>NCD screening</b> (e.g. breast, cervical, lung cancer) — AI-assisted triage on mobile units and partner sites, funded through CSR, corporate-support partnerships, government health programmes and philanthropy.</li>
                <li><b>CD screening</b> (e.g. TB, pneumonia) — AI-assisted chest X-ray on mobile units. In India, TB control is funded by Government and CSR; the patient doesn't pay directly, so the commercial play is large screening orders, not large investments.</li>
              </ul>
              <div className="model-box">
                <b>Clientele:</b> Government health departments, CSR-sponsored/corporate procurement, channel and referral partners — including hospital chains.<br />
                <b>Charging model:</b> Capex (MMU/setup) → recurring licence + AMC → SaaS pay-per-use, via bulk institutional orders.<br />
                <b>Validated entry point:</b> rises.AI TB solution validated by ICMR and the Central TB Division, MoHFW, with further certification underway for mass deployment and OEM licensing.
              </div>
            </div>
          </div>

          {/* LINE 2 */}
          <div className="line-card">
            <div>
              <span className="line-tag tag-teal">Line 2 — Medical Diagnostics</span>
              <h3>AI enabling hospital departments & AI framework for dignostic chains</h3>
              <p className="sub">Hospital and diagnostic-chain market</p>
              <p style={{ fontSize: '14px', color: 'var(--text2)', marginBottom: '.8rem' }}>AI built via co-creation, with a B2B or medical-service commercial model — enterprise-grade building blocks tailored to a hospital's protocol, workflow and use case.</p>
              <ul>
                <li><b>Co-creation, not just sales.</b> The hospital or diagnostic chain is a co-builder of the solution; payment can be a hybrid of strategic investment and client fee, with the balance supported by investor funding.</li>
                <li><b>Workflow automation</b> — PACS/RIS integration, AI-based reporting, treatment-response analytics.</li>
                <li><b>Distribution targets</b> — imaging-AI platforms, SaMD/OEM routes (VisionXray), hyperscaler health clouds (AWS, GCP, Azure), and tele-radiology partners.</li>
              </ul>
              <div className="model-box">
                <b>Clientele:</b> Hospitals & diagnostic chains, strategic investors, device/software OEMs, enterprise clients under an MSA/SoW.<br />
                <b>Flexible charging model:</b> Per-SoW project fees, milestone billing, SaaS pay-per-use once live, value-based B2B pricing.
              </div>
              <p className="cta-line">Are you a hospital or diagnostic chain open to co-creation? <a href="#partners">Let's talk →</a></p>
            </div>
            {/* <div className="line-visual"><div className="ph">[ Photo/illustration — clinician reviewing AI-annotated scan on screen ]</div></div> */}
      	      <div className="line-visual">
      			  <div className="ph"> 
      			  <img src={asset('images/dbt3.png')} alt="Rises CDS powered by rises.AI for insigts and accuracris of dignostics" width="550" height="660" />
      		  </div>
      	  </div>
      	  
          </div>

          {/* LINE 3 */}
          <div className="line-card">
             {/* <div className="line-visual"><div className="ph">[ Illustration — research collaboration / lab + hospital network graphic ]</div></div> */}
      	    <div className="line-visual">
      				<div className="ph"> 
      					<img src={asset('images/rnd3.png')} alt="Rises CDS powered by rises.AI for medical research" width="450" height="660" />
      				</div>
      		</div>
      		
            <div>
              <span className="line-tag tag-purple">Line 3 — Joint Research</span>
              <h3>Collaborative R&D that ships a product, not just a paper</h3>
              <p className="sub">With medical institutions, the NHS and healthcare researchers</p>
              <p style={{ fontSize: '14px', color: 'var(--text2)', marginBottom: '.8rem' }}>Good analogue: drug-discovery R&D — the resulting product can generate revenue for more than a decade.</p>
              <ul>
                <li><b>Funded by</b> grants, Government innovation programmes, VC funding and dedicated AI clinical-validation budgets.</li>
                <li><b>Partners:</b> medical institutes, hospitals & cancer centres, NHS & international health systems, medical AI research groups and clinical investigators.</li>
                <li><b>What we contribute:</b> platform algorithms adaptable to the research question, large datasets with labelling/bias management, clinical-validation infrastructure, and a concept-to-productisation pipeline with joint IP where appropriate.</li>
                <li><b>Track record</b> with Cancer Hospital TMC Mumbai, DMIHER Wardha, and VY Hospital Raipur — under mandates like the National Cancer Grid (India) and equivalent bodies in the UK, USA and UAE.</li>
              </ul>
              <div className="model-box">
                <b>Who pays:</b> Government grants (e.g. GCI–BIRAC), challenge funds, private funding agencies, VCs, co-funding hospitals/pharma.<br />
                <b>Charging model:</b> Milestone-based grant drawdowns via the collaborating institute — funding-based, not patient- or unit-based.<br />
                <b>The long tail:</b> grant/VC-funded development today becomes licensable IP and products that can pay out for years.
              </div>
              <p className="cta-line">Medical institute interested in a joint grant or study? <a href="#partners">Reach out →</a></p>
      		
            </div>
          </div>

        </div>
      </section>

      {/* ============ PRODUCTS ============ */}
      <section className="products" id="products">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Platform and Products</span>
            <h2>Platform-based products</h2>
            <p>Each product is an algorithm combination from the rises.AI platform, focused on a specific disease or clinical workflow — spanning detection, response assessment and prognostics, as part of our Clinical Decision Support solution & Rises GenAI Guru.</p>
          </div>
          <div className="grid4">
            <div className="prodcard">
              {/* <div className="ph">[ Product screenshot — Rises CDS report UI ]</div> */}
      		<div className="ph" style={{ background: 'var(--green-bg)', borderColor: 'var(--green-border)' }}> 
      			<img src={asset('images/cds3.png')} alt="Rises CDS report UI" width="200" height="110" />
      		</div>
              <span className="tagpill" style={{ background: 'var(--navy-bg)', color: 'var(--navy)' }}>Clinical Decision Support</span>
              <h4>Rises CDS</h4>
              <p>A medical AI assistant providing three-layered support: automated disease detection on first visit, disease-progression analytics on follow-up, and prognostic, predictive patient profiling — with fully customisable automated reporting.</p>
            </div>
      	  
      	  <div className="prodcard">
              {/* <div className="ph">[ Product illustration — conversational AI / chat interface ]</div> */}
      		<div className="ph"> 
      					<img src={asset('images/genaiguru3.png')} alt="Rises CDS powered by rises.AI GenAI Guru" width="200" height="110" />
      		</div>
      		 
              <span className="tagpill" style={{ background: 'var(--magenta-bg)', color: 'var(--magenta)' }}>Conversational AI</span>
              <h4>Rises GenAI Guru</h4>
              <p>RAG- and LLM-based conversational AI plus fine-tuned small language models, built for healthcare — supporting patient-centric clinical decisions, treatment tracking and prognostic assessment across medical imaging and multi-modal data.</p>
            </div>
      	  
            <div className="prodcard">
              {/* <div className="ph">[ Product screenshot — chest X-ray with AI bounding boxes ]</div> */}
      				<div className="ph"> 
      					<img src={asset('images/thordx3.png')} alt="Rises ThorDx" width="200" height="110" />
      				</div>
      		  
              <span className="tagpill" style={{ background: 'var(--teal-bg)', color: 'var(--teal)' }}>Pulmonary & TB</span>
              <h4>Rises ThorDx™</h4>
              <p>AI for pulmonary conditions on chest X-ray — TB plus 20+ abnormalities (pneumonia, effusion, nodules, emphysema, fibrosis, silicosis and more). Edge-capable on a Mobile Medical Unit, syncing to cloud when connected.</p>
            </div>
            <div className="prodcard">
              {/* <div className="ph" style={{ background: 'var(--pink-bg)', borderColor: 'var(--pink-border)' }}>[ Product screenshot — mammogram with BI-RADS overlay ]</div> */}
      		<div className="ph" style={{ background: 'var(--pink-bg)', borderColor: 'var(--pink-border)' }}> 
      			<img src={asset('images/mammo2d.png')} alt="Rises mammogram with BI-RADS overlay" width="200" height="110" />
      		</div>
      		
              <span className="ribbon-badge">◦ Breast Cancer Focus</span>
              <span className="tagpill" style={{ background: 'var(--pink-bg)', color: 'var(--magenta)', display: 'block', width: 'fit-content' }}>Women's Health</span>
              <h4>Rises MammoDx™</h4>
              <p>Breast-cancer-first women's health AI — detection and classification with BI-RADS scoring across 2D mammography, 3D tomosynthesis, CECT, ultrasound and MRI, from screening through treatment-response and onco lifecycle management.</p>
            </div>
            
          </div>

        
        </div>
      </section>


      {/* ============ SOLUTIONS ============ */}
      <section className="solutions" id="solutions">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Solutions</span>
            <h2>Where use-case-focused products come together</h2>
            <p>To solve specific problems — from mobile screening through to hospital-grade diagnosis.</p>
          </div>
          <div className="sol-grid">
            <div className="solcard pink-accent">
              {/* <div className="ph" style={{ background: 'var(--pink-bg)', borderColor: 'var(--pink-border)' }}>[ Photo — mammography van / women's health screening camp ]</div> */}
      		
      			<div className="ph" style={{ background: 'var(--pink-bg)', borderColor: 'var(--pink-border)' }}>
      			<img src={asset('images/mammommu3.png')} alt="Rises MammDx MMU" width="500" height="160" />
      		</div>
      		
              <div className="body">
                <span className="ribbon-badge">◦ Breast Cancer Awareness</span>
                <h4>Women's Health — Screening MMU</h4>
                <p className="sub">From mobile screening to hospital connect</p>
                <p>Screening : breast-cancer-first women's health AI — detection and classification with BI-RADS scoring across 2D mammography using Rises MammoDx. The case is  referred to hospital for further investigation & treatment.</p>
                <ul>
                  <li>Hub & Spoke model — every suspect case is referred to the appropriate hospital for further investigation. The multimodal MMU can extend to other women's-health-related onco screening, including cervical and lung cancer.</li>
               
                </ul>
              </div>
            </div>
            <div className="solcard teal-accent">
              {/* <div className="ph">[ Illustration — occupational/environmental health screening van ]</div> */}
      		<div className="ph"> 
      			<img src={asset('images/climate3.png')} alt="Rises occupational/environmental health screening" width="500" height="160" />
      		</div>
      		
              <div className="body">
                <h4>Climate & Occupational Health Impact</h4>
                <p className="sub">Screening for four primary, climate-linked conditions</p>
                <ul>
                  <li>TB on CXR — infections and communicable disease</li>
                  <li>Silicosis — occupational hazard, CXR + pulmonary function test</li>
                  <li>Cardiovascular abnormality detection on ECG and CXR</li>
                  <li>Lung cancer on CXR, with referral for LDCT confirmation</li>
                </ul>
              </div>
            </div>
      	  
      		<div className="solcard teal-accent">
      			{/* <div className="ph">[ Illustration — occupational/environmental health screening van ]</div> */}
      			<div className="ph"> 
      				<img src={asset('images/trauma3.png')} alt="Rises Accident and Emmergency" width="500" height="160" />
      			</div>
      			
      			<div className="body">
      			  <h4>Accident & emergency</h4>
      			  <p className="sub">Detection tech with fast turnaround</p>
      			  <ul>
      				<li>Abdominal trauma blunt injuries on CT scan</li>
      				<li>Chest blunt injuries lncluding ribcage facture and pulmonary impact</li>
      				<li>Bone factures</li>
      				
      			  </ul>
      			</div>
      		  </div>
      	
      		<div className="solcard pink-accent">
      			{/* <div className="ph">[ Illustration —   ]</div> */}
      			<div className="ph"> 
      				<img src={asset('images/neuro3.png')} alt="Rises NeuroDx and Onco solutions" width="500" height="160" />
      			</div>
      			
      			<div className="body">
      			  <h4>Oncology & surgery custom build solutions</h4>
      			  <p className="sub">Cocreation framework for Hospital depts, diagnostic area focus</p>
      			  <ul>
      				<li>Ingisgnts, accuracies and workflow optimization. </li>
      				<li>Integrable with workflows and existing systems</li>
      				<li>Lung & breast cancer, head & neck onco, neurosurgery </li>
      				<li>Multimodal models  X-ray, LD CT, 2D/3D mammography, CECT, MRI</li>
      			  </ul>
      			</div>
      		</div>
          </div>
        </div>
        
      	{/* <div className="sec-head">
      		  <span className="eyebrow">Custom build solutions</span>
      		  <h2>Hospital depts, diagnostic area focus</h2>
      		  <p>Ingisgnts, accuracies and workflow optimization.</p>
      			</div>
      		<div className="wrap">
      			<table className="modal">
      			  <tr><th>Target area</th><th>Conditions</th><th>Modalities</th></tr>
      			  <tr><td>Pulmonology health</td><td>COPD, pneumonia, viral infections</td><td>X-ray, CT</td></tr>
      			  <tr><td>Oncology & surgery</td><td>Lung & breast cancer, head & neck onco, neuro</td><td>X-ray, LD CT, 2D/3D mammography, CECT, MRI</td></tr>
      			  <tr><td>Accident & emergency</td><td>Abdominal trauma, bone & ribcage fractures</td><td>X-ray, CT</td></tr>
      			</table>
      		</div> */}		
      </section>

      {/* ============ PARTNERS / INVESTORS ============ */}
      <section className="partners" id="partners">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Partners & Collaborators</span>
            <h2>Build the next line of rises.AI with us</h2>
            <p>We're actively looking for hospitals and diagnostic chains ready to co-create, medical institutes ready to pursue joint grants, and investors who want in on a de-risked, multi-line healthcare AI model.</p>
          </div>
          <div className="partner-grid">
            <div className="partner-card">
              <h4>Hospitals & Diagnostic Chains</h4>
              <p>Co-create a workflow-specific solution with us — from breast oncology to neurosurgery assist to A&E triage. You're a co-builder, not just a customer, with a hybrid payment model.</p>
              <a className="btn btn-outline" href="#contact">Propose a co-creation</a>
            </div>
            <div className="partner-card">
              <h4>Medical Institutes & Researchers</h4>
              <p>Joint research that ships a product — clinical validation, large datasets, and a concept-to-productisation pipeline, with joint IP structures where appropriate.</p>
              <a className="btn btn-ghost-light" href="#contact">Discuss a joint grant</a>
            </div>
            <div className="partner-card">
              <h4>Investors & Strategic Partners</h4>
              <p>Three strong revenue lines, institutional payers, and a validated proof point — innovation-driven and focused, on the rises.AI platform-based SaaS B2B/B2G model. Ask us for the revenue model and investor storyboard.</p>
              <a className="btn btn-accent" href="#contact">Request the investor deck</a>
            </div>
          </div>
        </div>
      </section>

      {/* ============ HIGHLIGHTS / TRACTION (moved to standalone page) ============ */}
      <section className="highlights-cta">
        <div className="wrap">
          <div className="hcta-box">
            <div>
              <span className="eyebrow">Highlights</span>
              <h2>Recognised by the institutions that matter</h2>
              <p>NITI Aayog, ICMR, TCS NASSCOM, the Stop TB Partnership, and 25+ more moments from our journey so far — now with the full story, on one page.</p>
            </div>
            <Link className="btn btn-primary" to="/highlights">View all highlights →</Link>
          </div>
        </div>
      </section>

      {/* ============ ABOUT ============ */}
      <section className="about" id="about">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">About rises.AI</span>
            <h2>Founded to bring high-tech diagnostics within reach</h2>
          </div>
          <div className="row">
            <div className="ph"> 
      	
      		<img src={asset('images/office.jpeg')} alt="Rises" width="500" height="300" />
      	
      	  </div>
            <div>
              <p style={{ color: 'var(--text2)', fontSize: '14.5px' }}>Rises Analytics Solutions Pvt Ltd was founded with the urge to conquer goals that make a meaningful impact on people's lives through the application of innovative technologies — bringing high-tech diagnostics within reach of clinicians and patients everywhere. Incubated at the AIC-LMCP Foundation under the Atal Innovation Mission (NITI Aayog), with further support from IITB SINE and T-Hub Hyderabad.</p>
              <div className="founders">
                <div className="founder">
      			<div className="ph"><img src={asset('images/ad3.png')} alt="Ajit Deshpande" width="100" height="100" /></div><h4>Ajit Deshpande</h4><span>Founder & CEO. MCA NIT Raipur, 30 years in software industry, techno management & leadership at HSBC, TCS, Sungard, SAS, Veritas & C-DAC. Was based in California for 5 years.</span></div>
                <div className="founder">
      			<div className="ph"><img src={asset('images/dn3.png')} alt="Narayana Darapaneni PhD" width="100" height="100" /></div><h4>Narayana Darapaneni PhD.</h4><span>Co-Founder & Chief Data Scientist, PhD, Paris VI. AI Specialist, 20 years in software industry - worked for CRL, TCS and startups. Research publications & academics. </span></div>
      		  <div className="founder">
      			<div className="ph"><img src={asset('images/ke3.png')} alt="Kieran Ebbs" width="100" height="100" /></div><h4>Kieran Ebbs</h4><span>CRO, Based in London, UK. Strong tech background with entrepreneurial skills, ex CIO Banks in UK, tech leadership in USA </span></div>
                <div className="founder">
      			<div className="ph"><img src={asset('images/gd3.png')} alt="Gouri Deshpande" width="100" height="100" /></div><h4>Gouri Deshpande</h4><span>Co-Founder & Director, BS MS Biology . women entrepreneur, Handling proposals, communication  new connects & business relations. </span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ RESEARCH (PLACEHOLDER) ============ 
      <section className="research">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Research & Publications</span>
            <h2>75+ research papers, and more in progress</h2>
            <p>Peer-reviewed work on AI/ML/Deep Learning for pulmonary conditions, COVID-19 and clinical-workflow optimisation — including papers indexed by the World Health Organization.</p>
          </div>
          <div className="research-box">
            <span className="eyebrow">Coming soon</span>
            <p>Full bibliography, position papers and white papers on rises.AI's research — including evidence-based treatment-response assessment and predictive analytics — will be published here.</p>
            <a className="btn btn-outline" href="#contact">Request the current paper list</a>
          </div>
        </div>
      </section> */}

      {/* ============ CONTACT ============ */}
      <section className="contact" id="contact">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Talk to us</span>
            <h2>Let's build the next chapter together</h2>
            <p>Whether you're a government health programme, a hospital ready to co-create, a medical institute pursuing a joint grant, or an investor — we'd like to hear from you.</p>
          </div>
          <div className="contact-grid">
            <div className="contact-card" style={{ borderTop: '4px solid var(--navy)' }}>
              <h4>For partners, clients & investors</h4>
              <p>Government health departments, CSR teams, hospitals, diagnostic chains, OEMs, medical-service providers, medical institutes and investors — one inbox, fast response.</p>
              <p className="reach">Email: <b><a href="mailto:hello@rises.io" style={{ color: 'var(--navy)' }}>hello@rises.io</a></b></p>
              <a className="btn btn-primary" href="mailto:hello@rises.io">hello@rises.io</a>
            </div>
            <div className="contact-card" style={{ borderTop: '4px solid var(--teal)' }}>
              <h4>Prefer WhatsApp?</h4>
              <p>Message us directly on WhatsApp for a quick conversation — co-creation proposals, grant discussions or investor queries all welcome.</p>
              <p className="reach">WhatsApp: <b>+91 98225 74086</b></p>
              <a className="btn" style={{ background: 'var(--teal)', color: '#fff' }} href="https://wa.me/919822574086">Chat on WhatsApp</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
