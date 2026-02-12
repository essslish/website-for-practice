document.getElementById("open-modal-btn").addEventListener("click", function(){
    document.getElementById("my-modal").classList.add("open")
})

document.getElementById("close-my-modal-btn").addEventListener("click", function(){
    document.getElementById("my-modal").classList.remove("open")
})

window.addEventListener('keydown', (e) => {
    if (e.key === "Escape"){
        document.getElementById("my-modal").classList.remove("open")
    }
});

document.querySelector("#my-modal .modal__box").addEventListener('click', event => {
    event._isClickWithInModal = true;
});
document.getElementById("my-modal").addEventListener('click', event => {
    if (event._isClickWithInModal) return;
    event.currentTarget.classList.remove('open');
});



document.getElementById("open-modal-btn-2").addEventListener("click", function(){
    document.getElementById("my-modal-2").classList.add("open")
})

document.getElementById("close-my-modal-btn-2").addEventListener("click", function(){
    document.getElementById("my-modal-2").classList.remove("open")
})

window.addEventListener('keydown', (e) => {
    if (e.key === "Escape"){
        document.getElementById("my-modal-2").classList.remove("open")
    }
});

document.querySelector("#my-modal-2 .modal__box").addEventListener('click', event => {
    event._isClickWithInModal = true;
});
document.getElementById("my-modal-2").addEventListener('click', event => {
    if (event._isClickWithInModal) return;
    event.currentTarget.classList.remove('open');
});



document.getElementById("open-modal-btn-3").addEventListener("click", function(){
    document.getElementById("my-modal-3").classList.add("open")
})

document.getElementById("close-my-modal-btn-3").addEventListener("click", function(){
    document.getElementById("my-modal-3").classList.remove("open")
})

window.addEventListener('keydown', (e) => {
    if (e.key === "Escape"){
        document.getElementById("my-modal-3").classList.remove("open")
    }
});

document.querySelector("#my-modal-3 .modal__box").addEventListener('click', event => {
    event._isClickWithInModal = true;
});
document.getElementById("my-modal-3").addEventListener('click', event => {
    if (event._isClickWithInModal) return;
    event.currentTarget.classList.remove('open');
});




document.getElementById("open-modal-btn-4").addEventListener("click", function(){
    document.getElementById("my-modal-4").classList.add("open")
})

document.getElementById("close-my-modal-btn-4").addEventListener("click", function(){
    document.getElementById("my-modal-4").classList.remove("open")
})

window.addEventListener('keydown', (e) => {
    if (e.key === "Escape"){
        document.getElementById("my-modal-4").classList.remove("open")
    }
});

document.querySelector("#my-modal-4 .modal__box").addEventListener('click', event => {
    event._isClickWithInModal = true;
});
document.getElementById("my-modal-4").addEventListener('click', event => {
    if (event._isClickWithInModal) return;
    event.currentTarget.classList.remove('open');
});




document.getElementById("open-modal-btn-5").addEventListener("click", function(){
    document.getElementById("my-modal-5").classList.add("open")
})

document.getElementById("close-my-modal-btn-5").addEventListener("click", function(){
    document.getElementById("my-modal-5").classList.remove("open")
})

window.addEventListener('keydown', (e) => {
    if (e.key === "Escape"){
        document.getElementById("my-modal-5").classList.remove("open")
    }
});

document.querySelector("#my-modal-5 .modal__box").addEventListener('click', event => {
    event._isClickWithInModal = true;
});
document.getElementById("my-modal-5").addEventListener('click', event => {
    if (event._isClickWithInModal) return;
    event.currentTarget.classList.remove('open');
});

