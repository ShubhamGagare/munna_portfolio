import { useEffect, useRef } from "react";

/** Conceptual editorial drawings (not screenshots or evidence of implemented UI). */
const ink = "#4b5348";
const green = "#cbd5b8";
const blue = "#c5d5df";
const ochre = "#e7d2a0";
const rose = "#dfc4c0";
const paper = "#faf7ec";

type ArtKind =
  | "harness" | "knowledge" | "benefits" | "learning" | "stories"
  | "erp" | "crm" | "test" | "store" | "sales" | "commerce" | "marketing"
  | "register" | "fire" | "grocery" | "access"
  | "bird" | "curio" | "atlas" | "travel" | "movement"
  | "components" | "world" | "mark"
  | "launcher" | "operator" | "lifeos" | "tourDesk" | "match" | "coding" | "edutrack" | "toggle" | "bank" | "payment";

const artByTitle: Record<string, ArtKind> = {
  "AI Software Delivery Harness":"harness",
  "Modular AI Framework":"knowledge",
  "Conversational AI for Benefits Support":"benefits",
  "TechDiveHub AI":"learning",
  "Requirements to User Stories":"stories",
  "Construction & Real Estate ERP":"erp",
  "CRM & Dynamic Form Engine":"crm",
  "VolPay Test Suite":"test",
  "Consortium":"store",
  "AI Sales Agent":"sales",
  "AI WhatsApp Commerce":"commerce",
  "AI Marketing Agent":"marketing",
  "SIMS Take Register":"register",
  "Fire Register":"fire",
  "Big Market":"grocery",
  "Website Accessibility Evaluator":"access",
  "Curio":"curio",
  "Weave Atlas":"atlas",
  "HandCraftUI":"components",
  "My little world":"world",
  "SG personal mark":"mark",
  "Chivoo Launcher":"launcher",
  "Chivoo Operator Lab":"operator",
  "Life OS":"lifeos",
  "Ritika Tour Desk":"tourDesk",
  "Marathi Matrimony":"match",
  "Coding Mastery":"coding",
  "EduTrack":"edutrack",
  "IntelliToggle":"toggle",
  "Bank Dashboard":"bank",
  "Payment MERN":"payment",
};
function getArt(title:string):ArtKind {
  if (artByTitle[title]) return artByTitle[title];
  if (title.startsWith("Bhai")) return "bird";
  if (title.startsWith("Curio")) return "curio";
  if (title.startsWith("Ritika Tours")) return "travel";
  if (title.includes("Physiocare")) return "movement";
  throw new Error("Missing illustration for portfolio card: " + title);
}

function Page({x=0,y=0,w=38,h=52,fill=paper}: {x?:number;y?:number;w?:number;h?:number;fill?:string}) {
  return <g transform={`translate(${x} ${y})`}><path d={`M2 1 L${w-10} 0 L${w} 10 L${w-1} ${h} L0 ${h-2} Z`} fill={fill}/><path d={`M${w-10} 0 l-1 11 l11 -1`} fill="none"/><path d={`M7 19 h${w-14} M7 26 h${w-17} M7 33 h${w-15}`} fill="none" opacity=".72"/></g>;
}
function Star({x,y,s=1}:{x:number;y:number;s?:number}){return <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -5 Q1 -1 5 0 Q1 1 0 5 Q-1 1 -5 0 Q-1 -1 0 -5" fill={ochre} strokeWidth=".8"/>;}
function Leaf({x,y,s=1}:{x:number;y:number;s?:number}){return <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 14 Q8 5 7 -6 M3 7 Q-9 7 -9 -1 Q-2 -3 4 5 M6 0 Q6 -10 14 -12 Q17 -2 6 0" fill={green}/></g>;}
function Phone({x=0,y=0,w=43,h=72}:{x?:number;y?:number;w?:number;h?:number}){return <g transform={`translate(${x} ${y})`}><path d={`M6 0 H${w-6} Q${w} 0 ${w} 6 V${h-6} Q${w} ${h} ${w-6} ${h} H6 Q0 ${h} 0 ${h-6} V6 Q0 0 6 0Z`} fill={paper}/><path d={`M4 11 H${w-4} V${h-11} H4Z`} fill={blue} opacity=".45"/><path d={`M${w/2-5} 5 h10 M${w/2-3} ${h-5} h6`} fill="none"/></g>;}
function Bubble({x,y,w=36,h=25,fill=paper}: {x:number;y:number;w?:number;h?:number;fill?:string}){return <g transform={`translate(${x} ${y})`}><path d={`M4 0 H${w-4} Q${w} 0 ${w} 4 V${h-4} Q${w} ${h} ${w-4} ${h} H14 L6 ${h+6} L7 ${h} H4 Q0 ${h} 0 ${h-4} V4 Q0 0 4 0Z`} fill={fill}/><path d={`M7 8 H${w-7} M7 14 H${w-12}`} fill="none"/></g>;}
function Box({x,y,s=1}:{x:number;y:number;s?:number}){return <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 8 18 1 35 9 35 30 18 38 0 29Z" fill={ochre}/><path d="M0 8 18 17 35 9M18 17v21M9 5l18 9v8l-5-2v-7" fill="none"/></g>;}
function Person({x,y,fill=green}:{x:number;y:number;fill?:string}){return <g transform={`translate(${x} ${y})`}><circle cx="0" cy="-17" r="5" fill={ochre}/><path d="M-6 -9 Q0 -13 6 -9 L7 4 -7 4Z" fill={fill}/><path d="M-3 4l-2 9 M3 4l2 9 M-5 -8l-7 8 M5 -8l7 8" fill="none"/></g>;}
function Check({x,y,s=1}:{x:number;y:number;s?:number}){return <path d="M0 4 l4 4 l8 -10" transform={`translate(${x} ${y}) scale(${s})`} stroke="#667c5b" strokeWidth="2.2" fill="none"/>;}
function Pencil({x,y,angle=0}:{x:number;y:number;angle?:number}){return <g transform={`translate(${x} ${y}) rotate(${angle})`}><path d="M0 0 L8 0 L8 35 L4 43 L0 35Z" fill={ochre}/><path d="M0 6h8M0 35h8M4 43v-4" fill="none"/></g>;}

function Scene({kind}:{kind:ArtKind}){
  switch(kind) {
    case "harness": return <><Page x={27} y={25} w={34} h={47} fill={rose}/><Page x={18} y={37} w={34} h={50}/><path d="M62 36 Q78 36 87 48M57 63Q77 66 87 58" strokeDasharray="3 3" fill="none"/><path d="M81 27 H128 L111 59 V76 L99 82 V60Z" fill={green}/><path d="M128 55 Q142 57 151 43" strokeDasharray="3 3" fill="none"/><path d="M147 37 Q160 31 172 37 V54 Q168 69 159 74 Q148 66 147 54Z" fill={blue}/><Check x={153} y={50}/><Star x={133} y={23}/><Leaf x={162} y={83} s={.6}/></>;
    case "knowledge": return <><path d="M95 57 34 32 M95 57 154 28 M95 57 155 81 M95 57 30 82" fill="none" strokeDasharray="3 3"/><Page x={20} y={11} w={30} h={40} fill={rose}/><g transform="translate(144 12)"><ellipse cx="12" cy="7" rx="13" ry="6" fill={blue}/><path d="M-1 7v19q13 10 26 0V7M-1 16q13 10 26 0" fill={blue}/><ellipse cx="12" cy="7" rx="13" ry="6" fill={paper}/></g><circle cx="30" cy="82" r="13" fill={ochre}/><path d="M24 82l4 4 8 -9" fill="none"/><g transform="translate(143 70)"><rect width="25" height="23" rx="4" fill={green}/><path d="M6 6h13M6 12h13M6 18h8" fill="none"/></g><path d="M84 38 Q96 30 108 39 L116 53 110 72 96 80 79 70 75 52Z" fill={green}/><circle cx="89" cy="53" r="4" fill={paper}/><circle cx="104" cy="53" r="4" fill={paper}/><path d="M90 64q6 6 13 0M94 38v-6" fill="none"/><Star x={123} y={18}/></>;
    case "benefits": return <><Phone x={43} y={15} w={48} h={77}/><Bubble x={22} y={34} w={43} h={26} fill={green}/><Bubble x={75} y={48} w={49} h={29} fill={blue}/><path d="M134 35 Q150 29 167 35V58 Q164 74 151 81 Q137 72 134 58Z" fill={ochre}/><path d="M146 52v-5q5-9 10 0v5" fill="none"/><rect x="143" y="52" width="16" height="12" rx="2" fill={paper}/><circle cx="151" cy="58" r="1.5" fill={ink}/><Star x={171} y={22}/><path d="M16 98h157" opacity=".4" fill="none"/></>;
    case "learning": return <><path d="M30 46 Q61 32 95 53 Q132 34 160 43 L156 86 Q120 75 95 92 Q65 75 34 86Z" fill={paper}/><path d="M95 53v39 M42 56q23-9 43 0 M42 64q23-9 43 0 M107 57q23-11 42-7 M107 65q23-10 40-7" fill="none"/><path d="M42 40 Q49 22 71 28 Q91 35 116 24 T150 12" fill="none" strokeDasharray="3 3"/><path d="M70 28v-18l18 7-18 4 M149 13V2l13 6-13 3" fill={rose}/><Star x={22} y={27}/><Leaf x={163} y={77} s={.65}/></>;
    case "stories": return <><Page x={18} y={27} w={48} h={58} fill={blue}/><Pencil x={50} y={13} angle={35}/><path d="M78 54h17 m-6 -5 6 5 -6 5" fill="none"/>{[0,1,2].map(i=><g key={i} transform={`translate(103 ${21+i*24})`}><path d="M3 0h54l1 17H1Z" fill={[green,ochre,rose][i]}/><circle cx="8" cy="8" r="3" fill={paper}/><path d="M16 6h33 M16 11h22" fill="none"/></g>)}<Star x={169} y={15}/></>;
    case "erp": return <><path d="M20 90h151M30 90V58h34v32M67 90V44h36v46M109 90V67h35v23" fill={blue}/><path d="M35 64h7v9h-7z M50 64h7v9h-7z M74 51h8v9h-8z M90 51h8v9h-8z M74 68h8v9h-8z M90 68h8v9h-8z M116 73h9v9h-9z M132 73h7v9h-7z" fill={paper}/><path d="M44 56V13 M37 13h103l-21-10H78L44 13 M44 13L70 3 M50 20H139 M102 20v19l-4 4v6" fill="none"/><path d="M141 13v7H43 M44 22l-7 8 7 6 -7 8 7 8" fill="none"/><path d="M91 49l13 -4 7 5 -1 13H91Z" fill={ochre}/><Box x={150} y={61} s={.62}/><Leaf x={14} y={81} s={.6}/></>;
    case "crm": return <><path d="M39 18l98 -1 2 74-102 1Z" fill={paper}/><path d="M39 30h98" fill="none"/><circle cx="46" cy="24" r="2" fill={rose}/><circle cx="53" cy="24" r="2" fill={ochre}/><circle cx="60" cy="24" r="2" fill={green}/><path d="M49 40h22 M49 45h60v11H49Z M49 64h21 M49 70h35v9H49Z" fill="none"/><rect x="99" y="69" width="24" height="10" rx="5" fill={green}/><circle cx="117" cy="74" r="3" fill={paper}/><Pencil x={148} y={38} angle={21}/><path d="M21 46h9 M25.5 41v10" fill="none"/><Star x={157} y={18}/></>;
    case "test": return <><path d="M58 9h65v88H57Z" fill={paper}/><rect x="77" y="4" width="27" height="12" rx="3" fill={blue}/>{[0,1,2].map(i=><g key={i} transform={`translate(68 ${30+i*19})`}><rect width="10" height="10" rx="1" fill={green}/><Check x={0} y={2} s={.7}/><path d="M17 2h30 M17 8h22" fill="none"/></g>)}<circle cx="142" cy="66" r="18" fill={ochre}/><path d="M138 55v21 M134 57q15-5 15 2t-14 5 3 10h10" fill="none"/><Star x={35} y={25}/><path d="M32 76l12-8 M33 85l15-3" fill="none"/></>;
    case "store": return <><path d="M38 39h109v56H38Z" fill={paper}/><path d="M29 39l10-24h107l13 24" fill={blue}/><path d="M29 39q0 15 19 12 18 11 37 0 18 11 36 0 20 9 38 -12" fill={rose}/><path d="M48 15l-7 27 M66 15l-4 28 M90 15v29 M113 15l4 28 M135 15l8 27" fill="none"/><path d="M54 66h35v29H54Z M104 64h32v18h-32z" fill={green}/><Box x={135} y={72} s={.7}/><Box x={147} y={55} s={.46}/><Leaf x={22} y={83} s={.7}/></>;
    case "sales": return <><path d="M21 76q11 0 17-18l11 15 13-25 14 34 10-30 13 14" fill="none"/><rect x="44" y="17" width="25" height="42" rx="13" fill={green}/><path d="M37 45v7q1 15 20 16t20-16v-7M57 68v13M45 81h24" fill="none"/><rect x="109" y="31" width="59" height="55" rx="5" fill={paper}/><path d="M109 43h59 M123 27v9 M155 27v9" fill="none"/><path d="M121 52h9v9h-9z M140 52h9v9h-9z M121 68h9v9h-9z" fill={blue}/><Check x={140} y={69}/><Star x={171} y={20}/></>;
    case "commerce": return <><Phone x={33} y={15} w={54} h={75}/><Bubble x={23} y={28} fill={green}/><Bubble x={68} y={46} w={42} h={26} fill={paper}/><path d="M117 49h40l5 41h-50Z" fill={ochre}/><path d="M127 50V40q10 -17 21 0v10" fill="none"/><path d="M127 67l8 8 14-17" fill="none"/><path d="M99 81h9" strokeDasharray="2 3" fill="none"/><Leaf x={173} y={86} s={.5}/></>;
    case "marketing": return <><path d="M23 52l38-18 21-15v55L61 61 23 61Z" fill={rose}/><path d="M43 61l7 24h11l-5-24M82 34q15 12 0 24M99 34l12-9M101 52h14M99 66l12 9" fill="none"/><rect x="122" y="44" width="49" height="44" rx="3" fill={paper}/><path d="M131 72V62h7v10 M143 72V55h7v17 M155 72V49h7v23" fill={green}/><path d="M129 79h34" fill="none"/><Star x={130} y={18}/><Leaf x={177} y={86} s={.55}/></>;
    case "register": return <><path d="M48 21h75v74H48Z" fill={paper}/><rect x="68" y="12" width="34" height="15" rx="4" fill={ochre}/>{[0,1,2].map(i=><g key={i} transform={`translate(60 ${37+i*18})`}><circle cx="4" cy="4" r="4" fill={rose}/><path d="M13 1h30 M13 8h22" fill="none"/><Check x={47} y={1} s={.72}/></g>)}<Pencil x={137} y={44} angle={19}/><Star x={23} y={32}/></>;
    case "fire":return <><path d="M20 48l32-20 31 20v37H20Z" fill={blue}/><path d="M20 48h63 M29 58h13v11H29Z M60 57h13v12H60Z M46 65h12v20H46Z" fill={paper}/><path d="M91 86h80M157 86V23l23 9-23 9" fill={green}/><Person x={111} y={70}/><Person x={134} y={81} fill={rose}/><path d="M83 52q14 6 18 7" strokeDasharray="3 3" fill="none"/><Star x={103} y={18}/></>;
    case "grocery": return <><path d="M38 52l17 41h80l16 -41Z" fill={ochre}/><path d="M54 51q5 -43 41 -42t39 42" fill="none"/><path d="M56 66l7 20 M77 65l3 23 M104 65v23 M127 65l-5 21" opacity=".75" fill="none"/><path d="M60 52q-10 -14 4 -24q14 -9 24 8l4 16" fill={green}/><circle cx="99" cy="43" r="14" fill={rose}/><path d="M101 28q4-8 10-5" fill="none"/><path d="M116 51q-8-26 8-29q21 8 11 29" fill={blue}/><Star x={152} y={24}/></>;
    case "access":return <><path d="M26 55Q62 16 99 55 64 94 26 55Z" fill={paper}/><circle cx="62" cy="55" r="15" fill={blue}/><circle cx="62" cy="55" r="6" fill={ink}/><path d="M114 21h57v66h-57Z" fill={paper}/><path d="M121 31h43v20h-43Z" fill={ink}/><path d="M129 45l7-11 6 11M132 41h8" stroke={paper} fill="none"/><path d="M147 41h12 M122 61h26 M122 69h16" fill="none"/><Check x={148} y={70}/><Star x={33} y={17}/></>;
    case "bird": return <><Phone x={76} y={13} w={50} h={79}/><path d="M88 46q12-22 25 0" stroke={ink} fill="none"/><path d="M88 65h25 M92 72h17" fill="none"/><g transform="translate(32 32)"><path d="M17 11C2 14-1 43 21 43 45 44 49 30 34 17Q34 1 22 1Z" fill={ochre}/><path d="M18 24q-13 12 9 13l8-9" fill={green}/><circle cx="29" cy="11" r="1.7" fill={ink}/><path d="M36 13l7 3-7 3M19 43l-3 6 M27 43l5 6" fill="none"/></g><Bubble x={135} y={29} w={34} h={24} fill={rose}/><Star x={149} y={70}/></>;
    case "curio":return <><path d="M28 25q6-9 15 -8l92 5 1 70-99-2q-10-2-9-12Z" fill={paper}/><path d="M44 24h74v12H44Z" fill={blue}/><path d="M45 44h29v25H45Z" fill={green}/><path d="M82 43h35 M82 50h35 M82 57h27 M82 64h35 M45 77h72" fill="none"/><circle cx="140" cy="62" r="21" fill={ochre} fillOpacity=".6"/><circle cx="140" cy="62" r="15" fill="none"/><path d="M154 77l17 17" strokeWidth="5" strokeLinecap="round"/><Star x={22} y={14}/></>;
    case "atlas":return <><path d="M22 23l47 13 48-15 47 12v59l-47-11-48 15-47-13Z" fill={green}/><path d="M69 36v60 M117 21v60" fill="none"/><path d="M32 62Q52 42 69 62t48-10q20-13 36 9" fill="none" strokeDasharray="4 4"/><circle cx="32" cy="62" r="4" fill={rose}/><circle cx="69" cy="62" r="4" fill={ochre}/><circle cx="117" cy="52" r="4" fill={blue}/><circle cx="153" cy="61" r="4" fill={rose}/><circle cx="140" cy="23" r="15" fill={paper} fillOpacity=".7"/><path d="M151 34l15 15" strokeWidth="4"/><path d="M135 23h10 M140 18v10" fill="none"/><Star x={46} y={14}/></>;
    case "travel":return <><path d="M16 82Q28 55 49 71T83 69 115 55 171 78" fill="none" strokeDasharray="4 4"/><path d="M21 77l12 -22 12 22 M33 62l-9 15 10 7" fill={green}/><path d="M127 74Q142 34 144 23 M144 23q-22-5-26 10 12-4 25-7 20-14 32 1-17-5-29 2 16 2 12 15-6-11-15-13" fill={green}/><path d="M20 34l39-8 12-17 7 1-5 16 19 10-4 4-25-6-14 8-7-2 13-10-27 8Z" fill={blue}/><path d="M59 88l10-10 15 3 8 7" fill={ochre}/><circle cx="72" cy="89" r="4" fill={paper}/><circle cx="86" cy="89" r="4" fill={paper}/><Star x={103} y={18}/></>;
    case "movement":return <><path d="M19 92h149" fill="none"/><circle cx="71" cy="16" r="9" fill={ochre}/><path d="M68 27q9-5 14 4l7 29-17 5-12-28Z" fill={blue}/><path d="M64 33L44 50l-17-6 M79 33l22 13 14-11 M72 63l-14 28 M87 60l22 30" fill="none" strokeWidth="4"/><path d="M37 26q10-8 22-6 M31 29l6 -4 1 7" fill="none" strokeDasharray="3 3"/><path d="M133 30h36v44h-36Z" fill={paper}/><path d="M151 39v25 M141 51h20" stroke="#6a866b" strokeWidth="4"/><Leaf x={119} y={87} s={.65}/></>;
    case "components":return <><g transform="translate(30 29) rotate(-6)"><path d="M0 0l86 -2 2 62L1 64Z" fill={paper}/><path d="M9 12h61 M9 21h39 M10 35h56v17H10Z" fill={blue}/><path d="M20 43h37" fill="none"/></g><g transform="translate(98 13) rotate(6)"><path d="M0 0h59v54H1Z" fill={green}/><circle cx="12" cy="13" r="5" fill={ochre}/><path d="M24 11h24 M11 23h36 M11 32h31" fill="none"/><path d="M12 42q6-6 12 0t12 0" fill="none"/></g><Pencil x={153} y={58} angle={37}/><Star x={26} y={15}/></>;
    case "world":return <><circle cx="82" cy="51" r="29" fill={ochre}/><circle cx="82" cy="51" r="23" fill={paper}/><path d="M82 23v5 M82 74v5 M53 51h6 M105 51h6" fill="none"/><path d="M75 59l7-23 8 23-8-5Z" fill={rose}/><path d="M126 72q-16-20 8-35 22 1 18 19-2 7-10 12l-1 7Z" fill={green}/><path d="M132 75h13 M134 79h9 M126 34l-4-5 M147 32l2-6 M155 43l7-2" fill="none"/><Leaf x={43} y={78}/><Star x={111} y={11}/></>;
    case "launcher": return <><Phone x={68} y={9} w={53} h={90}/><path d="M83 84a29 29 0 0 1 0-58M86 32h25M89 46h18M89 59h22" fill="none"/><circle cx="83" cy="28" r="3" fill={ochre}/><circle cx="78" cy="45" r="3" fill={green}/><circle cx="80" cy="63" r="3" fill={rose}/><circle cx="96" cy="79" r="6" fill={blue}/><path d="M38 37q-14 15 0 30M43 42q-8 9 0 18 M50 46q-4 6 0 10" fill="none"/><Star x={143} y={26}/><Leaf x={145} y={82}/></>;
    case "operator": return <><Phone x={37} y={11} w={52} h={85}/><path d="M48 29h30v12H48Z M48 48h30v12H48Z M48 67h30v12H48Z" fill={green}/><Check x={54} y={51} s={.9}/><path d="M100 51h16" strokeDasharray="3 3" fill="none"/><path d="M119 58l8-20q4-7 8-1l-2 18 9-9q5-4 7 2l-6 13 11-4q5-1 5 5l-9 13-18 9-14-11Z" fill={ochre}/><path d="M126 37q0-13 12-17 M144 20l4-6M151 30h9" fill="none"/><Star x={109} y={21}/></>;
    case "lifeos":return <><path d="M22 28h84v65H22Z" fill={paper}/><path d="M22 42h84 M37 22v12M89 22v12" fill="none"/>{[0,1,2].map(i=><g key={i} transform={`translate(31 ${51+i*12})`}><rect width="9" height="9" rx="2" fill={green}/><Check x={0} y={2} s={.65}/><path d="M16 4h48" fill="none"/></g>)}<circle cx="142" cy="54" r="29" fill={blue}/><circle cx="142" cy="54" r="22" fill={paper}/><path d="M136 63l6-25 8 12-8 8Z" fill={rose}/><path d="M142 27v7 M165 54h4 M142 77v4" fill="none"/><Star x={114} y={12}/></>;
    case "tourDesk":return <><path d="M28 23h115v68H28Z" fill={paper}/><path d="M28 37h115 M41 17v13M128 17v13" fill="none"/><path d="M39 47h53v32H39Z" fill={green}/><path d="M45 70q7-14 18-9T86 53" strokeDasharray="3 3" fill="none"/><circle cx="46" cy="69" r="3" fill={rose}/><circle cx="85" cy="54" r="3" fill={rose}/><path d="M101 48h32 M102 56h23 M101 67h32 M101 75h19" fill="none"/><g transform="translate(132 64) rotate(12)"><path d="M0 0h33v24l-33 0Z" fill={ochre}/><path d="M25 0v24" strokeDasharray="2 2" fill="none"/><path d="M6 7h16 M6 13h11" fill="none"/></g><Star x={168} y={27}/></>;
    case "match":return <><path d="M30 18h54v72H30Z M104 18h54v72h-54Z" fill={paper}/><circle cx="57" cy="38" r="10" fill={ochre}/><path d="M43 60q14-18 28 0v10H43Z" fill={green}/><circle cx="131" cy="38" r="10" fill={ochre}/><path d="M117 60q14-18 28 0v10h-28Z" fill={rose}/><path d="M40 78h33 M114 78h33" fill="none"/><path d="M87 48q-8-10-14-1t14 18q23-12 14-18t-14 1Z" fill={rose}/><Star x={94} y={14}/></>;
    case "coding":return <><path d="M18 34q36-12 72 10 39-22 79 -10l-3 54q-38-4-76 11-37-15-69-11Z" fill={paper}/><path d="M90 44v55 M29 48q22-5 49 6M29 58q22-5 49 6M29 68q22-5 49 6M103 52q25-10 48-8" fill="none"/><path d="M117 61l-9 8 9 8 M137 61l9 8-9 8M131 57l-8 23" stroke="#466c83" strokeWidth="2" fill="none"/><Pencil x={70} y={8} angle={28}/><Star x={160} y={13}/></>;
    case "edutrack":return <><path d="M20 49l29-26 28 26v38H20Z" fill={ochre}/><path d="M33 58h12v12H33Z M52 58h12v12H52Z M44 74h11v13" fill={paper}/><path d="M87 28h79v55H87Z M79 83h94l-7 8H87Z" fill={blue}/><path d="M97 38h59v35H97Z" fill={paper}/><path d="M103 45h25 M103 54h45 M103 62h34" fill="none"/><circle cx="147" cy="44" r="5" fill={green}/><Star x={148} y={15}/></>;
    case "toggle":return <><path d="M31 21h124v70H31Z" fill={paper}/><path d="M31 34h124" fill="none"/>{[0,1,2].map(i=><g key={i} transform={`translate(43 ${44+i*14})`}><path d="M0 4h41" fill="none"/><rect x="68" width="28" height="9" rx="4.5" fill={i===1?blue:green}/><circle cx={i===1?73:91} cy="4.5" r="3" fill={paper}/></g>)}<path d="M164 24h7v55h-7z M164 31h7 M164 40h7 M164 49h7 M164 58h7 M164 67h7" fill={ochre}/><Star x={18} y={24}/></>;
    case "bank":return <><path d="M18 40l35-23 34 23Z M22 42h61v6H22Z M27 76h50v7H27Z M32 48v28M45 48v28M59 48v28M72 48v28" fill={ochre}/><path d="M98 23h73v66H98Z" fill={paper}/><path d="M98 34h73 M107 74h54" fill="none"/><path d="M111 70V58h9v12 M128 70V48h9v22 M145 70V39h9v31" fill={green}/><Star x={92} y={13}/></>;
    case "payment":return <><path d="M25 23h61v67H25Z" fill={paper}/><path d="M31 31h49v11H31Z" fill={blue}/><circle cx="55" cy="63" r="13" fill={ochre}/><path d="M50 56h10m-10 5h10m-9-6q7 6 0 10l8 6" fill="none"/><path d="M94 46h24l-7-6M118 46l-7 6M116 69H92l6-6M92 69l6 6" fill="none"/><path d="M127 44h39v39h-39Z" fill={green}/><path d="M135 54h23 M135 61h23 M135 68h12" fill="none"/><Check x={150} y={70}/><Star x={155} y={19}/></>;
    case "mark":return <><path d="M37 18h98v72H37l-1-71Z" fill={paper}/><path d="M45 27h83v54H45Z" strokeDasharray="2 3" fill="none"/><path d="M70 40q-20 -7-21 6 0 8 12 9t12 11q-4 13-25 3 M107 40q-24 -6-25 14 0 22 25 18l1-17H96" fill="none" strokeWidth="2.4"/><Pencil x={146} y={31} angle={19}/><Star x={23} y={38}/></>;
  }
}

export function ProjectIllustration({title, className=""}:{title:string;className?:string}){
  const kind = getArt(title);
  return <svg className={`wm-project-art ${className}`} data-art={kind} viewBox="0 0 190 108" aria-hidden="true" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 91 Q43 85 78 95 T177 90" stroke="#9b9d8866" strokeWidth="1"/>
    <g stroke={ink} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round"><Scene kind={kind}/></g>
  </svg>;
}

const routePath = "M 2 21 C 32 7 62 12 92 23 C 165 50 233 52 296 40 C 365 25 436 60 500 45 C 568 30 639 15 704 27 C 770 38 854 45 908 12 C 943 2 971 5 998 4";
function Cyclist(){return <g transform="translate(-21 -30)" stroke={ink} strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
  <circle cx="7" cy="23" r="7" fill={paper}/><circle cx="37" cy="23" r="7" fill={paper}/><path d="M7 23l10-14 9 14H7l13-2 6 2 7-15 4 15M30 8l-2-5h9M13 9h8" fill="none"/>
  <circle cx="26" cy="1" r="4.5" fill="#ddc69a"/><path d="M21 0q0 -7 8-5l3 3-7 2" fill={green}/><path d="M23 6l-7 8 7 4 5-9 4-3-5-2Z" fill={rose}/><path d="M27 7l5 7 5-5 M20 17l-2 7 7-1 M15 15l-2-1" fill="none" strokeWidth="1.8"/>
  <path d="M0 7h8 M-4 12h7" fill="none" stroke="#929683" strokeWidth=".8"/>
</g>;}
export function RouteLandmark({kind}:{kind:"tree"|"book"|"hills"|"leaf"|"cycle"}){
  return <svg viewBox="0 0 56 44" aria-hidden="true" fill="none" stroke={ink} strokeWidth="1.25" strokeLinejoin="round" strokeLinecap="round">
    {kind === "cycle"?<g transform="translate(28 39) scale(.98)"><Cyclist/></g>:kind==="tree"?<g transform="translate(28 34)"><path d="M0 0v-25 M0 -28q-16 0-13 11 1 9 13 6 13 4 14-7 0-10-14-10Z" fill={green}/><path d="M-14 3q14-5 28 0 M0 -10v12" fill="none"/></g>:kind==="book"?<g transform="translate(7 10)"><path d="M0 3Q10-2 21 4Q33-2 42 3V25q-12 -5 -21 1Q11 20 0 25Z" fill={ochre}/><path d="M21 4v22M7 8h9M7 13h9M27 8h9M27 13h9" fill="none"/></g>:kind==="hills"?<g transform="translate(4 6)"><circle cx="36" cy="6" r="5" fill={ochre}/><path d="M0 28 13 9 23 25 32 16 47 28Z" fill={blue}/><path d="M9 16l4-7 5 8" fill={paper}/><path d="M3 33h44" fill="none"/></g>:<g transform="translate(27 27) scale(1.25)"><Leaf x={0} y={0}/></g>}
  </svg>;
}

export function WorkRoute(){
  const route = useRef<SVGSVGElement>(null);
  const path = useRef<SVGPathElement>(null);
  const rider = useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const svg=route.current, line=path.current, element=rider.current;
    const grid=svg?.parentElement;
    if(!svg || !line || !element || !grid) return;
    const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile=window.matchMedia("(max-width: 760px)");
    const clamp=(v:number)=>Math.max(0,Math.min(1,v));
    let frame=0;
    const update=()=>{
      frame=0;
      const rect=grid.getBoundingClientRect();
      const viewport=window.innerHeight;
      let progress:number, x:number, y:number;
      if(mobile.matches){
        // The visible mobile route is the left rail; follow a fixed
        // reading position through every branch, including expanded cards.
        const start=32, end=Math.max(start,rect.height-40);
        progress=motion.matches ? 0 : clamp((viewport*.48-rect.top-start)/Math.max(1,end-start));
        x=8;
        y=start+progress*(end-start);
      } else {
        const bounds=svg.getBoundingClientRect();
        const trackY=bounds.top+bounds.height*.58;
        // Cross the winding route while it travels through the viewport.
        // No time-based animation: the same scroll position yields the same bike position.
        progress=motion.matches ? 0 : clamp((viewport*.89-trackY)/(viewport*.74));
        const total=line.getTotalLength();
        const point=line.getPointAtLength(total*(.055+progress*.89));
        const matrix=svg.getScreenCTM();
        if(!matrix) return;
        const place=new DOMPoint(point.x,point.y).matrixTransform(matrix);
        x=place.x-rect.left;
        y=place.y-rect.top;
      }
      element.style.setProperty("--rider-x",`${x}px`);
      element.style.setProperty("--rider-y",`${y}px`);
      element.dataset.progress=progress.toFixed(4);
      element.dataset.reduced=String(motion.matches);
    };
    const schedule=()=>{if(!frame) frame=requestAnimationFrame(update);};
    const resize=new ResizeObserver(schedule);
    resize.observe(grid);
    window.addEventListener("scroll",schedule,{passive:true});
    window.addEventListener("resize",schedule,{passive:true});
    motion.addEventListener("change",schedule);
    mobile.addEventListener("change",schedule);
    update();
    return ()=>{
      if(frame) cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll",schedule);
      window.removeEventListener("resize",schedule);
      motion.removeEventListener("change",schedule);
      mobile.removeEventListener("change",schedule);
    };
  },[]);
  return <><svg ref={route} className="wm-map-path" viewBox="0 -34 1000 114" preserveAspectRatio="none" aria-hidden="true">
    <path ref={path} d={routePath} fill="none" stroke="currentColor" strokeWidth="1.8" vectorEffect="non-scaling-stroke" strokeLinecap="round"/>
    <path d="M 2 23 C 32 9 62 14 92 25 C 165 52 233 54 296 42 C 365 27 436 62 500 47 C 568 32 639 17 704 29 C 770 40 854 47 908 14 C 943 4 971 7 998 6" fill="none" stroke="currentColor" strokeWidth=".8" opacity=".34" vectorEffect="non-scaling-stroke"/>
    <g stroke={ink} strokeWidth="1.05" strokeLinecap="round" strokeLinejoin="round">
      <g transform="translate(190 41)"><path d="M0 0v-24 M0 -27q-14 -2-12 10t12 8q14 3 13-8t-13-10Z" fill={green}/><path d="M0 -9V1" fill="none"/></g>
      <g transform="translate(397 41)"><path d="M0 0v-26 M-11-24h21l5 5-5 5h-21Z" fill={ochre}/><path d="M-6 -19h13" fill="none"/></g>
      <g transform="translate(605 25)"><path d="M-12 0 1 -17 12 0Z M1 -17l9 9-4 2-5-9" fill={blue}/><path d="M-15 1h31" fill="none"/><circle cx="15" cy="-20" r="4" fill={ochre}/></g>
      <Leaf x={803} y={27} s={.95}/>
      <Star x={35} y={-3} s={.75}/>
    </g>
  </svg><div className="wm-route-rider" ref={rider} aria-hidden="true"><img src="/work-map-art/cyclist.webp" alt="" width={720} height={480} draggable={false}/></div></>;
}
