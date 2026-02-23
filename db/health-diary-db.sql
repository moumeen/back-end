-- Viikko 3 tietokantatehtävä
-- MariaDB

-- 1) Luodaan tietokanta
DROP DATABASE IF EXISTS HealthDiary;
CREATE DATABASE HealthDiary;
USE HealthDiary;

-- 2) Luodaan perustaulut
CREATE TABLE Users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    user_level VARCHAR(10) DEFAULT 'regular'
);

CREATE TABLE DiaryEntries (
    entry_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    entry_date DATE NOT NULL,
    mood VARCHAR(50),
    weight DECIMAL(5,2),
    sleep_hours INT,
    notes TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES Users(user_id)
);

-- 3) Luodaan kaksi lisätaulua
CREATE TABLE Medications (
    medication_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    name VARCHAR(100) NOT NULL,
    dosage VARCHAR(50),
    frequency VARCHAR(50),
    start_date DATE,
    end_date DATE,
    FOREIGN KEY (user_id) REFERENCES Users(user_id)
);

CREATE TABLE Exercises (
    exercise_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    type VARCHAR(100) NOT NULL,
    duration INT,
    intensity VARCHAR(50),
    date DATE,
    FOREIGN KEY (user_id) REFERENCES Users(user_id)
);

-- 4) Lisätään testidata
INSERT INTO Users (username, password, email, user_level) VALUES
  ('johndoe', 'temp-pw-1', 'johndoe@example.com', 'regular'),
  ('janedoe', 'temp-pw-2', 'janedoe@example.com', 'admin'),
  ('mike_smith', 'temp-pw-3', 'mike@example.com', 'regular');

INSERT INTO DiaryEntries (user_id, entry_date, mood, weight, sleep_hours, notes, created_at) VALUES
  (1, '2024-01-10', 'Happy', 70.5, 8, 'Had a great day, felt energetic', '2024-01-10 20:00:00'),
  (1, '2024-01-11', 'Tired', 70.2, 6, 'Long day at work, need rest', '2024-01-11 20:00:00'),
  (2, '2024-01-10', 'Stressed', 65.0, 7, 'Busy day, a bit stressed out', '2024-01-10 21:00:00');

INSERT INTO Medications (user_id, name, dosage, frequency, start_date, end_date) VALUES
  (1, 'Vitamin D', '1000 IU', 'Daily', '2024-01-01', '2024-06-01'),
  (2, 'Ibuprofen', '200 mg', 'As needed', '2024-01-05', '2024-01-20'),
  (3, 'Magnesium', '250 mg', 'Daily', '2024-01-08', '2024-03-31');

INSERT INTO Exercises (user_id, type, duration, intensity, date) VALUES
  (1, 'Running', 30, 'High', '2024-01-10'),
  (2, 'Swimming', 45, 'Medium', '2024-01-11'),
  (3, 'Yoga', 60, 'Low', '2024-01-12');

-- 5) Kyselyesimerkit

-- Haetaan kaikki käyttäjät
SELECT * FROM Users;

-- Haetaan yhden käyttäjän merkinnät
SELECT * FROM DiaryEntries WHERE user_id = 1;

-- Haetaan käyttäjänimi ja sähköposti
SELECT username, email FROM Users;

-- Haetaan kaksi uusinta merkintää
SELECT * FROM DiaryEntries ORDER BY created_at DESC LIMIT 2;

-- Yhdistetään käyttäjät ja merkinnät
SELECT DiaryEntries.*, Users.username
  FROM DiaryEntries
  JOIN Users ON DiaryEntries.user_id = Users.user_id;

-- Yhdistys ehdolla (mood = Happy)
SELECT DiaryEntries.*, Users.username
  FROM DiaryEntries
  JOIN Users ON DiaryEntries.user_id = Users.user_id
  WHERE DiaryEntries.mood = 'Happy';

-- Näytetään kaikki käyttäjät, myös ilman merkintöjä
SELECT
  Users.user_id,
  Users.username,
  DiaryEntries.entry_id,
  DiaryEntries.entry_date,
  DiaryEntries.mood,
  DiaryEntries.notes
FROM
  Users
LEFT OUTER JOIN DiaryEntries
  ON Users.user_id = DiaryEntries.user_id;

-- 6) Päivitysesimerkit
UPDATE Users SET user_level = 'admin' WHERE user_id = 1;
UPDATE DiaryEntries SET mood = 'Outstanding' WHERE entry_id = 1;

-- 7) Poistoesimerkki
DELETE FROM DiaryEntries WHERE entry_id = 2;