const { onDocumentUpdated } = require('firebase-functions/v2/firestore');
const { logger } = require('firebase-functions');

/**
 * Triggered when a product document is updated.
 * AUTOMATION RULE: Stock Depletion Alert
 * IF Product stock falls below 'Minimum Threshold'
 * THEN Create Draft Purchase Order.
 */
exports.onProductUpdated = (db) => onDocumentUpdated('products/{productId}', async (event) => {
    const beforeData = event.data.before.data();
    const afterData = event.data.after.data();

    if (!beforeData || !afterData) return;

    const minStock = afterData.minStock || 0;
    const previousStock = beforeData.stock || 0;
    const currentStock = afterData.stock || 0;

    // Check condition: crossed the threshold downwards
    if (previousStock >= minStock && currentStock < minStock) {
        logger.info(`Stock depletion alert for product ${event.params.productId}. Current: ${currentStock}, Min: ${minStock}`);

        try {
            // Create a draft Purchase Order
            const poData = {
                productId: event.params.productId,
                productName: afterData.name || 'Unknown Product',
                suggestedQty: (minStock * 2) - currentStock, // Example re-order logic
                status: 'draft',
                createdAt: new Date().toISOString(),
                source: 'automation_stockAlerts'
            };

            await db.collection('procurement').add(poData);
            
            // Optionally log a notification
            await db.collection('notifications').add({
                type: 'stock_alert',
                message: `Stock for ${afterData.name} is low (${currentStock}). Draft PO generated.`,
                read: false,
                createdAt: new Date().toISOString()
            });

            logger.info("Draft PO created successfully.");
        } catch (error) {
            logger.error("Error creating draft PO: ", error);
        }
    }
});
