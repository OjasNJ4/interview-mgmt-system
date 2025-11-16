package errs

import "errors"

var(
	ErrUserAlreadyExists = errors.New("user already exists with this email")
	ErrUserNotFound = errors.New("user not found")
	ErrInvalidInput = errors.New("invalid input data")
)