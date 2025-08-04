const birthdayElem = document.getElementById("birthday")
const btnElem = document.getElementById("btn");
const resultElem = document.getElementById("result");

btnElem.addEventListener("click", ()=>{
  calculateAge()
})

function calculateAge(){
  const birthdayValue = birthdayElem.value;
  if (!birthdayValue) {
    alert("Please Enter A Valid Birthday")
  }else{
    const age = getAge(birthdayValue)
  }
  resultElem.innerText = `Your age is ${age} ${age>1 ? "years" : "year"} old`
}

let age
function getAge(birthdayValue) {
  const currentDate = new Date()
  const birthdayDate = new Date(birthdayValue)
  age = (currentDate.getFullYear() - birthdayDate.getFullYear());
  const months = (currentDate.getMonth() - birthdayDate.getMonth());
  if (months < 0 || (months === 0 && currentDate.getDate()< birthdayDate.getDate())) {
    age--
  }
  return age;
}