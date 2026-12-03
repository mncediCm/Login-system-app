const USERS_KEY = "nova_users_v1";
const SESSION_KEY = "nova_session_v1";
const REMEMBER_KEY = "nova_remember_v1";

function getUsers(){ try{return JSON.parse(localStorage.getItem(USERS_KEY)||"[]")}catch{return []} }
function saveUsers(users){localStorage.setItem(USERS_KEY,JSON.stringify(users))}
function showMessage(el,text,success=false){if(!el)return;el.textContent=text;el.className=success?"message success":"message"}
function normalizeEmail(email){return email.trim().toLowerCase()}
function bytesToBase64(bytes){return btoa(String.fromCharCode(...new Uint8Array(bytes)))}
function randomSalt(){const salt=new Uint8Array(16);crypto.getRandomValues(salt);return salt}
async function hashPassword(password,saltBytes){
  const key=await crypto.subtle.importKey("raw",new TextEncoder().encode(password),"PBKDF2",false,["deriveBits"]);
  const bits=await crypto.subtle.deriveBits({name:"PBKDF2",salt:saltBytes,iterations:120000,hash:"SHA-256"},key,256);
  return bytesToBase64(bits);
}
function base64ToBytes(value){return Uint8Array.from(atob(value),c=>c.charCodeAt(0))}
function setSession(user,remember){const session={email:user.email,name:user.name};(remember?localStorage:sessionStorage).setItem(SESSION_KEY,JSON.stringify(session));if(remember)localStorage.setItem(REMEMBER_KEY,"1");else localStorage.removeItem(REMEMBER_KEY)}
function currentSession(){try{return JSON.parse(sessionStorage.getItem(SESSION_KEY)||localStorage.getItem(SESSION_KEY)||"null")}catch{return null}}
function clearSession(){sessionStorage.removeItem(SESSION_KEY);localStorage.removeItem(SESSION_KEY);localStorage.removeItem(REMEMBER_KEY)}

document.addEventListener("DOMContentLoaded",()=>{
  document.querySelectorAll("[data-toggle]").forEach(btn=>btn.addEventListener("click",()=>{const field=document.getElementById(btn.dataset.toggle);if(!field)return;field.type=field.type==="password"?"text":"password";btn.textContent=field.type==="password"?"Show":"Hide"}));

  const loginForm=document.getElementById("loginForm");
  if(loginForm){
    if(currentSession()) location.replace("dashboard.html");
    loginForm.addEventListener("submit",async e=>{
      e.preventDefault();const email=normalizeEmail(document.getElementById("email").value);const password=document.getElementById("password").value;const msg=document.getElementById("loginMessage");
      const user=getUsers().find(u=>u.email===email);
      if(!user){showMessage(msg,"No account found with that email. Please register first.");return}
      try{const hash=await hashPassword(password,base64ToBytes(user.salt));if(hash!==user.passwordHash){showMessage(msg,"Incorrect email or password.");return}
        setSession(user,document.getElementById("remember").checked);location.href="dashboard.html";
      }catch{showMessage(msg,"Your browser could not verify the password. Please try a modern browser.")}
    });
    const forgot=document.getElementById("forgotLink");if(forgot)forgot.addEventListener("click",e=>{e.preventDefault();showMessage(document.getElementById("loginMessage"),"Password reset is not configured in this demo. Please register a new account or contact the app owner.")});
  }

  const registerForm=document.getElementById("registerForm");
  if(registerForm){
    const pass=document.getElementById("regPassword");
    pass.addEventListener("input",()=>{const p=pass.value;let score=0;if(p.length>=8)score++;if(/[A-Z]/.test(p)&&/[a-z]/.test(p))score++;if(/[0-9]/.test(p))score++;if(/[^A-Za-z0-9]/.test(p))score++;const bar=document.getElementById("strengthBar");bar.style.width=(score*25)+"%";bar.style.background=score<2?"#e05b65":score<4?"#e6a23c":"#20a36b";document.getElementById("strengthText").textContent=["Very weak","Weak","Fair","Good","Strong"][score]});
    registerForm.addEventListener("submit",async e=>{
      e.preventDefault();const name=document.getElementById("fullName").value.trim();const email=normalizeEmail(document.getElementById("regEmail").value);const password=pass.value;const confirm=document.getElementById("confirmPassword").value;const msg=document.getElementById("registerMessage");
      if(password.length<8){showMessage(msg,"Please use a password with at least 8 characters.");return}
      if(password!==confirm){showMessage(msg,"The passwords do not match.");return}
      const users=getUsers();if(users.some(u=>u.email===email)){showMessage(msg,"An account with this email already exists. Please sign in.");return}
      try{const salt=randomSalt();const passwordHash=await hashPassword(password,salt);users.push({name,email,salt:bytesToBase64(salt),passwordHash,createdAt:new Date().toISOString()});saveUsers(users);showMessage(msg,"Account created! Taking you to sign in…",true);setTimeout(()=>location.href="index.html",900)}
      catch{showMessage(msg,"Registration failed in this browser. Please try again.")}
    });
  }

  if(document.body.classList.contains("dashboard-page")){
    const session=currentSession();if(!session){location.replace("index.html");return}
    document.getElementById("userName").textContent=session.name.split(" ")[0];
    document.getElementById("userEmail").textContent=session.email;
    document.getElementById("userAvatar").textContent=(session.name.trim()[0]||"U").toUpperCase();
    document.getElementById("logoutBtn").addEventListener("click",()=>{clearSession();location.replace("index.html")});
  }
});
