const list = document.querySelectorAll('.switching li'),
    blocks = document.querySelectorAll('.projects .content div'),
    btnRegis = document.querySelector(".registerBtn"),
    warningModal = document.querySelector(".warningModal")



    
    
list.forEach((el)=>{
    el.addEventListener('click', ()=>{
        const class_tag = el.getAttribute('class')
        const tag = document.querySelector(`.content`)
        for (let tags of tag.children){
            if (tags.getAttribute('id') == class_tag){
                blocks.forEach((el)=>{
                    if(el.getAttribute('id') != tags.getAttribute('id')){
                        el.style.display = 'none'
                    }   
                    else{
                        tags.style.display = 'block'
                    }
                })  
            }
        }
    })
})


blocks.forEach((el)=>{
    if(el.getAttribute('id') != 'Ecommerce'){
        el.style.display = 'none'
    }
})


//Third Block choose tarif

const navs = document.querySelectorAll('.thirdBlock nav')

navs.forEach((nav) => {
    nav.addEventListener('click', (event) => {
        if (event.target.tagName == 'NAV'){
            navs.forEach((x)=>{
                x.style.backgroundColor = 'white';
                const p = x.children[0]
                p.style.color = 'black'
            })
            event.target.style.backgroundColor = 'rgb(15, 23, 42)';
            const p = event.target.children[0]
            p.style.color = 'white'
        }
    });
});

//Modal window

const btn = document.querySelector('.main button'),
win = document.querySelector('.window'),        
modal_window = document.querySelector('.modal_window')


modal_window.addEventListener('click', (event) => {
    if (!win.contains(event.target)) {
        modal_window.style.display = 'none';
    }
});

btn.addEventListener('click', ()=>{
    modal_window.style.display = 'flex'
})


//Document 

document.addEventListener('keydown',(el)=>{
    let key = el.key.toLocaleLowerCase()
    if(key == "c" || key == "x"){
        el.preventDefault()
    }
})

// menu

const main = document.querySelector('body'),
menu = document.createElement('div'),
menuList = ['service', 'portfolio', 'about us', 'testimonials', 'contact us'],
icons = ['fa-brands fa-chromecast', 'fa-regular fa-address-card', 'fa-solid fa-newspaper', 'fa-solid fa-briefcase', 'fa-solid fa-phone'];


menu.classList.add('menu');
menu.style.display = 'none'; 
main.appendChild(menu); 

menuList.map((el, index) => {
    const li = document.createElement('li');
    li.innerHTML = `<a href="#${el}"><i class="${icons[index]}"></i>${el}</a>`;
    li.classList.add('list');
    menu.appendChild(li);
    
    
    li.addEventListener('click',()=>{
        menu.style.display = 'none'; 
    })
});

document.addEventListener('contextmenu', (event) => {
    event.preventDefault();
    
    if (event.target.tagName !== 'DIV') {
        let z = event.pageX; 
        let y = event.pageY;
        menu.style.top = `${y}px`;
        menu.style.left = `${z}px`;
        menu.style.display = 'block';
    }
});

document.addEventListener('click', (event) => {
    if (!menu.contains(event.target)) {
        menu.style.display = 'none'; 
    }
});



// add images Testimonials block


btnRegis.addEventListener('click',()=>{
    warningModal.classList.add("warningModalActive")
    setTimeout(() => {
        warningModal.classList.remove("warningModalActive")
    }, 3000);
})