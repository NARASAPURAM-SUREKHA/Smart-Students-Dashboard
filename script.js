let notes=JSON.parse(localStorage.getItem("notes"))||[];
let tasks=JSON.parse(localStorage.getItem("tasks"))||[];
let attendance=JSON.parse(localStorage.getItem("attendance"))||[];
let timetable=JSON.parse(localStorage.getItem("tt"))||[];

function save(){
localStorage.setItem("notes",JSON.stringify(notes));
localStorage.setItem("tasks",JSON.stringify(tasks));
localStorage.setItem("attendance",JSON.stringify(attendance));
localStorage.setItem("tt",JSON.stringify(timetable));
updateDashboard();
}

function showSection(id){
document.querySelectorAll(".section").forEach(s=>s.classList.remove("active"));
document.getElementById(id).classList.add("active");
}

function updateDashboard(){
noteCount.innerText=notes.length;
taskCount.innerText=tasks.length;
subjectCount.innerText=attendance.length;
showRecentNotes();
showPendingTasks();
}

function showRecentNotes(){
recentNotes.innerHTML="";
notes.slice(-3).reverse().forEach(n=>{
recentNotes.innerHTML+=`<div class="card">${n.title}</div>`;
});
}

function showPendingTasks(){
pendingTasks.innerHTML="";
tasks.filter(t=>!t.done).slice(-3).reverse().forEach(t=>{
pendingTasks.innerHTML+=`<div class="card">${t.text}</div>`;
});
}

/* NOTES */
function addNote(){
let title=noteTitle.value.trim();
if(notes.some(n=>n.title===title)) return alert("Unique title!");
notes.push({title,text:noteText.value,p:notePriority.value,done:false});
renderNotes();save();
}
function renderNotes(){
notesList.innerHTML="";
notes.forEach((n,i)=>{
notesList.innerHTML+=`
<div class="card ${n.done?'completed':''}">
<b>${n.title}</b> (${n.p})
<p>${n.text}</p>
<button onclick="toggleNote(${i})">Complete</button>
<button onclick="deleteNote(${i})">Delete</button>
</div>`;
});
}
function toggleNote(i){notes[i].done=!notes[i].done;renderNotes();save();}
function deleteNote(i){notes.splice(i,1);renderNotes();save();}

/* TASKS */
function addTask(){
let t=taskInput.value.trim();
if(tasks.some(x=>x.text===t)) return alert("Unique task!");
tasks.push({text:t,p:taskPriority.value,done:false});
renderTasks();save();
}
function renderTasks(){
taskList.innerHTML="";
tasks.forEach((t,i)=>{
taskList.innerHTML+=`
<div class="card ${t.done?'completed':''}">
${t.text} (${t.p})
<button onclick="toggleTask(${i})">Complete</button>
<button onclick="deleteTask(${i})">Delete</button>
</div>`;
});
}
function toggleTask(i){tasks[i].done=!tasks[i].done;renderTasks();save();}
function deleteTask(i){tasks.splice(i,1);renderTasks();save();}

/* ATTENDANCE */
function addAttendance(){
attendance.push({sub:subName.value,att:Number(attended.value),tot:Number(total.value)});
renderAttendance();save();
}
function renderAttendance(){
attendanceList.innerHTML="";
let A=0,T=0;
attendance.forEach((a,i)=>{
let p=(a.att/a.tot*100).toFixed(1);
A+=a.att;T+=a.tot;
attendanceList.innerHTML+=`<div class="card">${a.sub} : ${p}%
<button onclick="attendance.splice(${i},1);renderAttendance();save()">Delete</button></div>`;
});
overall.innerText="Overall: "+((A/T)*100||0).toFixed(1)+"%";
}

/* TIMETABLE */
function addTT(){
if(timetable.some(x=>x.date===date.value && x.time===time.value)) return alert("Slot exists!");
timetable.push({date:date.value,time:time.value,sub:subjectTT.value});
renderTT();save();
}
function renderTT(){
ttList.innerHTML="";
timetable.forEach((t,i)=>{
ttList.innerHTML+=`<div class="card">${t.date} ${t.time} - ${t.sub}
<button onclick="timetable.splice(${i},1);renderTT();save()">Delete</button></div>`;
});
}

/* TIMER */
let sec=0,interval=null;
function startTimer(){if(interval)return;interval=setInterval(()=>{sec++;timer.innerText=new Date(sec*1000).toISOString().substr(14,5)},1000)}
function pauseTimer(){clearInterval(interval);interval=null;}
function resetTimer(){pauseTimer();sec=0;timer.innerText="00:00";}

function toggleDark(){document.body.classList.toggle("dark");}

function exportData(){
let blob=new Blob([JSON.stringify({notes,tasks,attendance,timetable},null,2)],{type:"application/json"});
let a=document.createElement("a");
a.href=URL.createObjectURL(blob);
a.download="student-data.json";
a.click();
}

renderNotes();renderTasks();renderAttendance();renderTT();updateDashboard();