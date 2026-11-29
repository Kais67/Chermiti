// Export RGPD (portabilité) : toutes les données de l'école au format JSON. Réservé à l'administrateur de l'établissement (pas au directeur).
const TABLES=['annees_scolaires','users','classes','matieres','affectations','salles','creneaux','eleves','parent_eleve','evaluations','notes','frais','tarifs','paiements','absences','devoirs','messages','annonces','notifications','preinscriptions','felicitations','demandes_especes'];
module.exports=(app,db,{auth,roles})=>{
 const{adminStrict}=require('./middleware/auth');
 app.get('/api/admin/export',auth,roles('admin'),adminStrict,async(q,r)=>{
  const out={ecole:db.ecoleNom||null,exporte_le:new Date().toISOString(),tables:{}};
  for(const t of TABLES){let rows=await db.prepare(`SELECT * FROM ${t}`).all();if(t==='users')rows=rows.map(({password_hash,...u})=>u);out.tables[t]=rows}
  await db.prepare('INSERT INTO audit_log(user_id,entite,entite_id,action) VALUES(?,?,?,?)').run(q.user.id,'ecole',null,'export_donnees');
  r.setHeader('Content-Disposition',`attachment; filename="donnees-${db.ecole||'ecole'}-${out.exporte_le.slice(0,10)}.json"`);r.json(out)})};
