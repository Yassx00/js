function reverse(ch) {
  let ch1 = "";
  for (let i = ch.length - 1; i >= 0; i--) {
    ch1 += ch[i];
  }
  return ch1;
}
console.log(reverse("hello"));  // olleh