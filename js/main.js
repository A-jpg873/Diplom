// ==================== ДЕРЕКҚОР ====================

// Админдер
let admins = [
    { id: 1, name: "Басты Администратор", email: "admin@university.kz", password: "admin123", role: "super_admin", lastLogin: null },
    { id: 2, name: "Жүйе Администраторы", email: "system@university.kz", password: "system123", role: "admin", lastLogin: null }
];

// Мұғалімдер (4 мұғалім)
let teachers = [
    { id: 1, name: "Сыдыкова А.Е.", email: "a.sydykova@university.kz", password: "teacher123", subject: "Мобильді қосымша әзірлеу", cabinet: "904", phone: "+77772223344", status: "active" },
    { id: 2, name: "Смаилова А.М.", email: "a.smailova@university.kz", password: "teacher123", subject: "Web бағдарламалау", cabinet: "905", phone: "+77773334455", status: "active" },
    { id: 3, name: "Ізбасар Р.Б.", email: "r.izbasar@university.kz", password: "teacher123", subject: "Микроконтроллерлеу", cabinet: "903", phone: "+77771112233", status: "active" },
    { id: 4, name: "Аманкелді Д.Қ.", email: "d.amankeldi@university.kz", password: "teacher123", subject: "Бұлтты есептеу", cabinet: "906", phone: "+77774445566", status: "active" }
];

// Студенттер (24 студент - әр топта 3 студенттен)
let students = [
    // === ТОП 301 (РПО - қазақ тобы) ===
    { id: 1, name: "Айбек Серік", email: "aibek.serik@student.university.kz", course: "3", group: "301", password: "student123", status: "active", totalAttendance: 5 },
    { id: 2, name: "Нұрлан Болат", email: "nurlan.bolat@student.university.kz", course: "3", group: "301", password: "student123", status: "active", totalAttendance: 4 },
    { id: 3, name: "Аружан Мұрат", email: "aruzhan.murat@student.university.kz", course: "3", group: "301", password: "student123", status: "active", totalAttendance: 6 },
    
    // === ТОП 302 (РПО - орыс тобы) ===
    { id: 4, name: "Иван Петров", email: "ivan.petrov@student.university.kz", course: "3", group: "302", password: "student123", status: "active", totalAttendance: 3 },
    { id: 5, name: "Сергей Иванов", email: "sergey.ivanov@student.university.kz", course: "3", group: "302", password: "student123", status: "active", totalAttendance: 5 },
    { id: 6, name: "Екатерина Смирнова", email: "ekaterina.smirnova@student.university.kz", course: "3", group: "302", password: "student123", status: "active", totalAttendance: 4 },
    
    // === ТОП 303 (ТИС - қазақ тобы) ===
    { id: 7, name: "Динара Қайрат", email: "dinara.kairat@student.university.kz", course: "3", group: "303", password: "student123", status: "active", totalAttendance: 7 },
    { id: 8, name: "Бауыржан Сәкен", email: "bauyrzhan.saken@student.university.kz", course: "3", group: "303", password: "student123", status: "active", totalAttendance: 5 },
    { id: 9, name: "Гүлжайна Әлібек", email: "gulzhayna.alibek@student.university.kz", course: "3", group: "303", password: "student123", status: "active", totalAttendance: 6 },
    
    // === ТОП 304 (ТИС - орыс тобы) ===
    { id: 10, name: "Алексей Смирнов", email: "alexey.smirnov@student.university.kz", course: "3", group: "304", password: "student123", status: "active", totalAttendance: 2 },
    { id: 11, name: "Дмитрий Козлов", email: "dmitry.kozlov@student.university.kz", course: "3", group: "304", password: "student123", status: "active", totalAttendance: 4 },
    { id: 12, name: "Анна Попова", email: "anna.popova@student.university.kz", course: "3", group: "304", password: "student123", status: "active", totalAttendance: 3 },
    
    // === ТОП 305 (Менеджмент - қазақ тобы) ===
    { id: 13, name: "Ерлан Сәкен", email: "erlan.saken@student.university.kz", course: "3", group: "305", password: "student123", status: "active", totalAttendance: 4 },
    { id: 14, name: "Мейіржан Нұрлан", email: "meirzhan.nurlan@student.university.kz", course: "3", group: "305", password: "student123", status: "active", totalAttendance: 5 },
    { id: 15, name: "Айгүл Серікбай", email: "aigul.serikbay@student.university.kz", course: "3", group: "305", password: "student123", status: "active", totalAttendance: 3 },
    
    // === ТОП 306 (Менеджмент - орыс тобы) ===
    { id: 16, name: "Ольга Ким", email: "olga.kim@student.university.kz", course: "3", group: "306", password: "student123", status: "active", totalAttendance: 6 },
    { id: 17, name: "Татьяна Сокол", email: "tatiana.sokol@student.university.kz", course: "3", group: "306", password: "student123", status: "active", totalAttendance: 4 },
    { id: 18, name: "Владимир Морозов", email: "vladimir.morozov@student.university.kz", course: "3", group: "306", password: "student123", status: "active", totalAttendance: 5 },
    
    // === ТОП 307 (Туризм - қазақ тобы) ===
    { id: 19, name: "Мөлдір Асқар", email: "moldir.askar@student.university.kz", course: "3", group: "307", password: "student123", status: "active", totalAttendance: 8 },
    { id: 20, name: "Самал Ержан", email: "samal.erzhan@student.university.kz", course: "3", group: "307", password: "student123", status: "active", totalAttendance: 6 },
    { id: 21, name: "Данияр Мұрат", email: "daniyar.murat@student.university.kz", course: "3", group: "307", password: "student123", status: "active", totalAttendance: 5 },
    
    // === ТОП 308 (Туризм - орыс тобы) ===
    { id: 22, name: "Мария Соколова", email: "maria.sokolova@student.university.kz", course: "3", group: "308", password: "student123", status: "active", totalAttendance: 1 },
    { id: 23, name: "Елена Волкова", email: "elena.volkova@student.university.kz", course: "3", group: "308", password: "student123", status: "active", totalAttendance: 3 },
    { id: 24, name: "Павел Степанов", email: "pavel.stepanov@student.university.kz", course: "3", group: "308", password: "student123", status: "active", totalAttendance: 2 }
];

// Кабинеттер
let classrooms = [
    { id: 903, name: "Кабинет 903", qrCode: "ROOM_903_2026", subject: "Микроконтроллерлеу", teacher: "Ізбасар Р.Б.", status: "active" },
    { id: 904, name: "Кабинет 904", qrCode: "ROOM_904_2026", subject: "Мобильді қосымша әзірлеу", teacher: "Сыдыкова А.Е.", status: "active" },
    { id: 905, name: "Кабинет 905", qrCode: "ROOM_905_2026", subject: "Web бағдарламалау", teacher: "Смаилова А.М.", status: "active" },
    { id: 906, name: "Кабинет 906", qrCode: "ROOM_906_2026", subject: "Бұлтты есептеу", teacher: "Аманкелді Д.Қ.", status: "active" }
];

// Қатысулар
let attendanceRecords = [];

// Журнал
let systemLogs = [];

// ==================== LOCALSTORAGE ====================
function saveData() {
    localStorage.setItem('students', JSON.stringify(students));
    localStorage.setItem('teachers', JSON.stringify(teachers));
    localStorage.setItem('admins', JSON.stringify(admins));
    localStorage.setItem('classrooms', JSON.stringify(classrooms));
    localStorage.setItem('attendance', JSON.stringify(attendanceRecords));
    localStorage.setItem('logs', JSON.stringify(systemLogs));
}

function loadData() {
    const savedStudents = localStorage.getItem('students');
    const savedTeachers = localStorage.getItem('teachers');
    const savedAdmins = localStorage.getItem('admins');
    const savedClassrooms = localStorage.getItem('classrooms');
    const savedAttendance = localStorage.getItem('attendance');
    const savedLogs = localStorage.getItem('logs');
    
    if (savedStudents) students = JSON.parse(savedStudents);
    if (savedTeachers) teachers = JSON.parse(savedTeachers);
    if (savedAdmins) admins = JSON.parse(savedAdmins);
    if (savedClassrooms) classrooms = JSON.parse(savedClassrooms);
    if (savedAttendance) attendanceRecords = JSON.parse(savedAttendance);
    if (savedLogs) systemLogs = JSON.parse(savedLogs);
}

// ==================== LOGIN ФУНКЦИЯСЫ ====================
window.handleLogin = function(email, password, userType) {
    console.log("Login attempt:", { email, userType });
    
    // СТУДЕНТТЕРДІ ТЕКСЕРУ
    if (userType === 'student') {
        const user = students.find(s => s.email === email && s.password === password && s.status === 'active');
        if (user) {
            sessionStorage.setItem('currentUser', JSON.stringify({ 
                type: 'student', id: user.id, name: user.name, email: user.email, 
                course: user.course, group: user.group 
            }));
            window.location.href = 'pages/student-dashboard.html';
            return { success: true, message: 'Сәтті кірдіңіз!' };
        }
    } 
    // МҰҒАЛІМДЕРДІ ТЕКСЕРУ
    else if (userType === 'teacher') {
        const user = teachers.find(t => t.email === email && t.password === password && t.status === 'active');
        console.log("Teacher found:", user);
        if (user) {
            sessionStorage.setItem('currentUser', JSON.stringify({ 
                type: 'teacher', id: user.id, name: user.name, email: user.email, 
                subject: user.subject, cabinet: user.cabinet 
            }));
            window.location.href = 'pages/teacher-dashboard.html';
            return { success: true, message: 'Сәтті кірдіңіз!' };
        }
    } 
    // АДМИНДЕРДІ ТЕКСЕРУ
    else if (userType === 'admin') {
        const user = admins.find(a => a.email === email && a.password === password);
        if (user) {
            sessionStorage.setItem('currentUser', JSON.stringify({ 
                type: 'admin', id: user.id, name: user.name, email: user.email, role: user.role 
            }));
            window.location.href = 'pages/admin-dashboard.html';
            return { success: true, message: 'Сәтті кірдіңіз!' };
        }
    }
    
    return { success: false, message: 'Қате email немесе пароль' };
};

// ==================== ТІРКЕЛУ ФУНКЦИЯСЫ ====================
window.handleRegister = function(data) {
    if (students.find(s => s.email === data.email)) {
        return { success: false, message: 'Бұл email тіркелген' };
    }
    if (data.password !== data.confirmPassword) {
        return { success: false, message: 'Құпия сөздер сәйкес емес' };
    }
    
    const newUser = {
        id: students.length + 1,
        name: data.name,
        email: data.email,
        course: data.course,
        group: data.group,
        password: data.password,
        status: 'active',
        totalAttendance: 0
    };
    students.push(newUser);
    saveData();
    
    sessionStorage.setItem('currentUser', JSON.stringify({ 
        type: 'student', id: newUser.id, name: newUser.name, email: newUser.email, 
        course: newUser.course, group: newUser.group 
    }));
    window.location.href = 'pages/student-dashboard.html';
    return { success: true, message: 'Сәтті тіркелдіңіз!' };
};

// ==================== ШЫҒУ ФУНКЦИЯСЫ ====================
window.handleLogout = function() {
    sessionStorage.removeItem('currentUser');
    window.location.href = '../index.html';
};

// ==================== ҚОЛДАНУШЫ АЛУ ====================
window.getCurrentUser = function() {
    return JSON.parse(sessionStorage.getItem('currentUser'));
};

// ==================== QR СКАНЕРЛЕУ ====================
window.scanQRCode = function(qrCode) {
    const currentUser = window.getCurrentUser();
    if (!currentUser || currentUser.type !== 'student') {
        return { success: false, message: 'Студент ретінде кіріңіз' };
    }
    
    const room = classrooms.find(r => r.qrCode === qrCode);
    if (!room) {
        return { success: false, message: 'Жарамсыз QR код' };
    }
    
    const today = new Date().toLocaleDateString('kk-KZ');
    const existing = attendanceRecords.find(r => r.studentId === currentUser.id && r.roomId === room.id && r.date === today);
    
    if (existing) {
        return { success: false, message: 'Сіз бүгін бұл сабаққа тіркелгенсіз' };
    }
    
    const record = {
        id: attendanceRecords.length + 1,
        studentId: currentUser.id,
        studentName: currentUser.name,
        room: room.name,
        roomId: room.id,
        subject: room.subject,
        teacher: room.teacher,
        group: currentUser.group,
        date: new Date().toLocaleDateString('kk-KZ'),
        time: new Date().toLocaleTimeString('kk-KZ', { hour: '2-digit', minute: '2-digit' })
    };
    attendanceRecords.push(record);
    saveData();
    
    return { success: true, message: `Қатысу тіркелді: ${room.name}`, record: record };
};

// ==================== ДЕРЕКТЕР БАЗАСЫН ҚОСУ ====================
window.studentsDB = {
    getAllUsers: () => students,
    addUser: (data) => { const newUser = { id: students.length + 1, ...data, status: 'active', totalAttendance: 0 }; students.push(newUser); saveData(); return newUser; },
    updateUser: (id, updates) => { const index = students.findIndex(s => s.id === id); if (index !== -1) { students[index] = { ...students[index], ...updates }; saveData(); return true; } return false; },
    deleteUser: (id) => { students = students.filter(s => s.id !== id); saveData(); },
    blockUser: (id) => { const s = students.find(s => s.id === id); if (s) { s.status = 'blocked'; saveData(); } },
    unblockUser: (id) => { const s = students.find(s => s.id === id); if (s) { s.status = 'active'; saveData(); } }
};

window.teachersDB = {
    getAllTeachers: () => teachers,
    addTeacher: (data) => { const newTeacher = { id: teachers.length + 1, ...data, status: 'active' }; teachers.push(newTeacher); saveData(); return newTeacher; },
    updateTeacher: (id, updates) => { const index = teachers.findIndex(t => t.id === id); if (index !== -1) { teachers[index] = { ...teachers[index], ...updates }; saveData(); return true; } return false; },
    deleteTeacher: (id) => { teachers = teachers.filter(t => t.id !== id); saveData(); },
    blockTeacher: (id) => { const t = teachers.find(t => t.id === id); if (t) { t.status = 'blocked'; saveData(); } },
    unblockTeacher: (id) => { const t = teachers.find(t => t.id === id); if (t) { t.status = 'active'; saveData(); } }
};

window.adminDB = {
    getAllAdmins: () => admins,
    addAdmin: (data) => { const newAdmin = { id: admins.length + 1, ...data }; admins.push(newAdmin); saveData(); return newAdmin; },
    updateAdmin: (id, updates) => { const index = admins.findIndex(a => a.id === id); if (index !== -1) { admins[index] = { ...admins[index], ...updates }; saveData(); return true; } return false; },
    deleteAdmin: (id) => { admins = admins.filter(a => a.id !== id); saveData(); }
};

window.classroomsDB = {
    getAllRooms: () => classrooms,
    addRoom: (data) => { const newRoom = { id: classrooms.length + 900, ...data, status: 'active' }; classrooms.push(newRoom); saveData(); return newRoom; },
    updateRoom: (id, updates) => { const index = classrooms.findIndex(r => r.id === id); if (index !== -1) { classrooms[index] = { ...classrooms[index], ...updates }; saveData(); return true; } return false; },
    deleteRoom: (id) => { classrooms = classrooms.filter(r => r.id !== id); saveData(); }
};

window.attendanceDB = {
    getAllRecords: () => attendanceRecords,
    addRecord: (record) => { const newRecord = { id: attendanceRecords.length + 1, ...record }; attendanceRecords.push(newRecord); saveData(); return newRecord; },
    deleteRecord: (id) => { attendanceRecords = attendanceRecords.filter(r => r.id !== id); saveData(); }
};

window.systemLogDB = {
    getAllLogs: () => systemLogs,
    addLog: (user, action, details) => { const newLog = { id: systemLogs.length + 1, timestamp: new Date().toISOString(), user, action, details }; systemLogs.push(newLog); saveData(); },
    clearLogs: () => { systemLogs = []; saveData(); }
};

// ==================== ДЕРЕКТЕРДІ ЖҮКТЕУ ====================
loadData();
saveData();

console.log('✅ main.js loaded!');
console.log('Students:', students.length);
console.log('Teachers:', teachers.length);
console.log('Admins:', admins.length);
console.log('Classrooms:', classrooms.length);