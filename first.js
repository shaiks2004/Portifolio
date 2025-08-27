(function () {
    var words = ["WEB DEVELOPER","CONTENT CREATOR","FIGMA DESIGNER", "NATIVE ANDROID DEVELOPER"], i = 0;
    setInterval(function () {
        $('#words').fadeOut(500, function () {
            $(this).html(words[(i = (i + 1) % words.length)]).fadeIn(500);
        });
    }, 2000); // Change the interval time (in milliseconds) as needed
})();

function resume(event) {
    event.preventDefault(); 
    window.open("https://drive.google.com/file/d/1rdd9T0oSre5Ty7Ubg2oYtkukreD_t4a8/view?usp=sharing", "_blank");
}

function profile(event){
    event.preventDefault();
    document.getElementById("profile").scrollIntoView({ behavior: "smooth" });
}

function home(event){
    event.preventDefault();
    document.getElementById("profile").scrollIntoView({ behavior: "smooth" });
}
function aboutme(event){
    event.preventDefault();
    document.getElementById("aboutme").scrollIntoView({ behavior: "smooth" });
}

function contact(event){
    event.preventDefault();
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
}

function projects(event){
    event.preventDefault();
    document.getElementById("project").scrollIntoView({ behavior: "smooth" });
}