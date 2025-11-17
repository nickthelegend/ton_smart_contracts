import { toNano, beginCell, Address } from "@ton/core";
import { NetworkProvider } from "@ton/blueprint";
import { BeastCollection } from "../build/BeastCollection/BeastCollection_BeastCollection";

export async function run(provider: NetworkProvider) {

    const collection = provider.open(
        BeastCollection.fromAddress(
            Address.parse("EQBwPPzw_9R08z5CtGXb3dgA768VYvE07iUkGNQqW3n3nExd")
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
