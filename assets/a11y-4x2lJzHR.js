const n=o=>t=>{var f;const{key:e}=t;typeof o=="function"&&[" ","Enter"].includes(e)&&(o(t),t.preventDefault()),typeof o=="object"&&((f=o[e])==null||f.call(o,t),t.preventDefault())};export{n as o};
