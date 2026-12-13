function registerSuccess() {
alert("Event Registered Successfully!");
}

// 1️⃣ DARK MODE TOGGLE
const themeToggle = document.getElementById('themeToggle');
const body = document.body;
const icon = themeToggle.querySelector('i');

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    // Icon Change Logic
    if(body.classList.contains('dark-mode')){
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
});
 // 2️⃣ COUNTDOWN TIMER
 // Set the date we're counting down to (Example: 10 days from now)
 const countDownDate = new Date().getTime() + ( 22* 24 * 60 * 60 * 1000); 

 const x = setInterval(function() {
     const now = new Date().getTime();
     const distance = countDownDate - now;

     // Time calculations
     const days = Math.floor(distance / (1000 * 60 * 60 * 24));
     const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
     const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
     const seconds = Math.floor((distance % (1000 * 60)) / 1000);

     // Display result
     document.getElementById("days").innerText = days;
     document.getElementById("hours").innerText = hours;
     document.getElementById("minutes").innerText = minutes;
     document.getElementById("seconds").innerText = seconds;
     // If the count down is finished
     if (distance < 0) {
         clearInterval(x);
        document.getElementById("timer").innerHTML = "<h3 class='text-danger'>Event Started!</h3>";
    }
 }, 1000);

 //login page
 function login(){
 var a = getElementById("n1").value;
  var b = getElementById("n2").value;
  if(a=="" || b==""){
    alert("All field are mendatory");
    return false;
  }else{
    true;
  }
 }

 