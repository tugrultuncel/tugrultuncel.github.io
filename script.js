const b=document.querySelector(".menu-btn"),n=document.getElementById("nav");
b&&b.addEventListener("click",()=>{const o=n.classList.toggle("open");b.setAttribute("aria-expanded",o)});
const f=document.getElementById("contact-form");
f&&f.addEventListener("submit",async e=>{
  e.preventDefault();
  const s=f.querySelector(".form-status"),btn=f.querySelector("button[type=submit]");
  btn.disabled=true;btn.textContent="Sending…";s.className="form-status";s.textContent="";
  try{
    const r=await fetch(f.action,{method:"POST",body:new FormData(f),headers:{Accept:"application/json"}});
    if(r.ok){f.reset();s.className="form-status ok";s.textContent="Thanks! Your message has been sent. I will reply within one business day.";}
    else{const d=await r.json().catch(()=>({}));throw new Error(d.errors?d.errors.map(x=>x.message).join(", "):"");}
  }catch(err){s.className="form-status err";s.textContent="Sorry, the message could not be sent"+(err.message?": "+err.message:"")+". Please email me at tugrultuncel95@gmail.com.";}
  finally{btn.disabled=false;btn.textContent="Send";}
});
if("IntersectionObserver"in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".card,.stats div,.item").forEach(el=>{el.classList.add("reveal");io.observe(el)});}
