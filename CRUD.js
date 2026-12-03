let all_contant = document.querySelector(".articleform");

let result = document.querySelector(".articlelist");

let editModal = new bootstrap.Modal(document.getElementById("ediet-model"))

let saveArray=document.querySelector(".btn14")

let array = JSON.parse(localStorage.getItem("array"))||[];

all_contant.addEventListener("submit", function (event) {
    event.preventDefault();
    let title = document.getElementById("title").value;
    let body = document.getElementById("body").value;

    let newarray = {
        id: Date.now(),
        title: title,
        body: body
    };

    array.push(newarray);
    localStorage.setItem("array",JSON.stringify(array))
    all_contant.reset();
    renderArrays();
});


function renderArrays() {
    result.innerHTML = array.map((ele)=>{
        return `<div class="artical-item" card p-3>
        <div class="d-flex align-items-start justify-content-between">
        <div>   
        <h4>${ele.title} </h4>
        <h6>${ele.body}</h6>
        </div>
        <div>
        <button class="btn btn-warning " onclick="editarray(${ele.id})"><i class="bi bi-pencil"></i></button>
        <button class="btn btn-warning " onclick="deleteArray(${ele.id})" ><i class="bi bi-trash3"></i></button>
        </div>
        </div>
        </div>`
    }).join("")
}

function deleteArray(id){
    if (confirm("هل انت متاكد من حذف تلك المقاله؟")) {
        array=array.filter((ele) => ele.id !== id);
        localStorage.setItem("array",JSON.stringify(array))
        renderArrays()
    }
}

let editId;

function editarray(id) {

    let array1 = array.find(a => a.id === id);
    if (array1) {
        editId = id;

        document.getElementById("ediet-model").value = array1.id;
        document.getElementById("ediet-title").value = array1.title;
        document.getElementById("edietContent").value = array1.body;

        editModal.show();
    }
}

saveArray.addEventListener("click", function () {
    let id=document.getElementById("ediet-model").value
    let title=document.getElementById("ediet-title").value
    let body = document.getElementById("edietContent").value
    
    let index = array.findIndex(a => a.id === id)
    
    if (index !==-1) {
        array[index] = { id, title, body };
        
        localStorage.setItem("array",JSON.stringify(array))
        renderArrays();
        editModal.hide();
    }
})

renderArrays();