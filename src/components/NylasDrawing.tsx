"use client";

import { useEffect, useRef } from "react";
import "./NylasDrawing.css";

/** When each part starts drawing, read by the CSS as --d */
const delay = (d: string) => ({ "--d": d }) as React.CSSProperties;

/**
 * A developer's path from sign-up through setup and the Sandbox, out to their own terminal, then into Google
 * verification, stopping short of Production. Draws itself once, the first time about a third of it is on
 * screen. Without JavaScript or with reduced motion it is simply finished.
 */
export default function NylasDrawing() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const drawing = ref.current;
    if (!drawing || !("IntersectionObserver" in window)) return;
    drawing.classList.add("will-draw");
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      drawing.classList.add("is-drawing");
      seen.disconnect();
    }, { threshold: 0.35 });
    seen.observe(drawing);
    return () => {
      seen.disconnect();
      drawing.classList.remove("will-draw", "is-drawing");
    };
  }, []);

  return (
    <svg ref={ref} className="nylas-drawing" viewBox="0 0 1000 1064" role="img" aria-label="A blue line follows a developer from sign-up, through setup and the Sandbox. It leaves the product for the developer’s own terminal, where the first result appears, then runs into Google verification. It stops short of Production." xmlns="http://www.w3.org/2000/svg">
    <g className="grid"><path d="M0 0V1064"/><path d="M100 0V1064"/><path d="M200 0V1064"/><path d="M300 0V1064"/><path d="M400 0V1064"/><path d="M500 0V1064"/><path d="M600 0V1064"/><path d="M700 0V1064"/><path d="M800 0V1064"/><path d="M900 0V1064"/><path d="M1000 0V1064"/><path d="M0 0H1000"/><path d="M0 100H1000"/><path d="M0 200H1000"/><path d="M0 300H1000"/><path d="M0 400H1000"/><path d="M0 500H1000"/><path d="M0 600H1000"/><path d="M0 700H1000"/><path d="M0 800H1000"/><path d="M0 900H1000"/><path d="M0 1000H1000"/></g>
    <path className="line" d="M24 52V24H52M948 24H976V52M976 1012V1040H948M52 1040H24V1012"/>
    <path className="plane" d="M570 856L775 926L570 996L365 926Z"/>
    <g className="lattice"><circle cx="570" cy="871.6" r="1.8"/><circle cx="547.2" cy="879.3" r="1.8"/><circle cx="524.4" cy="887.1" r="1.8"/><circle cx="501.7" cy="894.9" r="1.8"/><circle cx="478.9" cy="902.7" r="1.8"/><circle cx="456.1" cy="910.4" r="1.8"/><circle cx="433.3" cy="918.2" r="1.8"/><circle cx="410.6" cy="926" r="1.8"/><circle cx="592.8" cy="879.3" r="1.8"/><circle cx="570" cy="887.1" r="1.8"/><circle cx="547.2" cy="894.9" r="1.8"/><circle cx="524.4" cy="902.7" r="1.8"/><circle cx="501.7" cy="910.4" r="1.8"/><circle cx="478.9" cy="918.2" r="1.8"/><circle cx="456.1" cy="926" r="1.8"/><circle cx="433.3" cy="933.8" r="1.8"/><circle cx="615.6" cy="887.1" r="1.8"/><circle cx="592.8" cy="894.9" r="1.8"/><circle cx="570" cy="902.7" r="1.8"/><circle cx="547.2" cy="910.4" r="1.8"/><circle cx="524.4" cy="918.2" r="1.8"/><circle cx="501.7" cy="926" r="1.8"/><circle cx="478.9" cy="933.8" r="1.8"/><circle cx="456.1" cy="941.6" r="1.8"/><circle cx="638.3" cy="894.9" r="1.8"/><circle cx="615.6" cy="902.7" r="1.8"/><circle cx="592.8" cy="910.4" r="1.8"/><circle cx="570" cy="918.2" r="1.8"/><circle cx="547.2" cy="926" r="1.8"/><circle cx="524.4" cy="933.8" r="1.8"/><circle cx="501.7" cy="941.6" r="1.8"/><circle cx="478.9" cy="949.3" r="1.8"/><circle cx="661.1" cy="902.7" r="1.8"/><circle cx="638.3" cy="910.4" r="1.8"/><circle cx="615.6" cy="918.2" r="1.8"/><circle cx="592.8" cy="926" r="1.8"/><circle cx="570" cy="933.8" r="1.8"/><circle cx="547.2" cy="941.6" r="1.8"/><circle cx="524.4" cy="949.3" r="1.8"/><circle cx="501.7" cy="957.1" r="1.8"/><circle cx="683.9" cy="910.4" r="1.8"/><circle cx="661.1" cy="918.2" r="1.8"/><circle cx="638.3" cy="926" r="1.8"/><circle cx="615.6" cy="933.8" r="1.8"/><circle cx="592.8" cy="941.6" r="1.8"/><circle cx="570" cy="949.3" r="1.8"/><circle cx="547.2" cy="957.1" r="1.8"/><circle cx="524.4" cy="964.9" r="1.8"/><circle cx="706.7" cy="918.2" r="1.8"/><circle cx="683.9" cy="926" r="1.8"/><circle cx="661.1" cy="933.8" r="1.8"/><circle cx="638.3" cy="941.6" r="1.8"/><circle cx="615.6" cy="949.3" r="1.8"/><circle cx="592.8" cy="957.1" r="1.8"/><circle cx="570" cy="964.9" r="1.8"/><circle cx="547.2" cy="972.7" r="1.8"/><circle cx="729.4" cy="926" r="1.8"/><circle cx="706.7" cy="933.8" r="1.8"/><circle cx="683.9" cy="941.6" r="1.8"/><circle cx="661.1" cy="949.3" r="1.8"/><circle cx="638.3" cy="957.1" r="1.8"/><circle cx="615.6" cy="964.9" r="1.8"/><circle cx="592.8" cy="972.7" r="1.8"/><circle cx="570" cy="980.4" r="1.8"/></g>
    <path className="rule" d="M36 926H357"/><circle className="node" cx="365" cy="926" r="5"/><text className="label" x="36" y="911">Production</text>
    <path className="stub" d="M570 799V833" style={delay("3.3s")}/>
    <path className="stop" d="M552 833H588" style={delay("3.5s")}/>
    <path className="plane" d="M570 697L720 748L570 799L420 748Z"/>
    <path className="plane" d="M570 680L720 731L570 782L420 731Z"/>
    <path className="plane" d="M570 663L720 714L570 765L420 714Z"/>
    <path className="plane" d="M570 646L720 697L570 748L420 697Z"/>
    <path className="plane" d="M570 629L720 680L570 731L420 680Z"/>
    <path className="plane" d="M570 612L720 663L570 714L420 663Z"/>
    <path className="plane" d="M570 595L720 646L570 697L420 646Z"/>
    <path className="rule" d="M36 697H412"/><circle className="node" cx="420" cy="697" r="5"/><text className="label" x="36" y="682">Google verification</text>
    <path className="plane" d="M570 370L775 440L570 510L365 440Z"/>
    <path className="mesh" d="M604.2 381.7L399.2 451.7M535.8 381.7L740.8 451.7M638.3 393.3L433.3 463.3M501.7 393.3L706.7 463.3M672.5 405L467.5 475M467.5 405L672.5 475M706.7 416.7L501.7 486.7M433.3 416.7L638.3 486.7M740.8 428.3L535.8 498.3M399.2 428.3L604.2 498.3"/>
    <path className="rule" d="M36 440H357"/><circle className="node" cx="365" cy="440" r="5"/><text className="label" x="36" y="425">Sandbox</text>
    <path className="thread" d="M647.9 283.4V440" style={delay("1.25s")} pathLength="1"/>
    <path className="plane" d="M570 170L775 240L570 310L365 240Z"/>
    <path className="mesh" d="M604.2 181.7L399.2 251.7M535.8 181.7L740.8 251.7M638.3 193.3L433.3 263.3M501.7 193.3L706.7 263.3M672.5 205L467.5 275M467.5 205L672.5 275M706.7 216.7L501.7 286.7M433.3 216.7L638.3 286.7M740.8 228.3L535.8 298.3M399.2 228.3L604.2 298.3"/>
    <path className="rule" d="M36 240H357"/><circle className="node" cx="365" cy="240" r="5"/><text className="label" x="36" y="225">Setup</text>
    <path className="hidden" d="M647.9 276.6V280.4" style={delay("1.15s")}/>
    <path className="thread" d="M492.1 106V213.4" style={delay("0.15s")} pathLength="1"/>
    <path className="thread" d="M492.1 213.4L647.9 266.6" style={delay("0.55s")} pathLength="1"/>
    <circle className="node hot" style={delay("0.50s")} cx="492.1" cy="213.4" r="7.500"/>
    <circle className="node hot" style={delay("0.68s")} cx="544" cy="231.1" r="7.500"/>
    <circle className="node hot" style={delay("0.86s")} cx="596" cy="248.9" r="7.500"/>
    <circle className="node hot" style={delay("1.04s")} cx="647.9" cy="266.6" r="7.500"/>
    <circle className="tree" cx="492.1" cy="96" r="17"/><text className="label hot" x="528.1" y="107">Sign-up</text>
    <path className="thread" d="M647.9 440H814" style={delay("1.65s")} pathLength="1"/>
    <circle className="node hot" style={delay("1.6s")} cx="647.9" cy="440" r="7.500"/>
    <path className="thread long" d="M895.0 494V570H570V646" style={delay("2.4s")} pathLength="1"/>
    <g><rect className="box" x="814" y="386" width="162" height="108" rx="9"/><path className="line" d="M814 412H976"/><circle className="line" cx="830" cy="399" r="3"/><circle className="line" cx="843" cy="399" r="3"/><circle className="line" cx="856" cy="399" r="3"/><path className="line" d="M832 432l9 8l-9 8M854 448h22"/></g>
    <circle className="dot" style={delay("2.05s")} cx="838" cy="472" r="7"/><path className="show thread-s" style={delay("2.1s")} d="M856 472H954"/>
    <text className="label end" x="976" y="366">Their own terminal</text>
    <ellipse className="dot" style={delay("3.2s")} cx="570" cy="646" rx="17" ry="5.800"/>
    </svg>
  );
}
