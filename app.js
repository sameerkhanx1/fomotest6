// Supabase config
const supabaseUrl = 'https://vuqjvxgwoxmscxnaoyei.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ1cWp2eGd3b3htc2N4bmFveWVpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg3MTkyNzYsImV4cCI6MjA4NDI5NTI3Nn0.hIcyqsPIeoJFtGUo1JigtJoyiYWMbdwuq-_b2hiJAiQ';
const supabase = Supabase.createClient(supabaseUrl, supabaseKey);

let currentUser = null;
let balance = 0;

/* SIGNUP */
async function signup(){
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  if(!username || !password){ alert("Enter credentials"); return; }

  const { data, error } = await supabase
    .from('users')
    .insert([{ id: username, password: password, balance: 0 }]);

  if(error){
    alert("Signup failed: " + error.message);
  }else{
    alert("Signup successful");
    login();
  }
}

/* LOGIN */
async function login(){
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  if(!username || !password){ alert("Enter credentials"); return; }

  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', username)
    .eq('password', password)
    .single();

  if(error){
    alert("Login failed: " + error.message);
    return;
  }

  currentUser = username;
  balance = data.balance || 0;

  document.getElementById("loginPage").style.display="none";
  document.getElementById("dashboard").style.display="block";
  document.getElementById("balance").innerText = balance;
}

/* LOGOUT */
function logout(){ location.reload(); }

/* DEPOSIT */
function deposit(amount){
  balance += amount;
  document.getElementById("balance").innerText = balance;
  supabase.from('users').update({ balance }).eq('id', currentUser);
  alert("Deposit added (demo)");
}

/* WITHDRAW */
function openWithdraw(){
  document.getElementById("note").innerText="";
  document.getElementById("withdrawModal").style.display="flex";
}
function closeWithdraw(){ document.getElementById("withdrawModal").style.display="none"; }

function submitWithdraw(){
  let amt = Number(document.getElementById("withdrawAmount").value);
  if(amt < 800){ document.getElementById("note").innerText="Minimum withdraw is 800 PKR"; return; }
  if(amt > balance){ document.getElementById("note").innerText="Insufficient balance"; return; }

  balance -= amt;
  document.getElementById("balance").innerText = balance;
  closeWithdraw();
  supabase.from('users').update({ balance }).eq('id', currentUser);
  alert("Withdraw request submitted (demo)");
}
