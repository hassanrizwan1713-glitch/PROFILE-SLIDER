data =[
    {
    name:"Dale steyn",
    city:"Cape Town",
    country:"South Africa",
    description:"Cricket is my passion and my mindset.Focused on hard work, discipline, and growth.",
    image:"https://p.imgci.com/db/PICTURES/CMS/234700/234713.jpg",
},
   {
    name:"Virat kohli",
    city:"Delhi",
    country:"India",
     description:"Cricket is my passion and my mindset.Focused on hard work, discipline, and growth.",
    image:"https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Virat_Kohli_in_PMO_New_Delhi.jpg/250px-Virat_Kohli_in_PMO_New_Delhi.jpg",
},
   {
    name:"Ricky ponting",
    city:"melbourne",
    country:"Austrailia",
     description:"Cricket is my passion and my mindset.Focused on hard work, discipline, and growth.",
    image:"https://upload.wikimedia.org/wikipedia/commons/4/49/Ricky_Ponting_2015.jpg",
},
   {
    name:"Jofra Archer",
    city:"Birmingham",
    country:"England",
     description:"Cricket is my passion and my mindset.Focused on hard work, discipline, and growth.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhfjMDY84nlfj-BaA9XsHLnUaUxzpqCAakOQ&s",
},
   {
    name:"Babar Azam",
    city:"Lahore",
    country:"pakistan",
     description:"Cricket is my passion and my mindset.Focused on hard work, discipline, and growth.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRofGhZbZsP33poukXGBl_qPN_VoC14nqogUw&s",
},
   {
    name:"Javed Miandad",
    city:"karachi",
    country:"pakistan",
     description:"Cricket is my passion and my mindset.Focused on hard work, discipline, and growth.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSE9F-WxiUJ3LHZdCGD6XslplJfp1o7-aOGqQ&s",
},
   {
    name:"Jacques Kallis",
    city:"Johannesburg",
    country:"South Africa",
     description:"Cricket is my passion and my mindset.Focused on hard work, discipline, and growth.",
    image:"https://images.news18.com/ibnlive/uploads/2022/09/kallis.jpg",
},
   {
    name:"Joe Root",
    city:"Cambridge",
    country:"England",
     description:"Cricket is my passion and my mindset.Focused on hard work, discipline, and growth.",
    image:"https://pbs.twimg.com/media/FxdKcJ7WAAEkk6W.jpg",
}
]

let container = document.getElementById("small-container");
let count = 0;
let arrLength = data.length;
console.log(arrLength)
function nexthandler(){

count ++

let currentarr = data[count]
    if(count == 8 ){
        count = -1
}

container.innerHTML = `<div class="card">
            <div class="image">
                <img src=${currentarr.image} alt="">
            </div>
            <div class="info">
                <h1>${currentarr.name}</h1>
                <h4>${currentarr.city} , ${currentarr.country}</h3>
                <p>${currentarr.description}</p>
            </div>

        </div>`
}
function prevhandler(){
    if(count == 0){
        count = arrLength 
}
count --
let currentarr = data[count]

container.innerHTML = `<div class="card">
            <div class="image">
                <img src=${currentarr.image} alt="">
            </div>
            <div class="info">
                <h1>${currentarr.name}</h1>
                <h4>${currentarr.city} , ${currentarr.country}</h3>
                <p>${currentarr.description}</p>
            </div>

        </div>`
}