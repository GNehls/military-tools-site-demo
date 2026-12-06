(() => {
  'use strict';
  const {organizations, tools, questions}=window.DEMO;
  const root=document.body.dataset.root, route=document.body.dataset.route;
  const parts=route.split('/').filter(Boolean), org=organizations.find(o=>o.id===parts[0]);
  const page=route==='home'?'home':!org?'error':parts.length===1?'organization':parts[1]==='tools'?'tool':parts[1]==='study'?(parts.length===2?'study':'test'):'error';
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  // Relative links work under username.github.io/repository/ and custom domains.
  // Explicit index.html links also work when opening the extracted files offline.
  const url=r=>root+r+'/'+(location.protocol==='file:'?'index.html':'');
  const link=(r,body,cls='')=>`<a class="${cls}" href="${esc(url(r))}">${body}</a>`;
  const icon=(name)=>{
    const paths={building:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h1m4 0h1M9 11h1m4 0h1M9 15h1m4 0h1M10 21v-3h4v3"/>',cap:'<path d="m2 10 10-5 10 5-10 5-10-5Zm4 2v5c4 3 8 3 12 0v-5m4-2v7"/>',book:'<path d="M3 4h6a3 3 0 0 1 3 3v14a4 4 0 0 0-4-3H3zm18 0h-6a3 3 0 0 0-3 3v14a4 4 0 0 1 4-3h5z"/>',arrow:'<path d="m9 5 7 7-7 7"/>',sliders:'<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2" fill="white"/><circle cx="15" cy="12" r="2" fill="white"/><circle cx="10" cy="18" r="2" fill="white"/>'};
    return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${paths[name]||paths.book}</svg>`;
  };
  const logo=`<svg aria-hidden="true" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="10" fill="#7ca8cf"/><ellipse cx="24" cy="24" rx="22" ry="11" transform="rotate(-40 24 24)" stroke="#e1ebf6" stroke-width="1.6"/><circle cx="39" cy="10" r="2.7" fill="white"/></svg><span><span class="brand">SPACE EDUCATION</span><span class="subbrand">VISUALIZATION PLATFORM</span></span>`;
  const action=t=>`<span class="card-action">${esc(t)}${icon('arrow')}</span>`;
  const artwork=(kind)=>{
    const grid=Array.from({length:9},(_,i)=>`<path d="M${i*40} 0V160"/>`).join('')+Array.from({length:5},(_,i)=>`<path d="M0 ${i*40}H320"/>`).join('');
    const earth='<circle cx="160" cy="80" r="24" fill="#326ca3"/><path d="m145 67 10-5 9 7-5 10-11 1-5-7m23 12 11-7 5 13-9 9-6-7" fill="#8ea9a0" opacity=".78"/>';
    const orbit='<ellipse cx="172" cy="80" rx="105" ry="38" transform="rotate(-22 172 80)" stroke="#8fc4fa" stroke-width="2" fill="none"/><ellipse cx="160" cy="80" rx="105" ry="25" transform="rotate(17 160 80)" stroke="#647f9b" stroke-dasharray="5 5" fill="none"/>';
    let art='';
    if(kind==='frames')art=orbit+earth+'<path d="M160 80V11M160 80l116 36M160 80L65 126" stroke="#d0e0f0" stroke-width="1.6"/><g fill="#d0e0f0" font-size="12"><text x="166" y="14">Z</text><text x="280" y="120">X</text><text x="52" y="135">Y</text></g>';
    else if(kind==='tracks')art='<rect x="28" y="18" width="264" height="124" rx="3" fill="#203b53" stroke="#4b647c"/><path d="M28 80Q94 -24 160 80T292 80" stroke="#91c8ff" stroke-width="2.3" fill="none"/><path d="M28 104Q94 0 160 104T292 104" stroke="#b9cce0" stroke-dasharray="5 5" fill="none"/><path d="M28 80H292M94 18V142M160 18V142M226 18V142" stroke="#72879c" opacity=".5"/>';
    else if(kind==='transfer')art='<circle cx="160" cy="80" r="47" stroke="#8fc4fa" fill="none"/><circle cx="160" cy="80" r="66" stroke="#92a9c0" fill="none"/><ellipse cx="169.5" cy="80" rx="56.5" ry="55.7" stroke="#edc17d" stroke-width="2" stroke-dasharray="5 4" fill="none"/>'+earth+'<circle cx="113" cy="80" r="3" fill="#edc17d"/><circle cx="226" cy="80" r="3" fill="#edc17d"/>';
    else if(kind==='relative')art='<path d="M25 80H295M160 16V144" stroke="#6e879f"/><ellipse cx="160" cy="80" rx="90" ry="37" transform="rotate(-16 160 80)" fill="none" stroke="#8fc4fa" stroke-width="2"/><circle cx="160" cy="80" r="5" fill="#dbe6f2"/><circle cx="244" cy="53" r="4" fill="#edc17d"/><g fill="#b9cce0" font-size="10"><text x="169" y="20">R</text><text x="284" y="73">I</text></g>';
    else art=orbit+earth+'<path d="M160 80L258 44" stroke="#c6daed" stroke-dasharray="4 4"/><circle cx="258" cy="44" r="4" fill="white"/>';
    return `<div class="art"><svg aria-hidden="true" viewBox="0 0 320 160" preserveAspectRatio="xMidYMid meet"><g stroke="#294158" stroke-width=".6" opacity=".65">${grid}</g>${art}</svg></div>`;
  };
  const hero=(eyebrow,title,desc)=>`<div class="hero"><div class="eyebrow">${esc(eyebrow)}</div><h1>${esc(title)}</h1><p class="lead">${esc(desc)}</p></div>`;
  const crumb=(r,t)=>link(r,'← '+esc(t),'crumb');
  const toolCard=id=>{const t=tools[id];return link(`${org.id}/tools/${id}`,`${artwork(t.art)}<div class="tool-body"><h3>${esc(t.name)}</h3><p class="small">${esc(t.description)}</p>${action('Open visualization')}</div>`,'card clickable');};
  const orgCard=o=>link(o.id,`<div class="orgicon">${icon(o.id==='usafa'?'cap':'building')}</div><h3>${esc(o.name)}</h3><p class="small">${esc(o.description)}</p>${action('Open educational page')}`,'card clickable org-card');
  let title='Space Education',content='';
  if(page==='home'){
    content=hero('Educational platform','Educational visualization platform','Select your organization to access tailored educational tools and study resources.')+`<div class="grid">${organizations.map(orgCard).join('')}</div><div class="notice">Founder demonstration · Example organizations and content only. No official affiliation or institutional approval is implied.</div>`;
  }else if(page==='organization'){
    title=org.name+' — Visualization Tools';
    content=hero(org.type,title,'Explore the visualization modules available for this organization.')+`<div class="grid tools-grid">${org.tools.map(toolCard).join('')}</div><div class="card study-link"><div><h3>Study Resources</h3><p class="small">Practice questions, worked solutions and reference materials.</p></div>${link(org.id+'/study','Open study page →','button')}</div>`;
  }else if(page==='tool'&&org.tools.includes(parts[2])&&tools[parts[2]]){
    const t=tools[parts[2]];title=t.name;
    content=`<div class="hero">${crumb(org.id,'All visualization tools')}<div class="eyebrow">${esc(org.name)} · Visualization module</div><h1>${esc(t.name)}</h1><p class="lead">${esc(t.description)}</p></div><div class="preview">${artwork(t.art)}<div class="preview-note">Illustrative graphic — not a validated simulation</div></div><div class="grid section"><div class="card panel"><h3>Simulation controls</h3><p class="small">Placeholder for the actual module’s controls and parameter inputs.</p></div><div class="card panel"><h3>Instructional content</h3><p class="small">Placeholder for learning objectives, explanations, equations and assumptions.</p></div></div><div class="section">${link(org.id+'/study','Explore study resources →','button')}</div>`;
  }else if(page==='study'){
    title=org.name+' — Study Resources';
    content=hero(org.name,title,'Select an examination or instructional block.')+`<div class="list">${org.tests.map(t=>link(`${org.id}/study/${t.id}`,`<div class="orgicon">${icon('book')}</div><div class="grow"><h3>${esc(t.name)} Preparation</h3><p class="small">Practice questions, worked solutions and reference materials</p></div><span class="arrow">›</span>`,'card clickable test-card')).join('')}</div>`;
  }else if(page==='test'&&org.tests.some(t=>t.id===parts[2])){
    const t=org.tests.find(t=>t.id===parts[2]);title=t.name+' Preparation';
    content=`<div class="hero">${crumb(org.id+'/study','All study resources')}<div class="eyebrow">${esc(org.name)} · Study resources</div><h1>${esc(title)}</h1><p class="lead">Example practice materials for demonstrating the study page experience.</p></div><div class="notice">These original, generic example questions are repeated across study pages for the demo. They are not institutional exam questions.</div><section class="card panel"><h2>Practice questions</h2>${questions.map((q,i)=>`<div class="question"><div class="q-type">Question ${i+1} · ${esc(q.type)}</div><p>${esc(q.question)}</p><details><summary>Show solution</summary><p>${esc(q.answer)}</p></details></div>`).join('')}</section><div class="grid section"><section class="card panel"><h3>Reference materials</h3><p class="small">Placeholder for approved equation sheets and instructional guides.</p></section><section class="card panel related"><h3>Related visualization tools</h3>${org.tools.slice(0,3).map(id=>link(`${org.id}/tools/${id}`,esc(tools[id].name)+' →')).join('')}</section></div>`;
  }else{title='Page not found';content='<div class="error"><h1>Page not found</h1>'+link('home','Return home','button')+'</div>';}
  document.title=title+' | Space Education';
  const nav=org?`<nav class="nav" aria-label="Organization navigation"><span class="org">${esc(org.name)}</span><a href="${url(org.id)}" class="${['organization','tool'].includes(page)?'active':''}">Tools</a><a href="${url(org.id+'/study')}" class="${['study','test'].includes(page)?'active':''}">Study</a></nav>`:'';
  document.body.innerHTML=`<a class="skip" href="#main">Skip to content</a><header><div class="wrap"><div class="top">${link('home',logo,'logo')}<span class="demo-tag">CONCEPT DEMO</span></div>${nav}</div></header><main class="wrap" id="main">${content}</main><footer><div class="wrap foot-flex"><span>Independent concept demonstration · Not an official military website</span>${link('home','Platform home')}</div></footer>`;
})();
