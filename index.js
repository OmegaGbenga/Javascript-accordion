let headers = document.querySelectorAll(".accordion-header");


headers.forEach(header=>{header.addEventListener("click", ()=>{
    let Allcontents=document.querySelectorAll(".accordion-content");
    let AllHeaders = document.querySelectorAll(".accordion-header"); 


    Allcontents.forEach(content=>{
    content.style.maxHeight = null;
     content.classList.remove("active")});
    AllHeaders.forEach(h=>{
        h.querySelector(".img-1").style.display="block";
        h.querySelector(".img-2").style.display="none";
    });


    let content = header.nextElementSibling;
    content.classList.add("active");
    content.style.maxHeight = content.scrollHeight + "px";
    header.querySelector(".img-1").style.display = "none";
    header.querySelector(".img-2").style.display = "block";
});})