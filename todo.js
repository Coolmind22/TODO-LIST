let button=document.querySelector("button");
let ul=document.querySelector("ul");
 let input=document.querySelector("input");
button.addEventListener("click",function(){
    let li=document.createElement("li");
    li.textContent=input.value;
    ul.appendChild(li);
    let btn=document.createElement("button");
    btn.textContent="Delete";
    li.appendChild(btn);
    btn.addEventListener("click",function(){
       let parent=this.parentElement;
       parent.remove();
    });
    console.log(input.value);
input.value="";
});
