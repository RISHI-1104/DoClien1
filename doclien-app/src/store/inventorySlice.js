import { createSlice } from '@reduxjs/toolkit';

// ─────────────────────────────────────────────
// CANONICAL DATASET — used by every Inventory page
// ─────────────────────────────────────────────

const INITIAL_PRODUCTS = [];

const INITIAL_WAREHOUSES = [];

const INITIAL_BATCHES = [];

const INITIAL_TRANSFERS = [];

const INITIAL_PURCHASE_ORDERS = [];

// ─────────────────────────────────────────────
// HELPER — compute status from stock level
// ─────────────────────────────────────────────
const computeStatus = (stock) => {
  if (stock <= 0) return 'Out of Stock';
  if (stock <= 20) return 'Low Stock';
  return 'In Stock';
};

// ─────────────────────────────────────────────
// SLICE
// ─────────────────────────────────────────────
const inventorySlice = createSlice({
  name: 'inventory',
  initialState: {
    products: INITIAL_PRODUCTS,
    warehouses: INITIAL_WAREHOUSES,
    batches: INITIAL_BATCHES,
    transfers: INITIAL_TRANSFERS,
    purchaseOrders: INITIAL_PURCHASE_ORDERS,
  },
  reducers: {
    // ── Products ──────────────────────────────
    addProduct(state, action) {
      state.products.push({
        ...action.payload,
        status: computeStatus(action.payload.stock),
      });
    },
    editProduct(state, action) {
      const idx = state.products.findIndex(p => p.id === action.payload.id);
      if (idx !== -1) {
        state.products[idx] = {
          ...state.products[idx],
          ...action.payload,
          status: computeStatus(action.payload.stock ?? state.products[idx].stock),
        };
      }
    },
    deleteProduct(state, action) {
      state.products = state.products.filter(p => p.id !== action.payload);
    },
    // Increase stock of a product (called when goods are received via PO)
    increaseStock(state, action) {
      const { productId, qty } = action.payload;
      const product = state.products.find(p => p.id === productId);
      if (product) {
        product.stock += qty;
        product.status = computeStatus(product.stock);
      }
    },

    // ── Warehouses ────────────────────────────
    addWarehouse(state, action) {
      state.warehouses.push(action.payload);
    },

    // ── Batches ───────────────────────────────
    addBatch(state, action) {
      state.batches.push(action.payload);
      // Sort by expiry soonest first
      state.batches.sort((a, b) => new Date(a.expiry) - new Date(b.expiry));
    },

    // ── Transfers ─────────────────────────────
    addTransfer(state, action) {
      state.transfers.unshift(action.payload);
    },
    updateTransferStatus(state, action) {
      const { id, status } = action.payload;
      const tr = state.transfers.find(t => t.id === id);
      if (tr) tr.status = status;
    },

    // ── Purchase Orders ───────────────────────
    addPurchaseOrder(state, action) {
      state.purchaseOrders.unshift(action.payload);
    },
    receivePurchaseOrder(state, action) {
      const po = state.purchaseOrders.find(p => p.id === action.payload);
      if (po) po.status = 'Fulfilled';
    },
  },
});

export const {
  addProduct,
  editProduct,
  deleteProduct,
  increaseStock,
  addWarehouse,
  addBatch,
  addTransfer,
  updateTransferStatus,
  addPurchaseOrder,
  receivePurchaseOrder,
} = inventorySlice.actions;

export default inventorySlice.reducer;
