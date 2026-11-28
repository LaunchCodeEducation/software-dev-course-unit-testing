

// Import functions from inventory.js
const {
    calculateDiscount,
    filterProducts,
    sortInventory
} = require("../inventory");


// =================================
// Tests for calculateDiscount
// =================================

// Positive test
test("applies a valid discount rate", () => {
    expect(calculateDiscount(100, 0.1)).toBe(90);
});

// Negative test
test("handles an invalid discount rate gracefully", () => {
    expect(calculateDiscount(100, -0.1)).toBe(null);
});

// Edge case
test("handles edge case with price of 0", () => {
    expect(calculateDiscount(0, 0.2)).toBe(0);
});


// =================================
// Tests for filterProducts
// =================================

// Positive test
test("filters products by price", () => {
    const products = [
        { name: "Mango", price: 2 },
        { name: "Tablet", price: 1000 },
        { name: "Pen", price: 10 }
    ];

    const result = filterProducts(products, function (product) {
        return product.price < 20;
    });

    expect(result).toEqual([
        { name: "Mango", price: 2 },
        { name: "Pen", price: 10 }
    ]);
});

// Negative test
test("handles invalid products", () => {
    expect(filterProducts("Mango", function () {
        return true;
    })).toEqual([]);
});

// Edge case
test("returns empty array when no products match", () => {
    const products = [
        { name: "Mango", price: 2 }
    ];

    const result = filterProducts(products, function (product) {
        return product.price > 100;
    });

    expect(result).toEqual([]);
});


// =================================
// Tests for sortInventory
// =================================

// Positive test
test("sorts products by price", () => {
    const products = [
        { name: "Tablet", price: 1000 },
        { name: "Mango", price: 2 },
        { name: "Pen", price: 10 }
    ];

    const result = sortInventory(products, "price");

    expect(result).toEqual([
        { name: "Mango", price: 2 },
        { name: "Pen", price: 10 },
        { name: "Tablet", price: 1000 }
    ]);
});

// Negative test
test("handles invalid inventory", () => {
    expect(sortInventory("Mango", "price")).toEqual([]);
});

// Edge case
test("sorts an empty inventory", () => {
    expect(sortInventory([], "price")).toEqual([]);
});
