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
function handleMatchOneOrMore(pattern, i, inputLine, j){
  char = pattern[i-1];
  while(char == '.' || inputLine[j] == char){
    j++;
    if (pattern[i+1] == char && inputLine[j] == char && inputLine[j+1] != char)
      break;
    // This stops as soon as the NEXT pattern char matches in case of wildcards '.'
    if (char == '.' && i + 1 < pattern.length && inputLine[j] == pattern[i + 1]) {
      break;
    }
    // This stops as soon as the Input line reaches its end and the pattern isn't complete yet in case of wildcards '.'
    if (char == '.' && i + 1 < pattern.length && j >= inputLine.length) {
      break;
    }
  }
  return [i+1, j-1]; // We are decrementing 'j' as it's being incremented in the outer matchPattern function
}
function isDigit(char){
  return char >= '0' && char <= '9';
}
function isWord(char){
  return ( (char >= '0' && char <= "9") || (char >= 'a' && char <= 'z') || (char >= 'A' && char<= 'Z') || (char === '_') );
}
function handleLiteral(matchChar, char, i){
  return [matchChar == char, i+1];
}

function matchPattern(inputLine, pattern) {
  index = 0;
  while (index <= inputLine.length -1){
    i = 0;
    j = index;
    match = true;
    
    while (i <= pattern.length -1 && j <= inputLine.length - 1){
      if (i == 0 && pattern[0] == '^') i += 1;

      if (pattern[i] == '\\'){
        [match, i] = handleEscape(pattern, i, inputLine[j])
      }
      else if (pattern[i] == '['){
        [match, i] = handleCharClass(pattern, i, inputLine[j]);
      }
      else if (pattern[i] == '+'){
        [i, j] = handleMatchOneOrMore(pattern, i, inputLine, j);
      }
      else if (pattern[i] == '?'){
        [match, i] = handleLiteral(pattern[i+1], inputLine[j], i+1)
      }
      else if (pattern[i] == '.'){
        [match, i] = [true, i+1];
      }
      else{
        [match, i] = handleLiteral(pattern[i], inputLine[j], i);
      }
      j++;

      if (!match && pattern[i] == '?'){  // Ignore any mismatches if the pattern is followed by '?'
        match = true;
        j--;
      }
      if (pattern[0] == '^' && !match) return false; // Start of string anchor '^', with the First mismatch it should abort
      if (!match) break; // If a mismatch appears it breaks the current inner loop
      
      // If finished a pattern to the end & we don't have '$' then it found a matching pattern
      if (i == pattern.length && pattern[pattern.length - 1] != '$') return true;

      // End of string anchor '^'
      if (i == pattern.length - 1 && j == inputLine.length && pattern[pattern.length - 1] == '$' && match) return true;

      if (j == inputLine.length && i != pattern.length) break; // If input is done but still have remaining pattern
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
