let jokeBtn=document.getElementById("jokeBtn");
let jokeText=document.getElementById("jokeText");
let spinner=document.getElementById("spinner");
function jokes(){
    jokeText.textContent=spinner.classList.remove("d-none");
    let url="https://apis.ccbp.in/jokes/random";
    let options={
        method:"GET"
    }
    fetch(url,options)
    .then(function(response){
        return response.text();
    })
    .then(function(data){
        let parsedData=JSON.parse(data);
        spinner.classList.add("d-none");
        let {value}=parsedData;
        jokeText.textContent=value;
    })
}
jokeBtn.addEventListener("click",jokes);