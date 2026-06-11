/* ==========================
   DARK / LIGHT MODE
========================== */

const themeBtn =
document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    if(document.body.classList.contains("light")){

        themeBtn.textContent = "☀️";

    }
    else{

        themeBtn.textContent = "🌙";

    }

});


/* ==========================
   TYPING ANIMATION
========================== */

const words = [

    "Business Analyst",
    "Data Analyst",
    "Frontend Developer",
    "Python Developer",
    "Power BI Enthusiast"

];

let wordIndex = 0;

const typing =
document.getElementById("typing");

function changeText(){

    typing.textContent =
    words[wordIndex];

    wordIndex++;

    if(wordIndex >= words.length){

        wordIndex = 0;

    }

}

changeText();

setInterval(changeText, 2000);


/* ==========================
   SCROLL TO TOP BUTTON
========================== */

const scrollBtn =
document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {

    if(window.scrollY > 300){

        scrollBtn.style.display =
        "block";

    }
    else{

        scrollBtn.style.display =
        "none";

    }

});

scrollBtn.addEventListener("click", () => {

    window.scrollTo({

        top:0,
        behavior:"smooth"

    });

});


/* ==========================
   PROJECT MODAL DATA
========================== */

const projectData = {

project1: {

title:
"Automated Excel Processing System",

description:
`
Built a Python-based automation system
to process 60,000+ Excel files.

• Reduced manual effort by ~90%
• Improved processing speed by ~70%
• Achieved 99% data accuracy
• Implemented multiprocessing
• Reduced underwriting TAT by ~40%
`

},

project2: {

title:
"Credit Risk Scorecard Validation",

description:
`
Validated Auto Loan Credit Risk Scorecard.

• Worked with 20K+ loan records
• Engineered 15+ risk variables
• KS ~35%
• Gini ~50%
• AUROC ~0.72
• Performed Decile Analysis
`

},

project3: {

title:
"CASA Liability Analytics",

description:
`
Analyzed 40K+ transactions
and 30K+ customer accounts.

• SQL + Python Analysis
• Customer Segmentation
• Power BI Reporting
• Regional Risk Analysis
• Improved targeting accuracy
`

},

project4: {

title:
"Netflix Data Analysis",

description:
`
Performed data analysis on Netflix content.

• Content Trends
• Rating Analysis
• Country-wise Analysis
• Release Year Analysis
• Duration Analysis
`

},

project5: {

title:
"Power BI Dashboard",

description:
`
Created interactive dashboards.

• KPI Visualization
• HR Analytics
• Gender KPI Analysis
• Executive Insights
• Data Storytelling
`

}

};


/* ==========================
   OPEN PROJECT MODAL
========================== */

function openModal(projectId){

    const modal =
    document.getElementById("projectModal");

    const title =
    document.getElementById("modalTitle");

    const description =
    document.getElementById("modalDescription");

    title.textContent =
    projectData[projectId].title;

    description.textContent =
    projectData[projectId].description;

    modal.style.display = "block";

}


/* ==========================
   CLOSE MODAL
========================== */

function closeModal(){

    document.getElementById(
        "projectModal"
    ).style.display = "none";

}


/* ==========================
   CLOSE MODAL OUTSIDE CLICK
========================== */

window.addEventListener("click",(event)=>{

    const modal =
    document.getElementById("projectModal");

    if(event.target === modal){

        closeModal();

    }

});


/* ==========================
   CONTACT FORM
========================== */

const form =
document.getElementById("contactForm");

form.addEventListener("submit",(e)=>{

    e.preventDefault();

    const name =
    document.getElementById("name")
    .value.trim();

    const email =
    document.getElementById("email")
    .value.trim();

    const message =
    document.getElementById("message")
    .value.trim();

    if(name === ""){

        alert("Please enter your name");
        return;

    }

    if(email === ""){

        alert("Please enter your email");
        return;

    }

    if(!email.includes("@")){

        alert("Please enter valid email");
        return;

    }

    if(message === ""){

        alert("Please enter message");
        return;

    }

    alert(
        "Thank you for contacting me!"
    );

    form.reset();

});


/* ==========================
   NAVBAR ACTIVE LINK
========================== */

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(
".nav-links a"
);

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const sectionTop =
        section.offsetTop - 150;

        if(
            window.scrollY >= sectionTop
        ){

            current =
            section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove(
            "active"
        );

        if(
            link.getAttribute("href")
            === "#" + current
        ){

            link.classList.add(
                "active"
            );

        }

    });

});


/* ==========================
   FADE IN ANIMATION
========================== */

const cards =
document.querySelectorAll(

".about-card, .skill-card, .project-card, .achievement-card"

);

const observer =
new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity = "1";

entry.target.style.transform =
"translateY(0)";

}

});

}

);

cards.forEach(card=>{

card.style.opacity = "0";

card.style.transform =
"translateY(40px)";

card.style.transition =
"0.7s";

observer.observe(card);

});