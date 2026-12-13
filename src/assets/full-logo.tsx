import * as React from "react";
const LogoComponent = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 360 100"
    width={360}
    height={100}
    fill="none"
    {...props}
  >
    <g transform="translate(20, 14)">
      <path
        d="M 58 14 A 30 28 -12 1 0 64 42"
        stroke="#17eb33"
        strokeWidth={6.5}
        strokeLinecap="round"
      />
      <circle cx={36} cy={24} r={5.5} fill="#0F172A" />
      <circle cx={25} cy={43} r={5.5} fill="#0F172A" />
      <circle cx={47} cy={43} r={5.5} fill="#0F172A" />
    </g>
    <text
      x={106}
      y={59}
      fontFamily="system-ui, -apple-system, &amp;#39;Segoe UI&amp;#39;, Roboto, Helvetica, Arial, sans-serif"
      fontSize={30}
      fontWeight={800}
      letterSpacing="-0.03em"
      fill="#0F172A"
    >
      {"\n    lazy circle\n  "}
    </text>
  </svg>
);
export default LogoComponent;