const express = require('express')
require('dotenv').config({ path: './.env' })
const app = express();
const cors = require('cors')
const userRoutes = require('./routes/userRoutes')
const candidateRoutes = require('./routes/candidateRoutes');
const uploadRoutes = require('./routes/uploadRoutes')
const interviewerRoutes = require('./routes/interviewerRoutes')
const hrRoutes = require('./routes/hrRoutes')
const jobPostingRoutes = require('./routes/jobPostingRoutes')
const applicationRoutes = require('./routes/applicationRoutes')
const interviewRoutes = require('./routes/interviewRoutes')
const feedbackRoutes = require('./routes/feedbackRoutes')
const { initialiseUser } = require('./util/login');



const port = process.env.NODE_PORT || 8000

console.log(process.env.DB_URL)

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
    res.status(200).send("Interview Management System")
})

app.post('/login', initialiseUser)

app.use('/api/v1', userRoutes)
app.use('/api/v1', candidateRoutes)
app.use('/api/v1', uploadRoutes)
app.use('/api/v1', interviewerRoutes)
app.use('/api/v1', hrRoutes)
app.use('/api/v1', jobPostingRoutes)
app.use('/api/v1', applicationRoutes)
app.use('/api/v1', interviewRoutes)
app.use('/api/v1', feedbackRoutes)


app.listen(port, (err) => {
    if (err) {
        console.log(`Error starting server at ${port}`)
    } else {
        console.log(`Starting server at ${port}`)
    }
})