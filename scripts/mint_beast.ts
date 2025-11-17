import { toNano, beginCell, Address } from "@ton/core";
import { NetworkProvider } from "@ton/blueprint";
import { BeastCollection } from "../build/BeastCollection/BeastCollection_BeastCollection";

export async function run(provider: NetworkProvider) {
    const collection = provider.open(
        BeastCollection.fromAddress(
            Address.parse("kQA5o69_de140YQyOW6M8Ly3lUKUaY6GCZqNpFvgnGCfhkHm   ")
        )
    );

    const metadata = beginCell().storeStringTail("Fire Beast").endCell();

    await collection.send(
        provider.sender(),
        {
            value: toNano("0.05"), // deploy BeastItem cost
        },
        {
            $$type: "MintParams",
            to: provider.sender().address!!,
            attack: 10n,
            defense: 8n,
            speed: 14n,
            metadata
        }
    );

    console.log("🔥 Minted a beast!");
}
