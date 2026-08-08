const chat=document.getElementById("chat");
const form=document.getElementById("composer");
const input=document.getElementById("prompt");
const clearBtn=document.getElementById("clearBtn");

function addMessage(text, who){
  const el=document.createElement("div");
  el.className=`message ${who}`;
  el.textContent=text;
  chat.appendChild(el);
  chat.scrollTop=chat.scrollHeight;
}
function demoReply(text){
  const lower=text.toLowerCase();
  if(lower.includes("search")||lower.includes("latest")){
    return "🌐 Grounding mode ready. Step 2 mein Gemini API + Google Search/grounding connect karne ke baad main live web results aur citations fetch karunga.";
  }
  return "Namaste! 🙏 Main Guddu AI hoon. Website interface ready hai. Ab next step mein secure Gemini API + grounding backend connect karna hai.";
}
form.addEventListener("submit",e=>{
  e.preventDefault();
  const text=input.value.trim();
  if(!text)return;
  const welcome=document.querySelector(".welcome");
  if(welcome) welcome.remove();
  addMessage(text,"user");
  input.value="";
  setTimeout(()=>addMessage(demoReply(text),"bot"),350);
});
document.querySelectorAll(".chips button").forEach(b=>{
  b.addEventListener("click",()=>{
    input.value=b.textContent;
    form.requestSubmit();
  });
});
clearBtn.addEventListener("click",()=>location.reload());
