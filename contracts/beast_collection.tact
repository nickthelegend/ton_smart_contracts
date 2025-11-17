
import "@stdlib/deploy";

message MintParams {
    to: Address;
    metadata: Cell;   // contains ipfs://... stored as a cell
}

struct BeastInfo {
    item: Address;
}

contract BeastCollection with Deployable{
    owner: Address;
    itemCode: Cell;
    nextIndex: Int = 0;
    beasts: map<Int, Address>;

    init(owner_: Address, itemCode_: Cell) {
        self.owner = owner_;
        self.itemCode = itemCode_;
    }

    receive() {
        // Empty message for deployment only
    }

    receive(msg: MintParams) {
        require(sender() == self.owner, "Only owner can mint");

        let idx = self.nextIndex;
        self.nextIndex += 1;

        // Build DATA cell for BeastItem.init(owner, metadata)
        let data = beginCell()
            .storeAddress(msg.to)
            .storeRef(msg.metadata)
            .endCell();

        let stateInit = StateInit {
            code: self.itemCode,
            data: data
        };

        let itemAddr = contractAddress(stateInit);

        // store index -> nft address
        self.beasts.set(idx, itemAddr);

        // deploy nft item
        deploy(DeployParameters {
            init: stateInit,
            value: ton("0.05")
        });
    }

    get fun total_minted(): Int {
        return self.nextIndex;
    }

    get fun get_beast(idx: Int): BeastInfo? {
        let addr = self.beasts.get(idx);
        if (addr == null) {
            return null;
        }
        return BeastInfo { item: addr!! };
    }

    get fun get_owner(): Address {
        return self.owner;
    }
}
