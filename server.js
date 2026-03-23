// Shared Data Management for MyGift Ordering System
// This file is used by both index.html (customer) and admin.html

const sharedData = {
  currentOrderNumber: 1,
  maxOrderNumber: 50,
  orders: [],
  
  menu: [
    // Lemonades
    { id: 1, name: 'Strawberry Lemonade', emoji: '🍓', price: 95, category: 'lemonade', stock: 45 },
    { id: 2, name: 'Blueberry Carrots', emoji: '🫐', price: 115, category: 'lemonade', stock: 38 },
    { id: 3, name: 'Watermelon Melon', emoji: '🍉', price: 105, category: 'lemonade', stock: 42 },
    { id: 4, name: 'Melon Fun', emoji: '🍈', price: 100, category: 'lemonade', stock: 35 },
    { id: 5, name: 'Cacona Cheese', emoji: '🥥', price: 110, category: 'lemonade', stock: 28 },
    { id: 6, name: 'Cucumber Fresh', emoji: '🥒', price: 95, category: 'lemonade', stock: 50 },
    { id: 7, name: 'Chia Seeds Delight', emoji: '🌱', price: 105, category: 'lemonade', stock: 18 },
    { id: 8, name: 'Kiwi Seeds', emoji: '🥝', price: 115, category: 'lemonade', stock: 22 },
    { id: 9, name: 'Mixed Berries', emoji: '🍇', price: 115, category: 'lemonade', stock: 40 },
    
    // Snacks
    { id: 10, name: 'Creamy Carbonara', emoji: '🍝', price: 125, category: 'snack', stock: 30 },
    { id: 11, name: 'Penne Pesto', emoji: '🌿', price: 120, category: 'snack', stock: 25 },
    { id: 12, name: 'Tteokbokki', emoji: '🍢', price: 110, category: 'snack', stock: 35 },
    { id: 13, name: 'Lasagna', emoji: '🧀', price: 125, category: 'snack', stock: 20 },
    { id: 14, name: 'Mac and Cheese', emoji: '🧈', price: 115, category: 'snack', stock: 28 },
    { id: 15, name: 'Green Salad', emoji: '🥗', price: 95, category: 'snack', stock: 45 },
    { id: 16, name: 'Overnight Oats', emoji: '🥣', price: 100, category: 'snack', stock: 32 },
    { id: 17, name: 'Herb Crust Pizza', emoji: '🍕', price: 125, category: 'snack', stock: 15 }
  ],

  // Initialize - Load data from localStorage
  init() {
    this.loadData();
  },

  // Load data from localStorage
  loadData() {
    const saved = localStorage.getItem('mygift_data');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        this.orders = data.orders || [];
        this.menu = data.menu || this.menu;
        this.currentOrderNumber = data.currentOrderNumber || 1;
      } catch (e) {
        console.error('Error loading data:', e);
      }
    }
  },

  // Save data to localStorage
  saveData() {
    const data = {
      orders: this.orders,
      menu: this.menu,
      currentOrderNumber: this.currentOrderNumber
    };
    localStorage.setItem('mygift_data', JSON.stringify(data));
  },

  // Get next order number (1-50 cycling)
  getNextOrderNumber() {
    const num = this.currentOrderNumber;
    // Cycle: if we're at 50, go back to 1
    this.currentOrderNumber = this.currentOrderNumber >= this.maxOrderNumber ? 1 : this.currentOrderNumber + 1;
    this.saveData();
    return num;
  },

  // Add new order
  addOrder(order) {
    this.orders.push(order);
    this.saveData();
  },

  // Get all active orders (not completed)
  getActiveOrders() {
    return this.orders.filter(o => o.status !== 'completed');
  },

  // Update order status
  updateOrder(orderNumber, updates) {
    const order = this.orders.find(o => o.orderNumber === orderNumber);
    if (order) {
      Object.assign(order, updates);
      this.saveData();
    }
  }
};

// Initialize shared data when script loads
sharedData.init();