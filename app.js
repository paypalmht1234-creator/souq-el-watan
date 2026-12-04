/* سوق الوطن – Souq El Watan */
(function () {
'use strict';

var CFG = window.SOUQ_CONFIG;
var sb = window.supabase.createClient(CFG.url, CFG.key);
var BUCKET = 'product-images';
var PHONE_DOMAIN = 'phone.souqelwatan.app';

/* ---------------- data ---------------- */
var CATS = [
  {id:'phones',ar:'هواتف',fr:'Téléphones',tint:'#DCE6F9',icon:'M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2'},
  {id:'electronics',ar:'إلكترونيات',fr:'Électronique',tint:'#E3E0F5',icon:'M4 5h16v10H4zM2 19h20'},
  {id:'fashion',ar:'أزياء',fr:'Mode',tint:'#F7E1DA',icon:'M8 3L3 6l2 5 3-1v11h8V10l3 1 2-5-5-3a4 4 0 0 1-8 0z'},
  {id:'vehicles',ar:'مركبات',fr:'Véhicules',tint:'#DDEFE6',icon:'M3 13l2-6h14l2 6v5h-3v-2H6v2H3zM3 13h18M7 15.5h.01M17 15.5h.01'},
  {id:'home',ar:'البيت والأثاث',fr:'Maison',tint:'#F3E8D2',icon:'M4 11V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3M2 13a2 2 0 0 1 4 0v2h12v-2a2 2 0 0 1 4 0v5H2zM5 18v2M19 18v2'},
  {id:'food',ar:'مواد غذائية',fr:'Alimentation',tint:'#EAF0D6',icon:'M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2'},
  {id:'beauty',ar:'عطور وتجميل',fr:'Beauté',tint:'#F6DDE9',icon:'M10 2h4v4h-4zM8 6h8l1 3v11a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9z'},
  {id:'realestate',ar:'عقارات',fr:'Immobilier',tint:'#E1EEF2',icon:'M3 11l9-7 9 7v9H3zM9 20v-6h6v6'},
  {id:'other',ar:'حاجات تانية',fr:'Autres',tint:'#ECE8E1',icon:'M5 12h.01M12 12h.01M19 12h.01'}
];
var CAT = {}; CATS.forEach(function (c) { CAT[c.id] = c; });
var CITIES = [
  {id:'ndj',ar:'انجمينا',fr:"N'Djamena"},{id:'mdo',ar:'موندو',fr:'Moundou'},{id:'abe',ar:'أبشي',fr:'Abéché'},
  {id:'sarh',ar:'سار',fr:'Sarh'},{id:'doba',ar:'دوبا',fr:'Doba'},{id:'mongo',ar:'منقو',fr:'Mongo'},
  {id:'koumra',ar:'كومرا',fr:'Koumra'},{id:'bongor',ar:'بنقور',fr:'Bongor'},{id:'kelo',ar:'كيلو',fr:'Kélo'},
  {id:'ati',ar:'أتي',fr:'Ati'},{id:'faya',ar:'فايا',fr:'Faya-Largeau'},{id:'massakory',ar:'ماساكوري',fr:'Massakory'},
  {id:'other',ar:'مدينة تانية',fr:'Autre ville'}
];

var T = {
 ar:{brand:'سوق الوطن',tag:'كل تشاد في سوق واحد',langBtn:'FR',searchPh:'دوّر على منتج… تلفون، موتر، توب',
  warn:'نصيحة: ما ترسل قروش قبل ما تشوف المنتج بعينك. الدفع بينك وبين البايع مباشرة، برا التطبيق.',
  categories:'الفئات',offers:'عروض وتخفيضات',featured:'منتجات مميزة',featuredBadge:'مميز',latest:'أحدث المنتجات',seeAll:'شوف الكل',
  searchTitle:'بحث',all:'الكل',city:'المدينة',allCities:'كل المدن',minPrice:'أقل سعر',maxPrice:'أعلى سعر',
  sortNew:'الأحدث',sortLow:'الأرخص',sortHigh:'الأغلى',noResults:'ما لقينا منتجات.',reset:'امسح الفلاتر',
  description:'الوصف',viewShop:'صفحة البايع',verified:'بايع موثّق',safety:'عشان تكون في أمان',contact:'تواصل مع البايع في واتساب',
  report:'بلّغ',reportSeller:'بلّغ عن البايع',shop:'صفحة البايع',memberSince:'عضو منذ',reviews:'التقييمات',products:'المنتجات',
  noReviews:'لسه ما في تقييمات.',addReview:'قيّم البايع',yourComment:'تعليقك (اختياري)',sendReview:'أرسل التقييم',
  loginTitle:'سجّل دخولك',signupTitle:'افتح حساب جديد',phoneTab:'رقم التلفون',emailTab:'الإيميل',phone:'رقم التلفون (واتساب)',email:'الإيميل',
  password:'كلمة السر (6 حروف أو أكتر)',name:'اسمك أو اسم دكانك',login:'دخول',signup:'افتح الحساب',haveAcc:'عندك حساب؟ سجّل دخول',noAcc:'ما عندك حساب؟ افتح حساب جديد',
  postTitle:'انشر منتج',photos:'صور المنتج (لحدي 5)',addPhoto:'أضف صورة',fTitle:'اسم المنتج',fTitlePh:'مثلاً: سامسونج A15 جديد',
  fPrice:'السعر (فرنك)',fOld:'السعر قبل التخفيض (اختياري)',fCat:'الفئة',fDesc:'الوصف',fDescPh:'الحالة، اللون، المقاس، التوصيل…',fWa:'رقم الواتساب',
  publish:'انشر المنتج',publishing:'جاري النشر…',rules:'بنشرك توافق إنو المنتج حقيقي ومسموح. الإعلانات الكاذبة والمنتجات الممنوعة بتتمسح والحساب بيتوقف.',
  account:'حسابي',myProducts:'منتجاتي',noPosts:'لسه ما نشرت أي منتج.',postNew:'انشر منتج جديد',logout:'تسجيل خروج',editProfile:'عدّل بياناتك',save:'احفظ',
  admin:'لوحة تحكم المدير',del:'امسح',delConfirm:'متأكد عايز تمسح المنتج ده؟ ما بيرجع.',yes:'أيوه امسح',cancel:'لا',
  reportTitle:'بلاغ',reportWhy:'سبب البلاغ',sendReport:'أرسل البلاغ',reportThanks:'شكراً، البلاغ وصل. حنراجعه قريب.',details:'تفاصيل (اختياري)',
  reasons:['نصب أو احتيال','منتج ممنوع أو مخالف','صور أو معلومات غلط','طلب قروش مقدماً','سبب تاني'],
  tips:['قابل البايع في مكان عام وشوف المنتج قبل ما تدفع.','ما ترسل قروش مقدّماً بـ Airtel Money أو Moov Money لزول ما بتعرفه.','لو السعر رخيص بشكل غريب، خليك حذر وبلّغ.'],
  home:'الرئيسية',search:'بحث',post:'انشر',navAccount:'حسابي',currency:'فرنك',loginNeeded:'سجّل دخولك الأول',
  waMsg:function (t, p) { return 'السلام عليكم، شفت إعلانك «' + t + '» بسعر ' + p + ' في سوق الوطن. لسه موجود؟'; },
  err:'حصلت مشكلة، جرّب تاني.',errLogin:'الرقم أو كلمة السر غلط.',errExists:'الحساب ده موجود من قبل، سجّل دخول.',errPhone:'اكتب رقم تلفون صاح.',errPass:'كلمة السر لازم 6 حروف أو أكتر.',
  errTitle:'اكتب اسم المنتج.',errPrice:'اكتب السعر.',errPhoto:'أضف صورة واحدة على الأقل.',suspended:'حسابك موقوف. تواصل مع إدارة السوق.',
  posted:'منتجك اتنشر!',saved:'اتحفظ.',loading:'جاري التحميل…',notFound:'المنتج ده ما موجود أو اتمسح.',ago:['قبل ','ساعة','يوم','دقيقة','هسع'],
  review:'تقييم',install:'ثبّت التطبيق في تلفونك',installSub:'بيظهر زي أي تطبيق في شاشتك، ومجاني.',iosInstall:'في الآيفون: اضغط زر المشاركة (المربع بالسهم) وبعدها «إضافة إلى الشاشة الرئيسية».',otherInstall:'من قائمة المتصفح (⋮) اختار «تثبيت التطبيق» أو «إضافة للشاشة الرئيسية».',installed:'التطبيق اتثبّت! لقاه في شاشة تلفونك.'},
 fr:{brand:'Souq El Watan',tag:'Tout le Tchad dans un seul marché',langBtn:'ع',searchPh:'Rechercher… téléphone, moto, voile',
  warn:"Conseil : n'envoyez jamais d'argent avant d'avoir vu le produit. Le paiement se fait directement avec le vendeur.",
  categories:'Catégories',offers:'Offres et promotions',featured:'À la une',featuredBadge:'À la une',latest:'Nouveautés',seeAll:'Tout voir',
  searchTitle:'Recherche',all:'Tout',city:'Ville',allCities:'Toutes les villes',minPrice:'Prix min',maxPrice:'Prix max',
  sortNew:'Récents',sortLow:'Moins cher',sortHigh:'Plus cher',noResults:'Aucun produit trouvé.',reset:'Effacer les filtres',
  description:'Description',viewShop:'Page du vendeur',verified:'Vendeur vérifié',safety:'Pour acheter en sécurité',contact:'Contacter le vendeur sur WhatsApp',
  report:'Signaler',reportSeller:'Signaler le vendeur',shop:'Page du vendeur',memberSince:'Membre depuis',reviews:'Avis',products:'Produits',
  noReviews:"Pas encore d'avis.",addReview:'Noter le vendeur',yourComment:'Votre commentaire (facultatif)',sendReview:"Envoyer l'avis",
  loginTitle:'Connexion',signupTitle:'Créer un compte',phoneTab:'Téléphone',emailTab:'E-mail',phone:'Téléphone (WhatsApp)',email:'E-mail',
  password:'Mot de passe (6 caractères min.)',name:'Votre nom ou nom de boutique',login:'Se connecter',signup:'Créer le compte',haveAcc:'Déjà un compte ? Se connecter',noAcc:'Pas de compte ? Créer un compte',
  postTitle:'Publier un produit',photos:"Photos (jusqu'à 5)",addPhoto:'Ajouter',fTitle:'Nom du produit',fTitlePh:'Ex. : Samsung A15 neuf',
  fPrice:'Prix (FCFA)',fOld:'Prix avant promo (facultatif)',fCat:'Catégorie',fDesc:'Description',fDescPh:'État, couleur, taille, livraison…',fWa:'Numéro WhatsApp',
  publish:'Publier',publishing:'Publication…',rules:'En publiant, vous confirmez que le produit est réel et autorisé. Les fausses annonces sont supprimées et le compte suspendu.',
  account:'Mon compte',myProducts:'Mes produits',noPosts:"Vous n'avez encore rien publié.",postNew:'Publier un produit',logout:'Se déconnecter',editProfile:'Modifier mon profil',save:'Enregistrer',
  admin:'Tableau de bord admin',del:'Supprimer',delConfirm:'Supprimer ce produit ? Action définitive.',yes:'Oui, supprimer',cancel:'Non',
  reportTitle:'Signalement',reportWhy:'Motif',sendReport:'Envoyer',reportThanks:'Merci, le signalement a été reçu.',details:'Détails (facultatif)',
  reasons:['Arnaque','Produit interdit','Fausses photos ou infos',"Demande d'argent d'avance",'Autre'],
  tips:['Rencontrez le vendeur dans un lieu public et voyez le produit avant de payer.',"N'envoyez jamais d'argent d'avance par Airtel Money ou Moov Money à un inconnu.",'Prix anormalement bas ? Méfiez-vous et signalez.'],
  home:'Accueil',search:'Recherche',post:'Publier',navAccount:'Compte',currency:'FCFA',loginNeeded:"Connectez-vous d'abord",
  waMsg:function (t, p) { return 'Bonjour, j\'ai vu votre annonce « ' + t + ' » à ' + p + ' sur Souq El Watan. Est-elle toujours disponible ?'; },
  err:'Un problème est survenu, réessayez.',errLogin:'Numéro ou mot de passe incorrect.',errExists:'Ce compte existe déjà, connectez-vous.',errPhone:'Numéro de téléphone invalide.',errPass:'Le mot de passe doit avoir au moins 6 caractères.',
  errTitle:'Indiquez le nom du produit.',errPrice:'Indiquez le prix.',errPhoto:'Ajoutez au moins une photo.',suspended:"Votre compte est suspendu. Contactez l'administration.",
  posted:'Votre produit est en ligne !',saved:'Enregistré.',loading:'Chargement…',notFound:"Ce produit n'existe pas ou a été supprimé.",ago:['il y a ','h','j','min',"à l'instant"],
  review:'avis',install:'Installer l\'application',installSub:'Elle apparaît comme une vraie application sur votre écran. Gratuit.',iosInstall:'Sur iPhone : touchez le bouton Partager puis « Sur l\'écran d\'accueil ».',otherInstall:'Dans le menu du navigateur (⋮), choisissez « Installer l\'application » ou « Ajouter à l\'écran d\'accueil ».',installed:'Application installée ! Retrouvez-la sur votre écran.'}
};

var ICON = {
  search:'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4',home:'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  plus:'M12 5v14M5 12h14',user:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',
  shield:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM12 8v5M12 16h.01',flag:'M5 21V4M5 4h11l-2 4 2 4H5',
  chat:'M4 20l1.5-4A8 8 0 1 1 9 19.5zM9 10h6M9 13h4',check:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 12l3 3 5-6',
  pin:'M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12zM12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z'
};

/* ---------------- state ---------------- */
var S = {
  lang: localGet('souq_lang') || 'ar',
  session: null, me: null,
  filters: { q: '', cat: 'all', city: 'all', min: '', max: '', sort: 'new' },
  draft: { files: [], title: '', price: '', old: '', cat: 'phones', city: 'ndj', desc: '', wa: '' },
  loginMode: 'login', loginTab: 'phone', adminTab: 'reports'
};

function localGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function localSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
function t() { return T[S.lang]; }
function L(o) { return o[S.lang]; }
function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
function svg(d, size, color, fill) {
  return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="' + (fill || 'none') + '" stroke="' + (fill ? 'none' : (color || 'currentColor')) +
    '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"></path></svg>';
}
function num(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
function money(n) { return num(n) + ' ' + t().currency; }
function cityName(id) { for (var i = 0; i < CITIES.length; i++) if (CITIES[i].id === id) return L(CITIES[i]); return id || ''; }
function ago(iso) {
  var a = t().ago, s = (Date.now() - new Date(iso).getTime()) / 1000;
  if (s < 60) return a[4];
  if (s < 3600) return a[0] + Math.floor(s / 60) + ' ' + a[3];
  if (s < 86400) return a[0] + Math.floor(s / 3600) + ' ' + a[1];
  return a[0] + Math.floor(s / 86400) + ' ' + a[2];
}
function digits(s) { return String(s || '').replace(/\D/g, ''); }
function normPhone(s) {
  var d = digits(s);
  if (d.indexOf('00') === 0) d = d.slice(2);
  if (d.length === 8) d = '235' + d;
  return d.length >= 11 && d.length <= 13 ? d : '';
}
function imgUrl(path) { return sb.storage.from(BUCKET).getPublicUrl(path).data.publicUrl; }
function isAdmin() { return !!(S.me && S.me.is_admin); }

function toast(msg, err) {
  var el = document.getElementById('toast');
  el.innerHTML = '<div class="toast' + (err ? ' err' : '') + '" role="status">' + esc(msg) + '</div>';
  clearTimeout(toast._t); toast._t = setTimeout(function () { el.innerHTML = ''; }, 3000);
}
function setApp(html) { document.getElementById('app').innerHTML = html; }
function loading() { setApp('<div class="spin" role="status" aria-label="' + t().loading + '"></div>'); }
function modal(html) { document.getElementById('modal').innerHTML = html ? '<div class="overlay" data-a="closebg"><div class="sheet" role="dialog" aria-modal="true">' + html + '</div></div>' : ''; }
function sheetHead(title) { return '<div class="between"><h2>' + esc(title) + '</h2><button type="button" class="x" data-a="close" aria-label="×">×</button></div>'; }

/* ---------------- product card ---------------- */
var SELECT_P = 'id,title,description,price,old_price,category,city,images,whatsapp,featured,status,created_at,seller_id,seller:profiles!products_seller_id_fkey(id,full_name,city,verified,phone,created_at)';
function card(p) {
  var c = CAT[p.category] || CAT.other;
  var img = p.images && p.images[0] ? '<img src="' + esc(imgUrl(p.images[0])) + '" alt="" loading="lazy">' : svg(c.icon, 48, '#1B1F2E');
  var h = '<a class="card' + (p.featured ? ' feat' : '') + '" href="#/p/' + p.id + '"><span class="img" style="background:' + c.tint + '">' + img;
  if (p.featured) h += '<span class="badge b-s b-gold">' + t().featuredBadge + '</span>';
  if (p.old_price && p.old_price > p.price) h += '<span class="badge b-e b-red">-' + Math.round((1 - p.price / p.old_price) * 100) + '%</span>';
  h += '</span><span class="body"><span class="t">' + esc(p.title) + '</span><span class="p">' + money(p.price) + '</span>';
  if (p.old_price && p.old_price > p.price) h += '<span class="strike">' + money(p.old_price) + '</span>';
  h += '<span class="m">' + esc(cityName(p.city)) + ' · ' + ago(p.created_at) + '</span></span></a>';
  return h;
}
function grid(list) { return list.length ? '<div class="grid">' + list.map(card).join('') + '</div>' : '<div class="empty">' + t().noResults + '</div>'; }

/* ---------------- install (PWA) ---------------- */
var deferredPrompt = null;
function isStandalone() { return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true; }
function isIOS() { return /iphone|ipad|ipod/i.test(navigator.userAgent); }
function installBox() {
  if (isStandalone()) return '';
  var x = t(), h = '<div class="box row" style="border:2px solid var(--gold);gap:12px"><img src="icon.png" alt="" width="48" height="48" style="border-radius:12px"><span style="flex:1;min-width:160px"><b style="display:block">' + x.install + '</b>';
  if (deferredPrompt) return h + '<span class="small muted">' + x.installSub + '</span></span><button type="button" class="sbtn gold" data-a="install" style="height:44px">' + x.install.split(' ')[0] + '</button></div>';
  return h + '<span class="small muted">' + (isIOS() ? x.iosInstall : x.otherInstall) + '</span></span></div>';
}
function refreshInstall() { var el = document.getElementById('installSlot'); if (el) el.innerHTML = installBox(); }
window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferredPrompt = e; refreshInstall(); });
window.addEventListener('appinstalled', function () { deferredPrompt = null; refreshInstall(); toast(t().installed); });
if ('serviceWorker' in navigator) window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });

/* ---------------- views ---------------- */
async function vHome() {
  var x = t();
  var h = '<div class="stack">';
  h += '<a class="searchbar" href="#/search">' + svg(ICON.search, 20) + '<span>' + x.searchPh + '</span></a>';
  h += '<div id="installSlot">' + installBox() + '</div>';
  h += '<div class="warn">' + svg(ICON.shield, 22, '#8A5A00') + '<span>' + x.warn + '</span></div>';
  h += '<section class="stack" style="gap:10px"><h2>' + x.categories + '</h2><div class="cats">';
  CATS.slice(0, 8).forEach(function (c) { h += '<button type="button" class="cat" data-a="cat" data-id="' + c.id + '"><span class="ic" style="background:' + c.tint + '">' + svg(c.icon, 28, '#1B1F2E') + '</span>' + L(c) + '</button>'; });
  h += '</div></section><div id="homeLists"><div class="spin"></div></div></div>';
  setApp(h);
  var r = await sb.from('products').select(SELECT_P).eq('status', 'active').order('created_at', { ascending: false }).limit(60);
  if (r.error) { document.getElementById('homeLists').innerHTML = '<div class="empty">' + x.err + '</div>'; return; }
  var all = r.data || [];
  var feat = all.filter(function (p) { return p.featured; });
  var offers = all.filter(function (p) { return p.old_price && p.old_price > p.price; });
  var l = '';
  if (feat.length) l += '<section class="stack" style="gap:10px"><h2>' + x.featured + '</h2>' + grid(feat.slice(0, 6)) + '</section>';
  if (offers.length) l += '<section class="stack" style="gap:10px;margin-top:18px"><h2>' + x.offers + '</h2><div class="hs">' + offers.slice(0, 10).map(card).join('') + '</div></section>';
  l += '<section class="stack" style="gap:10px;margin-top:18px"><div class="between"><h2>' + x.latest + '</h2><a href="#/search" class="small" style="font-weight:700">' + x.seeAll + '</a></div>' + grid(all.slice(0, 24)) + '</section>';
  document.getElementById('homeLists').innerHTML = l;
}

async function vSearch() {
  var x = t(), f = S.filters;
  var h = '<div class="stack"><h1>' + x.searchTitle + '</h1>';
  h += '<label class="searchbar">' + svg(ICON.search, 20) + '<input id="q" type="search" value="' + esc(f.q) + '" placeholder="' + x.searchPh + '" aria-label="' + x.searchTitle + '"></label>';
  h += '<div class="chips"><button type="button" class="chip' + (f.cat === 'all' ? ' on' : '') + '" data-a="fcat" data-id="all">' + x.all + '</button>';
  CATS.forEach(function (c) { h += '<button type="button" class="chip' + (f.cat === c.id ? ' on' : '') + '" data-a="fcat" data-id="' + c.id + '">' + L(c) + '</button>'; });
  h += '</div><div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px">';
  h += '<label class="field" style="font-size:12px">' + x.city + '<select id="fcity"><option value="all">' + x.allCities + '</option>' +
    CITIES.map(function (c) { return '<option value="' + c.id + '"' + (f.city === c.id ? ' selected' : '') + '>' + L(c) + '</option>'; }).join('') + '</select></label>';
  h += '<label class="field" style="font-size:12px">' + x.minPrice + '<input id="fmin" type="number" inputmode="numeric" min="0" value="' + esc(f.min) + '" placeholder="0"></label>';
  h += '<label class="field" style="font-size:12px">' + x.maxPrice + '<input id="fmax" type="number" inputmode="numeric" min="0" value="' + esc(f.max) + '" placeholder="∞"></label></div>';
  h += '<div class="chips">' + [['new', x.sortNew], ['low', x.sortLow], ['high', x.sortHigh]].map(function (s) {
    return '<button type="button" class="chip' + (f.sort === s[0] ? ' on' : '') + '" data-a="fsort" data-id="' + s[0] + '">' + s[1] + '</button>'; }).join('') + '</div>';
  h += '<div id="results"><div class="spin"></div></div></div>';
  setApp(h);
  runSearch();
}
var searchSeq = 0;
async function runSearch() {
  var f = S.filters, seq = ++searchSeq, x = t();
  var q = sb.from('products').select(SELECT_P).eq('status', 'active');
  if (f.cat !== 'all') q = q.eq('category', f.cat);
  if (f.city !== 'all') q = q.eq('city', f.city);
  if (f.min !== '') q = q.gte('price', Number(f.min));
  if (f.max !== '') q = q.lte('price', Number(f.max));
  var term = f.q.trim().replace(/[%,()]/g, ' ');
  if (term) q = q.or('title.ilike.%' + term + '%,description.ilike.%' + term + '%');
  q = q.order('featured', { ascending: false });
  if (f.sort === 'new') q = q.order('created_at', { ascending: false });
  if (f.sort === 'low') q = q.order('price', { ascending: true });
  if (f.sort === 'high') q = q.order('price', { ascending: false });
  var r = await q.limit(80);
  if (seq !== searchSeq) return;
  var el = document.getElementById('results'); if (!el) return;
  if (r.error) { el.innerHTML = '<div class="empty">' + x.err + '</div>'; return; }
  var list = r.data || [];
  el.innerHTML = '<p class="muted small" style="margin:0 0 8px">' + list.length + ' ' + x.products + '</p>' +
    (list.length ? grid(list) : '<div class="empty">' + x.noResults + '<br><br><button type="button" class="sbtn" data-a="freset">' + x.reset + '</button></div>');
}

async function vProduct(id) {
  loading();
  var x = t();
  var r = await sb.from('products').select(SELECT_P).eq('id', id).maybeSingle();
  if (r.error || !r.data) { setApp('<div class="empty">' + x.notFound + '</div>'); return; }
  var p = r.data, c = CAT[p.category] || CAT.other, s = p.seller || {};
  S.current = p;
  var h = '<div class="gallery">';
  if (p.images && p.images.length) p.images.forEach(function (im) { h += '<img src="' + esc(imgUrl(im)) + '" alt="">'; });
  else h += '<div class="noimg" style="background:' + c.tint + '">' + svg(c.icon, 96, '#1B1F2E') + '</div>';
  h += '</div><div class="stack" style="margin-top:14px;padding-bottom:84px">';
  if (p.images && p.images.length > 1) h += '<p class="muted small" style="margin:-8px 0 0;text-align:center">← ' + p.images.length + ' →</p>';
  h += '<div><div class="row"><span style="font-size:26px;font-weight:800;color:var(--navy)">' + money(p.price) + '</span>';
  if (p.old_price && p.old_price > p.price) h += '<span class="strike">' + money(p.old_price) + '</span><span class="status" style="background:#C62828;color:#fff">-' + Math.round((1 - p.price / p.old_price) * 100) + '%</span>';
  if (p.featured) h += '<span class="status" style="background:var(--gold)">' + x.featuredBadge + '</span>';
  h += '</div><h1 style="font-size:20px;margin:6px 0 8px;line-height:1.4">' + esc(p.title) + '</h1>';
  h += '<span class="pill">' + esc(cityName(p.city)) + '</span><span class="pill">' + L(c) + '</span><span class="pill">' + ago(p.created_at) + '</span></div>';
  if (p.description) h += '<section><h2 style="font-size:16px;margin-bottom:6px">' + x.description + '</h2><p style="margin:0;line-height:1.8;white-space:pre-line">' + esc(p.description) + '</p></section>';
  var nm = s.full_name || '—';
  h += '<a class="box row" href="#/s/' + p.seller_id + '" style="text-decoration:none;color:inherit"><span class="avatar" style="width:48px;height:48px;font-size:20px">' + esc(nm.charAt(0)) + '</span>' +
    '<span style="flex:1"><b style="display:block">' + esc(nm) + (s.verified ? ' ' + svg(ICON.check, 16, '#0A1630') : '') + '</b><span class="small muted" id="sellerRating">' + esc(cityName(s.city)) + '</span></span><span class="small" style="font-weight:700">' + x.viewShop + '</span></a>';
  h += '<section class="warn" style="display:block"><b style="display:block;margin-bottom:4px">' + x.safety + '</b>' + x.tips.map(function (tp) { return '<div>• ' + tp + '</div>'; }).join('') + '</section>';
  if (isAdmin()) {
    h += '<section class="box stack" style="gap:8px"><b>' + x.admin + '</b><div class="row">' +
      '<button type="button" class="sbtn gold" data-a="afeat" data-id="' + p.id + '" data-v="' + (!p.featured) + '">' + (p.featured ? '★ ✓' : '★') + ' ' + x.featuredBadge + '</button>' +
      '<button type="button" class="sbtn red" data-a="aremove" data-id="' + p.id + '" data-v="' + (p.status === 'active' ? 'removed' : 'active') + '">' + (p.status === 'active' ? x.del : '↺') + '</button></div></section>';
  }
  if (S.me && S.me.id === p.seller_id) h += '<button type="button" class="btn ghost-red" data-a="delmine" data-id="' + p.id + '">' + x.del + '</button>';
  h += '</div>';
  var wa = normPhone(p.whatsapp || s.phone);
  h += '<div class="actionbar"><div class="in">' +
    (wa ? '<a class="btn green" target="_blank" rel="noopener" href="https://wa.me/' + wa + '?text=' + encodeURIComponent(x.waMsg(p.title, money(p.price))) + '">' + svg(ICON.chat, 20) + ' ' + x.contact + '</a>' : '<span></span>') +
    '<button type="button" class="btn ghost-red" data-a="report" aria-label="' + x.report + '">' + svg(ICON.flag, 20) + '</button></div></div>';
  setApp(h);
  var st = await sb.from('seller_stats').select('*').eq('seller_id', p.seller_id).maybeSingle();
  var el = document.getElementById('sellerRating');
  if (el && st.data) el.innerHTML = '★ ' + st.data.avg_stars + ' (' + st.data.review_count + ' ' + x.review + ') · ' + esc(cityName(s.city));
}

async function vSeller(id) {
  loading();
  var x = t();
  var res = await Promise.all([
    sb.from('profiles').select('id,full_name,city,verified,created_at,is_suspended').eq('id', id).maybeSingle(),
    sb.from('products').select(SELECT_P).eq('seller_id', id).eq('status', 'active').order('created_at', { ascending: false }),
    sb.from('reviews').select('id,stars,comment,created_at,reviewer_id,reviewer:profiles!reviews_reviewer_id_fkey(full_name)').eq('seller_id', id).order('created_at', { ascending: false }).limit(50),
    sb.from('seller_stats').select('*').eq('seller_id', id).maybeSingle()
  ]);
  var s = res[0].data;
  if (!s) { setApp('<div class="empty">' + x.notFound + '</div>'); return; }
  S.currentSeller = s;
  var prods = res[1].data || [], revs = res[2].data || [], st = res[3].data;
  var nm = s.full_name || '—';
  var h = '<div class="stack"><div class="box" style="text-align:center;display:grid;gap:6px;justify-items:center">' +
    '<span class="avatar" style="width:72px;height:72px;font-size:30px">' + esc(nm.charAt(0)) + '</span>' +
    '<h1 style="margin:0">' + esc(nm) + (s.verified ? ' ' + svg(ICON.check, 20, '#0A1630') : '') + '</h1>' +
    (s.verified ? '<span class="small" style="font-weight:700;color:var(--navy)">' + x.verified + '</span>' : '') +
    '<span class="muted small">' + esc(cityName(s.city)) + ' · ' + x.memberSince + ' ' + new Date(s.created_at).getFullYear() + '</span>' +
    '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%;margin-top:6px">' +
    '<div class="stat" style="padding:8px;background:var(--bg);border:0"><b style="font-size:18px">' + (st ? '★ ' + st.avg_stars : '—') + '</b><span class="small muted">' + x.reviews + '</span></div>' +
    '<div class="stat" style="padding:8px;background:var(--bg);border:0"><b style="font-size:18px">' + (st ? st.review_count : 0) + '</b><span class="small muted">' + x.review + '</span></div>' +
    '<div class="stat" style="padding:8px;background:var(--bg);border:0"><b style="font-size:18px">' + prods.length + '</b><span class="small muted">' + x.products + '</span></div></div>' +
    '<button type="button" class="btn ghost-red" style="height:44px;margin-top:6px" data-a="reportSeller">' + svg(ICON.flag, 16) + ' ' + x.reportSeller + '</button>';
  if (isAdmin()) h += '<div class="row" style="justify-content:center"><button type="button" class="sbtn red" data-a="asus" data-id="' + s.id + '" data-v="' + (!s.is_suspended) + '">' + (s.is_suspended ? 'فعّل الحساب' : 'أوقف الحساب') + '</button>' +
    '<button type="button" class="sbtn" data-a="aver" data-id="' + s.id + '" data-v="' + (!s.verified) + '">' + (s.verified ? 'شيل التوثيق' : 'وثّق البايع') + '</button></div>';
  h += '</div><section class="stack" style="gap:10px"><h2>' + x.products + '</h2>' + grid(prods) + '</section>';
  h += '<section class="stack" style="gap:10px"><div class="between"><h2>' + x.reviews + '</h2>';
  if (S.me && S.me.id !== id) h += '<button type="button" class="sbtn" data-a="review">' + x.addReview + '</button>';
  h += '</div>';
  if (!revs.length) h += '<p class="muted">' + x.noReviews + '</p>';
  revs.forEach(function (rv) {
    h += '<div class="box"><div class="between"><b>' + esc(rv.reviewer && rv.reviewer.full_name || '—') + '</b><span style="color:#E3A008" aria-label="' + rv.stars + '/5">' + '★★★★★'.slice(0, rv.stars) + '<span style="color:#D9D2C2">' + '★★★★★'.slice(rv.stars) + '</span></span></div>' +
      (rv.comment ? '<p style="margin:6px 0 0;line-height:1.6">' + esc(rv.comment) + '</p>' : '') + '</div>';
  });
  h += '</section></div>';
  setApp(h);
}

function vLogin() {
  var x = t(), su = S.loginMode === 'signup', ph = S.loginTab === 'phone';
  var h = '<form class="stack" id="authForm" style="max-width:420px;margin:0 auto;padding-top:10px" novalidate>' +
    '<div style="text-align:center"><img src="icon.png" alt="" width="72" height="72" style="border-radius:18px"><h1 style="margin:8px 0 0">' + (su ? x.signupTitle : x.loginTitle) + '</h1></div>' +
    '<div class="tabs"><button type="button" class="' + (ph ? 'on' : '') + '" data-a="ltab" data-id="phone">' + x.phoneTab + '</button><button type="button" class="' + (!ph ? 'on' : '') + '" data-a="ltab" data-id="email">' + x.emailTab + '</button></div>';
  if (su) h += '<label class="field">' + x.name + '<input id="aname" autocomplete="name" required></label>';
  if (ph) h += '<label class="field">' + x.phone + '<input id="aphone" type="tel" inputmode="tel" dir="ltr" autocomplete="tel" placeholder="+235 6X XX XX XX" required></label>';
  else h += '<label class="field">' + x.email + '<input id="aemail" type="email" dir="ltr" autocomplete="email" placeholder="nom@exemple.com" required></label>';
  if (su && !ph) h += '<label class="field">' + x.phone + '<input id="aphone" type="tel" inputmode="tel" dir="ltr" autocomplete="tel" placeholder="+235 6X XX XX XX"></label>';
  if (su) h += '<label class="field">' + x.city + '<select id="acity">' + CITIES.map(function (c) { return '<option value="' + c.id + '">' + L(c) + '</option>'; }).join('') + '</select></label>';
  h += '<label class="field">' + x.password + '<input id="apass" type="password" autocomplete="' + (su ? 'new-password' : 'current-password') + '" minlength="6" required></label>' +
    '<button type="submit" class="btn" id="authBtn">' + (su ? x.signup : x.login) + '</button>' +
    '<button type="button" class="btn ghost" data-a="lmode">' + (su ? x.haveAcc : x.noAcc) + '</button></form>';
  setApp(h);
}

function vPost() {
  if (!S.session) { S.after = '#/post'; location.hash = '#/login'; return; }
  var x = t(), d = S.draft;
  if (!d.wa && S.me && S.me.phone) d.wa = S.me.phone;
  if (S.me && S.me.city && d.city === 'ndj') d.city = S.me.city;
  var h = '<form class="stack" id="postForm" novalidate><h1>' + x.postTitle + '</h1>';
  if (S.me && S.me.is_suspended) h += '<div class="warn">' + x.suspended + '</div>';
  h += '<div class="field">' + x.photos + '<div class="photos" id="photos"></div><input type="file" id="pfile" accept="image/*" multiple hidden></div>';
  h += '<label class="field">' + x.fTitle + '<input id="ptitle" maxlength="120" value="' + esc(d.title) + '" placeholder="' + x.fTitlePh + '"></label>';
  h += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><label class="field">' + x.fPrice + '<input id="pprice" type="number" inputmode="numeric" min="0" value="' + esc(d.price) + '"></label>' +
    '<label class="field">' + x.fOld + '<input id="pold" type="number" inputmode="numeric" min="0" value="' + esc(d.old) + '"></label></div>';
  h += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><label class="field">' + x.fCat + '<select id="pcat">' +
    CATS.map(function (c) { return '<option value="' + c.id + '"' + (d.cat === c.id ? ' selected' : '') + '>' + L(c) + '</option>'; }).join('') + '</select></label>' +
    '<label class="field">' + x.city + '<select id="pcity">' + CITIES.map(function (c) { return '<option value="' + c.id + '"' + (d.city === c.id ? ' selected' : '') + '>' + L(c) + '</option>'; }).join('') + '</select></label></div>';
  h += '<label class="field">' + x.fDesc + '<textarea id="pdesc" rows="4" maxlength="2000" placeholder="' + x.fDescPh + '">' + esc(d.desc) + '</textarea></label>';
  h += '<label class="field">' + x.fWa + '<input id="pwa" type="tel" dir="ltr" value="' + esc(d.wa) + '" placeholder="+235 6X XX XX XX"></label>';
  h += '<button type="submit" class="btn gold" id="pubBtn">' + x.publish + '</button><p class="muted small" style="margin:0;text-align:center;line-height:1.7">' + x.rules + '</p></form>';
  setApp(h);
  renderPhotos();
}
function renderPhotos() {
  var el = document.getElementById('photos'); if (!el) return;
  var d = S.draft, h = '';
  d.files.forEach(function (f, i) { h += '<span class="ph"><img class="photo" src="' + f.url + '" alt=""><button type="button" data-a="rmphoto" data-id="' + i + '" aria-label="×">×</button></span>'; });
  if (d.files.length < 5) h += '<button type="button" class="addph" data-a="addphoto">' + svg(ICON.plus, 22) + t().addPhoto + '</button>';
  el.innerHTML = h;
}

async function vAccount() {
  if (!S.session) { S.after = '#/account'; location.hash = '#/login'; return; }
  loading();
  var x = t(), me = S.me || {};
  var r = await sb.from('products').select(SELECT_P).eq('seller_id', S.session.user.id).order('created_at', { ascending: false });
  var mine = r.data || [];
  var h = '<div class="stack"><h1>' + x.account + '</h1>';
  if (me.is_suspended) h += '<div class="warn">' + x.suspended + '</div>';
  h += '<div class="box row"><span class="avatar" style="width:52px;height:52px;font-size:22px">' + esc((me.full_name || '?').charAt(0)) + '</span><span style="flex:1"><b style="display:block">' + esc(me.full_name || '') +
    '</b><span class="small muted" dir="ltr">' + esc(me.phone || (S.session.user.email || '')) + '</span></span><a class="sbtn" href="#/s/' + S.session.user.id + '" style="display:flex;align-items:center;text-decoration:none">' + x.shop + '</a></div>';
  if (isAdmin()) h += '<a class="btn gold" href="#/admin">' + x.admin + '</a>';
  h += '<a class="btn" href="#/post">' + x.postNew + '</a>';
  h += '<section class="stack" style="gap:10px"><h2>' + x.myProducts + ' (' + mine.length + ')</h2>' + (mine.length ? grid(mine) : '<p class="muted">' + x.noPosts + '</p>') + '</section>';
  h += '<details class="box"><summary style="font-weight:700;cursor:pointer">' + x.editProfile + '</summary><form id="profForm" class="stack" style="margin-top:12px">' +
    '<label class="field">' + x.name + '<input id="prname" value="' + esc(me.full_name || '') + '"></label>' +
    '<label class="field">' + x.phone + '<input id="prphone" type="tel" dir="ltr" value="' + esc(me.phone || '') + '"></label>' +
    '<label class="field">' + x.city + '<select id="prcity">' + CITIES.map(function (c) { return '<option value="' + c.id + '"' + (me.city === c.id ? ' selected' : '') + '>' + L(c) + '</option>'; }).join('') + '</select></label>' +
    '<button type="submit" class="btn">' + x.save + '</button></form></details>';
  h += '<div id="installSlot">' + installBox() + '</div>';
  h += '<button type="button" class="btn ghost" data-a="lang">' + (S.lang === 'ar' ? 'Français' : 'العربية') + '</button>';
  h += '<button type="button" class="btn ghost-red" data-a="logout">' + x.logout + '</button></div>';
  setApp(h);
}

/* ---------------- admin (Arabic) ---------------- */
async function vAdmin() {
  if (!isAdmin()) { location.hash = '#/'; return; }
  loading();
  var tab = S.adminTab;
  var counts = await Promise.all([
    sb.from('products').select('id', { count: 'exact', head: true }).eq('status', 'active'),
    sb.from('profiles').select('id', { count: 'exact', head: true }),
    sb.from('reports').select('id', { count: 'exact', head: true }).eq('status', 'open'),
    sb.from('products').select('id', { count: 'exact', head: true }).eq('featured', true).eq('status', 'active')
  ]);
  var h = '<div class="stack"><h1>لوحة تحكم المدير</h1><div class="grid" style="grid-template-columns:repeat(2,1fr)">' +
    '<div class="stat"><span class="small muted">منتجات منشورة</span><b>' + (counts[0].count || 0) + '</b></div>' +
    '<div class="stat"><span class="small muted">الحسابات</span><b>' + (counts[1].count || 0) + '</b></div>' +
    '<div class="stat"><span class="small muted">بلاغات مفتوحة</span><b style="color:' + (counts[2].count ? 'var(--red)' : 'var(--green)') + '">' + (counts[2].count || 0) + '</b></div>' +
    '<div class="stat"><span class="small muted">منتجات مميزة</span><b style="color:#8A5A00">' + (counts[3].count || 0) + '</b></div></div>';
  h += '<div class="chips">' + [['reports', 'البلاغات'], ['products', 'المنتجات'], ['accounts', 'الحسابات']].map(function (tb) {
    return '<button type="button" class="chip' + (tab === tb[0] ? ' on' : '') + '" data-a="atab" data-id="' + tb[0] + '">' + tb[1] + '</button>'; }).join('') + '</div><div id="adminBody"><div class="spin"></div></div></div>';
  setApp(h);
  var b = '';
  if (tab === 'reports') {
    var r = await sb.from('reports').select('id,reason,details,status,created_at,product_id,seller_id,product:products(id,title),seller:profiles!reports_seller_id_fkey(id,full_name),reporter:profiles!reports_reporter_id_fkey(full_name)').order('created_at', { ascending: false }).limit(100);
    var list = r.data || [];
    if (!list.length) b = '<div class="empty">ما في بلاغات.</div>';
    list.forEach(function (rp) {
      var lab = { open: 'مفتوح', removed: 'المنتج اتمسح', suspended: 'الحساب اتوقف', dismissed: 'متجاهَل' }[rp.status];
      var cls = rp.status === 'open' ? 'st-bad' : rp.status === 'dismissed' ? 'st-grey' : 'st-ok';
      b += '<div class="box stack" style="gap:6px"><div class="between"><b>' + (rp.product ? '<a href="#/p/' + rp.product.id + '">' + esc(rp.product.title) + '</a>' : 'بلاغ عن بايع') + '</b><span class="status ' + cls + '">' + lab + '</span></div>' +
        '<span class="small muted">البايع: <a href="#/s/' + rp.seller_id + '">' + esc(rp.seller && rp.seller.full_name || '—') + '</a> · من: ' + esc(rp.reporter && rp.reporter.full_name || '—') + ' · ' + ago(rp.created_at) + '</span>' +
        '<span>السبب: ' + esc(rp.reason) + '</span>' + (rp.details ? '<span class="small">' + esc(rp.details) + '</span>' : '');
      if (rp.status === 'open') b += '<div class="row">' + (rp.product_id ? '<button type="button" class="sbtn fill" data-a="rep" data-id="' + rp.id + '" data-v="removed">امسح المنتج</button>' : '') +
        '<button type="button" class="sbtn red" data-a="rep" data-id="' + rp.id + '" data-v="suspended">أوقف البايع</button><button type="button" class="sbtn" data-a="rep" data-id="' + rp.id + '" data-v="dismissed">تجاهل</button></div>';
      b += '</div>';
    });
    S.reports = list;
  } else if (tab === 'products') {
    var pr = await sb.from('products').select(SELECT_P).order('created_at', { ascending: false }).limit(200);
    (pr.data || []).forEach(function (p) {
      var rm = p.status !== 'active';
      b += '<div class="box stack" style="gap:6px;opacity:' + (rm ? .6 : 1) + '"><div class="between"><a href="#/p/' + p.id + '"><b>' + esc(p.title) + '</b></a><span class="status ' + (rm ? 'st-bad' : 'st-ok') + '">' + (rm ? 'ممسوح' : 'منشور') + '</span></div>' +
        '<span class="small muted">' + esc(p.seller && p.seller.full_name || '—') + ' · ' + esc(cityName(p.city)) + ' · ' + money(p.price) + '</span><div class="row">' +
        '<button type="button" class="sbtn' + (p.featured ? ' gold' : '') + '" data-a="afeat" data-id="' + p.id + '" data-v="' + (!p.featured) + '">' + (p.featured ? 'مميز ✓' : 'خليه مميز') + '</button>' +
        '<button type="button" class="sbtn' + (rm ? '' : ' red') + '" data-a="aremove" data-id="' + p.id + '" data-v="' + (rm ? 'active' : 'removed') + '">' + (rm ? 'استرجاع' : 'امسح') + '</button></div></div>';
    });
    if (!b) b = '<div class="empty">ما في منتجات.</div>';
  } else {
    var ac = await sb.from('profiles').select('id,full_name,phone,city,verified,is_suspended,is_admin,created_at').order('created_at', { ascending: false }).limit(300);
    (ac.data || []).forEach(function (a) {
      b += '<div class="box stack" style="gap:6px"><div class="between"><a href="#/s/' + a.id + '"><b>' + esc(a.full_name || '—') + '</b></a><span class="status ' + (a.is_suspended ? 'st-bad' : 'st-ok') + '">' + (a.is_suspended ? 'موقوف' : 'نشط') + '</span></div>' +
        '<span class="small muted" dir="ltr" style="text-align:start">' + esc(a.phone || '') + '</span><span class="small muted">' + esc(cityName(a.city)) + (a.is_admin ? ' · مدير' : '') + (a.verified ? ' · موثّق' : '') + '</span>' +
        (a.is_admin ? '' : '<div class="row"><button type="button" class="sbtn' + (a.is_suspended ? '' : ' red') + '" data-a="asus" data-id="' + a.id + '" data-v="' + (!a.is_suspended) + '">' + (a.is_suspended ? 'فعّل الحساب' : 'أوقف الحساب') + '</button>' +
        '<button type="button" class="sbtn" data-a="aver" data-id="' + a.id + '" data-v="' + (!a.verified) + '">' + (a.verified ? 'شيل التوثيق' : 'وثّق') + '</button></div>') + '</div>';
    });
  }
  var body = document.getElementById('adminBody'); if (body) body.innerHTML = '<div class="stack" style="gap:10px">' + b + '</div>';
}

/* ---------------- modals ---------------- */
function openReport(isSeller) {
  if (!S.session) { toast(t().loginNeeded); S.after = location.hash; location.hash = '#/login'; return; }
  var x = t();
  S.reportCtx = isSeller ? { seller_id: S.currentSeller.id, product_id: null } : { seller_id: S.current.seller_id, product_id: S.current.id };
  S.reason = 0;
  drawReport();
}
function drawReport() {
  var x = t();
  modal(sheetHead(x.reportTitle) + '<b class="small">' + x.reportWhy + '</b>' +
    x.reasons.map(function (r, i) { return '<label class="reason' + (S.reason === i ? ' on' : '') + '"><input type="radio" name="reason" data-a="reason" data-id="' + i + '"' + (S.reason === i ? ' checked' : '') + '>' + r + '</label>'; }).join('') +
    '<label class="field">' + x.details + '<textarea id="rdetails" rows="3" maxlength="1000"></textarea></label><button type="button" class="btn red" data-a="sendreport">' + x.sendReport + '</button>');
}
function openReview() {
  S.stars = 5;
  drawReview();
}
function drawReview() {
  var x = t(), sp = '';
  for (var i = 1; i <= 5; i++) sp += '<button type="button" class="' + (i <= S.stars ? 'on' : '') + '" data-a="star" data-id="' + i + '" aria-label="' + i + '">★</button>';
  modal(sheetHead(x.addReview) + '<div class="starpick">' + sp + '</div><label class="field">' + x.yourComment + '<textarea id="rvtext" rows="3" maxlength="500"></textarea></label><button type="button" class="btn" data-a="sendreview">' + x.sendReview + '</button>');
}
function confirmDelete(id) {
  var x = t();
  modal(sheetHead(x.del) + '<p style="margin:0">' + x.delConfirm + '</p><button type="button" class="btn red" data-a="dodelete" data-id="' + id + '">' + x.yes + '</button><button type="button" class="btn ghost" data-a="close">' + x.cancel + '</button>');
}

/* ---------------- auth ---------------- */
async function loadMe() {
  var s = await sb.auth.getSession();
  S.session = s.data.session;
  S.me = null;
  if (S.session) {
    var r = await sb.from('profiles').select('*').eq('id', S.session.user.id).maybeSingle();
    S.me = r.data;
  }
}
async function submitAuth() {
  var x = t(), su = S.loginMode === 'signup', ph = S.loginTab === 'phone';
  var pass = document.getElementById('apass').value;
  var email, phoneVal = '';
  if (ph) {
    phoneVal = normPhone(document.getElementById('aphone').value);
    if (!phoneVal) return toast(x.errPhone, true);
    email = phoneVal + '@' + PHONE_DOMAIN;
  } else {
    email = document.getElementById('aemail').value.trim().toLowerCase();
    var pe = document.getElementById('aphone'); if (pe && pe.value) phoneVal = normPhone(pe.value);
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return toast(x.err, true);
  }
  if (pass.length < 6) return toast(x.errPass, true);
  var btn = document.getElementById('authBtn'); btn.disabled = true;
  var r;
  if (su) {
    var name = document.getElementById('aname').value.trim();
    r = await sb.auth.signUp({ email: email, password: pass, options: { data: { full_name: name, phone: phoneVal, city: document.getElementById('acity').value } } });
    if (!r.error && r.data && r.data.user && r.data.user.identities && r.data.user.identities.length === 0) r.error = { message: 'exists' };
    if (!r.error && !r.data.session) r = await sb.auth.signInWithPassword({ email: email, password: pass });
  } else {
    r = await sb.auth.signInWithPassword({ email: email, password: pass });
  }
  btn.disabled = false;
  if (r.error) {
    var m = String(r.error.message || '');
    if (/already|exists|registered/i.test(m)) return toast(x.errExists, true);
    if (/invalid login|credentials/i.test(m)) return toast(x.errLogin, true);
    if (/confirm/i.test(m)) return toast('Email not confirmed', true);
    return toast(x.err + ' (' + m + ')', true);
  }
  await loadMe();
  var go = S.after || '#/account'; S.after = null;
  location.hash = go;
}

/* ---------------- images ---------------- */
function compress(file) {
  return new Promise(function (resolve, reject) {
    var img = new Image(), url = URL.createObjectURL(file);
    img.onload = function () {
      var max = 1280, w = img.width, h = img.height, k = Math.min(1, max / Math.max(w, h));
      var c = document.createElement('canvas'); c.width = Math.round(w * k); c.height = Math.round(h * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      c.toBlob(function (b) { b ? resolve(b) : reject(new Error('img')); }, 'image/jpeg', 0.8);
    };
    img.onerror = function () { URL.revokeObjectURL(url); reject(new Error('img')); };
    img.src = url;
  });
}
async function publish() {
  var x = t(), d = S.draft;
  d.title = document.getElementById('ptitle').value.trim();
  d.price = document.getElementById('pprice').value; d.old = document.getElementById('pold').value;
  d.cat = document.getElementById('pcat').value; d.city = document.getElementById('pcity').value;
  d.desc = document.getElementById('pdesc').value.trim(); d.wa = document.getElementById('pwa').value.trim();
  if (d.title.length < 2) return toast(x.errTitle, true);
  if (d.price === '' || Number(d.price) < 0) return toast(x.errPrice, true);
  if (!d.files.length) return toast(x.errPhoto, true);
  var btn = document.getElementById('pubBtn'); btn.disabled = true; btn.textContent = x.publishing;
  try {
    var uid = S.session.user.id, paths = [];
    for (var i = 0; i < d.files.length; i++) {
      var blob = await compress(d.files[i].file);
      var path = uid + '/' + Date.now() + '-' + i + '.jpg';
      var up = await sb.storage.from(BUCKET).upload(path, blob, { contentType: 'image/jpeg', upsert: false });
      if (up.error) throw up.error;
      paths.push(path);
    }
    var old = Number(d.old) > Number(d.price) ? Number(d.old) : null;
    var ins = await sb.from('products').insert({ seller_id: uid, title: d.title, description: d.desc, price: Number(d.price), old_price: old,
      category: d.cat, city: d.city, images: paths, whatsapp: normPhone(d.wa) || d.wa }).select('id').single();
    if (ins.error) throw ins.error;
    d.files.forEach(function (f) { URL.revokeObjectURL(f.url); });
    S.draft = { files: [], title: '', price: '', old: '', cat: 'phones', city: d.city, desc: '', wa: d.wa };
    toast(x.posted);
    location.hash = '#/p/' + ins.data.id;
  } catch (e) {
    btn.disabled = false; btn.textContent = x.publish;
    toast(x.err + ' (' + (e.message || e) + ')', true);
  }
}

/* ---------------- router ---------------- */
function nav() {
  var x = t(), hsh = location.hash || '#/', act = hsh.indexOf('#/search') === 0 ? 'search' : hsh.indexOf('#/post') === 0 ? 'post' :
    (hsh.indexOf('#/account') === 0 || hsh.indexOf('#/login') === 0 || hsh.indexOf('#/admin') === 0) ? 'account' : (hsh === '#/' || hsh === '#' || hsh === '') ? 'home' : '';
  var items = [['home', '#/', x.home, ICON.home], ['search', '#/search', x.search, ICON.search], ['post', '#/post', x.post, ICON.plus], ['account', '#/account', x.navAccount, ICON.user]];
  document.getElementById('nav').innerHTML = '<div class="in">' + items.map(function (n) {
    return '<a href="' + n[1] + '" class="' + (act === n[0] ? 'on' : '') + '"' + (act === n[0] ? ' aria-current="page"' : '') + '><span class="pl">' + svg(n[3], 22) + '</span>' + n[2] + '</a>'; }).join('') + '</div>';
}
function applyLang() {
  var ar = S.lang === 'ar';
  document.documentElement.lang = S.lang; document.documentElement.dir = ar ? 'rtl' : 'ltr';
  document.getElementById('brandName').textContent = t().brand;
  document.getElementById('brandTag').textContent = t().tag;
  document.getElementById('langBtn').textContent = t().langBtn;
  document.getElementById('langBtn').setAttribute('aria-label', ar ? 'Français' : 'العربية');
}
async function route() {
  modal('');
  applyLang(); nav();
  var hsh = (location.hash || '#/').replace(/^#/, '');
  var parts = hsh.split('/').filter(Boolean);
  window.scrollTo(0, 0);
  try {
    if (!parts.length) return await vHome();
    if (parts[0] === 'search') return await vSearch();
    if (parts[0] === 'p' && parts[1]) return await vProduct(parts[1]);
    if (parts[0] === 's' && parts[1]) return await vSeller(parts[1]);
    if (parts[0] === 'login') return S.session ? (location.hash = '#/account') : vLogin();
    if (parts[0] === 'post') return vPost();
    if (parts[0] === 'account') return await vAccount();
    if (parts[0] === 'admin') return await vAdmin();
    location.hash = '#/';
  } catch (e) {
    setApp('<div class="empty">' + t().err + '</div>');
  }
}

/* ---------------- events ---------------- */
document.addEventListener('click', async function (e) {
  var el = e.target.closest ? e.target.closest('[data-a]') : null;
  if (!el) return;
  var a = el.getAttribute('data-a'), id = el.getAttribute('data-id'), v = el.getAttribute('data-v'), x = t();
  if (a === 'closebg') { if (e.target === el) modal(''); return; }
  if (a === 'reason') { S.reason = Number(id); drawReport(); return; }
  e.preventDefault();
  switch (a) {
    case 'lang': S.lang = S.lang === 'ar' ? 'fr' : 'ar'; localSet('souq_lang', S.lang); route(); break;
    case 'close': modal(''); break;
    case 'install':
      if (deferredPrompt) { deferredPrompt.prompt(); try { await deferredPrompt.userChoice; } catch (er) {} deferredPrompt = null; refreshInstall(); }
      break;
    case 'cat': S.filters.cat = id; S.filters.q = ''; location.hash = '#/search'; break;
    case 'fcat': S.filters.cat = id; vSearch(); break;
    case 'fsort': S.filters.sort = id; vSearch(); break;
    case 'freset': S.filters = { q: '', cat: 'all', city: 'all', min: '', max: '', sort: 'new' }; vSearch(); break;
    case 'report': openReport(false); break;
    case 'reportSeller': openReport(true); break;
    case 'sendreport':
      var rr = await sb.from('reports').insert({ seller_id: S.reportCtx.seller_id, product_id: S.reportCtx.product_id, reporter_id: S.session.user.id,
        reason: x.reasons[S.reason], details: (document.getElementById('rdetails').value || '').trim() });
      if (rr.error) { toast(x.err, true); break; }
      modal(sheetHead(x.reportTitle) + '<p style="margin:0;line-height:1.7">' + x.reportThanks + '</p><button type="button" class="btn ghost" data-a="close">OK</button>');
      break;
    case 'review': openReview(); break;
    case 'star': S.stars = Number(id); drawReview(); break;
    case 'sendreview':
      var rv = await sb.from('reviews').upsert({ seller_id: S.currentSeller.id, reviewer_id: S.session.user.id, stars: S.stars,
        comment: (document.getElementById('rvtext').value || '').trim() }, { onConflict: 'seller_id,reviewer_id' });
      if (rv.error) { toast(x.err, true); break; }
      modal(''); toast(x.saved); vSeller(S.currentSeller.id); break;
    case 'ltab': S.loginTab = id; vLogin(); break;
    case 'lmode': S.loginMode = S.loginMode === 'login' ? 'signup' : 'login'; vLogin(); break;
    case 'logout': await sb.auth.signOut(); S.session = null; S.me = null; location.hash = '#/'; break;
    case 'addphoto': document.getElementById('pfile').click(); break;
    case 'rmphoto': var f = S.draft.files.splice(Number(id), 1)[0]; if (f) URL.revokeObjectURL(f.url); renderPhotos(); break;
    case 'delmine': confirmDelete(id); break;
    case 'dodelete':
      var del = await sb.from('products').delete().eq('id', id);
      if (del.error) { toast(x.err, true); break; }
      modal(''); toast(x.saved); location.hash = '#/account'; break;
    case 'afeat':
      var fr = await sb.from('products').update({ featured: v === 'true' }).eq('id', id);
      if (fr.error) toast(x.err, true); else { toast(x.saved); route(); }
      break;
    case 'aremove':
      var ar2 = await sb.from('products').update({ status: v }).eq('id', id);
      if (ar2.error) toast(x.err, true); else { toast(x.saved); route(); }
      break;
    case 'asus':
      var su = await sb.from('profiles').update({ is_suspended: v === 'true' }).eq('id', id);
      if (su.error) toast(x.err, true); else { toast(x.saved); route(); }
      break;
    case 'aver':
      var ve = await sb.from('profiles').update({ verified: v === 'true' }).eq('id', id);
      if (ve.error) toast(x.err, true); else { toast(x.saved); route(); }
      break;
    case 'atab': S.adminTab = id; vAdmin(); break;
    case 'rep':
      var rp = (S.reports || []).filter(function (r) { return r.id === id; })[0]; if (!rp) break;
      if (v === 'removed' && rp.product_id) await sb.from('products').update({ status: 'removed' }).eq('id', rp.product_id);
      if (v === 'suspended') await sb.from('profiles').update({ is_suspended: true }).eq('id', rp.seller_id);
      var up = await sb.from('reports').update({ status: v }).eq('id', id);
      if (up.error) toast(x.err, true); else { toast(x.saved); vAdmin(); }
      break;
  }
});
document.addEventListener('submit', function (e) {
  e.preventDefault();
  if (e.target.id === 'authForm') submitAuth();
  if (e.target.id === 'postForm') publish();
  if (e.target.id === 'profForm') saveProfile();
});
async function saveProfile() {
  var x = t();
  var r = await sb.from('profiles').update({ full_name: document.getElementById('prname').value.trim(), phone: normPhone(document.getElementById('prphone').value) || document.getElementById('prphone').value.trim(),
    city: document.getElementById('prcity').value }).eq('id', S.session.user.id);
  if (r.error) return toast(x.err, true);
  await loadMe(); toast(x.saved); vAccount();
}
var qTimer;
document.addEventListener('input', function (e) {
  var id = e.target.id;
  if (id === 'q') { S.filters.q = e.target.value; clearTimeout(qTimer); qTimer = setTimeout(runSearch, 350); }
  if (id === 'fmin') { S.filters.min = e.target.value; clearTimeout(qTimer); qTimer = setTimeout(runSearch, 500); }
  if (id === 'fmax') { S.filters.max = e.target.value; clearTimeout(qTimer); qTimer = setTimeout(runSearch, 500); }
});
document.addEventListener('change', function (e) {
  var id = e.target.id;
  if (id === 'fcity') { S.filters.city = e.target.value; runSearch(); }
  if (id === 'pfile') {
    var files = Array.prototype.slice.call(e.target.files || []);
    files.forEach(function (f) { if (S.draft.files.length < 5 && /^image\//.test(f.type)) S.draft.files.push({ file: f, url: URL.createObjectURL(f) }); });
    e.target.value = '';
    ['ptitle', 'pprice', 'pold', 'pdesc', 'pwa'].forEach(function (k) { var el = document.getElementById(k); if (el) S.draft[{ ptitle: 'title', pprice: 'price', pold: 'old', pdesc: 'desc', pwa: 'wa' }[k]] = el.value; });
    renderPhotos();
  }
});

window.addEventListener('hashchange', route);
sb.auth.onAuthStateChange(function (ev) { if (ev === 'SIGNED_OUT') { S.session = null; S.me = null; } });
loadMe().then(route);
})();
