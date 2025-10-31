// // import { createSlice } form '@redux.js/toolkit';

// const cartSlice = createSlice({
//     name: 'cart'
//     initialState: {
//         cartItem: []
//         totalPrice: 0;
//     },
//     reducers: {
//         addtoCart: (state, action) => {
//             state.cartItem = [...state.cartItem, { ...action.payload, quatity: 1 }]
//             state.totalPrice = state.cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
//         },
//     },
// });
// export const { addtoCart } = cartSlice.actions;
// export default cartSlice.reducer;
// import { createSlice } from '@reduxjs/toolkit';

// const cartSlice = createSlice({
//   name: 'cart',
//   initialState: {
//     cartItems: [], // Use 'cartItems' as the array of items in the cart
//     totalPrice: 0,  // Keep track of the total price of the cart
//   },
//   reducers: {
//     // Add item to the cart
//     addToCart: (state, action) => {
//       // Check if the item is already in the cart
//       const existingItem = state.cartItems.find(item => item.id === action.payload.id);

//       if (existingItem) {
//         // If item exists, increase the quantity
//         existingItem.quantity += 1;
//       } else {
//         // If item is not in the cart, add it with a quantity of 1
//         state.cartItems.push({ ...action.payload, quantity: 1 });
//       }

//       // Recalculate the total price
//       state.totalPrice = state.cartItems.reduce(
//         (total, item) => total + item.price * item.quantity,
//         0
//       );
//     },
//     // Remove item from the cart
//     removeFromCart: (state, action) => {
//       state.cartItems = state.cartItems.filter(item => item.id !== action.payload.id);
//       // Recalculate total price after removal
//       state.totalPrice = state.cartItems.reduce(
//         (total, item) => total + item.price * item.quantity,
//         0
//       );
//     },
//     // Update quantity of a cart item
//     updateQuantity: (state, action) => {
//       const item = state.cartItems.find(item => item.id === action.payload.id);
//       if (item) {
//         item.quantity = action.payload.quantity;
//       }

//       // Recalculate total price
//       state.totalPrice = state.cartItems.reduce(
//         (total, item) => total + item.price * item.quantity,
//         0
//       );
//     },
//   },
// });

// export const { addToCart, removeFromCart, updateQuantity } = cartSlice.actions;
// export default cartSlice.reducer;
import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [], // [{ id, product, quantity }, ...]
    totalQuantity: 0,
    totalAmount: 0,
  },
  reducers: {
    // 1. THÊM MỚI hoặc CẬP NHẬT số lượng sản phẩm
    addToCart: (state, action) => {
      const { id, product, quantity } = action.payload; // Lấy dữ liệu: { id, product, quantity }
      const existingItem = state.items.find(item => item.id === id);

      if (existingItem) {
        // Nếu sản phẩm đã tồn tại, chỉ tăng số lượng
        existingItem.quantity += quantity;
      } else {
        // Nếu chưa tồn tại, thêm mới vào mảng
        state.items.push({ id, product, quantity });
      }
      
      // Cập nhật tổng số lượng và tổng tiền
      state.totalQuantity += quantity;
      state.totalAmount += product.price * quantity;
    },

    // 2. GIẢM số lượng hoặc XÓA sản phẩm
    removeFromCart: (state, action) => {
      const id = action.payload; // Chỉ cần ID sản phẩm để xóa
      const existingItem = state.items.find(item => item.id === id);

      if (existingItem) {
        state.totalQuantity -= existingItem.quantity;
        state.totalAmount -= existingItem.product.price * existingItem.quantity;
        // Xóa sản phẩm khỏi mảng items
        state.items = state.items.filter(item => item.id !== id);
      }
    },

    // 3. Cập nhật số lượng (+/-)
    updateQuantity: (state, action) => {
      const { id, delta } = action.payload; // delta: +1 hoặc -1
      const itemToUpdate = state.items.find(item => item.id === id);

      if (itemToUpdate) {
        // Kiểm tra để số lượng không nhỏ hơn 1
        const newQuantity = Math.max(1, itemToUpdate.quantity + delta);

        const quantityChange = newQuantity - itemToUpdate.quantity;
        
        itemToUpdate.quantity = newQuantity;

        // Cập nhật tổng số lượng và tổng tiền
        state.totalQuantity += quantityChange;
        state.totalAmount += itemToUpdate.product.price * quantityChange;
      }
    },
    
    // 4. Xóa toàn bộ giỏ hàng
    clearCart: (state) => {
      state.items = [];
      state.totalQuantity = 0;
      state.totalAmount = 0;
    }
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;