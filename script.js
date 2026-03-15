let students = JSON.parse(localStorage.getItem("students")) || [];

displayStudents();

function addStudent(){

let name=document.getElementById("name").value;
let roll=document.getElementById("roll").value;
let course=document.getElementById("course").value;

if(name=="" || roll=="" || course==""){
alert("Please fill all fields");
return;
}

let student={
name:name,
roll:roll,
course:course
};

students.push(student);

localStorage.setItem("students",JSON.stringify(students));

displayStudents();

document.getElementById("name").value="";
document.getElementById("roll").value="";
document.getElementById("course").value="";

}

function displayStudents(){

let table=document.getElementById("studentTable");

table.innerHTML="";

students.forEach((student,index)=>{

let row=`
<tr>

<td>${student.name}</td>
<td>${student.roll}</td>
<td>${student.course}</td>

<td>

<button onclick="editStudent(${index})">Edit</button>

<button onclick="deleteStudent(${index})">Delete</button>

</td>

</tr>
`;

table.innerHTML+=row;

});

}

function deleteStudent(index){

students.splice(index,1);

localStorage.setItem("students",JSON.stringify(students));

displayStudents();

}

function editStudent(index){

let student=students[index];

document.getElementById("name").value=student.name;
document.getElementById("roll").value=student.roll;
document.getElementById("course").value=student.course;

deleteStudent(index);

}

function searchStudent(){

let search=document.getElementById("search").value.toLowerCase();

let rows=document.querySelectorAll("#studentTable tr");

rows.forEach(row=>{

let text=row.innerText.toLowerCase();

row.style.display=text.includes(search)?"":"none";

});

}