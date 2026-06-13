-- ============================================================
SELECT
    o.id,
    o.client_id,
    o.status,
    o.created_at,
    oi.sku,
    oi.quantity
FROM orders o
INNER JOIN order_items oi ON oi.order_id = o.id
WHERE o.client_id = 'NYXN-2026'
ORDER BY o.created_at DESC
LIMIT 1;
