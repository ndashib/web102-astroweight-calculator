// Write your JavaScript code here!
// Write your JavaScript code here! 
var planets = [ 
    ['Select a planet'],
    ['Pluto', 0.06 , "url(./Web-102-images/pluto.png)" ], 
    ['Neptune', 1.148 , 'url(./Web-102-images/raf\,360x360\,075\,t\,fafafa_ca443f4786.u5.jpg)'], 
    ['Uranus', 0.917, "url(./Web-102-images/uranus-2.jpg)"], 
    ['Saturn', 1.139, "url(./Web-102-images/new-saturn.jpg)"], 
    ['Jupiter', 2.640 , 'url(./Web-102-images/jupiter-planet-transparent-background-free-png.jpg)' ], 
    ['Mars', 0.3895 , "url(./Web-102-images/mars-2.jpg)"], 
    ['Moon', 0.1655, "url(./Web-102-images/moon.jpg)"], 
    ['Earth', 1, 'url(./Web-102-images/earth-44.jpg)'], 
    ['Venus', 0.9032, "url(./Web-102-images/venus.jpg)"], 
    ['Mercury', 0.377, "url(./Web-102-images/mercury.jpg)"], 
    ['Sun', 27.9 , "url(./Web-102-images/sun-2.jpg)"] 
];
let select = document.getElementById('planet');
planets.forEach(item =>{
    let dropdownItems = document.createElement('option');
    dropdownItems.text= item[0];

    dropdownItems.value=item[0];
    select.appendChild(dropdownItems);
})

 
function handleClickEvent(e) {
   
  let select = document.getElementById('planet')
  let userWeight = parseFloat(document.getElementById('user-input').value);
  let background = document.querySelector('.circle');
  //  let btn = document.getElementById('button');
  let planetName = select.value;
  let planet = planets.find(p => p[0] === planetName);
  let gravity = planet[1];
  let backgroundImg = planet[2];
  background.style.background= backgroundImg;
  background.style.backgroundSize = "contain";
  background.style.backgroundRepeat = "no-repeat";
  let popUp = document.getElementById('display');
  let results = userWeight * gravity;
  popUp.innerHTML = `Your weight on ${planetName} is ${results.toFixed(2)}`;
  console.log(userWeight)
  
  if(Number.isNaN(userWeight)){
    popUp.innerHTML = 'select weight';
  }else if(planetName == planets[0]){
     popUp.innerHTML = 'select planet';
  }else{
  
    popUp.innerHTML = `Your weight on ${planetName} is ${results.toFixed(2)}`
  }
  setTimeout(() =>{
    this.reset();
    background.style.background= '';
  },1000);
return e

} 
function resetBackground(btnReset){
  //  making a change

}



   
    