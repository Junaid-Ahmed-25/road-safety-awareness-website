const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");
if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", isOpen);
  });
}

const signs = [
  {name:"Stop",category:"regulatory",short:"Come to a complete stop.",action:"Stop at the line, check for traffic and pedestrians, and proceed only when safe.",shape:"stop",symbol:"STOP"},
  {name:"No Entry",category:"regulatory",short:"Vehicles must not enter.",action:"Do not enter this road from your direction. Find a permitted route.",shape:"circle",symbol:"−"},
  {name:"Speed Limit",category:"regulatory",short:"Maximum permitted speed.",action:"Keep your speed at or below the displayed limit and adjust for conditions.",shape:"circle",symbol:"50"},
  {name:"Pedestrian Crossing",category:"warning",short:"People may cross ahead.",action:"Slow down, watch carefully, and give pedestrians the right of way at the crossing.",shape:"triangle",symbol:"🚶"},
  {name:"Sharp Turn",category:"warning",short:"A sharp bend is ahead.",action:"Reduce speed before the turn and stay in your lane.",shape:"triangle",symbol:"↪"},
  {name:"School Ahead",category:"warning",short:"Children may be nearby.",action:"Slow down and be especially alert for children crossing the road.",shape:"triangle",symbol:"⚠"},
  {name:"Hospital",category:"information",short:"Medical facility nearby.",action:"Follow the direction or location information. Keep access routes clear.",shape:"info",symbol:"H"},
  {name:"Parking",category:"information",short:"Parking area available.",action:"Park only where permitted and follow any posted restrictions.",shape:"info",symbol:"P"},
  {name:"Fuel Station",category:"information",short:"Fuel services nearby.",action:"Use the indicated service area and follow its safety instructions.",shape:"info",symbol:"⛽"},
  {name:"Give Way",category:"regulatory",short:"Yield to other road users.",action:"Slow down and give priority to traffic on the main road when required.",shape:"triangle",symbol:"▽"},
  {name:"Slippery Road",category:"warning",short:"Road surface may be slippery.",action:"Avoid sudden braking or steering and leave extra distance.",shape:"triangle",symbol:"〰"},
  {name:"One Way",category:"regulatory",short:"Traffic moves in one direction.",action:"Travel only in the direction shown by the arrow.",shape:"info",symbol:"↑"}
];
const signsGrid=document.getElementById("signs-grid");
const signDetail=document.getElementById("sign-detail");
function renderSigns(category="all"){
  if(!signsGrid)return;
  signsGrid.innerHTML="";
  signs.filter(s=>category==="all"||s.category===category).forEach(sign=>{
    const card=document.createElement("button");card.className="sign-card";card.type="button";
    card.innerHTML=`<div class="sign-visual"><span class="sign-shape shape-${sign.shape}">${sign.symbol}</span></div><h3>${sign.name}</h3><p>${sign.short}</p><span class="category-tag">${sign.category}</span>`;
    card.addEventListener("click",()=>{signDetail.innerHTML=`<div class="detail-symbol">ⓘ</div><div><h3>${sign.name}</h3><p>${sign.action}</p></div>`;});
    signsGrid.appendChild(card);
  });
}
if(signsGrid){
  renderSigns();
  document.querySelectorAll(".filter-btn").forEach(button=>button.addEventListener("click",()=>{
    document.querySelectorAll(".filter-btn").forEach(b=>b.classList.remove("active"));
    button.classList.add("active");renderSigns(button.dataset.filter);
  }));
}
const questions=[
 {q:"What should you do at a STOP sign?",a:["Slow down only","Stop completely and check","Honk and continue"],correct:1,why:"A STOP sign requires a complete stop before proceeding safely."},
 {q:"Why should you wear a seat belt?",a:["It helps protect you in a collision","It makes the car faster","It is only for long trips"],correct:0,why:"Seat belts reduce the risk of serious injury in a crash."},
 {q:"What is the safest way to use a mobile phone while driving?",a:["Hold it below the steering wheel","Read messages at red lights","Do not use it while driving"],correct:2,why:"Phone distractions take attention away from the road."},
 {q:"Where should pedestrians cross when available?",a:["Between parked cars","At a marked crossing","Anywhere without looking"],correct:1,why:"Marked crossings help pedestrians cross in safer, predictable places."},
 {q:"What should you do when an emergency vehicle approaches with its siren?",a:["Make way safely as required","Race ahead of it","Stop in the middle of the road"],correct:0,why:"Give emergency vehicles a clear path without creating another hazard."},
 {q:"What does a speed-limit sign show?",a:["Suggested fuel level","Maximum permitted speed","Distance to the next city"],correct:1,why:"The number indicates the maximum speed permitted under the sign."},
 {q:"What should you do near a school crossing?",a:["Increase speed to pass quickly","Be alert and reduce speed","Use your horn continuously"],correct:1,why:"Children may cross unexpectedly, so drive slowly and carefully."},
 {q:"Before changing lanes, you should…",a:["Signal, check mirrors and blind spot","Turn without signaling","Only check the front"],correct:0,why:"Signaling and checking around your vehicle helps prevent collisions."}
];
const quizForm=document.getElementById("quiz-form");
const questionArea=document.getElementById("question-area");
if(quizForm&&questionArea){
  const progressLabel=document.getElementById("progress-label"),progressPercent=document.getElementById("progress-percent"),progressFill=document.getElementById("progress-fill"),result=document.getElementById("quiz-result"),submitBtn=document.getElementById("submit-btn");
  questionArea.innerHTML=questions.map((item,i)=>`<article class="question-card"><span class="question-number">QUESTION ${String(i+1).padStart(2,"0")}</span><h3>${item.q}</h3><div class="answers">${item.a.map((answer,j)=>`<label class="answer-option"><input type="radio" name="q${i}" value="${j}"><span>${answer}</span></label>`).join("")}</div></article>`).join("");
  const updateProgress=()=>{
    const answered=questions.filter((_,i)=>quizForm.querySelector(`input[name="q${i}"]:checked`)).length;
    const percent=Math.round(answered/questions.length*100);
    progressLabel.textContent=`${answered} OF ${questions.length} ANSWERED`;progressPercent.textContent=`${percent}%`;progressFill.style.width=`${percent}%`;
  };
  quizForm.addEventListener("change",updateProgress);
  quizForm.addEventListener("submit",event=>{
    event.preventDefault();
    const unanswered=questions.findIndex((_,i)=>!quizForm.querySelector(`input[name="q${i}"]:checked`));
    if(unanswered!==-1){questionArea.querySelectorAll(".question-card")[unanswered].scrollIntoView({behavior:"smooth",block:"center"});questionArea.querySelectorAll(".question-card")[unanswered].style.borderColor="#d9aa25";return;}
    let score=0;
    const review=questions.map((item,i)=>{const selected=Number(quizForm.querySelector(`input[name="q${i}"]:checked`).value);const correct=selected===item.correct;if(correct)score++;return `<div class="review-item"><strong class="${correct?"correct":"incorrect"}">${i+1}. ${correct?"Correct":"Not quite"}</strong><span>${item.why}</span></div>`;}).join("");
    result.hidden=false;result.innerHTML=`<p class="eyebrow">YOUR RESULT</p><h2>${score===questions.length?"Excellent work!":score>=5?"Good job!":"Keep learning!"}</h2><div class="score-number">${score} / ${questions.length}</div><p>${score===questions.length?"You answered every question correctly.":`You got ${score} out of ${questions.length}. Review the explanations below and try again.`}</p><div class="result-review">${review}</div><button type="button" class="button button-yellow restart-btn" id="restart-btn">Try again ↻</button>`;
    questionArea.classList.add("hidden");submitBtn.classList.add("hidden");result.scrollIntoView({behavior:"smooth",block:"start"});
    document.getElementById("restart-btn").addEventListener("click",()=>{quizForm.reset();questionArea.classList.remove("hidden");submitBtn.classList.remove("hidden");result.hidden=true;updateProgress();window.scrollTo({top:0,behavior:"smooth"});});
  });
}
