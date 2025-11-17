import { toNano, Cell, beginCell } from "@ton/core";
import { NetworkProvider } from "@ton/blueprint";
import { readFileSync } from "fs";

import { BeastCollection } from "../build/BeastCollection/BeastCollection_BeastCollection";

export async function run(provider: NetworkProvider) {
    console.log("🚀 Deploying BeastCollection...");

    // Load BeastItem code
    const itemCodeBoc = readFileSync("build/BeastItem/BeastItem_BeastItem.code.boc");
    const itemCode = Cell.fromBoc(itemCodeBoc)[0];

    // Create contract instance
    const collection = provider.open(
        await BeastCollection.fromInit(
            provider.sender().address!!,
            itemCode
        )
    );

    // Deploy contract with empty message
    await collection.send(
        provider.sender(),
        { value: toNano("0.5") },
        null
    );

    await provider.waitForDeploy(collection.address);
    console.log("✅ BeastCollection deployed at:", collection.address.toString());
}
