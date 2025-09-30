function matchPattern(inputLine, pattern) {
  if (pattern.length === 1) {
    return inputLine.includes(pattern);
  } 
  else if (pattern == "\\d"){
    return inputLine.split("").some((c) => c >= "0" && c <= "9");
  } 
  else if (pattern == "\\w"){
    return inputLine.split("").some( (c) => (c >= '0' && c <= "9") || (c >= 'a' && c<= 'z') || (c >= 'A' && c<= 'Z') || (c === '_') );
  } 
  else if (pattern.startsWith("[^") && pattern.endsWith(']')){
    trimPattern = pattern.slice(2, -1);
    return inputLine.split("").some( c => !trimPattern.includes(c));
  } 
  else if (pattern.startsWith('[') && pattern.endsWith(']')){
    trimPattern = pattern.slice(1, -1);
    return inputLine.split("").some( c => trimPattern.includes(c));
  } 
  else {
    throw new Error(`Unhandled pattern ${pattern}`);
  }
}

function main() {
  const pattern = process.argv[3];
  const inputLine = require("fs").readFileSync(0, "utf-8").trim();

  if (process.argv[2] !== "-E") {
    console.log("Expected first argument to be '-E'");
    process.exit(1);
  }

  // You can use print statements as follows for debugging, they'll be visible when running tests.
  console.error("Logs from your program will appear here");

  if (matchPattern(inputLine, pattern)) {
    console.log("OK");
    process.exit(0);
  } else {
    console.log("Failed");
    process.exit(1);
  }
}

main();
