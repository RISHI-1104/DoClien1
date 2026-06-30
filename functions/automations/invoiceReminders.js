const { onSchedule } = require('firebase-functions/v2/scheduler');
const { logger } = require('firebase-functions');

/**
 * Triggered automatically on a schedule (e.g., daily at 08:00).
 * AUTOMATION RULE: Overdue Invoice Reminder
 * IF Invoice is overdue by 3 days
 * THEN Add Note to Customer Timeline (and conceptually send email).
 */
exports.dailyInvoiceReminders = (db) => onSchedule('0 8 * * *', async () => {
    logger.info("Running daily overdue invoice check.");

    try {
        const now = new Date();
        const threeDaysAgo = new Date(now);
        threeDaysAgo.setDate(now.getDate() - 3);

        // In a real scenario, you'd calculate exact dates and query. 
        // For demonstration, let's assume we query all 'unpaid' invoices.
        const invoicesRef = db.collection('invoices');
        const snapshot = await invoicesRef.where('status', '==', 'unpaid').get();

        if (snapshot.empty) {
            logger.info("No unpaid invoices found.");
            return;
        }

        const batch = db.batch();
        let processedCount = 0;

        snapshot.forEach(doc => {
            const inv = doc.data();
            if (!inv.dueDate) return;

            const dueDate = new Date(inv.dueDate);
            // Check if exactly 3 days overdue (simplified check)
            const diffTime = Math.abs(now - dueDate);
            const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

            if (dueDate < now && diffDays === 3 && !inv.reminderSent3Days) {
                // Add timeline note
                if (inv.customerId) {
                    const timelineRef = db.collection(`customers/${inv.customerId}/timeline`).doc();
                    batch.set(timelineRef, {
                        type: 'automated_reminder',
                        message: `System sent 3-day overdue reminder for Invoice ${inv.invoiceNumber}`,
                        date: new Date().toISOString()
                    });
                }

                // Mark invoice so we don't send again
                batch.update(doc.ref, { reminderSent3Days: true });
                processedCount++;
            }
        });

        if (processedCount > 0) {
            await batch.commit();
            logger.info(`Sent reminders for ${processedCount} overdue invoices.`);
        } else {
            logger.info("No invoices exactly 3 days overdue.");
        }

    } catch (error) {
        logger.error("Error processing invoice reminders: ", error);
    }
});
