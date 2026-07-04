const chatBox = document.getElementById("chatBox");
const messageInput = document.getElementById("message");
const sendBtn = document.getElementById("sendBtn");

const emojiBtn = document.getElementById("emojiBtn");
const emojiPicker = document.getElementById("emojiPicker");

const imageBtn = document.getElementById("imageBtn");
const imageInput = document.getElementById("imageInput");

const messageMenu = document.getElementById("messageMenu");

let selectedMessage = null;
let holdTimer;

// SEND MESSAGE
sendBtn.onclick = sendMessage;

messageInput.addEventListener("keydown",(e)=>{
if(e.key==="Enter") sendMessage();
});

function sendMessage(){
const text = messageInput.value.trim();
if(text==="") return;

createMessage(text,"sent");

messageInput.value="";

chatBox.scrollTop = chatBox.scrollHeight;
}

function createMessage(text,type){

const msg = document.createElement("div");
msg.className = "message "+type;

msg.innerHTML = `
<div>${text}</div>
<span class="time">${getTime()}</span>
`;

chatBox.appendChild(msg);

// LONG PRESS
msg.addEventListener("mousedown",(e)=>{

startHold(msg,e);

});

msg.addEventListener("mouseup",clearHold);

msg.addEventListener("mouseleave",clearHold);

msg.addEventListener("touchstart",(e)=>{

const touch=e.touches[0];

startHold(msg,{
pageX:touch.pageX,
pageY:touch.pageY
});

});

msg.addEventListener("touchend",clearHold);
}

function startHold(msg,event){

    holdTimer = setTimeout(()=>{

        selectedMessage = msg;

        messageMenu.style.display = "block";

        messageMenu.style.left = event.pageX + "px";

        messageMenu.style.top = event.pageY + "px";

    },600);

}




function clearHold(){
clearTimeout(holdTimer);
}

function getTime(){
let d=new Date();
let h=d.getHours();
let m=d.getMinutes();
if(m<10) m="0"+m;
return h+":"+m;
}

// EMOJI
emojiBtn.onclick=()=>{
emojiPicker.style.display =
emojiPicker.style.display==="block"?"none":"block";
};

emojiPicker.onclick=(e)=>{
if(e.target.textContent){
messageInput.value += e.target.textContent;
emojiPicker.style.display="none";
messageInput.focus();
}
};

// IMAGE
imageBtn.onclick=()=>{
imageInput.click();
};

imageInput.onchange=()=>{
let file = imageInput.files[0];
if(!file) return;

let reader = new FileReader();
reader.onload=(e)=>{
createImage(e.target.result,"sent");
};
reader.readAsDataURL(file);
};

function createImage(src,type){

const msg=document.createElement("div");
msg.className="message "+type;

const img=document.createElement("img");
img.src=src;
img.className="chatImage";

msg.appendChild(img);
msg.innerHTML += `<span class="time">${getTime()}</span>`;

chatBox.appendChild(msg);
}

// MENU ACTIONS

document.getElementById("cancelMenu").onclick=()=>{
messageMenu.style.display="none";
};

document.getElementById("deleteMsg").onclick = ()=>{

    if(!selectedMessage) return;

    if(confirm("Delete this message?")){

        selectedMessage.remove();

    }

    messageMenu.style.display = "none";

};

document.getElementById("copyMsg").onclick = ()=>{

    if(!selectedMessage) return;

    const text = selectedMessage.querySelector("div").innerText;

    navigator.clipboard.writeText(text);

    alert("Message copied");

    messageMenu.style.display = "none";

};
document.getElementById("editMsg").onclick = ()=>{

    if(!selectedMessage) return;

    const textDiv = selectedMessage.querySelector("div");

    messageInput.value = textDiv.innerText;

    messageInput.focus();

    sendBtn.innerHTML = "✔";

    sendBtn.onclick = ()=>{

        textDiv.innerText = messageInput.value;

        messageInput.value = "";

        sendBtn.innerHTML = "➤";

        sendBtn.onclick = sendMessage;

        messageMenu.style.display = "none";

    };

};

document.getElementById("starMsg").onclick = ()=>{

    if(!selectedMessage) return;

    selectedMessage.classList.toggle("starred");

    messageMenu.style.display = "none";

};
document.addEventListener("click",(e)=>{

if(!messageMenu.contains(e.target)){

messageMenu.style.display="none";

}

});
const menuBtn = document.getElementById("menuBtn");
const topMenu = document.getElementById("topMenu");

menuBtn.onclick = (e) => {
    e.stopPropagation();

    topMenu.style.display =
        topMenu.style.display === "block"
        ? "none"
        : "block";

    topMenu.style.right = "10px";
    topMenu.style.top = "65px";
};

document.getElementById("clearChat").onclick = () => {

    if(confirm("Clear this chat?")){

        chatBox.innerHTML = "";

    }

    topMenu.style.display = "none";

};

document.addEventListener("click",(e)=>{

    if(!topMenu.contains(e.target) && e.target!==menuBtn){

        topMenu.style.display="none";

    }

});
