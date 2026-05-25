async function run() {
  const res = await fetch("https://wger.de/api/v2/exerciseinfo/?language=2&limit=2");
  const data = await res.json();
  console.log(JSON.stringify(data, null, 2));
}
run();
