import{c as S}from"./chunk-M7IOK52D.js";import{c as F}from"./chunk-XQAZ7T6E.js";import{e as v}from"./chunk-HOJPZGHD.js";import{a as W,b as E}from"./chunk-HHHS5ZAZ.js";function w(t,e){let o=0;for(let l of t){if(e>=l.endDistance){o+=l.timeS;continue}if(e<=l.startDistance)return o;let a=(e-l.startDistance)/Math.max(.001,l.lengthM);return o+l.timeS*Math.max(0,Math.min(1,a))}return o}function L(t,e){for(let o of t)if(e>=o.startDistance&&e<=o.endDistance)return o;return t.length>0?t[t.length-1]:null}function C(t,e){let o=L(t,e);return o?o.speedKmh/3.6:0}function A(t,e){let o=L(t,e);return o?o.avgGrade:0}var y={FILE_ID:0,LAP:19,RECORD:20,EVENT:21,COURSE:31,COURSE_POINT:32},G=2147483648/180;function M(t){return Math.round(v(t,-180,180)*G)}var U={HC:"horsCategory","1\xAA":"firstCategory","2\xAA":"secondCategory","3\xAA":"thirdCategory","4\xAA":"fourthCategory"};function b(t,e){t.writeMesg(e)}function X(t,e){let o=t.avgGrade.toFixed(1).replace(".",","),l=(t.lengthM/1e3).toFixed(1).replace(".",","),a=`Subida ${t.index} \xB7 ${o} % \xB7 ${l} km`;if(!e)return a;let s=e.climbs.find(r=>r.climb.index===t.index);return s?`${a} \xB7 ${Math.round(s.powerW)} W`:a}function K(t){return t.length>30?t.slice(0,30):t}function k(t,e){let o=e.createdAt??new Date,l=Math.floor(o.getTime()/1e3),a=e.plan??null,s=t.points,r=new S;b(r,{mesgNum:y.FILE_ID,type:"course",manufacturer:"development",product:0,serialNumber:1129924180,timeCreated:l}),b(r,{mesgNum:y.COURSE,name:K(e.name),sport:"cycling",subSport:"road"});let i=a?a.simulation.movingTimeS:0,d=s[0],g=s[s.length-1];b(r,{mesgNum:y.LAP,timestamp:l,startTime:l,startPositionLat:M(d.lat),startPositionLong:M(d.lon),endPositionLat:M(g.lat),endPositionLong:M(g.lon),totalTimerTime:Math.round(i),totalDistance:Math.round(g.distance),sport:"cycling",subSport:"road"});let x=Math.max(1,Math.ceil(s.length/9e3)),m=[];for(let n=0;n<s.length;n+=x)m.push(s[n]);m[m.length-1]!==s[s.length-1]&&m.push(s[s.length-1]);for(let n of m){let c=a?w(a.simulation.segments,n.distance):0,u=a?C(a.simulation.segments,n.distance):0,h={mesgNum:y.RECORD,timestamp:l+Math.max(1,Math.round(c)),positionLat:M(n.lat),positionLong:M(n.lon),altitude:Math.round(n.ele*10)/10,distance:Math.round(n.distance*10)/10,grade:Math.round((a?A(a.simulation.segments,n.distance):0)*100)/100};a&&u>0&&(h.enhancedSpeed=Math.round(u*1e3)/1e3),b(r,h)}let p=(n,c,u,h,f,T)=>{let _=a?w(a.simulation.segments,n):0;b(r,{mesgNum:y.COURSE_POINT,timestamp:l+Math.max(1,Math.round(_)),positionLat:M(u),positionLong:M(h),distance:Math.round(n),type:f,name:T})};p(0,d.ele,d.lat,d.lon,"generic","Salida");for(let n of t.climbs)p(n.startDistance,n.startElevation,n.startPoint.lat,n.startPoint.lon,U[n.category]??"generic",X(n,a));return p(g.distance,g.ele,g.lat,g.lon,"generic","Llegada"),b(r,{mesgNum:y.EVENT,timestamp:l+Math.round(i),event:"timer",eventType:"stopAll"}),r.close()}var D={FILE_ID:0,WORKOUT:26,WORKOUT_STEP:27},H=44,V=120;function $(t,e){t.writeMesg(e)}function j(t){return t.find(e=>e.kind==="flat")??null}function q(t,e,o){let l=0,a=0,s=null;for(let i of t){let d=Math.min(o,i.endDistance)-Math.max(e,i.startDistance);d<=0||(a+=d,i.kind==="flat"&&(l+=d,s=s??i))}let r=a>0?l/a:0;return r>=.5&&s?{low:Math.round(s.rangeLowW),high:Math.round(s.rangeHighW),flatShare:r}:{low:null,high:null,flatShare:r}}function z(t,e){let o=t.simulation.segments,l=j(o),a=Math.round(l?l.rangeLowW:t.simulation.avgPowerW*.9),s=Math.round(l?l.rangeHighW:t.simulation.avgPowerW*1.1),r=[...t.climbs].sort((n,c)=>n.climb.startDistance-c.climb.startDistance),i=[],d=(n,c)=>{let u=c-n;if(u<V)return;let h=q(o,n,c),f=(u/1e3).toFixed(1).replace(".",",");i.push({name:h.low===null?`Enlace \xB7 ${f} km`:`Llano \xB7 ${l?Math.round(l.powerW):0} W`,distanceM:u,lowW:h.low,highW:h.high})},g=n=>{i.push({name:`Subida ${n.climb.index} \xB7 ${Math.round(n.powerW)} W`,distanceM:n.climb.lengthM,lowW:n.rangeLowW,highW:n.rangeHighW})};if(r.length===0){let n=Math.min(8,Math.max(1,Math.round(e/8e3))),c=e/n;for(let u=0;u<n;u++)i.push({name:`Bloque ${u+1} \xB7 ${Math.round(t.simulation.avgPowerW)} W`,distanceM:c,lowW:a,highW:s});return i}let x=0;for(let n of r)d(x,n.climb.startDistance),g(n),x=n.climb.endDistance;for(d(x,e);i.length>H;){let n=0;for(let f=1;f<i.length;f++)i[f].distanceM<i[n].distanceM&&(n=f);let c=n===0?1:n-1,u=i[n],h=i[c];h.distanceM+=u.distanceM,u.lowW!==null&&(h.lowW=h.lowW===null?u.lowW:Math.min(h.lowW,u.lowW),h.highW=h.highW===null||u.highW===null?h.highW??u.highW:Math.max(h.highW,u.highW)),i.splice(n,1)}let m=i.reduce((n,c)=>n+c.distanceM,0),p=e-m;return i.length>0&&Math.abs(p)>1&&(i[i.length-1].distanceM+=p),i}function R(t,e,o,l=new Date){let a=z(t,e),s=new S,r=Math.floor(l.getTime()/1e3);return $(s,{mesgNum:D.FILE_ID,type:"workout",manufacturer:"development",product:0,serialNumber:1464554566,timeCreated:r}),$(s,{mesgNum:D.WORKOUT,sport:"cycling",subSport:"road",numValidSteps:a.length,wktName:o.length>30?o.slice(0,30):o}),a.forEach((i,d)=>{let g={mesgNum:D.WORKOUT_STEP,messageIndex:d,durationType:"distance",durationValue:Math.round(i.distanceM*100),intensity:"active",wktStepName:i.name.slice(0,24)};i.lowW!==null&&i.highW!==null?(g.targetType="power",g.customTargetValueLow=Math.round(i.lowW),g.customTargetValueHigh=Math.round(i.highW)):g.targetType="open",$(s,g)}),s.close()}function P(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function N(t,e,o=null,l=new Date){let a=l.getTime(),s=m=>new Date(a+m*1e3).toISOString(),r=t.points,i=Math.max(1,Math.ceil(r.length/9e3)),d=r.filter((m,p)=>p%i===0);d[d.length-1]!==r[r.length-1]&&d.push(r[r.length-1]);let g=t.climbs.map(m=>{let p=o?.climbs.find(c=>c.climb.index===m.index),n=p?`${m.lengthM} m al ${m.avgGrade.toFixed(1)} %, ${Math.round(p.powerW)} W recomendados (${p.rangeLowW}-${p.rangeHighW} W)`:`${m.lengthM} m al ${m.avgGrade.toFixed(1)} %`;return`  <wpt lat="${m.startPoint.lat.toFixed(6)}" lon="${m.startPoint.lon.toFixed(6)}">
    <ele>${m.startElevation}</ele>
    <name>${P(m.name)} \xB7 ${p?Math.round(p.powerW):0} W</name>
    <desc>${P(n)}</desc>
    <type>Summit</type>
  </wpt>`}).join(`
`),x=d.map(m=>{let p=o?w(o.simulation.segments,m.distance):0;return`      <trkpt lat="${m.lat.toFixed(6)}" lon="${m.lon.toFixed(6)}">
        <ele>${m.ele.toFixed(1)}</ele>
        <time>${s(p)}</time>
      </trkpt>`}).join(`
`);return`<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="CYFTP \u2014 planificador ciclista"
     xmlns="http://www.topografix.com/GPX/1/1"
     xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
     xsi:schemaLocation="http://www.topografix.com/GPX/1/1 http://www.topografix.com/GPX/1/1/gpx.xsd">
  <metadata>
    <name>${P(e)}</name>
    <time>${s(0)}</time>
  </metadata>
${g}
  <trk>
    <name>${P(e)}</name>
    <type>cycling</type>
    <trkseg>
${x}
    </trkseg>
  </trk>
</gpx>
`}function O(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function I(t,e,o=null,l=new Date){let a=l.getTime(),s=c=>new Date(a+c*1e3).toISOString(),r=t.points,i=o?o.simulation.movingTimeS:0,d=Math.max(1,Math.ceil(r.length/9e3)),g=r.filter((c,u)=>u%d===0);g[g.length-1]!==r[r.length-1]&&g.push(r[r.length-1]);let x=g.map(c=>{let u=o?w(o.simulation.segments,c.distance):0;return`        <Trackpoint>
          <Time>${s(u)}</Time>
          <Position>
            <LatitudeDegrees>${c.lat.toFixed(6)}</LatitudeDegrees>
            <LongitudeDegrees>${c.lon.toFixed(6)}</LongitudeDegrees>
          </Position>
          <AltitudeMeters>${c.ele.toFixed(1)}</AltitudeMeters>
          <DistanceMeters>${c.distance.toFixed(1)}</DistanceMeters>
        </Trackpoint>`}).join(`
`),m=t.climbs.map(c=>{let u=o?.climbs.find(T=>T.climb.index===c.index),h=u?` \xB7 ${Math.round(u.powerW)} W`:"",f=o?w(o.simulation.segments,c.startDistance):0;return`      <CoursePoint>
        <Name>${O(c.name+h)}</Name>
        <Time>${s(f)}</Time>
        <Position>
          <LatitudeDegrees>${c.startPoint.lat.toFixed(6)}</LatitudeDegrees>
          <LongitudeDegrees>${c.startPoint.lon.toFixed(6)}</LongitudeDegrees>
        </Position>
        <AltitudeMeters>${c.startElevation}</AltitudeMeters>
        <PointType>Summit</PointType>
      </CoursePoint>`}).join(`
`),p=r[0],n=r[r.length-1];return`<?xml version="1.0" encoding="UTF-8"?>
<TrainingCenterDatabase xmlns="http://www.garmin.com/xmlschemas/TrainingCenterDatabase/v2"
    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xsi:schemaLocation="http://www.garmin.com/xmlschemas/TrainingCenterDatabase/v2 http://www.garmin.com/xmlschemas/TrainingCenterDatabasev2.xsd">
  <Courses>
    <Course>
      <Name>${O(e)}</Name>
      <Lap>
        <TotalTimeSeconds>${Math.round(i)}</TotalTimeSeconds>
        <DistanceMeters>${n.distance.toFixed(1)}</DistanceMeters>
        <BeginPosition>
          <LatitudeDegrees>${p.lat.toFixed(6)}</LatitudeDegrees>
          <LongitudeDegrees>${p.lon.toFixed(6)}</LongitudeDegrees>
        </BeginPosition>
        <EndPosition>
          <LatitudeDegrees>${n.lat.toFixed(6)}</LatitudeDegrees>
          <LongitudeDegrees>${n.lon.toFixed(6)}</LongitudeDegrees>
        </EndPosition>
        <Intensity>Active</Intensity>
      </Lap>
      <Track>
${x}
      </Track>
${m}
    </Course>
  </Courses>
</TrainingCenterDatabase>
`}var gt=["fit-course","fit-workout","gpx","tcx"];function Y(t){return t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-zA-Z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,48).toLowerCase()}function B(){let t=new Date;return`${t.getFullYear()}${String(t.getMonth()+1).padStart(2,"0")}${String(t.getDate()).padStart(2,"0")}`}function pt(t){let{analysis:e,plan:o,name:l}=t;if(!e||!Array.isArray(e.points)||e.points.length<2)throw new Error("La ruta enviada no es v\xE1lida.");if(e.points.some(g=>!Number.isFinite(g.ele)||!Number.isFinite(g.lat)||!Number.isFinite(g.lon)))throw new Error("La ruta contiene puntos sin altitud v\xE1lida.");if(e.points.length>4e4)throw new Error("La ruta es demasiado larga para exportar.");let a=e.settings?E(W({},e.settings),{modality:o?.modality??"auto",level:o?.level??"equilibrado",targetTimeMin:0,stopsMin:0,conditions:{dateIso:null,useForecast:!1,temperatureC:o?.conditions.temperatureC??20,humidityPct:o?.conditions.humidityPct??50,windSpeedKmh:0,windFromDeg:0},cdaOverride:null,crrOverride:null,vPrimeKjOverride:null,vmaxKmhOverride:null}):void 0,s={id:e.routeId,provider:"valhalla",providerLabel:e.providerLabel,label:e.label,description:"",points:e.points,distanceM:e.summary.distanceM,ascentM:e.summary.ascentM,descentM:e.summary.descentM,minEle:e.summary.minEle,maxEle:e.summary.maxEle,providerTimeS:null,warnings:[]},r=a?F(s,a):e,i=(l||"Ruta CYFTP").slice(0,70),d=`cyftp-${Y(i)||"ruta"}-${B()}`;switch(t.format){case"fit-course":return{bytes:k(r,{name:i,plan:o}),contentType:"application/vnd.ant.fit",filename:`${d}.fit`};case"fit-workout":if(!o)throw new Error("Necesitas una estrategia calculada para exportar el entrenamiento.");return{bytes:R(o,r.summary.distanceM,i),contentType:"application/vnd.ant.fit",filename:`${d}-workout.fit`};case"gpx":return{bytes:new TextEncoder().encode(N(r,i,o)),contentType:"application/gpx+xml; charset=utf-8",filename:`${d}.gpx`};case"tcx":return{bytes:new TextEncoder().encode(I(r,i,o)),contentType:"application/vnd.garmin.tcx+xml; charset=utf-8",filename:`${d}.tcx`};default:throw new Error("Formato de exportaci\xF3n no soportado.")}}export{gt as EXPORT_FORMATS,pt as buildExportFile};
