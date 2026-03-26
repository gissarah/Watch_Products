var nameProducts = document.querySelectorAll(".card-item .info h2")
var content=document.querySelector(".cards-req")
var Reqproduct = document.querySelector(".cards-req h3")
var Reqprice = document.querySelector(".cards-req h5")
var btn =document.querySelector("button")

var totalprice=0



nameProducts.forEach(function(element){
element.onclick = function (){

    totalprice += + (element.getAttribute("price")) 

    Reqproduct.innerHTML +="( "+ element.textContent +" )" +" & "

    content.style.display="block"
 
}
})

btn.onclick=function(){
  Reqprice.innerHTML= "the total price is: "+totalprice+" L.E"
}






