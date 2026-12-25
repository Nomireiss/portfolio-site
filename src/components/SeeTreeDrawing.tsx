"use client";

import { useEffect, useRef } from "react";
import "./SeeTreeDrawing.css";

/** When each part starts drawing, read by the CSS as --d */
const delay = (d: string) => ({ "--d": d }) as React.CSSProperties;

/**
 * One tree's data passing down through four layers and reaching a single crop. Draws itself once, the first
 * time about a third of it is on screen. Without JavaScript or with reduced motion it is simply finished.
 */
export default function SeeTreeDrawing() {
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
    <svg ref={ref} className="seetree-drawing" viewBox="0 0 1000 1092" role="img" aria-label="A line runs from one tree down through four layers of data: drone imagery, sensor data, ground checks and ML health. It connects to citrus. The branches to nuts, coffee, oil palm and forestry stop short." xmlns="http://www.w3.org/2000/svg">
    <g className="grid"><path d="M0 0V1092"/><path d="M100 0V1092"/><path d="M200 0V1092"/><path d="M300 0V1092"/><path d="M400 0V1092"/><path d="M500 0V1092"/><path d="M600 0V1092"/><path d="M700 0V1092"/><path d="M800 0V1092"/><path d="M900 0V1092"/><path d="M1000 0V1092"/><path d="M0 0H1000"/><path d="M0 100H1000"/><path d="M0 200H1000"/><path d="M0 300H1000"/><path d="M0 400H1000"/><path d="M0 500H1000"/><path d="M0 600H1000"/><path d="M0 700H1000"/><path d="M0 800H1000"/><path d="M0 900H1000"/><path d="M0 1000H1000"/></g>
    <path className="line" d="M24 52V24H52M948 24H976V52M976 1040V1068H948M52 1068H24V1040"/>
    <g transform="translate(0 -90)">
    <g className="layer">
    <path className="plane" d="M585 558L870 655L585 752L300 655Z"/>
    <path className="mesh" d="M632.5 574.2L347.5 671.2M537.5 574.2L822.5 671.2M680 590.3L395 687.3M490 590.3L775 687.3M727.5 606.5L442.5 703.5M442.5 606.5L727.5 703.5M775 622.7L490 719.7M395 622.7L680 719.7M822.5 638.8L537.5 735.8M347.5 638.8L632.5 735.8"/>
    <path className="thread" d="M585 637L585 655" style={delay("1.58s")} pathLength="1"/>
    <path className="hidden" d="M585 669L585 748" style={delay("1.8s")}/>
    <ellipse className="dot" style={delay("1.7s")} cx="585" cy="655" rx="17" ry="5.800"/>
    <path className="rule" d="M36 655H292"/><circle className="node" cx="300" cy="655" r="5"/><text className="label" x="36" y="640">ML health</text></g>
    <g className="layer">
    <path className="plane" d="M585 443L870 540L585 637L300 540Z"/>
    <path className="mesh" d="M632.5 459.2L347.5 556.2M537.5 459.2L822.5 556.2M680 475.3L395 572.3M490 475.3L775 572.3M727.5 491.5L442.5 588.5M442.5 491.5L727.5 588.5M775 507.7L490 604.7M395 507.7L680 604.7M822.5 523.8L537.5 620.8M347.5 523.8L632.5 620.8"/>
    <path className="thread" d="M585 522L585 540" style={delay("1.18s")} pathLength="1"/>
    <path className="hidden" d="M585 554L585 633" style={delay("1.4s")}/>
    <ellipse className="dot" style={delay("1.3s")} cx="585" cy="540" rx="17" ry="5.800"/>
    <path className="rule" d="M36 540H292"/><circle className="node" cx="300" cy="540" r="5"/><text className="label" x="36" y="525">Ground checks</text></g>
    <g className="layer">
    <path className="plane" d="M585 328L870 425L585 522L300 425Z"/>
    <path className="mesh" d="M632.5 344.2L347.5 441.2M537.5 344.2L822.5 441.2M680 360.3L395 457.3M490 360.3L775 457.3M727.5 376.5L442.5 473.5M442.5 376.5L727.5 473.5M775 392.7L490 489.7M395 392.7L680 489.7M822.5 408.8L537.5 505.8M347.5 408.8L632.5 505.8"/>
    <path className="thread" d="M585 407L585 425" style={delay("0.78s")} pathLength="1"/>
    <path className="hidden" d="M585 439L585 518" style={delay("1.0s")}/>
    <ellipse className="dot" style={delay("0.9s")} cx="585" cy="425" rx="17" ry="5.800"/>
    <path className="rule" d="M36 425H292"/><circle className="node" cx="300" cy="425" r="5"/><text className="label" x="36" y="410">Sensor data</text></g>
    <g className="layer">
    <path className="plane" d="M585 213L870 310L585 407L300 310Z"/>
    <path className="mesh" d="M632.5 229.2L347.5 326.2M537.5 229.2L822.5 326.2M680 245.3L395 342.3M490 245.3L775 342.3M727.5 261.5L442.5 358.5M442.5 261.5L727.5 358.5M775 277.7L490 374.7M395 277.7L680 374.7M822.5 293.8L537.5 390.8M347.5 293.8L632.5 390.8"/>
    <path className="hidden" d="M585 324L585 403" style={delay("0.6s")}/>
    <ellipse className="dot" style={delay("0.5s")} cx="585" cy="310" rx="17" ry="5.800"/>
    <path className="rule" d="M36 310H292"/><circle className="node" cx="300" cy="310" r="5"/><text className="label" x="36" y="295">Drone imagery</text></g>
    <circle className="tree" cx="585" cy="218" r="36"/>
    <path className="thread" d="M585 216L585 310" style={delay("0.15s")} pathLength="1"/>
    <text className="label hot" x="639" y="229">One tree</text>
    <path className="stub" d="M585 835L893 835" style={delay("3s")}/>
    <path className="stub" d="M302 835L302 879" style={delay("3.1s")}/>
    <path className="stop" d="M285 879L319 879" style={delay("3.2s")}/>
    <path className="stub" d="M499 835L499 879" style={delay("3.22s")}/>
    <path className="stop" d="M482 879L516 879" style={delay("3.32s")}/>
    <path className="stub" d="M696 835L696 879" style={delay("3.34s")}/>
    <path className="stop" d="M679 879L713 879" style={delay("3.44s")}/>
    <path className="stub" d="M893 835L893 879" style={delay("3.46s")}/>
    <path className="stop" d="M876 879L910 879" style={delay("3.56s")}/>
    <path className="thread long" style={delay("2.1s")} pathLength="1" d="M585 752V835H105V920"/>
    <circle className="node hot" style={delay("2.3s")} cx="585" cy="835" r="6"/>
    <g className="crop hot" style={delay("2.9s")}><circle cx="105" cy="978" r="58"/><path d="M120.7 978L151.4 978M116.1 989.1L137.8 1010.8M105 993.7L105 1024.4M93.9 989.1L72.2 1010.8M89.3 978L58.6 978M93.9 966.9L72.2 945.2M105 962.3L105 931.6M116.1 966.9L137.8 945.2"/><circle cx="105" cy="978" r="2"/></g>
    <g className="crop"><path d="M354 978L355.5 982.7L356.3 987.6L356.2 992.5L355.1 997.3L352.9 1001.7L349.8 1005.6L346 1008.8L341.8 1011.4L340 1016L337.5 1020.3L334.2 1024L330.2 1026.9L325.7 1028.9L320.9 1029.9L315.9 1029.9L311 1029.2L306.7 1031.5L302 1033.2L297.1 1033.9L292.2 1033.6L287.5 1032.2L283.1 1029.9L279.3 1026.7L276 1023L271.2 1022L266.5 1020.3L262.3 1017.7L258.7 1014.3L256 1010.2L254.2 1005.6L253.3 1000.7L253.1 995.8L250.1 991.9L247.7 987.6L246.1 982.9L245.5 978L246.1 973.1L247.7 968.4L250.1 964.1L253.1 960.2L253.3 955.3L254.2 950.4L256 945.8L258.7 941.7L262.3 938.3L266.5 935.7L271.2 934L276 933L279.3 929.3L283.1 926.1L287.5 923.8L292.2 922.4L297.1 922.1L302 922.8L306.7 924.5L311 926.8L315.9 926.1L320.9 926.1L325.7 927.1L330.2 929.1L334.2 932L337.5 935.7L340 940L341.8 944.6L346 947.2L349.8 950.4L352.9 954.3L355.1 958.7L356.2 963.5L356.3 968.4L355.5 973.3Z"/><path d="M302 978L326.8 985.7L338.6 999.9M326.8 985.7L344.6 980.6M302 978L302.4 1004L292.5 1019.6M302.4 1004L312.7 1019.3M302 978L277.4 986.4L259.5 981.8M277.4 986.4L266.1 1000.9M302 978L286.4 957.2L285.3 938.8M286.4 957.2L269.1 950.9M302 978L317 956.8L334.2 950M317 956.8L317.6 938.3"/></g>
    <g className="crop"><circle cx="482" cy="930.1" r="7.500"/><circle cx="499" cy="934" r="7.500"/><circle cx="516" cy="937.9" r="7.500"/><circle cx="533" cy="938.9" r="7.500"/><circle cx="456.5" cy="953.9" r="7.500"/><circle cx="473.5" cy="951.1" r="7.500"/><circle cx="490.5" cy="952.1" r="7.500"/><circle cx="507.5" cy="956" r="7.500"/><circle cx="524.5" cy="959.9" r="7.500"/><circle cx="541.5" cy="960.9" r="7.500"/><circle cx="448" cy="975.9" r="7.500"/><circle cx="465" cy="973.1" r="7.500"/><circle cx="482" cy="974.1" r="7.500"/><circle cx="499" cy="978" r="7.500"/><circle cx="516" cy="981.9" r="7.500"/><circle cx="533" cy="982.9" r="7.500"/><circle cx="550" cy="980.1" r="7.500"/><circle cx="456.5" cy="997.9" r="7.500"/><circle cx="473.5" cy="995.1" r="7.500"/><circle cx="490.5" cy="996.1" r="7.500"/><circle cx="507.5" cy="1000" r="7.500"/><circle cx="524.5" cy="1003.9" r="7.500"/><circle cx="541.5" cy="1004.9" r="7.500"/><circle cx="465" cy="1017.1" r="7.500"/><circle cx="482" cy="1018.1" r="7.500"/><circle cx="499" cy="1022" r="7.500"/><circle cx="516" cy="1025.9" r="7.500"/></g>
    <g className="crop"><path d="M696 978Q725.3 998.9 752.8 989.5Q730.4 983.2 696 978Z"/><path d="M696 978Q705 1012.8 732.1 1023.4Q719 1004.1 696 978Z"/><path d="M696 978Q680.5 1010.5 694.5 1036Q696.9 1012.8 696 978Z"/><path d="M696 978Q663.3 992.9 657.6 1021.5Q674.3 1005.2 696 978Z"/><path d="M696 978Q661.4 968.4 638.6 986.6Q661.9 984.9 696 978Z"/><path d="M696 978Q675.6 948.4 646.5 947.7Q665.4 961.3 696 978Z"/><path d="M696 978Q699.5 942.2 677.6 923Q683.3 945.6 696 978Z"/><path d="M696 978Q721.7 952.8 717.2 924Q707.1 945 696 978Z"/><path d="M696 978Q731.9 975.2 747 950.3Q725.7 959.9 696 978Z"/><circle cx="696" cy="978" r="3"/></g>
    <g className="crop"><circle cx="866.9" cy="951.9" r="25.2"/><path d="M862.9 951.9h8m-4-4v8"/><circle cx="917.4" cy="946.7" r="19.1"/><path d="M913.4 946.7h8m-4-4v8"/><circle cx="929.5" cy="985" r="17.4"/><path d="M925.5 985h8m-4-4v8"/><circle cx="891.3" cy="991.9" r="19.1"/><path d="M887.3 991.9h8m-4-4v8"/><circle cx="854.7" cy="998.9" r="15.7"/><path d="M850.7 998.9h8m-4-4v8"/><circle cx="912.1" cy="1018" r="15.7"/><path d="M908.1 1018h8m-4-4v8"/><circle cx="880.8" cy="1023.2" r="11.3"/><path d="M876.8 1023.2h8m-4-4v8"/></g>
    <text className="name hot" x="105" y="1080">Citrus</text>
    <text className="name" x="302" y="1080">Nuts</text>
    <text className="name" x="499" y="1080">Coffee</text>
    <text className="name" x="696" y="1080">Oil palm</text>
    <text className="name" x="893" y="1080">Forestry</text>
    </g>
    </svg>
  );
}
