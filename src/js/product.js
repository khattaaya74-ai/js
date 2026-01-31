let increaseBtn=document.getElementById("increase-servings")

function increment() {
  let checkValue=document.getElementById("meal-servings")
  let current=parseInt(checkValue.value)||0;
  checkValue.value=current+1;


}
function decrement() {
  let checkValue=document.getElementById("meal-servings")
  let current=parseInt(checkValue.value)||0;
  checkValue.value=current-1;


}

const searchMeal=document.getElementById("product-search-input")
searchMeal.addEventListener("input",function (e) {
   const inputSearch=e.target.value; 
   getMeal(inputSearch)
});

const btnMeal=document.getElementById("search-product-btn")
btnMeal.addEventListener("click",function (e) {
  const btnBack=e.target.value;
  getMeal(btnBack)
    
})



async function getMeal(meal) {
    const req=await fetch(`https://nutriplan-api.vercel.app/api/products/search?q=${meal}&page=1&limit=24`)
const response=await req.json();
const result=response.results
console.log(result);
  display(result)


}
function display(list){
let blackBox=" ";
for (let i = 0; i < list.length; i++) {
    blackBox+=`  <div
              class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-barcode=${list[i].barcode
}
            >
              <div
                class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden"
              >
                <img
                  class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                  src=${list[i].image}
                  alt="Product Name"
                  loading="lazy"
                />

                <!-- Nutri-Score Badge -->
                <div
                  class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase"
                >
              ${list[i].nutritionGrade
}    
                </div>

                <!-- NOVA Badge -->
                <div
                  class="absolute top-2 right-2  bg-lime-500  text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                  title="NOVA 2"
                >
               ${list[i].novaGroup}
                </div>
              </div>

              <div class="p-4">
                <p class="text-xs text-emerald-600 font-semibold mb-1 truncate">
                ${list[i].
brand
}
                </p>
                <h3
                  class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors"
                >
                  ${list[i].name}
                </h3>

                <div class="flex items-center gap-3 text-xs text-gray-500 mb-3">
                  <span><i class="fa-solid fa-weight-scale mr-1"></i>250g</span>
                  <span
                    ><i class="fa-solid fa-fire mr-1"></i>${list[i].nutrients.
calories} kcal/100g</span
                  >
                </div>

                <!-- Mini Nutrition -->
                <div class="grid grid-cols-4 gap-1 text-center">
                  <div class="bg-emerald-50 rounded p-1.5">
                    <p class="text-xs font-bold text-emerald-700">${list[i].nutrients.
protein

}</p>
                    <p class="text-[10px] text-gray-500">Protein</p>
                  </div>
                  <div class="bg-blue-50 rounded p-1.5">
                    <p class="text-xs font-bold text-blue-700">${list[i].nutrients.carbs}</p>
                    <p class="text-[10px] text-gray-500">Carbs</p>
                  </div>
                  <div class="bg-purple-50 rounded p-1.5">
                    <p class="text-xs font-bold text-purple-700">${list[i].nutrients.
fat}</p>
                    <p class="text-[10px] text-gray-500">Fat</p>
                  </div>
                  <div class="bg-orange-50 rounded p-1.5">
                    <p class="text-xs font-bold text-orange-700">${list[i].nutrients.sugar}</p>
                    <p class="text-[10px] text-gray-500">Sugar</p>
                  </div>
                </div>
              </div>
            </div>
          
           
    `
};
document.getElementById("products-grid").innerHTML=blackBox;

}
 let recipeCode
const card = document.getElementById("details-card");
const showSearch=document.querySelectorAll(".product-card")
document.addEventListener("click",function(e){
    const clicked = e.target.closest(".product-card");
   
if(clicked){
 recipeCode=clicked.getAttribute("data-barcode")
card.classList.remove("hidden");
 displayCard(result);
console.log(recipeCode);


console.log("success");
}
})
let result
let meal
async function moreRecipe(product) {
    const req=await fetch(`https://nutriplan-api.vercel.app/api/products/category/${product}`)
const response=await req.json();
console.log(response);

result=response.results
console.log(result);


display(result);

 
}




function  displayCard(list){
  
  
let blackBox=''
 meal=result.find(item => item.barcode == recipeCode)
  blackBox+=`    <div class="bg-white rounded-2xl p-6 max-w-md w-full mx-4">
 
    
      <div class="flex items-center gap-4 mb-6 child"  data-barcode=${meal.barcode} >
        <img
          src=${meal.image}
          alt=""
          class="w-16 h-16 rounded-xl object-cover"
        />
        <div>
          <h3 class="text-xl font-bold text-gray-900">Log This Meal</h3>
          <p class="text-gray-500 text-sm" id="recipe-name">${meal.name}</p>
        </div>
      </div>

      <div class="mb-6">
        <label class="block text-sm font-semibold text-gray-700 mb-2"
          >Number of Servings</label
        >
        <div class="flex items-center gap-3">
          <button onclick="decrement()"
            id="decrease-servings"
            class="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
          >
            <i class="text-gray-600" data-fa-i2svg=""
              ><svg
                class="svg-inline--fa fa-minus"
                data-prefix="fas"
                data-icon="minus"
                role="img"
                viewBox="0 0 448 512"
                aria-hidden="true"
                data-fa-i2svg=""
              >
                <path
                  fill="currentColor"
                  d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"
                ></path></svg
            ></i>
          </button>
          <input
            type="number"
            id="meal-servings"
            value="1"
            min="0.5"
            max="10"
            step="0.5"
            class="w-20 text-center text-xl font-bold border-2 border-gray-200 rounded-lg py-2"
          />
          <button onclick="increment()"
            id="increase-servings"
            class="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
          >
            <i class="text-gray-600" data-fa-i2svg=""
              ><svg
                class="svg-inline--fa fa-plus"
                data-prefix="fas"
                data-icon="plus"
                role="img"
                viewBox="0 0 448 512"
                aria-hidden="true"
                data-fa-i2svg=""
              >
                <path
                  fill="currentColor"
                  d="M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z"
                ></path></svg
            ></i>
          </button>
        </div>
      </div>

      <div class="bg-emerald-50 rounded-xl p-4 mb-6">
        <p class="text-sm text-gray-600 mb-2">
          Estimated nutrition per serving:
        </p>
        <div class="grid grid-cols-4 gap-2 text-center">
          <div>
            <p
              class="text-lg font-bold text-emerald-600"
              id="modal-calories"
            >${meal.nutrients.
calories




}</p>
            <p class="text-xs text-gray-500">Calories</p>
          </div>
          <div>
            <p class="text-lg font-bold text-blue-600" id="modal-protein">${meal.nutrients.protein}

</p>
            <p class="text-xs text-gray-500">Protein</p>
          </div>
          <div>
            <p class="text-lg font-bold text-amber-600" id="modal-carbs">${meal.nutrients.carbs}


</p>
            <p class="text-xs text-gray-500">Carbs</p>
          </div>
          <div>
            <p class="text-lg font-bold text-purple-600" id="modal-fat">${meal.nutrients
.fat}
</p>
            <p class="text-xs text-gray-500">Fat</p>
          </div>
        </div>
      </div>

      <div class="flex gap-3">
        <button
          id="cancel-log-meal"
          class="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all"
        >
          Cancel
        </button>
        <button
          id="confirm-log-meal"
          class="flex-1 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all"
        >
          <i class="mr-2" data-fa-i2svg=""
            ><svg
              class="svg-inline--fa fa-clipboard-list"
              data-prefix="fas"
              data-icon="clipboard-list"
              role="img"
              viewBox="0 0 384 512"
              aria-hidden="true"
              data-fa-i2svg=""
            >
              <path
                fill="currentColor"
                d="M311.4 32l8.6 0c35.3 0 64 28.7 64 64l0 352c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l8.6 0C83.6 12.9 104.3 0 128 0L256 0c23.7 0 44.4 12.9 55.4 32zM248 112c13.3 0 24-10.7 24-24s-10.7-24-24-24L136 64c-13.3 0-24 10.7-24 24s10.7 24 24 24l112 0zM128 256a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm32 0c0 13.3 10.7 24 24 24l112 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-112 0c-13.3 0-24 10.7-24 24zm0 128c0 13.3 10.7 24 24 24l112 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-112 0c-13.3 0-24 10.7-24 24zM96 416a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"
              ></path></svg
          ></i>
          Log Meal
        </button>
      </div>
    </div>
      </div>
`
document.getElementById("details-card").innerHTML=blackBox;
 }





const barcodeMeal=document.getElementById("barcode-input")
barcodeMeal.addEventListener("input",function (e) {
   const inputcode=e.target.value; 
   getCode(inputcode)
});

const barSearch=document.getElementById("barcode-input")
const barItem=document.getElementById("lookup-barcode-btn")
barItem.addEventListener("click",function(e){
 const item=barSearch.value
 console.log("ok");
 
    getCode(item)
})
async function getCode(bcode) {
    const req=await fetch(`https://nutriplan-api.vercel.app/api/products/barcode/${bcode}`)
const response=await req.json();
console.log(response);

const result=response.result
console.log(result);
displayCode(result)


}
function displayCode(list){
  const arr=Array.isArray(list)?list:[list]
let blackBox=" ";
 {
    blackBox+=`  <div
              class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-barcode=${list.barcode
}
            >
              <div
                class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden"
              >
                <img
                  class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                  src=${list.image}
                  alt="Product Name"
                  loading="lazy"
                />

                <!-- Nutri-Score Badge -->
                <div
                  class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase"
                >
              ${list.nutritionGrade
}    
                </div>

                <!-- NOVA Badge -->
                <div
                  class="absolute top-2 right-2  bg-lime-500  text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                  title="NOVA 2"
                >
               ${list.novaGroup}
                </div>
              </div>

              <div class="p-4">
                <p class="text-xs text-emerald-600 font-semibold mb-1 truncate">
                ${list.
brand
}
                </p>
                <h3
                  class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors"
                >
                  ${list.name}
                </h3>

                <div class="flex items-center gap-3 text-xs text-gray-500 mb-3">
                  <span><i class="fa-solid fa-weight-scale mr-1"></i>250g</span>
                  <span
                    ><i class="fa-solid fa-fire mr-1"></i>${list.nutrients.
calories} kcal/100g</span
                  >
                </div>

                <!-- Mini Nutrition -->
                <div class="grid grid-cols-4 gap-1 text-center">
                  <div class="bg-emerald-50 rounded p-1.5">
                    <p class="text-xs font-bold text-emerald-700">${list.nutrients.
protein

}</p>
                    <p class="text-[10px] text-gray-500">Protein</p>
                  </div>
                  <div class="bg-blue-50 rounded p-1.5">
                    <p class="text-xs font-bold text-blue-700">${list.nutrients.carbs}</p>
                    <p class="text-[10px] text-gray-500">Carbs</p>
                  </div>
                  <div class="bg-purple-50 rounded p-1.5">
                    <p class="text-xs font-bold text-purple-700">${list.nutrients.
fat}</p>
                    <p class="text-[10px] text-gray-500">Fat</p>
                  </div>
                  <div class="bg-orange-50 rounded p-1.5">
                    <p class="text-xs font-bold text-orange-700">${list.nutrients.sugar}</p>
                    <p class="text-[10px] text-gray-500">Sugar</p>
                  </div>
                </div>
              </div>
            </div>
          
           
    `
};
document.getElementById("products-grid").innerHTML=blackBox;

}


document.addEventListener("click", function (e) {
  const btn = e.target.closest("#cancel-log-meal");
  if (btn) {
    card.classList.add("hidden");
    console.log("suc");
    
  }
 
});
document.addEventListener("click", function (e) {
  const btn = e.target.closest("#confirm-log-meal");
  if (btn) {
 Swal.fire({
  title: "Meal Logged!",
  text: `!${meal.name}${meal.nutrients.
calories}`,
  icon: "success",
    timer:1000,
  showConfirmButton:false,
 
});
 card.classList.add("hidden");
    let history=JSON.parse(localStorage.getItem("calcRecipe"))||[];

  const add=
  meal
  

history.push(add);
localStorage.setItem("calcRecipe",JSON.stringify(history))
    console.log("succsess");
    
    
  }
  
})




  

