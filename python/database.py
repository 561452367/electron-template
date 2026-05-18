import sqlite3
import os

DB_PATH = os.path.join(os.path.dirname(__file__), 'scheduler.db')


def get_db() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute('PRAGMA foreign_keys = ON')
    return conn


def init_db() -> None:
    conn = get_db()
    cursor = conn.cursor()

    cursor.executescript('''
        CREATE TABLE IF NOT EXISTS subjects (
            id              INTEGER PRIMARY KEY AUTOINCREMENT,
            code            TEXT    NOT NULL UNIQUE,
            name            TEXT    NOT NULL,
            units           INTEGER NOT NULL DEFAULT 3,
            hours_per_week  INTEGER NOT NULL DEFAULT 3,
            type            TEXT    NOT NULL DEFAULT 'lecture'
        );

        CREATE TABLE IF NOT EXISTS rooms (
            id       INTEGER PRIMARY KEY AUTOINCREMENT,
            name     TEXT    NOT NULL UNIQUE,
            capacity INTEGER NOT NULL DEFAULT 40,
            type     TEXT    NOT NULL DEFAULT 'lecture'
        );

        CREATE TABLE IF NOT EXISTS instructors (
            id         INTEGER PRIMARY KEY AUTOINCREMENT,
            name       TEXT NOT NULL,
            email      TEXT UNIQUE,
            department TEXT
        );

        CREATE TABLE IF NOT EXISTS sections (
            id           INTEGER PRIMARY KEY AUTOINCREMENT,
            name         TEXT    NOT NULL UNIQUE,
            year_level   INTEGER NOT NULL DEFAULT 1,
            program      TEXT    NOT NULL DEFAULT 'BSCS',
            num_students INTEGER NOT NULL DEFAULT 40
        );

        CREATE TABLE IF NOT EXISTS timeslots (
            id         INTEGER PRIMARY KEY AUTOINCREMENT,
            day        TEXT    NOT NULL,
            start_time TEXT    NOT NULL,
            end_time   TEXT    NOT NULL,
            duration   INTEGER NOT NULL DEFAULT 60
        );

        CREATE TABLE IF NOT EXISTS instructor_subjects (
            instructor_id INTEGER NOT NULL,
            subject_id    INTEGER NOT NULL,
            PRIMARY KEY (instructor_id, subject_id),
            FOREIGN KEY (instructor_id) REFERENCES instructors(id) ON DELETE CASCADE,
            FOREIGN KEY (subject_id)    REFERENCES subjects(id)    ON DELETE CASCADE
        );

        CREATE TABLE IF NOT EXISTS schedules (
            id            INTEGER   PRIMARY KEY AUTOINCREMENT,
            subject_id    INTEGER   NOT NULL,
            room_id       INTEGER   NOT NULL,
            instructor_id INTEGER   NOT NULL,
            section_id    INTEGER   NOT NULL,
            timeslot_id   INTEGER   NOT NULL,
            created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (subject_id)    REFERENCES subjects(id),
            FOREIGN KEY (room_id)       REFERENCES rooms(id),
            FOREIGN KEY (instructor_id) REFERENCES instructors(id),
            FOREIGN KEY (section_id)    REFERENCES sections(id),
            FOREIGN KEY (timeslot_id)   REFERENCES timeslots(id)
        );
    ''')

    # Seed default timeslots on first run
    cursor.execute('SELECT COUNT(*) FROM timeslots')
    if cursor.fetchone()[0] == 0:
        days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
        slots = [
            ('07:00', '08:00'), ('08:00', '09:00'), ('09:00', '10:00'),
            ('10:00', '11:00'), ('11:00', '12:00'), ('13:00', '14:00'),
            ('14:00', '15:00'), ('15:00', '16:00'), ('16:00', '17:00'),
            ('17:00', '18:00'),
        ]
        for day in days:
            for start, end in slots:
                cursor.execute(
                    'INSERT INTO timeslots (day, start_time, end_time, duration) VALUES (?, ?, ?, ?)',
                    (day, start, end, 60),
                )

    conn.commit()
    conn.close()
