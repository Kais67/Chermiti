// Illustration d'accueil « cour d'école » (SVG, sans image externe) : école, soleil, nuages, arbre, enfants, livre, crayon.
export default function Illustration(){return<svg className="illustration" viewBox="0 0 400 270" role="img" aria-label="Une école, des enfants qui jouent et un grand soleil">
 <defs><linearGradient id="ciel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe6ff"/><stop offset="1" stopColor="#fff6d6"/></linearGradient></defs>
 <rect width="400" height="270" rx="26" fill="url(#ciel)"/>
 <g className="soleil-g"><circle cx="330" cy="58" r="30" fill="#ffd23f"/>{[0,45,90,135,180,225,270,315].map(a=><line key={a} x1="330" y1="58" x2={330+48*Math.cos(a*Math.PI/180)} y2={58+48*Math.sin(a*Math.PI/180)} stroke="#ffd23f" strokeWidth="5" strokeLinecap="round" opacity=".55"/>)}</g>
 <g fill="#fff"><ellipse cx="70" cy="52" rx="34" ry="14"/><ellipse cx="96" cy="44" rx="24" ry="14"/><ellipse cx="190" cy="34" rx="28" ry="11"/><ellipse cx="210" cy="28" rx="20" ry="11"/></g>
 <path d="M0 215 Q100 175 200 205 T400 195 V270 H0Z" fill="#7ed08a"/><path d="M0 238 Q120 210 230 232 T400 226 V270 H0Z" fill="#5bbf6e"/>
 <g><rect x="110" y="115" width="150" height="90" rx="6" fill="#f26a4b"/><polygon points="100,118 185,70 270,118" fill="#c9381f"/><rect x="178" y="48" width="3" height="28" fill="#6b4b2a"/><polygon points="181,48 205,56 181,64" fill="#2f6fb5"/>
  <rect x="168" y="152" width="34" height="53" rx="4" fill="#7a4a21"/><circle cx="195" cy="180" r="2.5" fill="#ffd23f"/>
  {[[124,134],[216,134],[124,168],[216,168]].map(([x,y],i)=><g key={i}><rect x={x} y={y} width="30" height="26" rx="3" fill="#bfe6ff" stroke="#fff" strokeWidth="3"/><line x1={x+15} y1={y} x2={x+15} y2={y+26} stroke="#fff" strokeWidth="2"/></g>)}
  <rect x="150" y="104" width="70" height="14" rx="4" fill="#ffd23f"/><text x="185" y="115" fontSize="10" fontWeight="800" textAnchor="middle" fill="#1b2b5a">ÉCOLE</text></g>
 <g><rect x="48" y="170" width="9" height="40" fill="#8a5a2b"/><circle cx="52" cy="160" r="26" fill="#3fa65a"/><circle cx="38" cy="172" r="16" fill="#4cb96a"/><circle cx="68" cy="172" r="16" fill="#4cb96a"/></g>
 {[[292,222,'#f26a4b'],[324,226,'#2f6fb5'],[356,220,'#7a55b3']].map(([x,y,c],i)=><g key={i} className={'enfant e'+i}><circle cx={x} cy={y-26} r="9" fill="#ffd9b0"/><path d={`M${x-9} ${y-30} q9 -12 18 0`} fill={['#5a3b1f','#222','#a0522d'][i]}/><rect x={x-9} y={y-17} width="18" height="22" rx="7" fill={c}/><rect x={x-8} y={y+4} width="6" height="12" rx="2" fill="#1b2b5a"/><rect x={x+2} y={y+4} width="6" height="12" rx="2" fill="#1b2b5a"/><circle cx={x-3} cy={y-27} r="1.4" fill="#222"/><circle cx={x+3} cy={y-27} r="1.4" fill="#222"/><path d={`M${x-3} ${y-23} q3 3 6 0`} stroke="#c0392b" strokeWidth="1.4" fill="none"/></g>)}
 <g transform="translate(20 218) rotate(-8)"><rect width="44" height="30" rx="4" fill="#2f6fb5"/><rect x="4" y="4" width="36" height="22" rx="2" fill="#fffdf6"/><line x1="22" y1="4" x2="22" y2="26" stroke="#d9cfb4" strokeWidth="2"/></g>
 <g transform="translate(250 246) rotate(-18)"><rect width="52" height="7" rx="2" fill="#ffd23f"/><polygon points="52,0 62,3.5 52,7" fill="#f6c89f"/><polygon points="59,2 62,3.5 59,5" fill="#333"/><rect width="8" height="7" rx="2" fill="#f26a4b"/></g>
 {[[300,120],[352,152],[240,60]].map(([x,y],i)=><text key={i} x={x} y={y} fontSize="18" className={'etoile s'+i}>⭐</text>)}
</svg>}
