const handlebars = require('handlebars')
const path = require('path')
const fs = require('fs')

const compileTemplate = (templateName, variables) => {
  const filePath = path.join(process.cwd(), "src/templates", `${templateName}.hbs`);
  const source = fs.readFileSync(filePath, "utf8");
  const template = handlebars.compile(source);
  return template(variables);
};

const getMailSubject = (templateName) => {
  switch(templateName) {
    case 'email-verification':
      return "Vérification de votre email"
    case 'reset-password':
      return "Réinitialisation de votre mot de passe"
    default:
      return ''
  }
}

module.exports = {
  compileTemplate,
  getMailSubject
};