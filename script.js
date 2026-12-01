var f=document.getElementById("f");
if(f){f.addEventListener("submit",function(ev){ev.preventDefault();var d=new FormData(f);
var body="Name: "+d.get("n")+"\nCompany: "+d.get("c")+"\nEmail: "+d.get("e")+"\nPhone: "+d.get("p")+"\nCountry: "+d.get("u")+"\nService: "+d.get("t")+"\n\n"+d.get("m");
location.href="mailto:hello@example.com?subject="+encodeURIComponent("Enquiry: "+d.get("t"))+"&body="+encodeURIComponent(body);});}
try{var zones=[["clk-et","America/New_York"],["clk-ct","America/Chicago"],["clk-pt","America/Los_Angeles"],["clk-uk","Europe/London"],["clk-in","Asia/Kolkata"]];
var tick=function(){zones.forEach(function(z){var el=document.getElementById(z[0]);if(el){el.textContent=new Date().toLocaleTimeString("en-US",{timeZone:z[1],hour:"numeric",minute:"2-digit"});}});};
tick();setInterval(tick,30000);}catch(e){}
