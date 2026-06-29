// Counter Animation

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

const update = () => {

const target = +counter.dataset.target;

const count = +counter.innerText;

const speed = target / 150;

if(count < target){

counter.innerText = Math.ceil(count + speed);

setTimeout(update,20);

}

else{

counter.innerText = target;

}

}

update();

});



// Back To Top Button

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(window.scrollY>300){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};



// Reveal Animation

const cards=document.querySelectorAll(".card");

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

});

cards.forEach(card=>{

card.style.opacity="0";

card.style.transform="translateY(50px)";

card.style.transition=".8s";

observer.observe(card);

});

const admissionForm = document.getElementById("admissionForm");

admissionForm.addEventListener("submit", function(e){

    e.preventDefault();

    const student = {
        fullName: document.getElementById("fullname").value,
        father: document.getElementById("fathername").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        campus: document.getElementById("campus").value,
        grade: document.getElementById("grade").value,
        programme: document.getElementById("programme").value,
        date: new Date().toLocaleString()
    };

    let admissions =
        JSON.parse(localStorage.getItem("admissions")) || [];

    admissions.push(student);

    localStorage.setItem(
        "admissions",
        JSON.stringify(admissions)
    );

    alert("Admission Form Submitted Successfully!");

    admissionForm.reset();

});