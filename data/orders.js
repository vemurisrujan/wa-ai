export default [
    {
        id: 'ORD-10293',
        user_phone: '201234567890', // WhatsApp number in international format
        status: 'out_for_delivery', // pending, confirmed, shipped, out_for_delivery, delivered, cancelled
        items: [
            { name: 'Wireless Headphones', qty: 1 },
            { name: 'USB-C Charger 45W', qty: 2 }
        ],
        total_amount: 89.97,
        currency: 'USD',
        shipping_address: 'Downtown, Cairo, Egypt',
        carrier: 'DHL',
        tracking_number: 'DHL123456789',
        expected_delivery_date: '2025-11-25'
    },
    {
        id: 'ORD-10294',
        user_phone: '971501234567',
        status: 'delivered',
        items: [
            { name: 'Running Shoes - Size 42', qty: 1 }
        ],
        total_amount: 59.99,
        currency: 'USD',
        shipping_address: 'Dubai Marina, Dubai, UAE',
        carrier: 'Aramex',
        tracking_number: 'ARX987654321',
        expected_delivery_date: '2025-11-20'
    }
];