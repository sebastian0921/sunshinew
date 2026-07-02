console.log("CINEMATIC VERSION RUNNING");

const words = ["SHINE", "SMILE", "PEARL", "WORLD"];

/* ROMANTIC MESSAGE SYSTEM */
const messages = [
`You are my sunshine in ways you’ll never fully understand.

Even when you call me your loser…
I still end up smiling.

Because somehow, you feel like home.`,

`Your smile is something I think about more than I should.

Not because it’s perfect…

but because it makes everything around me feel softer.`,

`You once told me you loved pearls.

I never forgot that.

Because I remember everything about you…
even the small things.`,

`Somewhere along the way…

you didn’t slowly become my world.

You just already were.`
];

/* FINAL LETTER */
const finalLetter = `
My Sunshine,

This wasn’t just a project.

It became a memory.

Every word was another way of telling you what I don’t always say out loud.

You matter to me.

More than I show.

More than I explain.

You bring calm into everything chaotic in my life.

And I’ll always appreciate that.

You’ll always be my sunshine.

And I’ll always be your loser.

❤️
`;

let current = 0;

/* INIT */
window.addEventListener("DOMContentLoaded", () => {
  document.getElementById("beginBtn").onclick = start;
  document.getElementById("guessBtn").onclick = guess;
  document.getElementById("hintBtn").onclick = hint;
  document.getElementById("nextBtn").onclick = next;

  spawnEffects();
});

/* SCREEN SWITCH */
function show(id){
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

/* START */
function start(){
  current = 0;
  show("game");
  render();
}

/* BOARD */
function render(){
  const board = document.getElementById("board");
  board.innerHTML = "";

  words.forEach((w,i)=>{
    const row = document.createElement("div");
    row.className = "word-row";

    for(let j=0;j<5;j++){
      const cell = document.createElement("div");
      cell.textContent = i < current ? w[j] : "□";
      row.appendChild(cell);
    }

    board.appendChild(row);
  });

  document.getElementById("progress").innerText =
    `Memory ${current+1}/4`;
}

/* GUESS */
function guess(){
  const val = document.getElementById("guessInput").value.toUpperCase();

  if(val !== words[current]){
    shake();
    return;
  }

  showMessage();
}

/* MESSAGE */
function showMessage(){
  show("message");

  const card = document.querySelector("#message .glass");

  card.animate([
    { transform: "scale(1)" },
    { transform: "scale(1.08)" },
    { transform: "scale(1)" }
  ], { duration: 300 });

  document.getElementById("wordTitle").innerText = words[current];

  const text = document.getElementById("msgText");
  typeMessage(messages[current], text);
}

/* TYPEWRITER (FIXED - NO MUSH EVER) */
function typeMessage(msg, el){
  el.innerHTML = "";
  let i = 0;

  const interval = setInterval(() => {
    const ch = msg[i];

    if(ch === "\n") el.innerHTML += "<br>";
    else el.innerHTML += ch;

    i++;

    if(i >= msg.length){
      clearInterval(interval);
    }
  }, 26);
}

/* NEXT */
function next(){
  current++;

  if(current >= words.length){
    end();
    return;
  }

  show("game");
  render();
}

/* HINT (CINEMATIC UPGRADE FIXED) */
function hint(){

  const hints = [
`It feels like something you give me without realizing… every time you smile.`,

`It’s the feeling you leave behind when you’re not around.`,

`It’s something rare about you… the kind of thing I noticed early and never forgot.`,

`It’s everything I didn’t know I was building my world around.`
  ];

  const hintBox = document.getElementById("hintText");

  hintBox.classList.remove("show");
  hintBox.innerHTML = "";

  let text = hints[current];
  let i = 0;

  const interval = setInterval(() => {
    hintBox.innerHTML += text[i];
    i++;

    if(i >= text.length){
      clearInterval(interval);

      setTimeout(() => {
        hintBox.classList.add("show");
      }, 100);
    }
  }, 18);
}

/* FINAL */
function end(){
  show("final");

  const box = document.getElementById("typed");
  box.innerHTML = "";

  let i = 0;

  const interval = setInterval(() => {
    box.innerHTML += finalLetter[i];
    i++;
    if(i >= finalLetter.length) clearInterval(interval);
  }, 28);
}

/* EFFECTS */
function spawnEffects(){
  const petals = document.getElementById("petals");
  const particles = document.getElementById("particles");

  for(let i=0;i<28;i++){
    const p = document.createElement("div");
    p.className = "petal";
    p.style.left = Math.random()*100 + "vw";
    p.style.animationDuration = (4 + Math.random()*6) + "s";
    petals.appendChild(p);
  }

  for(let i=0;i<22;i++){
    const p = document.createElement("div");
    p.className = "particle";
    p.style.left = Math.random()*100 + "vw";
    p.style.top = Math.random()*100 + "vh";
    particles.appendChild(p);
  }
}

/* SHAKE */
function shake(){
  const g = document.getElementById("game");
  g.style.transform = "translateX(-6px)";
  setTimeout(()=>g.style.transform="translateX(6px)",80);
  setTimeout(()=>g.style.transform="translateX(0)",160);
}