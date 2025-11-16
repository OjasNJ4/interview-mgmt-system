// CREATE TABLE IF NOT EXISTS users (
//   user_id      SERIAL PRIMARY KEY,
//   first_name   VARCHAR(50)  NOT NULL,
//   last_name    VARCHAR(50)  NOT NULL,
//   email        VARCHAR(255) NOT NULL UNIQUE,
//   role         VARCHAR(20)  NOT NULL CHECK (role IN ('hr','interviewer','candidate')),

//   created_at   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
//   updated_at   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
// );

function validateNewUser(userData) {
    if (!userData.first_name || !userData.last_name || !userData.email) {
        return { valid: false, message: "Missing required fields" }
    }
    const availableRoles = ['hr', 'interviewer', 'candidate']
    if (!availableRoles.includes(userData.role)) {
        return { valid: false, message: "Invalid role" }
    }
    return { valid: true }
}

//regex email validation?

module.exports = { validateNewUser }