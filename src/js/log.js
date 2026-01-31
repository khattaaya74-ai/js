const change = document.getElementById("logged-items-list");
const logBtn = document.getElementById("log-btn");
const scanBtn = document.getElementById("scan-btn");
document.addEventListener("click", function (e) {
  if (e.target.closest("#log-btn")) {
    location.href = "index.html";
  }
});
document.addEventListener("click", function (e) {
  if (e.target.closest("#scan-btn")) {
    location.href = "product.html";
  }
});

let recipes = localStorage.getItem("calcMeal")
  ? JSON.parse(localStorage.getItem("calcMeal"))
  : [];
let products = localStorage.getItem("calcRecipe")
  ? JSON.parse(localStorage.getItem("calcRecipe"))
  : [];
let allItems = recipes
  .map((item, idx) => ({ ...item, type: "recipe", originalIndex: idx }))
  .concat(
    products.map((item, idx) => ({
      ...item,
      type: "product",
      originalIndex: idx,
    })),
  );

if (allItems.length > 0) {
  change.classList.add("hidden");
  logBtn.classList.add("hidden");
  scanBtn.classList.add("hidden");
  displayCombined(allItems);
  console.log("hide");
} else {
  change.classList.remove("hidden");
  logBtn.classList.remove("hidden");
  scanBtn.classList.remove("hidden");
  console.log("ok");
}

function deleteCombined(index) {
  allItems.splice(index, 1);
  recipes = allItems
    .filter((i) => i.type === "recipe")
    .map((i) => {
      let { type, originalIndex, ...rest } = i;
      return rest;
    });
  products = allItems
    .filter((i) => i.type === "product")
    .map((i) => {
      let { type, originalIndex, ...rest } = i;
      return rest;
    });
  localStorage.setItem("calcMeal", JSON.stringify(recipes));
  localStorage.setItem("calcRecipe", JSON.stringify(products));
  if (allItems.length > 0) {
    displayCombined(allItems);
  } else {
    displayCombined([]);
  }
}

function clearAll() {
  Swal.fire({
    title: "Clear Today's Log??",
    text: "This will remove all logged food items for today.!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
        localStorage.clear();
  allItems = [];
  displayCombined([]);
      Swal.fire({
        title: "Deleted!",
        text: "Your file has been deleted.",
        icon: "success",
      });
    }
  });
  
}

function displayCombined(list) {
  let blackBox = "";

  const responseData = Array.isArray(list) ? list : [list];

 
  let totalCalories = 0;
  let totalProtein = 0;
  let totalCarbs = 0;
  let totalFat = 0;

  for (let item of responseData) {
    if (item.type === "recipe") {
      totalCalories += item.perServing.calories;
      totalProtein += item.perServing.protein;
      totalCarbs += item.perServing.carbs;
      totalFat += item.perServing.fat;
    } else if (item.type === "product") {
      totalCalories += item.nutrients.calories;
      totalProtein += item.nutrients.protein;
      totalCarbs += item.nutrients.carbs;
      totalFat += item.nutrients.fat;
    }
  }

  const goal = 2000;
  const proteinGoal = 50;
  const carbsGoal = 250;
  const fatGoal = 65;

  const caloriesPercent = Math.round((totalCalories / goal) * 100);
  const ProteinPercent = Math.round((totalProtein / proteinGoal) * 100);
  const carbsPercent = Math.round((totalCarbs / carbsGoal) * 100);
  const fatPercent = Math.round((totalFat / fatGoal) * 100);

  blackBox += `
    <h3 class="text-lg font-bold text-gray-900 mb-4">
      <i class="fa-solid fa-fire text-orange-500 mr-2"></i>
      Today's Nutrition
    </h3>

    <!-- Progress Bars -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <!-- Calories Progress -->
      <div class="bg-emerald-50 rounded-xl p-4">
        <div class="flex items-center justify-between mb-2">
          <span class="text-sm font-semibold text-gray-700">Calories</span>
          <span class="text-sm text-gray-500">${caloriesPercent}%</span>
        </div>
        <div class="w-full bg-gray-200 rounded-full h-2.5">
          <div class="${caloriesPercent > 100 ? "bg-red-500" : "bg-emerald-500"} h-2.5 rounded-full" style="width:${caloriesPercent > 100 ? 100 : caloriesPercent}%"></div>
        </div>
        <div class="flex items-center justify-between text-xs mt-1">
          <span class="font-bold text-emerald-600">${totalCalories}</span>
          <span class="font-bold text-emerald-600">/${goal}</span>
        </div>
      </div>
      <!-- Protein Progress -->
      <div class="bg-blue-50 rounded-xl p-4">
        <div class="flex items-center justify-between mb-2">
          <span class="text-sm font-semibold text-gray-700">Protein</span>
          <span class="text-sm text-gray-500">${ProteinPercent}%</span>
        </div>
        <div class="w-full bg-gray-200 rounded-full h-2.5">
          <div class="${ProteinPercent > 100 ? "bg-red-500" : "bg-blue-500"} h-2.5 rounded-full" style="width:${ProteinPercent > 100 ? 100 : ProteinPercent}%"></div>
        </div>
        <div class="flex items-center justify-between text-xs mt-1">
          <span class="font-bold text-emerald-600">${totalProtein}g</span>
          <span class="font-bold text-emerald-600">/${proteinGoal}g</span>
        </div>
      </div>
      <!-- Carbs Progress -->
      <div class="bg-amber-50 rounded-xl p-4">
        <div class="flex items-center justify-between mb-2">
          <span class="text-sm font-semibold text-gray-700">Carbs</span>
          <span class="text-sm text-gray-500">${carbsPercent}%</span>
        </div>
        <div class="w-full bg-gray-200 rounded-full h-2.5">
          <div class="${carbsPercent > 100 ? "bg-red-500" : "bg-amber-500"} h-2.5 rounded-full" style="width:${carbsPercent > 100 ? 100 : carbsPercent}%"></div>
        </div>
        <div class="flex items-center justify-between text-xs mt-1">
          <span class="font-bold text-emerald-600">${totalCarbs}g</span>
          <span class="font-bold text-emerald-600">/${carbsGoal}g</span>
        </div>
      </div>
      <!-- Fat Progress -->
      <div class="bg-purple-50 rounded-xl p-4">
        <div class="flex items-center justify-between mb-2">
          <span class="text-sm font-semibold text-gray-700">Fat</span>
          <span class="text-sm text-gray-500">${fatPercent}%</span>
        </div>
        <div class="w-full bg-gray-200 rounded-full h-2.5">
          <div class="${fatPercent > 100 ? "bg-red-500" : "bg-purple-500"} h-2.5 rounded-full" style="width:${fatPercent > 100 ? 100 : fatPercent}%"></div>
        </div>
        <div class="flex items-center justify-between text-xs mt-1">
          <span class="font-bold text-emerald-600">${totalFat}g</span>
          <span class="font-bold text-emerald-600">/${fatGoal}g</span>
        </div>
      </div>
    </div>

    <!-- Logged Items -->
    <div id="logged-items-list" class="space-y-2">`;

  if (responseData.length === 0) {
    blackBox += `
      <!-- Empty State -->
      <div class="text-center py-8 text-gray-500">
        <i class="fa-solid fa-utensils text-4xl mb-3 text-gray-300"></i>
        <p class="font-medium">No meals logged today</p>
        <p class="text-sm mb-4">Add meals from the Meals page or scan products</p>
        <div class="flex gap-4 justify-center">
          <button id="log-btn" class="quick-log-btn bg-emerald-600 rounded-xl px-4 py-2 border-2 border-gray-200 hover:border-emerald-500 transition-all text-left flex items-center gap-2">
            <div class="w-6 h-6 rounded-xl bg-emerald-100 flex items-center justify-center">
              <i class="fa-solid fa-plus text-emerald-600 text-sm"></i>
            </div>
            <div>
              <p class="font-semibold text-white">Browse Recipe</p>
            </div>
          </button>
          <button id="scan-btn" class="quick-log-btn bg-blue-600 rounded-xl p-4 border-2 border-gray-200 hover:border-teal-500 transition-all flex items-center gap-2">
            <div class="w-6 h-6 rounded-xl bg-teal-100 flex items-center justify-center">
              <i class="fa-solid fa-barcode text-teal-600 text-xl"></i>
            </div>
            <div>
              <p class="font-semibold text-white">Scan Product</p>
            </div>
          </button>
        </div>
      </div>`;
  } else {
    for (let i = 0; i < responseData.length; i++) {
      const item = responseData[i];
      const isRecipe = item.type === "recipe";
      const name = isRecipe ? item.recipeName : item.name;
      const servings = isRecipe ? item.servings : "1";
      const typeLabel = isRecipe ? "Recipe" : "Product";
      const nutrients = isRecipe ? item.perServing : item.nutrients;
      blackBox += `
        <div class="border-t border-gray-200 pt-4">
          <div class="flex items-center justify-between mb-3">
            <h4 class="text-sm font-semibold text-gray-700">Logged Items ${i + 1}</h4>
            <button onclick="clearAll()" id="clear-foodlog" class="text-red-500 hover:text-red-600 text-sm font-medium">
              <i class="fa-solid fa-trash mr-1"></i>Clear All
            </button>
          </div>
          <div class="flex items-center justify-between bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-all">
            <div class="flex items-center gap-4">
              <img src="${item.image}" alt="Meal" class="w-14 h-14 rounded-xl object-cover">
              <div>
                <p class="font-semibold text-gray-900">${name}</p>
                <p class="text-sm text-gray-500">${servings} serving <span class="mx-1">•</span> <span class="text-emerald-600">${typeLabel}</span></p>
                <p class="text-xs text-gray-400 mt-1">10:12 PM</p>
              </div>
            </div>
            <div class="flex items-center gap-4">
              <div class="text-right">
                <p class="text-lg font-bold text-emerald-600">${nutrients.calories}</p>
                <p class="text-xs text-gray-500">kcal</p>
              </div>
              <div class="md:flex gap-2 text-xs text-gray-500">
                <span class="px-2 py-1 bg-blue-50 rounded">${nutrients.protein}g P</span>
                <span class="px-2 py-1 bg-amber-50 rounded">${nutrients.carbs}g C</span>
                <span class="px-2 py-1 bg-purple-50 rounded">${nutrients.fat}g F</span>
              </div>
              <button onclick="deleteCombined(${i})" class="remove-foodlog-item text-gray-400 hover:text-red-500 transition-all p-2">
                <i class="fa-solid fa-trash-can"></i>
              </button>
            </div>
          </div>
        </div>`;
    }
  }

  blackBox += `</div>`;

  document.getElementById("foodlog-today-section").innerHTML = blackBox;
}
/*
function displayLog(list) {
  let blackBox = "";

  const responseData = Array.isArray(list) ? list : [list];

 
  let totalCalories = 0;
  let totalProtein = 0;
  let totalCarbs = 0;
  let totalFat = 0;

  for (let item of responseData) {
    totalCalories += item.perServing.calories;
    totalProtein += item.perServing.protein;
    totalCarbs += item.perServing.carbs;
    totalFat += item.perServing.fat;
  }

  const goal = 2000;
  const proteinGoal = 50;
  const carbsGoal = 250;
  const fatGoal = 65;

  const caloriesPercent = Math.round((totalCalories / goal) * 100);
  const ProteinPercent = Math.round((totalProtein / proteinGoal) * 100);
  const carbsPercent = Math.round((totalCarbs / carbsGoal) * 100);
  const fatPercent = Math.round((totalFat / fatGoal) * 100);

  blackBox += `
    <h3 class="text-lg font-bold text-gray-900 mb-4">
      <i class="fa-solid fa-fire text-orange-500 mr-2"></i>
      Today's Nutrition
    </h3>

    <!-- Progress Bars -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <!-- Calories Progress -->
      <div class="bg-emerald-50 rounded-xl p-4">
        <div class="flex items-center justify-between mb-2">
          <span class="text-sm font-semibold text-gray-700">Calories</span>
          <span class="text-sm text-gray-500">${caloriesPercent}%</span>
        </div>
        <div class="w-full bg-gray-200 rounded-full h-2.5">
          <div class="${caloriesPercent > 100 ? "bg-red-500" : "bg-emerald-500"} h-2.5 rounded-full" style="width:${caloriesPercent > 100 ? 100 : caloriesPercent}%"></div>
        </div>
        <div class="flex items-center justify-between text-xs mt-1">
          <span class="font-bold text-emerald-600">${totalCalories}</span>
          <span class="font-bold text-emerald-600">/${goal}</span>
        </div>
      </div>
      <!-- Protein Progress -->
      <div class="bg-blue-50 rounded-xl p-4">
        <div class="flex items-center justify-between mb-2">
          <span class="text-sm font-semibold text-gray-700">Protein</span>
          <span class="text-sm text-gray-500">${ProteinPercent}%</span>
        </div>
        <div class="w-full bg-gray-200 rounded-full h-2.5">
          <div class="${ProteinPercent > 100 ? "bg-red-500" : "bg-blue-500"} h-2.5 rounded-full" style="width:${ProteinPercent > 100 ? 100 : ProteinPercent}%"></div>
        </div>
        <div class="flex items-center justify-between text-xs mt-1">
          <span class="font-bold text-emerald-600">${totalProtein}g</span>
          <span class="font-bold text-emerald-600">/${proteinGoal}g</span>
        </div>
      </div>
      <!-- Carbs Progress -->
      <div class="bg-amber-50 rounded-xl p-4">
        <div class="flex items-center justify-between mb-2">
          <span class="text-sm font-semibold text-gray-700">Carbs</span>
          <span class="text-sm text-gray-500">${carbsPercent}%</span>
        </div>
        <div class="w-full bg-gray-200 rounded-full h-2.5">
          <div class="${carbsPercent > 100 ? "bg-red-500" : "bg-amber-500"} h-2.5 rounded-full" style="width:${carbsPercent > 100 ? 100 : carbsPercent}%"></div>
        </div>
        <div class="flex items-center justify-between text-xs mt-1">
          <span class="font-bold text-emerald-600">${totalCarbs}g</span>
          <span class="font-bold text-emerald-600">/${carbsGoal}g</span>
        </div>
      </div>
      <!-- Fat Progress -->
      <div class="bg-purple-50 rounded-xl p-4">
        <div class="flex items-center justify-between mb-2">
          <span class="text-sm font-semibold text-gray-700">Fat</span>
          <span class="text-sm text-gray-500">${fatPercent}%</span>
        </div>
        <div class="w-full bg-gray-200 rounded-full h-2.5">
          <div class="${fatPercent > 100 ? "bg-red-500" : "bg-purple-500"} h-2.5 rounded-full" style="width:${fatPercent > 100 ? 100 : fatPercent}%"></div>
        </div>
        <div class="flex items-center justify-between text-xs mt-1">
          <span class="font-bold text-emerald-600">${totalFat}g</span>
          <span class="font-bold text-emerald-600">/${fatGoal}g</span>
        </div>
      </div>
    </div>

    <!-- Logged Items -->
    <div id="logged-items-list" class="space-y-2">`;

  if (responseData.length === 0) {
    blackBox += `
      <!-- Empty State -->
      <div class="text-center py-8 text-gray-500">
        <i class="fa-solid fa-utensils text-4xl mb-3 text-gray-300"></i>
        <p class="font-medium">No meals logged today</p>
        <p class="text-sm mb-4">Add meals from the Meals page or scan products</p>
        <div class="flex gap-4 justify-center">
          <button id="log-btn" class="quick-log-btn bg-emerald-600 rounded-xl px-4 py-2 border-2 border-gray-200 hover:border-emerald-500 transition-all text-left flex items-center gap-2">
            <div class="w-6 h-6 rounded-xl bg-emerald-100 flex items-center justify-center">
              <i class="fa-solid fa-plus text-emerald-600 text-sm"></i>
            </div>
            <div>
              <p class="font-semibold text-white">Browse Recipe</p>
            </div>
          </button>
          <button id="scan-btn" class="quick-log-btn bg-blue-600 rounded-xl p-4 border-2 border-gray-200 hover:border-teal-500 transition-all flex items-center gap-2">
            <div class="w-6 h-6 rounded-xl bg-teal-100 flex items-center justify-center">
              <i class="fa-solid fa-barcode text-teal-600 text-xl"></i>
            </div>
            <div>
              <p class="font-semibold text-white">Scan Product</p>
            </div>
          </button>
        </div>
      </div>`;
  } else {
    for (let i = 0; i < responseData.length; i++) {
      blackBox += `
        <div class="border-t border-gray-200 pt-4">
          <div class="flex items-center justify-between mb-3">
            <h4 class="text-sm font-semibold text-gray-700">Logged Items ${i + 1}</h4>
            <button onclick="clearAll()" id="clear-foodlog" class="text-red-500 hover:text-red-600 text-sm font-medium">
              <i class="fa-solid fa-trash mr-1"></i>Clear All
            </button>
          </div>
          <div class="flex items-center justify-between bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-all">
            <div class="flex items-center gap-4">
              <img src="${responseData[i].image}" alt="Meal" class="w-14 h-14 rounded-xl object-cover">
              <div>
                <p class="font-semibold text-gray-900">${responseData[i].recipeName}</p>
                <p class="text-sm text-gray-500">${responseData[i].servings} <span class="mx-1">•</span> <span class="text-emerald-600">Recipe</span></p>
                <p class="text-xs text-gray-400 mt-1">10:12 PM</p>
              </div>
            </div>
            <div class="flex items-center gap-4">
              <div class="text-right">
                <p class="text-lg font-bold text-emerald-600">${responseData[i].perServing.calories}</p>
                <p class="text-xs text-gray-500">kcal</p>
              </div>
              <div class="md:flex gap-2 text-xs text-gray-500">
                <span class="px-2 py-1 bg-blue-50 rounded">${responseData[i].perServing.protein}g P</span>
                <span class="px-2 py-1 bg-amber-50 rounded">${responseData[i].perServing.carbs}g C</span>
                <span class="px-2 py-1 bg-purple-50 rounded">${responseData[i].perServing.fat}g F</span>
              </div>
              <button onclick="deleteItem(${i})" class="remove-foodlog-item text-gray-400 hover:text-red-500 transition-all p-2">
                <i class="fa-solid fa-trash-can"></i>
              </button>
            </div>
          </div>
        </div>`;
    }
  }

  // blackBox += `</div>`;

  document.getElementById("foodlog-today-section").innerHTML = blackBox;
}
*/
// function searchDisplay(list) {
//   let blackBox = "";

//   const responseData = Array.isArray(list) ? list : [list];

 
//   let totalCalories = 0;
//   let totalProtein = 0;
//   let totalCarbs = 0;
//   let totalFat = 0;

//   for (let item of responseData) {
//     totalCalories += item.nutrients.calories;
//     totalProtein += item.nutrients.protein;
//     totalCarbs += item.nutrients.carbs;
//     totalFat += item.nutrients.fat;
//   }

//   const goal = 2000;
//   const proteinGoal = 50;
//   const carbsGoal = 250;
//   const fatGoal = 65;

//   const caloriesPercent = Math.round((totalCalories / goal) * 100);
//   const ProteinPercent = Math.round((totalProtein / proteinGoal) * 100);
//   const carbsPercent = Math.round((totalCarbs / carbsGoal) * 100);
//   const fatPercent = Math.round((totalFat / fatGoal) * 100);

//   blackBox += `
//     <h3 class="text-lg font-bold text-gray-900 mb-4">
//       <i class="fa-solid fa-fire text-orange-500 mr-2"></i>
//       Today's Nutrition
//     </h3>

//     <!-- Progress Bars -->
//     <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
//       <!-- Calories Progress -->
//       <div class="bg-emerald-50 rounded-xl p-4">
//         <div class="flex items-center justify-between mb-2">
//           <span class="text-sm font-semibold text-gray-700">Calories</span>
//           <span class="text-sm text-gray-500">${caloriesPercent}%</span>
//         </div>
//         <div class="w-full bg-gray-200 rounded-full h-2.5">
//           <div class="${caloriesPercent > 100 ? "bg-red-500" : "bg-emerald-500"} h-2.5 rounded-full" style="width:${caloriesPercent > 100 ? 100 : caloriesPercent}%"></div>
//         </div>
//         <div class="flex items-center justify-between text-xs mt-1">
//           <span class="font-bold text-emerald-600">${totalCalories}</span>
//           <span class="font-bold text-emerald-600">/${goal}</span>
//         </div>
//       </div>
//       <!-- Protein Progress -->
//       <div class="bg-blue-50 rounded-xl p-4">
//         <div class="flex items-center justify-between mb-2">
//           <span class="text-sm font-semibold text-gray-700">Protein</span>
//           <span class="text-sm text-gray-500">${ProteinPercent}%</span>
//         </div>
//         <div class="w-full bg-gray-200 rounded-full h-2.5">
//           <div class="${ProteinPercent > 100 ? "bg-red-500" : "bg-blue-500"} h-2.5 rounded-full" style="width:${ProteinPercent > 100 ? 100 : ProteinPercent}%"></div>
//         </div>
//         <div class="flex items-center justify-between text-xs mt-1">
//           <span class="font-bold text-emerald-600">${totalProtein}g</span>
//           <span class="font-bold text-emerald-600">/${proteinGoal}g</span>
//         </div>
//       </div>
//       <!-- Carbs Progress -->
//       <div class="bg-amber-50 rounded-xl p-4">
//         <div class="flex items-center justify-between mb-2">
//           <span class="text-sm font-semibold text-gray-700">Carbs</span>
//           <span class="text-sm text-gray-500">${carbsPercent}%</span>
//         </div>
//         <div class="w-full bg-gray-200 rounded-full h-2.5">
//           <div class="${carbsPercent > 100 ? "bg-red-500" : "bg-amber-500"} h-2.5 rounded-full" style="width:${carbsPercent > 100 ? 100 : carbsPercent}%"></div>
//         </div>
//         <div class="flex items-center justify-between text-xs mt-1">
//           <span class="font-bold text-emerald-600">${totalCarbs}g</span>
//           <span class="font-bold text-emerald-600">/${carbsGoal}g</span>
//         </div>
//       </div>
//       <!-- Fat Progress -->
//       <div class="bg-purple-50 rounded-xl p-4">
//         <div class="flex items-center justify-between mb-2">
//           <span class="text-sm font-semibold text-gray-700">Fat</span>
//           <span class="text-sm text-gray-500">${fatPercent}%</span>
//         </div>
//         <div class="w-full bg-gray-200 rounded-full h-2.5">
//           <div class="${fatPercent > 100 ? "bg-red-500" : "bg-purple-500"} h-2.5 rounded-full" style="width:${fatPercent > 100 ? 100 : fatPercent}%"></div>
//         </div>
//         <div class="flex items-center justify-between text-xs mt-1">
//           <span class="font-bold text-emerald-600">${totalFat}g</span>
//           <span class="font-bold text-emerald-600">/${fatGoal}g</span>
//         </div>
//       </div>
//     </div>

//     <!-- Logged Items -->
//     <div id="logged-items-list" class="space-y-2">`;

//   if (responseData.length === 0) {
//     blackBox += `
//       <!-- Empty State -->
//       <div class="text-center py-8 text-gray-500">
//         <i class="fa-solid fa-utensils text-4xl mb-3 text-gray-300"></i>
//         <p class="font-medium">No meals logged today</p>
//         <p class="text-sm mb-4">Add meals from the Meals page or scan products</p>
//         <div class="flex gap-4 justify-center">
//           <button id="log-btn" class="quick-log-btn bg-emerald-600 rounded-xl px-4 py-2 border-2 border-gray-200 hover:border-emerald-500 transition-all text-left flex items-center gap-2">
//             <div class="w-6 h-6 rounded-xl bg-emerald-100 flex items-center justify-center">
//               <i class="fa-solid fa-plus text-emerald-600 text-sm"></i>
//             </div>
//             <div>
//               <p class="font-semibold text-white">Browse Recipe</p>
//             </div>
//           </button>
//           <button id="scan-btn" class="quick-log-btn bg-blue-600 rounded-xl p-4 border-2 border-gray-200 hover:border-teal-500 transition-all flex items-center gap-2">
//             <div class="w-6 h-6 rounded-xl bg-teal-100 flex items-center justify-center">
//               <i class="fa-solid fa-barcode text-teal-600 text-xl"></i>
//             </div>
//             <div>
//               <p class="font-semibold text-white">Scan Product</p>
//             </div>
//           </button>
//         </div>
//       </div>`;
//   } else {
//     for (let i = 0; i < responseData.length; i++) {
//       blackBox += `
//         <div class="border-t border-gray-200 pt-4">
//           <div class="flex items-center justify-between mb-3">
//             <h4 class="text-sm font-semibold text-gray-700">Logged Items ${i + 1}</h4>
//             <button onclick="clearAll()" id="clear-foodlog" class="text-red-500 hover:text-red-600 text-sm font-medium">
//               <i class="fa-solid fa-trash mr-1"></i>Clear All
//             </button>
//           </div>
//           <div class="flex items-center justify-between bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-all">
//             <div class="flex items-center gap-4">
//               <img src="${responseData[i].image}" alt="Meal" class="w-14 h-14 rounded-xl object-cover">
//               <div>
//                 <p class="font-semibold text-gray-900">${responseData[i].name}</p>
//                 <p class="text-sm text-gray-500">1 serving <span class="mx-1">•</span> <span class="text-emerald-600">Product</span></p>
//                 <p class="text-xs text-gray-400 mt-1">10:12 PM</p>
//               </div>
//             </div>
//             <div class="flex items-center gap-4">
//               <div class="text-right">
//                 <p class="text-lg font-bold text-emerald-600">${responseData[i].nutrients.calories}</p>
//                 <p class="text-xs text-gray-500">kcal</p>
//               </div>
//               <div class="md:flex gap-2 text-xs text-gray-500">
//                 <span class="px-2 py-1 bg-blue-50 rounded">${responseData[i].nutrients.protein}g P</span>
//                 <span class="px-2 py-1 bg-amber-50 rounded">${responseData[i].nutrients.carbs}g C</span>
//                 <span class="px-2 py-1 bg-purple-50 rounded">${responseData[i].nutrients.fat}g F</span>
//               </div>
//               <button onclick="deleteRecipe(${i})" class="remove-foodlog-item text-gray-400 hover:text-red-500 transition-all p-2">
//                 <i class="fa-solid fa-trash-can"></i>
//               </button>
//             </div>
//           </div>
//         </div>`;
//     }
//   }

//   // blackBox += `</div>`;

//   document.getElementById("foodlog-today-section").innerHTML = blackBox;
// }
