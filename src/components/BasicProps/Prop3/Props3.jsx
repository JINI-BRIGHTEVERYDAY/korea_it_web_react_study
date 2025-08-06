import React from 'react'

/*

자식 요소 전달법
1. props 속성을 사용
2. props에 내장되어 있는 children 속성을 이용
3. 

*/ 

function Props3({ ch1, children }) {
//   const1 ch1 = <div>자식요소1</div>;
    console.log(ch1);
    return <div>{children}</div>;
}

export default Props3;