export const help = () => {
  console.log(`
    // commands/help.ts
    export function help() {

    tcode - A sample CLI

    Usage:
        tcode <command> [options]

    Commands:
        hello <name>      Say hello
        bye <name>        Say goodbye
        sum <a> <b>       Add two numbers
        time              Show current time
        help              Show this help message
`);
};
