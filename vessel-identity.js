
const GraceVessel = (() => {
 const profileKey='Grace.Companion.VesselProfile.v1';
 let name='Grace';
 function setName(value){name=typeof value==='string'&&value.trim()?value.trim():'Grace';}
 try{setName(JSON.parse(localStorage.getItem(profileKey)||'{}')?.vessel);}catch{}
 return {profileKey,setName,get name(){return name;},get companion(){return name+' Companion';},get filename(){return name.replace(/[<>:"/\\|?*\p{Cc}]/gu,'-');}};
})();
