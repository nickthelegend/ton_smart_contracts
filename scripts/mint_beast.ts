import { toNano, beginCell, Address } from "@ton/core";
import { NetworkProvider } from "@ton/blueprint";
import { BeastCollection } from "../build/BeastCollection/BeastCollection_BeastCollection";

export async function run(provider: NetworkProvider) {

    const collection = provider.open(
        BeastCollection.fromAddress(
            Address.parse("kQA5o69_de140YQyOW6M8Ly3lUKUaY6GCZqNpFvgnGCfhkHm")
        )
    );

    const metadata = beginCell()
        .storeStringTail("Fire Beast")
        .endCell();

    await collection.send(
        provider.sender(),
        {
            value: toNano("0.2"),  // important!!
        },
        {
            $$type: "MintParams",
            to: provider.sender().address!!,
            attack: BigInt(10),
            defense: BigInt(10),
            speed: BigInt(10),
            metadata,
        }
    );

    console.log("🔥 Mint transaction sent!");
}
