const form = document.getElementById("event-form");
const container = document.getElementById("all-event-container");
const clearBtn = document.getElementById("clear-events-btn");
const sampleBtn = document.getElementById("add-sample-events-btn");
const keyDisplay = document.getElementById("key-display");

let events = [];

form.addEventListener("submit", function(e){
    e.preventDefault();

    const newEvent={
        id:Date.now(),
        title:document.getElementById("event-title").value,
        date:document.getElementById("event-date").value,
        category:document.getElementById("category").value,
        description:document.getElementById("description").value
    };

    events.push(newEvent);
    renderEvents();
    form.reset();
});

function renderEvents(){
    container.innerHTML="";

    if(events.length===0){
        container.innerHTML=`<p class="empty-text">
        No events yet. Add your first event!</p>`;
        return;
    }

    events.forEach(event=>{
        const card=document.createElement("div");
        card.className="event-card";

        card.innerHTML=`
        <button class="delete-btn">X</button>
        <h4>${event.title}</h4>
        <p>Date: ${event.date}</p>
        <p>Category: ${event.category}</p>
        <p>${event.description}</p>
        `;

        card.querySelector(".delete-btn").onclick=()=>{
            events=events.filter(e=>e.id!==event.id);
            renderEvents();
        };

        container.appendChild(card);
    });
}

clearBtn.onclick=()=>{
    events=[];
    renderEvents();
};

sampleBtn.onclick=()=>{
    const samples=[
        {title:"Tech Conference 2026",date:"2026-03-15",category:"Conference",description:"Annual technology conference."},
        {title:"UI Workshop",date:"2026-04-02",category:"Workshop",description:"Learn modern UI design."},
        {title:"Startup Meetup",date:"2026-04-18",category:"Meetup",description:"Networking with founders."},
        {title:"Cyber Webinar",date:"2026-05-10",category:"Webinar",description:"Security awareness session."},
        {title:"Community Social",date:"2026-06-01",category:"Social",description:"Fun social gathering."}
    ];

    samples.forEach(s=>{
        events.push({...s,id:Date.now()+Math.random()});
    });

    renderEvents();
};

document.addEventListener("keydown",function(e){
    keyDisplay.textContent="You Pressed: "+e.key;
});
