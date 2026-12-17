// The official drawing is a reference to one specific geometry snapshot. Once
// edited, render the editable model instead of showing an unchanged source image.
const sorted=rows=>[...(rows??[])].sort((a,b)=>a.id.localeCompare(b.id));
const num=n=>Number.isFinite(n)?Math.round(n*1000)/1000:n;
const point=p=>p?.map(num);
export function geometrySignature(design){
 return JSON.stringify({height:num(design.height),envelope:design.envelope?.map(point),
  walls:sorted(design.walls).map(w=>[w.id,point(w.a),point(w.b),num(w.thick),num(w.top),(w.openings??[]).map(o=>[o.id,o.type,num(o.from),num(o.to),num(o.sill),num(o.head),o.hinge,o.side])]),
  rooms:sorted(design.rooms).map(r=>[r.id,r.name,r.polygon?.map(point)]),
  items:sorted(design.items).map(i=>[i.id,i.name,...['x','y','w','d','h','rot','z'].map(k=>num(i[k]??0))])});
}
export function hasExactSource(design){return !!design.exactGeometry?.modelSignature&&design.exactGeometry.modelSignature===geometrySignature(design);}
export function sourceImagePlacement(design,dimensions=false){
 const g=design.exactGeometry,crop=dimensions?g.dimensionCropPdf:g.defaultCropPdf,a=g.affineReference;
 return {crop,x:(crop[0]-a.originPdfPt[0])*a.sxMmPerPt,y:(crop[1]-a.originPdfPt[1])*a.syMmPerPt,w:crop[2]*a.sxMmPerPt,h:crop[3]*a.syMmPerPt};
}
