const nodemailer = require('nodemailer')
const { compileTemplate, getMailSubject } = require('./template')

require('dotenv').config()

const sendEmail = (req, res) => {
  const payload = req?.body
  const templateName = payload?.templateName
  const recipient = [payload?.recipient]
  const template = compileTemplate(templateName, payload)
  const subject = getMailSubject(templateName)
  
  const mailOptions = {
    from: "MTYM <mtym@noreply.com>",
    to: recipient,
    subject,
    html: template,
  };

  const transporter = nodemailer.createTransport({
    service: "Gmail",
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD,
    },
  });

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      const errorMessage = `Error sending email: ${error}`
      res.status(500).json({message: errorMessage})
      console.error(errorMessage);
    } else {
      const successMessage = `Email sent: ${info.response}`
      res.status(200).json({message: successMessage})
      console.log(successMessage);
    }
  });
}

module.exports = {
  sendEmail
};