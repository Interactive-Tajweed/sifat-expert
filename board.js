(() => {
  const en = document.documentElement.lang === 'en';
  const tr = (bn, english) => en ? english : bn;
  const number = value => value.toLocaleString(en ? 'en' : 'bn-BD');
  const style = document.createElement('style');
  style.textContent = `
    .sifatBoard {box-sizing:border-box;width:min(94vw,32rem);max-height:88dvh;margin:auto;padding:0;border:1px solid #c7ae6e;border-radius:1.25rem;background:#faf8ee;color:#153c30;box-shadow:0 16px 70px #03251c80;font-family:inherit;text-align:start}
    .sifatBoard::backdrop {background:#031c16b0}
    .sifatBoard .boardHead {display:flex;gap:.7rem;align-items:center;padding:1.05rem;background:#104332;color:#ffe5a8}
    .sifatBoard h2 {flex:1;margin:0;font:700 clamp(1.15rem,4vw,1.55rem)/1.5 inherit;font-family:inherit;font-size:clamp(1.15rem,4vw,1.55rem)}
    .sifatBoard .boardBody {padding:1rem}
    .sifatBoard button,.sifatBoard input {font:inherit;border:1px solid #87a698;border-radius:.65rem;min-height:2.75rem;padding:.45rem .8rem}
    .sifatBoard button {color:#154935;background:#fffdf5;cursor:pointer}
    .sifatBoard .primary {background:#14523d;color:#fff;border-color:#14523d}
    .sifatBoard .x {font-size:1.65rem;line-height:1;color:white;background:transparent;border:0}
    .sifatBoard button:focus-visible,.sifatBoard input:focus-visible {outline:3px solid #dbac39;outline-offset:2px}
    .sifatBoard .actions {display:flex;gap:.45rem;flex-wrap:wrap;margin:.75rem 0}
    .sifatBoard form,.sifatBoard .preview {padding:.8rem .9rem;background:#f1ead5;border-radius:.75rem;margin-bottom:1rem}
    .sifatBoard label {display:block;font-weight:650;margin-bottom:.55rem}
    .sifatBoard input {width:100%;background:#fff;color:#162f25}
    .sifatBoard table {width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}
    .sifatBoard th,.sifatBoard td {padding:.65rem .4rem;border-bottom:1px solid #d4dfd3;text-align:left;overflow-wrap:anywhere}
    .sifatBoard th {font-size:.87rem;color:#4c6758}
    .sifatBoard th:last-child,.sifatBoard td:last-child {text-align:right}
    .sifatBoard tr.mine {background:#d8edce;font-weight:650}
    .sifatBoard .notice {margin:.6rem 0;line-height:1.5}
    .sifatBoard .reviewItem {padding:.65rem 0;border-bottom:1px solid #ced9c9}
    .sifatBoard .reviewItem b {overflow-wrap:anywhere}
    .sifatBoard .reviewItem .actions {margin:.35rem 0 0}
  `;
  document.head.append(style);
  const make = (tag,text='',cls='') => {
    const node=document.createElement(tag);
    node.textContent=text;
    if(cls) node.className=cls;
    return node;
  };
  const dialog=make('dialog','','sifatBoard');
  dialog.setAttribute('aria-labelledby','sifatBoardTitle');
  const header=make('div','','boardHead');
  const title=make('h2',tr('🏆 সিফাত এক্সপার্ট লিডারবোর্ড','🏆 Sifat Expert Leaderboard'));
  title.id='sifatBoardTitle';
  function button(label,action,cls=''){
    const node=make('button',label,cls);
    node.type='button';
    node.addEventListener('click',action);
    return node;
  }
  const close=button('×',()=>dialog.close(),'x');
  close.setAttribute('aria-label',tr('বন্ধ করুন','Close'));
  header.append(title,close);
  const body=make('section','','boardBody');
  const entry=make('div'), list=make('div'), tools=make('div','','actions'), review=make('div');
  body.append(entry,list,tools,review);dialog.append(header,body);
  document.body.append(dialog);
  let generation=0;
  function notice(text) {
    const p=make('p',text,'notice');p.setAttribute('role','status');return p;
  }
  const onPages=location.hostname==='interactive-tajweed.github.io';
  const boardOrigin=onPages?'https://sifat-expert-review.leafypatch1.chatgpt.site':'';
  let device;
  if(onPages){
    try{device=localStorage.getItem('sifat-board-device')}catch{}
    if(!device){device=crypto.randomUUID();try{localStorage.setItem('sifat-board-device',device)}catch{}}
  }
  const joinedKey='sifat-board-joined:'+ (device || 'browser');
  let joined=false;
  window.hasJoinedSifatBoard=()=>{
    if(joined)return true;
    try{return localStorage.getItem(joinedKey)==='1'}catch{return false}
  };
  function rememberRegistration(){
    joined=true;
    try{localStorage.setItem(joinedKey,'1')}catch{}
  }
  async function api(path,data){
    const headers={};
    if(onPages)headers['X-Sifat-Device']=device;
    if(data)headers['Content-Type']='application/json';
    const response=await fetch(boardOrigin+'/api/'+path,{method:data?'POST':'GET',headers,
      credentials:onPages?'omit':'same-origin',cache:'no-store',body:data?JSON.stringify(data):undefined});
    if(!response.ok){const error=new Error();error.status=response.status;throw error}
    return response.json();
  }
  const offline=tr('এখন সংযোগ পাওয়া যাচ্ছে না। আবার চেষ্টা করুন।','Connection unavailable. Please try again.');
  function showEntry(score,initialName=''){
    const form=make('form'),label=make('label',tr('লিডারবোর্ডে যুক্ত হতে নাম লিখুন','Enter a name to join the leaderboard'));
    const input=make('input');input.required=true;input.maxLength=32;input.value=initialName;
    input.id='sifatPlayerName';input.placeholder=tr('নাম বা ডাকনাম','Name or nickname');input.autocomplete='nickname';label.htmlFor=input.id;
    const actions=make('div','','actions');
    const preview=make('button',tr('প্রিভিউ দেখুন','Preview'),'primary');preview.type='submit';actions.append(preview);
    form.append(label,input,actions);
    form.onsubmit=e=>{
      e.preventDefault();const name=input.value.trim();
      if(!name){input.value='';input.reportValidity();return}
      const box=make('div','','preview');
      box.append(make('b',name+' · '+tr('স্কোর ','Score ')+number(score)));
      const controls=make('div','','actions');
      const edit=button(tr('নাম বদলান','Edit name'),()=>{showEntry(score,name);entry.querySelector('input').focus()});
      const submit=button(tr('জমা দিন','Submit'),async()=>{
        submit.disabled=edit.disabled=true;
        try{
          const result=await api('submit',{name,score});
          rememberRegistration();
          window.dispatchEvent(new Event('sifat-name-submitted'));
          if(!dialog.open || !box.isConnected) return;
          entry.replaceChildren(notice(result.status==='approved'?tr('আপনার স্কোর গৃহীত হয়েছে।','Your score has been accepted.'):tr('নাম ও স্কোর জমা হয়েছে। অনুমোদনের পর বোর্ডে দেখা যাবে।','Name and score submitted. They will appear after approval.')));
          await loadBoard(generation);
        }catch(error){
          if(!box.isConnected)return;
          const message=error.status===400?tr('নাম ও স্কোর যাচাই করুন।','Check the name and score.'):error.status===429?tr('আগের জমাগুলো রিভিউ হওয়া পর্যন্ত অপেক্ষা করুন।','Please wait until your earlier scores are reviewed.'):offline;
          box.querySelector('.notice')?.remove();box.append(notice(message));submit.disabled=edit.disabled=false;
        }
      },'primary');
      controls.append(edit,submit);box.append(controls);entry.replaceChildren(box);submit.focus();
    };
    entry.replaceChildren(form);
  }
  function showRows(rows){
    const table=make('table'),head=table.createTHead().insertRow();
    for(const text of [tr('অবস্থান','Rank'),tr('খেলোয়াড়','Player'),tr('স্কোর','Score')]){
      const col=make('th',text);col.scope='col';head.append(col);
    }
    const records=table.createTBody();
    for(const item of rows){
      const row=records.insertRow();
      if(item.mine)row.className='mine';
      const medal=['🥇 ','🥈 ','🥉 '][item.rank-1]||'';
      for(const text of [medal+number(item.rank),item.name,number(item.score)])row.append(make('td',text));
    }
    list.replaceChildren(table);
    if(!rows.length)list.append(notice(tr('অনুমোদিত স্কোর এখানে দেখা যাবে।','Approved scores will appear here.')));
  }
  async function loadBoard(version){
    try{
      const data=await api('board');if(version!==generation || !dialog.open)return;
      showRows(data.rows);tools.replaceChildren();
      if(data.enroll) tools.append(button(tr('অ্যাডমিন হিসেবে যুক্ত হোন','Set up admin access'),async(event)=>{
        const control=event.currentTarget;control.disabled=true;
        try{await api('enroll',{});await loadBoard(version);}
        catch{review.replaceChildren(notice(offline));control.disabled=false}
      }));
      if(data.admin)tools.append(button(tr('নাম রিভিউ','Review names'),()=>openReview('approved')));
    }catch{
      if(version===generation && dialog.open) list.replaceChildren(notice(offline),button(tr('আবার চেষ্টা করুন','Try again'),()=>loadBoard(version)));
    }
  }
  let reviewVersion=0;
  async function openReview(status){
    const requestId=++reviewVersion;
    const tabs=make('div','','actions');
    for(const [key,label] of [['pending',tr('অপেক্ষমাণ','Pending')],['approved',tr('অনুমোদিত','Approved')]]){
      const tab=button(label,()=>openReview(key),key===status?'primary':'');tab.setAttribute('aria-pressed',String(key===status));tabs.append(tab);
    }
    const items=make('div');review.replaceChildren(tabs,items);
    const current=()=>dialog.open && requestId===reviewVersion && items.isConnected;
    async function page(before){
      const loading=notice(tr('লোড হচ্ছে…','Loading…'));items.append(loading);
      try{
        const data=await api('review?status='+status+(before?'&before='+before:''));
        if(!current())return;
        loading.remove();
        if(!before && !data.rows.length)items.append(notice(tr('তালিকাটি খালি।','No entries.')));
        for(const item of data.rows){
          const row=make('div','','reviewItem');row.append(make('b',item.name+' · '+number(item.score)));
          const controls=make('div','','actions');
          const choices=status==='pending'?[['approve',tr('অনুমোদন করুন','Approve')],['reject',tr('বাতিল করুন','Reject')]]:[['remove',tr('বোর্ড থেকে সরান','Remove from board')]];
          for(const [action,label] of choices){
            controls.append(button(label,async()=>{
              for(const b of controls.children)b.disabled=true;
              try{
                await api('review',{action,id:item.id});
                if(current()){await loadBoard(generation);if(current())await openReview(status)}
              }catch{if(current()){row.append(notice(offline));for(const b of controls.children)b.disabled=false}}
            },action==='approve'?'primary':''));
          }
          row.append(controls);items.append(row);
        }
        if(data.more)items.append(button(tr('আরও দেখুন','Show more'),event=>{event.currentTarget.remove();page(data.rows.at(-1).id)}));
      }catch{if(current())loading.replaceWith(notice(offline),button(tr('আবার চেষ্টা করুন','Try again'),()=>openReview(status)))}
    }
    await page(null);
  }
  function celebrate(){
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const usePopover='showPopover' in HTMLElement.prototype;
    const shower=document.createElement(usePopover?'div':'dialog');
    shower.className='boardGlitter';shower.setAttribute('aria-hidden','true');
    for(let i=0;i<76;i++){
      const star=document.createElement('i');
      star.style.left=((i+Math.random())/76*100)+'%';
      star.style.setProperty('--delay', (Math.random()*.47)+'s');
      star.style.setProperty('--drift', (Math.random()*80-40)+'px');
      star.style.setProperty('--size', (4+Math.random()*7)+'px');
      shower.append(star);
    }
    if(usePopover){
      document.body.append(shower);shower.setAttribute('popover','manual');shower.showPopover();
    }else{
      dialog.append(shower);shower.setAttribute('open','');
    }
    const clear=()=>shower.remove();
    dialog.addEventListener('close',clear,{once:true});
    setTimeout(()=>{clear();dialog.removeEventListener('close',clear)},2550);
  }
  window.updateBoardRecord = async score => {
    const result=await api('record',{score});
    if(result.registered)rememberRegistration();
    return result;
  };
  window.showScoreBoard=(score)=>{
    const version=++generation;++reviewVersion;entry.replaceChildren();tools.replaceChildren();review.replaceChildren();
    list.replaceChildren(notice(tr('লোড হচ্ছে…','Loading…')));
    if(Number.isSafeInteger(score)&&score>0)showEntry(score);
    if(!dialog.open){dialog.showModal();celebrate();}
    loadBoard(version);
  };
})();
