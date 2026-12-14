const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");

// Display students
async function loadStudents() {
    const response = await fetch("/students");
    const students = await response.json();

    studentList.innerHTML = "";
    students.forEach(student => {
        const div = document.createElement("div");
        
        const details = document.createElement("p");
        details.textContent = `${student.name} - $ {student.email} - $ {student.course}`;
        
        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.onclick = () => editStudent(student);
      
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.onclick = () => deleteStudents(student.id);

        div.append(details, editButton, deleteButton);
        studentList.appendChild(div);  
    });
}

// Add student
form.addEventListener("submit", async function (event){
    event.preventDefault();

    const student = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        course: document.getElementById("course").value.trim()
    };

    if (!student.name || !student.email || !student.course) {
        alert("Please fill all fields");
        return;
    }
    const response = await fetch("/students", {
        method: "POST",
        headers: { "Content-Type":"application/json"},
        body: JSON.stringify(student)
    });
    if (response.ok) {
        alert("Student added succeddfully");
        
        loadStudents();
    } else {
        alter("Unable to add student");    
    }
});

// Edit student
async function editStudent(student) {
    const name = prompt("Enter new name", student.name);
    if (name === null) return;
    const email = prompt("Enter new email", student.email);
    if (email === null) return;
    const course = prompt("Enter new course", student.course);
    if (course === null) return;

    if (!name.trimEnd() || !email.trim() || !course.trimEnd()) {
        alert("All fields are required");
        return;
    }
    const response = await fetch(`/students/${student.id}`,{
        method: "PUT",
        headers: { "Content-Type":"application/json" },
        body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            course: course.trim()
        })
    });
    if (response.ok) {
        alert("Student update successfully");
        loadStudents();
    } else {
        alert("Unable to update student");    
    }
}

// Delete student
async function deleteStudents(id) {
    if (!confirm("Are you sure you want to delete this students?")) {
        return;
    }
    const response = await fetch(`/students/${id}`, {
        method: "DELETE"
    });
    if (response.ok) {
        alert("Student deleted successfully");
        loadStudents();
    } else {
        alert("Unable to delete student");    
    }
}
loadStudents();