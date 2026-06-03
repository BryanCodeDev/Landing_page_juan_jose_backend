-- ============================================================
-- datos.sql — Datos iniciales para English Mentoring Platform
-- Password para todos los usuarios: 123456
-- Hash bcrypt (10 rounds) correcto verificado:
-- $2b$10$6opAWmUkorrLZ0HA5hUvhuJFi7otd0Eyy0RoLtqZ.v4IgSuJqt5D6
-- ============================================================

USE english_mentoring;

-- ============================================================
-- USUARIOS (todos activos = 1)
-- ============================================================

INSERT INTO users (username, nombre, telefono, email, password, rol, activo)
VALUES
    ('admin',        'María González',    '+57 300 123 0001', 'admin@englishmentor.co',      '$2b$10$6opAWmUkorrLZ0HA5hUvhuJFi7otd0Eyy0RoLtqZ.v4IgSuJqt5D6', 'admin', 1),
    ('prof_ana',     'Ana Martínez',      '+57 300 123 0002', 'ana.martinez@englishmentor.co', '$2b$10$6opAWmUkorrLZ0HA5hUvhuJFi7otd0Eyy0RoLtqZ.v4IgSuJqt5D6', 'profesor', 1),
    ('prof_carlos',  'Carlos Ramírez',    '+57 300 123 0003', 'carlos.ramirez@englishmentor.co','$2b$10$6opAWmUkorrLZ0HA5hUvhuJFi7otd0Eyy0RoLtqZ.v4IgSuJqt5D6','profesor', 1),
    ('prof_laura',   'Laura Fernández',   '+57 300 123 0004', 'laura.fernandez@englishmentor.co','$2b$10$6opAWmUkorrLZ0HA5hUvhuJFi7otd0Eyy0RoLtqZ.v4IgSuJqt5D6','profesor', 1),
    ('est_juan',      'Juan Pérez',        '+57 300 123 0005', 'juan.perez@gmail.com',        '$2b$10$6opAWmUkorrLZ0HA5hUvhuJFi7otd0Eyy0RoLtqZ.v4IgSuJqt5D6', 'usuario', 1),
    ('est_valentina', 'Valentina Ríos',   '+57 300 123 0006', 'valentina.rios@gmail.com',    '$2b$10$6opAWmUkorrLZ0HA5hUvhuJFi7otd0Eyy0RoLtqZ.v4IgSuJqt5D6', 'usuario', 1),
    ('est_diego',     'Diego Vargas',      '+57 300 123 0007', 'diego.vargas@gmail.com',      '$2b$10$6opAWmUkorrLZ0HA5hUvhuJFi7otd0Eyy0RoLtqZ.v4IgSuJqt5D6', 'usuario', 1),
    ('est_sofia',     'Sofía Herrera',    '+57 300 123 0008', 'sofia.herrera@gmail.com',     '$2b$10$6opAWmUkorrLZ0HA5hUvhuJFi7otd0Eyy0RoLtqZ.v4IgSuJqt5D6', 'usuario', 1),
    ('est_miguel',    'Miguel Torres',    '+57 300 123 0009', 'miguel.torres@gmail.com',     '$2b$10$6opAWmUkorrLZ0HA5hUvhuJFi7otd0Eyy0RoLtqZ.v4IgSuJqt5D6', 'usuario', 1)
ON DUPLICATE KEY UPDATE email = VALUES(email);

-- ============================================================
-- PROFESORES — Perfil (obtiene user_id desde users)
-- ============================================================

INSERT INTO teachers (user_id, descripcion, especialidad, disponibilidad)
SELECT id, 'Profesora nativa con 8 años de experiencia en preparación IELTS y conversación general. Metodología dinámica y personalizada.',
       'Preparación IELTS', '["09:00","10:00","11:00","15:00","16:00","17:00"]'
FROM users WHERE username = 'prof_ana'
UNION ALL
SELECT id, 'Ingeniero y profesor con enfoque práctico. Clases de inglés orientadas a negocios, tecnología y comunicación corporativa.',
       'Inglés para negocios', '["08:00","09:00","10:00","14:00","15:00","16:00"]'
FROM users WHERE username = 'prof_carlos'
UNION ALL
SELECT id, 'Especializada en niños y adolescentes. Uso de juegos, dinámicas y material interactivo para aprender jugando.',
       'Inglés para niños', '["10:00","11:00","12:00","16:00","17:00","18:00"]'
FROM users WHERE username = 'prof_laura';

-- ============================================================
-- RESERVAS — Ejemplos (obtiene IDs dinámicamente de la BD)
-- ============================================================

SET @id_juan      = (SELECT id FROM users WHERE username = 'est_juan');
SET @id_valentina = (SELECT id FROM users WHERE username = 'est_valentina');
SET @id_diego     = (SELECT id FROM users WHERE username = 'est_diego');
SET @id_sofia     = (SELECT id FROM users WHERE username = 'est_sofia');
SET @id_miguel    = (SELECT id FROM users WHERE username = 'est_miguel');

SET @tid_ana    = (SELECT id FROM teachers WHERE user_id = (SELECT id FROM users WHERE username = 'prof_ana'));
SET @tid_carlos = (SELECT id FROM teachers WHERE user_id = (SELECT id FROM users WHERE username = 'prof_carlos'));
SET @tid_laura  = (SELECT id FROM teachers WHERE user_id = (SELECT id FROM users WHERE username = 'prof_laura'));

INSERT INTO bookings (student_id, teacher_id, fecha, hora, estado)
VALUES
    (@id_juan,      @tid_ana,    '2026-06-05', '09:00:00', 'confirmada'),
    (@id_valentina, @tid_carlos, '2026-06-05', '10:00:00', 'pendiente'),
    (@id_diego,     @tid_ana,    '2026-06-06', '15:00:00', 'confirmada'),
    (@id_sofia,     @tid_laura,  '2026-06-06', '16:00:00', 'pendiente'),
    (@id_miguel,    @tid_carlos, '2026-06-07', '08:00:00', 'confirmada'),
    (@id_juan,      @tid_laura,  '2026-06-08', '11:00:00', 'finalizada'),
    (@id_valentina, @tid_ana,    '2026-06-09', '14:00:00', 'cancelada'),
    (@id_diego,     @tid_carlos, '2026-06-10', '09:00:00', 'pendiente'),
    (@id_sofia,     @tid_ana,    '2026-06-10', '17:00:00', 'confirmada'),
    (@id_miguel,    @tid_laura,  '2026-06-11', '10:00:00', 'pendiente');

-- ============================================================
-- FIN
-- ============================================================
