// Question #1: Shipping Cost Calculator

function calculateShippingCost(orders) {
  // เริ่มเขียนโค้ดตรงนี้
  orders.forEach(order => {
    let result = "";

    if (order.total >= 6000) {
      result = "Shipping is free."
    } else if (order.total >= 3000) {
      result = "Shipping cost is 250 Baht."
    } else {
      result = "Shipping cost is 500 Baht."
    }

    console.log(`Order ${order.orderId}: ${result}`);
  })

}

// ตัวอย่างการใช้งาน
const orders = [
  {
    orderId: 1,
    total: 6000,
  },
  {
    orderId: 2,
    total: 3000,
  },
  {
    orderId: 3,
    total: 150,
  },
];

(calculateShippingCost(orders));
// Order Id 1: "Shipping is free."
// Order Id 2: "Shipping cost is 250 Baht."
// Order Id 3: "Shipping cost is 500 Baht."
