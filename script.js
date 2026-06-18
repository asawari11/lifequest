// =======================
// LIFEQUEST
// =======================

let xp = Number(localStorage.getItem("lifequest_xp")) || 0;
let water = Number(localStorage.getItem("lifequest_water")) || 0;

let activities =
JSON.parse(
localStorage.getItem("lifequest_activities")
) || [];

const quotes = [
"Small progress is still progress.",
"Discipline beats motivation.",
"Your future self will thank you.",
"Consistency creates success.",
"Dreams work when you do.",
"Focus on becoming better every day."
];

const levels = [
"Beginner",
"Explorer",
"Warrior",
"Champion",
"Legend",
"Master"
];

// =======================
// QUOTE
// =======================

document.getElementById("quote").innerText =
quotes[Math.floor(Math.random()*quotes.length)];


// =======================
// SAVE
// =======================

function saveData(){

localStorage.setItem(
"lifequest_xp",
xp
);

localStorage.setItem(
"lifequest_water",
water
);

localStorage.setItem(
"lifequest_activities",
JSON.stringify(activities)
);

}

// =======================
// POPUP
// =======================

function showPopup(text){

const popup =
document.getElementById("popup");

popup.innerText = text;

popup.style.display = "block";

setTimeout(()=>{

popup.style.display = "none";

},3000);

}

// =======================
// WATER
// =======================

function addWater(){

if(water < 8){

water++;

saveData();

updateUI();

}

if(water === 8){

showPopup(
"💧 Hydration Hero Unlocked"
);

}

}

// =======================
// ADD ACTIVITY
// =======================

document
.getElementById("addBtn")
.addEventListener("click", addActivity);

function addActivity(){

const activity =
document.getElementById("activity").value;

const date =
document.getElementById("activityDate").value;

const minutes =
Number(
document.getElementById("minutes").value
);

const difficulty =
Number(
document.getElementById("difficulty").value
);

const notes =
document.getElementById("notes").value;

if(!date){

alert("Select a date");

return;

}

if(!minutes || minutes <= 0){

alert("Enter valid minutes");

return;

}

const earnedXP =
minutes * difficulty;

xp += earnedXP;

activities.push({

activity,
date,
minutes,
difficulty,
notes,
xp: earnedXP

});

saveData();

updateUI();

document.getElementById(
"minutes"
).value = "";

document.getElementById(
"notes"
).value = "";

showPopup(
`⚡ +${earnedXP} XP Earned`
);

}

// =======================
// LEVEL
// =======================

function updateLevel(){

const levelNumber =
Math.floor(xp / 500) + 1;

const levelName =
levels[
Math.min(
levelNumber - 1,
levels.length - 1
)
];

document.getElementById(
"levelText"
).innerText =
`Level ${levelNumber} - ${levelName}`;

document.getElementById(
"xpText"
).innerText =
`${xp} XP`;

document.getElementById(
"totalXP"
).innerText =
xp;

const nextXP =
(levelNumber * 500) - xp;

document.getElementById(
"nextLevelText"
).innerText =
`${nextXP} XP to next level`;

const progress =
(xp % 500) / 500 * 100;

document.getElementById(
"xpFill"
).style.width =
progress + "%";

}

// =======================
// STATS
// =======================

function updateStats(){

document.getElementById(
"activityCount"
).innerText =
activities.length;

const totalMinutes =
activities.reduce(
(sum,a)=>sum+a.minutes,
0
);

document.getElementById(
"minutesCount"
).innerText =
totalMinutes;

document.getElementById(
"waterCount"
).innerText =
water + " / 8 Glasses";

}

// =======================
// TODAY SUMMARY
// =======================

function updateSummary(){

const today =
new Date()
.toISOString()
.split("T")[0];

const todayActivities =
activities.filter(
a => a.date === today
);

const todayXP =
todayActivities.reduce(
(sum,a)=>sum+a.xp,
0
);

const todayMinutes =
todayActivities.reduce(
(sum,a)=>sum+a.minutes,
0
);

document.getElementById(
"todayXP"
).innerText =
todayXP;

document.getElementById(
"todayActivities"
).innerText =
todayActivities.length;

document.getElementById(
"todayMinutes"
).innerText =
todayMinutes;

}

// =======================
// REAL STREAK
// =======================

function updateStreak(){

const uniqueDates =
[
...new Set(
activities.map(a=>a.date)
)
].sort();

if(uniqueDates.length === 0){

document.getElementById(
"streakCount"
).innerText = 0;

return;

}

let streak = 1;

for(
let i = uniqueDates.length - 1;
i > 0;
i--
){

const current =
new Date(uniqueDates[i]);

const previous =
new Date(uniqueDates[i-1]);

const diff =
(current - previous) /
(1000*60*60*24);

if(diff === 1){

streak++;

}else{

break;

}

}

document.getElementById(
"streakCount"
).innerText =
streak;

}

// =======================
// TIMELINE
// =======================

function renderTimeline(){

const history =
document.getElementById("history");

if(activities.length === 0){

history.innerHTML =
"No activity yet";

return;

}

const grouped = {};

activities.forEach(a=>{

if(!grouped[a.date]){

grouped[a.date] = [];

}

grouped[a.date].push(a);

});

let html = "";

Object.keys(grouped)
.sort()
.reverse()
.forEach(date=>{

html += `
<div class="date-group">

<div class="date-title">
📅 ${date}
</div>
`;

grouped[date]
.forEach(a=>{

html += `
<div class="activity-item">

<div>

<b>${a.activity}</b>

<br>

<small>
${a.minutes} mins
</small>

<br>

<small>
${a.notes}
</small>

</div>

<div>

+${a.xp} XP

</div>

</div>
`;

});

html += "</div>";

});

history.innerHTML = html;

}

// =======================
// BADGES
// =======================

function renderBadges(){

let badges = [];

if(xp >= 50)
badges.push("🏁 First Step");

if(xp >= 250)
badges.push("⚡ Productive");

if(xp >= 500)
badges.push("🔥 Warrior");

if(xp >= 1000)
badges.push("👑 Champion");

if(xp >= 2000)
badges.push("💎 Legend");

if(water >= 8)
badges.push("💧 Hydration Hero");

if(badges.length === 0){

badges.push(
"🏁 Start Your Journey"
);

}

document.getElementById(
"badges"
).innerHTML =

badges.map(
b => `<div class="badge">${b}</div>`
).join("");

}

// =======================
// CHART
// =======================

let chart;

function renderChart(){

const weeklyXP =
[0,0,0,0,0,0,0];

activities.forEach(a=>{

const day =
new Date(a.date).getDay();

weeklyXP[day] += a.xp;

});

const ctx =
document.getElementById("chart");

if(chart){

chart.destroy();

}

chart = new Chart(ctx,{

type:"bar",

data:{

labels:[
"Sun",
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat"
],

datasets:[{

label:"XP",

data:weeklyXP

}]

},

options:{

responsive:true,

maintainAspectRatio:false

}

});

}

// =======================
// TIMER
// =======================

let timer;
let timeLeft = 1500;

const display =
document.getElementById(
"timerDisplay"
);

function updateTimer(){

const mins =
Math.floor(timeLeft / 60);

const secs =
timeLeft % 60;

display.innerText =
`${String(mins).padStart(2,"0")}:${String(secs).padStart(2,"0")}`;

}

document
.getElementById("startTimer")
.addEventListener("click",()=>{

clearInterval(timer);

timer = setInterval(()=>{

if(timeLeft > 0){

timeLeft--;

updateTimer();

}

},1000);

});

document
.getElementById("pauseTimer")
.addEventListener("click",()=>{

clearInterval(timer);

});

document
.getElementById("resetTimer")
.addEventListener("click",()=>{

clearInterval(timer);

timeLeft = 1500;

updateTimer();

});

updateTimer();

// =======================
// MAIN
// =======================

function updateUI(){

updateLevel();

updateStats();

updateSummary();

updateStreak();

renderTimeline();

renderBadges();

renderChart();

}

// =======================
// START
// =======================

updateUI();