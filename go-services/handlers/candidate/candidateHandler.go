package candidateHandler

import (
	"database/sql"
	"encoding/json"
	"errors"
	"log"
	"net/http"
	"strconv"

	"example.com/interview-mgmt/models/candidate"
	"example.com/interview-mgmt/pkg/errs"
	"github.com/gorilla/mux"
)

type CandidateHandler struct {
	Repo candidate.CandidateDAO
}

func NewCandidateHandler(repo candidate.CandidateDAO) *CandidateHandler {
	return &CandidateHandler{Repo: repo}
}

func (h *CandidateHandler) GetCandidateByID(w http.ResponseWriter, r *http.Request) {
	vars := mux.Vars(r)
	idStr := vars["id"]

	id, err := strconv.Atoi(idStr)
	if err != nil {
		http.Error(w, errs.ErrInvalidInput.Error(), http.StatusBadRequest)
		return
	}

	c, err := h.Repo.GetByID(id)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			http.Error(w, errs.ErrUserNotFound.Error(), http.StatusNotFound)
			return
		}
		log.Printf("Failed to retrieve candidate ID %d: %v", id, err)
		http.Error(w, "error while retreiving candidate", http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(c)
}

func (h *CandidateHandler) GetAllCandidates(w http.ResponseWriter, r *http.Request) {
	candidates, err := h.Repo.GetAll()
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)
	json.NewEncoder(w).Encode(candidates)
}

func (h *CandidateHandler) CreateCandidate(w http.ResponseWriter, r *http.Request) {
	var c candidate.Candidate
	if err := json.NewDecoder(r.Body).Decode(&c); err != nil {
		http.Error(w, errs.ErrInvalidInput.Error(), http.StatusBadRequest)
		return
	}
	defer r.Body.Close()

	newCandidate, err := h.Repo.Create(&c)
	if err != nil {
		if errors.Is(err, errs.ErrUserAlreadyExists) {
			http.Error(w, errs.ErrUserAlreadyExists.Error(), http.StatusConflict)
			return
		}
		http.Error(w, "error while creating candidate", http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusCreated)
	json.NewEncoder(w).Encode(newCandidate)
}

func (h *CandidateHandler) UpdateCandidate(w http.ResponseWriter, r *http.Request) {
	vars := mux.Vars(r)
	idStr := vars["id"]
	id, err := strconv.Atoi(idStr)
	if err != nil {
		http.Error(w, errs.ErrInvalidInput.Error(), http.StatusBadRequest)
		return
	}

	var c candidate.Candidate
	if err := json.NewDecoder(r.Body).Decode(&c); err != nil {
		http.Error(w, "Invalid input or missing fields", http.StatusBadRequest)
		return
	}
	defer r.Body.Close()

	c.ID = id
	updatedCandidate, err := h.Repo.Update(&c)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			http.Error(w, errs.ErrUserNotFound.Error(), http.StatusNotFound)
			return
		}
		log.Printf("Failed to update candidate ID %d: %v", id, err)
		http.Error(w, "error while updating candidate", http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)
	json.NewEncoder(w).Encode(updatedCandidate)
}

func (h *CandidateHandler) DeleteCandidate(w http.ResponseWriter, r *http.Request) {
	vars := mux.Vars(r)
	idStr := vars["id"]
	id, err := strconv.Atoi(idStr)
	if err != nil {
		http.Error(w, errs.ErrInvalidInput.Error(), http.StatusBadRequest)
		return
	}
	e := h.Repo.Delete(id)
	if e != nil {
		if errors.Is(e, sql.ErrNoRows) {
			http.Error(w, errs.ErrUserNotFound.Error(), http.StatusNotFound)
			return
		}
		log.Printf("Failed to delete candidate ID %d: %v", id, err)
		http.Error(w, "error while deleting candidate", http.StatusInternalServerError)
		return
	}

	w.WriteHeader(http.StatusNoContent)
}
