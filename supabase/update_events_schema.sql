-- Add columns for recurring Hijri calculation if they don't exist
ALTER TABLE events ADD COLUMN IF NOT EXISTS hijri_day INTEGER;
ALTER TABLE events ADD COLUMN IF NOT EXISTS hijri_month INTEGER;

-- Clear existing events to start fresh with the mixed agenda
TRUNCATE TABLE events;

-- Insert full agenda for 2026
-- Dates are approximate Gregorian equivalents for 2026 based on Hijri 1447/1448
INSERT INTO events (title, slug, description, hijri_day, hijri_month, event_type, is_recurring, event_date)
VALUES 
-- Events passed in early 2026 (for reference in Agenda)
('Magal de Porokhane', 'magal-porokhane', 'Hommage à Sokhna Mame Diarra Bousso.', 6, 7, 'religieux', true, '2026-01-25'),
('Kazu Rajab', 'kazu-rajab', 'Naissance de Serigne Fallou Mbacké.', 27, 7, 'religieux', true, '2026-01-16'),

-- Upcoming 2026
('Début du Ramadan', 'debut-ramadan', 'Début du mois béni du jeûne et de la révélation du Coran.', 1, 9, 'religieux', true, '2026-02-18'),
('Laylatul Qadr', 'laylatul-qadr', 'Nuit du Destin (Ramadan).', 27, 9, 'religieux', true, '2026-03-16'),
('Korité (Aïd el-Fitr)', 'korite', 'Célébration de la fin du Ramadan.', 1, 10, 'religieux', true, '2026-03-20'),
('Tabaski (Aïd el-Kebir)', 'tabaski', 'Fête du sacrifice.', 10, 12, 'religieux', true, '2026-05-27'),
('Tamkharit', 'tamkharit', 'Achoura, jour de bienfaits et de partages.', 10, 1, 'religieux', true, '2026-06-26'),
('Grand Magal de Touba', 'grand-magal', 'Départ en exil de Cheikh Ahmadou Bamba.', 18, 2, 'religieux', true, '2026-08-02'),
('Gamou (Mawlid)', 'gamou', 'Naissance du Prophète Mouhamed (PSL).', 12, 3, 'religieux', true, '2026-08-25');
