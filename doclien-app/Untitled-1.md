Here are the **missing pages** from your current implementation compared to the full 80-page master list.

---

## 📋 Missing Pages (25 pages)

### Dashboard (2 missing)
1. **Cron Jobs** – Manage scheduled background jobs
2. **Feature Flags** – Enable/disable features without redeploy

### Sales (3 missing)
3. **Bulk Price Update** – Mass update product prices
4. **Upsell Engine** – Rule-based cross-sell suggestions
5. **Commission Payout** – Calculate and manage staff commissions

### CRM (2 missing)
6. **Target Board** – Sales targets and leaderboard
7. **A/B Testing** – Campaign variant testing

### Customers (3 missing)
8. **Credit Application** – Online credit request form
9. **Segment Analyser** – RFM customer segmentation
10. **Multi-Currency Invoice** – Foreign currency invoicing

### Inventory (6 missing)
11. **Godown Layout** – Visual warehouse heatmap
12. **Loading/Unloading Log** – Goods movement tracking
13. **Asset Tracking** – Company asset register
14. **Fleet Management** – Vehicle and fuel management
15. **Route Planner** – Delivery route optimization
16. **Product Comparison** – Side-by-side product compare

### Finance (1 missing)
17. **Fixed Assets** – Asset depreciation scheduler

### Team (3 missing)
18. **Session Manager** – Active session management
19. **IP Whitelist** – IP-based access restriction
20. **Data Retention Policy** – Auto-deletion rules

### Settings (2 missing)
21. **Encrypted Backups** – Password-protected backups
22. **Demo Data Generator** – Test data factory

### Support (2 missing)
23. **Vendor Portal** – Supplier self-service
24. **Target & Quotas** – Team goal tracking

### Global (1 missing)
25. **Global Currency** – Exchange rate manager

---

## 📝 Feature Prompts for Each Missing Page

Below are the detailed feature descriptions for each missing page. You can give these prompts directly to your AI agent to build each page.

---

### 1. Cron Jobs – Feature Prompt

The Cron Jobs page manages all scheduled background tasks in the DOCLIEN CRM. This page displays a comprehensive list of all automated jobs running in the system. The page shows a table with columns for Job Name, Description, Schedule (cron expression or human-readable format like "Daily at 2 AM"), Last Run Time, Next Run Time, Status (Running, Completed, Failed), and Action buttons. Each job entry includes a toggle switch to enable or disable the job, a "Run Now" button to trigger the job manually, and a "View Logs" button that opens a modal showing the last 50 execution logs with timestamps and messages. The page also displays summary statistics at the top showing Total Jobs, Active Jobs, Failed Jobs Today, and Average Execution Time. A "Create New Job" button opens a form to add a custom scheduled job with fields for Job Name, Description, Schedule (using a cron expression builder with dropdowns for minute, hour, day, month, weekday), Function to Execute (dropdown of available system functions like backup, send reminders, generate recurring invoices, sync data, etc.), and Notification Email (to send alerts on failure). The page should auto-refresh every 30 seconds to show real-time job status. Failed jobs should be highlighted in red with a retry button. All data is stored in the `scheduledJobs` Firestore collection with fields for name, description, schedule, function, status, lastRun, nextRun, and logs as a subcollection.

---

### 2. Feature Flags – Feature Prompt

The Feature Flags page provides a console for enabling or disabling application features without requiring a new deployment. This page displays a list of all feature flags available in the system. Each flag entry shows the Flag Name, Description, Current Status (Enabled or Disabled) with a toggle switch, and a Last Modified timestamp. The page includes a search bar to filter flags by name or description. An "Add New Flag" button opens a modal with fields for Flag Name (unique identifier), Description, and Initial Status (Enabled or Disabled). Each flag is stored in the `featureFlags` Firestore collection with fields for name, description, enabled, lastModified, and modifiedBy. The page reads these flags on load and updates the application's feature availability in real-time. The page also includes a "Refresh" button to reload all flags and an "Audit Log" section that shows who changed which flag and when. When a flag is toggled, a toast notification appears confirming the change. The page is accessible only to users with owner or admin roles.

---

### 3. Bulk Price Update – Feature Prompt

The Bulk Price Update page allows users to mass update product prices efficiently. The page displays a filter panel at the top with dropdowns for Product Category, Brand, and Supplier, along with a search bar to filter products by name or SKU. Below the filter, a preview table shows all products that will be affected with columns for Product Name, SKU, Category, Current Selling Price, and New Selling Price. The update section has an "Update Type" dropdown with options for Percentage Increase, Percentage Decrease, Fixed Amount Increase, Fixed Amount Decrease, and Set to Specific Price. An input field accepts the value for the chosen update type. A "Preview Changes" button calculates and displays the new prices in the New Selling Price column without committing the changes. A confirmation checkbox appears with the text "I understand this will update X products" showing the count of affected products. The "Apply Changes" button commits the update to all filtered products and shows a progress bar during the batch operation. The page also includes an "Undo Last Batch" button that reverts the most recent bulk price update using the audit log. All changes are logged in the `priceAuditLog` collection with fields for timestamp, user, productIds, oldPrices, newPrices, and updateType. The page must be accessible only to users with manager or owner roles.

---

### 4. Upsell Engine – Feature Prompt

The Upsell Engine page allows users to define and manage rule-based product recommendations to increase average order value. The page displays a list of existing upsell rules with columns for Rule Name, Trigger Product (the product that triggers the suggestion), Recommended Product (the product suggested), and Relationship Type (Frequently Bought Together, Better Alternative, Upgrade, Accessory). An "Add Rule" button opens a modal with fields for Rule Name, Trigger Product (searchable dropdown from products), Recommended Product (searchable dropdown), Relationship Type dropdown, and Priority (Low, Medium, High). The page also includes an "Analytics" section that displays metrics for each rule including Impressions (times the suggestion was shown), Clicks (times the suggestion was clicked), Add-to-Cart (times the suggested product was added to cart), and Conversion Rate. A "Bulk Import" button allows uploading a CSV file with columns for triggerProduct, recommendedProduct, and relationshipType. The page also has a "Recommendation Preview" section where users can select a product and see all active upsell suggestions as they would appear in the billing page. Rules can be toggled active or inactive using a switch. The page reads from the `upsellRules` Firestore collection with fields for ruleName, triggerProductId, recommendedProductId, relationshipType, priority, active, impressions, clicks, addToCart, and createdAt.

---

### 5. Commission Payout – Feature Prompt

The Commission Payout page manages sales staff commissions and payouts. The page displays a summary bar at the top showing Total Commission Payable This Month, Total Paid This Month, Total Pending, and Number of Staff Eligible. A period selector allows choosing a month and year. The main table shows all staff members with columns for Staff Name, Role, Sales Revenue (for the selected period), Commission Rate, Commission Amount, Previous Payouts, Outstanding, and Actions. The "Process Payout" button opens a modal to select multiple staff members, enter a payment reference number, and mark the commission as paid. The page includes a "Commission Settings" section accessible via a gear icon where the default commission rate can be set per role (Owner, Manager, Staff) and custom rates per staff member can be configured. An "Export" button generates a CSV or PDF payout report with details of all staff commissions for the selected period. The page also shows a chart (Chart.js) displaying monthly commission trends for the last 12 months. The page reads from the `invoices` collection to calculate sales revenue, from the `users` collection for staff details and commission rates, and writes to the `commissionPayouts` collection with fields for staffId, period, amount, paid, paymentDate, and reference.

---

### 6. Target Board – Feature Prompt

The Target Board page displays sales targets and achievements for the team. The page shows a summary bar with Total Target Amount, Total Achieved Amount, Overall Achievement Percentage, and Top Performer Name. A period selector allows choosing a month or quarter. The main area displays a leaderboard ranking staff members by achievement percentage. Each staff entry shows the staff name, avatar, target amount, achieved amount, achievement percentage displayed as a progress bar, and a badge (Bronze for 50-74%, Silver for 75-89%, Gold for 90-99%, Platinum for 100% and above). An "Add Target" button opens a modal with fields for Staff Member (dropdown), Target Amount, Period (monthly/quarterly), and Year. The page also includes a "Target Settings" section to configure default targets per role and the ability to set individual targets. A "Reports" tab shows historical target achievement for each staff member with a line chart. The page reads from the `targets` collection with fields for staffId, amount, period, year, createdAt, and updatedAt. Achievements are calculated from the `invoices` collection aggregated by staffId.

---

### 7. A/B Testing – Feature Prompt

The A/B Testing page manages campaign variant testing for marketing optimization. The page displays a list of existing A/B tests with columns for Test Name, Variant A (subject/body preview), Variant B (subject/body preview), Audience Size, Split Percentage, Status (Draft, Running, Completed), Winner (A or B or Inconclusive), and Actions. A "Create Test" button opens a wizard with three steps. Step 1: Campaign Basics with Test Name, Campaign Type (Email, SMS, Push), and Goal (Open Rate, Click Rate, Conversion). Step 2: Variants where the user creates Variant A and Variant B with subject, body, and any additional content. Step 3: Audience Selection with target by customer tags, segments, or manual selection. Step 4: Schedule with Start Date, End Date, and Send Time. The page includes an "Analytics" section showing real-time results for each test including impressions, opens, clicks, conversions, and statistical significance. A "Winner Picker" button automatically selects the winning variant based on the goal metric when the test reaches statistical significance. The page reads from the `abTests` collection with fields for testName, variantA, variantB, audience, schedule, status, results, and winner. Results are updated in real-time as campaign logs are processed.

---

### 8. Credit Application – Feature Prompt

The Credit Application page manages customer credit limit requests. The page displays two tabs: "Pending Applications" and "Approved Applications". The Pending tab shows a list of applications with columns for Customer Name, Business Name, Phone, Email, Requested Credit Limit, Date, and Status (Pending, Under Review, Approved, Rejected). An "Approve" button opens a modal showing the customer's details, transaction history summary, and a field to enter the approved credit limit. A "Reject" button requires a reason input. The Approved tab shows all approved applications with the approved credit limit and approval date. A "New Application" button opens a form with fields for Customer Name, Business Name, Phone, Email, GSTIN, Requested Credit Limit, and Reason. Once submitted, the application is saved to the `creditApplications` collection with fields for customerName, businessName, phone, email, gstin, requestedLimit, reason, status (pending/approved/rejected), createdAt, approvedAt, approvedBy, and approvedLimit. When approved, the customer's creditLimit field in the `customers` collection is updated. An "Export" button downloads all applications as CSV.

---

### 9. Segment Analyser – Feature Prompt

The Segment Analyser page provides RFM (Recency, Frequency, Monetary) customer segmentation analysis. The page automatically segments customers into five groups: Champions (high recency, high frequency, high monetary), Loyal (high recency, high frequency), At Risk (low recency, high frequency), Can't Lose (low recency, high monetary), and Lost (low recency, low frequency, low monetary). The page displays a summary bar with the count and percentage of customers in each segment. A doughnut chart (Chart.js) shows the distribution of segments. Clicking on a segment filters the customer table below showing all customers in that segment with columns for Customer Name, Email, Phone, Total Orders, Total Spent, Last Order Date, and Segment. A "Export" button downloads the filtered list as CSV. A "Recommendations" section provides actionable insights for each segment (e.g., "Offer loyalty rewards to Champions", "Send win-back campaigns to At Risk customers"). The page reads from `customers` and `invoices` collections, calculates RFM scores on the client-side, and displays the results.

---

### 10. Multi-Currency Invoice – Feature Prompt

The Multi-Currency Invoice page allows creating invoices in foreign currencies. The page layout mirrors the billing page but with additional currency fields. At the top, a currency dropdown (USD, EUR, GBP, AED, SGD, etc.) and an Exchange Rate input field (auto-filled from the `exchangeRates` collection if available, otherwise manual entry). The invoice line items work the same as billing (product search, cart with quantities and prices entered in the foreign currency). The right panel shows the bill summary in both the foreign currency and INR equivalent (calculated using the exchange rate). The invoice number format includes a currency prefix (e.g., INV-USD-001). The "Generate Invoice" button saves the invoice to the `invoices` collection with additional fields for currency, exchangeRate, foreignAmount, and inrEquivalent. A "Print" button generates a PDF showing both currency amounts side by side. The page also includes a "Exchange Rate History" table showing past rates and a manual rate update form.

---

### 11. Godown Layout – Feature Prompt

The Godown Layout page provides a visual heatmap of warehouse stock distribution. The page displays an SVG-based floor plan representing the warehouse with a grid of bins or shelves. Each bin is color-coded based on stock levels: green for good stock (above reorder point), yellow for low stock (at or below reorder point but above zero), red for out of stock (zero), and gray for empty bins. Hovering over a bin shows a tooltip with the bin name, product name, and current quantity. Clicking a bin opens a modal showing all products in that bin with their quantities and last updated timestamps. A legend explains the color coding. The page also includes a "Search" bar to find a bin by product name or bin ID. A "Print Layout" button generates a printable PDF of the floor plan. The page reads from the `warehouseStock` collection which has fields for binId, productId, quantity, and lastUpdated.

---

### 12. Loading/Unloading Log – Feature Prompt

The Loading/Unloading Log page tracks goods movement in and out of the warehouse. The page displays a form at the top with fields for Date (auto-filled to today), Transaction Type (Loading or Unloading), Vehicle Number, Driver Name, Transporter Name, and a line items table with Product (searchable dropdown), Quantity, Unit, and Remarks. A "Submit" button saves the log to the `loadingLogs` collection with fields for date, type, vehicleNumber, driverName, transporterName, items (array of productId, quantity, unit, remarks), createdAt, and createdBy. The page also displays a log list below with filters for Date Range, Transaction Type, Vehicle Number, and Driver Name. Each log entry shows the date, type, vehicle, driver, and a "View Details" button that opens a modal with the full entry. An "Export" button downloads the filtered logs as CSV or PDF. A "Print Challan" button generates a printable delivery challan for each log entry.

---

### 13. Asset Tracking – Feature Prompt

The Asset Tracking page manages company assets such as laptops, printers, furniture, and vehicles. The page displays a table with columns for Asset Name, Asset ID, Serial Number, Category (Electronics, Furniture, Vehicle, Machinery, etc.), Purchase Date, Purchase Cost, Depreciation Method (SLM or WDV), Useful Life (years), Current Value, Assigned To (staff name), Status (Active, In Maintenance, Retired, Disposed), and Actions. An "Add Asset" button opens a modal with fields for Asset Name, Category, Serial Number, Purchase Date, Purchase Cost, Depreciation Method, Useful Life, Salvage Value, Assigned To (dropdown of staff), and Status. A "Maintenance Schedule" section shows upcoming maintenance tasks for each asset with a calendar view. A "Depreciation Report" tab shows a chart of asset value over time and a table with depreciation details for each asset. The page reads from the `assets` collection with fields for name, serialNumber, category, purchaseDate, cost, depreciationMethod, usefulLife, salvageValue, assignedTo, status, currentValue, and lastMaintenance.

---

### 14. Fleet Management – Feature Prompt

The Fleet Management page manages company vehicles and their operational costs. The page displays a vehicle list with columns for Registration Number, Model, Capacity, Fuel Type (Petrol, Diesel, CNG, Electric), Status (Active, Inactive, Under Maintenance), and Actions. A "Vehicle Details" button opens a modal with tabs: Vehicle Info, Fuel Logs, Maintenance Logs, Insurance, and Documents. The Fuel Logs tab has a form to add fuel entries with fields for Date, Litres, Cost, Odometer Reading, and Fuel Station. The Maintenance Logs tab has a form for Date, Service Type (Oil Change, Tyre Replacement, General Service, etc.), Cost, Vendor, and Notes. The Insurance tab shows the insurance policy details with renewal reminder. The page also displays summary cards showing Total Vehicles, Active Vehicles, Total Fuel Cost This Month, Total Maintenance Cost This Month, and Average Fuel Efficiency. The page reads from the `vehicles` collection with fields for registrationNumber, model, capacity, fuelType, status, purchaseDate, insuranceExpiry, and lastService. Fuel logs and maintenance logs are stored as subcollections under each vehicle document.

---

### 15. Route Planner – Feature Prompt

The Route Planner page optimizes delivery or sales visit routes manually. The page displays a map (using a placeholder or simple list view if map is not available) showing all customer locations from the `customers` collection. On the left panel, a list of selected customers for the route can be reordered using drag-and-drop. Each customer entry shows the name, address, and contact number. The "Optimize Route" button reorders the list based on proximity (using simple distance calculation if no external API). The "Print Route" button generates a printable checklist with the stop order, customer name, address, contact number, and a field for the driver to mark delivery status. A "Save Route" button saves the planned route to the `routePlans` collection with fields for date, driverName, stops (array of customerId, order), notes, and status (Draft, Planned, Completed). The page also includes a "Route History" tab showing past routes with their completion status.

---

### 16. Product Comparison – Feature Prompt

The Product Comparison page allows users to compare up to four products side by side. The page displays a search bar at the top to add products by name or SKU. Selected products appear as columns in a comparison table. The table rows include Product Image, Product Name, SKU, Category, Selling Price, MRP, Cost Price, Stock Quantity, GST Rate, Brand, Description, and custom attributes (dynamic based on the product category). An "Add to Comparison" button adds the product to the current comparison list. A "Clear All" button removes all products. A "Export Comparison" button generates a printable PDF of the comparison table. The page also includes a "Frequently Compared" section showing the most common product comparisons made by other users. The page reads from the `products` collection and displays the selected products in a clean, responsive table format.

---

### 17. Fixed Assets – Feature Prompt

The Fixed Assets page manages asset depreciation and net book value. The page displays a summary bar with Total Assets, Total Cost, Total Depreciation, and Net Book Value. The main table shows assets with columns for Asset Name, Purchase Date, Cost, Useful Life (years), Depreciation Method (SLM or WDV), Salvage Value, Accumulated Depreciation, Current Value, and Actions. The "Add Asset" button opens a modal with fields for Asset Name, Category, Purchase Date, Cost, Useful Life, Depreciation Method, Salvage Value, and Notes. A "Depreciation Schedule" button generates a table showing depreciation for each year of the asset's useful life. The page includes a "Depreciation Run" button that calculates depreciation for the current month and adds it to the accumulated depreciation. An "Export" button downloads the fixed assets register as CSV or PDF. The page reads from the `fixedAssets` collection with fields for assetName, category, purchaseDate, cost, usefulLife, depreciationMethod, salvageValue, accumulatedDepreciation, and currentValue. The page writes updates to accumulatedDepreciation and currentValue.

---

### 18. Session Manager – Feature Prompt

The Session Manager page displays all active user sessions for security monitoring. The page shows a table with columns for User Name, Email, Device Type (Desktop, Mobile, Tablet), Browser, IP Address, Location (city/country using IP geolocation), Login Time, Last Active Time, and Actions. The current session is highlighted with a "Current Session" badge. A "Logout Session" button terminates the selected session using a Firebase Cloud Function. A "Force Logout All Sessions" button opens a confirmation modal and then logs out all other sessions. The page also displays a session history tab showing the last 30 days of sessions with login and logout times. A "Session Rules" section allows setting session timeout duration (in minutes) and the maximum number of concurrent sessions per user. The page reads from the `sessions` collection which is populated by a Cloud Function on user login and updated on logout or expiration.

---

### 19. IP Whitelist – Feature Prompt

The IP Whitelist page restricts access to the application based on IP addresses. The page displays a list of whitelisted IP addresses and CIDR ranges with columns for IP Address / Range, Label (description), Added By, Added Date, and Actions. An "Add IP" button opens a modal with fields for IP Address (single IP or CIDR range like 192.168.1.0/24), Label (e.g., "Office Network"), and Notes. A global toggle switch at the top enables or disables the whitelist feature. When enabled, only IPs in the whitelist can access the application. The current IP address of the user is shown at the top with a status indicator (Whitelisted or Not Whitelisted). An "Audit Log" shows when IPs were added, removed, or modified and by whom. The page writes to the `ipWhitelist` collection with fields for ip, label, notes, createdBy, createdAt, and active. Only users with owner role can access this page.

---

### 20. Data Retention Policy – Feature Prompt

The Data Retention Policy page manages automatic deletion of old data. The page displays a list of collections with their current retention period in days, months, or years. For example, invoices can be set to 7 years, leads to 2 years, activities to 1 year, and auditLogs to 3 years. Each entry has a dropdown to select the retention period and a description explaining the data type. An "Apply Policy" button at the bottom triggers a Cloud Function that deletes all documents older than their retention period from each collection. A confirmation modal appears showing the number of documents that will be deleted. The page also includes a "Scheduled Run" section where the user can set the policy to run automatically Daily, Weekly, or Monthly at a specified time. A "History" tab shows past deletion runs with the number of documents deleted from each collection. The page writes to the `retentionPolicies` collection with fields for collectionName, retentionPeriod, unit (days/months/years), and lastRun.

---

### 21. Encrypted Backups – Feature Prompt

The Encrypted Backups page adds password-based encryption to backup files. The page is similar to the Backup & Restore page but with an encryption layer. The page displays a "Backup Now" button that triggers a backup of the entire Firestore database. Before the backup is created, a password field and confirm password field appear requiring the user to enter a strong password. The backup is then encrypted client-side using AES-256 before being uploaded to Cloud Storage. The backup list shows files with name, size, date, status, and an "Encrypted" badge. A "Restore" button opens a modal where the user must enter the encryption password before the restore process begins. The page also includes a "Decrypt and Download" button that allows downloading a backup file in decrypted format after entering the password. An "Encryption Settings" section allows the user to change the encryption algorithm (AES-256, ChaCha20) and the key derivation function (PBKDF2, Argon2). The page reads from the `backups` collection and encrypts files in the browser before upload.

---

### 22. Demo Data Generator – Feature Prompt

The Demo Data Generator page creates sample data for testing and demonstration purposes. The page displays checkboxes for each collection: Customers, Products, Invoices, Leads, Deals, and Activities. A slider or number input sets the number of records to generate (10, 50, 100, 500). An "Advanced Options" section allows configuring the date range for generated data (e.g., invoices from last 3 months), the currency range, and the categories to include. A "Generate" button starts the data generation process using a library like Faker.js or a custom generator. A progress bar shows the status of the operation. A confirmation modal displays the message "This will add X records to the selected collections. Continue?" with Yes/No buttons. On confirmation, the data is written to Firestore in batch writes. A success toast displays "X records added successfully." The page also includes a "Clear Demo Data" button that deletes all data from the selected collections (with triple confirmation: type the word "DELETE"). The page is accessible only to users with owner role.

---

### 23. Vendor Portal – Feature Prompt

The Vendor Portal page provides a self-service interface for suppliers. The page is accessible to users with the "vendor" role (separate login or same app with role-based access). The vendor dashboard displays summary cards: Total Purchase Orders, Pending Purchase Orders, Total Payments Received, and Open Invoices. A "Purchase Orders" tab lists all POs assigned to the vendor with columns for PO Number, Date, Items (count), Total Amount, Status (Draft, Sent, Partially Received, Fulfilled), and Actions (View Details). A "Submit Invoice" button opens a modal where the vendor enters the PO Number (searchable), uploads the invoice PDF, enters the amount, due date, and adds notes. A "Payments" tab shows all payments received with columns for Payment Date, Invoice Number, Amount, and Reference. A "Profile" tab shows the vendor's details (GSTIN, Address, Contact, Payment Terms) with an Edit button for the vendor to update their own details. A "Communication" section allows the vendor to send a message to the business owner (stored in `communications` collection with direction "vendor-to-owner"). The page reads from `purchaseOrders` filtered by vendorId and writes to `vendorInvoices` collection.

---

### 24. Target & Quotas – Feature Prompt

The Target & Quotas page manages team performance goals. The page displays a summary bar with Total Team Target, Total Team Achievement, Overall Achievement Percentage, and Top Performer. A "Set Targets" button opens a modal with fields for Staff Member (dropdown of team members), Target Type (Monthly or Quarterly), Target Amount (in Indian Rupees), and Start Date (auto-filled to current period). The main area shows a table with columns for Staff Member, Target Amount, Achieved Amount, Achievement Percentage (with a progress bar), and Status (On Track, Behind, Exceeded). A "Leaderboard" section ranks staff by achievement percentage with badges (Bronze, Silver, Gold, Platinum). An "Export Report" button generates a PDF report for management review. A "History" tab shows historical targets and achievements for each staff member with a line chart (Chart.js). The page reads from the `targets` collection (fields: staffId, amount, period, year, quarter) and calculates achievements from `invoices` collection aggregated by staffId. The page writes to the `targets` collection when new targets are set.

---

### 25. Global Currency – Feature Prompt

The Global Currency page manages exchange rates for multi-currency transactions. The page displays a table with columns for Currency Code (USD, EUR, GBP, AED, SGD, etc.), Currency Name, Symbol, Exchange Rate (against INR), and Last Updated. An "Add Currency" button opens a modal with fields for Currency Code, Currency Name, Symbol, and Exchange Rate. A "Update Rate" button next to each currency opens an inline editor to enter a new rate. A "Bulk Update" button allows uploading a CSV file with currency codes and rates. The page also displays the last updated timestamp at the top. An "Auto-Update" toggle enables a scheduled function to fetch live rates from a free API (if configured). The page reads from the `exchangeRates` collection with fields for code, name, symbol, rate, and lastUpdated. The page writes updates to the same collection. The exchange rates are used by the Multi-Currency Invoice page to auto-fill the exchange rate field.

---

## 📊 Summary of Missing Pages

| # | Page Name | Heading |
|---|-----------|---------|
| 1 | Cron Jobs | Dashboard |
| 2 | Feature Flags | Dashboard |
| 3 | Bulk Price Update | Sales |
| 4 | Upsell Engine | Sales |
| 5 | Commission Payout | Sales |
| 6 | Target Board | CRM |
| 7 | A/B Testing | CRM |
| 8 | Credit Application | Customers |
| 9 | Segment Analyser | Customers |
| 10 | Multi-Currency Invoice | Customers |
| 11 | Godown Layout | Inventory |
| 12 | Loading/Unloading Log | Inventory |
| 13 | Asset Tracking | Inventory |
| 14 | Fleet Management | Inventory |
| 15 | Route Planner | Inventory |
| 16 | Product Comparison | Inventory |
| 17 | Fixed Assets | Finance |
| 18 | Session Manager | Team |
| 19 | IP Whitelist | Team |
| 20 | Data Retention Policy | Team |
| 21 | Encrypted Backups | Settings |
| 22 | Demo Data Generator | Settings |
| 23 | Vendor Portal | Support |
| 24 | Target & Quotas | Support |
| 25 | Global Currency | Global |

---

## ✅ Next Step

You can now copy any of these feature prompts and give them to your AI agent (VS Code Copilot, Cursor, etc.) to build each missing page. Just say:

> *"Build the [page name] page with the features described above. Use React, Tailwind, and Firebase. Follow the DOCLIEN theme and architecture."*

Would you like me to provide any additional details for a specific missing page?