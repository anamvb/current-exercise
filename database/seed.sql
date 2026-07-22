insert into users (id, name, email)
values
	('user-a1c92f04', 'AI Builder', 'aibuilder@codely.com'),
	('user-7e3b19a2', 'Pablo Rodríguez', 'pablo.rodriguez@codely.com'),
	('user-4d6f8c11', 'Javier Ferrer', 'javier.ferrer@codely.com'),
	('user-9b2e5a77', 'Rafa Gómez', 'rafa.gomez@codely.com');

insert into products (id, name, collection, category, description, price_amount, price_currency, badges, accent)
values
	('hexagonal-overshirt', 'Hexagonal Overshirt', 'Architecture Drop', 'Sobrecamisas', 'Sobrecamisa estructurada con caída técnica. La capa que te pones cuando el entretiempo lanza excepciones sin control.', 89, 'EUR', array['Pocas unidades'], 'green'),
	('event-storm-knit', 'Event Storm Knit', 'Architecture Drop', 'Sudaderas', 'Punto compacto de tacto suave y textura en relieve. Para no perder la calma cuando la sesión de event storming se descontrola.', 69, 'EUR', array['Edición limitada'], 'violet'),
	('domain-event-tee', 'Domain Event Tee', 'Architecture Drop', 'Camisetas', 'Camiseta de algodón de gramaje alto y cuerpo relajado. Un básico sólido, como un test que nunca falla.', 39, 'EUR', array['Nuevo'], 'green'),
	('aggregate-hoodie', 'Aggregate Hoodie', 'Architecture Drop', 'Sudaderas', 'Sudadera con capucha de interior perchado y corte holgado. La comodidad de un viernes de deploy en el que todo sale bien.', 95, 'EUR', array[]::text[], 'violet'),
	('bounded-context-trousers', 'Bounded Context Trousers', 'Core Wardrobe', 'Pantalones', 'Pantalón de corte relajado con cintura elástica. Cómodo y con los límites bien definidos, sin fugas de contexto.', 79, 'EUR', array[]::text[], 'yellow'),
	('refactor-utility-vest', 'Refactor Utility Vest', 'Core Wardrobe', 'Prendas de abrigo', 'Chaleco utility ligero con bolsillos modulares. Le quitas lo que sobra y te quedas solo con lo esencial.', 99, 'EUR', array['Nuevo'], 'pink'),
	('value-object-shirt', 'Value Object Shirt', 'Core Wardrobe', 'Camisas', 'Camisa de popelín con cuello limpio y corte regular. Inmutable y fiable: siempre queda bien.', 59, 'EUR', array[]::text[], 'yellow'),
	('ubiquitous-chinos', 'Ubiquitous Chinos', 'Core Wardrobe', 'Pantalones', 'Chinos de algodón versátiles con pernera entallada. El lenguaje común de tu armario: valen para todo.', 65, 'EUR', array['Pocas unidades'], 'pink'),
	('observability-jacket', 'Observability Jacket', 'Signal Series', 'Prendas de abrigo', 'Chaqueta shell repelente al agua con costuras selladas. Te mantiene seco aunque el día se ponga en rojo.', 129, 'EUR', array['Edición limitada'], 'green'),
	('circuit-breaker-knit', 'Circuit Breaker Knit', 'Signal Series', 'Sudaderas', 'Jersey de mezcla de merino de peso medio y cuello redondo. Corta el frío antes de que se propague.', 75, 'EUR', array['Nuevo'], 'violet');

insert into product_variants (id, product_id, color, color_hex, size, online_stock, chest, length)
values
	('hexagonal-overshirt-ink-s', 'hexagonal-overshirt', 'Musgo', '#6d7a4f', 'S', 3, 108, 71),
	('hexagonal-overshirt-ink-m', 'hexagonal-overshirt', 'Musgo', '#6d7a4f', 'M', 2, 112, 73),
	('hexagonal-overshirt-ink-l', 'hexagonal-overshirt', 'Musgo', '#6d7a4f', 'L', 0, 116, 75),
	('hexagonal-overshirt-moss-s', 'hexagonal-overshirt', 'Añil', '#35415c', 'S', 4, 108, 71),
	('hexagonal-overshirt-moss-m', 'hexagonal-overshirt', 'Añil', '#35415c', 'M', 1, 112, 73),
	('event-storm-knit-black-s', 'event-storm-knit', 'Negro', '#1a1a1a', 'S', 7, 96, 62),
	('event-storm-knit-black-m', 'event-storm-knit', 'Negro', '#1a1a1a', 'M', 4, 100, 64),
	('event-storm-knit-black-l', 'event-storm-knit', 'Negro', '#1a1a1a', 'L', 0, 104, 66),
	('event-storm-knit-ecru-s', 'event-storm-knit', 'Crudo', '#e7dfc9', 'S', 2, 96, 62),
	('event-storm-knit-ecru-m', 'event-storm-knit', 'Crudo', '#e7dfc9', 'M', 2, 100, 64),
	('domain-event-tee-white-s', 'domain-event-tee', 'Blanco', '#f4f3ee', 'S', 12, 100, 68),
	('domain-event-tee-white-m', 'domain-event-tee', 'Blanco', '#f4f3ee', 'M', 10, 104, 70),
	('domain-event-tee-white-l', 'domain-event-tee', 'Blanco', '#f4f3ee', 'L', 6, 108, 72),
	('domain-event-tee-navy-m', 'domain-event-tee', 'Marino', '#26364f', 'M', 8, 104, 70),
	('domain-event-tee-navy-l', 'domain-event-tee', 'Marino', '#26364f', 'L', 4, 108, 72),
	('aggregate-hoodie-graphite-s', 'aggregate-hoodie', 'Camel', '#c19a6b', 'S', 5, 112, 68),
	('aggregate-hoodie-graphite-m', 'aggregate-hoodie', 'Camel', '#c19a6b', 'M', 3, 116, 70),
	('aggregate-hoodie-graphite-l', 'aggregate-hoodie', 'Camel', '#c19a6b', 'L', 2, 120, 72),
	('aggregate-hoodie-sand-m', 'aggregate-hoodie', 'Piedra', '#b7ae9e', 'M', 4, 116, 70),
	('bounded-context-trousers-navy-s', 'bounded-context-trousers', 'Caqui', '#7f7448', 'S', 6, 78, 102),
	('bounded-context-trousers-navy-m', 'bounded-context-trousers', 'Caqui', '#7f7448', 'M', 6, 82, 104),
	('bounded-context-trousers-navy-l', 'bounded-context-trousers', 'Caqui', '#7f7448', 'L', 3, 86, 106),
	('bounded-context-trousers-stone-m', 'bounded-context-trousers', 'Piedra', '#b7ae9e', 'M', 5, 82, 104),
	('refactor-utility-vest-graphite-s', 'refactor-utility-vest', 'Camel', '#c19a6b', 'S', 5, 104, 64),
	('refactor-utility-vest-graphite-m', 'refactor-utility-vest', 'Camel', '#c19a6b', 'M', 3, 108, 66),
	('refactor-utility-vest-sand-m', 'refactor-utility-vest', 'Piedra', '#b7ae9e', 'M', 2, 108, 66),
	('value-object-shirt-white-s', 'value-object-shirt', 'Chambray', '#6f8bad', 'S', 8, 100, 74),
	('value-object-shirt-white-m', 'value-object-shirt', 'Chambray', '#6f8bad', 'M', 6, 104, 76),
	('value-object-shirt-white-l', 'value-object-shirt', 'Chambray', '#6f8bad', 'L', 4, 108, 78),
	('value-object-shirt-blue-m', 'value-object-shirt', 'Cielo', '#bcd6e8', 'M', 5, 104, 76),
	('ubiquitous-chinos-olive-s', 'ubiquitous-chinos', 'Salmón', '#d98f7a', 'S', 2, 80, 102),
	('ubiquitous-chinos-olive-m', 'ubiquitous-chinos', 'Salmón', '#d98f7a', 'M', 1, 84, 104),
	('ubiquitous-chinos-sand-m', 'ubiquitous-chinos', 'Arena', '#cbb693', 'M', 3, 84, 104),
	('ubiquitous-chinos-sand-l', 'ubiquitous-chinos', 'Arena', '#cbb693', 'L', 0, 88, 106),
	('observability-jacket-black-m', 'observability-jacket', 'Negro', '#1a1a1a', 'M', 3, 114, 72),
	('observability-jacket-black-l', 'observability-jacket', 'Negro', '#1a1a1a', 'L', 2, 118, 74),
	('observability-jacket-olive-m', 'observability-jacket', 'Oliva', '#6f6a3a', 'M', 2, 114, 72),
	('circuit-breaker-knit-charcoal-s', 'circuit-breaker-knit', 'Negro', '#1a1a1a', 'S', 6, 98, 66),
	('circuit-breaker-knit-charcoal-m', 'circuit-breaker-knit', 'Negro', '#1a1a1a', 'M', 5, 102, 68),
	('circuit-breaker-knit-rust-m', 'circuit-breaker-knit', 'Óxido', '#9c4a2d', 'M', 3, 102, 68),
	('circuit-breaker-knit-rust-l', 'circuit-breaker-knit', 'Óxido', '#9c4a2d', 'L', 2, 106, 70);

insert into checkouts (id, delivery_method, status)
values ('checkout-user-a1c92f04', 'home-delivery', 'draft');

insert into checkout_lines (checkout_id, product_id, variant_id, quantity)
values ('checkout-user-a1c92f04', 'hexagonal-overshirt', 'hexagonal-overshirt-ink-m', 1);

insert into products (id, name, collection, category, description, price_amount, price_currency, badges, accent)
values
	('pure-function-tee', 'Pure Function Tee', 'Core Wardrobe', 'Camisetas', 'Camiseta de algodón peinado y caída limpia. Sin efectos secundarios: entra, sienta bien y siempre da el mismo resultado.', 39, 'EUR', array['Nuevo'], 'violet'),
	('null-pointer-tee', 'Null Pointer Tee', 'Signal Series', 'Camisetas', 'Camiseta de punto suave y cuello reforzado. El básico al que siempre puedes apuntar sin miedo.', 35, 'EUR', array[]::text[], 'pink'),
	('idempotent-shirt', 'Idempotent Shirt', 'Architecture Drop', 'Camisas', 'Camisa de popelín de corte regular. La pongas las veces que la pongas, el resultado es el mismo: impecable.', 59, 'EUR', array['Nuevo'], 'yellow'),
	('merge-conflict-jeans', 'Merge Conflict Jeans', 'Signal Series', 'Pantalones', 'Vaqueros de denim resistente y corte recto. Resuelven cualquier conflicto entre comodidad y estilo.', 85, 'EUR', array[]::text[], 'green'),
	('facade-overshirt', 'Facade Overshirt', 'Core Wardrobe', 'Sobrecamisas', 'Sobrecamisa ligera que hace de capa intermedia. Una interfaz sencilla por fuera, calorcito por dentro.', 89, 'EUR', array['Edición limitada'], 'pink');

insert into product_variants (id, product_id, color, color_hex, size, online_stock, chest, length)
values
	('pure-function-tee-black-s', 'pure-function-tee', 'Negro', '#1a1a1a', 'S', 14, 102, 68),
	('pure-function-tee-black-m', 'pure-function-tee', 'Negro', '#1a1a1a', 'M', 12, 106, 70),
	('pure-function-tee-black-l', 'pure-function-tee', 'Negro', '#1a1a1a', 'L', 8, 110, 72),
	('pure-function-tee-white-m', 'pure-function-tee', 'Blanco', '#f4f3ee', 'M', 9, 106, 70),
	('null-pointer-tee-black-s', 'null-pointer-tee', 'Negro', '#1a1a1a', 'S', 11, 102, 68),
	('null-pointer-tee-black-m', 'null-pointer-tee', 'Negro', '#1a1a1a', 'M', 9, 106, 70),
	('null-pointer-tee-black-l', 'null-pointer-tee', 'Negro', '#1a1a1a', 'L', 5, 110, 72),
	('null-pointer-tee-navy-m', 'null-pointer-tee', 'Marino', '#26364f', 'M', 7, 106, 70),
	('idempotent-shirt-navy-s', 'idempotent-shirt', 'Marino', '#26364f', 'S', 7, 102, 74),
	('idempotent-shirt-navy-m', 'idempotent-shirt', 'Marino', '#26364f', 'M', 6, 106, 76),
	('idempotent-shirt-navy-l', 'idempotent-shirt', 'Marino', '#26364f', 'L', 3, 110, 78),
	('idempotent-shirt-white-m', 'idempotent-shirt', 'Blanco', '#f4f3ee', 'M', 5, 106, 76),
	('merge-conflict-jeans-indigo-s', 'merge-conflict-jeans', 'Índigo', '#2f3b52', 'S', 6, 80, 102),
	('merge-conflict-jeans-indigo-m', 'merge-conflict-jeans', 'Índigo', '#2f3b52', 'M', 6, 84, 104),
	('merge-conflict-jeans-indigo-l', 'merge-conflict-jeans', 'Índigo', '#2f3b52', 'L', 4, 88, 106),
	('merge-conflict-jeans-black-m', 'merge-conflict-jeans', 'Negro', '#1a1a1a', 'M', 5, 84, 104),
	('facade-overshirt-teal-s', 'facade-overshirt', 'Verde agua', '#4f8a8b', 'S', 5, 108, 71),
	('facade-overshirt-teal-m', 'facade-overshirt', 'Verde agua', '#4f8a8b', 'M', 4, 112, 73),
	('facade-overshirt-teal-l', 'facade-overshirt', 'Verde agua', '#4f8a8b', 'L', 2, 116, 75),
	('facade-overshirt-sand-m', 'facade-overshirt', 'Arena', '#cbb693', 'M', 3, 112, 73);

insert into orders (id, user_id, delivery_method, subtotal_amount, currency, status, created_at)
select 'order-' || substr(md5(g::text || 'codely-atelier'), 1, 8),
	(array['user-a1c92f04', 'user-7e3b19a2', 'user-4d6f8c11', 'user-9b2e5a77'])[1 + (g % 4)],
	'home-delivery', 0, 'EUR', 'confirmed',
	now() - ((g * 2) || ' days')::interval - ((g % 24) || ' hours')::interval
from generate_series(1, 28) g;

with orders_seq as (
	select g, 'order-' || substr(md5(g::text || 'codely-atelier'), 1, 8) as order_id
	from generate_series(1, 28) g
),
variants_numbered as (
	select v.id as variant_id, v.product_id, p.price_amount,
		row_number() over (order by v.id) as rn, count(*) over () as total
	from product_variants v
	join products p on p.id = v.product_id
)
insert into order_lines (order_id, product_id, variant_id, quantity, unit_price_amount)
select o.order_id, vn.product_id, vn.variant_id, 1 + (o.g % 2), vn.price_amount
from orders_seq o
join variants_numbered vn on vn.rn = ((o.g * 7) % vn.total) + 1;

with orders_seq as (
	select g, 'order-' || substr(md5(g::text || 'codely-atelier'), 1, 8) as order_id
	from generate_series(1, 28) g
),
variants_numbered as (
	select v.id as variant_id, v.product_id, p.price_amount,
		row_number() over (order by v.id) as rn, count(*) over () as total
	from product_variants v
	join products p on p.id = v.product_id
)
insert into order_lines (order_id, product_id, variant_id, quantity, unit_price_amount)
select o.order_id, vn.product_id, vn.variant_id, 1, vn.price_amount
from orders_seq o
join variants_numbered vn on vn.rn = ((o.g * 13 + 5) % vn.total) + 1
where o.g % 2 = 0
on conflict (order_id, variant_id) do nothing;

update orders o
set subtotal_amount = coalesce((select sum(ol.quantity * ol.unit_price_amount) from order_lines ol where ol.order_id = o.id), 0)
where o.id like 'order-%';
