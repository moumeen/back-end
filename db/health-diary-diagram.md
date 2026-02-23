# HealthDiary tietokantakaavio

```mermaid
erDiagram

Users {
    int user_id PK
    varchar username
    varchar password
    varchar email
    datetime created_at
    varchar user_level
}

DiaryEntries {
    int entry_id PK
    int user_id FK
    date entry_date
    varchar mood
    decimal weight
    int sleep_hours
    text notes
    datetime created_at
}

Medications {
    int medication_id PK
    int user_id FK
    varchar name
    varchar dosage
    varchar frequency
    date start_date
    date end_date
}

Exercises {
    int exercise_id PK
    int user_id FK
    varchar type
    int duration
    varchar intensity
    date date
}

Users ||--o{ DiaryEntries : omistaa
Users ||--o{ Medications : omistaa
Users ||--o{ Exercises : omistaa
```