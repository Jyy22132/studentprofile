// PART 2 - Student JavaScript Object
const student = {
    firstName: "Jayvin",
    lastName: "Narag",
    age: 19,
    course: "Bachelor of Science in Information Technology (BSIT)",
    studentID: "2024-05540",
    gender: "Male",
    dob: "October 29, 2006",
    civilStatus: "Single",
    nationality: "Filipino",
    address: "D.Alario, Laoac, Pangasinan, Philippines",
    contact: "0992-506-2941",
    email: "naragjayvin@gmail.com",
    yearLevel: 2,
    section: "IT-2J",
    emergencyContact: "0977-697-7869",
    subjects: [
        "PATHFIT 4 - Sports",
        "IT ELEC 1 - IT Elective 1 (Web System and Technologies)",
        "INSTI 1 - Life and Work of Carlos Bulosan",
        "MS 102 - Quantitative Methods",
        "IPT 101 - Integrative Programming and Technologies 1",
        "INSTI 2 - Moral Issues and Concerns in Contemporary Living",
        "GE ELEC 3 - Reading Visual Art",
        "NET 101 - Networking 1",
        "IM 101 - Advance Database Systems"
    ],
    grade: 85
};

let currentGrade = student.grade;
let mathGrade = 85; // For math calculations (READ-ONLY)

// ✅ NEW: Hide Update Math Button Function
function hideUpdateMathElements() {
    // Hide "Update Math" button by ID
    const updateMathBtn = document.getElementById('updateMathBtn');
    if (updateMathBtn) updateMathBtn.remove();
    
    // Hide by class
    document.querySelectorAll('.update-math-btn, .math-update-btn, .math-controls button').forEach(btn => {
        btn.remove();
    });
    
    // Hide entire math controls container
    const mathControls = document.querySelector('.math-controls');
    if (mathControls) mathControls.style.display = 'none';
}

// PART 8 - Date Object (Live Clock)
function updateDateTime() {
    const now = new Date();
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        timeZoneName: 'short'
    };
    document.getElementById('currentDateTime').textContent = now.toLocaleDateString('en-US', options);
}

// PART 3 - Display Student Information
function displayStudentInfo() {
    document.getElementById('fullName').textContent = `${student.firstName} ${student.lastName}`;
    document.getElementById('studentID').textContent = student.studentID;
    document.getElementById('course').textContent = student.course;
    document.getElementById('age').textContent = student.age;
    document.getElementById('dob').textContent = student.dob;
    document.getElementById('civilStatus').textContent = student.civilStatus;
    document.getElementById('nationality').textContent = student.nationality;
    document.getElementById('contact').textContent = student.contact;
    document.getElementById('email').textContent = student.email;
    document.getElementById('address').textContent = student.address;
    document.getElementById('section').textContent = student.section;
    document.getElementById('emergencyContact').textContent = student.emergencyContact;
}

// PART 4 - Subjects List using Loop
function displaySubjects() {
    const subjectsList = document.getElementById('subjectsList');
    subjectsList.innerHTML = '';
    
    const subjectIcons = [
        'fa-dumbbell', 'fa-globe', 'fa-book', 'fa-calculator',
        'fa-code', 'fa-balance-scale', 'fa-palette', 
        'fa-network-wired', 'fa-database'
    ];
    
    student.subjects.forEach((subject, index) => {
        const subjectDiv = document.createElement('div');
        subjectDiv.className = 'subject-card';
        subjectDiv.innerHTML = `
            <i class="fas ${subjectIcons[index % subjectIcons.length]}"></i>
            <div>${subject}</div>
        `;
        subjectsList.appendChild(subjectDiv);
    });
    
    document.getElementById('totalSubjects').textContent = student.subjects.length;
}

// PART 6 - Switch Statement for Year Level
function displayYearLevel() {
    let yearText;
    switch(student.yearLevel) {
        case 1: yearText = "Freshman"; break;
        case 2: yearText = "Sophomore"; break;
        case 3: yearText = "Junior"; break;
        case 4: yearText = "Senior"; break;
        default: yearText = "Unknown";
    }
    document.getElementById('yearLevelDisplay').textContent = yearText;
}

// PART 5 - Grade Evaluation using IF ELSE
function evaluateGrade(grade = currentGrade) {
    const gradeValue = parseInt(grade) || 0;
    currentGrade = gradeValue;
    
    const resultElement = document.getElementById('gradeResult');
    const gradeInput = document.getElementById('gradeInput');
    
    gradeInput.value = gradeValue;
    
    const result = gradeValue >= 75 ? "PASSED" : "FAILED";
    
    resultElement.textContent = result;
    resultElement.className = `stat-value grade-badge ${result.toLowerCase()}`;
    
    resultElement.style.transform = 'scale(1.1)';
    setTimeout(() => {
        resultElement.style.transform = 'scale(1)';
    }, 200);
}

// ✅ PART 9 - READ-ONLY Math Object (NO "Update Math")
function getGradeFromQuery() {
    const urlParams = new URLSearchParams(window.location.search);
    return parseInt(urlParams.get('grade')) || currentGrade || student.grade;
}

function calculateMathOperations(grade) {
    mathGrade = grade;
    
    // Update grade display (READ-ONLY - NO Update Math button)
    const mathGradeDisplay = document.getElementById('mathGradeDisplay');
    const mathGradeInput = document.getElementById('mathGradeInput');
    
    if (mathGradeDisplay) mathGradeDisplay.textContent = grade;
    if (mathGradeInput) {
        mathGradeInput.value = grade;
        mathGradeInput.disabled = true;
        mathGradeInput.style.backgroundColor = '#f8f9fa';
        mathGradeInput.style.cursor = 'not-allowed';
    }
    
    // HIDE ANY "Update Math" elements
    hideUpdateMathElements();
    
    // Math calculations
    const roundInput = (grade / 10).toFixed(1);
    document.getElementById('roundInput').textContent = roundInput;
    document.getElementById('mathRound').textContent = Math.round(grade / 10);
    
    document.getElementById('sqrtInput').textContent = grade;
    document.getElementById('mathSqrt').textContent = Math.sqrt(grade).toFixed(1);
    
    document.getElementById('powInput').textContent = grade;
    document.getElementById('powExp').textContent = '0.5';
    document.getElementById('mathPow').textContent = Math.pow(grade, 0.5).toFixed(1);
    
    // Visual feedback
    const techCard = document.querySelector('.tech-card');
    if (techCard) {
        techCard.classList.add('math-grade-changed');
        setTimeout(() => techCard.classList.remove('math-grade-changed'), 600);
    }
}

// ENHANCED: Grade-dependent Math Operations (READ-ONLY)
function displayMathOperations() {
    const initialGrade = getGradeFromQuery();
    calculateMathOperations(initialGrade);
}

// PART 7 - Show Summary
function showStudentSummary() {
    const totalSubjects = student.subjects.length;
    const yearLevelText = document.getElementById('yearLevelDisplay').textContent;
    
    alert(`
🎓 STUDENT SUMMARY 🎓
👤 ${student.firstName} ${student.lastName}
🎓 ${student.course}
📚 ${yearLevelText} | 📖 ${totalSubjects} subjects
📊 Grade: ${currentGrade} (${currentGrade >= 75 ? 'PASSED' : 'FAILED'})
🧮 Math: round(${currentGrade/10})=${Math.round(currentGrade/10)}, sqrt=${Math.sqrt(currentGrade).toFixed(1)}
🆔 ${student.studentID} | 📧 ${student.email}
    `);
}

// PART 10 - Change Theme
function toggleTheme() {
    document.body.classList.toggle('light-theme');
    const icon = document.getElementById('changeThemeBtn')?.querySelector('i');
    if (icon) icon.className = document.body.classList.contains('light-theme') ? 'fas fa-sun' : 'fas fa-moon';
}

// Grade Input Handler (MAIN CONTROL)
function setupGradeInput() {
    const gradeInput = document.getElementById('gradeInput');
    const updateBtn = document.getElementById('updateGradeBtn');
    
    if (gradeInput) {
        gradeInput.addEventListener('input', function(e) {
            let value = parseInt(e.target.value);
            if (isNaN(value) || value < 0) value = 0;
            if (value > 100) value = 100;
            e.target.value = value;
            evaluateGrade(value);
            calculateMathOperations(value); // Syncs math (read-only)
        });
    }
    
    if (updateBtn) {
        updateBtn.addEventListener('click', function() {
            const gradeValue = parseInt(gradeInput?.value || 0);
            evaluateGrade(gradeValue);
            student.grade = gradeValue;
            calculateMathOperations(gradeValue);
        });
    }
}

// Print Functionality
function setupPrintFunctionality() {
    const printBtn = document.getElementById('printBtn');
    if (printBtn) {
        printBtn.addEventListener('click', function() {
            const printContainer = document.querySelector('.container')?.cloneNode(true);
            if (!printContainer) return;
            
            // Hide buttons & controls
            printContainer.querySelectorAll('.action-buttons, .update-btn, .math-controls, .grade-input-group').forEach(el => el.remove());
            
            // Replace inputs with values
            printContainer.querySelectorAll('input').forEach(input => {
                input.replaceWith(document.createTextNode(input.value));
            });
            
            const printWindow = window.open('', '_blank');
            printWindow.document.write(`
                <!DOCTYPE html>
                <html><head>
                    <title>Student Profile - ${student.firstName} ${student.lastName}</title>
                    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
                    <style>
                        body { font-family: 'Inter', sans-serif; margin: 40px; background: white; color: black; line-height: 1.6; }
                        .container { max-width: 800px; margin: 0 auto; }
                        .stat-value { font-size: 1.8rem; font-weight: 700; }
                        .grade-badge.passed { background: #d4edda; color: #155724; padding: 10px 20px; border-radius: 25px; }
                        .grade-badge.failed { background: #f8d7da; color: #721c24; padding: 10px 20px; border-radius: 25px; }
                        @media print { body { padding: 20px; } }
                    </style>
                </head><body>${printContainer.innerHTML}</body></html>
            `);
            printWindow.document.close();
            printWindow.print();
            printWindow.close();
        });
    }
}

// 🟢 PERFECT INITIALIZATION - NO "Update Math"
document.addEventListener('DOMContentLoaded', function() {
    // Display all info
    displayStudentInfo();
    displaySubjects();
    displayYearLevel();
    evaluateGrade(student.grade);
    displayMathOperations();
    
    // 🛑 PERMANENTLY REMOVE "Update Math" BUTTON/TEXT
    hideUpdateMathElements();
    
    // Setup event listeners
    updateDateTime();
    setInterval(updateDateTime, 1000);
    
    document.getElementById('showSummaryBtn')?.addEventListener('click', showStudentSummary);
    document.getElementById('changeThemeBtn')?.addEventListener('click', toggleTheme);
    
    setupGradeInput();
    setupPrintFunctionality();
    
    // Fade-in animation
    document.querySelectorAll('.stat-card, .detail-card, .subject-card, .tech-card').forEach((el, index) => {
        el.style.animationDelay = `${index * 0.1}s`;
        el.classList.add('fade-in');
    });
});