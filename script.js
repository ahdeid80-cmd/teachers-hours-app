let institutes = JSON.parse(localStorage.getItem("institutes") || "[]");
let lessons = JSON.parse(localStorage.getItem("lessons") || "[]");

const instForm = document.getElementById("institute-form");
const instList = document.getElementById("institutes-list");
const lessonForm = document.getElementById("lesson-form");
const lessonInst = document.getElementById("lesson-inst");
const lessonsTable = document.querySelector("#lessons-table tbody");
const summaryTable = document.querySelector("#summary-table tbody");
const officialHours = document.getElementById("official-hours");
const officialTotal = document.getElementById("official-total");
const allHours = document.getElementById("all-hours");
const allTotal = document.getElementById("all-total");

function saveData() {
  localStorage.setItem("institutes", JSON.stringify(institutes));
  localStorage.setItem("lessons", JSON.stringify(lessons));
}

function renderInstitutes() {
  instList.innerHTML = "";
  lessonInst.innerHTML = `<option disabled selected>اختر المعهد</option>`;
  institutes.forEach((inst, i) => {
    const li = document.createElement("li");
    li.textContent = `${inst.name} - ${inst.rate} ${inst.currency}`;
    instList.appendChild(li);
    const opt = document.createElement("option");
    opt.value = i;
    opt.textContent = inst.name;
    lessonInst.appendChild(opt);
  });
}

function renderLessons() {
  lessonsTable.innerHTML = "";
  lessons.forEach(l => {
    const inst = institutes[l.instIndex];
    const amount = l.hours * inst.rate;
    const row = `<tr>
      <td>${l.date}</td>
      <td>${inst.name}</td>
      <td>${l.type}</td>
      <td>${l.hours}</td>
      <td>${amount} ${inst.currency}</td>
    </tr>`;
    lessonsTable.innerHTML += row;
  });
}

function renderSummary() {
  summaryTable.innerHTML = "";
  const summary = {};
  let totalHours = 0, totalLBP = 0, totalUSD = 0;
  let offHours = 0, offTotal = 0;

  lessons.forEach(l => {
    const inst = institutes[l.instIndex];
    const key = inst.name;
    if (!summary[key]) {
      summary[key] = {hours: 0, amount: 0, type: inst.official ? "رسمي" : "خاص", currency: inst.currency};
    }
    summary[key].hours += Number(l.hours);
    summary[key].amount += l.hours * inst.rate;

    totalHours += Number(l.hours);
    if (inst.official) {
      offHours += Number(l.hours);
      offTotal += l.hours * inst.rate;
      totalLBP += l.hours * inst.rate;
    } else {
      totalUSD += l.hours * inst.rate;
    }
  });

  Object.keys(summary).forEach(k => {
    const s = summary[k];
    const row = `<tr>
      <td>${k}</td>
      <td>${s.type}</td>
      <td>${s.hours}</td>
      <td>${s.amount} ${s.currency}</td>
    </tr>`;
    summaryTable.innerHTML += row;
  });

  officialHours.textContent = offHours;
  officialTotal.textContent = `${offTotal} LBP`;
  allHours.textContent = totalHours;
  allTotal.textContent = `${totalLBP} LBP + ${totalUSD} USD`;
}

// إضافة معهد
instForm.addEventListener("submit", e => {
  e.preventDefault();
  institutes.push({
    name: document.getElementById("inst-name").value,
    rate: Number(document.getElementById("inst-rate").value),
    currency: document.getElementById("inst-currency").value,
    official: document.getElementById("inst-official").checked
  });
  saveData();
  instForm.reset();
  renderInstitutes();
});

// إضافة حصة
lessonForm.addEventListener("submit", e => {
  e.preventDefault();
  lessons.push({
    date: document.getElementById("lesson-date").value,
    type: document.getElementById("lesson-type").value,
    instIndex: document.getElementById("lesson-inst").value,
    hours: Number(document.getElementById("lesson-hours").value)
  });
  saveData();
  lessonForm.reset();
  renderLessons();
  renderSummary();
});

// تحميل البيانات
renderInstitutes();
renderLessons();
renderSummary();
