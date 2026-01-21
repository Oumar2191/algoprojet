const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Entrez une phrase qui se termine par un point : ", (phrase) => {
  let longueur = 0;
  let mots = 1;
  let voyelles = 0;

  for (let i = 0; i < phrase.length; i++) {
    let c = phrase[i];

    if (c === '.') break;

    longueur++;

    if (c === ' ') mots++;

    if ("aeiouAEIOU".includes(c)) voyelles++;
  }

  console.log("Longueur :", longueur);
  console.log("Mots :", mots);
  console.log("Voyelles :", voyelles);

  rl.close();
});
