let btn = document.querySelector("#btn");
let inpfile = document.querySelector("#inp-fil");

btn.addEventListener("click", function(){
    inpfile.click();
});

inpfile.addEventListener("change", function(dts){
    btn.textContent = dts.target.files[0].name;
});