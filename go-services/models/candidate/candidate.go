package candidate

import (
	"database/sql"
	"fmt"
)

type Candidate struct {
	ID        int    `json:"user_id"`
	FirstName string `json:"firstname"`
	LastName  string `json:"last_name"`
	Email     string `json:"email"`
	Role      string `json:"role"`
}

type CandidateSQL struct {
	DB *sql.DB
}

type CandidateDAO interface {
	GetByID(id int) (*Candidate, error)
	GetAll() ([]Candidate, error)
	Create(c *Candidate) (*int, error)
	Update(c *Candidate) (*Candidate, error)
	Delete(id int) error
}

func NewCandidateDAO(db *sql.DB) CandidateDAO {
	return &CandidateSQL{DB: db}
}

// CREATE TABLE IF NOT EXISTS users (
//   user_id      SERIAL PRIMARY KEY,
//   first_name   VARCHAR(50)  NOT NULL,
//   last_name    VARCHAR(50)  NOT NULL,
//   email        VARCHAR(255) NOT NULL UNIQUE,
//   role         VARCHAR(20)  NOT NULL CHECK (role IN ('hr','interviewer','candidate')),

//   created_at   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
//   updated_at   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
// );

func (dao *CandidateSQL) GetAll() ([]Candidate, error) {
	sqlStatement := `SELECT user_id,first_name,last_name,email FROM users WHERE role = 'candidate'`

	rows, err := dao.DB.Query(sqlStatement)
	if err != nil {
		return nil, fmt.Errorf("error while retrieving data: %w", err)
	}
	defer rows.Close()

	candidates := []Candidate{}

	for rows.Next() {
		var c Candidate

		if err := rows.Scan(&c.ID, &c.FirstName, &c.LastName, &c.Email); err != nil {
			return nil, fmt.Errorf("error scanning row: %w", err)
		}
		candidates = append(candidates, c)
	}
	return candidates, nil
}

func (dao *CandidateSQL) GetByID(id int) (*Candidate, error) {
	sqlStatement := `SELECT user_id, first_name, last_name, email from users WHERE user_id = $1 AND role = 'candidate'`
	var c Candidate
	row := dao.DB.QueryRow(sqlStatement, id)

	if err := row.Scan(&c.ID, &c.FirstName, &c.LastName, &c.Email); err != nil {
		if err == sql.ErrNoRows {
			return nil, err
		}
		return nil, fmt.Errorf("DB error: %w", err)
	}
	return &c, nil
}

func (dao *CandidateSQL) Create(c *Candidate) (*int, error) {
	var newID int
	sqlStatement := `INSERT INTO users(first_name, last_name, email, role, created_at) values($1, $2, $3, $4, CURRENT_TIMESTAMP) RETURNING user_id`
	candidateRole := "candidate"

	err := dao.DB.QueryRow(sqlStatement, c.FirstName, c.LastName, c.Email, candidateRole).Scan(&newID)
	if err != nil {
		return nil, err
	}
	c.ID = newID
	return &c.ID, nil
}

func (dao *CandidateSQL) Update(c *Candidate) (*Candidate, error) {
	sqlStatement := `UPDATE users SET first_name= $1, last_name = $2, email = $3, updated_at = CURRENT_TIMESTAMP WHERE user_id = $4 and role = 'candidate'`

	result, err := dao.DB.Exec(sqlStatement, c.FirstName, c.LastName, c.Email, c.ID)
	if err != nil {
		return nil, fmt.Errorf("error updating candidate: %w", err)
	}
	rowsAffected, err := result.RowsAffected()
	if err != nil {
		return nil, fmt.Errorf("error checking rows affected: %w", err)
	}
	if rowsAffected == 0 {
		return nil, sql.ErrNoRows
	}
	updatedCandidate, err := dao.GetByID(c.ID)
	if err != nil {
		return nil, fmt.Errorf("candidate updated successfully but could not retrieve")
	}
	return updatedCandidate, nil
}

func (dao *CandidateSQL) Delete(id int) error {
	sqlStatement := `DELETE FROM users WHERE user_id = $1 and role = 'candidate'`

	result, err := dao.DB.Exec(sqlStatement, id)
	if err != nil {
		return fmt.Errorf("error updating candidate: %w", err)
	}
	rowsAffected, err := result.RowsAffected()
	if err != nil {
		return fmt.Errorf("error checking rows affected: %w", err)
	}
	if rowsAffected == 0 {
		return fmt.Errorf("no rows affected")
	}
	return nil
}
