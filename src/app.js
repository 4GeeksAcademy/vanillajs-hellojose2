
function randomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateExcuse() {
  const who = ["My dog", "My grandma", "The mailman", "A random guy"];
  const action = ["ate", "burned", "stole", "deleted"];
  const what = ["my homework", "my project", "my notes", "my report"];
  const when = ["this morning", "last night", "right before class", "while I was sleeping"];

  return `${randomItem(who)} ${randomItem(action)} ${randomItem(what)} ${randomItem(when)}.`;
}

function setNewExcuse() {
  const excuseElement = document.getElementById("excuse");
  excuseElement.textContent = generateExcuse();
}

document.addEventListener("DOMContentLoaded", () => {
  setNewExcuse();
  document.getElementById("newExcuse").addEventListener("click", setNewExcuse);
});
//console.log(generateExcuse());