// MoneyTrack REST API adapter. Start Spring Boot on port 8080.
const API_BASE = "http://localhost:8080/api";
function getLoggedInUser(){try{return JSON.parse(sessionStorage.getItem("loggedInUser")||"null");}catch{return null;}}
function requireUserId(){const u=getLoggedInUser();if(!u?.id)throw new Error("Please login again.");return u.id;}
async function apiRequest(path,options={}){const response=await fetch(API_BASE+path,options);if(response.status===204)return null;const data=await response.json().catch(()=>({}));if(!response.ok)throw new Error(data.message||"Server request failed");return data;}
const api={
 register:data=>apiRequest('/auth/register',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}),
 login:data=>apiRequest('/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}),
 transactions:()=>apiRequest('/transactions?userId='+requireUserId()),
 addTransaction:data=>apiRequest('/transactions?userId='+requireUserId(),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}),
 updateTransaction:(id,data)=>apiRequest('/transactions/'+id+'?userId='+requireUserId(),{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}),
 deleteTransaction:id=>apiRequest('/transactions/'+id+'?userId='+requireUserId(),{method:'DELETE'}),
 budget:month=>apiRequest('/budgets?userId='+requireUserId()+'&month='+month),
 saveBudget:data=>apiRequest('/budgets?userId='+requireUserId(),{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}),
 categories:()=>apiRequest('/categories?userId='+requireUserId()),
 addCategory:name=>apiRequest('/categories?userId='+requireUserId(),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name})}),
 bills:()=>apiRequest('/bills?userId='+requireUserId()),
 addBill:form=>apiRequest('/bills?userId='+requireUserId(),{method:'POST',body:form}),
 deleteBill:id=>apiRequest('/bills/'+id+'?userId='+requireUserId(),{method:'DELETE'}),
 billFile:id=>API_BASE+'/bills/'+id+'/file?userId='+requireUserId()
};
