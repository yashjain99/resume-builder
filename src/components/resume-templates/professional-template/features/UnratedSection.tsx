import React from "react";
import styled from "styled-components";
import { Flex } from "../../../common/styles";

const Badge = styled.span`
  padding: 4px;
  font-size: 98%;
  font-weight: 500;
  border: 1px solid ${(props: any) => props.theme.secondaryColor};
  border-radius: 4px;
`;

export function UnratedSection({ items }: any) {
  if(!items)
    return null;
    
  return (
    <Flex cGap="10px" rGap="10px" style={{ flexWrap: "wrap" }}>
      <ul style={{paddingLeft: "16px", marginBottom: "0px", fontSize: "0.8rem"}}>
      {items.map((value: any, index: any) => (
        <li key={index}>{value}</li>
      ))}
      </ul>
    </Flex>
  );
}
