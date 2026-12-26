if(!window.THREE)document.getElementById("att").textContent="La 3D n’a pas pu se charger. Vérifie ta connexion puis recharge la page.";else try{
const $=i=>document.getElementById(i),R=Math.random,pick=a=>a[R()*a.length|0],PI=Math.PI,{sin,cos,abs,sqrt,min,max,exp,floor}=Math,clamp=(v,a,b)=>max(a,min(b,v)),ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const svg=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I={
ciseaux:svg('<circle cx="6" cy="18" r="3"/><circle cx="18" cy="18" r="3"/><path d="M7.500 15.500 17 3M16.500 15.500 7 3"/>'),
peigne:svg('<path d="M3 6h18v5H3zM5 11v8M9 11v8M13 11v8M17 11v8M20 11v8"/>'),
noeud:svg('<path d="M12 11C8 5 3 5 3 8v6c0 3 5 3 9-3 4 6 9 6 9 3V8c0-3-5-3-9 3zM11 13l-3 7M13 13l3 7"/>'),
sechoir:svg('<path d="M3 5l11-1a5 5 0 0 1 0 10L3 13zM11 14l1 7h4l-1-7"/><circle cx="14" cy="9" r="1.500"/>'),
fleur:svg('<circle cx="12" cy="12" r="2.500"/><circle cx="12" cy="6" r="3"/><circle cx="17.500" cy="10" r="3"/><circle cx="15.500" cy="17" r="3"/><circle cx="8.500" cy="17" r="3"/><circle cx="6.500" cy="10" r="3"/>'),
couronne:svg('<path d="M3 7l4 5 5-8 5 8 4-5-2 12H5z"/>'),
son:svg('<path d="M4 9h4l5-4v14l-5-4H4zM16 9c1.500 2 1.500 4 0 6M19 6c3 4 3 8 0 12"/>'),note:svg('<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>'),muet:svg('<path d="M4 9h4l5-4v14l-5-4H4zM17 9l5 6M22 9l-5 6"/>')};
const LOGOS=['ciseaux','peigne','noeud','sechoir','fleur','couronne'];
const THEMES=[['Laiton','#a57c3b','#efe8dc'],['Bordeaux','#7a2e35','#efe8dc'],['Bleu nuit','#2f4a6b','#efe8dc'],['Sauge','#5f7760','#efe8dc'],['Prune','#5d3f5c','#efe8dc'],['Terracotta','#a4553a','#efe8dc']];
const SKIN=['#f7cbb0','#e8b088','#cb8b5b','#935733','#5c3823'];
const COL=[['Noir','#241c22'],['Brun','#4a2a1b'],['Châtain','#84502c'],['Blond','#efcb82'],['Roux','#c04a1a'],['Rose','#ff5fa2'],['Violet','#7d45cc'],['Bleu','#2f7be6'],['Turquoise','#17b3ad'],['Rouge','#cc1a34'],['Argent','#c3c7d4'],['Menthe','#7fe3b4'],['Lavande','#b9a0f5'],['Corail','#ff7a5c'],['Fuchsia','#e0189a'],['Émeraude','#128a5c'],['Bleu nuit','#24316e'],['Pêche','#ffb38a'],['Platine','#f3ead8']];
const RUB=[['Rouge','#e0213c'],['Rose','#ff7fb4'],['Jaune','#ffc21f'],['Bleu','#2769e0'],['Violet','#8044c7'],['Blanc','#ffffff'],['Noir','#2b2228']];
const STY=[['lache','Lâchés'],['queue','Queue de cheval'],['couettes','Couettes'],['tresse','Tresse'],['tresses','Deux tresses'],['chignon','Chignon'],['demi','Demi-queue'],['africaine','Tresse africaine'],['flou','Chignon flou'],['buns','Space buns'],['couronne','Couronne tressée'],['afro','Afro'],['box','Box braids'],['hnat','Naturel'],['hpom','Pompadour'],['hraie','Raie de côté'],['hpic','En pics']];
const ORN=[['noeud','Nœud'],['bandeau','Bandeau'],['fleur','Fleur'],['perles','Perles'],['papillon','Papillon'],['etoiles','Étoiles'],['diademe','Diadème']];
const MASQ=[['Coco','#fff3dc'],['Fraise','#ff9db4'],['Avocat','#a9cf6b'],['Miel','#f0b13c']];
const SHOP=[
['c11','Menthe',60,'#7fe3b4','Teintes'],['c12','Lavande',60,'#b9a0f5','Teintes'],['c13','Corail',60,'#ff7a5c','Teintes'],['c14','Fuchsia',90,'#e0189a','Teintes'],['c17','Pêche',90,'#ffb38a','Teintes'],['c15','Émeraude',140,'#128a5c','Teintes'],['c16','Bleu nuit',140,'#24316e','Teintes'],['c18','Platine',220,'#f3ead8','Teintes'],
['demi','Coiffure Demi-queue',80,'#84502c','Style'],['afro','Coiffure Afro',150,'#2b2228','Style'],['box','Coiffure Box braids',240,'#5c3423','Style'],['perles','Barrette de perles',90,'#f4eee6','Style'],['papillon','Barrette papillon',120,'#5b8cff','Style'],['etoiles','Barrettes étoiles',160,'#ffd76a','Style'],['diademe','Diadème',400,'#e9b44c','Style'],
['m_rayures','Mur à rayures',100,'#ffc4d2','Déco','mur'],['m_pois','Mur à pois',100,'#ffb3c6','Déco','mur'],['m_fleurs','Mur fleuri',200,'#ffe08a','Déco','mur'],['m_etoiles','Mur étoilé',300,'#ffd76a','Déco','mur'],['m_coeurs','Mur à cœurs',300,'#ff8fb0','Déco','mur'],
['s_damier','Sol à damier',220,'#3b1230','Déco','sol'],['s_terrazzo','Sol terrazzo',180,'#f0e6df','Déco','sol'],['s_coeurs','Sol à cœurs',260,'#ff9dbb','Déco','sol'],['s_marbre','Sol en marbre',450,'#e9e2dd','Déco','sol'],
['i_ovale','Miroir ovale',140,'#d9b25a','Déco','mir'],['i_fleur','Miroir fleur',260,'#ffb3c6','Déco','mir'],['i_etoile','Miroir étoile',380,'#ffd76a','Déco','mir'],['i_coeur','Miroir cœur',500,'#e8356d','Déco','mir'],
['f_rose','Fauteuil velours rose',120,'#ea6f9d','Déco','fau'],['f_menthe','Fauteuil menthe',120,'#58bfa2','Déco','fau'],['f_blanc','Fauteuil blanc',180,'#efe6de','Déco','fau'],['f_or','Fauteuil doré',150,'#e2ab3c','Déco','fau'],['f_leopard','Fauteuil léopard',420,'#d9a25c','Déco','fau'],['plantes','Jungle de plantes',180,'#3f8f4f','Déco']];
SHOP.forEach(x=>x[2]*=3);const BASED={mur:'Mur uni',sol:'Parquet',mir:'Miroir rond',fau:'Fauteuil prune'};
/* outils à améliorer : 3 niveaux */
const OUTILS=[['brosse','Brosse','Démêler'],['bain','Bac à shampoing','Mousse, massage, masque et rinçage'],['sechoir','Sèche-cheveux','Sécher et brushing'],['ciseaux','Ciseaux','Couper'],['pinceau','Pinceau','Couleur, mèches et balayage'],['fer','Fer à coiffer','Lisser, onduler, boucler']],OPRIX=[300,900,2400];
const OUT={demeler:'brosse',gomme:'brosse',mousse:'bain',massage:'bain',rincer:'bain',masque:'bain',rincer2:'bain',secher:'sechoir',brushing:'sechoir',couper:'ciseaux',barbe:'ciseaux',frange:'ciseaux',couleur:'pinceau',decolorer:'pinceau',patine:'pinceau',maquillage:'pinceau',ongles:'pinceau',lisser:'fer',wavy:'fer',bigoudis:'fer'};
const EQUIPE=[['Camille',250],['Mehdi',600]],FORM=[180,420];
const NOMSH=['Lucas','Adam','Noah','Karim','Gabin','Malo','Yanis','Théo','Ibrahim','Raphaël','Enzo','Samir','Jules','Léon','Hugo'];
const MKZ={lev:['Lèvres',[['Rouge','#c8102e'],['Rose','#e8588f'],['Nude','#b9705f'],['Prune','#7a2348'],['Corail','#f0644a']]],fard:['Paupières',[['Rose','#e889b8'],['Doré','#d9a441'],['Bleu','#4f86e0'],['Violet','#8a5bc9'],['Fumé','#3f3640']]],joue:['Joues',[['Pêche','#f59a7a'],['Rose','#f2608a'],['Bronze','#b8683f']]]};
const ONC=[['Rouge','#d0142f'],['Rose','#ff5f9e'],['Corail','#ff7a5c'],['Violet','#8a5bc9'],['Bleu','#2f7be6'],['Menthe','#7fe3b4'],['Noir','#241c22'],['Doré','#d9a441'],['Blanc','#ffffff']],ONT={uni:'Uni',paillettes:'Paillettes',french:'French'};
const BAR={ras:'Rasé de près',trois:'Barbe de 3 jours',courte:'Barbe courte',moust:'Moustache',bouc:'Bouc'};
const TEN5=['Patineuse','Sirène','Pantalon','Tailleur','Robe de bal'],ROBC=[['Rose','#ff5fa2'],['Rouge','var(--neg)'],['Bleu','#3757c4'],['Vert','#1f9e8f'],['Violet','#8a4bc9'],['Jaune','#f2b52c'],['Noir','#2b2228'],['Blanc','#fff4ee']];
const DEFIS=[['clientes','Coiffe 6 clients',6,50],['cinq','Obtiens 3 fois 5 étoiles',3,70],['balayage','Réussis 2 balayages',2,70],['meches','Réussis 2 fois des mèches',2,70],['coupe','Fais 3 coupes réussies',3,60],['tresse','Fais 3 tresses',3,60],['chignon','Fais 3 chignons ou buns',3,60],['bonus','Attrape 12 bonus',12,50],['garcon','Coiffe 2 garçons',2,60],['serie','4 clients contents d’affilée',4,80],['fidele','Reçois 2 fidèles',2,60],['depense','Dépense 300 €',300,80]];
const NOMS=['Léa','Inès','Chloé','Aya','Jade','Manon','Zoé','Lina','Rose','Nour','Emma','Fatou','Mila','Clara','Mei','Anaïs','Salomé','Yasmine','Louise','Awa','Romane','Lou','Kenza','Alba','Margaux','Naïma','Sofia','Agathe','Leïla','Céleste'];
const TX={lisse:'Lisses',frise:'Bouclés',wavy:'Wavy'},LG={court:'Courts',mi:'Mi-longs',long:'Longs',plong:'Carré plongeant',degrade:'Dégradé',courth:'Coupe courte'},LV={court:.2,mi:.5,long:.86,plong:.24,degrade:.2,courth:.2};
/* étapes : clé, titre, consigne, caméra, geste */
const ALL=[
['gomme','Enlève le chewing-gum','Frotte chaque chewing-gum avec le glaçon pour le décoller.','dos','o'],
['demeler','Démêle ses cheveux','Glisse la brosse de haut en bas sur les nœuds.','dos','v'],
['mousse','Fais mousser','Frotte le shampoing partout sur les cheveux.','bac','o'],
['massage','Masse sa tête','Fais des petits ronds sur sa tête avec ton doigt.','bacm','o'],
['rincer','Rince la mousse','Passe la douchette jusqu’à ce qu’il n’y ait plus de mousse.','bac','v'],
['masque','Applique un masque','Choisis un masque en bas, puis étale-le sur les cheveux.','bac','v'],
['rincer2','Rince le masque','Passe la douchette pour révéler la brillance.','bac','v'],
['secher','Sèche ses cheveux','Passe le sèche-cheveux sur les mèches mouillées.','dos','v'],
['couper','Coupe les cheveux','Glisse les ciseaux de gauche à droite sur la ligne.','dos','h'],
['decolorer','Décolore ses cheveux','Choisis la force, puis applique le produit sur les mèches.','dos','v'],
['patine','Pose la patine','','dos','v'],
['couleur','Colore ses cheveux','Choisis un tube en bas, puis peins les mèches.','dos','v'],
['forme','Lisses ou bouclés ?','Choisis un outil en bas, puis passe-le sur les cheveux.','dos','v'],
['coiffer','Choisis la coiffure','Touche une coiffure en bas pour l’essayer.','coif',''],
['brushing','Fais le brushing','Passe la brosse et le sèche-cheveux sur toutes les mèches.','dos','v'],
['frange','Égalise sa frange','Passe les ciseaux partout sur sa frange.','vis','o'],
['barbe','Taille la barbe','Choisis un style, puis passe la tondeuse sur ses joues.','vis','o'],
['tenue','Choisis la tenue','Touche une tenue, puis sa couleur.','plein',''],
['rubans','Ajoute un accessoire','Touche un accessoire, puis sa couleur.','coif','']];
let STEPS=ALL;const setSteps=p=>{STEPS=p&&p.et?p.et.map(k=>ALL.find(s=>s[0]===k)):ALL};
const BAIN=['mousse','rincer'],SOIN=['mousse','massage','rincer','masque','rincer2'];
/* types de rendez-vous : poids, étapes, phrase de la cliente */
const RDV={
pointes:[3,()=>['demeler','couper'],['Juste les pointes, s’il te plaît ! Rien d’autre.','Coupe-moi juste les pointes, je veux garder ma longueur.']],
brushing:[2,()=>['demeler',...BAIN,'brushing'],['Un shampoing et un brushing, je suis pressée !']],
coupe:[3,()=>['demeler',...BAIN,'couper','brushing'],['Une coupe et un brushing, et c’est tout !','Pas de couleur aujourd’hui : une coupe et un brushing.']],
soin:[2,()=>['demeler',...SOIN,'secher'],['Je veux juste me détendre… un bon soin !','Mes cheveux sont abîmés, il leur faut un soin.']],
couleur:[2,()=>['demeler','couleur','brushing'],['Je veux changer de couleur, sans couper !']],
meches:[3,()=>['demeler','couleur',...(R()<.5?BAIN:[]),'brushing'],['Juste quelques mèches, pas toute la tête !','Des petites mèches, ce serait trop joli.']],
balayage:[3,()=>['demeler','couleur',...(R()<.5?BAIN:[]),'brushing'],['Un balayage, tout en dégradé vers les pointes !','Garde ma couleur en haut, je veux un balayage.']],
soiree:[2,()=>['demeler','forme','coiffer','rubans'],['J’ai une soirée ce soir, coiffe-moi !','Je sors ce soir ! Pas besoin de laver ni de couper.']],
express:[2,()=>['demeler','coiffer','rubans'],['Vite, une jolie coiffure avant l’école de danse !']],
surprise:[5,()=>['demeler','couper','couleur','forme','coiffer','rubans'],['Fais ce que tu veux !','Je n’ai aucune idée… fais ce que tu veux !','Carte blanche ! Étonne-moi.','Je te fais confiance, fais ce que tu veux !']],
totale:[3,()=>['demeler',...SOIN,'secher','couper','couleur','forme','coiffer','rubans'],['La totale ! Je veux tout changer.','Nouvelle année, nouvelle tête : on change tout !']]};
Object.assign(RDV,{
gomme:[2,()=>['gomme','demeler',...BAIN,'brushing'],['Au secours, j’ai du chewing-gum dans les cheveux !','Mon petit frère m’a collé un chewing-gum…']],
rate:[2,()=>['demeler','couleur','brushing'],['J’ai raté ma couleur à la maison… Rattrape ça !','Ne ris pas. J’ai voulu me colorer les cheveux toute seule.']],
indice:[3,()=>['demeler','couleur','coiffer','rubans'],['']],
theme:[0,()=>['demeler','couleur','coiffer','rubans'],['']],
mariee:[0,()=>['demeler',...SOIN,'secher','forme','coiffer','rubans'],['Je me marie tout à l’heure ! Tout doit être parfait.','C’est le grand jour… je compte sur toi !']],
influ:[0,()=>['demeler','couleur','forme','coiffer','rubans'],['Je te filme pour mes deux millions d’abonnés !','Fais-moi un look qui fera le buzz.']],
star:[0,()=>['demeler',...SOIN,'secher','couper','couleur','forme','coiffer','rubans'],['J’ai un tapis rouge dans une heure. Pas d’erreur.','Tu sais qui je suis, j’espère ?']]});
Object.assign(RDV,{
racines:[0,()=>['demeler','couleur',...BAIN,'brushing'],['Refais-moi mes racines, on voit ma vraie couleur !','Aïe, mes racines se voient… Tu me les refais ?','J’adore ma couleur, mais mes racines ont repoussé !']],
degorge:[0,()=>['demeler','couleur',...BAIN,'brushing'],['Ma couleur a dégorgé, regarde comme elle est pâle… Tu me la ravives ?','Trop de shampoings, ma couleur est toute délavée !']],
regret:[0,()=>['demeler','couleur','brushing'],['Je regrette un peu… Je veux retrouver ma couleur naturelle.','Ma mère a crié en voyant ma couleur. On revient au naturel ?']],
comme:[0,()=>['demeler',...BAIN,'brushing','coiffer','rubans'],['Comme la dernière fois, s’il te plaît !','La même coiffure que la dernière fois. Tu te souviens ?']],
gjour:[0,()=>['demeler',...BAIN,'forme','coiffer','rubans'],['Je me marie aujourd’hui, et c’est toi que je veux !']],
copine:[0,()=>['demeler','couleur','coiffer','rubans'],['']],
frange:[2,()=>['demeler','frange','brushing'],['J’ai coupé ma frange moi-même… Au secours !','Ne rigole pas. J’ai suivi un tuto pour couper ma frange.']],
photo:[3,()=>['demeler','couleur','coiffer','rubans'],['Je veux exactement ça ! Regarde ma photo.','J’ai trouvé cette photo, tu peux me faire pareil ?']],
look:[2,()=>['demeler','coiffer','rubans'],['Change-moi de tête, j’ai besoin de nouveauté !']],
hcoupe:[0,()=>['demeler',...BAIN,'couper','secher','coiffer','barbe'],['Une coupe et la barbe, comme d’habitude.','Rafraîchis-moi tout ça !']],
hrapide:[0,()=>['demeler','couper','coiffer'],['Juste une petite coupe, je suis pressé.']],
hbarbe:[0,()=>['barbe'],['Ma barbe part dans tous les sens…','Je viens juste pour la barbe.']],
hcouleur:[0,()=>['demeler','couleur','coiffer'],['Je veux changer de couleur, ose !']],
hlibre:[0,()=>['demeler','couper','couleur','coiffer','barbe'],['Fais ce que tu veux, je te fais confiance !','Carte blanche ! Étonne-moi.']]});
const RDVN={sign:'Ta création',pointes:'Juste les pointes',brushing:'Brushing',coupe:'Coupe',soin:'Soin',couleur:'Couleur',meches:'Mèches',balayage:'Balayage',racines:'Racines',degorge:'Couleur ravivée',regret:'Retour au naturel',frange:'Frange ratée',photo:'La photo',comme:'Comme la dernière fois',copine:'La copine',gjour:'Le grand jour',soiree:'Soirée',express:'Coiffure express',surprise:'Carte blanche',totale:'La totale',gomme:'Chewing-gum',rate:'Couleur ratée',indice:'Devinette',theme:'Événement',mariee:'Mariée',influ:'Influenceuse',star:'Star',look:'Relooking',hcoupe:'Coupe et barbe',hrapide:'Coupe homme',hbarbe:'Barbe',hcouleur:'Couleur homme',hlibre:'Carte blanche homme'};
const VIP={mariee:['Mariée',2],influ:['Influenceuse',3],star:['Star',4]};
const INDICES=[
{t:'Je veux ressembler à un coucher de soleil.',col:['Roux','Rose','Corail','Rouge'],sty:['lache','demi','flou','queue'],rub:['Jaune','Rouge','Rose']},
{t:'Transforme-moi en sirène !',col:['Turquoise','Bleu','Menthe'],sty:['lache','demi','tresse','africaine'],rub:['Bleu','Violet','Blanc']},
{t:'Je veux être aussi douce qu’un flocon de neige.',col:['Argent'],sty:['chignon','flou','tresse','africaine'],rub:['Blanc','Bleu']},
{t:'Un look de bonbon à la fraise !',col:['Rose','Rouge'],sty:['couettes','tresses','queue'],rub:['Rose','Rouge','Blanc']},
{t:'Façon vampire, mais chic.',col:['Noir','Rouge'],sty:['lache','chignon','queue'],rub:['Noir','Rouge']},
{t:'Je veux des cheveux couleur de miel et de blé.',col:['Blond','Châtain'],sty:['tresse','tresses','africaine','flou'],rub:['Jaune','Blanc','Rouge']},
{t:'Comme un champ de lavande en Provence.',col:['Violet','Lavande'],sty:['flou','tresse','demi','lache','africaine'],rub:['Violet','Jaune','Blanc']}];
const EVT={
noel:{nom:'Noël',t:'C’est pour le réveillon de Noël !',col:['Rouge','Argent','Blond'],sty:['chignon','flou','tresses','lache','tresse'],rub:['Rouge','Blanc'],pal:['#1f7a43','#c8152f','#e9b44c','#2c9356','#1f7a43']},
promo:{nom:'Bal de promo',t:'C’est le bal de promo ce soir, je veux briller !',col:['Blond','Rose','Violet'],sty:['chignon','demi','flou','lache','queue'],rub:['Rose','Violet','Blanc'],pal:['#b9a0f5','#ffd36b','#ff9dc4','#ffffff']},
mariage:{nom:'Mariage',t:'Je suis invitée à un mariage !',col:['Châtain','Blond','Roux'],sty:['chignon','flou','tresse','africaine','demi'],rub:['Blanc','Rose'],pal:['#ffffff','#ffd9e2','#ffb3c7','#f6ead9']},
halloween:{nom:'Halloween',t:'Je vais à une fête d’Halloween, fais-moi peur !',col:['Noir','Roux','Violet'],sty:['couettes','tresses','queue','lache'],rub:['Noir','Violet','Rouge'],pal:['#f0761e','#3a2150','#f0761e','#1d1422','#7d45cc']},
defile:{nom:'Défilé de mode',t:'Je défile dans une heure, ose tout !',col:['Bleu','Turquoise','Argent','Rose'],sty:['queue','chignon','tresse','africaine'],rub:['Noir','Blanc','Bleu'],pal:['#1b1620','#e9b44c','#ffffff','#1b1620']}};
const NIV=[[0,'Petit salon'],[40,'Salon de quartier'],[120,'Salon branché'],[250,'Salon réputé'],[450,'Salon de stars'],[750,'Palace de la coiffure']];
const GAIN={2:'la tresse africaine, les space buns et les mariées',3:'le chignon flou et les influenceuses',4:'la couronne tressée et les stars',5:'encore plus de stars',6:'le titre suprême'};
const CTN={tout:'Tout',meches:'Mèches',balayage:'Balayage',racines:'Racines'};
const lab=(a,k)=>a.find(x=>x[0]===k||x[1]===k);
const KEY='millionnhair1';
let S={nom:'',logo:'ciseaux',th:0,av:{skin:SKIN[1],col:COL[2][1],sty:'chignon',rob:'#3b1230',frange:1},son:1,mus:1,or:1500,rep:null,file:[],sel:0,fid:{},out:{},emp:[],vu:{sty:{},col:{},ty:{},orn:{}},serie:0,mix:'m',nb:0,nj:0,jour:1,own:[],album:[],open:0,cl:null,step:-1,face:'',m:null};
/* ---------- moteur de cheveux ---------- */
const LMAX=5.6,SN=34,KV=5,LIN=h=>new THREE.Color(h).convertSRGBToLinear();
const ZT=[[0,.60],[.55,.55],[.95,.36],[1.25,.12],[1.5,-.02],[1.8,-.3],[PI,-.52]];
function zone(x,y,z){const a=abs(Math.atan2(x,z));let i=1;while(i<ZT.length-1&&a>ZT[i][0])i++;const p=ZT[i-1],q=ZT[i];return y>p[1]+(q[1]-p[1])*(a-p[0])/(q[0]-p[0])}
const EX=.80,EY=1.0,EZ=.92;
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
const K=[];{const M=1060;for(let i=0;i<M;i++){const y=1-2*(i+.5)/M,r=sqrt(1-y*y),a=i*2.399963,x=sin(a)*r,z=cos(a)*r;if(!zone(x,y,z))continue;
  const q=rnd()*6.283,m=sqrt(rnd());K.push({x,y,z,r:rnd(),vx:cos(q)*m,vy:sin(q)*m,ph:rnd()*6.28,sh:.84+rnd()*.3,sg:x<0?-1:1,g:K.length%3,fr:z>.3&&abs(x)<.52&&y>.6})}}
const N=K.length;
/* mèches regroupées : les voisines ondulent ensemble */
const CLU=[];{const G=[];for(let i=0;i<84;i++){const y=1-2*(i+.5)/84,r=sqrt(1-y*y),a=i*2.4;G.push({x:sin(a)*r,y,z:cos(a)*r,n:0,sx:0,sy:0,sz:0,cp:rnd()*6.28})}
 for(const k of K){let b=9,g;for(const q of G){const d=(q.x-k.x)**2+(q.y-k.y)**2+(q.z-k.z)**2+(q.x*k.x<0?.2:0);if(d<b){b=d;g=q}}k.g0=g;g.n++;g.sx+=k.x;g.sy+=k.y;g.sz+=k.z;k.cp=g.cp;k.rp=k.ph;k.me=floor((Math.atan2(k.x,k.z)+PI)*4.2+.5)%3===0&&k.r<.86?1:0}
 for(const g of G)if(g.n){const l=Math.hypot(g.sx,g.sy,g.sz);g.id=CLU.length;CLU.push({x:g.sx/l,y:g.sy/l,z:g.sz/l,r:.5,vx:0,vy:0,ph:0,sg:g.sx<0?-1:1,buf:null,key:''})}for(const k of K){k.cl=k.g0.id;k.lay=clamp(k.y*.42+k.z*.22+.5,0,1)}}
const ROL=[];{for(let i=0;i<60;i++){const y=1-2*(i+.5)/60,r=sqrt(1-y*y),a=i*2.4,x=sin(a)*r,z=cos(a)*r;if(zone(x,y+.02,z)&&z<.55)ROL.push([x,y,z])}
  for(const k of K){let b=9;ROL.forEach((r,i)=>{const d=(r[0]-k.x)**2+(r[1]-k.y)**2+(r[2]-k.z)**2;if(d<b){b=d;k.ro=i}})}}
const A={queue:[0,.60,-.80],couettesL:[-.86,.05,-.5],couettesR:[.86,.05,-.5],tresse:[0,-.42,-.91],tressesL:[-.60,-.30,-.74],tressesR:[.60,-.30,-.74],chignon:[0,.80,-.6],demi:[0,.42,-.91],africaine:[0,.86,-.50],flou:[0,-.16,-.98],bunL:[-.60,.74,-.12],bunR:[.60,.74,-.12]};
const Q=new Float32Array(N*SN*3),P=new Float32Array(N*SN*3),live=new Uint8Array(N);
let H={sty:'lache',st:[],frange:0,mode:'dos',cape:1};  /* st[i]={len,curl,kn,foam,wet,rol,msk,c[8]} */
const cl={};
function hit(p,off,cape){ /* collisions tête + buste */
  const ex=EX*(1+off),ey=EY*(1+off),ez=EZ*(1+off);let l=sqrt((p[0]/ex)**2+(p[1]/ey)**2+(p[2]/ez)**2);if(l<1){p[0]/=l;p[1]/=l;p[2]/=l}
  if(H.mode==='bac')return;
  const cy=-3.2,rx=(cape?1.83:1.33)+off,ry=1.56+off,rz=(cape?1.09:.70)+off,dy=max(0,p[1]-cy);
  l=sqrt((p[0]/rx)**2+(dy/ry)**2+(p[2]/rz)**2);if(l<1&&l>.001){if(p[2]<.12){const q=1-(p[0]/rx)**2-(dy/ry)**2;p[2]=min(p[2],-rz*sqrt(max(0,q)))}else{p[0]/=l;p[2]/=l;if(dy>0)p[1]=cy+dy/l}}
  if(cape&&p[1]<-1.9&&abs(p[0])<1.9&&p[2]<-.15){const b=-(1.02+.66*ss(-1.9,-4.4,p[1]))-off;if(p[2]>b)p[2]=b}
}
function mkcl(key){if(key==='africaine'){const o=[],p=[0,.86*1.08,-.50];let d=[0,.1,-1];for(let i=0;i<44;i++){o.push([p[0],p[1],p[2]]);const sk=p[1]>-.75,g=sk?[0,-.75,p[1]>.2?-.5:.55]:[0,-1,0];d=[0,d[1]*.55+g[1]*.45,d[2]*.55+g[2]*.45];const l=Math.hypot(...d);for(let j=0;j<3;j++){d[j]/=l;p[j]+=d[j]*.16}hit(p,.10,H.cape)}return cl[key]=o}
  const a=A[key],o=[],p=[a[0]*EX*1.1,a[1]*EY*1.1,a[2]*EZ*1.1];let d=[a[0],a[1]*.6,a[2]];const up=key==='queue'?.9:.55;
  for(let i=0;i<44;i++){o.push([p[0],p[1],p[2]]);const g=1-up*exp(-i*.32);d=[d[0]*(1-g*.55),d[1]*(1-g*.5)-g*.55,d[2]*(1-g*.55)];const l=Math.hypot(...d);for(let j=0;j<3;j++){d[j]/=l;p[j]+=d[j]*.16}hit(p,.2,H.cape)}return cl[key]=o}
function clat(o,s,out){const f=clamp(s/.16,0,42.99),i=f|0,t=f-i;for(let j=0;j<3;j++)out[j]=o[i][j]+(o[i+1][j]-o[i][j])*t}
const base=k=>.75+(k.y+.5)*.75;
let avgLen=.8;
const total=(k,s)=>H.hom?.09+max(0,s.len)*1.75:base(k)+s.len*LMAX;
function styleOf(k){const s=H.sty;if(H.mode==='bac')return['lache'];if(H.hom)return['hom'];if(s==='afro')return['afro'];if(s==='box')return['box'];if(s==='couronne')return H.frange&&k.fr?['fr']:['cour'];
  if(H.frange&&k.fr)return['fr'];
  if(s==='lache')return['lache'];if(s==='demi')return k.y>.12?['tail','demi']:['lache'];
  if(s==='couettes')return['tail',k.sg<0?'couettesL':'couettesR'];if(s==='tresses')return['braid',k.sg<0?'tressesL':'tressesR'];
  if(s==='tresse')return['braid','tresse'];if(s==='chignon')return['bun','chignon'];if(s==='buns')return['bun',k.sg<0?'bunL':'bunR'];if(s==='africaine')return['afr','africaine'];if(s==='flou')return k.z>.05&&abs(k.x)>.5&&k.r<.42?['meche']:['bun','flou'];return['tail','queue']}
const FQ=c=>2.5+c*3,tp=[0,0,0],MB=new Float32Array(SN*3),round1=v=>Math.round(v*8)/8;
/* une mèche descend sous son poids, glisse sur la tête et les épaules */
function marche(k,L,off,fr,bac,cu,O){const ds=L/(SN-1),f0=1+off*.4;let p=[k.x*EX*f0,k.y*EY*f0,k.z*EZ*f0],d;const tz=k.z;
  if(fr)d=[k.x*.3,-.25,1];else if(bac)d=[k.x*.6,.7,-.35];else{const f=ss(-.12,.45,k.z);d=k.y>.3?[k.sg*(.55+abs(k.x))*f+(k.x*.9+k.vx*.35)*(1-f),-.1,-.35-(k.z>0?.35:0)-.9*(1-f)]:[k.x*.4,-1,k.z*.2-.1]}
  for(let j=0;j<SN;j++){const t=j/(SN-1);O[j*3]=p[0];O[j*3+1]=p[1];O[j*3+2]=p[2];
    let gx=0,gy=-1,gz=0;
    if(bac){gx=k.vx*.5;gy=.75;gz=-.55}else if(fr){gx=k.x*.15;gz=-.1}
    else{if(p[1]>-1.55){gz=-.2;if(p[2]>.02&&abs(p[0])<.95){gx=k.sg*(p[2]>.3?1.1:.5);gz=-.75}}else{gx=k.vx*.05;if(p[2]>-.35&&tz<.4)gz=-.35}gx+=clamp(p[0]/1.1,-1,1)*cu*.14*(1-t);if(p[1]<-1.2&&p[2]<0)gx+=(k.x*1.25-p[0])*.16}
    const c=j*ds<.5?.5:.62;d[0]=d[0]*c+gx*.5;d[1]=d[1]*c+gy*.5;d[2]=d[2]*c+gz*.5;const l=Math.hypot(d[0],d[1],d[2])||1;d[0]/=l;d[1]/=l;d[2]/=l;
    p[0]+=d[0]*ds;p[1]+=d[1]*ds;p[2]+=d[2]*ds;hit(p,off,H.cape);
    if(bac){if(p[2]<-1.35+k.r*.3)p[2]=-1.35+k.r*.3;const dx=p[0],dy=p[1]-2.9,l2=Math.hypot(dx,dy),rm=2.55-k.r*.3;if(dy>0&&l2>rm){p[0]=dx/l2*rm+k.vx*.05;p[1]=2.9+dy/l2*rm;d[0]=k.sg*.8;d[1]=-.2}}}
  for(let n=0;n<3;n++){let a0=O[6],a1=O[7],a2=O[8];for(let j=3;j<SN-1;j++){const w=j*3,x=O[w],y=O[w+1],z=O[w+2];O[w]=(a0+2*x+O[w+3])/4;O[w+1]=(a1+2*y+O[w+4])/4;O[w+2]=(a2+2*z+O[w+5])/4;a0=x;a1=y;a2=z}}}
const brL=()=>max(.35,avgLen*LMAX*.86*(1-.22*(H.st[0]?H.st[0].curl:0))+.25);
function compute(i){
  const k=K[i],s=H.st[i],o=i*SN*3,cu=s.curl,[m,an]=styleOf(k),bac=H.mode==='bac';
  const off=.05+k.r*.08+k.lay*.09+cu*.05,put=(j,x,y,z)=>{const w=o+j*3;Q[w]=x;Q[w+1]=y;Q[w+2]=z};
  if(s.rol&&m!=='fr'){const r=ROL[k.ro],ax=[-r[2],0,r[0]],al=Math.hypot(ax[0],ax[2])||1;ax[0]/=al;ax[2]/=al;
    const u=[r[1]*ax[2],r[2]*ax[0]-r[0]*ax[2],-r[1]*ax[0]],R1=.17;
    for(let j=0;j<SN;j++){if(j<9){const t=j/9,dx=k.x+(r[0]-k.x)*t,dy=k.y+(r[1]-k.y)*t,dz=k.z+(r[2]-k.z)*t,l=Math.hypot(dx,dy,dz),f=(1.05+t*.06)/l;put(j,dx*f*EX+ax[0]*k.vx*.3*t,dy*f*EY,dz*f*EZ+ax[2]*k.vx*.3*t)}
      else{const a=(j-9)/20*PI*3-PI/2,q=R1+.03*k.r,n=cos(a),b=sin(a);put(j,r[0]*EX*1.28+ax[0]*k.vx*.32+u[0]*q*n+r[0]*q*b,r[1]*EY*1.28+u[1]*q*n+r[1]*q*b,r[2]*EZ*1.28+ax[2]*k.vx*.32+u[2]*q*n+r[2]*q*b)}}
    return}
  if(m==='lache'||m==='fr'||m==='meche'){
    const fr=m==='fr',cv=m==='meche'?max(cu,.55):cu,L=fr?s.fl||.78+k.r*.1:(m==='meche'?min(total(k,s),1.5+k.r*1.6):total(k,s))*(1-.22*cv),ds=L/(SN-1);
    marche(k,L,off,fr,bac,cv,MB);
    const w0=!fr&&!bac?clamp((cv-.22)*2.1,0,.97):0;let gb=null;
    if(w0>0){const c=CLU[k.cl],Lg=round1(L),ky=Lg+H.sty+H.cape+round1(cv);if(c.key!==ky){c.key=ky;c.buf=c.buf||new Float32Array(SN*3);marche(c,Lg,.10+cv*.06,0,0,cv,c.buf)}gb=c.buf}
    const fq=FQ(cv);
    for(let j=0;j<SN;j++){const q=j*ds,r=ss(.2,1.1,q);let x=MB[j*3],y=MB[j*3+1],z=MB[j*3+2];
      if(gb){const w=w0*r;x+=(gb[j*3]+k.vx*.05-x)*w;y+=(gb[j*3+1]-y)*w;z+=(gb[j*3+2]+k.vy*.04-z)*w}
      if(cv>.02){const a=q*fq+k.cp+k.vx*(w0>0?.75:.3),am=(.045+.145*cv)*min(1,cv*3)*r*(1+.16*k.vy);x+=cos(a)*am;z+=sin(a)*am;y+=(bac?sin(a)*am*.5:0)+k.ph*.012*w0*r}
      if(s.kn){x+=sin(j*2.3+k.ph*3)*.03*r;z+=cos(j*3.1+k.ph)*.03*r}
      put(j,x,y,z)}
    return}
  if(m==='hom'){const top=k.y>.32?1:0,L=total(k,s),ds=L/(SN-1),sy=H.sty;let p=[k.x*EX*1.045,k.y*EY*1.045,k.z*EZ*1.045];
    let d=!top?[k.x*.6,-.5,k.z*.5]:sy==='hpom'?[k.x*.35,1,.35*k.z+.1]:sy==='hraie'?[.75,.55,.25]:sy==='hpic'?[k.x*.45+k.vx*.3,1,k.z*.35+.25+k.vy*.3]:[k.x*.55+k.vx*.35,.4,.7*k.z+.35];
    const g=!top?[k.x*.12,-1,k.z*.05-.05]:sy==='hpom'?[k.x*.45,-.25,-1]:sy==='hraie'?[1,-.42,-.12]:sy==='hpic'?[k.x*.35,1,k.z*.2+.15]:[k.x*.42+k.vx*.35,-.85,k.z>0?.36:-.36],b=sy==='hpic'?.05:sy==='hpom'?.24:.4;
    for(let j=0;j<SN;j++){const q=j*ds,r=ss(.1,.5,q),am=cu*.075*r,aa=q*(5+cu*5)+k.cp;put(j,p[0]+cos(aa)*am,p[1]+sin(aa*1.1)*am*.6,p[2]+sin(aa)*am);const w=min(1,b*ds*22);for(let n=0;n<3;n++)d[n]+=(g[n]-d[n])*w;const l=Math.hypot(d[0],d[1],d[2])||1;for(let n=0;n<3;n++){d[n]/=l;p[n]+=d[n]*ds}hit(p,.05+k.r*.05+(top?.03:0),H.cape)}return}
  if(m==='afro'){const LL=.42+min(1,s.len)*.85,l=1;for(let j=0;j<SN;j++){const t=j/(SN-1),f=1.02+t*LL*(.80+.28*k.r),a=t*13+k.ph,am=.13*ss(0,.25,t);put(j,k.x*EX*f+cos(a)*am+k.vx*.12*t,k.y*EY*f+sin(a)*am+.06*t,k.z*EZ*f+sin(a*1.3)*am+k.vy*.12*t-(k.z>.35?t*.12:0))}return}
  if(m==='box'){const c=CLU[k.cl],L=1.0+avgLen*LMAX*.92,ds=L/(SN-1),ky='box'+round1(L)+H.cape;if(c.key!==ky){c.key=ky;c.buf=c.buf||new Float32Array(SN*3);marche(c,L,.10+(k.cl%5)*.03,0,0,0,c.buf)}const G=c.buf;
    for(let j=0;j<SN;j++){const q=j*ds,e=ss(0,.35,q),en=1-ss(L*.93,L,q),ta=q*7,g=k.g*2.0944,x0=k.x*EX*1.05,y0=k.y*EY*1.05,z0=k.z*EZ*1.05,sp=.045*(.6+.4*en);put(j,x0+(G[j*3]+(.075*sin(ta+g)+k.vx*sp)*1-x0)*e,y0+(G[j*3+1]-y0)*e,z0+(G[j*3+2]+.045*sin(2*(ta+g))+k.vy*sp-z0)*e)}return}
  if(m==='cour'){const th=Math.atan2(k.x,k.z),dir=k.sg,LA=1.1+avgLen*2.2,C=(a,o)=>{o[0]=sin(a)*EX*1.13;o[1]=.40+.20*cos(a);o[2]=cos(a)*EZ*1.10-.02;return o},T=[0,0,0];C(th,T);const tx=T[0]/EX,ty=T[1]/EY,tz=T[2]/EZ;
    for(let j=0;j<SN;j++){if(j<8){const t=j/8,e=t*t*(3-2*t);let x=k.x+(tx-k.x)*e,y=k.y+(ty-k.y)*e,z=k.z+(tz-k.z)*e;const l=Math.hypot(x,y,z)||1,f=(1.045+k.r*.05+.06*e)/l;put(j,x*f*EX,y*f*EY,z*f*EZ);continue}
      const t=(j-8)/(SN-9),a=th+dir*0+t*LA;C(a,T);const ta=a*5.5,g=k.g*2.0944,w=ss(0,.12,t)*(1-ss(.88,1,t)),r=.17*sin(ta+g)*w,o=.085*sin(2*(ta+g))*w+.06,sp=.085;const nx=sin(a),nz=cos(a);put(j,T[0]+nx*o+k.vx*sp*abs(nz)+nx*k.vy*sp*.5,T[1]+r+k.vy*sp,T[2]+nz*o+k.vx*sp*abs(nx)+nz*k.vy*sp*.5)}return}
  const a=A[an],n0=8,L=max(.35,(m==='tail'?s.len:avgLen)*LMAX*(1-.22*cu)*(m==='braid'?.86:.95)+.25),o1=cl[an];
  if(m==='afr'){const sj=clamp((.82-k.y)*1.15,.03,1.45),T=[0,0,0],LT=1.35+brL();clat(o1,sj,T);const tx=T[0]/EX,ty=T[1]/EY,tz=T[2]/EZ;
    for(let j=0;j<SN;j++){if(j<n0){const t=j/n0,e=t*t*(3-2*t);let x=k.x+(tx-k.x)*e,y=k.y+(ty-k.y)*e,z=k.z+(tz-k.z)*e;const l=Math.hypot(x,y,z)||1,f=(1.04+k.r*.05+.05*e)/l;put(j,x*f*EX,y*f*EY,z*f*EZ);continue}
      const t0=(j-n0)/(SN-1-n0),q=sj+(LT-sj)*t0,t=q/LT;clat(o1,q,tp);const ta=q*3.6,fl=ss(.89,.94,t),g=k.g*2.0944,w=(1-t*.35)*(1-fl)*ss(0,.12,t0),sk=1-ss(1.1,1.6,q),bx=(.24+.05*sk)*sin(ta+g)*w,bz=(.11)*sin(2*(ta+g))*w,sp=.115*(1-t*.3)*(1-fl)+fl*(.05+(t-.89)*1.5);
      put(j,tp[0]+bx+k.vx*sp,tp[1]+(tp[1]>.2?bz*.6:0),tp[2]-.05+bz+k.vy*sp*.7)}return}
  for(let j=0;j<SN;j++){
    if(j<n0){const t=j/n0,e=t*t*(3-2*t);let x=k.x+(a[0]-k.x)*e,y=k.y+(a[1]-k.y)*e,z=k.z+(a[2]-k.z)*e;const l=Math.hypot(x,y,z)||1,f=(1.035+k.r*.07*sin(t*PI)+.02)/l;put(j,x*f*EX+k.vx*.07*e,y*f*EY+k.vy*.07*e,z*f*EZ);continue}
    const t=(j-n0)/(SN-1-n0),q=t*L;
    if(m==='bun'){const zb=an==='bunL'||an==='bunR'?.78:1,R0=(.2+.16*avgLen)*zb,rr=(.13+.17*avgLen+cu*.03)*zb,th=k.ph+t*(3+avgLen*7),f=k.r*6.28+th*.6,h=(.55+.45*k.r);
      const c=[a[0]*EX+a[0]*.3,a[1]*EY+.22+.1*avgLen,a[2]*EZ-.16],w=R0+rr*h*cos(f),e=ss(0,.15,t);
      const ux=1,vy=.6,vz=.8;put(j,c[0]+ux*cos(th)*w*e,c[1]+vy*sin(th)*w*e+rr*h*sin(f)*.8,c[2]+vz*sin(th)*w*e-rr*h*sin(f)*.6);continue}
    clat(o1,q,tp);
    if(m==='braid'){const ta=q*3.3,fl=ss(.86,.92,t),g=k.g*2.0944,w=(1-t*.3)*(1-fl)*ss(0,.06,t),bx=.21*sin(ta+g)*w,bz=.12*sin(2*(ta+g))*w,sp=(.115*(1-t*.3))*(1-fl)+fl*(.05+(t-.86)*1.3);
      put(j,tp[0]+bx+k.vx*sp,tp[1],tp[2]-.06+bz+k.vy*sp*.8);continue}
    const sp=.08+(.30+cu*.16)*sin(PI*min(.93,t*.72+.06))*min(1,L/1.6),r=ss(0,.6,q),aa=q*(2.5+cu*1.5)+k.cp,am=(.05+.11*cu)*min(1,cu*3)*r;
    put(j,tp[0]+k.vx*sp*1.15+cos(aa)*am,tp[1]+(q<.6?k.vy*.1:0),tp[2]+k.vy*sp*.75-.02+sin(aa)*am-.1*r);
  }
}
/* géométrie */
const NV=N*SN*KV,gP=new Float32Array(NV*3),gN=new Float32Array(NV*3),gT=new Float32Array(NV*3),gC=new Float32Array(NV*3),gU=new Float32Array(NV*2),gS=new Float32Array(NV*4),gW=new Float32Array(NV),gB=new Float32Array(NV);
const hg=new THREE.BufferGeometry();
{const ix=[];for(let i=0;i<N;i++)for(let j=0;j<SN;j++)for(let q=0;q<KV;q++){const v=(i*SN+j)*KV+q;gU[v*2]=q/KV;gU[v*2+1]=j/(SN-1);gS[v*4]=K[i].r;gB[v]=K[i].lay*.65+K[i].r*.35;if(j<SN-1){const a=v,b=(i*SN+j)*KV+(q+1)%KV,c=a+KV,d=b+KV;ix.push(a,b,c,b,d,c)}}
hg.setIndex(ix);[['position',gP,3],['normal',gN,3],['aT',gT,3],['aC',gC,3],['aU',gU,2],['aS',gS,4],['aW',gW,1],['aB',gB,1]].forEach(([n,a,s])=>hg.setAttribute(n,new THREE.BufferAttribute(a,s).setUsage(THREE.DynamicDrawUsage)));
hg.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,-2,0),12)}
/* quantité de mousse, d'eau ou de masque à un endroit de la mèche (s.z = avancée de l'étape, 8 zones) */
function ring(s,w,cf){let z=0;if(s.z){const a=cf|0,b=min(7,a+1);z=s.z[a]+(s.z[b]-s.z[a])*(cf-a)}const k=H.pr;
  if(w==='foam')return k==='mousse'?z:k==='rincer'?s.foam*(1-z):s.foam;if(w==='wet')return k==='secher'||k==='brushing'?s.wet*(1-z):s.wet;return k==='masque'?z:k==='rincer2'?(s.ma||0)*(1-z):s.msk?(s.ma||0):0}
const RY=new Float32Array(N*SN),RK=new Float32Array(N).fill(-1),TM=new Float32Array(SN*3);
/* hauteur de chaque point quand les cheveux tombent librement : le balayage reste aligné, même attaché ensuite */
function repos(i){const k=K[i],s=H.st[i],q=s.len+s.curl*.013;if(abs(RK[i]-q)<1e-4)return;RK[i]=q;const c=H.cape,m=H.mode;H.cape=1;H.mode='dos';marche(k,total(k,s)*(1-.22*s.curl),.1,0,0,s.curl,TM);H.cape=c;H.mode=m;for(let j=0;j<SN;j++)RY[i*SN+j]=TM[j*3+1]}
const debutB=(k,s)=>{const L=total(k,s);return max(1,floor(7*(1-.70*min(1,s.len*LMAX/L+.12))))};
const colC={},lin=h=>colC[h]||(colC[h]=LIN(h));
const CA=[...Array(KV)].map((_,q)=>[cos(q/KV*2*PI),sin(q/KV*2*PI)]);
function write(i){
  const k=K[i],s=H.st[i],st=styleOf(k)[0],o=i*SN*3,mk=s.msk?lin(s.msk):null,L=total(k,s);if(s.bal&&st!=='fr')repos(i);
  let hw=(st==='hom'?L<.2?.12:clamp(L/.45,.35,1):1)*(st==='box'?.034:st==='cour'?.055:st==='hom'?.062:st==='afro'?.13:st==='braid'||st==='afr'?.060:st==='meche'?.05:st==='bun'?.066:st==='fr'?.066:.088)*(s.wet?.74:1)*(st==='lache'?1+.30*s.curl:1-.2*s.curl),hh=st==='lache'||st==='fr'||st==='meche'?.028:.04;const cvx=st==='lache'?s.curl:0,dsx=L*(1-.22*cvx)/(SN-1),hel=clamp((cvx-.3)*2.2,0,1);
  for(let j=0;j<SN;j++){
    const w=o+j*3,a=o+max(0,j-1)*3,b=o+min(SN-1,j+1)*3,x=P[w],y=P[w+1],z=P[w+2];
    let tx=P[b]-P[a],ty=P[b+1]-P[a+1],tz=P[b+2]-P[a+2],l=Math.hypot(tx,ty,tz)||1;tx/=l;ty/=l;tz/=l;
    let ao=1;const kb=ss(.0,-1.7,y);let nx=x*(1.3-.8*kb),ny=y*(1-kb)*(y<0?.4:1),nz=z+(z<0?-.7:.7)*kb;if(H.mode==='bac'&&y>1){nx=x*.1;ny=0;nz=1}else if(hel>0&&!s.rol){const q=j*dsx,a=q*FQ(cvx)+k.cp+k.vx*.75,h=hel*ss(.3,1.2,q),l0=Math.hypot(nx,ny,nz)||1;ao=1-.78*h*(.5-.5*(nx*cos(a)+nz*sin(a))/l0);nx=nx/l0*(1-.6*h)+cos(a)*h*1.2;ny=ny/l0*(1-.6*h);nz=nz/l0*(1-.6*h)+sin(a)*h*1.2}
    let bx=ty*nz-tz*ny,by=tz*nx-tx*nz,bz=tx*ny-ty*nx;l=Math.hypot(bx,by,bz);if(l<.05){bx=1;by=0;bz=0;l=1}bx/=l;by/=l;bz/=l;
    const ox=nx,oy=ny,oz=nz,ol=Math.hypot(nx,ny,nz)||1,vm=st==='braid'||st==='afr'||st==='box'||st==='cour'||st==='bun'||s.rol?.15:st==='afro'?.35:.62;nx=by*tz-bz*ty;ny=bz*tx-bx*tz;nz=bx*ty-by*tx;
    const t=j/(SN-1),f=(t<.06?.45+t*9.2:1)*(t>.78?1-(t-.78)*3.6:1),W=hw*f,h=hh*f;
    const cf=t*7,c0=cf|0,c1=min(7,c0+1),ct=cf-c0,CB=s.bal?s.cb:s.c,A0=lin(CB[c0]),A1=lin(CB[c1]);let r=A0.r+(A1.r-A0.r)*ct,g=A0.g+(A1.g-A0.g)*ct,bl=A0.b+(A1.b-A0.b)*ct;
    if(s.bal&&st!=='fr'){const e0=debutB(k,s),q0=max(e0,c0),q1=max(e0,c1),am=(s.c[q0]===s.bal?1:0)*(1-ct)+(s.c[q1]===s.bal?1:0)*ct,Z=max(.5,s.len*LMAX*(1-.22*s.curl)),D=(RY[i*SN+j]+1.0+Z)/Z+(k.r-.5)*.10,m=am*ss(.86,.30,D);if(m>0){const B=lin(s.bal);r+=(B.r-r)*m;g+=(B.g-g)*m;bl+=(B.b-bl)*m}}
    if((H.pr==='decolorer'||H.pr==='patine')&&s.z&&S.cl&&S.cl.w.dz&&zoneC(i,round(cf),S.cl.w.dz)){const m=(s.z[c0]+(s.z[c1]-s.z[c0])*ct)*(H.pr==='decolorer'&&!tpose?.78:.97),B=DKC;r+=(B.r-r)*m;g+=(B.g-g)*m;bl+=(B.b-bl)*m}const mq=mk?min(1,ring(s,'msk',cf)):0,wt=ring(s,'wet',cf);if(mq>0){const m=mq*.86;r+=(mk.r-r)*m;g+=(mk.g-g)*m;bl+=(mk.b-bl)*m}
    if(FH)FH.colr(i,j,r,g,bl,wt*(1-mq),mq);
    for(let q=0;q<KV;q++){const v=(i*SN+j)*KV+q,v3=v*3,ca=CA[q][0],sa=CA[q][1];
      gP[v3]=x+bx*ca*W+nx*sa*h;gP[v3+1]=y+by*ca*W+ny*sa*h;gP[v3+2]=z+bz*ca*W+nz*sa*h;
      const mx=(bx*ca*.45+nx*sa)*(1-vm)+ox/ol*vm,my=(by*ca*.45+ny*sa)*(1-vm)+oy/ol*vm,mz=(bz*ca*.45+nz*sa)*(1-vm)+oz/ol*vm,ml=Math.hypot(mx,my,mz)||1;gN[v3]=mx/ml;gN[v3+1]=my/ml;gN[v3+2]=mz/ml;
      gT[v3]=tx;gT[v3+1]=ty;gT[v3+2]=tz;gC[v3]=r;gC[v3+1]=g;gC[v3+2]=bl;gS[v*4+1]=wt*(1-mq);gS[v*4+2]=k.sh*(.8+.2*k.r)*ao;gS[v*4+3]=mq;gW[v]=st==='bun'||st==='fr'||st==='hom'||st==='afro'||st==='cour'||s.rol?0:t*t*L*(st==='braid'||st==='afr'?.5:1)}
  }
  if(FH)FH.row(i,st,L,s);
}
const dirty=i=>{live[i]=2};
function refresh(all,snapNow){avgLen=H.st.reduce((a,s)=>a+s.len,0)/N;for(const k in A)mkcl(k);for(let i=0;i<N;i++){compute(i);live[i]=2}if(snapNow){P.set(Q)}}
function touch(i,now){compute(i);live[i]=2;if(now){const o=i*SN*3;for(let j=0;j<SN*3;j++)P[o+j]=Q[o+j]}}
function tickHair(dt){let any=0;const f=1-exp(-dt*9);for(let i=0;i<N;i++){if(!live[i])continue;any=1;const o=i*SN*3;let m=0;for(let j=0;j<SN*3;j++){const d=Q[o+j]-P[o+j];P[o+j]+=d*f;if(abs(d)>m)m=abs(d)}if(m<.004){for(let j=0;j<SN*3;j++)P[o+j]=Q[o+j];live[i]=0}write(i)}
  if(any){if(FH){hg.attributes.position.needsUpdate=true;FH.envoi()}else for(const n of['position','normal','aT','aC','aS','aW'])hg.attributes[n].needsUpdate=true}return any}
const hairMat=new THREE.ShaderMaterial({side:THREE.DoubleSide,uniforms:{uT:{value:0},uL:{value:new THREE.Vector3(.4,.75,.6).normalize()},uG:{value:0},uSw:{value:1}},
vertexShader:`attribute vec3 aT,aC;attribute vec2 aU;attribute vec4 aS;attribute float aW,aB;varying vec3 vN,vT,vC,vP;varying vec2 vU;varying vec4 vS;uniform float uT,uSw;
void main(){vec3 p=position;p.x+=sin(uT*1.3+aS.x*2.+p.y*.35)*.012*aW*uSw;p.z+=cos(uT*1.05+aS.x*3.)*.006*aW*uSw;vec4 w=modelMatrix*vec4(p,1.);vP=w.xyz;vN=normalize(mat3(modelMatrix)*normal);vT=normalize(mat3(modelMatrix)*aT);vC=aC;vU=aU;vS=aS;vec4 e=viewMatrix*w;gl_Position=projectionMatrix*e;e.z+=aB*.16;vec4 q=projectionMatrix*e;gl_Position.z=q.z/q.w*gl_Position.w;}`,
fragmentShader:`varying vec3 vN,vT,vC,vP;varying vec2 vU;varying vec4 vS;uniform vec3 uL;uniform float uG;
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
float n1(float x){float i=floor(x),f=fract(x);return mix(h1(i),h1(i+1.),f*f*(3.-2.*f));}
void main(){float a=vU.x*6.2831853,cx=cos(a)*.5+.5,sd=vS.x*91.;
float f1=n1(cx*9.+sd+vU.y*.8),f2=n1(cx*26.+sd*3.+vU.y*2.),st=f1*.55+f2*.45;
if(vU.y>.86&&f2<(vU.y-.86)*5.6)discard;
vec3 V=normalize(cameraPosition-vP),N=normalize(vN);vec3 T=normalize(vT+N*((st-.5)*.16+(vS.x-.5)*.10));
float cream=vS.w,root=smoothstep(0.,.16,vU.y);
vec3 c=vC*mix(.70+.60*st,1.,cream*.8)*mix(.88,vS.z,.6)*smoothstep(.12,.72,vS.z);c=mix(c*c*.9+c*.25,c,.82+.18*root);c*=mix(1.,.40,vS.y);
float nl=dot(N,uL),d=smoothstep(-.35,1.,nl);vec3 H=normalize(uL+V);float th=dot(T,H),sn=sqrt(max(0.,1.-th*th));
float gl=1.+uG*.9+vS.y*1.4;
float s1=pow(sn,mix(160.,90.,uG))*.42*gl,s2=pow(sqrt(max(0.,1.-pow(th+.13,2.))),26.)*.60*gl;
vec3 L2=normalize(vec3(-.75,.45,-.55));float bk=pow(clamp(1.-abs(dot(N,V)),0.,1.),2.2),r2=max(0.,dot(N,L2)*.6+.4);
vec3 lum=mix(vec3(.30,.25,.34),vec3(1.62,1.50,1.36),d);
vec3 col=c*lum;vec3 tint=c/(max(c.r,max(c.g,c.b))+.02);
float vis=smoothstep(.0,.65,d)*(.6+.4*st);
col+=(s1*mix(tint,vec3(1.,.96,.9),.6)+s2*(c*1.3+tint*.10))*vis*(1.-cream*.55);
col+=bk*r2*(c*1.5+tint*.12)*vec3(1.05,.95,1.15);
gl_FragColor=vec4(col,1.);}`});
const hair=new THREE.Mesh(hg,hairMat);hair.castShadow=true;hair.frustumCulled=false;
/* ---------- rendu et décor ---------- */
const V3=(x,y,z)=>new THREE.Vector3(x,y,z);
const ren=new THREE.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance'});
ren.outputEncoding=THREE.LinearEncoding;ren.toneMapping=THREE.NoToneMapping;ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(32,1,2,120);
const M=(c,r=.6,m=0,o={})=>new THREE.MeshStandardMaterial({color:LIN(c),roughness:r,metalness:m,...o});
{const e=new THREE.Scene();e.add(new THREE.Mesh(new THREE.BoxGeometry(20,12,20),new THREE.MeshBasicMaterial({color:new THREE.Color(.34,.28,.29),side:THREE.BackSide})));
 for(const[x,y,z,w,h,i]of[[0,5.8,0,7,7,3.4],[-9.8,1.5,2,3,8,3.6],[-9.8,1.5,-3,3,8,3.6],[9.8,2,3,4,6,1.7],[2,2,9.8,4,6,2.2]]){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(i,i*.97,i*.92),side:THREE.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)}
 const g=new THREE.PMREMGenerator(ren);scene.environment=g.fromScene(e,.04).texture;g.dispose()}
scene.add(new THREE.HemisphereLight(0xf4f1ec,0x8d8378,.20));
const key=new THREE.DirectionalLight(0xffe6cc,.98);key.position.set(5.5,9,10);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.radius=3;Object.assign(key.shadow.camera,{left:-8,right:8,top:7,bottom:-13,near:1,far:40});key.shadow.bias=-.0008;key.shadow.normalBias=.05;scene.add(key,key.target);{const f=new THREE.DirectionalLight(0xffe4e6,.24);f.position.set(-5,1,10);const r=new THREE.DirectionalLight(0xffe3c4,.62);r.position.set(-7,6,-8);scene.add(f,r)}
const mesh=(g,m,p,x=0,y=0,z=0,sh=1)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=!!sh;o.receiveShadow=true;p&&p.add(o);return o};
const cyl=(a,b,h,s=28)=>new THREE.CylinderGeometry(a,b,h,s),sph=(r,a=24,b=16)=>new THREE.SphereGeometry(r,a,b);
function rbox(w,h,d,r=.1){const s=new THREE.Shape(),x=w/2-r,y=h/2-r;s.moveTo(-x,-y-r);s.lineTo(x,-y-r);s.quadraticCurveTo(x+r,-y-r,x+r,-y);s.lineTo(x+r,y);s.quadraticCurveTo(x+r,y+r,x,y+r);s.lineTo(-x,y+r);s.quadraticCurveTo(-x-r,y+r,-x-r,y);s.lineTo(-x-r,-y);s.quadraticCurveTo(-x-r,-y-r,-x,-y-r);
  const b=min(r,d/3),g=new THREE.ExtrudeGeometry(s,{depth:d-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b*.8,bevelSegments:3,curveSegments:6});g.translate(0,0,-d/2+b);return g}
const cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
function loft(rows,seg=40,fold=0,nf=9){const R2=[];for(let i=0;i<rows.length-1;i++)for(let j=0;j<6;j++){const g=n=>rows[clamp(i+n,0,rows.length-1)],t=j/6;R2.push([0,1,2,3].map(q=>cr(g(-1)[q]||0,g(0)[q]||0,g(1)[q]||0,g(2)[q]||0,t)))}R2.push(rows[rows.length-1]);
  const p=[],u=[],ix=[],n=R2.length;R2.forEach(([y,rx,rz,cz=0],i)=>{for(let j=0;j<=seg;j++){const a=j/seg*2*PI,f=1+fold*sin(a*nf)*ss(.15,1,i/n);p.push(sin(a)*rx*f,y,cos(a)*rz*f+cz);u.push(j/seg,i/n)}});
  for(let i=0;i<n-1;i++)for(let j=0;j<seg;j++){const a=i*(seg+1)+j,b=a+seg+1;ix.push(a,b,a+1,a+1,b,b+1)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.setIndex(ix);g.computeVertexNormals();
  const N2=g.attributes.normal;for(let i=0;i<n;i++){const a=i*(seg+1),b=a+seg,x=N2.getX(a)+N2.getX(b),y=N2.getY(a)+N2.getY(b),z=N2.getZ(a)+N2.getZ(b),l=Math.hypot(x,y,z)||1;N2.setXYZ(a,x/l,y/l,z/l);N2.setXYZ(b,x/l,y/l,z/l)}return g}
function limb(pts,rad,seg=16){const c=new THREE.CatmullRomCurve3(pts.map(p=>V3(...p))),n=24,f=c.computeFrenetFrames(n),p=[],ix=[];
  for(let i=0;i<=n;i++){const q=c.getPointAt(i/n),t=i/n*(rad.length-1),k=min(rad.length-2,t|0),r=rad[k]+(rad[k+1]-rad[k])*ss(0,1,t-k);for(let j=0;j<=seg;j++){const a=j/seg*2*PI;p.push(q.x+(f.normals[i].x*cos(a)+f.binormals[i].x*sin(a))*r,q.y+(f.normals[i].y*cos(a)+f.binormals[i].y*sin(a))*r,q.z+(f.normals[i].z*cos(a)+f.binormals[i].z*sin(a))*r)}}
  for(let i=0;i<n;i++)for(let j=0;j<seg;j++){const a=i*(seg+1)+j,b=a+seg+1;ix.push(a,a+1,b,a+1,b+1,b)}const uu=[];for(let i=0;i<=n;i++)for(let j=0;j<=seg;j++)uu.push(j/seg*.4,i/n*.18);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uu,2));g.setIndex(ix);g.computeVertexNormals();return g}
function ctex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');f(x,w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;t.redraw=g=>{(g||f)(x,w,h);t.needsUpdate=true};return t}

/* --- cliente --- */
const body=new THREE.Group(),turn=new THREE.Group();turn.add(body);scene.add(turn);
const peau=m=>{m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('gl_FragColor = vec4( outgoingLight','float nv=1.-saturate(dot(normal,normalize(vViewPosition)));outgoingLight=mix(outgoingLight,outgoingLight*vec3(1.08,.98,1.0),.6)+diffuseColor.rgb*vec3(1.,.42,.34)*(pow(nv,2.6)*.42+.05);gl_FragColor = vec4( outgoingLight')};return m};
const corps=new THREE.Group();corps.scale.set(1.0,.95,.96);corps.position.y=-.06;body.add(corps);
const skinM=peau(M('#f0c0a0',.5)),capM=M('#333',1,0,{envMapIntensity:0}),faceT=ctex(1024,1024,()=>{}),glossT=ctex(512,512,c=>{c.fillStyle='#808080';c.fillRect(0,0,512,512);c.setTransform(256,0,0,-213,256,256);c.fillStyle='#101010';for(const s of[-1,1]){c.beginPath();c.ellipse(s*.33,.0,.2,.13,0,0,7);c.fill()}c.fillStyle='#383838';c.beginPath();c.ellipse(0,-.57,.17,.06,0,0,7);c.fill()}),faceM=peau(new THREE.MeshStandardMaterial({map:faceT,roughness:1,roughnessMap:glossT}));
const ga=(x,y,cx,cy,sx,sy)=>exp(-(((x-cx)/sx)**2)-(((y-cy)/sy)**2));
{const g=new THREE.SphereGeometry(1,168,140),p=g.attributes.position,uv=g.attributes.uv,q=[];
 for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);q.push(zone(x,y,z));const dz=z;
  const j=max(0,-y-.05);let X=x*EX*(1-.36*j**1.8)*(z>0?1-.125*ss(.35,-.30,y):1-.125*ss(.35,-.30,y)),Y=y*EY*(y<0?1.0:1),Z=z*EZ;if(z<0)Z*=1-.3*j;else Z*=1-.10*j*j;
  if(dz>.1){const a=abs(X);Z+=.125*ga(X,Y,0,-.275,.062,.06)+.075*ga(X,Y,0,-.12,.045,.17)+.034*ga(a,Y,.075,-.305,.035,.035)-.055*ga(a,Y,.29,.01,.19,.12)+.040*ga(a,Y,.28,.17,.20,.05)+.040*ga(X,Y,0,-.515,.11,.03)+.052*ga(X,Y,0,-.60,.095,.035)-.030*ga(X,Y,0,-.69,.10,.035)+.075*ga(X,Y,0,-.85,.13,.09)+.045*ga(a,Y,.42,-.26,.17,.13)-.020*ga(a,Y,.38,-.54,.15,.16)}
  p.setXYZ(i,X,Y,Z);uv.setXY(i,X/2+.5,dz<-.1?.004:Y/2.4+.5)}
 g.computeVertexNormals();mesh(g,faceM,body);
 const c=g.clone(),ix=g.index.array,o=[];for(let i=0;i<ix.length;i+=3)if(q[ix[i]]&&q[ix[i+1]]&&q[ix[i+2]])o.push(ix[i],ix[i+1],ix[i+2]);c.setIndex(o);const cp=c.attributes.position;for(let i=0;i<cp.count;i++)cp.setXYZ(i,cp.getX(i)*1.045,cp.getY(i)*1.045,cp.getZ(i)*1.045);mesh(c,capM,body)}
const boul=M('#c8152f',.15),citM=M('#f0761e',.45),rosM=M('#ff9dbb',.7),ongM=M('#ff3f7f',.15),gold=M('#e9b44c',.25,1),silver=M('#dfe3ea',.18,1);
const BIJ=new THREE.Group(),BIJ2=new THREE.Group();body.add(BIJ);corps.add(BIJ2);
for(const s of[-1,1]){const e=mesh(sph(.16),skinM,body,s*.705,-.12,-.06);e.scale.set(.45,1.1,.75);mesh(new THREE.TorusGeometry(.085,.017,8,24),gold,BIJ,s*.735,-.36,-.02)}
mesh(loft([[-.55,.34,.36,-.18],[-1.0,.265,.28,-.15],[-1.38,.275,.29,-.12],[-1.60,.40,.34,-.09],[-1.74,.66,.39,-.07],[-1.86,.98,.45,-.05],[-2.12,1.11,.49,-.02],[-2.5,1.02,.5]]),skinM,corps);
{const n=mesh(new THREE.TorusGeometry(.56,.018,8,60),gold,BIJ2,0,-1.72,.02);n.rotation.x=PI/2-.42;n.scale.y=.95;mesh(sph(.06),gold,BIJ2,0,-1.97,.53)}
body.add(hair);
/* tenue de ville */
const ville=new THREE.Group(),robT=ctex(512,512,()=>{}),robM=new THREE.MeshStandardMaterial({map:robT,roughness:.6}),shoeM=M('#3b1230',.3);robT.wrapS=robT.wrapT=THREE.RepeatWrapping;corps.add(ville);
/* cinq tenues de poupée mannequin : patineuse, sirène, pantalon évasé, tailleur, robe de bal */
const TEN=[],JAM=new THREE.Group(),FEM=new THREE.Group(),HOM=new THREE.Group(),COST=new THREE.Group(),panH=M('#2b3350',.7),rob2M=M('#ffffff',.5),paiT=ctex(512,512,(c,w)=>{c.fillStyle='#8c8c8c';c.fillRect(0,0,w,w);sd=9;for(let i=0;i<2600;i++){const v=90+rnd()*165|0;c.fillStyle=`rgb(${v},${v},${v})`;c.beginPath();c.arc(rnd()*w,rnd()*w,5,0,7);c.fill()}}),paiM=new THREE.MeshStandardMaterial({color:0xffffff,map:paiT,roughness:.28,metalness:.55});paiT.wrapS=paiT.wrapT=THREE.RepeatWrapping;paiT.repeat.set(4,4);
{const B=[[-2.10,1.0,.50,-.02],[-2.28,1.10,.60,.03],[-2.62,1.07,.78,.11],[-3.0,.93,.72,.09],[-3.5,.68,.52,.02],[-3.95,.575,.44,0],[-4.2,.60,.46,0]],H1=[[-4.6,.82,.62,-.02],[-5.1,1.03,.80,-.04]],
 T=(m,g)=>mesh(loft([[-2.0,1.0,.49,-.03],[-2.07,1.04,.525,-.02],[-2.15,1.075,.56,0]],64),m,g),ceint=(m,g)=>mesh(loft([[-3.80,.66,.525],[-3.95,.655,.52],[-4.12,.67,.53]],48),m,g),bouf=(m,g)=>{for(const s of[-1,1]){mesh(limb([[s*.92,-2.04,0],[s*1.16,-2.18,0],[s*1.33,-2.52,-.01],[s*1.40,-2.86,-.03]],[.2,.38,.40,.23],24),m,g);mesh(new THREE.TorusGeometry(.22,.03,8,30),gold,g,s*1.405,-2.88,-.03).rotation.set(PI/2,s*.18,0)}},
 manche=(m,g)=>{for(const s of[-1,1])mesh(limb(s>0?[[1.02,-2.1,0],[1.32,-2.55,-.06],[1.72,-3.45,-.32],[1.42,-4.05,.05],[1.18,-4.36,.24]]:[[-1.02,-2.1,0],[-1.28,-2.6,-.02],[-1.47,-3.7,-.12],[-1.5,-4.6,.08],[-1.42,-5.3,.34]],[.27,.25,.215,.19,.18],20),m,g).userData.bras=1},
 G=f=>{const g=new THREE.Group();f(g);ville.add(g);TEN.push(g)};
 G(g=>{mesh(loft([...B,[-4.7,1.12,.92],[-5.5,1.72,1.48],[-6.5,2.2,1.95]],96,.08,12),robM,g);mesh(loft([[-6.05,2.12,1.88],[-6.4,2.34,2.1],[-6.72,2.46,2.22]],96,.12,18),rob2M,g);T(rob2M,g);ceint(gold,g);bouf(robM,g)});
 G(g=>{mesh(loft([...B,...H1,[-6.2,.97,.80,-.02],[-7.8,.78,.70],[-9.2,.84,.82],[-10.4,1.4,1.45],[-12.3,2.5,2.6]],96,.05,11),paiM,g);T(paiM,g);for(const s of[-1,1])mesh(limb([[s*.72,-2.12,.42],[s*.62,-1.75,.30],[s*.60,-1.56,-.05],[s*.66,-1.9,-.42],[s*.72,-2.12,-.44]],[.035,.035,.035,.035,.035],8),gold,g)});
 G(g=>{mesh(loft([...B.slice(0,6),[-4.1,.5,.38]],64),rob2M,g);T(rob2M,g);manche(rob2M,g);mesh(loft([[-3.86,.64,.505],[-4.2,.66,.52],[-4.6,.86,.66,-.02],[-5.1,1.05,.82,-.04],[-5.45,1.0,.78,-.03],[-5.8,.6,.55]],64),robM,g);ceint(gold,g);for(const s of[-1,1])mesh(limb([[s*.50,-5.2,-.02],[s*.52,-6.6,0],[s*.46,-8.6,.04],[s*.48,-10.4,-.02],[s*.54,-12.3,.12]],[.52,.44,.33,.48,.78],28),robM,g)});
 G(g=>{mesh(loft([[-2.02,1.03,.53,-.02],[-2.28,1.14,.64,.03],[-2.62,1.11,.82,.11],[-3.0,.97,.76,.09],[-3.5,.73,.57,.02],[-3.95,.625,.49,0],[-4.3,.74,.58],[-4.75,1.06,.84,-.02],[-4.9,1.12,.89,-.03]],80),robM,g);mesh(loft([[-4.62,.80,.60,-.02],[-5.1,1.02,.79,-.04],[-6.0,1.04,.82,-.03],[-6.75,1.0,.80,0]],64),rob2M,g);ceint(rob2M,g);
  for(const s of[-1,1]){const p=s>0?[[1.02,-2.1,0],[1.32,-2.55,-.06],[1.72,-3.45,-.32],[1.42,-4.05,.05],[1.18,-4.36,.24]]:[[-1.02,-2.1,0],[-1.28,-2.6,-.02],[-1.47,-3.7,-.12],[-1.5,-4.6,.08],[-1.42,-5.3,.34]];mesh(limb(p,[.29,.27,.235,.2,.2],20),robM,g).userData.bras=1;mesh(limb([[s*.52,-2.03,.42],[s*.40,-2.5,.80],[s*.05,-3.15,.86]],[.05,.15,.05],10),rob2M,g)}for(let i=0;i<3;i++)mesh(sph(.06,14,10),gold,g,.02,-3.32-i*.24,.73-i*.09)});
 G(g=>{mesh(loft([...B],64),paiM,g);T(paiM,g);mesh(loft([[-4.05,.60,.46],[-4.4,.85,.7],[-5.1,1.75,1.47],[-7,2.68,2.34],[-10,3.2,2.9],[-12.35,3.45,3.1]],120,.055,16),robM,g);mesh(loft([[-4.05,.63,.49],[-4.4,1.08,.93],[-5.1,2.1,1.82],[-6.2,2.72,2.41],[-6.9,3.02,2.7]],120,.055,16),rob2M,g);ceint(gold,g);bouf(robM,g)});}
ville.add(JAM);
/* bras (main droite sur la hanche), jambes et escarpins */
ville.add(FEM,HOM);HOM.add(COST);let HM=null;
{const L=[[-1.02,-2.08,0],[-1.28,-2.65,-.02],[-1.47,-3.75,-.12],[-1.5,-4.65,.1],[-1.38,-5.6,.46]],D=[[1.02,-2.08,0],[1.32,-2.6,-.06],[1.72,-3.45,-.32],[1.36,-4.1,.1],[1.06,-4.5,.34]];for(const p of[L,D])mesh(limb(p,[.23,.205,.165,.145,.088]),skinM,FEM).userData.bras=1;
 const main=(x,y,z,r)=>{const g=new THREE.Group();g.position.set(x,y,z);r(g.rotation);(HM||FEM).add(g);g.userData.bras=1;mesh(sph(.145),skinM,g,0,-.12,0).scale.set(.5,1.15,.85);for(let i=0;i<4;i++){const f=-.105+i*.07,l=.36-.035*abs(i-1.4);mesh(limb([[0,-.2,f],[.01,-.2-l*.55,f*1.1],[.05,-.2-l,f*1.05]],[.043,.037,.024],8),skinM,g);const o=mesh(sph(.03,8,6),ongM,g,.055,-.205-l,f*1.05);o.scale.y=1.6}mesh(limb([[0,-.08,.1],[.03,-.24,.21],[.05,-.36,.22]],[.047,.042,.028],8),skinM,g)};
 main(-1.37,-5.62,.47,r=>r.set(-.35,0,0));main(1.05,-4.5,.35,r=>r.set(-.5,.3,-.95));for(const[x,y,z]of[[-1.41,-5.45,.40],[1.12,-4.42,.28]]){const b=mesh(new THREE.TorusGeometry(.125,.025,8,24),gold,ville,x,y,z);b.rotation.set(PI/2-.3,x>0?.6:0,0);b.userData.bras=1}
 for(const s of[-1,1]){const a=s>0?.10:0;mesh(limb([[s*.46,-5.6,0],[s*.45,-7.2,.05+a],[s*.42,-8.7,.10+a*2],[s*.40,-10,-.02+a],[s*.38,-11.75,-.10+a]],[.46,.37,.255,.265,.125],20),skinM,JAM);
  const X=s*.38,z=-.12+a;mesh(limb([[X,-11.66,z],[X,-11.95,z+.14],[X,-12.26,z+.46],[X,-12.33,z+.80]],[.135,.155,.165,.07],16),shoeM,FEM);mesh(sph(.12),skinM,JAM,X,-11.74,z+.06);const t=mesh(cyl(.075,.028,.62,14),shoeM,ville,X,-12.07,z-.10);t.rotation.x=-.06;mesh(new THREE.TorusGeometry(.13,.022,8,24),shoeM,ville,X,-11.55,z+.0).rotation.x=PI/2}
 /* silhouette homme */
 mesh(loft([[-.6,.46,.44,-.14],[-1.3,.45,.43,-.12],[-1.72,.50,.45,-.08],[-1.95,.62,.46,-.05]],40),skinM,HOM);
 mesh(loft([[-1.70,.60,.50,-.06],[-1.80,.99,.55,-.06],[-1.92,1.14,.57,-.05],[-2.12,1.27,.60],[-2.75,1.26,.68,.04],[-3.6,1.06,.61,.02],[-4.6,.97,.57],[-5.05,.99,.59]],64),robM,HOM);mesh(new THREE.TorusGeometry(.56,.075,10,40),robM,HOM,0,-1.70,-.06).rotation.x=PI/2-.12;
 mesh(loft([[-4.9,.95,.56],[-5.4,.99,.63],[-5.9,.70,.53]],48),panH,HOM);mesh(loft([[-4.92,.98,.59],[-5.02,.99,.60],[-5.14,.98,.60]],48),shoeM,HOM);mesh(rbox(.26,.2,.06,.03),gold,HOM,0,-5.03,.61);
 for(const s of[-1,1]){mesh(limb([[s*.52,-5.3,0],[s*.54,-7,.03],[s*.52,-9,.04],[s*.52,-10.8,0],[s*.52,-12.15,.04]],[.56,.47,.40,.36,.37],22),panH,HOM);const f=mesh(sph(.33),shoeM,HOM,s*.53,-12.24,.26);f.scale.set(.72,.5,1.65);
  mesh(limb([[s*.74,-2.13,0],[s*1.13,-2.26,0],[s*1.36,-2.70,-.03],[s*1.47,-3.7,-.08],[s*1.50,-4.6,.08],[s*1.46,-5.35,.34]],[.26,.34,.32,.265,.215,.165],24),robM,HOM).userData.bras=1}
 HM=HOM;main(-1.46,-5.42,.36,r=>r.set(-.35,0,0));main(1.46,-5.42,.36,r=>r.set(-.35,PI,0));HM=null;
 {const b=M('#fbf6f0',.6);mesh(loft([[-1.74,.30,.30,.28],[-2.3,.34,.30,.46],[-3.2,.20,.22,.58],[-3.7,.04,.1,.62]],24),b,COST);mesh(limb([[0,-1.80,.60],[0,-2.4,.80],[0,-3.45,.84]],[.07,.10,.13],10),panH,COST);for(const s of[-1,1])mesh(limb([[s*.34,-1.80,.42],[s*.44,-2.5,.74],[s*.08,-3.6,.80]],[.06,.17,.05],10),panH,COST)}}

/* cape */
const cape=new THREE.Group(),capeM=M('#ffffff',.38);corps.add(cape);
mesh(loft([[-1.28,.46,.45,-.12],[-1.5,.56,.52,-.1],[-1.75,.95,.66,-.06],[-2.1,1.5,.82],[-2.6,1.78,.98,.04],[-3.8,1.92,1.3,.2],[-5.4,2.1,1.9,.6],[-7.2,2.35,2.3,.85],[-8.2,2.45,2.4,.9]],120,.045,15),capeM,cape);
const colM=M('#e8356d',.5);mesh(new THREE.TorusGeometry(.47,.07,10,40),colM,cape,0,-1.32,-.12).rotation.x=PI/2;
/* fauteuil */
const chair=new THREE.Group(),cuir=M('#5a2b4a',.45),chrome=M('#e6e8ee',.15,1);corps.add(chair);
mesh(rbox(3.3,3.5,.55,.35),cuir,chair,0,-6.0,-1.5);mesh(rbox(2.9,.12,.6,.05),chrome,chair,0,-4.2,-1.5);mesh(rbox(3.6,.7,3.2,.3),cuir,chair,0,-7.3,.1);mesh(cyl(.28,.28,2.4),chrome,chair,0,-8.4,0);mesh(cyl(1.5,1.6,.18,48),chrome,chair,0,-9.45,0);for(const x of[-1,0,1])for(const y of[-5.1,-6.1,-7.1])mesh(sph(.07,12,8),gold,chair,x*.95,y,-1.79);
/* visage dessiné */
let P0=null;
function face(p,e){P0=p;faceT.redraw((c,w)=>{
  const sk=new THREE.Color(p.skin),mix=(h,a)=>'#'+sk.clone().lerp(new THREE.Color(h),a).getHexString();
  c.setTransform(1,0,0,1,0,0);c.fillStyle=p.skin;c.fillRect(0,0,w,w);c.setTransform(512,0,0,-427,512,512);c.lineCap=c.lineJoin='round';
  const bl=(x,y,r,col,a)=>{const g=c.createRadialGradient(x,y,0,x,y,r);const k=new THREE.Color(col),q=`${k.r*255|0},${k.g*255|0},${k.b*255|0}`;g.addColorStop(0,`rgba(${q},${a})`);g.addColorStop(1,`rgba(${q},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)};
  const mk=p.mk||{},am=z=>mk[z]?mk[z].a:0,cm=(a,b,t)=>'#'+new THREE.Color(a).lerp(new THREE.Color(b),t).getHexString(),fdc=mk.fard?cm(p.fard,mk.fard.c,am('fard')):p.fard,jc=mk.joue?cm('#f2556a',mk.joue.c,am('joue')):'#f2556a',HO=!!p.h;
  const barbe=(t,o)=>{if(!t||t==='ras'||o<=.01)return;const z=cm(p.base,'#140a08',.35),q=new THREE.Color(z),rg=a=>`rgba(${q.r*255|0},${q.g*255|0},${q.b*255|0},${a})`;c.save();c.beginPath();
    if(t==='moust'||t==='bouc'){c.moveTo(-.24,-.53);c.quadraticCurveTo(-.16,-.405,0,-.43);c.quadraticCurveTo(.16,-.405,.24,-.53);c.quadraticCurveTo(.12,-.485,0,-.492);c.quadraticCurveTo(-.12,-.485,-.24,-.53);if(t==='bouc'){c.moveTo(-.17,-.69);c.quadraticCurveTo(0,-.66,.17,-.69);c.lineTo(.15,-1.05);c.lineTo(-.15,-1.05);c.closePath()}}
    else{c.moveTo(-.80,.02);c.lineTo(-.66,.0);c.quadraticCurveTo(-.60,-.34,-.40,-.47);c.quadraticCurveTo(-.16,-.40,0,-.43);c.quadraticCurveTo(.16,-.40,.40,-.47);c.quadraticCurveTo(.60,-.34,.66,0);c.lineTo(.80,.02);c.lineTo(.80,-1.2);c.lineTo(-.80,-1.2);c.closePath();c.moveTo(.20,-.555);c.ellipse(0,-.565,.20,.082,0,0,-6.2832,true)}
    c.clip('evenodd');const den=t==='trois'?.30:.80;c.fillStyle=rg(den*o);c.fillRect(-1,-1.2,2,1.4);sd=17;c.lineWidth=.007;for(let i=0;i<(t==='trois'?1500:2200);i++){const x=rnd()*1.7-.85,y=.05-rnd()*1.2;c.strokeStyle=rg((.35+rnd()*.5)*o);c.beginPath();c.moveTo(x,y);c.lineTo(x+x*.03,y-(t==='trois'?.012:.045));c.stroke()}c.restore()};
  const gr=[...(p.nom||'moi')].reduce((a,x)=>a*31+x.charCodeAt(0)|0,7)>>>0,va=q=>((gr>>q*4)%16)/15,TI=(va(0)-.4)*.16,EH=.88+va(1)*.2,BE=.8+va(2)*.55,NW=.85+va(3)*.35,FA=va(4);
  const omb=(x,y,rx,ry,col,al,ro=0)=>{c.save();c.translate(x,y);c.rotate(ro);c.scale(rx,ry);bl(0,0,1,col,al);c.restore()};
  /* modelé : pommettes, creux des joues, nez, menton */
  for(const s of[-1,1]){omb(s*.52,-.46,.24,.13,'#5a2418',HO?.14:.10,s*.6);omb(s*.43,-.29,.20,.12,HO?'#c0634a':jc,HO?.05:.13,s*.4);omb(s*.43,-.18,.14,.06,'#fff2e2',.12,s*.4);
    omb(s*.070*NW,-.10,.032,.20,'#5a2418',.20,s*-.05);omb(s*.080*NW,-.31,.035,.035,'#5a2418',.20);omb(s*.30,.05,.20,.09,'#4a1d18',HO?.16:.13);if(!HO)omb(s*.33,.075,.17,.075,fdc,.32,s*(.12+TI));omb(s*.72,-.35,.14,.5,'#5a2418',.14)}
  omb(0,-.12,.020,.19,'#fff4e6',.24);omb(0,-.265,.036,.030,'#ffffff',.20);omb(0,-.365,.075,.025,'#4a1410',.28);omb(0,-.80,.11,.06,'#fff2e2',.12);omb(0,-.965,.28,.07,'#4a1d18',.18);omb(0,.45,.30,.20,'#fff2e2',.08);
  for(const s of[-1,1]){c.save();c.translate(s*.046*NW,-.342);c.scale(s,1);c.fillStyle='rgba(60,18,14,.62)';c.beginPath();c.ellipse(0,0,.021*NW,.0095,-.35,0,7);c.fill();c.strokeStyle='rgba(80,30,22,.22)';c.lineWidth=.008;c.beginPath();c.moveTo(.036,-.01);c.quadraticCurveTo(.056,.022,.034,.052);c.stroke();c.restore()}
  const hb='#'+new THREE.Color(p.base).lerp(new THREE.Color('#2a1c18'),.55).getHexString();
  const EY0={ouch:0,joie:.88,sourire:.94,triste:.84,fache:.74,doute:.86}[e]||1;
  for(const s of[-1,1]){c.save();c.translate(s*.300,.0);c.rotate(s*(.045+TI*(HO?.4:.8)));c.scale(s*(HO?.96:1.10),HO?.94:1.12);
    /* œil : 0 = coin interne, + = coin externe */
    const h=(HO?.060:.074)*EH*EY0*(e==='doute'&&s<0?.8:1),up=()=>{c.moveTo(-.142,-.022);c.bezierCurveTo(-.09,h*1.02,.045,h*1.42,.142,.016)},dn=()=>c.bezierCurveTo(.085,-h*.72,-.05,-h*.86,-.142,-.022),D=()=>{c.beginPath();up();dn();c.closePath()};
    /* sourcil poil à poil */
    {const B={ouch:[.03,.0],triste:[.045,-.03],fache:[-.05,.035],doute:s>0?[.035,.04]:[-.03,0]}[e]||[0,0],T=(HO?.036:.030)*BE;c.lineCap='round';for(let q=0;q<64;q++){const t=q/63,x=-.158+t*.352,y=(HO?.135:.146)+B[0]*(1-t)+B[1]*t+(HO?.035:.046)*sin(min(1,t*1.1)*PI*.62)-(t>.7?(t-.7)**2*.55:0),w=T*(t<.12?.55+t*3.7:1-.78*((t-.12)/.88)**1.6);c.strokeStyle=hb;c.globalAlpha=(t<.1?.45:.8)*(.75+.25*((q*7)%5)/4);c.lineWidth=.0085;c.beginPath();c.moveTo(x-.006,y-w*.5);c.quadraticCurveTo(x+.006,y+w*.15,x+.020+t*.014,y+w*.5-t*.008);c.stroke()}c.globalAlpha=1;c.lineCap='round'}
    if(e==='zen'||e==='clin'||e==='ouch'){c.strokeStyle='#1a0c0c';c.lineWidth=HO?.012:.019;c.beginPath();c.moveTo(-.142,-.012);c.bezierCurveTo(-.06,e==='ouch'?.02:-.055,.06,e==='ouch'?.02:-.055,.148,.004);c.stroke();if(!HO)for(let q=0;q<11;q++){const t=q/10,x=-.09+t*.235,y=-.035-.018*sin(t*PI)+t*.03;c.lineWidth=.0065;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+.004+t*.012,y-.022,x+.010+t*.026,y-.030-t*.008);c.stroke()}c.strokeStyle=mix('#4a1d18',.4);c.lineWidth=.007;c.beginPath();c.moveTo(-.12,.05);c.quadraticCurveTo(.0,.088,.13,.045);c.stroke()}
    else{D();c.fillStyle='#f3ece7';c.fill();c.save();D();c.clip();
      const R=.071,iy=.012,ic=new THREE.Color(p.eye),li='#'+ic.clone().lerp(new THREE.Color('#ffe3b5'),.40).getHexString(),dk='#'+ic.clone().multiplyScalar(.30).getHexString();
      bl(-.142,-.02,.05,'#c4685c',.45);bl(.142,.0,.045,'#8a5148',.28);
      c.fillStyle=dk;c.beginPath();c.arc(0,iy,R,0,7);c.fill();const g=c.createRadialGradient(0,iy-.012,.015,0,iy,R*.93);g.addColorStop(0,li);g.addColorStop(.6,p.eye);g.addColorStop(1,dk);c.fillStyle=g;c.beginPath();c.arc(0,iy,R*.92,0,7);c.fill();
      c.lineWidth=.0028;for(let i=0;i<40;i++){const a=i/40*6.283,r=.62+((i*7)%5)*.06;c.strokeStyle=i%2?li+'70':dk+'60';c.beginPath();c.moveTo(cos(a)*R*.42,iy+sin(a)*R*.42);c.lineTo(cos(a)*R*r*1.25,iy+sin(a)*R*r*1.25);c.stroke()}
      c.fillStyle='#090506';c.beginPath();c.arc(0,iy,R*.40,0,7);c.fill();
      const sh=c.createLinearGradient(0,h*1.15,0,h*.1);sh.addColorStop(0,'rgba(30,12,14,.72)');sh.addColorStop(1,'rgba(30,12,14,0)');c.fillStyle=sh;c.fillRect(-.2,-.1,.4,.3);
      c.fillStyle='rgba(255,255,255,.95)';c.beginPath();c.ellipse(s*-.022,iy+.026,.0125,.0125,0,0,7);c.fill();c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.ellipse(s*.022,iy-.028,.012,.007,0,0,7);c.fill();c.restore();
      /* trait de liner, paupière, cils */
      c.fillStyle='#160a0a';c.beginPath();c.moveTo(-.146,-.024);c.bezierCurveTo(-.09,h*1.02,.045,h*1.42,.142,.016);if(HO){c.bezierCurveTo(.045,h*1.42+.012,-.09,h*1.02+.008,-.146,-.024)}else{c.lineTo(.186,.046+FA*.012);c.bezierCurveTo(.075,h*1.42+.030,-.075,h*1.10+.018,-.146,-.024)}c.fill();
      if(!HO){c.strokeStyle='#160a0a';for(let q=0;q<13;q++){const t=q/12,x=-.085+t*.235,y=h*(.86+.42*sin(min(1,t*1.15)*PI*.72))-(t>.72?(t-.72)*.13:0),L=.024+.026*t;c.lineWidth=.0062;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+.004+t*.014,y+L*.75,x+.008+t*.036,y+L);c.stroke()}c.globalAlpha=.55;c.lineWidth=.0038;for(let q=0;q<9;q++){const t=q/8,x=-.03+t*.15,y=-h*.70+t*t*.045;c.beginPath();c.moveTo(x,y);c.lineTo(x+.004+t*.010,y-.015);c.stroke()}c.globalAlpha=1}
      c.strokeStyle=mix('#4a1d18',.50);c.lineWidth=.0075;c.beginPath();c.moveTo(-.122,h*.55);c.bezierCurveTo(-.06,h*1.42+.030,.06,h*1.42+.046,.160,.052);c.stroke();c.strokeStyle=mix('#4a1d18',.32);c.lineWidth=.006;c.beginPath();c.moveTo(-.142,-.028);c.bezierCurveTo(-.05,-h*.90-.006,.085,-h*.76-.004,.146,.010);c.stroke();omb(.0,-h*1.35,.12,.018,'#5a2418',.14)}
    if(e==='triste'){c.fillStyle='rgba(205,232,250,.85)';c.beginPath();c.moveTo(.07,-.09);c.quadraticCurveTo(.105,-.17,.07,-.185);c.quadraticCurveTo(.035,-.17,.07,-.09);c.fill()}
    c.restore()}
  barbe(p.barbe,p.bb?1-p.bb.a:1);if(p.bb)barbe(p.bb.k,p.bb.a);
  const lp=mk.lev?cm(p.levres,mk.lev.c,am('lev')):HO?'#'+sk.clone().lerp(new THREE.Color('#a8443f'),.3).getHexString():'#'+sk.clone().lerp(new THREE.Color(p.levres),.65).getHexString();c.fillStyle=lp;
  const LC=new THREE.Color(lp).lerp(sk,.12),lh=(o,a)=>'#'+LC.clone().lerp(new THREE.Color(o),a).getHexString(),lo=lh('#2a0610',.34),li2=lh('#ffd9dc',.26),
  haut=(xl,yl,xr,yr,p,dip)=>{c.moveTo(xl,yl);c.bezierCurveTo(xl*.62,yl+(p-yl)*.75,-.085,p+.004,-.045,p);c.quadraticCurveTo(-.02,p-.001,0,dip);c.quadraticCurveTo(.02,p-.001,.045,p);c.bezierCurveTo(.085,p+.004,xr*.62,yr+(p-yr)*.75,xr,yr)},
  ferme=(w,yl,yr,m,p,b,ep)=>{/* bouche fermée : lèvre du haut, lèvre du bas, ligne, reflet */
    const g=c.createLinearGradient(0,p,0,m);g.addColorStop(0,lh('#2a0610',.10));g.addColorStop(1,lo);c.fillStyle=g;c.beginPath();haut(-w,yl,w,yr,p,p-.014);c.bezierCurveTo(w*.6,m+.004,.05,m-.006,0,m);c.bezierCurveTo(-.05,m-.006,-w*.6,m+.004,-w,yl);c.fill();
    const h=c.createLinearGradient(0,m,0,b);h.addColorStop(0,lh('#2a0610',.12));h.addColorStop(.45,li2);h.addColorStop(1,lh('#2a0610',.16));c.fillStyle=h;c.beginPath();c.moveTo(-w,yl);c.bezierCurveTo(-w*.6,m+.004,-.05,m-.006,0,m);c.bezierCurveTo(.05,m-.006,w*.6,m+.004,w,yr);c.bezierCurveTo(w*.72,b+.02,w*.36,b,0,b);c.bezierCurveTo(-w*.36,b,-w*.72,b+.02,-w,yl);c.fill();
    c.strokeStyle=lh('#1c0309',.72);c.lineWidth=.009;c.beginPath();c.moveTo(-w-.008,yl+(yl>m?.006:-.006));c.bezierCurveTo(-w*.6,m+.004,-.05,m-.006,0,m);c.bezierCurveTo(.05,m-.006,w*.6,m+.004,w+.008,yr+(yr>m?.006:-.006));c.stroke();
    for(const x of[-.045,.035]){c.fillStyle='rgba(255,255,255,.30)';c.beginPath();c.ellipse(x,m+(b-m)*.45,.022,.009,0,0,7);c.fill()}};
  /* ombres douces autour de la bouche */
  c.save();c.translate(0,-.565);c.scale(HO?.94:.92,HO?.94:1.12+va(5)*.16);c.translate(0,.565);
  bl(0,-.445,.035,'#5a1a14',.14);bl(0,-.672,.09,'#5a1a14',.16);for(const q of[-1,1])bl(q*.045,-.42,.03,'#ffffff',.06);
  if(e==='joie'){const X=.205,Y=-.512;for(const q of[-1,1]){bl(q*(X+.02),Y,.045,'#5a1a14',.26);bl(q*.255,-.49,.04,'#5a1a14',.07)}
    const dents=()=>{c.beginPath();c.moveTo(-X+.012,Y-.004);c.bezierCurveTo(-.10,-.538,.10,-.538,X-.012,Y-.004);c.bezierCurveTo(.13,-.622,.06,-.633,0,-.633);c.bezierCurveTo(-.06,-.633,-.13,-.622,-X+.012,Y-.004)};
    dents();c.fillStyle='#4a0d1a';c.fill();c.save();dents();c.clip();const g=c.createLinearGradient(-X,0,X,0);g.addColorStop(0,'#b99a96');g.addColorStop(.25,'#fffdfa');g.addColorStop(.75,'#fffdfa');g.addColorStop(1,'#b99a96');c.fillStyle=g;c.beginPath();c.moveTo(-X,-.50);c.lineTo(X,-.50);c.bezierCurveTo(.13,-.600,.06,-.611,0,-.611);c.bezierCurveTo(-.06,-.611,-.13,-.600,-X,-.50);c.fill();c.strokeStyle='rgba(120,80,80,.16)';c.lineWidth=.003;for(const x of[-.105,-.068,-.034,0,.034,.068,.105]){c.beginPath();c.moveTo(x,-.51);c.lineTo(x*.97,-.62);c.stroke()}c.fillStyle='rgba(70,10,25,.22)';c.beginPath();c.moveTo(-X,-.50);c.lineTo(X,-.50);c.bezierCurveTo(.10,-.548,-.10,-.548,-X,-.50);c.fill();c.restore();
    let h=c.createLinearGradient(0,-.478,0,-.54);h.addColorStop(0,li2);h.addColorStop(1,lo);c.fillStyle=h;c.beginPath();haut(-X,Y,X,Y,-.480,-.491);c.bezierCurveTo(.10,-.541,.05,-.538,0,-.541);c.bezierCurveTo(-.05,-.538,-.10,-.541,-X,Y);c.fill();
    h=c.createLinearGradient(0,-.625,0,-.692);h.addColorStop(0,lh('#2a0610',.05));h.addColorStop(.5,li2);h.addColorStop(1,lh('#2a0610',.18));c.fillStyle=h;c.beginPath();c.moveTo(-X,Y);c.bezierCurveTo(-.13,-.620,-.06,-.631,0,-.631);c.bezierCurveTo(.06,-.631,.13,-.620,X,Y);c.bezierCurveTo(.155,-.655,.08,-.690,0,-.690);c.bezierCurveTo(-.08,-.690,-.155,-.655,-X,Y);c.fill();
    c.fillStyle='rgba(255,255,255,.32)';c.beginPath();c.ellipse(-.03,-.660,.034,.008,0,0,7);c.fill()}
  else if(e==='ouch'){c.fillStyle=lo;c.beginPath();c.ellipse(0,-.572,.078,.066,0,0,7);c.fill();c.fillStyle=li2;c.beginPath();c.ellipse(0,-.592,.070,.044,0,0,7);c.fill();c.fillStyle='#4a0d1a';c.beginPath();c.ellipse(0,-.570,.046,.036,0,0,7);c.fill()}
  else if(e==='triste')ferme(.135,-.592,-.592,-.556,-.508,-.622);
  else if(e==='fache')ferme(.125,-.586,-.586,-.562,-.522,-.612);
  else if(e==='doute')ferme(.14,-.576,-.540,-.562,-.505,-.632);
  else if(e==='sourire')ferme(.185,-.522,-.522,-.559,-.505,-.642);
  else if(e==='zen')ferme(.15,-.540,-.540,-.560,-.502,-.634);
  else ferme(.158,-.538,-.538,-.561,-.498,-.642);
  c.restore();
  c.setTransform(1,0,0,1,0,0)})}
const sobre=c=>{const h={},q=new THREE.Color(c);q.getHSL(h);return'#'+new THREE.Color().setHSL(h.h,h.s*.5,h.l>.85?h.l*.96:h.l*.68).getHexString()};function robe(p0){const p={...p0,rob:sobre(p0.rob),rob2:sobre(p0.rob2||'#ffffff'),mot:p0.mot===2?2:0};const h=!!p.h,tn=p.ten||0;TEN.forEach((g,i)=>g.visible=!h&&i===tn);JAM.visible=!h&&(tn===0||tn===3);FEM.visible=BIJ.visible=BIJ2.visible=!h;HOM.visible=h;COST.visible=h&&tn===1;panH.color.copy(LIN(p.pan||'#2b3350'));rob2M.color.copy(LIN(tn===4||tn===0?new THREE.Color(p.rob).lerp(new THREE.Color('#ffffff'),.45):p.rob2));paiM.color.copy(LIN(new THREE.Color(p.rob).lerp(new THREE.Color('#ffffff'),.18))).multiplyScalar(1.5);robT.redraw((c,w)=>{c.fillStyle=p.rob;c.fillRect(0,0,w,w);c.fillStyle=p.rob2;
  if(p.mot===1)for(let i=0;i<8;i++)for(let j=0;j<12;j++){c.beginPath();c.arc((i+(j%2)/2)*64+16,j*43+20,9,0,7);c.fill()}
  if(p.mot===2)for(let i=0;i<16;i+=2)c.fillRect(i*32,0,18,w);
  if(p.mot===3)for(let i=0;i<6;i++)for(let j=0;j<8;j++){const x=(i+(j%2)/2)*85+30,y=j*64+30;c.fillStyle=p.rob2;for(let q=0;q<5;q++){c.beginPath();c.arc(x+cos(q*1.257)*11,y+sin(q*1.257)*9,8,0,7);c.fill()}c.fillStyle='#ffc93c';c.beginPath();c.arc(x,y,6,0,7);c.fill()}})}

/* --- accessoires --- */
const acc=new THREE.Group();body.add(acc);const rubM=M('#e0213c',.38,0,{side:THREE.DoubleSide}),perM=M('#fbf3ea',.18,.05);
const bowG=(()=>{const g=new THREE.SphereGeometry(1,28,18),p=g.attributes.position;for(let i=0;i<p.count;i++){const t=(p.getX(i)+1)/2,w=.12+.88*ss(0,.75,t),y=p.getY(i),f=1+.12*sin(y*7)*(1-t*.6);p.setXYZ(i,t*.62,y*.33*w,p.getZ(i)*.17*w*f)}g.computeVertexNormals();return g})();
function orn(t){const g=new THREE.Group();
  if(t==='noeud'){for(const s of[-1,1]){const l=mesh(bowG,rubM,g,0,0,0);l.scale.x=s;l.rotation.z=s*.12;const q=mesh(rbox(.17,.62,.05,.03),rubM,g,s*.17,-.36,0);q.rotation.z=s*.35}mesh(rbox(.2,.24,.3,.08),rubM,g)}
  if(t==='fleur'){for(let i=0;i<7;i++){const a=i/7*6.283,l=mesh(sph(.17),rubM,g,cos(a)*.21,sin(a)*.21,0);l.scale.set(1.15,.75,.35);l.rotation.z=a}mesh(sph(.12),gold,g,0,0,.05)}
  if(t==='perles')for(let i=0;i<7;i++){const l=mesh(sph(.1-.012*abs(i-3)),i%2?perM:rubM,g,(i-3)*.17,-.02*(i-3)**2,0)}
  if(t==='papillon'){for(const s of[-1,1]){const l=mesh(sph(.26),rubM,g,s*.24,.12,0);l.scale.set(1,.8,.14);l.rotation.set(0,s*-.5,s*.5);const q=mesh(sph(.18),rubM,g,s*.18,-.17,0);q.scale.set(1,.85,.14);q.rotation.set(0,s*-.5,s*-.4);mesh(sph(.05),perM,g,s*.27,.14,.05)}mesh(limb([[0,.24,.03],[0,0,.05],[0,-.28,.03]],[.03,.05,.03],8),gold,g)}
  if(t==='etoiles'){const S1=new THREE.Shape();for(let i=0;i<10;i++){const a=i/10*6.283+PI/2,r=i%2?.10:.23;S1[i?'lineTo':'moveTo'](cos(a)*r,sin(a)*r)}const G=new THREE.ExtrudeGeometry(S1,{depth:.05,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:2});[[-.34,-.08,.8],[0,.08,1.15],[.36,-.05,.7]].forEach(([x,y,q])=>{const m=mesh(G,rubM,g,x,y,0);m.scale.setScalar(q)})}
  return g}
function accUI(p){acc.clear();rubM.color.copy(LIN(p.rub||'#ffffff'));const s=H.sty,at=[];if(H.mode==='bac'||s==='lache'&&!p.orn||p.h)return;
  const an={queue:['queue'],couettes:['couettesL','couettesR'],tresse:['tresse'],tresses:['tressesL','tressesR'],demi:['demi'],chignon:[],flou:[],buns:['bunL','bunR'],afro:[],box:[],couronne:[],hnat:[],africaine:['africaine']}[s]||[];
  for(const a of an){const c=cl[a],q=A[a];if(s==='africaine'){const e=[0,0,0];clat(c,(1.35+brL())*.915,e);mesh(new THREE.TorusGeometry(.1,.05,8,20),p.rub?rubM:perM,acc,e[0],e[1],e[2]-.05).rotation.x=PI/2;at.push([e[0],e[1]+.05,e[2]-.28,0,0,-1]);continue}const r=mesh(new THREE.TorusGeometry(.17,.06,10,24),p.rub?rubM:perM,acc,c[1][0],c[1][1],c[1][2]);r.lookAt(body.localToWorld(V3(c[3][0],c[3][1],c[3][2])));
    if(s==='tresse'||s==='tresses'){const e=[0,0,0];clat(c,max(.35,avgLen*LMAX*.86*(1-.22*H.st[0].curl)+.25)*.89,e);const b=mesh(new THREE.TorusGeometry(.1,.05,8,20),p.rub?rubM:perM,acc,e[0],e[1],e[2]-.06);b.rotation.x=PI/2;at.push([e[0],e[1]+.05,e[2]-.28,0,0,-1])}
    else at.push([q[0]*EX*1.1+q[0]*.18,q[1]*EY*1.1+(s==='queue'?.12:.12),q[2]*EZ*1.1-(s==='queue'?.62:.38),q[0]*.5,0,-1])}
  if(s==='afro')at.push([.95,.95,.35,.8,0,.7]);if(s==='box')at.push([0,.25,-1.2,0,.1,-1]);if(s==='couronne')at.push([0,.42,-1.3,0,0,-1]);if(s==='flou')at.push([0,.52,-1.22,0,.1,-1]);if(s==='chignon')at.push([0,.42,-1.12,0,-.1,-1]);if(s==='lache')at.push([0,.2,-1.32,0,.1,-1]);
  if(!p.orn)return;
  if(p.orn==='bandeau'){const b=mesh(new THREE.TorusGeometry(1,.085,12,60,PI*1.06),rubM,acc,0,-.04,.2);b.rotation.z=-PI*.03;b.scale.set(.93,1.17,1.4);const o=orn('noeud');o.position.set(.5,1.08,.24);o.rotation.set(-.2,.2,-.45);o.scale.setScalar(.7);acc.add(o);return}
  if(p.orn==='diademe'){const g=new THREE.Group();g.position.set(0,.70,.05);g.rotation.x=-.32;acc.add(g);for(let i=0;i<=16;i++){const a=(i/16-.5)*2.3,h=.10+.30*cos(a*1.15)**2,x=sin(a)*.86,z=cos(a)*.98;const c=mesh(new THREE.ConeGeometry(.065,h,8),gold,g,x,.10+h/2,z);mesh(sph(i%4===0?.075:.045,12,8),i%4===0?rubM:perM,g,x,.12+h,z)}const r=mesh(new THREE.TorusGeometry(1,.045,10,60,2.3),gold,g,0,.08,0);r.rotation.set(PI/2,0,PI/2-1.15);r.scale.set(.98,.86,1);r.rotation.order='YXZ';return}
  for(const a of at){const o=orn(p.orn);o.position.set(a[0],a[1],a[2]);o.rotation.y=Math.atan2(a[3],a[5]);o.scale.setScalar(s==='tresses'||s==='tresse'||s==='africaine'?.75:1.15);acc.add(o)}}

const O=new THREE.Object3D(),inst=(g,m,n,sh=0)=>{const i=new THREE.InstancedMesh(g,m,n);i.frustumCulled=false;i.castShadow=!!sh;return i};
/* --- salon --- */
let tubeM;const PLH=[];const salon=new THREE.Group(),bac=new THREE.Group(),hall=new THREE.Group();scene.add(salon,bac,hall);
const tex=(m,t)=>{m.map=t;m.color.set(0xffffff);return m},FL=-12.2,murT=ctex(1024,1024,()=>{}),mur2T=ctex(512,512,()=>{}),wallM=tex(M('#fff',.92),murT),wall2=M('#e58ba1',.7),panM=M('#e58ba1',.6),blanc=M('#f3e8df',.4),bois=M('#b9773f',.45),floorT=ctex(1024,1024,()=>{}),floorM=new THREE.MeshStandardMaterial({map:floorT,roughness:.32});floorT.wrapS=floorT.wrapT=THREE.RepeatWrapping;floorT.repeat.set(5,5);
const marbM=tex(M('#fff',.16),ctex(1024,512,(c,w,h)=>{c.fillStyle='#ece4de';c.fillRect(0,0,w,h);sd=11;for(let i=0;i<46;i++){let x=rnd()*w,y=rnd()*h,a=.5+rnd()*.7;c.strokeStyle=['#b9a8a4','#cbbab3','#d8b98c'][i%3]+(i%4?'40':'90');c.lineWidth=i%4?6:1.6;c.beginPath();c.moveTo(x,y);for(let j=0;j<16;j++){a+=(rnd()-.5)*.9;x+=cos(a)*30;y+=sin(a)*30;c.lineTo(x,y)}c.stroke()}}));
const ombT=ctex(256,256,(c)=>{const g=c.createRadialGradient(128,128,8,128,128,128);g.addColorStop(0,'rgba(30,8,20,.62)');g.addColorStop(.55,'rgba(30,8,20,.28)');g.addColorStop(1,'rgba(30,8,20,0)');c.fillStyle=g;c.fillRect(0,0,256,256)}),ombM=new THREE.MeshBasicMaterial({map:ombT,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
const ombre=(p,x,y,z,w,d,v)=>{const o=mesh(new THREE.PlaneGeometry(w,d),ombM,p,x,y,z,0);if(!v)o.rotation.x=-PI/2;o.receiveShadow=false;o.renderOrder=1;return o};
const leafG=(()=>{const p=[],ix=[],n=12;for(let i=0;i<=n;i++){const t=i/n,w=.30*sin(PI*min(1,t*.93+.07))**.8*(1-t*.35),y=sin(t*1.75)*.92,z=(1-cos(t*1.75))*.62;for(const s of[-1,-.5,0,.5,1])p.push(s*w,y-abs(s)*-.02,z-abs(s)*w*.42)}for(let i=0;i<n;i++)for(let j=0;j<4;j++){const a=i*5+j;ix.push(a,a+1,a+5,a+1,a+6,a+5)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return g})(),feu=['#2f7d4c','#3f9a5c','#256b46','#5bb06c'].map(c=>M(c,.38,0,{side:THREE.DoubleSide}));
const plante=(g,x,y,z,s=1)=>{const q=new THREE.Group();q.position.set(x,y,z);q.scale.setScalar(s);g.add(q);ombre(q,0,.03,0,3.6,3.6);mesh(loft([[0,.55,.55],[.08,.62,.62],[.7,.82,.82],[1.25,.86,.86],[1.36,.9,.9],[1.4,.82,.82],[1.2,.76,.76]],48),marbM,q);mesh(new THREE.TorusGeometry(.86,.035,8,48),gold,q,0,1.1,0).rotation.x=PI/2;
  for(let i=0;i<20;i++){const a=i*2.4,h=1.7+((i*7)%6)*.33-(i>13?.5:0),l=mesh(leafG,feu[i%4],q,cos(a)*.2,1.2,sin(a)*.2);l.scale.set(h*.62,h,h*(i>12?1.25:.7));l.rotation.y=PI/2-a+PI*0}return q};
const flac=(g,x,y,z,c,h,r=.24)=>{const m=M(c,.08,0);mesh(loft([[0,r*.94,r*.94],[.04,r,r],[h*.70,r,r],[h*.82,r*.5,r*.5],[h*.88,r*.36,r*.36],[h,r*.36,r*.36]],28),m,g,x,y,z);mesh(cyl(r*1.012,r*1.012,h*.3,28),blanc,g,x,y+h*.35,z);mesh(cyl(r*.42,r*.42,.22,20),gold,g,x,y+h+.09,z);ombre(g,x,y+.012,z,r*4,r*4)};
const wallS=new THREE.Group();salon.add(wallS);
mesh(new THREE.PlaneGeometry(26,18),wallM,wallS,0,-3,-6,0);
for(let i=-7;i<8;i++){mesh(rbox(1.5,4.9,.12,.08),wall2,wallS,i*1.7,-8.5,-5.93,0);mesh(rbox(1.15,4.5,.12,.06),panM,wallS,i*1.7,-8.5,-5.87,0)}mesh(rbox(26,.26,.5,.1),blanc,wallS,0,-5.75,-5.85);
const MY=-1.95,MR=2.95,mirM=new THREE.ShaderMaterial({uniforms:{t:{value:null},m:{value:new THREE.Matrix4()}},vertexShader:'uniform mat4 m;varying vec4 q;varying vec2 u0;void main(){u0=uv;vec4 w=modelMatrix*vec4(position,1.);q=m*w;gl_Position=projectionMatrix*viewMatrix*w;}',fragmentShader:'uniform sampler2D t;varying vec4 q;varying vec2 u0;void main(){vec2 u=q.xy/q.w*.5+.5;vec3 c=texture2D(t,u).rgb;float r=length(u0-.5)*2.;c*=1.-.35*smoothstep(.82,1.,r);float b=smoothstep(.02,.0,abs(u0.x+u0.y*.6-1.12))*.05+smoothstep(.06,.0,abs(u0.x+u0.y*.6-1.02))*.05;gl_FragColor=vec4(c*.96+b,1.);}'});
{const h=mesh(new THREE.PlaneGeometry(13,13),new THREE.MeshBasicMaterial({map:ctex(256,256,c=>{const g=c.createRadialGradient(128,128,50,128,128,128);g.addColorStop(0,'rgba(255,214,160,.75)');g.addColorStop(.45,'rgba(255,200,150,.35)');g.addColorStop(1,'rgba(255,190,150,0)');c.fillStyle=g;c.fillRect(0,0,256,256)}),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}),wallS,0,MY,-5.96,0);h.receiveShadow=false}
const mir=mesh(new THREE.CircleGeometry(MR,96),mirM,wallS,0,MY,-5.7,0);mir.receiveShadow=false;
const cad1=mesh(new THREE.TorusGeometry(MR+.12,.2,24,110),gold,wallS,0,MY,-5.72),cad2=mesh(new THREE.TorusGeometry(MR-.08,.05,10,110),gold,wallS,0,MY,-5.6);
const bulbM=new THREE.MeshBasicMaterial({color:new THREE.Color(3.4,2.5,1.5)}),AMP=[];for(let i=0;i<16;i++)AMP.push([mesh(cyl(.13,.17,.16,20),gold,wallS,0,0,-5.86),mesh(sph(.17,20,14),bulbM,wallS,0,0,-5.68,0)]);AMP.forEach(a=>a[0].rotation.x=PI/2);
function miroir(k){const F={coeur:t=>[16*sin(t)**3/15.2,(13*cos(t)-5*cos(2*t)-2*cos(3*t)-cos(4*t))/14.6+.12],fleur:t=>[sin(t)*(.97+.075*cos(8*t)),cos(t)*(.97+.075*cos(8*t))],ovale:t=>[sin(t)*.80,cos(t)*1.08],etoile:t=>{const r=.86+.17*cos(5*t);return[sin(t)*r,cos(t)*r]}}[k]||(t=>[sin(t),cos(t)]),n=160,P2=[];for(let i=0;i<n;i++){const[x,y]=F(i/n*2*PI);P2.push([x*MR,y*MR])}
  const sh=new THREE.Shape(P2.map(q=>new THREE.Vector2(q[0],q[1]))),g=new THREE.ShapeGeometry(sh),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/MR/2.2+.5,uv.getY(i)/MR/2.2+.5);mir.geometry.dispose();mir.geometry=g;
  const tu=(f,r)=>new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P2.map(q=>V3(q[0]*f,q[1]*f,0)),true),220,r,14,true);cad1.geometry.dispose();cad2.geometry.dispose();cad1.geometry=tu(1.035,.2);cad2.geometry=tu(.97,.05);
  let L=[0];for(let i=1;i<=n;i++)L.push(L[i-1]+Math.hypot(P2[i%n][0]-P2[i-1][0],P2[i%n][1]-P2[i-1][1]));AMP.forEach((a,q)=>{const d=(q+.5)/16*L[n];let i=0;while(L[i+1]<d)i++;const x=P2[i%n][0]*1.215,y=P2[i%n][1]*1.215+MY;a[0].position.set(x,y,-5.86);a[1].position.set(x,y,-5.68)})}
for(const s of[-1,1])for(const y of[-3.6,-1.1]){mesh(rbox(2.5,.13,1,.05),bois,wallS,s*5.4,y,-5.45);ombre(wallS,s*5.4,y-.5,-5.94,3.4,1.3,1);for(const d of[-.9,.9])mesh(limb([[s*5.4+d,y-.06,-5.9],[s*5.4+d,y-.45,-5.85],[s*5.4+d,y-.07,-5.2]],[.03,.03,.03],8),gold,wallS);['#8a5a2b','#4a2f22','#5b6b5e','#e9ded4'].forEach((c,i)=>flac(wallS,s*5.4-.8+i*.53,y+.07,-5.4,c,.85+(i*7%3)*.22))}
mesh(rbox(9,.34,1.9,.12),marbM,salon,0,-6.4,-4.85);mesh(rbox(8.6,3.7,1.4,.1),panM,salon,0,-8.45,-4.95);mesh(rbox(8.6,.1,1.45,.04),gold,salon,0,-6.63,-4.94);for(const x of[-2.85,0,2.85]){for(const y of[-7.5,-9.0]){mesh(rbox(2.55,1.25,.16,.08),wall2,salon,x,y,-4.24);mesh(limb([[x-.35,y+.1,-4.15],[x-.3,y+.08,-4.02],[x+.3,y+.08,-4.02],[x+.35,y+.1,-4.15]],[.035,.035,.035,.035],8),gold,salon)}}
[['#4a2f22',-3.4,1.15],['#e9ded4',-2.75,.85],['#8a5a2b',2.6,1.2],['#5b6b5e',3.25,.9]].forEach(([c,x,h])=>flac(salon,x,-6.22,-4.7,c,h,.27));
{const v=new THREE.Group();v.position.set(4.05,-6.22,-4.7);salon.add(v);mesh(loft([[0,.2,.2],[.3,.3,.3],[.6,.2,.2],[.75,.24,.24]],28),marbM,v);for(let i=0;i<9;i++){const a=i*2.4,r=.1+.045*i;for(let q=0;q<5;q++){const l=mesh(sph(.13,10,8),i%2?tm0():rosM,v,cos(a)*r+cos(q*1.257)*.09,1.15+.2*cos(i)*.6+.1*(9-i)*.12,sin(a)*r+sin(q*1.257)*.09);l.scale.y=.75}mesh(limb([[0,.6,0],[cos(a)*r,1.1,sin(a)*r]],[.02,.02],6),feu[1],v)}}
function tm0(){return blanc}
for(const s of[-1,1]){const x=s*4.15;mesh(cyl(.02,.02,9,8),gold,salon,x,5.35,-3.2);mesh(cyl(.12,.3,.3,24),gold,salon,x,.98,-3.2);mesh(sph(.52,28,20),new THREE.MeshBasicMaterial({color:new THREE.Color(2.0,1.6,1.15)}),salon,x,.45,-3.2,0)}
ombre(salon,0,FL+.03,.0,7,7);ombre(salon,0,FL+.02,-4.2,13,5);
const jun=[plante(salon,-5.7,FL,-3.0,1.75)],junX=new THREE.Group();salon.add(junX);[[5.7,-3.2,1.8],[-7.2,-1.2,1.4],[7.2,-.8,1.5]].forEach(a=>plante(junX,a[0],FL,a[1],a[2]));
const sol=mesh(new THREE.PlaneGeometry(46,46),floorM,scene,0,FL,0,0);sol.rotation.x=-PI/2;
/* le fond du salon, vu dans le miroir : baies vitrées et rideaux */
const fondT=ctex(1024,768,()=>{}),fond=mesh(new THREE.PlaneGeometry(32,24),new THREE.MeshBasicMaterial({map:fondT}),salon,0,-2,17,0);fond.rotation.y=PI;fond.receiveShadow=false;
const dessinFond=t=>fondT.redraw((c,w,h)=>{const T=new THREE.Color(t),m=(a,b)=>'#'+T.clone().lerp(new THREE.Color(a),b).getHexString();const g0=c.createLinearGradient(0,0,0,h);g0.addColorStop(0,m('#ffffff',.42));g0.addColorStop(1,m('#5a2036',.35));c.fillStyle=g0;c.fillRect(0,0,w,h);
  for(const x of[150,400,650,900]){c.save();c.beginPath();c.moveTo(x-88,560);c.lineTo(x-88,190);c.arc(x,190,88,PI,0);c.lineTo(x+88,560);c.closePath();c.strokeStyle='#fff3e6';c.lineWidth=16;c.stroke();c.clip();const g=c.createLinearGradient(0,90,0,560);g.addColorStop(0,'#bfe4fb');g.addColorStop(.6,'#fff1dc');g.addColorStop(1,'#ffd9b8');c.fillStyle=g;c.fillRect(x-90,90,180,480);c.fillStyle='#8cc3a0aa';for(let i=0;i<9;i++){c.beginPath();c.arc(x-90+i*24,560-((i*37)%50),36,0,7);c.fill()}c.fillStyle='#fff3e6';c.fillRect(x-4,90,8,480);c.fillRect(x-90,300,180,7);c.restore();for(const s of[-1,1]){const g3=c.createLinearGradient(x+s*82,0,x+s*122,0);g3.addColorStop(0,m('#ffffff',.55));g3.addColorStop(1,m('#ffffff',.1));c.fillStyle=g3;c.beginPath();c.moveTo(x+s*124,85);c.lineTo(x+s*60,85);c.quadraticCurveTo(x+s*72,330,x+s*104,410);c.quadraticCurveTo(x+s*88,500,x+s*84,600);c.lineTo(x+s*124,600);c.fill()}}});
/* hall */
{const g=new THREE.PlaneGeometry(26,30,260,1),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i);p.setZ(i,(sin(x*5.2)+.45*sin(x*11.3+1))*.17)}g.computeVertexNormals();mesh(g,wall2,hall,0,-3,-5.2,0)}
{const f=(r,z)=>{const s=new THREE.Shape();s.moveTo(-r,-8.5);s.lineTo(-r,0);s.absarc(0,0,r,PI,0,true);s.lineTo(r,-8.5);return new THREE.ExtrudeGeometry(s,{depth:z,bevelEnabled:false,curveSegments:60})};mesh(f(3.75,.3),blanc,hall,0,-1.7,-5);
 const g=f(3.5,.36),m=tex(M('#fff',.9),mur2T);const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/7+.5,(uv.getY(i)+8.5)/12);mesh(g,m,hall,0,-1.7,-5);
 const pts=[];for(let i=0;i<=10;i++)pts.push(V3(-3.62,-11+i*.93,-4.6));for(let i=1;i<40;i++){const a=PI-i/40*PI;pts.push(V3(cos(a)*3.62,-1.7+sin(a)*3.62,-4.6))}for(let i=10;i>=0;i--)pts.push(V3(3.62,-11+i*.93,-4.6));mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),200,.055,8),tubeM=new THREE.MeshBasicMaterial({color:new THREE.Color(3,2.1,1.5)}),hall,0,0,0,0)}
for(const s of[-1,1]){PLH.push(plante(hall,s*4.0,FL,-2.6,1.65));mesh(cyl(.02,.02,7,8),gold,hall,s*3.0,6.7,-3.4);mesh(sph(.42,24,18),new THREE.MeshBasicMaterial({color:new THREE.Color(2.0,1.6,1.15)}),hall,s*3.0,2.9,-3.4,0);mesh(cyl(.1,.24,.25,20),gold,hall,s*3,3.34,-3.4)}
mesh(cyl(3.6,3.7,.34,96),marbM,hall,0,FL-.0,0);{const t=mesh(new THREE.TorusGeometry(3.66,.04,8,96),gold,hall,0,FL+.08,0);t.rotation.x=PI/2}ombre(hall,0,FL+.18,.1,4.6,3.6);
hall.position.y=.36;
const neonT=ctex(1024,400,()=>{}),neonM=new THREE.MeshBasicMaterial({map:neonT,color:new THREE.Color(1.7,1.7,1.7),transparent:true,depthWrite:false});const neon=mesh(new THREE.PlaneGeometry(6.2,2.42),neonM,hall,0,2.5,-4.3,0);neon.receiveShadow=false;
const FET=[];{const mk=(par,cx,cy,r,z,a0,a1,n)=>{const m=inst(sph(1,20,14),new THREE.MeshStandardMaterial({roughness:.16,color:0xffffff}),n,1);sd=21;const col=[];for(let i=0;i<n;i++){const a=a0+(a1-a0)*(i+.5)/n,w=.17+rnd()*.24,rr=r+(rnd()-.5)*.5;O.position.set(cx+cos(a)*rr,cy+sin(a)*rr,z+rnd()*.45);O.rotation.set(0,0,0);O.scale.set(w,w*1.08,w);O.updateMatrix();m.setMatrixAt(i,O.matrix);m.setColorAt(i,new THREE.Color(1,1,1))}par.add(m);FET.push(m)};
 mk(hall,0,-1.7,3.85,-4.5,-.25,PI+.25,110);mk(salon,0,MY,3.85,-5.55,.15,PI-.15,64);
 var sapins=new THREE.Group(),citr=new THREE.Group();hall.add(sapins,citr);
 for(const s of[-1,1]){const g=new THREE.Group();g.position.set(s*2.55,FL+.1,-2.9);sapins.add(g);mesh(cyl(.18,.22,1.2),bois,g,0,.6,0);for(let i=0;i<4;i++)mesh(new THREE.ConeGeometry(1.45-i*.3,1.9,28),feu[2],g,0,1.8+i*1.05,0);for(let i=0;i<34;i++){const y=1.2+i*.12,r=1.32*(1-(y-1)/5.2),a=i*2.4;mesh(sph(.12,12,8),i%3?(i%2?gold:boul):perM,g,cos(a)*r,y,sin(a)*r)}mesh(new THREE.OctahedronGeometry(.3),new THREE.MeshBasicMaterial({color:new THREE.Color(3,2.3,1)}),g,0,6.15,0)}
 for(const[x,z,q]of[[-2.3,1.1,1],[2.4,1.0,.85],[1.75,1.9,.55],[-1.6,2.0,.6]]){const g=new THREE.Group();g.position.set(x,FL+.2+.5*q,z);g.scale.setScalar(q);citr.add(g);for(let i=0;i<9;i++){const a=i/9*6.283,m=mesh(sph(.42,16,12),citM,g,cos(a)*.34,0,sin(a)*.34);m.scale.set(.75,1.05,.75)}mesh(cyl(.06,.1,.35),feu[2],g,0,.55,0);for(const s of[-1,1]){const t=mesh(new THREE.ConeGeometry(.13,.2,3),bulbM,g,s*.2,.1,.70,0);t.rotation.x=.1}mesh(rbox(.42,.09,.06,.03),bulbM,g,0,-.18,.72,0)}}
function fete(k){const E=EVT[k];FET.forEach((m,q)=>{m.visible=!!E;if(E){sd=5;for(let i=0;i<m.count;i++)m.setColorAt(i,LIN(E.pal[(rnd()*E.pal.length)|0]));m.instanceColor.needsUpdate=true}});sapins.visible=k==='noel';citr.visible=k==='halloween'}
function sign(){const dr=im=>neonT.redraw((c,w,h)=>{c.clearRect(0,0,w,h);c.textAlign='center';c.textBaseline='middle';const t=S.nom||"Millionn'Hair";let z=170,tw;do{c.font=`400 ${z-=6}px "${sombreOn()?'Marcellus':'Bodoni Moda'}",serif`;tw=c.measureText(t).width}while(tw>790);const x0=w/2+z*.5;
  c.lineJoin='round';c.shadowColor=THEMES[S.th][1];for(const b of[]){c.shadowBlur=b;c.strokeStyle=THEMES[S.th][1];c.lineWidth=20;c.strokeText(t,x0,h/2)}c.shadowBlur=0;c.fillStyle=DEC[sombreOn()?'s':'c'].n;c.fillText(t,x0,h/2);if(im){c.shadowBlur=24;c.drawImage(im,x0-tw/2-z*1.12,h/2-z*.5,z*.9,z*.9)}});
  dr();const im=new Image;im.onload=()=>dr(im);im.src='data:image/svg+xml,'+encodeURIComponent(I[S.logo].replace('<svg','<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"').replace('currentColor',DEC[sombreOn()?'s':'c'].n))}
/* bac à shampoing : la cliente est allongée, tête vers nous */
{const b=mesh(loft([[-1.95,.3,.3],[-1.9,1.5,1.5],[-1.5,2.55,2.55],[-.85,2.85,2.85],[-.6,3.0,3.0],[-.5,3.15,3.15],[-.62,3.25,3.25],[-1.2,3.2,3.2],[-3,2.4,2.4]],64),new THREE.MeshStandardMaterial({color:LIN('#efe6e1'),roughness:.08,side:THREE.DoubleSide}),bac,0,0,-2.9);
 mesh(cyl(1.4,1.8,9),blanc,bac,0,-7,-2.9);mesh(cyl(.28,.28,.06),chrome,bac,0,-1.84,-3.6);
 mesh(rbox(4.6,.9,9,.35),cuir,bac,0,-1.9,5.4);const s=mesh(cyl(.40,.40,1.9,30),M('#f4e9e2',.95),bac,0,-.66,1.12);s.rotation.z=PI/2;
 mesh(rbox(1.1,.12,.9,.05),chrome,bac,3.9,-.55,-3.9);flac(bac,3.7,-.5,-4,'#ff7fb4',1,.22);flac(bac,4.15,-.5,-3.8,'#6fc7de',.8,.22);flac(bac,-3.9,-.5,-3.9,'#ffc52e',.9,.25);mesh(rbox(1.1,.12,.9,.05),chrome,bac,-3.9,-.55,-3.9)}
const eau=mesh(new THREE.CircleGeometry(2.4,48),new THREE.MeshStandardMaterial({color:LIN('#8fd4ec'),transparent:true,opacity:.55,roughness:.05}),bac,0,-1.6,-2.9,0);eau.rotation.x=-PI/2;

/* --- outils 3D --- */
const TO=new THREE.Group();scene.add(TO);const tm=M('#e8356d',.35),tk=M('#2b1a26',.4),pinM=M('#ff5fa2',.6),T3={};
const outil=(k,f)=>{const g=new THREE.Group();f(g);g.visible=false;TO.add(g);T3[k]=g};
outil('demeler',g=>{mesh(rbox(.75,1.15,.22,.2),tm,g,0,0,0);const q=mesh(limb([[0,-.5,0],[0,-1.1,.06],[0,-1.9,.02]],[.13,.17,.13]),tm,g);mesh(rbox(.6,1,.1,.15),M('#fff',.6),g,0,0,-.14);for(let i=0;i<4;i++)for(let j=0;j<6;j++)mesh(cyl(.014,.014,.24,5),tk,g,(i-1.5)*.14,(j-2.5)*.15,-.28,0).rotation.x=PI/2});
outil('mousse',g=>{mesh(loft([[-.7,.34,.34],[-.65,.38,.38],[.25,.38,.38],[.42,.2,.2],[.5,.16,.16]]),tm,g);mesh(cyl(.17,.17,.2),M('#fff',.4),g,0,.58,0);mesh(rbox(.5,.35,.05,.04),M('#fff',.5),g,0,-.2,.37);g.rotation.z=2.3});
outil('massage',g=>{for(const s of[-1,1]){const h=new THREE.Group();h.position.set(s*.75,-.1,.1);h.scale.x=s;g.add(h);const m=mesh(sph(.33),pinM,h);m.scale.set(1,1.15,.55);for(let i=0;i<4;i++)mesh(limb([[-.22+i*.15,.25,0],[-.24+i*.15,.6,-.05],[-.22+i*.14,.82-abs(i-1.5)*.06,-.2]],[.085,.08,.065],8),pinM,h);mesh(limb([[-.25,.0,0],[-.45,.25,-.05],[-.5,.45,-.12]],[.09,.085,.07],8),pinM,h);mesh(cyl(.24,.27,.7),pinM,h,0,-.6,0)}g.userData.m=1});
outil('rincer',g=>{const h=mesh(cyl(.42,.2,.3),chrome,g,0,0,0);h.rotation.x=-PI/2;mesh(limb([[0,0,.1],[0,-.5,.35],[0,-1.7,.35]],[.17,.14,.13]),chrome,g)});
outil('masque',g=>{mesh(rbox(.6,.4,.16,.06),tk,g,0,-.15,0);mesh(rbox(.56,.42,.1,.05),pinM,g,0,.2,0);mesh(limb([[0,-.3,0],[0,-.9,0],[0,-1.8,0]],[.1,.12,.08]),tk,g);g.rotation.z=.4});
outil('secher',g=>{const c=mesh(cyl(.42,.36,1.1),tm,g,0,0,.1);c.rotation.x=PI/2;const b=mesh(cyl(.36,.26,.4),tk,g,0,0,-.6);b.rotation.x=PI/2;mesh(limb([[0,-.2,.3],[0,-.9,.38],[0,-1.6,.36]],[.2,.17,.17]),tm,g);mesh(cyl(.43,.43,.08),chrome,g,0,0,.66).rotation.x=PI/2});
outil('couper',g=>{g.userData.l=[];for(const s of[-1,1]){const a=new THREE.Group();g.add(a);const b=mesh(rbox(.11,1.25,.05,.02),silver,a,0,.6,s*.03);mesh(limb([[0,0,0],[-s*.13,-.35,0],[-s*.2,-.6,0]],[.05,.055,.055],8),silver,a);const r=mesh(new THREE.TorusGeometry(.19,.055,10,24),tm,a,-s*.24,-.8,0);g.userData.l.push([a,s])}mesh(cyl(.07,.07,.16),gold,g).rotation.x=PI/2;g.rotation.z=1.5});
outil('lisser',g=>{for(const s of[-1,1]){mesh(rbox(.3,2.1,.12,.05),tm,g,0,-.4,s*.11);mesh(rbox(.24,.9,.05,.02),gold,g,0,.15,s*.04)}g.rotation.z=1.1});
outil('bigoudis',g=>{const c=mesh(cyl(.24,.24,.95),pinM,g);c.rotation.z=PI/2;for(const s of[-1,1])mesh(new THREE.TorusGeometry(.25,.04,8,24),tm,g,s*.47,0,0).rotation.y=PI/2});
outil('gomme',g=>{mesh(rbox(.62,.62,.62,.12),new THREE.MeshStandardMaterial({color:LIN('#bfeaff'),roughness:.05,transparent:true,opacity:.75}),g)});outil('maquillage',g=>{mesh(limb([[0,-.2,0],[0,-.8,0],[0,-1.7,0]],[.07,.09,.05]),tk,g);mesh(cyl(.085,.075,.2,16),gold,g,0,-.12,0);const p=mesh(sph(.15),pinM,g,0,.10,0);p.scale.set(.8,1.4,.6);g.rotation.z=-.5;g.scale.setScalar(.62)});T3.ongles=T3.maquillage;
outil('barbe',g=>{mesh(limb([[0,-.1,0],[0,-.8,.05],[0,-1.5,0]],[.07,.10,.08]),tm,g);mesh(rbox(.62,.2,.14,.05),chrome,g,0,.05,0);mesh(rbox(.56,.05,.16,.02),silver,g,0,.11,0);g.rotation.z=-.35;g.scale.setScalar(.7)});T3.wavy=T3.lisser;T3.rincer2=T3.rincer;T3.brushing=T3.secher;T3.couleur=T3.masque;T3.decolorer=T3.patine=T3.masque;

/* --- table de manucure --- */
const ongS=new THREE.Group(),ON=[],ONF=[];ongS.visible=false;scene.add(ongS);
{mesh(rbox(20,.6,16,.2),bois,ongS,0,-.75,0);const c=mesh(rbox(4.6,.7,3.6,.34),rosM,ongS,0,-.2,1.5);mesh(limb([[0,.28,1.4],[0,.24,3.0],[0,.1,6.5]],[.92,.56,.74],24),skinM,ongS);const pa=mesh(sph(1,36,24),skinM,ongS,0,.30,1.15);pa.scale.set(1.22,.44,1.22);
 [[-.94,-1.05,.255],[-.32,-1.55,.275],[.31,-1.40,.27],[.90,-.78,.235]].forEach(([x,z,r])=>{mesh(limb([[x*.80,.40,.95],[x*.95,.55,.10],[x*1.03,.42,z+.25],[x*1.06,.30,z]],[r*1.32,r*1.18,r*1.02,r*.88],18),skinM,ongS);const e=mesh(sph(r*.86,18,14),skinM,ongS,x*1.06,.30,z);ON.push([x*1.06,.40,z-.04,r])});
 mesh(limb([[-.85,.32,1.5],[-1.55,.36,.95],[-1.95,.28,.15]],[.52,.36,.27],18),skinM,ongS);mesh(sph(.265,18,14),skinM,ongS,-1.95,.28,.15);ON.push([-2.0,.38,.06,.25]);
 ON.forEach((o,i)=>{const m=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.12}),n=mesh(sph(1,28,18),m,ongS,o[0],o[1],o[2]);n.scale.set(o[3]*.80,.10,o[3]*1.45);n.rotation.x=-.25;if(i===4)n.rotation.y=.5;const f=mesh(sph(1,28,18),M('#ffffff',.12),ongS,o[0]+(i===4?-.07:0),o[1]-.03,o[2]-o[3]*.98);f.scale.set(o[3]*.72,.095,o[3]*.62);f.rotation.copy(n.rotation);ONF.push([m,f])});
 [['#e8356d',-3,-2.2],['#8a5bc9',-2.3,-2.7],['#5b8fe0',2.4,-2.6],['#ffc52e',3.1,-2.1]].forEach(([c,x,z])=>flac(ongS,x,-.44,z,c,.8,.27));for(const s of[-1,1])ombre(ongS,s*2.7,-.43,-2.4,2.6,2.2)}
function vernis(p){const o=p.ong;ONF.forEach(([m,f],i)=>{const a=o?o.a[i]:0;m.color.copy(LIN('#f3c3b6').lerp(LIN(o?(o.m==='french'?'#f7c9cf':o.c):'#f3c3b6'),a));const pl=o&&o.m==='paillettes'&&a>.5;if(!!m.map!==!!pl){m.map=pl?paiT:null;m.needsUpdate=true}m.metalness=pl?.5:0;if(pl)m.color.multiplyScalar(1.6);f.visible=!!o&&o.m==='french'&&a>.6;f.material.color.copy(LIN(o&&o.m==='french'?(o.c||'#ffffff'):'#ffffff'))});ongM.color.copy(LIN(o&&o.a[1]>.5?o.c:'#efb5aa'))}

/* --- effets --- */
const NB=N*3,bul=inst(new THREE.SphereGeometry(1,12,9),(()=>{const m=M('#f1eef4',.16);m.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace('gl_FragColor = vec4( outgoingLight','float nv=1.-saturate(dot(normal,normalize(vViewPosition)));outgoingLight=outgoingLight*(1.-.25*nv)+pow(nv,2.)*vec3(.16,.22,.34)+.05;gl_FragColor = vec4( outgoingLight')};return m})(),NB);body.add(bul);const bs=new Float32Array(NB);
const kno=inst(new THREE.TorusKnotGeometry(.10,.013,90,4,5,7),M('#777',.7),N,1);body.add(kno);
const rolI=inst(cyl(.18,.18,.8,20),M('#ffffff',.5),ROL.length,1);body.add(rolI);{const c=['#ff7fb4','#ffc52e','#6fc7de'];ROL.forEach((r,i)=>{rolI.setColorAt(i,LIN(c[i%3]))})}
const ptN=170,pt=inst(new THREE.BoxGeometry(1,1,1),new THREE.MeshStandardMaterial({roughness:.4}),ptN),ps=[];scene.add(pt);for(let i=0;i<ptN;i++)pt.setColorAt(i,new THREE.Color(1,1,1));
function part(o){if(ps.length>=ptN)ps.shift();ps.push({r:R()*6,w:R()*8-4,g:-14,t:1.2,sx:.05,sy:.05,sz:.05,...o})}
const gumI=inst(sph(.17,14,10),M('#ff6fa8',.25),8,1);body.add(gumI);
function tickGum(){const G=CUR&&CUR.gom;for(let q=0;q<8;q++){const g=G&&G[q],on=g&&g.h>0&&H.mode!=='bac';if(on){const w=(g.i*SN+g.j)*3;O.position.set(P[w],P[w+1],P[w+2]-.06);O.rotation.set(q,q*2,0);const z=.35+.75*g.h;O.scale.set(z*1.15,z,z*.75)}else O.scale.setScalar(0);O.updateMatrix();gumI.setMatrixAt(q,O.matrix)}gumI.instanceMatrix.needsUpdate=true}
function setFx(){ /* mousse, nœuds et bigoudis suivent les cheveux */
  let r=0;ROL.forEach((q,i)=>{const on=H.st.some((s,j)=>s.rol&&K[j].ro===i)&&H.mode!=='bac';O.position.set(q[0]*EX*1.28,q[1]*EY*1.28,q[2]*EZ*1.28);const ax=V3(-q[2],0,q[0]);if(ax.length()<.01)ax.set(1,0,0);O.quaternion.setFromUnitVectors(V3(0,1,0),ax.normalize());O.scale.setScalar(on?1:0);O.updateMatrix();rolI.setMatrixAt(i,O.matrix)});rolI.instanceMatrix.needsUpdate=true}
function tickFx(dt,t){
  for(let i=0;i<N;i++){const s=H.st[i],o=i*SN*3;
    for(let j=0;j<3;j++){const q=i*3+j,fo=H.mode==='bac'?ring(s,'foam',(3+j*7+i%6)/(SN-1)*7):0,g=fo>.04?fo*(.085+((i*7+j*13)%11)**2*.0019):0;if(!g&&bs[q]<.002){if(bs[q]){bs[q]=0;O.scale.setScalar(0);O.updateMatrix();bul.setMatrixAt(q,O.matrix)}continue}bs[q]+=(g-bs[q])*min(1,dt*9);const w=o+((3+j*7+i%6)%SN)*3;O.position.set(P[w]+sin(q*7.1)*.13,P[w+1]+cos(q*3.7)*.13,P[w+2]+.1+sin(q)*.1);O.rotation.set(0,0,0);O.scale.setScalar(bs[q]);O.updateMatrix();bul.setMatrixAt(q,O.matrix)}
    const on=s.kn&&i%5===0,w=o+(9+i%12)*3;if(on||kno.userData[i]){kno.userData[i]=on;O.position.set(P[w],P[w+1],P[w+2]);O.rotation.set(i,i*2,0);O.scale.setScalar(on?1.05:0);O.updateMatrix();kno.setMatrixAt(i,O.matrix)}}
  bul.instanceMatrix.needsUpdate=kno.instanceMatrix.needsUpdate=true;
  for(let i=ps.length-1;i>=0;i--){const p=ps[i];p.t-=dt;if(p.t<0){ps.splice(i,1);continue}p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.r+=p.w*dt}
  for(let i=0;i<ptN;i++){const p=ps[i];if(p){O.position.set(p.x,p.y,p.z);O.rotation.set(p.r,p.r*.7,p.r*.4);const f=min(1,p.t*3);O.scale.set(p.sx*f,p.sy*f,p.sz*f);pt.setColorAt(i,p.c)}else O.scale.setScalar(0);O.updateMatrix();pt.setMatrixAt(i,O.matrix)}pt.instanceMatrix.needsUpdate=true;pt.instanceColor.needsUpdate=true}

/* --- bonus à attraper --- */
const bon=[];const bonG={piece:g=>{const c=mesh(cyl(.34,.34,.1,32),gold,g);c.rotation.x=PI/2;mesh(new THREE.TorusGeometry(.26,.03,8,28),M('#fff0b0',.3,.6),g,0,0,.06)},gemme:g=>{const m=mesh(new THREE.OctahedronGeometry(.38),new THREE.MeshStandardMaterial({color:LIN('#48b8ff'),roughness:.05,metalness:.3,flatShading:true}),g);m.scale.y=1.2},coeur:g=>{const s=new THREE.Shape();s.moveTo(0,-.35);s.bezierCurveTo(-.65,.05,-.35,.5,0,.2);s.bezierCurveTo(.35,.5,.65,.05,0,-.35);const e=new THREE.ExtrudeGeometry(s,{depth:.1,bevelEnabled:true,bevelSize:.06,bevelThickness:.06,bevelSegments:3});mesh(e,M('#ff2e5f',.2),g)}};
function spawn(){const k=pick(['piece','piece','piece','coeur','gemme']),g=new THREE.Group();bonG[k](g);scene.add(g);const s=R()<.5?-1:1;bon.push({g,k,s,u:-s*1.25,v:.25+R()*.5,t:0,val:{piece:2,coeur:5,gemme:10}[k]})}

/* --- caméras --- */
const CAMS={vst:[[.62,-3.9,-.2],[-.10,.30,1],10.4,6.9],bur:[[0,-2.6,0],[0,.10,1],9.6,5.6],hall:[[0,-1.75,0],[0,.02,1],8.4,4.9],plein:[[0,-4.05,0],[0,.07,1],15.8,6.2],dos:[[0,-4.55,0],[0,.38,1],9.4,5.2],coif:[[0,-4.25,0],[0,.36,1],8.4,4.7],bac:[[0,-.7,-2.0],[0,1,-.42],7.8,6.7],bacm:[[0,-.2,-.9],[0,1,-.6],4.9,4.6],vis:[[0,-3.25,0],[0,.10,1],3.9,3.0],ong:[[0,0,-.35],[0,1,.42],6.6,5.6],av:[[0,-1.0,0],[0,.03,1],4.9,3.6]};
let camK='hall',cA={p:V3(0,0,20),l:V3(0,-3,0)},panB=200,panT=130;
function goal(k){const[l,d,h,w]=CAMS[k],W=innerWidth,Hh=innerHeight,uh=max(.35,(Hh-panB-panT)/Hh),t=Math.tan(16*PI/180),D=min(54,max(h/(2*t*uh),w/(2*t*W/Hh))),v=V3(...d).normalize();return{p:V3(...l).addScaledVector(v,D),l:V3(...l)}}
function setCam(k,now){camK=k;if(now)cA=goal(k)}
let stCur='';function stage(k){stCur=k;ongS.visible=k==='ong';turn.visible=sol.visible=k!=='ong';salon.visible=k==='salon';bac.visible=k==='bac';hall.visible=k==='hall';H.mode=k==='bac'?'bac':'dos';const seat=k==='salon';chair.visible=seat;cape.visible=k!=='hall';ville.visible=k==='hall';H.cape=k!=='hall'?1:0;
  body.rotation.x=k==='bac'?-PI/2:0;body.position.set(0,k==='salon'?-3:0,0);sol.position.y=k==='hall'?FL+.36:FL}
let miK='';const leoT=ctex(512,512,(c,w)=>{c.fillStyle='#d9a25c';c.fillRect(0,0,w,w);sd=31;for(let i=0;i<150;i++){const x=rnd()*w,y=rnd()*w,r=11+rnd()*10;c.fillStyle='#a96a30';c.beginPath();c.ellipse(x,y,r,r*.75,rnd()*3,0,7);c.fill();c.strokeStyle='#2b1712';c.lineWidth=6;for(let q=0;q<3;q++){const a=rnd()*6.28;c.beginPath();c.arc(x,y,r,a,a+1.3);c.stroke()}}});leoT.wrapS=leoT.wrapT=THREE.RepeatWrapping;leoT.repeat.set(.5,.5);
const motif=(x,W,k,u)=>{x.save();x.globalAlpha=.5;const n=W/u;if(k==='rayures'){x.fillStyle='#ffffff';for(let i=0;i<n;i+=2)x.fillRect(i*u,0,u*.8,W)}
  if(k==='pois'){x.fillStyle='#fff';for(let i=0;i<n;i++)for(let j=0;j<n;j++){x.beginPath();x.arc((i+(j%2)/2)*u+u/2,j*u+u/2,u*.2,0,7);x.fill()}}
  if(k==='fleurs')for(let i=0;i<n;i++)for(let j=0;j<n;j++){const a=(i+(j%2)/2)*u+u/2,b=j*u+u/2;x.fillStyle='#fff';for(let q=0;q<5;q++){x.beginPath();x.arc(a+cos(q*1.257)*u*.15,b+sin(q*1.257)*u*.15,u*.11,0,7);x.fill()}x.fillStyle='#ffc52e';x.beginPath();x.arc(a,b,u*.08,0,7);x.fill()}
  if(k==='etoiles'||k==='coeurs'){x.fillStyle=k==='coeurs'?'#ffffff':'#ffd76a';x.globalAlpha=.75;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const a=(i+(j%2)/2)*u+u/2,b=j*u+u/2,r=u*.2;x.beginPath();if(k==='coeurs'){x.moveTo(a,b+r);x.bezierCurveTo(a-r*1.9,b-r*.2,a-r,b-r*1.3,a,b-r*.4);x.bezierCurveTo(a+r,b-r*1.3,a+r*1.9,b-r*.2,a,b+r)}else for(let q=0;q<10;q++){const t=q/10*6.283-PI/2,z=q%2?r*.45:r;x[q?'lineTo':'moveTo'](a+cos(t)*z,b+sin(t)*z)}x.fill()}}x.restore()};
function theme(){theme0();STYLE()}
function theme0(){const D=S.deco||(S.deco={}),t=THEMES[S.th],r=document.documentElement.style;const c=new THREE.Color(t[1]),w=new THREE.Color('#ffffff');
const mx=(a,b)=>'#'+c.clone().lerp(new THREE.Color(a),b).getHexString();
  murT.redraw((x,W)=>{const g=x.createLinearGradient(0,0,0,W);g.addColorStop(0,mx('#4a1c30',.30));g.addColorStop(.32,mx('#ffffff',.40));g.addColorStop(.62,mx('#ffffff',.34));g.addColorStop(1,mx('#4a1c30',.25));x.fillStyle=g;x.fillRect(0,0,W,W);sd=3;for(let i=0;i<2600;i++){x.fillStyle=i%2?'#ffffff09':'#3b123008';x.beginPath();x.ellipse(rnd()*W,rnd()*W,6+rnd()*34,3+rnd()*9,rnd()*3,0,7);x.fill()}motif(x,W,D.mur,W/20);for(const s of[0,1]){const q=x.createLinearGradient(s*W,0,W/2,0);q.addColorStop(0,'rgba(50,10,35,.42)');q.addColorStop(.8,'rgba(50,10,35,0)');x.fillStyle=q;x.fillRect(0,0,W,W)}});
  mur2T.redraw((x,W)=>{const g=x.createRadialGradient(W/2,W*.38,20,W/2,W*.45,W*.72);g.addColorStop(0,mx('#ffffff',.66));g.addColorStop(.6,mx('#ffffff',.36));g.addColorStop(1,mx('#3a1228',.18));x.fillStyle=g;x.fillRect(0,0,W,W);motif(x,W,D.mur,W/8)});dessinFond(t[1]);
  wall2.color.copy(LIN(mx('#ffffff',.12))).multiplyScalar(.85);panM.color.copy(LIN(mx('#ffffff',.24))).multiplyScalar(.9);capeM.color.copy(LIN(mx('#ffffff',.70)));rosM.color.copy(LIN(mx('#ffffff',.35)));colM.color.copy(LIN(t[1]));tm.color.copy(LIN(t[1]));scene.background=LIN(mx('#4a1c30',.3));/**/
  const fa=D.fau;cuir.map=fa==='leopard'?leoT:null;cuir.needsUpdate=true;cuir.color.copy(LIN({or:'#e2ab3c',rose:'#ea6f9d',blanc:'#efe6de',leopard:'#ffffff',menthe:'#58bfa2'}[fa]||'#5a2b4a'));cuir.metalness=fa==='or'?.75:0;cuir.roughness=fa==='or'?.3:.45;junX.visible=S.own.includes('plantes');if(miK!==(D.mir||'rond'))miroir(miK=D.mir||'rond');
  floorT.redraw((x,W)=>{motifSol:if(D.sol==='marbre'){x.drawImage(marbM.map.image,0,0,W,W/2);x.drawImage(marbM.map.image,0,W/2,W,W/2);x.strokeStyle='#cdb9ad';x.lineWidth=5;for(let i=0;i<3;i++){x.strokeRect(i*W/2-W/2,-5,W/2,W+10);x.strokeRect(-5,i*W/2-W/2,W+10,W/2)}}else if(D.sol==='terrazzo'){x.fillStyle='#f0e6df';x.fillRect(0,0,W,W);sd=5;for(let i=0;i<420;i++){x.fillStyle=['#d98f7c','#c9705f','#b7aeb4','#e5b45f',t[1]][i%5];const a=rnd()*W,b=rnd()*W,z=5+rnd()*13;x.beginPath();x.moveTo(a+z,b);x.lineTo(a+z*.3,b+z);x.lineTo(a-z,b+z*.4);x.lineTo(a-z*.4,b-z);x.fill()}}else if(D.sol==='coeurs'){x.fillStyle=mx('#ffffff',.55);x.fillRect(0,0,W,W);motif(x,W,'coeurs',W/8)}else if(D.sol==='damier'){x.fillStyle='#fffaf5';x.fillRect(0,0,W,W);x.fillStyle=t[1];x.fillRect(0,0,W/2,W/2);x.fillRect(W/2,W/2,W/2,W/2)}else{sd=5;x.fillStyle='#7a4a2c';x.fillRect(0,0,W,W);const w=64,l=256;x.lineWidth=2;for(let a=-6;a<22;a++)for(let b=-3;b<6;b++)for(const d of[0,1]){x.save();x.translate((a*w)+b*l*0,a*w*0);const px=a*w+(d?0:0),py=b*l*2+a*w;const cc=['#c08a5c','#b57d50','#ca9869','#aa7347','#bd8557'][(rnd()*5)|0];x.setTransform(1,0,0,1,0,0);x.fillStyle=cc;const X=d?px+w:px-l+w,Y=d?py:py;const rw=d?w:l,rh=d?l:w;for(const ox of[-W,0,W])for(const oy of[-W,0,W]){x.fillRect(X+ox,Y+oy,rw-2,rh-2);x.strokeStyle='#8a583533';for(let q=1;q<5;q++){x.beginPath();if(d){x.moveTo(X+ox+q*w/5,Y+oy);x.lineTo(X+ox+q*w/5+2,Y+oy+l-3)}else{x.moveTo(X+ox,Y+oy+q*w/5);x.lineTo(X+ox+l-3,Y+oy+q*w/5+2)}x.stroke()}}x.restore()}}});sign()}
ren.extensions.get('EXT_color_buffer_float');ren.extensions.get('EXT_color_buffer_half_float');
const W2=ren.capabilities.isWebGL2;let HF=W2?THREE.HalfFloatType:THREE.UnsignedByteType;
{const t=new THREE.WebGLRenderTarget(8,8,{type:HF}),g=ren.getContext();ren.setRenderTarget(t);if(g.checkFramebufferStatus(g.FRAMEBUFFER)!==g.FRAMEBUFFER_COMPLETE)HF=THREE.UnsignedByteType;ren.setRenderTarget(null);t.dispose()}
const HDR=HF===THREE.HalfFloatType,RT=new THREE.WebGLRenderTarget(768,768,{type:HF,stencilBuffer:true});mirM.uniforms.t.value=RT.texture;const vc=new THREE.PerspectiveCamera();
const mainRT=W2?new THREE.WebGLMultisampleRenderTarget(4,4,{type:HF,stencilBuffer:true}):new THREE.WebGLRenderTarget(4,4,{type:HF,stencilBuffer:true}),bA=[0,1,2].map(()=>[0,1].map(()=>new THREE.WebGLRenderTarget(4,4,{type:HF,depthBuffer:false})));
const qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1),qs=new THREE.Scene(),qm=new THREE.Mesh(new THREE.PlaneGeometry(2,2));qm.frustumCulled=false;qs.add(qm);
const QV='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',pass=(u,f)=>new THREE.ShaderMaterial({uniforms:u,vertexShader:QV,fragmentShader:'varying vec2 v;'+f,depthTest:false,depthWrite:false});
const pB=pass({t:{value:null},d:{value:new THREE.Vector2()}},'uniform sampler2D t;uniform vec2 d;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(float(i-(i/2)*2)-.5,float(i/2)-.5)*2.*d;vec3 s=min(texture2D(t,v+o).rgb,vec3(6.));float l=max(s.r,max(s.g,s.b));c+=s*smoothstep(1.75,3.,l);}gl_FragColor=vec4(c*.25,1.);}'),
pG=pass({t:{value:null},d:{value:new THREE.Vector2()}},'uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,v).rgb*.227;c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.316;c+=(texture2D(t,v+d*3.23).rgb+texture2D(t,v-d*3.23).rgb)*.0703;gl_FragColor=vec4(c,1.);}'),
pF=pass({t:{value:null},a:{value:null},b:{value:null},c:{value:null},vg:{value:1}},`uniform sampler2D t,a,b,c;uniform float vg;
vec3 tm(vec3 x){x*=.60;vec3 y=(x*(2.51*x*.62+.03))/(x*(2.43*x*.62+.42)+.14);return clamp(y,0.,1.);}
void main(){vec3 k=texture2D(t,v).rgb;k+=texture2D(a,v).rgb*.16+texture2D(b,v).rgb*.18+texture2D(c,v).rgb*.20;
k=tm(k);float l=dot(k,vec3(.3,.59,.11));k=mix(vec3(l),k,.95);k=mix(k,k*vec3(1.03,.99,.985),.8);k+=vec3(.012,.0,.014)*(1.-l);
vec2 p=(v-.5)*vec2(1.,.85);k*=1.-vg*dot(p,p)*.85;k=clamp(k,0.,1.);k=mix(12.92*k,1.055*pow(k,vec3(1./2.4))-.055,step(.0031308,k));
float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23)))*43758.5);gl_FragColor=vec4(k+(n-.5)/255.,1.);}`);
function draw(cm,w,h,target=null){if(FH){FH.pret(cm!==cam);FH.regle(cm,h)}if(mainRT.width!==w||mainRT.height!==h){mainRT.setSize(w,h);bA.forEach((p,i)=>p.forEach(r=>r.setSize(max(2,w>>(2+i)),max(2,h>>(2+i)))))}
  ren.setRenderTarget(mainRT);ren.clear();ren.render(scene,cm);const go=(m,r)=>{qm.material=m;ren.setRenderTarget(r);ren.render(qs,qc)};const sh=ren.shadowMap.autoUpdate;ren.shadowMap.autoUpdate=false;
  let src=mainRT;bA.forEach(([x,y],i)=>{if(!i){pB.uniforms.t.value=src.texture;pB.uniforms.d.value.set(1/w,1/h);go(pB,x)}else{pG.uniforms.t.value=src.texture;pG.uniforms.d.value.set(.5/x.width,0);go(pG,x)}
    pG.uniforms.t.value=x.texture;pG.uniforms.d.value.set(1.3/x.width,0);go(pG,y);pG.uniforms.t.value=y.texture;pG.uniforms.d.value.set(0,1.3/x.height);go(pG,x);src=x});
  const u=pF.uniforms;u.t.value=mainRT.texture;u.a.value=bA[0][0].texture;u.b.value=bA[1][0].texture;u.c.value=bA[2][0].texture;go(pF,target);ren.setRenderTarget(null);ren.shadowMap.autoUpdate=sh}
function mirror(){const z=-5.7;vc.fov=36;vc.aspect=1;const p=cam.position;vc.position.set(p.x,p.y,2*z-p.z);vc.up.set(0,1,0);vc.lookAt(0,MY,z);const d=p.z-z;vc.fov=2*Math.atan((MR+.3)/d*1.12)*180/PI;vc.near=3;vc.far=60;vc.updateProjectionMatrix();vc.updateMatrixWorld();mirM.uniforms.m.value.multiplyMatrices(vc.projectionMatrix,vc.matrixWorldInverse);
  wallS.visible=false;const v=TO.visible;TO.visible=false;const s=ren.shadowMap.autoUpdate;ren.shadowMap.autoUpdate=false;if(FH){FH.pret();FH.regle(vc,RT.height,.45)}ren.setRenderTarget(RT);ren.clear();ren.render(scene,vc);ren.setRenderTarget(null);wallS.visible=true;TO.visible=v;ren.shadowMap.autoUpdate=s}

/* ---------- cheveux fins ----------
   Les mèches de cheveux.js servent de guides. La carte graphique place autour de chacune
   des milliers de cheveux, et une petite grille calcule l'ombre qu'ils se font entre eux. */
const NF=30000,FW=SN*2-1,TW=FW+2,NIVF=[30000,20000,13000,7000],voileM=new THREE.MeshBasicMaterial({colorWrite:false,depthWrite:false});
let FH=null,NQ=0;try{NQ=clamp((localStorage.getItem('millionnhair-nq')|0)-1,0,3)}catch(e){}
if(ren.capabilities.isWebGL2&&ren.capabilities.maxVertexTextures>=4){
 const T=(w,h)=>{const t=new THREE.DataTexture(new Float32Array(w*h*4),w,h,THREE.RGBAFormat,THREE.FloatType);t.minFilter=t.magFilter=THREE.NearestFilter;t.generateMipmaps=false;return t},tP=T(TW,N),tC=T(SN,N),dP=tP.image.data,dC=tC.image.data;
 /* racines : réparties sur le crâne, plus rares et plus fines au bord du front */
 const iA=new Float32Array(NF*4),iB=new Float32Array(NF*4),iC=new Float32Array(NF*4),iD=new Float32Array(NF*4);{let sd=11;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647,gs=()=>sqrt(-2*Math.log(rn()+1e-6))*cos(6.283*rn());let n=0,e=0;
  while(n<NF&&e++<NF*12){const y=1-2*rn(),an=rn()*6.2832,r=sqrt(1-y*y),x=sin(an)*r,z=cos(an)*r,bo=[.03,.07,.12].filter(d=>zone(x,y-d,z)).length/3;if(!zone(x,y+.028*gs(),z)||rn()>.45+.55*bo)continue;
   let a=9,b=9,c=9,ia=0,ib=0,ic=0;for(let i=0;i<N;i++){const k=K[i],d=(k.x-x)**2+(k.y-y)**2+(k.z-z)**2+(k.x*x<0?.03:0);if(d<a){c=b;ic=ib;b=a;ib=ia;a=d;ia=i}else if(d<b){c=b;ic=ib;b=d;ib=i}else if(d<c){c=d;ic=i}}
   const w=[a,b,c].map(d=>1/(d+.0012)),q=n*4;if(K[ib].x*K[ia].x<0)w[1]=0;if(K[ic].x*K[ia].x<0)w[2]=0;
   iA.set([x,y,z,ia],q);iB.set([ib,ic,w[1]/w[0],w[2]/w[0]],q);iC.set([gs()*.75,gs()*.75,gs()*.75,rn()],q);const fl=rn()<.03?1:0;iD.set([1-Math.pow(rn(),2.5)*.17-(fl?rn()*.25:0),fl,bo,1+gs()*.13+(K[ia].r-.5)*.16],q);n++}}
 const geo=M=>{const g=new THREE.InstancedBufferGeometry(),v=new Float32Array(M*2*3),ix=[];for(let j=0;j<M;j++){v[j*6]=v[j*6+3]=j/(M-1);v[j*6+1]=-1;v[j*6+4]=1;if(j<M-1){const a=j*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}}g.setAttribute('position',new THREE.BufferAttribute(v,3));g.setIndex(ix);
  [['iA',iA],['iB',iB],['iC',iC],['iD',iD]].forEach(([n,a])=>g.setAttribute(n,new THREE.InstancedBufferAttribute(a,4)));g.instanceCount=NF;return g};
 const gL=geo(30),gB=geo(56);
 /* grille d'ombre : x,y,z par pas de .16 */
 const cs=.16,X0=-3.1,Y0=-7.4,Z0=-3.1,GX=39,GY=82,GZ=39,D=new Float32Array(GX*GY*GZ),B=new Float32Array(D.length),vo=new Uint8Array(D.length*4).fill(255),tV=new THREE.DataTexture3D(vo,GX,GY,GZ);tV.format=THREE.RGBAFormat;tV.type=THREE.UnsignedByteType;tV.minFilter=tV.magFilter=THREE.LinearFilter;tV.unpackAlignment=1;
 const U={uP:{value:tP},uC:{value:tC},uV:{value:tV},uT:{value:0},uSw:{value:1},uG:{value:0},uPx:{value:.001},uW:{value:1},uMax:{value:FW-1}};
 const mat=new THREE.ShaderMaterial({side:THREE.DoubleSide,uniforms:U,vertexShader:`precision highp sampler3D;uniform highp sampler2D uP,uC;uniform sampler3D uV;uniform float uT,uSw,uPx,uW,uMax;attribute vec4 iA,iB,iC,iD;varying vec3 vT,vC,vP,vN;varying vec3 vE;varying vec4 vS;
void main(){int g=int(iA.w+.5),g1=int(iB.x+.5),g2=int(iB.y+.5);vec4 A=texelFetch(uP,ivec2(${FW},g),0),E=texelFetch(uP,ivec2(${FW+1},g),0);
float w1=iB.z,w2=iB.w,keep=A.z;if(A.w>.99){w1=0.;w2=0.;}if(w1>0.){vec4 q=texelFetch(uP,ivec2(${FW},g1),0);if(abs(q.x-A.x)>.8||floor(q.y)!=floor(A.y))w1=0.;}if(w2>0.){vec4 q=texelFetch(uP,ivec2(${FW},g2),0);if(abs(q.x-A.x)>.8||floor(q.y)!=floor(A.y))w2=0.;}
float sw=1.+w1+w2,tj=position.x,t=tj*iD.x,f=min(t*uMax,uMax-.001),u=fract(f);int j=int(f);float L=A.x,ql=t*L,ring=fract(A.y)*1.02;
vec3 m0=texelFetch(uP,ivec2(j,g),0).xyz,m1=texelFetch(uP,ivec2(j+1,g),0).xyz,r0=texelFetch(uP,ivec2(0,g),0).xyz,M=mix(m0,m1,u),I=M,T=m1-m0,Ti=T,R=r0;
if(w1>0.){vec3 a=texelFetch(uP,ivec2(j,g1),0).xyz,b=texelFetch(uP,ivec2(j+1,g1),0).xyz;I+=mix(a,b,u)*w1;Ti+=(b-a)*w1;R+=texelFetch(uP,ivec2(0,g1),0).xyz*w1;}
if(w2>0.){vec3 a=texelFetch(uP,ivec2(j,g2),0).xyz,b=texelFetch(uP,ivec2(j+1,g2),0).xyz;I+=mix(a,b,u)*w2;Ti+=(b-a)*w2;R+=texelFetch(uP,ivec2(0,g2),0).xyz*w2;}
I/=sw;Ti/=sw;R/=sw;float c=A.w*smoothstep(.02,.35,t);vec3 sc=vec3(${EX.toFixed(2)},${EY.toFixed(2)},${EZ.toFixed(2)})*1.012,p0=iA.xyz*sc,p=mix(I,M,c);
vec3 tc=texelFetch(uC,ivec2(int(t*${SN-1}.+.5),g),0).xyz;float pk=texelFetch(uC,ivec2(int(t*${SN-1}.+.5),g),0).w,cr=fract(pk),wt=floor(pk)/100.;
p+=(p0-R)*(keep+(1.-keep)*exp(-ql*(3.+2.*ring)))+iC.xyz*E.x*smoothstep(0.,.12,t)*(1.-.35*t*(1.-ring))*(1.-.4*wt);
float am=E.y*(.6+iC.w)*(1.+iD.y*1.4*(1.-wt))*smoothstep(.1,1.2,ql)*(1.+ql*.25),f1=1.6+fract(iC.w*7.)*1.5,f2=4.+fract(iC.w*13.)*4.,a0=iC.w*6.28,a1=iC.w*39.,a2=iC.w*71.;
p.x+=am*(sin(ql*f1+a0)+.22*sin(ql*f2+a1));p.y+=am*.4*sin(ql*f2+a2);p.z+=am*(cos(ql*f1*.9+a1)+.22*sin(ql*f2*1.1+a0));
p+=iD.y*(1.-wt)*step(.01,keep)*vec3(p0.x*.10,.05*sin(t*3.1),p0.z*.10)*smoothstep(0.,.5,t);
float l=length(p/sc);if(l<1.)p/=l;
vC=tc*iD.w*(.70+.30*smoothstep(0.,.6,ql)+.14*t);vS=vec4(wt,cr,texture(uV,(p-vec3(${X0},${Y0},${Z0}))/vec3(${(GX*cs).toFixed(3)},${(GY*cs).toFixed(3)},${(GZ*cs).toFixed(3)})).rg);
float lw=t*t*L*E.w;p.x+=sin(uT*1.3+iC.w*2.+p.y*.35)*.012*lw*uSw;p.z+=cos(uT*1.05+iC.w*3.)*.006*lw*uSw;
vec4 W=modelMatrix*vec4(p,1.);vT=normalize(mat3(modelMatrix)*(mix(Ti,T,c)+vec3(0.,1e-5,0.)));vec3 V=cameraPosition-W.xyz;float dv=length(V);V/=dv;vec3 S=cross(vT,V);S/=max(length(S),.05);
float w=E.z*uW*(.75+.5*fract(iC.w*17.))*(1.-.72*pow(tj,4.))*mix(1.,.7,iD.y)*(1.-(1.-smoothstep(0.,.16,ql))*(.86-.40*iD.z))*(.72+.28*iD.z)*(1.-.25*wt);w=w<1e-5?0.:max(w,uPx*dv*(.55+.45*iD.z)*(1.-.4*tj));
W.xyz+=S*position.y*w;vP=W.xyz;vE=vec3(position.y,iC.w,t);vec3 q=p;q.y*=smoothstep(-2.,.2,p.y);vN=normalize(mat3(modelMatrix)*(q+vec3(0.,.0001,0.)));gl_Position=projectionMatrix*viewMatrix*W;}`,
fragmentShader:`varying vec3 vT,vC,vP,vN;varying vec3 vE;varying vec4 vS;uniform float uG;
float ga(float x,float b){return exp(-x*x/(2.*b*b))/b;}
vec3 lob(vec3 T,vec3 V,vec3 L,vec3 c,float lu,vec3 t,float se){float tl=dot(T,L),tv=dot(T,V),h=(asin(clamp(tl,-1.,1.))+asin(clamp(tv,-1.,1.)))*.5;float cf=dot(normalize(L-T*tl),normalize(V-T*tv)),ch=sqrt(max(0.,.5+.5*cf)),j=(vE.y-.5)*.10;
 return mix(t,vec3(1.),.35)*(ga(h+.09+j,se)*.25*ch*(.022+.10*lu))+mix(c,t*lu,.12)*(ga(h-.13+j,.17)*(.25+.75*ch*ch*ch)*.15)+mix(c,t*lu,.12)*t*(ga(h-.03,.13)*pow(max(0.,-cf),2.)*.20);}
void main(){vec3 T=normalize(vT),V=normalize(cameraPosition-vP),N=normalize(vN);float wt=vS.x,cr=vS.y,s=vS.z,am=vS.w;vec3 c=max(vC,vec3(.004));c=mix(c,vec3(dot(c,vec3(.35,.5,.15))),.16*(1.-cr)*(1.-smoothstep(.25,.7,max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b)))));c*=(1.-.5*wt);
 float mx=max(c.r,max(c.g,c.b)),lu=sqrt(mx);vec3 t=c/(mx+.03);
 vec3 L=vec3(.3843,.7206,.5765),L2=vec3(-.5534,.3522,.7547),L3=vec3(-.5542,.4619,-.6928);
 float a=dot(T,L),b=dot(T,L2),d1=sqrt(max(0.,1.-a*a))*(.45+.55*smoothstep(-.3,.9,dot(N,L))),d2=sqrt(max(0.,1.-b*b))*(.45+.55*smoothstep(-.3,.9,dot(N,L2)));
 vec3 col=c*(vec3(1.34,1.22,1.08)*d1*s+vec3(.50,.45,.49)*d2*am+vec3(.50,.43,.46)*am+vec3(.035,.025,.03));
 float g=(1.+uG*.55+wt*1.5)*(1.-.8*cr),se=mix(.085,.06,max(uG,wt));
 col+=(lob(T,V,L,c,lu,t,se)*vec3(2.83,2.63,2.36)*s+lob(T,V,L2,c,lu,t,se)*vec3(1.15,1.05,1.1)*am+lob(T,V,L3,c,lu,t,se)*vec3(1.1,.95,1.1)*am*am)*g;
 col*=1.-.18*vE.x*vE.x;gl_FragColor=vec4(col,1.);}`});
 const m=new THREE.Mesh(gL,mat);m.frustumCulled=false;hair.parent.add(m);hair.material=voileM;
 const ids={},idc=k=>ids[k]??(ids[k]=Object.keys(ids).length);let sale=1,quand=-9,yv=9;
 /* recopie une mèche guide (position lissée, couleur, façon de se tenir) */
 const row=(i,st,L,s)=>{const o=i*SN*3,r=i*TW*4;for(let j=0;j<SN;j++){const b=o+j*3,q=r+j*8;dP[q]=P[b];dP[q+1]=P[b+1];dP[q+2]=P[b+2];if(j<SN-1){const a=j?b-3:b,c=b+3,d=j<SN-2?b+6:c;for(let h=0;h<3;h++)dP[q+4+h]=(9*(P[b+h]+P[c+h])-P[a+h]-P[d+h])/16}}
  const lib=st==='lache'||st==='fr'||st==='meche'||st==='hom',rol=s.rol&&st!=='fr',cu=s.curl,ri=lib&&!rol?ss(.3,.75,cu):0,wa=lib&&!rol?ss(.05,.4,cu)*(1-ri):0,q=r+FW*4,kn=s.kn?1:0;
  dP[q]=L;dP[q+1]=idc(rol?'rol'+K[i].ro:styleOf(K[i]).join())+min(.98,ri);dP[q+2]=lib&&!rol?(1-ri)*(.62-.25*wa):0;dP[q+3]=lib&&!rol?min(.98,ri+wa*.45):1;
  dP[q+4]=rol?.07:st==='afro'?.085:st==='box'?.018:st==='bun'?.05:lib?.030+.012*ri+.02*wa:.040;dP[q+5]=(st==='afro'?.05:st==='box'?.002:.007+.005*ri+.004*wa)+kn*.013;dP[q+6]=st==='hom'&&L<.115?0:.0082*(st==='hom'&&L<.2?.8:1);dP[q+7]=lib&&st!=='hom'&&st!=='fr'&&!rol?1:st==='braid'||st==='afr'?.5:st==='tail'?1:0;sale=1};
 const colr=(i,j,r,g,b,w,c)=>{const q=(i*SN+j)*4;dC[q]=r;dC[q+1]=g;dC[q+2]=b;dC[q+3]=round(clamp(w,0,1)*100)+clamp(c,0,1)*.98};
 const DR=[[.3843,.7206,.5765,.26],[-.5534,.3522,.7547,.21],[0,.24,-.97,.21],[.99,.1,-.1,.21],[-.99,.1,-.1,.21]],O2=new Float32Array(D.length),tq=new THREE.Quaternion(),tv=new THREE.Vector3();
 function ombre(){D.fill(0);let nv=0;for(let i=0;i<N;i++)if(dP[(i*TW+FW+1)*4+2]>0)nv++;const pw=NF/max(1,N)*.0082/(cs*cs);
  for(let i=0;i<N;i++){if(!(dP[(i*TW+FW+1)*4+2]>0))continue;const sl=dP[(i*TW+FW)*4]/(FW-1)*pw;for(let j=0;j<FW;j++){const q=(i*TW+j)*4,x=((dP[q]-X0)/cs)|0,y=((dP[q+1]-Y0)/cs)|0,z=((dP[q+2]-Z0)/cs)|0;if(x>0&&y>0&&z>0&&x<GX-1&&y<GY-1&&z<GZ-1)D[(z*GY+y)*GX+x]+=sl}}
  for(let i=0;i<D.length;i++)if(D[i])D[i]=D[i]/(1+D[i]*.45);let a=D,b=B;for(const st of[1,GX,GX*GY]){for(let i=st;i<a.length-st;i++)b[i]=a[i]*.5+(a[i-st]+a[i+st])*.25;[a,b]=[b,a]}
  const E=a,F=b;for(let z=0;z<GZ;z++)for(let y=30;y<GY;y++)for(let x=0;x<GX;x++){const X=(X0+(x+.5)*cs)/EX,Y=(Y0+(y+.5)*cs)/EY,Z=(Z0+(z+.5)*cs)/EZ;if(X*X+Y*Y+Z*Z<.8)E[(z*GY+y)*GX+x]+=.9}
  const inv=hair.getWorldQuaternion(tq).invert(),S=[1,GX,GX*GY],G=[GX,GY,GZ],acc=new Float32Array(D.length);
  DR.forEach(([dx,dy,dz,k],n)=>{const d=tv.set(dx,dy,dz).applyQuaternion(inv).toArray(),ax=abs(d[0])>abs(d[1])&&abs(d[0])>abs(d[2])?0:abs(d[1])>abs(d[2])?1:2,u=(ax+1)%3,v=(ax+2)%3,sg=d[ax]>0?1:-1,su=d[u]/abs(d[ax]),sv=d[v]/abs(d[ax]),le=Math.hypot(1,su,sv),fu=floor(su),fv=floor(sv),pu=su-fu,pv=sv-fv,w0=(1-pu)*(1-pv),w1=pu*(1-pv),w2=(1-pu)*pv,w3=pu*pv;F.fill(0);
   for(let q=1;q<G[ax];q++){const A=sg>0?G[ax]-1-q:q,pr=(A+sg)*S[ax],me=A*S[ax];for(let j=2;j<G[v]-2;j++)for(let i=2;i<G[u]-2;i++){const o=me+i*S[u]+j*S[v],p=pr+(i+fu)*S[u]+(j+fv)*S[v],r=p+S[u],s=p+S[v],t=r+S[v];F[o]=((F[p]+E[p]*le)*w0+(F[r]+E[r]*le)*w1+(F[s]+E[s]*le)*w2+(F[t]+E[t]*le)*w3)*.84}}
   if(!n)for(let i=0;i<F.length;i++)vo[i*4]=255*exp(-(F[i]+E[i]*.25)*k);else for(let i=0;i<F.length;i++)acc[i]+=exp(-(F[i]+E[i]*.25)*k)});
  for(let i=0;i<acc.length;i++)vo[i*4+1]=acc[i]*63.75;tV.needsUpdate=true;sale=0}
 FH={m,mat,U,row,colr,ombre,envoi(){tP.needsUpdate=tC.needsUpdate=true},
  /* avant chaque image : ombres à jour, nombre de cheveux selon le téléphone */
  pret(force){const y=turn.rotation.y+body.rotation.x*3;if((sale||abs(y-yv)>.12)&&(force||clk-quand>.15||clk<quand)){quand=clk;yv=y;hair.updateWorldMatrix(true,false);ombre()}
   const cv=H.st.length&&(H.st[0].curl>.3||H.st[90].curl>.3||H.st[200].curl>.3||H.sty!=='lache');m.geometry=cv?gB:gL;U.uMax.value=FW-1;U.uT.value=clk;U.uSw.value=hairMat.uniforms.uSw.value;U.uG.value=hairMat.uniforms.uG.value;m.position.copy(hair.position);m.quaternion.copy(hair.quaternion);m.scale.copy(hair.scale);m.visible=hair.visible},
  regle(c,h,f=1){const n=round(NIVF[NQ]*f);gL.instanceCount=gB.instanceCount=n;U.uW.value=Math.pow(NF/n,.75);U.uPx.value=Math.tan(c.fov*PI/360)/h*.9},
  crane(h){capM.color.copy(skinM.color).multiplyScalar(.62).lerp(h,H.hom?.72:.45)}};
}
const crane=c=>{const h=LIN(c);if(FH&&!H.hom)FH.crane(h);else capM.color.copy(h).multiplyScalar(H.hom?.8:.42)};
const FP={rouge:'rouges',rose:'roses','doré':'dorées',bleu:'bleues',violet:'violettes','fumé':'fumées'},MP={rouge:'rouges',rose:'roses',violet:'violets',bleu:'bleus',noir:'noirs','doré':'dorés',blanc:'blancs'},FS={bleu:'bleue',vert:'verte',violet:'violette',noir:'noire',blanc:'blanche'},acr=(a,c,m)=>{const n=lab(a,c)[0].toLowerCase();return m[n]||n},nOng=o=>(o.m==='uni'?'':ONT[o.m].toLowerCase()+' ')+acr(ONC,o.c,MP),nTen=w=>TEN5[w.ten].toLowerCase()+' '+acr(ROBC,w.rob,[2,3].includes(w.ten)?{}:FS);
const ornN=w=>{let c=lab(RUB,w.rub)[0].toLowerCase();if(w.orn==='fleur'||w.orn==='perles')c={bleu:'bleue',violet:'violette',blanc:'blanche',noir:'noire'}[c]||c;return lab(ORN,w.orn)[1]+' '+c+(w.orn==='perles'?'s':'')};
/* ---------- jeu ---------- */
const CHOIX=['coiffer','rubans','tenue'],FACE=['maquillage','barbe'],ASS={plong:1,degrade:1,courth:1},ong=()=>opt.on,outN=k=>S.out[OUT[k]]||0;
let finE='joie',auto=0,nxt=0,view='',step=-1,opt={pat:'vert',fd:2,ct:'tout',col:COL[5][1],msk:MASQ[0][1],cut:'cut',form:'lisser',zone:'lev',mk:{lev:'#c8102e',fard:'#e889b8',joue:'#f59a7a'},onc:'#ff5f9e',onm:'uni',bar:'trois'},ptr=null,okT=0,prog=0,fini=0,ouch=0,yaw=0,yawT=0,demo=1,spT=5,expr='',mass=0,massA=null,lastT=0,uG=0,gagne=0;
const save=()=>{try{S.step=step;localStorage.setItem(KEY,JSON.stringify({...S,cl:step>=0?S.cl:null},(k,v)=>k==='dep'?undefined:typeof v==='number'?Math.round(v*1000)/1000:v))}catch(e){}};
const mkst=(o)=>K.map(k=>({len:clamp(o.len+(k.r-.5)*.03,.02,1),curl:o.curl,kn:o.kn&&k.vx>-.3?1:0,foam:0,wet:0,rol:0,msk:'',ma:0,z:Array(8).fill(0),c:Array(8).fill(o.col)}));
const mkp=o=>({nom:pick(NOMS),skin:pick(SKIN),eye:pick(['#6a4326','#3b86b8','#4a8f57','#3a2a26']),fard:pick(['#a14d8b','#c4693b','#5b6fc4','#b8475f']),levres:pick(['#c93a55','#d8597a','#b5383a','#c2526a','#a83248']),rob:pick(['#1f9e8f','#e2543f','#3757c4','#f2b52c','#8a4bc9','#2d2a3a']),rob2:pick(['#ffffff','#ffe2a8','#ffd0de']),mot:R()*4|0,sty:'lache',orn:null,rub:null,frange:0,base:o.col,soin:0,...o});
const avatar=()=>{const a=S.av,p=mkp({nom:'',skin:a.skin,col:a.col,rob:a.rob,ten:a.ten||0,mot:0,eye:'#6a4326',fard:'#b8475f',levres:'#c93a55',sty:a.sty,frange:a.frange,orn:'noeud',rub:RUB[2][1]});p.st=mkst({len:.55,curl:.2,col:a.col});return p};
let CUR=null;
function load(p,mode,now=true){CUR=p;H.st=p.st;H.sty=p.sty;H.frange=p.frange;H.hom=p.h?1:0;stage(mode);refresh(1,now);face(p,expr='');robe(p);turn.rotation.y=yaw=yawT;body.updateMatrixWorld(true);accUI(p);setFx();vernis(p);skinM.color.copy(LIN(p.skin));crane(p.st[0].c[0]);kno.material.color.copy(LIN(p.st[0].c[4])).multiplyScalar(.5);shoeM.color.copy(LIN('#2a211c'))}
const setE=e=>{if(e==='joie'&&view!=='fin'&&!(humT>0))e='sourire';if(e!==expr){expr=e;face(CUR,e)}};
const own=x=>S.own.includes(x),niv=()=>{let n=1;NIV.forEach((x,i)=>{if(S.rep>=x[0])n=i+1});return n};
const dispo=k=>['demi','afro','box'].includes(k)?own(k):k==='buns'?niv()>=2:k==='couronne'?niv()>=4:k==='africaine'?niv()>=2:k==='flou'?niv()>=3:true,styD=h=>STY.filter(s=>h?/^h/.test(s[0]):!/^h/.test(s[0])&&dispo(s[0])),BOUT=['perles','papillon','etoiles','diademe'],ornD=()=>ORN.filter(o=>!BOUT.includes(o[0])||own(o[0])),colD=()=>COL.filter((c,i)=>i<11||own('c'+i));
const evt=()=>{S.ev0??=floor((S.jour+1)/2);const l=Object.keys(EVT);return S.jour%2?null:l[(floor(S.jour/2)-S.ev0+500)%5]};
const sac=(k,a)=>{S.sac=S.sac||{};if(!S.sac[k]?.length)S.sac[k]=[...a].sort(()=>R()-.5);return S.sac[k].pop()};
/* cheveux d'une cliente à partir de sa fiche (légère à sauvegarder) */
function coiffe(p){const o=p.src;p.st=mkst({len:o.len,curl:o.curl,kn:1,col:o.col});if(p.h){const c=o.coupe&&o.coupe!=='long'?o.coupe:!p.et.includes('couper')&&'degrade';p.st.forEach((q,i)=>q.len=c?max(.02,tgt(i,c)+.02):K[i].y>.32?min(q.len,.36+R()*.04):.10+.13*max(0,K[i].y+.5))}
  if(o.a)p.st.forEach((s,i)=>{s.c=(K[i].me?o.b:o.a).slice();s.c[0]=o.col;if(o.bal&&!p.h){s.bal=o.bal;s.cb=Array(8).fill(o.col)}if(p.ty==='racines')for(let e=0;e<8;e++)s.c[e]=e<RAC(s)?o.col:p.rc});
  if(p.ty==='degorge'){const c='#'+new THREE.Color(p.rc).lerp(new THREE.Color('#e9dccb'),.58).getHexString();p.st.forEach(s=>{for(let e=1;e<8;e++)s.c[e]=c})}
  if(p.ty==='frange')p.st.forEach((s,i)=>{if(K[i].fr)s.fl=.62+.62*abs(sin(K[i].x*9+2.1)*cos(K[i].x*23))+K[i].r*.10});
  if(p.ty==='rate')p.st.forEach((s,i)=>{for(let q=0;q<8;q++){const v=sin(K[i].x*5+q*.9)+cos(K[i].z*4-q*.6+K[i].y*3);s.c[q]=v>.5?'#8fae4a':v<-.6?'#e58a2f':o.col}});
  if(p.ty==='gomme'){const l=K.map((k,i)=>i).filter(i=>K[i].z<-.25&&K[i].r>.55);p.gom=[0,1,2,3,4,5].map(q=>({i:l[floor((q+.5)/6*l.length)],j:12+(q*7)%14,h:1}))}
  return p}
function neufH(F,pris){const base=F?F.id.base:pick(COL.slice(0,5))[1],p=mkp({col:base,h:1});p.nom=pick(NOMSH.filter(x=>!pris.includes(x)&&!S.fid[x]))||pick(NOMSH);
  p.src={len:.40+R()*.12,curl:pick([0,0,.35,.75]),col:base};p.barbe=pick(['trois','courte','courte','bouc','moust']);p.pan=pick(['#2b3350','#3a2a26','#2b2228','#4a5a44']);p.ten=pick([0,0,1]);p.rob=p.ten?pick(['#2b3350','#4a4048','#3b1230']):pick(['#1f9e8f','#e2543f','#3757c4','#f2b52c','#8a4bc9','#efe6de']);p.mot=pick([0,0,2]);p.src.coupe=pick(['long','degrade','courth']);p.sty='hnat';
  if(F){Object.assign(p,F.id);p.src={len:min(.5,F.look.len+.12),curl:F.look.curl,col:p.base,a:F.look.a,b:F.look.b,bal:F.look.bal,coupe:p.src.coupe};p.fid={v:F.v+1,st:F.st}}
  const ty=pick(['hcoupe','hcoupe','hrapide','hbarbe','hcouleur','hlibre']),w=p.w={},h=k=>p.et.includes(k);p.ty=ty;p.et=RDV[ty][1]();p.dit=pick(RDV[ty][2]);p.pat=p.pat0=3;p.mult=1;
  if(h('couper')){p.src.coupe='long';w.lg=pick(['degrade','degrade','courth']);w.tl=.2}if(h('coiffer'))w.sty=pick(styD(1))[0];if(h('barbe'))w.bar=pick(Object.keys(BAR).filter(b=>b!==p.barbe));if(h('couleur')){w.col=pick(colD().filter(c=>c[1]!==base))[1];w.ct='tout'}if(ty==='hlibre')p.w={};
  if(F)p.dit=(F.st>=4?'Je reviens, tu es la meilleure !':'La dernière fois, bof… Je te laisse une chance.')+' '+p.dit;return p}
function neuve(){const E=evt(),n=niv(),pris=S.file.map(p=>p.nom);
  const fl=Object.values(S.fid).filter(f=>(S.mix==='m'||!!f.id.h===(S.mix==='h'))&&S.nb-f.nb>=2&&!pris.includes(f.nom)&&(f.st>2||R()<.5)),F=fl.length&&R()<.42?pick(fl):null;
  if(F&&F.id.h)return neufH(F,pris);if(S.mix==='h'||S.mix==='m'&&!F&&!S.file.some(p=>p.h)&&R()<.36)return neufH(null,pris);
  const vl=Object.keys(VIP).filter(k=>n>=VIP[k][1]&&!S.file.some(p=>p.ty===k)),vip=!F&&vl.length&&R()<.2?pick(vl):null;
  let l0=sac('l',['long','long','long','long','mi','mi','court','court']),t0=sac('t',[0,0,.4,.4,.75,.75,1,1]),base=pick(COL.slice(0,5))[1];
  const p=mkp({col:base});p.nom=pick(NOMS.filter(x=>!pris.includes(x)&&!S.fid[x]).concat(NOMS.length?[]:['Léa']))||pick(NOMS);p.frange=R()<.3?1:0;
  p.src={len:{long:.86+R()*.1,mi:.48+R()*.08,court:.17+R()*.08}[l0],curl:t0,col:base};
  if(F){Object.assign(p,F.id);base=p.base;p.src={len:min(.97,F.look.len+.05),curl:F.look.curl,col:base,a:F.look.a,b:F.look.b,bal:F.look.bal};p.fid={v:F.v+1,st:F.st};l0=lenOf(p.src.len);t0=p.src.curl}
  let ty;if(vip)ty=vip;else if(E&&R()<.6)ty='theme';else{if(!S.sac?.r?.length){S.sac.r=[];for(const k in RDV)for(let q=0;q<RDV[k][0];q++)S.sac.r.push(k);S.sac.r.sort(()=>R()-.5)}ty=S.sac.r.pop()}
  if(S.file.some(q=>q.ty===ty)&&!vip&&ty!=='theme'&&S.sac.r?.length){const o=ty;ty=S.sac.r.pop();S.sac.r.unshift(o)}
  /* les fidèles reviennent avec une raison ; leurs copines aussi */
  if(F&&F.look.a&&!vip&&ty!=='theme'){const c=F.look.a[4],o=[],pl=c&&c!==base&&!F.look.bal&&[F.look.a,F.look.b].every(l=>l.every((x,i)=>x===c||i<1));if(pl)o.push('racines','racines','racines','degorge','degorge');if(F.look.bal||c&&c!==base)o.push('regret');if(F.der&&dispo(F.der.sty))o.push('comme','comme','comme');if(F.v>=2&&F.st>=4&&!F.mar)o.push('gjour','gjour');if(o.length&&R()<.7){ty=pick(o);if(pl)p.rc=c}}
  let am=null;if(!F&&!vip&&ty!=='theme'&&!S.file.some(q=>q.ty==='copine')){const l=Object.values(S.fid).filter(f=>!f.id.h&&f.der&&f.st>=4&&dispo(f.der.sty)&&!pris.includes(f.nom));if(l.length&&R()<.16){am=pick(l);ty='copine'}}
  if(ty==='rate'&&p.src.a)ty='coupe';if(ty==='pointes'&&l0==='court')ty='coupe';if(ty==='balayage'&&l0==='court')ty='couleur';
  p.ty=ty;p.et=RDV[ty][1]();p.dit=pick(RDV[ty][2]);p.ten=pick([2,2,3]);if(p.ten===2)p.mot=0;
  if(ty==='mariee'){p.ten=4;p.rob='#fffaf6';p.rob2='#ffffff';p.mot=0}if(ty==='influ'){p.ten=pick([2,3]);p.rob=pick(['#ff5fa2','#17b3ad','#8a4bc9']);p.lun=1}if(ty==='star'){p.ten=3;p.rob=pick(['#e0a52a','#c8152f','#9aa3b8'])}
  if(ty==='gjour'){p.ten=4;p.rob='#fffaf6';p.rob2='#ffffff';p.mot=0}if(ty==='frange')p.frange=1;
  p.pat=p.pat0=vip?2:3;p.mult=vip||ty==='gjour'?2:ty==='theme'?1.5:1;
  const h=k=>p.et.includes(k),w=p.w={},cols=colD().filter(c=>c[1]!==base),nom=a=>a.filter(x=>colD().some(c=>c[0]===x));
  const sans=k=>p.et=p.et.filter(x=>x!==k);
  if(ty==='degorge'||ty==='regret'){w.col=ty==='regret'?base:p.rc;w.ct='tout';w.pre=ty==='regret'?'Naturel :':'Raviver le'}
  else if(ty==='comme'){Object.assign(w,{sty:F.der.sty,mem:1});if(F.der.orn)Object.assign(w,{orn:F.der.orn,rub:F.der.rub});else sans('rubans')}
  else if(ty==='photo'){Object.assign(w,{col:pick(cols)[1],ct:'tout',sty:pick(styD().filter(x=>x[0]!=='lache'))[0],orn:pick(ornD())[0],rub:pick(RUB)[1],ph:1});p.ref={src:{len:.5+R()*.35,curl:pick([0,0,.4]),col:w.col},sty:w.sty,orn:w.orn,rub:w.rub}}
  else if(ty==='copine'){const f=am,l=f.look,c=l.bal||l.a[4];p.am=f.nom;p.dit=`Je viens de la part de ${f.nom} ! Je veux la même chose qu’elle.`;w.sty=f.der.sty;if(f.der.orn)Object.assign(w,{orn:f.der.orn,rub:f.der.rub});else sans('rubans');if(c&&c!==base&&COL.some(x=>x[1]===c))Object.assign(w,{col:c,ct:l.bal?'balayage':'tout'});else sans('couleur');p.ref={...f.id,src:{len:l.len,curl:l.curl,col:f.id.base,a:l.a,b:l.b,bal:l.bal},sty:w.sty,orn:f.der.orn||null,rub:f.der.rub||null}}
  else if(ty==='indice'||ty==='theme'){let g;if(ty==='theme'){g=EVT[E];p.evt=E}else{const a=INDICES.filter(x=>x.t!==S.derI);g=pick(a);S.derI=g.t;w.dev=1}p.dit=g.t;const c=nom(g.col).filter(x=>lab(COL,x)[1]!==base);w.set={col:c.length?c:nom(g.col),sty:g.sty.filter(dispo),rub:g.rub}}
  else if(!libre(p)){
   if(h('coiffer'))w.sty=ty==='express'?pick(styD().filter(s=>s[0]!=='lache'))[0]:['mariee','gjour'].includes(ty)?pick(['chignon','flou','africaine','demi','chignon'].filter(dispo)):pick(styD())[0];
   if(ty==='racines'){w.col=p.rc;w.ct='racines'}else if(h('couleur')){w.col=ty==='rate'?base:pick(ty==='balayage'||ty==='meches'?cols.filter(c=>{const l=h=>{const k=new THREE.Color(h);return k.r*.35+k.g*.5+k.b*.15};return!['Noir','Brun'].includes(c[0])&&abs(l(c[1])-l(base))>.16}).concat(COL.filter(c=>c[0]==='Rose')):cols)[1];w.ct=CTN[ty]?ty:['totale','star','influ'].includes(ty)?pick(['tout','tout','meches','balayage']):'tout';if(w.ct!=='tout'&&[COL[0][1],COL[1][1]].includes(w.col))w.ct='tout'}
   if(h('forme'))w.tx=t0>.6?pick(['lisse','wavy']):t0>.25?pick(['lisse','frise']):pick(['wavy','frise']);
   if(h('couper')){const tr=/tresse|africaine/.test(w.sty||'');w.lg=ty==='pointes'?l0:tr?pick(['mi','long']):l0==='court'?pick(['mi','long','court']):l0==='mi'?pick(['court','plong','mi','long']):pick(['court','plong','mi','mi','long']);if(ty==='pointes'||w.lg===l0){w.pt=1;w.tl=p.src.len-.075}else w.tl=LV[w.lg]}
   if(h('maquillage')){w.mk={lev:pick(MKZ.lev[1])[1],fard:pick(MKZ.fard[1])[1]}}if(h('ongles'))w.ong={c:pick(ONC)[1],m:pick(['uni','uni','paillettes','french'])};if(w.ong&&w.ong.m==='french')w.ong.c=pick(['#ffffff','#ff5f9e','#d9a441']);
   if(h('tenue')){w.ten=pick([0,1,2,3,4].filter(t=>t!==p.ten&&(ty!=='soiree'||t!==3)));w.rob=pick(ROBC.filter(c=>c[1]!==p.rob))[1]}
   if(h('rubans')){w.orn=['mariee','gjour'].includes(ty)?pick(['fleur','noeud',...(own('diademe')?['diademe','diademe']:[])]):pick(ornD())[0];w.rub=['mariee','gjour'].includes(ty)?'#ffffff':pick(RUB)[1]}}
  if(F)p.dit=(['racines','degorge','regret','comme','gjour'].includes(ty)&&F.st>=3?'C’est encore moi !':F.st>=4?pick(['C’est encore moi ! Tout le monde a adoré ma coiffure.','Je reviens, tu es la meilleure !']):F.st===3?'Me revoilà. Cette fois, applique-toi un peu plus.':pick(['La dernière fois, c’était raté… Je te laisse une chance.','J’ai pleuré pendant une semaine. Ne recommence pas.']))+' '+p.dit;
  return p}
function remplir(){const r=S.m&&S.m.cr>=0&&mienne();S.file=r?[r.p]:[];S.sel=0}
function client(){step=-1;remplir();if(S.file.length)choisir(0)}
function choisir(i){S.sel=i;S.cl=coiffe({...S.file[i],src:S.file[i].src});setSteps(S.cl)}
const care=k=>['demeler','mousse','massage','rincer','masque','rincer2','secher','brushing'].includes(k);
const tgt=(i,m)=>CATL[m]?CATL[m][i]:m==='degrade'?K[i].y>.34?.30+K[i].z*.04:max(0,(K[i].y+.12)*.16):m==='courth'?K[i].y>.3?.16:.05:.12+.21*ss(-.45,.6,K[i].z),ecart=m=>H.st.reduce((a,s,i)=>a+abs(s.len-tgt(i,m)),0)/N;
const txOk=t=>{const c=mean(s=>max(s.curl,s.rol)),r=mean(s=>s.rol);return t==='frise'?c>.62:t==='wavy'?r<.2&&c>.28&&c<.6:r<.15&&c<.22};
const lenOf=v=>v<.35?'court':v<.68?'mi':'long',mean=f=>H.st.reduce((a,s)=>a+f(s),0)/N;
const colFrac=c=>mean(s=>s.c.filter(x=>x===c).length/8);
const mean0=p=>p.st.reduce((a,s)=>a+s.len,0)/N;
/* zones concernées par la technique : toute la tête, mèches ou balayage */
const zoneC=(i,e,ct)=>ct==='meches'?K[i].me&&e>0:ct==='balayage'?e>=debutB(K[i],H.st[i]):ct==='racines'?e<RAC(H.st[i]):true,RAC=s=>s.len>.62?1:s.len>.3?2:3;
function pose(i,e){const s=H.st[i];if(opt.ct==='balayage'){if(s.bal!==opt.col){s.cb=s.c.slice();s.bal=opt.col}}else if(s.bal){delete s.bal;delete s.cb}s.c[e]=opt.col}
function partC(col,ct){let a=0,b=0,c=0,d=0;H.st.forEach((s,i)=>{for(let e=0;e<8;e++){const o=s.c[e]===col;if(zoneC(i,e,ct)){a++;if(o)b++}else{c++;if(o)d++}}});return[b/max(1,a),c?d/c:0]}
const okLen=p=>{const l=mean(s=>s.len),w=p.w;return ASS[w.lg]?ecart(w.lg)<(CATL[w.lg]?.05:w.lg==='plong'?.055:.022):w.pt?l<=w.tl+.045&&l>=w.tl-.10:abs(l-w.tl)<.13&&lenOf(l)===w.lg};
/* carte blanche : elle ne demande rien, on regarde seulement ce qui a changé */
const libre=p=>!!p&&(p.ty==='atelier'||p.ty==='surprise'||p.ty==='hlibre'),LIB=['Oh, j’adore l’idée !','Je n’y aurais jamais pensé !','Continue, ça me plaît !','Tu as l’œil, toi !'],oui=k=>libre(S.cl)?LIB:DIT[k].oui;
const etat=p=>({l:mean(s=>s.len),f:p.st.reduce((a,s,i)=>a+s.len*K[i].z,0)/N,b:colFrac(p.base),cu:mean(s=>s.curl),sty:p.sty,orn:p.orn||'',ten:p.ten||0,rob:p.rob,ba:p.barbe||''});
function change(p){const a=p.lib,b=etat(p),L=[],dl=b.l-a.l;if(abs(dl)>(p.h?.03:.06)||abs(b.f-a.f)>.015)L.push([dl<.06?'Nouvelle coupe':'Cheveux plus longs',true,0,'couper']);if(a.b-b.b>.12)L.push(['Nouvelle couleur',true,0,'couleur']);if(!p.h&&abs(b.cu-a.cu)>.15)L.push([b.cu<a.cu?'Plus lisses':'Plus bouclés',true,0,'forme']);if(b.sty!==a.sty)L.push([lab(STY,b.sty)[1],true,0,'coiffer']);if(b.orn&&b.orn!==a.orn)L.push([lab(ORN,b.orn)[1],true,0,'rubans']);if(b.ten!==a.ten||b.rob!==a.rob)L.push(['Nouvelle tenue',true,b.rob,'tenue']);if(b.ba!==a.ba)L.push([BAR[b.ba]||'Barbe',true,0,'barbe']);return L.length?L:[['Aucun changement',false,0,'x']]}
function longueur(p,l){opt.lon=l;p.w.tl=LV[l];p.l0=mean(s=>s.len);p.c0=l==='plong'?0:min(.9,mean(s=>s.len<=p.w.tl+.015?1:0));H.st.forEach(s=>s.z.fill(0));opt.cut=l==='plong'?l:p.w.tl>p.l0+.05?'grow':'cut';fini=0;averti=0}
function checks(p,fin){if(libre(p))return fin&&p.lib?change(p):[['Fais ce que tu veux',true,0,'x']];const w=p.w,h=k=>p.et.includes(k),L=[],care0=p.et.filter(care),fait=care0.filter(k=>p['f_'+k]).length;
  if(care0.length)L.push([h('masque')?'Soin complet':h('mousse')?'Shampoing':'Démêlage',fait>=care0.length-(care0.length>4?1:0),0,'soin']);
  if(p.gom)L.push(['Sans chewing-gum',p.gom.every(g=>g.h<=0),0,'gomme']);
  if(w.set){const a=w.dev?'':' '+(p.evt==='noel'?'de Noël':p.evt==='promo'?'de bal':p.evt==='halloween'?'d’Halloween':p.evt==='defile'?'de défilé':'de mariage');
    L.push(['Couleur'+a,w.set.col.some(c=>colFrac(lab(COL,c)[1])>.17),0,'couleur'],['Coiffure'+a,w.set.sty.includes(p.sty)&&(p.sty!=='lache'||!!p.vu),0,'coiffer'],['Accessoire'+a,!!p.orn&&w.set.rub.includes((lab(RUB,p.rub)||[])[0]),0,'rubans'])}
  if(w.lg)L.push([w.pt?'Juste les pointes':LG[w.lg],okLen(p),0,'couper']);
  if(w.ct==='racines'){const[a,b]=partC(w.col,w.ct);L.push(['Racines en '+lab(COL,w.col)[0].toLowerCase(),a>.62&&b>.7,w.col,'couleur'])}
  else if(w.col){const[a,b]=partC(w.col,w.ct),n=lab(COL,w.col)[0];L.push([w.pre?w.pre+' '+n.toLowerCase():w.ct==='tout'?n:CTN[w.ct]+' '+n.toLowerCase(),a>.62&&b<.22,w.col,'couleur'])}
  if(h('decolorer'))L.push(['Décoloration',!!p.deco&&bonTon(p),0,'decolorer']);if(h('patine'))L.push(['Patine',!!p.patOK,0,'patine']);
  if(h('frange'))L.push(['Frange bien droite',p.st.every((s,i)=>!K[i].fr||!s.fl||s.fl<=.601),0,'frange']);
  if(h('brushing'))L.push(['Brushing',!!p.f_brushing,0,'brushing']);
  if(w.tx)L.push([TX[w.tx],txOk(w.tx),0,'forme']);
  if(w.mk)L.push(['Lèvres '+acr(MKZ.lev[1],w.mk.lev,FP),!!(p.mk&&p.mk.lev&&p.mk.lev.c===w.mk.lev&&p.mk.lev.a>.6),w.mk.lev,'maquillage'],['Paupières '+acr(MKZ.fard[1],w.mk.fard,FP),!!(p.mk&&p.mk.fard&&p.mk.fard.c===w.mk.fard&&p.mk.fard.a>.6),w.mk.fard,'maquillage']);
  if(w.ong)L.push(['Ongles '+nOng(w.ong),!!(p.ong&&p.ong.c===w.ong.c&&p.ong.m===w.ong.m&&p.ong.a.every(a=>a>.6)),w.ong.c,'ongles']);
  if(w.bar)L.push([BAR[w.bar],p.barbe===w.bar,0,'barbe']);if(w.rob)L.push([nTen(w).replace(/^./,c=>c.toUpperCase()),p.ten===w.ten&&p.rob===w.rob,w.rob,'tenue']);
  if(w.sty)L.push([lab(STY,w.sty)[1],p.sty===w.sty,0,'coiffer']);if(w.orn)L.push([ornN(w),p.orn===w.orn&&p.rub===w.rub,w.rub,'rubans']);
  return L}
/* son */
T3.frange=T3.couper;
let ac;function snd(t){if(t==='frange')t='couper';if(!S.son||['secher','brushing','rincer','rincer2'].includes(t))return;try{ac=ac||new(window.AudioContext||webkitAudioContext)();ac.resume();const n=ac.currentTime,to=(f,d,l,v=.1)=>{const o=ac.createOscillator(),h=ac.createGain();o.type='triangle';o.frequency.value=f;h.gain.setValueAtTime(.0001,n+d);h.gain.linearRampToValueAtTime(v,n+d+.015);h.gain.exponentialRampToValueAtTime(.0001,n+d+l);o.connect(h).connect(ac.destination);o.start(n+d);o.stop(n+d+l+.02)};
  if(t==='ok')return[523,659,784,1047].forEach((f,i)=>to(f,i*.08,.3));if(t==='non')return to(311,0,.22,.08),to(247,.17,.34,.08);if(t==='oui')return to(659,0,.12),to(880,.1,.25);if(t==='bon')return to(988,0,.1),to(1319,.07,.25);if(t==='tap')return to(440,0,.09,.07);if(t==='massage')return to(330+R()*60,0,.25,.05);
  const d=t==='couper'?.05:.11,b=ac.createBuffer(1,ac.sampleRate*d,ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(R()*2-1)*(1-i/a.length);const q=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();q.buffer=b;f.type='bandpass';f.frequency.value={couper:4300,mousse:900,masque:700,rincer:2600,rincer2:2600,secher:650,brushing:650,demeler:1800}[t]||1300;g.gain.value=t==='couper'?.35:.13;q.connect(f).connect(g).connect(ac.destination);q.start()}catch(e){}}

/* souffle du séchoir et eau : un bruit continu tant que le doigt frotte */
let amb=null;function ambiance(k){if(!ac||ac.state!=='running')return;if(!amb){const b=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=R()*2-1;const q=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),o=ac.createOscillator(),h=ac.createGain();q.buffer=b;q.loop=true;f.type='bandpass';f.Q.value=.6;g.gain.value=0;h.gain.value=0;o.type='sawtooth';o.frequency.value=118;q.connect(f).connect(g).connect(ac.destination);o.connect(h).connect(ac.destination);q.start();o.start();amb={f,g,h}}
  const n=ac.currentTime,v=S.son?(k==='air'?.16:k==='eau'?.11:0):0;amb.g.gain.setTargetAtTime(v,n,.09);amb.h.gain.setTargetAtTime(k==='air'&&S.son?.006:0,n,.12);if(k)amb.f.frequency.setTargetAtTime(k==='air'?760+60*sin(n*3):3300+500*sin(n*9),n,.05)}
/* musique douce, composée au fur et à mesure */
let mT=0,mI=0,mG=null;const HZ=m=>440*2**((m-69)/12),ACC=[[53,57,60,64],[52,55,59,62],[50,53,57,60],[55,59,62,65],[53,57,60,64],[57,60,64,67],[50,53,57,60],[48,52,55,59]],MEL=[72,74,76,79,81,84];
function musique(){if(!ac||ac.state!=='running')return;if(!mG){mG=ac.createGain();mG.gain.value=0;const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=2600;mG.connect(f).connect(ac.destination)}
  mG.gain.setTargetAtTime(S.son&&S.mus&&!document.hidden?.5:0,ac.currentTime,.3);if(!(S.son&&S.mus))return;const n=ac.currentTime;if(mT<n)mT=n+.05;
  const note=(m,t,l,v,ty)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.value=HZ(m);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+l);o.connect(g).connect(mG);o.start(t);o.stop(t+l+.03)};
  while(mT<n+.3){const c=ACC[(mI>>3)%8],b=mI%8;if(!b){note(c[0]-12,mT,1.5,.16,'triangle');c.forEach(x=>note(x,mT,2.4,.035,'sine'))}if(b===5)note(c[0]-5,mT,.6,.09,'triangle');if(b%2||R()<.35)note(c[(b*3+(mI>>3))%4]+12,mT,.5,.05,'triangle');if((mI>>5)%2&&R()<.34||b===2&&R()<.5)note(pick(MEL),mT+(R()<.2?.16:0),.9,.055,'sine');mI++;mT+=.33+(b%2?-.03:.03)}}
/* ---- interface ---- */
const pill=(k,v,t,on)=>`<button class="pill" data-${k}="${v}" aria-pressed="${!!on}">${t}</button>`,sw=(k,a,on)=>a.map(x=>`<button class="sw" data-${k}="${x[1]}" aria-label="${x[0]}" aria-pressed="${x[1]===on}" style="background:${x[1]}"></button>`).join(''),tube=(k,a,on)=>a.map(x=>`<button class="tube" data-${k}="${x[1]}" aria-pressed="${x[1]===on}"><i style="background:${x[1]}"></i>${x[0]}</button>`).join('');
const SV={buns:'M12 27a11 11 0 0 1 22 0zM9 13a5 5 0 1 1 10 0 5 5 0 0 1-10 0zM27 13a5 5 0 1 1 10 0 5 5 0 0 1-10 0z',couronne:'M11 25c-1-14 25-14 24 0-3-6-8-8-12-8s-9 2-12 8zM12 20c0-8 22-8 22 0l-3-1c-1-4-15-4-16 0z',afro:'M23 5c13 0 18 9 16 18-1 5-5 6-7 4 1-6-3-9-9-9s-10 3-9 9c-2 2-6 1-7-4C5 14 10 5 23 5z',box:'M11 42V20a12 12 0 0 1 24 0v22h-3V24h-2v18h-1V22H17v20h-1V24h-2v18z',hnat:'M13 24c-2-14 22-14 20 0-3-4-6-5-10-5s-7 1-10 5z',hpom:'M13 24c-3-10 2-19 14-17 8 1 8 10 6 17-2-4-5-6-10-6s-8 2-10 6z',hraie:'M13 24c-2-15 18-17 21-5l-1 5c-3-5-9-6-15-6-2 1-4 3-5 6z',hpic:'M13 24l-2-9 4 3 1-8 4 6 3-9 3 9 4-6 1 8 4-3-2 9c-3-4-6-5-10-5s-7 1-10 5z',lache:'M10 40V20a13 13 0 0 1 26 0v20h-6V22H16v18z',queue:'M12 26a11 12 0 0 1 20-10c8-6 12 2 9 20-2 4-5 3-4-1 1-8 0-12-4-13l1 4z',couettes:'M12 24a11 11 0 0 1 22 0zM11 22c-9 2-8 14-5 18 6-2 8-10 5-18zM35 22c9 2 8 14 5 18-6-2-8-10-5-18z',tresse:'M12 24a11 11 0 0 1 22 0zM19 26h8l-2 4 3 4-3 4 2 4h-8l2-4-3-4 3-4z',tresses:'M12 22a11 11 0 0 1 22 0zM8 22h6l-1 4 2 4-2 4 1 5H8l1-5-2-4 2-4zM32 22h6l-1 4 2 4-2 4 1 5h-6l1-5-2-4 2-4z',chignon:'M12 28a11 12 0 0 1 22 0zM16 10a7 7 0 1 1 14 0 7 6 0 0 1-14 0z',africaine:'M12 24a11 11 0 0 1 22 0zM20 9h6l2 4-3 3 3 4-3 3 3 4-3 3 3 4-3 3 1 4h-6l1-4-3-3 3-4-3-3 3-4-3-3 3-4-3-3z',flou:'M12 24a11 12 0 0 1 22 0zM14 38a9 7 0 1 1 18 0 9 6 0 0 1-18 0zM11 22c-2 5-1 9 0 12M35 22c2 5 1 9 0 12',demi:'M10 40V20a13 13 0 0 1 26 0v20h-8c4-8-2-14-5-18-3 4-9 10-5 18z'};
const icS=k=>`<svg viewBox="0 0 46 46" aria-hidden="true">${['lache','queue','couettes','chignon'].includes(k)?'<circle cx="23" cy="26" r="9" fill="#f3c19c"/>':'<circle cx="23" cy="24" r="9" fill="#f3c19c"/>'}<path d="${SV[k]}" fill="#84502c" stroke="#fff" stroke-width="1"/></svg>`;
const li=x=>`<li class="${x[1]?'ok':''}">${x[2]?`<i style="background:${x[2]}"></i>`:''}${x[0]}</li>`;
function topUI(){{const n=niv(),a=NIV[n-1][0],b=NIV[n]?NIV[n][0]:a+1;$('jour').innerHTML=view==='setup'?'':`${S.m.cr>=0?HEURES[min(5,S.m.cr)]:'Jour '+S.jour}<small><span>Niv. ${n}</span><i><b style="width:${NIV[n]?clamp((S.rep-a)/(b-a)*100,4,100):100}%"></b></i></small>`}$('orn').textContent=eurC(S.or);$('son').innerHTML=S.son?S.mus?I.note:I.son:I.muet;$('moi').innerHTML=S.face?`<img src="${S.face}" alt="">`:I[S.logo]}
function layout(){requestAnimationFrame(()=>{panB=$('bas').offsetHeight;panT=view==='setup'?70:$('cons').offsetHeight+72;resize()})}
function wishFor(k){const p=S.cl,w=p.w,n=p.nom;if(libre(p)&&DIT[k])return` <span style="color:var(--acct)">Fais ce que tu veux ! Ou touche « Suivant » pour passer.</span>`;if(w.set&&['couleur','coiffer','rubans'].includes(k)){const m=(k==='couleur'?w.set.col:k==='coiffer'?w.set.sty.map(x=>lab(STY,x)[1]):w.set.rub).join(', ').toLowerCase();return` <span style="color:var(--acct)">${w.dev?`Indice : « ${p.dit.replace(/^.*(?=Je veux|Transforme|Un look|Façon|Comme)/,'')} »`:`Dans le thème : ${m}.`}</span>`}if(w.ph&&['couleur','coiffer','rubans'].includes(k))return` <span style="color:var(--acct)">Fais comme sur sa photo.</span>`;if(w.mem&&['coiffer','rubans'].includes(k))return` <span style="color:var(--acct)">Comme la dernière fois. Tu te souviens ?</span>`;const m=k==='frange'?'une frange bien droite':k==='couper'?w.pt?'juste les pointes':LG[w.lg]:k==='couleur'?(w.ct==='tout'?'':w.ct==='meches'?'des mèches ':w.ct==='racines'?'ses racines en ':'un balayage ')+lab(COL,w.col)[0]:k==='forme'?TX[w.tx]:k==='coiffer'?lab(STY,w.sty)[1]:k==='rubans'?ornN(w):k==='maquillage'&&w.mk?`lèvres ${acr(MKZ.lev[1],w.mk.lev,FP)}, paupières ${acr(MKZ.fard[1],w.mk.fard,FP)}`:k==='ongles'&&w.ong?`ongles ${nOng(w.ong)}`:k==='barbe'&&w.bar?BAR[w.bar]:k==='tenue'&&w.rob?nTen(w):'';return m?` ${n} veut : <span style="color:var(--acct)">${m.toLowerCase()}</span>.`:''}
/* photo modèle : on coiffe un instant une autre tête et on la prend en photo */
function modele(p){const q=coiffe({...mkp({col:p.ref.src.col}),...p.ref,h:0,barbe:null,et:[],ty:''});q.st.forEach(s=>s.kn=0);load(q,'hall');p.pho=shot(190,230,'av',PI-.8);const f=S.file[S.sel];if(f&&f.nom===p.nom)f.pho=p.pho}
const ref=(p,g)=>p.pho?`<button class="ref${g?' g':''}" data-ref="1" aria-label="Agrandir la photo"><img src="${p.pho}" alt="">${g?`<span>${p.am?p.am:'Sa photo'}<small>Touche pour agrandir</small></span>`:''}</button>`:'';
function show(v){if(v!=='setup'&&!S.m.init)matin();if(v==='accueil'&&S.cl&&S.cl.ate&&step>=0)v='etape';if(v==='accueil'&&!(step>=0&&S.cl)&&!mienne()){if(S.m.cr>=0)return jusqua();v='bureau'}view=v;assist.visible=false;if(v!=='etape')tpose=0;comptoirMaj(v==='bureau');$('cons').hidden=v==='setup';$('main').hidden=$('guide').hidden=true;if($('bulle'))$('bulle').hidden=true;humT=0;secoue=0;for(const k in T3)T3[k].visible=false;ptr=null;bon.splice(0).forEach(b=>scene.remove(b.g));topUI();
  if(v==='setup'){yawT=0;fete(null);load(avatar(),'hall');setCam('av',camK==='hall'&&!okT);setupUI()}
  if(v==='bureau'){yawT=0;theme();S.cl=null;step=-1;load(avatar(),'hall');fete(evt());setE('joie');setCam('bur');objectifs();bureauUI();if(S.m.ev&&$('dlg').hidden)evUI();if(!S.tuto&&!window.__test)setTimeout(()=>tuto(0),700)}
  if(v==='accueil'){yawT=0;theme();const go=step>=0&&S.cl;if(!go)client();const p=S.cl,E=evt();setSteps(p);if(p.ref&&!p.pho)modele(p);load(p,'hall');fete(E);setE(p.fid&&p.fid.st<3?'doute':'joie');setCam('hall');
    const tag=(E?`<span class="tag ev">${EVT[E].nom}</span>`:'')+(VIP[p.ty]?`<span class="tag vip">${VIP[p.ty][0]} · prix ×2</span>`:'')+(p.ty==='gjour'?'<span class="tag vip">Son mariage · gros pourboire</span>':'')+(p.am?`<span class="tag">Envoyée par ${p.am}</span>`:'')+(p.fid?`<span class="tag">Fidèle · visite ${p.fid.v}</span>`:'');
    $('cons').innerHTML=`${tag?`<div class="tags">${tag}</div>`:''}<div class="t">Bonjour, je suis ${p.nom} !</div><p>« ${p.dit.replace(/ ([!?:])/g,' $1')} »</p><ul id="wish">${checks(p).map(x=>{const q=(p.w.ph||p.w.mem)&&{couleur:'Couleur ?',coiffer:'Coiffure ?',rubans:'Accessoire ?'}[x[3]];return li(q?[q,0,0]:[p.w.dev&&['couleur','coiffer','rubans'].includes(x[3])?x[0]+' ?':x[0],0,x[2]])}).join('')}</ul>${ref(p,1)}`;
    const man=conso(p).filter(k=>S.m.st[k]<1);if(!go&&man.length)$('cons').insertAdjacentHTML('beforeend',`<p class="eq" style="color:var(--neg)">Il manque : ${man.map(k=>PRODUITS[k][0].toLowerCase()).join(', ')}. Dépannage : ${eur(man.reduce((a,k)=>a+round(PRODUITS[k][1]*2.5),0))}</p>`);
    $('bas').innerHTML=enSalle()+`<div id="act"><button class="rond" data-g="agenda">${svg(IG.agenda)}Agenda</button><button class="rond" data-g="stock">${svg(IG.stock)}Stock</button>${go?'':'<button class="rond" data-g="vite">'+svg('<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>')+'Vite fait</button>'}<button class="go puls" data-go="start">${go?'Continuer':'Coiffer'}<small class="gp">${eur(prixDe(p))}</small></button></div>`;
    if(S.parti){const m=S.parti;S.parti='';setTimeout(()=>{if(view==='accueil')parle(m,'',4)},400)}}
  if(v==='etape')stepUI(1);
  if(v==='visite')visiteUI();if(v==='ville')villeUI();
  if(v==='fin'){if(S.cl.ate)atelierFin();else finUI()}
  layout()}
function setupUI(){const a=S.av;$('bas').innerHTML=`<div id="panneau"><label for="nom">Nom du salon</label><input id="nom" maxlength="16" autocomplete="off" placeholder="Millionn'Hair"><div class="lab">Logo</div><div class="row">${LOGOS.map(k=>`<button class="logo" data-logo="${k}" aria-label="Logo ${k}" aria-pressed="${S.logo===k}">${I[k]}</button>`).join('')}</div><div class="lab">Apparence</div><div class="row">${[['auto','Automatique'],['c','Clair'],['s','Sombre']].map(x=>pill('mode',x[0],x[1],lisMode()===x[0])).join('')}</div><div class="lab">Couleur du salon</div><div class="row">${sw('th',THEMES,THEMES[S.th][1])}</div><div class="lab">Clientèle</div><div class="row">${[['f','Femmes'],['m','Mixte'],['h','Hommes']].map(x=>pill('mix',x[0],x[1],S.mix===x[0])).join('')}</div><div class="lab">Avatar : peau</div><div class="row">${sw('skin',SKIN.map((s,i)=>['Peau '+(i+1),s]),a.skin)}</div><div class="lab">Cheveux</div><div class="row">${sw('acol',colD(),a.col)}</div><div class="lab">Coiffure</div><div class="row">${STY.slice(0,6).map(x=>pill('asty',x[0],x[1],a.sty===x[0])).join('')}${pill('afr',1,'Frange',a.frange)}</div><div class="lab">Tenue</div><div class="row">${sw('rob',[['Prune','#3b1230'],['Vert','#1f9e8f'],['Rouge','#e2543f'],['Bleu','#3757c4'],['Jaune','#f2b52c']],a.rob)}</div><div class="row">${['Patineuse','Sirène','Pantalon','Tailleur','Robe de bal'].map((t,i)=>pill('ten',i,t,(a.ten||0)===i)).join('')}</div><div class="lab">Ma partie</div><div class="row w"><button class="pill" data-go="sauve">Sauvegarde</button><button class="pill" data-go="tuto">Revoir le tuto</button></div></div><button class="go" data-go="ouvrir">${S.open?'Retour au salon':'Ouvrir le salon'}</button>`;$('nom').value=S.nom;$('nom').oninput=e=>{S.nom=e.target.value;sign()}}
function stepUI(first){const s=STEPS[step],k=s[0],p=S.cl;
  if(first){averti=0;H.pr=k;auto=0;if(k==='decolorer'){p.deco=0;opt.fd=p.w.dn===2?1:2;tpose=0;p.pique=0;tonP=ton(actuel(p,p.w.dz));majDK()}if(k==='patine'){p.patOK=0;opt.pat=patVoulue(p)==='vert'?'bleu':'vert';majDK()}p.st.forEach(q=>{q.z=Array(8).fill(0);if(k==='mousse')q.wet=1;if(k==='masque')q.msk=opt.msk});fini=0;prog=0;mass=0;massA=null;demo=1;yawT=k==='tenue'?-.25:CHOIX.includes(k)||s[3]==='dos'?PI:0;const st={bac:'bac',bacm:'bac',ong:'ong',plein:'hall'}[s[3]]||'salon';if(FACE.includes(k)){opt.zone='lev';if(k==='barbe'){p.bb=null;opt.bar=Object.keys(BAR).find(b=>b!==p.barbe)}else{p.mk=p.mk||{};for(const z in MKZ)opt.mk[z]=MKZ[z][1][0][1]}}if(k==='ongles')p.ong={c:opt.onc,m:opt.onm,a:[0,0,0,0,0]};
    if(CHOIX.includes(k))p.st.forEach(q=>{if(q.rol){q.rol=0;q.curl=.9}});
    if(k==='demeler'||stCur!==st)load(p,st);else{refresh(1);accUI(p);setFx()}
    setCam(s[3]);setE(k==='massage'?'zen':'');p.l0=mean(q=>q.len);p.c0=min(.9,mean(q=>q.len<=(p.w.tl||9)+.015?1:0));opt.cut=k==='couper'&&!p.w.pt&&p.w.tl>p.l0+.1?'grow':'cut';if(k==='couper'&&ASS[p.w.lg]){p.c0=0;opt.cut=p.h?(p.w.lg==='degrade'?'courth':'degrade'):'cut'}if(k==='couleur'){opt.ct=p.w.ct==='racines'?'racines':'tout';opt.col=COL[p.w.col===COL[5][1]?0:5][1]}opt.form='lisser';uG=p.brille?1:0;if(k==='couper'&&libre(p)&&!p.ate){if(p.h)opt.cut='degrade';else longueur(p,p.l0>.7||p.l0<.35?'mi':'court')}
    p.dep=JSON.stringify(p.st)}
  if(p.ate&&k==='couper'){atelierPas(k,p);tools();if(first)layout();return}
  let T1=s[1],T2=s[2];if(k==='couper'){const d=p.w.tl-p.l0;if(p.h){T1='Fais la coupe';T2='Touche la bonne coupe, puis passe les ciseaux partout.'}else if(CATL[p.w.lg]){T1=`Refais « ${esc(LG[p.w.lg])} »`;T2='Touche le nom de ta création, puis passe les ciseaux partout.'}else if(p.w.lg==='plong'){T1='Fais un carré plongeant';T2='Touche « Plongeant », puis passe les ciseaux : court derrière, long devant.'}else if(!p.w.pt&&d>.1){T1='Rallonge ses cheveux';T2='Passe le doigt de haut en bas pour poser des extensions.'}else if(p.w.pt){T1='Égalise les pointes';T2='Coupe juste les pointes, de gauche à droite.'}}
  if(k==='couper'&&libre(p)&&!p.h){T1='Choisis la longueur';T2='Touche une longueur, puis passe le doigt partout.'}
  if(k==='couleur'&&p.w.ct&&p.w.ct!=='tout'){T1=p.w.ct==='meches'?'Fais des mèches':p.w.ct==='racines'?'Refais ses racines':'Fais un balayage';T2=p.w.ct==='racines'?'Prends la même couleur, puis peins en haut de la tête.':`Touche « ${CTN[p.w.ct]} », choisis un tube, puis peins.`}
  if(k==='decolorer'){const c0=actuel(p,p.w.dz);T2=`${p.w.dz==='racines'?'Ses racines sont':p.w.dz==='meches'?'Pour ses mèches, sa base est':'Sa base est'} au <b>ton ${ton(c0)}</b>, il faut atteindre le <b>ton ${ton(p.w.dc)}</b> pour la couleur ${(lab(COL,p.w.dc)||[''])[0].toLowerCase()}.`;if(tpose===1){T1='Surveille le temps de pose';T2='Rince quand le curseur est dans la zone claire.'}if(tpose===2)T2=bonTon(p)?`Elle est au ton ${round(p.deco)} : parfait.`:'Tu peux recommencer en choisissant une force.'}
  if(k==='patine')T2=`Il reste des reflets <b>${PATI[patVoulue(p)][2]}</b>. Choisis la couleur opposée pour les effacer.`
  if(k==='couleur'&&prendPas()){T2='Cette teinte est plus claire que ses cheveux : elle ne prendra pas sans décoloration.'}
  $('cons').innerHTML=`<div id="pts">${STEPS.map((_,i)=>`<i class="${i<step?'f':i===step?'a':''}"></i>`).join('')}</div>${['couleur','coiffer','rubans'].includes(k)?ref(p):''}<div class="t">${T1}</div><p>${T2}${wishFor(k)}</p>${CHOIX.includes(k)?'':k==='decolorer'&&tpose?poseUI(p):'<div id="bar"><i></i></div>'}`;
  const o=k==='patine'?`<div class="frc">${Object.keys(PATI).map(q=>`<button data-pat="${q}" aria-pressed="${opt.pat===q}"><i style="background:${PATI[q][1]}"></i><b>${PATI[q][0]}</b></button>`).join('')}</div>`:k==='decolorer'&&tpose===1?'':k==='decolorer'?`<div class="frc">${FORCES.map((f,i)=>`<button data-fd="${i+1}" aria-pressed="${opt.fd===i+1}"><i style="background:${f[2]}"></i><b>${f[0]}</b>${f[1]}</button>`).join('')}</div>`:k==='couleur'?`${prendPas()?'<button class="pill dec1" data-decol="1">Décolorer d’abord</button>':''}<div class="row">${Object.keys(CTN).map(c=>pill('ct',c,CTN[c],opt.ct===c)).join('')}${pill('zero',1,'Effacer')}</div><div class="row">${tube('col',colD(),opt.col)}</div>`:k==='masque'?`<div class="row" style="justify-content:center">${tube('msk',MASQ,opt.msk)}</div>`
  :k==='couper'&&p.h?`<div class="row">${pill('cut','degrade','Dégradé',opt.cut==='degrade')}${pill('cut','courth','Coupe courte',opt.cut==='courth')}</div>`:k==='couper'&&libre(p)?`<div class="row">${[['court','Courts'],['mi','Mi-longs'],['long','Longs'],['plong','Plongeant']].map(([a,b])=>pill('lon',a,b,opt.lon===a)).join('')}</div>`:k==='couper'?`<div class="row">${pill('cut','cut','Ciseaux',opt.cut==='cut')}${CATL[p.w.lg]?pill('cut',p.w.lg,'« '+esc(LG[p.w.lg])+' »',opt.cut===p.w.lg):pill('cut','plong','Plongeant',opt.cut==='plong')}${pill('cut','grow','Rallonger',opt.cut==='grow')}</div>`
  :k==='forme'?`<div class="row">${pill('form','lisser','Lisseur',opt.form==='lisser')}${pill('form','wavy','Wavy',opt.form==='wavy')}${pill('form','bigoudis','Bigoudis',opt.form==='bigoudis')}</div>`
  :k==='maquillage'?`<div class="row">${Object.keys(MKZ).map(z=>pill('zone',z,MKZ[z][0]+((p.mk[z]||{}).a>=1?' ✓':''),opt.zone===z)).join('')}</div><div class="row">${sw('mkc',MKZ[opt.zone][1],opt.mk[opt.zone])}</div>`
  :k==='barbe'?`<div class="row">${Object.keys(BAR).map(b=>pill('bar',b,BAR[b],opt.bar===b)).join('')}</div>`
  :k==='ongles'?`<div class="row">${Object.keys(ONT).map(m=>pill('onm',m,ONT[m],opt.onm===m)).join('')}</div><div class="row">${sw('onc',ONC,opt.onc)}</div>`
  :k==='tenue'?`<div class="row">${TEN5.map((t,i)=>pill('ten',i,t,(p.ten||0)===i)).join('')}</div><div class="row">${sw('rob',ROBC,p.rob)}</div>`
  :k==='coiffer'?`<div class="row">${styD(p.h).map(x=>`<button class="cs" data-sty="${x[0]}" aria-pressed="${p.sty===x[0]}">${icS(x[0])}${x[1]}</button>`).join('')}${p.h?'':pill('fr',1,'Frange',p.frange)}</div>`
  :k==='rubans'?`<div class="row">${ornD().map(x=>pill('orn',x[0],x[1],p.orn===x[0])).join('')}</div><div class="row">${sw('rub',RUB,p.rub)}</div>`:'';
  const sc=$('bas').querySelector('.row')?.scrollLeft||0;
  $('bas').innerHTML=o+`<div id="act">${k==='decolorer'&&tpose?'<span></span>':CHOIX.includes(k)?'<span style="font-size:14px">Glisse pour tourner.</span>':pill('all',1,k==='couper'?'Faire droit':'Finir pour moi')}<button class="go" data-go="next" id="nx">${k==='decolorer'&&tpose===1?'Rincer !':averti?'Tant pis, suivant':step===STEPS.length-1?'Révéler !':'Suivant'}</button></div>`;
  if(!first&&$('bas').querySelector('.row'))$('bas').querySelector('.row').scrollLeft=sc;
  tools();bar();if(first)layout()}
function toolK(){const k=STEPS[step][0];return k==='forme'?opt.form:k}
function tools(){for(const k in T3)T3[k].visible=false;const t=T3[toolK()];if(t){t.visible=true;TO.visible=false}if(STEPS[step][0]==='couleur')pinM.color.copy(LIN(opt.col));else if(STEPS[step][0]==='patine')pinM.color.copy(LIN(PATI[opt.pat][1]));else if(STEPS[step][0]==='decolorer')pinM.color.copy(LIN('#a9c8f0'));else if(STEPS[step][0]==='masque')pinM.color.copy(LIN(opt.msk));else if(STEPS[step][0]==='maquillage')pinM.color.copy(LIN(opt.mk[opt.zone]));else if(STEPS[step][0]==='ongles')pinM.color.copy(LIN(opt.onc));else pinM.color.copy(LIN(STEPS[step][0]==='massage'?S.av.skin:'#ff7fb4'))}
const ZK=['decolorer','patine','brushing','demeler','mousse','rincer','masque','rincer2','secher'];
function frac(){const k=STEPS[step][0];if(k==='decolorer'||k==='patine'){let a=0,n=0;H.st.forEach((s,i)=>{for(let e=0;e<8;e++)if(zoneC(i,e,S.cl.w.dz)){n++;a+=s.z[e]}});return a/max(1,n)}if(ZK.includes(k))return mean(s=>s.z.reduce((a,b)=>a+b,0)/8);switch(k){case'maquillage':return Object.keys(MKZ).reduce((a,z)=>a+((S.cl.mk[z]||{}).a||0),0)/3;case'barbe':return fini?1:S.cl.bb?S.cl.bb.a:0;case'ongles':return S.cl.ong.a.reduce((a,b)=>a+b,0)/5;case'frange':{let a=0,n=0;S.cl.st.forEach((s,i)=>{if(K[i].fr){n++;if(!s.fl||s.fl<=.601)a++}});return n?a/n:1}case'massage':return min(1,mass/80);case'gomme':return 1-S.cl.gom.reduce((a,g)=>a+max(0,g.h),0)/S.cl.gom.length;case'couper':{if(ASS[opt.cut])return fini?1:H.st.reduce((a,s,i)=>a+(s.len<=tgt(i,opt.cut)+.012?1:0),0)/N;const t=S.cl.w.tl||.86,l=mean(s=>s.len),a=S.cl.l0??l;if(fini)return 1;if(opt.cut==='grow')return t-a<.03?1:clamp((l-a)/(t-a),0,1);const f=mean(s=>s.z[0]===1||s.len<=t+.015?1:0),b=S.cl.c0??0;return b>.97?1:clamp((f-b)/(1-b),0,1)}case'couleur':return partC(opt.col,opt.ct)[0];case'forme':return opt.form==='wavy'?mean(s=>!s.rol&&abs(s.curl-.42)<.07?1:0):opt.form==='lisser'?1-mean(s=>s.curl>.12?1:0):mean(s=>s.rol)}return 0}
function bar(){const b=document.querySelector('#bar i');if(!b)return;prog=frac();b.style.width=prog*100+'%'}
function autoPas(dt){const k=toolK(),w=S.cl.w;
  if(FACE.includes(k)||k==='ongles'){pose3(k,k==='ongles'?[0,1,2,3,4].find(i=>S.cl.ong.a[i]<1):opt.zone,dt*1.4);bar();if(prog>=.999){auto=0;complete()}return}
  if(k==='massage'){mass+=dt*28;bar();if(mass>=80){auto=0;complete()}return}
  if(k==='couleur'){let r=0;H.st.forEach((s,i)=>{const e=s.c.findIndex((c,e)=>c!==opt.col&&zoneC(i,e,opt.ct));if(e<0)return;r++;if(R()<dt*5){pose(i,e);dirty(i)}});bar();if(r<N*.04){auto=0;everywhere();complete()}return}
  if(k==='bigoudis'){const l=ROL.map((_,r)=>r).filter(r=>H.st.some((s,j)=>K[j].ro===r&&!s.rol&&!(H.frange&&K[j].fr)));if((nxt-=dt)<0&&l.length){nxt=.07;roule(l[0]);bar()}if(!l.length){auto=0;complete()}return}
  if(k==='gomme'){for(const g of S.cl.gom)g.h-=dt*.5;bar();if(S.cl.gom.every(g=>g.h<=0)){auto=0;complete()}return}
  if(k==='wavy'){let r=0;H.st.forEach((s,i)=>{if(s.rol||abs(s.curl-.42)>.02){r=1;apply(i,9,dt*.8)}});bar();if(!r){auto=0;complete()}return}
  if(k==='lisser'){let r=0;H.st.forEach((s,i)=>{if(s.curl>0||s.rol){r=1;apply(i,9,dt*.8)}});bar();if(!r){auto=0;complete()}return}
  if(k==='couper'||k==='frange'){auto=0;everywhere();complete();return}
  auto+=dt/3;H.st.forEach((s,i)=>{let ch=0;for(let e=0;e<8;e++){const t=clamp(auto*1.9-e/8-K[i].r*.15,0,1);if(t>s.z[e]){s.z[e]=t;ch=1}}if(ch){if(k==='demeler'&&s.kn&&s.z[5]>.8){s.kn=0;touch(i)}else if(k==='brushing')souffle(i);else dirty(i)}});bar();if(auto>=1){auto=0;complete()}}
function flash(t){const f=document.createElement('div');f.id='flash';f.textContent=t;$('mil').append(f);setTimeout(()=>f.remove(),1100)}
function complete(){const k=STEPS[step][0];if(k==='decolorer'){if(!tpose){everywhere(1);fini=1;auto=0;tpose=1;flash('Laisse poser…');snd('ok');majDK();stepUI()}return}everywhere(1);fini=1;if(k==='patine')S.cl.patOK=opt.pat===patVoulue(S.cl)?1:0;if(DIT[k]&&(!checks(S.cl).some(x=>x[3]===k)||respecte(k)))parle(pick(oui(k)),'joie');else if(DIT[k]){averti=1;parle(pick(nonDit(k,S.cl.w)),'doute',4)}else{flash(pick(['Parfait !','Super !','Bravo !','Génial !']));snd('ok')}if(averti&&$('nx'))$('nx').textContent='Tant pis, suivant';else $('nx')?.classList.add('puls');if(care(k)&&!S.cl['f_'+k]){S.cl['f_'+k]=1;S.cl.soin++}if(k==='rincer2'||k==='brushing'){S.cl.brille=1;uG=1}
  for(let i=0;i<24;i++)part({x:R()*3-1.5,y:body.position.y+R()*2-1,z:R()*2,vx:R()*6-3,vy:3+R()*5,vz:R()*3,c:LIN(pick(['#c8a566','#efe7da','#8a632b','#1f1c19'])),sx:.13,sy:.13,sz:.02,t:1.4});bar();save()}
function souffle(i){const s=H.st[i],m=s.z.reduce((x,y)=>x+y,0)/8;s.cu0??=s.curl;s.curl=s.cu0+(.2-s.cu0)*m;touch(i)}
/* une dose = un petit passage ; il en faut plusieurs au même endroit */
function apply(i,j,q){const s=H.st[i],k=toolK();
  if(ZK.includes(k)){const c=j/(SN-1)*7,a=round(c);let ch=0;for(const e of[a-1,a,a+1])if(e>=0&&e<8&&s.z[e]<1&&(k!=='decolorer'&&k!=='patine'||zoneC(i,e,S.cl.w.dz))){s.z[e]=min(1,s.z[e]+q*(e===a?1:.3));ch=1}if(!ch)return 0;
    if(k==='demeler'){const m=s.z.reduce((x,y)=>x+y,0)/8;if(s.kn){s.kn=m>.8?0:1;if(R()<.02)ouch=.35;touch(i)}}else if(k==='brushing')souffle(i);else dirty(i);return 1}
  if(k==='lisser'){if(s.rol){s.rol=0;setFx()}if(s.curl>0){s.curl=max(0,s.curl-q*.32);if(s.curl<.05)s.curl=0;touch(i);return 1}return 0}
  if(k==='wavy'){if(s.rol){s.rol=0;setFx()}const d=.42-s.curl;if(abs(d)>.015){s.curl+=clamp(d,-q*.32,q*.32);touch(i);return 1}return 0}
  if(k==='bigoudis'&&!s.rol){const r=K[i].ro;if((RD[r]=(RD[r]||0)+q*.28)<1)return 1;RD[r]=0;roule(r);return 1}
  return 0}
/* réactions de la cliente */
const DIT={
patine:{non:w=>['Il reste de drôles de reflets…','Ce n’est pas la bonne patine, si ?'],oui:['Plus aucun reflet, c’est magnifique !','Quelle belle base !']},
decolorer:{non:w=>S.cl.deco?S.cl.deco<ton(w.dc)?['C’est encore trop foncé, ma couleur ne va pas prendre !']:['C’est trop clair, mes cheveux sont tout secs !']:['Elle n’est pas encore posée, ma décoloration !'],oui:['La base est parfaite, on peut colorer !','Oh, ça éclaircit super bien !']},
couper:{trop:['Aïe, c’est trop court !','Mes cheveux ! Pas si court !'],non:w=>w.pt?['Et mes pointes ? Elles sont encore abîmées !']:[w.lg==='degrade'?'Je voulais un dégradé, plus court sur les côtés !':w.lg==='courth'?'Je voulais une coupe courte partout !':w.lg==='plong'?'Je voulais un carré plongeant : court derrière, long devant !':`Euh… je les voulais ${LG[w.lg].toLowerCase()}.`],oui:['Pile la bonne longueur !','J’adore cette longueur !']},
couleur:{non:w=>w.ct==='racines'?partC(w.col,'racines')[1]<.7?[`Hé ! Garde mon ${lab(COL,w.col)[0].toLowerCase()} sur les longueurs !`]:partC(w.col,'racines')[0]>.05?['On voit encore un peu mes racines…']:[`Mes racines, je les voulais en ${lab(COL,w.col)[0].toLowerCase()}, comme le reste !`]:w.ct!=='tout'&&partC(w.col,w.ct)[1]>=.22?[w.ct==='meches'?'J’avais dit juste des mèches, pas toute la tête !':'Un balayage, c’est seulement vers les pointes !']:w.ct!=='tout'&&partC(w.col,w.ct)[0]>.3?['On ne les voit pas assez, encore un peu !']:[`Mais… j’avais demandé ${lab(COL,w.col)[0].toLowerCase()} !`,`Ce n’est pas vraiment ${lab(COL,w.col)[0].toLowerCase()}, ça…`],oui:['Waouh, cette couleur !','La couleur est parfaite !']},
forme:{non:w=>[`Hmm, je les voulais plutôt ${TX[w.tx].toLowerCase()}.`],oui:['Oh, c’est tout doux !','Exactement ce que je voulais !']},
coiffer:{non:w=>[`Hmm… je pensais plutôt à : ${lab(STY,w.sty)[1].toLowerCase()}.`,`Ce n’est pas ce que j’ai demandé…`],oui:['Oui, celle-là !','Trop belle, cette coiffure !']},
maquillage:{non:w=>[`Je voulais les lèvres ${acr(MKZ.lev[1],w.mk.lev,FP)} et les paupières ${acr(MKZ.fard[1],w.mk.fard,FP)} !`],oui:['Je suis canon !','Oh, quel regard !']},
ongles:{non:w=>[`Je voulais des ongles ${nOng(w.ong)} !`],oui:['Ils sont parfaits !','Je vais les montrer à tout le monde !']},
frange:{non:w=>['Ma frange part encore dans tous les sens !'],oui:['Ouf, elle est toute droite !','Plus jamais je ne la coupe moi-même.']},
barbe:{non:w=>[`J’avais demandé : ${BAR[w.bar].toLowerCase()}.`],oui:['Nickel, au millimètre !','Ça, c’est du travail de pro !']},
tenue:{non:w=>[`Je pensais plutôt à : ${nTen(w)}.`],oui:['Cette tenue est faite pour moi !','Je ne la quitte plus !']},
rubans:{non:w=>[`J’aurais préféré : ${ornN(w).toLowerCase()}.`],oui:['Oh, c’est trop mignon !','C’est la touche parfaite !']}};
const nonDit=(k,w)=>(w.ph&&['couleur','coiffer','rubans'].includes(k))?['Regarde mieux ma photo…','Ce n’est pas comme sur la photo !']:w.mem&&k==='coiffer'?[`Non, la dernière fois c’était autre chose… Ça commence par « ${lab(STY,w.sty)[1][0]} ».`]:w.mem&&k==='rubans'?[`Pas tout à fait… Indice : « ${lab(ORN,w.orn)[1][0]} », en ${lab(RUB,w.rub)[0].toLowerCase()}.`]:w.set?(w.dev?{couleur:['Hmm… cette couleur ne m’y fait pas penser.','Ce n’est pas l’image que j’avais en tête…'],coiffer:['Pas vraiment l’ambiance que j’imaginais…'],rubans:['Cette couleur ne va pas avec l’idée…']}:{couleur:['Ça ne fait pas très « fête », cette couleur…'],coiffer:['Pour l’occasion, je voyais autre chose.'],rubans:['Ça ne va pas avec le thème !']})[k]||['Hmm…']:DIT[k].non(w);
let hum='',humT=0,secoue=0,saut=0,averti=0,bulT=0;
function parle(t,e,d=3.2){hum=e;humT=d;if(['triste','fache','doute'].includes(e)){secoue=1.3;snd('non')}else if(e==='joie'){saut=.9;snd('oui')}let b=$('bulle');if(!b){b=document.createElement('div');b.id='bulle';b.setAttribute('role','status');$('mil').append(b)}b.textContent=t;b.className=(e==='joie'?'ok':'')+(view==='fin'?' haut':'');b.hidden=false;b.style.animation='none';b.offsetWidth;b.style.animation='';bulT=d}
function respecte(k){const w=S.cl.w,c=checks(S.cl);if(libre(S.cl))return true;if(k==='forme'&&w.tx)return txOk(w.tx);return c.filter(x=>x[3]===k).every(x=>x[1])}
const RD={};function roule(r){for(let j=0;j<N;j++)if(K[j].ro===r&&!(H.frange&&K[j].fr)){H.st[j].rol=1;touch(j)}setFx();snd('tap')}
function everywhere(fin){const k=toolK(),w=S.cl.w;if(FACE.includes(k)||k==='ongles'){if(k==='barbe'&&S.cl.bb){S.cl.barbe=S.cl.bb.k;S.cl.bb=null;face(S.cl,expr)}return}if(k==='couleur'){H.st.forEach((s,i)=>{for(let e=0;e<8;e++)if(zoneC(i,e,opt.ct))pose(i,e);dirty(i)});if(opt.ct==='tout')crane(opt.col)}
  else if(k==='couper'){if(fin)return;const t=w.tl||.5;H.st.forEach((s,i)=>s.len=ASS[opt.cut]?tgt(i,opt.cut):clamp(t+(K[i].r-.5)*.03,.02,1));refresh(1)}else if(k==='frange')H.st.forEach((s,i)=>{if(K[i].fr&&s.fl){s.fl=.6;touch(i)}});else if(k==='massage')mass=99;else if(k==='gomme')S.cl.gom.forEach(g=>g.h=0);else if(k==='wavy'){H.st.forEach((s,i)=>{s.curl=.42;s.rol=0;touch(i)});setFx()}else if(ZK.includes(k)){H.st.forEach((s,i)=>{s.z.fill(1);if(k==='demeler'){s.kn=0;touch(i)}else if(k==='brushing')souffle(i);else dirty(i)})}else if(k==='lisser'){H.st.forEach((s,i)=>{s.curl=0;s.rol=0;touch(i)});setFx()}else if(k==='bigoudis')ROL.forEach((_,r)=>roule(r))}
/* repérage des mèches sous le doigt */
const mvp=new THREE.Matrix4(),hits=[];let near=0;
function pickHair(x,y,rad){hits.length=0;near=0;mvp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse).multiply(hair.matrixWorld);const e=mvp.elements,W=innerWidth/2,Hh=innerHeight/2,r2=rad*rad;let bd=1e9;
  for(let i=0;i<N;i++)for(let j=0;j<SN;j++){const o=(i*SN+j)*3,a=P[o],b=P[o+1],c=P[o+2],w=e[3]*a+e[7]*b+e[11]*c+e[15],sx=((e[0]*a+e[4]*b+e[8]*c+e[12])/w+1)*W-x,sy=(1-(e[1]*a+e[5]*b+e[9]*c+e[13])/w)*Hh-y;if(sx*sx+sy*sy<r2){hits.push(i,j);if(w<bd)bd=w}}near=bd<1e9?bd:0;return hits.length}
const fwd=new THREE.Vector3(),tool3=V3(0,0,0);
function place(x,y){const h=body.getWorldPosition(V3(0,0,0)),d=near?near:cam.position.distanceTo(h)-1.2;const v=V3(x/innerWidth*2-1,1-y/innerHeight*2,.5).unproject(cam).sub(cam.position).normalize();cam.getWorldDirection(fwd);tool3.copy(cam.position).addScaledVector(v,(d-.45)/v.dot(fwd));TO.position.copy(tool3);TO.quaternion.copy(cam.quaternion);TO.visible=true}
/* visage et ongles : on frotte la zone choisie */
const ZF={lev:[[0,-.565,.95],[.12,-.56,.9],[-.12,-.56,.9]],fard:[[.335,.08,.86],[-.335,.08,.86]],joue:[[.47,-.33,.80],[-.47,-.33,.80]],barbe:[[0,-.86,.78],[.36,-.66,.70],[-.36,-.66,.70],[.6,-.3,.55],[-.6,-.3,.55],[0,-.46,.95]]};let faT=0;
function pose3(k,z,q){const p=S.cl;if(k==='maquillage'){const m=p.mk,o=opt.mk[z];if(!m[z]||m[z].c!==o)m[z]={c:o,a:0};if(m[z].a>=1)return 0;m[z].a=min(1,m[z].a+q*.9);const plein=m[z].a>=1;if(plein||clk-faT>.12){faT=clk;face(p,expr)}if(plein){snd('bon');const s2=Object.keys(MKZ).find(x=>!(m[x]&&m[x].a>=1));if(s2){opt.zone=s2;stepUI()}}return 1}
  if(k==='barbe'){if(!p.bb||p.bb.k!==opt.bar)p.bb={k:opt.bar,a:0};if(p.bb.a>=1)return 0;p.bb.a=min(1,p.bb.a+q*.17);if(p.bb.a>=1||clk-faT>.16){faT=clk;face(p,expr)}return 1}
  if(z===undefined)return 0;const o=p.ong;if(o.c!==opt.onc||o.m!==opt.onm){o.c=opt.onc;o.m=opt.onm;o.a=[0,0,0,0,0]}if(o.a[z]>=1)return 0;o.a[z]=min(1,o.a[z]+q*1.1);if(o.a[z]>=1)snd('bon');vernis(p);return 1}
function frotte3(k,x,y,q){const px=(v,m)=>{const w=V3(...v).applyMatrix4(m).project(cam);return Math.hypot((w.x+1)/2*innerWidth-x,(1-w.y)/2*innerHeight-y)};let ch=0;
  if(k==='ongles'){near=cam.position.distanceTo(V3(0,.2,-.8))-.2;place(x,y);let b=-1,d=52;ON.forEach((o,i)=>{const e=px(o,ongS.matrixWorld);if(e<d){d=e;b=i}});if(b>=0)ch=pose3(k,b,q)}
  else{near=cam.position.distanceTo(body.localToWorld(V3(0,-.3,1)));place(x,y);const z=k==='barbe'?'barbe':opt.zone;if(ZF[z].some(v=>px(v,body.matrixWorld)<54))ch=pose3(k,opt.zone,q);
    if(k==='barbe'&&ch&&R()<.3)part({x:tool3.x,y:tool3.y-.1,z:tool3.z,vx:R()-.5,vy:-1,vz:.6,c:LIN(S.cl.base),sx:.02,sy:.09,sz:.02,t:.8})}
  return ch}
function rub(x,y,q=.055){const k=toolK(),s=STEPS[step][0];if(CHOIX.includes(s))return 0;if(k==='couleur'&&prendPas()){if(humT<=0)parle('Ça ne prend pas… Il faut décolorer d’abord !','doute');return 0}const nv=outN(k);q*=1+nv*.38;if(FACE.includes(k)||k==='ongles')return frotte3(k,x,y,q);const n=pickHair(x,y,(k==='couper'?1:1+nv*.16)*(k==='couper'?(opt.cut!=='grow'?11:34):k==='couleur'?20:k==='bigoudis'?16:25));place(x,y);let ch=0;
  if(k==='massage'){if(massA&&n){const d=Math.hypot(x-massA[0],y-massA[1]);mass+=min(d,30)/60*(1+nv*.38);if(R()<d*.006)part({x:tool3.x+R()*1.6-.8,y:tool3.y+.4,z:tool3.z,vx:R()-.5,vy:1.6,vz:-1.5,g:0,c:LIN('#ff4f7f'),sx:.13,sy:.13,sz:.13,t:1.1});ch=1}massA=[x,y];return ch}
  if(k==='gomme'){for(const g of S.cl.gom){if(g.h<=0)continue;const w=(g.i*SN+g.j)*3,v=V3(P[w],P[w+1],P[w+2]).applyMatrix4(hair.matrixWorld).project(cam);if(Math.hypot((v.x+1)/2*innerWidth-x,(1-v.y)/2*innerHeight-y)<34){g.h-=q*.42;ch=1;if(R()<.25)part({x:tool3.x,y:tool3.y,z:tool3.z,vx:R()*2-1,vy:R()*2,vz:R()*2,c:LIN(R()<.5?'#ff6fa8':'#d9f3ff'),sx:.07,sy:.07,sz:.07,t:.7});if(g.h<=0){snd('bon');ouch=.4}}}return ch}
  let last=-1;for(let u=0;u<n;u+=2){const i=hits[u],j=hits[u+1],st=H.st[i];
    if(k==='couleur'){const c=min(7,round(j/(SN-1)*7));for(const e of[c-1,c,c+1])if(e>=0&&e<8&&st.c[e]!==opt.col&&zoneC(i,e,opt.ct)&&R()<q*(opt.ct==='tout'?.6:.4)){pose(i,e);dirty(i);ch=1}continue}
    if(i===last)continue;last=i;
    if(k==='frange'){if(K[i].fr&&st.fl>.601&&R()<q*4){st.fl=.6;touch(i);ch=2;const o=(i*SN+SN-4)*3,v=V3(P[o],P[o+1],P[o+2]).applyMatrix4(hair.matrixWorld);if(R()<.6)part({x:v.x,y:v.y,z:v.z+.1,vx:R()*2-1,vy:-1,vz:R()*2,w:R()*4-2,r:R()*.4,c:lin(st.c[7]),sx:.05,sy:.3,sz:.02,t:1.4})}continue}
    if(k==='couper'){const kk=K[i];if(opt.cut==='grow'){if(st.len<1){st.len=min(1,st.len+.12*q);touch(i);ch=1}continue}
      if(ASS[opt.cut]){const t=tgt(i,opt.cut);if(st.len>t+.008&&R()<q*7){st.len=t;st.z[0]=1;touch(i,1);ch=2;const o=(i*SN+j)*3,v=V3(P[o],P[o+1],P[o+2]).applyMatrix4(hair.matrixWorld);if(R()<.4)part({x:v.x,y:v.y,z:v.z+.1,vx:R()*2-1,vy:-1,vz:R()*2,w:R()*4-2,r:R()*.4,c:lin(st.c[7]),sx:.11,sy:.6,sz:.03,t:1.5})}continue}
      const L=total(kk,st),nl=(L*j/(SN-1)-base(kk))/LMAX;if(j<4||!S.cl.ate&&R()>q*7)continue;if(nl>=st.len-.015){st.z[0]=1;continue}st.z[0]=1;const o=(i*SN+j)*3,v=V3(P[o],P[o+1]-.3,P[o+2]).applyMatrix4(hair.matrixWorld),h=min(1.6,(st.len-nl)*LMAX);for(let z=0;z<h&&z<1.4;z+=.7)part({x:v.x,y:v.y-z,z:v.z+.1,vx:R()*2-1,vy:-R()*2,vz:R()*2,w:R()*4-2,r:R()*.4,c:lin(st.c[7]),sx:.11,sy:.6,sz:.03,t:1.5});st.len=max(.02,nl);touch(i,1);ch=2;continue}
    if(apply(i,j,q))ch=1}
  if(k.startsWith('rincer')||k==='secher'||k==='brushing')for(let z=0;z<2;z++){const w=k!=='secher';part({x:tool3.x+R()*.5-.25,y:tool3.y+R()*.3-(w?.3:0),z:tool3.z,vx:R()*2-1,vy:w?-6:R()*2-1,vz:w?R()-.5:-5,g:w?-9:0,c:LIN(w?'#8fd8ff':'#ffffff'),sx:w?.05:.03,sy:w?.16:.03,sz:w?.05:.2,t:.45})}
  return ch}
const round=Math.round;
const cv=$('c');let tapT=0,rot=0;
cv.addEventListener('pointerdown',e=>{try{cv.setPointerCapture(e.pointerId)}catch(_){}ptr=[e.clientX,e.clientY];if(grab(...ptr)){ptr=null;return}
  const k=view==='etape'&&STEPS[step][0];rot=view!=='etape'||CHOIX.includes(k)||(!k?.startsWith('x')&&!['bac','bacm','vis','ong'].includes(STEPS[step][3])&&!pickHair(...ptr,55));massA=null;if(!rot){demo=0;$('main').hidden=true;stroke(ptr[0],ptr[1])}});
cv.addEventListener('pointermove',e=>{if(!ptr)return;const x=e.clientX,y=e.clientY;grab(x,y);if(rot){yawT+=(x-ptr[0])*.011;ptr=[x,y]}else if(view==='etape')stroke(x,y)});
function stroke(x,y){const a=ptr,n=max(1,Math.ceil(Math.hypot(x-a[0],y-a[1])/(toolK()==='couper'?9:22)));let c=0;const q=toolK()==='couper'&&opt.cut!=='grow'?.02:.155*max(3,Math.hypot(x-a[0],y-a[1])/n)/22;for(let i=1;i<=n;i++)c=max(c,rub(a[0]+(x-a[0])*i/n,a[1]+(y-a[1])*i/n,q));ptr=[x,y];const t=performance.now();if((c||['secher','brushing','rincer','rincer2'].includes(toolK()))&&t-lastT>85){lastT=t;snd(toolK())}if(c){bar();if(!fini&&toolK()!=='couper'&&prog>=(toolK()==='couleur'?.82:toolK()==='massage'||FACE.includes(toolK())||toolK()==='ongles'?.999:.85))complete()}}
const up=()=>{if(!ptr)return;ptr=null;TO.visible=false;massA=null;if(view==='etape'&&!rot){if(S.cl.ate){avgLen=mean(s=>s.len);save()}else if(toolK()==='couper'){avgLen=mean(s=>s.len);if(!fini&&prog>=.86&&(okLen(S.cl)||S.cl.h||libre(S.cl)))complete();else if(!libre(S.cl)&&!ASS[S.cl.w.lg]&&avgLen<S.cl.w.tl-(S.cl.w.pt?.12:.17)&&avgLen<S.cl.l0-.03&&!averti){averti=1;S.cl.rate=(S.cl.rate||0)+1;parle(pick(DIT.couper.trop),'triste',4)}}else if(toolK()==='couleur')crane(H.st[30].c[0]);save()}};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
function grab(x,y){for(const b of bon){const v=b.g.position.clone().project(cam),sx=(v.x+1)*innerWidth/2,sy=(1-v.y)*innerHeight/2;if(!b.pris&&Math.hypot(sx-x,sy-y)<44){b.pris=1;S.or+=b.val;fait('bonus');snd('bon');const r=$('mil').getBoundingClientRect(),p=document.createElement('div');p.className='plus';p.textContent='+'+b.val;p.style.left=sx-r.left-16+'px';p.style.top=sy-r.top-20+'px';$('mil').append(p);setTimeout(()=>p.remove(),900);topUI();save();return 1}}}
/* actions */
document.body.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,p=S.cl,a=S.av;snd('tap');
  if(b.id==='moi')return show('setup');if(b.id==='son'){if(S.son&&S.mus)S.mus=0;else if(S.son)S.son=0;else S.son=S.mus=1;topUI();return save()}if(d.duo)return duo(+d.duo);if(d.ref)return dial(tete2(p.am?'La coiffure '+(/^[AEIOUYÉÈÊÎÏÔ]/.test(p.am)?'d’':'de ')+p.am:'Sa photo',0)+`<img src="${p.pho}" alt="Coiffure à refaire" style="width:100%;max-width:300px;margin:0 auto;display:block;border-radius:16px">${ferm}`);if(b.id==='or'||d.go==='boutique')return shop();
  if(d.go==='ouvrir'){S.nom=$('nom').value.trim()||"Millionn'Hair";S.open=1;portrait();save();return show('accueil')}
  if(d.go==='start'){if(step<0){p.avant=shot(150,190,'hall',vueP(p));if(libre(p))p.lib=etat(p);const r=mienne();if(r)r.f=1;p.depan=utilise(p);p.ql=qualite(p);p.decale=r&&abs(r.c-r.v)>1;S.file=[];S.sel=0;topUI()}step=max(0,step);save();return show('etape')}
  if(d.go==='next'){const k=STEPS[step][0];auto=0;if(k==='decolorer'&&tpose===1)return rince();
    if(DIT[k]){const ok=respecte(k),D=DIT[k];if(!ok&&!averti){averti=1;const court=k==='couper'&&mean(s=>s.len)<p.l0-.05&&mean(s=>s.len)<p.w.tl-.11;p.rate=(p.rate||0)+1;parle(pick(court?D.trop:nonDit(k,p.w)),court?'triste':'doute',5);b.textContent='Tant pis, suivant';b.classList.remove('puls');return}}
    if(k==='decolorer'&&tpose===2)peintZone(p,coulDeco(p));if(k==='patine'&&prog>.4)peintZone(p,coulPat(p));tpose=0;
    for(const q of p.st){const m=q.z.reduce((a,b)=>a+b,0)/8;if(k==='demeler')q.kn=0;if(k==='mousse')q.foam=max(.35,m);if(k==='rincer')q.foam=0;if(k==='masque'){q.ma=m;if(m<.03)q.msk=''}if(k==='rincer2'){q.msk='';q.ma=0}if(k==='secher'||k==='brushing')q.wet=0;q.z.fill(0)}H.pr='';
    if(++step>=STEPS.length){show('fin')}else show('etape');return save()}
  if(d.go==='defis')return defUI();if(d.go==='carnet')return carUI();if(d.go==='sauve')return sauUI();if(d.go==='tuto'){S.tuto=0;S.nom=$('nom').value.trim()||"Millionn'Hair";S.open=1;save();show('accueil');return tuto(0)}
  if(d.tut)return d.tut==='x'?tuto(99):tuto(+d.tut);if(d.tab)return shop(d.tab);if(d.eq!==undefined&&d.cat){S.deco[d.cat]=d.eq;theme();snd('ok');save();return shop('Déco')}if(d.sv)return sauve(d.sv,b);if(d.part)return partage(+d.part,b);
  if(d.up){const n=S.out[d.up]||0,c=OPRIX[n];if(n<3&&S.or>=c){paie(c);S.out[d.up]=n+1;snd('ok');save();topUI();shop('Outils')}return}
  if(d.go==='suite'){S.cl=null;step=-1;return suiteJour()}
  if(d.go==='fermer'){$('dlg').hidden=true;if(['accueil','bureau','visite','ville'].includes(view))show(view);else if(view==='etape')stepUI();return}
  if(d.buy){const s=SHOP.find(x=>x[0]===d.buy);if(S.or>=s[2]&&!S.own.includes(s[0])){paie(s[2]);S.own.push(s[0]);if(s[5])S.deco[s[5]]=s[0].slice(2);theme();snd('ok');save();topUI();shop(s[4])}return}
  if(view==='setup'){if(d.mode){try{localStorage.setItem('millionnhair-mode',d.mode)}catch(e){}}if(d.logo)S.logo=d.logo;if(d.mix){S.mix=d.mix;if(S.cl&&S.mix!=='m'&&!!S.cl.h!==(S.mix==='h')){S.cl=null;step=-1}if(S.m.init&&S.m.cr<0)genRdv()}if(d.th)S.th=THEMES.findIndex(t=>t[1]===d.th);if(d.skin)a.skin=d.skin;if(d.acol)a.col=d.acol;if(d.asty)a.sty=d.asty;if(d.afr)a.frange=a.frange?0:1;if(d.rob&&b.closest('#panneau'))a.rob=d.rob;if(d.ten)a.ten=+d.ten;S.nom=$('nom').value;const y=$('panneau').scrollTop,rs=[...document.querySelectorAll('#panneau .row')].map(r=>r.scrollLeft);theme();load(avatar(),'hall');setupUI();$('panneau').scrollTop=y;document.querySelectorAll('#panneau .row').forEach((r,i)=>r.scrollLeft=rs[i]);return save()}
  if(view!=='etape')return;
  if(p&&p.ate&&(d.abase||d.avue||d.aliss))return atelierAct(d,p);if(d.all&&STEPS[step][0]==='decolorer'&&tpose)return;if(d.pat){opt.pat=d.pat;fini=0;averti=0;auto=0;p.patOK=0;p.st.forEach((q,i)=>{q.z.fill(0);dirty(i)});majDK()}if(d.decol)return ajouteDeco();if(d.fd){opt.fd=+d.fd;fini=0;averti=0;auto=0;p.deco=0;tpose=0;p.pique=0;tonP=ton(actuel(p,p.w.dz));p.st.forEach((q,i)=>{q.z.fill(0);dirty(i)});majDK()}
  if(d.all&&STEPS[step][0]==='couleur'&&prendPas())return parle('Sur des cheveux aussi foncés, ça ne prendra pas !','doute');
  if(d.all){demo=0;$('main').hidden=true;auto=.001;return}
  if(d.col){opt.col=d.col;fini=0;averti=0}if(d.ct){opt.ct=d.ct;fini=0;averti=0}if(d.zero){auto=0;fini=0;averti=0;const o=JSON.parse(p.dep);H.st.forEach((q,i)=>{q.c=o[i].c;q.bal=o[i].bal;q.cb=o[i].cb;dirty(i)});crane(o[30].c[0])}if(d.msk){opt.msk=d.msk;p.st.forEach((q,i)=>{q.msk=d.msk;dirty(i)})}if(d.lon){auto=0;longueur(p,d.lon)}if(d.cut){opt.cut=d.cut;fini=0;averti=0}if(d.form){opt.form=d.form;fini=0}
  if(d.sty||d.fr){if(d.sty){p.sty=d.sty;p.vu=1}else p.frange=p.frange?0:1;H.sty=p.sty;H.frange=p.frange;acc.clear();refresh(1);accUI(p);sparkle();if(d.sty){const ok=respecte('coiffer');averti=ok?0:1;ok?parle(pick(oui('coiffer')),'joie'):parle(pick(nonDit('coiffer',p.w)),'doute')}}
  if(d.zone){opt.zone=d.zone}if(d.mkc){opt.mk[opt.zone]=d.mkc;fini=0;averti=0}if(d.bar){opt.bar=d.bar;fini=0;averti=0}if(d.onc||d.onm){if(d.onc)opt.onc=d.onc;if(d.onm)opt.onm=d.onm;fini=0;averti=0}
  if(d.ten||d.rob){if(d.ten)p.ten=+d.ten;if(d.rob)p.rob=d.rob;p.mot=0;robe(p);shoeM.color.copy(LIN(p.rob));sparkle();saut=.5;if(libre(p))parle(pick(LIB),'joie');if(p.w.rob){const ok=respecte('tenue');averti=ok?0:1;if(ok)parle(pick(oui('tenue')),'joie');else if(p.ten===p.w.ten||p.rob===p.w.rob)parle(p.ten===p.w.ten?'Oui, cette tenue ! Mais une autre couleur.':'Jolie couleur ! Mais une autre tenue.','')}}
  if(d.orn){p.orn=p.orn===d.orn?null:d.orn;p.rub=p.rub||RUB[0][1]}if(d.rub){p.rub=d.rub;p.orn=p.orn||'noeud'}if(d.orn||d.rub){accUI(p);sparkle();yawT=p.orn==='bandeau'?PI*.72:PI;if(p.orn){const ok=respecte('rubans');if(ok)averti=0;if(ok)parle(pick(oui('rubans')),'joie');else if(d.rub||p.orn!==p.w.orn){averti=1;parle(pick(nonDit('rubans',p.w)),'doute')}}}
  stepUI();save()});
function sparkle(){for(let i=0;i<16;i++)part({x:R()*2.4-1.2,y:body.position.y+R()*2-1,z:R()*2+.5,vx:R()*3-1.5,vy:R()*3,vz:R()*2,g:-2,c:LIN(pick(['#fff3b0','#ffffff','#ffc52e'])),sx:.07,sy:.07,sz:.07,t:.9})}
const paie=c=>{S.or-=c;if(S.m.cpt)S.m.cpt.inv+=c;fait('depense',c)};
const tete2=(t,or=1)=>`<div style="display:flex;align-items:center;gap:10px"><h1 style="flex:1">${t}</h1>${or?`<span class="t" style="display:flex;gap:6px;align-items:center"><span class="pc"></span>${eurC(S.or)}</span>`:''}</div>`,ferm='<button class="go" data-go="fermer" style="background:var(--ink)">Fermer</button>';
function dial(h){$('dlg').hidden=false;$('dlg').innerHTML=`<div>${h.includes('data-go="fermer"')?'<div class="fx"><button data-go="fermer" aria-label="Fermer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>':''}${h}</div>`}
const TABS=['Teintes','Style','Déco','Outils'];let tab='Teintes';
function shop(t=tab){const y=t===tab&&!$('dlg').hidden?$('dlg').scrollTop:0,xs=$('dlg').querySelector('.row')?.scrollLeft||0;tab=t;const bt=(a,c)=>`<button class="pill" ${a} ${S.or<c?'disabled style="opacity:.45"':''}>${c} €</button>`;let h='';
  if(t==='Outils')h='<p class="note">Un outil amélioré travaille plus vite et plus large.</p>'+OUTILS.map(([k,n,x])=>{const l=S.out[k]||0;return`<div class="art"><span>${n}<small>${x}</small><b class="nivo">${[0,1,2].map(i=>`<i class="${i<l?'on':''}"></i>`).join('')}</b></span>${l>=3?'<b>Au maximum</b>':bt(`data-up="${k}"`,OPRIX[l])}</div>`}).join('');
  else{const L=SHOP.filter(s=>s[4]===t);let c0='';h=L.map(s=>{const o=S.own.includes(s[0]),c=s[5],v=s[0].slice(2);let x='';if(c&&c!==c0){c0=c;x=`<div class="art"><i style="background:#0002"></i><span>${BASED[c]}</span>${S.deco[c]?`<button class="pill" data-cat="${c}" data-eq="">Utiliser</button>`:'<b>Utilisé</b>'}</div>`}
    return x+`<div class="art"><i style="background:${s[3]}"></i><span>${s[1]}</span>${o?c?S.deco[c]===v?'<b>Utilisé</b>':`<button class="pill" data-cat="${c}" data-eq="${v}">Utiliser</button>`:'<b>Acheté</b>':bt(`data-buy="${s[0]}"`,s[2])}</div>`}).join('')}
  dial(tete2('Boutique')+`<div class="row">${TABS.map(x=>pill('tab',x,x,x===t)).join('')}</div>${t==='Déco'?'<p class="note">Chaque élément de déco attire du monde et permet de monter un peu les prix.</p>':''}${h}${ferm}`);$('dlg').scrollTop=y;$('dlg').querySelector('.row').scrollLeft=xs}
/* défis du jour */
const jourD=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
function defis(){const j=jourD();if(!S.def||S.def.d!==j){const l=DEFIS.filter(x=>S.mix==='h'?['clientes','cinq','bonus','serie','fidele','coupe','garcon','depense'].includes(x[0]):S.mix==='f'?x[0]!=='garcon':1).map(x=>[R(),x]).sort((a,b)=>a[0]-b[0]).slice(0,3);S.def={d:j,l:l.map(([_,x])=>({k:x[0],n:x[2],v:0}))}}return S.def}
function fait(k,q=1){const x=defis().l.find(x=>x.k===k);if(!x||x.v>=x.n)return;x.v=k==='serie'?max(x.v,min(x.n,q)):min(x.n,x.v+q);if(x.v>=x.n){const d=DEFIS.find(y=>y[0]===k);S.or+=d[3];setTimeout(()=>{annonce(`Défi réussi : ${d[1].toLowerCase()} · +${d[3]} €`);topUI()},window.__test?0:900)}}
let anT=0;function annonce(t){let a=$('ann');if(!a){a=document.createElement('div');a.id='ann';a.setAttribute('role','status');document.body.append(a)}a.textContent=t;a.hidden=false;a.style.animation='none';a.offsetWidth;a.style.animation='';snd('ok');clearTimeout(anT);anT=setTimeout(()=>a.hidden=true,3600)}
function defUI(){dial(tete2('Défis du jour')+defis().l.map(x=>{const d=DEFIS.find(y=>y[0]===x.k),ok=x.v>=x.n;return`<div class="art"><span>${d[1]}<b class="jau"><i style="width:${x.v/x.n*100}%"></i></b><small>${x.v} sur ${x.n}</small></span><b>${ok?'Gagné !':'+'+d[3]}</b></div>`}).join('')+'<p class="note">Trois nouveaux défis chaque jour.</p>'+ferm)}
/* carnet de collection */
const PAL=[[8,120],[18,250],[32,500],[48,900],[64,1500]];
const CARN=()=>[['Coiffures','sty',STY.map(x=>[x[0],x[1]])],['Couleurs','col',COL.map(x=>[x[1],x[0],x[1]])],['Rendez-vous','ty',Object.keys(RDVN).map(k=>[k,RDVN[k]])],['Accessoires','orn',ORN.map(x=>[x[0],x[1]])]];
const nCar=()=>CARN().reduce((a,[_,k,l])=>a+l.filter(x=>S.vu[k][x[0]]).length,0);
function note(k,v){if(!v||S.vu[k][v])return;S.vu[k][v]=1;const n=nCar(),g=PAL.find(p=>p[0]===n);if(g){S.or+=g[1];setTimeout(()=>{annonce(`Carnet : ${n} découvertes · +${g[1]} €`);topUI()},window.__test?0:3400)}}
function carUI(){const n=nCar(),T=CARN().reduce((a,x)=>a+x[2].length,0),g=PAL.find(p=>p[0]>n);dial(tete2('Mon carnet',0)+`<button class="pill" data-g="defis">Défis du jour : ${defis().l.filter(x=>x.v>=x.n).length} sur 3</button><div class="art"><span>${n} découvertes sur ${T}<b class="jau"><i style="width:${n/T*100}%"></i></b>${g?`<small>Prochaine récompense à ${g[0]} : ${g[1]} €</small>`:''}</span></div>`+CARN().map(([t,k,l])=>`<h2>${t}</h2><div class="car">${l.map(x=>{const o=S.vu[k][x[0]];return`<span class="${o?'on':''}">${x[2]?`<i style="background:${o?x[2]:'#0002'}"></i>`:''}${o?x[1]:'?'}</span>`}).join('')}</div>`).join('')+`<h2>Photos</h2><div id="album">${S.album.length?'':'Tes avant/après arriveront ici.'}</div>${ferm}`);
  S.album.forEach((u,q)=>{const b=document.createElement('button'),i=new Image;i.src=u.b||u;i.alt=u.n?'Coiffure de '+u.n:'Coiffure terminée';b.dataset.duo=q;b.append(i);$('album').append(b)})}
/* sauvegarde */
const ici=!!window.claude,code=ph=>btoa(unescape(encodeURIComponent(JSON.stringify({...S,cl:null,step:-1,face:ph?S.face:'',album:ph?S.album:[]}))));
function sauUI(m=''){dial(tete2('Sauvegarde',0)+`<p class="note">Garde une copie de ta partie : elle permet de tout retrouver sur un autre téléphone, ou si tu supprimes l’icône.</p>${m?`<div class="art"><span>${m}</span></div>`:''}${ici?'':'<button class="go" data-sv="f">Exporter un fichier</button>'}<button class="go" data-sv="c">Copier ma partie en texte</button><p class="note">Le texte contient tout sauf les photos. Colle-le dans tes notes.</p><h2>Reprendre une partie</h2><label class="note" for="svf">Choisir le fichier exporté</label><input type="file" id="svf"><label class="note" for="svt">Ou coller le texte copié</label><textarea id="svt" rows="3" autocomplete="off"></textarea><button class="go" data-sv="i">Reprendre cette partie</button>${ferm}`);$('svf').onchange=async e=>{const f=e.target.files[0];if(f)$('svt').value=(await f.text()).trim()}}
let svQ=null;async function sauve(k,b){
  if(k==='c'){const t=code(0);try{await navigator.clipboard.writeText(t);b.textContent='Copié !'}catch(e){$('svt').value=t;$('svt').select();b.textContent='Copie le texte ci-dessous'}return}
  if(k==='f')return donne(new File([code(1)],'millionnhair-partie.txt',{type:'text/plain'}),b);
  if(k==='i'){let q;try{q=JSON.parse(decodeURIComponent(escape(atob($('svt').value.trim()))));if(!q.av||q.jour===undefined||!q.m)throw 0}catch(e){return sauUI('Ce texte n’est pas une partie Millionn’Hair. Vérifie qu’il est complet.')}svQ=q;return dial(tete2('Remplacer ta partie ?',0)+`<div class="art"><span>Partie à reprendre : ${esc(q.nom||'Millionn’Hair')}, jour ${+q.jour}, ${+q.or} €.<small>Ta partie actuelle (jour ${S.jour}, ${S.or} €) sera effacée.</small></span></div><button class="go" data-sv="ok">Oui, remplacer</button>${ferm}`)}
  if(k==='ok'&&svQ){const a=S.album;S=neuveS();Object.assign(S,svQ);if(!S.album.length)S.album=a;S.cl=null;step=-1;svQ=null;S.file=(S.file||[]).filter(p=>p.src);S.open=1;migre();theme();portrait();save();$('dlg').hidden=true;show('accueil');annonce('Partie retrouvée !')}}
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
async function donne(f,b){try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});return}}catch(e){if(e.name==='AbortError')return}const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);if(b)b.textContent='Téléchargé !'}
/* photo avant / après à partager */
async function partage(i,b){const o=S.album[i],im=u=>new Promise(r=>{const m=new Image;m.onload=()=>r(m);m.onerror=()=>r(null);m.src=u}),A=o.a?await im(o.a):null,B=await im(o.b||o),c=document.createElement('canvas');c.width=1080;c.height=A?1000:1350;const x=c.getContext('2d'),t=THEMES[S.th];x.fillStyle=t[1];x.fillRect(0,0,1080,1350);const L=A?[[A,'Avant',50],[B,'Après',560]]:[[B,'',290]];
  x.textAlign='center';x.fillStyle='#fff';x.font='400 84px "Bodoni Moda",serif';x.fillText(S.nom||"Millionn'Hair",540,120,980);for(const[m,l,q]of L){x.fillStyle='#fff';x.beginPath();x.roundRect?x.roundRect(q,170,470,680,34):x.rect(q,170,470,680);x.fill();if(m)x.drawImage(m,q+18,188,434,550);x.fillStyle='#3b1230';x.font='400 58px "Bodoni Moda",serif';x.fillText(l||o.n||'',q+235,814)}
  x.fillStyle='#fff';x.font='800 38px Nunito,sans-serif';x.fillText(`${o.n?o.n+' · ':''}${'★'.repeat(o.s||0)}`,540,A?930:930);
  if(ici){const u=c.toDataURL('image/jpeg',.9);dial(tete2('Ta photo',0)+'<p class="note">Appuie longuement sur l’image pour l’enregistrer ou l’envoyer.</p><img id="phs" alt="Avant et après" style="width:100%;border-radius:12px">'+ferm);$('phs').src=u;return}
  c.toBlob(z=>donne(new File([z],'millionnhair-avant-apres.jpg',{type:'image/jpeg'}),b),'image/jpeg',.92)}
/* tuto */
const TUT=[['','Bienvenue, boss !','Tu démarres avec un fauteuil et 1 500 €. Ton but : devenir Millionn’Hair, avec 1 million d’euros.'],['.men','Ton bureau','Chaque matin, tu gères tout d’ici : agenda, équipe, stock, prix, publicité, salons et comptes (touche ton argent en haut pour les voir).'],['#cons','Ton objectif','Il te guide pas à pas, et chaque objectif réussi te rapporte de l’argent.'],['.go','La journée','Place tes rendez-vous, puis ouvre. Tu coiffes tes clientes, et ton équipe s’occupe des autres. Le soir, tu reçois ton bilan.']];
function tuto(i){let t=$('tut');if(!TUT[i]){t?.remove();S.tuto=1;return save()}if(!t){t=document.createElement('div');t.id='tut';document.body.append(t)}const[q,a,b]=TUT[i],r=q&&$('hud').querySelector(q)?.getBoundingClientRect(),h=r&&r.top>innerHeight/2;
  t.innerHTML=`${r?`<i style="left:${r.left-6}px;top:${r.top-6}px;width:${r.width+12}px;height:${r.height+12}px"></i>`:''}<div style="${r?h?`bottom:${innerHeight-r.top+18}px`:`top:${r.bottom+18}px`:'top:34%'}"><div class="t">${a}</div><p>${b}</p><span><button class="pill" data-tut="x">Passer</button><button class="go" data-tut="${i+1}">${i===TUT.length-1?'C’est parti !':'Suivant'}</button></span></div>`;t.className=r?'':'plein'}
const starS=on=>`<svg viewBox="0 0 24 24" fill="${on?'var(--acc)':'var(--line)'}" aria-hidden="true"><path d="M12 1.500l3.200 6.800 7.300 1-5.300 5.200 1.300 7.400L12 18.300l-6.500 3.600 1.300-7.400L1.500 9.300l7.300-1z"/></svg>`;
function finUI(){const p=S.cl;H.pr='';p.st.forEach(s=>{s.kn=s.foam=s.wet=s.rol=s.ma=0;s.msk=''});yawT=0;load(p,'hall');yaw=0;yawT=PI*2;setCam('plein');uG=p.brille?1:0;const r=checks(p,1),n=r.filter(x=>x[1]).length,st0=libre(p)?[1,3,4,5][min(3,n)]:max(1,round(n/r.length*5)),st=VIP[p.ty]&&st0>1&&st0<5?st0-1:st0;{const x=prixDe(p);gagne=round(x*[0,0,.6,1,1,1][st])+round(x*[0,0,0,0,.06,.16][st])}
  const ra=r.filter(x=>!x[1]).map(x=>x[0].toLowerCase()),n1=p.nom;finE=st===5?'joie':st===4?'':st===3?'doute':st===2?'triste':'fache';setE(finE);
  let L=st===5?pick([...({hbarbe:['Propre et net, parfait !'],pointes:['Parfait, juste ce qu’il fallait !'],soin:['Ils sont tout doux… quel bonheur !'],brushing:['Quel volume ! Merci !'],surprise:['Oh ! Je n’aurais jamais osé, j’adore !'],meches:['Ces mèches sont sublimes !'],balayage:['Ce dégradé, c’est un rêve !'],racines:['Ni vu ni connu, on ne voit plus rien !','Comme au premier jour, merci !'],degorge:['Elle est encore plus belle qu’avant !'],regret:['Ah, je me reconnais !'],comme:['Tu t’en es souvenue ! Je t’adore.'],gjour:['Je pleure de joie… Merci d’être là depuis le début !'],copine:[`On va être assorties, ${p.am} et moi !`],frange:['Sauvée ! Range-moi ces ciseaux, vite.'],photo:['On dirait vraiment la photo !'],gomme:['Plus une trace ! Tu m’as sauvé la vie.'],rate:['Ouf, on ne voit plus rien !'],indice:['Tu m’as comprise tout de suite !'],theme:['Je vais être la plus belle de la fête !'],mariee:['Je vais pleurer… de joie ! Merci !'],influ:['Déjà un million de vues, bravo !'],star:['Enfin quelqu’un de talentueux.']}[p.ty]||[...(p.fid&&p.fid.st<3?['Tu t’es bien rattrapée, je te pardonne !']:[]),'Je suis magnifique, merci ! Je reviens bientôt !','C’est encore mieux que dans mes rêves !'])]):st===4?`J’aime beaucoup ! Juste un détail : ${ra[0]}.`:st===3?`Mouais… il manque : ${ra.join(', ')}.`:st===2?`Je suis déçue… Et mes demandes : ${ra.slice(0,3).join(', ')} ?`:p.et.some(k=>['coiffer','couper','couleur','brushing','masque'].includes(k))?'Mais qu’est-ce que tu as fait à mes cheveux ?!':'Mais qu’est-ce que tu as fait ?!';
  if(libre(p))L=st===5?pick(['Oh ! Je n’aurais jamais osé, j’adore !','J’ai bien fait de te laisser faire !']):st===4?'J’aime beaucoup ! Tu aurais même pu oser plus.':st===3?'C’est joli… mais je m’attendais à plus de changement.':'Mais… tu n’as rien changé !';
  if(p.h)L=L.replace('déçue','déçu').replace('Je suis magnifique','Je suis au top').replace('comprise','compris');
  setTimeout(()=>{if(view==='fin')parle(L,finE||'joie',60)},window.__test?0:1500);
  let mont=0;if(!p.paye){p.paye=1;gagne=encaisse(prixDe(p),st,p.nom,'Toi');vend(st);S.nb++;p.cr=[0,-6,-2,2,5,8][st]*(VIP[p.ty]?2:1)+(p.ql>.4?1:p.ql<-.4?-1:0)-(p.decale?1:0);const n0=niv();S.rep=max(0,S.rep+p.cr);mont=niv()>n0?niv():0;
    const dom=(f,q)=>{const m={};let b='',c=0;p.st.forEach((s,i)=>{if(!!K[i].me===f){const v=(m[s.c[q]]=(m[s.c[q]]||0)+1);if(v>c){c=v;b=s.c[q]}}});return b},eig=[0,1,2,3,4,5,6,7];
    const old=S.fid[p.nom]||{};S.fid[p.nom]={der:!p.h&&st>=3&&p.et.includes('coiffer')&&p.sty!=='lache'?{sty:p.sty,orn:p.orn,rub:p.rub}:old.der,mar:old.mar||p.ty==='gjour'||p.ty==='mariee'?1:0,nom:p.nom,nb:S.nb,st,v:(p.fid?p.fid.v:1),id:{h:p.h||0,barbe:p.barbe,pan:p.pan,nom:p.nom,skin:p.skin,eye:p.eye,fard:p.fard,levres:p.levres,base:p.base,frange:p.frange},look:{len:mean(s=>s.len),curl:mean(s=>s.curl),a:eig.map(q=>dom(false,q)),b:eig.map(q=>dom(true,q)),bal:p.st.filter(s=>s.bal).length>N*.6?p.st.find(s=>s.bal).bal:''}};
    const fk=Object.values(S.fid).sort((a,b)=>a.nb-b.nb);while(fk.length>14)delete S.fid[fk.shift().nom];
    photo(p,st);fait('clientes');if(st===5)fait('cinq');const okk=k=>r.filter(x=>x[3]===k).length&&r.filter(x=>x[3]===k).every(x=>x[1]);if(okk('couleur')&&['balayage','meches'].includes(p.w.ct))fait(p.w.ct);if(okk('couper'))fait('coupe');if(p.et.includes('coiffer')){if(['tresse','tresses','africaine','couronne','box'].includes(p.sty))fait('tresse');if(['chignon','flou','buns'].includes(p.sty))fait('chignon')}if(okk('tenue'))fait('tenue');if(p.h)fait('garcon');if(p.fid)fait('fidele');S.serie=st>=4?S.serie+1:0;fait('serie',S.serie);
    note('ty',p.ty);if(p.et.includes('coiffer'))note('sty',p.sty);if(p.et.includes('rubans'))note('orn',p.orn);if(p.et.includes('couleur'))for(const c of COL)if(colFrac(c[1])>.12&&c[1]!==p.base)note('col',c[1]);
    p.eq=[];if(p.ty==='gjour'&&st===5){const t=40*min(6,p.fid?p.fid.v:1);S.or+=t;p.eq.push(`Pourboire de la mariée : +${t} € !`)}const o0=S.or,L=serviceEquipe();if(L.length)p.eq.push(L.length>1?`Ton équipe : ${L.length} coiffures, ${pour(S.or-o0)}`:L[0])}topUI();
  $('cons').innerHTML=`<div class="t">${st===5?'Sublime !':st===4?'Très joli !':libre(p)?st===3?'Un peu timide…':'Rien de neuf…':st===3?'Bof…':st===2?'Raté…':'Catastrophe !'}</div><div id="stars" role="img" aria-label="${st} étoiles sur 5">${[1,2,3,4,5].map(i=>starS(i<=st)).join('')}</div><ul id="wish">${r.map(li).join('')}</ul>${(p.eq||[]).map(t=>`<p class="eq">${t}</p>`).join('')}`;
  $('bas').innerHTML=(p.avant?`<button class="duo" data-duo="0" aria-label="Agrandir avant et après"><span><img src="${p.avant}" alt="">Avant</span><span><img src="${S.album[0]?.b||''}" alt="">Après</span></button>`:'')+`<div id="act"><span class="t" style="display:flex;gap:7px;align-items:center"><span class="pc"></span>+${eur(gagne)}<small style="font:800 13px Nunito,sans-serif">Réputation ${p.cr>0?'+':''}${p.cr}</small></span><button class="go puls" data-go="suite">${S.mix==='f'?'Cliente suivante':'Au suivant !'}</button></div>`;snd(st>=4?'ok':'non');
  if(st>=4)for(let i=0;i<110;i++)setTimeout(()=>part({x:R()*7-3.5,y:3+R()*2,z:R()*3-1,vx:R()*2-1,vy:-1,vz:0,g:-2.5,c:LIN(pick(['#c8a566','#efe7da','#8a632b','#1f1c19'])),sx:.16,sy:.16,sz:.02,t:3.2}),i*14);
  if(mont)setTimeout(()=>{if(view!=='fin')return;flash('Niveau '+mont+' !');snd('ok');const d=document.createElement('p');d.className='niv';d.textContent=`${NIV[mont-1][1]} : tu débloques ${GAIN[mont]}.`;$('cons').append(d);layout()},window.__test?0:2600);save()}
function shot(w,h,k,y){const c=cam.clone();c.clearViewOffset();const pr=ren.getPixelRatio(),sz=ren.getSize(new THREE.Vector2());const a=turn.rotation.y;turn.rotation.y=y;ren.setPixelRatio(1);ren.setSize(w*2,h*2,false);w*=2;h*=2;c.aspect=w/h;c.updateProjectionMatrix();c.position.set(0,CAMS[k][0][1]+.6,k==='av'?9:17);c.lookAt(0,CAMS[k][0][1],0);while(tickHair(.5));draw(c,w,h);const cc=document.createElement('canvas');cc.width=w/2;cc.height=h/2;cc.getContext('2d').drawImage(ren.domElement,0,0,w/2,h/2);const u=cc.toDataURL('image/jpeg',.85);turn.rotation.y=a;ren.setPixelRatio(pr);ren.setSize(sz.x,sz.y,false);return u}
const vueP=p=>p.h||p.ty==='frange'||!p.et.some(k=>['coiffer','couper','couleur','brushing','masque'].includes(k))?.3:PI-.55;
function photo(p,st){tickFx(.01,0);S.album=[{a:p.avant||'',b:shot(150,190,'hall',vueP(p)),n:p.nom,s:st,t:p.sty,c:(COL.find(c=>colFrac(c[1])>.17&&c[1]!==p.base)||COL.find(c=>c[1]===p.base)||[''])[0]},...S.album].slice(0,12)}
function duo(i){const o=S.album[i];if(!o)return;const u=typeof o==='string'?{a:'',b:o,n:'',s:0}:o;$('dlg').hidden=false;$('dlg').innerHTML=`<div><h1 style="text-align:center">${u.n||'Coiffure'}</h1><div class="grand">${u.a?'<figure><img alt="Avant"><figcaption>Avant</figcaption></figure>':''}<figure><img alt="Après"><figcaption>Après</figcaption></figure></div><button class="go" data-part="${i}">Partager la photo</button><button class="go" data-go="fermer" style="background:var(--ink)">Fermer</button></div>`;const m=$('dlg').querySelectorAll('img');if(u.a)m[0].src=u.a;m[m.length-1].src=u.b}
function portrait(){load(avatar(),'hall');CAMS.po=[[0,-.2,0]];const k=CAMS.av;CAMS.av=[[0,-.25,0]];setE('joie');S.face=(()=>{const c=shot(120,120,'av',0);return c})();CAMS.av=k}
/* boucle */
let QL=0;function resize(){const w=innerWidth,h=innerHeight;ren.setPixelRatio(min(devicePixelRatio||1,[w<800?1.9:1.5,1.4,1][QL]));ren.setSize(w,h,false);cam.aspect=w/h;cam.setViewOffset(w,h,0,(panB-panT)/2,w,h);cam.updateProjectionMatrix()}
addEventListener('resize',()=>{layout()});
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let lt=0,fr=0,clk=0;
function frame(dt){clk+=dt;musique();{const k=view==='etape'?toolK():'';ambiance(ptr&&!rot||auto?k==='secher'||k==='brushing'?'air':k==='rincer'||k==='rincer2'?'eau':'':'')}tickGum();tickPose(dt);animAssist(dt);if(view==='etape'&&$('dlg').hidden){if(auto)autoPas(dt);else if(ptr&&!rot&&!['couper','massage','bigoudis','maquillage','barbe','ongles'].includes(toolK())){if(rub(ptr[0],ptr[1],dt*.7)){bar();if(performance.now()-lastT>110){lastT=performance.now();snd(toolK())}if(!fini&&prog>=.85)complete()}}}
  const t=clk;okT=1;fr++;
  const g=goal(camK),f=1-exp(-dt*5);cA.p.lerp(g.p,f);cA.l.lerp(g.l,f);cam.position.copy(cA.p);cam.up.set(0,1,0);if(H.mode==='bac')cam.up.set(0,0,1);cam.lookAt(cA.l);cam.updateMatrixWorld();
  yaw+=(yawT-yaw)*(1-exp(-dt*(view==='fin'?1.6:6)));turn.rotation.y=yaw;if(view==='setup'&&!ptr&&!calm)turn.rotation.y=yaw+sin(t*.7)*.35;if(view==='accueil'&&!ptr&&!calm)turn.rotation.y=yaw+sin(t*.8)*.12;turn.updateMatrixWorld(true);
  hairMat.uniforms.uT.value=t;hairMat.uniforms.uSw.value=calm||H.mode==='bac'?0:1;hairMat.uniforms.uG.value+=(uG-hairMat.uniforms.uG.value)*f;tickHair(dt);tickFx(dt,t);
  if(CUR){ouch-=dt;const b=t%4.6<.13;if(view==='etape'){const m=STEPS[step][0]==='massage';setE(ouch>0?'ouch':m||H.mode==='bac'?'zen':b?'clin':humT>0?hum:fini?'joie':'')}else if(view==='fin')setE(b?'clin':finE);else setE(b?'clin':'joie')}
  humT-=dt;if(bulT>0&&(bulT-=dt)<=0&&$('bulle'))$('bulle').hidden=true;secoue-=dt;saut-=dt;if(secoue>0&&H.mode!=='bac'&&!calm)turn.rotation.y+=sin(t*13)*.13*min(1,secoue);turn.position.y=saut>0&&!calm?abs(sin(saut*7))*.16*min(1,saut*2):0;corps.rotation.x=0;
  if(view==='etape'){const k=toolK(),T=T3[k];if(T&&TO.visible){if(k==='couper')T.userData.l.forEach(([a,s])=>a.rotation.z=s*(.1+.22*abs(sin(t*11))));if(k==='massage')T.children.forEach((h,i)=>{h.position.y=-.1+sin(t*9+i*PI)*.1;h.position.x=(i?1:-1)*(.72+.1*cos(t*9))});if(k==='secher'||k==='brushing'||k==='demeler')T.rotation.z=sin(t*7)*.08}
    eau.position.y=-1.62+sin(t*1.7)*.03;
    const gst=STEPS[step][4],mn=$('main');if(demo&&gst&&!ptr){mn.hidden=false;const r=$('mil').getBoundingClientRect(),u=(t*.55)%1,e=ss(0,1,u),c=V3(...CAMS[camK][0]).project(cam),cx=(c.x+1)/2*innerWidth-r.left,cy=(1-c.y)/2*innerHeight-r.top;let x=cx-20,y=cy;if(gst==='v')y+=(e-.5)*r.height*.5;if(gst==='h'&&opt.cut==='grow')y+=(e-.5)*r.height*.5;else if(gst==='h'){x+=(e-.5)*170;y=(ASS[S.cl.w.lg]?cy+r.top:gy())-r.top-16}if(gst==='o'){x+=cos(u*6.28)*46;y+=sin(u*6.28)*36}mn.style.transform=`translate(${x}px,${y}px)`;mn.style.opacity=gst==='o'?1:min(1,u*6,(1-u)*6)}else mn.hidden=true;
    const gd=$('guide');if(STEPS[step][0]==='couper'&&!ASS[S.cl.w.lg]&&!S.cl.ate){gd.hidden=false;gd.style.top=gy()-$('mil').getBoundingClientRect().top+'px';gd.firstElementChild.textContent=S.cl.w.pt?'Pointes':LG[S.cl.w.lg]}else gd.hidden=true;
    if((spT-=dt)<0&&STEPS[step][4]){spT=4.5+R()*4;if(bon.length<2&&!S.cl.ate)spawn()}}
  for(let i=bon.length-1;i>=0;i--){const b=bon[i];b.t+=dt;b.u+=b.s*dt*.34;const y=1-2*(panT+(innerHeight-panT-panB)*(b.v+sin(b.t*2)*.05))/innerHeight,v=V3(b.u,y,.5).unproject(cam).sub(cam.position).normalize();cam.getWorldDirection(fwd);const D=cA.p.distanceTo(cA.l)-3;b.g.position.copy(cam.position).addScaledVector(v,D/v.dot(fwd));b.g.quaternion.copy(cam.quaternion);b.g.rotateY(b.t*3);if(b.pris){b.z=(b.z||1)-dt*4;b.g.scale.setScalar(max(.01,b.z))}else b.g.scale.setScalar(clamp(D*.045,.6,1.1));if(abs(b.u)>1.4||b.pris&&b.z<=0){scene.remove(b.g);bon.splice(i,1)}}
  if(salon.visible&&fr%2)mirror();if(window.__skip)return;const db=ren.getDrawingBufferSize(DB);draw(cam,db.x,db.y);bandeHaut(dt)}
/* couleur du haut de l'écran, reprise du décor (bande de l'heure sur iPhone) */
let bhT=0,bhC='',bhX=null;function bandeHaut(dt){const ed=$('edge');if(!ed||(bhT-=dt)>0)return;bhT=.5;if(!bhX){const c=document.createElement('canvas');c.width=16;c.height=1;bhX=c.getContext('2d',{willReadFrequently:true})}let q='#0e7c5a';if(!$('ouv')&&$('dlg').hidden){const w=ren.domElement.width;bhX.drawImage(ren.domElement,0,0,w,4,0,0,16,1);const d=bhX.getImageData(0,0,16,1).data;let a=0,b=0,c=0;for(let i=0;i<64;i+=4){a+=d[i];b+=d[i+1];c+=d[i+2]}q=`rgb(${a>>4},${b>>4},${c>>4})`}else if(!$('ouv'))q=THEMES[S.th][1];if(q!==bhC){bhC=q;for(const e of[ed,document.documentElement,document.body])e.style.backgroundColor=q;document.querySelector('meta[name=theme-color]').content=q}}
const DB=new THREE.Vector2();
function gy(){const y=-.45-(S.cl.w.tl||.5)*LMAX*(1-.2*mean(s=>s.curl)),v=V3(0,y+body.position.y,2).project(cam);return(1-v.y)/2*innerHeight}
/* si l'appareil rame, on baisse la finesse toute seule */
let jn=0,js=0;function jauge(dt){js+=dt;if(++jn<90)return;const m=js/jn;jn=js=0;if(m>.026&&FH&&NQ<3){NQ++;try{localStorage.setItem('millionnhair-nq',NQ)}catch(e){}return}if(m>.030&&QL<2){QL++;if(QL===2)ren.shadowMap.autoUpdate=true;resize()}}
function loop(ms){const t=ms/1000,dt=min(.05,max(.001,t-lt));lt=t;if(!document.hidden){frame(dt);jauge(dt)}requestAnimationFrame(loop)}
/* ====================================================================
   GESTION : agenda, équipe, stock, prix, pub, salons, comptes
   Tout ce qui concerne la gestion est rangé dans S.m
   ==================================================================== */
const HEURES=['9h','10h30','12h','14h','15h30','17h'],JOURS=['Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi'],AFFL=[.8,.9,1,.95,1.1,1.35];
/* prestations : nom, prix moyen du quartier, types de rendez-vous */
const PRESTA={coupe:['Coupe',32,['pointes','coupe','frange','hcoupe','hrapide','hbarbe']],coiff:['Coiffage',38,['brushing','soiree','express','comme','theme']],soin:['Soin',30,['soin','gomme']],couleur:['Couleur',68,['couleur','meches','balayage','racines','degorge','regret','rate','hcouleur']],grand:['Relooking',95,[]]};
/* produits : nom, prix à l'unité, étapes qui en utilisent */
const PRODUITS={sh:['Shampoing',2,['mousse'],'#5bb8e8'],so:['Masque',5,['masque'],'#f0b13c'],co:['Coloration',11,['couleur'],'#d04a9a'],de:['Décolorant',9,['decolorer'],'#7fa9d8'],la:['Laque et coiffage',2,['brushing','coiffer','secher'],'#9a7be0'],ac:['Accessoires',4,['rubans'],'#e8536d']};
/* fournisseurs : nom, prix, délai en jours, qualité */
const FOURN={eco:['Tif Discount',.65,2,-1,'Pas cher, qualité moyenne, livré dans 2 jours'],pro:['Pro Coiffure',1,1,0,'Bon rapport qualité-prix, livré demain'],luxe:['Maison Brillance',1.7,0,1,'Qualité luxe, livré tout de suite']};
const PUBS={flyer:['Flyers dans le quartier',60,3,.18,1],reseau:['Vidéos sur les réseaux',180,3,.32,1],affiche:['Grande affiche',450,5,.45,2],star:['Partenariat avec une star',1400,6,.8,3]};
const FAUT=[0,700,2400,6500];
/* autres salons : nom, prix, loyer par jour, prix des coiffures, niveau */
const VILLES=[['La Gare',6000,150,1.6,2],['Bord de mer',20000,400,3,3],['Champs-Élysées',60000,1100,7,4],['Londres',150000,2600,14,5],['Tokyo',350000,5200,26,5]];
const RIVAUX=[['Hair Force',34],['Tif’Annie',22],['Jean-Claude Tif',55]];
const PRETS=[[1000,1],[5000,2],[20000,3],[80000,4]];
const TALENT=['','Débute','Se débrouille','Bon niveau','Très fort','Expert'];
const NOMSF2=['Camille','Sarah','Élodie','Lucie','Maëva','Assia','Pauline','Coralie','Nina','Aminata','Jeanne','Victoire'],NOMSH2=['Mehdi','Bastien','Tom','Rayan','Oscar','Simon','Idris','Paul'];
NOMS.push('Alice','Capucine','Dina','Elsa','Farah','Gaëlle','Hana','Iris','Julia','Kim','Lola','Maya','Noémie','Olivia','Perle','Sirine','Tess','Vanessa','Yuna','Zélie');NOMSH.push('Antoine','Bilal','Côme','Diego','Eliott','Farid','Gaspard','Isaac');

const M0=()=>({px:{coupe:32,coiff:38,soin:30,couleur:68,grand:95},st:{sh:8,so:4,co:4,de:4,la:10,ac:5},ql:{sh:0,so:0,co:0,de:0,la:0,ac:0},liv:[],fo:'pro',auto:0,eq:[],cand:[],fau:1,villes:[],rdv:[],cr:-1,wi:-1,pub:{},riv:RIVAUX.map(r=>r[1]),pret:null,hist:[],cpt:null,or0:null,obj:0,ev:null,evj:0,avis:[],nid:0,fl:{},boost:null,bil:null,init:0,gagne:0,lieu:0,loc:1,vit:{},pv:1,marque:'',carte:'non',posts:[],foll:40,tend:null,pj:0,cat:[],rel:{},enc:{}});
const eur=n=>(n<0?'−':'')+abs(round(n)).toLocaleString('fr-FR')+'\u00a0€';
const eurC=n=>abs(n)>=1e6?(n/1e6).toFixed(2).replace('.',',')+' M€':abs(n)>=1e5?round(n/1000)+' k€':eur(n);
const pour=n=>(n>0?'+':'')+eur(n);
const de=n=>/^[AEIOUYÉÈÊÎÏÔ]/.test(n)?'d’'+n:'de '+n;
const catDe=ty=>{for(const k in PRESTA)if(PRESTA[k][2].includes(ty))return k;return'grand'};
const prixDe=p=>round((S.m.px[catDe(p.ty)]+(p.et.includes('decolorer')?S.m.px.couleur*.6:0))*(p.mult||1));
const conso=p=>Object.keys(PRODUITS).filter(k=>p.et.some(e=>PRODUITS[k][2].includes(e)));
const equipe=(l=0)=>S.m.eq.filter(e=>e.l===l),presents=()=>equipe(0).filter(e=>!e.repos);
const emp=id=>S.m.eq.find(e=>e.id===id);
const nDeco=()=>S.own.filter(k=>/^[msif]_|plantes/.test(k)).length;
const tolere=()=>1+.07*(niv()-1)+.012*nDeco()+.06*(S.m.loc-1);
const cherte=k=>S.m.px[k]/PRESTA[k][1]/tolere();
const fortune=()=>S.or+S.m.villes.reduce((a,v)=>a+VILLES[v][1],0)-(S.m.pret?S.m.pret.reste:0);
const loyer=()=>45+S.m.fau*15;
const palier=()=>1+(niv()-1)*.6;
const paieG=(c,k)=>{S.or-=c;S.m.cpt[k]+=c;fait('depense',c)};
const cpt0=()=>({rec:0,pb:0,prod:0,sal:0,loy:0,pub:0,inv:0,sls:0,div:0,ven:0,res:0,av:[],cl:0,et:0});
const mienne=()=>S.m.rdv.find(r=>r.q==='moi'&&r.c===S.m.cr&&!r.f);

/* ---- demande et agenda ---- */
function demande(jour=S.jour){const m=S.m;let f=0;for(const k in PRESTA)f+=cherte(k)/5;const pub=Object.keys(m.pub).reduce((a,k)=>a+PUBS[k][3],0),riv=m.riv.reduce((a,x)=>a+x,0)/3;
  let n=(4.5+sqrt(max(0,S.rep))*.85)*AFFL[(jour-1)%6]*clamp(2.05-1.05*f,.25,1.45)*(1+pub+CARTES[m.carte][1]+.05*(m.loc-1)+renom())*clamp(1.12-riv/300,.8,1.12);if(m.boost&&m.boost.j>=jour)n*=m.boost.f;return max(1,round(n))}
function genRdv(){const m=S.m,n=min(demande(),6*m.fau+3),f0=S.file;S.file=[];m.rdv=[];for(let i=0;i<n;i++){const p=avecDeco(signature(neuve()));S.file.push(p);m.rdv.push({id:'r'+(++m.nid),p,v:pick([0,0,1,1,2,3,3,4,4,5,5]),c:-1,q:'',f:0})}S.file=[]}
const libreEn=(c,q)=>!S.m.rdv.some(r=>r.c===c&&r.q===q);
function placeAuto(){const m=S.m,d=max(0,m.cr),l=m.rdv.filter(r=>r.c<0).sort((a,b)=>prixDe(b.p)-prixDe(a.p));
  for(const r of l){const g=[...presents()].sort((a,b)=>(b.tal+(b.spe===catDe(r.p.ty)?2:0))-(a.tal+(a.spe===catDe(r.p.ty)?2:0))).map(e=>e.id);const o=VIP[r.p.ty]||r.p.fid?['moi',...g]:[...g,'moi'];
    const h=[0,1,2,3,4,5].filter(c=>c>=d).sort((a,b)=>abs(a-r.v)-abs(b-r.v));sortie:for(const c of h)for(const q of o)if(libreEn(c,q)&&!(c===m.cr&&q==='moi'&&step>=0)){r.c=c;r.q=q;break sortie}}}
const aPlacer=()=>S.m.rdv.filter(r=>r.c<0&&!r.f),casesLibres=()=>{let n=0;for(let c=max(0,S.m.cr);c<6;c++)for(const q of['moi',...presents().map(e=>e.id)])if(libreEn(c,q))n++;return n};

/* ---- décoloration : obligatoire pour aller vers plus clair ---- */
const FORCES=[['Douce','lente, jusqu’au ton 5','#a8662f',.42,5.4],['Moyenne','jusqu’au ton 7','#dba94f',.62,7.5],['Forte','rapide, jusqu’au ton 10','#f2e2b6',.95,10]];
const clarte=h=>{const c=new THREE.Color(h);return c.r*.3+c.g*.59+c.b*.11},ton=h=>clamp(round(clarte(h)*10),1,10);
const actuel=(p,ct)=>p.src&&p.src.a&&ct!=='racines'?p.src.a[4]||p.base:p.base;
const plusClair=(p,col,ct)=>clarte(col)-clarte(actuel(p,ct))>.15,forceDe=col=>{const t=ton(col);return t<=5?1:t<=7?2:3};
function avecDeco(p){const w=p.w;if(w&&w.col&&p.et.includes('couleur')&&!['degorge','regret','rate'].includes(p.ty)&&plusClair(p,w.col,w.ct)){p.et=p.et.flatMap(k=>k==='couleur'?etapesDeco(w.col):[k]);w.dn=forceDe(w.col);w.dc=w.col;w.dz=w.ct||'tout'}return p}
const etapesDeco=col=>ton(col)>=7?['decolorer','patine','couleur']:['decolorer','couleur'];
/* teinte trop claire choisie sans décoloration : elle ne prend pas */
const prendPas=()=>{const p=S.cl;return!!p&&!p.deco&&!['degorge','regret','rate'].includes(p.ty)&&plusClair(p,opt.col,opt.ct)};
function ajouteDeco(){const p=S.cl;p.et=p.et.flatMap(k=>k==='couleur'?etapesDeco(opt.col):[k]);Object.assign(p.w,{dn:forceDe(opt.col),dc:opt.col,dz:opt.ct});const m=S.m;if(m.st.de>0)m.st.de--;else{const c=round(PRODUITS.de[1]*2.5);S.or-=c;m.cpt.prod+=c}setSteps(p);step=p.et.indexOf('decolorer');auto=0;save();show('etape')}
function peintZone(p,c){p.st.forEach((s,i)=>{const m=s.z.reduce((a,b)=>a+b,0);if(m<1)return;for(let e=0;e<8;e++)if(zoneC(i,e,p.w.dz)&&s.z[e]>.25){s.c[e]=c;if(s.bal)s.cb[e]=c}});if(p.w.dz==='tout')crane(c)}

/* ---- produits ---- */
function utilise(p){const m=S.m;let c=0;for(const k of conso(p)){if(m.st[k]>0)m.st[k]--;else c+=round(PRODUITS[k][1]*2.5)}if(c){S.or-=c;m.cpt.prod+=c}return c}
function commande(k,n){const m=S.m,f=FOURN[m.fo],c=round(PRODUITS[k][1]*n*f[1]);if(S.or<c)return 0;paieG(c,'prod');if(f[2])m.liv.push({j:S.jour+f[2],k,n,q:f[3]});else recoit(k,n,f[3]);m.fl.stock=1;return c}
function recoit(k,n,q){const m=S.m;m.ql[k]=(m.ql[k]*m.st[k]+q*n)/(m.st[k]+n);m.st[k]+=n}
const qualite=p=>{const l=conso(p);return l.length?l.reduce((a,k)=>a+S.m.ql[k],0)/l.length:0};

/* ---- équipe ---- */
function recrue(t){const m=S.m,h=R()<.32?1:0,pr=[...m.eq,...m.cand].map(e=>e.nom),tal=t||clamp(1+floor(R()*(1.5+niv()*.6)),1,5),vit=1+floor(R()*5);
  return{id:'e'+(++m.nid),nom:pick((h?NOMSH2:NOMSF2).filter(n=>!pr.includes(n)))||pick(h?NOMSH:NOMS),h,tal,vit,spe:pick(Object.keys(PRESTA)),sal:round((32+tal*20+vit*5)/5)*5,mo:78,fa:0,ex:0,repos:0,l:0,tr:pick(Object.keys(TRAITS)),look:{skin:pick(SKIN),col:pick(COL.slice(0,h?5:11))[1],sty:h?pick(['hnat','hpom','hraie']):pick(['lache','queue','chignon','tresse','tresses']),rob:pick(['#0e7c5a','#e2543f','#3757c4','#8a4bc9','#3b1230']),frange:R()<.3?1:0,barbe:h?pick(['ras','trois','courte','moust']):null},ph:''}}
/* portrait 3D, pris une seule fois */
function persoDe(e){const L=e.look;let p;if(e.h){p=mkp({nom:'',skin:L.skin,col:L.col,rob:L.rob,h:1,sty:L.sty,barbe:L.barbe,pan:'#2b3350',ten:0,mot:0,ty:'',et:[],src:{len:.45,curl:.2,col:L.col,coupe:'long'}});p.et=['couper'];coiffe(p);p.et=[]}else{p=mkp({nom:'',skin:L.skin,col:L.col,rob:L.rob,ten:3,mot:0,sty:L.sty,frange:L.frange});p.st=mkst({len:.55,curl:.25,col:L.col})}
return p}
function portraitDe(e){const p=persoDe(e);
  load(p,'hall');setE('joie');const k=CAMS.av;CAMS.av=[[0,-.25,0]];e.ph=shot(96,96,'av',0);CAMS.av=k}
const visage=e=>e.ph?`<img src="${e.ph}" alt="">`:`<i style="background:${e.look.col}"></i>`;
function scoreEq(e,r){const k=catDe(r.p.ty),ch=cherte(k);let s=e.tal+.7+(e.spe===k?.8:0)+(e.mo-60)/60-max(0,e.fa-55)/28+qualite(r.p)*.35+R()*1.6-.8;if(abs(r.c-r.v)>1)s-=.6;if(VIP[r.p.ty])s-=.7;s+=humeurEq(e,r,k)+(r.conseil?.5:0);if(ch>1.15)s-=(ch-1.15)*4;return clamp(round(s),1,5)}
function encaisse(px,st,nom,qui){const a=round(px*[0,0,.6,1,1,1][st]*(1-CARTES[S.m.carte][2])),t=round(px*[0,0,0,0,.06,.16][st]);S.or+=a+t;const c=S.m.cpt;c.rec+=a;c.pb+=t;c.cl++;c.et+=st;S.m.avis=[{n:nom,st,q:qui,t:phraseAvis(st)},...S.m.avis].slice(0,12);return a+t}
const phraseAvis=st=>pick([,['Je ressors avec un chapeau.','À fuir, j’en pleure encore.','Ma sœur ne m’a pas reconnue.'],['Bof, je m’attendais à mieux.','Pas du tout ce que j’avais demandé.','Long, et un peu raté.'],['Correct, sans plus.','Ça va, rien d’exceptionnel.','Bien, mais un peu cher.'],['Très bon salon, je reviendrai.','Accueil au top !','Jolie coupe, équipe sympa.'],['Parfait du début à la fin !','Le meilleur salon de la ville.','J’ai reçu dix compliments en une heure.']][st]);
/* l'équipe coiffe pendant le créneau en cours */
function serviceEquipe(){const m=S.m,c=m.cr,L=[];if(c<0||c>5)return L;
  for(const r of m.rdv)if(r.c===c&&r.q!=='moi'&&!r.f){const e=emp(r.q);r.f=1;if(!e)continue;utilise(r.p);const st=scoreEq(e,r),g=encaisse(prixDe(r.p),st,r.p.nom,e.nom);travaille(e,st);vend(st);if(e.tr==='douce')S.rep+=1;L.push(`${e.nom} s’est occupé${e.h?'':'e'} ${de(r.p.nom)} : ${st} étoile${st>1?'s':''}, +${eur(g)}`)}
  if(m.wi!==c){m.wi=c;for(const e of presents())if(!m.rdv.some(r=>r.c===c&&r.q===e.id)&&e.tr!=='perf'&&R()<(.06+.09*e.vit)*(e.tr==='speed'?1.6:1)){const st=clamp(round(e.tal+.6+R()*1.6-.8),1,5),g=encaisse(m.px.coupe,st,pick(NOMS),e.nom);if(m.st.sh>0)m.st.sh--;travaille(e,st);L.push(`${e.nom} a pris un passage sans rendez-vous : +${eur(g)}`)}}
  return L}
function travaille(e,st){S.nb++;S.rep=max(0,S.rep+[0,-4,-2,0,1,2][st]);e.fa=min(100,e.fa+(4.2-.4*e.vit)*(e.tr==='zen'?.5:e.tr==='perf'?1.35:1));e.ex+=equipe(e.l).some(x=>x!==e&&x.tr==='mentor')?2:1;if(st===5)e.mo=min(100,e.mo+1);if(e.tal<5&&e.ex>=14*e.tal){e.ex=0;e.tal++;S.m.news=(S.m.news||[]).concat(`${e.nom} progresse : ${TALENT[e.tal].toLowerCase()} !`)}}

/* ---- déroulé de la journée ---- */
function ouvreJour(){const m=S.m,p=aPlacer();if(p.length){S.rep=max(0,S.rep-min(5,p.length));m.cpt.perdu=p.length;m.rdv=m.rdv.filter(r=>r.c>=0)}m.cr=0;m.wi=-1;m.enc={};retards();presents().filter(e=>!e.ph).forEach(portraitDe);$('dlg').hidden=true;save();jusqua()}
function jusqua(){const m=S.m;while(m.cr<6&&!mienne()){serviceEquipe();m.cr++}if(m.cr>=6)return finJour();show('accueil');save()}
function suiteJour(){serviceEquipe();S.m.cr++;jusqua()}
function faireVite(){const r=mienne();if(!r)return;const d=utilise(r.p),st=pick([3,3,3,4]);r.f=1;S.nb++;const g=encaisse(prixDe(r.p),st,r.p.nom,'Toi');vend(st);annonce(`${r.p.nom} : ${st} étoiles, +${eur(g)}`+(d?` (dépannage ${eur(d)})`:''));S.cl=null;step=-1;suiteJour()}
function finJour(){const m=S.m,c=m.cpt,bonus=S.or-m.or0-(c.rec+c.pb+c.ven+c.res-c.prod-c.pub-c.inv-c.div);
  c.bonus=round(bonus);c.sal=m.eq.filter(e=>!e.repos||e.l).reduce((a,e)=>a+e.sal,0);c.loy=loyer();
  c.vil=m.villes.map(v=>{const V=VILLES[v],E=m.eq.filter(e=>e.l===v+1);let g=-V[2];E.forEach(e=>{const n=3+e.vit*.45+R();g+=n*62*V[3]*[0,.45,.7,1,1.15,1.3][e.tal]*(.8+R()*.4)*(.7+e.mo/250);if(R()<.12&&e.tal<5)e.ex+=4});return[v,round(E.length?g:-V[2]*.5)]});c.sls=c.vil.reduce((a,x)=>a+x[1],0);
  S.or=round(S.or-c.sal-c.loy+c.sls);c.ban=0;
  if(m.pret){const r=min(m.pret.reste,m.pret.ech);m.pret.reste-=r;S.or-=r;c.ban=r;if(m.pret.reste<=0)m.pret=null}
  if(S.or<0){const a=round(abs(S.or)*.05)+5;S.or-=a;c.agio=a}
  c.net=round(S.or-m.or0);m.gagne+=max(0,c.net);
  for(const e of m.eq){if(e.l){e.fa=max(0,e.fa-20);e.mo+=(68-e.mo)*.1}else if(e.repos){e.fa=max(0,e.fa-50);e.mo=min(100,e.mo+8);e.repos=0}else{e.fa=max(0,e.fa-7);e.mo=clamp(e.mo-(e.tr==='diva'?3:1.2)-(e.fa>65?6:0),0,100)}}
  const las=m.eq.filter(e=>e.mo<15&&R()<.45);for(const e of las){m.eq=m.eq.filter(x=>x!==e);m.news=(m.news||[]).concat(`${e.nom} n’en pouvait plus et a démissionné.`)}
  for(const k in m.pub)if(--m.pub[k]<=0)delete m.pub[k];
  m.riv=m.riv.map((x,i)=>clamp(x+(R()-.47)*7,8,95));
  const moy=c.cl?c.et/c.cl:0;m.hist=[...m.hist,{j:S.jour,net:c.net,rec:c.rec+c.pb+max(0,c.sls)}].slice(-10);
  m.bil={j:S.jour,...c,moy,news:m.news||[],av:m.avis.slice(0,min(2,c.cl))};m.news=[];if(c.net>=400)m.fl.b400=1;m.fl.jour=1;
  S.jour++;S.cl=null;step=-1;matin();show('bureau');bilanUI();snd('ok');save()}
const listeP=a=>{const o={};a.forEach(l=>o[l.k]=(o[l.k]||0)+l.n);return Object.keys(o).map(k=>`${PRODUITS[k][0].toLowerCase()} +${o[k]}`).join(', ')};
function matin(){const m=S.m;m.init=1;m.cr=-1;nuitReseau();m.wi=-1;m.cpt=cpt0();m.or0=S.or;m.sel=null;
  const a=m.liv.filter(l=>l.j<=S.jour);m.liv=m.liv.filter(l=>l.j>S.jour);a.forEach(l=>recoit(l.k,l.n,l.q));m.recu=a.length?listeP(a):'';
  if(m.auto)for(const k in PRODUITS){const v=6+m.fau*4,at=m.st[k]+m.liv.filter(l=>l.k===k).reduce((x,l)=>x+l.n,0);if(at<v)commande(k,v-at+4)}
  m.cand=m.cand.filter(()=>R()<.55);while(m.cand.length<3)m.cand.push(recrue());
  genRdv();if(!m.ev&&S.jour>=3&&S.jour-m.evj>=2&&R()<.6){const l=EVENTS.filter(e=>e.k!==m.evk&&(!e.si||e.si()));if(l.length){const e=pick(l);m.evk=e.k;m.evj=S.jour;m.ev={k:e.k,a:e.a?e.a():null}}}}

/* ---- imprévus ---- */
const EVENTS=[
{k:'fuite',t:'Fuite au bac à shampoing !',d:()=>'Il y a de l’eau partout ce matin. Que fais-tu ?',c:()=>[[`Appeler un plombier (${eur(120*palier())})`,()=>{paieG(round(120*palier()),'div');return'Réparé avant l’ouverture. Personne n’a rien vu !'}],['Bricoler avec du ruban adhésif',()=>{if(R()<.5)return'Ça tient ! Tu as même gagné du temps.';S.m.st.sh=floor(S.m.st.sh/2);S.rep=max(0,S.rep-5);return'Le ruban a lâché : la moitié du shampoing est perdue, et une cliente a pris une douche.'}]]},
{k:'augment',si:()=>equipe().length,a:()=>pick(equipe()).id,t:'Demande d’augmentation',d:e=>`${e.nom} aimerait gagner ${eur(e.sal*.15)} de plus par jour.`,c:e=>[['Accepter',()=>{e.sal=round(e.sal*1.15);e.mo=min(100,e.mo+25);return`${e.nom} a le sourire jusqu’aux oreilles.`}],['Refuser',()=>{e.mo=max(0,e.mo-22);return`${e.nom} fait la tête. Surveille son moral.`}]]},
{k:'hygiene',t:'Contrôle d’hygiène demain',d:()=>'Un inspecteur visite les salons du quartier.',c:()=>[[`Grand ménage (${eur(80*palier())})`,()=>{paieG(round(80*palier()),'div');S.rep+=7;return'Salon impeccable : l’inspecteur t’a félicité. Réputation +7'}],['On verra bien',()=>{if(R()<.5)return'Ouf, il n’a rien remarqué.';paieG(round(200*palier()),'div');S.rep=max(0,S.rep-4);return'Il a trouvé des cheveux sous le fauteuil. Amende !'}]]},
{k:'tournage',t:'Un tournage veut ton salon',d:()=>'Une série cherche un décor pour ce soir, après la fermeture.',c:()=>[[`Accepter (+${eur(260*palier())})`,()=>{const g=round(260*palier());S.or+=g;equipe().forEach(e=>e.fa=min(100,e.fa+18));return'Le salon passera à la télé ! Ton équipe est un peu fatiguée.'}],['Refuser, on se repose',()=>{equipe().forEach(e=>e.mo=min(100,e.mo+8));return'Ton équipe te remercie : moral en hausse.'}]]},
{k:'debauche',si:()=>equipe().length>0,a:()=>[...equipe()].sort((a,b)=>b.tal-a.tal)[0].id,t:'Jean-Claude Tif passe à l’attaque',d:e=>`Il propose à ${e.nom} de travailler chez lui.`,c:e=>[[`Donner une prime (${eur(e.sal*2)})`,()=>{paieG(e.sal*2,'div');e.mo=min(100,e.mo+20);return`${e.nom} reste avec toi. Jean-Claude est vert.`}],['Compter sur sa loyauté',()=>{if(R()*100<e.mo)return`${e.nom} a dit non à Jean-Claude. Quelle loyauté !`;S.m.eq=S.m.eq.filter(x=>x!==e);S.m.rdv.forEach(r=>{if(r.q===e.id){r.q='';r.c=-1}});return`${e.nom} est parti${e.h?'':'e'} chez Jean-Claude…`}]]},
{k:'colis',t:'Erreur de livraison',d:()=>'Tu as reçu 10 colorations que tu n’as pas commandées.',c:()=>[['Les garder',()=>{recoit('co',10,0);if(R()<.65)return'Personne n’a rien réclamé : +10 colorations.';paieG(170,'prod');return'La facture est arrivée : 170 €. Au moins, tu as le stock.'}],['Les rendre',()=>{S.rep+=5;return'Le fournisseur en parle à tout le monde : Réputation +5'}]]},
{k:'journal',t:'Un journaliste arrive',d:()=>'Il écrit un article sur les salons du quartier.',c:()=>[[`Sortir le grand jeu (${eur(100*palier())})`,()=>{paieG(round(100*palier()),'pub');S.rep+=11;return'« Le salon dont tout le monde parle. » Réputation +11'}],['Rester naturel',()=>{const v=pick([8,4,-3]);S.rep=max(0,S.rep+v);return v>0?`« Simple et sincère. » Réputation +${v}`:'« Un peu en désordre… » Réputation −3'}]]},
{k:'promo',t:'Tif’Annie casse ses prix',d:()=>'Elle affiche −50 % sur toute sa vitrine.',c:()=>[[`Répondre par une pub éclair (${eur(110*palier())})`,()=>{paieG(round(110*palier()),'pub');S.m.boost={j:S.jour+2,f:1.25};return'Ta vitrine fait le buzz : plus de monde pendant 2 jours.'}],['L’ignorer',()=>{S.m.boost={j:S.jour+1,f:.8};return'Quelques clientes sont parties voir. Demain sera plus calme.'}]]},
{k:'courant',t:'Coupure de courant',d:()=>'Plus de lumière dans toute la rue !',c:()=>[[`Louer un groupe électrogène (${eur(130*palier())})`,()=>{paieG(round(130*palier()),'div');S.rep+=3;return'Tu es le seul salon ouvert de la rue. Réputation +3'}],['Coiffer à la bougie',()=>{if(R()<.55){S.rep+=6;return'Ambiance magique, tout le monde a adoré ! Réputation +6'}S.rep=max(0,S.rep-5);return'Une frange a fini de travers. Réputation −5'}]]},
{k:'stage',si:()=>equipe().length<S.m.fau-1,t:'Une stagiaire frappe à la porte',d:()=>'Elle débute, mais elle est motivée et ne demande que 25 € par jour.',c:()=>[['La prendre dans l’équipe',()=>{const e=recrue(1);e.h=0;e.nom=pick(NOMSF2.filter(n=>!S.m.eq.some(x=>x.nom===n)))||'Zoé';e.look.sty='tresses';e.look.barbe=null;e.sal=25;e.vit=4;e.mo=95;affinites(e);S.m.eq.push(e);return`${e.nom} commence aujourd’hui !`}],['Pas cette fois',()=>'Elle repassera peut-être un jour.']]}];
function evUI(){const m=S.m,x=m.ev&&EVENTS.find(e=>e.k===m.ev.k),e=x&&(x.a?emp(m.ev.a):null);if(!x||x.a&&!e){m.ev=null;return}ecran('ev',`<h1>${x.t}</h1><div class="art"><span>${x.d(e)}</span></div>${x.c(e).map((c,i)=>`<button class="go" data-g="choix" data-v="${i}">${c[0]}</button>`).join('')}`)}
function choix(i){const m=S.m,x=EVENTS.find(e=>e.k===m.ev.k),e=x.a?emp(m.ev.a):null,t=x.c(e)[i][1]();m.ev=null;save();topUI();ecran('ev',`<h1>${x.t}</h1><div class="art"><span>${t}</span></div>${fermG('Continuer')}`)}

/* ---- objectifs ---- */
const OBJ=[['Place tes rendez-vous dans l’agenda',m=>m.fl.place,80],['Termine ta première journée',m=>m.fl.jour,120],['Commande des produits',m=>m.fl.stock,80],['Achète un deuxième fauteuil',m=>m.fau>1,150],['Embauche quelqu’un',m=>m.eq.length>0,200],['Change un de tes prix',m=>m.fl.prix,80],['Lance une publicité',m=>m.fl.pub,150],['Gagne 400 € en une journée',m=>m.fl.b400,250],['Deviens un salon de quartier (niveau 2)',()=>niv()>=2,250],['Forme quelqu’un de ton équipe',m=>m.fl.forme,250],['Achète un troisième fauteuil',m=>m.fau>2,500],['Publie une photo sur Tif’Photo',m=>m.posts.length>0,300],['Crée ta première coupe à l’atelier',m=>m.cat.length>0,400],['Rénove ton salon',m=>m.loc>1,800],['Ouvre un salon à la Gare',m=>m.villes.includes(0),1000],['Atteins 25 000 € de fortune',()=>fortune()>=25000,2000],['Emploie un expert (talent 5)',m=>m.eq.some(e=>e.tal>=5),2000],['Ouvre un salon en bord de mer',m=>m.villes.includes(1),3000],['Atteins 100 000 € de fortune',()=>fortune()>=1e5,6000],['Ouvre sur les Champs-Élysées',m=>m.villes.includes(2),10000],['Ouvre un salon à Londres',m=>m.villes.includes(3),15000],['Atteins 500 000 € de fortune',()=>fortune()>=5e5,25000],['Deviens Millionn’Hair : 1 million d’euros !',()=>fortune()>=1e6,0]];
function objectifs(){const m=S.m;let g=0,n=0,t='';while(OBJ[m.obj]&&OBJ[m.obj][1](m)){g+=OBJ[m.obj][2];t=OBJ[m.obj][0];m.obj++;n++}if(n){S.or+=g;if(g)annonce(n>1?`${n} objectifs réussis : +${eur(g)}`:`Objectif réussi : +${eur(g)}`);topUI()}
  if(fortune()>=1e6&&!m.fl.win){m.fl.win=1;setTimeout(()=>{ecran('win',`<h1>Tu es Millionn’Hair !</h1><div class="art"><span>Partie d’un seul fauteuil, ta marque vaut maintenant <b>${eur(fortune())}</b>, en ${S.jour} jours.<small>Ton empire continue : tu peux encore ouvrir des salons et battre ton record.</small></span></div>${fermG('Continuer l’aventure')}`);snd('ok')},900)}}

/* ---- écrans ---- */
let ecr='',lieu=0;
function ecran(k,h){const mm=ecr===k&&!$('dlg').hidden,y=mm?$('dlg').scrollTop:0,x=mm?$('dlg').querySelector('.apl')?.scrollLeft||0:0;ecr=k;dial(h);$('dlg').scrollTop=y;const a=$('dlg').querySelector('.apl');if(a)a.scrollLeft=x}
const fermG=(t='Fermer')=>`<button class="go" data-go="fermer" style="background:var(--ink)">${t}</button>`;
const bE=(a,c,t='')=>`<button class="pill" ${a} ${S.or<c?'disabled style="opacity:.45"':''}>${t?t+'<br>':''}${eur(c)}</button>`;
const jg=(t,v,c)=>`<span class="jg"><small>${t}</small><b class="jau"><i style="width:${clamp(v,2,100)}%;background:${c}"></i></b></span>`;
const etT=n=>`<b class="et" role="img" aria-label="${n} sur 5">${[1,2,3,4,5].map(i=>`<u class="${i<=n?'on':''}"></u>`).join('')}</b>`;
const IG={agenda:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4M8 14h3M13 14h3"/>',equipe:'<circle cx="9" cy="8" r="3.5"/><path d="M2.500 20c0-4 3-6 6.500-6s6.500 2 6.500 6M16 5a3.500 3.500 0 0 1 0 6.500M18 14.500c2.200.8 3.500 2.700 3.500 5.500"/>',stock:'<path d="M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8"/>',prix:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.500" cy="8.500" r="1.500"/>',pub:'<path d="M3 10v4h4l9 5V5L7 10zM19 9c1.500 1.500 1.500 4.500 0 6M7 14l1 6h3l-1-4.500"/>',salons:'<path d="M4 21V9l8-6 8 6v12zM9 21v-6h6v6M9 11h1M14 11h1"/>',reseau:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 16.500s-4-2.300-4-5a2.200 2.200 0 0 1 4-1.300 2.200 2.200 0 0 1 4 1.300c0 2.700-4 5-4 5z"/>',atelier:'<circle cx="6" cy="18" r="3"/><circle cx="18" cy="18" r="3"/><path d="M7.500 15.500 17 3M16.500 15.500 7 3"/>',boutique:'<path d="M4 9h16l-1 11H5zM8 9a4 4 0 0 1 8 0"/>',carnet:'<path d="M6 3h13v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8 3v18M12 8h4M12 12h4"/>'};
const manque=()=>{const m=S.m,b={};m.rdv.filter(r=>!r.f).forEach(r=>conso(r.p).forEach(k=>b[k]=(b[k]||0)+1));return b};
const alerteStock=()=>{const b=manque();return Object.keys(b).filter(k=>S.m.st[k]<b[k]).length};
function bureauUI(){const m=S.m,E=evt(),n=aPlacer().length,o=OBJ[m.obj],f=fortune(),al=alerteStock(),place=m.fau-1-equipe().length;
  const bd={agenda:n||'',stock:al?'!':'',equipe:place>0||equipe().some(e=>e.mo<30||e.fa>70)?'!':'',carnet:`${defis().l.filter(x=>x.v>=x.n).length}/3`,reseau:S.album.some(a=>a.b&&!a.pu)&&m.pj<2?'•':''};
  $('cons').innerHTML=`<div class="tags"><span class="tag">${JOURS[(S.jour-1)%6]}</span>${E?`<span class="tag ev">${EVT[E].nom}</span>`:''}${Object.keys(m.pub).length?'<span class="tag vip">Pub en cours</span>':''}${S.or<0?'<span class="tag vip">Compte à découvert</span>':''}</div><div class="t">${m.rdv.length} rendez-vous aujourd’hui</div>${o?`<p><b style="color:var(--acct)">Objectif :</b> ${o[0]}${o[2]?` <b>(+${eur(o[2])})</b>`:''}</p>`:''}${m.recu?`<p class="eq">Livraison reçue : ${m.recu}</p>`:''}<div class="fort"><span>Fortune</span><b class="jau"><i style="width:${clamp(Math.log(max(1000,f)/1000)/Math.log(1000)*100,2,100)}%;background:var(--acc)"></i></b><span>${eurC(f)} / 1 M€</span></div>`;
  $('bas').innerHTML=`<div class="men">${Object.keys(IG).map(k=>`<button data-g="${k}">${svg(IG[k])}${k[0].toUpperCase()+k.slice(1).replace('equipe','Équipe').replace('quipe','quipe')}${bd[k]?`<em>${bd[k]}</em>`:''}</button>`).join('')}</div><div id="act"><button class="go puls" data-g="ouvre" style="flex:1">Ouvrir le salon</button></div>`.replace('Equipe<','Équipe<').replace('Equipe</','Équipe</').replace('Reseau','Réseau')}
function rdvLigne(r){const p=r.p;return`${VIP[p.ty]?`${VIP[p.ty][0]} · `:p.fid?'Fidèle · ':''}${RDVN[p.ty]||'Rendez-vous'}${p.et.includes('decolorer')?' et décoloration':''}`}
function agendaUI(){const m=S.m,L=aPlacer(),Q=[['moi','Moi'],...presents().map(e=>[e.id,e.nom])],s=m.rdv.find(r=>r.id===m.sel),d=max(0,m.cr);
  ecran('agenda',tete2('Agenda')+`<p class="note">${s?`<b>${s.p.nom}</b> souhaite ${HEURES[s.v]}. Touche une case, ou un autre rendez-vous pour échanger.`:L.length?'Fais glisser une personne vers une case, ou touche-la puis touche la case.':'Fais glisser un rendez-vous pour le déplacer, ou touche-le. Trait orange : trop loin de l’heure souhaitée.'}</p>${s?`<div class="row w">${s.c>=0?'<button class="pill" data-g="retire">Retirer de l’agenda</button>':''}<button class="pill" data-g="annule">Annuler</button></div>`:''}
  ${L.length?`<div class="lab">À placer : ${L.length}</div><div class="apl">${L.map(r=>`<button data-g="rsel" data-v="${r.id}" aria-pressed="${r.id===m.sel}"><b>${r.p.nom}</b>${rdvLigne(r)}<span>${HEURES[r.v]} · ${eur(prixDe(r.p))}</span></button>`).join('')}</div>`:''}
  <div class="agd" style="grid-template-columns:46px repeat(${Q.length},minmax(0,1fr))"><span></span>${Q.map(q=>`<b>${q[1]}</b>`).join('')}${HEURES.map((h,c)=>`<span>${h}</span>`+Q.map(([q])=>{const r=m.rdv.find(r=>r.c===c&&r.q===q);if(r)return`<button class="pl ${r.f?'fa':''} ${abs(r.c-r.v)>1?'dec':''}" ${r.f||c<d?'disabled':`data-g="rsel" data-v="${r.id}"`} aria-pressed="${r.id===m.sel}"><b>${r.p.nom}</b>${PRESTA[catDe(r.p.ty)][0]}</button>`;return`<button class="vi ${s&&c>=d?'ok':''} ${s&&c===s.v?'top':''}" ${c<d?'disabled':`data-g="case" data-v="${c},${q}"`} aria-label="Case libre, ${h}"></button>`}).join('')).join('')}</div>
  <div class="row w">${L.length&&casesLibres()?'<button class="pill" data-g="auto">Tout placer pour moi</button>':''}${m.rdv.some(r=>r.c>=d&&!r.f)?'<button class="pill" data-g="vide">Tout enlever</button>':''}</div>
  ${alertesAg()}${presents().length<m.fau-1?'<p class="note">Tu as un fauteuil libre : embauche dans « Équipe ».</p>':m.fau<2?'<p class="note">Pour coiffer plus de monde, achète un fauteuil dans « Salons ».</p>':''}
  ${m.cr<0?`${L.length?`<p class="note">${L.length} sans place : ${L.length>1?'elles iront':'elle ira'} chez la concurrence.</p>`:''}<button class="go" data-g="go">Ouvrir le salon</button>`:''}${fermG()}`)}
function equipeUI(){const m=S.m,L=equipe(lieu),cap=lieu?3:m.fau-1,av=[...m.eq.filter(e=>e.l===lieu),...m.cand].filter(e=>!e.ph);if(av.length){av.forEach(portraitDe);load(avatar(),'hall')}
  ecran('eq'+lieu,tete2('Équipe')+(m.villes.length?`<div class="row">${[[0,'Mon salon'],...m.villes.map(v=>[v+1,VILLES[v][0]])].map(x=>pill('lieu',x[0],x[1],x[0]===lieu)).join('')}</div>`:'')+`<p class="note">${L.length} sur ${cap} ${cap>1?'places':'place'}. ${lieu?'Ici, l’équipe gère toute seule son planning.':cap?'La fatigue baisse le nombre d’étoiles : pense aux jours de repos.':'Il te faut un deuxième fauteuil pour embaucher (dans « Salons »).'}</p>`
  +L.map(e=>`<div class="art col"><div class="hd">${visage(e)}<span>${e.nom}<small>${TALENT[e.tal]} · ${PRESTA[e.spe][0].toLowerCase()} · ${eur(e.sal)} par jour</small>${etT(e.tal)}</span></div>${traitUI(e)}<div class="hd">${jg('Moral',e.mo,e.mo<30?'var(--neg)':'var(--acc)')}${lieu?'':jg('Fatigue',e.fa,e.fa>65?'var(--neg)':'var(--acc)')}${jg('Rapidité',e.vit*20,'var(--acc)')}</div><div class="row w">${e.tal<5?bE(`data-g="forme" data-v="${e.id}"`,150*e.tal*e.tal,'Former'):''}${bE(`data-g="prime" data-v="${e.id}"`,e.sal,'Prime')}${lieu||m.cr>=0?'':pill('repos',e.id,e.repos?'Au repos':'Repos',e.repos)}<button class="pill" data-g="vire" data-v="${e.id}">Renvoyer</button></div></div>`).join('')
  +`<h2>Candidatures</h2>`+m.cand.map(e=>`<div class="art">${visage(e)}<span>${e.nom}<small>${TALENT[e.tal]} · fort${e.h?'':'e'} en ${PRESTA[e.spe][0].toLowerCase()} · ${trN(e).toLowerCase()}<br>${eur(e.sal)} par jour</small>${etT(e.tal)}</span>${L.length<cap?bE(`data-g="embauche" data-v="${e.id}"`,e.sal,'Embaucher'):''}</div>`).join('')+'<p class="note">Les candidatures changent chaque jour. Plus ton niveau monte, plus elles sont bonnes.</p>'+fermG())}
function stockUI(){const m=S.m,b=manque(),f=FOURN[m.fo];if(ongSt==='v')return vitrineUI();ecran('stock',tete2('Stock')+ongletsStock()+`<div class="lab">Fournisseur</div><div class="row">${Object.keys(FOURN).map(k=>pill('fo',k,FOURN[k][0],m.fo===k)).join('')}</div><p class="note">${f[4]}.</p>${m.liv.length?`<div class="art"><span><b>Commandes en route</b>${[...new Set(m.liv.map(l=>l.j))].sort((a,b)=>a-b).map(j=>`<small>${j-S.jour<=1?'Demain matin':`Dans ${j-S.jour} jours`} : ${listeP(m.liv.filter(l=>l.j===j))}</small>`).join('')}<small>Elles s’ajoutent toutes seules à ton stock.</small></span></div>`:m.recu?`<div class="art"><span><b>Livraison reçue ce matin</b><small>${m.recu}</small></span></div>`:''}`
  +Object.keys(PRODUITS).map(k=>{const P=PRODUITS[k],q=b[k]||0,l=m.liv.filter(x=>x.k===k).reduce((a,x)=>a+x.n,0);return`<div class="art col"><div class="hd"><i style="background:${P[3]}"></i><span>${P[0]} : ${m.st[k]}<small style="${m.st[k]<q?'color:var(--neg);opacity:1':''}">Besoin aujourd’hui : ${q}${l?` · ${l} en livraison`:''}<br>Qualité ${m.ql[k]>.4?'luxe':m.ql[k]<-.4?'moyenne':'pro'}</small></span></div><div class="row w">${[5,20].map(n=>bE(`data-g="com" data-v="${k},${n}"`,round(P[1]*n*f[1]),'+'+n)).join('')}</div></div>`}).join('')
  +`<div class="art"><span>Commande automatique<small>Refait le stock chaque matin chez ton fournisseur.</small></span>${m.fl.auto?pill('autoc',1,m.auto?'Activée':'Arrêtée',m.auto):bE('data-g="acauto"',600)}</div><p class="note">S’il manque un produit, tu l’achètes en dépannage, 2,5 fois plus cher.</p>`+fermG())}
function prixUI(){const m=S.m;ecran('prix',tete2('Prix')+Object.keys(PRESTA).map(k=>{const P=PRESTA[k],c=cherte(k),t=c>1.2?['Trop cher','var(--neg)']:c>1.06?['Un peu cher','var(--acct)']:c<.85?['Très bon marché','var(--pos)']:['Prix juste','var(--pos)'];return`<div class="art"><span>${P[0]}<small>Prix moyen du quartier : ${eur(P[1])}</small><small style="color:${t[1]};opacity:1">${t[0]}</small></span><button class="pm" data-g="px" data-v="${k},-1" aria-label="Baisser">−</button><b class="pv">${eur(m.px[k])}</b><button class="pm" data-g="px" data-v="${k},1" aria-label="Monter">+</button></div>`}).join('')+`<div class="art"><span>Demain, environ <b>${demande(S.jour+1)} demandes</b> de rendez-vous<small>Ton niveau, ta déco et tes travaux permettent de monter les prix.</small></span></div><button class="pill" data-g="comptes">Voir les comptes</button>`+fermG())}
function pubUI(){const m=S.m,L=[...m.riv.map((x,i)=>[RIVAUX[i][0],x]),[S.nom||'Millionn’Hair',clamp(12+sqrt(S.rep)*4.6,5,100),1]].sort((a,b)=>b[1]-a[1]);ecran('pub',tete2('Publicité')+Object.keys(PUBS).map(k=>{const P=PUBS[k];return`<div class="art"><span>${P[0]}<small>+${round(P[3]*100)} % de demandes pendant ${P[2]} jours</small></span>${m.pub[k]?`<b>Encore ${m.pub[k]} j</b>`:niv()<P[4]?`<b>Niveau ${P[4]}</b>`:bE(`data-g="pubgo" data-v="${k}"`,P[1])}</div>`}).join('')+carteUI()+`<h2>La concurrence</h2><div class="art col">${L.map((x,i)=>`<div class="hd"><b style="width:20px">${i+1}</b><span class="jg"><small style="opacity:1">${esc(x[0])}</small><b class="jau"><i style="width:${x[1]}%;background:${x[2]?'var(--main)':'#a99aa6'}"></i></b></span></div>`).join('')}</div><p class="note">Les campagnes commencent à compter demain matin. Plus les autres salons sont populaires, moins tu as de demandes.</p>`+fermG())}
function salonsUI(){const m=S.m;ecran('salons',tete2('Salons')+`<div class="art"><i style="background:var(--main)"></i><span>${esc(S.nom||'Mon salon')}<small>${m.fau} fauteuil${m.fau>1?'s':''} sur 4 · loyer ${eur(loyer())} par jour</small></span>${m.fau<4?bE('data-g="fauteuil"',FAUT[m.fau],'+1 fauteuil'):'<b>Complet</b>'}</div>${travauxUI()}<h2>Ouvrir ailleurs</h2>`
  +VILLES.map((V,i)=>{const o=m.villes.includes(i),E=m.eq.filter(e=>e.l===i+1),h=m.bil&&m.bil.vil&&m.bil.vil.find(x=>x[0]===i);return`<div class="art"><i style="background:${['#7a8aa0','#2fa6c4','#c9992b','#b5313f','#e06a9c'][i]}"></i><span>${V[0]}<small>${o?`${E.length} sur 3 dans l’équipe${h?` · hier ${pour(h[1])}`:''}`:`Coiffures ${String(V[3]).replace('.',',')} fois plus chères · loyer ${eur(V[2])}`}</small></span>${o?`<span class="deux"><button class="pill" data-g="voir" data-v="${i+1}">Équipe</button>${E.length?`<button class="pill" data-g="visville" data-v="${i}">Visiter</button>`:''}</span>`:niv()<V[4]?`<b>Niveau ${V[4]}</b>`:bE(`data-g="ville" data-v="${i}"`,V[1])}</div>`}).join('')+'<p class="note">Un salon sans équipe coûte son loyer sans rien rapporter : embauche tout de suite.</p>'+fermG())}
const ligne=(t,v)=>v?`<div class="lg"><span>${t}</span><b style="color:${v<0?'var(--neg)':'var(--pos)'}">${pour(v)}</b></div>`:'';
const detail=c=>ligne('Coiffures',c.rec)+ligne('Pourboires',c.pb)+ligne('Vente de produits',c.ven||0)+ligne('Partenariats',c.res||0)+ligne('Autres salons',c.sls)+ligne('Bonus et objectifs',c.bonus)+ligne('Salaires',-c.sal)+ligne('Loyer',-c.loy)+ligne('Produits',-c.prod)+ligne('Publicité',-c.pub)+ligne('Achats et travaux',-c.inv)+ligne('Imprévus',-c.div)+ligne('Banque',-(c.ban||0)-(c.agio||0));
function bilanUI(){const b=S.m.bil;if(!b)return;ecran('bilan',`<h1>Bilan du ${JOURS[(b.j-1)%6].toLowerCase()}</h1><div class="art col"><div class="big" style="color:${b.net<0?'var(--neg)':'var(--pos)'}">${pour(b.net)}</div><small style="text-align:center">${b.cl} client${b.cl>1?'s':''}${b.cl?` · ${b.moy.toFixed(1).replace('.',',')} étoiles sur 5`:''}${b.perdu?` · ${b.perdu} sans place`:''}</small>${detail(b)}</div>${S.m.recu?`<div class="art"><span><b>Livraison de demain matin</b><small>${S.m.recu}</small></span></div>`:''}${b.news.map(t=>`<div class="art"><span>${t}</span></div>`).join('')}${b.av.map(a=>`<div class="art"><span>« ${a.t} »<small>${a.n}, coiffure par ${a.q}</small>${etT(a.st)}</span></div>`).join('')}<button class="go puls" data-g="demain">Jour suivant</button>`)}
function comptesUI(){const m=S.m,H=m.hist,mx=max(1,...H.map(h=>abs(h.net))),pr=PRETS.filter(p=>niv()>=p[1]).slice(-2);
  ecran('comptes',tete2('Comptes')+`<div class="art col"><b>Bénéfice par jour</b>${H.length?`<div class="bars">${H.map(h=>`<div><small>${eurC(h.net).replace('\u00a0€','').replace(' €','')}</small><i style="height:${max(3,abs(h.net)/mx*88)}px;background:${h.net<0?'var(--neg)':'var(--acc)'}"></i><small>J${h.j}</small></div>`).join('')}</div>`:'<small>Le graphique arrive après ta première journée.</small>'}</div>${m.bil?`<div class="art col"><b>Hier : ${pour(m.bil.net)}</b>${detail(m.bil)}</div>`:''}
  <h2>Banque</h2>${m.pret?`<div class="art"><span>Prêt en cours<small>Reste ${eur(m.pret.reste)}, ${eur(m.pret.ech)} par jour</small></span>${bE('data-g="rembourse"',m.pret.reste,'Rembourser')}</div>`:pr.map(p=>`<div class="art"><span>Emprunter ${eur(p[0])}<small>À rendre en 10 jours : ${eur(p[0]*1.15)}</small></span><button class="pill" data-g="prete" data-v="${p[0]}">Accepter</button></div>`).join('')}
  <h2>Avis des clients</h2>${m.avis.length?m.avis.slice(0,6).map(a=>`<div class="art"><span>« ${a.t} »<small>${a.n}, coiffure par ${a.q}</small>${etT(a.st)}</span></div>`).join(''):'<p class="note">Pas encore d’avis.</p>'}`+fermG())}
/* salle : qui travaille pendant ce créneau */
const enSalle=()=>{const m=S.m;return`<div class="lab" style="font-size:14px">${HEURES[max(0,m.cr)]} : en ce moment au salon</div><div class="sal">${[['moi','Moi'],...presents().map(e=>[e.id,e.nom])].map(([q,n])=>{const r=m.rdv.find(r=>r.c===m.cr&&r.q===q),e=emp(q);return`<button ${q!=='moi'&&r?`data-g="visite" data-v="${q}"`:'disabled'}>${q==='moi'?(S.face?`<img src="${S.face}" alt="">`:''):visage(e)}<b>${n}</b><small>${r?q==='moi'?r.p.nom:'Voir':'Libre'}</small></button>`}).join('')}</div>`};

/* ---- agenda : échanger et faire glisser ---- */
function echange(a,b){[a.c,b.c]=[b.c,a.c];[a.q,b.q]=[b.q,a.q];S.m.fl.place=1;snd('ok')}
let gl=null,glFin=0;
addEventListener('pointerdown',e=>{const b=ecr==='agenda'&&!$('dlg').hidden&&e.target.closest('#dlg [data-g=rsel]');const L=b&&b.closest('.apl');gl=b?{id:b.dataset.v,b,x:e.clientX,y:e.clientY,p:e.pointerId,L,s0:L?L.scrollLeft:0}:null},true);
addEventListener('pointermove',e=>{if(!gl||e.pointerId!==gl.p)return;if(!gl.g){const dx=e.clientX-gl.x,dy=e.clientY-gl.y;if(gl.def){gl.L.scrollLeft=gl.s0-dx;return}if(Math.hypot(dx,dy)<9)return;
  /* demandes à placer : de gauche à droite on fait défiler, vers le bas on déplace */
  if(gl.L&&abs(dx)>abs(dy)){if(e.pointerType==='mouse'){gl.def=1;return}gl=null;return}const r=gl.b.getBoundingClientRect();gl.g=document.createElement('div');gl.g.id='glisse';gl.g.innerHTML=`<b>${gl.b.querySelector('b').textContent}</b>`;gl.g.style.width=min(130,r.width)+'px';document.body.append(gl.g);gl.b.style.opacity=.35}
  gl.g.style.transform=`translate(${e.clientX}px,${e.clientY}px) translate(-50%,-85%)`;const c=cible(e);if(c!==gl.c){gl.c?.classList.remove('vise');c?.classList.add('vise');gl.c=c}},true);
const cible=e=>{const b=document.elementFromPoint(e.clientX,e.clientY)?.closest('.agd button');return b&&!b.disabled&&b.dataset.v!==gl.id?b:null};
function lache(e){if(!gl||e.pointerId!==gl.p)return;const q=gl;if(!q.g){gl=null;if(q.def)glFin=performance.now();return}const c=e.type==='pointerup'?cible(e):null;gl=null;q.g.remove();glFin=performance.now();const m=S.m,a=m.rdv.find(r=>r.id===q.id);
  if(a&&c){if(c.dataset.g==='case'){const[h,p]=c.dataset.v.split(',');if(!(+h===m.cr&&p==='moi'&&step>=0)){a.c=+h;a.q=p;m.fl.place=1;snd('ok')}}else{const b=m.rdv.find(r=>r.id===c.dataset.v);if(b)echange(a,b)}}m.sel=null;agendaUI();save()}
addEventListener('pointerup',lache,true);addEventListener('pointercancel',lache,true);

/* ---- actions ---- */
document.body.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(performance.now()-glFin<350&&ecr==='agenda'&&b.closest('#dlg')){e.stopImmediatePropagation();return}const d=b.dataset,m=S.m,v=d.v;
  const fini=f=>{e.stopImmediatePropagation();snd('tap');if(f)f();topUI();save()};
  if(b.id==='or'&&view!=='etape'&&view!=='setup')return fini(comptesUI);
  if(d.lieu)return fini(()=>{lieu=+d.lieu;equipeUI()});if(d.ong)return fini(()=>{ongSt=d.ong;stockUI()});if(d.pv)return fini(()=>{m.pv=+d.pv-1;vitrineUI()});if(d.carte)return fini(()=>{m.carte=d.carte;pubUI()});if(d.fo)return fini(()=>{m.fo=d.fo;stockUI()});if(d.autoc)return fini(()=>{m.auto=m.auto?0:1;stockUI()});
  if(d.repos)return fini(()=>{const x=emp(d.repos);x.repos=x.repos?0:1;if(x.repos)m.rdv.forEach(r=>{if(r.q===x.id&&!r.f){r.q='';r.c=-1}});equipeUI()});
  if(!d.g)return;const g=d.g,x=v&&emp(v);
  const A={agenda:agendaUI,equipe:()=>{lieu=0;equipeUI()},stock:stockUI,prix:prixUI,pub:pubUI,salons:salonsUI,comptes:comptesUI,boutique:()=>{ecr='';shop()},defis:defUI,carnet:carUI,reseau:reseauUI,atelier:atelierUI,...ACT(v,b),
    ouvre:()=>aPlacer().length&&casesLibres()?agendaUI():ouvreJour(),go:ouvreJour,vite:faireVite,choix:()=>choix(+v),
    demain:()=>{$('dlg').hidden=true;show('bureau')},
    rsel:()=>{const a=m.rdv.find(r=>r.id===m.sel),b=m.rdv.find(r=>r.id===v);if(a&&b&&a!==b&&b.c>=0){echange(a,b);m.sel=null}else m.sel=m.sel===v?null:v;agendaUI()},annule:()=>{m.sel=null;agendaUI()},vide:()=>{const d=max(0,m.cr);m.rdv.forEach(r=>{if(!r.f&&r.c>=d){r.c=-1;r.q=''}});m.sel=null;agendaUI()},auto:()=>{placeAuto();m.sel=null;m.fl.place=1;agendaUI()},retire:()=>{const r=m.rdv.find(r=>r.id===m.sel);if(r){r.c=-1;r.q=''}m.sel=null;agendaUI()},
    case:()=>{const[c,q]=v.split(','),r=m.rdv.find(r=>r.id===m.sel)||aPlacer().sort((a,b)=>abs(a.v-c)-abs(b.v-c))[0];if(r&&!(+c===m.cr&&q==='moi'&&step>=0)){r.c=+c;r.q=q;m.sel=null;m.fl.place=1}agendaUI()},
    embauche:()=>{const k=m.cand.find(e=>e.id===v),cap=lieu?3:m.fau-1;if(!k||S.or<k.sal||equipe(lieu).length>=cap)return;paieG(k.sal,'inv');m.cand=m.cand.filter(e=>e!==k);k.l=lieu;affinites(k);m.eq.push(k);k.ph='';snd('ok');equipeUI()},
    forme:()=>{const c=150*x.tal*x.tal;if(S.or<c||x.tal>4)return;paieG(c,'inv');x.tal++;x.ex=0;x.sal+=15;x.mo=min(100,x.mo+8);m.fl.forme=1;snd('ok');equipeUI()},
    prime:()=>{if(S.or<x.sal)return;paieG(x.sal,'inv');x.mo=min(100,x.mo+22);snd('ok');equipeUI()},
    vire:()=>ecran('vire',`<h1>Renvoyer ${x.nom} ?</h1><div class="art"><span>Tu lui dois une indemnité de ${eur(x.sal)}. Le moral du reste de l’équipe baissera un peu.</span></div><button class="go" data-g="vireok" data-v="${v}">Oui, renvoyer</button><button class="go" data-g="retoureq" style="background:var(--ink)">Annuler</button>`),retoureq:()=>equipeUI(),
    vireok:()=>{paieG(x.sal,'inv');m.eq=m.eq.filter(e=>e!==x);m.eq.forEach(e=>{if(e.l===x.l)e.mo=max(0,e.mo-8)});m.rdv.forEach(r=>{if(r.q===x.id&&!r.f){r.q='';r.c=-1}});equipeUI()},
    com:()=>{const[k,n]=v.split(',');if(commande(k,+n)){snd('ok');const d=FOURN[m.fo][2];annonce(`${PRODUITS[k][0]} +${n} : ${d?d>1?'livré dans 2 jours':'livré demain matin':'ajouté au stock'}`)}stockUI()},acauto:()=>{if(S.or<600)return;paieG(600,'inv');m.fl.auto=1;m.auto=1;snd('ok');stockUI()},
    px:()=>{const[k,s]=v.split(',');m.px[k]=clamp(m.px[k]+s*(PRESTA[k][1]>50?5:2),round(PRESTA[k][1]*.4),PRESTA[k][1]*3);m.fl.prix=1;prixUI()},
    pubgo:()=>{const P=PUBS[v];if(S.or<P[1]||m.pub[v]||niv()<P[4])return;paieG(P[1],'pub');m.pub[v]=P[2]+1;m.fl.pub=1;snd('ok');pubUI()},
    fauteuil:()=>{const c=FAUT[m.fau];if(m.fau>3||S.or<c)return;paieG(c,'inv');m.fau++;snd('ok');annonce('Nouveau fauteuil installé !');salonsUI()},
    ville:()=>{const V=VILLES[+v];if(m.villes.includes(+v)||S.or<V[1]||niv()<V[4])return;paieG(V[1],'inv');m.villes.push(+v);snd('ok');annonce(`Ton salon ouvre : ${V[0]} !`);salonsUI()},voir:()=>{lieu=+v;equipeUI()},
    prete:()=>{if(m.pret)return;const n=+v;S.or+=n;m.or0+=n;m.pret={reste:round(n*1.15),ech:round(n*.115)};snd('ok');comptesUI()},rembourse:()=>{if(!m.pret||S.or<m.pret.reste)return;S.or-=m.pret.reste;m.or0-=m.pret.reste;m.pret=null;snd('ok');comptesUI()}}[g];
  if(A)fini(A)},true);

/* comptoir, caisse et billets : la pile grandit avec ta fortune */
const comptoir=new THREE.Group();hall.add(comptoir);const billets=[];{const y=FL+.0,z=3.0,v=M('#0e7c5a',.45);mesh(rbox(5.4,5.5,1.3,.2),wall2,comptoir,0,y+3.6,z);for(let i=-3;i<4;i++)mesh(rbox(.56,4.4,.12,.05),panM,comptoir,i*.72,y+3.4,z+.68);mesh(rbox(5.8,.24,1.8,.1),marbM,comptoir,0,y+6.4,z);
  const c=new THREE.Group();c.position.set(-1.65,y+6.52,z);comptoir.add(c);mesh(rbox(1.25,.42,1.05,.08),gold,c,0,.22,0);const t=mesh(rbox(1.05,.62,.16,.06),M('#2b2228',.35),c,0,.78,-.12);t.rotation.x=-.28;mesh(rbox(.86,.42,.05,.04),new THREE.MeshBasicMaterial({color:new THREE.Color(.35,1.1,.75)}),c,0,.80,-.02).rotation.x=-.28;for(let i=0;i<9;i++)mesh(rbox(.13,.07,.1,.02),blanc,c,(i%3-1)*.24,.45,.18+(i/3|0)*.15);
  for(let i=0;i<30;i++){const q=i/6|0,g=new THREE.Group();g.position.set([.2,1.1,2.0,.65,1.55][q],y+6.57+(i%6)*.115,z+(q>2?.42:-.22));g.rotation.y=((i*37)%11-5)*.025;mesh(rbox(.72,.10,.36,.03),v,g);mesh(rbox(.16,.108,.372,.03),blanc,g);comptoir.add(g);billets.push(g)}}
function comptoirMaj(on){comptoir.visible=!!on;const n=clamp(round(Math.log(max(500,fortune())/500)/Math.log(2000)*30),1,30);billets.forEach((b,i)=>b.visible=i<n)}
const marbT=marbM.map;
/* ====================================================================
   PLUS : caractères, visites, travaux, vitrine, carte, réseau, atelier
   ==================================================================== */
/* ---- caractères et affinités ---- */
const TRAITS={perf:['Perfectionniste','Soigne chaque détail, mais se fatigue plus vite et refuse les passages sans rendez-vous.'],douce:['Chaleureuse','Tout le monde l’adore : +1 réputation à chaque coiffure.'],retard:['Souvent en retard','Rate parfois le début de son rendez-vous de 9h. Évite ce créneau.'],diva:['Diva','Brille sur les couleurs et les relookings, mais son moral baisse vite.'],zen:['Zen','Se fatigue deux fois moins.'],speed:['Speedy','Prend beaucoup de passages, au détriment des détails.'],mentor:['Pédagogue','Fait progresser les autres deux fois plus vite.']};
const trN=e=>{const n=(TRAITS[e.tr]||TRAITS.zen)[0];return e.h?n.replace('Chaleureuse','Chaleureux'):n};const cleR=(a,b)=>[a,b].sort().join('|'),relE=(a,b)=>S.m.rel[cleR(a.id,b.id)]||0;
function affinites(k){equipe(k.l).forEach(x=>{if(x===k)return;const t=R();S.m.rel[cleR(k.id,x.id)]=t<.30?-1:t<.55?1:0})}
const voisins=(e,r)=>S.m.rdv.filter(x=>x!==r&&x.c===r.c&&x.q&&x.q!=='moi'&&x.q!==e.id).map(x=>emp(x.q)).filter(Boolean);
function humeurEq(e,r,k){let s={perf:.5,speed:-.35,douce:.1}[e.tr]||0;if(e.tr==='diva'&&(k==='couleur'||k==='grand'))s+=.8;if(r.tard)s-=1.1;voisins(e,r).forEach(x=>{const q=relE(e,x);if(q<0){s-=.6;e.mo=max(0,e.mo-3)}else if(q>0)s+=.3});return s}
function retards(){for(const r of S.m.rdv)if(r.c===0&&r.q!=='moi'){const e=emp(r.q);if(e&&e.tr==='retard'&&R()<.55){r.tard=1;S.m.news=(S.m.news||[]).concat(`${e.nom} est arrivé${e.h?'':'e'} en retard, ${r.p.nom} a attendu.`)}}}
function traitUI(e){const l=equipe(e.l).filter(x=>x!==e&&relE(e,x)),t=TRAITS[e.tr]||TRAITS.zen;return`<div class="tra"><b>${trN(e)}</b> ${t[1]}${l.map(x=>`<br>${relE(e,x)>0?`S’entend très bien avec ${x.nom}.`:`Ne supporte pas ${x.nom}.`}`).join('')}</div>`}
function alertesAg(){const L=presents(),o=[];L.forEach((a,i)=>L.slice(i+1).forEach(b=>{if(relE(a,b)<0){const n=[0,1,2,3,4,5].filter(c=>[a,b].every(x=>S.m.rdv.some(r=>r.c===c&&r.q===x.id&&!r.f)));if(n.length)o.push(`${a.nom} et ${b.nom} ne se supportent pas et travaillent ensemble à ${n.map(c=>HEURES[c]).join(', ')}.`)}}));L.filter(e=>e.tr==='retard'&&S.m.rdv.some(r=>r.c===0&&r.q===e.id&&!r.f)).forEach(e=>o.push(`${e.nom} risque d’être en retard à 9h.`));return o.length?`<div class="art col">${o.map(t=>`<span>${t}</span>`).join('')}</div>`:''}

/* ---- visite : on va voir l'équipe travailler ---- */
const assist=new THREE.Group();scene.add(assist);assist.visible=false;let astId='',astT=null,astB=[];
function figer(e){const p=persoDe(e);load(p,'hall');let n=0;while(tickHair(.5)&&n++<40);const C=new Map(),vari=[skinM,faceM,robM,rob2M,panH,shoeM,capM,paiM],cm=m=>{if(!vari.includes(m))return m;if(C.has(m))return C.get(m);const c=m.clone();c.onBeforeCompile=m.onBeforeCompile;if(m.map&&(m===faceM||m===robM)){const v=document.createElement('canvas');v.width=v.height=m===faceM?1024:512;v.getContext('2d').drawImage(m.map.image,0,0);c.map=new THREE.CanvasTexture(v);c.map.encoding=THREE.sRGBEncoding;c.map.wrapS=c.map.wrapT=m.map.wrapS}C.set(m,c);return c};
  const g=new THREE.Group();const cp=(o,par)=>{if(!o.visible||o.userData.bras||FH&&o===FH.m||o.isInstancedMesh)return;let q;if(o===hair){const ge=new THREE.BufferGeometry();ge.setIndex(hg.index);for(const k in hg.attributes){const a=hg.attributes[k];ge.setAttribute(k,['position','normal','aT','aC','aS','aW'].includes(k)?new THREE.BufferAttribute(a.array.slice(),a.itemSize):a)}q=new THREE.Mesh(ge,hairMat);q.frustumCulled=false;q.userData.jet=1}else if(o.isMesh)q=new THREE.Mesh(o.geometry,cm(o.material));else q=new THREE.Group();q.position.copy(o.position);q.quaternion.copy(o.quaternion);q.scale.copy(o.scale);q.castShadow=o.castShadow;q.receiveShadow=o.receiveShadow;par.add(q);if(o===corps)q.userData.corps=1;o.children.forEach(c=>cp(c,q))};
  cp(body,g);const co=g.children[0].children.find(q=>q.userData.corps),sk=cm(skinM),ro=cm(robM),h=e.h;astB=[];
  for(const s of[-1,1]){const b=new THREE.Group();b.position.set(s*(h?1.06:1.0),h?-2.38:-2.22,0);co.add(b);astB.push(b);const c=[-s*.10,-.05,2.35],m=[s*.42,-.85,1.05];mesh(limb([[0,0,0],[m[0]*.8,m[1]*.75,m[2]*.5],m,[c[0]*.6+m[0]*.4,-.38,1.8],c],h?[.35,.33,.28,.23,.19]:[.29,.26,.22,.18,.16],20),ro,b);const k=mesh(sph(.17),sk,b,c[0],c[1],c[2]+.12);k.scale.set(.8,.75,1.3);for(let i=0;i<4;i++)mesh(limb([[c[0]-.12+i*.08,c[1]+.02,c[2]+.2],[c[0]-.12+i*.08,c[1]-.01,c[2]+.42],[c[0]-.10+i*.07,c[1]-.12,c[2]+.52]],[.045,.04,.026],8),sk,b);
    if(s>0){const t=T3.secher.clone(true);t.visible=true;t.scale.setScalar(.95);t.position.set(c[0],c[1]+.55,c[2]+.55);t.rotation.y=PI;b.add(t);astT=t}else{const t=T3.demeler.clone(true);t.visible=true;t.scale.setScalar(.62);t.position.set(c[0]+.05,c[1]+.35,c[2]+.60);t.rotation.set(-1.2,0,0);b.add(t)}}
  return g}
function assistant(e){if(astId===e.id&&assist.children.length)return;assist.traverse(o=>{if(o.userData.jet)o.geometry.dispose()});assist.clear();assist.add(figer(e));astId=e.id;assist.position.set(2.45,-.50,-.35);assist.rotation.y=-1.62}
function animAssist(dt){if(!assist.visible||!astB.length||calm)return;const t=clk;astB[1].rotation.x=sin(t*2.1)*.07;astB[1].rotation.y=sin(t*1.3)*.08;astB[0].rotation.x=-.03+sin(t*1.7+1)*.09;assist.rotation.z=sin(t*.9)*.008}
let visQ='';const postes=()=>S.m.rdv.filter(r=>r.c===S.m.cr&&r.q!=='moi'&&emp(r.q));
const PHR={perf:'« Encore un millimètre… »',douce:'« Et tes vacances, alors ? »',retard:'« Désolée, le métro… »',diva:'« Regarde-moi ce travail. »',zen:'« On respire, tout va bien. »',speed:'« Suivante ! Non ? Déjà ? »',mentor:'« Tu vois, le geste est là. »'};
function visiteUI(){const L=postes(),r=L.find(r=>r.q===visQ)||L[0];if(!r)return show('accueil');visQ=r.q;const e=emp(r.q),p=coiffe({...r.p,src:{...r.p.src},et:r.p.et});assistant(e);p.st.forEach(s=>s.kn=0);yawT=PI;load(p,'salon');setCam('vst');assist.visible=true;
  const c=r.p.et.includes('decolorer')?'décolore':r.p.et.includes('couleur')?'colore':r.p.et.includes('couper')?'coupe':'coiffe';
  $('cons').innerHTML=`<div class="tags"><span class="tag">${HEURES[S.m.cr]}</span><span class="tag">${trN(e)}</span></div><div class="t">${e.nom} ${c} ${r.p.nom}</div><p>${(PHR[e.tr]||'').replace('Désolée',e.h?'Désolé':'Désolée')}</p>${voisins(e,r).some(x=>relE(e,x)<0)?'<p class="eq">L’ambiance est tendue avec l’équipe à côté.</p>':''}`;
  $('bas').innerHTML=`<div class="hd">${jg('Moral',e.mo,'var(--acc)')}${jg('Fatigue',e.fa,e.fa>65?'var(--neg)':'var(--acc)')}</div><div class="row w"><button class="pill" data-g="conseil" ${r.conseil?'disabled style="opacity:.5"':''}>${r.conseil?'Conseil donné':'Donner un conseil'}</button><button class="pill" data-g="encour" ${S.m.enc[e.id]?'disabled style="opacity:.5"':''}>${S.m.enc[e.id]?`Encouragé${e.h?'':'e'}`:'Encourager'}</button></div><div id="act"><button class="pill" data-g="retsalle">Retour</button>${L.length>1?'<button class="go" data-g="suivposte">Fauteuil suivant</button>':''}</div>`}

/* ---- visite des autres villes ---- */
let vilI=0,vilE=0;
const VUES=[(x,W,H,so)=>{/* gare */ciel(x,W,H,so?['#1b2436','#4a4a5e']:['#a9b8c6','#e4ddd0']);x.fillStyle=so?'#2a2c38':'#8d8478';x.fillRect(0,H*.42,W,H*.3);x.beginPath();x.arc(W/2,H*.42,W*.40,PI,0);x.fill();x.fillStyle=so?'#e9c98a':'#dfe8ec';for(let i=0;i<9;i++){x.save();x.beginPath();x.arc(W/2,H*.42,W*.35,PI,0);x.clip();x.fillRect(W*.15+i*W*.079,0,W*.062,H*.42);x.restore()}x.fillStyle='#f6f0e2';x.beginPath();x.arc(W/2,H*.31,34,0,7);x.fill();x.strokeStyle='#2a2422';x.lineWidth=5;x.stroke();x.beginPath();x.moveTo(W/2,H*.31-20);x.lineTo(W/2,H*.31);x.lineTo(W/2+14,H*.31+8);x.stroke();for(const s of[0,1]){x.fillStyle=s?'#7a2e35':'#2f4a6b';x.fillRect(s?W*.58:-20,H*.60,W*.46,H*.16);x.fillStyle='#f2e3b8';for(let i=0;i<4;i++)x.fillRect((s?W*.61:8)+i*52,H*.63,36,34)}},
(x,W,H,so)=>{/* mer */ciel(x,W,H,so?['#141c38','#7a4a5e']:['#8fc4e0','#f6e2c6']);x.fillStyle=so?'#f3d9a0':'#fff4d6';x.beginPath();x.arc(W*.74,H*.30,40,0,7);x.fill();x.fillStyle=so?'#1f3a55':'#3f93b0';x.fillRect(0,H*.46,W,H*.2);x.strokeStyle='#ffffff66';x.lineWidth=3;for(let i=0;i<14;i++){const y=H*(.48+i*.012),a=(i*97)%W;x.beginPath();x.moveTo(a,y);x.lineTo(a+60,y);x.stroke()}x.fillStyle=so?'#8a765c':'#e8d3a6';x.fillRect(0,H*.65,W,H*.35);x.fillStyle='#fff';for(const[a,b]of[[70,.45],[400,.47]]){x.beginPath();x.moveTo(a,H*b);x.lineTo(a+34,H*b);x.lineTo(a,H*b-70);x.fill()}for(const a of[30,W-50]){x.strokeStyle='#6b4a30';x.lineWidth=13;x.beginPath();x.moveTo(a,H*.8);x.quadraticCurveTo(a+12,H*.5,a+24,H*.30);x.stroke();x.fillStyle=so?'#24473a':'#3d7a52';for(let i=0;i<7;i++){x.save();x.translate(a+24,H*.30);x.rotate(i/7*6.28);x.beginPath();x.ellipse(44,0,48,10,.3,0,7);x.fill();x.restore()}}},
(x,W,H,so)=>{/* avenue */ciel(x,W,H,so?['#1a1c34','#6a4a5a']:['#a8c4da','#f3dcc2']);x.fillStyle=so?'#5a5048':'#d9cbb2';x.fillRect(W*.34,H*.30,W*.32,H*.26);x.fillStyle=so?'#2b2636':'#c4dcea';x.beginPath();x.moveTo(W*.43,H*.56);x.lineTo(W*.43,H*.42);x.arc(W*.5,H*.42,W*.07,PI,0);x.lineTo(W*.57,H*.56);x.fill();for(const s of[-1,1]){x.fillStyle=so?'#3f3a40':'#cdbfa6';x.beginPath();x.moveTo(W/2+s*W*.5,H*.16);x.lineTo(W/2+s*W*.22,H*.36);x.lineTo(W/2+s*W*.22,H*.58);x.lineTo(W/2+s*W*.5,H*.74);x.fill();x.fillStyle=so?'#f0cf8a':'#8fa3b0';for(let i=0;i<4;i++)for(let j=0;j<5;j++)x.fillRect(W/2+s*(W*.26+i*32)-8,H*(.34-i*.03)+j*H*(.055+i*.01),15,24);for(let i=0;i<4;i++){x.fillStyle=so?'#2f4a3a':'#5f8a5a';x.beginPath();x.arc(W/2+s*(W*.17+i*i*17+i*16),H*(.55+i*.03),22+i*11,0,7);x.fill()}}x.fillStyle=so?'#38343c':'#b3aaa0';x.beginPath();x.moveTo(W*.46,H*.58);x.lineTo(W*.54,H*.58);x.lineTo(W,H);x.lineTo(0,H);x.fill()},
(x,W,H,so)=>{/* Londres */ciel(x,W,H,so?['#141a2c','#4a4658']:['#a7b1ba','#dcd8d0']);x.fillStyle=so?'#4a4034':'#b69a6e';x.fillRect(W*.10,H*.20,56,H*.46);x.beginPath();x.moveTo(W*.10-6,H*.20);x.lineTo(W*.10+28,H*.07);x.lineTo(W*.10+62,H*.20);x.fill();x.fillStyle='#f7efd8';x.beginPath();x.arc(W*.10+28,H*.25,21,0,7);x.fill();x.strokeStyle='#2a2422';x.lineWidth=3;x.stroke();x.fillStyle=so?'#3a3540':'#9b9288';x.fillRect(W*.24,H*.48,W*.8,H*.18);for(const a of[.72,.88]){x.fillRect(W*a,H*.28,34,H*.34);x.beginPath();x.moveTo(W*a-4,H*.28);x.lineTo(W*a+17,H*.20);x.lineTo(W*a+38,H*.28);x.fill()}x.strokeStyle=so?'#6f87a0':'#6a8aa6';x.lineWidth=7;x.beginPath();x.moveTo(W*.60,H*.52);x.quadraticCurveTo(W*.68,H*.40,W*.74,H*.32);x.stroke();x.fillStyle=so?'#22303e':'#7d929c';x.fillRect(0,H*.64,W,H*.36);x.fillStyle='#b5282e';x.fillRect(W*.62,H*.58,96,64);x.fillStyle='#f4e8c8';for(let i=0;i<4;i++){x.fillRect(W*.62+8+i*22,H*.58+8,16,16);x.fillRect(W*.62+8+i*22,H*.58+34,16,16)}},
(x,W,H,so)=>{/* Tokyo */ciel(x,W,H,so?['#160f2e','#7a2e5e']:['#b8b4d0','#f3cdc6']);x.fillStyle=so?'#c8503a':'#d0603f';x.beginPath();x.moveTo(W*.20,H*.10);x.lineTo(W*.20+66,H*.66);x.lineTo(W*.20-66,H*.66);x.fill();x.fillStyle='#f6ead8';for(const b of[.24,.38,.52])x.fillRect(W*.20-14-(b*60),H*b,28+b*120,9);for(let i=0;i<11;i++){const a=(i*61)%W,h=H*(.16+((i*37)%10)/40);x.fillStyle=so?['#1f1a38','#2a2146','#191430'][i%3]:['#8c86a8','#a39bb8','#7a7698'][i%3];x.fillRect(a,H*.68-h,62,h);x.fillStyle=so?['#ff5f9e','#5fd8e8','#f3c95f'][i%3]:'#e8e2f0';for(let j=0;j<6;j++)if((i+j)%3)x.fillRect(a+9+(j%2)*26,H*.68-h+14+(j>>1)*26,16,12)}for(const[a,c,h]of[[W*.62,'#ff5f9e',130],[W*.80,'#5fd8e8',160]]){x.fillStyle=c;x.fillRect(a,H*.36,30,h);x.fillStyle='#fff';for(let j=0;j<4;j++)x.fillRect(a+8,H*.36+12+j*28,14,12)}x.fillStyle=so?'#241c38':'#8f88a0';x.fillRect(0,H*.67,W,H*.33)}];
const ciel=(x,W,H,c)=>{const g=x.createLinearGradient(0,0,0,H*.7);g.addColorStop(0,c[0]);g.addColorStop(1,c[1]);x.fillStyle=g;x.fillRect(0,0,W,H)};
function villeUI(){const V=VILLES[vilI],E=equipe(vilI+1);if(!E.length)return show('bureau');vilE%=E.length;const e=E[vilE];yawT=.12;load(persoDe(e),'hall');fete(null);setCam('hall');
  mur2T.redraw((x,W)=>{x.save();x.scale(1,.583);VUES[vilI](x,W,W/.583,sombreOn());x.strokeStyle=sombreOn()?'#15120f':'#efe7da';x.lineWidth=12;x.beginPath();x.moveTo(W/2,0);x.lineTo(W/2,W/.583);x.moveTo(0,W*.78);x.lineTo(W,W*.78);x.stroke();x.restore()});
  const h=S.m.bil&&S.m.bil.vil&&S.m.bil.vil.find(x=>x[0]===vilI);
  $('cons').innerHTML=`<div class="tags"><span class="tag">Salon ${V[0]}</span></div><div class="t">${e.nom}</div><p>${TALENT[e.tal]} · ${trN(e).toLowerCase()} · ${eur(e.sal)} par jour</p>${h?`<p class="eq">Hier, ce salon a fait ${pour(h[1])}</p>`:''}`;
  $('bas').innerHTML=`<div class="hd">${jg('Moral',e.mo,'var(--acc)')}${jg('Talent',e.tal*20,'var(--acc)')}</div><div id="act"><button class="pill" data-g="salonsret">Retour</button>${E.length>1?'<button class="go" data-g="suivville">Personne suivante</button>':''}</div>`}

/* ---- travaux : le salon évolue ---- */
const LOCAUX=[,['Petit local','Peinture simple et néons',0,1],['Salon chic','Laiton, plantes et miroir éclairé',2500,2],['Salon de luxe','Marbre, lustre et appliques dorées',15000,4]];
const travauxUI=()=>{const l=S.m.loc,n=LOCAUX[l+1];return`<div class="art"><i style="background:${['','#a9a39a','#a57c3b','#d9c48f'][l]}"></i><span>${LOCAUX[l][0]}<small>${n?`Travaux : ${n[0].toLowerCase()}. ${n[1]}. Plus de clientes et des prix plus hauts.`:LOCAUX[l][1]+'. Tu as le plus beau salon de la ville.'}</small></span>${n?niv()<n[3]?`<b>Niveau ${n[3]}</b>`:bE('data-g="travaux"',n[2],'Rénover'):'<b>Au maximum</b>'}</div>`};
const luxe=new THREE.Group(),luxeS=new THREE.Group();hall.add(luxe);salon.add(luxeS);
{const amp=new THREE.MeshBasicMaterial({color:new THREE.Color(2.6,2.0,1.35)}),lus=(g,x,y,z,k)=>{const q=new THREE.Group();q.position.set(x,y,z);q.scale.setScalar(k);g.add(q);mesh(cyl(.03,.03,5),gold,q,0,3,0);[[1.5,0,14],[1.0,.55,9],[.5,1.0,5]].forEach(([r,h,n])=>{mesh(new THREE.TorusGeometry(r,.05,8,48),gold,q,0,h,0).rotation.x=PI/2;for(let i=0;i<n;i++){const a=i/n*6.283;mesh(sph(.09,10,8),amp,q,cos(a)*r,h+.16,sin(a)*r,0);const d=mesh(new THREE.OctahedronGeometry(.09),silver,q,cos(a)*r,h-.2,sin(a)*r,0);d.scale.y=1.7}})};
 lus(luxe,0,2.5,-2.2,1);
 for(const s of[-1,1]){mesh(cyl(.42,.42,16,28),marbM,luxe,s*4.35,-4,-3.9);mesh(cyl(.52,.46,.4,28),gold,luxe,s*4.35,-11.6,-3.9);const w=new THREE.Group();w.position.set(s*4.35,-1.6,-3.35);luxe.add(w);mesh(cyl(.10,.16,.5,16),gold,w);mesh(sph(.24,18,14),amp,w,0,.42,0,0);
  mesh(rbox(.10,15,.10,.03),gold,luxeS,s*3.72,-3,-5.92);mesh(rbox(.10,15,.10,.03),gold,luxeS,s*6.6,-3,-5.92)}}
function decorNiveau(so,C){const l=S.m?S.m.loc:2;luxe.visible=luxeS.visible=l>2;AMP.forEach(a=>{a[0].visible=a[1].visible=l>1});PLH.forEach((p,i)=>p.visible=l>1);jun.forEach(p=>p.visible=l>1);marbM.map=l>1?marbT:null;marbM.color.set(l>1?'#ffffff':so?'#4a4e52':'#bdb6aa');marbM.roughness=l>1?.16:.6;marbM.needsUpdate=true;
  if(l<2){gold.color.copy(LIN(so?'#6f7378':'#8d8980'));gold.roughness=.55;tubeM.color.setRGB(...(so?[.9,.95,1.0]:[1.15,1.15,1.1]));if(!S.deco.sol)floorT.redraw((x,W)=>{x.fillStyle=so?'#3a3f44':'#c9c3b8';x.fillRect(0,0,W,W);x.fillStyle=so?'#33383d':'#bfb8ac';for(let i=0;i<4;i++)for(let j=0;j<4;j++)if((i+j)%2)x.fillRect(i*W/4,j*W/4,W/4,W/4)})}
  if(l>2){const vein=(x,W,a)=>{sd=23;for(let i=0;i<22;i++){let u=rnd()*W,v=rnd()*W,g=.7+rnd()*.35;x.strokeStyle=(so?['#c8a566','#5a6a68','#7f8f8c']:['#b99a68','#a8a096','#c4bbae'])[i%3]+a;x.lineWidth=i%5?1.2:3;x.beginPath();x.moveTo(u,v);for(let j=0;j<18;j++){g+=(rnd()-.5)*.36;u+=cos(g)*W/28;v+=sin(g)*W/28;x.lineTo(u,v)}x.stroke()}};
    mur2T.redraw((x,W)=>{const g=x.createLinearGradient(0,0,W,W);g.addColorStop(0,so?'#16302e':'#f1ece2');g.addColorStop(1,so?'#0d1f1f':'#d9d0c0');x.fillStyle=g;x.fillRect(0,0,W,W);vein(x,W,'70')});if(!S.deco.mur)murT.redraw((x,W)=>{const g=x.createLinearGradient(0,0,0,W);g.addColorStop(0,so?'#0c1a1b':'#cfc5b4');g.addColorStop(.5,so?'#1d3635':'#efe9de');g.addColorStop(1,so?'#0a1415':'#c4b9a6');x.fillStyle=g;x.fillRect(0,0,W,W);vein(x,W,'55')});
    if(!S.deco.sol)floorT.redraw((x,W)=>{x.fillStyle=so?'#1c2323':'#e9e3d8';x.fillRect(0,0,W,W);vein(x,W,'60');x.strokeStyle=so?'#0d1212':'#b9ad98';x.lineWidth=5;x.strokeRect(0,0,W,W)})}}

/* ---- vitrine : revente de produits ---- */
const VENTE={sh:['Shampoing',6,14],mq:['Masque',9,22],br:['Brosse',8,19],pa:['Parfum pour cheveux',14,34]};let ongSt='s';
const ongletsStock=()=>`<div class="row">${pill('ong','s','Réserve',ongSt==='s')}${pill('ong','v','Vitrine',ongSt==='v')}</div>`,coutV=k=>VENTE[k][1]*(S.m.marque?.65:1),prixV=k=>round(VENTE[k][2]*[.8,1,1.35][S.m.pv]*(S.m.marque?1.25:1));
function vend(st){const m=S.m,l=Object.keys(VENTE).filter(k=>m.vit[k]>0);if(!l.length||st<3||R()>(.10+.07*st)*[1.5,1,.55][m.pv])return;const k=pick(l),g=prixV(k);m.vit[k]--;m.cpt.ven+=g;S.or+=g}
function vitrineUI(){const m=S.m;ecran('stock',tete2('Stock')+ongletsStock()+`<p class="note">Une cliente contente repart souvent avec un produit.</p><div class="lab">Prix en vitrine</div><div class="row">${['Doux','Normal','Élevé'].map((t,i)=>pill('pv',i+1,t,m.pv===i)).join('')}</div>`+Object.keys(VENTE).map(k=>`<div class="art"><span>${VENTE[k][0]}${m.marque?` « ${esc(m.marque)} »`:''} : ${m.vit[k]||0}<small>Vendu ${eur(prixV(k))}</small></span>${bE(`data-g="vitr" data-v="${k}"`,round(coutV(k)*10),'+10')}</div>`).join('')
  +`<h2>Ta marque</h2>${m.marque?`<div class="art"><span>${esc(m.marque)}<small>Tes produits te coûtent moins cher et se vendent plus cher.</small></span></div>`:`<div class="art col"><span>Lance ta propre gamme<small>Produits 35 % moins chers à fabriquer, vendus 25 % plus cher.</small></span>${niv()<4?'<b>Niveau 4</b>':`<input id="mnom" maxlength="14" autocomplete="off" placeholder="Nom de ta marque" aria-label="Nom de ta marque">${bE('data-g="marque"',8000,'Lancer')}`}</div>`}`+fermG())}

/* ---- carte de fidélité ---- */
const CARTES={non:['Pas de carte',0,0,''],dix:['−10 % à la 5e visite',.08,.02,'Coûte peu, attire un peu.'],soin:['Un soin offert',.14,.04,'Plus de monde, un peu moins de recettes.'],coupe:['Une coupe offerte',.22,.075,'Le salon se remplit, mais chaque coiffure rapporte moins.']};
function carteUI(){const m=S.m,f=Object.values(S.fid).filter(x=>x.st>=4).sort((a,b)=>b.v-a.v).slice(0,3);return`<h2>Carte de fidélité</h2><div class="row w">${Object.keys(CARTES).map(k=>pill('carte',k,CARTES[k][0],m.carte===k)).join('')}</div><p class="note">${m.carte==='non'?'Choisis une récompense pour faire revenir les clientes.':`+${round(CARTES[m.carte][1]*100)} % de demandes. ${CARTES[m.carte][3]}`}</p>${f.length?`<div class="art col">${f.map(x=>`<div class="lg"><span>${x.nom}</span><b>${x.v} visite${x.v>1?'s':''}</b></div>`).join('')}</div>`:''}`}

/* ---- réseau de photos ---- */
const renom=()=>.055*max(0,Math.log10(max(40,S.m.foll))-1.6),fk=n=>n>=1e6?(n/1e6).toFixed(1).replace('.',',')+' M':n>=1e4?round(n/1000)+' k':round(n).toLocaleString('fr-FR');
const LEG=[['Avant / après','Le travail parle tout seul.'],['Coulisses','Trois heures debout, zéro regret.'],['Promo','Il reste des places demain !']],COMP=['Je veux la même !','Elle est où, l’adresse ?','Sublime.','La couleur, j’en rêve.','Trop fort l’avant / après','Vous prenez sans rendez-vous ?','Ma prochaine coupe, c’est ça.'],COMN=['Euh… elle a payé pour ça ?','Rendez-lui ses cheveux.','Mon chien a la même.','J’ai mal pour elle.','Prévenez les pompiers.'],PSEU=['lea.mrt','ines_off','chloebtx','nour.k','mila.paris','sofiaaa','jade.r','tom_coif','awa.d','emma.lgr'];
function tendance(){const m=S.m;if(!m.tend||m.tend.j!==floor(S.jour/3)){const c=R()<.5;m.tend={j:floor(S.jour/3),k:c?'c':'s',v:c?pick(COL.slice(3,11))[0]:pick(styD())[0]}}return m.tend}
const tendT=()=>{const t=tendance();return t.k==='c'?`les cheveux en ${t.v.toLowerCase()}`:lab(STY,t.v)[1].toLowerCase()};
function nuitReseau(){const m=S.m;m.pj=0;if(!m.posts)return;tendance();for(const p of m.posts.slice(0,3)){const g=round(p.l*.08*R());p.l+=g;m.foll+=round(g*.05)}
  if(m.foll>=1000&&R()<.22){const g=round(clamp(m.foll*.045,60,9000)/10)*10;S.or+=g;m.spon=g}else m.spon=0}
function publie(i,q){const m=S.m,a=S.album[i];if(!a||a.pu||m.pj>=2)return;a.pu=1;m.pj++;const t=tendance(),tr=t.k==='c'?a.c===t.v:a.t===t.v,mau=a.s<=2,buzz=mau&&R()<.45;let l=(18+m.foll*(.10+R()*.12))*[.3,.3,.5,.8,1.25,1.9][a.s]*(tr?2.4:1)*(q===1?1.1:1)*(buzz?4:1);l=round(l);const f=round(l*(mau?.10:.22)+R()*6);m.foll+=f;
  if(mau)S.rep=max(0,S.rep-(buzz?9:3));else S.rep+=a.s>4?2:1;if(q===2&&!mau)m.boost={j:S.jour+1,f:1.12};
  m.posts=[{b:a.b,a:a.a,n:a.n,l,q,j:S.jour,co:[...(mau?COMN:COMP)].sort(()=>R()-.5).slice(0,3).map(x=>[pick(PSEU),x])},...m.posts].slice(0,9);annonce(buzz?`Bad buzz ! ${fk(l)} j’aime, mais ta réputation prend un coup.`:tr?`En plein dans la tendance : ${fk(l)} j’aime, +${f} abonnés`:`${fk(l)} j’aime, +${f} abonnés`);reseauUI()}
function reseauUI(){const m=S.m,A=S.album.map((a,i)=>[a,i]).filter(([a])=>a.b&&!a.pu).slice(0,6);ecran('reseau',`<div class="ig"><div class="igh">${S.face?`<img src="${S.face}" alt="">`:''}<div><b>${esc((S.nom||'millionn.hair').toLowerCase().replace(/[^a-z0-9àâéèêîôûç]+/g,'.'))}</b><div class="igs"><span><b>${m.posts.length}</b> photo${m.posts.length>1?'s':''}</span><span><b>${fk(m.foll)}</b> abonnés</span></div></div></div>
  <p>Tendance du moment : <b>${tendT()}</b>. Plus tu as d’abonnés, plus tu as de demandes.</p>${m.spon?`<p class="eq">Une marque t’a payé ${eur(m.spon)} pour un partenariat.</p>`:''}</div>
  ${m.pj>=2?'<p class="note">Deux photos par jour maximum. Reviens demain !</p>':A.length?`<div class="lab">Publier une photo</div><div class="apl">${A.map(([a,i])=>`<button class="igp" data-g="igchoix" data-v="${i}"><img src="${a.b}" alt="${esc(a.n||'Coiffure')}"><b>${esc(a.n||'')}</b></button>`).join('')}</div>`:'<p class="note">Coiffe une cliente toi-même pour avoir de nouvelles photos à publier.</p>'}
  ${m.posts.map(p=>`<div class="post"><div class="duoi">${p.a?`<img src="${p.a}" alt="Avant">`:''}<img src="${p.b}" alt="Après"></div><div class="pt"><b>${fk(p.l)} j’aime</b><span>${LEG[p.q][1]}</span>${p.co.map(c=>`<span><b>${c[0]}</b> ${c[1]}</span>`).join('')}<small>Jour ${p.j}</small></div></div>`).join('')}${fermG()}`)}
function igChoix(i){const a=S.album[i];ecran('igc',`<h1>Nouvelle photo</h1><div class="post"><div class="duoi">${a.a?`<img src="${a.a}" alt="Avant">`:''}<img src="${a.b}" alt="Après"></div></div>${a.s<=2?'<p class="note">Attention, cette coiffure est ratée : ça peut faire un mauvais buzz.</p>':''}<div class="lab">Choisis le style</div>${LEG.map((l,q)=>`<button class="go" data-g="igpub" data-v="${i},${q}">${l[0]}<small class="gp">${l[1]}</small></button>`).join('')}<button class="go" data-g="reseau" style="background:var(--ink)">Annuler</button>`)}

/* ---- atelier : tes propres coupes ---- */
const CATL={},A64='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
function enreg(c){CATL[c.id]=[...c.l].map(x=>A64.indexOf(x)/63);ASS[c.id]=1;LG[c.id]=c.n;LV[c.id]=CATL[c.id].reduce((a,b)=>a+b,0)/N}
function signature(p){const L=S.m.cat;if(!L.length||p.h||p.fid||!['coupe','totale','brushing','pointes'].includes(p.ty)||R()>.45)return p;const c=pick(L);c.d=(c.d||0)+1;p.ty='sign';p.et=['demeler','mousse','rincer','couper','brushing'];p.w={lg:c.id,tl:LV[c.id]};p.src={len:.99,curl:0,col:p.src.col};p.frange=0;p.dit=pick([`J’ai vu ta coupe « ${c.n} », je veux la même !`,`Tout le monde parle de « ${c.n} ». À mon tour !`]);return p}
function atelierUI(){const m=S.m;ecran('atelier',tete2('Atelier',0)+`<p class="note">Invente une coupe sur un mannequin. Elle entre dans ton catalogue, et des clientes viendront la demander au prix d’un relooking.</p>${m.cat.map(c=>`<div class="art">${c.ph?`<img src="${c.ph}" alt="">`:''}<span>${esc(c.n)}<small>Demandée ${c.d||0} fois</small></span><button class="pill" data-g="catsup" data-v="${c.id}">Retirer</button></div>`).join('')}${m.cat.length<6?'<button class="go" data-g="atgo">Nouvelle création</button>':'<p class="note">Ton catalogue est plein : retires-en une pour en créer une autre.</p>'}${fermG()}`)}
function atelierGo(){const p=mkp({nom:'Mannequin',skin:pick(SKIN),col:pick(COL.slice(1,5))[1],ten:3,mot:0,rob:'#3b1230'});p.src={len:.94,curl:0,col:p.base};Object.assign(p,{ty:'atelier',ate:1,et:['couper','coiffer'],w:{tl:.5},dit:'',mult:1,pat:3,pat0:3});coiffe(p);p.st.forEach(s=>s.kn=0);S.cl=p;setSteps(p);step=0;$('dlg').hidden=true;show('etape')}
function atelierPas(k,p){const v=round(((yawT%6.283)+6.283)%6.283*10)/10;$('cons').innerHTML=`<div id="pts">${STEPS.map((_,i)=>`<i class="${i<step?'f':i===step?'a':''}"></i>`).join('')}</div><div class="t">${k==='couper'?'Coupe comme tu veux':'Choisis la présentation'}</div><p>${k==='couper'?'Passe les ciseaux où tu veux couper. Glisse à côté des cheveux pour tourner.':'C’est la coiffure de la photo du catalogue.'}</p>`;
  if(k==='couper')$('bas').innerHTML=`<div class="row">${[['.94','Repartir de long'],['.55','Mi-long'],['.28','Court']].map(x=>pill('abase',x[0],x[1])).join('')}</div><div class="row">${[[3.1,'Derrière'],[1.6,'Profil'],[0,'Devant']].map(x=>pill('avue',x[0],x[1],abs(v-x[0])<.2)).join('')}${pill('aliss',1,'Égaliser')}</div><div id="act"><button class="pill" data-g="atstop">Abandonner</button><button class="go" data-go="next" id="nx">Suivant</button></div>`}
function atelierAct(d,p){const m=()=>{refresh(1);p.l0=mean(s=>s.len)};if(d.abase){p.st.forEach(s=>s.len=clamp(+d.abase+(R()-.5)*.02,.02,1));m()}if(d.avue)yawT=+d.avue>3?PI:+d.avue>1?PI/2:0;if(d.aliss){const l=p.st.map(s=>s.len);p.st.forEach((s,i)=>{let a=0,n=0;for(let j=0;j<N;j++){const w=(K[i].x-K[j].x)**2+(K[i].y-K[j].y)**2+(K[i].z-K[j].z)**2;if(w<.09){a+=l[j];n++}}s.len=a/n});m();sparkle()}stepUI()}
function atelierFin(){const p=S.cl;H.pr='';yawT=0;load(p,'hall');const ph=shot(120,120,'av',PI-.75);p.phc=ph;show0Fin(ph)}
const show0Fin=ph=>ecran('atfin',`<h1>Ta nouvelle coupe</h1><img src="${ph}" alt="Ta création" class="gph"><label class="lab" for="cnom">Son nom</label><input id="cnom" maxlength="14" autocomplete="off" placeholder="Le Carré Millionn’"><button class="go" data-g="atsave">Ajouter au catalogue</button><button class="go" data-g="atstop" style="background:var(--ink)">Jeter</button>`);
function atelierSave(){const p=S.cl,m=S.m,c={id:'c'+(++m.nid),n:($('cnom').value.trim()||'Création '+(m.cat.length+1)).slice(0,14),l:p.st.map(s=>A64[clamp(round(s.len*63),0,63)]).join(''),ph:p.phc,d:0};m.cat.push(c);enreg(c);S.cl=null;step=-1;$('dlg').hidden=true;show('bureau');annonce(`« ${c.n} » est au catalogue !`)}

/* ---- décoloration : temps de pose et patine ---- */
let tpose=0,tonP=0,dkT=0;const DKC=new THREE.Color(),RAMPE=[[1,'#1d1518'],[2,'#3a2218'],[3.5,'#6e3a1c'],[5,'#b0662c'],[6,'#cf8f3f'],[7,'#dfae58'],[8,'#e9c98a'],[9,'#f1dfae'],[10,'#f6ecd0']],rampe=t=>{let i=0;while(i<RAMPE.length-2&&t>RAMPE[i+1][0])i++;const a=RAMPE[i],b=RAMPE[i+1];return'#'+new THREE.Color(a[1]).lerp(new THREE.Color(b[1]),clamp((t-a[0])/(b[0]-a[0]),0,1)).getHexString()};
const PATI={violet:['Violette','#8a6cc0','jaunes'],bleu:['Bleue','#4a78c0','orangés'],vert:['Verte','#4f8f5a','rouges']},patVoulue=p=>p.deco>=6.8?'violet':p.deco>=4.4?'bleu':'vert';
const coulDeco=p=>{const b=ton(actuel(p,p.w.dz));return'#'+new THREE.Color(actuel(p,p.w.dz)).lerp(new THREE.Color(rampe(tonP)),clamp((tonP-b)/1.2,0,1)).getHexString()};
const coulPat=p=>{const b=new THREE.Color(rampe(p.deco||8)),l=clarte('#'+b.getHexString());return'#'+(opt.pat===patVoulue(p)?b.lerp(new THREE.Color('#e4dccf').multiplyScalar(clamp(l*1.08,.4,1)),.72):b.lerp(new THREE.Color(PATI[opt.pat][1]),.42)).getHexString()};
function majDK(){const p=S.cl;if(!p||view!=='etape')return;const k=STEPS[step]&&STEPS[step][0];if(k==='decolorer')DKC.copy(tpose?LIN(coulDeco(p)):LIN('#c9d5e6'));else if(k==='patine')DKC.copy(LIN(coulPat(p)))}
const bonTon=p=>{const t=ton(p.w.dc);return p.deco>=t-.7&&p.deco<=t+1.35};
function tickPose(dt){if(tpose!==1||view!=='etape'||!$('dlg').hidden||STEPS[step][0]!=='decolorer')return;const p=S.cl,F=FORCES[opt.fd-1],a=tonP;tonP=min(F[4],tonP+F[3]*dt);if((dkT-=dt)<0){dkT=.14;majDK();if(a!==tonP)H.st.forEach((_,i)=>dirty(i));const c=$('pcur');if(c)c.style.left=(tonP-1)/9*100+'%'}if(tonP>ton(p.w.dc)+1.35&&!p.pique){p.pique=1;ouch=.8;parle('Aïe, ça pique ! Rince vite !','doute',3)}}
function poseUI(p){const t=ton(p.w.dc),a=clamp((t-.7-1)/9*100,0,100),b=clamp((t+1.35-1)/9*100,0,100);return`<div class="pose"><i style="background:linear-gradient(90deg,${[1,2.5,4,5.5,7,8.5,10].map(rampe).join(',')})"></i><u style="left:${a}%;width:${b-a}%"></u><b id="pcur" style="left:${(tonP-1)/9*100}%"></b></div>`}
function rince(){const p=S.cl;tpose=2;p.deco=round(tonP*10)/10;snd('rincer');const ok=bonTon(p);averti=ok?0:1;parle(ok?pick(DIT.decolorer.oui):p.deco<ton(p.w.dc)?'C’est encore trop foncé, ma couleur ne va pas prendre !':'C’est trop clair, mes cheveux sont tout secs !',ok?'joie':'doute',4);stepUI()}

/* ---- boutons ---- */
const ACT=(v,b)=>{const m=S.m;return{
  visite:()=>{visQ=v;show('visite')},suivposte:()=>{const L=postes(),i=L.findIndex(r=>r.q===visQ);visQ=L[(i+1)%L.length].q;visiteUI();layout()},retsalle:()=>show('accueil'),
  conseil:()=>{const r=postes().find(r=>r.q===visQ);if(r)r.conseil=1;sparkle();visiteUI();parle('Merci pour le conseil !','joie');layout()},encour:()=>{const e=emp(visQ);if(e){e.mo=min(100,e.mo+7);m.enc[e.id]=1}sparkle();visiteUI();layout()},
  visville:()=>{vilI=+v;vilE=0;$('dlg').hidden=true;show('ville')},suivville:()=>{vilE++;villeUI();layout()},salonsret:()=>{show('bureau');salonsUI()},
  travaux:()=>{const n=LOCAUX[m.loc+1];if(!n||S.or<n[2]||niv()<n[3])return;paieG(n[2],'inv');m.loc++;m.eq.forEach(e=>{e.ph='';e.mo=min(100,e.mo+10)});m.cand.forEach(e=>e.ph='');S.rep+=6;$('dlg').hidden=true;portrait();show('bureau');sparkle();snd('ok');annonce(`Travaux terminés : ${n[0].toLowerCase()} !`)},
  vitr:()=>{const c=round(coutV(v)*10);if(S.or<c)return;paieG(c,'prod');m.vit[v]=(m.vit[v]||0)+10;snd('ok');vitrineUI()},marque:()=>{const n=$('mnom').value.trim();if(!n){$('mnom').focus();return}if(S.or<8000)return;paieG(8000,'inv');m.marque=n;snd('ok');annonce(`${n}, ta marque, est lancée !`);vitrineUI()},
  igchoix:()=>igChoix(+v),igpub:()=>{const[i,q]=v.split(',');publie(+i,+q)},atgo:atelierGo,atstop:()=>{S.cl=null;step=-1;$('dlg').hidden=true;show('bureau')},atsave:atelierSave,catsup:()=>{m.cat=m.cat.filter(c=>c.id!==v);m.rdv.forEach(r=>{if(r.p.w&&r.p.w.lg===v&&!r.f){r.p.ty='coupe';r.p.w={lg:'mi',tl:LV.mi};r.p.dit='Une coupe et un brushing, et c’est tout !'}});atelierUI()}}};
/* ---- mode clair et mode sombre ---- */
const lisMode=()=>{try{return localStorage.getItem('millionnhair-mode')||'auto'}catch(e){return'auto'}},mqS=matchMedia('(prefers-color-scheme:dark)'),sombreOn=()=>{const m=lisMode();return m==='s'||m==='auto'&&mqS.matches};
const DEC={c:{m:['#b9ab97','#e6dccb','#dccfba','#a39480'],w:'#cfc2ad',p:'#d8ccb8',b:'#efe7da',cape:'#2a2725',f:'#3a2a20',tube:[1.6,1.35,1.0],n:'#2a221a'},s:{m:['#0b1618','#1f3a3d','#17302f','#081012'],w:'#17302f',p:'#1b3836',b:'#2a2622',cape:'#1b1b1d',f:'#5a3a22',tube:[3.2,2.0,1.1],n:'#ffffff'}};
function STYLE(){const so=sombreOn(),C=DEC[so?'s':'c'],D=S.deco||{},t=THEMES[S.th]||THEMES[0],k=S.th?.42:0,te=(h,q=k)=>'#'+new THREE.Color(h).lerp(new THREE.Color(t[1]).multiplyScalar(so?.45:1.15),q).getHexString();
 if(so)document.documentElement.dataset.mode='s';else delete document.documentElement.dataset.mode;const mt=document.querySelector('meta[name=theme-color]');if(mt)mt.content=so?'#101316':'#f4efe6';
 murT.redraw((x,W)=>{const g=x.createLinearGradient(0,0,0,W);[0,.35,.65,1].forEach((p,i)=>g.addColorStop(p,te(C.m[i],k*.6)));x.fillStyle=g;x.fillRect(0,0,W,W);sd=3;for(let i=0;i<700;i++){x.fillStyle=i%2?'#ffffff08':'#0000000a';x.beginPath();x.ellipse(rnd()*W,rnd()*W,4+rnd()*40,2+rnd()*12,rnd()*3,0,7);x.fill()}x.save();x.globalAlpha=.45;motif(x,W,D.mur,W/20);x.restore()});
 mur2T.redraw((x,W)=>{const g=x.createRadialGradient(W/2,W*.45,20,W/2,W*.5,W*.75);g.addColorStop(0,te(C.m[1],k*.5));g.addColorStop(1,te(C.m[0],k*.5));x.fillStyle=g;x.fillRect(0,0,W,W)});
 dessinFond(te(C.w));capeM.color.copy(LIN(C.cape));colM.color.copy(LIN(C.cape));tm.color.copy(LIN(t[1]));scene.background=LIN(C.m[3]);if(!D.fau)cuir.color.copy(LIN(C.f));
 wall2.color.copy(LIN(te(C.w)));wall2.roughness=.85;panM.color.copy(LIN(te(C.p)));blanc.color.copy(LIN(C.b));tubeM.color.setRGB(...C.tube);gold.color.copy(LIN('#b58d4e'));gold.roughness=.35;feu.forEach((f,i)=>f.color.copy(LIN(['#2b4a36','#365a42','#233d2d','#466b50'][i])));decorNiveau(so,C);sign()}
mqS.addEventListener?.('change',()=>{if(lisMode()==='auto')theme()});
const S00=JSON.stringify(S),neuveS=()=>JSON.parse(S00);
function migre(){S.m={...M0(),...(S.m||{})};if(!S.m.look){S.m.look=2;S.face='';for(const x of[...S.m.eq,...S.m.cand])x.ph=''}for(const k of['st','ql'])S.m[k]={...M0()[k],...S.m[k]};if(!S.m.cpt){S.m.cpt=cpt0();S.m.or0=S.or}S.vu={sty:{},col:{},ty:{},orn:{},...(S.vu||{})};S.out??={};S.emp??=[];S.serie??=0;S.mix??='m';if(!S.deco){S.deco={};if(S.own.includes('or'))S.deco.fau='or';if(S.own.includes('damier'))S.deco.sol='damier'}for(const[a,b]of[['or','f_or'],['damier','s_damier']])if(S.own.includes(a)&&!S.own.includes(b))S.own.push(b);if(S.nb>0)S.tuto??=1;
  if(!S.v7){S.v7=1;if(S.sac&&S.sac.r)S.sac.r.push('frange','photo')}
  S.sac??={};if(!S.v6){S.v6=1;S.sac.r=S.nb>0?['surprise']:null}else if(S.sac.r)S.sac.r=S.sac.r.filter(k=>RDV[k]);
  /* maquillage et ongles retirés : on nettoie les anciennes parties */
  const X=['maquillage','ongles','tenue'],net=p=>{if(!p||!p.et)return p;if(['maquille','manucure','beaute'].includes(p.ty))return null;p.et=p.et.filter(k=>!X.includes(k));if(p.w){delete p.w.mk;delete p.w.ong;delete p.w.rob;delete p.w.ten}return p.et.length?p:null};S.file=(S.file||[]).map(net).filter(Boolean);S.m.rdv=S.m.rdv.filter(r=>net(r.p));S.m.cat.forEach(enreg);for(const x of[...S.m.eq,...S.m.cand])x.tr??=pick(Object.keys(TRAITS));if(S.sel>=S.file.length)S.sel=0;
  if(S.cl&&S.cl.et&&(libre(S.cl)&&!S.cl.lib||S.cl.mk||S.cl.ong||S.cl.et.some(k=>X.includes(k))))S.cl=null;if(S.def&&S.def.l.some(x=>X.includes(x.k)))S.def=null}
function start(d){S.m=M0();S.m.cpt=cpt0();S.m.or0=S.or;let q=d&&d.S;if(!q)try{q=JSON.parse(localStorage.getItem(KEY));}catch(e){}
  if(q&&q.av){q=JSON.parse(JSON.stringify(q).replace(/#e3b45a/g,'#efcb82'));S={...S,...q};S.rep??=S.album.length*8;migre();S.file=(S.file||[]).filter(p=>p.src);if(S.cl&&S.cl.st&&S.cl.st.length!==N)S.face='';if(S.cl&&(!S.cl.st||S.cl.st.length!==N||!S.cl.et||!S.cl.src))S.cl=null;setSteps(S.cl)}step=S.cl?S.step:-1;if(S.cl&&(step>=STEPS.length||S.cl.ate)){S.cl=null;step=-1}S.rep??=0;migre();
  setTimeout(()=>$('ouv').classList.add('fin'),window.__test?0:1100);setTimeout(()=>$('ouv').remove(),window.__test?1:1700);$('hud').hidden=false;theme();fete(null);if(S.open&&!S.face)portrait();show(S.open?'accueil':'setup');setCam(camK,1);resize();Promise.all(['600 40px "Bodoni Moda"','400 40px Marcellus'].map(f=>document.fonts?.load(f))).then(sign);if(!window.__test)requestAnimationFrame(loop)}
if(window.__test)Object.assign(window,{G:{frame,cam,hall,salon,get cA(){return cA},get camK(){return camK},goal,comptoir,turn,RUB,COLS:COL,get FH(){return FH},set NQ(v){NQ=v},load,mkst,neuve,choisir,defis,fait,code,remplir,checks,RDV,evt,fete,save,show,get S(){return S},get STEPS(){return STEPS},H,get step(){return step},set step(v){step=v},demande,TRAITS,show,poseInfo:()=>[tpose,tonP],niveau(l){S.m.loc=l;theme()},atelierGo,get ptrT(){return H},publie,vend,placeAuto,ouvreJour,jusqua,faireVite,finJour,recrue,fortune,niv,equipe,matin,commande,paieG,manque,VILLES,FAUT,PUBS,setYaw(v){yawT=v;yaw=v}}});
const hot=window.claude?.hot;hot?.snapshot?.(()=>({S:JSON.parse(JSON.stringify({...S,step}))}));hot?.ready?hot.ready(start):start(hot?.data??{});
}catch(e){console.error(e);const a=document.getElementById('att')||document.body.appendChild(document.createElement('p'));a.textContent='Ton navigateur n’arrive pas à afficher la 3D.'}
