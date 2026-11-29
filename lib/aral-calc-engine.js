const PROJECTS = {
  anillado: {
    label: "Cuaderno anillado",
    type: "ring",
    defaults: {
      paperWidth:148,paperHeight:210,sheetCount:80,gsm:90,
      oppositeMargin:7,topMargin:5,bottomMargin:5,
      coverThickness:1.5,liningExtra:1.5,ringCoverType:"rigid",frontCoverMaterial:"mica300",backCoverMaterial:"laminated",frontCoverThickness:0.3,backCoverThickness:0.5,dividerCount:0,dividerGsm:180,extraThickness:0,guardaGsm:0,spineSlack:1,
      wrapFold:18,wrapJoint:7,wrapPaperWidth:210,wrapPaperHeight:297,wrapOverlap:0,wrapSource:'auto',manualCoverWidth:150,manualCoverHeight:220,manualCoverCount:2,manualSpineWidth:15,manualSpine1Width:15,manualSpine2Width:15,manualFlapWidth:60,manualCover1Width:108,manualCover2Width:106,manualCover3Width:107
    }
  },
  conLomo: {
    label: "Cuaderno con lomo",
    type: "spine",
    defaults: {
      paperWidth:148,paperHeight:210,sheetCount:80,gsm:90,
      overhangWidth:3,overhangHeight:5,
      coverThickness:1.5,liningExtra:1.5,dividerCount:0,dividerGsm:180,guardaGsm:0,spineSlack:0.5,
      wrapFold:18,wrapJoint:7,wrapPaperWidth:210,wrapPaperHeight:297,wrapOverlap:0,wrapSource:'auto',manualCoverWidth:150,manualCoverHeight:220,manualCoverCount:2,manualSpineWidth:15,manualSpine1Width:15,manualSpine2Width:15,manualFlapWidth:60,manualCover1Width:108,manualCover2Width:106,manualCover3Width:107
    }
  },
  conSolapa: {
    label: "Cuaderno con lomo y solapa",
    type: "flap",
    defaults: {
      paperWidth:148,paperHeight:210,sheetCount:80,gsm:90,
      overhangWidth:3,overhangHeight:5,
      coverThickness:1.5,liningExtra:1.5,dividerCount:0,dividerGsm:180,guardaGsm:0,
      flapWidth:60,spineSlack:0.5,
      wrapFold:18,wrapJoint:7,wrapPaperWidth:210,wrapPaperHeight:297,wrapOverlap:0,wrapSource:'auto',manualCoverWidth:150,manualCoverHeight:220,manualCoverCount:2,manualSpineWidth:15,manualSpine1Width:15,manualSpine2Width:15,manualFlapWidth:60,manualCover1Width:108,manualCover2Width:106,manualCover3Width:107
    }
  },
  compuesto: {
    label: "Porta notas doble lomo",
    type: "compound",
    defaults: {
      paperWidth:105,paperHeight:148,
      taco1Sheets:100,taco1Gsm:80,taco2Sheets:50,taco2Gsm:90,taco3Sheets:25,taco3Gsm:75,
      overhangWidth:2,overhangHeight:4,
      coverThickness:1.5,spineSlack:1,
      wrapFold:18,wrapJoint:7,wrapPaperWidth:210,wrapPaperHeight:297,wrapOverlap:0,wrapSource:'auto',manualCoverWidth:150,manualCoverHeight:220,manualCoverCount:2,manualSpineWidth:15,manualSpine1Width:15,manualSpine2Width:15,manualFlapWidth:60,manualCover1Width:108,manualCover2Width:106,manualCover3Width:107
    }
  }
};

const CALIPERS = [
  { gsm: 75, microns: 95 },
  { gsm: 80, microns: 105 },
  { gsm: 90, microns: 115 },
  { gsm: 120, microns: 145 },
  { gsm: 150, microns: 180 },
  { gsm: 180, microns: 215 },
  { gsm: 200, microns: 240 }
];

const RINGS = [
  { label:'3/8"', diameter:9.5, capacity:6.5, closingReserve:1.5 },
  { label:'7/16"', diameter:11.1, capacity:8.0, closingReserve:1.5 },
  { label:'1/2"', diameter:12.7, capacity:9.5, closingReserve:1.5 },
  { label:'9/16"', diameter:14.3, capacity:11.0, closingReserve:2.0 },
  { label:'5/8"', diameter:15.9, capacity:12.5, closingReserve:2.0 },
  { label:'3/4"', diameter:19.0, capacity:15.0, closingReserve:2.0 },
  { label:'7/8"', diameter:22.2, capacity:18.0, closingReserve:2.0 },
  { label:'1"', diameter:25.4, capacity:21.0, closingReserve:2.5 },
  { label:'1 1/8"', diameter:28.6, capacity:24.0, closingReserve:2.5 },
  { label:'1 1/4"', diameter:31.8, capacity:27.0, closingReserve:3.0 },
  { label:'1 1/2"', diameter:38.1, capacity:34.0, closingReserve:null }
];

const PUNCH_COUNTS_2_1 = {
  A8:5,
  A7:7,
  A6:11,
  B6:13,
  A5:15,
  MEDIA_CARTA:16,
  B5:19,
  CARTA:21,
  A4:23
};

function estimateCaliper(gsm){
  const value = Number(gsm || 0);
  const exact = CALIPERS.find(x => x.gsm === value);
  if (exact) return exact.microns;
  const sorted = [...CALIPERS].sort((a,b)=>a.gsm-b.gsm);
  const lower = [...sorted].reverse().find(x=>x.gsm<value);
  const upper = sorted.find(x=>x.gsm>value);
  if(lower && upper){
    const ratio = (value - lower.gsm) / (upper.gsm - lower.gsm);
    return Math.round(lower.microns + ratio * (upper.microns - lower.microns));
  }
  return Math.round(value * 1.2 + 5);
}
function getRecommendedRing(t){
  const thickness = Number(t || 0);
  const EPS = 0.0001;
  return RINGS.find(r => r.closingReserve != null && thickness <= (r.capacity - r.closingReserve) + EPS) || RINGS[RINGS.length-1];
}
function getWrapPieces(data){
  const mode = data.mode;
  const source = mode === "ring" ? (form.wrapSource || "auto") : "auto";
  const manualCoverHeight = Number(form.manualCoverHeight || data.coverHeight || 0);
  const manualCoverWidth = Number(form.manualCoverWidth || data.coverWidth || 0);

  if(source === "manual" && mode === "ring"){
    return {
      title:"Forro por tapa",
      note:"Usa la medida de cartón ingresada. Hacer 2 unidades: tapa y contratapa.",
      quantity:2,
      pieces:[{label:"Tapa", width:manualCoverWidth}],
      joints:0,
      coverHeight:manualCoverHeight,
      source:"manual"
    };
  }

  if(mode === "ring"){
    return {
      title:"Forro por tapa",
      note:"Usa la medida calculada de la tapa. Hacer 2 unidades: tapa y contratapa.",
      quantity:2,
      pieces:[{label:"Tapa", width:data.coverWidth}],
      joints:0,
      coverHeight:data.coverHeight,
      source:"auto"
    };
  }
  if(mode === "spine"){
    return {
      title:"Forro completo",
      note:"Jala las medidas calculadas: tapa + lomo + tapa.",
      quantity:1,
      pieces:[
        {label:"Tapa 1", width:data.coverWidth},
        {label:"Lomo", width:data.spineWidth},
        {label:"Tapa 2", width:data.coverWidth}
      ],
      joints:2,
      coverHeight:data.coverHeight,
      source:"auto"
    };
  }
  if(mode === "flap"){
    return {
      title:"Forro con solapa",
      note:"Jala las medidas calculadas: tapa + lomo 1 + tapa + lomo 2 + solapa.",
      quantity:1,
      pieces:[
        {label:"Tapa 1", width:data.coverWidth},
        {label:"Lomo 1", width:data.flapSpine1Width},
        {label:"Tapa 2", width:data.coverWidth},
        {label:"Lomo 2", width:data.flapSpine2Width},
        {label:"Solapa", width:data.flapWidth}
      ],
      joints:4,
      coverHeight:data.coverHeight,
      source:"auto"
    };
  }
  return {
    title:"Forro porta notas",
    note:"Jala las medidas calculadas: tapa 1 + lomo 1 + tapa 2 + lomo 2 + tapa 3.",
    quantity:1,
    pieces:[
      {label:"Tapa 1", width:data.compoundCover1Width},
      {label:"Lomo 1", width:data.spine1Width},
      {label:"Tapa 2", width:data.compoundCover2Width},
      {label:"Lomo 2", width:data.spine2Width},
      {label:"Tapa 3", width:data.compoundCover3Width}
    ],
    joints:4,
    coverHeight:data.coverHeight,
    source:"auto"
  };
}

function evaluateWrapPaper(designW, designH, paperW, paperH, overlap){
  const rawW = Number(paperW || 0);
  const rawH = Number(paperH || 0);
  const longSide = Math.max(rawW, rawH);
  const shortSide = Math.min(rawW, rawH);
  const safeOverlap = Math.max(0, Math.min(Number(overlap || 0), longSide - 1));

  // La opción natural es usar el papel horizontal: lado largo a lo ancho
  // y unir hojas por el lado corto. Solo se prefiere vertical si reduce
  // realmente la cantidad de hojas o si horizontal no admite el alto.
  const options = [
    {orientation:"horizontal", paperW:longSide, paperH:shortSide, label:`Horizontal · ${longSide.toFixed(0)} × ${shortSide.toFixed(0)} mm`, priority:0},
    {orientation:"vertical", paperW:shortSide, paperH:longSide, label:`Vertical · ${shortSide.toFixed(0)} × ${longSide.toFixed(0)} mm`, priority:1}
  ];

  const evaluated = options.map(opt => {
    if(designH > opt.paperH){
      return {...opt, fitsHeight:false, single:false, pieces:null, coveredWidth:0, remainingWidth:null};
    }
    if(designW <= opt.paperW){
      return {...opt, fitsHeight:true, single:true, pieces:1, coveredWidth:opt.paperW, remainingWidth:0};
    }
    const usableStep = Math.max(1, opt.paperW - safeOverlap);
    const pieces = Math.max(2, Math.ceil((designW - safeOverlap) / usableStep));
    const coveredWidth = pieces * opt.paperW - (pieces - 1) * safeOverlap;
    return {...opt, fitsHeight:true, single:false, pieces, coveredWidth, remainingWidth:Math.max(designW - opt.paperW, 0)};
  });

  const valid = evaluated.filter(x => x.fitsHeight && x.pieces);
  if(!valid.length){
    return {status:"height", message:"El alto del forro no entra en ninguna orientación de este papel.", pieces:null, orientation:null, paperUse:null, evaluated};
  }

  valid.sort((a,b) => (a.pieces - b.pieces) || (a.priority - b.priority));
  const best = valid[0];
  const joinText = safeOverlap > 0 ? `con traslape de ${safeOverlap.toFixed(1)} mm` : "unidas por el borde";
  return {
    status:best.single ? "single" : "multi",
    message:best.single
      ? `Entra en 1 hoja · ${best.label}.`
      : `Usa ${best.pieces} hojas en ${best.orientation} ${joinText}.`,
    pieces:best.pieces,
    orientation:best.orientation,
    paperUse:best,
    evaluated
  };
}

function computeWrap(data){
  const wrapFold = Number(form.wrapFold || 0);
  const wrapPaperWidth = Number(form.wrapPaperWidth || 0);
  const wrapPaperHeight = Number(form.wrapPaperHeight || 0);
  const wrapOverlap = Number(form.wrapOverlap || 0);
  const structure = getWrapPieces(data);
  const wrapJoint = data.mode === "ring" ? 0 : Number(form.wrapJoint || 0);
  const jointsCount = structure.joints;
  const innerWidth = structure.pieces.reduce((sum,p) => sum + Number(p.width || 0), 0) + jointsCount * wrapJoint;
  const designWidth = innerWidth + wrapFold * 2;
  const designHeight = structure.coverHeight + wrapFold * 2;
  const paper = evaluateWrapPaper(designWidth, designHeight, wrapPaperWidth, wrapPaperHeight, wrapOverlap);
  return {
    ...structure,
    fold:wrapFold,
    joint:wrapJoint,
    overlap:wrapOverlap,
    paperWidth:wrapPaperWidth,
    paperHeight:wrapPaperHeight,
    innerWidth,
    designWidth,
    designHeight,
    paper
  };
}

function estimatePunchCount2to1(heightMm, presetKey){
  if(presetKey && PUNCH_COUNTS_2_1[presetKey]) return PUNCH_COUNTS_2_1[presetKey];
  const height = Number(heightMm || 0);
  if(!height) return 0;
  if(height <= 85) return 5;
  if(height <= 115) return 7;
  if(height <= 158) return 11;
  if(height <= 186) return 13;
  if(height <= 213) return 15;
  if(height <= 223) return 16;
  if(height <= 260) return 19;
  if(height <= 286) return 21;
  return 23;
}

function compute(){
  const mode = PROJECTS[projectKey].type;
  const paperWidth = Number(form.paperWidth || 0);
  const paperHeight = Number(form.paperHeight || 0);
  const sheetCount = Number(form.sheetCount || 0);
  const gsm = Number(form.gsm || 0);
  const coverThickness = Number(form.coverThickness || 0);
  const liningExtra = Number(form.liningExtra || 0);
  const dividerCount = Number(form.dividerCount || 0);
  const dividerGsm = Number(form.dividerGsm || 0);
  const guardaGsm = Number(form.guardaGsm || 0);
  const spineSlack = Number(form.spineSlack || 0);
  const extraThickness = Number(form.extraThickness || 0);

  const pageThickness = sheetCount * (estimateCaliper(gsm) / 1000);
  const dividerThickness = dividerCount > 0 ? dividerCount * (estimateCaliper(dividerGsm) / 1000) : 0;
  const guardaThickness = mode !== "ring" && guardaGsm > 0 ? 4 * (estimateCaliper(guardaGsm) / 1000) : 0;
  const bodyThickness = pageThickness + dividerThickness + guardaThickness;
  const flexibleRing = mode === "ring" && ringSubmode === "ring" && form.ringCoverType === "flexible";
  const flexibleThickness = key => Math.max(0, Number(form[key]) || 0);
  const ringThickness = bodyThickness + (flexibleRing ? flexibleThickness("frontCoverThickness") + flexibleThickness("backCoverThickness") : coverThickness * 2 + liningExtra) + extraThickness;
  const spineBase = bodyThickness + coverThickness + liningExtra;

  const taco1Thickness = Number(form.taco1Sheets || 0) * (estimateCaliper(form.taco1Gsm || 0) / 1000);
  const taco2Thickness = Number(form.taco2Sheets || 0) * (estimateCaliper(form.taco2Gsm || 0) / 1000);
  const taco3Thickness = Number(form.taco3Sheets || 0) * (estimateCaliper(form.taco3Gsm || 0) / 1000);

  const coverWidth = mode === "ring"
    ? paperWidth + Number(form.oppositeMargin || 0)
    : mode === "compound"
    ? paperWidth
    : paperWidth + Number(form.overhangWidth || 0);

  const coverHeight = mode === "ring"
    ? paperHeight + Number(form.topMargin || 0) + Number(form.bottomMargin || 0)
    : paperHeight + Number(form.overhangHeight || 0) * 2;

  const compoundCover1Width = mode === "compound" ? paperWidth + 3 : coverWidth;
  const compoundCover2Width = mode === "compound" ? paperWidth + 1 : coverWidth;
  const compoundCover3Width = mode === "compound" ? paperWidth + 2 : coverWidth;

  const spineWidth = mode === "spine" ? spineBase + spineSlack : 0;
  const flapSpine1Width = mode === "flap" ? bodyThickness + coverThickness + liningExtra + spineSlack : 0;
  const flapSpine2Width = mode === "flap" ? bodyThickness + coverThickness * 2 + liningExtra + spineSlack : 0;
  const flapWidth = mode === "flap" ? Number(form.flapWidth || coverWidth) : 0;
  const spine1Width = mode === "compound" ? taco1Thickness + taco2Thickness + taco3Thickness + coverThickness * 2 + 2 + spineSlack : 0;
  const spine2Width = mode === "compound" ? taco2Thickness + taco3Thickness + coverThickness + 1 + spineSlack : 0;
  const punchCount = mode === "ring" ? estimatePunchCount2to1(paperHeight, selectedPreset) : 0;
  const ring = getRecommendedRing(ringThickness);

  const data = {
    mode, ringSubmode, coverWidth, coverHeight,
    compoundCover1Width, compoundCover2Width, compoundCover3Width,
    spineWidth, spineBase, ringThickness, bodyThickness, pageThickness, dividerThickness, extraThickness, ring,
    flapSpine1Width, flapSpine2Width, flapWidth, spine1Width, spine2Width, spineSlack,
    punchCount, selectedPreset
  };
  data.wrap = computeWrap(data);
  return data;
}

function getWrapInsufficientMessage(w){
  const fold = Math.max(0, Number(w.fold || 0));
  const noFoldWidth = Math.max(0, Number(w.designWidth || 0) - fold * 2);
  const noFoldHeight = Math.max(0, Number(w.designHeight || 0) - fold * 2);
  const withoutFold = evaluateWrapPaper(noFoldWidth, noFoldHeight, w.paperWidth, w.paperHeight, w.overlap);
  const reducingFoldCanHelp = fold > 0 && ["single", "multi"].includes(withoutFold.status);

  if(reducingFoldCanHelp){
    return "Usa un papel más grande o reduce el doblez perimetral.";
  }
  if(fold > 0){
    return "El diseño no entra en este papel ni eliminando el doblez. Usa un papel más grande.";
  }
  return "El diseño no entra en este papel sin doblez. Usa un papel más grande.";
}

function optimizeCut(W,H,A,B,g,rotate){
  const memo=new Map(), eps=1e-7;
  const orientations=rotate&&A!==B?[[A,B,false],[B,A,true]]:[[A,B,false]];
  function count(w,a){return Math.max(0,Math.floor((w+g+eps)/(a+g)));}
  function solve(w,h,depth=0){
    const key=w+','+h;
    if(memo.has(key))return memo.get(key);
    let best={n:0};
    for(const [a,b,t] of orientations){
      const nx=count(w,a),ny=count(h,b),n=nx*ny;
      if(n>best.n)best={n,nx,ny,a,b,t};
    }
    if(!best.n||depth>=60||memo.size>=5000||!rotate)return best;
    for(const [a,b,t] of orientations){
      const nx=count(w,a),ny=count(h,b);
      if(!nx||!ny)continue;
      for(let k=1;k<=nx;k++){
        const used=k*(a+g)-g, rest=w-used-g;
        if(rest+eps<Math.min(A,B))continue;
        const left={n:k*ny,nx:k,ny,a,b,t},right=solve(rest,h,depth+1);
        if(left.n+right.n>best.n)best={n:left.n+right.n,axis:'x',offset:used+g,left,right};
      }
      for(let k=1;k<=ny;k++){
        const used=k*(b+g)-g, rest=h-used-g;
        if(rest+eps<Math.min(A,B))continue;
        const left={n:nx*k,nx,ny:k,a,b,t},right=solve(w,rest,depth+1);
        if(left.n+right.n>best.n)best={n:left.n+right.n,axis:'y',offset:used+g,left,right};
      }
    }
    memo.set(key,best);return best;
  }
  const root=solve(W,H),groups=[];
  function flatten(n,x,y,w,h){
    if(n.axis==='x'){flatten(n.left,x,y,n.offset-g,h);flatten(n.right,x+n.offset,y,w-n.offset,h);}
    else if(n.axis==='y'){flatten(n.left,x,y,w,n.offset-g);flatten(n.right,x,y+n.offset,w,h-n.offset);}
    else if(n.n)groups.push({n,x,y,w,h,dx:0,dy:0,sx:Math.max(0,w-n.nx*n.a-(n.nx-1)*g),sy:Math.max(0,h-n.ny*n.b-(n.ny-1)*g)});
  }
  flatten(root,0,0,W,H);
  function groupPieces(q){
    const n=q.n, out=[];
    for(let j=0;j<n.ny;j++)for(let i=0;i<n.nx;i++)out.push({x:q.x+q.dx+i*(n.a+g),y:q.y+q.dy+j*(n.b+g),w:n.a,h:n.b,turned:n.t});
    return out;
  }
  // Align adjacent blocks of the same orientation without moving pieces across the original cut partitions.
  function score(p,others){
    let s=0;
    for(const a of p)for(const b of others){
      if(a.turned!==b.turned)continue;
      if(Math.abs(a.x-b.x)<eps&&(Math.abs(a.y+a.h+g-b.y)<eps||Math.abs(b.y+b.h+g-a.y)<eps))s+=1;
      if(Math.abs(a.y-b.y)<eps&&(Math.abs(a.x+a.w+g-b.x)<eps||Math.abs(b.x+b.w+g-a.x)<eps))s+=1;
    }
    return s;
  }
  if(groups.length>1&&root.n<=1000){
    for(let pass=0;pass<2;pass++)for(const q of groups){
      const others=groups.filter(v=>v!==q).flatMap(groupPieces);
      let best={dx:q.dx,dy:q.dy,s:score(groupPieces(q),others)};
      const xs=new Set([0,q.sx,q.dx]),ys=new Set([0,q.sy,q.dy]);
      for(const b of others)if(b.turned===q.n.t){
        for(let i=0;i<q.n.nx;i++){const d=b.x-q.x-i*(q.n.a+g);if(d>=0&&d<=q.sx)xs.add(d);}
        for(let j=0;j<q.n.ny;j++){const d=b.y-q.y-j*(q.n.b+g);if(d>=0&&d<=q.sy)ys.add(d);}
      }
      for(const dx of [...xs].slice(0,20))for(const dy of [...ys].slice(0,20)){
        q.dx=dx;q.dy=dy;const s=score(groupPieces(q),others);
        if(s>best.s)best={dx,dy,s};
      }
      q.dx=best.dx;q.dy=best.dy;
    }
  }
  return groups.flatMap(groupPieces);
}


function guillotinePlan(W,H,pieces,preferred,limit=Infinity,center=true,forced=null){
  const steps=[], eps=1e-7;
  function split(block,ps,root=false){
    if(!ps.length)return true;
    if(ps.length===1){const p=ps[0];if(p.x===block.x&&p.y===block.y&&p.w===block.w&&p.h===block.h)return true;}
    const options=[];
    for(const axis of ['x','y']){
      if((axis==='x'?block.h:block.w)>limit)continue;
      const start=block[axis],size=axis==='x'?'w':'h',end=start+block[size];
      const coords=new Set(ps.flatMap(p=>[p[axis],p[axis]+p[size]]));
      for(const pos of coords){
        if(pos<=start+eps||pos>=end-eps)continue;
        const left=[],right=[];let blocked=false;
        for(const p of ps){if(p[axis]+p[size]<=pos+eps)left.push(p);else if(p[axis]>=pos-eps)right.push(p);else{blocked=true;break;}}
        if(!blocked)options.push({axis,pos,left,right,productive:!!(left.length&&right.length)});
      }
    }
    if(root&&forced){options.splice(0,options.length,...options.filter(q=>q.axis===forced.axis&&Math.abs(q.pos-forced.pos)<eps));}
    const distance=q=>Math.abs(q.pos-block[q.axis]-block[q.axis==='x'?'w':'h']/2);
    options.sort((a,b)=>Number(root&&b.productive&&b.axis===preferred)-Number(root&&a.productive&&a.axis===preferred)||Number(b.productive)-Number(a.productive)||(root&&center?distance(a)-distance(b):0)||Math.abs(a.left.length-a.right.length)-Math.abs(b.left.length-b.right.length));
    for(const q of options){
      const before=steps.length,dim=q.axis==='x'?'w':'h',d=q.pos-block[q.axis],a={...block,[dim]:d,id:block.id+'A'},b={...block,[q.axis]:q.pos,[dim]:block[dim]-d,id:block.id+'B'};
      steps.push({block:{...block},axis:q.axis,pos:q.pos,d,a,b,productive:q.productive,na:q.left.length,nb:q.right.length});
      if(split(a,q.left)&&split(b,q.right))return true;
      steps.length=before;
    }
    return false;
  }
  return split({x:0,y:0,w:W,h:H,id:'P'},pieces,true)?steps:null;
}


function chooseGuillotine(W,H,A,B,m,g,rotate,axis,limit,center,baseline){
 const w=W-2*m,h=H-2*m,candidates=[{p:baseline}];
 const transpose=(p)=>p.map(q=>({x:q.y,y:q.x,w:q.h,h:q.w,turned:q.turned}));
 if(rotate)candidates.push({p:transpose(optimizeCut(h,w,B,A,g,true))});
 // Enumerate first partitions around the center and piece-edge multiples.
 for(const ax of ['x','y']){
   if((ax==='x'?H:W)>limit)continue;
   const len=ax==='x'?w:h;
   const positions=new Set([Math.floor((len-g)/2)]);
   const dims=rotate?[A,B]:[ax==='x'?A:B];
   for(const d of dims)for(let n=1;n*(d+g)-g<len&&n<=100;n++){
      const pos=n*(d+g)-g;positions.add(pos);positions.add(len-g-pos);
   }
   const sorted=[...positions].filter(v=>v>0&&v+g<len).sort((a,b)=>Math.abs(a+g/2-len/2)-Math.abs(b+g/2-len/2)).slice(0,18);
   for(const pos of sorted){
      const rem=len-pos-g;
      const left=ax==='x'?optimizeCut(pos,h,A,B,g,rotate):optimizeCut(w,pos,A,B,g,rotate);
      const right=ax==='x'?optimizeCut(rem,h,A,B,g,rotate):optimizeCut(w,rem,A,B,g,rotate);
      if(!left.length||!right.length)continue;
      const p=left.concat(right.map(q=>({...q,x:q.x+(ax==='x'?pos+g:0),y:q.y+(ax==='y'?pos+g:0)})));
      candidates.push({p,forced:{axis:ax,pos:pos+m}});
   }
 }
 let best=null;
 for(const {p,forced} of candidates){
   if(!p.length||p.length>150||best&&p.length<best.p.length)continue;
   const full=p.map(q=>({...q,x:q.x+m,y:q.y+m}));
   const steps=guillotinePlan(W,H,full,axis,limit,center,forced);
   if(!steps)continue;
   const first=steps[0],match=!axis||first?.axis===axis;
   const dist=first?Math.abs(first.d-(first.axis==='x'?W:H)/2):0;
   const rank=[p.length,Number(match),center?-dist:0,-steps.length];
   if(!best||rank.some((v,i)=>v>best.rank[i]&&rank.slice(0,i).every((x,j)=>x===best.rank[j])))best={p,steps,rank};
 }
 return best;
}



function binding(input){
 const projectKey=input.projectKey, ringSubmode=input.ringSubmode, selectedPreset=input.selectedPreset;
 if(!Object.prototype.hasOwnProperty.call(PROJECTS,projectKey)||!['covers','ring','wrap'].includes(ringSubmode))throw Error('Proyecto inválido.');
 const form={...PROJECTS[projectKey].defaults};
 for(const key of Object.keys(form)){
   if(!Object.prototype.hasOwnProperty.call(input.form||{},key))continue;
   const v=input.form[key];
   if(typeof form[key]==='number'){if(!['string','number'].includes(typeof v)||!Number.isFinite(Number(v))||Math.abs(Number(v))>10000000)throw Error('Medida inválida.');form[key]=Number(v);}
   else if(typeof v==='string'&&v.length<=80)form[key]=v;
 }
 // Lexical scope for unchanged computation functions.
 function getWrapPieces(data){
  const mode = data.mode;
  const source = mode === "ring" ? (form.wrapSource || "auto") : "auto";
  const manualCoverHeight = Number(form.manualCoverHeight || data.coverHeight || 0);
  const manualCoverWidth = Number(form.manualCoverWidth || data.coverWidth || 0);

  if(source === "manual" && mode === "ring"){
    return {
      title:"Forro por tapa",
      note:"Usa la medida de cartón ingresada. Hacer 2 unidades: tapa y contratapa.",
      quantity:2,
      pieces:[{label:"Tapa", width:manualCoverWidth}],
      joints:0,
      coverHeight:manualCoverHeight,
      source:"manual"
    };
  }

  if(mode === "ring"){
    return {
      title:"Forro por tapa",
      note:"Usa la medida calculada de la tapa. Hacer 2 unidades: tapa y contratapa.",
      quantity:2,
      pieces:[{label:"Tapa", width:data.coverWidth}],
      joints:0,
      coverHeight:data.coverHeight,
      source:"auto"
    };
  }
  if(mode === "spine"){
    return {
      title:"Forro completo",
      note:"Jala las medidas calculadas: tapa + lomo + tapa.",
      quantity:1,
      pieces:[
        {label:"Tapa 1", width:data.coverWidth},
        {label:"Lomo", width:data.spineWidth},
        {label:"Tapa 2", width:data.coverWidth}
      ],
      joints:2,
      coverHeight:data.coverHeight,
      source:"auto"
    };
  }
  if(mode === "flap"){
    return {
      title:"Forro con solapa",
      note:"Jala las medidas calculadas: tapa + lomo 1 + tapa + lomo 2 + solapa.",
      quantity:1,
      pieces:[
        {label:"Tapa 1", width:data.coverWidth},
        {label:"Lomo 1", width:data.flapSpine1Width},
        {label:"Tapa 2", width:data.coverWidth},
        {label:"Lomo 2", width:data.flapSpine2Width},
        {label:"Solapa", width:data.flapWidth}
      ],
      joints:4,
      coverHeight:data.coverHeight,
      source:"auto"
    };
  }
  return {
    title:"Forro porta notas",
    note:"Jala las medidas calculadas: tapa 1 + lomo 1 + tapa 2 + lomo 2 + tapa 3.",
    quantity:1,
    pieces:[
      {label:"Tapa 1", width:data.compoundCover1Width},
      {label:"Lomo 1", width:data.spine1Width},
      {label:"Tapa 2", width:data.compoundCover2Width},
      {label:"Lomo 2", width:data.spine2Width},
      {label:"Tapa 3", width:data.compoundCover3Width}
    ],
    joints:4,
    coverHeight:data.coverHeight,
    source:"auto"
  };
}

function evaluateWrapPaper(designW, designH, paperW, paperH, overlap){
  const rawW = Number(paperW || 0);
  const rawH = Number(paperH || 0);
  const longSide = Math.max(rawW, rawH);
  const shortSide = Math.min(rawW, rawH);
  const safeOverlap = Math.max(0, Math.min(Number(overlap || 0), longSide - 1));

  // La opción natural es usar el papel horizontal: lado largo a lo ancho
  // y unir hojas por el lado corto. Solo se prefiere vertical si reduce
  // realmente la cantidad de hojas o si horizontal no admite el alto.
  const options = [
    {orientation:"horizontal", paperW:longSide, paperH:shortSide, label:`Horizontal · ${longSide.toFixed(0)} × ${shortSide.toFixed(0)} mm`, priority:0},
    {orientation:"vertical", paperW:shortSide, paperH:longSide, label:`Vertical · ${shortSide.toFixed(0)} × ${longSide.toFixed(0)} mm`, priority:1}
  ];

  const evaluated = options.map(opt => {
    if(designH > opt.paperH){
      return {...opt, fitsHeight:false, single:false, pieces:null, coveredWidth:0, remainingWidth:null};
    }
    if(designW <= opt.paperW){
      return {...opt, fitsHeight:true, single:true, pieces:1, coveredWidth:opt.paperW, remainingWidth:0};
    }
    const usableStep = Math.max(1, opt.paperW - safeOverlap);
    const pieces = Math.max(2, Math.ceil((designW - safeOverlap) / usableStep));
    const coveredWidth = pieces * opt.paperW - (pieces - 1) * safeOverlap;
    return {...opt, fitsHeight:true, single:false, pieces, coveredWidth, remainingWidth:Math.max(designW - opt.paperW, 0)};
  });

  const valid = evaluated.filter(x => x.fitsHeight && x.pieces);
  if(!valid.length){
    return {status:"height", message:"El alto del forro no entra en ninguna orientación de este papel.", pieces:null, orientation:null, paperUse:null, evaluated};
  }

  valid.sort((a,b) => (a.pieces - b.pieces) || (a.priority - b.priority));
  const best = valid[0];
  const joinText = safeOverlap > 0 ? `con traslape de ${safeOverlap.toFixed(1)} mm` : "unidas por el borde";
  return {
    status:best.single ? "single" : "multi",
    message:best.single
      ? `Entra en 1 hoja · ${best.label}.`
      : `Usa ${best.pieces} hojas en ${best.orientation} ${joinText}.`,
    pieces:best.pieces,
    orientation:best.orientation,
    paperUse:best,
    evaluated
  };
}

function computeWrap(data){
  const wrapFold = Number(form.wrapFold || 0);
  const wrapPaperWidth = Number(form.wrapPaperWidth || 0);
  const wrapPaperHeight = Number(form.wrapPaperHeight || 0);
  const wrapOverlap = Number(form.wrapOverlap || 0);
  const structure = getWrapPieces(data);
  const wrapJoint = data.mode === "ring" ? 0 : Number(form.wrapJoint || 0);
  const jointsCount = structure.joints;
  const innerWidth = structure.pieces.reduce((sum,p) => sum + Number(p.width || 0), 0) + jointsCount * wrapJoint;
  const designWidth = innerWidth + wrapFold * 2;
  const designHeight = structure.coverHeight + wrapFold * 2;
  const paper = evaluateWrapPaper(designWidth, designHeight, wrapPaperWidth, wrapPaperHeight, wrapOverlap);
  return {
    ...structure,
    fold:wrapFold,
    joint:wrapJoint,
    overlap:wrapOverlap,
    paperWidth:wrapPaperWidth,
    paperHeight:wrapPaperHeight,
    innerWidth,
    designWidth,
    designHeight,
    paper
  };
}

function estimatePunchCount2to1(heightMm, presetKey){
  if(presetKey && PUNCH_COUNTS_2_1[presetKey]) return PUNCH_COUNTS_2_1[presetKey];
  const height = Number(heightMm || 0);
  if(!height) return 0;
  if(height <= 85) return 5;
  if(height <= 115) return 7;
  if(height <= 158) return 11;
  if(height <= 186) return 13;
  if(height <= 213) return 15;
  if(height <= 223) return 16;
  if(height <= 260) return 19;
  if(height <= 286) return 21;
  return 23;
}


 function compute(){
  const mode = PROJECTS[projectKey].type;
  const paperWidth = Number(form.paperWidth || 0);
  const paperHeight = Number(form.paperHeight || 0);
  const sheetCount = Number(form.sheetCount || 0);
  const gsm = Number(form.gsm || 0);
  const coverThickness = Number(form.coverThickness || 0);
  const liningExtra = Number(form.liningExtra || 0);
  const dividerCount = Number(form.dividerCount || 0);
  const dividerGsm = Number(form.dividerGsm || 0);
  const guardaGsm = Number(form.guardaGsm || 0);
  const spineSlack = Number(form.spineSlack || 0);
  const extraThickness = Number(form.extraThickness || 0);

  const pageThickness = sheetCount * (estimateCaliper(gsm) / 1000);
  const dividerThickness = dividerCount > 0 ? dividerCount * (estimateCaliper(dividerGsm) / 1000) : 0;
  const guardaThickness = mode !== "ring" && guardaGsm > 0 ? 4 * (estimateCaliper(guardaGsm) / 1000) : 0;
  const bodyThickness = pageThickness + dividerThickness + guardaThickness;
  const flexibleRing = mode === "ring" && ringSubmode === "ring" && form.ringCoverType === "flexible";
  const flexibleThickness = key => Math.max(0, Number(form[key]) || 0);
  const ringThickness = bodyThickness + (flexibleRing ? flexibleThickness("frontCoverThickness") + flexibleThickness("backCoverThickness") : coverThickness * 2 + liningExtra) + extraThickness;
  const spineBase = bodyThickness + coverThickness + liningExtra;

  const taco1Thickness = Number(form.taco1Sheets || 0) * (estimateCaliper(form.taco1Gsm || 0) / 1000);
  const taco2Thickness = Number(form.taco2Sheets || 0) * (estimateCaliper(form.taco2Gsm || 0) / 1000);
  const taco3Thickness = Number(form.taco3Sheets || 0) * (estimateCaliper(form.taco3Gsm || 0) / 1000);

  const coverWidth = mode === "ring"
    ? paperWidth + Number(form.oppositeMargin || 0)
    : mode === "compound"
    ? paperWidth
    : paperWidth + Number(form.overhangWidth || 0);

  const coverHeight = mode === "ring"
    ? paperHeight + Number(form.topMargin || 0) + Number(form.bottomMargin || 0)
    : paperHeight + Number(form.overhangHeight || 0) * 2;

  const compoundCover1Width = mode === "compound" ? paperWidth + 3 : coverWidth;
  const compoundCover2Width = mode === "compound" ? paperWidth + 1 : coverWidth;
  const compoundCover3Width = mode === "compound" ? paperWidth + 2 : coverWidth;

  const spineWidth = mode === "spine" ? spineBase + spineSlack : 0;
  const flapSpine1Width = mode === "flap" ? bodyThickness + coverThickness + liningExtra + spineSlack : 0;
  const flapSpine2Width = mode === "flap" ? bodyThickness + coverThickness * 2 + liningExtra + spineSlack : 0;
  const flapWidth = mode === "flap" ? Number(form.flapWidth || coverWidth) : 0;
  const spine1Width = mode === "compound" ? taco1Thickness + taco2Thickness + taco3Thickness + coverThickness * 2 + 2 + spineSlack : 0;
  const spine2Width = mode === "compound" ? taco2Thickness + taco3Thickness + coverThickness + 1 + spineSlack : 0;
  const punchCount = mode === "ring" ? estimatePunchCount2to1(paperHeight, selectedPreset) : 0;
  const ring = getRecommendedRing(ringThickness);

  const data = {
    mode, ringSubmode, coverWidth, coverHeight,
    compoundCover1Width, compoundCover2Width, compoundCover3Width,
    spineWidth, spineBase, ringThickness, bodyThickness, pageThickness, dividerThickness, extraThickness, ring,
    flapSpine1Width, flapSpine2Width, flapWidth, spine1Width, spine2Width, spineSlack,
    punchCount, selectedPreset
  };
  data.wrap = computeWrap(data);
  return data;
}


 const result=compute();result.wrap.insufficientMessage=getWrapInsufficientMessage(result.wrap);return result;
}
function cutting(input){
 const {W,H,A,B,m,g,rotate,guillotine,axis,limit,center}=input;
 if(![W,H,A,B,m,g].every(v=>Number.isSafeInteger(v)&&v>=0&&v<=10000000)||Math.min(W,H,A,B)<=0||W<=2*m||H<=2*m)throw Error('Revisa las medidas y los márgenes.');
 if(typeof rotate!=='boolean'||typeof guillotine!=='boolean'||typeof center!=='boolean'||![null,'x','y'].includes(axis))throw Error('Opciones inválidas.');
 if(guillotine&&(!Number.isSafeInteger(limit)||limit<=0||limit>10000000))throw Error('Capacidad inválida.');
 const w=W-2*m,h=H-2*m;
 if(w*h/(A*B)>1000||Math.max(w,h)/Math.min(A,B)>100)throw Error('El plano admite hasta 1000 piezas y 100 piezas por lado.');
 let p=optimizeCut(w,h,A,B,g,rotate),baseline=p.length,plan=null;
 if(guillotine&&p.length&&p.length<=150){const best=chooseGuillotine(W,H,A,B,m,g,rotate,axis,limit,center,p);if(best){p=best.p;plan=best.steps;}}
 return {p,baseline,plan};
}
module.exports={binding,cutting};
