import React from "react";
import { List } from "react-virtualized";

const rowRenderer = ({ index, key, style }) => (
  <div key={key} style={style}>
    Row {index}
  </div>
);

const VirtualizedInfiniteList = () => (
  <List
    width={300}
    height={400}
    rowCount={10000}
    rowHeight={35}
    rowRenderer={rowRenderer}
  />
);

export default VirtualizedInfiniteList;
