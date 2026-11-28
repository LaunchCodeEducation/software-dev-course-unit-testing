// Calculate discount
function calculateDiscount(price, discountRate) {
    if (typeof price !== 'number' || typeof discountRate !== 'number') return null;
    if (discountRate < 0 || discountRate > 1) return null;
    let discount = price * discountRate;
    return price - discount;
}

function filterProducts(products, callback) {
    if (!Array.isArray(products) || typeof callback !== 'function') return [];
    // Filter products
    let result = [];

    for (let i = 0; i < products.length; i++) {
        if (callback(products[i])) {
            result.push(products[i]);
        }
    }

    return result;
}

function sortInventory(inventory, key) {
    if (!Array.isArray(inventory) || typeof key !== 'string') return [];
    // Sort inventory by key
    let result = [...inventory];

    result.sort(function (a, b) {
        if (a[key] < b[key]) {
            return -1;
        }

        if (a[key] > b[key]) {
            return 1;
        }

        return 0;
    });

    return result;
}



// Export functions
module.exports = {
    calculateDiscount,
    filterProducts,
    sortInventory
};
