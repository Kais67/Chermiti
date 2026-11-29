// Plans d'abonnement : limites et fonctionnalités. db.plan est renseigné par le gestionnaire d'écoles ; sans plan (mode mono-école, tests) : aucune limite.
const TOUS=['general','financier','pedagogique','absences','enseignants','communications','salles','risques','strategique'];
const PLANS={
 essai:{libelle:'essai',eleves:60,bi:['general','financier']},
 standard:{libelle:'standard',eleves:500,bi:TOUS.filter(x=>!['risques','strategique'].includes(x))},
 premium:{libelle:'premium',eleves:null,bi:TOUS}};
const err=(s,m,code)=>Object.assign(new Error(m),{status:s,code});
async function verifierQuotaEleves(db,ajout=1){
 const p=PLANS[db.plan];if(!p||p.eleves==null)return;
 const n=(await db.prepare('SELECT COUNT(*) n FROM eleves WHERE deleted_at IS NULL').get()).n;
 if(n+ajout>p.eleves)throw err(402,`Limite du plan « ${p.libelle} » atteinte : ${p.eleves} élèves maximum. Contactez l'administration de la plateforme pour changer de plan.`,'LIMITE_PLAN')}
const biAutorise=(db,t)=>{const p=PLANS[db.plan];return!p||p.bi.includes(t)};
const joursRestants=fin=>fin?Math.ceil((new Date(fin+'T23:59:59Z').getTime()-Date.now())/864e5):null;
module.exports={PLANS,TOUS,verifierQuotaEleves,biAutorise,joursRestants};
