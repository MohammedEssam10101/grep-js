function handleEscape(pattern, i, char){
  switch (pattern[i+1]) {
    case "d":
      match = isDigit(char);
      break;
    case "w":
      match = isWord(char);
      break;
    default:
      throw new Error(`Unhandled pattern ${pattern}`);
  }
  return [match, i+2];
}
function handleCharClass(pattern, i, char){
  pos = pattern.indexOf(']', i);
  if(pos == -1) 
    match = pattern[i] == char;
  else if (pattern[i+1] == '^'){
    trimPattern = pattern.slice(i+2, pos); 
    match = !trimPattern.includes(char);
  } else {
    trimPattern = pattern.slice(i+1, pos);
    match = trimPattern.includes(char);
  }
  return [match, pos+1]
}
function isDigit(char){
  return char >= '0' && char <= '9';
}
function isWord(char){
  return ( (char >= '0' && char <= "9") || (char >= 'a' && char <= 'z') || (char >= 'A' && char<= 'Z') || (char === '_') );
}
function handleLiterate(matchChar, char){
  return [matchChar == char, i+1];
}

function matchPattern(inputLine, pattern) {
  index = 0;
  while (index <= inputLine.length -1){
    i = 0;
    j = index;
    match = true;
    console.log("index: ", inputLine[index], "\n");
    while (i <= pattern.length -1 && j <= inputLine.length - 1){
      if (i == 0 && pattern[0] == '^') i += 1;
      console.log("pattern: ", pattern[i]);
      console.log("input: ", inputLine[j]);
      if (pattern[i] == '\\'){
        [match, i] = handleEscape(pattern, i, inputLine[j])
      }
      else if (pattern[i] == '['){
        [match, i] = handleCharClass(pattern, i, inputLine[j]);
      }
      else{
        [match, i] = handleLiterate(pattern[i], inputLine[j]);
      }
      j += 1;
      if (!match) console.log("Noooooooo Maaaaaaaaaaaaaaaatch");
      // Start of string anchor '^'
      if (pattern[0] == '^' && !match) return false;

      // End of string anchor '^'
      if (pattern[0] == '^' && !match) return false;

      if (!match) break;

      if (i == pattern.length && pattern[pattern.length - 1] != '$') return true;

      if (pattern[pattern.length - 1] == '$' && i == pattern.length - 2 && j == inputLine.length - 1 && !match) return true;

      if (j == inputLine.length && i != pattern.length) break;
    }
    index += 1;
  }
  return false;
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
