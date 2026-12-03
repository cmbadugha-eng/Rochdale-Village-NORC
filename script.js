const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("clientForm");
const status = document.getElementById("formStatus");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  status.textContent = "Submitting...";

  try {
    const response = await fetch("/api/client", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(data)
    });

    if (response.ok) {
      status.textContent = "Thank you! Your client request has been received.";
      form.reset();
    } else {
      throw new Error("Server unavailable");
    }
  } catch {
    // The front end still works if the optional C++ server is not running.
    status.textContent = "Thanks! Your interest form is ready. Please contact the NORC office to complete your client inquiry.";
  }
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, {threshold: .12});

document.querySelectorAll(".service-card,.activity,.form-card").forEach(el => {
  el.style.opacity = "0";
  el.style.transform = "translateY(18px)";
  el.style.transition = "opacity .6s ease, transform .6s ease";
  observer.observe(el);
});

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".visible").forEach(el => {
    el.style.opacity = "1";
    el.style.transform = "translateY(0)";
  });
});

const style = document.createElement("style");
style.textContent = ".service-card.visible,.activity.visible,.form-card.visible{opacity:1!important;transform:translateY(0)!important}";
document.head.appendChild(style);

const staffBios={phara:{initials:"PC",name:"Phara Carolei",role:"DIRECTOR",photo:"phara-profile.jpg",bio:"As Executive Director of the Rochdale Village NORC program, Phara Carolei helps guide the team and coordinate services that support older adults in the community. Her role centers on program leadership, community engagement and helping ensure residents can access meaningful NORC resources."},irvica:{initials:"IG",name:"Irvica Galla",role:"REGISTERED NURSE",photo:"irvica-profile.jpg",bio:"Irvica Galla serves as the NORC Registered Nurse, supporting the health and wellness needs of older adults. Her role can include health education, wellness outreach, coordination and helping residents connect with appropriate health resources."},hurgens:{initials:"HP",name:"Hurgens Pignard (Mr. P)",role:"CASE WORKER",photo:"pignard-profile.jpeg",bio:"Hurgens Pignard, known as Mr. P, serves as a Case Worker with the NORC team. His work focuses on listening to residents, helping identify needs and connecting individuals with appropriate services, benefits and community resources."},sade:{initials:"SA",name:"Sade Afolabi",role:"SOCIAL WORKER",photo:"sade-profile.jpg",bio:"Sade Afolabi serves as a Social Worker with the NORC program. Her role focuses on supporting residents through social-service needs, providing guidance and helping strengthen connections between residents and available community resources."},utkarsha:{initials:"UP",name:"Utkarsha Pagar",role:"DATA MANAGEMENT SPECIALIST / ADMIN ASST.",photo:"utkarsha-profile.jpg",bio:"Utkarsha Pagar supports the NORC team through data management and administrative coordination. Her work helps keep program information organized and supports the day-to-day administrative needs of the office and its services."},deevika:{initials:"DP",name:"Deevika Presaud",role:"CASE WORKER",photo:"deevika-profile.jpg",bio:"Deevika Presaud serves as a Case Worker with the NORC team. Her role focuses on resident support, identifying individual needs and helping connect older adults with appropriate services, programs and community resources."}};
const bioModal=document.getElementById("bioModal"),bioClose=document.getElementById("bioClose"),bioName=document.getElementById("bioName"),bioRole=document.getElementById("bioRole"),bioText=document.getElementById("bioText"),bioAvatar=document.getElementById("bioAvatar");
function openBio(key){const m=staffBios[key];if(!m)return;bioName.textContent=m.name;bioRole.textContent=m.role;bioText.textContent=m.bio;bioAvatar.textContent=m.initials;const dialog=bioModal.querySelector(".bio-dialog");dialog.style.backgroundImage=`url("${m.photo}")`;dialog.classList.toggle("sade-bio",key==="sade");bioModal.classList.add("open");bioModal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";bioClose.focus()}
function closeBio(){bioModal.classList.remove("open");bioModal.setAttribute("aria-hidden","true");document.body.style.overflow=""}
document.querySelectorAll(".staff-card").forEach(c=>c.addEventListener("click",()=>openBio(c.dataset.member)));bioClose.addEventListener("click",closeBio);document.querySelector("[data-close-bio]").addEventListener("click",closeBio);document.addEventListener("keydown",e=>{if(e.key==="Escape"&&bioModal.classList.contains("open"))closeBio()});


// December 2026 NORC calendar, based on the official December flyer.
(() => {
  const monthNames = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const special = {
    "2026-12-02":[["Grief and Loss Workshop","2–3 PM"]],
    "2026-12-07":[["WhatsApp Basics for Seniors","2–3 PM"]],
    "2026-12-09":[["Understanding Your Eligibility for SNAP","2–3 PM"]],
    "2026-12-14":[["WhatsApp Basics for Seniors","2–3 PM"]],
    "2026-12-15":[["Christmas Celebration Event","11 AM–3 PM"]],
    "2026-12-16":[["Intergenerational Event with P.S. 36Q","10–11 AM"]],
    "2026-12-17":[["Understanding Your Rights","2–3 PM"]],
    "2026-12-21":[["WhatsApp Basics for Seniors","2–3 PM"]]
  };
  const pad = n => String(n).padStart(2,"0");
  const key = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
  const tbody = document.getElementById("calendarDays");
  if (!tbody) return;
  const shown = new Date(2026,11,1);
  const add = (arr,title,time,cls="weekly") => arr.push(`<li class="event-pill ${cls}"><strong>${title}</strong><small>${time}</small></li>`);
  function render() {
    document.getElementById("calendarMonthName").textContent = monthNames[11];
    document.getElementById("calendarYear").textContent = "2026";
    const start = new Date(2026,11,1);
    const offset = (start.getDay()+6)%7;
    const days = new Date(2027,0,0).getDate();
    const rows = Math.ceil((offset+days)/7);
    let html = "";
    for (let r=0;r<rows;r++) {
      html += "<tr>";
      for (let c=0;c<7;c++) {
        const n = r*7+c-offset+1;
        const d = new Date(2026,11,n);
        const inMonth = n>=1 && n<=days;
        const events = [];
        if (inMonth) {
          const weekday=d.getDay(), dateKey=key(d);
          if (weekday===1 || weekday===3) add(events,"Healthier Seniors with Mr. P","11 AM–12 PM");
          if (weekday===2) {
            add(events,"Free Blood Pressure Screening","10–11 AM");
            add(events,"Online the Line: Wellness Talks","11 AM–12 PM");
          }
          if (weekday===4) add(events,"Social Engagement Workshops for Older Adults (WhatsApp)","4 PM");
          if (weekday===5) {
            add(events,"Scam Prevention Awareness","2–3 PM");
            add(events,"Individual Sessions with the Social Worker · Walk-In","12–2 PM");
          }
          (special[dateKey]||[]).forEach(e=>add(events,e[0],e[1],"special"));
        }
        const classes=["calendar-day",!inMonth?"outside":""].filter(Boolean).join(" ");
        html += `<td class="${classes}"><span class="day-number">${d.getDate()}</span><ul class="day-events">${events.join("")}</ul></td>`;
      }
      html += "</tr>";
    }
    tbody.innerHTML=html;
    document.getElementById("calendarPrev").disabled=true;
    document.getElementById("calendarNext").disabled=true;
  }
  render();
})();
