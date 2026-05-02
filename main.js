

// dichiarazione variabili
let wrapper= document.querySelector("#wrapper")
let title=document.querySelector("#title")
let text=document.querySelector("#text")
let button= document.querySelector("#button")





button.addEventListener("click",()=>{
    let article=document.createElement("article")
    article.innerHTML=`
    <div>
    <h1></h1>
    </div>
    <div>
    <p></p>
    </div> `  
    wrapper.appendChild(article) 
    let articolo=document.querySelector("article")
    let h1=document.querySelector("h1")
    let p=document.querySelector("p")
    if (title.value && text.value) {
        h1.innerHTML=title.value
        p.innerHTML=text.value
        title.value=""
        text.value=""
        article.classList.add("row")
        h1.classList.add("text-center")
        
    }else {
        alert("Non puoi lasciare campi vuoti")

    }
    
    
})