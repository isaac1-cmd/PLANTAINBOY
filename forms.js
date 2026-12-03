const $=s=>document.querySelector(s);
$('#yr').textContent=new Date().getFullYear();
const burger=$('#burger');if(burger)burger.onclick=()=>$('#links').classList.toggle('on');

// Sends a form to the server and always returns a readable error
async function send(url,form){
  let r;
  try{r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form)))})}
  catch{throw new Error('No internet connection. Please check your network and try again.')}
  let j;try{j=await r.json()}catch{j=null}
  if(!r.ok){
    if(!j)throw new Error(r.status===404?'The form service was not found on the server (error 404). The api folder is not deployed.':'The server had a problem (error '+r.status+'). Please try again or contact us on WhatsApp.');
    throw new Error(j.error||'Something went wrong (error '+r.status+')');
  }
  return j;
}

// vendor form
if($('#vform'))$('#vform').onsubmit=async e=>{
  e.preventDefault();const m=$('#vmsg'),b=e.target.querySelector('button');m.className='msg';m.textContent='Sending...';b.disabled=true;
  try{await send('/api/vendor',e.target);m.className='msg ok';m.textContent='Thank you! We\'ll be in touch soon.';e.target.reset()}
  catch(err){m.className='msg err';m.textContent=err.message}
  b.disabled=false;
};

// paid intern form
if($('#heard'))$('#heard').onchange=e=>{$('#heardOther').style.display=e.target.value==='Other'?'block':'none'};
if($('#internform'))$('#internform').onsubmit=async e=>{
  e.preventDefault();const m=$('#internmsg'),b=e.target.querySelector('button');m.className='msg';m.textContent='Sending...';b.disabled=true;
  try{await send('/api/intern',e.target);m.className='msg ok';m.textContent='Thank you! Your application has been received. Check your email for confirmation.';e.target.reset();$('#heardOther').style.display='none'}
  catch(err){m.className='msg err';m.textContent=err.message}
  b.disabled=false;
};

// package buttons pre-select the package and scroll to the form
document.querySelectorAll('[data-pack]').forEach(b=>b.onclick=()=>{
  const sel=document.querySelector('#vform [name=package]');
  if(sel){for(const o of sel.options){if(o.text.startsWith(b.dataset.pack)){sel.value=o.value||o.text;break}}}
  document.querySelector('#vform').scrollIntoView({behavior:'smooth',block:'center'});
});
