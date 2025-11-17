import { toNano, Cell } from "@ton/core";
import { NetworkProvider } from "@ton/blueprint";
import { readFileSync } from "fs";

// import generated wrapper AFTER running `tact build`
import { BeastCollection } from "../build/BeastCollection/BeastCollection_BeastCollection";

export async function run(provider: NetworkProvider) {
    console.log("🚀 Deploying BeastCollection...");

    // Load BeastItem code BOC
    const itemCodeBoc = readFileSync("build\\BeastCollection\\BeastCollection_BeastCollection.code.boc");
    const itemCode = Cell.fromBoc(itemCodeBoc)[0];

    // Deploy using provider.sender() as owner_
    const collection = provider.open(
        await BeastCollection.fromInit(
            provider.sender().address!!,   // owner_
            itemCode                       // itemCode_
        )
    );

    // Send deployment message
    await collection.send(
        provider.sender(),
        {
            value: toNano('0.05'),
        },
        null,
    );

    // Wait until contract is fully deployed
    await provider.waitForDeploy(collection.address);

    console.log("✅ BeastCollection deployed at:", collection.address.toString());
}
