package main

import (
	"database/sql"
	"fmt"
	"log"
	"net/http"
	"os"

	candidateHandler "example.com/interview-mgmt/handlers/candidate"
	"example.com/interview-mgmt/models/candidate"

	_ "github.com/lib/pq"

	"github.com/gorilla/mux"
	"github.com/joho/godotenv"
)

func main() {
	err := godotenv.Load("../../.env")
	if err != nil {
		log.Fatal("Error loading .env file")
	}

	portStr := os.Getenv("GO_PORT")
	if portStr == "" {
		portStr = "8080"
	}

	connStr := os.Getenv("DB_URL")
	if connStr == "" {
		log.Fatal("DB_URL environment variable not set")
	}

	db, err := sql.Open("postgres", connStr)
	if err != nil {
		log.Fatal("Error opening database")
	} else {
		fmt.Println("Database connected successfully")
	}

	defer db.Close()

	repo := candidate.NewCandidateDAO(db)
	ch := candidateHandler.NewCandidateHandler(repo)
	r := mux.NewRouter()

	r.HandleFunc("/api/v1/candidates", ch.GetAllCandidates).Methods("GET")
	r.HandleFunc("/api/v1/candidates/{id}", ch.GetCandidateByID).Methods("GET")
	r.HandleFunc("/api/v1/candidates/", ch.CreateCandidate).Methods("POST")
	r.HandleFunc("/api/v1/candidates/{id}", ch.UpdateCandidate).Methods("PUT")
	r.HandleFunc("/api/v1/candidates/{id}", ch.DeleteCandidate).Methods("DELETE")

	fmt.Println("Starting server on port " + portStr)
	if err := http.ListenAndServe(":"+portStr, r); err != nil {
		log.Fatal(err)
	}
}

// interface = getall, getbyid, update create
// struct takes DB *sql.DB which implements the interface
// instantiate this struct(SQLstruct) SQLstruct.getall()

// service layer = db layer dependencies
// service DAO pattern
// handler calling service layer
