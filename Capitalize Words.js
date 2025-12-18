function capitalizeWords(ch) {
  let w = ch.split(" ");
  let r = [];

  for (let i = 0; i < w.length; i++) {
    let w = w[i];
    let c =
      w.charAt(0).toUpperCase() + w.slice(1);
    r.push(c);
  }

  return r.join(" ");
}

console.log(capitalizeWords("hello world from javascript"));
