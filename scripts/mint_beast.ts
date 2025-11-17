import { toNano, beginCell, Address } from "@ton/core";
import { NetworkProvider } from "@ton/blueprint";
import { BeastCollection } from "../build/BeastCollection/BeastCollection_BeastCollection";

export async function run(provider: NetworkProvider) {

    const collection = provider.open(
        BeastCollection.fromAddress(
            Address.parse("kQAX4A5BuUJ2hInk1mb8qR_SiGw7u1qyTqOFkpn9-v7YzSjD")
        )
    );

    await collection.send(
  provider.sender(),
  { value: toNano("0.1") },
  {
    $$type: "MintParams",
    to: provider.sender().address!!,
    metadata: beginCell().storeStringTail("Fire Beast").endCell()
  }
);

    console.log("🔥 Mint transaction sent!");
}
