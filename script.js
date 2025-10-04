const input = document.getElementById("taskName")
const listContainer = document.querySelector("ul")

showData()

$("#submit").on('click', ()=>{
    const li = document.createElement('li')
    li.innerHTML = $('#taskName').val()
    if($('#taskName').val()===''){
        alert("you have to write a task name")
        return
    }else{
        li.innerHTML = $('#taskName').val()
    }
    const pere = document.querySelector("#display-Tasks ul")
    pere.appendChild(li)
    input.value = '';
    let span = document.createElement('span')
    span.innerHTML = '\u00d7';
    li.appendChild(span)
    saveData()

})

listContainer.addEventListener('click', (e)=>{
    if(e.target.tagName==="LI"){
        e.target.classList.toggle("taskFinished")
        saveData()


    }else if(e.target.tagName==="SPAN"){
        let isConfirmed = confirm('are you sure you wanna delete this? ')
        if (isConfirmed==false){
            return
        }
        e.target.parentElement.remove()
        saveData()
    }
},false)


function saveData(){
    localStorage.setItem('data', listContainer.innerHTML)
}

function showData(){
    listContainer.innerHTML = localStorage.getItem('data')
}