
"use strict";
const GraceTrim=(()=>{
 const courses={45:{name:'Bidevind / kryds',main:12,jib:9,mainText:'Hal storskødet hjem til et stabilt agterlig uden at kvæle luftstrømmen. Slæk lidt i pustene; justér kicking strap, så bommen ikke løfter sig ukontrolleret.',jibText:'Hal hjem gradvist, efterhånden som båden får fart. Brug begge ticklers i samme højde til fintrim af skøde eller kurs.',steer:'Hold fart gennem vendingerne; undgå at presse båden for højt mod vinden.'},65:{name:'Foran for tværs',main:26,jib:20,mainText:'Slæk storskødet til lige før sejlet begynder at løfte ved masten; hal en smule igen. Tilpas kicking strap til bomløft.',jibText:'Slæk skødet i forhold til krydstrim. Brug de forreste ticklers til at finde den vinkel, hvor begge strømmer.',steer:'Søg en rolig, effektiv kurs med lavt rortryk.'},90:{name:'Halvvind',main:47,jib:34,mainText:'Slæk storskødet, så sejlet arbejder uden at blafre. Kicking strap styrer twist, når skødet ligger mere vandret.',jibText:'Slæk fokkeskødet gradvist, så begge ticklers arbejder. Den selvslående fok kan være vanskelig at få optimal facon på denne kurs.',steer:'Hold øje med ændringer i tilsyneladende vind, når båden accelererer.'},135:{name:'Slør',main:68,jib:49,mainText:'Lad bommen komme ud, men hold afstand til vant og salingshorn. Brug kicking strap til at holde en rolig, kontrolleret agterligsfacon.',jibText:'Slæk skødet; hvis fokken står i læ af storsejlet og falder sammen, så vælg en lidt skarpere kurs eller rul den ind, når det kan gøres sikkert.',steer:'Hold stabil kurs og undgå at bommen kan svinge ukontrolleret over.'},170:{name:'Læns',main:78,jib:54,mainText:'Hold bommen fri af riggen og kontrollér bomløft med kicking strap. Undgå utilsigtet bomning; overvej korrekt monteret preventer.',jibText:'Fokken kan stå i vindskyggen bag storsejlet. Rul den ind, hvis den står ustabilt, eller vælg to kontrollerede slørben i stedet.',steer:'Sejl helst et kontrolleret slør frem for næsten plat læns, især i sø og pust. Planlæg bomning og hold besætningen fri af bommen.'}};
 const ms=v=>v.toLocaleString('da-DK',{minimumFractionDigits:1,maximumFractionDigits:1});
 function reefRecommendation(speed,angle,waves,gust=null){
  const known=gust!==null&&gust!==''&&Number.isFinite(Number(gust))&&Number(gust)>=0;
  const wind=Math.max(speed,known?Number(gust):speed),shift=(angle<=65?.5:0)+(waves?.5:0);
  const caution=wind>=13.9,stop=wind>=17.2;
  const stage=stop?null:wind>=12.5-shift?3:wind>=10.5-shift?2:wind>=8-shift?1:0;
  const labels=['Fuldt storsejl','1. reb · 47 cm indrulning · ca. 20 % mindre','2. reb · 101 cm indrulning · ca. 40 % mindre','3. reb · 163 cm indrulning · ca. 60 % mindre'];
  const label=stop?'Udsæt afgang – ingen almindelig sejlføring anbefales':labels[stage];
  let reason='Middelvind '+ms(speed)+' m/s'+(known?' · vindstød '+ms(Number(gust))+' m/s.':'. Vindstød ikke angivet.');
  if(stop){
   reason+=' 3. reb (163 cm, ca. 60 % mindre storsejl) er det dybeste markerede reb i eksemplet, men kan ikke anbefales som tilstrækkelig sejlføring alene. Undervejs: prioritér sikker manøvrering, reduceret sejlføring og læ, hvis det kan nås sikkert.';
  }else if(caution){
   reason+=' Ved kuling eller tilsvarende pust: udsæt normalt afgang. Er du allerede undervejs, og er sejlads forsvarlig, er 3. reb et forsigtigt udgangspunkt; mindre sejl kan være nødvendigt. Ikke en sikkerhedsgrænse.';
  }else{
   if(waves||angle<=65)reason+=' Reb tidligere ved urolig sø eller kurs tæt på vinden.';
   reason+=stage===0?' Tag første reb, hvis vedvarende krængning eller stort rortryk ikke forsvinder ved trim.':'Tag det viste reb inden vinden frisker yderligere. Vurder krængning og rortryk; gå til næste mærke ved behov.';
  }
  return {stage,label,reason,wind,caution,stop,known};
 }
 function jibReefAdvice(main){
  if(main.stop)return {
   state:'none',label:'Ingen standardsejlføring for fokken',
   reason:'Vurder en sikker løsning ud fra farvand, sø og besætning. Tegningen viser kun fokkens fulde kontur som reference.'
  };
  if(main.stage>=2)return {
   state:'partial',label:'Overvej at rebe fokken',
   reason:'Hvis båden stadig krænger for meget eller er svær at styre efter rebning af storsejlet, kan du rulle fokken delvist ind, hvis sejlet er beregnet til det. Kontrollér facon, krængning og rortryk bagefter. Tegningen viser en mulig reduktion. Brug egne mærker, hvis fokken har dem.'
  };
  return {
   state:'full',label:'Fuld fok, hvis båden er i balance',
   reason:'Behold fuld fok, så længe båden er let at styre. Vurder behovet for at mindske fokken, hvis krængning eller rortryk fortsætter efter trim og eventuel rebning af storsejlet.'
  };
 }
 function jibSailFraction(state){return state==='none'?0:state==='partial'?.7:1;}
 function nearestCourse(angle){return Object.keys(courses).map(Number).reduce((a,b)=>Math.abs(b-angle)<Math.abs(a-angle)?b:a);}
 function advise(speed,angle,sea,gust=null){
  speed=Math.min(34,Math.max(0,Number(speed)||0));angle=Number(angle);angle=angle>=45&&angle<=170?angle:45;const c=courses[nearestCourse(angle)],waves=sea==='waves';
  let priority='Balance og fremdrift',level='normal',lead='',shape='',outhaul='',halyard='',vang='',jibHalyard='',twist='',reef='',code='',balance='',sailMain=c.mainText,sailJib=c.jibText;
  if(speed<1.6){priority='Bevar fremdrift';lead='Næsten ingen vind. Sejlene kan have svært ved at holde facon. Vent på stabil luft eller brug motor, hvis det er nødvendigt for sikker manøvrering.';shape='Let, naturligt åbent agterlig; undgå at lukke toppen.';outhaul='Slæk moderat, men undgå en for dyb pose, som den svage luftstrøm ikke kan bære.';halyard='Med storsejlet helt ude: kun små justeringer, uden folder eller problemer ved rulning.';jibHalyard='Let spænding, uden store rynker i forliget.';vang='Så let, at toppen ikke lukkes af bommens vægt; rodvangen kan støtte bommen.';twist='Åbn lidt, så luften kan forlade sejlet.';reef='Ingen rebning medmindre andre forhold kræver det.';code='Kun hvis sejlet kan stå stabilt, og sejlmagerens grænser tillader det.';balance='Bevar fremdrift frem for højde; undgå at overtrimme.'}
  else if(speed<5.5){priority='Udnyt den lette vind';lead='Søg en effektiv, lidt rund facon med fri luftstrøm i toppen. Trim gradvist og hold båden i bevægelse.';shape='Moderat dybde med åbent agterlig.';outhaul='Slæk lidt, især hvis der er krap sø. Undgå meget dybt sejl i helt let luft.';halyard='Med storsejlet helt ude: let spænding til en glat facon; små justeringer.';jibHalyard='En smule løsere end i frisk vind, men undgå dybe rynker.';vang='Let spænding; hold toppen fri.';twist='Lidt åbent agterlig. Pas på at overskøde.';reef='Normalt fulde sejl, så længe besætningen har kontrol.';code='Kan være relevant på passende kurs; kontrollér det konkrete sejls tilladte vind og vinkel.';balance='Hold rolig vægtfordeling og styr efter ticklers.'}
  else if(speed<8){lead='Gode forhold til at finde et balanceret grundtrim. Tilpas sejlene sammen – målet er fart, begrænset krængning og let rortryk.';shape='Mellemdybde og kontrolleret twist.';outhaul=waves?'Slæk en smule for mere træk gennem søen.':'Moderat tot for en jævn, ikke for dyb profil.';halyard='Med storsejlet helt ude: jævn spænding, så forliget ikke rynker.';jibHalyard='Moderat tot; korrigér hvis dybden flytter for langt agterud.';vang='Moderat spænding; brug skøde og rodvang sammen.';twist='Kontrollér toppen mod de nederste ticklers; undgå et lukket agterlig.';reef='Behold fuldt sejl, hvis båden er i balance; reb tidligere i store pust.';code='Kun ved egnede kurser og inden for sejlmagerens tilladte belastning.';balance='Finjustér storskødet efter rortryk, og hold passende sejldybde i fokken.'}
  else if(speed<10.8){priority='Kontrollér krængningen';level='caution';lead='Frisk vind: flad især storsejlet, og hold agterliget kontrolleret åbent. Planlæg første reb før pustene gør båden svær at håndtere.';shape='Fladere, mere åben top uden vedvarende blafren.';outhaul='Hal moderat hårdt hjem for fladere nederste del.';halyard='Kun med sejlet helt ude: moderat ekstra spænding mod rynker, inden for riggens grænser.';jibHalyard='Tot nok til at holde faconen fremme; undgå overbelastning.';vang='Tilpas til kursen; undgå så stram rodvang, at toppen ikke kan aflastes.';twist='Åbn toppen kontrolleret efter pustene; reducér areal frem for langvarig blafren.';reef='Vær klar til at tage første reb; vælg efter pust, rortryk og sø, ikke et fast tal.';code='Foretræk den almindelige fok, hvis Code 0 ikke klart er inden for sejlmagerens grænser.';balance='Hvis båden krænger vedvarende eller vil dreje op, reducér kraften i storsejlet og reb.'}
  else if(speed<13.9){priority='Reb i god tid';level='caution';lead='Hård vind: vælg reduceret sejlareal efter pustene. Flad og aflast storsejlet, og hold fokken afbalanceret. Prioritér kontrol over fart.';shape='Flad, kontrolleret facon; undgå at holde fuld sejlflade ved at lade toppen flagre.';outhaul='Tot og uden overdreven belastning; aflast før rulning.';halyard='Lad normalt faldet stå ved delvis indrulning; følg Seldéns manual.';jibHalyard='Forliget skal være stabilt; justér kun under kontrollerede forhold.';vang='Kontrollér bomløft uden at lukke toppen for hårdt; aflast sejl før rebning.';twist='Kontrolleret åbning, men reducer sejlareal, hvis fokken ikke står roligt.';reef='Reb storsejlet tidligt; tilpas derefter fokken. Brug mærkerne som reference, ikke en vindstyrketabel.';code='Rul Code 0 ind i god tid; brug en passende reduceret sejlføring.';balance='Søg mindre krængning og let rortryk; vælg mere beskyttet farvand eller afbryd, hvis kontrollen forringes.'}
  else {priority='Sikkerhed frem for trim';level='danger';lead='Kuling eller kraftigere vind: overvej at udsætte turen, eller søg en sikker løsning, hvis du er undervejs. Ingen fast sejlføring kan anbefales alene ud fra vindhastigheden.';shape='Ingen standardfacon i disse forhold.';outhaul='Tilpas kun under kontrollerede forhold; tving aldrig rullesystemet.';halyard='Undgå at eksperimentere med rigspænding i hårdt vejr.';jibHalyard='Undgå justering under belastning, som ikke kan håndteres sikkert.';vang='Hold bommen under kontrol og aflast før ændringer.';twist='Arealreduktion og kontrol går forud for fintrim.';reef='Vælg sikker, reduceret sejlføring eller anden sikker løsning efter båd, farvand og besætning.';code='Sæt ikke Code 0 som et standardvalg i denne situation.';balance='Følg skipperens sikkerhedsvurdering, farvandsvarsler og riggens begrænsninger.';sailMain='Prioritér kontrolleret, reduceret sejlføring. Følg rullesystemets instruktion, uden at tvinge udstyret.';sailJib='Tilpas forsejlets areal til sikker manøvredygtighed og balance.'}
  if(waves&&speed>=1.6&&speed<10.8){lead+=' I krap sø kan en lidt rundere profil hjælpe båden gennem bølgerne, hvis det ikke øger krængningen for meget.';if(speed<8)balance+=' Hold fremdrift gennem søen frem for at klemme højden.'}else if(waves&&speed>=10.8){lead+=' Urolig sø øger belastning og krav til kontrol; reb eller vælg beskyttet farvand tidligere.'}
  if(angle>=135&&speed<13.9)code='Code 0 er ikke et standardvalg til dyb slør eller læns; kontrollér sejlmagerens anbefalede kursområde.';
  if(speed>=8&&speed<13.9&&angle>=90)vang+=' Hold bommen fra at slå opad på rum kurs; aflast sikkert i pust.';
  const recommendation=reefRecommendation(speed,angle,waves,gust);reef=recommendation.label+'. Se vejledningen til rebmærker.';
  if(recommendation.stop){
   priority='Udsæt afgang';level='danger';lead='De valgte vindforhold er for voldsomme til en almindelig tursejladsanbefaling. Se vejledningen til rebning.';
   shape='Ingen almindelig sejlfacon anbefales.';outhaul='Aflast før rulning; brug ikke kraft til at tvinge rullesystemet.';
   halyard='Undgå rigjusteringer under hård belastning.';jibHalyard='Undgå rigjusteringer under hård belastning.';
   vang='Hold bommen under kontrol; aflast før ændringer.';twist='Reducér sejlareal frem for at fintrimme.';
   sailMain='Ingen standardsejlføring. Følg rullesystemets instruktion, og vælg efter farvand og sikker manøvrering.';
   sailJib='Ingen standardsejlføring. Vurder behovet for reduceret forsejl sammen med storsejlet.';
   code='Sæt ikke Code 0.';balance='Prioritér kontrol, beskyttelse og hjælp ved behov frem for fart.';
  }else if(recommendation.caution){
   priority='Kuling eller kraftige pust';level='danger';lead='Planlæg normalt ikke afgang i disse forhold. Er du allerede undervejs, så prioritér kontrol og mindre sejl frem for fart.';
   shape='Flad, kontrolleret facon, hvis sejlads er forsvarlig.';outhaul='Hal udhalet hjem for fladere sejl; aflast før rulning.';
   halyard='Lad normalt faldet stå ved delvis indrulning.';jibHalyard='Undgå unødvendige rigjusteringer under belastning.';
   vang='Kontrollér bomløftet; slæk kun kontrolleret.';twist='Åbn agterliget kontrolleret, men reducér areal i stedet for vedvarende blafren.';
   sailMain='Reducér i god tid til det foreslåede reb, hvis sejlads er forsvarlig. Vurder behov for yderligere reduktion.';
   sailJib='Tilpas fokken til det reducerede storsejl og kontrollér balancen.';
   code='Sæt ikke Code 0.';balance='Vurder, om der er let rortryk og håndterbar krængning; søg sikker løsning, hvis kontrollen forringes.';
  }else if(recommendation.stage>0&&level==='normal'){priority='Reb i god tid';level='caution';lead='Brug det foreslåede reb som udgangspunkt på grund af kurs, sø og vindstød. '+lead;}
  const jibReef=jibReefAdvice(recommendation);
  let jibLead='Start i det kendte hul, der giver jævn luftstrøm over fokken.';
  if(recommendation.caution)jibLead='Behold det kendte skødepunkt under hård belastning. Vurder faconen, når det er forsvarligt.';
  else if(jibReef.state==='partial')jibLead='Vurdér skødevinklen igen, hvis fokken er rullet delvist ind. Aflast sejlet helt, før du eventuelt flytter fæstet.';
  else if(recommendation.wind>=8)jibLead='Prøv et fæste, hvor skødet trækker mere langs underliget, hvis toppen lukker i pustene.';
  return {speed,angle,course:c.name,waves,priority,level,lead,recommendation,jibReef,cards:[{title:'Storsejl · rullesejl',items:[['Skøde',sailMain],['Bomudhal / dybde',outhaul],['Kicking strap / twist',vang],['Storfald',halyard],['Sejlfacon',shape]]},{title:'Selvslående fok',items:[['Skøde',sailJib],['Fokfald',jibHalyard],['Agterlig / twist',twist],['Skødepunkt',jibLead]]},{title:'Sejlføring og balance',items:[['Rebning',reef],['Rortryk og krængning',balance],['Kurs',recommendation.caution?'Vælg kurs efter sikker manøvrering, farvand og sø; undgå utilsigtet bomning.':c.steer],['Code 0',code]]}]};
 }
 function trimActions({speed,angle,waves,recommendation,jibReef,cards}){
  const [main,jib,balance]=cards.map(card=>Object.fromEntries(card.items));
  const step=(line,mode,text,details=[])=>({line,mode,text,details});
  const routine=!recommendation.caution;
  const course=nearestCourse(angle),sheetMode=routine?(course===45?'haul':course===170?null:'ease'):null;
  const flatten=speed>=8,addDepth=speed<5.5||waves;
  const reef=recommendation.stage;
  const mainFurl=reef>0
   ?'Rul ind til bådens mærke for '+reef+'. reb. Aflast sejlet, brug rullemastens anbefalede bomvinkel, og hold let igen i udhalet, mens du haler i rullelinen. Hold agterliget forholdsvis stramt. Hal udhalet til igen, når rebet er taget.'
   :recommendation.stop?'Vurder først, om sejladsen kan fortsætte sikkert. Brug rullemastens instruktion, hvis storsejlet skal reduceres.':'Brug fuldt storsejl, så længe båden er i balance. Ved vedvarende krængning eller stort rortryk kan det være tid til at rebe.';
  const vang=main['Kicking strap / twist']+(routine
   ?' På halvvind og slør holder rodvangen bommen nede, når skødet trækker mere sidelæns. Hal gradvist, hvis bommen løfter sig; slæk lidt, hvis toppen lukker og mister luftstrømmen.':'');
  const mainHalyard=main.Storfald+(routine&&reef===0
   ?' Justér med sejlet helt ude. Hal lidt mere, hvis vinden frisker og sejlets dybde flytter sig agterud.':'');
  const jibHalyard=jib.Fokfald+(routine&&jibReef.state==='full'
   ?' Med fokken helt ude og aflastet kan du i let vind lade små vandrette rynker stå. Tot lidt, når vinden frisker, og kontrollér faconen igen.':'');
  return [
   step('main-sheet',sheetMode,main['Skøde'],[['Sejlets top','På kryds og halvvind kan du bruge den øverste tickler ved agterliget. Hvis den gentagne gange forsvinder bag sejlet, så prøv at slække lidt og se, om luftstrømmen vender tilbage.'],['Kurs og balance',balance.Kurs+' '+balance['Rortryk og krængning']]]),
   step('outhaul',routine?(flatten?'haul':addDepth?'ease':null):null,main['Bomudhal / dybde'],[['Tilpas til søen',waves&&routine?'I krap sø kan lidt mere dybde give trækkraft gennem bølgerne. Hvis båden krænger for meget, skal du prioritere balance og overveje mindre sejlføring.':'I fladt vand kan en fladere facon fungere fint, så længe båden holder farten. Justér i små trin.'],['Sejlfacon',main.Sejlfacon]]),
   step('main-furl',reef>0?'haul':null,mainFurl,[['Kontrollér under rulning','Dugen skal rulle jævnt ind i masten. Stop og find årsagen, hvis linen eller sejlet pludselig binder.']]),
   step('vang',null,vang,[['I pust','Hvis krængningen eller rortrykket bliver ved, så se på sejlføringen som helhed. Mere spænding i rodvangen løser ikke et for stort sejlareal.']]),
   step('main-halyard',null,mainHalyard,[['Læs rynkerne i forliget','Med et helt udrullet sejl kan tydelige vandrette rynker pege på for lidt spænding. En lodret fold langs forliget kan pege på for meget. Aflast skødet og rodvangen før du ændrer faldspændingen.'],['Ved rebning','Brug rullelinen og bomudhalet til at ændre arealet. Lad normalt storfaldet stå, mens sejlet er delvist rullet ind.']]),
   step('jib-sheet',sheetMode,jib['Skøde'],[['Ticklers og agterlig',jib['Agterlig / twist']+' Ved stabil kurs kan du slække lidt, hvis tråden i læ falder, eller hale lidt, hvis tråden i luv løfter sig.'],['Fæstet i skødebarmen',jib.Skødepunkt+' På den selvslående fok flytter du skødets eller skødeblokkens fæste mellem hullerne i skødebarmen. Et træk mere nedad strammer agterliget. Et træk mere langs underliget åbner toppen. Aflast fokken helt før flytning.'],['Kontrollér skødevinklen','På stabil kryds kan du luffe langsomt op. Løfter den øverste luv tickler klart før den nederste, er toppen typisk for åben. Løfter den nederste først, er toppen typisk for lukket. Se efter, om de løfter omtrent samtidig.']]),
   step('jib-furl',jibReef.state==='partial'?'haul':null,jibReef.reason,[['Sådan ruller du delvist ind','Hvis kursen er forsvarlig, beskriver Seldén rebning fra slæk bidevind til halvvind, så fokken står let fyldt. Slæk fokkeskødet med kontrolleret modhold, mens du haler rullelinen. Gør rullelinen fast, og skød til igen.'],['Kontrollér efter rebning','Hvis fokken blafrer eller står dårligt, så kontrollér skødevinklen. Sejlet skal være helt aflastet, før skødets fæste flyttes i skødebarmen.']]),
   step('jib-halyard',null,jibHalyard,[['Se på forliget','Fokfaldet spænder forliget og påvirker, hvor sejlets dybde ligger. Skødets vinkel justeres separat ved skødebarmen. Ved delvis indrulning bruges Furlex-rullelinen til at ændre arealet.']]),
   step('code-sheet',null,balance['Code 0'],[['Sæt og rul ind',routine?'På en kurs og i en vindstyrke, dit Code 0 er godkendt til, kan du slække kontrolleret, til forliget lige begynder at folde, og så hale lidt ind. Følg instruktionen til dit sejl og Bartels-system, når du ruller ind.':'Hvis Code 0 allerede er sat, så prioritér sikker bjærgning efter sejlets og rullesystemets instruktion.']])
  ];
 }
 function reefSailFraction(stage){return [1,.8,.6,.4][stage]??0;}
 function draw(canvas,angle,speed,tack=1,reefStage=0,jibState='full'){
  const ctx=canvas.getContext('2d');if(!ctx)return;const w=720,h=560;ctx.clearRect(0,0,w,h);ctx.save();ctx.translate(w/2,310);const c=courses[nearestCourse(angle)];
  // Wind and bearing diagram. Boat heading rotates clockwise from head to wind (wind from north).
  const R=207;ctx.beginPath();ctx.arc(0,0,R,0,Math.PI*2);ctx.strokeStyle='#c1d5dc';ctx.lineWidth=2;ctx.stroke();
  ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,R,-Math.PI/2-Math.PI/5,-Math.PI/2+Math.PI/5);ctx.closePath();ctx.fillStyle='#dae5e9';ctx.fill();
  ctx.font='19px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#637c88';[[0,'0°'],...Object.keys(courses).flatMap(k=>[[Number(k),k+'°'],[-Number(k),k+'°']])].forEach(([a,t])=>{let rad=a*Math.PI/180;ctx.fillStyle=a===angle*tack?'#104c60':'#526f7a';ctx.font=a===angle*tack?'bold 20px system-ui':'18px system-ui';ctx.fillText(t,(R+25)*Math.sin(rad),-(R+25)*Math.cos(rad));});
  ctx.setLineDash([6,7]);ctx.strokeStyle='#b9ced5';ctx.lineWidth=1;for(let a of [0,180,...Object.keys(courses).flatMap(k=>[Number(k),-Number(k)])]){let rad=a*Math.PI/180;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(R*Math.sin(rad),-R*Math.cos(rad));ctx.stroke();}ctx.setLineDash([]);
  const rad=angle*tack*Math.PI/180;ctx.strokeStyle='#176a82';ctx.lineWidth=5;ctx.beginPath();ctx.arc(0,0,R-28,-Math.PI/2,-Math.PI/2+rad,tack<0);ctx.stroke();
  for(const k of Object.keys(courses))for(const side of [-1,1]){const rr=Number(k)*side*Math.PI/180,active=Number(k)===angle&&side===tack;ctx.beginPath();ctx.arc(R*Math.sin(rr),-R*Math.cos(rr),active?9:6,0,Math.PI*2);ctx.fillStyle=active?'#176a82':'#fff';ctx.fill();ctx.strokeStyle='#176a82';ctx.lineWidth=active?3:2;ctx.stroke();}
  ctx.strokeStyle='#789aac';ctx.fillStyle='#789aac';ctx.lineWidth=4;for(let x of [-35,0,35]){ctx.beginPath();ctx.moveTo(x,-280);ctx.lineTo(x,-250);ctx.stroke();ctx.beginPath();ctx.moveTo(x-7,-253);ctx.lineTo(x,-242);ctx.lineTo(x+7,-253);ctx.closePath();ctx.fill();}ctx.font='bold 17px system-ui';ctx.fillText('VIND FRA',(0),-294);
  // Boat on port tack: wind from the left (port), both sails lie to starboard (right).
  ctx.rotate(rad);if(tack<0)ctx.scale(-1,1);ctx.shadowColor='#10394933';ctx.shadowBlur=10;ctx.shadowOffsetY=3;
  ctx.beginPath();ctx.moveTo(0,-118);ctx.bezierCurveTo(-43,-79,-45,-16,-35,81);ctx.quadraticCurveTo(0,95,35,81);ctx.bezierCurveTo(45,-16,43,-79,0,-118);ctx.closePath();ctx.fillStyle='#fff';ctx.fill();ctx.shadowBlur=0;ctx.shadowOffsetY=0;ctx.lineWidth=3;ctx.strokeStyle='#456673';ctx.stroke();
  ctx.beginPath();ctx.moveTo(0,-102);ctx.bezierCurveTo(-31,-70,-36,-12,-29,72);ctx.lineTo(29,72);ctx.bezierCurveTo(36,-12,31,-70,0,-102);ctx.closePath();ctx.fillStyle='#d5e0e2';ctx.fill();
  ctx.fillStyle='#f8fcfd';ctx.fillRect(-21,-37,42,63);ctx.fillStyle='#859da8';ctx.fillRect(-16,1,32,14);ctx.fillStyle='#afc4ce';ctx.fillRect(-25,38,50,29);ctx.beginPath();ctx.arc(0,57,9,0,Math.PI*2);ctx.strokeStyle='#456673';ctx.lineWidth=2;ctx.stroke();
  // Sail angle and fullness are illustrative, not computed apparent wind angles.
  const fuller=speed<5.5?1.12:speed<8?1:.75;
  function sail(baseY,length,a,bend,color,edge){let r=a*Math.PI/180;let x=Math.sin(r)*length,y=baseY+Math.cos(r)*length;ctx.beginPath();ctx.moveTo(0,baseY);ctx.quadraticCurveTo(x*.38+bend*fuller,baseY+(y-baseY)*.45,x,y);ctx.quadraticCurveTo(x*.56,baseY+(y-baseY)*.54,0,baseY);ctx.closePath();ctx.fillStyle=color;ctx.fill();ctx.strokeStyle=edge;ctx.lineWidth=2.2;ctx.stroke();return [x,y]}
  const jibFraction=jibSailFraction(jibState);
  if(jibFraction)sail(-100,81*jibFraction,c.jib,12*jibFraction,'#e5af55','#b47a2c');
  const fraction=reefSailFraction(reefStage),boomAngle=c.main*Math.PI/180;
  if(fraction)sail(-24,100*fraction,c.main,15*fraction,'#2a8599','#135b6b');
  const end=[100*Math.sin(boomAngle),-24+100*Math.cos(boomAngle)];
  ctx.strokeStyle='#1c414e';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(0,-24);ctx.lineTo(...end);ctx.stroke();ctx.beginPath();ctx.arc(0,-24,5,0,Math.PI*2);ctx.fillStyle='#173c4b';ctx.fill();ctx.restore();
  canvas.setAttribute('aria-valuenow',String(angle));canvas.setAttribute('aria-valuetext',`${c.name}, ${angle} grader · ${tack>0?'bagbord':'styrbord'} halse`);
  canvas.setAttribute('aria-label',`${c.name}, ${angle} grader i forhold til sand vind. Vælg kurs med pilene eller tryk på vindrosen.`);
 }
 function courseAtPoint(x,y){const dx=x-360,dy=y-310,r=Math.hypot(dx,dy);if(r<50||r>260)return null;const raw=Math.atan2(dx,-dy)*180/Math.PI,angle=Math.abs(raw);if(angle<30)return null;return {angle:nearestCourse(angle),tack:raw<0?-1:1};}
 function init(showPlan){const root=document.getElementById('trim-workbench');if(!root)return;const $=id=>document.getElementById(id),wind=$('trim-wind'),buttons=[...root.querySelectorAll('[data-trim-wind]')];
  const selected=name=>root.querySelector(`input[name="${name}"]:checked`)?.value;
  const canvas=$('trim-canvas'),gust=$('trim-gust'),twa=$('trim-twa');let tack=1;const courseValues=Object.keys(courses).map(Number);
  function selectCourse(angle,side=tack){twa.value=angle;tack=side;render();}
  function render(){let a=advise(wind.value,twa.value,selected('grace-trim-sea'),gust.value.trim()===''?null:gust.value.trim().replace(',','.'));
   $('trim-tack').textContent='Set ovenfra · '+(tack>0?'bagbord':'styrbord')+' halse';
   $('trim-jib-recommendation').textContent=a.jibReef.label;
   $('trim-jib-reason').textContent=a.jibReef.reason;
   $('trim-reef-recommendation').textContent=a.recommendation.label;$('trim-reef-reason').textContent=a.recommendation.reason;
   $('trim-reef-recommendation').dataset.level=a.recommendation.caution?'danger':'normal';document.querySelectorAll('[data-reef-stage]').forEach(n=>{const on=Number(n.dataset.reefStage)===a.recommendation.stage;n.classList.toggle('recommended',on);n.setAttribute('aria-current',on?'true':'false');});
   const gustHint=$('trim-gust-hint'),gustBelowMean=gust.value.trim()!==''&&Number(gust.value.replace(',','.'))<a.speed;
   gustHint.hidden=!gustBelowMean;
   gustHint.textContent=gustBelowMean?'Vindstødet er lavere end middelvinden. Beregningen bruger middelvinden.':'';
   $('trim-wind-value').textContent=ms(a.speed)+' m/s';wind.setAttribute('aria-valuetext',ms(a.speed)+' meter per sekund');const b=GraceLog.windClass(a.speed);$('trim-bft').textContent=b.label+' · '+b.force+' Bft';
   $('trim-twa-value').textContent=a.angle+'°';
   twa.setAttribute('aria-valuetext',a.angle+' grader · '+a.course);
   root.querySelectorAll('[data-trim-angle]').forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.trimAngle)===a.angle)));
   $('trim-course-title').textContent=a.course;$('trim-angle').textContent=a.angle+'°';$('trim-selection-summary').textContent=ms(a.speed)+' m/s · '+a.course+' · '+(a.waves?'Krap / urolig sø':'Fladt vand');
   const priority=$('trim-priority'),callout=$('trim-advice');priority.textContent=a.priority;priority.dataset.level=a.level;callout.textContent=a.lead;callout.dataset.level=a.level;
   showPlan?.(trimActions(a),a.recommendation,a.jibReef);
   buttons.forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.trimWind)===a.speed)));draw(canvas,a.angle,a.speed,tack,a.recommendation.stage,a.jibReef.state);
  }
  wind.addEventListener('input',render);gust.addEventListener('input',render);twa.addEventListener('input',()=>selectCourse(Number(twa.value)));
  root.addEventListener('change',event=>{if(event.target.name==='grace-trim-sea')render();});
  for(const button of root.querySelectorAll('[data-trim-angle]'))button.addEventListener('click',()=>selectCourse(Number(button.dataset.trimAngle)));
  canvas.addEventListener('click',event=>{const r=canvas.getBoundingClientRect();if(!r.width||!r.height)return;const choice=courseAtPoint((event.clientX-r.left)*720/r.width,(event.clientY-r.top)*560/r.height);if(choice)selectCourse(choice.angle,choice.tack);});
  canvas.addEventListener('keydown',event=>{const current=courseValues.indexOf(nearestCourse(Number(twa.value))),key=event.key;let next=current;if(key==='ArrowRight'||key==='ArrowDown')next=Math.min(courseValues.length-1,current+1);else if(key==='ArrowLeft'||key==='ArrowUp')next=Math.max(0,current-1);else if(key==='Home')next=0;else if(key==='End')next=courseValues.length-1;else return;event.preventDefault();selectCourse(courseValues[next]);});buttons.forEach(b=>b.addEventListener('click',()=>{wind.value=b.dataset.trimWind;wind.dispatchEvent(new Event('input',{bubbles:true}))}));render();
 }
 return {advise,reefRecommendation,reefSailFraction,jibSailFraction,courseAtPoint,draw,init,trimActions};
})();
(()=>{
 const root=document.getElementById('view-trim');
 if(!root)return;
 const canvas=root.querySelector('#trim-lines-canvas'),ctx=canvas.getContext('2d'),style=getComputedStyle(root);
 const sailColors=Object.fromEntries(['main','jib','code'].map(sail=>[sail,{
  fill:style.getPropertyValue('--trim-'+sail+'-fill').trim(),ink:style.getPropertyValue('--trim-'+sail+'-dark').trim()
 }]));
 const lines=[
  {id:'main-sheet',name:'Storskøde',sail:'main',pin:[590,649],route:[[582,613],[583,679],[609,695],[629,696]],
   haul:'Bommen trækkes ind mod midten, og agterliget kan lukke mere.',
   ease:'Bommen kan gå ud i læ, og sejlet åbner. Slæk gradvist, så bommen ikke svinger brat.',
   note:'Skødet styrer især bommens vinkel. På rum kurs tager rodvangen over mere af kontrollen med bomhøjden.'},
  {id:'outhaul',name:'Bomudhal',sail:'main',pin:[542,595],route:[[583,608],[372,610],[370,674],[539,702]],
   haul:'Skødebarmen trækkes ud langs bommen, så den nederste del af storsejlet bliver fladere.',
   ease:'Storsejlets nederste del får mere dybde. Ved indrulning lader du udhalet løbe kontrolleret med let modhold.',
   note:'For at rulle storsejlet ud haler du i bomudhalet, mens rullelinen kan løbe kontrolleret.'},
  {id:'main-furl',name:'Rulleline til storsejl',sail:'main',pin:[393,697],route:[[361,640],[373,686],[468,697],[499,707]],
   haul:'Hal i indrulningssiden af den endeløse line. Sejlet rulles ind i masten, mens du holder let igen i bomudhalet.',
   ease:'Frigør rullelinen kontrolleret, så den kan løbe, mens bomudhalet trækker storsejlet ud.',
   note:'Identificér indrulningssiden ombord. Hold agterliget forholdsvis stramt under rulning, og følg Seldéns håndbog ved masten.'},
  {id:'vang',name:'Rodvang',sail:'main',pin:[431,652],route:[[433,613],[365,665],[455,684],[505,695]],
   haul:'Rodvangen holder bommen nede, så storsejlets top typisk åbner mindre.',
   ease:'Gasfjederen kan løfte bommen. Agterliget åbner typisk mere, især på rum kurs.',
   note:'Justér efter sejlets agterlig. Aflast før rulning, og hold den bomvinkel din rullemast kræver.'},
  {id:'main-halyard',name:'Storfald',sail:'main',pin:[391,90],route:[[369,41],[361,45],[362,674],[439,686],[472,691]],
   haul:'Forliget strammes, og vandrette rynker mindskes. Justér i små trin med sejlet helt ude.',
   ease:'Spændingen i forliget bliver mindre. Slæk kun lidt ved trim af rullestorsejlet.',
   note:'Brug faldet til at trimme forliget med sejlet helt ude. Reb med rullelinen og bomudhalet.'},
  {id:'jib-sheet',name:'Fokkeskøde',sail:'jib',pin:[305,652],route:[[306,632],[315,674],[527,694],[563,704]],
   haul:'Fokken skødes til. Justér i små trin, til begge ticklers på forliget strømmer stabilt.',
   ease:'Fokken åbner. Slæk lidt, hvis læ tickler falder eller skødet er for hårdt halet.',
   note:'Den selvslående fok skifter side på skinnen under vendingen.'},
  {id:'jib-furl',name:'Rulleline til fok',sail:'jib',pin:[154,695],route:[[157,665],[169,689],[477,703],[525,708]],
   haul:'Fokken rulles om forstaget. Slæk fokkeskødet med let, kontrolleret modhold, så sejlet ruller jævnt.',
   ease:'Lad rullelinen løbe kontrolleret med lidt modhold, mens du haler i fokkeskødet for at rulle sejlet ud.',
   note:'Lineføringen ved Furlex-tromlen skal være fri, før du begynder.'},
  {id:'jib-halyard',name:'Fokfald',sail:'jib',pin:[277,315],route:[[347,100],[359,98],[356,674],[421,688],[457,688]],
   haul:'Forliget strammes. Vandrette rynker mindskes, og sejlets dybde kan flytte sig frem.',
   ease:'Forliget får mindre spænding. Små rynker kan ses i let vind, men undgå store folder.',
   note:'Justér småt med fokken helt ude og aflastet, så fald og Furlex arbejder frit.'},
  {id:'code-sheet',name:'Code 0-skøde',sail:'code',pin:[222,510],route:[[226,530],[544,698],[604,704],[629,708]],
   haul:'Skødet lukker sejlet. Hal gradvist, til forliget netop holder op med at folde ind.',
   ease:'Sejlet åbner. Lad det folde let ind ved forliget, og hal derefter en anelse ind.',
   note:'Brug sejlets og Bartels-rullens anvisninger ved ind- og udrulning. Vinkler og vindgrænser afhænger af sejlet.'}
 ];
 const by=id=>root.querySelector('#'+id),buttons=[],actions=[...root.querySelectorAll('[data-line-action]')];
 let active=null,mode=null,plan=[],manualDirection=false,reefStage=0,jibState='full';
 function path(data,fill,stroke='#607d89'){
  const shape=new Path2D(data);
  if(fill){ctx.fillStyle=fill;ctx.fill(shape);}
  if(stroke){ctx.strokeStyle=stroke;ctx.stroke(shape);}
 }
 function line(points){
  ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();
 }
 const clewX=()=>368+216*GraceTrim.reefSailFraction(reefStage);
 const jibTackX=y=>350+(157-350)*(y-100)/(665-100);
 const jibX=(x,y)=>jibTackX(y)+(x-jibTackX(y))*GraceTrim.jibSailFraction(jibState);
 const linePin=item=>item.id==='outhaul'?[Math.max(382,clewX()-38),595]:item.pin;
 function draw(){
  if(!ctx)return;
  const {width,height}=canvas,w=width,h=height;
  ctx.clearRect(0,0,w,h);
  const background=ctx.createLinearGradient(0,0,0,h);
  background.addColorStop(0,'#f3f8fa');
  background.addColorStop(1,'#e4f0f3');
  ctx.fillStyle=background;ctx.fillRect(0,0,w,h);
  ctx.strokeStyle='#d9e7ed';ctx.lineWidth=1;
  for(let y=42;y<820;y+=44)line([[35,y],[w-35,y]]);
  ctx.fillStyle='#15394b';ctx.font='600 17px system-ui';ctx.textAlign='left';
  ctx.fillText('BOV',48,55);ctx.textAlign='right';ctx.fillText('AGTER',w-48,55);

  ctx.lineWidth=2;
  const fullJib='M350 100 L157 665 Q241 650 306 632 Q326 459 350 100Z';
  const jibFraction=GraceTrim.jibSailFraction(jibState);
  if(jibFraction<1){
   ctx.setLineDash([6,5]);
   path(fullJib,null,'#a98c5c');
   ctx.setLineDash([]);
  }
  if(jibFraction){
   const skew=(157-350)/(665-100)*(1-jibFraction);
   ctx.save();
   ctx.transform(jibFraction,0,skew,1,350*(1-jibFraction)-100*skew,0);
   path(fullJib,sailColors.jib.fill,'#a37d42');
   ctx.lineWidth=1.1;
   path('M269 344 Q298 365 332 344 M221 483 Q268 512 320 482 M180 599 Q239 632 309 603',null,'#8eaaad');
   ctx.restore();
  }
  const fullMain='M368 42 Q410 153 448 265 Q493 389 531 488 Q558 560 584 611 L372 611Z';
  const fraction=GraceTrim.reefSailFraction(reefStage);
  if(fraction<1){
   ctx.setLineDash([6,5]);
   path(fullMain,null,'#8ba5b2');
   ctx.setLineDash([]);
  }
  if(fraction){
   // Roll the profile toward the mast. The luff height and boom stay fixed.
   ctx.save();ctx.translate(368,0);ctx.scale(fraction,1);ctx.translate(-368,0);
   ctx.lineWidth=2;
   path(fullMain,sailColors.main.fill,'#69929d');
   ctx.lineWidth=1.1;
   path('M374 233 Q409 256 437 231 M375 391 Q442 426 494 389 M376 540 Q470 582 551 538',null,'#8eaaad');
   ctx.restore();
  }

  // Original schematic side elevation, bow left: modern near-vertical stem,
  // full waterline and deep fin keel with a small bulb. Not a construction drawing.
  ctx.lineWidth=1.7;
  path('M382 739 L431 740 L420 806 Q439 813 441 820 Q435 827 379 826 L352 825 Q345 822 352 817 L374 808Z','#7898a7','#456a7d');
  path('M618 731 L640 726 L629 796 Q616 806 607 800 L612 760Z','#7898a7','#456a7d');
  const hull=ctx.createLinearGradient(0,675,0,764);
  hull.addColorStop(0,'#fdfefe');hull.addColorStop(.42,'#d9e3e7');hull.addColorStop(.59,'#a5bac5');hull.addColorStop(1,'#7896a3');
  ctx.lineWidth=2.7;
  path('M140 675 Q236 674 317 675 L654 675 L649 718 Q647 734 630 740 Q539 761 399 762 Q257 761 183 737 Q151 725 145 704Z',hull,'#35596c');
  ctx.lineWidth=2.4;
  path('M149 716 Q384 719 648 716',null,'#426f86');
  ctx.lineWidth=1;
  path('M152 722 Q390 725 645 722',null,'#f0f6f7');
  ctx.lineWidth=1.8;
  path('M250 675 Q270 661 306 655 L374 652 Q423 652 461 673 L526 674Z','#fcffff','#6c8893');
  path('M300 667 L326 659 L397 659 L434 669 L290 671Z','#648b9e','#456877');
  ctx.lineWidth=1.1;
  path('M344 659 L343 671 M375 659 L374 670',null,'#e3eff4');
  path('M141 673 L146 652 Q156 647 165 670 M172 670 Q338 645 533 660 L646 652 M204 674 L204 666 M250 674 L249 662 M491 674 L491 661 M548 674 L548 658 M645 673 L647 650 L661 648 L661 674',null,'#6d8997');
  path('M554 674 L558 651 L576 651 L581 674 M592 674 L592 655 Q601 644 612 654 L612 674',null,'#537784');
  ctx.beginPath();ctx.arc(574,651,12,0,Math.PI*2);ctx.strokeStyle='#537784';ctx.stroke();

  ctx.lineCap='round';ctx.lineWidth=5;ctx.strokeStyle='#355a6b';
  line([[360,38],[363,674]]);line([[365,612],[587,612]]);
  ctx.lineWidth=2.5;ctx.strokeStyle='#789aa8';line([[363,664],[423,614]]);
  ctx.lineWidth=1;ctx.strokeStyle='#a5b9c3';line([[36,724],[141,724]]);line([[653,724],[w-36,724]]);
  const current=lines[active];
  const lineRoute=item=>{
   if(item.id==='outhaul')return [[Math.max(clewX(),373),608],...item.route.slice(1)];
   if(item.id==='jib-sheet'&&jibFraction)return [[jibX(306,632),632],...item.route.slice(1)];
   return item.route;
  };
  lines.forEach((item,i)=>{
   if(i===active)return;
   ctx.lineWidth=1.25;ctx.strokeStyle='#63859268';ctx.setLineDash([5,6]);line(lineRoute(item));
  });
  ctx.setLineDash([]);
  if(current){
   const color=sailColors[current.sail].ink;
   const route=lineRoute(current);
   const a=route.at(-2),b=route.at(-1),start=mode==='haul'?a:b,end=mode==='haul'?b:a;
   ctx.setLineDash([7,5]);ctx.lineWidth=6;ctx.strokeStyle='#fff';line(route);
   ctx.lineWidth=3.5;ctx.strokeStyle=color;line(route);ctx.setLineDash([]);
   if(mode){
    const angle=Math.atan2(end[1]-start[1],end[0]-start[0]);
    ctx.beginPath();ctx.moveTo(end[0],end[1]);
    for(const offset of [-.5,.5])ctx.lineTo(end[0]-18*Math.cos(angle+offset),end[1]-18*Math.sin(angle+offset));
    ctx.closePath();ctx.fillStyle=color;ctx.fill();
   }
  }
  lines.forEach((item,i)=>{
   const [x,y]=linePin(item),{fill,ink}=sailColors[item.sail];
   ctx.beginPath();ctx.arc(x,y,15,0,Math.PI*2);ctx.fillStyle=i===active?ink:fill;ctx.fill();
   ctx.lineWidth=2;ctx.strokeStyle=i===active?'#fff':ink;ctx.stroke();
   ctx.font='700 16px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';
   ctx.fillStyle=i===active?'#fff':ink;ctx.fillText(i+1,x,y+.5);
  });
  ctx.textAlign='left';ctx.textBaseline='alphabetic';ctx.font='500 14px system-ui';ctx.fillStyle='#466773';
  ctx.fillText('HANSE 315 · RULLESTORSEJL OG SELVSLÅENDE FOK',42,h-16);
 }
 function render(){
  const item=lines[active],step=plan.find(step=>step.line===item?.id);
  by('trim-line-result').hidden=!item;
  by('trim-line-directions').hidden=!item;
  buttons.forEach((button,index)=>button.setAttribute('aria-pressed',String(index===active)));
  actions.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.lineAction===mode)));
  if(item){
   by('trim-line-name').textContent=(active+1)+'. '+item.name;
   by('trim-line-recommendation').hidden=!step?.text;
   by('trim-line-recommendation-text').textContent=step?.text??'';
   by('trim-line-advice-details').replaceChildren(...(step?.details??[]).map(([label,value])=>{
    const pair=document.createElement('div'),term=document.createElement('dt'),detail=document.createElement('dd');
    term.textContent=label;detail.textContent=value;pair.append(term,detail);
    return pair;
   }));
   const effect=by('trim-line-effect');
   effect.hidden=item.id==='main-furl'&&mode==='haul'&&step?.mode===mode;
   effect.textContent=mode?item[mode]:'Vælg Hal ind eller Slæk for at se virkningen.';
   by('trim-line-note').textContent=item.note;
  }
  const drawingLabel=reefStage===null?'Ingen standardsejlføring. Den stiplede kontur viser fuldt storsejl.':
   reefStage?'Storsejlet vises med '+reefStage+'. reb. Stiplede linjer viser sejlets fulde kontur.':'Fuldt storsejl.';
  const jibLabel=jibState==='partial'?'Fokken vises delvist indrullet som en mulighed. Den stiplede kontur viser fuld fok.':
   jibState==='none'?'Fokkens stiplede kontur viser fuldt sejl som reference.':'Fuld fok.';
  const sailPlanLabel=drawingLabel+' '+jibLabel;
  by('trim-drawing-reef').hidden=reefStage===0&&jibState==='full';
  by('trim-drawing-reef').textContent=sailPlanLabel;
  canvas.setAttribute('aria-label','Principskitse af Hanse 315. '+sailPlanLabel+' '+(item
   ? item.name+' er markeret. '+(mode==='haul'?'Pilen viser hal ind.':mode==='ease'?'Pilen viser slæk.':'Vælg en retning for at vise pilen.')
   : 'Vælg en af de nummererede liner.'));
  draw();
 }
 lines.forEach((item,index)=>{
  const button=document.createElement('button');button.type='button';button.className='button compact';
  button.dataset.sail=item.sail;button.textContent=(index+1)+'. '+item.name;
  button.addEventListener('click',()=>selectLine(index));
  buttons.push(button);by(item.sail==='main'?'trim-line-main':'trim-line-foresail').append(button);
 });
 function selectLine(index){
  active=index;manualDirection=false;
  mode=plan.find(step=>step.line===lines[index].id)?.mode??null;
  render();
 }
 function updatePlan(steps,recommendation,jibReef){
  plan=steps;reefStage=recommendation.stage;jibState=jibReef.state;
  if(!manualDirection)mode=plan.find(step=>step.line===lines[active]?.id)?.mode??null;
  render();
 }
 for(const button of actions)button.addEventListener('click',()=>{
  manualDirection=true;mode=button.dataset.lineAction;
  render();
 });
 canvas.addEventListener('click',event=>{
  const bounds=canvas.getBoundingClientRect();
  if(!bounds.width||!bounds.height)return;
  const x=(event.clientX-bounds.left)*canvas.width/bounds.width,y=(event.clientY-bounds.top)*canvas.height/bounds.height;
  const index=lines.findIndex(item=>{const [px,py]=linePin(item);return Math.hypot(x-px,y-py)<=17;});
  if(index>=0)selectLine(index);
 });
 GraceTrim.init(updatePlan);
})();


