let form = document.getElementById("form"); // FIXED

const allTasks = [];

const validateForm = (event) => {
    event.preventDefault();

    let display = document.getElementById("display");
    let userinput = event.target.userinput;

    allTasks.push(userinput.value);

    display.innerHTML = allTasks
        .map((task) => `<li>${task} <button>delete</button></li>`)
        .join("");

    userinput.value = "";
};

form.addEventListener('submit', validateForm);

















// let form=document.getElementById("form");
// const allTasks=[]
// const validateForm= (Event)=>{
//     Event.preventDefault();
//     let display=document.getElementById("display");
//     let userinput=Event.target.userinput
//     allTasks.push(userinput.value)
//     //display.innerHTML =""

//     display.innerHTML = allTasks
//         .map((task) => `<li>${task} <button>delete</button></li>`)
//         .join(""); 
//     // display.innerHTML+=
//     // allTasks.map((task) =>
//     //     <li>${task} <button>delete</button></li>
// userinput.value="";
// }
// form.addEventListener('submit', validateForm)