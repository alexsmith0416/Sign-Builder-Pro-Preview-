import { useState } from "react";

const B = {
  navy:"#141464", navyDark:"#0d0d4a", navyLight:"#1e1e80",
  red:"#E8151B", redDark:"#c4111a",
  white:"#ffffff", offWhite:"#f5f6fa",
  gray50:"#f8f9fc", gray100:"#eef0f6", gray200:"#dde0ec",
  gray400:"#9098b8", gray600:"#5a6080", gray800:"#2a2d4a",
};

const DROPDOWN_DATA = [
  {Title:"Wall Sign",FieldName:"SignType",ParentType:null,ParentValue:null},
  {Title:"Pole Sign",FieldName:"SignType",ParentType:null,ParentValue:null},
  {Title:"Monument Sign",FieldName:"SignType",ParentType:null,ParentValue:null},
  {Title:"Vinyl Graphic",FieldName:"SignType",ParentType:null,ParentValue:null},
  {Title:"Channel Letters",FieldName:"SignType",ParentType:null,ParentValue:null},
  {Title:"Post and Panel",FieldName:"SignType",ParentType:null,ParentValue:null},
  {Title:"Parking Sign",FieldName:"SignType",ParentType:null,ParentValue:null},
  {Title:"ADA Sign",FieldName:"SignType",ParentType:null,ParentValue:null},
  {Title:"Tenant Panel",FieldName:"SignType",ParentType:null,ParentValue:null},
  {Title:"Custom",FieldName:"SignType",ParentType:null,ParentValue:null},
  {Title:"Semi-Gloss",FieldName:"PaintFinish",ParentType:null,ParentValue:null},
  {Title:"Matte",FieldName:"PaintFinish",ParentType:null,ParentValue:null},
  {Title:"Satin",FieldName:"PaintFinish",ParentType:null,ParentValue:null},
  {Title:"Gloss",FieldName:"PaintFinish",ParentType:null,ParentValue:null},
  {Title:"Custom",FieldName:"PaintFinish",ParentType:null,ParentValue:null},
  {Title:"Routed",FieldName:"FaceType",ParentType:null,ParentValue:null},
  {Title:"Plex",FieldName:"FaceType",ParentType:null,ParentValue:null},
  {Title:"Flex",FieldName:"FaceType",ParentType:null,ParentValue:null},
  {Title:"Aluminum",FieldName:"FaceType",ParentType:null,ParentValue:null},
  {Title:"Vinyl",FieldName:"FaceType",ParentType:null,ParentValue:null},
  {Title:"Push Through",FieldName:"FaceType",ParentType:null,ParentValue:null},
  {Title:"Custom",FieldName:"FaceType",ParentType:null,ParentValue:null},
  {Title:"Flat Plex",FieldName:"BackerType",ParentType:"FaceType",ParentValue:"Routed"},
  {Title:"Push Through",FieldName:"BackerType",ParentType:"FaceType",ParentValue:"Routed"},
  {Title:"Custom",FieldName:"BackerType",ParentType:"FaceType",ParentValue:"Routed"},
  {Title:"White",FieldName:"BackerColor",ParentType:"BackerType",ParentValue:"Flat Plex"},
  {Title:"Clear",FieldName:"BackerColor",ParentType:"BackerType",ParentValue:"Flat Plex"},
  {Title:"Matte Clear",FieldName:"BackerColor",ParentType:"BackerType",ParentValue:"Flat Plex"},
  {Title:"Custom",FieldName:"BackerColor",ParentType:"BackerType",ParentValue:"Flat Plex"},
  {Title:"White",FieldName:"BackerColor",ParentType:"BackerType",ParentValue:"Push Through"},
  {Title:"Clear",FieldName:"BackerColor",ParentType:"BackerType",ParentValue:"Push Through"},
  {Title:"Matte Clear",FieldName:"BackerColor",ParentType:"BackerType",ParentValue:"Push Through"},
  {Title:"Custom",FieldName:"BackerColor",ParentType:"BackerType",ParentValue:"Push Through"},
  {Title:"LED Modules",FieldName:"LightingType",ParentType:"Lighted",ParentValue:"Yes"},
  {Title:"LED Sticks",FieldName:"LightingType",ParentType:"Lighted",ParentValue:"Yes"},
  {Title:"LED Corn Cob",FieldName:"LightingType",ParentType:"Lighted",ParentValue:"Yes"},
  {Title:"Custom",FieldName:"LightingType",ParentType:"Lighted",ParentValue:"Yes"},
  {Title:"White",FieldName:"LightingColor",ParentType:"LightingType",ParentValue:"LED Modules"},
  {Title:"Red",FieldName:"LightingColor",ParentType:"LightingType",ParentValue:"LED Modules"},
  {Title:"RGB",FieldName:"LightingColor",ParentType:"LightingType",ParentValue:"LED Modules"},
  {Title:"Custom",FieldName:"LightingColor",ParentType:"LightingType",ParentValue:"LED Modules"},
  {Title:"White",FieldName:"LightingColor",ParentType:"LightingType",ParentValue:"LED Sticks"},
  {Title:"Red",FieldName:"LightingColor",ParentType:"LightingType",ParentValue:"LED Sticks"},
  {Title:"RGB",FieldName:"LightingColor",ParentType:"LightingType",ParentValue:"LED Sticks"},
  {Title:"Custom",FieldName:"LightingColor",ParentType:"LightingType",ParentValue:"LED Sticks"},
  {Title:"White",FieldName:"LightingColor",ParentType:"LightingType",ParentValue:"LED Corn Cob"},
  {Title:"Red",FieldName:"LightingColor",ParentType:"LightingType",ParentValue:"LED Corn Cob"},
  {Title:"RGB",FieldName:"LightingColor",ParentType:"LightingType",ParentValue:"LED Corn Cob"},
  {Title:"Custom",FieldName:"LightingColor",ParentType:"LightingType",ParentValue:"LED Corn Cob"},
  {Title:"Flush Mount",FieldName:"MountingType",ParentType:null,ParentValue:null},
  {Title:"Raceway",FieldName:"MountingType",ParentType:null,ParentValue:null},
  {Title:"Stand-Off",FieldName:"MountingType",ParentType:null,ParentValue:null},
  {Title:"Direct Burial",FieldName:"MountingType",ParentType:null,ParentValue:null},
  {Title:"Base Plate",FieldName:"MountingType",ParentType:null,ParentValue:null},
  {Title:"Custom",FieldName:"MountingType",ParentType:null,ParentValue:null},
  {Title:"Single Sided",FieldName:"Sides",ParentType:null,ParentValue:null},
  {Title:"Double Sided",FieldName:"Sides",ParentType:null,ParentValue:null},
  {Title:"Custom",FieldName:"Sides",ParentType:null,ParentValue:null},
];

function getOpts(field, vals={}) {
  return DROPDOWN_DATA.filter(d => {
    if (d.FieldName !== field) return false;
    if (!d.ParentType) return true;
    return vals[d.ParentType] === d.ParentValue;
  });
}
function uid() { return Math.random().toString(36).slice(2,10); }
const blank = () => ({
  id:uid(), name:"New Sign", quantity:1,
  SignType:"", SignTypeCustom:"",
  Painted:false, PaintFinish:"", PaintFinishCustom:"",
  Lighted:false, LightingType:"", LightingTypeCustom:"", LightingColor:"", LightingColorCustom:"",
  FaceType:"", FaceTypeCustom:"",
  BackerType:"", BackerTypeCustom:"",
  BackerColor:"", BackerColorCustom:"",
  MountingType:"", MountingTypeCustom:"",
  Sides:"", SidesCustom:"",
  notes:"",
});

// Ray icon mark SVG
function RayMark({size=28}) {
  return (
    <svg width={size} height={size} viewBox="0 0 88 88" fill="none">
      <rect width="88" height="88" fill="#E8151B" rx="3"/>
      <line x1="3" y1="85" x2="90" y2="4"  stroke="white" strokeWidth="4" strokeLinecap="round"/>
      <line x1="3" y1="85" x2="88" y2="20" stroke="white" strokeWidth="4" strokeLinecap="round"/>
      <line x1="3" y1="85" x2="82" y2="36" stroke="white" strokeWidth="4" strokeLinecap="round"/>
      <line x1="3" y1="85" x2="72" y2="52" stroke="white" strokeWidth="4" strokeLinecap="round"/>
      <line x1="3" y1="85" x2="58" y2="66" stroke="white" strokeWidth="4" strokeLinecap="round"/>
      <line x1="3" y1="85" x2="40" y2="76" stroke="white" strokeWidth="4" strokeLinecap="round"/>
      <line x1="3" y1="85" x2="20" y2="82" stroke="white" strokeWidth="4" strokeLinecap="round"/>
    </svg>
  );
}

function SelField({label, field, value, custom, onChange, onCustom, cv}) {
  const opts = getOpts(field, cv);
  if (!opts.length) return null;
  return (
    <div style={f.fieldGroup}>
      <label style={f.label}>{label}</label>
      <div style={{position:"relative"}}>
        <select style={f.select} value={value} onChange={e=>onChange(field,e.target.value)}>
          <option value="">— Select —</option>
          {opts.map(o=><option key={o.Title} value={o.Title}>{o.Title}</option>)}
        </select>
        <span style={f.caret}>▾</span>
      </div>
      {value==="Custom" && (
        <input style={{...f.input,marginTop:6}} placeholder={`Custom ${label.toLowerCase()}…`}
          value={custom||""} onChange={e=>onCustom(field+"Custom",e.target.value)}/>
      )}
    </div>
  );
}

function SignForm({sign, onChange, onSave, onCancel}) {
  const set=(k,v)=>onChange({...sign,[k]:v});
  const sf=(k,v)=>{
    let u={...sign,[k]:v};
    if(k==="FaceType")     u={...u,BackerType:"",BackerTypeCustom:"",BackerColor:"",BackerColorCustom:""};
    if(k==="BackerType")   u={...u,BackerColor:"",BackerColorCustom:""};
    if(k==="LightingType") u={...u,LightingColor:"",LightingColorCustom:""};
    onChange(u);
  };
  const cv={FaceType:sign.FaceType,BackerType:sign.BackerType,LightingType:sign.LightingType,Lighted:sign.Lighted?"Yes":""};
  const on=!!sign.SignType;
  const showBT=sign.FaceType==="Routed";
  const showBC=showBT&&(sign.BackerType==="Flat Plex"||sign.BackerType==="Push Through"||sign.BackerType==="Custom");

  return (
    <div style={f.container}>
      {/* Header */}
      <div style={f.header}>
        <div style={f.headerRow}>
          <div>
            <div style={f.headerTag}>SIGN SPECIFICATION</div>
            <input style={f.nameInput} value={sign.name} onChange={e=>set("name",e.target.value)} placeholder="Sign Name…"/>
          </div>
          <div style={f.headerBtns}>
            <button style={f.saveBtn} onClick={onSave}>✓ Save Sign</button>
            {onCancel&&<button style={f.cancelBtn} onClick={onCancel}>✕</button>}
          </div>
        </div>
        {on && (
          <div style={f.steps}>
            {["Basic Info","Finish & Lighting","Face & Backer","Mounting & Sides"].map((st,i)=>(
              <span key={st} style={f.stepChip}>
                <span style={{...f.stepDot, background: i===0?B.red:"rgba(255,255,255,0.2)"}}/>
                {st}
              </span>
            ))}
          </div>
        )}
      </div>

      <div style={f.scroll}>
        {/* 01 */}
        <div style={f.section}>
          <div style={f.secHead}><span style={f.secNum}>01</span><span style={f.secTitle}>Basic Information</span></div>
          <div style={f.body2}>
            <div style={f.fieldGroup}>
              <label style={f.label}>Quantity</label>
              <input type="number" min={1} style={f.input} value={sign.quantity}
                onChange={e=>set("quantity",parseInt(e.target.value)||1)}/>
            </div>
            <SelField label="Sign Type" field="SignType" value={sign.SignType}
              custom={sign.SignTypeCustom} onChange={sf} onCustom={(k,v)=>set(k,v)} cv={cv}/>
          </div>
        </div>

        {/* 02 */}
        {on && (
          <div style={f.section}>
            <div style={f.secHead}><span style={f.secNum}>02</span><span style={f.secTitle}>Finish & Lighting</span></div>
            <div style={f.body2}>
              <div style={f.fieldGroup}>
                <label style={f.label}>Paint Status</label>
                <div style={f.tog}>
                  <button style={sign.Painted?f.togOn:f.togOff} onClick={()=>sf("Painted",true)}>🎨 Painted</button>
                  <button style={!sign.Painted?f.togOn:f.togOff} onClick={()=>sf("Painted",false)}>Not Painted</button>
                </div>
                {sign.Painted&&<div style={{marginTop:10}}>
                  <SelField label="Paint Finish" field="PaintFinish" value={sign.PaintFinish}
                    custom={sign.PaintFinishCustom} onChange={sf} onCustom={(k,v)=>set(k,v)} cv={cv}/>
                </div>}
              </div>
              <div style={f.fieldGroup}>
                <label style={f.label}>Lighting Status</label>
                <div style={f.tog}>
                  <button style={sign.Lighted?f.togOn:f.togOff} onClick={()=>sf("Lighted",true)}>💡 Lighted</button>
                  <button style={!sign.Lighted?f.togOn:f.togOff} onClick={()=>sf("Lighted",false)}>Non-Lighted</button>
                </div>
                {sign.Lighted&&<div style={{marginTop:10,display:"flex",gap:12,flexWrap:"wrap"}}>
                  <SelField label="Lighting Type" field="LightingType" value={sign.LightingType}
                    custom={sign.LightingTypeCustom} onChange={sf} onCustom={(k,v)=>set(k,v)} cv={cv}/>
                  {sign.LightingType&&<SelField label="Lighting Color" field="LightingColor" value={sign.LightingColor}
                    custom={sign.LightingColorCustom} onChange={sf} onCustom={(k,v)=>set(k,v)} cv={cv}/>}
                </div>}
              </div>
            </div>
          </div>
        )}

        {/* 03 */}
        {on && (
          <div style={f.section}>
            <div style={f.secHead}><span style={f.secNum}>03</span><span style={f.secTitle}>Face & Backer</span></div>
            <div style={f.body}>
              <SelField label="Face Type" field="FaceType" value={sign.FaceType}
                custom={sign.FaceTypeCustom} onChange={sf} onCustom={(k,v)=>set(k,v)} cv={cv}/>
              {showBT&&<SelField label="Backer Type" field="BackerType" value={sign.BackerType}
                custom={sign.BackerTypeCustom} onChange={sf} onCustom={(k,v)=>set(k,v)} cv={cv}/>}
              {showBC&&<SelField label="Backer Color" field="BackerColor" value={sign.BackerColor}
                custom={sign.BackerColorCustom} onChange={sf} onCustom={(k,v)=>set(k,v)} cv={cv}/>}
            </div>
          </div>
        )}

        {/* 04 */}
        {on && (
          <div style={f.section}>
            <div style={f.secHead}><span style={f.secNum}>04</span><span style={f.secTitle}>Mounting & Sides</span></div>
            <div style={f.body2}>
              <SelField label="Mounting Type" field="MountingType" value={sign.MountingType}
                custom={sign.MountingTypeCustom} onChange={sf} onCustom={(k,v)=>set(k,v)} cv={cv}/>
              <SelField label="Sides" field="Sides" value={sign.Sides}
                custom={sign.SidesCustom} onChange={sf} onCustom={(k,v)=>set(k,v)} cv={cv}/>
            </div>
          </div>
        )}

        {/* Notes */}
        {on && (
          <div style={f.section}>
            <div style={f.secHead}><span style={{...f.secNum,background:B.gray100,color:B.navy}}>✎</span><span style={f.secTitle}>Notes</span></div>
            <div style={f.body}>
              <textarea style={f.textarea} rows={3} placeholder="Additional notes or special instructions…"
                value={sign.notes} onChange={e=>set("notes",e.target.value)}/>
            </div>
          </div>
        )}
        <div style={{height:32}}/>
      </div>
    </div>
  );
}

function SignCard({sign, isActive, onClick, onDup, onDel}) {
  const type = sign.SignType==="Custom" ? sign.SignTypeCustom||"Custom" : sign.SignType;
  return (
    <div style={{...g.card,...(isActive?g.cardOn:{})}} onClick={onClick}>
      <div style={g.cardTop}>
        <span style={g.qty}>×{sign.quantity}</span>
        <div style={g.ctrls}>
          <button style={g.iconBtn} onClick={e=>{e.stopPropagation();onDup()}} title="Duplicate">⧉</button>
          <button style={{...g.iconBtn,color:B.red}} onClick={e=>{e.stopPropagation();onDel()}} title="Delete">✕</button>
        </div>
      </div>
      <div style={g.cardName}>{sign.name}</div>
      {type&&<div style={g.cardSub}>{type}</div>}
      <div style={g.pills}>
        {sign.Painted&&<span style={g.pill}>Painted</span>}
        {sign.Lighted&&<span style={{...g.pill,background:"#fef3c7",color:"#92400e"}}>Lighted</span>}
        {sign.MountingType&&<span style={{...g.pill,background:"#ede9fe",color:"#5b21b6"}}>{sign.MountingType}</span>}
      </div>
    </div>
  );
}

function ProjRow({proj, isActive, onClick, onDup, onDel}) {
  return (
    <div style={{...g.projRow,...(isActive?g.projRowOn:{})}} onClick={onClick}>
      <span style={{fontSize:14}}>📁</span>
      <div style={{flex:1}}>
        <div style={g.projName}>{proj.name}</div>
        <div style={g.projMeta}>{proj.signs.length} sign{proj.signs.length!==1?"s":""}</div>
      </div>
      <div style={g.ctrls} onClick={e=>e.stopPropagation()}>
        <button style={g.iconBtn} onClick={onDup} title="Duplicate">⧉</button>
        <button style={{...g.iconBtn,color:B.red}} onClick={onDel} title="Delete">✕</button>
      </div>
    </div>
  );
}

function Empty({icon,msg}) {
  return (
    <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:12}}>
      <div style={{fontSize:48,opacity:0.3}}>{icon}</div>
      <div style={{fontSize:13,color:B.gray400,textAlign:"center",maxWidth:260}}>{msg}</div>
    </div>
  );
}

export default function App() {
  const [view,setView]           = useState("home");
  const [indivSigns,setIndiv]    = useState([]);
  const [projects,setProjects]   = useState([]);
  const [activeSignId,setASId]   = useState(null);
  const [activeProjId,setAPId]   = useState(null);
  const [activePSId,setAPSId]    = useState(null);
  const [draft,setDraft]         = useState(null);

  // Individual
  const startNew=()=>{ const s=blank(); setDraft(s); setASId(null); setView("individual"); };
  const saveSign=()=>{
    if(!draft) return;
    setIndiv(prev=>{const i=prev.findIndex(s=>s.id===draft.id);if(i>=0){const n=[...prev];n[i]=draft;return n;}return[...prev,draft];});
    setASId(draft.id); setDraft(null);
  };
  const openSign=(sg)=>{ setDraft({...sg}); setASId(sg.id); setView("individual"); };
  const dupSign=(sg)=>setIndiv(prev=>[...prev,{...sg,id:uid(),name:sg.name+" (Copy)"}]);
  const delSign=(id)=>{
    if(!window.confirm("Delete this sign?")) return;
    setIndiv(prev=>prev.filter(s=>s.id!==id));
    if(draft?.id===id) setDraft(null);
    if(activeSignId===id) setASId(null);
  };

  // Projects
  const createProj=()=>{
    const p={id:uid(),name:"New Project",signs:[]};
    setProjects(prev=>[...prev,p]); setAPId(p.id); setAPSId(null); setDraft(null); setView("project");
  };
  const openProj=(p)=>{ setAPId(p.id); setAPSId(null); setDraft(null); setView("project"); };
  const activePrj=projects.find(p=>p.id===activeProjId);
  const updPrj=(u)=>setProjects(prev=>prev.map(p=>p.id===u.id?u:p));
  const dupPrj=(p)=>setProjects(prev=>[...prev,{...p,id:uid(),name:p.name+" (Copy)",signs:p.signs.map(s=>({...s,id:uid()}))}]);
  const delPrj=(id)=>{
    if(!window.confirm("Delete this project?")) return;
    setProjects(prev=>prev.filter(p=>p.id!==id));
    if(activeProjId===id){ setAPId(null); setView("home"); }
  };
  const addPS=()=>{ const s=blank(); setDraft(s); setAPSId(null); };
  const savePS=()=>{
    if(!draft||!activePrj) return;
    const signs=(()=>{const i=activePrj.signs.findIndex(s=>s.id===draft.id);if(i>=0){const n=[...activePrj.signs];n[i]=draft;return n;}return[...activePrj.signs,draft];})();
    updPrj({...activePrj,signs}); setAPSId(draft.id); setDraft(null);
  };
  const selPS=(sg)=>{ setDraft({...sg}); setAPSId(sg.id); };
  const dupPS=(sg)=>{ if(!activePrj) return; updPrj({...activePrj,signs:[...activePrj.signs,{...sg,id:uid(),name:sg.name+" (Copy)"}]}); };
  const delPS=(id)=>{
    if(!activePrj||!window.confirm("Delete this sign?")) return;
    updPrj({...activePrj,signs:activePrj.signs.filter(s=>s.id!==id)});
    if(draft?.id===id) setDraft(null);
    if(activePSId===id) setAPSId(null);
  };

  return (
    <div style={a.app}>
      {/* NAV */}
      <nav style={a.nav}>
        <div style={a.navL}>
          <div style={a.brand}>
            <RayMark size={30}/>
            <div>
              <div style={a.brandTop}>LUMINEO</div>
              <div style={a.brandBot}>SIGNS</div>
            </div>
          </div>
          <div style={a.divider}/>
          <div style={a.links}>
            {[["home","Dashboard"],["individual","Signs"],["project","Projects"]].map(([v,label])=>(
              <button key={v} style={view===v?a.linkOn:a.link}
                onClick={()=>{
                  if(v==="home") setView("home");
                  else if(v==="individual") startNew();
                  else { if(activeProjId) setView("project"); else createProj(); }
                }}>{label}</button>
            ))}
          </div>
        </div>
        <div style={a.navR}>
          <button style={a.ctaRed} onClick={startNew}>+ New Sign</button>
          <button style={a.ctaOutline} onClick={createProj}>+ Project</button>
        </div>
      </nav>

      {/* HOME */}
      {view==="home" && (
        <div style={a.home}>
          <div style={a.hero}>
            <div style={a.heroGlow}/>
            <div style={a.heroText}>
              <div style={a.eyebrow}>SIGN BUILDER PRO</div>
              <h1 style={a.heroH1}>Build. Spec. Deliver.</h1>
              <p style={a.heroP}>Configure commercial sign specs for individual orders or full projects — fast.</p>
              <div style={a.heroRow}>
                <button style={a.heroBtnRed} onClick={startNew}>🪧 New Individual Sign</button>
                <button style={a.heroBtnGhost} onClick={createProj}>📁 New Project</button>
              </div>
            </div>
          </div>
          <div style={a.homeBody}>
            {indivSigns.length>0&&(
              <div style={a.homeSection}>
                <div style={a.secHdr}><span style={a.secHdrLabel}>INDIVIDUAL SIGNS</span><button style={a.smBtn} onClick={startNew}>+ New</button></div>
                {indivSigns.map(sg=>(
                  <div key={sg.id} style={a.listRow} onClick={()=>openSign(sg)}>
                    <div><div style={a.listName}>{sg.name}</div><div style={a.listMeta}>{sg.SignType||"—"} · Qty {sg.quantity}</div></div>
                    <div style={{display:"flex",gap:6,alignItems:"center"}}>
                      {sg.Painted&&<span style={g.pill}>Painted</span>}
                      {sg.Lighted&&<span style={{...g.pill,background:"#fef3c7",color:"#92400e"}}>Lighted</span>}
                      <span style={a.arrow}>→</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {projects.length>0&&(
              <div style={a.homeSection}>
                <div style={a.secHdr}><span style={a.secHdrLabel}>PROJECTS</span><button style={a.smBtn} onClick={createProj}>+ New</button></div>
                {projects.map(p=>(
                  <div key={p.id} style={a.listRow} onClick={()=>openProj(p)}>
                    <div><div style={a.listName}>{p.name}</div><div style={a.listMeta}>{p.signs.length} sign{p.signs.length!==1?"s":""}</div></div>
                    <span style={a.arrow}>→</span>
                  </div>
                ))}
              </div>
            )}
            {indivSigns.length===0&&projects.length===0&&(
              <div style={{textAlign:"center",padding:"60px 0"}}>
                <div style={{fontSize:48,marginBottom:12}}>🪧</div>
                <div style={{color:B.gray400,fontSize:14}}>No signs yet — get started above.</div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* INDIVIDUAL */}
      {view==="individual" && (
        <div style={a.workspace}>
          <div style={a.sidebar}>
            <div style={g.sideHdr}>
              <span style={g.sideLabel}>MY SIGNS</span>
              <button style={g.sideBtn} onClick={startNew}>+ New</button>
            </div>
            <div style={g.sideScroll}>
              {indivSigns.length===0&&!draft&&<div style={g.sideEmpty}>No signs saved yet</div>}
              {draft&&!indivSigns.find(s=>s.id===draft.id)&&(
                <div style={{...g.card,...g.cardOn,borderStyle:"dashed"}}>
                  <div style={g.cardName}>✏ {draft.name}</div>
                  <div style={g.cardSub}>Unsaved draft</div>
                </div>
              )}
              {indivSigns.map(sg=>(
                <SignCard key={sg.id} sign={draft?.id===sg.id?draft:sg}
                  isActive={activeSignId===sg.id||draft?.id===sg.id}
                  onClick={()=>openSign(sg)} onDup={()=>dupSign(sg)} onDel={()=>delSign(sg.id)}/>
              ))}
            </div>
          </div>
          <div style={a.formArea}>
            {draft
              ? <SignForm sign={draft} onChange={setDraft} onSave={saveSign} onCancel={()=>{setDraft(null);setASId(null);}}/>
              : <Empty icon="🪧" msg="Select a sign or click + New to start building"/>}
          </div>
        </div>
      )}

      {/* PROJECT */}
      {view==="project" && (
        <div style={a.workspace}>
          <div style={a.sidebar}>
            <div style={g.sideHdr}>
              <span style={g.sideLabel}>PROJECTS</span>
              <button style={g.sideBtn} onClick={createProj}>+ New</button>
            </div>
            {projects.map(p=>(
              <ProjRow key={p.id} proj={p} isActive={activeProjId===p.id}
                onClick={()=>openProj(p)} onDup={()=>dupPrj(p)} onDel={()=>delPrj(p.id)}/>
            ))}
            {activePrj&&(
              <>
                <div style={g.sideDiv}/>
                <div style={g.sideHdr}>
                  <input style={g.projInput} value={activePrj.name} onChange={e=>updPrj({...activePrj,name:e.target.value})}/>
                  <button style={g.sideBtn} onClick={addPS}>+ Sign</button>
                </div>
                <div style={g.sideScroll}>
                  {activePrj.signs.length===0&&!draft&&<div style={g.sideEmpty}>No signs yet — click + Sign</div>}
                  {draft&&!activePrj.signs.find(s=>s.id===draft.id)&&(
                    <div style={{...g.card,...g.cardOn,borderStyle:"dashed"}}>
                      <div style={g.cardName}>✏ {draft.name}</div>
                      <div style={g.cardSub}>Unsaved draft</div>
                    </div>
                  )}
                  {activePrj.signs.map(sg=>(
                    <SignCard key={sg.id} sign={draft?.id===sg.id?draft:sg}
                      isActive={activePSId===sg.id||draft?.id===sg.id}
                      onClick={()=>selPS(sg)} onDup={()=>dupPS(sg)} onDel={()=>delPS(sg.id)}/>
                  ))}
                </div>
              </>
            )}
          </div>
          <div style={a.formArea}>
            {draft
              ? <SignForm sign={draft} onChange={setDraft} onSave={savePS} onCancel={()=>{setDraft(null);setAPSId(null);}}/>
              : <Empty icon="📋" msg={activePrj?`Select a sign in "${activePrj.name}" or click + Sign`:"Select or create a project"}/>}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── STYLE OBJECTS ────────────────────────────────────────────────────────────
const ff = "'Barlow','Segoe UI',Arial,sans-serif";

const a = {
  app: { fontFamily:ff, background:B.gray50, minHeight:"100vh", display:"flex", flexDirection:"column" },
  nav: { background:B.navy, height:58, display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 20px", flexShrink:0, boxShadow:"0 2px 16px rgba(20,20,100,0.45)" },
  navL: { display:"flex", alignItems:"center", gap:0 },
  brand: { display:"flex", alignItems:"center", gap:10, paddingRight:20 },
  brandTop: { color:"#fff", fontWeight:900, fontSize:15, letterSpacing:"0.12em", lineHeight:1.1 },
  brandBot: { color:"rgba(255,255,255,0.45)", fontWeight:700, fontSize:9, letterSpacing:"0.22em" },
  divider: { width:1, height:28, background:"rgba(255,255,255,0.15)", margin:"0 18px" },
  links: { display:"flex", gap:2 },
  link: { background:"none", border:"none", color:"rgba(255,255,255,0.6)", fontSize:13, fontWeight:600, cursor:"pointer", padding:"6px 14px", borderRadius:6 },
  linkOn: { background:"rgba(255,255,255,0.12)", border:"none", color:"#fff", fontSize:13, fontWeight:700, cursor:"pointer", padding:"6px 14px", borderRadius:6 },
  navR: { display:"flex", gap:8 },
  ctaRed: { background:B.red, border:"none", color:"#fff", fontSize:12, fontWeight:700, padding:"7px 16px", borderRadius:6, cursor:"pointer" },
  ctaOutline: { background:"transparent", border:"1.5px solid rgba(255,255,255,0.3)", color:"rgba(255,255,255,0.85)", fontSize:12, fontWeight:700, padding:"7px 16px", borderRadius:6, cursor:"pointer" },

  home: { flex:1, display:"flex", flexDirection:"column", overflowY:"auto" },
  hero: { background:B.navy, position:"relative", overflow:"hidden", padding:"56px 52px 52px" },
  heroGlow: { position:"absolute", top:0, right:0, width:500, height:"120%", background:`conic-gradient(from 190deg at 105% 100%, ${B.red} 0deg, transparent 45deg)`, opacity:0.16, pointerEvents:"none" },
  heroText: { position:"relative", zIndex:1, maxWidth:580 },
  eyebrow: { color:B.red, fontSize:11, fontWeight:800, letterSpacing:"0.2em", marginBottom:10 },
  heroH1: { color:"#fff", fontSize:40, fontWeight:900, margin:"0 0 12px", letterSpacing:"-0.5px", lineHeight:1.1 },
  heroP: { color:"rgba(255,255,255,0.6)", fontSize:15, lineHeight:1.6, margin:"0 0 28px" },
  heroRow: { display:"flex", gap:12, flexWrap:"wrap" },
  heroBtnRed: { background:B.red, border:"none", color:"#fff", fontSize:14, fontWeight:700, padding:"13px 26px", borderRadius:8, cursor:"pointer" },
  heroBtnGhost: { background:"rgba(255,255,255,0.08)", border:"1.5px solid rgba(255,255,255,0.22)", color:"#fff", fontSize:14, fontWeight:700, padding:"13px 26px", borderRadius:8, cursor:"pointer" },

  homeBody: { padding:"32px 52px", flex:1, maxWidth:860 },
  homeSection: { marginBottom:28 },
  secHdr: { display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 },
  secHdrLabel: { fontSize:10, fontWeight:800, color:B.navy, letterSpacing:"0.18em" },
  smBtn: { background:B.navy, border:"none", color:"#fff", fontSize:11, fontWeight:700, padding:"5px 12px", borderRadius:5, cursor:"pointer" },
  listRow: { background:"#fff", display:"flex", justifyContent:"space-between", alignItems:"center", padding:"14px 18px", borderBottom:`1px solid ${B.gray100}`, cursor:"pointer" },
  listName: { fontSize:14, fontWeight:700, color:B.gray800 },
  listMeta: { fontSize:11, color:B.gray400, marginTop:2 },
  arrow: { color:B.red, fontWeight:700, fontSize:16 },

  workspace: { flex:1, display:"flex", overflow:"hidden", height:"calc(100vh - 58px)" },
  sidebar: { width:274, background:"#fff", borderRight:`1px solid ${B.gray200}`, display:"flex", flexDirection:"column", flexShrink:0, overflow:"hidden" },
  formArea: { flex:1, background:B.gray50, overflow:"hidden", display:"flex", flexDirection:"column" },
};

const g = {
  sideHdr: { display:"flex", alignItems:"center", justifyContent:"space-between", padding:"11px 14px", borderBottom:`1px solid ${B.gray100}`, flexShrink:0 },
  sideLabel: { fontSize:10, fontWeight:800, color:B.gray400, letterSpacing:"0.16em" },
  sideBtn: { background:B.navy, border:"none", color:"#fff", fontSize:11, fontWeight:700, padding:"5px 11px", borderRadius:5, cursor:"pointer" },
  sideScroll: { flex:1, overflowY:"auto", padding:"4px 0" },
  sideEmpty: { padding:"20px 16px", color:B.gray400, fontSize:12, textAlign:"center" },
  sideDiv: { height:1, background:B.gray100, margin:"2px 0" },
  projInput: { flex:1, fontSize:12, fontWeight:700, color:B.navy, border:"none", outline:"none", background:"transparent" },

  card: { margin:"4px 8px", background:B.gray50, borderRadius:8, padding:"10px 12px", cursor:"pointer", border:`1.5px solid transparent` },
  cardOn: { border:`1.5px solid ${B.navy}`, background:"#eef0fa" },
  cardTop: { display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:4 },
  qty: { background:B.navy, color:"#fff", fontSize:9, fontWeight:800, padding:"2px 7px", borderRadius:20, letterSpacing:"0.05em" },
  cardName: { fontSize:13, fontWeight:700, color:B.gray800, marginBottom:1 },
  cardSub: { fontSize:11, color:B.gray400, marginBottom:5 },
  pills: { display:"flex", flexWrap:"wrap", gap:3 },
  pill: { fontSize:9, fontWeight:700, padding:"2px 7px", borderRadius:20, background:"#dcfce7", color:"#166534", letterSpacing:"0.04em" },
  ctrls: { display:"flex", gap:2 },
  iconBtn: { background:"none", border:"none", cursor:"pointer", fontSize:12, padding:"2px 4px", color:B.gray400, fontWeight:700 },

  projRow: { display:"flex", alignItems:"center", padding:"10px 14px", gap:10, cursor:"pointer", borderBottom:`1px solid ${B.gray100}` },
  projRowOn: { background:"#eef0fa" },
  projName: { fontSize:12, fontWeight:700, color:B.gray800 },
  projMeta: { fontSize:10, color:B.gray400, marginTop:1 },
};

const f = {
  container: { flex:1, display:"flex", flexDirection:"column", overflow:"hidden" },
  header: { background:B.navy, padding:"16px 24px 0", flexShrink:0 },
  headerRow: { display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:12 },
  headerTag: { fontSize:9, fontWeight:800, color:B.red, letterSpacing:"0.2em", marginBottom:4 },
  nameInput: { fontSize:20, fontWeight:800, color:"#fff", border:"none", outline:"none", background:"transparent", width:"100%", fontFamily:ff },
  headerBtns: { display:"flex", gap:8, flexShrink:0 },
  saveBtn: { background:B.red, color:"#fff", border:"none", padding:"8px 18px", borderRadius:7, fontSize:12, fontWeight:800, cursor:"pointer", letterSpacing:"0.03em" },
  cancelBtn: { background:"rgba(255,255,255,0.1)", color:"rgba(255,255,255,0.7)", border:"none", padding:"8px 12px", borderRadius:7, fontSize:13, fontWeight:700, cursor:"pointer" },
  steps: { display:"flex", gap:16, paddingTop:12, paddingBottom:0 },
  stepChip: { display:"flex", alignItems:"center", gap:5, fontSize:9, color:"rgba(255,255,255,0.4)", fontWeight:700, letterSpacing:"0.1em", textTransform:"uppercase" },
  stepDot: { width:6, height:6, borderRadius:"50%", flexShrink:0 },

  scroll: { flex:1, overflowY:"auto", padding:"16px 20px", display:"flex", flexDirection:"column", gap:12 },
  section: { background:"#fff", borderRadius:10, border:`1px solid ${B.gray200}`, overflow:"hidden" },
  secHead: { display:"flex", alignItems:"center", gap:10, padding:"10px 16px", borderBottom:`1px solid ${B.gray100}`, background:B.gray50 },
  secNum: { background:B.navy, color:"#fff", fontSize:9, fontWeight:900, padding:"3px 8px", borderRadius:4, letterSpacing:"0.06em" },
  secTitle: { fontSize:10, fontWeight:800, color:B.navy, letterSpacing:"0.12em", textTransform:"uppercase" },

  body: { padding:"14px 16px", display:"flex", flexDirection:"column", gap:12 },
  body2: { padding:"14px 16px", display:"flex", gap:16, flexWrap:"wrap" },
  fieldGroup: { flex:"1 1 180px", display:"flex", flexDirection:"column", gap:5 },
  label: { fontSize:10, fontWeight:800, color:B.gray600, textTransform:"uppercase", letterSpacing:"0.1em" },
  select: { appearance:"none", WebkitAppearance:"none", width:"100%", padding:"9px 30px 9px 10px", borderRadius:7, border:`1.5px solid ${B.gray200}`, fontSize:13, color:B.gray800, background:"#fff", outline:"none", cursor:"pointer", fontFamily:ff },
  caret: { position:"absolute", right:10, top:"50%", transform:"translateY(-50%)", color:B.gray400, pointerEvents:"none", fontSize:11 },
  input: { padding:"9px 10px", borderRadius:7, border:`1.5px solid ${B.gray200}`, fontSize:13, color:B.gray800, background:"#fff", outline:"none", fontFamily:ff, width:"100%", boxSizing:"border-box" },
  textarea: { padding:"9px 10px", borderRadius:7, border:`1.5px solid ${B.gray200}`, fontSize:13, color:B.gray800, background:"#fff", outline:"none", resize:"vertical", width:"100%", boxSizing:"border-box", fontFamily:ff },
  tog: { display:"flex", borderRadius:7, overflow:"hidden", border:`1.5px solid ${B.gray200}` },
  togOn: { flex:1, padding:"8px 10px", fontSize:11, fontWeight:800, background:B.navy, color:"#fff", border:"none", cursor:"pointer" },
  togOff: { flex:1, padding:"8px 10px", fontSize:11, fontWeight:600, background:"#fff", color:B.gray600, border:"none", cursor:"pointer" },
};
