// Pages légales : politique de confidentialité et conditions d'utilisation (FR / AR / EN). MODÈLE à compléter par l'éditeur (identité, contact) avant publication.
import{useLang,SelecteurLangue,tt}from'./i18n';
const EDITEUR='[NOM DE L\'ÉDITEUR — À COMPLÉTER]',CONTACT='[ADRESSE E-MAIL DE CONTACT — À COMPLÉTER]';
const T={
fr:{priv:{h:'Politique de confidentialité',n:"Modèle à adapter : complétez l'identité de l'éditeur et le contact avant toute publication.",s:[
 ['Qui sommes-nous ?',`La plateforme de gestion scolaire est éditée par ${EDITEUR} (contact : ${CONTACT}). Chaque école utilisatrice est responsable des données de ses élèves ; l'éditeur agit comme sous-traitant technique.`],
 ['Données traitées','Élèves : nom, prénom, date de naissance, classe, notes, absences, photo, antécédents médicaux (facultatif). Parents et personnel : nom, e-mail, téléphone. Paiements : montants, dates, modes, références (aucune donnée de carte bancaire n\'est conservée par la plateforme). Journaux de connexion et d\'actions.'],
 ['Pourquoi ?','Gérer la scolarité : inscriptions, notes et bulletins, emplois du temps, devoirs, absences, paiements, communication entre l\'école et les familles, statistiques de pilotage pour la direction.'],
 ['Base légale','Exécution du service d\'éducation, obligations de l\'école et consentement du parent ou tuteur pour les données de l\'enfant (recueilli lors de la pré-inscription).'],
 ['Qui voit les données ?','Uniquement les personnes autorisées de l\'école concernée, selon leur rôle (un parent ne voit que ses enfants, un enseignant que ses classes). Les données de chaque école sont dans une base séparée : aucune autre école n\'y accède. Prestataires techniques : hébergeur et, le cas échéant, prestataire de paiement (Flouci, Konnect).'],
 ['Durée de conservation','Pendant la scolarité puis selon les obligations de l\'école ; effacement ou anonymisation sur demande.'],
 ['Vos droits','Accès, rectification, effacement, portabilité (export des données par l\'administrateur de l\'école), opposition. Adressez-vous à l\'administration de votre école ou à '+CONTACT+'.'],
 ['Sécurité','Connexion chiffrée (HTTPS), mots de passe chiffrés, accès limité par rôle, journalisation, sauvegardes.'],
 ['Enfants','L\'application est destinée aux parents, enseignants et administrations. Les comptes des élèves sont créés par l\'école.'],
 ['Suppression de compte','Les comptes sont créés et supprimés par l\'administrateur de l\'école : demandez-lui la suppression ou l\'anonymisation du dossier.']]},
 cond:{h:"Conditions d'utilisation",n:"Modèle à adapter avant publication.",s:[
 ['Objet',`Ces conditions encadrent l'usage de la plateforme de gestion scolaire éditée par ${EDITEUR}.`],
 ['Accès','Les comptes sont créés par l\'administrateur de chaque école. Vous êtes responsable de la confidentialité de votre mot de passe.'],
 ['Usage','Utilisation conforme à la gestion scolaire ; interdiction de tenter d\'accéder aux données d\'une autre école ou de perturber le service.'],
 ['Abonnement','L\'accès d\'une école dépend de son abonnement (plan et date de fin). À l\'expiration, l\'accès est suspendu jusqu\'à renouvellement ; les données sont conservées.'],
 ['Paiements','Les paiements en mode « TEST » ou « DÉMONSTRATION » n\'ont aucune valeur réelle. Les paiements en espèces ne sont enregistrés qu\'après validation par le secrétariat.'],
 ['Responsabilité','Le service est fourni « en l\'état » avec un effort raisonnable de disponibilité. Contact : '+CONTACT+'.']]}},
en:{priv:{h:'Privacy policy',n:'Template to adapt: fill in the publisher identity and contact before publishing.',s:[
 ['Who are we?',`The school management platform is published by ${EDITEUR} (contact: ${CONTACT}). Each school is responsible for its students' data; the publisher acts as a technical processor.`],
 ['Data processed','Students: name, date of birth, class, grades, absences, photo, medical history (optional). Parents and staff: name, email, phone. Payments: amounts, dates, methods, references (no card data is stored). Login and action logs.'],
 ['Why?','To manage schooling: enrolment, grades and report cards, timetables, homework, absences, payments, communication with families, management statistics.'],
 ['Legal basis','Provision of the education service, school obligations, and the parent or guardian\'s consent for the child\'s data (collected at pre-registration).'],
 ['Who sees the data?','Only authorised people of the school concerned, according to their role (a parent sees only their children, a teacher only their classes). Each school\'s data is in a separate database. Technical providers: hosting and, where applicable, a payment provider (Flouci, Konnect).'],
 ['Retention','During schooling then according to the school\'s obligations; deletion or anonymisation on request.'],
 ['Your rights','Access, rectification, erasure, portability (data export by the school administrator), objection. Contact your school or '+CONTACT+'.'],
 ['Security','Encrypted connection (HTTPS), hashed passwords, role-based access, logging, backups.'],
 ['Children','The app is intended for parents, teachers and administrations. Student accounts are created by the school.'],
 ['Account deletion','Accounts are created and deleted by the school administrator: ask them to delete or anonymise the record.']]},
 cond:{h:'Terms of use',n:'Template to adapt before publishing.',s:[
 ['Purpose',`These terms govern the use of the school management platform published by ${EDITEUR}.`],
 ['Access','Accounts are created by each school\'s administrator. You are responsible for keeping your password confidential.'],
 ['Use','Use must comply with school management; do not attempt to access another school\'s data or disrupt the service.'],
 ['Subscription','A school\'s access depends on its subscription (plan and end date). When it expires, access is suspended until renewal; data is kept.'],
 ['Payments','Payments in "TEST" or "DEMONSTRATION" mode have no real value. Cash payments are recorded only after validation by the school office.'],
 ['Liability','The service is provided "as is" with reasonable availability efforts. Contact: '+CONTACT+'.']]}},
ar:{priv:{h:'سياسة الخصوصية',n:'نموذج للتعديل : أكملوا هوية الناشر ووسيلة الاتصال قبل النشر.',s:[
 ['من نحن ؟',`تنشر منصّة تسيير المدارس ${EDITEUR} (الاتصال : ${CONTACT}). كل مدرسة مسؤولة عن بيانات تلاميذها، ويعمل الناشر كمزوّد تقني.`],
 ['البيانات المعالَجة','التلاميذ : الاسم واللقب وتاريخ الميلاد والقسم والأعداد والغيابات والصورة والسوابق الطبية (اختياري). الأولياء والموظفون : الاسم والبريد والهاتف. الدفعات : المبالغ والتواريخ والطرق والمراجع (لا تُحفظ أي بيانات بطاقة بنكية). سجلات الدخول والعمليات.'],
 ['لماذا ؟','لتسيير الدراسة : التسجيل والأعداد وبطاقات الأعداد وجداول الأوقات والواجبات والغيابات والدفعات والتواصل مع العائلات وإحصائيات القيادة.'],
 ['الأساس القانوني','تقديم الخدمة التربوية والتزامات المدرسة وموافقة الولي أو الكفيل على بيانات الطفل (تُجمع عند التسجيل الأولي).'],
 ['من يطّلع على البيانات ؟','المخوَّلون فقط في المدرسة المعنية حسب دورهم (الولي يرى أبناءه فقط، والمعلّم أقسامه فقط). بيانات كل مدرسة في قاعدة منفصلة. المزوّدون التقنيون : الاستضافة ومزوّد الدفع عند الاقتضاء (فلوسي، كونّكت).'],
 ['مدة الحفظ','طيلة الدراسة ثم حسب التزامات المدرسة ; المحو أو إخفاء الهوية عند الطلب.'],
 ['حقوقكم','النفاذ والتصحيح والمحو والنقل (تصدير البيانات من مدير المدرسة) والاعتراض. اتصلوا بإدارة مدرستكم أو بـ '+CONTACT+'.'],
 ['الأمان','اتصال مشفّر (HTTPS) وكلمات سر مشفّرة وصلاحيات حسب الدور وتسجيل العمليات ونسخ احتياطية.'],
 ['الأطفال','التطبيق موجّه للأولياء والمعلّمين والإدارات. حسابات التلاميذ تُحدثها المدرسة.'],
 ['حذف الحساب','يُحدث مدير المدرسة الحسابات ويحذفها : اطلبوا منه حذف الملف أو إخفاء هويته.']]},
 cond:{h:'شروط الاستعمال',n:'نموذج للتعديل قبل النشر.',s:[
 ['الموضوع',`تنظّم هذه الشروط استعمال منصّة تسيير المدارس التي ينشرها ${EDITEUR}.`],
 ['النفاذ','يُحدث مدير كل مدرسة الحسابات. أنتم مسؤولون عن سرّية كلمة سركم.'],
 ['الاستعمال','يجب أن يكون الاستعمال مطابقًا لتسيير المدرسة ; يُمنع محاولة النفاذ إلى بيانات مدرسة أخرى أو تعطيل الخدمة.'],
 ['الاشتراك','يرتبط نفاذ المدرسة باشتراكها (الباقة وتاريخ النهاية). عند الانتهاء يُعلَّق النفاذ إلى حين التجديد ; تبقى البيانات محفوظة.'],
 ['الدفعات','الدفعات في وضع « تجريبي » أو « عرض تجريبي » لا قيمة حقيقية لها. لا تُسجَّل الدفعات النقدية إلا بعد مصادقة أمانة المدرسة.'],
 ['المسؤولية','تُقدَّم الخدمة « كما هي » مع بذل جهد معقول للإتاحة. الاتصال : '+CONTACT+'.']]}}};
export default function Legal(){
 const{lang}=useLang(),page=location.pathname.startsWith('/conditions')?'cond':'priv',c=T[lang][page];
 return<main className="legal"><div className="barre-langue"><SelecteurLangue/><a href="/">{tt("↩️ Retour à l'accueil")}</a></div>
  <h1>{c.h}</h1><p className="note">{c.n}</p>{c.s.map(([t,x],i)=><section key={i}><h2>{t}</h2><p>{x}</p></section>)}
  <p><a href={page==='priv'?'/conditions':'/confidentialite'}>{page==='priv'?tt("Conditions d'utilisation"):tt('Politique de confidentialité')}</a></p></main>}
