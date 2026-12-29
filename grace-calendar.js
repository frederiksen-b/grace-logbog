
"use strict";
(()=>{
 let refresh=null;
 function initialize(){
      const root=document.getElementById('grace-world-seasons');
      if(!root)return;
      const months=['Januar','Februar','Marts','April','Maj','Juni','Juli','August','September','Oktober','November','December'];
      const short=['Jan','Feb','Mar','Apr','Maj','Jun','Jul','Aug','Sep','Okt','Nov','Dec'];
      const status={G:'Gunstig periode',Y:'Overgang eller krævende forhold',R:'Periode, man helst bør undgå'};
      const symbol={G:'+',Y:'~',R:'−'};
      const rows=[
        ['Europa','Danmark og Østersøen','RRRYGGGGGYRR',[16,57],'Kulde, korte dage og vinterlavtryk.'],
        ['Europa','Nordsøen og Kanalen','RRRYGGGGYRRR',[2,53],'Storme og stærke tidevandsstrømme.'],
        ['Europa','Biscayen','RRRYGGGGYRRR',[-6,46],'Atlantiske lavtryk og dønninger.'],
        ['Europa','Portugal og Vestspanien ↓','RRY YGGGGGYRR'.replaceAll(' ',''),[-10,39],'Sydgående sejlads; nordenvind om sommeren.'],
        ['Europa','Vestlige Middelhav','RRYYGGGGGYRR',[6,38],'Mistral, tramontana og efterårs-/vinterlavtryk.'],
        ['Europa','Grækenland og Ægæerhavet','RRYYGGYYGYRR',[25,38],'Meltemi kan være kraftig i juli og august.'],
        ['Nord- og Mellemamerika','Caribien','GGGGYRRRRRRG',[-66,17],'Atlantisk orkansæson juni–november.'],
        ['Nord- og Mellemamerika','USA – nordøstkyst','RRRYYGGYYYRR',[-69,43],'Vintervejr, tåge og tropiske storme om sommeren/efteråret.'],
        ['Nord- og Mellemamerika','Mexico – Stillehavskyst','GGGGYRRRRRRG',[-108,21],'Orkaner i østlige Stillehav fra midt i maj til november.'],
        ['Sydamerika','Brasilien ↓','GGGGYRRRYYYY',[-37,-12],'Sydgående sejlads; sæsonvind og fronter varierer med breddegrad.'],
        ['Sydamerika','Patagonien og Kap Horn','YYYRRRRRRRRY',[-70,-53],'Hårdt vejr året rundt – selv i den sydlige sommer.'],
        ['Afrika','Kap Verde','GGGGYYYRRYYG',[-25,16],'Stærk passatvind og tropiske vejrsystemer.'],
        ['Afrika','Sydafrika og Kap det Gode Håb','YYYRRRRRYYYY',[20,-35],'Agulhasstrøm og koldfronter; krævende hele året.'],
        ['Asien','Thailand – vestkysten','GGGGRRRRRRGG',[97,8],'Sydvestmonsun maj–oktober.'],
        ['Asien','Sydlige Indonesien','RRRYGGGGGYYR',[118,-9],'Monsun og regionale vejrvariationer.'],
        ['Asien','Maldiverne','GGGYRRRRRRYG',[73,3],'Sydvestmonsun og urolige overgangsperioder.'],
        ['Asien','Filippinerne / vestlige Nordstillehav','YYYYYYRRRRRY',[125,16],'Tyfoner er mulige året rundt; især juli–november.'],
        ['Oceanien','Fransk Polynesien, Fiji og Tonga','RRRRYGGGGYRR',[-151,-17],'Cyklonsæson og stærk sydøstpassat.'],
        ['Oceanien','Nordlige Australien','RRRRYGGGGYRR',[137,-13],'Officiel cyklonsæson november–april.'],
        ['Oceanien','New Zealand','GGGYYRRRYYYG',[174,-41],'Sydlig vinter og kraftige fronter; storme mulige hele året.'],
        ['Oceanien','Hawaii','YYYYGRRRRRRY',[-157.8583,21.3069],'Konservativt valg: maj før orkansæsonen juni–november. Store nordlige dønninger kan forekomme vinter og forår; også maj kræver vejrvindue.']
      ];
      // Projected from WGS84 positions with d3-geo Natural Earth 1.
      const projected=[[512.91,78.95,0],[484.23,89.67,1],[466.79,108.96,2],[457.23,128.72,3],[493.72,131.57,4],[537.15,131.57,5],[320,191.61,6],[325.74,117.39,7],[220.09,180.19,8],[389.69,274.13,9],[332.05,390.33,10],[419.3,194.47,11],[526.26,339.87,12],[717.65,217.25,13],[768.87,265.59,14],[659.31,231.47,15],[783.5,194.47,16],[113.95,288.39,17],[814.01,276.98,18],[872.66,356.95,19],[910.79,291.24,17],[58.02,296.95,17],[100.35,179.31,20]];
      let month=-1, selected=0, filter="G";
      const picker=root.querySelector('#gs-month'), head=root.querySelector('#gs-head'), body=root.querySelector('#gs-body'), svg=root.querySelector('#gs-map'), layer=root.querySelector('#gs-markers'), geo=root.querySelector('#gs-geometry'), wrap=root.querySelector('#gs-map-wrap');
      const NS='http://www.w3.org/2000/svg';
      const el=(name,attrs={})=>{const x=document.createElementNS(NS,name); for(const [k,v] of Object.entries(attrs))x.setAttribute(k,v);return x;};
      // The dates are month-level scenarios based on published itineraries, not sailing directions.
      const plannerPlaces={
        kristiansand:['Kristiansand',8,58.14],skagen:['Skagen',10.6,57.72],channel:['Den Engelske Kanal',-2,49.5],
        coruna:['A Coruña',-8.4,43.37],lisbon:['Lissabon',-9.17,38.69],canaries:['Lanzarote',-13.53,28.96],
        capeVerde:['Kap Verde',-25,16.9],azores:['Azorerne',-28.64,38.53],saintLucia:['Saint Lucia',-60.95,14.07],
        grenada:['Grenada',-61.75,12.05],santaMarta:['Santa Marta',-74.21,11.25],colon:['Colón',-79.9,9.37],
        balboa:['Balboa',-79.57,8.94],galapagos:['Galápagos',-90.31,-.75],marquesas:['Marquesas',-139,-9.8],
        tuamotu:['Tuamotu',-147.6,-15.1],tahiti:['Tahiti',-149.57,-17.53],boraBora:['Bora Bora',-151.76,-16.49],
        niue:['Niue',-169.92,-19.05],tonga:['Tonga',-173.98,-18.68],fiji:['Fiji',177.18,-17.78],
        vanuatu:['Vanuatu',168.31,-17.75],mackay:['Mackay',149.24,-21.12],torres:['Torresstrædet',142.4,-10.65],
        darwin:['Darwin',130.84,-12.43],lombok:['Lombok',116.07,-8.4],christmas:['Christmas Island',105.71,-10.42],
        cocos:['Cocos (Keeling)',96.89,-12.12],mauritius:['Mauritius',57.5,-20.15],reunion:['Réunion',55.29,-20.94],
        richards:['Richards Bay',32.08,-28.82],agulhas:['Kap Agulhas',20,-35.05],capeTown:['Cape Town',18.43,-33.9],
        walvis:['Walvis Bay',14.48,-22.94],helena:['Saint Helena',-5.73,-15.93],recife:['Recife',-34.87,-8.06],
        noronha:['Fernando de Noronha',-32.41,-3.84],uruguay:['Punta del Este',-54.95,-34.96],
        magellan:['Magellanstrædet',-70.97,-53.16],chile:['Chiles stillehavskyst',-75,-43.1],
        rapaNui:['Rapa Nui',-109.44,-27.14],gambier:['Gambierøerne',-134.97,-23.11]
      };
      const plannerSeasons={
        north:rows[1][2],biscay:rows[2][2],iberia:rows[3][2],
        atlantic:'GGGYYRRRRRYG',caribbean:rows[6][2],panama:'GGGYYRRRRYYG',
        eastPacific:'YGGGYRRRRRRY',southernPassage:'YYYYYYYYYYYY',polynesia:'RRRYYGGGGYRR',southPacific:rows[17][2],
        australia:rows[18][2],indonesia:rows[14][2],indian:'RRRRYYGGGGYR',
        reunionCape:'RRRRYYYYGGYY',cape:rows[12][2],southAtlantic:'GGGYYYYYYYGG',
        northReturn:'RRRYYGGGYYRR',patagonia:rows[10][2],brazilSouth:rows[9][2]
      };
      // Each leg contains departure month offset, day, approximate sailing days, and season zone.
      const tropicalLegs=[
        ['Saint Lucia → Panama', ['saintLucia','santaMarta','colon'],0,11,15,'caribbean'],
        ['Panama → Galápagos',['colon','balboa','galapagos'],1,10,9,'panama'],
        ['Galápagos → Marquesas',['galapagos','marquesas'],2,5,21,'eastPacific'],
        ['Marquesas → Tahiti og Bora Bora',['marquesas','tuamotu','tahiti','boraBora'],3,5,14,'polynesia'],
        ['Bora Bora → Tonga',['boraBora','niue','tonga'],4,13,16,'southPacific'],
        ['Tonga → Fiji',['tonga','fiji'],5,9,5,'southPacific'],
        ['Fiji → Vanuatu → Mackay',['fiji','vanuatu','mackay'],6,5,19,'southPacific'],
        ['Mackay → Darwin',['mackay','torres','darwin'],7,6,24,'australia'],
        ['Darwin → Lombok → Cocos',['darwin','lombok','christmas','cocos'],8,9,23,'indonesia'],
        ['Cocos → Mauritius → Réunion',['cocos','mauritius','reunion'],9,6,23,'indian'],
        ['Réunion → Richards Bay',['reunion',[41,-27],'richards'],10,5,11,'reunionCape'],
        ['Richards Bay → Cape Town',['richards',[28.5,-34],'agulhas','capeTown'],10,30,18,'cape'],
        ['Cape Town → Saint Helena',['capeTown','walvis','helena'],12,10,19,'southAtlantic'],
        ['Saint Helena → Recife',['helena','recife'],12,30,16,'southAtlantic'],
        ['Recife → Caribien',['recife','noronha','grenada','saintLucia'],14,4,22,'caribbean']
      ];
      const northernEurope=[
        ['Skagen → Den Engelske Kanal',['skagen','kristiansand',[3.4,56.2],[2,51.25],[.7,50.35],'channel'],0,10,10,'north'],
        ['Kanalen → A Coruña',['channel',[-5,49.2],'coruna'],1,8,6,'biscay'],
        ['A Coruña → Lanzarote',['coruna','lisbon','canaries'],2,5,12,'iberia'],
        ['Lanzarote → Saint Lucia',['canaries','saintLucia'],4,24,22,'atlantic']
      ];
      const cornellLegs=[
        ...northernEurope,
        ['Saint Lucia → Panama',['saintLucia','santaMarta','colon'],7,2,12,'caribbean'],
        ['Panama → Marquesas direkte',['colon','balboa',[-83,5],[-95,2],'marquesas'],8,9,32,'eastPacific'],
        ...tropicalLegs.slice(3,8).map(([label,points,offset,day,days,zone],i)=>[label,points,offset+6,i===0?14:day,days,zone]),
        ['Darwin → Lombok → Cocos',['darwin','lombok','christmas','cocos'],13,31,20,'indonesia'],
        ['Cocos → Mauritius → Réunion',['cocos','mauritius','reunion'],14,21,23,'indian'],
        ['Réunion → Sydafrika',['reunion',[41,-27],'richards'],15,15,12,'reunionCape'],
        ['Richards Bay → Cape Town',['richards',[28.5,-34],'agulhas','capeTown'],16,16,22,'cape'],
        ['Cape Town → Saint Helena',['capeTown','helena'],18,10,17,'southAtlantic'],
        ['Saint Helena → Kap Verde',['helena','capeVerde'],20,5,25,'southAtlantic'],
        ['Kap Verde → Azorerne',['capeVerde','azores'],22,4,15,'northReturn'],
        ['Azorerne → Skagen',['azores','channel',[.7,50.35],[2,51.25],[3.4,56.2],'kristiansand','skagen'],23,9,24,'northReturn']
      ];
      const odysseyLegs=[
        ['Lanzarote → det nordøstlige Brasilien',['canaries','capeVerde','recife'],0,28,26,'atlantic'],
        ['Recife → Uruguay',['recife',[-38,-19],[-45,-25],'uruguay'],2,5,24,'brazilSouth'],
        ['Uruguay → Magellanstrædet',['uruguay',[-59,-43],[-66,-52],'magellan'],3,8,19,'patagonia'],
        ['Magellanstrædet → Chiles stillehavskyst',['magellan',[-74,-53],[-76,-49],'chile'],3,27,25,'patagonia'],
        ['Chiles kyst → Rapa Nui',['chile','rapaNui'],5,10,23,'southernPassage'],
        ['Rapa Nui → Tahiti',['rapaNui','gambier','tahiti','boraBora'],6,13,23,'polynesia'],
        ...tropicalLegs.slice(4,8).map(([label,points,offset,day,days,zone])=>[label,points,offset+3,day,days,zone]),
        ...tropicalLegs.slice(8,13).map(([label,points,offset,day,days,zone])=>[label,points,offset+15,day,days,zone]),
        ['Saint Helena → Kap Verde',['helena','capeVerde'],30,10,25,'southAtlantic'],
        ['Kap Verde → Lanzarote',['capeVerde','canaries'],35,5,15,'northReturn']
      ];
      const plans=[
        {name:'15 måneder · World ARC via Galápagos',start:0,startReason:'Januar følger World ARC’s startmåned fra Saint Lucia.',finish:15,legs:tropicalLegs,source:'World ARC · 2025–26',url:'https://worldcruising.com/storage/05-world-arc/warc-2025/documents/ilGOWNFlXQbcuP6JPZGR37oGZ2dpqSweMUEEPeZL.pdf',note:'Fra Saint Lucia tilbage til Saint Lucia. Arrangøren angiver ca. 26.000 sm.'},
        {name:'24 måneder · Cornell via Panama og direkte til Marquesas',start:6,startReason:'Juli er et eksempel på Cornells anbefaling om sommerafgang fra Nordeuropa.',finish:24,legs:cornellLegs,source:'Jimmy Cornell · toårsplan',url:'https://www.sailingtoday.co.uk/sailing-charter/charter-tips/dreaming-of-sailing-around-the-world-check-out-jimmy-cornells-planning-tips/',note:'Fra Skagen og hjem via Sydafrika og Azorerne. Eksempel tilpasset Cornells nord­europæiske toårsplan.'},
        {name:'27 måneder · World ARC med et år i Australien',start:0,startReason:'Januar følger World ARC’s startmåned fra Saint Lucia.',finish:27,legs:tropicalLegs.map(([label,points,offset,day,days,zone],i)=>[label,points,offset+(i>=8?12:0),day,days,zone]),source:'World Cruising Club · ophold i Australien',url:'https://worldcruising.com/events/world-arc',note:'Samme rute som 15-månedersplanen, med et ekstra år inden fortsættelsen fra Darwin.'},
        {name:'36 måneder · World Odyssey via Magellanstrædet',start:10,startReason:'November er valgt som eksempel for appens rute via Magellanstrædet.',finish:36,legs:odysseyLegs,source:'Grand Large Services · World Odyssey',url:'https://grandlargeservices.com/en/evenements/rallyes-grand-large-yachting/',note:'Egen skitse inspireret af den sydlige treårsrute, med Lanzarote som start og mål. Magellanstrædet og Patagonien er krævende hele året.'}
      ];
      function planMonth(value){
        const [year,number]=value.split('-').map(Number);
        return new Date(Date.UTC(year,number-1,1));
      }
      function shiftPlanMonth(date,offset,day=1){
        return new Date(Date.UTC(date.getUTCFullYear(),date.getUTCMonth()+offset,day));
      }
      function seasonForLeg(start,leg,earliest=null){
        const [,points,offset,day,duration,zone]=leg;
        const month=shiftPlanMonth(start,offset),lastDay=new Date(Date.UTC(month.getUTCFullYear(),month.getUTCMonth()+1,0)).getUTCDate();
        const planned=shiftPlanMonth(month,0,Math.min(day,lastDay));
        const depart=earliest&&earliest>planned?earliest:planned,end=new Date(depart.getTime()+duration*86400000);
        const rules=plannerSeasons[zone];let risk='G';
        for(let cursor=shiftPlanMonth(depart,0);cursor<=end;cursor=shiftPlanMonth(cursor,1)){
          const flag=rules[cursor.getUTCMonth()];
          if(flag==='R')risk='R';else if(flag==='Y'&&risk==='G')risk='Y';
        }
        return {depart,end,risk,points:points.map(point=>Array.isArray(point)?point:plannerPlaces[point].slice(1))};
      }
      function routeProjection(lon,lat){
        const l=lon*Math.PI/180,p=lat*Math.PI/180,p2=p*p,p4=p2*p2;
        return [480+161.7*l*(.8707-.131979*p2+p4*(-.013791+p4*(.003971*p2-.001529*p4))),
          240-161.7*p*(1.007226+p2*(.015085+p4*(-.044475+.028874*p2-.005916*p4)))];
      }
      function projectRoute(points){
        const paths=[[routeProjection(...points[0])]];
        for(let i=1;i<points.length;i++){
          const [a,y]=points[i-1],[b,z]=points[i],span=b-a;
          if(Math.abs(span)>180){
            const edge=span>0?-180:180,unwrapped=b+360*Math.sign(edge);
            const seam=y+(z-y)*(edge-a)/(unwrapped-a);
            paths.at(-1).push(routeProjection(edge,seam));
            paths.push([routeProjection(-edge,seam)]);
          }
          paths.at(-1).push(routeProjection(b,z));
        }
        return paths;
      }
      function mapRoutePath(paths){
        return paths.map(points=>points.map(([x,y],i)=>(i?'L':'M')+x.toFixed(2)+','+y.toFixed(2)).join('')).join('');
      }
      function routeDirection(paths){
        let arrow=null,longest=0;
        for(const points of paths){
          for(let i=1;i<points.length;i++){
            const [x,y]=points[i-1],[tx,ty]=points[i],dx=tx-x,dy=ty-y;
            const length=Math.hypot(dx,dy);
            if(length<=longest)continue;
            longest=length;
            arrow={x:x+dx/2,y:y+dy/2,angle:Math.atan2(dy,dx)*180/Math.PI};
          }
        }
        return arrow;
      }
      function routeDistance(points){
        const rad=Math.PI/180;
        return points.slice(1).reduce((sum,[lon,lat],i)=>{
          const [a,b]=points[i];
          const v=Math.sin((lat-b)*rad/2)**2+Math.cos(lat*rad)*Math.cos(b*rad)*Math.sin((lon-a)*rad/2)**2;
          return sum+2*(6371.0088/1.852)*Math.asin(Math.min(1,Math.sqrt(v)));
        },0);
      }
      function evaluatePlan(plan,start){
        let end=null,green=0,red=0;
        const legs=plan.legs.map(leg=>{
          const result=seasonForLeg(start,leg,end);
          end=result.end;green+=Number(result.risk==='G');red+=Number(result.risk==='R');
          return result;
        });
        return {start,legs,green,red,goal:new Date(Math.max(end.getTime(),shiftPlanMonth(start,plan.finish).getTime()))};
      }
      function bestPlanDeparture(plan,firstMonth){
        return Array.from({length:12},(_,i)=>evaluatePlan(plan,shiftPlanMonth(firstMonth,i)))
          .sort((a,b)=>b.green-a.green||a.red-b.red||a.start-b.start)[0];
      }
      const planner=root.querySelector('#gs-plan'),dateA=root.querySelector('#gs-start-a'),dateB=root.querySelector('#gs-start-b');
      const routeLayer=root.querySelector('#gs-routes'),showRoute=root.querySelector('#gs-show-route');
      const mapA=root.querySelector('#gs-map-a'),mapB=root.querySelector('#gs-map-b'),bestButton=root.querySelector('#gs-best-start');
      const summaryA=root.querySelector('#gs-plan-summary-a'),summaryB=root.querySelector('#gs-plan-summary-b'),planDistance=root.querySelector('#gs-plan-distance');
      const planRows=root.querySelector('#gs-plan-rows'),planSource=root.querySelector('#gs-plan-source'),selectedLegCaption=root.querySelector('#gs-selected-leg');
      const dateLabel=new Intl.DateTimeFormat('da-DK',{month:'short',year:'numeric',timeZone:'UTC'});
      const fmtNumber=new Intl.NumberFormat('da-DK');
      const monthValue=date=>date.toISOString().slice(0,7);
      const currentPlan=()=>plans[Number(planner.value)];
      // Display groups only: the original sailing seasons, route order, dates
      // and calculation of the A/B scenarios are deliberately unchanged.
      const planArea=root.querySelector('#gs-plan-area');
      const areaNames={
        europe:['Europa','Europe'],atlantic:['Nordatlanten','North Atlantic'],
        caribbean:['Caribien og Mellemamerika','Caribbean and Central America'],
        southAmerica:['Sydamerika','South America'],pacific:['Stillehavet og Oceanien','Pacific and Oceania'],
        asia:['Asien og Det Indiske Ocean','Asia and Indian Ocean'],
        africa:['Afrika og Det Indiske Ocean','Africa and Indian Ocean'],
        southAtlantic:['Sydatlanten','South Atlantic']
      };
      const zoneAreas={north:'europe',biscay:'europe',iberia:'europe',atlantic:'atlantic',northReturn:'atlantic',
        caribbean:'caribbean',panama:'caribbean',brazilSouth:'southAmerica',patagonia:'southAmerica',
        southernPassage:'southAmerica',eastPacific:'pacific',polynesia:'pacific',southPacific:'pacific',australia:'pacific',
        indonesia:'asia',indian:'asia',reunionCape:'africa',cape:'africa',southAtlantic:'southAtlantic'};
      const areaFor=leg=>zoneAreas[leg[5]];
      let selectedArea='';
      function setPlanAreas(){
        const all=new Option('Alle havområder','');all.dataset.en='All sailing regions';
        planArea.replaceChildren(all);
        for(const key of new Set(currentPlan().legs.map(areaFor))){
          const [name,english]=areaNames[key],option=new Option(name,key);option.dataset.en=english;planArea.append(option);
        }
        planArea.value=selectedArea;
      }
      function selectArea(key){
        selectedArea=key;markedLeg=-1;planArea.value=key;showRoute.checked=true;updatePlanner();
      }
      planArea.addEventListener('change',()=>selectArea(planArea.value));
      const validPlanMonth=date=>Number.isFinite(date.getTime())&&date.getUTCFullYear()>=2000;
      let markedLeg=-1,mapChoice='A';
      plans.forEach((plan,i)=>planner.append(new Option(plan.name,String(i))));setPlanAreas();
      function setPlanDates(){
        const plan=currentPlan(),now=new Date();
        const a=new Date(Date.UTC(now.getFullYear()+Number(plan.start<now.getMonth()),plan.start,1));
        const startPort=plannerPlaces[plan.legs[0][1][0]][0];
        dateA.value=monthValue(a);
        dateB.value=monthValue(bestPlanDeparture(plan,a).start);
        const fullMonth=new Intl.DateTimeFormat('da-DK',{month:'long',year:'numeric',timeZone:'UTC'}).format(a);
        root.querySelector('#gs-date-a-rule').textContent='A starter med et forslag om afgang fra '+startPort+' i '+fullMonth+'. '+plan.startReason+' Du kan selv ændre A.';
      }
      function appendSummary(host,choice,plan,result){
        const title=document.createElement('strong');
        title.textContent='Afgang '+choice+' · '+dateLabel.format(result.start);
        host.replaceChildren(title,document.createTextNode(' · '+result.green+' af '+plan.legs.length+' grønne etaper · mål ca. '+dateLabel.format(result.goal)));
      }
      function updatePlanner(){
        const plan=currentPlan(),a=planMonth(dateA.value),b=planMonth(dateB.value);
        routeLayer.replaceChildren();planRows.replaceChildren();planSource.replaceChildren();selectedLegCaption.hidden=true;
        bestButton.disabled=!validPlanMonth(a);
        if(!validPlanMonth(a)||!validPlanMonth(b)){
          summaryA.textContent='Vælg en afgangsmåned for både A og B.';
          summaryB.textContent=planDistance.textContent='';
          return;
        }
        const resultA=evaluatePlan(plan,a),resultB=evaluatePlan(plan,b);
        const shown=mapChoice==='A'?resultA:resultB;
        mapA.setAttribute('aria-pressed',String(mapChoice==='A'));
        mapB.setAttribute('aria-pressed',String(mapChoice==='B'));
        svg.setAttribute('aria-label','Verdenskort med afgang '+mapChoice+' · '+dateLabel.format(shown.start));
        let distance=0;
        const arrows=[];let previousArea='';
        for(const [i,leg] of plan.legs.entries()){
          const left=resultA.legs[i],right=resultB.legs[i],onMap=shown.legs[i];
          distance+=routeDistance(onMap.points);
          const paths=projectRoute(onMap.points),arrow=routeDirection(paths);
          const area=areaFor(leg),outside=!!selectedArea&&area!==selectedArea;
          const line=el('path',{d:mapRoutePath(paths),class:'plan-leg'+(markedLeg===i?' active':'')+(outside?' outside-region':''),'data-risk':onMap.risk,'data-area':area,'data-leg':i,role:'button',tabindex:'0','aria-pressed':String(markedLeg===i)});
          const tip=leg[0]+' · '+areaNames[area][0]+' · Afgang '+mapChoice+': '+status[onMap.risk];
          const tooltip=el('title');tooltip.textContent=tip;line.append(tooltip);line.setAttribute('aria-label',tip);
          const hit=el('path',{d:mapRoutePath(paths),class:'plan-leg-hit','aria-hidden':'true','data-leg-hit':i});
          const fromMap=keyboard=>{selectLeg(i,true);if(keyboard)routeLayer.querySelector('.plan-leg[data-leg="'+i+'"]')?.focus();};
          line.addEventListener('click',()=>fromMap(false));hit.addEventListener('click',()=>fromMap(false));
          line.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();fromMap(true);}});
          routeLayer.append(hit,line);
          if(arrow)arrows.push(el('path',{d:'M9 0 L-7 -5.5 L-3 0 L-7 5.5 Z',transform:'translate('+arrow.x+' '+arrow.y+') rotate('+arrow.angle+')',class:'plan-direction'+(outside?' outside-region':''),'data-risk':onMap.risk,'aria-hidden':'true'}));
          if(outside)continue;
          if(area!==previousArea){
            previousArea=area;const group=document.createElement('tr');group.className='plan-region-heading';group.dataset.area=area;
            const label=document.createElement('th');label.colSpan=3;label.scope='rowgroup';label.textContent=areaNames[area][0];label.dataset.en=areaNames[area][1];group.append(label);planRows.append(group);
          }
          const row=document.createElement('tr'),heading=document.createElement('th');
          row.dataset.leg=i;row.dataset.area=area;heading.scope='row';row.classList.toggle('active-row',markedLeg===i);
          const button=document.createElement('button');button.type='button';button.className='button compact';
          button.textContent=leg[0];button.setAttribute('aria-pressed',String(markedLeg===i));
          button.addEventListener('click',()=>{selectLeg(i);planRows.querySelector('tr[data-leg="'+i+'"] button')?.focus();});
          heading.append(button);row.append(heading);
          for(const result of [left,right]){
            const cell=document.createElement('td');cell.className='plan-season';cell.dataset.risk=result.risk;
            const label=document.createElement('strong');label.textContent=symbol[result.risk]+' '+({G:'Grøn',Y:'Gul',R:'Rød'}[result.risk]);
            const dates=document.createElement('div');dates.className='small';
            dates.textContent=dateLabel.format(result.depart)+(result.depart.getUTCMonth()===result.end.getUTCMonth()?'':' – '+dateLabel.format(result.end));
            cell.title=status[result.risk];cell.append(label,dates);row.append(cell);
          }
          planRows.append(row);
        }
        routeLayer.append(...arrows);
        const start=plan.legs[0][1][0],point=routeProjection(...plannerPlaces[start].slice(1)),pin=el('circle',{cx:point[0],cy:point[1],r:6,class:'plan-origin'});
        const tip=el('title');tip.textContent='Start og mål: '+plannerPlaces[start][0];pin.append(tip);routeLayer.append(pin);
        routeLayer.style.display=showRoute.checked?'':'none';
        selectedLegCaption.hidden=!showRoute.checked||(markedLeg<0&&!selectedArea);
        selectedLegCaption.textContent=[selectedArea?areaNames[selectedArea][0]:'',markedLeg<0?'':'Valgt etape: '+plan.legs[markedLeg][0], 'Afgang '+mapChoice].filter(Boolean).join(' · ');
        appendSummary(summaryA,'A',plan,resultA);
        appendSummary(summaryB,'B',plan,resultB);
        if(dateA.value===dateB.value)summaryB.append(document.createTextNode(' · Samme afgang som A.'));
        planDistance.textContent='Kortets etapelinjer i alt ca. '+fmtNumber.format(Math.round(distance/100)*100)+' sm.';
        const link=document.createElement('a');link.href=plan.url;link.target='_blank';link.rel='noopener noreferrer';link.textContent=plan.source;
        planSource.append(document.createTextNode(plan.note+' '),link);
      }
      function selectLeg(i,fromMap=false){
        if(fromMap){selectedArea=areaFor(currentPlan().legs[i]);planArea.value=selectedArea;}
        markedLeg=markedLeg===i?-1:i;showRoute.checked=true;updatePlanner();
      }
      function selectMap(choice){mapChoice=choice;showRoute.checked=true;updatePlanner();}
      mapA.addEventListener('click',()=>selectMap('A'));
      mapB.addEventListener('click',()=>selectMap('B'));
      bestButton.addEventListener('click',()=>{
        const a=planMonth(dateA.value);
        if(!validPlanMonth(a))return;
        dateB.value=monthValue(bestPlanDeparture(currentPlan(),a).start);selectMap('B');
      });
      planner.addEventListener('change',()=>{markedLeg=-1;selectedArea='';mapChoice='A';setPlanAreas();setPlanDates();updatePlanner();});
      for(const field of [dateA,dateB,showRoute])field.addEventListener('change',updatePlanner);
      const showAreas=root.querySelector('#gs-show-areas');
      showAreas.addEventListener('change',()=>{layer.style.display=showAreas.checked?'':'none';});
      setPlanDates();updatePlanner();
      const year=document.createElement("option");year.value=-1;year.textContent="Hele året";picker.append(year);
      months.forEach((v,i)=>{const opt=document.createElement('option');opt.value=i;opt.textContent=v;picker.append(opt);});
      picker.value=month;
      const tr=document.createElement('tr'); const area=document.createElement('th');area.scope='col';area.textContent='Sejladskområde';tr.append(area);
      short.forEach((m,i)=>{const th=document.createElement('th');th.scope='col';th.dataset.month=i;th.textContent=m;tr.append(th);}); head.append(tr);
      let group='';
      rows.forEach((r,i)=>{
        if(r[0]!==group){group=r[0]; const g=document.createElement('tr');g.className='group';g.dataset.group=group;const th=document.createElement('th');th.colSpan=13;th.textContent=group;g.append(th);body.append(g);}
        const row=document.createElement('tr');row.dataset.region=i;row.dataset.group=r[0];
        const th=document.createElement('th');th.scope='row';th.className='region';
        const btn=document.createElement('button');btn.className='button ghost compact';btn.type='button';btn.setAttribute('aria-label','Vis '+r[1]+' på kortet');btn.innerHTML='<span class="num">'+(i+1)+'</span>'+r[1];btn.addEventListener('click',()=>{selected=i;showAreas.checked=true;layer.style.display='';update();});th.append(btn);row.append(th);
        [...r[2]].forEach((s,j)=>{const td=document.createElement('td');td.className='cell';td.dataset.month=j;td.dataset.status=s;td.textContent=symbol[s];td.setAttribute('aria-label',months[j]+': '+status[s]);td.title=months[j]+': '+status[s];row.append(td);});
        body.append(row);
      });
      const marks=projected.map((p,j)=>{
        const i=p[2];const g=el('g',{'class':'mark','data-region':i,'role':'button','tabindex':'0'});
        const tip=el('title'),line=el('line',{'class':'marker-line'}),origin=el('circle',{'class':'marker-origin','r':2}),circle=el('circle',{'class':'dot','r':11}),label=el('rect',{'class':'period-label','rx':5,'ry':5}),t=el('text');
        g.append(tip,line,origin,circle,label,t);layer.append(g);
        g.addEventListener('click',()=>{selected=i;update();});
        g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();selected=i;update();}});
        return {p,i,g,tip,line,origin,circle,label,t,main:projected.findIndex(q=>q[2]===i)===j};
      });
      const filterButtons=[...root.querySelectorAll('button[data-filter]')];
      const isVisible=i=>filter==='A'||(month===-1?rows[i][2].includes(filter):rows[i][2][month]===filter);
      function periods(sequence,category){
        if(!sequence.includes(category))return 'Ingen';
        if([...sequence].every(s=>s===category))return 'Hele året';
        const chunks=[];
        for(let i=0;i<12;i++){
          if(sequence[i]===category&&sequence[(i+11)%12]!==category){
            let j=i;
            while(sequence[(j+1)%12]===category)j++;
            chunks.push({start:i,end:j});
          }
        }
        chunks.sort((a,b)=>(a.end>=12?-1:0)-(b.end>=12?-1:0)||a.start-b.start);
        return chunks.map(({start,end})=>short[start]+(start===end?'':'–'+short[end%12])).join(', ');
      }
      const showPeriods=()=>filter!=='A';
      // Mobile and year views use exactly the same rows, filters and selected area.
      const compact=root.querySelector('#gs-month-view');
      const compactStatus={G:'Gunstig',Y:'Overgang / krævende',R:'Helst undgå'};
      const compactEnglish={G:'Favourable',Y:'Transition / challenging',R:'Best avoided'};
      function compactRender(visible){
        const focused=compact.contains(document.activeElement)?document.activeElement?.dataset.compactRegion:null;
        compact.replaceChildren();
        const make=(tag,cls,text,english)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;if(english)n.dataset.en=english;return n;};
        let group='';
        for(const i of visible){
          const r=rows[i];
          if(r[0]!==group){group=r[0];compact.append(make('h3','stage5-season-group',group));}
          const card=make('button','button stage5-season-card');card.type='button';card.dataset.compactRegion=i;card.setAttribute('aria-pressed',String(i===selected));
          const title=make('strong','stage5-season-name');title.append(make('span','num',String(i+1)),make('span','',r[1]));card.append(title);
          const labels=make('span','stage5-season-labels');
          for(const k of month===-1?['G','Y','R']:[r[2][month]]){
            if(month===-1&&!r[2].includes(k))continue;
            const period=month===-1?' · '+periods(r[2],k):'';
            const englishPeriod=period.replaceAll('Hele året','All year').replaceAll('Maj','May').replaceAll('Okt','Oct');
            const badge=make('span','stage5-season-badge',symbol[k]+' '+compactStatus[k]+period,symbol[k]+' '+compactEnglish[k]+englishPeriod);badge.dataset.status=k;
            labels.append(badge);
          }
          card.append(labels);card.addEventListener('click',()=>{selected=i;showAreas.checked=true;layer.style.display='';update();});compact.append(card);
        }
        if(!visible.length)compact.append(make('p','small','Ingen områder matcher filteret','No areas match the filter'));
        if(focused!==null&&focused!==undefined)compact.querySelector('[data-compact-region="'+focused+'"]')?.focus({preventScroll:true});
      }
      function update(){
        const visible=rows.map((r,i)=>i).filter(isVisible);
        if(!visible.includes(selected)) selected=visible[0]??-1;
        filterButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===filter)));
        root.querySelector('#gs-count').textContent=(month===-1?'Hele året':months[month])+' · '+visible.length+' af '+rows.length+' områder vises'+(showPeriods()?' · Månederne står på kortet':'');
        root.querySelectorAll('[data-month]').forEach(x=>x.classList.toggle('selected-column',Number(x.dataset.month)===month));
        body.querySelectorAll('tr[data-region]').forEach(x=>{
          const i=Number(x.dataset.region);x.hidden=!isVisible(i);x.classList.toggle('active-row',i===selected);
        });
        body.querySelectorAll('tr.group').forEach(x=>{x.hidden=!visible.some(i=>rows[i][0]===x.dataset.group);});
        compactRender(visible);
        marks.forEach(({i,g,tip,t,main,label,circle})=>{
          const s=filter!=='A'?filter:month===-1?'A':rows[i][2][month];
          const show=showPeriods()&&main&&isVisible(i);
          g.dataset.status=s;g.style.display=isVisible(i)?'':'none';
          g.classList.toggle('selected',selected===i);g.setAttribute('aria-pressed',String(selected===i));g.setAttribute('tabindex',isVisible(i)?'0':'-1');
          circle.style.display=show?'none':'';
          label.style.display=show?'':'none';
          t.textContent=(i+1)+(show?' · '+periods(rows[i][2],filter):'');
          const description=(i+1)+'. '+rows[i][1]+' · '+(filter!=='A'?status[filter]+': '+periods(rows[i][2],filter):month===-1?'Gunstig: '+periods(rows[i][2],'G'):months[month]+': '+status[s]);tip.textContent=description;g.setAttribute('aria-label',description);
        });
        const r=rows[selected];
        root.querySelector('#gs-detail-region').textContent=r?(selected+1)+'. '+r[1]:'Ingen områder matcher filteret';
        root.querySelector('#gs-detail-status').textContent=r?(filter!=='A'?symbol[filter]+' '+status[filter]+': '+periods(r[2],filter):month===-1?'Gunstig: '+periods(r[2],'G'):months[month]+' · '+status[r[2][month]]):'';
        root.querySelector('#gs-detail-note').textContent=r?r[4]:'';
        resize();
      }
      function resize(){
        if(!wrap.clientWidth)return;
        const w=Math.max(280,wrap.clientWidth),h=showPeriods()?Math.max(w<500?460:360,Math.round(w*.54)):Math.max(250,Math.round(w*.5)),s=Math.min((w-10)/960,(h-12)/480),ox=(w-960*s)/2,oy=(h-480*s)/2;
        svg.setAttribute('viewBox','0 0 '+w+' '+h);svg.style.height=h+'px';geo.setAttribute('transform','translate('+ox+' '+oy+') scale('+s+')');
        const visibleMarks=marks.filter(m=>isVisible(m.i)),placed=[];
        function overlaps(x,y,bw,bh){return placed.some(n=>Math.abs(n.x-x)<(n.bw+bw)/2+4&&Math.abs(n.y-y)<(n.bh+bh)/2+4);}
        for(const m of visibleMarks){
          const ax=m.p[0]*s+ox,ay=m.p[1]*s+oy,wide=showPeriods()&&m.main;
          const tw=wide?(typeof m.t.getComputedTextLength==='function'?m.t.getComputedTextLength()||m.t.textContent.length*7:m.t.textContent.length*7):12;
          const bw=wide?Math.max(50,tw+16):22,bh=wide?25:22;
          const clamp=(x,y)=>[Math.min(w-bw/2-3,Math.max(bw/2+3,x)),Math.min(h-bh/2-3,Math.max(bh/2+3,y))];
          let [x,y]=clamp(ax,ay),found=!overlaps(x,y,bw,bh);
          for(let d=8;!found&&d<Math.max(w,h);d+=8){
            for(let k=0;k<32;k++){
              const angle=(k/32)*2*Math.PI;
              const [cx,cy]=clamp(ax+d*Math.cos(angle),ay+d*Math.sin(angle));
              if(!overlaps(cx,cy,bw,bh)){x=cx;y=cy;found=true;break;}
            }
          }
          if(!found){
            outer:for(let cy=bh/2+3;cy<h-bh/2;cy+=8)for(let cx=bw/2+3;cx<w-bw/2;cx+=8)if(!overlaps(cx,cy,bw,bh)){x=cx;y=cy;break outer;}
          }
          placed.push({x,y,bw,bh});
          m.line.setAttribute('x1',ax);m.line.setAttribute('y1',ay);m.line.setAttribute('x2',x);m.line.setAttribute('y2',y);
          m.origin.setAttribute('cx',ax);m.origin.setAttribute('cy',ay);m.circle.setAttribute('cx',x);m.circle.setAttribute('cy',y);
          m.label.setAttribute('x',x-bw/2);m.label.setAttribute('y',y-bh/2);m.label.setAttribute('width',bw);m.label.setAttribute('height',bh);
          m.t.setAttribute('x',x);m.t.setAttribute('y',y);
        }
      }
      root.querySelectorAll('[data-calendar-jump]').forEach(button=>button.addEventListener('click',()=>{
        const target=root.querySelector('#'+button.dataset.calendarJump);if(target?.tagName==='DETAILS')target.open=true;
        target?.scrollIntoView({block:'start'});
      }));
      root.querySelector('#gs-jump-map').addEventListener('click',()=>{showAreas.checked=true;layer.style.display='';resize();wrap.scrollIntoView({block:'start'});});
      picker.addEventListener('change',()=>{month=Number(picker.value);update();});
      filterButtons.forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;update();}));
      update();
      if(typeof ResizeObserver==='function'){const observer=new ResizeObserver(resize);observer.observe(wrap);}else window.addEventListener?.('resize',resize);
      return resize;
    
 }
 window.GraceSejlerkalender={show(){if(!refresh)refresh=initialize();else refresh();}};
})();
