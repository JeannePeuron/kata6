// Tu as une liste d’emails (strings), certains sont invalides.

// Écris getValidEmails(emails) qui retourne uniquement ceux qui :

// contiennent @

// contiennent un .

// ne contiennent pas d’espace

// Exemple :

const emails = [
  "lina@mail.com",
  "sarahmail.com",
  "aline@site",
  "morad @mail.com",
  "lucie@domain.fr",
  "paulette@mail .com",
  "contact@entreprise.org",
];

function getValidEmails(emails) {
  let newEmails = [];
  for (let i = 0; i < emails.length; i++) {
    if (
      emails[i].includes("@") &&
      emails[i].includes(".") &&
      !emails[i].includes(" ")
    ) {
      newEmails.push(emails[i]);
    }
  }
  return newEmails;
}

console.log(getValidEmails(emails));
