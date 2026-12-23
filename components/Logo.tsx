const AUTOFILTH = `
╭─╮ ╷ ╷ ╶┬╴ ╭─╮ ╭─╴ ╷ ╷   ╶┬╴ ╷ ╷
├─┤ │ │  │  │ │ ├─  │ │    │  ├─┤
╵ ╵ ╰─╯  ╵  ╰─╯ ╵   ╵ ╰─╴  ╵  ╵ ╵`;

const LOL = `
   ╷   ╭─╮ ╷
   │   │ │ │
 . ╰─╴ ╰─╯ ╰─╴`;

const Art = ({ children, className }: { children: string; className: string }) => (
  <pre className={`font-mono leading-[normal] ${className}`}>
    {children.slice(1)}
  </pre>
);

export const Logo = ({ className }: { className: string }) => (
  <>
    <span className="sr-only">autofilth.lol</span>
    <div aria-hidden className={`${className} flex`}>
      <Art className="text-white/90">{AUTOFILTH}</Art>
      <Art className="text-white/40">{LOL}</Art>
    </div>
  </>
);
