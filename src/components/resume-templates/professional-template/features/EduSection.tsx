import React, { useRef, useEffect } from "react";
import styled from "styled-components";

import { Flex } from "../../../common/styles";
import { Section } from "../core/Section";

const Degree = styled.div`
  font-weight: bolder;
  font-size: 0.8rem;
`;

const Specialization = styled.div`
  font-weight: 400;
  font-size: 0.7rem;
`;

export function EduSection({ items }: any) {

  if(!items)
    return null;

  return items.map((data: any, index: any) => (
    <ul key={index} style={{paddingLeft: "16px", marginBottom: "0px", fontSize: "0.8rem"}}>
      <li>
      <Flex jc="space-between">
        <Degree>{data.degree}</Degree>
      </Flex>

      {/* <Specialization>{data.specialization}</Specialization> */}
      {/* <Flex jc="space-between"> */}
        <div>{data.institution}</div>
        <em>{data.grade}</em>
        <em>{data.years}</em>
      {/* </Flex> */}
      </li>
    </ul>
  ));
}
