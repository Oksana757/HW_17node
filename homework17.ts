
function calculateTotal(price: number, quantity: number, discount: number = 0): number {
  const totalWithoutDiscount = price * quantity;
  const discountAmount = totalWithoutDiscount * (discount / 100);
  return totalWithoutDiscount - discountAmount;
}

let id: string | number;

function displayId(idValue: string | number): void {
  if (typeof idValue === "string") {
    console.log(`ID (строка в верхнем регистре): ${idValue.toUpperCase()}`);
  } else if (typeof idValue === "number") {
    console.log(`ID (число, умноженное на 10): ${idValue * 10}`);
  }
}

interface Order {
  orderId: string;
  amount: number;
  status: "pending" | "shipped" | "delivered";
}

function filterOrdersByStatus(ordersList: Order[], targetStatus: "pending" | "shipped" | "delivered"): Order[] {
  return ordersList.filter(order => order.status === targetStatus);
}



type ProductTuple = [string, number, number];


interface Inventory {
  [productName: string]: number;
}

function updateStock(inventory: Inventory, productInfo: ProductTuple): Inventory {
  const [name, , quantityChange] = productInfo; 

  if (inventory[name] !== undefined) {
    inventory[name] += quantityChange; 
  } else {
    inventory[name] = quantityChange;  
  }

  return inventory;
}



console.log(" Задания 1 ");
console.log(`Без скидки (100 * 3): ${calculateTotal(100, 3)} Euro`);
console.log(`Со скидкой 10% (100 * 3 - 10%): ${calculateTotal(100, 3, 10)} Euru`);

console.log(" Задания 2 ");
displayId("user_admin"); 
displayId(45);         

console.log("Задания 3");
const myOrders: Order[] = [
  { orderId: "A1", amount: 1500, status: "pending" },
  { orderId: "B2", amount: 3000, status: "shipped" },
  { orderId: "C3", amount: 450, status: "pending" },
  { orderId: "D4", amount: 990, status: "delivered" }
];
const pendingOrders = filterOrdersByStatus(myOrders, "pending");
console.log("Заказы со статусом 'pending':", pendingOrders);

console.log("Задания 4");
const currentInventory: Inventory = {
  "Ноутбук": 5,
  "Мышка": 12
};

const newProduct: ProductTuple = ["Клавиатура", 2500, 7]; 
const existingProduct: ProductTuple = ["Ноутбук", 80000, 3]; 

console.log("Инвентарь до обновления:", { ...currentInventory });
updateStock(currentInventory, newProduct);
updateStock(currentInventory, existingProduct);
console.log("Инвентарь после обновления:", currentInventory);