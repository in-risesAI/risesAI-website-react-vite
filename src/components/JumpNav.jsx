const links = [
  { href: '#gov',              label: 'Government & National Recognition' },
  { href: '#global',           label: 'Global Platforms & Summits' },
  { href: '#collab',           label: 'Industry & Academic Collaboration' },
  { href: '#media',            label: 'Media & Press' },
  { href: '#research',         label: 'Research & Publications' },
  { href: '#thought-leadership', label: 'Thought Leadership' },
];

export default function JumpNav() {
  return (
    <div className="hl-jump">
      <div className="wrap">
        {links.map(l => <a key={l.href} href={l.href}>{l.label}</a>)}
      </div>
    </div>
  );
}
