import {useEcole,changerEcole} from './Ecole';
import Illustration from './Illustration';
import {SelecteurLangue} from './i18n';
import {tt} from './i18n';
import {useState,useEffect} from 'react';import {api,download} from './api';import {Paged,useApp,useLoad,Msg,Vide,Page,tnd,jours,fdate,ICO,Chip,modeLabel} from './ui';import {Link,useNavigate,useParams} from 'react-router-dom';import {PayerEnLigne,PasserelleSimulee,EspecesSecretariat,BadgeTest} from './paiements_ui';export {PasserelleSimulee};

export function Landing({onLogin}){
 const ecole=useEcole();
 const[an]=useLoad('/public/annonces');const[voir,setVoir]=useState(false);const[m,setM]=useState(null);const[l,setL]=useState({email:'',password:''});const[p,setP]=useState({consentement:false});
 const login=async e=>{e.preventDefault();try{const r=await api('/auth/login',{method:'POST',body:l});localStorage.setItem('token',r.token);onLogin(r.user)}catch(x){setM({t:x.message,k:'l'})}};
 const pre=async e=>{e.preventDefault();try{await api('/public/preinscriptions',{method:'POST',body:p});setP({consentement:false});setM({ok:1,t:tt('Pré-inscription envoyée. L\'administration vous contactera par e-mail.'),k:'p'})}catch(x){setM({t:x.message,k:'p'})}};
 const set=(o,s)=>k=>e=>s({...o,[k]:e.target.value});
 return (
  <div className="landing"><div className="barre-langue"><SelecteurLangue/>{localStorage.getItem('ecole')&&<button type="button" className="btn-ecole" onClick={changerEcole}><span aria-hidden="true">🏫</span> {tt("Changer d'école")}</button>}</div><header className="hero"><div className="hero-txt"><p className="kicker">🎒 {tt('Année scolaire')} {ecole.annee||''}</p><h1>{ecole.nom}</h1><p className="lead">{tt('Notes, devoirs, paiements et messages : tout le suivi de vos enfants, au même endroit.')}</p><p className="bienvenue">👋 {tt('Bienvenue')} !</p></div><Illustration/></header>
   <main className="deux"><form className="carte tampon" onSubmit={login}><div className="accueil-login"><span className="mascotte" aria-hidden="true">🦉</span><h2>{tt('Se connecter')}</h2></div><label><span>{tt('Adresse e-mail')}</span><input type="email" required autoComplete="username" value={l.email} onChange={set(l,setL)('email')}/></label>
    <label><span>{tt('Mot de passe')}</span><span className="champ-mdp"><input type={voir?'text':'password'} required autoComplete="current-password" value={l.password} onChange={set(l,setL)('password')}/><button type="button" className="voir-mdp" aria-label={voir?tt('Masquer le mot de passe'):tt('Afficher le mot de passe')} onClick={()=>setVoir(!voir)}>{voir?'🙈':'👁️'}</button></span></label>{m?.k==='l'&&<Msg m={m}/>}<button className="btn">{tt('Entrer')}</button></form>
    <div><div className="carte"><h2>{tt('Annonces')}</h2>{an&&an.length?an.map((a,i)=><article key={i} className="annonce"><h3>{a.titre}</h3><p>{a.corps}</p><small>{fdate(a.created_at)}</small></article>):<Vide t="Aucune annonce publique."/>}</div></div></main>
   <form className="carte pre" onSubmit={pre}><h2>{tt('Pré-inscription en ligne')}</h2><div className="grille">
    {[['nom',tt('Nom de l\'enfant')],['prenom',tt('Prénom de l\'enfant')],['date_naissance',tt('Date de naissance'),'date'],['parent_nom',tt('Nom du parent')],['parent_email',tt('E-mail du parent'),'email']].map(([k,t,ty])=><label key={k}><span>{t} *</span><input required type={ty||'text'} value={p[k]||''} onChange={set(p,setP)(k)}/></label>)}</div>
    <label className="check"><input type="checkbox" checked={p.consentement} onChange={e=>setP({...p,consentement:e.target.checked})}/> {tt(
      'Je consens, en tant que parent ou tuteur, au traitement des données de mon enfant pour la gestion de sa scolarité (RGPD).'
     )}</label>
    {m?.k==='p'&&<Msg m={m}/>}<button className="btn corail">{tt('Envoyer la demande')}</button></form><footer className="pied-page"><a href="/confidentialite">{tt('Politique de confidentialité')}</a><a href="/conditions">{tt("Conditions d'utilisation")}</a><span>❤️ {tt('Fait pour les écoles')}</span></footer><a className="acces-plateforme" href="/plateforme" title={tt('Console de la plateforme')}><span aria-hidden="true">🔐</span> {tt('Espace plateforme')}</a></div>
 );}

const tuile=(to,ic,t,c,badge)=><Link key={to} to={to} className="tuile" style={{'--c':c}} title={t}><span className="tic" aria-hidden="true">{ic}</span><b>{t}</b>{badge!==undefined&&badge!==null&&badge!==0&&badge!==''&&<span className="badge">{badge}</span>}</Link>;
export function Dashboard(){
 const{user}=useApp();const r=user.role,adm=['admin','comptable'].includes(r);
 const[st]=useLoad(adm?'/stats':null);const[el]=useLoad(r==='parent'?'/eleves':null);const[dv]=useLoad(r!=='comptable'?'/devoirs':null);const[nt]=useLoad('/notifications');
 const[ab]=useLoad(r!=='comptable'?'/absences':null);const[et]=useLoad(r!=='comptable'?'/felicitations':null);const[soldes,setS]=useState({});
 useEffect(()=>{if(r==='parent'&&Array.isArray(el))el.forEach(e=>api(`/eleves/${e.id}/solde`).then(s=>setS(x=>({...x,[e.id]:s.solde}))).catch(()=>{}))},[el]);
 const now=new Date().toISOString(),aRendre=Array.isArray(dv)?dv.filter(d=>d.date_remise>now).length:null,nonJust=Array.isArray(ab)?ab.filter(a=>!a.justifiee&&!a.justification).length:null,nbEt=Array.isArray(et)?et.length:null;
 const doit=Object.values(soldes).some(x=>x>0);
 const T={admin:[['/utilisateurs','👥','Utilisateurs','#2f6fb5'],['/eleves','🧒',tt('Élèves'),'#2f8f77'],['/preinscriptions','📝',tt('Pré-inscriptions'),'#e8852b',st&&st.preinscriptions],['/paiements','💳','Paiements','#7a55b3'],['/impayes','⚠️',tt('Impayés'),'#d9482b',st&&st.impayes],['/messages','✉️','Messagerie','#1f9aa8']],
  comptable:[['/paiements','💳','Paiements','#2f8f77'],['/impayes','⚠️',tt('Impayés'),'#d9482b',st&&st.impayes],['/preinscriptions','📝',tt('Pré-inscriptions'),'#e8852b',st&&st.preinscriptions],['/tarifs','🏷️','Grille tarifaire','#7a55b3'],['/messages','✉️','Messagerie','#1f9aa8']],
  enseignant:[['/planning','🗓️','Mes cours','#7a55b3'],['/notes','🔢','Saisir les notes','#2f6fb5'],['/devoirs','📝','Devoirs','#e8852b',aRendre],['/absences','🕒','Absences','#d9482b'],['/etoiles','⭐',tt('Donner une étoile'),'#c99700'],['/messages','✉️','Messagerie','#1f9aa8']],
  parent:[['/bulletins','📊','Notes et bulletins','#2f6fb5'],['/paiements','💳',tt('Payer et reçus'),'#2f8f77',doit?'!':null],['/devoirs','📝','Devoirs','#e8852b',aRendre],['/absences','🕒','Absences','#d9482b',nonJust],['/planning','🗓️','Emploi du temps','#7a55b3'],['/etoiles','⭐',tt('Étoiles'),'#c99700',nbEt],['/messages','✉️','Messages','#1f9aa8'],['/aide','❓','Aide','#6b7280']],
  eleve:[['/planning','🗓️','Mon emploi du temps','#7a55b3'],['/devoirs','📝','Mes devoirs','#e8852b',aRendre],['/bulletins','📊','Mes notes','#2f6fb5'],['/etoiles','⭐',tt('Mes étoiles'),'#c99700',nbEt],['/messages','✉️','Messages','#1f9aa8'],['/aide','❓','Aide','#6b7280']]};
 const sal={admin:user.fonction==='directeur'?tt('Direction'):tt('Administration'),enseignant:'Enseignant',parent:'Parent',eleve:tt('Élève'),comptable:tt('Secrétariat')}[r];
 return (
  <Page titre={tt('Bonjour {nom} 👋',{nom:user.nom.split(' ')[0]})} sous={(({admin:'🏫',directeur:'🎓',enseignant:'🍎',comptable:'🧮',parent:'👨‍👩‍👧',eleve:'🎒'})[user.fonction||user.role]||'')+' '+tt('Espace {role}',{role:tt(sal)})}>
   {adm&&st&&<div className="stats">{[[tt('🧒 Élèves'),st.eleves,'menthe'],[tt('🏫 Classes'),st.classes,'soleil'],[tt('👩‍🏫 Enseignants'),st.enseignants,'corail'],[tt('⚠️ Impayés'),st.impayes,'corail'],[tt('📝 Pré-inscriptions'),st.preinscriptions,'soleil'],[tt('💰 Encaissé'),tnd(st.encaisse_millimes),'menthe']].map(([t,v,c])=><div key={t} className={'stat '+c}><b>{v}</b><span>{t}</span></div>)}</div>}
   {r==='parent'&&Array.isArray(el)&&<div className="cartes">{el.map(e=>{const d=soldes[e.id];return (
    <div key={e.id} className="carte enfant"><div className="payer-enfant"><span className="avatar">{e.prenom[0]}</span><h2>{e.prenom} {e.nom}</h2></div>
     {d===undefined?<p>…</p>:d>0?<><p className="rouge grandtxt">{tt('⚠️ Reste à payer')}</p><b className="rouge">{tnd(d)}</b><p><Link className="btn grand" to="/paiements">{tt('💳 Payer en ligne')}</Link></p></>:<p className="vert grandtxt">{tt('✅ Tout est payé')}</p>}</div>
   );})}</div>}
   <div className="tuiles">{(T[r]||[]).map(x=>tuile(...x))}</div>
   {adm&&st&&st.remplissage&&<div className="carte"><h2>{tt('🏫 Remplissage des classes')}</h2>{st.remplissage.map(c=><div key={c.classe} className="barre-r"><span>{c.classe}</span><div className="jauge"><i style={{width:Math.min(100,c.n/c.capacite*100)+'%'}}/></div><small>{c.n}/{c.capacite}</small></div>)}</div>}
   {r!=='comptable'&&Array.isArray(dv)&&<div className="carte"><h2>{tt('📝 Prochains devoirs')}</h2>{dv.filter(d=>d.date_remise>now).slice(0,5).map(d=><p key={d.id}><Chip nom={d.matiere} couleur={d.matiere_couleur} icone={d.matiere_icone}/> {d.titre} <small>{tt('— à rendre le')} {fdate(d.date_remise)}</small></p>)}{!dv.some(d=>d.date_remise>now)&&<Vide t="Aucun devoir à rendre."/>}</div>}
   <div className="carte"><h2>{tt('🔔 Dernières notifications')}</h2>{nt&&nt.length?nt.slice(0,5).map(n=><p key={n.id}>🔔 {n.texte}</p>):<Vide t="Aucune notification."/>}</div></Page>
 );}


export function Planning(){
 const{user,annee}=useApp();const[cr]=useLoad('/creneaux'),[cl]=useLoad('/classes'),[ma]=useLoad('/matieres'),[sa]=useLoad('/salles'),[en]=useLoad('/enseignants'),[el]=useLoad('/eleves');const[c,setC]=useState(''),[jr,setJr]=useState('');
 if(!cr||!cl||!ma||!sa||!en||!el)return <Page titre={tt('Emploi du temps')}/>;
 const kids=['parent','eleve'].includes(user.role)?el.map(e=>e.classe_id):null;
 const rows=cr.filter(x=>c?x.classe_id===+c:kids?kids.includes(x.classe_id):user.role==='enseignant'?x.enseignant_id===user.id:true);
 const nom=(l,id,k='nom')=>(l.find(x=>x.id===id)||{})[k]||'?';
 return (
  <Page titre={tt('Emploi du temps')}><label className="inline"><span>{tt('Classe')}</span><select value={c} onChange={e=>setC(e.target.value)}><option value="">{kids?tt('Mes classes'):user.role==='enseignant'?tt('Mes cours'):tt('Toutes')}</option>{cl.map(x=><option key={x.id} value={x.id}>{x.niveau} {x.section}</option>)}</select></label> <label className="inline"><span>{tt('Vue')}</span><select value={jr} onChange={e=>setJr(e.target.value)}><option value="">{tt('Semaine')}</option>{jours.slice(1).map((n,i)=><option key={n} value={i+1}>{n}</option>)}</select></label>
   <div className="semaine">{[1,2,3,4,5,6].filter(j=>!jr||+jr===j).map(j=><div key={j} className="jour"><h3>{tt(jours[j])}</h3>{rows.filter(x=>x.jour===j).sort((a,b)=>a.debut.localeCompare(b.debut)).map(x=><div key={x.id} className="cours" style={{'--c':(ma.find(m=>m.id===x.matiere_id)||{}).couleur}}><b>{x.debut}–{x.fin}</b><span>{ICO[(ma.find(m=>m.id===x.matiere_id)||{}).icone]} {nom(ma,x.matiere_id)}</span><small>{nom(en,x.enseignant_id)} · {nom(sa,x.salle_id)}</small></div>)}</div>)}</div></Page>
 );}

export function Bulletins(){
 const[el]=useLoad('/eleves');const[e,setE]=useState('');const[t,setT]=useState(1);const[an,setAn]=useState('');const[ans]=useLoad('/annees');const[m,setM]=useState(null);const[msg,setMsg]=useState(null);
 useEffect(()=>{if(Array.isArray(el)&&el.length===1&&!e)setE(String(el[0].id))},[el]);
 useEffect(()=>{setM(null);if(e)api(`/eleves/${e}/moyennes/${t}${an?'?annee='+an:''}`).then(setM).catch(x=>setMsg({t:x.message}))},[e,t,an]);
 const g=m&&m.appreciation_generale;
 return (
  <Page titre={tt('📄 Notes et bulletins')} sous={tt(
   'Chaque matière a sa couleur et son pictogramme. Les visages et les étoiles montrent le niveau d\'un coup d\'œil.'
  )}>
   <div className="barre"><label className="inline"><span>{tt('🧒 Enfant')}</span><select value={e} onChange={x=>setE(x.target.value)}><option value="">{tt('— choisir —')}</option>{(el||[]).map(x=><option key={x.id} value={x.id}>{x.prenom} {x.nom}</option>)}</select></label>
    <label className="inline"><span>{tt('📆 Trimestre')}</span><select value={t} onChange={x=>setT(+x.target.value)}>{[1,2,3].map(n=><option key={n}>{n}</option>)}</select></label>
    <label className="inline"><span>{tt('Année')}</span><select value={an} onChange={x=>setAn(x.target.value)}><option value="">{tt('Année active')}</option>{(ans||[]).map(a=><option key={a.id} value={a.libelle}>{a.libelle}</option>)}</select></label>
    {e&&<button className="btn grand" onClick={()=>download(`/eleves/${e}/bulletin/${t}${an?'?annee='+an:''}`,`bulletin-T${t}.pdf`).catch(x=>setMsg({t:x.message}))}>{tt('📥 Télécharger le bulletin PDF')}</button>}</div><Msg m={msg}/>
   {m&&(m.matieres.length?<>
    <div className="bul">{m.matieres.map(x=><div key={x.id} className="bul-ligne" style={{'--c':x.couleur}}><span className="bul-ic" aria-hidden="true">{ICO[x.icone]}</span><div className="bul-nom"><b>{x.nom}</b><small>{tt('Coefficient')} {x.coefficient}</small></div>
     <div className="bul-note"><b style={{color:x.appreciation.couleur}}>{x.moy.toFixed(2)}</b><small>/20</small></div>
     <div className="bul-barre" title={tt('Moyenne de la classe : {0}', {
      '0': x.moy_classe===null?'—':x.moy_classe
     })}><i style={{width:x.moy/20*100+'%',background:x.appreciation.couleur}}/>{x.moy_classe!==null&&<u style={{left:x.moy_classe/20*100+'%'}}/>}</div>
     <div className="bul-app" style={{color:x.appreciation.couleur}}><span className="smiley" aria-hidden="true">{x.appreciation.symbole}</span><span aria-hidden="true">{'⭐'.repeat(x.appreciation.etoiles)}</span><small>{x.appreciation.label}</small></div></div>)}</div>
    {g&&<div className="bul-gen" style={{'--c':g.couleur}}><div className="rond"><b>{m.generale.toFixed(2)}</b><small>/20</small></div><div><h2>{tt('Moyenne générale')}</h2><p className="grandtxt"><span className="smiley" aria-hidden="true">{g.symbole}</span> <b style={{color:g.couleur}}>{g.label}</b> <span aria-hidden="true">{'⭐'.repeat(g.etoiles)}</span></p></div></div>}
    <p className="aide">{tt(
     '😀 Excellent / très bien 🙂 Bien 😐 Assez bien 😟 À renforcer 🤝 Besoin d\'aide | Le trait foncé sur la barre = moyenne de la classe.'
    )}</p></>
   :<Vide t="Aucune note pour ce trimestre."/>)}</Page>
 );}


export function Notes(){
 const[ev]=useLoad('/evaluations');const[el]=useLoad('/eleves');const[e,setE]=useState('');const[nt,setN]=useState({});const[ids,setI]=useState({});const[v,setV]=useState({});const[msg,setMsg]=useState(null);
 const cur=(ev||[]).find(x=>x.id===+e);const reload=()=>{if(e)api('/notes?evaluation_id='+e).then(r=>{setN(Object.fromEntries(r.map(n=>[n.eleve_id,n.valeur])));setI(Object.fromEntries(r.map(n=>[n.eleve_id,n.id])))}).catch(()=>{})};useEffect(()=>{setV({});reload()},[e]);
 const save=async id=>{if(v[id]===undefined||v[id]==='')return;try{await api('/notes',{method:'POST',body:{evaluation_id:+e,eleve_id:id,valeur:Number(v[id])}});reload();setMsg({ok:1,t:tt('Note enregistrée.')})}catch(x){setMsg({t:x.message})}};
 return (
  <Page titre={tt('Saisie des notes')} sous={tt(
   'Créez d\'abord l\'évaluation (page « Évaluations »), puis saisissez les notes ici.'
  )}><label className="inline"><span>{tt('Évaluation')}</span><select value={e} onChange={x=>setE(x.target.value)}><option value="">{tt('— choisir —')}</option>{(ev||[]).map(x=><option key={x.id} value={x.id}>{x.titre} (T{x.trimestre}, /{x.bareme})</option>)}</select></label><Msg m={msg}/>
   {cur&&<div className="carte"><table><thead><tr><th>{tt('Élève')}</th><th>{tt('Note /')}{cur.bareme}</th><th></th></tr></thead><tbody>{(el||[]).filter(x=>x.classe_id===cur.classe_id).map(x=><tr key={x.id}><td>{x.prenom} {x.nom}</td><td><input aria-label={'Note de '+x.prenom} className="court" type="number" min="0" max={cur.bareme} step="0.25" defaultValue={nt[x.id]} key={e+'-'+(nt[x.id]??'')} onChange={y=>setV({...v,[x.id]:y.target.value})}/></td><td><button className="btn clair" onClick={()=>save(x.id)}>{tt('Enregistrer')}</button>{ids[x.id]&&<button className="lien danger" onClick={async()=>{if(!confirm(tt('Supprimer cette note ?')))return;try{await api('/notes/'+ids[x.id],{method:'DELETE'});reload();setMsg({ok:1,t:tt('Note supprimée.')})}catch(er){setMsg({t:er.message})}}}>{tt('Supprimer')}</button>}</td></tr>)}</tbody></table></div>}</Page>
 );}

export function Paiements(){
 const{user,annee}=useApp();const w=['admin','comptable'].includes(user.role);const[p,load,err]=useLoad('/paiements');const[el]=useLoad(w?'/eleves':'/paiements');const[f,setF]=useState({mode:'especes'});const[msg,setMsg]=useState(null);
 useEffect(()=>{const id=new URLSearchParams(location.search).get('recu');if(id)download(`/paiements/${id}/recu`,`recu-${id}.pdf`).catch(x=>setMsg({t:x.message}))},[]);
 const submit=async e=>{e.preventDefault();try{const r=await api('/paiements',{method:'POST',body:{eleveId:Number(f.eleve),montant:Math.round(Number(f.montant)*1000),mode:f.mode,annee}});setMsg({ok:1,t:tt(
  'Paiement enregistré. Solde restant : {0}. Reçu généré et message envoyé au parent.',
  {
   '0': tnd(r.solde)
  }
 )});setF({mode:'especes'});load()}catch(x){setMsg({t:x.message})}};
 return (
  <Page titre={tt('💳 Paiements')}>{user.role==='parent'&&<PayerEnLigne/>}{w&&<EspecesSecretariat onChange={load}/>}{w&&<form className="carte form" onSubmit={submit}><h2>{tt('Enregistrer un paiement')}</h2><div className="grille"><label><span>{tt('Élève *')}</span><select required value={f.eleve||''} onChange={e=>setF({...f,eleve:e.target.value})}><option value="">{tt('— choisir —')}</option>{(Array.isArray(el)?el:[]).map(x=>x.prenom&&<option key={x.id} value={x.id}>{x.prenom} {x.nom}</option>)}</select></label>
    <label><span>{tt('Montant (TND) *')}</span><input required type="number" min="0.001" step="0.001" value={f.montant||''} onChange={e=>setF({...f,montant:e.target.value})}/></label>
    <label><span>{tt('Mode *')}</span><select value={f.mode} onChange={e=>setF({...f,mode:e.target.value})}><option value="especes">{tt('Espèces')}</option><option value="virement">{tt('Virement')}</option><option value="mobile_money">{tt('Mobile money')}</option></select></label></div><button className="btn">{tt('Enregistrer')}</button></form>}
   <Msg m={msg||(err&&{t:err})}/>{p&&(p.length?<Paged list={[...p].sort((a,b)=>String(b.date).localeCompare(String(a.date)))}>{vis => <div className="tablewrap"><table><thead><tr><th>{tt('Date')}</th><th>{tt('Élève')}</th><th>{tt('Montant')}</th><th>{tt('Mode')}</th><th>{tt('Solde après')}</th><th></th></tr></thead><tbody>{vis.map(x=><tr key={x.id}><td data-l="Date">{fdate(x.date)}</td><td data-l="Élève">{x.prenom} {x.nom}</td><td data-l="Montant">{tnd(x.montant_millimes)}</td><td data-l="Mode">{modeLabel(x.mode)} <BadgeTest s={x.simule}/></td><td data-l="Solde">{tnd(x.solde_apres_millimes)}</td>
     <td className="act"><button className="lien" onClick={()=>download(`/paiements/${x.id}/recu`,`recu-${x.id}.pdf`)}>{tt('📄 Reçu PDF')}</button>{w&&<button className="lien" onClick={async()=>{const m=prompt(tt('Nouveau montant (TND) :'),x.montant_millimes/1000);if(m===null)return;try{await api('/paiements/'+x.id,{method:'PUT',body:{montant_millimes:Math.round(Number(m)*1000)}});setMsg({ok:1,t:tt('Paiement modifié, soldes recalculés.')});load()}catch(e){setMsg({t:e.message})}}}>{tt('Modifier')}</button>}{w&&<button className="lien danger" onClick={async()=>{if(confirm(tt('Supprimer ce paiement ?'))){await api('/paiements/'+x.id,{method:'DELETE'});load()}}}>{tt('Supprimer')}</button>}</td></tr>)}</tbody></table></div>}</Paged>:<Vide t="Aucun paiement enregistré."/>)}</Page>
 );}

export function Impayes(){
 const[r,load]=useLoad('/impayes');const[msg,setMsg]=useState(null);
 return (
  <Page titre={tt('Impayés')}><div className="barre"><button className="btn corail" onClick={async()=>{try{const x=await api('/impayes/relancer',{method:'POST'});setMsg({ok:1,t:tt('{0} relance(s) envoyée(s) par messagerie interne.', {
    '0': x.relances
   })})}catch(e){setMsg({t:e.message})}}}>{tt('Envoyer les relances')}</button></div><Msg m={msg}/>
   {r&&(r.length?<Paged list={r}>{vis => <div className="tablewrap"><table><thead><tr><th>{tt('Élève')}</th><th>{tt('Solde dû')}</th></tr></thead><tbody>{vis.map(x=><tr key={x.id}><td>{x.prenom} {x.nom}</td><td className="rouge">{tnd(x.solde)}</td></tr>)}</tbody></table></div>}</Paged>:<Vide t="Aucun impayé 🎉"/>)}</Page>
 );}

export function Messages(){
 const[tab,setTab]=useState('');const[l,load]=useLoad('/messages'+tab,[tab]);const[ct]=useLoad('/contacts');const[el]=useLoad('/eleves');const[fil,setFil]=useState([]);const{user}=useApp();const[open,setOpen]=useState(null);const[f,setF]=useState(null);const[msg,setMsg]=useState(null);
 const envoi=async(brouillon)=>{try{if(f.id)await api('/messages/'+f.id,{method:'PUT',body:{objet:f.objet,corps:f.corps,envoyer:!brouillon}});else{const fd=new FormData();fd.append('destinataire_id',f.destinataire_id);fd.append('objet',f.objet);fd.append('corps',f.corps);fd.append('brouillon',String(!!brouillon));if(f.eleve_id)fd.append('eleve_id',f.eleve_id);if(f.reponse_a)fd.append('reponse_a',f.reponse_a);if(f.fichier)fd.append('fichier',f.fichier);await api('/messages',{method:'POST',form:fd})}setMsg({ok:1,t:brouillon?tt('Brouillon enregistré.'):tt('Message envoyé.')});setF(null);load()}catch(x){setMsg({t:x.message})}};
 const voir=async m=>{if(tab==='/brouillons')return setF({...m});setOpen(await api('/messages/'+m.id));setFil(await api('/messages/'+m.id+'/fil'))};
 return (
  <Page titre={tt('Messagerie')}><div className="onglets" role="tablist">{[['',tt('Reçus')],['/envoyes',tt('Envoyés')],['/brouillons','Brouillons']].map(([k,t])=><button key={k} role="tab" aria-selected={tab===k} className={tab===k?'on':''} onClick={()=>{setTab(k);setOpen(null)}}>{t}</button>)}<button className="btn" onClick={()=>setF({})}>{tt('✎ Nouveau message')}</button></div><Msg m={msg}/>
   {f&&<form className="carte form" onSubmit={e=>{e.preventDefault();envoi(false)}}><h2>{f.id?tt('Brouillon'):tt('Nouveau message')}</h2>{!f.id&&<label><span>{tt('Destinataire *')}</span><select required value={f.destinataire_id||''} onChange={e=>setF({...f,destinataire_id:e.target.value})}><option value="">{tt('— choisir —')}</option>{(ct||[]).map(c=><option key={c.id} value={c.id}>{c.nom} ({tt(c.role)})</option>)}</select></label>}{!f.id&&<label><span>{tt('Élève concerné (facultatif)')}</span><select value={f.eleve_id||''} onChange={e=>setF({...f,eleve_id:e.target.value})}><option value="">—</option>{(el||[]).map(x=><option key={x.id} value={x.id}>{x.prenom} {x.nom}</option>)}</select></label>}
    <label><span>{tt('Objet *')}</span><input required value={f.objet||''} onChange={e=>setF({...f,objet:e.target.value})}/></label><label><span>{tt('Message *')}</span><textarea required rows="5" value={f.corps||''} onChange={e=>setF({...f,corps:e.target.value})}/></label>
    {!f.id&&<label><span>{tt('Pièce jointe (facultatif)')}</span><input type="file" onChange={e=>setF({...f,fichier:e.target.files[0]})}/></label>}<p className="aide">{tt('Un message envoyé ne peut plus être modifié ni supprimé.')}</p><div className="rang"><button className="btn">{tt('Envoyer')}</button><button type="button" className="btn clair" onClick={()=>envoi(true)}>{tt('Enregistrer en brouillon')}</button><button type="button" className="btn clair" onClick={()=>setF(null)}>{tt('Annuler')}</button>
    {f.id&&<button type="button" className="lien danger" onClick={async()=>{await api('/messages/'+f.id,{method:'DELETE'});setF(null);load()}}>{tt('Supprimer le brouillon')}</button>}</div></form>}
   {open&&<div className="carte"><h2>{open.objet}</h2><p className="sous">{tt('De')} {open.expediteur||tt('Système')}à {open.destinataire}· {fdate(open.created_at)}</p><p style={{whiteSpace:'pre-wrap'}}>{open.corps.split(/((?:https?:\/\/\S*)?\/paiements\?recu=\d+)/).map((s,i)=>s.includes('/paiements?recu=')?<a key={i} href={s}>{tt('Télécharger le reçu')}</a>:s)}</p>{open.piece&&<button className="btn clair" onClick={()=>download(`/messages/${open.id}/piece`,open.piece_nom)}>{tt('Pièce jointe :')} {open.piece_nom}</button>}{fil.length>1&&<div><h3>{tt('Fil de la conversation')}{open.eleve?' — '+open.eleve:''}</h3><ul className="liste">{fil.map(x=><li key={x.id}><div className="plat"><b>{x.expediteur||tt('Système')} → {x.destinataire}</b><span style={{whiteSpace:'pre-wrap'}}>{x.corps}</span><small>{fdate(x.created_at)}</small></div></li>)}</ul></div>}
   <div className="rang"><button className="btn clair" onClick={()=>{setOpen(null);setFil([])}}>{tt('Fermer')}</button>{(open.expediteur_id===user.id?open.destinataire_id:open.expediteur_id)&&<button className="btn" onClick={()=>{setF({destinataire_id:open.expediteur_id===user.id?open.destinataire_id:open.expediteur_id,objet:open.objet.startsWith('Re: ')?open.objet:'Re: '+open.objet,eleve_id:open.eleve_id||'',reponse_a:open.id});setOpen(null);setFil([])}}>{tt('Répondre')}</button>}{tab===''&&<button className="lien danger" onClick={async()=>{await api(`/messages/${open.id}/masquer`,{method:'PUT'});setOpen(null);load()}}>{tt('Masquer de ma boîte')}</button>}</div></div>}
   {l&&(l.length?<ul className="liste">{l.map(m=><li key={m.id}><button onClick={()=>voir(m)}><b>{m.objet}</b><span>{tab===''?m.expediteur||tt('Système'):m.destinataire}</span>{m.eleve&&<span className="pastille" style={{justifySelf:'start'}}>{m.eleve}</span>}<small>{fdate(m.created_at)}</small></button></li>)}</ul>:<Vide t="Aucun message ici."/>)}</Page>
 );}

export function Annonces(){
 const{user}=useApp();const[l,load]=useLoad('/annonces');const[f,setF]=useState(null);const[msg,setMsg]=useState(null);
 return (
  <Page titre={tt('Annonces')}>{user.role==='admin'&&<div className="barre"><button className="btn" onClick={()=>setF({cible:'tous'})}>{tt('+ Publier une annonce')}</button></div>}<Msg m={msg}/>
   {f&&<form className="carte form" onSubmit={async e=>{e.preventDefault();try{await api('/annonces',{method:'POST',body:f});setF(null);setMsg({ok:1,t:tt('Annonce publiée.')});load()}catch(x){setMsg({t:x.message})}}}><label><span>{tt('Titre *')}</span><input required value={f.titre||''} onChange={e=>setF({...f,titre:e.target.value})}/></label>
    <label><span>{tt('Destinataires')}</span><select value={tt(f.cible)} onChange={e=>setF({...f,cible:e.target.value})}><option value="tous">{tt('Tous')}</option><option value="parents">{tt('Parents')}</option><option value="enseignants">{tt('Enseignants')}</option><option value="eleves">{tt('Élèves')}</option></select></label>
    <label><span>{tt('Texte *')}</span><textarea required rows="4" value={f.corps||''} onChange={e=>setF({...f,corps:e.target.value})}/></label><p className="aide">{tt(
    'Une annonce publiée est définitive. En cas d\'erreur, publiez une annonce corrective.'
   )}</p><div className="rang"><button className="btn">{tt('Publier')}</button><button type="button" className="btn clair" onClick={()=>setF(null)}>{tt('Annuler')}</button></div></form>}
   {l&&(l.length?l.map(a=><article key={a.id} className="carte annonce"><h2>{a.titre}</h2><p>{a.corps}</p><small>{fdate(a.created_at)} {tt('· pour')} {tt(a.cible)}</small></article>):<Vide/>)}</Page>
 );}

export function Devoirs(){
 const{user}=useApp();const ens=['admin','enseignant'].includes(user.role);const[l,load]=useLoad('/devoirs');const[cl]=useLoad(ens?'/classes':'/devoirs');const[ma]=useLoad(ens?'/matieres':'/devoirs');
 const[f,setF]=useState(null);const[sel,setSel]=useState(null);const[dep,setDep]=useState(null);const[msg,setMsg]=useState(null);
 const ouvrir=async d=>{setSel(d);setDep(await api(`/devoirs/${d.id}/depots`))};const rel=async()=>{load();if(sel)setDep(await api(`/devoirs/${sel.id}/depots`))};
 const creer=async e=>{e.preventDefault();const fd=new FormData();Object.entries(f).forEach(([k,v])=>v!==undefined&&v!==''&&fd.append(k,v));try{await api('/devoirs',{method:'POST',form:fd});setF(null);setMsg({ok:1,t:tt('Devoir publié et notifications envoyées.')});load()}catch(x){setMsg({t:x.message})}};
 const upload=async(path,files)=>{const arr=files&&files.length!==undefined&&!files.name?Array.from(files):[files];if(!arr[0])return;const fd=new FormData();arr.forEach(x=>fd.append('fichier',x));try{const r=await api(path,{method:'POST',form:fd});setMsg({ok:1,t:r&&r.retard?tt('Travail déposé (en retard).'):tt('Fichier envoyé.')});rel()}catch(x){setMsg({t:x.message})}};
 const act=async(fn)=>{try{await fn();rel()}catch(x){setMsg({t:x.message})}};
 return (
  <Page titre={tt('Devoirs')}>{ens&&<div className="barre"><button className="btn" onClick={()=>setF({bareme:20})}>{tt('+ Nouveau devoir')}</button></div>}<Msg m={msg}/>
   {f&&<form className="carte form" onSubmit={creer}><div className="grille"><label><span>{tt('Titre *')}</span><input required value={f.titre||''} onChange={e=>setF({...f,titre:e.target.value})}/></label>
    <label><span>{tt('Classe *')}</span><select required value={f.classe_id||''} onChange={e=>setF({...f,classe_id:e.target.value})}><option value="">—</option>{(Array.isArray(cl)?cl:[]).map(c=><option key={c.id} value={c.id}>{c.niveau} {c.section}</option>)}</select></label>
    <label><span>{tt('Matière *')}</span><select required value={f.matiere_id||''} onChange={e=>setF({...f,matiere_id:e.target.value})}><option value="">—</option>{(Array.isArray(ma)?ma:[]).map(c=><option key={c.id} value={c.id}>{c.nom}</option>)}</select></label>
    <label><span>{tt('Date de remise *')}</span><input required type="datetime-local" onChange={e=>setF({...f,date_remise:new Date(e.target.value).toISOString()})}/></label><label><span>{tt('Barème')}</span><input type="number" min="1" value={f.bareme} onChange={e=>setF({...f,bareme:e.target.value})}/></label>
    <label><span>{tt('Pièce jointe')}</span><input type="file" accept=".pdf,.png,.jpg,.jpeg,.doc,.docx,.txt" onChange={e=>setF({...f,fichier:e.target.files[0]})}/></label></div>
    <label><span>{tt('Consignes')}</span><textarea rows="3" value={f.description||''} onChange={e=>setF({...f,description:e.target.value})}/></label><div className="rang"><button className="btn">{tt('Publier')}</button><button type="button" className="btn clair" onClick={()=>setF(null)}>{tt('Annuler')}</button></div></form>}
   <div className="deux">{l&&(l.length?<ul className="liste">{l.map(d=><li key={d.id}><button className={sel?.id===d.id?'on':''} onClick={()=>ouvrir(d)}><b><Chip nom={d.matiere} couleur={d.matiere_couleur} icone={d.matiere_icone}/> {d.titre}</b><span>{d.classe}</span><small>{tt('Remise :')} {fdate(d.date_remise)}</small></button></li>)}</ul>:<Vide t="Aucun devoir."/>)}
   {sel&&<div className="carte"><h2>{sel.titre}</h2><p>{sel.description||tt('Aucune consigne.')}</p><div className="rang">{sel.has_piece&&<button className="btn clair" onClick={()=>download(`/devoirs/${sel.id}/piece`,'devoir')}>{tt('Pièce jointe')}</button>}{sel.has_correction&&<button className="btn clair" onClick={()=>download(`/devoirs/${sel.id}/correction`,'correction')}>{tt('Correction')}</button>}</div>
    {ens&&<div className="rang"><label className="btn clair fichier">{tt('Joindre la correction')}<input hidden type="file" onChange={e=>upload(`/devoirs/${sel.id}/correction`,e.target.files[0])}/></label><button className="lien" onClick={async()=>{const t=prompt(tt('Titre :'),sel.titre);if(t===null)return;const dd=prompt(tt('Date de remise (AAAA-MM-JJ) :'),sel.date_remise.slice(0,10));if(dd===null)return;try{const iso=new Date(dd+'T18:00:00').toISOString();await api(`/devoirs/${sel.id}`,{method:'PUT',body:{titre:t,date_remise:iso}});setSel({...sel,titre:t,date_remise:iso});setMsg({ok:1,t:tt('Devoir modifié.')});load()}catch(x){setMsg({t:x.message})}}}>{tt('Modifier')}</button><button className="lien danger" onClick={async()=>{if(!confirm(tt('Supprimer ce devoir ?')))return;try{await api(`/devoirs/${sel.id}`,{method:'DELETE'})}catch(x){if(!x.message.includes('confirmation')){return setMsg({t:x.message})}if(!confirm(tt('Des travaux ont été déposés. Supprimer quand même ?')))return;await api(`/devoirs/${sel.id}?confirm=1`,{method:'DELETE'})}setSel(null);load()}}>{tt('Supprimer')}</button></div>}
    {user.role==='eleve'&&<label className="btn fichier">{tt('Déposer / remplacer mon travail')}<input hidden type="file" multiple onChange={e=>upload(`/devoirs/${sel.id}/depot`,e.target.files)}/></label>}
    {dep&&<table><thead><tr><th>{tt('Élève')}</th><th>{tt('Statut')}</th><th>{tt('Note')}</th><th></th></tr></thead><tbody>{dep.map(x=><tr key={x.eleve_id}><td>{x.prenom} {x.nom}</td><td><span className={'statut '+x.statut.replace(' ','-').replace('à','a')}>{({'rendu':'✅','en retard':'⏰','non rendu':'❌','à rendre':'📝','noté':'⭐'})[x.statut]} {tt(x.statut)}</span></td><td>{x.note!==null&&x.note!==undefined?`${x.note}/${x.bareme}${x.commentaire?' — '+x.commentaire:''}`:'—'}</td>
     <td className="act">{(x.fichiers||[]).map(f=><button key={f.id} className="lien" onClick={()=>download(`/depots/${x.depot_id}/fichier?f=${f.id}`,f.nom)}>{f.nom}</button>)}
     {ens&&x.depot_id&&<button className="lien" onClick={()=>{const n=prompt(tt('Note sur {0} :', {
      '0': x.bareme
     }));if(n===null)return;const c=prompt(tt('Commentaire (facultatif) :'))||'';act(()=>api(`/depots/${x.depot_id}/noter`,{method:'PUT',body:{note:Number(n),commentaire:c}}))}}>{tt('Noter')}</button>}
     {user.role==='parent'&&x.depot_id&&(x.vu_parent?<small>{tt('✓ Vu')}</small>:<button className="lien" onClick={()=>act(()=>api(`/depots/${x.depot_id}/vu`,{method:'PUT'}))}>{tt('Marquer « vu »')}</button>)}</td></tr>)}</tbody></table>}</div>}</div></Page>
 );}

export function Notifications(){
 const[l,load]=useLoad('/notifications');useEffect(()=>{api('/notifications/lues',{method:'PUT'}).then(()=>window.dispatchEvent(new Event('notifs')))},[]);
 return <Page titre={tt('Notifications')}>{l&&(l.length?<ul className="liste">{l.map(n=><li key={n.id}><div className="plat"><b>🔔 {n.texte}</b><small>{fdate(n.created_at)}</small></div></li>)}</ul>:<Vide t="Aucune notification."/>)}</Page>;}

export function Journal(){
 const[a]=useLoad('/audit');const[m]=useLoad('/acces-messages');const[ev]=useLoad('/journal-envois');
 return (
  <Page titre={tt('Journal d\'audit')} sous={tt('Modifications des données et accès à l\'historique des messages.')}><TestEmail/>{a&&<Paged list={a}>{vis => <div className="tablewrap"><table><thead><tr><th>{tt('Date')}</th><th>{tt('Utilisateur')}</th><th>{tt('Entité')}</th><th>{tt('Action')}</th></tr></thead><tbody>{vis.map(x=><tr key={x.id}><td>{x.date}</td><td>{x.utilisateur||'—'}</td><td>{x.entite} #{x.entite_id??''}</td><td>{x.action}</td></tr>)}</tbody></table></div>}</Paged>}
   <h2>{tt('Journal des envois')}</h2>{ev&&(ev.length?<Paged list={ev}>{vis => <div className="tablewrap"><table><thead><tr><th>{tt('Date')}</th><th>{tt('Destinataire')}</th><th>{tt('Canal')}</th><th>{tt('Statut')}</th></tr></thead><tbody>{vis.map(x=><tr key={x.id}><td>{x.date}</td><td>{x.destinataire||x.destinataire_id}</td><td>{x.canal}</td><td>{tt(x.statut)}{x.detail?' : '+x.detail:''}</td></tr>)}</tbody></table></div>}</Paged>:<Vide/>)}<h2>{tt('Accès aux messages')}</h2>{m&&(m.length?<div className="tablewrap"><table><thead><tr><th>{tt('Date')}</th><th>{tt('Utilisateur')}</th><th>{tt('Message')}</th></tr></thead><tbody>{m.map(x=><tr key={x.id}><td>{x.date}</td><td>{x.utilisateur}</td><td>#{x.message_id}</td></tr>)}</tbody></table></div>:<Vide/>)}</Page>
 );}

export function Profil(){
 const{user}=useApp();const[f,setF]=useState({ancien:'',nouveau:'',confirmation:''});const[msg,setMsg]=useState(null);
 const submit=async e=>{e.preventDefault();if(f.nouveau!==f.confirmation)return setMsg({t:tt('La confirmation ne correspond pas au nouveau mot de passe.')});
  try{await api('/auth/mot-de-passe',{method:'PUT',body:{ancien:f.ancien,nouveau:f.nouveau}});setF({ancien:'',nouveau:'',confirmation:''});setMsg({ok:1,t:tt('Mot de passe modifié.')});window.dispatchEvent(new Event('mdp-ok'))}catch(x){setMsg({t:x.message})}};
 const champ=(k,t,ac)=><label><span>{t} *</span><input required type="password" minLength={k==='ancien'?1:8} autoComplete={ac} value={f[k]} onChange={e=>setF({...f,[k]:e.target.value})}/></label>;
 return <Page titre={tt('Mon profil')} sous={`${user.nom} · ${tt(user.fonction||user.role)}`}><form className="carte form" onSubmit={submit}><h2>{tt('Changer mon mot de passe')}</h2><Msg m={msg}/>{champ('ancien','Mot de passe actuel','current-password')}{champ('nouveau',tt('Nouveau mot de passe (8 caractères minimum)'),'new-password')}{champ('confirmation','Confirmer le nouveau mot de passe','new-password')}<div className="rang"><button className="btn">{tt('Enregistrer')}</button></div></form>{user.role==='admin'&&!user.fonction&&<div className="carte"><h2>{tt('Données de l\'école (RGPD)')}</h2><p className="aide">{tt('Exportez toutes les données de votre école (portabilité). Le fichier ne contient aucun mot de passe.')}</p><button type="button" className="btn" onClick={()=>download('/admin/export','donnees-ecole.json').catch(x=>alert(x.message))}>📦 {tt('Télécharger toutes les données')}</button></div>}</Page>;}

function TestEmail(){const[to,setTo]=useState('');const[r,setR]=useState(null);
 return (
  <form className="carte form" onSubmit={async e=>{e.preventDefault();try{const x=await api('/email-test',{method:'POST',body:{to}});setR(x.statut==='envoye'?{ok:1,t:tt(
   'E-mail de test envoyé. Vérifiez la boîte de réception (et les courriers indésirables).'
  )}:{t:tt('Échec : {0}{1}', {
   '0': x.statut,
   '1': x.detail?' — '+x.detail:''
  })})}catch(er){setR({t:er.message})}}}><h2>{tt('Tester l\'envoi d\'e-mails')}</h2>
   <label><span>{tt('Adresse de destination')}</span><input type="email" required value={to} onChange={e=>setTo(e.target.value)}/></label><Msg m={r}/><div className="rang"><button className="btn clair">{tt('Envoyer un e-mail de test')}</button></div></form>
 );}

const ICO_F={etoile:'⭐',coeur:'❤️',trophee:'🏆',pouce:'👍',fusee:'🚀',livre:'📚'};
const MOTIFS=['Très bon travail','Bon comportement','Aide à un camarade','Progrès remarquable','Participation active','Travail soigné'];
export function Etoiles(){
 const{user}=useApp();const peut=['admin','enseignant'].includes(user.role);const[l,load]=useLoad('/felicitations');const[el]=useLoad(peut?'/eleves':null);const[f,setF]=useState({icone:'etoile',motif:MOTIFS[0]});const[msg,setMsg]=useState(null);
 const donner=async e=>{e.preventDefault();try{await api('/felicitations',{method:'POST',body:{eleve_id:Number(f.eleve_id),motif:f.motif,icone:f.icone}});setMsg({ok:1,t:tt('Étoile donnée ! Les parents sont prévenus.')});load()}catch(x){setMsg({t:x.message})}};
 return (
  <Page titre={tt('⭐ Étoiles de félicitations')} sous={peut?tt(
   'Récompensez un effort ou un bon comportement : le parent et l\'élève sont prévenus.'
  ):tt('Les félicitations reçues de la part des enseignants.')}>
   {peut&&<form className="carte form" onSubmit={donner}><h2>{tt('Donner une étoile')}</h2><div className="grille">
    <label><span>{tt('🧒 Élève *')}</span><select required value={f.eleve_id||''} onChange={e=>setF({...f,eleve_id:e.target.value})}><option value="">{tt('— choisir —')}</option>{(el||[]).map(x=><option key={x.id} value={x.id}>{x.prenom} {x.nom}</option>)}</select></label>
    <label><span>{tt('Pour quelle raison ? *')}</span><select value={f.motif} onChange={e=>setF({...f,motif:e.target.value})}>{MOTIFS.map(m=><option key={m} value={m}>{tt(m)}</option>)}</select></label>
    <label><span>{tt('Symbole')}</span><select value={f.icone} onChange={e=>setF({...f,icone:e.target.value})}>{Object.entries(ICO_F).map(([k,v])=><option key={k} value={k}>{v} {k}</option>)}</select></label></div>
    <Msg m={msg}/><div className="rang"><button className="btn grand">{tt('⭐ Donner l\'étoile')}</button></div></form>}
   {!peut&&<Msg m={msg}/>}
   {l&&(l.length?<div className="etoiles-grille">{l.map(x=><div key={x.id} className="etoile-carte"><span className="grand-ico" aria-hidden="true">{ICO_F[x.icone]||'⭐'}</span><b>{x.prenom} {x.nom}</b><span>{x.motif}</span><small>{fdate(x.date)} · {x.enseignant||tt('École')}</small>
    {peut&&<button className="lien danger" onClick={async()=>{if(confirm(tt('Retirer cette étoile ?'))){try{await api('/felicitations/'+x.id,{method:'DELETE'});load()}catch(e){setMsg({t:e.message})}}}}>{tt('Retirer')}</button>}</div>)}</div>:<Vide t="Aucune étoile pour le moment."/>)}</Page>
 );}

export function Aide(){
 const S=[['✅',tt('Tout est en ordre (payé, rendu, justifié)')],['⚠️',tt('Attention : un paiement est à faire')],['❌',tt('Problème : absence non justifiée, devoir non rendu')],['⏳',tt('En attente de validation par l\'école')],['⏰','En retard'],['⭐',tt('Félicitations ou note reçue')],['😀',tt('Excellent ou très bien')],['🙂','Bien'],['😐','Assez bien'],['😟',tt('À renforcer')],['🤝',tt('Besoin d\'aide : parlez-en à l\'enseignant')],['🔔','Nouvelle information pour vous'],['💳','Payer en ligne'],['📄',tt('Télécharger un document (bulletin, reçu)')],['✉️','Envoyer ou lire un message'],['🗓️','Emploi du temps']];
 return (
  <Page titre={tt('❓ Aide et légende des symboles')} sous={tt(
   'Ces dessins vous aident à comprendre l\'écran, même sans lire les textes.'
  )}>
   <div className="carte"><h2>{tt('Les symboles')}</h2><div className="legende">{S.map(([s,t])=><div key={s}><span className="sy" aria-hidden="true">{s}</span><span>{tt(t)}</span></div>)}</div></div>
   <div className="carte"><h2>{tt('💳 Comment payer en ligne ?')}</h2><ol className="pas-a-pas"><li><span>1</span>{tt('Allez dans')} <b>{tt('Payer et reçus')}</b> {tt('(bouton vert 💳).')}</li><li><span>2</span>{tt('Choisissez votre enfant et le montant, puis appuyez sur')} <b>{tt('Payer en ligne')}</b>.</li><li><span>3</span>{tt('Suivez l\'écran de paiement.')}</li><li><span>4</span>{tt('Vous recevez un')} <b>{tt('reçu')}</b> {tt('📄 à télécharger, et un message de confirmation ✉️.')}</li></ol></div>
   <div className="carte"><h2>{tt('📊 Comment lire le bulletin ?')}</h2><p>{tt('Chaque matière a sa')} <b>{tt('couleur')}</b> {tt('et son')} <b>{tt('dessin')}</b>{tt('. Plus la barre est longue, meilleure est la note. Le')} <b>{tt('trait foncé')}</b> {tt('montre la moyenne de la classe. Les')} <b>{tt('étoiles')}</b> {tt('et les')} <b>{tt('visages')}</b> {tt('résument le niveau.')}</p></div>
   <div className="carte"><h2>{tt('🙋 Besoin d\'aide ?')}</h2><p>{tt('Écrivez à l\'école depuis ✉️')} <b>{tt('Messagerie')}</b>{tt(', ou passez au secrétariat de l\'école.')}</p></div></Page>
 );}

export function Verifier({id,code}){
 const[r,setR]=useState(null);useEffect(()=>{api(`/public/verifier-recu/${id}/${code}`).then(setR).catch(x=>setR({erreur:x.message}))},[id,code]);
 return (
  <div className="landing"><div className="carte resultat">{!r?<p>{tt('Vérification en cours…')}</p>:r.valide?<><span className="grand-ico">✅</span><h2>{tt('Reçu authentique')}</h2><p>{tt('Reçu n°')} <b>{String(r.numero).padStart(6,'0')}</b>— <b>{tnd(r.montant_millimes)}</b></p><p>{tt('Émis le')} {fdate(r.date)} {tt('par')} {r.ecole}</p></>
    :<><span className="grand-ico">❌</span><h2>{tt('Reçu non reconnu')}</h2><p>{r.erreur||tt('Ce code ne correspond à aucun reçu valide, ou le reçu a été modifié.')}</p></>}<p><a href="/">{tt('↩️ Retour à l\'accueil')}</a></p></div></div>
 );}
export function VerifierRoute(){const{id,code}=useParams();return <Page titre={tt('🔎 Vérification d\'un reçu')}><Verifier id={id} code={code}/></Page>;}
