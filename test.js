// decode_boc.js
import { Cell } from "@ton/core";
import fs from "fs";

const bocHex = "b5ee9c72010210010002cd0003b577b1fcf9dcfe0092a034736f2fa32fbd8eb75ba86b65979081f1e6fe45d99c4c3000025a8a2333b810470cdc1c1ebeb223690d918501f7bf12a4d192f53acb889e2a32c98af3c8d70000025a884ef2ac1691b2c0400034611b12680102030201e004050082720be71864474073f7dd6c65c15f03ffe60e9de74c31e400f44129fd9207ebac58598368b5b6a36ad12631bae105a5121deec0e82d19599b4d16f8c5abe6fd540601290422d8900b935ac1060d9f80e0181046998208d6a00f02b168002fc01c837284ed0913c9accdf9523fa510d87776b5649d470b2533fbf5fdb19b001ec7f3e773f8024a80d1cdbcbe8cbef63add6ea1ad965e4207c79bf917667130d00b935ac0061d77d000004b5143af5c04d23657f51906070101df0e01f8ff008e88f4a413f4bcf2c80bed53208e673001d072d721d200d200fa4021103450666f04f86102f862ed44d0d2000196fa40d4596c1297fa40d45902d101e203925f03e001d70d1ff2e082018210c4a1a014ba8e1dfa403082009058f8425003c70512f2f401c87f01ca005902ceccc9ed54e05f03f2c082e1ed43d9080143800ae00b9e2ac57af31cfa405fadafa2fdeb9ef06604e8f8b248bf92fdbb20cf74100d020378a0090a0139bb9a5ed44d0d2000196fa40d4596c1297fa40d45902d101e2db3c6c2180b0139b9c7eed44d0d2000196fa40d4596c1297fa40d45902d101e2db3c6c2180c00022100022000144669726520426561737400b95800f63f9f3b9fc01254068e6de5f465f7b1d6eb750d6cb2f2103e3cdfc8bb3389870005f803906e509da122793599bf2a47f4a21b0eeed6ac93a8e164a67f7ebfb633500b5fb1c00608235a00004b5144667704d23658087fffffffc0009e408b8c07688c00000001040000002700000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"; // hex string
const buf = Buffer.from(bocHex, "hex");
const cell = Cell.fromBoc(buf)[0];

// Print the whole cell (quick)
console.log("Cell:", cell);

// Try to find ASCII strings inside entire BOC (quick heuristic)
const s = buf.toString("utf8");
const asciiMatches = s.match(/[ -~]{3,}/g) || [];
console.log("ASCII fragments found:", asciiMatches.slice(0,20));

// If message body is a cell with opcode first (typical Tact messages)
// We try to parse first 32 bits from the top-level cell's first ref or data
try {
  const slice = cell.beginParse();
  // This attempts to get first 32-bit op code if present in the slice
  const op = slice.loadUint(32);
  console.log("First 32 bits as hex (possible opcode): 0x" + op.toString(16));
} catch (e) {
  console.log("Couldn't read first 32 bits as opcode (message layout may be different)", e.message);
}
