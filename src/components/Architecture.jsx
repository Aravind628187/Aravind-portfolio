import { useState } from 'react';
export default function Architecture({project}) {
  const [selected,setSelected]=useState(0);
  const count=project.nodes.length;
  const positions=project.nodes.map((_,i)=> count===5 ? [[85,70],[270,70],[465,25],[465,115],[270,165]][i] : [65+i*145,80]);
  return <div className="architecture">
    <div className="architecture-diagram" aria-hidden="true"><svg viewBox="0 0 560 210" role="presentation">
      {project.edges.map(([a,b])=><path key={`${a}-${b}`} d={`M ${positions[a][0]} ${positions[a][1]} L ${positions[b][0]} ${positions[b][1]}`} className={selected===a||selected===b?'lit':''}/>)}
      {positions.map(([x,y],i)=><g key={i} className={i===selected?'selected':''}><rect x={x-48} y={y-18} width="96" height="36" rx="3"/><text x={x} y={y+4} textAnchor="middle">{i+1} / {project.nodes[i][0].split(' ').slice(0,2).join(' ')}</text></g>)}
    </svg></div>
    <div className="architecture-controls" aria-label={`${project.name} architecture components`}>{project.nodes.map(([name],i)=><button key={name} aria-pressed={i===selected} onClick={()=>setSelected(i)}><span className="mono">0{i+1}</span>{name}</button>)}</div>
    <div className="architecture-explanation" aria-live="polite"><span className="eyebrow">COMPONENT 0{selected+1}</span><h4>{project.nodes[selected][0]}</h4><p>{project.nodes[selected][1]}</p></div>
  </div>;
}
