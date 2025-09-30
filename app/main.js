function matchPattern(inputLine, pattern) {
  index = 0;

  while (index <= inputLine.length -1){
    i = 0;
    j = index;
    match = true;

    while (i <= pattern.length -1 && j <= inputLine.length - 1){
      if (pattern[i] == '\\'){
        switch (pattern[i+1]) {
          case "d":
            match = inputLine[j] >= '0' && inputLine[j] <= '9';
            break;
          case "w":
            match = ( (inputLine[j] >= '0' && inputLine[j] <= "9") || (inputLine[j] >= 'a' && inputLine[j]<= 'z') || (inputLine[j] >= 'A' && inputLine[j]<= 'Z') || (inputLine[j] === '_') );
            break;
        
          default:
            throw new Error(`Unhandled pattern ${pattern}`);
            break;
        }

        i += 2;
      }
      else if (pattern[i] == '['){
        pos = pattern.indexOf(']', i);
        console.log("index of '[' is: ", pos);

        if (pattern[i+1] == '^'){
          trimPattern = pattern.slice(i+2, pos);
          console.log("trimmed pattern: ", trimPattern);
          
          match = !trimPattern.includes(inputLine[j]);
        }
        else {
          trimPattern = pattern.slice(i+1, pos);
          console.log("trimmed pattern: ", trimPattern);

          match = trimPattern.includes(inputLine[j]);
          console.log("match: ", match);
        }

        i = pos + 1;
      }
      else{
        match = pattern[i] == inputLine[j];

        i += 1;
      }

      j += 1;

      if (!match)
        break;

      if (i == pattern.length)
        return true;

      if (j == inputLine.length && i != pattern.length)
        break;
    }

    index += 1;
  }
  return false;
  // if (pattern.length === 1) {
  //   return inputLine.includes(pattern);
  // } 
  // else if (pattern == "\\d"){
  //   return inputLine.split("").some((c) => c >= "0" && c <= "9");
  // } 
  // else if (pattern == "\\w"){
  //   return inputLine.split("").some( (c) => (c >= '0' && c <= "9") || (c >= 'a' && c<= 'z') || (c >= 'A' && c<= 'Z') || (c === '_') );
  // } 
  // else if (pattern.startsWith("[^") && pattern.endsWith(']')){
  //   trimPattern = pattern.slice(2, -1);
  //   return inputLine.split("").some( c => !trimPattern.includes(c));
  // } 
  // else if (pattern.startsWith('[') && pattern.endsWith(']')){
  //   trimPattern = pattern.slice(1, -1);
  //   return inputLine.split("").some( c => trimPattern.includes(c));
  // } 
  // else {
  //   throw new Error(`Unhandled pattern ${pattern}`);
  // }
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
