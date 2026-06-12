-- =====================================================
-- CONSULTA SQL AVANZADA
-- ROBERTO CARLO LOPEZ MENJIVAR
-- 
-- =====================================================

--------------------------------------------------------
-- 1. INSERTAR PROPIETARIO
--------------------------------------------------------


INSERT INTO owners (owner_id,
    first_name,
    last_name,
    email,
    phone,
    country
)
VALUES (1,
    'Roberto',
    'Lopez',
    'roberto.lopez@ejemplo.com',
    '7777-1234',
    'El Salvador'
);



--------------------------------------------------------
-- 2. INSERTAR ALOJAMIENTO
-- Usa owner_id=1, location_id=1 y tipo=3 (Apartment)
--------------------------------------------------------
INSERT INTO accommodations (accommodation_id, owner_id, accommodation_type_id, location_id, name, description, max_guests, bedroom_count, bathroom_count,
    base_price_per_night, currency_code, is_active)
VALUES (1, 1, 3, 1,'Apartamentos LM',
    'Alojamiento SQL', 4, 2, 1, 120.00, 'USD', TRUE);


--------------------------------------------------------
-- 3. INSERTAR HUESPED
--------------------------------------------------------
INSERT INTO guests (guest_id, first_name, last_name, email, nationality)
VALUES (1,'Maria', 'Gonzalez', 'maria.gonzalez@ejemplo.com',  'El Salvador');


--------------------------------------------------------
-- 4. INSERTAR PAGO
--------------------------------------------------------
INSERT INTO bookings (booking_id, guest_id, accommodation_id, booking_status_id, check_in_date, check_out_date, adult_count, child_count, 
subtotal_amount, tax_amount, discount_amount, total_amount, booking_reference)
VALUES (1, 1, 1, 1, '2026-07-10', '2026-07-15', 2, 1, 500.00, 65.00, 0.00, 565.00, 'BK-PRACTICASQL-001');




--------------------------------------------------------
-- 4. INSERTAR PAGO
--------------------------------------------------------
INSERT INTO payments (payment_id, booking_id, amount, payment_method, payment_status, transaction_reference)
VALUES (1, 1, 565.00, 'CreditCard', 'Completed', 'TXN-PRACTICA-001');



--------------------------------------------------------
-- 5. ALOJAMIENTOS ACTIVOS
--------------------------------------------------------
SELECT *
FROM accommodations
WHERE is_active = TRUE;


--------------------------------------------------------
-- 6. HUESPEDES POR  PAIS
--------------------------------------------------------
SELECT *
FROM guests
WHERE nationality = 'El Salvador';


--------------------------------------------------------
-- 7. RESERVAS POR FECHAS
--------------------------------------------------------
SELECT *
FROM bookings
WHERE check_in_date
BETWEEN '2025-01-01'
    AND '2026-12-31';


--------------------------------------------------------
-- 8. ACTUALIZAR PRECIO
--------------------------------------------------------
UPDATE accommodations
SET base_price_per_night = 450.00
WHERE accommodation_id = 1;


--------------------------------------------------------
-- 9. ACTUALIZAR ESTADO RESERVA
--------------------------------------------------------
UPDATE bookings
SET booking_status_id = 2
WHERE booking_id = 1;


--------------------------------------------------------
-- 10. ELIMINAR RESEÑA
--------------------------------------------------------
DELETE FROM reviews
WHERE review_id = 1;


--------------------------------------------------------
-- 11. RESERVAS + HUESPED
--------------------------------------------------------
SELECT
    b.booking_id,
    g.first_name,
    g.last_name,
    b.check_in_date,
    b.check_out_date
FROM bookings b
INNER JOIN guests g
    ON b.guest_id = g.guest_id;



--------------------------------------------------------
-- 12. ALOJAMIENTO COMPLETO
--------------------------------------------------------
SELECT
    a.accommodation_id,
    a.name,
    o.first_name,
    o.last_name,
    l.city,
    l.country,
    t.type_name
FROM accommodations a
INNER JOIN owners o
    ON a.owner_id = o.owner_id
INNER JOIN locations l
    ON a.location_id = l.location_id
INNER JOIN accommodation_types t
    ON a.accommodation_type_id = t.accommodation_type_id;


--------------------------------------------------------
-- 13. PAGOS + RESERVAS
--------------------------------------------------------
SELECT
    p.payment_id,
    p.amount,
    p.payment_status,
    b.booking_reference
FROM payments p
INNER JOIN bookings b
    ON p.booking_id = b.booking_id;	


--------------------------------------------------------
-- 14. ALOJAMIENTOS SIN RESEÑAS
--------------------------------------------------------
SELECT
    a.accommodation_id,
    a.name
FROM accommodations a
LEFT JOIN reviews r
    ON a.accommodation_id = r.accommodation_id
WHERE r.review_id IS NULL;



--------------------------------------------------------
-- 15. SIN RESERVAS
--------------------------------------------------------
SELECT
    a.accommodation_id,
    a.name
FROM accommodations a
LEFT JOIN bookings b
    ON a.accommodation_id = b.accommodation_id
WHERE b.booking_id IS NULL;


--------------------------------------------------------
-- 16. TOTAL INGRESOS
--------------------------------------------------------
SELECT
    SUM(amount) AS total_ingresos
FROM payments
WHERE payment_status = 'Completed';



--------------------------------------------------------
-- 17. PROMEDIO RATING
--------------------------------------------------------
SELECT
    AVG(rating) AS promedio_rating
FROM reviews;


--------------------------------------------------------
-- 18. TOP ALOJAMIENTOS 
--------------------------------------------------------
SELECT
    accommodation_id,
    COUNT(*) AS total_reservas
FROM bookings
GROUP BY accommodation_id
ORDER BY total_reservas DESC
LIMIT 5;



--------------------------------------------------------
-- 10. MAS DE 3 RESERVAS
--------------------------------------------------------
SELECT
    accommodation_id,
    COUNT(*) AS cantidad_reservas
FROM bookings
GROUP BY accommodation_id
HAVING COUNT(*) > 3;


--------------------------------------------------------
-- 20. ALOJAMIENTO MAS CARO
--------------------------------------------------------
SELECT *
FROM accommodations
WHERE base_price_per_night =
(
    SELECT MAX(base_price_per_night)
    FROM accommodations
);