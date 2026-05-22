POST http://localhost:3030/links/project
[Options]
verbose: true
{
  "location": { "environment": "UU" },
  "project_number": "TEST",
  "order_number": "100000",
  "project_name": "Create Plan 1",
  "currency": "GBP",
  "asSoldRevenue": 0.0,
  "items": [
    {"item_number": "MSN100000", "location": { "environment": "FF", "warehouse": "101" }, "currency": "USD", "asSoldRevenue": 0.0 },
    {"item_number": "MSN500000", "location": { "environment": "UU", "warehouse": "520" }, "currency": "GBP", "asSoldRevenue": 0.0 }
  ]
}
