export default function cartReducer(state, action) {
  switch (action.type) {
    case "ADD":
      const existing = state.find(item => item.id === action.product.id);
      if (existing) {
        return state.map(item =>
          item.id === action.product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }
      return [...state, { ...action.product, qty: 1 }];
      
    case "UPDATE":
      return state.map(item =>
        item.id === action.id ? { ...item, qty: action.qty } : item
      );
      
    case "CLEAR":
      return [];
      
    default:
      return state;
  }
}
