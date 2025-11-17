import { NetworkProvider } from "@ton/blueprint";
import { Address } from "@ton/core";
import { BeastCollection } from "../build/BeastCollection/BeastCollection_BeastCollection";

export async function run(provider: NetworkProvider) {
    const collection = provider.open(
        BeastCollection.fromAddress(Address.parse("PASTE_COLLECTION"))
    );

    const info = await collection.getGetBeast(0); 
    console.log("Beast #0 address:", info?.item.toString());
}
