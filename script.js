// Smoothie class for creating a smoothie object
class Smoothie {
  constructor(size, base, fruits, sweetener, extras, total) {
    this.size = size;
    this.base = base;
    this.fruits = fruits;
    this.sweetener = sweetener;
    this.extras = extras;
    this.total = total;
  }

  // function that returns a text description for display
  describe() {
    return `
      <div class="smoothie-card">
        <h2>Your Smoothie Summary</h2>
        <p><strong>Size:</strong> ${this.size}</p>
        <p><strong>Base:</strong> ${this.base}</p>
        <p><strong>Fruits:</strong> ${this.fruits.length > 0 ? this.fruits.join(', ') : 'None'}</p>
        <p><strong>Sweetener:</strong> ${this.sweetener}</p>
        <p><strong>Add-ons:</strong> ${this.extras.length > 0 ? this.extras.join(', ') : 'None'}</p>
        <h3>Total Price: $${this.total.toFixed(2)}</h3>
        <img src="https://cdn-icons-png.flaticon.com/512/3081/3081962.png" alt="smoothie image" width="100">
      </div>
    `;
  }
}
// form submit function
document.getElementById('smoothieForm').addEventListener('submit', function(event) {
  event.preventDefault(); // stop the page from refreshing

 // grabbing user selections
  let size = document.getElementById('size').value;
  let base = document.getElementById('base').value;
  let sweetener = document.getElementById('sweetener').value;

  // get all checkboxes
  let checkedItems = document.querySelectorAll('input[type="checkbox"]:checked');
  
  let fruits = [];
  let extras = [];
  let total = 0;

   // base size cost
  if (size === 'Small') total += 4;
  else if (size === 'Medium') total += 5.5;
  else if (size === 'Large') total += 7;

  // loop through selected checkboxes
  checkedItems.forEach(item => {
    let name = item.value;
    let price = parseFloat(item.dataset.price);

    // basic sorting 
    if (["Banana", "Strawberry", "Mango", "Blueberry", "Pineapple"].includes(name)) {
      fruits.push(name);
    } else {
      extras.push(name);
    }

    total += price;
  });

// create new smoothie object
  let mySmoothie = new Smoothie(size, base, fruits, sweetener, extras, total);

  // display it in HTML
  document.getElementById('orderResult').innerHTML = mySmoothie.describe();
});
