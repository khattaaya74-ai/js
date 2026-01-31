/**
 * NutriPlan - Main Entry Point
 * 
 * This is the main entry point for the application.
 * Import your modules and initialize the app here.
 */
const search=document.getElementById("search-input")
search.addEventListener("input",function (e) {
   const userSearch=e.target.value; 
   searchRecipe(userSearch)
})
async function searchRecipe(recipe) {
    const req=await fetch(`https://nutriplan-api.vercel.app/api/meals/search?q=${recipe}&page=1&limit=25`)
const response=await req.json();
const result=response.results
console.log(result);
display(result)


}











async function meals () {
    const req=await fetch(`https://nutriplan-api.vercel.app/api/meals/search?q=chicken&page=1&limit=25`)
const response=await req.json()
const result=response.results

// console.log(result
// );
display(result)
} 

async function category(name) {
  try {
    const req=await fetch (`https://nutriplan-api.vercel.app/api/meals/filter?category=${name}&page=1&limit=25`)
  
const response=await req.json()
console.log(response);

const result=response.results
console.log(result)
display(result)
  } catch (error) {
    console.log(error);
    
  }
 
}
 window.category=category

const selectedCusine=document.querySelectorAll(".cusine")
for (let i = 0; i < selectedCusine.length; i++) {
 selectedCusine[i].addEventListener("click",function(e){
  const selected=e.target.innerText
cusine(selected)
})
  
}





async function cusine (area) {
    const req=await fetch(`https://nutriplan-api.vercel.app/api/meals/filter?area=${area}&page=1&limit=25`)
const response=await req.json()

const result=response.results

console.log(result
);
 display(result)
} 

window.cusine=cusine
 

document.getElementById("recipes-grid").addEventListener("click", function (e) {
  const card = e.target.closest(".recipe-card");
  if (card) {
    const recipeId = card.getAttribute("data-meal-id");
   console.log("Recipe ID:", recipeId);
 
  window.location.href = `details.html?id=${recipeId}`;
  }
   
    
});



function display(list){
let blackBox=" ";
for (let i = 0; i < list.length; i++) {
    blackBox+=`
          
            <div
              class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-meal-id=${list[i].id}
            >
              <div class=" relative h-48 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src=${list[i].thumbnail
}
                  alt="Teriyaki Chicken Casserole"
                  loading="lazy"
                />
                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                  >
                   ${list[i].category
}
                  </span>
                  <span
                    class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                  >
                  ${list[i].area}
                  
                  </span>
                </div>
              </div>
              <div class="p-4">
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                >
                 ${list[i].name}
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                  Delicious recipe to try!
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                ${list[i].category
}
                  </span>
                  <span class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
             ${list[i].area}
                  </span>
                </div>
              </div>
           
          </div>`
    
};
document.getElementById("recipes-grid").innerHTML=blackBox;

}
meals();
category();
