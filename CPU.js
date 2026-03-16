const Input = document.getElementById("Input");
const OpCodeList = ["NOP", "ADD", "SUB", "ADG", "ORG", "XRG", "LDI", "LFM", "LTM", "RTS", "LTS", "JUP", "JAS", "CLB", "RET", "HAT"];
const ExtraOpCodeList = ["INT", "DET", "MUL", "COY"];
let Register = [];
{
	for (let i = 0; i < 16; i++) {
		Register.push(0);
	}
}
let Memory = []
{
	for (let i = 0; i < 256; i++) {
		Memory.push(0);
	}
}
let CallStack = [];
let Flag = 0b0;
let ProgramCounter = 0;
let ProgramList = [];
let RunningCode = false;

addEventListener("keydown", (event) => {
	if (event.code == "Space") {
		HAT();
	}
})

function GetJSFunc() {
	const Code = Input.value.toUpperCase();
	const LineArray = Code.split("\n");
	if (LineArray.length > 65535) throw new Error("There's a too much lines in this program");
	let Output = "";
	let OutputList = [];

	for (let i = 0; i < LineArray.length; i++) {
		let temp = [];
		temp = LineArray[i].split("");

		const OpCode = temp.slice(0, 3).join("");

		if (!(OpCodeList.includes(OpCode) || ExtraOpCodeList.includes(OpCode))) throw new Error(`Unknown Op Code: ${OpCode} at Compile Ln ${ProgramCounter}`);

		if (OpCode == OpCodeList[0] || OpCode == OpCodeList[14] || OpCode == OpCodeList[15]) {
			OutputList.push(`${OpCode}();\n`);
		} else if (OpCode == OpCodeList[1] || OpCode == OpCodeList[2] || OpCode == OpCodeList[3] || OpCode == OpCodeList[4] || OpCode == OpCodeList[5]) {
			OutputList.push(`${OpCode}("${temp[5]}","${temp[8]}","${temp[11]}");\n`)
		} else if (OpCode == OpCodeList[6] || OpCode == OpCodeList[8]) {
			OutputList.push(`${OpCode}("${temp[5]}","${temp[7]}${temp[8]}");\n`);
		} else if (OpCode == OpCodeList[7] || OpCode == OpCodeList[13]) {
			OutputList.push(`${OpCode}("${temp[4]}${temp[5]}","${temp[8]}");\n`);
		} else if (OpCode == OpCodeList[9] || OpCode == OpCodeList[10]) {
			OutputList.push(`${OpCode}("${temp[5]}","${temp[8]}");\n`);
		} else if (OpCode == OpCodeList[11] || OpCode == OpCodeList[12]) {
			OutputList.push(`${OpCode}("${temp[4]}${temp[5]}");\n`);
		} else if (OpCode == ExtraOpCodeList[0]) {
			OutputList.push(`LDI("${temp[8]}", "01");\n`, `ADD("${temp[5]}", "${temp[8]}", "${temp[8]}");\n`);
		} else if (OpCode == ExtraOpCodeList[1]) {
			OutputList.push(`LDI("${temp[8]}", "01");\n`, `SUB("${temp[5]}", "${temp[8]}", "${temp[8]}");\n`);
		} else if (OpCode == ExtraOpCodeList[2]) {
			OutputList.push(`LTM("0","00");\n`, `LTM("1","01");\n`, `LTM("2","02");\n`, `LTM("3","03");\n`, `LTM("4","04");\n`, `LTM("5","05");\n`, `LTM("6","06");\n`, `LTM("7","07");\n`, `LTM("8","08");\n`, `LTM("9","09");\n`, `LTM("A","0A");\n`, `LTM("B","0B");\n`, `LTM("C","0C");\n`, `LTM("D","0D");\n`, `LTM("E","0E");\n`, `LTM("F","0F");\n`, `LFM("0!","0");\n`, `LFM("0","1");\n`, `LDI("3", "00");\n`, `ADD("1", "3", "3");\n`, `RTS("3","4");\n`, `RTS("4","5");\n`, `RTS("5","6");\n`, `LTS("6","7");\n`, `SUB("5","7","8");\n`, `LTS("5","9");\n`, `SUB("4","9","A");\n`, `LTS("4","B");\n`, `SUB("3","C","B");\n`, `LDI("D", "00");\n`, `ADD("6", "D", "D");\n`, `RTS("D","1");\n`, `LTM("2","10");\n`, `ADD("6","D","6");\n`, `LDI("D", "00");\n`, `ADD("6", "D", "D");\n`, `RTS("D","D");\n`, `RTS("D","D");\n`, `ADD("6","D","6");\n`, `LDI("D", "00");\n`, `ADD("8", "D", "D");\n`, `RTS("D","D");\n`, `RTS("D","D");\n`, `ADD("8","D","8");\n`, `LDI("D", "00");\n`, `ADD("A", "D", "D");\n`, `RTS("D","D");\n`, `ADD("A","D","A");\n`, `LDI("D", "00");\n`, `ADD("A", "D", "D");\n`, `RTS("D","D");\n`, `RTS("D","D");\n`, `ADD("A","D","A");\n`, `LDI("D", "00");\n`, `ADD("C", "D", "D");\n`, `RTS("D","D");\n`, `ADD("C","D","C");\n`, `LDI("D", "00");\n`, `ADD("C", "D", "D");\n`, `RTS("D","D");\n`, `RTS("D","D");\n`, `ADD("C","D","C");\n`, `ADG("6","0","6");\n`, `ADG("8","0","8");\n`, `ADG("A","0","A");\n`, `ADG("C","0","C");\n`, `ADD("6","8","3");\n`, `ADD("A","C","4");\n`, `ADD("3","4","2");\n`, `LFM("00","0");\n`, `LFM("01","1");\n`, `LFM("02","2");\n`, `LFM("03","3");\n`, `LFM("04","4");\n`, `LFM("05","5");\n`, `LFM("06","6");\n`, `LFM("07","7");\n`, `LFM("08","8");\n`, `LFM("09","9");\n`, `LFM("0A","A");\n`, `LFM("0B","B");\n`, `LFM("0C","C");\n`, `LFM("0D","D");\n`, `LFM("0E","E");\n`, `LFM("0F","F");\n`, `LFM("10","${temp[11]}");\n`)
		} else if (OpCode == ExtraOpCodeList[3]) {
			OutputList.push(`LDI("${temp[8]}", "00");\nADD("${temp[5]}", "${temp[8]}", "${temp[8]}");\n`);
		} else {
			throw new Error(`Haven't impliment ${OpCode}`)
		}
	}
	Output = OutputList.join("");
	ChangeOutput(Output);
	return OutputList;
}

function Compile() {
	Register = [];
	{
		for (let i = 0; i < 16; i++) {
			Register.push(0);
		}
	}
	Memory = []
	{
		for (let i = 0; i < 256; i++) {
			Memory.push(0);
		}
	}
	CallStack = [];
	Flag = 0b0;
	ProgramCounter = 0;
	ProgramList = [];
	ProgramList = GetJSFunc();
	RunningCode = true;
	while (RunningCode) {
		let Program = ProgramList[ProgramCounter];
		eval(Program = ProgramList[ProgramCounter]);
		ChangeOutput(`${Register.toString()}\n${Memory.toString()}`);
		console.log(`At Ln ${ProgramCounter} running ${Program}`);
	}
}

/**
 * Do nothing
 */
function NOP() {
	Flag = 0b0;
	ProgramCounter++;
}

/**
 * Add register A and B together and save it at C
 * @param {Number} A - 1 dig Hex Register  
 * @param {Number} B - 1 dig Hex Register  
 * @param {Number} C - 1 dig Hex Register  
 */
function ADD(A, B, C) {
	let temp = Register[A] + Register[B]
	Register[C] = temp & 0xFF;
	Flag = 0b0;
	if (temp > 255) {
		Flag += 0b1000;
	} else {
		Flag += 0b100;
	}
	if (temp == 0) {
		Flag += 0b10;
	} else {
		Flag += 0b1;
	}
	ProgramCounter++;
}

/**
 * Subtract register B from A together and save it at C
 * @param {Number} A - 1 dig Hex Register  
 * @param {Number} B - 1 dig Hex Register  
 * @param {Number} C - 1 dig Hex Register  
 */
function SUB(A, B, C) {
	let temp = Register[A] - (((~Register[B]) & 0xFF) + 1);
	Register[C] = temp & 0xFF;
	Flag = 0b0;
	if (temp > 255) {
		Flag += 0b1000;
	} else {
		Flag += 0b100;
	}
	if (temp == 0) {
		Flag += 0b10;
	} else {
		Flag += 0b1;
	}
	ProgramCounter++;
}

/**
 * Logic AND register A and B together and save it at C
 * @param {Number} A - 1 dig Hex Register  
 * @param {Number} B - 1 dig Hex Register  
 * @param {Number} C - 1 dig Hex Register  
 */
function ADG(A, B, C) {
	let temp = Register[A] & Register[B]
	Register[C] = temp & 0xFF;
	Flag = 0b0;
	if (temp == 0) {
		Flag += 0b10;
	} else {
		Flag += 0b1;
	}
	ProgramCounter++;
}

/**
 * Logic OR register A and B together and save it at C
 * @param {Number} A - 1 dig Hex Register  
 * @param {Number} B - 1 dig Hex Register  
 * @param {Number} C - 1 dig Hex Register  
 */
function ORG(A, B, C) {
	let temp = Register[A] | Register[B]
	Register[C] = temp & 0xFF;
	Flag = 0b0;
	if (temp == 0) {
		Flag += 0b10;
	} else {
		Flag += 0b1;
	}
	ProgramCounter++;
}

/**
 * Logic XOR register A and B together and save it at C
 * @param {Number} A - 1 dig Hex Register  
 * @param {Number} B - 1 dig Hex Register  
 * @param {Number} C - 1 dig Hex Register 
 */
function XRG(A, B, C) {
	let temp = Register[A] & Register[B]
	Register[C] = temp ^ 0xFF;
	Flag = 0b0;
	if (temp == 0) {
		Flag += 0b10;
	} else {
		Flag += 0b1;
	}
	ProgramCounter++;
}

/**
 * Load B into register A
 * @param {Number} A - 1 dig Hex Register 
 * @param {Number} B - 2 digs Hex Input
 */
function LDI(A, B) {
	Register[A] = parseInt(B, 16) & 0xFF;
	ProgramCounter++;
}

/**
 * Load content in Memery Address A to Register B
 * @param {Number} A - 2 dig Hex Memory
 * @param {Number} B - 1 dig Hex Register
 */
function LFM(A, B) {
	Register[B] = Memory[A] & 0xFF;
	ProgramCounter++;
}

/**
 * Save content in Register A to Memery address B
 * @param {Number} A - 1 dig Hex Register
 * @param {Number} B - 2 dig Hex Memory
 */
function LTM(A, B) {
	Memory[B] = Register[A] & 0xFF;
	ProgramCounter++;
}

/**
 * Right Shift register A once and save it to register B
 * @param {Number} A - 1 dig Hex Register
 * @param {Number} B - 1 dig Hex Register
 */
function RTS(A, B) {
	Register[B] = (Register[A] >>> 1) & 0xFF;
	ProgramCounter++;
}

/**
 * Left Shift register A once and save it to register B
 * @param {Number} A - 1 dig Hex Register
 * @param {Number} B - 1 dig Hex Register
 */
function LTS(A, B) {
	Register[B] = (Register[A] << 1) & 0xFF;
	ProgramCounter++;
}

/**
 * Jump to A
 * @param {Number} A - 4 dig Hex Program Address
 */
function JUP(A) {
	ProgramCounter = A & 0xFFFF;
}

/**
 * Jump to A and append A + 1 into call stack
 * @param {Number} A - 4 dig Hex Program Address
 */
function JAS(A) {
	CallStack.push(ProgramCounter++);
	if (CallStack.length >= 16) throw new Error("Call stack full");
	ProgramCounter = A & 0xFFFF;
}

/**
 * Jump to A if the the selected flags are true 
 * @param {Number} A 
 * @param {Number} B 
 */
function CLB(A, B) {
	let temp = parseInt(parseInt("0x" + B, 16).toString(2), 2);
	if ((Flag[0] & temp[0] | ~temp[0]) & (Flag[1] & temp[1] | ~temp[1]) & (Flag[2] & temp[2] | ~temp[2]) && (Flag[3] & temp[3] | ~temp[3])) {
		ProgramCounter = A & 0xFFFF;
	} else {
		ProgramCounter++;
	}
}

/**
 * Jump to the last item in call stack then pop it
 */
function RET() {
	ProgramCounter = CallStack[CallStack.length - 1] & 0xFFFF;
	CallStack.pop();
}

/**
 * Stop the program
 */
function HAT() {
	RunningCode = false;
}

function GetMachineCode() { }

function CopyBtn() { }

function ChangeOutput(text) {
	document.getElementById("Output").innerHTML = text;
}