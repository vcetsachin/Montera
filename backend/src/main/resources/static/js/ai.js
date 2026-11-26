// Gemini keys must never be embedded in browser JavaScript. Configure a server-side AI proxy to enable this feature safely.
const aiChatBox=document.getElementById("ai-chat-box"),aiUserInput=document.getElementById("ai-user-input"),aiSendButton=document.getElementById("ai-send-btn");
function addAIMessage(message,sender){if(!aiChatBox)return;const el=document.createElement("div");el.className="ai-message "+(sender==="user"?"user-message":"bot-message");el.textContent=message;aiChatBox.append(el);aiChatBox.scrollTop=aiChatBox.scrollHeight;}
async function sendAIMessage(){const q=aiUserInput?.value.trim();if(!q)return;addAIMessage(q,"user");aiUserInput.value="";addAIMessage("AI assistant needs a server-side Gemini API configuration. Your API key should be stored on the backend, never in this JavaScript file.","bot");}
aiSendButton?.addEventListener("click",sendAIMessage);aiUserInput?.addEventListener("keydown",e=>{if(e.key==="Enter")sendAIMessage();});
