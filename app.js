let students = [];
let chart;

// 📞 telefon
const phoneInput = document.getElementById("phone");
phoneInput.addEventListener("input", () => {
    phoneInput.value = phoneInput.value.replace(/[^0-9+]/g, "");

    if (!phoneInput.value.startsWith("+998")) {
        phoneInput.value = "+998";
    }
});

// 👤 ism
document.getElementById("name").addEventListener("input", (e) => {
    e.target.value = e.target.value.replace(/[0-9]/g, "");
});

// 👨‍🏫 Mentor
document.getElementById("mentor").addEventListener("input", (e) => {
    e.target.value = e.target.value.replace(/[0-9]/g, "");
});

// 🎂 Yosh
function calculateAge(birth) {
    if (!birth) return 0;

    const today = new Date();
    const b = new Date(birth);

    let age = today.getFullYear() - b.getFullYear();
    const m = today.getMonth() - b.getMonth();

    if (m < 0 || (m === 0 && today.getDate() < b.getDate())) {
        age--;
    }

    return age;
}

// ➕ qo‘shish
function handleSubmit() {

    const name = document.getElementById("name").value.trim();
    const mentor = document.getElementById("mentor").value.trim();
    const birth = document.getElementById("birth").value;
    const phone = document.getElementById("phone").value;

    if (!name || !mentor || !birth) {
        alert("Maydonlarni to‘ldiring!");
        return;
    }

    if (phone.length < 13) {
        alert("Telefon noto‘g‘ri!");
        return;
    }

    const student = {
        name,
        mentor,
        gender: document.getElementById("gender").value,
        birth,
        subject: document.getElementById("subject").value,
        time: document.getElementById("time").value,
        days: document.getElementById("days").value,
        payment: document.getElementById("payment").value,
        debt: Number(document.getElementById("debt").value) || 0,
        phone
    };

    student.age = calculateAge(student.birth);

    students.push(student);

    renderStudents();
    updateChart();

    document.getElementById("courseForm")?.reset();
    phoneInput.value = "+998" ;
}

// 🗑 o‘chirish
function deleteStudent(i) {
    students.splice(i, 1);
    renderStudents();
    updateChart();
}

// 📋 chiqarish
function renderStudents() {

    const list = document.getElementById("list");
    list.innerHTML = "";

    students.forEach((s, i) => {

        const div = document.createElement("div");
        div.className = "card";

        const debtClass = s.debt > 0 ? "red" : "green";

        div.innerHTML = `
            <div class="card-left">
                <strong>${s.name}</strong> (${s.age} yosh)
                <span>${s.gender} | ${s.subject}</span>
                <span> ${s.mentor}</span>
            </div>

            <div class="card-right">
                <div>To'lov narxi.  ${s.payment} so‘m</div> 
                <div class="${debtClass}">
                    Qarz miqdori.  ${s.debt} so‘m
                </div>
                <div>Telfon raqam.  ${s.phone}</div>
                <button onclick="deleteStudent(${i})">🗑</button>
            </div>
        `;

        list.appendChild(div);
    });
}

//  chart
function updateChart() {

    const data = {};

    students.forEach(s => {
        data[s.subject] = (data[s.subject] || 0) + 1;
    });

    const ctx = document.getElementById("chart").getContext("2d");

    if (chart) {
        chart.destroy();
    }

    chart = new Chart(ctx, {
        type: "bar",
        data: {
            labels: Object.keys(data),
            datasets: [{
                label: "O‘quvchilar",
                data: Object.values(data)
            }]
        }
    });
}