import { asset } from '../utils/assets';

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="addr-block">
          <span className="ph logo-square">
            <img src={asset('images/image727x841.svg')} alt="Rises" width="142" height="164" />
          </span>
          <div>
            <strong style={{ color: '#fff' }}>Rises Analytics Solutions Private Limited</strong><br />
            Registered office: Flat #1, Saurabh Apts, Near Sanewadi Ground, Aundh, Pune, India, 411007<br />
            CIN U72900PN2017PTC171264 &nbsp;|&nbsp; Startup India DIPP57219 &nbsp;|&nbsp; UAM MH26B0234066 &nbsp;|&nbsp; GeM Active<br />
            email: hello@rises.io &nbsp;|&nbsp; WhatsApp: +91 98225 74086
          </div>
        </div>
        <div>
          <div className="social-links">
            <a href="https://www.linkedin.com/company/rises-analytics-solutions" target="_blank" rel="noopener" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z"/></svg>
            </a>
            <a href="https://twitter.com/rises_io" target="_blank" rel="noopener" aria-label="Twitter / X">
              <svg viewBox="0 0 24 24"><path d="M18.9 3H22l-7.35 8.4L23.3 21H16.9l-5-6.5-5.7 6.5H2.9l7.86-8.98L2 3h6.55l4.53 5.94L18.9 3zm-1.12 16.17h1.72L7.31 4.73H5.46l12.32 14.44z"/></svg>
            </a>
            <a href="https://www.facebook.com/rises.io" target="_blank" rel="noopener" aria-label="Facebook">
              <svg viewBox="0 0 24 24"><path d="M13.5 21v-7.9h2.65l.4-3.08h-3.05V8.06c0-.89.25-1.5 1.52-1.5h1.63V3.84A22 22 0 0 0 14 3.7c-2.44 0-4.11 1.49-4.11 4.22v2.1H7.24v3.08h2.65V21h3.6z"/></svg>
            </a>
            <a href="https://www.youtube.com/@risesAI" target="_blank" rel="noopener" aria-label="YouTube">
              <svg viewBox="0 0 24 24"><path d="M22.5 7.2s-.22-1.56-.9-2.25c-.86-.9-1.83-.9-2.27-.96C16.2 3.75 12 3.75 12 3.75h-.01s-4.2 0-7.33.24c-.44.06-1.4.06-2.27.96-.68.69-.9 2.25-.9 2.25S1.25 9 1.25 10.8v1.4c0 1.8.24 3.6.24 3.6s.22 1.56.9 2.25c.86.9 1.99.87 2.5.97 1.8.18 7.11.24 7.11.24s4.2-.01 7.33-.25c.44-.06 1.4-.06 2.27-.96.68-.69.9-2.25.9-2.25s.24-1.8.24-3.6v-1.4c0-1.8-.24-3.6-.24-3.6zM9.75 14.9V8.7l5.75 3.1-5.75 3.1z"/></svg>
            </a>
            <a href="https://www.instagram.com/rises.AI" target="_blank" rel="noopener" aria-label="Instagram">
              <svg viewBox="0 0 24 24"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.24 2.22.41.56.21.96.47 1.38.89.42.42.68.82.89 1.38.17.42.36 1.05.41 2.22.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.24 1.8-.41 2.22-.21.56-.47.96-.89 1.38-.42.42-.82.68-1.38.89-.42.17-1.05.36-2.22.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.24-2.22-.41-.56-.21-.96-.47-1.38-.89a3.75 3.75 0 0 1-.89-1.38c-.17-.42-.36-1.05-.41-2.22-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.24-1.8.41-2.22.21-.56.47-.96.89-1.38.42-.42.82-.68 1.38-.89.42-.17 1.05-.36 2.22-.41 1.27-.06 1.65-.07 4.85-.07zM12 0C8.74 0 8.33.01 7.05.07c-1.28.06-2.15.26-2.91.56a5.9 5.9 0 0 0-2.14 1.39A5.9 5.9 0 0 0 .61 4.16c-.3.76-.5 1.63-.56 2.91C0 8.35 0 8.76 0 12s.01 3.65.07 4.93c.06 1.28.26 2.15.56 2.91.31.79.72 1.46 1.39 2.13a5.9 5.9 0 0 0 2.13 1.39c.76.3 1.63.5 2.91.56 1.28.06 1.69.07 4.93.07s3.65-.01 4.93-.07c1.28-.06 2.15-.26 2.91-.56a5.9 5.9 0 0 0 2.13-1.39 5.9 5.9 0 0 0 1.39-2.13c.3-.76.5-1.63.56-2.91.06-1.28.07-1.69.07-4.93s-.01-3.65-.07-4.93c-.06-1.28-.26-2.15-.56-2.91a5.9 5.9 0 0 0-1.39-2.13A5.9 5.9 0 0 0 19.84.63c-.76-.3-1.63-.5-2.91-.56C15.65.01 15.24 0 12 0zm0 5.84A6.16 6.16 0 1 0 12 18.16 6.16 6.16 0 0 0 12 5.84zm0 10.16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm7.85-10.4a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0z"/></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
