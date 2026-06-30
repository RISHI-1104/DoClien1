const { onDocumentCreated } = require('firebase-functions/v2/firestore');
const { logger } = require('firebase-functions');

/**
 * Triggered when a new document is added to the 'leads' collection.
 * AUTOMATION RULE: Lead Assignment Routing
 * IF New Lead is created in 'Enterprise' tier
 * THEN Assign to 'Senior Sales' + Log notification.
 */
exports.onLeadCreated = (db) => onDocumentCreated('leads/{leadId}', async (event) => {
    const leadData = event.data.data();
    if (!leadData) return;

    // Check condition: 'Enterprise' tier
    if (leadData.tier === 'Enterprise') {
        logger.info(`Enterprise Lead detected (${event.params.leadId}). Assigning to Senior Sales.`);

        // Determine assignment (in reality, round-robin logic)
        const assignedRep = "senior_rep_01"; 

        try {
            // Update the lead document with the assignment
            await event.data.ref.update({
                assignedTo: assignedRep,
                status: 'assigned',
                updatedAt: new Date().toISOString()
            });

            // Log a notification/timeline note
            await db.collection('notifications').add({
                type: 'lead_assignment',
                message: `Enterprise lead ${leadData.name || 'Unknown'} assigned to ${assignedRep}`,
                userId: assignedRep,
                read: false,
                createdAt: new Date().toISOString()
            });

            logger.info("Lead assignment complete.");
        } catch (error) {
            logger.error("Error assigning lead: ", error);
        }
    }
});
