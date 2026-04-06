console.log("Hello via Bun!");
console.log("Hello Ming!");

// 读取命令行参数
const args = process.argv.slice(2);

if (args.length > 0) {
    console.log(`Input received: ${args.join(', ')}`);
}
