import orders from '../../data/orders.js';

function findOrderById(orderId) {
    return orders.find(o => o.id.toLowerCase() === String(orderId).toLowerCase());
}

function findLatestOrderByPhone(phone) {
    return orders.find(o => o.user_phone === phone);
}


export {
    findOrderById,
    findLatestOrderByPhone
};