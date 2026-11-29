const test=require('node:test'),assert=require('node:assert'),crypto=require('crypto'),fs=require('fs'),os=require('os'),path=require('path');
process.env.JWT_SECRET='test';process.env.SUPER_ADMIN_EMAIL='root@plateforme.tn';process.env.SUPER_ADMIN_PASSWORD='SuperSecret123';
delete process.env.DEFAULT_ECOLE_SLUG;delete process.env.DB_FILE;delete process.env.ALLOW_DEMO_SEED;
const PG=process.env.TEST_PG_URL,tmp=fs.mkdtempSync(path.join(os.tmpdir(),'ecoles-')),sfx=crypto.randomBytes(3).toString('hex');
process.env.DATA_DIR=tmp;process.env.UPLOADS_DIR=path.join(tmp,'up');
let srv,base,srvObj,admin,platformName;
const call=async(m,p,t,b,h={})=>{const r=await fetch(base+p,{method:m,headers:{'content-type':'application/json',...(t&&{authorization:'Bearer '+t}),...h},body:b&&JSON.stringify(b)});let j;try{j=await r.json()}catch{}return{s:r.status,j}};
test.before(async()=>{
 let target;
 if(PG){const{Client}=require('pg');admin=new Client({connectionString:PG});await admin.connect();platformName='pf_'+sfx;await admin.query(`CREATE DATABASE ${platformName}`);const u=new URL(PG);u.pathname='/'+platformName;target=u.toString();process.env.PG_ADMIN_URL=PG}
 else target=path.join(tmp,'platform.db');
 const{createServer}=require('../src/main');srvObj=await createServer({platformTarget:target});
 await new Promise(r=>{srv=srvObj.app.listen(0,()=>{base='http://127.0.0.1:'+srv.address().port;r()})})});
test.after(async()=>{srv.close();await srvObj.tenants.closeAll();await srvObj.platform.close();
 if(PG){const l=(await admin.query('SELECT datname FROM pg_database WHERE datname LIKE $1 OR datname=$2',['ecole\\_t'+sfx+'%',platformName])).rows.map(r=>r.datname);for(const n of l)await admin.query(`DROP DATABASE IF EXISTS "${n}" WITH (FORCE)`);await admin.end()}
 fs.rmSync(tmp,{recursive:true,force:true})});
test('multi-écoles : création, isolation des données et des jetons, suspension',async()=>{
 const A='t'+sfx+'-a',B='t'+sfx+'-b';
 assert.equal((await call('GET','/api/plateforme/ecoles')).s,401,'plateforme protégée');
 assert.equal((await call('POST','/api/plateforme/login',null,{email:'root@plateforme.tn',password:'faux'})).s,401);
 const sa=(await call('POST','/api/plateforme/login',null,{email:'root@plateforme.tn',password:'SuperSecret123'})).j.token;assert.ok(sa);
 const mk=(slug,nom,email,langue)=>call('POST','/api/plateforme/ecoles',sa,{slug,nom,langue_defaut:langue,admin:{email,password:'MotDePasse123',nom:'Dir '+nom}});
 assert.equal((await mk('X','Trop court','a@a.tn')).s,400,'identifiant invalide');
 assert.equal((await mk(A,'École A','a@a.tn','fr')).s,201);assert.equal((await mk(B,'École B','b@b.tn','ar')).s,201);
 assert.equal((await mk(A,'Doublon','c@c.tn')).s,409,'identifiant déjà pris');
 assert.equal((await call('GET','/api/plateforme/ecoles',sa)).j.length,2);
 const h=s=>({'x-ecole':s});
 assert.equal((await call('GET','/api/public/annonces')).j.code,'ECOLE_REQUISE','plusieurs écoles : code requis');
 assert.equal((await call('GET','/api/public/ecole',null,null,h('inconnue'))).s,404);
 assert.equal((await call('GET','/api/public/ecole',null,null,h(B))).j.langue_defaut,'ar');
 const lg=(s,e)=>call('POST','/api/auth/login',null,{email:e,password:'MotDePasse123'},h(s));
 assert.equal((await lg(B,'a@a.tn')).s,401,"l'admin de A n'existe pas dans B");
 const ta=(await lg(A,'a@a.tn')).j.token,tb=(await lg(B,'b@b.tn')).j.token;assert.ok(ta&&tb);
 assert.equal((await call('GET','/api/auth/moi',ta,null,h(B))).s,401,'jeton de A refusé par B');
 assert.equal((await call('GET','/api/auth/moi',ta,null,h(A))).s,200);
 const cl=await call('POST','/api/classes',ta,{niveau:'1re année',section:'A',capacite:20,annee_scolaire:(await call('GET','/api/annees',ta,null,h(A))).j[0].libelle},h(A));assert.equal(cl.s,201,JSON.stringify(cl.j));
 assert.equal((await call('GET','/api/classes',ta,null,h(A))).j.length,1);assert.equal((await call('GET','/api/classes',tb,null,h(B))).j.length,0,'bases indépendantes');
 assert.equal((await call('PUT','/api/plateforme/ecoles/'+B,sa,{statut:'suspendue'})).s,200);
 assert.equal((await call('GET','/api/classes',tb,null,h(B))).j.code,'ECOLE_SUSPENDUE');
 assert.equal((await call('GET','/api/classes',ta,null,h(A))).s,200,'A non affectée');
 const st=await call('GET','/api/plateforme/ecoles/'+A+'/stats',sa);assert.equal(st.j.classes,1);
 assert.equal(srvObj.tenants.cache.get(A).db.driver,PG?'pg':'sqlite');
});

test('SaaS : abonnement (plan, expiration), modification, réinitialisation du mot de passe administrateur',async()=>{
 const C='t'+sfx+'-c',sa=(await call('POST','/api/plateforme/login',null,{email:'root@plateforme.tn',password:'SuperSecret123'})).j.token,h={'x-ecole':C};
 assert.equal((await call('POST','/api/plateforme/ecoles',sa,{slug:C,nom:'École C',plan:'platine',admin:{email:'c@c.tn',password:'MotDePasse123'}})).s,400,'plan inconnu refusé');
 assert.equal((await call('POST','/api/plateforme/ecoles',sa,{slug:C,nom:'École C',plan:'standard',fin_abonnement:'2999-12-31',contact:{nom:'Mme C',email:'contact@c.tn'},admin:{email:'c@c.tn',password:'MotDePasse123'}})).s,201);
 const l=(await call('GET','/api/plateforme/ecoles',sa)).j.find(e=>e.slug===C);assert.equal(l.plan,'standard');assert.equal(l.fin_abonnement,'2999-12-31');assert.equal(l.contact_email,'contact@c.tn');
 assert.equal((await call('POST','/api/auth/login',null,{email:'c@c.tn',password:'MotDePasse123'},h)).s,200);
 // expiration : l'école est bloquée, les autres non ; prolongation → rétablie
 assert.equal((await call('PUT','/api/plateforme/ecoles/'+C,sa,{fin_abonnement:'2020-01-01'})).s,200);
 const ex=await call('POST','/api/auth/login',null,{email:'c@c.tn',password:'MotDePasse123'},h);assert.equal(ex.s,403);assert.equal(ex.j.code,'ABONNEMENT_EXPIRE');
 assert.equal((await call('GET','/api/public/ecole',null,null,{'x-ecole':'t'+sfx+'-a'})).s,200,'les autres écoles ne sont pas touchées');
 assert.equal((await call('PUT','/api/plateforme/ecoles/'+C,sa,{fin_abonnement:'2999-12-31',plan:'premium',nom:'École C renommée'})).s,200);
 assert.equal((await call('GET','/api/public/ecole',null,null,h)).j.nom,'École C renommée');
 assert.equal((await call('PUT','/api/plateforme/ecoles/'+C,sa,{fin_abonnement:'31/12/2999'})).s,400,'date invalide');
 // mot de passe administrateur oublié
 assert.equal((await call('POST',`/api/plateforme/ecoles/${C}/reinitialiser-admin`,null,{})).s,401,'réservé au super-administrateur');
 const rr=await call('POST',`/api/plateforme/ecoles/${C}/reinitialiser-admin`,sa,{});assert.equal(rr.s,200);assert.equal(rr.j.email,'c@c.tn');
 assert.equal((await call('POST','/api/auth/login',null,{email:'c@c.tn',password:'MotDePasse123'},h)).s,401,'ancien mot de passe invalide');
 const nl=await call('POST','/api/auth/login',null,{email:'c@c.tn',password:rr.j.mot_de_passe_temporaire},h);assert.equal(nl.s,200);assert.equal(nl.j.user.mdp_temporaire,true,'changement de mot de passe imposé');
 assert.equal((await call('POST',`/api/plateforme/ecoles/inconnue/reinitialiser-admin`,sa,{})).s,404)});

test('URL de base par école : TCP classique et socket Cloud SQL',()=>{
 const{avecBase}=require('../src/plateforme/tenants');
 assert.equal(avecBase('postgres://u:p@h:5432/postgres','ecole_a'),'postgres://u:p@h:5432/ecole_a');
 assert.equal(avecBase('postgres://u:p%40x@/plateforme?host=/cloudsql/proj:europe-west1:inst','ecole_a'),'postgres://u:p%40x@/ecole_a?host=/cloudsql/proj:europe-west1:inst');
 assert.equal(avecBase('postgresql://u:p@h/postgres?sslmode=require','ecole_a'),'postgresql://u:p@h/ecole_a?sslmode=require');
 assert.throws(()=>avecBase('mysql://x','y'))});

test('super-administrateur : changer son mot de passe ; réinitialisation forcée au démarrage',async()=>{
 const lg=(pw)=>call('POST','/api/plateforme/login',null,{email:'root@plateforme.tn',password:pw});
 const sa=(await lg('SuperSecret123')).j.token;
 assert.equal((await call('POST','/api/plateforme/mot-de-passe',null,{actuel:'x',nouveau:'NouveauMdp-12345'})).s,401);
 assert.equal((await call('POST','/api/plateforme/mot-de-passe',sa,{actuel:'faux',nouveau:'NouveauMdp-12345'})).s,400,'ancien mot de passe faux');
 assert.equal((await call('POST','/api/plateforme/mot-de-passe',sa,{actuel:'SuperSecret123',nouveau:'court'})).s,400,'trop court');
 assert.equal((await call('POST','/api/plateforme/mot-de-passe',sa,{actuel:'SuperSecret123',nouveau:'NouveauMdp-12345'})).s,200);
 assert.equal((await lg('SuperSecret123')).s,401,'ancien mot de passe refusé');assert.equal((await lg('NouveauMdp-12345')).s,200);
 // mot de passe perdu : réinitialisation forcée par variable d'environnement (sans terminal)
 const main=require('../src/main');process.env.SUPER_ADMIN_EMAIL='root@plateforme.tn';process.env.SUPER_ADMIN_PASSWORD='Reinitialise-98765';
 const{openPlatform}=require('../src/plateforme/tenants');
 assert.equal((await lg('Reinitialise-98765')).s,401,'sans FORCE_RESET le mot de passe ne change pas');
 process.env.SUPER_ADMIN_FORCE_RESET='true';await main.bootstrapSuperAdmin(srvObj.platform);delete process.env.SUPER_ADMIN_FORCE_RESET;
 assert.equal((await lg('Reinitialise-98765')).s,200,'mot de passe réinitialisé');assert.equal((await lg('NouveauMdp-12345')).s,401)});

test('plans : limite d\'élèves, tableaux de bord selon le plan, alerte d\'expiration, couleur, assistance, tableau de bord propriétaire',async()=>{
 const D='t'+sfx+'-d',sa=(await call('POST','/api/plateforme/login',null,{email:'root@plateforme.tn',password:'Reinitialise-98765'})).j.token,h={'x-ecole':D};
 const fin=new Date(Date.now()+10*864e5).toISOString().slice(0,10);
 assert.equal((await call('POST','/api/plateforme/ecoles',sa,{slug:D,nom:'École D',plan:'essai',fin_abonnement:fin,couleur:'violet',contact:{email:'d@d.tn'},admin:{email:'d@d.tn',password:'MotDePasse123'}})).s,201);
 assert.equal((await call('POST','/api/plateforme/ecoles',sa,{slug:'t'+sfx+'-x',nom:'X',couleur:'rose',admin:{email:'x@x.tn',password:'MotDePasse123'}})).s,400,'couleur inconnue refusée');
 const info=(await call('GET','/api/public/ecole',null,null,h)).j;assert.equal(info.couleur,'violet');assert.equal(info.plan,'essai');assert.match(info.annee,/^\d{4}-\d{4}$/);
 const t=(await call('POST','/api/auth/login',null,{email:'d@d.tn',password:'MotDePasse123'},h)).j.token;
 const moi=(await call('GET','/api/auth/moi',t,null,h)).j;assert.strictEqual(moi.mdp_temporaire,false,'booléen (plus de « 0 » affiché)');assert.equal(moi.abonnement.plan,'essai');assert.ok(moi.abonnement.jours_restants>=9&&moi.abonnement.jours_restants<=11,'jours restants calculés');
 // tableaux de bord : le plan essai n'ouvre que 2 tableaux
 const bi=(await call('GET','/api/bi',t,null,h)).j;assert.deepEqual(bi.tableaux,['general','financier']);assert.ok(bi.verrouilles.includes('strategique'));
 assert.equal((await call('GET','/api/bi/general',t,null,h)).s,200);const lock=await call('GET','/api/bi/strategique',t,null,h);assert.equal(lock.s,402);assert.equal(lock.j.code,'PLAN_INSUFFISANT');
 // limite d'élèves (essai : 60)
 const an=(await call('GET','/api/annees',t,null,h)).j[0].libelle;assert.equal((await call('POST','/api/classes',t,{niveau:'1re année',section:'A',capacite:45,annee_scolaire:an},h)).s,201);
 const dbD=(await srvObj.tenants.get(D)).db;for(let i=0;i<59;i++)await dbD.prepare("INSERT INTO eleves(nom,prenom,date_naissance,annee_entree,annee_scolaire) VALUES('N','P','2020-03-12','2026',?)").run(an);
 const el=i=>call('POST','/api/eleves',t,{nom:'Dernier'+i,prenom:'Eleve',date_naissance:'2020-03-12',annee_entree:'2026',annee_scolaire:an},h);
 const e1=await el(1);assert.equal(e1.s,201,'le 60e élève passe : '+JSON.stringify(e1.j));const refus=await el(2);assert.equal(refus.s,402,'le 61e est refusé');assert.equal(refus.j.code,'LIMITE_PLAN');
 // passage au plan premium par le super-admin : effet immédiat
 assert.equal((await call('PUT','/api/plateforme/ecoles/'+D,sa,{plan:'premium'})).s,200);
 assert.equal((await el(3)).s,201,'plan premium : plus de limite');assert.equal((await call('GET','/api/bi/strategique',t,null,h)).s,200);
 // assistance : entrer comme administrateur, tracé
 assert.equal((await call('POST',`/api/plateforme/ecoles/${D}/entrer`,null,{})).s,401);
 const en=await call('POST',`/api/plateforme/ecoles/${D}/entrer`,sa,{});assert.equal(en.s,200);
 const mo2=(await call('GET','/api/auth/moi',en.j.token,null,h)).j;assert.equal(mo2.role,'admin');assert.equal(mo2.via,'plateforme');
 assert.equal((await call('GET','/api/auth/moi',en.j.token,null,{'x-ecole':'t'+sfx+'-a'})).s,401,'le jeton d\'assistance ne vaut que pour cette école');
 assert.ok(await dbD.prepare("SELECT 1 FROM audit_log WHERE action='entree_assistance'").get(),'tracé dans le journal de l\'école');
 // tableau de bord du propriétaire
 await call('PUT','/api/plateforme/ecoles/t'+sfx+'-c',sa,{fin_abonnement:'2020-01-01'});
 const tb=await call('GET','/api/plateforme/tableau-de-bord',null);assert.equal(tb.s,401);
 const tdb=(await call('GET','/api/plateforme/tableau-de-bord',sa)).j;assert.ok(tdb.ecoles.total>=4&&tdb.ecoles.actives>=3);assert.ok(tdb.par_plan.premium>=1);assert.ok(tdb.expirees.some(x=>x.slug==='t'+sfx+'-c'));assert.ok(tdb.utilisation.some(x=>x.slug===D&&x.eleves>=61));
 // les écoles plus anciennes (sans plan en cache) ne sont pas limitées
 assert.ok(tdb.total_eleves>=61)});
