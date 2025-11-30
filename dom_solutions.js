/* ------------------------------
   DOM CHALLENGES SOLUTIONS (1–54)
   Each challenge = one function.
   They perform DOM actions ONLY
   when called from the HTML file.
--------------------------------*/

/************* A) SELECTORS *************/

function ch1_selectH1() {
  const h1a = document.getElementById("title");
  const h1b = document.querySelector("h1");
  const h1c = document.getElementsByTagName("h1")[0];
  console.log(h1a?.innerText, h1b?.innerText, h1c?.innerText);
}

function ch2_changeSecondParagraph() {
  const p = document.querySelectorAll("p")[1];
  if (p) p.textContent = "Updated paragraph!";
}

function ch3_changeItemColor() {
  document.querySelectorAll(".item").forEach(el => el.style.color = "blue");
}

function ch4_printUsernameValue() {
  const input = document.getElementById("username");
  console.log(input?.value);
}

function ch5_addBorderToButtons() {
  document.querySelectorAll("button").forEach(btn => {
    btn.style.border = "2px solid red";
  });
}

function ch6_selectFirstLi() {
  return document.querySelector("ul li:first-child");
}

function ch7_attributeSelector() {
  return document.querySelector('[data-id="5"]');
}

function ch8_checkTagName() {
  const el = document.querySelector(".check-tag");
  if (el) console.log(el.tagName);
}

/************* B) TEXT, HTML, STYLES *************/

function ch9_changeH2Text() {
  const h2 = document.querySelector("h2");
  if (h2) h2.textContent = "Welcome to DOM!";
}

function ch10_replaceDivHTML() {
  const d = document.querySelector("div.replace");
  if (d) d.innerHTML = "<strong>Hello</strong>";
}

function ch11_buttonBackground() {
  const btn = document.querySelector(".color-btn");
  if (btn) btn.style.background = "yellow";
}

function ch12_fontSizeParagraphs() {
  document.querySelectorAll("p").forEach(p => p.style.fontSize = "20px");
}

function ch13_addActiveClass() {
  const el = document.querySelector(".target");
  if (el) el.classList.add("active");
}

function ch14_toggleClass() {
  const el = document.querySelector(".toggle-target");
  if (el) el.classList.toggle("toggled");
}

function ch15_hideElement() {
  const el = document.querySelector(".hide-me");
  if (el) el.style.display = "none";
}

function ch16_setAttribute() {
  const img = document.querySelector("img.dynamic");
  if (img) img.src = "photo.jpg";
}

/************* C) EVENT LISTENERS *************/

function ch17_alertOnClick() {
  document.querySelector(".btn17").addEventListener("click", () => {
    alert("Button clicked!");
  });
}

function ch18_changeDivColorOnClick() {
  document.querySelector(".box18").addEventListener("click", function() {
    this.style.background = "lightgreen";
  });
}

function ch19_imageHover() {
  const img = document.querySelector(".img19");
  img.addEventListener("mouseover", () => img.style.transform = "scale(1.2)");
  img.addEventListener("mouseout", () => img.style.transform = "scale(1)");
}

function ch20_inputKeyup() {
  document.querySelector(".input20").addEventListener("keyup", e => {
    console.log(e.target.value);
  });
}

function ch21_formSubmitPrevent() {
  document.querySelector(".form21").addEventListener("submit", e => {
    e.preventDefault();
  });
}

function ch22_clickLiChangeBG() {
  document.querySelectorAll("li").forEach(li => {
    li.addEventListener("click", () => li.style.background = "yellow");
  });
}

function ch23_disableButtonOnClick() {
  const btn = document.querySelector(".btn23");
  btn.addEventListener("click", function() {
    this.disabled = true;
  });
}

function ch24_doubleClickBold() {
  const p = document.querySelector(".p24");
  p.addEventListener("dblclick", () => p.style.fontWeight = "bold");
}

function ch25_logEventTarget() {
  document.addEventListener("click", e => console.log(e.target));
}

function ch26_detectEnterKey() {
  document.addEventListener("keyup", e => {
    if (e.key === "Enter") console.log("Enter pressed");
  });
}

/************* D) DOM TRAVERSING *************/

function ch27_parentOfButton() {
  return document.querySelector("button")?.parentElement;
}

function ch28_listChildren() {
  const ul = document.querySelector("ul");
  return ul?.children;
}

function ch29_nextSibling(el) {
  return el.nextElementSibling;
}

function ch30_prevParagraph() {
  const p = document.querySelector("p.target30");
  return p?.previousElementSibling;
}

function ch31_printParentAndChildren() {
  document.addEventListener("click", e => {
    console.log("Parent:", e.target.parentElement);
    console.log("Children:", e.target.children);
  });
}

function ch32_navigateToRoot() {
  let node = document.querySelector(".child32");
  while (node) {
    console.log(node);
    if (node === document.body) break;
    node = node.parentElement;
  }
}

/************* E) CREATE ELEMENTS *************/

function ch33_createLi() {
  const li = document.createElement("li");
  li.textContent = "New item";
  document.querySelector("ul").appendChild(li);
}

function ch34_createButton() {
  const btn = document.createElement("button");
  btn.textContent = "Click Me";
  btn.addEventListener("click", () => alert("Created button clicked"));
  document.body.appendChild(btn);
}

function ch35_createDiv() {
  const d = document.createElement("div");
  const title = document.createElement("h3");
  title.textContent = "Title";
  const p = document.createElement("p");
  p.textContent = "Paragraph";
  d.append(title, p);
  document.body.appendChild(d);
}

function ch36_insertInputBefore() {
  const input = document.createElement("input");
  const target = document.querySelector(".target36");
  target.before(input);
}

function ch37_prependElement() {
  const el = document.createElement("p");
  el.textContent = "Prepended element";
  document.querySelector(".container37").prepend(el);
}

function ch38_notification() {
  const msg = document.createElement("div");
  msg.textContent = "Notification!";
  document.body.append(msg);
  setTimeout(() => msg.remove(), 3000);
}

function ch39_createCard() {
  const card = document.createElement("div");
  card.innerHTML = `
    <img src="https://via.placeholder.com/100">
    <h3>Card Title</h3>
    <p>Description text</p>
    <button>Buy</button>
  `;
  document.body.appendChild(card);
}

function ch40_cloneElement() {
  const el = document.querySelector(".clone-me");
  const clone = el.cloneNode(true);
  document.body.appendChild(clone);
}

/************* F) ADVANCED DOM *************/

function ch41_todoItem() {
  const div = document.createElement("div");
  div.innerHTML = `
    <span>Task</span>
    <button class="del">Delete</button>
    <button class="edit">Edit</button>
  `;
  div.querySelector(".del").onclick = () => div.remove();
  div.querySelector(".edit").onclick = () => {
    const txt = prompt("Edit task:");
    if (txt) div.querySelector("span").textContent = txt;
  };
  document.body.append(div);
}

function ch42_charCounter() {
  const input = document.querySelector(".text42");
  const counter = document.querySelector(".counter42");
  input.addEventListener("input", () => {
    counter.textContent = input.value.length;
  });
}

function ch43_highlightLi() {
  document.querySelectorAll("li").forEach(li => {
    li.addEventListener("click", () => {
      document.querySelectorAll("li").forEach(x => x.classList.remove("active"));
      li.classList.add("active");
    });
  });
}

function ch44_dropdown() {
  const title = document.querySelector(".drop-title");
  const content = document.querySelector(".drop-content");
  title.onclick = () => content.classList.toggle("open");
}

function ch45_darkMode() {
  document.body.classList.toggle("dark");
}

function ch46_tableFromData(data) {
  const table = document.createElement("table");
  data.forEach(obj => {
    const row = document.createElement("tr");
    Object.values(obj).forEach(val => {
      const td = document.createElement("td");
      td.textContent = val;
      row.appendChild(td);
    });
    table.appendChild(row);
  });
  document.body.append(table);
}

function ch47_productList(products) {
  const container = document.querySelector(".products");
  const details = document.querySelector(".details");
  products.forEach(p => {
    const item = document.createElement("div");
    item.textContent = p.name;
    item.onclick = () => details.textContent = p.description;
    container.appendChild(item);
  });
}

function ch48_imageSlider(images) {
  let i = 0;
  const img = document.querySelector(".slider-img");
  img.src = images[0];
  document.querySelector(".next").onclick = () => {
    i = (i+1) % images.length;
    img.src = images[i];
  };
  document.querySelector(".prev").onclick = () => {
    i = (i-1+images.length) % images.length;
    img.src = images[i];
  };
}

function ch49_formValidation() {
  document.querySelector(".form49").addEventListener("submit", e => {
    document.querySelectorAll(".form49 input").forEach(input => {
      if (!input.value.trim()) {
        input.style.border = "2px solid red";
        e.preventDefault();
      }
    });
  });
}

function ch50_faqAccordion() {
  document.querySelectorAll(".q").forEach(q => {
    q.onclick = () => q.nextElementSibling.classList.toggle("show");
  });
}

/************* BONUS *************/

function ch51_clickCounter() {
  let count = 0;
  const btn = document.querySelector(".btn51");
  const out = document.querySelector(".count51");
  btn.onclick = () => {
    out.textContent = ++count;
  };
}

function ch52_shoppingList() {
  const inp = document.querySelector(".inp52");
  const list = document.querySelector(".list52");
  document.querySelector(".add52").onclick = () => {
    const li = document.createElement("li");
    li.textContent = inp.value;
    li.onclick = () => li.classList.toggle("done");
    const del = document.createElement("button");
    del.textContent = "X";
    del.onclick = () => li.remove();
    li.appendChild(del);
    list.appendChild(li);
  };
}

function ch53_intervalAnimation() {
  const box = document.querySelector(".box53");
  let x = 0;
  setInterval(() => {
    box.style.marginLeft = x++ + "px";
  }, 30);
}

function ch54_tabs() {
  const tabs = document.querySelectorAll(".tab");
  const contents = document.querySelectorAll(".content");
  tabs.forEach((tab,i) => {
    tab.onclick = () => {
      contents.forEach(c => c.style.display = "none");
      contents[i].style.display = "block";
    };
  });
}
