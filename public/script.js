// Dummy login logic for demo purposes
function login(){
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const role = document.getElementById('role').value;
    if(!username || !password || !role) return alert('Fill all fields');

    // Redirect based on role
    if(role==='customer') window.location.href='customer.html';
    else if(role==='provider') window.location.href='provider.html';
    else if(role==='admin') window.location.href='admin.html';
}

document.getElementById('loginForm').addEventListener('submit', function(e){
    e.preventDefault();
    const role = document.getElementById('role').value;

    if(role === "customer") window.location.href = "customer.html";
    else if(role === "provider") window.location.href = "provider.html";
    else if(role === "admin") window.location.href = "admin.html";
    else alert("Please select a valid role");
});

// API placeholders (replace with real backend)
const bookings = [];
const users = [{id:1,username:'alice',role:'customer'},{id:2,username:'bob',role:'provider'}];

async function fetch(url){
    return new Promise(resolve=>{
        if(url.startsWith('/api/bookings')){
            resolve({ json:()=>bookings });
        } else if(url.startsWith('/api/users')){
            resolve({ json:()=>users });
        }
    });
}

async function post(url,data){
    if(url==='/api/bookings') bookings.push({...data, id:bookings.length+1});
    if(url==='/api/users') users.push({id:users.length+1,...data});
}
