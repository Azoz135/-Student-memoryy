let lang = "ar";

let time = 1500;
let timer;
let running = false;
let sessions = 0;
let minutes = 0;
let study = true;

// 🔥 تغيير اللغة
function toggleLang(){
    if(lang === "ar"){
        lang = "en";
    } else {
        lang = "ar";
    }

    localStorage.setItem("lang", lang);
    applyLang();
}

// 🔥 تطبيق اللغة
function applyLang(){
    // الصفحة الأولى
    if(document.getElementById("title")){
        if(lang === "en"){
            document.getElementById("title").innerText = "Student Memory";
            document.getElementById("subtitle").innerText = "Study Smart";

            document.getElementById("name").placeholder = "Your Name";
            document.getElementById("age").placeholder = "Your Age";

            document.getElementById("loginBtn").innerText = "Login";
            document.body.dir = "ltr";
        } else {
            document.getElementById("title").innerText = "📚 ذاكرة الطالب";
            document.getElementById("subtitle").innerText = "Student Memory";

            document.getElementById("name").placeholder = "اسمك";
            document.getElementById("age").placeholder = "عمرك";

            document.getElementById("loginBtn").innerText = "تسجيل الدخول";
            document.body.dir = "rtl";
        }
    }

    // صفحة الداشبورد
    if(document.getElementById("welcome")){
        let user = localStorage.getItem("user");

        if(lang === "en"){
            document.getElementById("welcome").innerText = "Welcome " + user;
        } else {
            document.getElementById("welcome").innerText = "مرحباً " + user;
        }
    }
}

// تسجيل الدخول
function login(){
    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;

    if(name === "" || age === ""){
        alert(lang === "ar" ? "املأ البيانات" : "Fill all fields");
        return;
    }

    localStorage.setItem("user", name);
    window.location.href = "dashboard.html";
}

// تسجيل الخروج
function logout(){
    localStorage.clear();
    window.location.href = "index.html";
}

// عند تحميل الصفحة
window.onload = function(){
    lang = localStorage.getItem("lang") || "ar";
    applyLang();

    updateTimer();
}

// المؤقت
function updateTimer(){
    let m = Math.floor(time/60);
    let s = time%60;
    let timerEl = document.getElementById("timer");

    if(timerEl){
        timerEl.innerText =
        (m<10?"0":"")+m+":"+(s<10?"0":"")+s;
    }
}

function start(){
    if(running) return;
    running = true;

    timer = setInterval(()=>{
        time--;
        minutes++;

        if(document.getElementById("minutes")){
            document.getElementById("minutes").innerText =
            (lang === "ar" ? "الدقائق: " : "Minutes: ") + minutes;
        }

        updateTimer();

        if(time<=0){
            clearInterval(timer);
            running=false;

            if(study){
                sessions++;
                if(document.getElementById("sessions")){
                    document.getElementById("sessions").innerText =
                    (lang === "ar" ? "الجلسات: " : "Sessions: ") + sessions;
                }
                alert(lang === "ar" ? "راحة 😎" : "Break 😎");
                time = 300;
            } else {
                alert(lang === "ar" ? "ارجع ذاكر 🔥" : "Back to study 🔥");
                time = 1500;
            }

            study = !study;
            updateTimer();
        }

    },1000);
}

function pause(){
    clearInterval(timer);
    running=false;
}

function reset(){
    clearInterval(timer);
    running=false;
    time=1500;
    sessions=0;
    minutes=0;
    study=true;

    updateTimer();

    if(document.getElementById("sessions")){
        document.getElementById("sessions").innerText =
        (lang === "ar" ? "الجلسات: 0" : "Sessions: 0");
    }

    if(document.getElementById("minutes")){
        document.getElementById("minutes").innerText =
        (lang === "ar" ? "الدقائق: 0" : "Minutes: 0");
    }
}