// BeastItem.tact

message Transfer {
    newOwner: Address;
}

contract BeastItem {
    owner: Address;
    metadata: Cell;

    init(owner_: Address, metadata_: Cell) {
        self.owner = owner_;
        self.metadata = metadata_;
    }

    receive(msg: Transfer) {
        require(sender() == self.owner, "Only owner can transfer");
        self.owner = msg.newOwner;
    }

    get fun get_owner(): Address {
        return self.owner;
    }

    get fun get_metadata(): Cell {
        return self.metadata;
    }
}
