import React from "react";
import Item from './item';

function List({items, deleteItem, editItem}) {
    return (
        <ul>
            {items.map((item) => (
                <Item
                    key={item.id}
                    item={item}
                    deleteItem={deleteItem}
                    editItem={editItem}
                >
                </Item>
            ))}
        </ul>
    );
}

export default List;