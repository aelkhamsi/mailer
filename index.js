const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')
const { sendEmail } = require('./src/mailer')
const app = express()

require('dotenv').config()

app.use(bodyParser.json())
app.use(bodyParser.urlencoded( { extended: true }))
app.use(cors())

app.post('/send', sendEmail)

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`App listening on port ${PORT}...`)
})