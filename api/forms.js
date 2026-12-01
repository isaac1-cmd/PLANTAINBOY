const $=s=>document.querySelector(s);
$('#yr').textContent=new Date().getFullYear();
const burger=$('#burger');if(burger)burger.onclick=()=>$('#links').classList.toggle('on');
// vendor form
if($('#vform'))$('#vform').onsubmit=async e=>{
  e.preventDefault();const m=$('#vmsg');m.className='msg';m.textContent='Sending…';
  try{
    const r=await fetch('/api/vendor',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(e.target)))});
    const j=await r.json();if(!r.ok)throw new Error(j.error);
    m.className='msg ok';m.textContent='Thank you! We\'ll be in touch soon.';e.target.reset();
  }catch(err){m.className='msg err';m.textContent=err.message}
};

// paid intern form
if($('#heard'))$('#heard').onchange=e=>{$('#heardOther').style.display=e.target.value==='Other'?'block':'none'};
if($('#internform'))$('#internform').onsubmit=async e=>{
  e.preventDefault();const m=$('#internmsg'),b=e.target.querySelector('button');m.className='msg';m.textContent='Sending...';b.disabled=true;
  try{
    const r=await fetch('/api/intern',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(e.target)))});
    const j=await r.json();if(!r.ok)throw new Error(j.error);
    m.className='msg ok';m.textContent='Thank you! Your application has been received. Check your email for confirmation.';e.target.reset();$('#heardOther').style.display='none';
  }catch(err){m.className='msg err';m.textContent=err.message||'Something went wrong'}
  b.disabled=false;
};

