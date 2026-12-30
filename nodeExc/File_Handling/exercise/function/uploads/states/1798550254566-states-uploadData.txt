export const businessStates = {
  "success": true,
  "message": "Data sent successfully",
  "data": {
    "totalOrder": 42,
    "pending": 10,
    "delivered": 32,
    "summary": {
      "grossRevenue": 184650.0,
      "currency": "INR",
      "averageOrderValue": 4396.43,
      "fulfillmentRate": 0.7619,
      "cancellationRate": 0.0,
      "refundCount": 1,
      "statusBreakdown": {
        "pending": 10,
        "packed": 4,
        "inTransit": 6,
        "delivered": 32
      }
    },
    "orders": [
      { "orderId": "ORD-2026-1001", "status": "delivered", "customer": "Aarav Kulkarni", "city": "Mumbai", "amount": 4200, "items": 3, "paymentMethod": "UPI", "createdAt": "2026-12-01T08:12:00Z", "deliveredAt": "2026-12-03T14:20:00Z", "carrier": "BlueDart", "trackingCode": "BD9081726351", "notes": "Left with security desk after OTP confirmation." },
      { "orderId": "ORD-2026-1002", "status": "delivered", "customer": "Priya Deshmukh", "city": "Pune", "amount": 5800, "items": 4, "paymentMethod": "Card", "createdAt": "2026-12-01T10:05:00Z", "deliveredAt": "2026-12-04T11:45:00Z", "carrier": "Delhivery", "trackingCode": "DL7748291044", "notes": "Signed by recipient; no damage reported." },
      { "orderId": "ORD-2026-1003", "status": "delivered", "customer": "Rohan Joshi", "city": "Thane", "amount": 3150, "items": 2, "paymentMethod": "UPI", "createdAt": "2026-12-02T09:30:00Z", "deliveredAt": "2026-12-03T17:10:00Z", "carrier": "Shadowfax", "trackingCode": "SF3391827364", "notes": "Standard doorstep delivery completed." },
      { "orderId": "ORD-2026-1004", "status": "pending", "customer": "Neha Patil", "city": "Navi Mumbai", "amount": 6400, "items": 5, "paymentMethod": "NetBanking", "createdAt": "2026-12-02T14:18:00Z", "deliveredAt": null, "carrier": "BlueDart", "trackingCode": "BD9081726398", "notes": "Awaiting warehouse slot allocation." },
      { "orderId": "ORD-2026-1005", "status": "delivered", "customer": "Vikram Gokhale", "city": "Nashik", "amount": 4900, "items": 3, "paymentMethod": "UPI", "createdAt": "2026-12-03T07:50:00Z", "deliveredAt": "2026-12-06T16:00:00Z", "carrier": "DTDC", "trackingCode": "DT5510293847", "notes": "Delivered within SLA window." },
      { "orderId": "ORD-2026-1006", "status": "delivered", "customer": "Ananya Sawant", "city": "Mumbai", "amount": 2750, "items": 2, "paymentMethod": "Card", "createdAt": "2026-12-03T12:40:00Z", "deliveredAt": "2026-12-05T09:25:00Z", "carrier": "Shadowfax", "trackingCode": "SF3391827410", "notes": "Customer requested morning delivery." },
      { "orderId": "ORD-2026-1007", "status": "pending", "customer": "Siddharth Bhosale", "city": "Pune", "amount": 7200, "items": 6, "paymentMethod": "UPI", "createdAt": "2026-12-04T11:11:00Z", "deliveredAt": null, "carrier": "Delhivery", "trackingCode": "DL7748291120", "notes": "One SKU undergoing final quality check." },
      { "orderId": "ORD-2026-1008", "status": "delivered", "customer": "Kavita More", "city": "Nagpur", "amount": 3900, "items": 3, "paymentMethod": "UPI", "createdAt": "2026-12-04T16:02:00Z", "deliveredAt": "2026-12-08T13:35:00Z", "carrier": "BlueDart", "trackingCode": "BD9081726455", "notes": "Delivered intact; invoice emailed." },
      { "orderId": "ORD-2026-1009", "status": "delivered", "customer": "Aditya Shinde", "city": "Mumbai", "amount": 5100, "items": 4, "paymentMethod": "Card", "createdAt": "2026-12-05T09:15:00Z", "deliveredAt": "2026-12-06T18:05:00Z", "carrier": "EcomExpress", "trackingCode": "EE6629183746", "notes": "Completed with contactless drop." },
      { "orderId": "ORD-2026-1010", "status": "pending", "customer": "Pooja Jadhav", "city": "Aurangabad", "amount": 4450, "items": 3, "paymentMethod": "UPI", "createdAt": "2026-12-05T15:44:00Z", "deliveredAt": null, "carrier": "DTDC", "trackingCode": "DT5510293901", "notes": "Pending linehaul dispatch from hub." },
      { "orderId": "ORD-2026-1011", "status": "delivered", "customer": "Karan Chavan", "city": "Thane", "amount": 3600, "items": 2, "paymentMethod": "UPI", "createdAt": "2026-12-06T08:30:00Z", "deliveredAt": "2026-12-07T15:12:00Z", "carrier": "Shadowfax", "trackingCode": "SF3391827488", "notes": "Delivered on schedule." },
      { "orderId": "ORD-2026-1012", "status": "delivered", "customer": "Meera Rane", "city": "Pune", "amount": 6100, "items": 4, "paymentMethod": "Card", "createdAt": "2026-12-06T13:20:00Z", "deliveredAt": "2026-12-09T10:50:00Z", "carrier": "Delhivery", "trackingCode": "DL7748291199", "notes": "Verified by recipient." },
      { "orderId": "ORD-2026-1013", "status": "pending", "customer": "Nikhil Pawar", "city": "Mumbai", "amount": 2950, "items": 2, "paymentMethod": "UPI", "createdAt": "2026-12-07T09:05:00Z", "deliveredAt": null, "carrier": "BlueDart", "trackingCode": "BD9081726512", "notes": "Waiting on address re-confirmation." },
      { "orderId": "ORD-2026-1014", "status": "delivered", "customer": "Divya Nair", "city": "Navi Mumbai", "amount": 4700, "items": 3, "paymentMethod": "NetBanking", "createdAt": "2026-12-07T17:10:00Z", "deliveredAt": "2026-12-09T16:40:00Z", "carrier": "Shadowfax", "trackingCode": "SF3391827532", "notes": "Delivered cleanly." },
      { "orderId": "ORD-2026-1015", "status": "delivered", "customer": "Harshvardhan Naik", "city": "Kolhapur", "amount": 5300, "items": 4, "paymentMethod": "UPI", "createdAt": "2026-12-08T10:25:00Z", "deliveredAt": "2026-12-11T12:15:00Z", "carrier": "DTDC", "trackingCode": "DT5510293975", "notes": "Signed POD uploaded." },
      { "orderId": "ORD-2026-1016", "status": "delivered", "customer": "Snehal Kadam", "city": "Mumbai", "amount": 3850, "items": 3, "paymentMethod": "Card", "createdAt": "2026-12-08T14:55:00Z", "deliveredAt": "2026-12-10T11:30:00Z", "carrier": "EcomExpress", "trackingCode": "EE6629183812", "notes": "No exceptions logged." },
      { "orderId": "ORD-2026-1017", "status": "pending", "customer": "Pranav Mane", "city": "Pune", "amount": 4600, "items": 3, "paymentMethod": "UPI", "createdAt": "2026-12-09T08:40:00Z", "deliveredAt": null, "carrier": "Delhivery", "trackingCode": "DL7748291255", "notes": "Held for consolidated shipment." },
      { "orderId": "ORD-2026-1018", "status": "delivered", "customer": "Rutuja Salvi", "city": "Thane", "amount": 3400, "items": 2, "paymentMethod": "UPI", "createdAt": "2026-12-09T12:15:00Z", "deliveredAt": "2026-12-11T09:45:00Z", "carrier": "Shadowfax", "trackingCode": "SF3391827601", "notes": "Delivered successfully." },
      { "orderId": "ORD-2026-1019", "status": "delivered", "customer": "Omkar Tawde", "city": "Mumbai", "amount": 6900, "items": 5, "paymentMethod": "Card", "createdAt": "2026-12-10T09:50:00Z", "deliveredAt": "2026-12-12T15:20:00Z", "carrier": "BlueDart", "trackingCode": "BD9081726589", "notes": "Priority delivery completed." },
      { "orderId": "ORD-2026-1020", "status": "pending", "customer": "Shruti Patwardhan", "city": "Nashik", "amount": 4150, "items": 3, "paymentMethod": "UPI", "createdAt": "2026-12-10T16:35:00Z", "deliveredAt": null, "carrier": "DTDC", "trackingCode": "DT5510294022", "notes": "Awaiting courier pickup scan." },
      { "orderId": "ORD-2026-1021", "status": "delivered", "customer": "Tejaswi Ingle", "city": "Pune", "amount": 5250, "items": 4, "paymentMethod": "NetBanking", "createdAt": "2026-12-11T07:45:00Z", "deliveredAt": "2026-12-13T14:05:00Z", "carrier": "Delhivery", "trackingCode": "DL7748291310", "notes": "Delivered without issue." },
      { "orderId": "ORD-2026-1022", "status": "delivered", "customer": "Varun Desai", "city": "Mumbai", "amount": 2890, "items": 2, "paymentMethod": "UPI", "createdAt": "2026-12-11T13:10:00Z", "deliveredAt": "2026-12-12T19:00:00Z", "carrier": "Shadowfax", "trackingCode": "SF3391827664", "notes": "Evening delivery confirmed." },
      { "orderId": "ORD-2026-1023", "status": "delivered", "customer": "Pallavi Chitale", "city": "Nagpur", "amount": 4750, "items": 3, "paymentMethod": "Card", "createdAt": "2026-12-12T09:20:00Z", "deliveredAt": "2026-12-15T16:30:00Z", "carrier": "BlueDart", "trackingCode": "BD9081726640", "notes": "Delivered within SLA." },
      { "orderId": "ORD-2026-1024", "status": "pending", "customer": "Akshay Gaikwad", "city": "Navi Mumbai", "amount": 3550, "items": 2, "paymentMethod": "UPI", "createdAt": "2026-12-12T15:00:00Z", "deliveredAt": null, "carrier": "EcomExpress", "trackingCode": "EE6629183890", "notes": "Pending payment settlement check." },
      { "orderId": "ORD-2026-1025", "status": "delivered", "customer": "Manasi Phadke", "city": "Thane", "amount": 4300, "items": 3, "paymentMethod": "UPI", "createdAt": "2026-12-13T10:12:00Z", "deliveredAt": "2026-12-14T17:25:00Z", "carrier": "Shadowfax", "trackingCode": "SF3391827719", "notes": "Confirmed by family member." },
      { "orderId": "ORD-2026-1026", "status": "delivered", "customer": "Yashwant Bapat", "city": "Pune", "amount": 5950, "items": 4, "paymentMethod": "Card", "createdAt": "2026-12-13T14:48:00Z", "deliveredAt": "2026-12-16T11:15:00Z", "carrier": "Delhivery", "trackingCode": "DL7748291384", "notes": "Delivered intact." },
      { "orderId": "ORD-2026-1027", "status": "delivered", "customer": "Gayatri Kelkar", "city": "Mumbai", "amount": 3250, "items": 2, "paymentMethod": "UPI", "createdAt": "2026-12-14T08:05:00Z", "deliveredAt": "2026-12-15T13:50:00Z", "carrier": "BlueDart", "trackingCode": "BD9081726701", "notes": "Standard fulfillment." },
      { "orderId": "ORD-2026-1028", "status": "pending", "customer": "Sameer Karve", "city": "Kolhapur", "amount": 5400, "items": 4, "paymentMethod": "NetBanking", "createdAt": "2026-12-14T16:22:00Z", "deliveredAt": null, "carrier": "DTDC", "trackingCode": "DT5510294099", "notes": "Awaiting regional transit slot." },
      { "orderId": "ORD-2026-1029", "status": "delivered", "customer": "Tanvi Dixit", "city": "Mumbai", "amount": 4050, "items": 3, "paymentMethod": "UPI", "createdAt": "2026-12-15T09:40:00Z", "deliveredAt": "2026-12-17T10:30:00Z", "carrier": "Shadowfax", "trackingCode": "SF3391827775", "notes": "Delivered cleanly." },
      { "orderId": "ORD-2026-1030", "status": "delivered", "customer": "Bhushan Sheth", "city": "Navi Mumbai", "amount": 4850, "items": 3, "paymentMethod": "Card", "createdAt": "2026-12-15T13:55:00Z", "deliveredAt": "2026-12-17T18:10:00Z", "carrier": "EcomExpress", "trackingCode": "EE6629183944", "notes": "POD verified." },
      { "orderId": "ORD-2026-1031", "status": "pending", "customer": "Komal Limaye", "city": "Pune", "amount": 3780, "items": 2, "paymentMethod": "UPI", "createdAt": "2026-12-16T11:02:00Z", "deliveredAt": null, "carrier": "Delhivery", "trackingCode": "DL7748291442", "notes": "Queued for dispatch batch #19." },
      { "orderId": "ORD-2026-1032", "status": "delivered", "customer": "Rakesh Paranjpe", "city": "Thane", "amount": 5600, "items": 4, "paymentMethod": "UPI", "createdAt": "2026-12-16T15:30:00Z", "deliveredAt": "2026-12-18T12:40:00Z", "carrier": "BlueDart", "trackingCode": "BD9081726766", "notes": "Delivered on time." },
      { "orderId": "ORD-2026-1033", "status": "delivered", "customer": "Vaishali Sathe", "city": "Mumbai", "amount": 3300, "items": 2, "paymentMethod": "Card", "createdAt": "2026-12-17T08:15:00Z", "deliveredAt": "2026-12-18T16:20:00Z", "carrier": "Shadowfax", "trackingCode": "SF3391827830", "notes": "No issues." },
      { "orderId": "ORD-2026-1034", "status": "delivered", "customer": "Mandar Chitnis", "city": "Aurangabad", "amount": 4520, "items": 3, "paymentMethod": "UPI", "createdAt": "2026-12-17T12:45:00Z", "deliveredAt": "2026-12-20T14:05:00Z", "carrier": "DTDC", "trackingCode": "DT5510294160", "notes": "Delivered to reception." },
      { "orderId": "ORD-2026-1035", "status": "pending", "customer": "Supriya Apte", "city": "Mumbai", "amount": 4980, "items": 3, "paymentMethod": "NetBanking", "createdAt": "2026-12-18T09:18:00Z", "deliveredAt": null, "carrier": "BlueDart", "trackingCode": "BD9081726815", "notes": "Pending stock transfer from annex." },
      { "orderId": "ORD-2026-1036", "status": "delivered", "customer": "Chetan Vaidya", "city": "Pune", "amount": 3990, "items": 3, "paymentMethod": "UPI", "createdAt": "2026-12-18T14:12:00Z", "deliveredAt": "2026-12-20T17:55:00Z", "carrier": "Delhivery", "trackingCode": "DL7748291501", "notes": "Completed." },
      { "orderId": "ORD-2026-1037", "status": "delivered", "customer": "Aishwarya Modak", "city": "Thane", "amount": 4400, "items": 3, "paymentMethod": "Card", "createdAt": "2026-12-19T10:00:00Z", "deliveredAt": "2026-12-21T11:30:00Z", "carrier": "Shadowfax", "trackingCode": "SF3391827894", "notes": "Delivered." },
      { "orderId": "ORD-2026-1038", "status": "delivered", "customer": "Sandeep Wagh", "city": "Nagpur", "amount": 5150, "items": 4, "paymentMethod": "UPI", "createdAt": "2026-12-19T16:40:00Z", "deliveredAt": "2026-12-22T15:10:00Z", "carrier": "EcomExpress", "trackingCode": "EE6629184008", "notes": "Verified delivery." },
      { "orderId": "ORD-2026-1039", "status": "delivered", "customer": "Deepika Oak", "city": "Mumbai", "amount": 2990, "items": 2, "paymentMethod": "UPI", "createdAt": "2026-12-20T08:50:00Z", "deliveredAt": "2026-12-21T18:45:00Z", "carrier": "BlueDart", "trackingCode": "BD9081726870", "notes": "Delivered smoothly." },
      { "orderId": "ORD-2026-1040", "status": "delivered", "customer": "Girish Patki", "city": "Navi Mumbai", "amount": 4650, "items": 3, "paymentMethod": "Card", "createdAt": "2026-12-20T13:25:00Z", "deliveredAt": "2026-12-22T12:00:00Z", "carrier": "Delhivery", "trackingCode": "DL7748291568", "notes": "Signed delivery." },
      { "orderId": "ORD-2026-1041", "status": "delivered", "customer": "Monali Phanse", "city": "Pune", "amount": 3700, "items": 2, "paymentMethod": "UPI", "createdAt": "2026-12-21T11:30:00Z", "deliveredAt": "2026-12-22T19:15:00Z", "carrier": "Shadowfax", "trackingCode": "SF3391827950", "notes": "Delivered." },
      { "orderId": "ORD-2026-1042", "status": "delivered", "customer": "Tushar Agashe", "city": "Mumbai", "amount": 4250, "items": 3, "paymentMethod": "UPI", "createdAt": "2026-12-22T09:10:00Z", "deliveredAt": "2026-12-23T06:15:00Z", "carrier": "BlueDart", "trackingCode": "BD9081726924", "notes": "Delivered early morning." }
    ],
    "regionalMetrics": [
      { "region": "Mumbai Metropolitan", "orders": 18, "pending": 4, "delivered": 14, "avgDeliveryHours": 34.2, "slaCompliance": 0.94 },
      { "region": "Pune Division", "orders": 9, "pending": 3, "delivered": 6, "avgDeliveryHours": 52.8, "slaCompliance": 0.89 },
      { "region": "Rest of Maharashtra", "orders": 15, "pending": 3, "delivered": 12, "avgDeliveryHours": 68.5, "slaCompliance": 0.86 }
    ],
    "diagnostics": {
      "queryExecutionMs": 18.4,
      "cacheHit": false,
      "pagination": { "page": 1, "pageSize": 42, "totalRecords": 42, "hasNextPage": false },
      "warnings": [
        "Payload exceeds 16 KB threshold for testing compression, buffering, and streaming behavior."
      ]
    }
  },
  "meta": {
    "timestamp": "2026-12-23T06:47:00Z",
    "version": "1.0.0",
    "requestScope": "owner/states",
    "schema": "owner-states-report-v1"
  }
}