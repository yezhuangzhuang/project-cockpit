(function(){
  var d=window.DASHBOARD_DATA;
  if(!d){document.body.innerHTML='<p style="padding:24px">data.js 没有加载</p>';return;}
  var $=function(id){return document.getElementById(id);};
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  var p=d.project||{}, f=d.focus||{}, reqs=d.requirements||[];
  document.title=(p.name||'需求驾驶舱')+' · 需求驾驶舱';
  $('project-name').textContent=p.name||'需求驾驶舱';
  $('project-subtitle').textContent=p.subtitle||'Requirement-first project cockpit';
  $('logo').textContent=p.logo||'PC';
  if(p.status_url){$('status-link').href=p.status_url;$('status-link').hidden=false;}
  $('health').textContent=(f.status||'—')+' · 服务需求 '+String(f.rid||'').replace('R','');
  $('focus-eyebrow').textContent='当前服务 · 需求 '+String(f.rid||'').replace('R','')+' · '+(f.milestone||'');
  $('focus-title').textContent=f.requirement||'项目焦点';
  $('focus-chain').textContent='需求 '+String(f.rid||'').replace('R','')+' → '+(f.milestone||'')+' → '+(f.week||'')+' → '+(f.task||'');
  $('focus-reason').textContent=f.reason?('卡在：'+f.reason):'';
  $('focus-next').textContent=f.next||'';
  $('ring-value').textContent=(f.progress||0)+'%';
  $('ring-label').textContent='需求 '+String(f.rid||'').replace('R','');
  $('ring').style.setProperty('--p',f.progress||0);
  $('req-grid').innerHTML=reqs.map(function(r){
    var cls=(r.id===f.rid?' focusreq':'');
    return '<div class="req '+cls+'"><div class="rid">'+esc(r.id)+' · '+esc(r.milestone||'')+'</div><h3>'+esc(r.name)+'</h3><span class="status '+esc(r.tone||'')+'">'+esc(r.status)+'</span><div class="bar"><i style="width:'+(r.progress||0)+'%"></i></div><p>'+esc(r.now||'')+'</p><div class="next"><b>缺口：</b>'+esc(r.gap||'')+'</div></div>';
  }).join('');
  $('focus-detail').innerHTML='<div class="chain-big">'+
    '<div class="chain-row"><span>需求</span><b>'+esc(f.rid||'')+' · '+esc(f.requirement||'')+'</b></div>'+
    '<div class="chain-row"><span>里程碑</span><b>'+esc(f.milestone||'')+'</b></div>'+
    '<div class="chain-row"><span>本周</span><b>'+esc(f.week||'')+'</b></div>'+
    '<div class="chain-row"><span>任务</span><b>'+esc(f.task||'')+' · '+esc(f.task_title||'')+'</b></div>'+
    '<div class="chain-row"><span>状态</span><b style="color:#b91c1c">'+esc(f.status||'')+'</b></div>'+
    '</div>';
  var timeline=d.timeline||[];
  var weeks=[]; timeline.forEach(function(x){if(weeks.indexOf(x.week)<0)weeks.push(x.week);});
  var byReq={}; timeline.forEach(function(x){(byReq[x.rid]=byReq[x.rid]||[]).push(x);});
  var html='<div class="tl-row"><div class="tl-label">需求 / 周</div>';
  weeks.forEach(function(w){html+='<div class="tl-cell">'+esc(w)+'</div>';});
  html+='</div>';
  reqs.forEach(function(r){
    html+='<div class="tl-row"><div class="tl-label">'+esc(r.id)+' '+esc(r.name)+'<small>'+esc(r.milestone||'')+'</small></div>';
    weeks.forEach(function(w){
      var hit=(byReq[r.id]||[]).filter(function(x){return x.week===w;})[0];
      if(!hit){html+='<div class="tl-cell"></div>';}
      else{var cls=hit.status==='Done'?'done':(hit.status==='Blocked'?'blocked':(hit.status==='Next'?'next':'backlog'));html+='<div class="tl-cell '+cls+'">'+esc(hit.label)+'</div>';}
    });
    html+='</div>';
  });
  $('timeline-body').innerHTML=html;
  var st=d.stats||{};
  $('stats').innerHTML=[
    ['完成',(st.done||0)+' / '+(st.total||0),'工作项'],
    ['证据覆盖',(st.evidence||0)+'%','Done 必须有证据'],
    ['WIP',st.wip==null?'—':st.wip,'上限 2'],
    ['阻塞',st.blocked==null?'—':st.blocked,'需升级'],
    ['名次覆盖',(st.rank_known==null?'—':st.rank_known+'/'+(st.rank_total||'?')) ,'最终名次']
  ].map(function(a){return '<div class="stat"><span>'+esc(a[0])+'</span><b>'+esc(a[1])+'</b><small>'+esc(a[2])+'</small></div>';}).join('');
  var staticRows=d.static||[], matches=d.matches||[];
  if(staticRows.length||matches.length){
    $('data-summary').innerHTML=staticRows.map(function(s){return '<div class="ds"><b>'+esc(s.value)+'</b><span>'+esc(s.label)+'</span></div>';}).join('');
    $('matches').innerHTML=matches.map(function(m){return '<div class="match"><div class="top"><span class="rank">#'+esc(m.rank)+'</span><span class="when">'+esc(m.when||'')+'</span></div><div class="row"><span>回合</span><b>'+esc(m.turns||'')+'</b></div><div class="row"><span>关键行数</span><b>'+esc(m.unit_items||'')+'</b></div><div class="row"><span>覆盖率</span><b>'+Math.round((m.line_coverage||0)*100)+'%</b></div></div>';}).join('');
  }else{ var dp=$('data-panel'); if(dp){dp.style.display='none';} var dl=$('data-link'); if(dl){dl.style.display='none';} }
  $('risks').innerHTML=(d.risks||[]).map(function(r){return '<div class="risk"><span class="tag">'+esc(r.level||'')+'</span><p><b>'+esc(r.id||'')+'</b> '+esc(r.title||'')+'</p></div>';}).join('')||'<p class="muted">暂无</p>';
  $('decisions').innerHTML=(d.decisions||[]).map(function(x){return '<div class="decision"><p><b>'+esc(x.id||'')+'</b> '+esc(x.title||'')+'</p></div>';}).join('')||'<p class="muted">暂无</p>';
  $('source-note').textContent='源：data.js'+(p.updated?' · '+p.updated:'');
  $('repo-note').textContent=p.repo||'';
})();
