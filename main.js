let ul = document.getElementById('ul');
let home = document.getElementById('home');
let reviews = document.getElementById('reviews');
let services = document.getElementById('services');
let contact = document.getElementById('contact');
let book = document.getElementById('book');
let whats = document.getElementById('whats');
let inp = document.getElementById('inp');
let rate = document.getElementById('rating');
let sick = document.getElementById('sick');
let stars = document.querySelectorAll('.star');
let result ;
window.onscroll = function scroll() {
        result = scrollY;
    
        }
function Home() {
    window.scrollTo({
        top:0,
        behavior:'smooth'
    });
}
function Reviews(){
    window.scrollTo({
        top:520,
        behavior:'smooth'
    });
}
function Services(){
    window.scrollTo({
        top:320,
        behavior:'smooth'
    });
}
function Contact(){
    window.scrollTo({
        top:1220,
        behavior:'smooth'
    });
}







let datapro =[];
if(localStorage.getItem('keep')){
    datapro = JSON.parse(localStorage.getItem('keep'));

}
let write;

function read(){
    if(inp.value == '' || rate.value == ''){
        return;
    }else{
    let obj = {
        name:inp.value,
        rating:rate.value,
        number:num
    }
    

    datapro.push(obj);
    console.log(datapro)
    inp.value = '';
    rate.value = '';
    localStorage.setItem('keep',JSON.stringify(datapro));
    show()
}}













function show(){
    let obj = {
        name:inp.value,
        rating:rate.value,
    }
    let cont = '';
        
    
        for(let i =0;i <datapro.length;i++){
            let numstar = '';
            for(let j =0;j < datapro[i].number; j++){
            numstar+=`
    <i  class="fa-solid fa-star" style="color: rgb(255, 251, 0);"></i>
    `
    
        }
        cont +=`
        <div class="messages">
                        <h3>${datapro[i].name}</h3>
                        <div class="rating">
                        ${numstar}
                        <p>${datapro[i].rating}</p>
                    </div>
                    </div>
        `
        
        }
    sick.innerHTML = cont;
}
show()
let num = 0;
stars.forEach((star,index)=> {
    star.onclick = function(){
    num = index + 1;
    console.log(num)
    stars.forEach((s,i)=>{
        if(i < num){
            s.style.color ='gold';
        }else{
            s.style.color = 'gray'
        }
    })
    
    }
})

