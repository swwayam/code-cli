import { bye } from "./commands/bye.js";
import { hello } from "./commands/hello.js";
import { help } from "./commands/help.js";
import { sum } from "./commands/sum.js";
import { time } from "./commands/time.js";


// Think About Folder Structure Features and Stories
// Use commander, chalk, 

const [command, ...args] = process.argv.slice(2)

switch(command){
    case "hello":
        hello(args[0])
        break;
    case "bye":
        bye(args[0])
        break;
    case "sum":
        sum(args)
        break;
    case "time":
        time()
        break;
    case "help":
        help()
    default:
        console.log("Invalid Command, Use help to check from the available list")
}

