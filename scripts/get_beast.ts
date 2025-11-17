import { NetworkProvider } from "@ton/blueprint";
import { Address } from "@ton/core";
import { BeastCollection } from "../build/BeastCollection/BeastCollection_BeastCollection";

export async function run(provider: NetworkProvider) {
    const collection = provider.open(
        BeastCollection.fromAddress(Address.parse("EQAGp8NE_SMTkMsbpOvc9Txs_VysLE0iJPYIoZJjHDPdHu7Z"))
    );

    const info = await collection.getGetBeast(0n); 
    console.log("Beast #0 address:", info?.item.toString());
}
