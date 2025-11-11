function addTask() {
  let input = document.getElementById("inputad")
let taskText = input.value.trim()
if (taskText === "") {
alert("Please enter a task.")
}
let li = document.createElement("li")
 let span = document.createElement("span")
span.textContent = taskText
let deleteBtn = document.createElement("button")
deleteBtn.textContent = "delete"
let crossBtn = document.createElement("button")
crossBtn.textContent = "cross"
deleteBtn.onclick = function () {
li.remove()}
let editBtn = document.createElement("button")
 editBtn.textContent = "Edit"
editBtn.onclick = function () {
let newText = prompt("Edit your task bro", span.textContent)
if (newText !== null && newText.trim() !== "") {
 span.textContent = newText.trim()}}
 crossBtn.onclick = function() {
span.style.textDecoration ="line-through";
li.removeChild(editBtn)
li.removeChild(deleteBtn)
li.removeChild(crossBtn)}
li.appendChild(span)
li.appendChild(editBtn)
li.appendChild(deleteBtn)
li.appendChild(crossBtn)
document.getElementById("add").appendChild(li)
input.value = ""
}