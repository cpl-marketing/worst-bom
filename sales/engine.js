/* Plain rules, no AI at run time: the same input always gives the same answer, and nothing can be invented. */
(function (root) {
const PROOF = root.PROOF || require("./proof.js");
const has = (t, words) => words.some(w => new RegExp("(^|[^a-zäöüß])" + w, "i").test(t));

// Each objection: words that reveal it, the tags that answer it, and what the rep says around the proof.
const L = "https://luminovo.com", fact = (path, tags, quote, en, de, limit) => ({story:{name:"Luminovo website", url:L+path, type:"any"}, c:{tags, quote, en, de, limit}});
const POV = fact("/faq/does-luminovo-offer-a-free-trial",[],"no commitment necessary","there is no free trial, but there is a test phase with your own data and no commitment","eine kostenlose Testversion gibt es nicht, aber eine Testphase mit Ihren eigenen Daten und ohne Verpflichtung","Ask what the test phase includes before you promise it.");
const SEC = fact("/demo",[],"Luminovo is ISO 27001-certified, employs encryption, adheres to GDPR","Luminovo is ISO 27001 certified, encrypts data and follows GDPR","Luminovo ist nach ISO 27001 zertifiziert, verschlüsselt Daten und hält die DSGVO ein","A company statement. A security review needs documents, not a sentence.");
const ITAR = fact("",[],"ITAR-registered","Luminovo is ITAR-registered","Luminovo ist ITAR-registriert","Registered is not the same as approved for your data. A specialist must answer the rest.");
const DIY = fact("/products/configure-price-quote",[],"also needs live prices and stock, your own contract prices, and supplier connections that someone keeps working","a quoting tool also needs live prices, your contract prices and supplier connections that someone keeps working","ein Kalkulationstool braucht auch aktuelle Preise, Ihre Vertragspreise und Lieferantenanbindungen, die jemand pflegt","Luminovo's own argument, not customer proof.");
const CSV = fact("/products/configure-price-quote",[],"through CSV files or an API","data can move between your ERP and Luminovo through CSV files or an API","Daten lassen sich per CSV-Datei oder Schnittstelle zwischen ERP und Luminovo austauschen","Check that CSV covers what this customer needs.");
const EMSPART = fact("/platform/procurement-intelligence",[],"benchmark quotes using fact-based labor and manufacturing should-costs","you can check your EMS partner's quotes against what the work should cost","Sie können die Angebote Ihres EMS-Partners mit den Soll-Kosten vergleichen","A product claim. No customer story covers it yet.");
const OBJ = [
 {id:"audit-roi", name:"Wants medical proof: audit passed and money back", need:["audit","medical","roi"], tags:["audit","medical","compliance"],
  test:t=>has(t,["audit","fda","mdr","13485","medical","medizin"]) && has(t,["money back","payback","pay back","roi","return","within a year","amorti","rechnet"]),
  en:"The closest is TQ Group. They build electronics for medical technology, and customers audit them almost every week. They're a manufacturer, not a device maker, and we haven't published a payback figure. So let's work out yours. How many hours did your last audit take?",
  de:"Am nächsten kommt die TQ Group. Sie fertigt Elektronik für die Medizintechnik und wird fast jede Woche von Kunden auditiert. TQ ist ein Fertiger, kein Gerätehersteller, und eine Zahl zur Amortisation haben wir nicht veröffentlicht. Rechnen wir also Ihre aus. Wie viele Stunden hat Ihr letztes Audit gekostet?"},
 {id:"disruption", name:"Fear of disruption, know-how sits with a few experts", need:["disruption"], tags:["disruption","experts","people","time"],
  test:t=>has(t,["slow us","retrain","onboard","roll-out","rollout","change management","used to the way","always done","set in","eingespielt","umstellung","umgewöhn","schulung","slow down","disrupt","half a year","months to","too long","learn","training","adopt","by heart","estimator","no time","have time","time to implement","capacity","busy","years experience","years of experience","doesn't need a computer","keine zeit","keine kapazität","erfahrung","einführung","auswendig","verlangsam","einarbeit"]),
  en:"Your experts know things no software knows, and you should keep it that way. The tool does the typing and price lookups, and they decide. Start with one type of quote next to your current process, and stop if it slows them down.",
  de:"Ihre Experten wissen Dinge, die keine Software weiß, und das soll so bleiben. Das Tool übernimmt Tippen und Preissuche, sie entscheiden. Starten Sie mit einer Angebotsart parallel zum heutigen Prozess, und hören Sie auf, wenn es bremst."},
 {id:"have-tool-cost", name:"Has a risk tool, but sees cost too late", need:["cost-late"], tags:["cost-late","savings"],
  test:t=>has(t,["cost","kosten","price","preis"]) && has(t,["development","design","finished","too late","entwicklung","zu spät","late"]),
  en:"Then let's leave risk aside. The question is whether you can see the cost while the design can still change. Bring one product that's still in development and we'll cost it together.",
  de:"Dann lassen wir das Thema Risiko beiseite. Die Frage ist, ob Sie die Kosten sehen, solange sich das Design noch ändern lässt. Bringen Sie ein Produkt mit, das noch in Entwicklung ist, und wir kalkulieren es gemeinsam."},
 {id:"itar", name:"Export control and ITAR", tags:[], facts:[ITAR,SEC], person:"Export control goes to a specialist. Don't answer beyond the public sentence.",
  test:t=>has(t,["itar","export control","ear99","exportkontroll"]),
  en:"I can tell you what's public, and then I'll bring in the person who handles this. I won't guess on export control.",
  de:"Ich kann Ihnen sagen, was öffentlich ist, und hole dann die zuständige Person dazu. Bei Exportkontrolle rate ich nicht."},
 {id:"security", name:"Data protection and secrecy", tags:[], facts:[SEC], person:"Send the security documents. Contract and NDA questions go to legal.",
  test:t=>has(t,["nda","secur","hack","breach","leak","our files","where is the data","where are the servers","server","sensitive","geistiges eigentum","daten sicher","sicherheit","confidential","gdpr","data protect","data is protect","data protected","customer data","our data","in the cloud","cloud","geheim","datenschutz","dsgvo","vertraulich","ip leak"]),
  en:"You're right to ask before you upload anything. Let's start with one of your own old BOMs, not a customer's, and I'll send our security documents today.",
  de:"Gut, dass Sie fragen, bevor Sie etwas hochladen. Beginnen wir mit einer eigenen alten Stückliste statt einer Kundenstückliste, und ich schicke Ihnen heute unsere Sicherheitsunterlagen."},
 {id:"lock-in", name:"Fear of depending on one vendor", tags:[], facts:[CSV,POV], person:"Data export at the end of the contract is a legal question. Get the exact terms.",
  test:t=>has(t,["lock-in","get bought","acquired","tied to","stuck with","switch away","get out of","get our data out","vendor risk","still exist","binden","pleite","locked in","lock in","depend","abhängig","go bust","go out of business","startup","start-up","around in"]),
  en:"Fair point. Ask us in writing how you get your data out, and ask it before you sign.",
  de:"Berechtigter Punkt. Lassen Sie sich schriftlich geben, wie Sie Ihre Daten zurückbekommen, und zwar vor der Unterschrift."},
 {id:"diy-ai", name:"Can build it with ChatGPT or in-house", tags:["accuracy","experts"], facts:[DIY],
  test:t=>has(t,["chatgpt","claude","write a script","our own script","python","macro","our it guys","our developers","develop our own","own tool","skript","eigenes tool","selber bauen","selbst programm","copilot","llm","build it","build our own","built our own","in-house","inhouse","ourselves","selbst bauen","selbst entwickel","eigenentwicklung"]),
  en:"For a one-off, use it. The question is who keeps the supplier prices current next month. You can also connect your assistant to Luminovo and build on top.",
  de:"Für einen Einzelfall reicht das. Die Frage ist, wer nächsten Monat die Lieferantenpreise aktuell hält. Sie können Ihren Assistenten auch mit Luminovo verbinden und darauf aufbauen."},
 {id:"free-tool", name:"Uses free distributor tools", tags:["speed","excel"],
  test:t=>has(t,["free","octopart","findchips","digikey","mouser","kostenlos","gratis"]),
  en:"Keep it for quick checks. It shows you one shop's price. How often do you copy those prices into a spreadsheet, and how old are they when the quote goes out?",
  de:"Für schnelle Prüfungen ist das gut. Sie sehen aber nur die Preise eines Anbieters. Wie oft kopieren Sie sie in eine Tabelle, und wie alt sind sie, wenn das Angebot rausgeht?"},
 {id:"past-failure", name:"A past tool failed", tags:["past-failure","have-tool"], facts:[],
  test:t=>has(t,["failed","tried","been there","waste of","total waste","different vendor","last time","never worked","shelfware","nobody used","went wrong","enttäusch","hat nicht funktioniert","didn't work","did not work","burned","burnt","bad experience","gescheitert","schlechte erfahrung","schon versucht","last tool"]),
  en:"What went wrong last time? If it's the same thing here, I'd rather we find out in the first week than after you've signed.",
  de:"Was ist beim letzten Mal schiefgegangen? Wenn das hier genauso wäre, sollten wir es in der ersten Woche merken und nicht nach der Unterschrift."},
 {id:"low-volume", name:"Too few quotes or too small", tags:["small","lost-deals","capacity"], person:"With very few quotes a month, it may not pay off. Work out the hours together before you book a demo.",
  test:t=>has(t,["only do","only have","person shop","people shop","man shop","tiny","small team","we're small","we are small","per month is all","a few quotes","a couple of","zu wenig","kleiner betrieb","kleine firma","few quotes","too small","small company","small shop","our size","not enough","zu klein","wenige anfragen","nur wenige","handful"]),
  en:"Then it might not be worth it, and I'd rather say so now. How many hours does each one take, and how many did you lose because the answer came late?",
  de:"Dann lohnt es sich vielleicht nicht, und das sage ich lieber gleich. Wie viele Stunden kostet ein Angebot, und wie viele Aufträge gingen verloren, weil die Antwort zu spät kam?"},
 {id:"relationships", name:"Wins on relationships, not speed", tags:["relationships","lost-deals"],
  test:t=>has(t,["relationship","loyal","trust us","personal contact","know us","persönlich","vertrauen uns","know our customers","not speed","beziehung","stammkunden","quality, not"]),
  en:"Then protect the time your people spend with customers. How much of your best person's week goes into parts lists?",
  de:"Dann schützen Sie die Zeit, die Ihre Leute mit Kunden verbringen. Wie viel der Woche Ihrer besten Kraft geht für Stücklisten drauf?"},
 {id:"ems-does-it", name:"The EMS partner does the sourcing", tags:["suppliers","savings"], facts:[EMSPART],
  test:t=>has(t,["our ems","ems does","our manufacturer","our contract manufacturer","fertigungspartner","partner buys","partner handles","supplier handles","turnkey","they buy the parts","lohnfertiger","bestücker","ems partner","contract manufacturer does","outsourc","unser ems","fertiger macht","dienstleister"]),
  en:"And you still pay for the parts. When did you last check their prices against the market?",
  de:"Und die Teile zahlen trotzdem Sie. Wann haben Sie deren Preise zuletzt mit dem Markt verglichen?"},
 {id:"suppliers", name:"Has too many suppliers", tags:["suppliers"],
  test:t=>has(t,["number of suppliers","cut suppliers","cut our supplier","reduce suppliers","reduce our supplier","vendor list","vendor base","lieferanten reduzieren","weniger lieferanten","too many suppliers","many suppliers","supplier base","fewer suppliers","consolidat","zu viele lieferanten","lieferantenbasis"]),
  en:"Before you cut, you need to see who really delivers on time and at what price. Then the list almost writes itself.",
  de:"Bevor Sie kürzen, müssen Sie sehen, wer wirklich pünktlich und zu welchem Preis liefert. Dann ergibt sich die Liste fast von selbst."},
 {id:"prices-ok", name:"Prices are falling or fixed by contract", tags:["contracts","savings"],
  test:t=>has(t,["falling","dropping","market is soft","soft market","upper hand","buyer's market","good prices","best prices","happy with our distrib","two distributors","one distributor","locked prices","prices are locked","prices are good","negotiated","gute preise","preise sind gut","ausgehandelt","fest vereinbart","prices are down","going down","framework","fixed","long-term agreement","frame contract","rahmenvertr","fallen","sinken","festpreis"]),
  en:"That's a good moment to check. When the market falls, a fixed price can turn into an expensive one. Let's compare your 50 biggest parts with today's prices.",
  de:"Das ist ein guter Zeitpunkt zum Prüfen. Wenn der Markt fällt, kann ein Festpreis teuer werden. Vergleichen wir Ihre 50 wichtigsten Teile mit den heutigen Preisen."},
 {id:"adoption", name:"Other teams won't use it", tags:["adoption","people"],
  test:t=>has(t,["won't use","will not use","hate","resist","push back","never log in","too many tools","too many systems","learn another","wehren","ablehn","schon genug tools","zu viele tools","another system","another tool","one more tool","yet another","engineering won","team won't","people won't","nicht nutzen","noch ein tool","noch ein system","akzeptanz"]),
  en:"Then don't roll it out. Let one engineer check one BOM and tell you whether it saved time. If they don't come back to it on their own, you have your answer.",
  de:"Dann führen Sie es nicht flächendeckend ein. Lassen Sie eine Person aus der Entwicklung eine Stückliste prüfen. Wenn sie nicht von selbst wiederkommt, haben Sie Ihre Antwort."},
 {id:"stall", name:"Polite no, or not now", tags:["lost-deals","savings"], person:"This may be a polite no. Ask one honest question before you send anything.",
  test:t=>has(t,["send me","some information","after the summer","after summer","after the holidays","let's talk","circle back","touch base","in a few months","next spring","other priorities","bad time","brochure","email me","nach dem sommer","melden uns","im moment nicht","andere prioritäten","unterlagen","not a priority","not now","next year","next quarter","call me","call back","later","think about it","no interest","not interested","keine priorität","nächstes jahr","schicken sie","später","kein interesse","kein bedarf"]),
  en:"Happy to. So I send the right thing: is it the timing, or is this simply not a problem for you? Either answer is fine.",
  de:"Gerne. Damit ich das Richtige schicke: Liegt es am Zeitpunkt, oder ist das für Sie einfach kein Problem? Beides ist in Ordnung."},
 {id:"cfo", name:"Needs to convince finance", tags:["roi","savings"], person:"Build the calculation with their numbers. Don't send the website calculator, because it doesn't show its assumptions.",
  test:t=>has(t,["cfo","finance","chef","boss","approve","approval","sign off","management won't","genehmig","freigabe","vorstand","chefetage","business case","my boss","convince","the board","board of","geschäftsführung","finanz","überzeugen"]),
  en:"Then let's build it with your numbers, not ours. Three are enough: hours per quote, yearly spend on parts, and orders lost for being late.",
  de:"Dann rechnen wir mit Ihren Zahlen, nicht mit unseren. Drei reichen: Stunden pro Angebot, jährliche Ausgaben für Bauteile und Aufträge, die wegen Verspätung verloren gingen."},
 {id:"have-tool", name:"Already has a tool", need:["have-tool"], tags:["have-tool"],
  test:t=>has(t,["already have","already use","happy with","satisfied with","what we have","current tool","current system","existing tool","zufrieden","haben ein tool","haben ein system","siliconexpert","z2data","calcuquote","competitor","other vendor","cheaper","wettbewerber","günstiger","our tool","our software","haben schon","bereits"]),
  en:"Keep what works. What does your team still do by hand after the tool has given its answer? That gap is the only thing worth discussing.",
  de:"Behalten Sie, was funktioniert. Was macht Ihr Team noch von Hand, nachdem das Tool seine Antwort geliefert hat? Nur über diese Lücke lohnt es sich zu sprechen."},
 {id:"audit", name:"Audit and compliance proof", need:["audit"], tags:["audit","compliance","medical"],
  test:t=>has(t,["audit","complian","reach","rohs","certif","zertifi","fda","mdr","13485"]),
  en:"Software doesn't pass an audit, people do. What it can do is have the supplier and parts records ready when the auditor asks.",
  de:"Software besteht kein Audit, das tun Menschen. Sie kann aber dafür sorgen, dass Lieferanten- und Teiledaten bereitliegen, wenn der Auditor fragt."},
 {id:"price", name:"Too expensive or unclear return", need:["roi"], tags:["roi","price","savings","cost-of-tool","small"],
  test:t=>has(t,["expensive","budget","a lot of money","pricey","too much","subscription","licence","license","fee","zu viel geld","lizenz","too small","price","cost","afford","roi","payback","money","teuer","kosten","zu klein","lohnt"]),
  en:"Let's not argue about price before we know what the problem costs you. Give me your quotes per month and hours per quote, and we'll see if it pays off. If it doesn't, I'll tell you.",
  de:"Lassen Sie uns nicht über den Preis reden, bevor wir wissen, was das Problem kostet. Nennen Sie mir Angebote pro Monat und Stunden pro Angebot, dann sehen wir, ob es sich lohnt. Wenn nicht, sage ich es Ihnen."},
 {id:"excel", name:"Excel works fine", need:["excel"], tags:["excel","speed","lost-deals"],
  test:t=>has(t,["excel","spreadsheet","by hand","google sheet","pen and paper","von hand","works fine","manual","tabelle"]),
  en:"Excel is fine until the prices in it are old. How many quotes went out late last month?",
  de:"Excel funktioniert, bis die Preise darin veraltet sind. Wie viele Angebote gingen letzten Monat zu spät raus?"},
 {id:"it", name:"ERP or IT effort", need:["it"], tags:["it","erp","disruption"],
  test:t=>has(t,["erp","sap","oracle","dynamics","netsuite","infor","abas","proalpha","navision","nothing gets connected","connect to","api","csv","anbind","s/4","migration","integrat","it team","it department","it-abteilung","schnittstelle"]),
  en:"You can start without the ERP connection and add it later. Luminovo itself says a full ERP integration can take up to a year, so let's plan it separately.",
  de:"Sie können ohne ERP-Anbindung starten und sie später ergänzen. Luminovo sagt selbst, dass eine volle ERP-Integration bis zu einem Jahr dauern kann. Planen wir sie also getrennt.", facts:[CSV]},
 {id:"trust", name:"Doesn't trust AI or the data", need:["ai-trust"], tags:["ai-trust","accuracy","experts"],
  test:t=>has(t,["trust","ai ","prices are right","prices right","is right","are correct","black box","how do i know","double check","prove it","make things up","richtig sind","stimmen die","stimmt das","ki ","hallucin","wrong","accura","mistake","error","vertrau","fehler"]),
  en:"Don't trust it, test it. Take a quote you've already sent, run it again, and compare line by line.",
  de:"Vertrauen Sie nicht, testen Sie. Nehmen Sie ein bereits verschicktes Angebot, rechnen Sie es neu und vergleichen Sie Zeile für Zeile."},
];
// Two rules that single words can't express.
const extra = {trust:t => /know .*(price|data|number)s? (is|are) (right|correct|real)/i.test(t), "low-volume":t => /\b(two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|fifteen|twenty|\d{1,2})[- ](person|people|man)\b/i.test(t)};
const FACTS = [POV,SEC,ITAR,DIY,CSV,EMSPART];
const NONE = {id:"unknown", name:"Not recognised", need:["?"], tags:["speed","savings"],
  en:"I want to be sure I understand. What would have to be true for this to be worth another conversation?",
  de:"Ich möchte sicher sein, dass ich Sie richtig verstehe. Was müsste erfüllt sein, damit sich ein weiteres Gespräch lohnt?"};

const INDUSTRY = {medical:["medical","medizin","ventilat","beatmung","health","device maker","diagnos"],sensor:["sensor","camera","kamera"],automotive:["automotive","auto","car","vehicle","e-mobility"],
 aerospace:["aero","space","avion"],defense:["defen","militar"],energy:["energy","power","solar","rail","oil"],consumer:["consumer","household","pool"],industrial:["industr","automation","machine","maschin"],prototype:["prototyp","small series","kleinserie"],robotics:["robot"]};
const ROLE = {procurement:["purchas","procure","buyer","commodity","sourcing","einkauf"],quality:["quality","qualit","regulat"],operations:["operat","production","plant","coo","betrieb","produktion"],sales:["sales","vertrieb","account"],engineering:["engineer","r&d","development","entwicklung","cto"],finance:["cfo","financ","controll"],management:["ceo","owner","managing","geschäftsf","founder","president"]};
const pick = (t, map) => Object.keys(map).filter(k => has(t, map[k]));

function answer(input) {
  const industry = input.industry || "", contact = input.contact || "", objection = input.objection || "";
  const size = +input.size || 0, region = input.region || "", type = input.type || (has(industry,["ems","contract manufactur","fertiger"]) ? "ems" : "oem");
  const inds = pick(industry, INDUSTRY), roles = pick(contact, ROLE);
  const found = OBJ.filter(o => o.test(objection) || (extra[o.id] && extra[o.id](objection)));
  found.sort((a,b) => !!(extra[b.id] && extra[b.id](objection)) - !!(extra[a.id] && extra[a.id](objection)));
  const picked = OBJ.find(o => o.id === input.pick), obj = picked || found[0] || NONE;

  const rank = t => { const i = obj.tags.indexOf(t); return i < 0 ? 99 : i; };

  const ranked = PROOF.map(s => {
    const why = []; let n = 0;
    const hit = s.claims.filter(c => c.tags.some(t => obj.tags.includes(t)));
    if (!hit.length) return null;
    const main = hit.filter(c => c.tags.includes(obj.tags[0])).length;
    n += main ? 6 : 2; why.push(main ? "answers this objection" : "partly answers this objection");
    if (s.type === type) { n += 4; why.push(type === "ems" ? "also an electronics manufacturer" : "also makes its own products"); }
    const ind = s.industries.filter(i => inds.includes(i)); if (ind.length) { n += 2 * Math.min(ind.length, 2); why.push("same industry: " + ind.join(", ")); }
    if (roles.some(r => s.roles.includes(r))) { n += 1; why.push("speaks to this role"); }
    if (region && s.region === region) { n += 2; why.push("same region"); }
    if (size) { const mid = (s.size[0]+s.size[1])/2, r = Math.max(mid/size, size/mid); if (r < 2) { n += 2; why.push("similar size"); } else if (r > 8) { n -= 1; why.push("very different size"); } }
    if (s.year < 2025) { n -= 1; why.push("older story (" + s.year + ")"); }
    if (obj.id === "audit-roi" && s.id === "tq-group") { n += 10; why.push("its story covers customer audits"); } // the audit matters more than size or company type here
    return {story:s, score:n, why, hit};
  }).filter(Boolean).sort((a,b) => b.score - a.score || b.story.year - a.story.year);

  // Best story first, then fill the worries it doesn't cover. Never use a claim that doesn't fit the objection.
  if (!ranked.length) ranked.push(...PROOF.filter(s => s.type === type).slice(0,1).map(s => ({story:s, score:0, why:["no customer story answers this"], hit:[]})));
  const best = ranked[0], lines = [], covered = new Set();
  const old = l => /before Luminovo/.test(l.c.limit);
  const all = ranked.flatMap(r => r.hit.map(c => ({story:r.story, c}))).sort((a,b) => (b.story.type === type) - (a.story.type === type));
  const take = l => { if (l && lines.length < 3 && !lines.some(x => x.c === l.c)) { lines.push(l); l.c.tags.forEach(t => covered.add(t)); } };
  (obj.facts || []).forEach(take);
  take(all.filter(l => l.story === best.story).sort((a,b) => Math.min(...a.c.tags.map(rank)) - Math.min(...b.c.tags.map(rank)))[0]);
  if (lines[0] && old(lines[0])) take(all.find(l => l.story === best.story && !old(l))); // a problem needs its result
  obj.tags.slice(0,3).forEach(t => { if (!covered.has(t)) { // prefer the claim that covers most of the worry, then the better story
    const fits = all.filter(l => l.c.tags.includes(t) && !old(l) && (l.story.type === type || t === obj.tags[0])), n = l => l.c.tags.filter(x => obj.tags.includes(x)).length;
    take(fits.sort((a,b) => n(b) - n(a))[0]); } });
  const rest = all.filter(l => !old(l)); rest.filter(l => l.c.tags.includes(obj.tags[0])).forEach(take); rest.forEach(take);

  const stop = [];
  if (obj === NONE) stop.push("I don't recognise this objection. A person should read it before anyone replies.");
  if (obj.person) stop.push(obj.person);
  if (!best.hit.length) stop.push("No public customer story covers this. Use only the statements below.");
  if (obj.id === "audit-roi") stop.push("The proof this buyer asks for doesn't exist in public. Don't send a reference as if it did. Ask customer success for a private reference call, and bring in a solution engineer for the payback.");
  if (inds.includes("medical") && type === "oem") stop.push("No public case study comes from a medical device maker. The stories below are neighbours, not matches.");
  if (found.length > 1 && !picked && !["audit-roi","have-tool-cost"].includes(obj.id)) stop.push("There's more than one worry here (" + found.map(f=>f.name.toLowerCase()).join("; ") + "). Ask which one matters most.");
  if (best.hit.length && best.story.type !== type) stop.push("The best story comes from a different kind of company. Say so on the call.");
  if (/half a year|\d+ (weeks|months)|how long/i.test(objection)) stop.push("Don't promise a go-live date. The public numbers differ: 10 days, under four weeks, and up to a year for a full ERP integration. Let the implementation team commit.");
  if (has(industry + " " + (input.country||""), ["france","frankreich","french"])) stop.push("The buyer is in France. English is the safe default, and a native speaker should write a French version.");
  if (has(objection,["guarante","garant","contract","vertrag","discount","rabatt","legal","itar","security"])) stop.push("Contract, discount, security and export questions go to a person.");

  const cap = s => s[0].toUpperCase() + s.slice(1);
  const say = lines.map(l => ({text:cap(l.c.en)+".", url:l.story.url, quote:[l.c.quote,...(l.c.also||[])].join('" and "'), limit:l.c.limit, name:l.story.name}));
  // The email names two companies at most. The call notes keep the rest.
  const two = [...new Set(lines.map(l => l.story.url))].slice(0,2), mail = two.flatMap(u => lines.filter(l => l.story.url === u));
  const body = k => mail.map(l => cap(l.c[k]) + ".").join(" ");
  const open = {en:{disruption:"You're worried that new software would slow your team down. Here's how it went for others:","have-tool-cost":"You told me risk is covered, and that the real problem is seeing cost too late."},
                de:{disruption:"Sie befürchten, dass neue Software Ihr Team bremst. So lief es bei anderen:","have-tool-cost":"Sie haben mir gesagt, dass das Thema Risiko abgedeckt ist und dass Sie die Kosten zu spät sehen."}};
  const step = {en:{ems:"Could you pick one quote your team has already finished? We run it again together in 30 minutes and compare.",oem:"Could you bring one product that is still in development? In 30 minutes we look at its costs and risks together."},
                de:{ems:"Können Sie ein Angebot auswählen, das Ihr Team bereits abgeschlossen hat? Wir rechnen es in 30 Minuten gemeinsam nach und vergleichen.",oem:"Können Sie ein Produkt mitbringen, das noch in Entwicklung ist? In 30 Minuten sehen wir uns Kosten und Risiken gemeinsam an."}};
  const subj = {en:{"audit-roi":"Your question about audits and payback",disruption:"Trying it on one quote","have-tool-cost":"Seeing cost before the design is final"},de:{"audit-roi":"Ihre Frage zu Audit und Amortisation",disruption:"Ein Test mit einem einzigen Angebot","have-tool-cost":"Kosten sehen, bevor das Design steht"}};
  const src = two;
  const email = obj === NONE ? null : {
   en:`Subject: ${subj.en[obj.id]||"Following up on our call"}\n\nHello [name],\n\n${open.en[obj.id]||"Thanks for telling me what worries you. Here's what I can show you on that:"}\n\n${body("en")}\n\n${step.en[type]}\n\nBest regards\n[rep]\n\nSource${src.length>1?"s":""}: ${src.join(" , ")}`,
   de:`Betreff: ${subj.de[obj.id]||"Zu unserem Gespräch"}\n\nGuten Tag [Name],\n\n${open.de[obj.id]||"danke, dass Sie Ihre Bedenken offen angesprochen haben. Das kann ich Ihnen dazu zeigen:"}\n\n${body("de")}\n\n${step.de[type]}\n\nMit freundlichen Grüßen\n[Vertrieb]\n\nQuelle${src.length>1?"n":""}: ${src.join(" , ")}`};
  // Audit plus payback: no public story proves it, so the email leads with the nearest one, names the gap and asks for two numbers.
  if (obj.id === "audit-roi") {
    const med = has(objection + " " + industry, INDUSTRY.medical), url = PROOF.find(s => s.id === "tq-group").url;
    email.en = `Subject: ${subj.en["audit-roi"]}\n\nHello [name],\n\n${med ? "You asked for a medical device maker that passed its audit and got its money back within a year." : "You asked about audits and payback."} The closest example I can share is TQ Group, which builds electronics for medical technology. Its customers audit it almost every week, and with Luminovo its supplier records are ready without preparation.\n\n${med ? "TQ is a manufacturer, not a device maker, and we" : "We"} haven't published a payback figure. So let's work out yours. Could you send me two numbers: the hours you spent on your last audit, and your yearly electronics spend?\n\nI'll send back a calculation you can check, and I'll ask our team for a reference closer to your case.\n\nBest regards\n[rep]\n\nSource: ${url}`;
    email.de = `Betreff: ${subj.de["audit-roi"]}\n\nGuten Tag [Name],\n\n${med ? "Sie haben nach einem Medizingerätehersteller gefragt, der sein Audit bestanden und die Investition innerhalb eines Jahres zurückverdient hat." : "Sie haben nach Audits und Amortisation gefragt."} Das nächstliegende Beispiel, das ich Ihnen nennen kann, ist die TQ Group, die Elektronik für die Medizintechnik fertigt. Sie wird fast jede Woche von Kunden auditiert, und mit Luminovo liegen ihre Lieferantenunterlagen ohne Vorbereitung bereit.\n\n${med ? "TQ ist ein Fertiger, kein Gerätehersteller, und eine Zahl zur Amortisation haben wir nicht veröffentlicht." : "Eine Zahl zur Amortisation haben wir nicht veröffentlicht."} Rechnen wir also Ihre aus. Können Sie mir zwei Zahlen schicken: die Stunden für Ihr letztes Audit und Ihr jährliches Einkaufsvolumen für Elektronik?\n\nSie bekommen von mir eine Rechnung, die Sie prüfen können, und ich frage bei uns nach einer Referenz, die näher an Ihrem Fall ist.\n\nMit freundlichen Grüßen\n[Vertrieb]\n\nQuelle: ${url}`;
  }
  return {id:obj.id, objection:obj.name, picked:!!picked, options:OBJ.map(o => ({id:o.id, name:o.name})), noStory:!best.hit.length, best:{name:best.story.name,url:best.story.url,country:best.story.country,year:best.story.year,why:best.why,score:best.score},
    alternatives:ranked.slice(1,4).map(r=>({name:r.story.name,url:r.story.url,score:r.score,why:r.why})), say, reply:{en:obj.en,de:obj.de}, email, stop};
}
const DEALS = [
 {key:"A",label:"EMS provider, Ohio",type:"ems",industry:"EMS, small series for industrial customers",country:"United States",region:"us",size:220,contact:"VP of operations",objection:"My two estimators know every part by heart. New software would slow us down for half a year."},
 {key:"B",label:"Sensor maker, southern Germany",type:"oem",industry:"Industrial sensors",country:"Germany",region:"eu",size:900,contact:"Head of strategic purchasing",objection:"We already have a risk tool. Our problem is cost, and we only see it when development is finished."},
 {key:"C",label:"Ventilator maker, France",type:"oem",industry:"Medical devices, ventilators",country:"France",region:"eu",size:400,contact:"Director of quality and purchasing",objection:"Show me a medical device maker that passed its audit with your software and got its money back within a year."}];
root.LumiSales = {answer, DEALS, FACTS}; if (typeof module !== "undefined") module.exports = {answer, DEALS, FACTS};
})(typeof window !== "undefined" ? window : globalThis);
