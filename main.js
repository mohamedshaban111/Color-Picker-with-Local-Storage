let active = window.document.querySelector(".active");
let lis = window.document.querySelectorAll("li")
let ul = window.document.querySelector("ul");
let output = window.document.querySelector(".output");

// window.localStorage.clear();
if(window.localStorage["color"]){
    output.style.backgroundColor = window.localStorage["color"];
    lis.forEach((li)=>{
        li.classList.remove("active");
        })
    document.querySelector(`[data-color = "${window.localStorage.color}"]`).classList.add("active");
    }
{
lis.forEach((li)=>{
    li.addEventListener("click",(e)=>{
        lis.forEach((li)=>{
            li.classList.remove("active");
            })
        e.currentTarget.classList.add("active");
        window.localStorage.setItem("color",e.currentTarget.dataset.color);
        output.style.backgroundColor = window.localStorage["color"];
    })
})
}