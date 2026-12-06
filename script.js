
const students = [
  {
    id: "20260001",
    name: "김민지",
    grades: [
      { subject: "빅데이터알고리즘", credit: 3, grade: "A+" },
      { subject: "데이터베이스", credit: 3, grade: "A0" },
      { subject: "인공지능개론", credit: 3, grade: "B+" },
      { subject: "통계학", credit: 3, grade: "A+" }
    ]
  },
  {
    id: "20260002",
    name: "이준호",
    grades: [
      { subject: "빅데이터알고리즘", credit: 3, grade: "B+" },
      { subject: "데이터베이스", credit: 3, grade: "A0" },
      { subject: "인공지능개론", credit: 3, grade: "B0" }
    ]
  }
];

const gradePoints = {
  "A+": 4.5, "A0": 4.0,
  "B+": 3.5, "B0": 3.0,
  "C+": 2.5, "C0": 2.0,
  "D+": 1.5, "D0": 1.0, "F": 0
};

document.getElementById("searchBtn").onclick = function() {
  const id = document.getElementById("studentId").value.trim();
  const name = document.getElementById("studentName").value.trim();
  const message = document.getElementById("message");
  const result = document.getElementById("result");

  result.classList.add("hidden");

  if (!id || !name) {
    message.textContent = "학번과 이름을 모두 입력해주세요.";
    return;
  }

  const student = students.find(s => s.id === id && s.name === name);

  if (!student) {
    message.textContent = "일치하는 학생 정보가 없습니다.";
    return;
  }

  message.textContent = "";
  document.getElementById("resultId").textContent = student.id;
  document.getElementById("resultName").textContent = student.name;

  const tbody = document.getElementById("gradeTable");
  tbody.innerHTML = "";

  let credits = 0;
  let totalPoints = 0;

  student.grades.forEach(g => {
    const row = document.createElement("tr");
    [g.subject, g.credit, g.grade].forEach(value => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    });
    tbody.appendChild(row);

    credits += g.credit;
    totalPoints += gradePoints[g.grade] * g.credit;
  });

  document.getElementById("totalCredits").textContent = credits;
  document.getElementById("gpa").textContent =
    (totalPoints / credits).toFixed(2);

  result.classList.remove("hidden");
};

document.getElementById("resetBtn").onclick = function() {
  document.getElementById("studentId").value = "";
  document.getElementById("studentName").value = "";
  document.getElementById("message").textContent = "";
  document.getElementById("result").classList.add("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
};
