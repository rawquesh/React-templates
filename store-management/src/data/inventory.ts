export interface InventoryItem {
  id: string;
  sku: string;
  productId: string;
  productName: string;
  category: string;
  warehouse: string;
  stock: number;
  lowStockThreshold: number;
  reorderPoint: number;
  incoming: number;
  cost: number;
  retailPrice: number;
  lastRestocked: string;
  lastCounted: string;
  supplier: string;
  location: string;
}

export interface StockMovement {
  id: string;
  sku: string;
  productName: string;
  type: 'in' | 'out' | 'adjustment' | 'return';
  quantity: number;
  reason: string;
  timestamp: string;
  user: string;
  reference: string;
}

export const warehouses = [
  { id: 'wh-1', name: 'Main Warehouse', location: 'San Francisco, CA' },
  { id: 'wh-2', name: 'East Distribution', location: 'Newark, NJ' },
  { id: 'wh-3', name: 'South Hub', location: 'Dallas, TX' },
];

export const inventoryItems: InventoryItem[] = [
  { id: 'inv-1', sku: 'MW-CRW-M-NVY', productId: 'p1', productName: 'Merino Wool Crew Sweater', category: 'Apparel', warehouse: 'wh-1', stock: 47, lowStockThreshold: 15, reorderPoint: 30, incoming: 0, cost: 32.00, retailPrice: 89.00, lastRestocked: '2024-11-01T09:00:00Z', lastCounted: '2024-11-10T14:00:00Z', supplier: 'Nordic Textiles Ltd.', location: 'A-12-03' },
  { id: 'inv-2', sku: 'CV-BAG-WD-TAN', productId: 'p2', productName: 'Canvas Weekender Bag', category: 'Accessories', warehouse: 'wh-1', stock: 23, lowStockThreshold: 8, reorderPoint: 20, incoming: 50, cost: 48.00, retailPrice: 145.00, lastRestocked: '2024-11-05T10:30:00Z', lastCounted: '2024-11-10T14:00:00Z', supplier: 'Heritage Goods Co.', location: 'B-08-01' },
  { id: 'inv-3', sku: 'CR-PO-SET-BLK', productId: 'p3', productName: 'Ceramic Pour-Over Set', category: 'Kitchen & Dining', warehouse: 'wh-2', stock: 61, lowStockThreshold: 20, reorderPoint: 40, incoming: 0, cost: 22.00, retailPrice: 68.00, lastRestocked: '2024-10-20T08:00:00Z', lastCounted: '2024-11-08T11:00:00Z', supplier: 'Kyoto Ceramics', location: 'C-03-02' },
  { id: 'inv-4', sku: 'LT-CH-RFL-BRN', productId: 'p4', productName: 'Leather Card Holder', category: 'Accessories', warehouse: 'wh-1', stock: 89, lowStockThreshold: 25, reorderPoint: 50, incoming: 0, cost: 10.00, retailPrice: 35.00, lastRestocked: '2024-10-15T09:30:00Z', lastCounted: '2024-11-10T14:00:00Z', supplier: 'Tuscany Leather Works', location: 'A-15-01' },
  { id: 'inv-5', sku: 'HM-CN-CDR-SML', productId: 'p5', productName: 'Japanese Cedar Candle', category: 'Home Goods', warehouse: 'wh-1', stock: 3, lowStockThreshold: 20, reorderPoint: 40, incoming: 100, cost: 8.00, retailPrice: 28.00, lastRestocked: '2024-09-01T10:00:00Z', lastCounted: '2024-11-01T09:00:00Z', supplier: 'Sakura Botanicals', location: 'D-02-04' },
  { id: 'inv-6', sku: 'LN-DV-Q-IVO', productId: 'p6', productName: 'Linen Duvet Cover Set', category: 'Home Goods', warehouse: 'wh-3', stock: 14, lowStockThreshold: 10, reorderPoint: 20, incoming: 25, cost: 62.00, retailPrice: 195.00, lastRestocked: '2024-11-08T14:00:00Z', lastCounted: '2024-11-10T10:00:00Z', supplier: 'Belgian Linen Co.', location: 'E-01-01' },
  { id: 'inv-7', sku: 'KT-WB-750-SLV', productId: 'p7', productName: 'Stainless Steel Water Bottle', category: 'Kitchen & Dining', warehouse: 'wh-1', stock: 0, lowStockThreshold: 20, reorderPoint: 50, incoming: 200, cost: 12.00, retailPrice: 42.00, lastRestocked: '2024-08-15T08:00:00Z', lastCounted: '2024-11-05T11:00:00Z', supplier: 'Pacific Coast Metals', location: 'B-11-02' },
  { id: 'inv-8', sku: 'HM-CLK-DSK-BRS', productId: 'p8', productName: 'Minimalist Desk Clock', category: 'Home Goods', warehouse: 'wh-1', stock: 31, lowStockThreshold: 10, reorderPoint: 20, incoming: 0, cost: 24.00, retailPrice: 75.00, lastRestocked: '2024-10-01T09:00:00Z', lastCounted: '2024-11-10T14:00:00Z', supplier: 'Artisan Timepieces', location: 'A-07-03' },
  { id: 'inv-9', sku: 'TX-TOT-ORG-LGE', productId: 'p9', productName: 'Organic Cotton Tote', category: 'Accessories', warehouse: 'wh-1', stock: 156, lowStockThreshold: 40, reorderPoint: 80, incoming: 0, cost: 7.00, retailPrice: 32.00, lastRestocked: '2024-11-12T10:00:00Z', lastCounted: '2024-11-10T14:00:00Z', supplier: 'Organic Basics', location: 'A-18-01' },
  { id: 'inv-10', sku: 'HM-PH-ST-WLT', productId: 'p10', productName: 'Walnut Phone Stand', category: 'Home Goods', warehouse: 'wh-1', stock: 8, lowStockThreshold: 12, reorderPoint: 25, incoming: 40, cost: 16.00, retailPrice: 55.00, lastRestocked: '2024-10-10T09:00:00Z', lastCounted: '2024-11-10T14:00:00Z', supplier: 'Pacific Hardwoods', location: 'A-05-02' },
  { id: 'inv-11', sku: 'HM-PL-FRN-LMN', productId: 'p11', productName: 'Beeswax Furniture Polish', category: 'Home Goods', warehouse: 'wh-2', stock: 72, lowStockThreshold: 25, reorderPoint: 50, incoming: 0, cost: 4.50, retailPrice: 18.00, lastRestocked: '2024-10-25T08:00:00Z', lastCounted: '2024-11-07T10:00:00Z', supplier: 'Nature Lab', location: 'C-09-01' },
  { id: 'inv-12', sku: 'TX-TWL-LIN-SET', productId: 'p12', productName: 'Linen Hand Towel Set', category: 'Home Goods', warehouse: 'wh-3', stock: 55, lowStockThreshold: 18, reorderPoint: 36, incoming: 0, cost: 11.00, retailPrice: 38.00, lastRestocked: '2024-11-01T09:00:00Z', lastCounted: '2024-11-10T09:00:00Z', supplier: 'Belgian Linen Co.', location: 'E-02-03' },
  { id: 'inv-13', sku: 'HM-VS-RCY-SML', productId: 'p13', productName: 'Recycled Glass Vase', category: 'Home Goods', warehouse: 'wh-1', stock: 19, lowStockThreshold: 8, reorderPoint: 16, incoming: 0, cost: 14.00, retailPrice: 45.00, lastRestocked: '2024-09-20T10:00:00Z', lastCounted: '2024-11-10T14:00:00Z', supplier: 'EcoGlass Studio', location: 'A-14-02' },
  { id: 'inv-14', sku: 'LT-WL-BF-COG', productId: 'p14', productName: 'Slim Bifold Leather Wallet', category: 'Accessories', warehouse: 'wh-1', stock: 34, lowStockThreshold: 15, reorderPoint: 30, incoming: 0, cost: 13.00, retailPrice: 48.00, lastRestocked: '2024-10-30T09:00:00Z', lastCounted: '2024-11-10T14:00:00Z', supplier: 'Tuscany Leather Works', location: 'A-15-02' },
  { id: 'inv-15', sku: 'KT-TP-CI-TDQ', productId: 'p15', productName: 'Cast Iron Teapot', category: 'Kitchen & Dining', warehouse: 'wh-2', stock: 6, lowStockThreshold: 10, reorderPoint: 20, incoming: 30, cost: 28.00, retailPrice: 82.00, lastRestocked: '2024-10-05T08:00:00Z', lastCounted: '2024-11-08T11:00:00Z', supplier: 'Nippon Cast Works', location: 'C-05-01' },
  { id: 'inv-16', sku: 'HM-OR-BMB-LGE', productId: 'p16', productName: 'Bamboo Desk Organizer', category: 'Home Goods', warehouse: 'wh-1', stock: 28, lowStockThreshold: 12, reorderPoint: 24, incoming: 0, cost: 15.00, retailPrice: 52.00, lastRestocked: '2024-10-12T09:00:00Z', lastCounted: '2024-11-10T14:00:00Z', supplier: 'SustainCraft', location: 'A-06-01' },
  { id: 'inv-17', sku: 'AP-SCF-CSH-GRY', productId: 'p17', productName: 'Cashmere Blend Scarf', category: 'Apparel', warehouse: 'wh-1', stock: 22, lowStockThreshold: 10, reorderPoint: 20, incoming: 0, cost: 26.00, retailPrice: 78.00, lastRestocked: '2024-11-10T09:00:00Z', lastCounted: '2024-11-10T14:00:00Z', supplier: 'Himalayan Fibers', location: 'A-10-01' },
  { id: 'inv-18', sku: 'BK-YM-CRK-NAT', productId: 'p18', productName: 'Cork Yoga Mat', category: 'Beauty & Care', warehouse: 'wh-3', stock: 17, lowStockThreshold: 8, reorderPoint: 16, incoming: 0, cost: 30.00, retailPrice: 95.00, lastRestocked: '2024-10-20T08:00:00Z', lastCounted: '2024-11-09T10:00:00Z', supplier: 'EcoYoga Supply', location: 'E-03-02' },
];

export const stockMovements: StockMovement[] = [
  { id: 'sm-1', sku: 'KT-WB-750-SLV', productName: 'Stainless Steel Water Bottle', type: 'out', quantity: -2, reason: 'Order #10008', timestamp: '2024-11-22T09:15:00Z', user: 'System', reference: '#10008' },
  { id: 'sm-2', sku: 'KT-WB-750-SLV', productName: 'Stainless Steel Water Bottle', type: 'out', quantity: -1, reason: 'Order #10012', timestamp: '2024-11-22T10:30:00Z', user: 'System', reference: '#10012' },
  { id: 'sm-3', sku: 'HM-CN-CDR-SML', productName: 'Japanese Cedar Candle', type: 'out', quantity: -4, reason: 'Order #10005', timestamp: '2024-11-22T11:00:00Z', user: 'System', reference: '#10005' },
  { id: 'sm-4', sku: 'CV-BAG-WD-TAN', productName: 'Canvas Weekender Bag', type: 'out', quantity: -1, reason: 'Order #10018', timestamp: '2024-11-22T11:45:00Z', user: 'System', reference: '#10018' },
  { id: 'sm-5', sku: 'MW-CRW-M-NVY', productName: 'Merino Wool Crew Sweater', type: 'out', quantity: -2, reason: 'Order #10022', timestamp: '2024-11-22T13:00:00Z', user: 'System', reference: '#10022' },
  { id: 'sm-6', sku: 'HM-CN-CDR-SML', productName: 'Japanese Cedar Candle', type: 'in', quantity: 100, reason: 'Restock from supplier', timestamp: '2024-11-21T08:00:00Z', user: 'Marcus H.', reference: 'PO-2024-115' },
  { id: 'sm-7', sku: 'LN-DV-Q-IVO', productName: 'Linen Duvet Cover Set', type: 'in', quantity: 25, reason: 'Restock from supplier', timestamp: '2024-11-20T09:00:00Z', user: 'Marcus H.', reference: 'PO-2024-112' },
  { id: 'sm-8', sku: 'HM-CN-CDR-SML', productName: 'Japanese Cedar Candle', type: 'return', quantity: 2, reason: 'Customer return — defective wick', timestamp: '2024-11-21T14:00:00Z', user: 'Sophie C.', reference: 'RMA-2024-044' },
  { id: 'sm-9', sku: 'CV-BAG-WD-TAN', productName: 'Canvas Weekender Bag', type: 'in', quantity: 50, reason: 'Restock from supplier', timestamp: '2024-11-19T10:00:00Z', user: 'Marcus H.', reference: 'PO-2024-108' },
  { id: 'sm-10', sku: 'KT-WB-750-SLV', productName: 'Stainless Steel Water Bottle', type: 'in', quantity: 200, reason: 'Restock from supplier', timestamp: '2024-11-18T08:30:00Z', user: 'Marcus H.', reference: 'PO-2024-104' },
  { id: 'sm-11', sku: 'LT-WL-BF-COG', productName: 'Slim Bifold Leather Wallet', type: 'adjustment', quantity: -1, reason: 'Cycle count adjustment', timestamp: '2024-11-17T11:00:00Z', user: 'Marcus H.', reference: 'CC-2024-011' },
  { id: 'sm-12', sku: 'HM-PH-ST-WLT', productName: 'Walnut Phone Stand', type: 'out', quantity: -2, reason: 'Order #10007', timestamp: '2024-11-22T14:30:00Z', user: 'System', reference: '#10007' },
];

export const inventoryStats = {
  totalSKUs: inventoryItems.length,
  totalUnits: inventoryItems.reduce((s, i) => s + i.stock, 0),
  totalValue: inventoryItems.reduce((s, i) => s + i.stock * i.cost, 0),
  lowStock: inventoryItems.filter(i => i.stock > 0 && i.stock <= i.lowStockThreshold).length,
  outOfStock: inventoryItems.filter(i => i.stock === 0).length,
  incoming: inventoryItems.reduce((s, i) => s + i.incoming, 0),
};
