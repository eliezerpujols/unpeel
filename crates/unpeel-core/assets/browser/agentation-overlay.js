(()=>{var O1=Object.create;var ip=Object.defineProperty;var z1=Object.getOwnPropertyDescriptor;var F1=Object.getOwnPropertyNames;var W1=Object.getPrototypeOf,j1=Object.prototype.hasOwnProperty;var H1=(e,t)=>()=>(e&&(t=e(e=0)),t);var zo=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var U1=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of F1(t))!j1.call(e,r)&&r!==n&&ip(e,r,{get:()=>t[r],enumerable:!(o=z1(t,r))||o.enumerable});return e};var Ee=(e,t,n)=>(n=e!=null?O1(W1(e)):{},U1(t||!e||!e.__esModule?ip(n,"default",{value:e,enumerable:!0}):n,e));var bn,Ct=H1(()=>{bn={amp:`<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 2 2 22h4.4l1.82-4.2h7.56L17.6 22H22L12 2Zm-2.05 11.9L12 9.08l2.05 4.82H9.95Z"/></svg>
`,"claude-code":`<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z" fill-rule="nonzero"/></svg>
`,claude:`<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z" fill-rule="nonzero"/></svg>
`,cline:`<svg width="14" height="14" viewBox="0 0 466.73 487.04" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M463.6,275.08l-29.26-58.75v-33.83c0-56.08-45.01-101.5-100.53-101.5h-50.01c3.62-7.43,5.61-15.79,5.61-24.61,0-31.17-25.08-56.39-56.07-56.39s-56.07,25.22-56.07,56.39c0,8.82,1.99,17.17,5.61,24.61h-50.01c-55.51,0-100.52,45.42-100.52,101.5v33.83l-29.87,58.59c-3.01,5.9-3.01,12.92,0,18.81l29.87,57.93v33.83c0,56.08,45.01,101.5,100.52,101.5h200.95c55.51,0,100.53-45.42,100.53-101.5v-33.83l29.21-58.13c2.9-5.79,2.9-12.61.05-18.46ZM202.75,322.96c0,25.48-20.54,46.14-45.88,46.14s-45.88-20.66-45.88-46.14v-82.02c0-25.48,20.54-46.14,45.88-46.14s45.88,20.66,45.88,46.14v82.02ZM350.58,322.96c0,25.48-20.54,46.14-45.88,46.14s-45.88-20.66-45.88-46.14v-82.02c0-25.48,20.54-46.14,45.88-46.14s45.88,20.66,45.88,46.14v82.02Z"/></svg>
`,codex:`<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" fill-rule="evenodd" xmlns="http://www.w3.org/2000/svg"><path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z"/></svg>
`,"cursor-agent":`<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" fill-rule="evenodd" xmlns="http://www.w3.org/2000/svg"><path d="M22.106 5.68L12.5.135a.998.998 0 00-.998 0L1.893 5.68a.84.84 0 00-.419.726v11.186c0 .3.16.577.42.727l9.607 5.547a.999.999 0 00.998 0l9.608-5.547a.84.84 0 00.42-.727V6.407a.84.84 0 00-.42-.726zm-.603 1.176L12.228 22.92c-.063.108-.228.064-.228-.061V12.34a.59.59 0 00-.295-.51l-9.11-5.26c-.107-.062-.063-.228.062-.228h18.55c.264 0 .428.286.296.514z"/></svg>
`,cursor:`<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" fill-rule="evenodd" xmlns="http://www.w3.org/2000/svg"><path d="M22.106 5.68L12.5.135a.998.998 0 00-.998 0L1.893 5.68a.84.84 0 00-.419.726v11.186c0 .3.16.577.42.727l9.607 5.547a.999.999 0 00.998 0l9.608-5.547a.84.84 0 00.42-.727V6.407a.84.84 0 00-.42-.726zm-.603 1.176L12.228 22.92c-.063.108-.228.064-.228-.061V12.34a.59.59 0 00-.295-.51l-9.11-5.26c-.107-.062-.063-.228.062-.228h18.55c.264 0 .428.286.296.514z"/></svg>
`,fx:`<svg width="14" height="14" viewBox="166.241 0 155.861 156" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M237.89 0C243.18 0 249.38 1.42 253.03 3.07L255.09 4.01L250.08 18.63L247.68 17.75C244.9 16.72 241.94 15.8 238.49 15.8C234.98 15.8 232.79 16.56 231.08 18.32C229.23 20.23 227.63 23.64 226.23 29.76L226.23 29.76L226.23 29.76L225.14 34.85H241.67L260.43 34.95L260.69 34.95L260.84 35.17L278.85 61.63L296.74 34.95H320.87L291.68 76.74L322.1 119.75H299.33L299.18 119.55L241.14 40.48L239.35 49.4H222.07L205.69 127.21C203.93 135.71 201.19 142.84 196.78 147.87C192.27 153.01 186.2 155.75 178.34 155.75C174.18 155.75 170.75 155.11 167.91 154.11L166.24 153.52V137.18L166.9 137.4L169.53 138.28C172.18 139.16 174.41 139.8 177.14 139.8C178.53 139.8 179.7 139.53 180.73 138.98C181.76 138.43 182.68 137.6 183.52 136.44C185.3 133.99 186.72 130.13 187.9 124.67L203.76 49.4H189.87L191.76 39.44L192.04 39.35L206.82 34.47L208.15 28.64C210.52 18.21 213.77 10.94 218.71 6.32C223.74 1.61 230.13 0 237.89 0ZM273.99 99.08L260.07 120.25H234.54L261 82.02L273.99 99.08Z"/></svg>
`,gemini:`<svg width="14" height="14" fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path d="M16 8.016A8.522 8.522 0 008.016 16h-.032A8.521 8.521 0 000 8.016v-.032A8.521 8.521 0 007.984 0h.032A8.522 8.522 0 0016 7.984v.032z" fill="currentColor"/></svg>
`,grok:`<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" fill-rule="evenodd" xmlns="http://www.w3.org/2000/svg"><path d="M9.27 15.29l7.978-5.897c.391-.29.95-.177 1.137.272.98 2.369.542 5.215-1.41 7.169-1.951 1.954-4.667 2.382-7.149 1.406l-2.711 1.257c3.889 2.661 8.611 2.003 11.562-.953 2.341-2.344 3.066-5.539 2.388-8.42l.006.007c-.983-4.232.242-5.924 2.75-9.383.06-.082.12-.164.179-.248l-3.301 3.305v-.01L9.267 15.292M7.623 16.723c-2.792-2.67-2.31-6.801.071-9.184 1.761-1.763 4.647-2.483 7.166-1.425l2.705-1.25a7.808 7.808 0 00-1.829-1A8.975 8.975 0 005.984 5.83c-2.533 2.536-3.33 6.436-1.962 9.764 1.022 2.487-.653 4.246-2.34 6.022-.599.63-1.199 1.259-1.682 1.925l7.62-6.815"/></svg>
`,kimi:`<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" fill-rule="evenodd" xmlns="http://www.w3.org/2000/svg"><path d="M21.846 0a1.923 1.923 0 110 3.846H20.15a.226.226 0 01-.227-.226V1.923C19.923.861 20.784 0 21.846 0z"/><path d="M11.065 11.199l7.257-7.2c.137-.136.06-.41-.116-.41H14.3a.164.164 0 00-.117.051l-7.82 7.756c-.122.12-.302.013-.302-.179V3.82c0-.127-.083-.23-.185-.23H3.186c-.103 0-.186.103-.186.23V19.77c0 .128.083.23.186.23h2.69c.103 0 .186-.102.186-.23v-3.25c0-.069.025-.135.069-.178l2.424-2.406a.158.158 0 01.205-.023l6.484 4.772a7.677 7.677 0 003.453 1.283c.108.012.2-.095.2-.23v-3.06c0-.117-.07-.212-.164-.227a5.028 5.028 0 01-2.027-.807l-5.613-4.064c-.117-.078-.132-.279-.028-.381z"/></svg>
`,kiro:`<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" fill-rule="evenodd" xmlns="http://www.w3.org/2000/svg"><path d="M4.594 6.677C6.67-2.226 18.746-2.211 21.16 6.632c.353 1.297 1.725 7.582-1.673 13.747-1.545 2.797-5.841 5.49-6.99 1.883C8.6 25.477 3.315 24.1 5.789 18.609l-.318.143c-3.57 1.305-3.863-1.208-3.173-2.513.45-.84.727-1.335.937-1.897.353-.975.458-1.568.593-2.498.27-1.837.277-3.607.765-5.167zm8.37.01a.92.92 0 00-.81.428c-.217.323-.33.825-.33 1.462 0 .705.15 1.89 1.14 1.89h.008c.757 0 1.214-.705 1.214-1.89 0-.622-.127-1.125-.367-1.455a1.014 1.014 0 00-.855-.435zm4.08 0a.92.92 0 00-.81.428c-.217.323-.33.825-.33 1.462 0 .705.15 1.89 1.14 1.89h.008c.757 0 1.215-.705 1.215-1.89 0-.622-.128-1.125-.368-1.455a1.014 1.014 0 00-.855-.435z"/></svg>
`,"muse-code":`<svg width="14" height="14" viewBox="0 0 800 800" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M197 313C131 313 63 277 63 225C63 177 120 145 182 145C248 145 316 181 316 234C316 284 256 313 197 313Z"/><path d="M95 567C55 567 29 540 29 499C29 429 105 349 175 349C216 349 240 376 240 416C240 488 164 567 95 567Z"/><path d="M365 660C365 712 338 769 290 769C234 769 194 691 194 626C194 573 221 518 269 518C327 518 365 599 365 660Z"/><path d="M553 742C482 742 398 680 398 614C398 571 434 550 476 550C548 550 633 613 633 677C633 719 596 742 553 742Z"/><path d="M785 439C785 505 695 555 627 555C575 555 542 525 542 486C542 422 630 371 700 371C751 371 785 398 785 439Z"/><path d="M596 356C550 356 525 310 525 261C525 195 570 109 632 109C678 109 702 157 702 205C702 269 659 356 596 356Z"/><path d="M502 172C502 213 480 243 439 243C370 243 303 157 303 87C303 47 325 15 367 15C436 15 502 101 502 172Z"/></svg>
`,muse:`<svg width="14" height="14" viewBox="0 0 800 800" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M197 313C131 313 63 277 63 225C63 177 120 145 182 145C248 145 316 181 316 234C316 284 256 313 197 313Z"/><path d="M95 567C55 567 29 540 29 499C29 429 105 349 175 349C216 349 240 376 240 416C240 488 164 567 95 567Z"/><path d="M365 660C365 712 338 769 290 769C234 769 194 691 194 626C194 573 221 518 269 518C327 518 365 599 365 660Z"/><path d="M553 742C482 742 398 680 398 614C398 571 434 550 476 550C548 550 633 613 633 677C633 719 596 742 553 742Z"/><path d="M785 439C785 505 695 555 627 555C575 555 542 525 542 486C542 422 630 371 700 371C751 371 785 398 785 439Z"/><path d="M596 356C550 356 525 310 525 261C525 195 570 109 632 109C678 109 702 157 702 205C702 269 659 356 596 356Z"/><path d="M502 172C502 213 480 243 439 243C370 243 303 157 303 87C303 47 325 15 367 15C436 15 502 101 502 172Z"/></svg>
`,omp:`<svg width="14" height="14" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90"><path fill="currentColor" d="M10 8h100v12H10zM25 20h12v62H25zM75 20h12v45H75zM71 55h20v16H71zM16 14a2 2 0 1 0 4 0 2 2 0 1 0-4 0zM100 14a2 2 0 1 0 4 0 2 2 0 1 0-4 0z"/></svg>
`,opencode:`<svg width="14" height="14" viewBox="0 0 240 300" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M0 0H240V300H0V0ZM60 60H180V240H60V60Z" fill="#F1ECEC"/><path d="M60 120H180V240H60V120Z" fill="#4B4646"/></svg>
`,pi:`<svg width="14" height="14" viewBox="0 0 800 800" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M165.29 165.29H517.36V400H400V517.36H282.65V634.72H165.29ZM282.65 282.65V400H400V282.65Z"/><path d="M517.36 400H634.72V634.72H517.36Z"/></svg>
`}});var gp=zo(je=>{"use strict";Ct();var vs=Symbol.for("react.element"),Q1=Symbol.for("react.portal"),V1=Symbol.for("react.fragment"),X1=Symbol.for("react.strict_mode"),G1=Symbol.for("react.profiler"),q1=Symbol.for("react.provider"),K1=Symbol.for("react.context"),J1=Symbol.for("react.forward_ref"),Z1=Symbol.for("react.suspense"),ey=Symbol.for("react.memo"),ty=Symbol.for("react.lazy"),sp=Symbol.iterator;function ny(e){return e===null||typeof e!="object"?null:(e=sp&&e[sp]||e["@@iterator"],typeof e=="function"?e:null)}var cp={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},dp=Object.assign,up={};function vi(e,t,n){this.props=e,this.context=t,this.refs=up,this.updater=n||cp}vi.prototype.isReactComponent={};vi.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};vi.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function _p(){}_p.prototype=vi.prototype;function gd(e,t,n){this.props=e,this.context=t,this.refs=up,this.updater=n||cp}var yd=gd.prototype=new _p;yd.constructor=gd;dp(yd,vi.prototype);yd.isPureReactComponent=!0;var lp=Array.isArray,fp=Object.prototype.hasOwnProperty,xd={current:null},pp={key:!0,ref:!0,__self:!0,__source:!0};function hp(e,t,n){var o,r={},i=null,s=null;if(t!=null)for(o in t.ref!==void 0&&(s=t.ref),t.key!==void 0&&(i=""+t.key),t)fp.call(t,o)&&!pp.hasOwnProperty(o)&&(r[o]=t[o]);var l=arguments.length-2;if(l===1)r.children=n;else if(1<l){for(var a=Array(l),u=0;u<l;u++)a[u]=arguments[u+2];r.children=a}if(e&&e.defaultProps)for(o in l=e.defaultProps,l)r[o]===void 0&&(r[o]=l[o]);return{$$typeof:vs,type:e,key:i,ref:s,props:r,_owner:xd.current}}function oy(e,t){return{$$typeof:vs,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function vd(e){return typeof e=="object"&&e!==null&&e.$$typeof===vs}function ry(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var ap=/\/+/g;function md(e,t){return typeof e=="object"&&e!==null&&e.key!=null?ry(""+e.key):t.toString(36)}function Xl(e,t,n,o,r){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var s=!1;if(e===null)s=!0;else switch(i){case"string":case"number":s=!0;break;case"object":switch(e.$$typeof){case vs:case Q1:s=!0}}if(s)return s=e,r=r(s),e=o===""?"."+md(s,0):o,lp(r)?(n="",e!=null&&(n=e.replace(ap,"$&/")+"/"),Xl(r,t,n,"",function(u){return u})):r!=null&&(vd(r)&&(r=oy(r,n+(!r.key||s&&s.key===r.key?"":(""+r.key).replace(ap,"$&/")+"/")+e)),t.push(r)),1;if(s=0,o=o===""?".":o+":",lp(e))for(var l=0;l<e.length;l++){i=e[l];var a=o+md(i,l);s+=Xl(i,t,n,a,r)}else if(a=ny(e),typeof a=="function")for(e=a.call(e),l=0;!(i=e.next()).done;)i=i.value,a=o+md(i,l++),s+=Xl(i,t,n,a,r);else if(i==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return s}function Vl(e,t,n){if(e==null)return e;var o=[],r=0;return Xl(e,o,"","",function(i){return t.call(n,i,r++)}),o}function iy(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var pn={current:null},Gl={transition:null},sy={ReactCurrentDispatcher:pn,ReactCurrentBatchConfig:Gl,ReactCurrentOwner:xd};function mp(){throw Error("act(...) is not supported in production builds of React.")}je.Children={map:Vl,forEach:function(e,t,n){Vl(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Vl(e,function(){t++}),t},toArray:function(e){return Vl(e,function(t){return t})||[]},only:function(e){if(!vd(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};je.Component=vi;je.Fragment=V1;je.Profiler=G1;je.PureComponent=gd;je.StrictMode=X1;je.Suspense=Z1;je.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=sy;je.act=mp;je.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var o=dp({},e.props),r=e.key,i=e.ref,s=e._owner;if(t!=null){if(t.ref!==void 0&&(i=t.ref,s=xd.current),t.key!==void 0&&(r=""+t.key),e.type&&e.type.defaultProps)var l=e.type.defaultProps;for(a in t)fp.call(t,a)&&!pp.hasOwnProperty(a)&&(o[a]=t[a]===void 0&&l!==void 0?l[a]:t[a])}var a=arguments.length-2;if(a===1)o.children=n;else if(1<a){l=Array(a);for(var u=0;u<a;u++)l[u]=arguments[u+2];o.children=l}return{$$typeof:vs,type:e.type,key:r,ref:i,props:o,_owner:s}};je.createContext=function(e){return e={$$typeof:K1,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:q1,_context:e},e.Consumer=e};je.createElement=hp;je.createFactory=function(e){var t=hp.bind(null,e);return t.type=e,t};je.createRef=function(){return{current:null}};je.forwardRef=function(e){return{$$typeof:J1,render:e}};je.isValidElement=vd;je.lazy=function(e){return{$$typeof:ty,_payload:{_status:-1,_result:e},_init:iy}};je.memo=function(e,t){return{$$typeof:ey,type:e,compare:t===void 0?null:t}};je.startTransition=function(e){var t=Gl.transition;Gl.transition={};try{e()}finally{Gl.transition=t}};je.unstable_act=mp;je.useCallback=function(e,t){return pn.current.useCallback(e,t)};je.useContext=function(e){return pn.current.useContext(e)};je.useDebugValue=function(){};je.useDeferredValue=function(e){return pn.current.useDeferredValue(e)};je.useEffect=function(e,t){return pn.current.useEffect(e,t)};je.useId=function(){return pn.current.useId()};je.useImperativeHandle=function(e,t,n){return pn.current.useImperativeHandle(e,t,n)};je.useInsertionEffect=function(e,t){return pn.current.useInsertionEffect(e,t)};je.useLayoutEffect=function(e,t){return pn.current.useLayoutEffect(e,t)};je.useMemo=function(e,t){return pn.current.useMemo(e,t)};je.useReducer=function(e,t,n){return pn.current.useReducer(e,t,n)};je.useRef=function(e){return pn.current.useRef(e)};je.useState=function(e){return pn.current.useState(e)};je.useSyncExternalStore=function(e,t,n){return pn.current.useSyncExternalStore(e,t,n)};je.useTransition=function(){return pn.current.useTransition()};je.version="18.3.1"});var Mt=zo((Nb,yp)=>{"use strict";Ct();yp.exports=gp()});var Lp=zo(vt=>{"use strict";Ct();function Cd(e,t){var n=e.length;e.push(t);e:for(;0<n;){var o=n-1>>>1,r=e[o];if(0<ql(r,t))e[o]=t,e[n]=r,n=o;else break e}}function io(e){return e.length===0?null:e[0]}function Jl(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var o=0,r=e.length,i=r>>>1;o<i;){var s=2*(o+1)-1,l=e[s],a=s+1,u=e[a];if(0>ql(l,n))a<r&&0>ql(u,l)?(e[o]=u,e[a]=n,o=a):(e[o]=l,e[s]=n,o=s);else if(a<r&&0>ql(u,n))e[o]=u,e[a]=n,o=a;else break e}}return t}function ql(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}typeof performance=="object"&&typeof performance.now=="function"?(xp=performance,vt.unstable_now=function(){return xp.now()}):(wd=Date,vp=wd.now(),vt.unstable_now=function(){return wd.now()-vp});var xp,wd,vp,bo=[],nr=[],ly=1,Un=null,ln=3,Zl=!1,Hr=!1,bs=!1,kp=typeof setTimeout=="function"?setTimeout:null,Cp=typeof clearTimeout=="function"?clearTimeout:null,wp=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function Sd(e){for(var t=io(nr);t!==null;){if(t.callback===null)Jl(nr);else if(t.startTime<=e)Jl(nr),t.sortIndex=t.expirationTime,Cd(bo,t);else break;t=io(nr)}}function Ed(e){if(bs=!1,Sd(e),!Hr)if(io(bo)!==null)Hr=!0,Ld(Md);else{var t=io(nr);t!==null&&Nd(Ed,t.startTime-e)}}function Md(e,t){Hr=!1,bs&&(bs=!1,Cp(ks),ks=-1),Zl=!0;var n=ln;try{for(Sd(t),Un=io(bo);Un!==null&&(!(Un.expirationTime>t)||e&&!Mp());){var o=Un.callback;if(typeof o=="function"){Un.callback=null,ln=Un.priorityLevel;var r=o(Un.expirationTime<=t);t=vt.unstable_now(),typeof r=="function"?Un.callback=r:Un===io(bo)&&Jl(bo),Sd(t)}else Jl(bo);Un=io(bo)}if(Un!==null)var i=!0;else{var s=io(nr);s!==null&&Nd(Ed,s.startTime-t),i=!1}return i}finally{Un=null,ln=n,Zl=!1}}var ea=!1,Kl=null,ks=-1,Sp=5,Ep=-1;function Mp(){return!(vt.unstable_now()-Ep<Sp)}function bd(){if(Kl!==null){var e=vt.unstable_now();Ep=e;var t=!0;try{t=Kl(!0,e)}finally{t?ws():(ea=!1,Kl=null)}}else ea=!1}var ws;typeof wp=="function"?ws=function(){wp(bd)}:typeof MessageChannel<"u"?(kd=new MessageChannel,bp=kd.port2,kd.port1.onmessage=bd,ws=function(){bp.postMessage(null)}):ws=function(){kp(bd,0)};var kd,bp;function Ld(e){Kl=e,ea||(ea=!0,ws())}function Nd(e,t){ks=kp(function(){e(vt.unstable_now())},t)}vt.unstable_IdlePriority=5;vt.unstable_ImmediatePriority=1;vt.unstable_LowPriority=4;vt.unstable_NormalPriority=3;vt.unstable_Profiling=null;vt.unstable_UserBlockingPriority=2;vt.unstable_cancelCallback=function(e){e.callback=null};vt.unstable_continueExecution=function(){Hr||Zl||(Hr=!0,Ld(Md))};vt.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Sp=0<e?Math.floor(1e3/e):5};vt.unstable_getCurrentPriorityLevel=function(){return ln};vt.unstable_getFirstCallbackNode=function(){return io(bo)};vt.unstable_next=function(e){switch(ln){case 1:case 2:case 3:var t=3;break;default:t=ln}var n=ln;ln=t;try{return e()}finally{ln=n}};vt.unstable_pauseExecution=function(){};vt.unstable_requestPaint=function(){};vt.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=ln;ln=e;try{return t()}finally{ln=n}};vt.unstable_scheduleCallback=function(e,t,n){var o=vt.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?o+n:o):n=o,e){case 1:var r=-1;break;case 2:r=250;break;case 5:r=1073741823;break;case 4:r=1e4;break;default:r=5e3}return r=n+r,e={id:ly++,callback:t,priorityLevel:e,startTime:n,expirationTime:r,sortIndex:-1},n>o?(e.sortIndex=n,Cd(nr,e),io(bo)===null&&e===io(nr)&&(bs?(Cp(ks),ks=-1):bs=!0,Nd(Ed,n-o))):(e.sortIndex=r,Cd(bo,e),Hr||Zl||(Hr=!0,Ld(Md))),e};vt.unstable_shouldYield=Mp;vt.unstable_wrapCallback=function(e){var t=ln;return function(){var n=ln;ln=t;try{return e.apply(this,arguments)}finally{ln=n}}}});var Ip=zo((Tb,Np)=>{"use strict";Ct();Np.exports=Lp()});var P0=zo(Dn=>{"use strict";Ct();var ay=Mt(),Tn=Ip();function G(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Ah=new Set,Ys={};function ni(e,t){Wi(e,t),Wi(e+"Capture",t)}function Wi(e,t){for(Ys[e]=t,e=0;e<t.length;e++)Ah.add(t[e])}var Yo=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Jd=Object.prototype.hasOwnProperty,cy=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Rp={},$p={};function dy(e){return Jd.call($p,e)?!0:Jd.call(Rp,e)?!1:cy.test(e)?$p[e]=!0:(Rp[e]=!0,!1)}function uy(e,t,n,o){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return o?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function _y(e,t,n,o){if(t===null||typeof t>"u"||uy(e,t,n,o))return!0;if(o)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function gn(e,t,n,o,r,i,s){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=o,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=i,this.removeEmptyString=s}var Zt={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Zt[e]=new gn(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];Zt[t]=new gn(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){Zt[e]=new gn(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Zt[e]=new gn(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Zt[e]=new gn(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){Zt[e]=new gn(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){Zt[e]=new gn(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){Zt[e]=new gn(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){Zt[e]=new gn(e,5,!1,e.toLowerCase(),null,!1,!1)});var Uu=/[\-:]([a-z])/g;function Yu(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Uu,Yu);Zt[t]=new gn(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Uu,Yu);Zt[t]=new gn(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Uu,Yu);Zt[t]=new gn(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){Zt[e]=new gn(e,1,!1,e.toLowerCase(),null,!1,!1)});Zt.xlinkHref=new gn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){Zt[e]=new gn(e,1,!1,e.toLowerCase(),null,!0,!0)});function Qu(e,t,n,o){var r=Zt.hasOwnProperty(t)?Zt[t]:null;(r!==null?r.type!==0:o||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(_y(t,n,r,o)&&(n=null),o||r===null?dy(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):r.mustUseProperty?e[r.propertyName]=n===null?r.type===3?!1:"":n:(t=r.attributeName,o=r.attributeNamespace,n===null?e.removeAttribute(t):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,o?e.setAttributeNS(o,t,n):e.setAttribute(t,n))))}var Go=ay.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ta=Symbol.for("react.element"),ki=Symbol.for("react.portal"),Ci=Symbol.for("react.fragment"),Vu=Symbol.for("react.strict_mode"),Zd=Symbol.for("react.profiler"),Oh=Symbol.for("react.provider"),zh=Symbol.for("react.context"),Xu=Symbol.for("react.forward_ref"),eu=Symbol.for("react.suspense"),tu=Symbol.for("react.suspense_list"),Gu=Symbol.for("react.memo"),rr=Symbol.for("react.lazy");Symbol.for("react.scope");Symbol.for("react.debug_trace_mode");var Fh=Symbol.for("react.offscreen");Symbol.for("react.legacy_hidden");Symbol.for("react.cache");Symbol.for("react.tracing_marker");var Tp=Symbol.iterator;function Cs(e){return e===null||typeof e!="object"?null:(e=Tp&&e[Tp]||e["@@iterator"],typeof e=="function"?e:null)}var Rt=Object.assign,Id;function $s(e){if(Id===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Id=t&&t[1]||""}return`
`+Id+e}var Rd=!1;function $d(e,t){if(!e||Rd)return"";Rd=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(u){var o=u}Reflect.construct(e,[],t)}else{try{t.call()}catch(u){o=u}e.call(t.prototype)}else{try{throw Error()}catch(u){o=u}e()}}catch(u){if(u&&o&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),i=o.stack.split(`
`),s=r.length-1,l=i.length-1;1<=s&&0<=l&&r[s]!==i[l];)l--;for(;1<=s&&0<=l;s--,l--)if(r[s]!==i[l]){if(s!==1||l!==1)do if(s--,l--,0>l||r[s]!==i[l]){var a=`
`+r[s].replace(" at new "," at ");return e.displayName&&a.includes("<anonymous>")&&(a=a.replace("<anonymous>",e.displayName)),a}while(1<=s&&0<=l);break}}}finally{Rd=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?$s(e):""}function fy(e){switch(e.tag){case 5:return $s(e.type);case 16:return $s("Lazy");case 13:return $s("Suspense");case 19:return $s("SuspenseList");case 0:case 2:case 15:return e=$d(e.type,!1),e;case 11:return e=$d(e.type.render,!1),e;case 1:return e=$d(e.type,!0),e;default:return""}}function nu(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Ci:return"Fragment";case ki:return"Portal";case Zd:return"Profiler";case Vu:return"StrictMode";case eu:return"Suspense";case tu:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case zh:return(e.displayName||"Context")+".Consumer";case Oh:return(e._context.displayName||"Context")+".Provider";case Xu:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Gu:return t=e.displayName||null,t!==null?t:nu(e.type)||"Memo";case rr:t=e._payload,e=e._init;try{return nu(e(t))}catch{}}return null}function py(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return nu(t);case 8:return t===Vu?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function yr(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Wh(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function hy(e){var t=Wh(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),o=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return r.call(this)},set:function(s){o=""+s,i.call(this,s)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return o},setValue:function(s){o=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function na(e){e._valueTracker||(e._valueTracker=hy(e))}function jh(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),o="";return e&&(o=Wh(e)?e.checked?"true":"false":e.value),e=o,e!==n?(t.setValue(e),!0):!1}function Ia(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function ou(e,t){var n=t.checked;return Rt({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Pp(e,t){var n=t.defaultValue==null?"":t.defaultValue,o=t.checked!=null?t.checked:t.defaultChecked;n=yr(t.value!=null?t.value:n),e._wrapperState={initialChecked:o,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Hh(e,t){t=t.checked,t!=null&&Qu(e,"checked",t,!1)}function ru(e,t){Hh(e,t);var n=yr(t.value),o=t.type;if(n!=null)o==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(o==="submit"||o==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?iu(e,t.type,n):t.hasOwnProperty("defaultValue")&&iu(e,t.type,yr(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Dp(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var o=t.type;if(!(o!=="submit"&&o!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function iu(e,t,n){(t!=="number"||Ia(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Ts=Array.isArray;function Di(e,t,n,o){if(e=e.options,t){t={};for(var r=0;r<n.length;r++)t["$"+n[r]]=!0;for(n=0;n<e.length;n++)r=t.hasOwnProperty("$"+e[n].value),e[n].selected!==r&&(e[n].selected=r),r&&o&&(e[n].defaultSelected=!0)}else{for(n=""+yr(n),t=null,r=0;r<e.length;r++){if(e[r].value===n){e[r].selected=!0,o&&(e[r].defaultSelected=!0);return}t!==null||e[r].disabled||(t=e[r])}t!==null&&(t.selected=!0)}}function su(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(G(91));return Rt({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Bp(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(G(92));if(Ts(n)){if(1<n.length)throw Error(G(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:yr(n)}}function Uh(e,t){var n=yr(t.value),o=yr(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),o!=null&&(e.defaultValue=""+o)}function Ap(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Yh(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function lu(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Yh(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var oa,Qh=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,o,r){MSApp.execUnsafeLocalFunction(function(){return e(t,n,o,r)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(oa=oa||document.createElement("div"),oa.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=oa.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Qs(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Bs={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},my=["Webkit","ms","Moz","O"];Object.keys(Bs).forEach(function(e){my.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Bs[t]=Bs[e]})});function Vh(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Bs.hasOwnProperty(e)&&Bs[e]?(""+t).trim():t+"px"}function Xh(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var o=n.indexOf("--")===0,r=Vh(n,t[n],o);n==="float"&&(n="cssFloat"),o?e.setProperty(n,r):e[n]=r}}var gy=Rt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function au(e,t){if(t){if(gy[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(G(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(G(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(G(61))}if(t.style!=null&&typeof t.style!="object")throw Error(G(62))}}function cu(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var du=null;function qu(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var uu=null,Bi=null,Ai=null;function Op(e){if(e=dl(e)){if(typeof uu!="function")throw Error(G(280));var t=e.stateNode;t&&(t=rc(t),uu(e.stateNode,e.type,t))}}function Gh(e){Bi?Ai?Ai.push(e):Ai=[e]:Bi=e}function qh(){if(Bi){var e=Bi,t=Ai;if(Ai=Bi=null,Op(e),t)for(e=0;e<t.length;e++)Op(t[e])}}function Kh(e,t){return e(t)}function Jh(){}var Td=!1;function Zh(e,t,n){if(Td)return e(t,n);Td=!0;try{return Kh(e,t,n)}finally{Td=!1,(Bi!==null||Ai!==null)&&(Jh(),qh())}}function Vs(e,t){var n=e.stateNode;if(n===null)return null;var o=rc(n);if(o===null)return null;n=o[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(G(231,t,typeof n));return n}var _u=!1;if(Yo)try{wi={},Object.defineProperty(wi,"passive",{get:function(){_u=!0}}),window.addEventListener("test",wi,wi),window.removeEventListener("test",wi,wi)}catch{_u=!1}var wi;function yy(e,t,n,o,r,i,s,l,a){var u=Array.prototype.slice.call(arguments,3);try{t.apply(n,u)}catch(p){this.onError(p)}}var As=!1,Ra=null,$a=!1,fu=null,xy={onError:function(e){As=!0,Ra=e}};function vy(e,t,n,o,r,i,s,l,a){As=!1,Ra=null,yy.apply(xy,arguments)}function wy(e,t,n,o,r,i,s,l,a){if(vy.apply(this,arguments),As){if(As){var u=Ra;As=!1,Ra=null}else throw Error(G(198));$a||($a=!0,fu=u)}}function oi(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function em(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function zp(e){if(oi(e)!==e)throw Error(G(188))}function by(e){var t=e.alternate;if(!t){if(t=oi(e),t===null)throw Error(G(188));return t!==e?null:e}for(var n=e,o=t;;){var r=n.return;if(r===null)break;var i=r.alternate;if(i===null){if(o=r.return,o!==null){n=o;continue}break}if(r.child===i.child){for(i=r.child;i;){if(i===n)return zp(r),e;if(i===o)return zp(r),t;i=i.sibling}throw Error(G(188))}if(n.return!==o.return)n=r,o=i;else{for(var s=!1,l=r.child;l;){if(l===n){s=!0,n=r,o=i;break}if(l===o){s=!0,o=r,n=i;break}l=l.sibling}if(!s){for(l=i.child;l;){if(l===n){s=!0,n=i,o=r;break}if(l===o){s=!0,o=i,n=r;break}l=l.sibling}if(!s)throw Error(G(189))}}if(n.alternate!==o)throw Error(G(190))}if(n.tag!==3)throw Error(G(188));return n.stateNode.current===n?e:t}function tm(e){return e=by(e),e!==null?nm(e):null}function nm(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=nm(e);if(t!==null)return t;e=e.sibling}return null}var om=Tn.unstable_scheduleCallback,Fp=Tn.unstable_cancelCallback,ky=Tn.unstable_shouldYield,Cy=Tn.unstable_requestPaint,At=Tn.unstable_now,Sy=Tn.unstable_getCurrentPriorityLevel,Ku=Tn.unstable_ImmediatePriority,rm=Tn.unstable_UserBlockingPriority,Ta=Tn.unstable_NormalPriority,Ey=Tn.unstable_LowPriority,im=Tn.unstable_IdlePriority,ec=null,Eo=null;function My(e){if(Eo&&typeof Eo.onCommitFiberRoot=="function")try{Eo.onCommitFiberRoot(ec,e,void 0,(e.current.flags&128)===128)}catch{}}var uo=Math.clz32?Math.clz32:Iy,Ly=Math.log,Ny=Math.LN2;function Iy(e){return e>>>=0,e===0?32:31-(Ly(e)/Ny|0)|0}var ra=64,ia=4194304;function Ps(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Pa(e,t){var n=e.pendingLanes;if(n===0)return 0;var o=0,r=e.suspendedLanes,i=e.pingedLanes,s=n&268435455;if(s!==0){var l=s&~r;l!==0?o=Ps(l):(i&=s,i!==0&&(o=Ps(i)))}else s=n&~r,s!==0?o=Ps(s):i!==0&&(o=Ps(i));if(o===0)return 0;if(t!==0&&t!==o&&!(t&r)&&(r=o&-o,i=t&-t,r>=i||r===16&&(i&4194240)!==0))return t;if(o&4&&(o|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=o;0<t;)n=31-uo(t),r=1<<n,o|=e[n],t&=~r;return o}function Ry(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function $y(e,t){for(var n=e.suspendedLanes,o=e.pingedLanes,r=e.expirationTimes,i=e.pendingLanes;0<i;){var s=31-uo(i),l=1<<s,a=r[s];a===-1?(!(l&n)||l&o)&&(r[s]=Ry(l,t)):a<=t&&(e.expiredLanes|=l),i&=~l}}function pu(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function sm(){var e=ra;return ra<<=1,!(ra&4194240)&&(ra=64),e}function Pd(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function al(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-uo(t),e[t]=n}function Ty(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var o=e.eventTimes;for(e=e.expirationTimes;0<n;){var r=31-uo(n),i=1<<r;t[r]=0,o[r]=-1,e[r]=-1,n&=~i}}function Ju(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var o=31-uo(n),r=1<<o;r&t|e[o]&t&&(e[o]|=t),n&=~r}}var ut=0;function lm(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var am,Zu,cm,dm,um,hu=!1,sa=[],dr=null,ur=null,_r=null,Xs=new Map,Gs=new Map,sr=[],Py="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Wp(e,t){switch(e){case"focusin":case"focusout":dr=null;break;case"dragenter":case"dragleave":ur=null;break;case"mouseover":case"mouseout":_r=null;break;case"pointerover":case"pointerout":Xs.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Gs.delete(t.pointerId)}}function Ss(e,t,n,o,r,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:o,nativeEvent:i,targetContainers:[r]},t!==null&&(t=dl(t),t!==null&&Zu(t)),e):(e.eventSystemFlags|=o,t=e.targetContainers,r!==null&&t.indexOf(r)===-1&&t.push(r),e)}function Dy(e,t,n,o,r){switch(t){case"focusin":return dr=Ss(dr,e,t,n,o,r),!0;case"dragenter":return ur=Ss(ur,e,t,n,o,r),!0;case"mouseover":return _r=Ss(_r,e,t,n,o,r),!0;case"pointerover":var i=r.pointerId;return Xs.set(i,Ss(Xs.get(i)||null,e,t,n,o,r)),!0;case"gotpointercapture":return i=r.pointerId,Gs.set(i,Ss(Gs.get(i)||null,e,t,n,o,r)),!0}return!1}function _m(e){var t=Qr(e.target);if(t!==null){var n=oi(t);if(n!==null){if(t=n.tag,t===13){if(t=em(n),t!==null){e.blockedOn=t,um(e.priority,function(){cm(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function va(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=mu(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var o=new n.constructor(n.type,n);du=o,n.target.dispatchEvent(o),du=null}else return t=dl(n),t!==null&&Zu(t),e.blockedOn=n,!1;t.shift()}return!0}function jp(e,t,n){va(e)&&n.delete(t)}function By(){hu=!1,dr!==null&&va(dr)&&(dr=null),ur!==null&&va(ur)&&(ur=null),_r!==null&&va(_r)&&(_r=null),Xs.forEach(jp),Gs.forEach(jp)}function Es(e,t){e.blockedOn===t&&(e.blockedOn=null,hu||(hu=!0,Tn.unstable_scheduleCallback(Tn.unstable_NormalPriority,By)))}function qs(e){function t(r){return Es(r,e)}if(0<sa.length){Es(sa[0],e);for(var n=1;n<sa.length;n++){var o=sa[n];o.blockedOn===e&&(o.blockedOn=null)}}for(dr!==null&&Es(dr,e),ur!==null&&Es(ur,e),_r!==null&&Es(_r,e),Xs.forEach(t),Gs.forEach(t),n=0;n<sr.length;n++)o=sr[n],o.blockedOn===e&&(o.blockedOn=null);for(;0<sr.length&&(n=sr[0],n.blockedOn===null);)_m(n),n.blockedOn===null&&sr.shift()}var Oi=Go.ReactCurrentBatchConfig,Da=!0;function Ay(e,t,n,o){var r=ut,i=Oi.transition;Oi.transition=null;try{ut=1,e_(e,t,n,o)}finally{ut=r,Oi.transition=i}}function Oy(e,t,n,o){var r=ut,i=Oi.transition;Oi.transition=null;try{ut=4,e_(e,t,n,o)}finally{ut=r,Oi.transition=i}}function e_(e,t,n,o){if(Da){var r=mu(e,t,n,o);if(r===null)Wd(e,t,o,Ba,n),Wp(e,o);else if(Dy(r,e,t,n,o))o.stopPropagation();else if(Wp(e,o),t&4&&-1<Py.indexOf(e)){for(;r!==null;){var i=dl(r);if(i!==null&&am(i),i=mu(e,t,n,o),i===null&&Wd(e,t,o,Ba,n),i===r)break;r=i}r!==null&&o.stopPropagation()}else Wd(e,t,o,null,n)}}var Ba=null;function mu(e,t,n,o){if(Ba=null,e=qu(o),e=Qr(e),e!==null)if(t=oi(e),t===null)e=null;else if(n=t.tag,n===13){if(e=em(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Ba=e,null}function fm(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Sy()){case Ku:return 1;case rm:return 4;case Ta:case Ey:return 16;case im:return 536870912;default:return 16}default:return 16}}var ar=null,t_=null,wa=null;function pm(){if(wa)return wa;var e,t=t_,n=t.length,o,r="value"in ar?ar.value:ar.textContent,i=r.length;for(e=0;e<n&&t[e]===r[e];e++);var s=n-e;for(o=1;o<=s&&t[n-o]===r[i-o];o++);return wa=r.slice(e,1<o?1-o:void 0)}function ba(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function la(){return!0}function Hp(){return!1}function Pn(e){function t(n,o,r,i,s){this._reactName=n,this._targetInst=r,this.type=o,this.nativeEvent=i,this.target=s,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(n=e[l],this[l]=n?n(i):i[l]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?la:Hp,this.isPropagationStopped=Hp,this}return Rt(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=la)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=la)},persist:function(){},isPersistent:la}),t}var Xi={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},n_=Pn(Xi),cl=Rt({},Xi,{view:0,detail:0}),zy=Pn(cl),Dd,Bd,Ms,tc=Rt({},cl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:o_,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Ms&&(Ms&&e.type==="mousemove"?(Dd=e.screenX-Ms.screenX,Bd=e.screenY-Ms.screenY):Bd=Dd=0,Ms=e),Dd)},movementY:function(e){return"movementY"in e?e.movementY:Bd}}),Up=Pn(tc),Fy=Rt({},tc,{dataTransfer:0}),Wy=Pn(Fy),jy=Rt({},cl,{relatedTarget:0}),Ad=Pn(jy),Hy=Rt({},Xi,{animationName:0,elapsedTime:0,pseudoElement:0}),Uy=Pn(Hy),Yy=Rt({},Xi,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Qy=Pn(Yy),Vy=Rt({},Xi,{data:0}),Yp=Pn(Vy),Xy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Gy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},qy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ky(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=qy[e])?!!t[e]:!1}function o_(){return Ky}var Jy=Rt({},cl,{key:function(e){if(e.key){var t=Xy[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=ba(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Gy[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:o_,charCode:function(e){return e.type==="keypress"?ba(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ba(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Zy=Pn(Jy),e5=Rt({},tc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Qp=Pn(e5),t5=Rt({},cl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:o_}),n5=Pn(t5),o5=Rt({},Xi,{propertyName:0,elapsedTime:0,pseudoElement:0}),r5=Pn(o5),i5=Rt({},tc,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),s5=Pn(i5),l5=[9,13,27,32],r_=Yo&&"CompositionEvent"in window,Os=null;Yo&&"documentMode"in document&&(Os=document.documentMode);var a5=Yo&&"TextEvent"in window&&!Os,hm=Yo&&(!r_||Os&&8<Os&&11>=Os),Vp=" ",Xp=!1;function mm(e,t){switch(e){case"keyup":return l5.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function gm(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Si=!1;function c5(e,t){switch(e){case"compositionend":return gm(t);case"keypress":return t.which!==32?null:(Xp=!0,Vp);case"textInput":return e=t.data,e===Vp&&Xp?null:e;default:return null}}function d5(e,t){if(Si)return e==="compositionend"||!r_&&mm(e,t)?(e=pm(),wa=t_=ar=null,Si=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return hm&&t.locale!=="ko"?null:t.data;default:return null}}var u5={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Gp(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!u5[e.type]:t==="textarea"}function ym(e,t,n,o){Gh(o),t=Aa(t,"onChange"),0<t.length&&(n=new n_("onChange","change",null,n,o),e.push({event:n,listeners:t}))}var zs=null,Ks=null;function _5(e){Nm(e,0)}function nc(e){var t=Li(e);if(jh(t))return e}function f5(e,t){if(e==="change")return t}var xm=!1;Yo&&(Yo?(ca="oninput"in document,ca||(Od=document.createElement("div"),Od.setAttribute("oninput","return;"),ca=typeof Od.oninput=="function"),aa=ca):aa=!1,xm=aa&&(!document.documentMode||9<document.documentMode));var aa,ca,Od;function qp(){zs&&(zs.detachEvent("onpropertychange",vm),Ks=zs=null)}function vm(e){if(e.propertyName==="value"&&nc(Ks)){var t=[];ym(t,Ks,e,qu(e)),Zh(_5,t)}}function p5(e,t,n){e==="focusin"?(qp(),zs=t,Ks=n,zs.attachEvent("onpropertychange",vm)):e==="focusout"&&qp()}function h5(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return nc(Ks)}function m5(e,t){if(e==="click")return nc(t)}function g5(e,t){if(e==="input"||e==="change")return nc(t)}function y5(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var fo=typeof Object.is=="function"?Object.is:y5;function Js(e,t){if(fo(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),o=Object.keys(t);if(n.length!==o.length)return!1;for(o=0;o<n.length;o++){var r=n[o];if(!Jd.call(t,r)||!fo(e[r],t[r]))return!1}return!0}function Kp(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Jp(e,t){var n=Kp(e);e=0;for(var o;n;){if(n.nodeType===3){if(o=e+n.textContent.length,e<=t&&o>=t)return{node:n,offset:t-e};e=o}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Kp(n)}}function wm(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?wm(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function bm(){for(var e=window,t=Ia();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Ia(e.document)}return t}function i_(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function x5(e){var t=bm(),n=e.focusedElem,o=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&wm(n.ownerDocument.documentElement,n)){if(o!==null&&i_(n)){if(t=o.start,e=o.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var r=n.textContent.length,i=Math.min(o.start,r);o=o.end===void 0?i:Math.min(o.end,r),!e.extend&&i>o&&(r=o,o=i,i=r),r=Jp(n,i);var s=Jp(n,o);r&&s&&(e.rangeCount!==1||e.anchorNode!==r.node||e.anchorOffset!==r.offset||e.focusNode!==s.node||e.focusOffset!==s.offset)&&(t=t.createRange(),t.setStart(r.node,r.offset),e.removeAllRanges(),i>o?(e.addRange(t),e.extend(s.node,s.offset)):(t.setEnd(s.node,s.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var v5=Yo&&"documentMode"in document&&11>=document.documentMode,Ei=null,gu=null,Fs=null,yu=!1;function Zp(e,t,n){var o=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;yu||Ei==null||Ei!==Ia(o)||(o=Ei,"selectionStart"in o&&i_(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),Fs&&Js(Fs,o)||(Fs=o,o=Aa(gu,"onSelect"),0<o.length&&(t=new n_("onSelect","select",null,t,n),e.push({event:t,listeners:o}),t.target=Ei)))}function da(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Mi={animationend:da("Animation","AnimationEnd"),animationiteration:da("Animation","AnimationIteration"),animationstart:da("Animation","AnimationStart"),transitionend:da("Transition","TransitionEnd")},zd={},km={};Yo&&(km=document.createElement("div").style,"AnimationEvent"in window||(delete Mi.animationend.animation,delete Mi.animationiteration.animation,delete Mi.animationstart.animation),"TransitionEvent"in window||delete Mi.transitionend.transition);function oc(e){if(zd[e])return zd[e];if(!Mi[e])return e;var t=Mi[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in km)return zd[e]=t[n];return e}var Cm=oc("animationend"),Sm=oc("animationiteration"),Em=oc("animationstart"),Mm=oc("transitionend"),Lm=new Map,eh="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function vr(e,t){Lm.set(e,t),ni(t,[e])}for(ua=0;ua<eh.length;ua++)_a=eh[ua],th=_a.toLowerCase(),nh=_a[0].toUpperCase()+_a.slice(1),vr(th,"on"+nh);var _a,th,nh,ua;vr(Cm,"onAnimationEnd");vr(Sm,"onAnimationIteration");vr(Em,"onAnimationStart");vr("dblclick","onDoubleClick");vr("focusin","onFocus");vr("focusout","onBlur");vr(Mm,"onTransitionEnd");Wi("onMouseEnter",["mouseout","mouseover"]);Wi("onMouseLeave",["mouseout","mouseover"]);Wi("onPointerEnter",["pointerout","pointerover"]);Wi("onPointerLeave",["pointerout","pointerover"]);ni("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ni("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ni("onBeforeInput",["compositionend","keypress","textInput","paste"]);ni("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ni("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ni("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ds="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),w5=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ds));function oh(e,t,n){var o=e.type||"unknown-event";e.currentTarget=n,wy(o,t,void 0,e),e.currentTarget=null}function Nm(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var o=e[n],r=o.event;o=o.listeners;e:{var i=void 0;if(t)for(var s=o.length-1;0<=s;s--){var l=o[s],a=l.instance,u=l.currentTarget;if(l=l.listener,a!==i&&r.isPropagationStopped())break e;oh(r,l,u),i=a}else for(s=0;s<o.length;s++){if(l=o[s],a=l.instance,u=l.currentTarget,l=l.listener,a!==i&&r.isPropagationStopped())break e;oh(r,l,u),i=a}}}if($a)throw e=fu,$a=!1,fu=null,e}function St(e,t){var n=t[ku];n===void 0&&(n=t[ku]=new Set);var o=e+"__bubble";n.has(o)||(Im(t,e,2,!1),n.add(o))}function Fd(e,t,n){var o=0;t&&(o|=4),Im(n,e,o,t)}var fa="_reactListening"+Math.random().toString(36).slice(2);function Zs(e){if(!e[fa]){e[fa]=!0,Ah.forEach(function(n){n!=="selectionchange"&&(w5.has(n)||Fd(n,!1,e),Fd(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[fa]||(t[fa]=!0,Fd("selectionchange",!1,t))}}function Im(e,t,n,o){switch(fm(t)){case 1:var r=Ay;break;case 4:r=Oy;break;default:r=e_}n=r.bind(null,t,n,e),r=void 0,!_u||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(r=!0),o?r!==void 0?e.addEventListener(t,n,{capture:!0,passive:r}):e.addEventListener(t,n,!0):r!==void 0?e.addEventListener(t,n,{passive:r}):e.addEventListener(t,n,!1)}function Wd(e,t,n,o,r){var i=o;if(!(t&1)&&!(t&2)&&o!==null)e:for(;;){if(o===null)return;var s=o.tag;if(s===3||s===4){var l=o.stateNode.containerInfo;if(l===r||l.nodeType===8&&l.parentNode===r)break;if(s===4)for(s=o.return;s!==null;){var a=s.tag;if((a===3||a===4)&&(a=s.stateNode.containerInfo,a===r||a.nodeType===8&&a.parentNode===r))return;s=s.return}for(;l!==null;){if(s=Qr(l),s===null)return;if(a=s.tag,a===5||a===6){o=i=s;continue e}l=l.parentNode}}o=o.return}Zh(function(){var u=i,p=qu(n),_=[];e:{var m=Lm.get(e);if(m!==void 0){var C=n_,b=e;switch(e){case"keypress":if(ba(n)===0)break e;case"keydown":case"keyup":C=Zy;break;case"focusin":b="focus",C=Ad;break;case"focusout":b="blur",C=Ad;break;case"beforeblur":case"afterblur":C=Ad;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":C=Up;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":C=Wy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":C=n5;break;case Cm:case Sm:case Em:C=Uy;break;case Mm:C=r5;break;case"scroll":C=zy;break;case"wheel":C=s5;break;case"copy":case"cut":case"paste":C=Qy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":C=Qp}var I=(t&4)!==0,M=!I&&e==="scroll",y=I?m!==null?m+"Capture":null:m;I=[];for(var w=u,h;w!==null;){h=w;var g=h.stateNode;if(h.tag===5&&g!==null&&(h=g,y!==null&&(g=Vs(w,y),g!=null&&I.push(el(w,g,h)))),M)break;w=w.return}0<I.length&&(m=new C(m,b,null,n,p),_.push({event:m,listeners:I}))}}if(!(t&7)){e:{if(m=e==="mouseover"||e==="pointerover",C=e==="mouseout"||e==="pointerout",m&&n!==du&&(b=n.relatedTarget||n.fromElement)&&(Qr(b)||b[Qo]))break e;if((C||m)&&(m=p.window===p?p:(m=p.ownerDocument)?m.defaultView||m.parentWindow:window,C?(b=n.relatedTarget||n.toElement,C=u,b=b?Qr(b):null,b!==null&&(M=oi(b),b!==M||b.tag!==5&&b.tag!==6)&&(b=null)):(C=null,b=u),C!==b)){if(I=Up,g="onMouseLeave",y="onMouseEnter",w="mouse",(e==="pointerout"||e==="pointerover")&&(I=Qp,g="onPointerLeave",y="onPointerEnter",w="pointer"),M=C==null?m:Li(C),h=b==null?m:Li(b),m=new I(g,w+"leave",C,n,p),m.target=M,m.relatedTarget=h,g=null,Qr(p)===u&&(I=new I(y,w+"enter",b,n,p),I.target=h,I.relatedTarget=M,g=I),M=g,C&&b)t:{for(I=C,y=b,w=0,h=I;h;h=bi(h))w++;for(h=0,g=y;g;g=bi(g))h++;for(;0<w-h;)I=bi(I),w--;for(;0<h-w;)y=bi(y),h--;for(;w--;){if(I===y||y!==null&&I===y.alternate)break t;I=bi(I),y=bi(y)}I=null}else I=null;C!==null&&rh(_,m,C,I,!1),b!==null&&M!==null&&rh(_,M,b,I,!0)}}e:{if(m=u?Li(u):window,C=m.nodeName&&m.nodeName.toLowerCase(),C==="select"||C==="input"&&m.type==="file")var A=f5;else if(Gp(m))if(xm)A=g5;else{A=h5;var $=p5}else(C=m.nodeName)&&C.toLowerCase()==="input"&&(m.type==="checkbox"||m.type==="radio")&&(A=m5);if(A&&(A=A(e,u))){ym(_,A,n,p);break e}$&&$(e,m,u),e==="focusout"&&($=m._wrapperState)&&$.controlled&&m.type==="number"&&iu(m,"number",m.value)}switch($=u?Li(u):window,e){case"focusin":(Gp($)||$.contentEditable==="true")&&(Ei=$,gu=u,Fs=null);break;case"focusout":Fs=gu=Ei=null;break;case"mousedown":yu=!0;break;case"contextmenu":case"mouseup":case"dragend":yu=!1,Zp(_,n,p);break;case"selectionchange":if(v5)break;case"keydown":case"keyup":Zp(_,n,p)}var E;if(r_)e:{switch(e){case"compositionstart":var F="onCompositionStart";break e;case"compositionend":F="onCompositionEnd";break e;case"compositionupdate":F="onCompositionUpdate";break e}F=void 0}else Si?mm(e,n)&&(F="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(F="onCompositionStart");F&&(hm&&n.locale!=="ko"&&(Si||F!=="onCompositionStart"?F==="onCompositionEnd"&&Si&&(E=pm()):(ar=p,t_="value"in ar?ar.value:ar.textContent,Si=!0)),$=Aa(u,F),0<$.length&&(F=new Yp(F,e,null,n,p),_.push({event:F,listeners:$}),E?F.data=E:(E=gm(n),E!==null&&(F.data=E)))),(E=a5?c5(e,n):d5(e,n))&&(u=Aa(u,"onBeforeInput"),0<u.length&&(p=new Yp("onBeforeInput","beforeinput",null,n,p),_.push({event:p,listeners:u}),p.data=E))}Nm(_,t)})}function el(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Aa(e,t){for(var n=t+"Capture",o=[];e!==null;){var r=e,i=r.stateNode;r.tag===5&&i!==null&&(r=i,i=Vs(e,n),i!=null&&o.unshift(el(e,i,r)),i=Vs(e,t),i!=null&&o.push(el(e,i,r))),e=e.return}return o}function bi(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function rh(e,t,n,o,r){for(var i=t._reactName,s=[];n!==null&&n!==o;){var l=n,a=l.alternate,u=l.stateNode;if(a!==null&&a===o)break;l.tag===5&&u!==null&&(l=u,r?(a=Vs(n,i),a!=null&&s.unshift(el(n,a,l))):r||(a=Vs(n,i),a!=null&&s.push(el(n,a,l)))),n=n.return}s.length!==0&&e.push({event:t,listeners:s})}var b5=/\r\n?/g,k5=/\u0000|\uFFFD/g;function ih(e){return(typeof e=="string"?e:""+e).replace(b5,`
`).replace(k5,"")}function pa(e,t,n){if(t=ih(t),ih(e)!==t&&n)throw Error(G(425))}function Oa(){}var xu=null,vu=null;function wu(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var bu=typeof setTimeout=="function"?setTimeout:void 0,C5=typeof clearTimeout=="function"?clearTimeout:void 0,sh=typeof Promise=="function"?Promise:void 0,S5=typeof queueMicrotask=="function"?queueMicrotask:typeof sh<"u"?function(e){return sh.resolve(null).then(e).catch(E5)}:bu;function E5(e){setTimeout(function(){throw e})}function jd(e,t){var n=t,o=0;do{var r=n.nextSibling;if(e.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(o===0){e.removeChild(r),qs(t);return}o--}else n!=="$"&&n!=="$?"&&n!=="$!"||o++;n=r}while(n);qs(t)}function fr(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function lh(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var Gi=Math.random().toString(36).slice(2),So="__reactFiber$"+Gi,tl="__reactProps$"+Gi,Qo="__reactContainer$"+Gi,ku="__reactEvents$"+Gi,M5="__reactListeners$"+Gi,L5="__reactHandles$"+Gi;function Qr(e){var t=e[So];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Qo]||n[So]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=lh(e);e!==null;){if(n=e[So])return n;e=lh(e)}return t}e=n,n=e.parentNode}return null}function dl(e){return e=e[So]||e[Qo],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Li(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(G(33))}function rc(e){return e[tl]||null}var Cu=[],Ni=-1;function wr(e){return{current:e}}function Et(e){0>Ni||(e.current=Cu[Ni],Cu[Ni]=null,Ni--)}function wt(e,t){Ni++,Cu[Ni]=e.current,e.current=t}var xr={},un=wr(xr),Sn=wr(!1),Kr=xr;function ji(e,t){var n=e.type.contextTypes;if(!n)return xr;var o=e.stateNode;if(o&&o.__reactInternalMemoizedUnmaskedChildContext===t)return o.__reactInternalMemoizedMaskedChildContext;var r={},i;for(i in n)r[i]=t[i];return o&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=r),r}function En(e){return e=e.childContextTypes,e!=null}function za(){Et(Sn),Et(un)}function ah(e,t,n){if(un.current!==xr)throw Error(G(168));wt(un,t),wt(Sn,n)}function Rm(e,t,n){var o=e.stateNode;if(t=t.childContextTypes,typeof o.getChildContext!="function")return n;o=o.getChildContext();for(var r in o)if(!(r in t))throw Error(G(108,py(e)||"Unknown",r));return Rt({},n,o)}function Fa(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||xr,Kr=un.current,wt(un,e),wt(Sn,Sn.current),!0}function ch(e,t,n){var o=e.stateNode;if(!o)throw Error(G(169));n?(e=Rm(e,t,Kr),o.__reactInternalMemoizedMergedChildContext=e,Et(Sn),Et(un),wt(un,e)):Et(Sn),wt(Sn,n)}var Wo=null,ic=!1,Hd=!1;function $m(e){Wo===null?Wo=[e]:Wo.push(e)}function N5(e){ic=!0,$m(e)}function br(){if(!Hd&&Wo!==null){Hd=!0;var e=0,t=ut;try{var n=Wo;for(ut=1;e<n.length;e++){var o=n[e];do o=o(!0);while(o!==null)}Wo=null,ic=!1}catch(r){throw Wo!==null&&(Wo=Wo.slice(e+1)),om(Ku,br),r}finally{ut=t,Hd=!1}}return null}var Ii=[],Ri=0,Wa=null,ja=0,Yn=[],Qn=0,Jr=null,jo=1,Ho="";function Ur(e,t){Ii[Ri++]=ja,Ii[Ri++]=Wa,Wa=e,ja=t}function Tm(e,t,n){Yn[Qn++]=jo,Yn[Qn++]=Ho,Yn[Qn++]=Jr,Jr=e;var o=jo;e=Ho;var r=32-uo(o)-1;o&=~(1<<r),n+=1;var i=32-uo(t)+r;if(30<i){var s=r-r%5;i=(o&(1<<s)-1).toString(32),o>>=s,r-=s,jo=1<<32-uo(t)+r|n<<r|o,Ho=i+e}else jo=1<<i|n<<r|o,Ho=e}function s_(e){e.return!==null&&(Ur(e,1),Tm(e,1,0))}function l_(e){for(;e===Wa;)Wa=Ii[--Ri],Ii[Ri]=null,ja=Ii[--Ri],Ii[Ri]=null;for(;e===Jr;)Jr=Yn[--Qn],Yn[Qn]=null,Ho=Yn[--Qn],Yn[Qn]=null,jo=Yn[--Qn],Yn[Qn]=null}var $n=null,Rn=null,Lt=!1,co=null;function Pm(e,t){var n=Vn(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function dh(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,$n=e,Rn=fr(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,$n=e,Rn=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Jr!==null?{id:jo,overflow:Ho}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Vn(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,$n=e,Rn=null,!0):!1;default:return!1}}function Su(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Eu(e){if(Lt){var t=Rn;if(t){var n=t;if(!dh(e,t)){if(Su(e))throw Error(G(418));t=fr(n.nextSibling);var o=$n;t&&dh(e,t)?Pm(o,n):(e.flags=e.flags&-4097|2,Lt=!1,$n=e)}}else{if(Su(e))throw Error(G(418));e.flags=e.flags&-4097|2,Lt=!1,$n=e}}}function uh(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;$n=e}function ha(e){if(e!==$n)return!1;if(!Lt)return uh(e),Lt=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!wu(e.type,e.memoizedProps)),t&&(t=Rn)){if(Su(e))throw Dm(),Error(G(418));for(;t;)Pm(e,t),t=fr(t.nextSibling)}if(uh(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(G(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){Rn=fr(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}Rn=null}}else Rn=$n?fr(e.stateNode.nextSibling):null;return!0}function Dm(){for(var e=Rn;e;)e=fr(e.nextSibling)}function Hi(){Rn=$n=null,Lt=!1}function a_(e){co===null?co=[e]:co.push(e)}var I5=Go.ReactCurrentBatchConfig;function Ls(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(G(309));var o=n.stateNode}if(!o)throw Error(G(147,e));var r=o,i=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===i?t.ref:(t=function(s){var l=r.refs;s===null?delete l[i]:l[i]=s},t._stringRef=i,t)}if(typeof e!="string")throw Error(G(284));if(!n._owner)throw Error(G(290,e))}return e}function ma(e,t){throw e=Object.prototype.toString.call(t),Error(G(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function _h(e){var t=e._init;return t(e._payload)}function Bm(e){function t(y,w){if(e){var h=y.deletions;h===null?(y.deletions=[w],y.flags|=16):h.push(w)}}function n(y,w){if(!e)return null;for(;w!==null;)t(y,w),w=w.sibling;return null}function o(y,w){for(y=new Map;w!==null;)w.key!==null?y.set(w.key,w):y.set(w.index,w),w=w.sibling;return y}function r(y,w){return y=gr(y,w),y.index=0,y.sibling=null,y}function i(y,w,h){return y.index=h,e?(h=y.alternate,h!==null?(h=h.index,h<w?(y.flags|=2,w):h):(y.flags|=2,w)):(y.flags|=1048576,w)}function s(y){return e&&y.alternate===null&&(y.flags|=2),y}function l(y,w,h,g){return w===null||w.tag!==6?(w=qd(h,y.mode,g),w.return=y,w):(w=r(w,h),w.return=y,w)}function a(y,w,h,g){var A=h.type;return A===Ci?p(y,w,h.props.children,g,h.key):w!==null&&(w.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===rr&&_h(A)===w.type)?(g=r(w,h.props),g.ref=Ls(y,w,h),g.return=y,g):(g=Na(h.type,h.key,h.props,null,y.mode,g),g.ref=Ls(y,w,h),g.return=y,g)}function u(y,w,h,g){return w===null||w.tag!==4||w.stateNode.containerInfo!==h.containerInfo||w.stateNode.implementation!==h.implementation?(w=Kd(h,y.mode,g),w.return=y,w):(w=r(w,h.children||[]),w.return=y,w)}function p(y,w,h,g,A){return w===null||w.tag!==7?(w=qr(h,y.mode,g,A),w.return=y,w):(w=r(w,h),w.return=y,w)}function _(y,w,h){if(typeof w=="string"&&w!==""||typeof w=="number")return w=qd(""+w,y.mode,h),w.return=y,w;if(typeof w=="object"&&w!==null){switch(w.$$typeof){case ta:return h=Na(w.type,w.key,w.props,null,y.mode,h),h.ref=Ls(y,null,w),h.return=y,h;case ki:return w=Kd(w,y.mode,h),w.return=y,w;case rr:var g=w._init;return _(y,g(w._payload),h)}if(Ts(w)||Cs(w))return w=qr(w,y.mode,h,null),w.return=y,w;ma(y,w)}return null}function m(y,w,h,g){var A=w!==null?w.key:null;if(typeof h=="string"&&h!==""||typeof h=="number")return A!==null?null:l(y,w,""+h,g);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case ta:return h.key===A?a(y,w,h,g):null;case ki:return h.key===A?u(y,w,h,g):null;case rr:return A=h._init,m(y,w,A(h._payload),g)}if(Ts(h)||Cs(h))return A!==null?null:p(y,w,h,g,null);ma(y,h)}return null}function C(y,w,h,g,A){if(typeof g=="string"&&g!==""||typeof g=="number")return y=y.get(h)||null,l(w,y,""+g,A);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case ta:return y=y.get(g.key===null?h:g.key)||null,a(w,y,g,A);case ki:return y=y.get(g.key===null?h:g.key)||null,u(w,y,g,A);case rr:var $=g._init;return C(y,w,h,$(g._payload),A)}if(Ts(g)||Cs(g))return y=y.get(h)||null,p(w,y,g,A,null);ma(w,g)}return null}function b(y,w,h,g){for(var A=null,$=null,E=w,F=w=0,T=null;E!==null&&F<h.length;F++){E.index>F?(T=E,E=null):T=E.sibling;var Q=m(y,E,h[F],g);if(Q===null){E===null&&(E=T);break}e&&E&&Q.alternate===null&&t(y,E),w=i(Q,w,F),$===null?A=Q:$.sibling=Q,$=Q,E=T}if(F===h.length)return n(y,E),Lt&&Ur(y,F),A;if(E===null){for(;F<h.length;F++)E=_(y,h[F],g),E!==null&&(w=i(E,w,F),$===null?A=E:$.sibling=E,$=E);return Lt&&Ur(y,F),A}for(E=o(y,E);F<h.length;F++)T=C(E,y,F,h[F],g),T!==null&&(e&&T.alternate!==null&&E.delete(T.key===null?F:T.key),w=i(T,w,F),$===null?A=T:$.sibling=T,$=T);return e&&E.forEach(function(q){return t(y,q)}),Lt&&Ur(y,F),A}function I(y,w,h,g){var A=Cs(h);if(typeof A!="function")throw Error(G(150));if(h=A.call(h),h==null)throw Error(G(151));for(var $=A=null,E=w,F=w=0,T=null,Q=h.next();E!==null&&!Q.done;F++,Q=h.next()){E.index>F?(T=E,E=null):T=E.sibling;var q=m(y,E,Q.value,g);if(q===null){E===null&&(E=T);break}e&&E&&q.alternate===null&&t(y,E),w=i(q,w,F),$===null?A=q:$.sibling=q,$=q,E=T}if(Q.done)return n(y,E),Lt&&Ur(y,F),A;if(E===null){for(;!Q.done;F++,Q=h.next())Q=_(y,Q.value,g),Q!==null&&(w=i(Q,w,F),$===null?A=Q:$.sibling=Q,$=Q);return Lt&&Ur(y,F),A}for(E=o(y,E);!Q.done;F++,Q=h.next())Q=C(E,y,F,Q.value,g),Q!==null&&(e&&Q.alternate!==null&&E.delete(Q.key===null?F:Q.key),w=i(Q,w,F),$===null?A=Q:$.sibling=Q,$=Q);return e&&E.forEach(function(Z){return t(y,Z)}),Lt&&Ur(y,F),A}function M(y,w,h,g){if(typeof h=="object"&&h!==null&&h.type===Ci&&h.key===null&&(h=h.props.children),typeof h=="object"&&h!==null){switch(h.$$typeof){case ta:e:{for(var A=h.key,$=w;$!==null;){if($.key===A){if(A=h.type,A===Ci){if($.tag===7){n(y,$.sibling),w=r($,h.props.children),w.return=y,y=w;break e}}else if($.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===rr&&_h(A)===$.type){n(y,$.sibling),w=r($,h.props),w.ref=Ls(y,$,h),w.return=y,y=w;break e}n(y,$);break}else t(y,$);$=$.sibling}h.type===Ci?(w=qr(h.props.children,y.mode,g,h.key),w.return=y,y=w):(g=Na(h.type,h.key,h.props,null,y.mode,g),g.ref=Ls(y,w,h),g.return=y,y=g)}return s(y);case ki:e:{for($=h.key;w!==null;){if(w.key===$)if(w.tag===4&&w.stateNode.containerInfo===h.containerInfo&&w.stateNode.implementation===h.implementation){n(y,w.sibling),w=r(w,h.children||[]),w.return=y,y=w;break e}else{n(y,w);break}else t(y,w);w=w.sibling}w=Kd(h,y.mode,g),w.return=y,y=w}return s(y);case rr:return $=h._init,M(y,w,$(h._payload),g)}if(Ts(h))return b(y,w,h,g);if(Cs(h))return I(y,w,h,g);ma(y,h)}return typeof h=="string"&&h!==""||typeof h=="number"?(h=""+h,w!==null&&w.tag===6?(n(y,w.sibling),w=r(w,h),w.return=y,y=w):(n(y,w),w=qd(h,y.mode,g),w.return=y,y=w),s(y)):n(y,w)}return M}var Ui=Bm(!0),Am=Bm(!1),Ha=wr(null),Ua=null,$i=null,c_=null;function d_(){c_=$i=Ua=null}function u_(e){var t=Ha.current;Et(Ha),e._currentValue=t}function Mu(e,t,n){for(;e!==null;){var o=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,o!==null&&(o.childLanes|=t)):o!==null&&(o.childLanes&t)!==t&&(o.childLanes|=t),e===n)break;e=e.return}}function zi(e,t){Ua=e,c_=$i=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(Cn=!0),e.firstContext=null)}function Gn(e){var t=e._currentValue;if(c_!==e)if(e={context:e,memoizedValue:t,next:null},$i===null){if(Ua===null)throw Error(G(308));$i=e,Ua.dependencies={lanes:0,firstContext:e}}else $i=$i.next=e;return t}var Vr=null;function __(e){Vr===null?Vr=[e]:Vr.push(e)}function Om(e,t,n,o){var r=t.interleaved;return r===null?(n.next=n,__(t)):(n.next=r.next,r.next=n),t.interleaved=n,Vo(e,o)}function Vo(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var ir=!1;function f_(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function zm(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Uo(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function pr(e,t,n){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,Ge&2){var r=o.pending;return r===null?t.next=t:(t.next=r.next,r.next=t),o.pending=t,Vo(e,n)}return r=o.interleaved,r===null?(t.next=t,__(o)):(t.next=r.next,r.next=t),o.interleaved=t,Vo(e,n)}function ka(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var o=t.lanes;o&=e.pendingLanes,n|=o,t.lanes=n,Ju(e,n)}}function fh(e,t){var n=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,n===o)){var r=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var s={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};i===null?r=i=s:i=i.next=s,n=n.next}while(n!==null);i===null?r=i=t:i=i.next=t}else r=i=t;n={baseState:o.baseState,firstBaseUpdate:r,lastBaseUpdate:i,shared:o.shared,effects:o.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function Ya(e,t,n,o){var r=e.updateQueue;ir=!1;var i=r.firstBaseUpdate,s=r.lastBaseUpdate,l=r.shared.pending;if(l!==null){r.shared.pending=null;var a=l,u=a.next;a.next=null,s===null?i=u:s.next=u,s=a;var p=e.alternate;p!==null&&(p=p.updateQueue,l=p.lastBaseUpdate,l!==s&&(l===null?p.firstBaseUpdate=u:l.next=u,p.lastBaseUpdate=a))}if(i!==null){var _=r.baseState;s=0,p=u=a=null,l=i;do{var m=l.lane,C=l.eventTime;if((o&m)===m){p!==null&&(p=p.next={eventTime:C,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var b=e,I=l;switch(m=t,C=n,I.tag){case 1:if(b=I.payload,typeof b=="function"){_=b.call(C,_,m);break e}_=b;break e;case 3:b.flags=b.flags&-65537|128;case 0:if(b=I.payload,m=typeof b=="function"?b.call(C,_,m):b,m==null)break e;_=Rt({},_,m);break e;case 2:ir=!0}}l.callback!==null&&l.lane!==0&&(e.flags|=64,m=r.effects,m===null?r.effects=[l]:m.push(l))}else C={eventTime:C,lane:m,tag:l.tag,payload:l.payload,callback:l.callback,next:null},p===null?(u=p=C,a=_):p=p.next=C,s|=m;if(l=l.next,l===null){if(l=r.shared.pending,l===null)break;m=l,l=m.next,m.next=null,r.lastBaseUpdate=m,r.shared.pending=null}}while(!0);if(p===null&&(a=_),r.baseState=a,r.firstBaseUpdate=u,r.lastBaseUpdate=p,t=r.shared.interleaved,t!==null){r=t;do s|=r.lane,r=r.next;while(r!==t)}else i===null&&(r.shared.lanes=0);ei|=s,e.lanes=s,e.memoizedState=_}}function ph(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var o=e[t],r=o.callback;if(r!==null){if(o.callback=null,o=n,typeof r!="function")throw Error(G(191,r));r.call(o)}}}var ul={},Mo=wr(ul),nl=wr(ul),ol=wr(ul);function Xr(e){if(e===ul)throw Error(G(174));return e}function p_(e,t){switch(wt(ol,t),wt(nl,e),wt(Mo,ul),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:lu(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=lu(t,e)}Et(Mo),wt(Mo,t)}function Yi(){Et(Mo),Et(nl),Et(ol)}function Fm(e){Xr(ol.current);var t=Xr(Mo.current),n=lu(t,e.type);t!==n&&(wt(nl,e),wt(Mo,n))}function h_(e){nl.current===e&&(Et(Mo),Et(nl))}var Nt=wr(0);function Qa(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ud=[];function m_(){for(var e=0;e<Ud.length;e++)Ud[e]._workInProgressVersionPrimary=null;Ud.length=0}var Ca=Go.ReactCurrentDispatcher,Yd=Go.ReactCurrentBatchConfig,Zr=0,It=null,jt=null,Yt=null,Va=!1,Ws=!1,rl=0,R5=0;function an(){throw Error(G(321))}function g_(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!fo(e[n],t[n]))return!1;return!0}function y_(e,t,n,o,r,i){if(Zr=i,It=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Ca.current=e===null||e.memoizedState===null?D5:B5,e=n(o,r),Ws){i=0;do{if(Ws=!1,rl=0,25<=i)throw Error(G(301));i+=1,Yt=jt=null,t.updateQueue=null,Ca.current=A5,e=n(o,r)}while(Ws)}if(Ca.current=Xa,t=jt!==null&&jt.next!==null,Zr=0,Yt=jt=It=null,Va=!1,t)throw Error(G(300));return e}function x_(){var e=rl!==0;return rl=0,e}function Co(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Yt===null?It.memoizedState=Yt=e:Yt=Yt.next=e,Yt}function qn(){if(jt===null){var e=It.alternate;e=e!==null?e.memoizedState:null}else e=jt.next;var t=Yt===null?It.memoizedState:Yt.next;if(t!==null)Yt=t,jt=e;else{if(e===null)throw Error(G(310));jt=e,e={memoizedState:jt.memoizedState,baseState:jt.baseState,baseQueue:jt.baseQueue,queue:jt.queue,next:null},Yt===null?It.memoizedState=Yt=e:Yt=Yt.next=e}return Yt}function il(e,t){return typeof t=="function"?t(e):t}function Qd(e){var t=qn(),n=t.queue;if(n===null)throw Error(G(311));n.lastRenderedReducer=e;var o=jt,r=o.baseQueue,i=n.pending;if(i!==null){if(r!==null){var s=r.next;r.next=i.next,i.next=s}o.baseQueue=r=i,n.pending=null}if(r!==null){i=r.next,o=o.baseState;var l=s=null,a=null,u=i;do{var p=u.lane;if((Zr&p)===p)a!==null&&(a=a.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),o=u.hasEagerState?u.eagerState:e(o,u.action);else{var _={lane:p,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};a===null?(l=a=_,s=o):a=a.next=_,It.lanes|=p,ei|=p}u=u.next}while(u!==null&&u!==i);a===null?s=o:a.next=l,fo(o,t.memoizedState)||(Cn=!0),t.memoizedState=o,t.baseState=s,t.baseQueue=a,n.lastRenderedState=o}if(e=n.interleaved,e!==null){r=e;do i=r.lane,It.lanes|=i,ei|=i,r=r.next;while(r!==e)}else r===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Vd(e){var t=qn(),n=t.queue;if(n===null)throw Error(G(311));n.lastRenderedReducer=e;var o=n.dispatch,r=n.pending,i=t.memoizedState;if(r!==null){n.pending=null;var s=r=r.next;do i=e(i,s.action),s=s.next;while(s!==r);fo(i,t.memoizedState)||(Cn=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,o]}function Wm(){}function jm(e,t){var n=It,o=qn(),r=t(),i=!fo(o.memoizedState,r);if(i&&(o.memoizedState=r,Cn=!0),o=o.queue,v_(Ym.bind(null,n,o,e),[e]),o.getSnapshot!==t||i||Yt!==null&&Yt.memoizedState.tag&1){if(n.flags|=2048,sl(9,Um.bind(null,n,o,r,t),void 0,null),Qt===null)throw Error(G(349));Zr&30||Hm(n,t,r)}return r}function Hm(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=It.updateQueue,t===null?(t={lastEffect:null,stores:null},It.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Um(e,t,n,o){t.value=n,t.getSnapshot=o,Qm(t)&&Vm(e)}function Ym(e,t,n){return n(function(){Qm(t)&&Vm(e)})}function Qm(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!fo(e,n)}catch{return!0}}function Vm(e){var t=Vo(e,1);t!==null&&_o(t,e,1,-1)}function hh(e){var t=Co();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:il,lastRenderedState:e},t.queue=e,e=e.dispatch=P5.bind(null,It,e),[t.memoizedState,e]}function sl(e,t,n,o){return e={tag:e,create:t,destroy:n,deps:o,next:null},t=It.updateQueue,t===null?(t={lastEffect:null,stores:null},It.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(o=n.next,n.next=e,e.next=o,t.lastEffect=e)),e}function Xm(){return qn().memoizedState}function Sa(e,t,n,o){var r=Co();It.flags|=e,r.memoizedState=sl(1|t,n,void 0,o===void 0?null:o)}function sc(e,t,n,o){var r=qn();o=o===void 0?null:o;var i=void 0;if(jt!==null){var s=jt.memoizedState;if(i=s.destroy,o!==null&&g_(o,s.deps)){r.memoizedState=sl(t,n,i,o);return}}It.flags|=e,r.memoizedState=sl(1|t,n,i,o)}function mh(e,t){return Sa(8390656,8,e,t)}function v_(e,t){return sc(2048,8,e,t)}function Gm(e,t){return sc(4,2,e,t)}function qm(e,t){return sc(4,4,e,t)}function Km(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Jm(e,t,n){return n=n!=null?n.concat([e]):null,sc(4,4,Km.bind(null,t,e),n)}function w_(){}function Zm(e,t){var n=qn();t=t===void 0?null:t;var o=n.memoizedState;return o!==null&&t!==null&&g_(t,o[1])?o[0]:(n.memoizedState=[e,t],e)}function e0(e,t){var n=qn();t=t===void 0?null:t;var o=n.memoizedState;return o!==null&&t!==null&&g_(t,o[1])?o[0]:(e=e(),n.memoizedState=[e,t],e)}function t0(e,t,n){return Zr&21?(fo(n,t)||(n=sm(),It.lanes|=n,ei|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,Cn=!0),e.memoizedState=n)}function $5(e,t){var n=ut;ut=n!==0&&4>n?n:4,e(!0);var o=Yd.transition;Yd.transition={};try{e(!1),t()}finally{ut=n,Yd.transition=o}}function n0(){return qn().memoizedState}function T5(e,t,n){var o=mr(e);if(n={lane:o,action:n,hasEagerState:!1,eagerState:null,next:null},o0(e))r0(t,n);else if(n=Om(e,t,n,o),n!==null){var r=mn();_o(n,e,o,r),i0(n,t,o)}}function P5(e,t,n){var o=mr(e),r={lane:o,action:n,hasEagerState:!1,eagerState:null,next:null};if(o0(e))r0(t,r);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var s=t.lastRenderedState,l=i(s,n);if(r.hasEagerState=!0,r.eagerState=l,fo(l,s)){var a=t.interleaved;a===null?(r.next=r,__(t)):(r.next=a.next,a.next=r),t.interleaved=r;return}}catch{}finally{}n=Om(e,t,r,o),n!==null&&(r=mn(),_o(n,e,o,r),i0(n,t,o))}}function o0(e){var t=e.alternate;return e===It||t!==null&&t===It}function r0(e,t){Ws=Va=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function i0(e,t,n){if(n&4194240){var o=t.lanes;o&=e.pendingLanes,n|=o,t.lanes=n,Ju(e,n)}}var Xa={readContext:Gn,useCallback:an,useContext:an,useEffect:an,useImperativeHandle:an,useInsertionEffect:an,useLayoutEffect:an,useMemo:an,useReducer:an,useRef:an,useState:an,useDebugValue:an,useDeferredValue:an,useTransition:an,useMutableSource:an,useSyncExternalStore:an,useId:an,unstable_isNewReconciler:!1},D5={readContext:Gn,useCallback:function(e,t){return Co().memoizedState=[e,t===void 0?null:t],e},useContext:Gn,useEffect:mh,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Sa(4194308,4,Km.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Sa(4194308,4,e,t)},useInsertionEffect:function(e,t){return Sa(4,2,e,t)},useMemo:function(e,t){var n=Co();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var o=Co();return t=n!==void 0?n(t):t,o.memoizedState=o.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},o.queue=e,e=e.dispatch=T5.bind(null,It,e),[o.memoizedState,e]},useRef:function(e){var t=Co();return e={current:e},t.memoizedState=e},useState:hh,useDebugValue:w_,useDeferredValue:function(e){return Co().memoizedState=e},useTransition:function(){var e=hh(!1),t=e[0];return e=$5.bind(null,e[1]),Co().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var o=It,r=Co();if(Lt){if(n===void 0)throw Error(G(407));n=n()}else{if(n=t(),Qt===null)throw Error(G(349));Zr&30||Hm(o,t,n)}r.memoizedState=n;var i={value:n,getSnapshot:t};return r.queue=i,mh(Ym.bind(null,o,i,e),[e]),o.flags|=2048,sl(9,Um.bind(null,o,i,n,t),void 0,null),n},useId:function(){var e=Co(),t=Qt.identifierPrefix;if(Lt){var n=Ho,o=jo;n=(o&~(1<<32-uo(o)-1)).toString(32)+n,t=":"+t+"R"+n,n=rl++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=R5++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},B5={readContext:Gn,useCallback:Zm,useContext:Gn,useEffect:v_,useImperativeHandle:Jm,useInsertionEffect:Gm,useLayoutEffect:qm,useMemo:e0,useReducer:Qd,useRef:Xm,useState:function(){return Qd(il)},useDebugValue:w_,useDeferredValue:function(e){var t=qn();return t0(t,jt.memoizedState,e)},useTransition:function(){var e=Qd(il)[0],t=qn().memoizedState;return[e,t]},useMutableSource:Wm,useSyncExternalStore:jm,useId:n0,unstable_isNewReconciler:!1},A5={readContext:Gn,useCallback:Zm,useContext:Gn,useEffect:v_,useImperativeHandle:Jm,useInsertionEffect:Gm,useLayoutEffect:qm,useMemo:e0,useReducer:Vd,useRef:Xm,useState:function(){return Vd(il)},useDebugValue:w_,useDeferredValue:function(e){var t=qn();return jt===null?t.memoizedState=e:t0(t,jt.memoizedState,e)},useTransition:function(){var e=Vd(il)[0],t=qn().memoizedState;return[e,t]},useMutableSource:Wm,useSyncExternalStore:jm,useId:n0,unstable_isNewReconciler:!1};function lo(e,t){if(e&&e.defaultProps){t=Rt({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Lu(e,t,n,o){t=e.memoizedState,n=n(o,t),n=n==null?t:Rt({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var lc={isMounted:function(e){return(e=e._reactInternals)?oi(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var o=mn(),r=mr(e),i=Uo(o,r);i.payload=t,n!=null&&(i.callback=n),t=pr(e,i,r),t!==null&&(_o(t,e,r,o),ka(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var o=mn(),r=mr(e),i=Uo(o,r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=pr(e,i,r),t!==null&&(_o(t,e,r,o),ka(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=mn(),o=mr(e),r=Uo(n,o);r.tag=2,t!=null&&(r.callback=t),t=pr(e,r,o),t!==null&&(_o(t,e,o,n),ka(t,e,o))}};function gh(e,t,n,o,r,i,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,i,s):t.prototype&&t.prototype.isPureReactComponent?!Js(n,o)||!Js(r,i):!0}function s0(e,t,n){var o=!1,r=xr,i=t.contextType;return typeof i=="object"&&i!==null?i=Gn(i):(r=En(t)?Kr:un.current,o=t.contextTypes,i=(o=o!=null)?ji(e,r):xr),t=new t(n,i),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=lc,e.stateNode=t,t._reactInternals=e,o&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=r,e.__reactInternalMemoizedMaskedChildContext=i),t}function yh(e,t,n,o){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,o),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,o),t.state!==e&&lc.enqueueReplaceState(t,t.state,null)}function Nu(e,t,n,o){var r=e.stateNode;r.props=n,r.state=e.memoizedState,r.refs={},f_(e);var i=t.contextType;typeof i=="object"&&i!==null?r.context=Gn(i):(i=En(t)?Kr:un.current,r.context=ji(e,i)),r.state=e.memoizedState,i=t.getDerivedStateFromProps,typeof i=="function"&&(Lu(e,t,i,n),r.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(t=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),t!==r.state&&lc.enqueueReplaceState(r,r.state,null),Ya(e,n,r,o),r.state=e.memoizedState),typeof r.componentDidMount=="function"&&(e.flags|=4194308)}function Qi(e,t){try{var n="",o=t;do n+=fy(o),o=o.return;while(o);var r=n}catch(i){r=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:t,stack:r,digest:null}}function Xd(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Iu(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var O5=typeof WeakMap=="function"?WeakMap:Map;function l0(e,t,n){n=Uo(-1,n),n.tag=3,n.payload={element:null};var o=t.value;return n.callback=function(){qa||(qa=!0,Fu=o),Iu(e,t)},n}function a0(e,t,n){n=Uo(-1,n),n.tag=3;var o=e.type.getDerivedStateFromError;if(typeof o=="function"){var r=t.value;n.payload=function(){return o(r)},n.callback=function(){Iu(e,t)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){Iu(e,t),typeof o!="function"&&(hr===null?hr=new Set([this]):hr.add(this));var s=t.stack;this.componentDidCatch(t.value,{componentStack:s!==null?s:""})}),n}function xh(e,t,n){var o=e.pingCache;if(o===null){o=e.pingCache=new O5;var r=new Set;o.set(t,r)}else r=o.get(t),r===void 0&&(r=new Set,o.set(t,r));r.has(n)||(r.add(n),e=J5.bind(null,e,t,n),t.then(e,e))}function vh(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function wh(e,t,n,o,r){return e.mode&1?(e.flags|=65536,e.lanes=r,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Uo(-1,1),t.tag=2,pr(n,t,1))),n.lanes|=1),e)}var z5=Go.ReactCurrentOwner,Cn=!1;function hn(e,t,n,o){t.child=e===null?Am(t,null,n,o):Ui(t,e.child,n,o)}function bh(e,t,n,o,r){n=n.render;var i=t.ref;return zi(t,r),o=y_(e,t,n,o,i,r),n=x_(),e!==null&&!Cn?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~r,Xo(e,t,r)):(Lt&&n&&s_(t),t.flags|=1,hn(e,t,o,r),t.child)}function kh(e,t,n,o,r){if(e===null){var i=n.type;return typeof i=="function"&&!N_(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=i,c0(e,t,i,o,r)):(e=Na(n.type,null,o,t,t.mode,r),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!(e.lanes&r)){var s=i.memoizedProps;if(n=n.compare,n=n!==null?n:Js,n(s,o)&&e.ref===t.ref)return Xo(e,t,r)}return t.flags|=1,e=gr(i,o),e.ref=t.ref,e.return=t,t.child=e}function c0(e,t,n,o,r){if(e!==null){var i=e.memoizedProps;if(Js(i,o)&&e.ref===t.ref)if(Cn=!1,t.pendingProps=o=i,(e.lanes&r)!==0)e.flags&131072&&(Cn=!0);else return t.lanes=e.lanes,Xo(e,t,r)}return Ru(e,t,n,o,r)}function d0(e,t,n){var o=t.pendingProps,r=o.children,i=e!==null?e.memoizedState:null;if(o.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},wt(Pi,In),In|=n;else{if(!(n&1073741824))return e=i!==null?i.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,wt(Pi,In),In|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},o=i!==null?i.baseLanes:n,wt(Pi,In),In|=o}else i!==null?(o=i.baseLanes|n,t.memoizedState=null):o=n,wt(Pi,In),In|=o;return hn(e,t,r,n),t.child}function u0(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Ru(e,t,n,o,r){var i=En(n)?Kr:un.current;return i=ji(t,i),zi(t,r),n=y_(e,t,n,o,i,r),o=x_(),e!==null&&!Cn?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~r,Xo(e,t,r)):(Lt&&o&&s_(t),t.flags|=1,hn(e,t,n,r),t.child)}function Ch(e,t,n,o,r){if(En(n)){var i=!0;Fa(t)}else i=!1;if(zi(t,r),t.stateNode===null)Ea(e,t),s0(t,n,o),Nu(t,n,o,r),o=!0;else if(e===null){var s=t.stateNode,l=t.memoizedProps;s.props=l;var a=s.context,u=n.contextType;typeof u=="object"&&u!==null?u=Gn(u):(u=En(n)?Kr:un.current,u=ji(t,u));var p=n.getDerivedStateFromProps,_=typeof p=="function"||typeof s.getSnapshotBeforeUpdate=="function";_||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(l!==o||a!==u)&&yh(t,s,o,u),ir=!1;var m=t.memoizedState;s.state=m,Ya(t,o,s,r),a=t.memoizedState,l!==o||m!==a||Sn.current||ir?(typeof p=="function"&&(Lu(t,n,p,o),a=t.memoizedState),(l=ir||gh(t,n,l,o,m,a,u))?(_||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(t.flags|=4194308)):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=o,t.memoizedState=a),s.props=o,s.state=a,s.context=u,o=l):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),o=!1)}else{s=t.stateNode,zm(e,t),l=t.memoizedProps,u=t.type===t.elementType?l:lo(t.type,l),s.props=u,_=t.pendingProps,m=s.context,a=n.contextType,typeof a=="object"&&a!==null?a=Gn(a):(a=En(n)?Kr:un.current,a=ji(t,a));var C=n.getDerivedStateFromProps;(p=typeof C=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(l!==_||m!==a)&&yh(t,s,o,a),ir=!1,m=t.memoizedState,s.state=m,Ya(t,o,s,r);var b=t.memoizedState;l!==_||m!==b||Sn.current||ir?(typeof C=="function"&&(Lu(t,n,C,o),b=t.memoizedState),(u=ir||gh(t,n,u,o,m,b,a)||!1)?(p||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(o,b,a),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(o,b,a)),typeof s.componentDidUpdate=="function"&&(t.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof s.componentDidUpdate!="function"||l===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),t.memoizedProps=o,t.memoizedState=b),s.props=o,s.state=b,s.context=a,o=u):(typeof s.componentDidUpdate!="function"||l===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),o=!1)}return $u(e,t,n,o,i,r)}function $u(e,t,n,o,r,i){u0(e,t);var s=(t.flags&128)!==0;if(!o&&!s)return r&&ch(t,n,!1),Xo(e,t,i);o=t.stateNode,z5.current=t;var l=s&&typeof n.getDerivedStateFromError!="function"?null:o.render();return t.flags|=1,e!==null&&s?(t.child=Ui(t,e.child,null,i),t.child=Ui(t,null,l,i)):hn(e,t,l,i),t.memoizedState=o.state,r&&ch(t,n,!0),t.child}function _0(e){var t=e.stateNode;t.pendingContext?ah(e,t.pendingContext,t.pendingContext!==t.context):t.context&&ah(e,t.context,!1),p_(e,t.containerInfo)}function Sh(e,t,n,o,r){return Hi(),a_(r),t.flags|=256,hn(e,t,n,o),t.child}var Tu={dehydrated:null,treeContext:null,retryLane:0};function Pu(e){return{baseLanes:e,cachePool:null,transitions:null}}function f0(e,t,n){var o=t.pendingProps,r=Nt.current,i=!1,s=(t.flags&128)!==0,l;if((l=s)||(l=e!==null&&e.memoizedState===null?!1:(r&2)!==0),l?(i=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(r|=1),wt(Nt,r&1),e===null)return Eu(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(s=o.children,e=o.fallback,i?(o=t.mode,i=t.child,s={mode:"hidden",children:s},!(o&1)&&i!==null?(i.childLanes=0,i.pendingProps=s):i=dc(s,o,0,null),e=qr(e,o,n,null),i.return=t,e.return=t,i.sibling=e,t.child=i,t.child.memoizedState=Pu(n),t.memoizedState=Tu,e):b_(t,s));if(r=e.memoizedState,r!==null&&(l=r.dehydrated,l!==null))return F5(e,t,s,o,l,r,n);if(i){i=o.fallback,s=t.mode,r=e.child,l=r.sibling;var a={mode:"hidden",children:o.children};return!(s&1)&&t.child!==r?(o=t.child,o.childLanes=0,o.pendingProps=a,t.deletions=null):(o=gr(r,a),o.subtreeFlags=r.subtreeFlags&14680064),l!==null?i=gr(l,i):(i=qr(i,s,n,null),i.flags|=2),i.return=t,o.return=t,o.sibling=i,t.child=o,o=i,i=t.child,s=e.child.memoizedState,s=s===null?Pu(n):{baseLanes:s.baseLanes|n,cachePool:null,transitions:s.transitions},i.memoizedState=s,i.childLanes=e.childLanes&~n,t.memoizedState=Tu,o}return i=e.child,e=i.sibling,o=gr(i,{mode:"visible",children:o.children}),!(t.mode&1)&&(o.lanes=n),o.return=t,o.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=o,t.memoizedState=null,o}function b_(e,t){return t=dc({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function ga(e,t,n,o){return o!==null&&a_(o),Ui(t,e.child,null,n),e=b_(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function F5(e,t,n,o,r,i,s){if(n)return t.flags&256?(t.flags&=-257,o=Xd(Error(G(422))),ga(e,t,s,o)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(i=o.fallback,r=t.mode,o=dc({mode:"visible",children:o.children},r,0,null),i=qr(i,r,s,null),i.flags|=2,o.return=t,i.return=t,o.sibling=i,t.child=o,t.mode&1&&Ui(t,e.child,null,s),t.child.memoizedState=Pu(s),t.memoizedState=Tu,i);if(!(t.mode&1))return ga(e,t,s,null);if(r.data==="$!"){if(o=r.nextSibling&&r.nextSibling.dataset,o)var l=o.dgst;return o=l,i=Error(G(419)),o=Xd(i,o,void 0),ga(e,t,s,o)}if(l=(s&e.childLanes)!==0,Cn||l){if(o=Qt,o!==null){switch(s&-s){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(o.suspendedLanes|s)?0:r,r!==0&&r!==i.retryLane&&(i.retryLane=r,Vo(e,r),_o(o,e,r,-1))}return L_(),o=Xd(Error(G(421))),ga(e,t,s,o)}return r.data==="$?"?(t.flags|=128,t.child=e.child,t=Z5.bind(null,e),r._reactRetry=t,null):(e=i.treeContext,Rn=fr(r.nextSibling),$n=t,Lt=!0,co=null,e!==null&&(Yn[Qn++]=jo,Yn[Qn++]=Ho,Yn[Qn++]=Jr,jo=e.id,Ho=e.overflow,Jr=t),t=b_(t,o.children),t.flags|=4096,t)}function Eh(e,t,n){e.lanes|=t;var o=e.alternate;o!==null&&(o.lanes|=t),Mu(e.return,t,n)}function Gd(e,t,n,o,r){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:o,tail:n,tailMode:r}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=o,i.tail=n,i.tailMode=r)}function p0(e,t,n){var o=t.pendingProps,r=o.revealOrder,i=o.tail;if(hn(e,t,o.children,n),o=Nt.current,o&2)o=o&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Eh(e,n,t);else if(e.tag===19)Eh(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}o&=1}if(wt(Nt,o),!(t.mode&1))t.memoizedState=null;else switch(r){case"forwards":for(n=t.child,r=null;n!==null;)e=n.alternate,e!==null&&Qa(e)===null&&(r=n),n=n.sibling;n=r,n===null?(r=t.child,t.child=null):(r=n.sibling,n.sibling=null),Gd(t,!1,r,n,i);break;case"backwards":for(n=null,r=t.child,t.child=null;r!==null;){if(e=r.alternate,e!==null&&Qa(e)===null){t.child=r;break}e=r.sibling,r.sibling=n,n=r,r=e}Gd(t,!0,n,null,i);break;case"together":Gd(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Ea(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Xo(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),ei|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(G(153));if(t.child!==null){for(e=t.child,n=gr(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=gr(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function W5(e,t,n){switch(t.tag){case 3:_0(t),Hi();break;case 5:Fm(t);break;case 1:En(t.type)&&Fa(t);break;case 4:p_(t,t.stateNode.containerInfo);break;case 10:var o=t.type._context,r=t.memoizedProps.value;wt(Ha,o._currentValue),o._currentValue=r;break;case 13:if(o=t.memoizedState,o!==null)return o.dehydrated!==null?(wt(Nt,Nt.current&1),t.flags|=128,null):n&t.child.childLanes?f0(e,t,n):(wt(Nt,Nt.current&1),e=Xo(e,t,n),e!==null?e.sibling:null);wt(Nt,Nt.current&1);break;case 19:if(o=(n&t.childLanes)!==0,e.flags&128){if(o)return p0(e,t,n);t.flags|=128}if(r=t.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),wt(Nt,Nt.current),o)break;return null;case 22:case 23:return t.lanes=0,d0(e,t,n)}return Xo(e,t,n)}var h0,Du,m0,g0;h0=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Du=function(){};m0=function(e,t,n,o){var r=e.memoizedProps;if(r!==o){e=t.stateNode,Xr(Mo.current);var i=null;switch(n){case"input":r=ou(e,r),o=ou(e,o),i=[];break;case"select":r=Rt({},r,{value:void 0}),o=Rt({},o,{value:void 0}),i=[];break;case"textarea":r=su(e,r),o=su(e,o),i=[];break;default:typeof r.onClick!="function"&&typeof o.onClick=="function"&&(e.onclick=Oa)}au(n,o);var s;n=null;for(u in r)if(!o.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var l=r[u];for(s in l)l.hasOwnProperty(s)&&(n||(n={}),n[s]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Ys.hasOwnProperty(u)?i||(i=[]):(i=i||[]).push(u,null));for(u in o){var a=o[u];if(l=r?.[u],o.hasOwnProperty(u)&&a!==l&&(a!=null||l!=null))if(u==="style")if(l){for(s in l)!l.hasOwnProperty(s)||a&&a.hasOwnProperty(s)||(n||(n={}),n[s]="");for(s in a)a.hasOwnProperty(s)&&l[s]!==a[s]&&(n||(n={}),n[s]=a[s])}else n||(i||(i=[]),i.push(u,n)),n=a;else u==="dangerouslySetInnerHTML"?(a=a?a.__html:void 0,l=l?l.__html:void 0,a!=null&&l!==a&&(i=i||[]).push(u,a)):u==="children"?typeof a!="string"&&typeof a!="number"||(i=i||[]).push(u,""+a):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Ys.hasOwnProperty(u)?(a!=null&&u==="onScroll"&&St("scroll",e),i||l===a||(i=[])):(i=i||[]).push(u,a))}n&&(i=i||[]).push("style",n);var u=i;(t.updateQueue=u)&&(t.flags|=4)}};g0=function(e,t,n,o){n!==o&&(t.flags|=4)};function Ns(e,t){if(!Lt)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var o=null;n!==null;)n.alternate!==null&&(o=n),n=n.sibling;o===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null}}function cn(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,o=0;if(t)for(var r=e.child;r!==null;)n|=r.lanes|r.childLanes,o|=r.subtreeFlags&14680064,o|=r.flags&14680064,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)n|=r.lanes|r.childLanes,o|=r.subtreeFlags,o|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=o,e.childLanes=n,t}function j5(e,t,n){var o=t.pendingProps;switch(l_(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return cn(t),null;case 1:return En(t.type)&&za(),cn(t),null;case 3:return o=t.stateNode,Yi(),Et(Sn),Et(un),m_(),o.pendingContext&&(o.context=o.pendingContext,o.pendingContext=null),(e===null||e.child===null)&&(ha(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,co!==null&&(Hu(co),co=null))),Du(e,t),cn(t),null;case 5:h_(t);var r=Xr(ol.current);if(n=t.type,e!==null&&t.stateNode!=null)m0(e,t,n,o,r),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!o){if(t.stateNode===null)throw Error(G(166));return cn(t),null}if(e=Xr(Mo.current),ha(t)){o=t.stateNode,n=t.type;var i=t.memoizedProps;switch(o[So]=t,o[tl]=i,e=(t.mode&1)!==0,n){case"dialog":St("cancel",o),St("close",o);break;case"iframe":case"object":case"embed":St("load",o);break;case"video":case"audio":for(r=0;r<Ds.length;r++)St(Ds[r],o);break;case"source":St("error",o);break;case"img":case"image":case"link":St("error",o),St("load",o);break;case"details":St("toggle",o);break;case"input":Pp(o,i),St("invalid",o);break;case"select":o._wrapperState={wasMultiple:!!i.multiple},St("invalid",o);break;case"textarea":Bp(o,i),St("invalid",o)}au(n,i),r=null;for(var s in i)if(i.hasOwnProperty(s)){var l=i[s];s==="children"?typeof l=="string"?o.textContent!==l&&(i.suppressHydrationWarning!==!0&&pa(o.textContent,l,e),r=["children",l]):typeof l=="number"&&o.textContent!==""+l&&(i.suppressHydrationWarning!==!0&&pa(o.textContent,l,e),r=["children",""+l]):Ys.hasOwnProperty(s)&&l!=null&&s==="onScroll"&&St("scroll",o)}switch(n){case"input":na(o),Dp(o,i,!0);break;case"textarea":na(o),Ap(o);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(o.onclick=Oa)}o=r,t.updateQueue=o,o!==null&&(t.flags|=4)}else{s=r.nodeType===9?r:r.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Yh(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=s.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof o.is=="string"?e=s.createElement(n,{is:o.is}):(e=s.createElement(n),n==="select"&&(s=e,o.multiple?s.multiple=!0:o.size&&(s.size=o.size))):e=s.createElementNS(e,n),e[So]=t,e[tl]=o,h0(e,t,!1,!1),t.stateNode=e;e:{switch(s=cu(n,o),n){case"dialog":St("cancel",e),St("close",e),r=o;break;case"iframe":case"object":case"embed":St("load",e),r=o;break;case"video":case"audio":for(r=0;r<Ds.length;r++)St(Ds[r],e);r=o;break;case"source":St("error",e),r=o;break;case"img":case"image":case"link":St("error",e),St("load",e),r=o;break;case"details":St("toggle",e),r=o;break;case"input":Pp(e,o),r=ou(e,o),St("invalid",e);break;case"option":r=o;break;case"select":e._wrapperState={wasMultiple:!!o.multiple},r=Rt({},o,{value:void 0}),St("invalid",e);break;case"textarea":Bp(e,o),r=su(e,o),St("invalid",e);break;default:r=o}au(n,r),l=r;for(i in l)if(l.hasOwnProperty(i)){var a=l[i];i==="style"?Xh(e,a):i==="dangerouslySetInnerHTML"?(a=a?a.__html:void 0,a!=null&&Qh(e,a)):i==="children"?typeof a=="string"?(n!=="textarea"||a!=="")&&Qs(e,a):typeof a=="number"&&Qs(e,""+a):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(Ys.hasOwnProperty(i)?a!=null&&i==="onScroll"&&St("scroll",e):a!=null&&Qu(e,i,a,s))}switch(n){case"input":na(e),Dp(e,o,!1);break;case"textarea":na(e),Ap(e);break;case"option":o.value!=null&&e.setAttribute("value",""+yr(o.value));break;case"select":e.multiple=!!o.multiple,i=o.value,i!=null?Di(e,!!o.multiple,i,!1):o.defaultValue!=null&&Di(e,!!o.multiple,o.defaultValue,!0);break;default:typeof r.onClick=="function"&&(e.onclick=Oa)}switch(n){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}}o&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return cn(t),null;case 6:if(e&&t.stateNode!=null)g0(e,t,e.memoizedProps,o);else{if(typeof o!="string"&&t.stateNode===null)throw Error(G(166));if(n=Xr(ol.current),Xr(Mo.current),ha(t)){if(o=t.stateNode,n=t.memoizedProps,o[So]=t,(i=o.nodeValue!==n)&&(e=$n,e!==null))switch(e.tag){case 3:pa(o.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&pa(o.nodeValue,n,(e.mode&1)!==0)}i&&(t.flags|=4)}else o=(n.nodeType===9?n:n.ownerDocument).createTextNode(o),o[So]=t,t.stateNode=o}return cn(t),null;case 13:if(Et(Nt),o=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(Lt&&Rn!==null&&t.mode&1&&!(t.flags&128))Dm(),Hi(),t.flags|=98560,i=!1;else if(i=ha(t),o!==null&&o.dehydrated!==null){if(e===null){if(!i)throw Error(G(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(G(317));i[So]=t}else Hi(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;cn(t),i=!1}else co!==null&&(Hu(co),co=null),i=!0;if(!i)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(o=o!==null,o!==(e!==null&&e.memoizedState!==null)&&o&&(t.child.flags|=8192,t.mode&1&&(e===null||Nt.current&1?Ht===0&&(Ht=3):L_())),t.updateQueue!==null&&(t.flags|=4),cn(t),null);case 4:return Yi(),Du(e,t),e===null&&Zs(t.stateNode.containerInfo),cn(t),null;case 10:return u_(t.type._context),cn(t),null;case 17:return En(t.type)&&za(),cn(t),null;case 19:if(Et(Nt),i=t.memoizedState,i===null)return cn(t),null;if(o=(t.flags&128)!==0,s=i.rendering,s===null)if(o)Ns(i,!1);else{if(Ht!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(s=Qa(e),s!==null){for(t.flags|=128,Ns(i,!1),o=s.updateQueue,o!==null&&(t.updateQueue=o,t.flags|=4),t.subtreeFlags=0,o=n,n=t.child;n!==null;)i=n,e=o,i.flags&=14680066,s=i.alternate,s===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=s.childLanes,i.lanes=s.lanes,i.child=s.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=s.memoizedProps,i.memoizedState=s.memoizedState,i.updateQueue=s.updateQueue,i.type=s.type,e=s.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return wt(Nt,Nt.current&1|2),t.child}e=e.sibling}i.tail!==null&&At()>Vi&&(t.flags|=128,o=!0,Ns(i,!1),t.lanes=4194304)}else{if(!o)if(e=Qa(s),e!==null){if(t.flags|=128,o=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Ns(i,!0),i.tail===null&&i.tailMode==="hidden"&&!s.alternate&&!Lt)return cn(t),null}else 2*At()-i.renderingStartTime>Vi&&n!==1073741824&&(t.flags|=128,o=!0,Ns(i,!1),t.lanes=4194304);i.isBackwards?(s.sibling=t.child,t.child=s):(n=i.last,n!==null?n.sibling=s:t.child=s,i.last=s)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=At(),t.sibling=null,n=Nt.current,wt(Nt,o?n&1|2:n&1),t):(cn(t),null);case 22:case 23:return M_(),o=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==o&&(t.flags|=8192),o&&t.mode&1?In&1073741824&&(cn(t),t.subtreeFlags&6&&(t.flags|=8192)):cn(t),null;case 24:return null;case 25:return null}throw Error(G(156,t.tag))}function H5(e,t){switch(l_(t),t.tag){case 1:return En(t.type)&&za(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Yi(),Et(Sn),Et(un),m_(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return h_(t),null;case 13:if(Et(Nt),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(G(340));Hi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Et(Nt),null;case 4:return Yi(),null;case 10:return u_(t.type._context),null;case 22:case 23:return M_(),null;case 24:return null;default:return null}}var ya=!1,dn=!1,U5=typeof WeakSet=="function"?WeakSet:Set,se=null;function Ti(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(o){Pt(e,t,o)}else n.current=null}function Bu(e,t,n){try{n()}catch(o){Pt(e,t,o)}}var Mh=!1;function Y5(e,t){if(xu=Da,e=bm(),i_(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var o=n.getSelection&&n.getSelection();if(o&&o.rangeCount!==0){n=o.anchorNode;var r=o.anchorOffset,i=o.focusNode;o=o.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var s=0,l=-1,a=-1,u=0,p=0,_=e,m=null;t:for(;;){for(var C;_!==n||r!==0&&_.nodeType!==3||(l=s+r),_!==i||o!==0&&_.nodeType!==3||(a=s+o),_.nodeType===3&&(s+=_.nodeValue.length),(C=_.firstChild)!==null;)m=_,_=C;for(;;){if(_===e)break t;if(m===n&&++u===r&&(l=s),m===i&&++p===o&&(a=s),(C=_.nextSibling)!==null)break;_=m,m=_.parentNode}_=C}n=l===-1||a===-1?null:{start:l,end:a}}else n=null}n=n||{start:0,end:0}}else n=null;for(vu={focusedElem:e,selectionRange:n},Da=!1,se=t;se!==null;)if(t=se,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,se=e;else for(;se!==null;){t=se;try{var b=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(b!==null){var I=b.memoizedProps,M=b.memoizedState,y=t.stateNode,w=y.getSnapshotBeforeUpdate(t.elementType===t.type?I:lo(t.type,I),M);y.__reactInternalSnapshotBeforeUpdate=w}break;case 3:var h=t.stateNode.containerInfo;h.nodeType===1?h.textContent="":h.nodeType===9&&h.documentElement&&h.removeChild(h.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(G(163))}}catch(g){Pt(t,t.return,g)}if(e=t.sibling,e!==null){e.return=t.return,se=e;break}se=t.return}return b=Mh,Mh=!1,b}function js(e,t,n){var o=t.updateQueue;if(o=o!==null?o.lastEffect:null,o!==null){var r=o=o.next;do{if((r.tag&e)===e){var i=r.destroy;r.destroy=void 0,i!==void 0&&Bu(t,n,i)}r=r.next}while(r!==o)}}function ac(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var o=n.create;n.destroy=o()}n=n.next}while(n!==t)}}function Au(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function y0(e){var t=e.alternate;t!==null&&(e.alternate=null,y0(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[So],delete t[tl],delete t[ku],delete t[M5],delete t[L5])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function x0(e){return e.tag===5||e.tag===3||e.tag===4}function Lh(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||x0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ou(e,t,n){var o=e.tag;if(o===5||o===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Oa));else if(o!==4&&(e=e.child,e!==null))for(Ou(e,t,n),e=e.sibling;e!==null;)Ou(e,t,n),e=e.sibling}function zu(e,t,n){var o=e.tag;if(o===5||o===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(o!==4&&(e=e.child,e!==null))for(zu(e,t,n),e=e.sibling;e!==null;)zu(e,t,n),e=e.sibling}var Kt=null,ao=!1;function or(e,t,n){for(n=n.child;n!==null;)v0(e,t,n),n=n.sibling}function v0(e,t,n){if(Eo&&typeof Eo.onCommitFiberUnmount=="function")try{Eo.onCommitFiberUnmount(ec,n)}catch{}switch(n.tag){case 5:dn||Ti(n,t);case 6:var o=Kt,r=ao;Kt=null,or(e,t,n),Kt=o,ao=r,Kt!==null&&(ao?(e=Kt,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):Kt.removeChild(n.stateNode));break;case 18:Kt!==null&&(ao?(e=Kt,n=n.stateNode,e.nodeType===8?jd(e.parentNode,n):e.nodeType===1&&jd(e,n),qs(e)):jd(Kt,n.stateNode));break;case 4:o=Kt,r=ao,Kt=n.stateNode.containerInfo,ao=!0,or(e,t,n),Kt=o,ao=r;break;case 0:case 11:case 14:case 15:if(!dn&&(o=n.updateQueue,o!==null&&(o=o.lastEffect,o!==null))){r=o=o.next;do{var i=r,s=i.destroy;i=i.tag,s!==void 0&&(i&2||i&4)&&Bu(n,t,s),r=r.next}while(r!==o)}or(e,t,n);break;case 1:if(!dn&&(Ti(n,t),o=n.stateNode,typeof o.componentWillUnmount=="function"))try{o.props=n.memoizedProps,o.state=n.memoizedState,o.componentWillUnmount()}catch(l){Pt(n,t,l)}or(e,t,n);break;case 21:or(e,t,n);break;case 22:n.mode&1?(dn=(o=dn)||n.memoizedState!==null,or(e,t,n),dn=o):or(e,t,n);break;default:or(e,t,n)}}function Nh(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new U5),t.forEach(function(o){var r=e2.bind(null,e,o);n.has(o)||(n.add(o),o.then(r,r))})}}function so(e,t){var n=t.deletions;if(n!==null)for(var o=0;o<n.length;o++){var r=n[o];try{var i=e,s=t,l=s;e:for(;l!==null;){switch(l.tag){case 5:Kt=l.stateNode,ao=!1;break e;case 3:Kt=l.stateNode.containerInfo,ao=!0;break e;case 4:Kt=l.stateNode.containerInfo,ao=!0;break e}l=l.return}if(Kt===null)throw Error(G(160));v0(i,s,r),Kt=null,ao=!1;var a=r.alternate;a!==null&&(a.return=null),r.return=null}catch(u){Pt(r,t,u)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)w0(t,e),t=t.sibling}function w0(e,t){var n=e.alternate,o=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(so(t,e),ko(e),o&4){try{js(3,e,e.return),ac(3,e)}catch(I){Pt(e,e.return,I)}try{js(5,e,e.return)}catch(I){Pt(e,e.return,I)}}break;case 1:so(t,e),ko(e),o&512&&n!==null&&Ti(n,n.return);break;case 5:if(so(t,e),ko(e),o&512&&n!==null&&Ti(n,n.return),e.flags&32){var r=e.stateNode;try{Qs(r,"")}catch(I){Pt(e,e.return,I)}}if(o&4&&(r=e.stateNode,r!=null)){var i=e.memoizedProps,s=n!==null?n.memoizedProps:i,l=e.type,a=e.updateQueue;if(e.updateQueue=null,a!==null)try{l==="input"&&i.type==="radio"&&i.name!=null&&Hh(r,i),cu(l,s);var u=cu(l,i);for(s=0;s<a.length;s+=2){var p=a[s],_=a[s+1];p==="style"?Xh(r,_):p==="dangerouslySetInnerHTML"?Qh(r,_):p==="children"?Qs(r,_):Qu(r,p,_,u)}switch(l){case"input":ru(r,i);break;case"textarea":Uh(r,i);break;case"select":var m=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!i.multiple;var C=i.value;C!=null?Di(r,!!i.multiple,C,!1):m!==!!i.multiple&&(i.defaultValue!=null?Di(r,!!i.multiple,i.defaultValue,!0):Di(r,!!i.multiple,i.multiple?[]:"",!1))}r[tl]=i}catch(I){Pt(e,e.return,I)}}break;case 6:if(so(t,e),ko(e),o&4){if(e.stateNode===null)throw Error(G(162));r=e.stateNode,i=e.memoizedProps;try{r.nodeValue=i}catch(I){Pt(e,e.return,I)}}break;case 3:if(so(t,e),ko(e),o&4&&n!==null&&n.memoizedState.isDehydrated)try{qs(t.containerInfo)}catch(I){Pt(e,e.return,I)}break;case 4:so(t,e),ko(e);break;case 13:so(t,e),ko(e),r=e.child,r.flags&8192&&(i=r.memoizedState!==null,r.stateNode.isHidden=i,!i||r.alternate!==null&&r.alternate.memoizedState!==null||(S_=At())),o&4&&Nh(e);break;case 22:if(p=n!==null&&n.memoizedState!==null,e.mode&1?(dn=(u=dn)||p,so(t,e),dn=u):so(t,e),ko(e),o&8192){if(u=e.memoizedState!==null,(e.stateNode.isHidden=u)&&!p&&e.mode&1)for(se=e,p=e.child;p!==null;){for(_=se=p;se!==null;){switch(m=se,C=m.child,m.tag){case 0:case 11:case 14:case 15:js(4,m,m.return);break;case 1:Ti(m,m.return);var b=m.stateNode;if(typeof b.componentWillUnmount=="function"){o=m,n=m.return;try{t=o,b.props=t.memoizedProps,b.state=t.memoizedState,b.componentWillUnmount()}catch(I){Pt(o,n,I)}}break;case 5:Ti(m,m.return);break;case 22:if(m.memoizedState!==null){Rh(_);continue}}C!==null?(C.return=m,se=C):Rh(_)}p=p.sibling}e:for(p=null,_=e;;){if(_.tag===5){if(p===null){p=_;try{r=_.stateNode,u?(i=r.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(l=_.stateNode,a=_.memoizedProps.style,s=a!=null&&a.hasOwnProperty("display")?a.display:null,l.style.display=Vh("display",s))}catch(I){Pt(e,e.return,I)}}}else if(_.tag===6){if(p===null)try{_.stateNode.nodeValue=u?"":_.memoizedProps}catch(I){Pt(e,e.return,I)}}else if((_.tag!==22&&_.tag!==23||_.memoizedState===null||_===e)&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===e)break e;for(;_.sibling===null;){if(_.return===null||_.return===e)break e;p===_&&(p=null),_=_.return}p===_&&(p=null),_.sibling.return=_.return,_=_.sibling}}break;case 19:so(t,e),ko(e),o&4&&Nh(e);break;case 21:break;default:so(t,e),ko(e)}}function ko(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(x0(n)){var o=n;break e}n=n.return}throw Error(G(160))}switch(o.tag){case 5:var r=o.stateNode;o.flags&32&&(Qs(r,""),o.flags&=-33);var i=Lh(e);zu(e,i,r);break;case 3:case 4:var s=o.stateNode.containerInfo,l=Lh(e);Ou(e,l,s);break;default:throw Error(G(161))}}catch(a){Pt(e,e.return,a)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Q5(e,t,n){se=e,b0(e,t,n)}function b0(e,t,n){for(var o=(e.mode&1)!==0;se!==null;){var r=se,i=r.child;if(r.tag===22&&o){var s=r.memoizedState!==null||ya;if(!s){var l=r.alternate,a=l!==null&&l.memoizedState!==null||dn;l=ya;var u=dn;if(ya=s,(dn=a)&&!u)for(se=r;se!==null;)s=se,a=s.child,s.tag===22&&s.memoizedState!==null?$h(r):a!==null?(a.return=s,se=a):$h(r);for(;i!==null;)se=i,b0(i,t,n),i=i.sibling;se=r,ya=l,dn=u}Ih(e,t,n)}else r.subtreeFlags&8772&&i!==null?(i.return=r,se=i):Ih(e,t,n)}}function Ih(e){for(;se!==null;){var t=se;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:dn||ac(5,t);break;case 1:var o=t.stateNode;if(t.flags&4&&!dn)if(n===null)o.componentDidMount();else{var r=t.elementType===t.type?n.memoizedProps:lo(t.type,n.memoizedProps);o.componentDidUpdate(r,n.memoizedState,o.__reactInternalSnapshotBeforeUpdate)}var i=t.updateQueue;i!==null&&ph(t,i,o);break;case 3:var s=t.updateQueue;if(s!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}ph(t,s,n)}break;case 5:var l=t.stateNode;if(n===null&&t.flags&4){n=l;var a=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break;case"img":a.src&&(n.src=a.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var u=t.alternate;if(u!==null){var p=u.memoizedState;if(p!==null){var _=p.dehydrated;_!==null&&qs(_)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(G(163))}dn||t.flags&512&&Au(t)}catch(m){Pt(t,t.return,m)}}if(t===e){se=null;break}if(n=t.sibling,n!==null){n.return=t.return,se=n;break}se=t.return}}function Rh(e){for(;se!==null;){var t=se;if(t===e){se=null;break}var n=t.sibling;if(n!==null){n.return=t.return,se=n;break}se=t.return}}function $h(e){for(;se!==null;){var t=se;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{ac(4,t)}catch(a){Pt(t,n,a)}break;case 1:var o=t.stateNode;if(typeof o.componentDidMount=="function"){var r=t.return;try{o.componentDidMount()}catch(a){Pt(t,r,a)}}var i=t.return;try{Au(t)}catch(a){Pt(t,i,a)}break;case 5:var s=t.return;try{Au(t)}catch(a){Pt(t,s,a)}}}catch(a){Pt(t,t.return,a)}if(t===e){se=null;break}var l=t.sibling;if(l!==null){l.return=t.return,se=l;break}se=t.return}}var V5=Math.ceil,Ga=Go.ReactCurrentDispatcher,k_=Go.ReactCurrentOwner,Xn=Go.ReactCurrentBatchConfig,Ge=0,Qt=null,zt=null,Jt=0,In=0,Pi=wr(0),Ht=0,ll=null,ei=0,cc=0,C_=0,Hs=null,kn=null,S_=0,Vi=1/0,Fo=null,qa=!1,Fu=null,hr=null,xa=!1,cr=null,Ka=0,Us=0,Wu=null,Ma=-1,La=0;function mn(){return Ge&6?At():Ma!==-1?Ma:Ma=At()}function mr(e){return e.mode&1?Ge&2&&Jt!==0?Jt&-Jt:I5.transition!==null?(La===0&&(La=sm()),La):(e=ut,e!==0||(e=window.event,e=e===void 0?16:fm(e.type)),e):1}function _o(e,t,n,o){if(50<Us)throw Us=0,Wu=null,Error(G(185));al(e,n,o),(!(Ge&2)||e!==Qt)&&(e===Qt&&(!(Ge&2)&&(cc|=n),Ht===4&&lr(e,Jt)),Mn(e,o),n===1&&Ge===0&&!(t.mode&1)&&(Vi=At()+500,ic&&br()))}function Mn(e,t){var n=e.callbackNode;$y(e,t);var o=Pa(e,e===Qt?Jt:0);if(o===0)n!==null&&Fp(n),e.callbackNode=null,e.callbackPriority=0;else if(t=o&-o,e.callbackPriority!==t){if(n!=null&&Fp(n),t===1)e.tag===0?N5(Th.bind(null,e)):$m(Th.bind(null,e)),S5(function(){!(Ge&6)&&br()}),n=null;else{switch(lm(o)){case 1:n=Ku;break;case 4:n=rm;break;case 16:n=Ta;break;case 536870912:n=im;break;default:n=Ta}n=I0(n,k0.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function k0(e,t){if(Ma=-1,La=0,Ge&6)throw Error(G(327));var n=e.callbackNode;if(Fi()&&e.callbackNode!==n)return null;var o=Pa(e,e===Qt?Jt:0);if(o===0)return null;if(o&30||o&e.expiredLanes||t)t=Ja(e,o);else{t=o;var r=Ge;Ge|=2;var i=S0();(Qt!==e||Jt!==t)&&(Fo=null,Vi=At()+500,Gr(e,t));do try{q5();break}catch(l){C0(e,l)}while(!0);d_(),Ga.current=i,Ge=r,zt!==null?t=0:(Qt=null,Jt=0,t=Ht)}if(t!==0){if(t===2&&(r=pu(e),r!==0&&(o=r,t=ju(e,r))),t===1)throw n=ll,Gr(e,0),lr(e,o),Mn(e,At()),n;if(t===6)lr(e,o);else{if(r=e.current.alternate,!(o&30)&&!X5(r)&&(t=Ja(e,o),t===2&&(i=pu(e),i!==0&&(o=i,t=ju(e,i))),t===1))throw n=ll,Gr(e,0),lr(e,o),Mn(e,At()),n;switch(e.finishedWork=r,e.finishedLanes=o,t){case 0:case 1:throw Error(G(345));case 2:Yr(e,kn,Fo);break;case 3:if(lr(e,o),(o&130023424)===o&&(t=S_+500-At(),10<t)){if(Pa(e,0)!==0)break;if(r=e.suspendedLanes,(r&o)!==o){mn(),e.pingedLanes|=e.suspendedLanes&r;break}e.timeoutHandle=bu(Yr.bind(null,e,kn,Fo),t);break}Yr(e,kn,Fo);break;case 4:if(lr(e,o),(o&4194240)===o)break;for(t=e.eventTimes,r=-1;0<o;){var s=31-uo(o);i=1<<s,s=t[s],s>r&&(r=s),o&=~i}if(o=r,o=At()-o,o=(120>o?120:480>o?480:1080>o?1080:1920>o?1920:3e3>o?3e3:4320>o?4320:1960*V5(o/1960))-o,10<o){e.timeoutHandle=bu(Yr.bind(null,e,kn,Fo),o);break}Yr(e,kn,Fo);break;case 5:Yr(e,kn,Fo);break;default:throw Error(G(329))}}}return Mn(e,At()),e.callbackNode===n?k0.bind(null,e):null}function ju(e,t){var n=Hs;return e.current.memoizedState.isDehydrated&&(Gr(e,t).flags|=256),e=Ja(e,t),e!==2&&(t=kn,kn=n,t!==null&&Hu(t)),e}function Hu(e){kn===null?kn=e:kn.push.apply(kn,e)}function X5(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var o=0;o<n.length;o++){var r=n[o],i=r.getSnapshot;r=r.value;try{if(!fo(i(),r))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function lr(e,t){for(t&=~C_,t&=~cc,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-uo(t),o=1<<n;e[n]=-1,t&=~o}}function Th(e){if(Ge&6)throw Error(G(327));Fi();var t=Pa(e,0);if(!(t&1))return Mn(e,At()),null;var n=Ja(e,t);if(e.tag!==0&&n===2){var o=pu(e);o!==0&&(t=o,n=ju(e,o))}if(n===1)throw n=ll,Gr(e,0),lr(e,t),Mn(e,At()),n;if(n===6)throw Error(G(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Yr(e,kn,Fo),Mn(e,At()),null}function E_(e,t){var n=Ge;Ge|=1;try{return e(t)}finally{Ge=n,Ge===0&&(Vi=At()+500,ic&&br())}}function ti(e){cr!==null&&cr.tag===0&&!(Ge&6)&&Fi();var t=Ge;Ge|=1;var n=Xn.transition,o=ut;try{if(Xn.transition=null,ut=1,e)return e()}finally{ut=o,Xn.transition=n,Ge=t,!(Ge&6)&&br()}}function M_(){In=Pi.current,Et(Pi)}function Gr(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,C5(n)),zt!==null)for(n=zt.return;n!==null;){var o=n;switch(l_(o),o.tag){case 1:o=o.type.childContextTypes,o!=null&&za();break;case 3:Yi(),Et(Sn),Et(un),m_();break;case 5:h_(o);break;case 4:Yi();break;case 13:Et(Nt);break;case 19:Et(Nt);break;case 10:u_(o.type._context);break;case 22:case 23:M_()}n=n.return}if(Qt=e,zt=e=gr(e.current,null),Jt=In=t,Ht=0,ll=null,C_=cc=ei=0,kn=Hs=null,Vr!==null){for(t=0;t<Vr.length;t++)if(n=Vr[t],o=n.interleaved,o!==null){n.interleaved=null;var r=o.next,i=n.pending;if(i!==null){var s=i.next;i.next=r,o.next=s}n.pending=o}Vr=null}return e}function C0(e,t){do{var n=zt;try{if(d_(),Ca.current=Xa,Va){for(var o=It.memoizedState;o!==null;){var r=o.queue;r!==null&&(r.pending=null),o=o.next}Va=!1}if(Zr=0,Yt=jt=It=null,Ws=!1,rl=0,k_.current=null,n===null||n.return===null){Ht=1,ll=t,zt=null;break}e:{var i=e,s=n.return,l=n,a=t;if(t=Jt,l.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){var u=a,p=l,_=p.tag;if(!(p.mode&1)&&(_===0||_===11||_===15)){var m=p.alternate;m?(p.updateQueue=m.updateQueue,p.memoizedState=m.memoizedState,p.lanes=m.lanes):(p.updateQueue=null,p.memoizedState=null)}var C=vh(s);if(C!==null){C.flags&=-257,wh(C,s,l,i,t),C.mode&1&&xh(i,u,t),t=C,a=u;var b=t.updateQueue;if(b===null){var I=new Set;I.add(a),t.updateQueue=I}else b.add(a);break e}else{if(!(t&1)){xh(i,u,t),L_();break e}a=Error(G(426))}}else if(Lt&&l.mode&1){var M=vh(s);if(M!==null){!(M.flags&65536)&&(M.flags|=256),wh(M,s,l,i,t),a_(Qi(a,l));break e}}i=a=Qi(a,l),Ht!==4&&(Ht=2),Hs===null?Hs=[i]:Hs.push(i),i=s;do{switch(i.tag){case 3:i.flags|=65536,t&=-t,i.lanes|=t;var y=l0(i,a,t);fh(i,y);break e;case 1:l=a;var w=i.type,h=i.stateNode;if(!(i.flags&128)&&(typeof w.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(hr===null||!hr.has(h)))){i.flags|=65536,t&=-t,i.lanes|=t;var g=a0(i,l,t);fh(i,g);break e}}i=i.return}while(i!==null)}M0(n)}catch(A){t=A,zt===n&&n!==null&&(zt=n=n.return);continue}break}while(!0)}function S0(){var e=Ga.current;return Ga.current=Xa,e===null?Xa:e}function L_(){(Ht===0||Ht===3||Ht===2)&&(Ht=4),Qt===null||!(ei&268435455)&&!(cc&268435455)||lr(Qt,Jt)}function Ja(e,t){var n=Ge;Ge|=2;var o=S0();(Qt!==e||Jt!==t)&&(Fo=null,Gr(e,t));do try{G5();break}catch(r){C0(e,r)}while(!0);if(d_(),Ge=n,Ga.current=o,zt!==null)throw Error(G(261));return Qt=null,Jt=0,Ht}function G5(){for(;zt!==null;)E0(zt)}function q5(){for(;zt!==null&&!ky();)E0(zt)}function E0(e){var t=N0(e.alternate,e,In);e.memoizedProps=e.pendingProps,t===null?M0(e):zt=t,k_.current=null}function M0(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=H5(n,t),n!==null){n.flags&=32767,zt=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Ht=6,zt=null;return}}else if(n=j5(n,t,In),n!==null){zt=n;return}if(t=t.sibling,t!==null){zt=t;return}zt=t=e}while(t!==null);Ht===0&&(Ht=5)}function Yr(e,t,n){var o=ut,r=Xn.transition;try{Xn.transition=null,ut=1,K5(e,t,n,o)}finally{Xn.transition=r,ut=o}return null}function K5(e,t,n,o){do Fi();while(cr!==null);if(Ge&6)throw Error(G(327));n=e.finishedWork;var r=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(G(177));e.callbackNode=null,e.callbackPriority=0;var i=n.lanes|n.childLanes;if(Ty(e,i),e===Qt&&(zt=Qt=null,Jt=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||xa||(xa=!0,I0(Ta,function(){return Fi(),null})),i=(n.flags&15990)!==0,n.subtreeFlags&15990||i){i=Xn.transition,Xn.transition=null;var s=ut;ut=1;var l=Ge;Ge|=4,k_.current=null,Y5(e,n),w0(n,e),x5(vu),Da=!!xu,vu=xu=null,e.current=n,Q5(n,e,r),Cy(),Ge=l,ut=s,Xn.transition=i}else e.current=n;if(xa&&(xa=!1,cr=e,Ka=r),i=e.pendingLanes,i===0&&(hr=null),My(n.stateNode,o),Mn(e,At()),t!==null)for(o=e.onRecoverableError,n=0;n<t.length;n++)r=t[n],o(r.value,{componentStack:r.stack,digest:r.digest});if(qa)throw qa=!1,e=Fu,Fu=null,e;return Ka&1&&e.tag!==0&&Fi(),i=e.pendingLanes,i&1?e===Wu?Us++:(Us=0,Wu=e):Us=0,br(),null}function Fi(){if(cr!==null){var e=lm(Ka),t=Xn.transition,n=ut;try{if(Xn.transition=null,ut=16>e?16:e,cr===null)var o=!1;else{if(e=cr,cr=null,Ka=0,Ge&6)throw Error(G(331));var r=Ge;for(Ge|=4,se=e.current;se!==null;){var i=se,s=i.child;if(se.flags&16){var l=i.deletions;if(l!==null){for(var a=0;a<l.length;a++){var u=l[a];for(se=u;se!==null;){var p=se;switch(p.tag){case 0:case 11:case 15:js(8,p,i)}var _=p.child;if(_!==null)_.return=p,se=_;else for(;se!==null;){p=se;var m=p.sibling,C=p.return;if(y0(p),p===u){se=null;break}if(m!==null){m.return=C,se=m;break}se=C}}}var b=i.alternate;if(b!==null){var I=b.child;if(I!==null){b.child=null;do{var M=I.sibling;I.sibling=null,I=M}while(I!==null)}}se=i}}if(i.subtreeFlags&2064&&s!==null)s.return=i,se=s;else e:for(;se!==null;){if(i=se,i.flags&2048)switch(i.tag){case 0:case 11:case 15:js(9,i,i.return)}var y=i.sibling;if(y!==null){y.return=i.return,se=y;break e}se=i.return}}var w=e.current;for(se=w;se!==null;){s=se;var h=s.child;if(s.subtreeFlags&2064&&h!==null)h.return=s,se=h;else e:for(s=w;se!==null;){if(l=se,l.flags&2048)try{switch(l.tag){case 0:case 11:case 15:ac(9,l)}}catch(A){Pt(l,l.return,A)}if(l===s){se=null;break e}var g=l.sibling;if(g!==null){g.return=l.return,se=g;break e}se=l.return}}if(Ge=r,br(),Eo&&typeof Eo.onPostCommitFiberRoot=="function")try{Eo.onPostCommitFiberRoot(ec,e)}catch{}o=!0}return o}finally{ut=n,Xn.transition=t}}return!1}function Ph(e,t,n){t=Qi(n,t),t=l0(e,t,1),e=pr(e,t,1),t=mn(),e!==null&&(al(e,1,t),Mn(e,t))}function Pt(e,t,n){if(e.tag===3)Ph(e,e,n);else for(;t!==null;){if(t.tag===3){Ph(t,e,n);break}else if(t.tag===1){var o=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(hr===null||!hr.has(o))){e=Qi(n,e),e=a0(t,e,1),t=pr(t,e,1),e=mn(),t!==null&&(al(t,1,e),Mn(t,e));break}}t=t.return}}function J5(e,t,n){var o=e.pingCache;o!==null&&o.delete(t),t=mn(),e.pingedLanes|=e.suspendedLanes&n,Qt===e&&(Jt&n)===n&&(Ht===4||Ht===3&&(Jt&130023424)===Jt&&500>At()-S_?Gr(e,0):C_|=n),Mn(e,t)}function L0(e,t){t===0&&(e.mode&1?(t=ia,ia<<=1,!(ia&130023424)&&(ia=4194304)):t=1);var n=mn();e=Vo(e,t),e!==null&&(al(e,t,n),Mn(e,n))}function Z5(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),L0(e,n)}function e2(e,t){var n=0;switch(e.tag){case 13:var o=e.stateNode,r=e.memoizedState;r!==null&&(n=r.retryLane);break;case 19:o=e.stateNode;break;default:throw Error(G(314))}o!==null&&o.delete(t),L0(e,n)}var N0;N0=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||Sn.current)Cn=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return Cn=!1,W5(e,t,n);Cn=!!(e.flags&131072)}else Cn=!1,Lt&&t.flags&1048576&&Tm(t,ja,t.index);switch(t.lanes=0,t.tag){case 2:var o=t.type;Ea(e,t),e=t.pendingProps;var r=ji(t,un.current);zi(t,n),r=y_(null,t,o,e,r,n);var i=x_();return t.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,En(o)?(i=!0,Fa(t)):i=!1,t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,f_(t),r.updater=lc,t.stateNode=r,r._reactInternals=t,Nu(t,o,e,n),t=$u(null,t,o,!0,i,n)):(t.tag=0,Lt&&i&&s_(t),hn(null,t,r,n),t=t.child),t;case 16:o=t.elementType;e:{switch(Ea(e,t),e=t.pendingProps,r=o._init,o=r(o._payload),t.type=o,r=t.tag=n2(o),e=lo(o,e),r){case 0:t=Ru(null,t,o,e,n);break e;case 1:t=Ch(null,t,o,e,n);break e;case 11:t=bh(null,t,o,e,n);break e;case 14:t=kh(null,t,o,lo(o.type,e),n);break e}throw Error(G(306,o,""))}return t;case 0:return o=t.type,r=t.pendingProps,r=t.elementType===o?r:lo(o,r),Ru(e,t,o,r,n);case 1:return o=t.type,r=t.pendingProps,r=t.elementType===o?r:lo(o,r),Ch(e,t,o,r,n);case 3:e:{if(_0(t),e===null)throw Error(G(387));o=t.pendingProps,i=t.memoizedState,r=i.element,zm(e,t),Ya(t,o,null,n);var s=t.memoizedState;if(o=s.element,i.isDehydrated)if(i={element:o,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){r=Qi(Error(G(423)),t),t=Sh(e,t,o,n,r);break e}else if(o!==r){r=Qi(Error(G(424)),t),t=Sh(e,t,o,n,r);break e}else for(Rn=fr(t.stateNode.containerInfo.firstChild),$n=t,Lt=!0,co=null,n=Am(t,null,o,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Hi(),o===r){t=Xo(e,t,n);break e}hn(e,t,o,n)}t=t.child}return t;case 5:return Fm(t),e===null&&Eu(t),o=t.type,r=t.pendingProps,i=e!==null?e.memoizedProps:null,s=r.children,wu(o,r)?s=null:i!==null&&wu(o,i)&&(t.flags|=32),u0(e,t),hn(e,t,s,n),t.child;case 6:return e===null&&Eu(t),null;case 13:return f0(e,t,n);case 4:return p_(t,t.stateNode.containerInfo),o=t.pendingProps,e===null?t.child=Ui(t,null,o,n):hn(e,t,o,n),t.child;case 11:return o=t.type,r=t.pendingProps,r=t.elementType===o?r:lo(o,r),bh(e,t,o,r,n);case 7:return hn(e,t,t.pendingProps,n),t.child;case 8:return hn(e,t,t.pendingProps.children,n),t.child;case 12:return hn(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(o=t.type._context,r=t.pendingProps,i=t.memoizedProps,s=r.value,wt(Ha,o._currentValue),o._currentValue=s,i!==null)if(fo(i.value,s)){if(i.children===r.children&&!Sn.current){t=Xo(e,t,n);break e}}else for(i=t.child,i!==null&&(i.return=t);i!==null;){var l=i.dependencies;if(l!==null){s=i.child;for(var a=l.firstContext;a!==null;){if(a.context===o){if(i.tag===1){a=Uo(-1,n&-n),a.tag=2;var u=i.updateQueue;if(u!==null){u=u.shared;var p=u.pending;p===null?a.next=a:(a.next=p.next,p.next=a),u.pending=a}}i.lanes|=n,a=i.alternate,a!==null&&(a.lanes|=n),Mu(i.return,n,t),l.lanes|=n;break}a=a.next}}else if(i.tag===10)s=i.type===t.type?null:i.child;else if(i.tag===18){if(s=i.return,s===null)throw Error(G(341));s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),Mu(s,n,t),s=i.sibling}else s=i.child;if(s!==null)s.return=i;else for(s=i;s!==null;){if(s===t){s=null;break}if(i=s.sibling,i!==null){i.return=s.return,s=i;break}s=s.return}i=s}hn(e,t,r.children,n),t=t.child}return t;case 9:return r=t.type,o=t.pendingProps.children,zi(t,n),r=Gn(r),o=o(r),t.flags|=1,hn(e,t,o,n),t.child;case 14:return o=t.type,r=lo(o,t.pendingProps),r=lo(o.type,r),kh(e,t,o,r,n);case 15:return c0(e,t,t.type,t.pendingProps,n);case 17:return o=t.type,r=t.pendingProps,r=t.elementType===o?r:lo(o,r),Ea(e,t),t.tag=1,En(o)?(e=!0,Fa(t)):e=!1,zi(t,n),s0(t,o,r),Nu(t,o,r,n),$u(null,t,o,!0,e,n);case 19:return p0(e,t,n);case 22:return d0(e,t,n)}throw Error(G(156,t.tag))};function I0(e,t){return om(e,t)}function t2(e,t,n,o){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Vn(e,t,n,o){return new t2(e,t,n,o)}function N_(e){return e=e.prototype,!(!e||!e.isReactComponent)}function n2(e){if(typeof e=="function")return N_(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Xu)return 11;if(e===Gu)return 14}return 2}function gr(e,t){var n=e.alternate;return n===null?(n=Vn(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Na(e,t,n,o,r,i){var s=2;if(o=e,typeof e=="function")N_(e)&&(s=1);else if(typeof e=="string")s=5;else e:switch(e){case Ci:return qr(n.children,r,i,t);case Vu:s=8,r|=8;break;case Zd:return e=Vn(12,n,t,r|2),e.elementType=Zd,e.lanes=i,e;case eu:return e=Vn(13,n,t,r),e.elementType=eu,e.lanes=i,e;case tu:return e=Vn(19,n,t,r),e.elementType=tu,e.lanes=i,e;case Fh:return dc(n,r,i,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Oh:s=10;break e;case zh:s=9;break e;case Xu:s=11;break e;case Gu:s=14;break e;case rr:s=16,o=null;break e}throw Error(G(130,e==null?e:typeof e,""))}return t=Vn(s,n,t,r),t.elementType=e,t.type=o,t.lanes=i,t}function qr(e,t,n,o){return e=Vn(7,e,o,t),e.lanes=n,e}function dc(e,t,n,o){return e=Vn(22,e,o,t),e.elementType=Fh,e.lanes=n,e.stateNode={isHidden:!1},e}function qd(e,t,n){return e=Vn(6,e,null,t),e.lanes=n,e}function Kd(e,t,n){return t=Vn(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function o2(e,t,n,o,r){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Pd(0),this.expirationTimes=Pd(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Pd(0),this.identifierPrefix=o,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function I_(e,t,n,o,r,i,s,l,a){return e=new o2(e,t,n,l,a),t===1?(t=1,i===!0&&(t|=8)):t=0,i=Vn(3,null,null,t),e.current=i,i.stateNode=e,i.memoizedState={element:o,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},f_(i),e}function r2(e,t,n){var o=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ki,key:o==null?null:""+o,children:e,containerInfo:t,implementation:n}}function R0(e){if(!e)return xr;e=e._reactInternals;e:{if(oi(e)!==e||e.tag!==1)throw Error(G(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(En(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(G(171))}if(e.tag===1){var n=e.type;if(En(n))return Rm(e,n,t)}return t}function $0(e,t,n,o,r,i,s,l,a){return e=I_(n,o,!0,e,r,i,s,l,a),e.context=R0(null),n=e.current,o=mn(),r=mr(n),i=Uo(o,r),i.callback=t??null,pr(n,i,r),e.current.lanes=r,al(e,r,o),Mn(e,o),e}function uc(e,t,n,o){var r=t.current,i=mn(),s=mr(r);return n=R0(n),t.context===null?t.context=n:t.pendingContext=n,t=Uo(i,s),t.payload={element:e},o=o===void 0?null:o,o!==null&&(t.callback=o),e=pr(r,t,s),e!==null&&(_o(e,r,s,i),ka(e,r,s)),s}function Za(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Dh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function R_(e,t){Dh(e,t),(e=e.alternate)&&Dh(e,t)}function i2(){return null}var T0=typeof reportError=="function"?reportError:function(e){console.error(e)};function $_(e){this._internalRoot=e}_c.prototype.render=$_.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(G(409));uc(e,t,null,null)};_c.prototype.unmount=$_.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;ti(function(){uc(null,e,null,null)}),t[Qo]=null}};function _c(e){this._internalRoot=e}_c.prototype.unstable_scheduleHydration=function(e){if(e){var t=dm();e={blockedOn:null,target:e,priority:t};for(var n=0;n<sr.length&&t!==0&&t<sr[n].priority;n++);sr.splice(n,0,e),n===0&&_m(e)}};function T_(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function fc(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Bh(){}function s2(e,t,n,o,r){if(r){if(typeof o=="function"){var i=o;o=function(){var u=Za(s);i.call(u)}}var s=$0(t,o,e,0,null,!1,!1,"",Bh);return e._reactRootContainer=s,e[Qo]=s.current,Zs(e.nodeType===8?e.parentNode:e),ti(),s}for(;r=e.lastChild;)e.removeChild(r);if(typeof o=="function"){var l=o;o=function(){var u=Za(a);l.call(u)}}var a=I_(e,0,!1,null,null,!1,!1,"",Bh);return e._reactRootContainer=a,e[Qo]=a.current,Zs(e.nodeType===8?e.parentNode:e),ti(function(){uc(t,a,n,o)}),a}function pc(e,t,n,o,r){var i=n._reactRootContainer;if(i){var s=i;if(typeof r=="function"){var l=r;r=function(){var a=Za(s);l.call(a)}}uc(t,s,e,r)}else s=s2(n,t,e,r,o);return Za(s)}am=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=Ps(t.pendingLanes);n!==0&&(Ju(t,n|1),Mn(t,At()),!(Ge&6)&&(Vi=At()+500,br()))}break;case 13:ti(function(){var o=Vo(e,1);if(o!==null){var r=mn();_o(o,e,1,r)}}),R_(e,1)}};Zu=function(e){if(e.tag===13){var t=Vo(e,134217728);if(t!==null){var n=mn();_o(t,e,134217728,n)}R_(e,134217728)}};cm=function(e){if(e.tag===13){var t=mr(e),n=Vo(e,t);if(n!==null){var o=mn();_o(n,e,t,o)}R_(e,t)}};dm=function(){return ut};um=function(e,t){var n=ut;try{return ut=e,t()}finally{ut=n}};uu=function(e,t,n){switch(t){case"input":if(ru(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var o=n[t];if(o!==e&&o.form===e.form){var r=rc(o);if(!r)throw Error(G(90));jh(o),ru(o,r)}}}break;case"textarea":Uh(e,n);break;case"select":t=n.value,t!=null&&Di(e,!!n.multiple,t,!1)}};Kh=E_;Jh=ti;var l2={usingClientEntryPoint:!1,Events:[dl,Li,rc,Gh,qh,E_]},Is={findFiberByHostInstance:Qr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},a2={bundleType:Is.bundleType,version:Is.version,rendererPackageName:Is.rendererPackageName,rendererConfig:Is.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Go.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=tm(e),e===null?null:e.stateNode},findFiberByHostInstance:Is.findFiberByHostInstance||i2,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Rs=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Rs.isDisabled&&Rs.supportsFiber))try{ec=Rs.inject(a2),Eo=Rs}catch{}var Rs;Dn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=l2;Dn.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!T_(t))throw Error(G(200));return r2(e,t,null,n)};Dn.createRoot=function(e,t){if(!T_(e))throw Error(G(299));var n=!1,o="",r=T0;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(o=t.identifierPrefix),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=I_(e,1,!1,null,null,n,!1,o,r),e[Qo]=t.current,Zs(e.nodeType===8?e.parentNode:e),new $_(t)};Dn.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(G(188)):(e=Object.keys(e).join(","),Error(G(268,e)));return e=tm(t),e=e===null?null:e.stateNode,e};Dn.flushSync=function(e){return ti(e)};Dn.hydrate=function(e,t,n){if(!fc(t))throw Error(G(200));return pc(null,e,t,!0,n)};Dn.hydrateRoot=function(e,t,n){if(!T_(e))throw Error(G(405));var o=n!=null&&n.hydratedSources||null,r=!1,i="",s=T0;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(s=n.onRecoverableError)),t=$0(t,null,e,1,n??null,r,!1,i,s),e[Qo]=t.current,Zs(e),o)for(e=0;e<o.length;e++)n=o[e],r=n._getVersion,r=r(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,r]:t.mutableSourceEagerHydrationData.push(n,r);return new _c(t)};Dn.render=function(e,t,n){if(!fc(t))throw Error(G(200));return pc(null,e,t,!1,n)};Dn.unmountComponentAtNode=function(e){if(!fc(e))throw Error(G(40));return e._reactRootContainer?(ti(function(){pc(null,null,e,!1,function(){e._reactRootContainer=null,e[Qo]=null})}),!0):!1};Dn.unstable_batchedUpdates=E_;Dn.unstable_renderSubtreeIntoContainer=function(e,t,n,o){if(!fc(n))throw Error(G(200));if(e==null||e._reactInternals===void 0)throw Error(G(38));return pc(e,t,n,!1,o)};Dn.version="18.3.1-next-f1338f8080-20240426"});var _l=zo((Ab,B0)=>{"use strict";Ct();function D0(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(D0)}catch(e){console.error(e)}}D0(),B0.exports=P0()});var O0=zo(P_=>{"use strict";Ct();var A0=_l();P_.createRoot=A0.createRoot,P_.hydrateRoot=A0.hydrateRoot;var zb});var F0=zo(hc=>{"use strict";Ct();var c2=Mt(),d2=Symbol.for("react.element"),u2=Symbol.for("react.fragment"),_2=Object.prototype.hasOwnProperty,f2=c2.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,p2={key:!0,ref:!0,__self:!0,__source:!0};function z0(e,t,n){var o,r={},i=null,s=null;n!==void 0&&(i=""+n),t.key!==void 0&&(i=""+t.key),t.ref!==void 0&&(s=t.ref);for(o in t)_2.call(t,o)&&!p2.hasOwnProperty(o)&&(r[o]=t[o]);if(e&&e.defaultProps)for(o in t=e.defaultProps,t)r[o]===void 0&&(r[o]=t[o]);return{$$typeof:d2,type:e,key:i,ref:s,props:r,_owner:f2.current}}hc.Fragment=u2;hc.jsx=z0;hc.jsxs=z0});var Dt=zo((Ub,W0)=>{"use strict";Ct();W0.exports=F0()});Ct();var c1=Ee(O0());Ct();var Dc=Ee(Mt(),1),S=Ee(Mt(),1),Ac=Ee(Mt(),1),Ng=Ee(_l(),1),os=Ee(Mt(),1),rs=Ee(Mt(),1),Ig=Ee(_l(),1),Rg=Ee(Dt(),1),Vt=Ee(Mt(),1),bl=Ee(Mt(),1),Tg=Ee(Mt(),1),_n=Ee(Mt(),1),qe=Ee(Dt(),1),X_=Ee(Dt(),1),oe=Ee(Dt(),1),No=Ee(Mt(),1),Bg=Ee(_l(),1),li=Ee(Dt(),1),G_=Ee(Dt(),1),si=Ee(Dt(),1),rt=Ee(Mt(),1),d=Ee(Dt(),1),gt=Ee(Dt(),1),Xt=Ee(Mt(),1),Er=Ee(Mt(),1),c=Ee(Dt(),1),Ce=Ee(Mt(),1),Ye=Ee(Dt(),1),_w=Ee(Mt(),1),Ln=Ee(Mt(),1),nf=Ee(Dt(),1),Kn=Ee(Mt(),1),Lo=Ee(Dt(),1),Sr=Ee(Mt(),1),Cl=Ee(Dt(),1),qg=Ee(Mt(),1),Zi=Ee(Dt(),1),es=Ee(Dt(),1),ie=Ee(Dt(),1),zc=Ee(Mt(),1),Sl=Ee(Dt(),1),V=Ee(Dt(),1),Kg=Ee(Mt(),1),wg=["data-feedback-toolbar","data-annotation-popup","data-annotation-marker"],D_=wg.flatMap(e=>[`:not([${e}])`,`:not([${e}] *)`]).join(""),Q_="feedback-freeze-styles",V_="__agentation_freeze";function h2(){return typeof window>"u"?{frozen:!1,installed:!0,origSetTimeout:setTimeout,origSetInterval:setInterval,origRAF:t=>0,pausedAnimations:[],frozenTimeoutQueue:[],frozenRAFQueue:[]}:window[V_]??{frozen:!1,installed:!1,origSetTimeout:window.setTimeout.bind(window),origSetInterval:window.setInterval.bind(window),origRAF:window.requestAnimationFrame.bind(window),pausedAnimations:[],frozenTimeoutQueue:[],frozenRAFQueue:[]}}var He=h2();function bg(){if(typeof window>"u")return;let e=window;He=e[V_]??(e[V_]=He),!He.installed&&(window.setTimeout=(t,n,...o)=>typeof t=="string"?He.origSetTimeout(t,n):He.origSetTimeout((...r)=>{He.frozen?He.frozenTimeoutQueue.push(()=>t(...r)):t(...r)},n,...o),window.setInterval=(t,n,...o)=>typeof t=="string"?He.origSetInterval(t,n):He.origSetInterval((...r)=>{He.frozen||t(...r)},n,...o),window.requestAnimationFrame=t=>He.origRAF(n=>{He.frozen?He.frozenRAFQueue.push(t):t(n)}),He.installed=!0)}var ot=He.origSetTimeout,kg=He.origSetInterval,Tc=He.origRAF;function m2(e){return e?wg.some(t=>!!e.closest?.(`[${t}]`)):!1}function g2(){if(typeof document>"u"||(bg(),He.frozen))return;He.frozen=!0,He.frozenTimeoutQueue=[],He.frozenRAFQueue=[];let e=document.getElementById(Q_);e||(e=document.createElement("style"),e.id=Q_),e.textContent=`
    *${D_},
    *${D_}::before,
    *${D_}::after {
      animation-play-state: paused !important;
      transition: none !important;
    }
  `,document.head.appendChild(e),He.pausedAnimations=[];try{document.getAnimations().forEach(t=>{if(t.playState!=="running")return;let n=t.effect?.target;m2(n)||(t.pause(),He.pausedAnimations.push(t))})}catch{}document.querySelectorAll("video").forEach(t=>{t.paused||(t.dataset.wasPaused="false",t.pause())})}function j0(){if(typeof document>"u"||!He.frozen)return;He.frozen=!1;let e=He.frozenTimeoutQueue;He.frozenTimeoutQueue=[];for(let n of e)He.origSetTimeout(()=>{if(He.frozen){He.frozenTimeoutQueue.push(n);return}try{n()}catch(o){console.warn("[agentation] Error replaying queued timeout:",o)}},0);let t=He.frozenRAFQueue;He.frozenRAFQueue=[];for(let n of t)He.origRAF(o=>{if(He.frozen){He.frozenRAFQueue.push(n);return}n(o)});for(let n of He.pausedAnimations)try{n.play()}catch(o){console.warn("[agentation] Error resuming animation:",o)}He.pausedAnimations=[],document.getElementById(Q_)?.remove(),document.querySelectorAll("video").forEach(n=>{n.dataset.wasPaused==="false"&&(n.play().catch(()=>{}),delete n.dataset.wasPaused)})}function H0(){let e=(0,Dc.useMemo)(()=>{let t=0,n=new Set,o=()=>(n.forEach(clearTimeout),n.clear(),++t),r=s=>s===t;return{start:o,isCurrent:r,schedule:(s,l,a)=>{if(!r(s))return;let u=ot(()=>{n.delete(u),r(s)&&l()},a);n.add(u)}}},[]);return(0,Dc.useEffect)(()=>()=>{e.start()},[e]),e}function y2(e,t,n,o){let r=u=>o.get(u.id)??u.id,i=new Map(e.map(u=>[r(u),u])),s=new Map(t.map(u=>[r(u),u])),l=new Set(n.map(u=>u.id)),a=[];for(let u of n){let p=i.get(u.id),_=s.get(u.id);if(p&&!_)continue;let m=_&&p&&_.comment!==p.comment;a.push(m?{...u,comment:_.comment}:u)}for(let[u,p]of s)!i.has(u)&&!l.has(u)&&a.push(p);return a}function El(e){if(e.tagName!=="IFRAME")return null;try{return e.contentDocument}catch{return null}}function Bn(e,t=document){if(e===t)return null;try{return e.defaultView?.frameElement}catch{return null}}function of(e){return e.nodeType===11&&"host"in e}function ns(e){let t=e.getBoundingClientRect(),n=e.offsetWidth?t.width/e.offsetWidth:1,o=e.offsetHeight?t.height/e.offsetHeight:1,r=e.ownerDocument.defaultView?.getComputedStyle(e),i=p=>parseFloat(p||"0")||0,s=i(r?.paddingLeft),l=i(r?.paddingTop),a=e.clientWidth-s-i(r?.paddingRight),u=e.clientHeight-l-i(r?.paddingBottom);return{x:t.left+(e.clientLeft+s)*n,y:t.top+(e.clientTop+l)*o,sx:n,sy:o,width:a*n,height:u*o}}function U0(e){try{let t=new URL(e);return t.origin+t.pathname}catch{return e}}function x2(e,t,n,o=document){let r=Bn(e,o);for(;r;){let i=ns(r);t=i.x+t*i.sx,n=i.y+n*i.sy,r=Bn(r.ownerDocument,o)}return{x:t,y:n}}function Ft(e,t=document){let n=e.getBoundingClientRect();return Cg(e.ownerDocument,n,t)}function Cg(e,t,n){if(!Bn(e,n))return t;let o=t.left,r=t.top,i=t.right,s=t.bottom,l=Bn(e,n);for(;l;){let a=ns(l);o=Math.max(a.x,a.x+o*a.sx),r=Math.max(a.y,a.y+r*a.sy),i=Math.min(a.x+a.width,a.x+i*a.sx),s=Math.min(a.y+a.height,a.y+s*a.sy),l=Bn(l.ownerDocument,n)}return new DOMRect(o,r,Math.max(0,i-o),Math.max(0,s-r))}function Bc(e){let t=[];for(let n of e.querySelectorAll("*"))n.tagName==="IFRAME"&&t.push(n),n.shadowRoot&&n.tagName!=="AGENTATION-TOOLBAR"&&t.push(...Bc(n.shadowRoot));return t}function v2(e,t,n,o=document){let r=[];for(let _=Bn(e.ownerDocument,o);_;_=Bn(_.ownerDocument,o))r.unshift(_);if(!r.length)return;let i=r.map(_=>{let m=ns(_);return t=(t-m.x)/m.sx,n=(n-m.y)/m.sy,{index:Bc(_.ownerDocument).indexOf(_),id:_.id||void 0,url:El(_)?.URL??""}}),s=e.ownerDocument.defaultView,l=!1;for(let _=e;_;_=_.parentElement)if(["fixed","sticky"].includes(s.getComputedStyle(_).position)){l=!0;break}let a=l?0:s.scrollX,u=l?0:s.scrollY,p=e.getBoundingClientRect();return{path:i,x:t+a,y:n+u,fixed:l,boundingBox:{x:p.left+a,y:p.top+u,width:p.width,height:p.height}}}function w2(e=document){let t=new Map,n=o=>{let r=t.get(o);return r||(r=Bc(o),t.set(o,r)),r};return o=>b2(o,e,n)}function b2(e,t=document,n=Bc){let o=e.frame;if(!o)return e;let r=t;for(let C of o.path){let b=n(r),I=C.id?b.find(y=>y.id===C.id):b[C.index],M=I&&El(I);if(!M||U0(M.URL)!==U0(C.url))return null;r=M}let i=r.defaultView,s=o.fixed?0:i.scrollX,l=o.fixed?0:i.scrollY,a=o.x-s,u=o.y-l;for(let C=r,b=Bn(r,t);b;b=Bn(C,t)){let I=C.defaultView;if(a<0||u<0||a>I.innerWidth||u>I.innerHeight)return null;let M=ns(b);if(M.width<=0||M.height<=0)return null;a=M.x+a*M.sx,u=M.y+u*M.sy,C=b.ownerDocument}let p=o.boundingBox,_=Cg(r,new DOMRect(p.x-s,p.y-l,p.width,p.height),t),m=t.defaultView;return{...e,x:a/m.innerWidth*100,y:u+(e.isFixed?0:m.scrollY),boundingBox:{x:_.x,y:_.y+(e.isFixed?0:m.scrollY),width:_.width,height:_.height}}}function k2(e,t,n){if(!("clientX"in e)||t===n)return e;let o=x2(t,e.clientX,e.clientY,n);return new Proxy(e,{get(r,i){if(i==="clientX")return o.x;if(i==="clientY")return o.y;let s=Reflect.get(r,i,r);return typeof s=="function"?s.bind(r):s}})}function C2(e,t){let n=new Set([e]),o=new Set,r=[],i=new Set,s=!1,l=!1,a,u=(_,m)=>{let C=b=>_.listener(k2(b,m,e));_.handlers.set(m,C),m.addEventListener(_.type,C,_.options)},p=()=>{if(s=!1,!l)return;let _=new Set,m=new Set,C=[],b=I=>{C.push(I);for(let M of I.querySelectorAll("*"))if(!M.matches("agentation-toolbar, [data-agentation-portal]")&&(M.shadowRoot&&b(M.shadowRoot),M.tagName==="IFRAME")){m.add(M);let y=El(M);y&&!_.has(y)&&(_.add(y),b(y))}};_.add(e),b(e);for(let I of n)if(!_.has(I)){for(let M of o){let y=M.handlers.get(I);y&&I.removeEventListener(M.type,y,M.options),M.handlers.delete(I)}n.delete(I)}for(let I of _)if(!n.has(I)){n.add(I);for(let M of o)u(M,I)}for(let I of i)m.has(I)||I.removeEventListener("load",p);for(let I of m)i.has(I)||I.addEventListener("load",p);i=m,a?.disconnect(),i.forEach(I=>a?.observe(I)),r.forEach(I=>I.disconnect()),r=C.map(I=>{let M=new MutationObserver(y=>{y.some(h=>[...h.addedNodes,...h.removedNodes].some(g=>g.nodeType===1&&!g.closest("agentation-toolbar, [data-agentation-portal]")&&(g.tagName==="IFRAME"||!!g.shadowRoot||!!g.querySelector("iframe"))))&&!s&&(s=!0,queueMicrotask(p))});return M.observe(I,{childList:!0,subtree:!0}),M}),t?.()};return{start(){l||(l=!0,typeof ResizeObserver=="function"&&(a=new ResizeObserver(()=>t?.())),p())},stop(){l=!1,a?.disconnect(),a=void 0,r.forEach(_=>_.disconnect()),r=[];for(let _ of i)_.removeEventListener("load",p);i.clear();for(let _ of o)for(let[m,C]of _.handlers)m.removeEventListener(_.type,C,_.options);o.clear(),n.clear(),n.add(e)},addEventListener(_,m,C){let b={type:_,listener:m,options:C,handlers:new Map};o.add(b);for(let I of n)u(b,I)},removeEventListener(_,m,C){for(let b of o)if(b.type===_&&b.listener===m){for(let[I,M]of b.handlers)I.removeEventListener(_,M,b.options);o.delete(b)}},querySelectorAll(_){return[...n].flatMap(m=>[...m.querySelectorAll(_)])}}}var rf=["data-testid","data-test","data-qa","data-cy","data-component"];function xl(e,t=rf){let n={};for(let o of[...new Set(t)].slice(0,16)){if(!/^[a-zA-Z_][\w:.-]*$/.test(o))continue;let r=e.getAttribute(o);r!=null&&r.length<=500&&Object.defineProperty(n,o,{value:r,enumerable:!0})}return n}function S2(e,t=rf){return Object.entries(xl(e,t)).filter(([n,o])=>/^data-[a-z0-9_-]+$/.test(n)&&o.length<=120).slice(0,2).map(([n,o])=>`[${n}="${o.replace(/[\\"\n\r\f\0]/g,r=>r==="\\"||r==='"'?`\\${r}`:`\\${r.charCodeAt(0).toString(16)} `)}"]`).join("")}function ts(e){if(e.parentElement)return e.parentElement;let t=e.getRootNode();return of(t)?t.host:null}function tn(e,t){let n=e;for(;n;){if(n.matches(t))return n;n=ts(n)}return null}function Sg(e,t=4,n){let o=[],r=e,i=0;for(;r&&i<t;){let l=r.tagName.toLowerCase();if(l==="html"||l==="body"){o.length===0&&o.push(l);break}let a=l;if(r.id)a=`#${r.id}`;else if(r.className&&typeof r.className=="string"){let p=r.className.split(/\s+/).find(_=>_.length>2&&!_.match(/^[a-z]{1,2}$/)&&!_.match(/[A-Z0-9]{5,}/));p&&(a=`.${p.split("_")[0]}`)}a+=S2(r,n);let u=ts(r);!r.parentElement&&u&&(a=`\u27E8shadow\u27E9 ${a}`),o.unshift(a),r=u,i++}let s=Bn(e.ownerDocument);return(s?Sg(s,2)+" > \u27E8iframe\u27E9 ":"")+o.join(" > ")}function E2(e){let t="";for(let n of e.childNodes)if(n.nodeType===Node.TEXT_NODE){let o=n.textContent?.trim();o&&(t+=(t?" ":"")+o)}return t}function Ji(e,t){let n=Sg(e,4,t);if(e.dataset.element)return{name:e.dataset.element,path:n};let o=e.tagName.toLowerCase();if(["path","circle","rect","line","g"].includes(o)){let r=tn(e,"svg");if(r){let i=ts(r);if(i?.namespaceURI==="http://www.w3.org/1999/xhtml")return{name:`graphic in ${Ji(i).name}`,path:n}}return{name:"graphic element",path:n}}if(o==="svg"){let r=ts(e);if(r?.tagName.toLowerCase()==="button"){let i=r.textContent?.trim();return{name:i?`icon in "${i}" button`:"button icon",path:n}}return{name:"icon",path:n}}if(o==="button"){let r=e.textContent?.trim(),i=e.getAttribute("aria-label");return i?{name:`button [${i}]`,path:n}:{name:r?`button "${r.slice(0,25)}"`:"button",path:n}}if(o==="a"){let r=e.textContent?.trim(),i=e.getAttribute("href");return r?{name:`link "${r.slice(0,25)}"`,path:n}:i?{name:`link to ${i.slice(0,30)}`,path:n}:{name:"link",path:n}}if(o==="input"){let r=e.getAttribute("type")||"text",i=e.getAttribute("placeholder"),s=e.getAttribute("name");return i?{name:`input "${i}"`,path:n}:s?{name:`input [${s}]`,path:n}:{name:`${r} input`,path:n}}if(["h1","h2","h3","h4","h5","h6"].includes(o)){let r=e.textContent?.trim();return{name:r?`${o} "${r.slice(0,35)}"`:o,path:n}}if(o==="p"){let r=e.textContent?.trim();return r?{name:`paragraph: "${r.slice(0,40)}${r.length>40?"...":""}"`,path:n}:{name:"paragraph",path:n}}if(o==="span"||o==="label"){let r=e.textContent?.trim();return r&&r.length<40?{name:`"${r}"`,path:n}:{name:o,path:n}}if(o==="li"){let r=e.textContent?.trim();return r&&r.length<40?{name:`list item: "${r.slice(0,35)}"`,path:n}:{name:"list item",path:n}}if(o==="blockquote")return{name:"blockquote",path:n};if(o==="code"){let r=e.textContent?.trim();return r&&r.length<30?{name:`code: \`${r}\``,path:n}:{name:"code",path:n}}if(o==="pre")return{name:"code block",path:n};if(o==="img"){let r=e.getAttribute("alt");return{name:r?`image "${r.slice(0,30)}"`:"image",path:n}}if(o==="video")return{name:"video",path:n};if(["div","section","article","nav","header","footer","aside","main"].includes(o)){let r=e.className,i=e.getAttribute("role"),s=e.getAttribute("aria-label");if(s)return{name:`${o} [${s}]`,path:n};if(i)return{name:`${i}`,path:n};let l=E2(e);if(l&&l.length<50)return{name:`"${l}"`,path:n};if(typeof r=="string"&&r){let a=r.split(/[\s_-]+/).map(u=>u.replace(/[A-Z0-9]{5,}.*$/,"")).filter(u=>u.length>2&&!/^[a-z]{1,2}$/.test(u)).slice(0,2);if(a.length>0)return{name:a.join(" "),path:n}}return{name:o==="div"?"container":o,path:n}}return{name:o,path:n}}function fl(e){let t=[],n=e.textContent?.trim();n&&n.length<100&&t.push(n);let o=e.previousElementSibling;if(o){let i=o.textContent?.trim();i&&i.length<50&&t.unshift(`[before: "${i.slice(0,40)}"]`)}let r=e.nextElementSibling;if(r){let i=r.textContent?.trim();i&&i.length<50&&t.push(`[after: "${i.slice(0,40)}"]`)}return t.join(" ")}function mc(e){let t=ts(e);if(!t)return"";let n=e.getRootNode(),r=(of(n)&&e.parentElement?Array.from(e.parentElement.children):Array.from(t.children)).filter(p=>p!==e&&p.namespaceURI==="http://www.w3.org/1999/xhtml");if(r.length===0)return"";let i=r.slice(0,4).map(p=>{let _=p.tagName.toLowerCase(),m=p.className,C="";if(typeof m=="string"&&m){let b=m.split(/\s+/).map(I=>I.replace(/[_][a-zA-Z0-9]{5,}.*$/,"")).find(I=>I.length>2&&!/^[a-z]{1,2}$/.test(I));b&&(C=`.${b}`)}if(_==="button"||_==="a"){let b=p.textContent?.trim().slice(0,15);if(b)return`${_}${C} "${b}"`}return`${_}${C}`}),l=t.tagName.toLowerCase();if(typeof t.className=="string"&&t.className){let p=t.className.split(/\s+/).map(_=>_.replace(/[_][a-zA-Z0-9]{5,}.*$/,"")).find(_=>_.length>2&&!/^[a-z]{1,2}$/.test(_));p&&(l=`.${p}`)}let a=t.children.length,u=a>i.length+1?` (${a} total in ${l})`:"";return i.join(", ")+u}function pl(e){let t=e.className;return typeof t!="string"||!t?"":t.split(/\s+/).filter(o=>o.length>0).map(o=>{let r=o.match(/^([a-zA-Z][a-zA-Z0-9_-]*?)(?:_[a-zA-Z0-9]{5,})?$/);return r?r[1]:o}).filter((o,r,i)=>i.indexOf(o)===r).join(", ")}var Eg=new Set(["none","normal","auto","0px","rgba(0, 0, 0, 0)","transparent","static","visible"]),M2=new Set(["p","span","h1","h2","h3","h4","h5","h6","label","li","td","th","blockquote","figcaption","caption","legend","dt","dd","pre","code","em","strong","b","i","a","time","cite","q"]),L2=new Set(["input","textarea","select"]),N2=new Set(["img","video","canvas","svg"]),I2=new Set(["div","section","article","nav","header","footer","aside","main","ul","ol","form","fieldset"]);function gc(e){if(typeof window>"u")return{};let t=(e.ownerDocument.defaultView??window).getComputedStyle(e),n={},o=e.tagName.toLowerCase(),r;M2.has(o)?r=["color","fontSize","fontWeight","fontFamily","lineHeight"]:o==="button"||o==="a"&&e.getAttribute("role")==="button"?r=["backgroundColor","color","padding","borderRadius","fontSize"]:L2.has(o)?r=["backgroundColor","color","padding","borderRadius","fontSize"]:N2.has(o)?r=["width","height","objectFit","borderRadius"]:I2.has(o)?r=["display","padding","margin","gap","backgroundColor"]:r=["color","fontSize","margin","padding","backgroundColor"];for(let i of r){let s=i.replace(/([A-Z])/g,"-$1").toLowerCase(),l=t.getPropertyValue(s);l&&!Eg.has(l)&&(n[i]=l)}return n}var R2=["color","backgroundColor","borderColor","fontSize","fontWeight","fontFamily","lineHeight","letterSpacing","textAlign","width","height","padding","margin","border","borderRadius","display","position","top","right","bottom","left","zIndex","flexDirection","justifyContent","alignItems","gap","opacity","visibility","overflow","boxShadow","transform"];function yc(e){if(typeof window>"u")return"";let t=(e.ownerDocument.defaultView??window).getComputedStyle(e),n=[];for(let o of R2){let r=o.replace(/([A-Z])/g,"-$1").toLowerCase(),i=t.getPropertyValue(r);i&&!Eg.has(i)&&n.push(`${r}: ${i}`)}return n.join("; ")}function $2(e){if(!e)return;let t={},n=e.split(";").map(o=>o.trim()).filter(Boolean);for(let o of n){let r=o.indexOf(":");if(r>0){let i=o.slice(0,r).trim(),s=o.slice(r+1).trim();i&&s&&(t[i]=s)}}return Object.keys(t).length>0?t:void 0}function xc(e){let t=[],n=e.getAttribute("role"),o=e.getAttribute("aria-label"),r=e.getAttribute("aria-describedby"),i=e.getAttribute("tabindex"),s=e.getAttribute("aria-hidden");return n&&t.push(`role="${n}"`),o&&t.push(`aria-label="${o}"`),r&&t.push(`aria-describedby="${r}"`),i&&t.push(`tabindex=${i}`),s==="true"&&t.push("aria-hidden"),e.matches("a, button, input, select, textarea, [tabindex]")&&t.push("focusable"),t.join(", ")}function vl(e){let t=[],n=e;for(;n&&n.tagName.toLowerCase()!=="html";){let r=n.tagName.toLowerCase(),i=r;if(n.id)i=`${r}#${n.id}`;else if(n.className&&typeof n.className=="string"){let l=n.className.split(/\s+/).map(a=>a.replace(/[_][a-zA-Z0-9]{5,}.*$/,"")).find(a=>a.length>2);l&&(i=`${r}.${l}`)}let s=ts(n);!n.parentElement&&s&&(i=`\u27E8shadow\u27E9 ${i}`),t.unshift(i),n=s}let o=Bn(e.ownerDocument);return(o?vl(o)+" > \u27E8iframe\u27E9 ":"")+t.join(" > ")}var Mg="agentation-toolbar, [data-agentation-root], [data-feedback-toolbar], [data-annotation-popup], [data-annotation-marker]",T2=new Set(["DIV","SPAN","SECTION","ARTICLE","MAIN","ASIDE","HEADER","FOOTER","NAV"]);function Rc(e,t){let n=document.elementFromPoint(e,t),o=new Set;for(;n&&!o.has(n);){o.add(n);let r=El(n),i;if(r){let s=ns(n);e=(e-s.x)/s.sx,t=(t-s.y)/s.sy,i=r.elementFromPoint?.(e,t)}else i=n.shadowRoot?.elementFromPoint?.(e,t);if(!i||i===n)break;n=i}return n}function P2(e){if(typeof e.checkVisibility=="function")return e.checkVisibility({checkOpacity:!0,checkVisibilityCSS:!0});let t=getComputedStyle(e);if(t.visibility==="hidden"||t.visibility==="collapse")return!1;let n=e;for(;n;){let o=getComputedStyle(n);if(o.opacity==="0"||o.display==="none"||o.contentVisibility==="hidden")return!1;let r=n.getRootNode();n=n.parentElement||(of(r)?r.host:null)}return!0}function Lg(e,t){let n=[],o=new Set,r=(i,s,l)=>{for(let a of i){if(o.has(a))continue;if(o.add(a),a.shadowRoot){let p=a.shadowRoot,_=p.elementsFromPoint?.(s,l)??[];r(_.length?_:[p.elementFromPoint?.(s,l)].filter(Boolean),s,l)}let u=El(a);if(u){let p=ns(a),_=(s-p.x)/p.sx,m=(l-p.y)/p.sy;r(u.elementsFromPoint?.(_,m)??[u.elementFromPoint?.(_,m)].filter(Boolean),_,m)}a!==a.ownerDocument.body&&a!==a.ownerDocument.documentElement&&!tn(a,Mg)&&P2(a)&&n.push(a)}};return r(document.elementsFromPoint?.(e,t)??[document.elementFromPoint(e,t)].filter(Boolean),e,t),n}function vc(e,t,n){if(n.width<=0||n.height<=0)return null;let o=null,r=1/0;for(let i of Lg(e,t)){let s=Ft(i),l=s.width/n.width,a=s.height/n.height;if(l<.5||l>2||a<.5||a>2)continue;let u=Math.abs(Math.log(l))+Math.abs(Math.log(a));u<r&&(o=i,r=u)}return o}function Y0(e,t){let n=Rc(e,t);if(!n||tn(n,Mg))return null;let o=Lg(e,t);for(let s of o)if(!T2.has(s.tagName)&&!s.shadowRoot||Array.from(s.childNodes).some(l=>l.nodeType===Node.TEXT_NODE&&l.textContent?.trim()))return s;let r=null,i=1/0;for(let s of o){let l=Ft(s),a=l.width*l.height;a>0&&a<i&&(r=s,i=a)}return r}function D2(e){let t=(0,Ac.useCallback)(n=>e?(window.addEventListener("hashchange",n),window.addEventListener("popstate",n),()=>{window.removeEventListener("hashchange",n),window.removeEventListener("popstate",n)}):()=>{},[e]);return(0,Ac.useSyncExternalStore)(t,()=>window.location.pathname+(e?window.location.hash:""),()=>"/")}var wc=new Map;function B2(e,t){let n=(wc.get(e)??Promise.resolve()).then(t),o=n.then(()=>{},()=>{});return wc.set(e,o),o.then(()=>{wc.get(e)===o&&wc.delete(e)}),n}function A2(e,t,n){try{let o=new URL(e,n);return o.origin===n&&o.pathname+o.hash===t}catch{return!1}}var Q0=typeof window>"u"?os.useEffect:os.useLayoutEffect;function O2(e){let[t,n]=(0,os.useState)(null);return Q0(()=>{let o=document.createElement("div");return o.setAttribute("data-agentation-portal",""),o.style.display="contents",n(o),()=>o.remove()},[]),Q0(()=>{if(!t)return;let o=e??document.body;if(o.ownerDocument!==document){console.warn("[Agentation] portalContainer belongs to another document; the toolbar will not render.");return}let r=document.activeElement;for(;r?.shadowRoot?.activeElement;)r=r.shadowRoot.activeElement;let i=r&&t.contains(document.activeElement)?r:null;typeof t.hidePopover=="function"&&t.matches(":popover-open")&&t.hidePopover(),o.appendChild(t),e&&typeof t.showPopover=="function"?(t.setAttribute("popover","manual"),t.style.cssText="position:fixed;inset:0 auto auto 0;margin:0;padding:0;border:0;background:transparent;width:0;height:0;overflow:visible;pointer-events:none",t.showPopover()):(t.removeAttribute("popover"),t.style.cssText="display:contents"),i?.focus({preventScroll:!0})},[t,e]),t}var z2=({mode:e="open",delegatesFocus:t,slotAssignment:n,host:o="div",children:r,className:i,...s})=>{let l=(0,rs.useRef)(null),[a,u]=(0,rs.useState)(null);return(0,rs.useLayoutEffect)(()=>{let _=l.current;if(!_||_.shadowRoot)return;let m=_.attachShadow({mode:e,delegatesFocus:t,slotAssignment:n});u(m)},[]),(0,Rg.jsx)(o,{ref:l,...s,...o.includes("-")?{class:i}:{className:i},children:a&&(0,Ig.createPortal)(r,a)})};function sf(e,t,n){let o=(0,bl.useRef)(n);(0,bl.useLayoutEffect)(()=>{o.current=n},[n]),(0,bl.useLayoutEffect)(()=>{let r=e.current;if(!t||!r)return;let i=!1,s=r.getAnimations?.()??[];return Promise.allSettled(s.map(l=>l.finished)).then(()=>{i||o.current()}),()=>{i=!0}},[e,t])}var $g=`@charset "UTF-8";
.styles-module__popup___IhzrD svg[fill=none] {
  fill: none !important;
}
.styles-module__popup___IhzrD svg[fill=none] :not([fill]) {
  fill: none !important;
}

@keyframes styles-module__popupEnter___AuQDN {
  from {
    opacity: 0;
    transform: translateX(-50%) scale(0.95) translateY(4px);
  }
  to {
    opacity: 1;
    transform: translateX(-50%) scale(1) translateY(0);
  }
}
@keyframes styles-module__popupExit___JJKQX {
  from {
    opacity: 1;
    transform: translateX(-50%) scale(1) translateY(0);
  }
  to {
    opacity: 0;
    transform: translateX(-50%) scale(0.95) translateY(4px);
  }
}
@keyframes styles-module__shake___jdbWe {
  0%, 100% {
    transform: translateX(-50%) scale(1) translateY(0) translateX(0);
  }
  20% {
    transform: translateX(-50%) scale(1) translateY(0) translateX(-3px);
  }
  40% {
    transform: translateX(-50%) scale(1) translateY(0) translateX(3px);
  }
  60% {
    transform: translateX(-50%) scale(1) translateY(0) translateX(-2px);
  }
  80% {
    transform: translateX(-50%) scale(1) translateY(0) translateX(2px);
  }
}
.styles-module__popup___IhzrD {
  position: fixed;
  transform: translateX(-50%);
  width: 280px;
  padding: 0.75rem 1rem;
  background: #1a1a1a;
  border-radius: 16px;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.08);
  z-index: 100001;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  will-change: transform, opacity;
  opacity: 0;
}
.styles-module__popup___IhzrD.styles-module__enter___L7U7N {
  animation: styles-module__popupEnter___AuQDN 0.2s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}
.styles-module__popup___IhzrD.styles-module__entered___COX-w {
  opacity: 1;
  transform: translateX(-50%) scale(1) translateY(0);
}
.styles-module__popup___IhzrD.styles-module__exit___5eGjE {
  pointer-events: none;
  animation: styles-module__popupExit___JJKQX 0.15s ease-in forwards;
}
.styles-module__popup___IhzrD.styles-module__entered___COX-w.styles-module__shake___jdbWe {
  animation: styles-module__shake___jdbWe 0.25s ease-out;
}

.styles-module__header___wWsSi {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.5625rem;
}

.styles-module__element___fTV2z {
  font-size: 0.75rem;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.5);
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
}

.styles-module__headerToggle___WpW0b {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  flex: 1;
  min-width: 0;
  text-align: left;
}
.styles-module__headerToggle___WpW0b .styles-module__element___fTV2z {
  flex: 1;
}

.styles-module__chevron___ZZJlR {
  color: rgba(255, 255, 255, 0.5);
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  flex-shrink: 0;
}
.styles-module__chevron___ZZJlR.styles-module__expanded___2Hxgv {
  transform: rotate(90deg);
}

.styles-module__stylesWrapper___pnHgy {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
.styles-module__stylesWrapper___pnHgy.styles-module__expanded___2Hxgv {
  grid-template-rows: 1fr;
}

.styles-module__stylesInner___YYZe2 {
  overflow: hidden;
}

.styles-module__stylesBlock___VfQKn {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 0.375rem;
  padding: 0.5rem 0.625rem;
  margin-bottom: 0.5rem;
  font-family: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.6875rem;
  line-height: 1.5;
}

.styles-module__styleLine___1YQiD {
  color: rgba(255, 255, 255, 0.85);
  word-break: break-word;
}

.styles-module__styleProperty___84L1i {
  color: #c792ea;
}

.styles-module__styleValue___q51-h {
  color: rgba(255, 255, 255, 0.85);
}

.styles-module__timestamp___Dtpsv {
  font-size: 0.625rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.35);
  font-variant-numeric: tabular-nums;
  margin-left: 0.5rem;
  flex-shrink: 0;
}

.styles-module__quote___mcMmQ {
  font-size: 12px;
  font-style: italic;
  color: rgba(255, 255, 255, 0.6);
  margin-bottom: 0.5rem;
  padding: 0.4rem 0.5rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 0.25rem;
  line-height: 1.45;
}

.styles-module__textarea___jrSae {
  box-sizing: border-box;
  width: 100%;
  padding: 0.5rem 0.625rem;
  font-size: 0.8125rem;
  font-family: inherit;
  background: rgba(255, 255, 255, 0.05);
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 8px;
  resize: none;
  outline: none;
  transition: border-color 0.15s ease;
}
.styles-module__textarea___jrSae:focus {
  border-color: var(--agentation-color-blue);
}
.styles-module__textarea___jrSae.styles-module__green___99l3h:focus {
  border-color: var(--agentation-color-green);
}
.styles-module__textarea___jrSae::placeholder {
  color: rgba(255, 255, 255, 0.35);
}
.styles-module__textarea___jrSae::-webkit-scrollbar {
  width: 6px;
}
.styles-module__textarea___jrSae::-webkit-scrollbar-track {
  background: transparent;
}
.styles-module__textarea___jrSae::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.2);
  border-radius: 3px;
}

.styles-module__actions___D6x3f {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.375rem;
  margin-top: 0.75rem;
}

.styles-module__sourceAction___EabJb {
  display: block;
  max-width: 100%;
  margin: -2px 0 8px;
  padding: 2px 0;
  background: transparent;
  color: #fff;
  font: inherit;
  font-size: 11px;
  border: 0;
  cursor: pointer;
  opacity: 0.6;
  transition: opacity 0.15s ease;
}
.styles-module__sourceAction___EabJb:hover, .styles-module__sourceAction___EabJb:focus-visible {
  opacity: 1;
}
.styles-module__sourceAction___EabJb:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 3px;
}

.styles-module__light___6AaSQ .styles-module__sourceAction___EabJb {
  color: #111;
}

.styles-module__cancel___hRjnL,
.styles-module__submit___K-mIR,
.styles-module__deleteButton___4VuAE {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 1.875rem;
  padding: 0.375rem 0.875rem;
  font-size: 0.75rem;
  font-weight: 500;
  border-radius: 1rem;
  border: none;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease, opacity 0.15s ease;
}

.styles-module__cancel___hRjnL {
  background: transparent;
  color: rgba(255, 255, 255, 0.5);
}
.styles-module__cancel___hRjnL:hover {
  background: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.8);
}

.styles-module__submit___K-mIR {
  color: white;
}
.styles-module__submit___K-mIR:hover:not(:disabled) {
  filter: brightness(0.9);
}
.styles-module__submit___K-mIR:disabled {
  cursor: not-allowed;
}

.styles-module__deleteWrapper___oSjdo {
  display: flex;
  margin-right: auto;
}

.styles-module__deleteButton___4VuAE {
  background: transparent;
  color: rgba(255, 255, 255, 0.4);
  transition: background-color 0.15s ease, color 0.15s ease, transform 0.1s ease;
}
.styles-module__deleteButton___4VuAE:hover {
  background-color: color-mix(in srgb, var(--agentation-color-red) 25%, transparent);
  color: var(--agentation-color-red);
}
.styles-module__deleteButton___4VuAE:active {
  transform: scale(0.92);
}

.styles-module__light___6AaSQ.styles-module__popup___IhzrD {
  background: #fff;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.12), 0 0 0 1px rgba(0, 0, 0, 0.06);
}
.styles-module__light___6AaSQ .styles-module__element___fTV2z {
  color: rgba(0, 0, 0, 0.6);
}
.styles-module__light___6AaSQ .styles-module__timestamp___Dtpsv {
  color: rgba(0, 0, 0, 0.4);
}
.styles-module__light___6AaSQ .styles-module__chevron___ZZJlR {
  color: rgba(0, 0, 0, 0.4);
}
.styles-module__light___6AaSQ .styles-module__stylesBlock___VfQKn {
  background: rgba(0, 0, 0, 0.03);
}
.styles-module__light___6AaSQ .styles-module__styleLine___1YQiD {
  color: rgba(0, 0, 0, 0.75);
}
.styles-module__light___6AaSQ .styles-module__styleProperty___84L1i {
  color: #7c3aed;
}
.styles-module__light___6AaSQ .styles-module__styleValue___q51-h {
  color: rgba(0, 0, 0, 0.75);
}
.styles-module__light___6AaSQ .styles-module__quote___mcMmQ {
  color: rgba(0, 0, 0, 0.55);
  background: rgba(0, 0, 0, 0.04);
}
.styles-module__light___6AaSQ .styles-module__textarea___jrSae {
  background: rgba(0, 0, 0, 0.03);
  color: #1a1a1a;
  border-color: rgba(0, 0, 0, 0.12);
}
.styles-module__light___6AaSQ .styles-module__textarea___jrSae::placeholder {
  color: rgba(0, 0, 0, 0.4);
}
.styles-module__light___6AaSQ .styles-module__textarea___jrSae::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.15);
}
.styles-module__light___6AaSQ .styles-module__cancel___hRjnL {
  color: rgba(0, 0, 0, 0.5);
}
.styles-module__light___6AaSQ .styles-module__cancel___hRjnL:hover {
  background: rgba(0, 0, 0, 0.06);
  color: rgba(0, 0, 0, 0.75);
}
.styles-module__light___6AaSQ .styles-module__deleteButton___4VuAE {
  color: rgba(0, 0, 0, 0.4);
}
.styles-module__light___6AaSQ .styles-module__deleteButton___4VuAE:hover {
  background-color: color-mix(in srgb, var(--agentation-color-red) 25%, transparent);
  color: var(--agentation-color-red);
}

@media (prefers-reduced-motion: reduce) {
  .styles-module__popup___IhzrD.styles-module__enter___L7U7N, .styles-module__popup___IhzrD.styles-module__exit___5eGjE {
    animation-duration: 1ms;
    animation-delay: 0ms !important;
  }
}
.styles-module__sharedForm___8GvQl {
  --card-motion: 200ms cubic-bezier(0.2, 0.8, 0.2, 1);
  padding: 0.75rem 1rem;
  transition: padding var(--card-motion);
}
.styles-module__sharedForm___8GvQl .styles-module__header___wWsSi {
  transition: margin-bottom var(--card-motion);
}
.styles-module__sharedForm___8GvQl .styles-module__element___fTV2z {
  font-style: italic;
  color: rgba(255, 255, 255, 0.6);
}
.styles-module__sharedForm___8GvQl .styles-module__previewExcerpt___DCOIL {
  display: none;
}
.styles-module__sharedForm___8GvQl .styles-module__headerToggle___WpW0b .styles-module__chevron___ZZJlR {
  opacity: 1;
  margin-left: 0;
  transition: margin-left var(--card-motion), opacity 100ms ease-out, transform var(--card-motion);
}
.styles-module__sharedForm___8GvQl .styles-module__sharedNote___OYVi5 {
  position: relative;
  height: var(--editor-field-height, 57px);
  border-radius: 8px;
  overflow: clip;
  transition: height var(--card-motion);
}
.styles-module__sharedForm___8GvQl .styles-module__sharedNote___OYVi5::before {
  content: "";
  position: absolute;
  inset: 0;
  border: 1px solid var(--field-border, rgba(255, 255, 255, 0.15));
  border-radius: inherit;
  background: rgba(255, 255, 255, 0.05);
  pointer-events: none;
  transition: opacity var(--card-motion), border-color var(--card-motion);
}
.styles-module__sharedForm___8GvQl .styles-module__sharedNoteContent___6q3KD {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: clip;
  transition: width var(--card-motion);
}
.styles-module__sharedForm___8GvQl .styles-module__sharedNote___OYVi5[data-truncated]::after {
  content: "\u2026";
  position: absolute;
  right: 0;
  top: 0;
  color: #fff;
  font-size: 13px;
  line-height: 1.4;
  opacity: 0;
  pointer-events: none;
  transition: opacity 80ms ease-out;
}
.styles-module__sharedForm___8GvQl .styles-module__textarea___jrSae {
  display: block;
  width: calc(280px - 2rem);
  max-width: calc(100vw - 24px - 2rem);
  margin: 0;
  background: transparent !important;
  border-color: transparent !important;
  transform: translate(0, 0);
  transition: transform var(--card-motion), color var(--card-motion);
}
.styles-module__sharedForm___8GvQl .styles-module__sharedExtra___RUBKC, .styles-module__sharedForm___8GvQl .styles-module__sharedActions___6Glpl {
  display: grid;
  grid-template-rows: 1fr;
  opacity: 1;
  transition: grid-template-rows var(--card-motion), opacity 80ms ease-out;
}
.styles-module__sharedForm___8GvQl .styles-module__sharedActions___6Glpl {
  transition-delay: 0ms, 120ms;
}
.styles-module__sharedForm___8GvQl .styles-module__sharedExtraInner___EuUh4 {
  min-height: 0;
  overflow: hidden;
}
.styles-module__sharedForm___8GvQl .styles-module__actions___D6x3f {
  min-height: 0;
  overflow: hidden;
  transition: margin-top var(--card-motion);
}
.styles-module__sharedForm___8GvQl[data-preview] {
  padding: 8px 12px;
}
.styles-module__sharedForm___8GvQl[data-preview] .styles-module__header___wWsSi {
  margin-bottom: 5px;
}
.styles-module__sharedForm___8GvQl[data-preview] .styles-module__previewExcerpt___DCOIL {
  display: inline;
}
.styles-module__sharedForm___8GvQl[data-preview] .styles-module__element___fTV2z {
  line-height: 1.4;
}
.styles-module__sharedForm___8GvQl[data-preview] .styles-module__chevron___ZZJlR {
  opacity: 0;
  margin-left: -18px;
}
.styles-module__sharedForm___8GvQl[data-preview] .styles-module__sharedNote___OYVi5 {
  height: 20.2px;
  border-radius: 0;
}
.styles-module__sharedForm___8GvQl[data-preview] .styles-module__sharedNote___OYVi5::before {
  opacity: 0;
}
.styles-module__sharedForm___8GvQl[data-preview] .styles-module__textarea___jrSae {
  transform: translate(-11px, calc(-9px + (1.4em - 1lh) / 2));
  color: #fff;
  overflow: hidden;
  cursor: default;
}
.styles-module__sharedForm___8GvQl[data-preview] .styles-module__sharedExtra___RUBKC, .styles-module__sharedForm___8GvQl[data-preview] .styles-module__sharedActions___6Glpl {
  grid-template-rows: 0fr;
  opacity: 0;
  transition-delay: 0ms;
}
.styles-module__sharedForm___8GvQl[data-preview] .styles-module__actions___D6x3f {
  margin-top: 0;
}
.styles-module__sharedForm___8GvQl[data-preview] .styles-module__stylesWrapper___pnHgy {
  grid-template-rows: 0fr;
}
.styles-module__sharedForm___8GvQl[data-preview] .styles-module__sharedNote___OYVi5[data-truncated] .styles-module__sharedNoteContent___6q3KD {
  width: calc(100% - 12px);
}
.styles-module__sharedForm___8GvQl[data-preview] .styles-module__sharedNote___OYVi5[data-truncated]::after {
  opacity: 1;
}

.styles-module__light___6AaSQ .styles-module__sharedForm___8GvQl .styles-module__sharedNote___OYVi5::before {
  border-color: var(--field-border, rgba(0, 0, 0, 0.12));
  background: rgba(0, 0, 0, 0.03);
}

.styles-module__light___6AaSQ .styles-module__sharedForm___8GvQl .styles-module__element___fTV2z {
  color: rgba(0, 0, 0, 0.5);
}

.styles-module__light___6AaSQ .styles-module__sharedForm___8GvQl[data-preview] .styles-module__textarea___jrSae, .styles-module__light___6AaSQ .styles-module__sharedForm___8GvQl[data-preview] .styles-module__sharedNote___OYVi5::after {
  color: rgba(0, 0, 0, 0.85);
}

@media (prefers-reduced-motion: reduce) {
  .styles-module__sharedForm___8GvQl {
    --card-motion: 1ms linear;
  }
  .styles-module__sharedForm___8GvQl .styles-module__sharedActions___6Glpl, .styles-module__sharedForm___8GvQl .styles-module__headerToggle___WpW0b .styles-module__chevron___ZZJlR {
    transition: opacity 100ms ease-out;
    transition-delay: 0ms;
  }
}`,De={popup:"styles-module__popup___IhzrD",enter:"styles-module__enter___L7U7N",popupEnter:"styles-module__popupEnter___AuQDN",entered:"styles-module__entered___COX-w",exit:"styles-module__exit___5eGjE",popupExit:"styles-module__popupExit___JJKQX",shake:"styles-module__shake___jdbWe",header:"styles-module__header___wWsSi",element:"styles-module__element___fTV2z",headerToggle:"styles-module__headerToggle___WpW0b",chevron:"styles-module__chevron___ZZJlR",expanded:"styles-module__expanded___2Hxgv",stylesWrapper:"styles-module__stylesWrapper___pnHgy",stylesInner:"styles-module__stylesInner___YYZe2",stylesBlock:"styles-module__stylesBlock___VfQKn",styleLine:"styles-module__styleLine___1YQiD",styleProperty:"styles-module__styleProperty___84L1i",styleValue:"styles-module__styleValue___q51-h",timestamp:"styles-module__timestamp___Dtpsv",quote:"styles-module__quote___mcMmQ",textarea:"styles-module__textarea___jrSae",green:"styles-module__green___99l3h",actions:"styles-module__actions___D6x3f",sourceAction:"styles-module__sourceAction___EabJb",light:"styles-module__light___6AaSQ",cancel:"styles-module__cancel___hRjnL",submit:"styles-module__submit___K-mIR",deleteButton:"styles-module__deleteButton___4VuAE",deleteWrapper:"styles-module__deleteWrapper___oSjdo",sharedForm:"styles-module__sharedForm___8GvQl",previewExcerpt:"styles-module__previewExcerpt___DCOIL",sharedNote:"styles-module__sharedNote___OYVi5",sharedNoteContent:"styles-module__sharedNoteContent___6q3KD",sharedExtra:"styles-module__sharedExtra___RUBKC",sharedActions:"styles-module__sharedActions___6Glpl",sharedExtraInner:"styles-module__sharedExtraInner___EuUh4"},B_="data-agentation-styles";function Pg(e,t,n){if(!n||!e)return;let o=e.nodeType===9?e.head:e.nodeType===11?e:null;if(!o||typeof o.querySelector!="function"||o.querySelector(`style[${B_}~="toolbar"], style[${B_}~="${t}"]`))return;let i=(e.nodeType===9?e:e.ownerDocument).createElement("style");i.setAttribute(B_,t),i.textContent=n,o.appendChild(i)}function lf(e,t){return(0,Tg.useCallback)(n=>{n&&Pg(n.getRootNode(),e,t)},[e,t])}function V0(e){if(!e)return;let t=n=>n.stopImmediatePropagation();document.addEventListener("focusin",t,!0),document.addEventListener("focusout",t,!0);try{e.focus({preventScroll:!0})}finally{document.removeEventListener("focusin",t,!0),document.removeEventListener("focusout",t,!0)}}var Dg=(0,_n.forwardRef)(function({element:t,timestamp:n,selectedText:o,placeholder:r="What should change?",initialValue:i="",submitLabel:s="Add",onSubmit:l,onCancel:a,onDelete:u,onOpenSource:p,allowEmpty:_=!1,accentColor:m="#3c82f7",computedStyles:C,disabled:b=!1,preview:I=!1,resetOnPreview:M=!0,variant:y="popup"},w){let h=y==="card",[g,A]=(0,_n.useState)(i),[$,E]=(0,_n.useState)(!1),[F,T]=(0,_n.useState)(!1),Q=(0,_n.useRef)(null),q=(0,_n.useRef)(null),Z=o?` "${o.slice(0,30)}${o.length>30?"...":""}"`:"";(0,_n.useLayoutEffect)(()=>{let de=q.current,he=Q.current;if(!h||!de||!he)return;let bt=()=>{de.style.setProperty("--editor-field-height",`${he.offsetHeight}px`)};if(bt(),"CanvasRenderingContext2D"in window){let Ke=document.createElement("canvas").getContext("2d");if(Ke){let Oe=getComputedStyle(he).fontFamily;Ke.font=`13px ${Oe}`;let ft=Ke.measureText(i.replace(/\s+/g," ")).width;Ke.font=`italic 12px ${Oe}`;let Gt=Ke.measureText(t+Z).width,xn=Math.min(200,Math.max(120,Math.ceil(Math.max(ft,Gt))+24));de.closest("[data-annotation-card]")?.style.setProperty("--preview-width",`${xn}px`);let Re=de.querySelector("[data-shared-note]");Re&&Re.toggleAttribute("data-truncated",ft>xn-24)}}let Ae=typeof ResizeObserver<"u"?new ResizeObserver(bt):null;return Ae?.observe(he),()=>Ae?.disconnect()},[h,t,i,Z]),(0,_n.useLayoutEffect)(()=>{I&&M&&(A(i),T(!1),Q.current&&(Q.current.scrollTop=0,Q.current.scrollLeft=0))},[I,M,i]),(0,_n.useImperativeHandle)(w,()=>({focus(){let de=Q.current;V0(de),de&&(de.selectionStart=de.selectionEnd=de.value.length,de.scrollTop=h?0:de.scrollHeight)}}),[h]);let ce=(0,_n.useCallback)(()=>{b||!g.trim()&&!_||l(g.trim())},[b,g,_,l]),ee=de=>{de.stopPropagation(),!de.nativeEvent.isComposing&&(de.key==="Enter"&&!de.shiftKey&&(de.preventDefault(),ce()),de.key==="Escape"&&a())};return(0,qe.jsxs)("div",{ref:q,className:h?De.sharedForm:void 0,style:h?void 0:{display:"contents"},"data-annotation-editor":!0,"data-preview":I||void 0,children:[(0,qe.jsxs)("div",{className:De.header,"data-editor-heading":!0,children:[C&&Object.keys(C).length>0?(0,qe.jsxs)("button",{className:De.headerToggle,onClick:()=>{let de=F;T(!F),de&&ot(()=>V0(Q.current),0)},type:"button",children:[(0,qe.jsx)("svg",{className:`${De.chevron} ${F?De.expanded:""}`,width:"14",height:"14",viewBox:"0 0 14 14",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:(0,qe.jsx)("path",{d:"M5.5 10.25L9 7.25L5.75 4",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})}),(0,qe.jsxs)("span",{className:De.element,children:[t,h&&Z&&(0,qe.jsx)("span",{className:De.previewExcerpt,children:Z})]})]}):(0,qe.jsxs)("span",{className:De.element,children:[t,h&&Z&&(0,qe.jsx)("span",{className:De.previewExcerpt,children:Z})]}),n&&(0,qe.jsx)("span",{className:De.timestamp,children:n})]}),p&&(0,qe.jsx)("div",{className:h?De.sharedExtra:void 0,style:h?void 0:{display:"contents"},children:(0,qe.jsx)("div",{className:h?De.sharedExtraInner:void 0,style:h?void 0:{display:"contents"},children:(0,qe.jsx)("button",{type:"button",className:De.sourceAction,onClick:p,children:"Open in editor"})})}),C&&Object.keys(C).length>0&&(0,qe.jsx)("div",{className:`${De.stylesWrapper} ${F?De.expanded:""}`,children:(0,qe.jsx)("div",{className:De.stylesInner,children:(0,qe.jsx)("div",{className:De.stylesBlock,children:Object.entries(C).map(([de,he])=>(0,qe.jsxs)("div",{className:De.styleLine,children:[(0,qe.jsx)("span",{className:De.styleProperty,children:de.replace(/([A-Z])/g,"-$1").toLowerCase()}),": ",(0,qe.jsx)("span",{className:De.styleValue,children:he}),";"]},de))})})}),o&&(0,qe.jsx)("div",{className:h?De.sharedExtra:void 0,style:h?void 0:{display:"contents"},children:(0,qe.jsx)("div",{className:h?De.sharedExtraInner:void 0,style:h?void 0:{display:"contents"},children:(0,qe.jsxs)("div",{className:De.quote,children:["\u201C",o.slice(0,80),o.length>80?"...":"","\u201D"]})})}),(0,qe.jsx)("div",{"data-shared-note":!0,className:h?De.sharedNote:void 0,style:h?{"--field-border":$?m:void 0}:{display:"contents"},children:(0,qe.jsx)("div",{className:h?De.sharedNoteContent:void 0,style:h?void 0:{display:"contents"},children:(0,qe.jsx)("textarea",{ref:Q,className:De.textarea,readOnly:I,"aria-hidden":I,style:h?void 0:{borderColor:$?m:void 0},placeholder:r,value:I?g.replace(/\s+/g," "):g,onChange:de=>A(de.target.value),onFocus:()=>E(!0),onBlur:()=>E(!1),rows:2,onKeyDown:ee})})}),(0,qe.jsx)("div",{"data-editor-actions":!0,className:h?De.sharedActions:void 0,style:h?void 0:{display:"contents"},children:(0,qe.jsxs)("div",{className:De.actions,children:[u&&(0,qe.jsx)("div",{className:De.deleteWrapper,children:(0,qe.jsx)("button",{className:De.deleteButton,onClick:u,type:"button","aria-label":"Delete annotation",children:"Delete"})}),(0,qe.jsx)("button",{className:De.cancel,onClick:a,children:"Cancel"}),(0,qe.jsx)("button",{className:De.submit,style:{backgroundColor:m,opacity:g.trim()||_?1:.4},onClick:ce,disabled:b||!g.trim()&&!_,children:s})]})})]})}),af=(0,Vt.forwardRef)(function({element:t,timestamp:n,selectedText:o,placeholder:r="What should change?",initialValue:i="",submitLabel:s="Add",onSubmit:l,onCancel:a,onDelete:u,onOpenSource:p,allowEmpty:_=!1,style:m,accentColor:C="#3c82f7",isExiting:b=!1,onExitComplete:I,lightMode:M=!1,computedStyles:y},w){let[h,g]=(0,Vt.useState)(!1),[A,$]=(0,Vt.useState)("initial"),E=(0,Vt.useRef)(null),F=(0,Vt.useRef)(null);(0,Vt.useEffect)(()=>{Pg(F.current?.getRootNode(),"annotation-popup",$g)},[]);let T=(0,Vt.useRef)(null);(0,Vt.useEffect)(()=>{let ee=ot(()=>{$(de=>de==="initial"?"enter":de)},0);return()=>{clearTimeout(ee),T.current&&clearTimeout(T.current)}},[]),(0,Vt.useEffect)(()=>{if(b)return;let ee=ot(()=>E.current?.focus(),50);return()=>clearTimeout(ee)},[b]);let Q=(0,Vt.useCallback)(()=>{T.current&&clearTimeout(T.current),g(!0),T.current=ot(()=>{g(!1),E.current?.focus()},250)},[]);(0,Vt.useImperativeHandle)(w,()=>({shake:Q}),[Q]);let q=(0,Vt.useCallback)(()=>{if(I){a();return}$("exit")},[a,I]),Z=b?"exit":A;sf(F,Z==="exit",()=>{b?I?.():a()});let ce=[De.popup,M?De.light:"",Z==="enter"?De.enter:"",Z==="entered"?De.entered:"",Z==="exit"?De.exit:"",h&&Z!=="exit"?De.shake:""].filter(Boolean).join(" ");return(0,X_.jsx)("div",{ref:F,className:ce,"data-annotation-popup":!0,style:m,onAnimationEnd:ee=>{ee.target===ee.currentTarget&&ee.animationName.includes("popupEnter")&&!b&&$("entered")},onKeyDownCapture:ee=>{ee.key!=="Escape"||ee.nativeEvent.isComposing||(ee.preventDefault(),ee.stopPropagation(),q())},onClick:ee=>ee.stopPropagation(),children:(0,X_.jsx)(Dg,{ref:E,element:t,timestamp:n,selectedText:o,placeholder:r,initialValue:i,submitLabel:s,onSubmit:l,onCancel:q,onDelete:u,onOpenSource:p,allowEmpty:_,accentColor:C,computedStyles:y,disabled:Z==="exit"})})}),Oc=`.icon-transitions-module__iconState___uqK9J {
  transition: opacity 0.2s ease, transform 0.2s ease;
  transform-origin: center;
}

.icon-transitions-module__iconStateFast___HxlMm {
  transition: opacity 0.15s ease, transform 0.15s ease;
  transform-origin: center;
}

.icon-transitions-module__iconFade___nPwXg {
  transition: opacity 0.2s ease;
}

.icon-transitions-module__iconFadeFast___Ofb2t {
  transition: opacity 0.15s ease;
}

.icon-transitions-module__visible___PlHsU {
  opacity: 1 !important;
}

.icon-transitions-module__visibleScaled___8Qog- {
  opacity: 1 !important;
  transform: scale(1);
}

.icon-transitions-module__hidden___ETykt {
  opacity: 0 !important;
}

.icon-transitions-module__hiddenScaled___JXn-m {
  opacity: 0 !important;
  transform: scale(0.8);
}

.icon-transitions-module__sending___uaLN- {
  opacity: 0.5 !important;
  transform: scale(0.8);
}`,ht={iconState:"icon-transitions-module__iconState___uqK9J",iconStateFast:"icon-transitions-module__iconStateFast___HxlMm",iconFade:"icon-transitions-module__iconFade___nPwXg",iconFadeFast:"icon-transitions-module__iconFadeFast___Ofb2t",visible:"icon-transitions-module__visible___PlHsU",visibleScaled:"icon-transitions-module__visibleScaled___8Qog-",hidden:"icon-transitions-module__hidden___ETykt",hiddenScaled:"icon-transitions-module__hiddenScaled___JXn-m",sending:"icon-transitions-module__sending___uaLN-"};var F2=({size:e=16})=>(0,oe.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",children:(0,oe.jsx)("path",{d:"M8 3v10M3 8h10",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})});var W2=({size:e=20,...t})=>(0,oe.jsxs)("svg",{width:e,height:e,viewBox:"0 0 20 20",fill:"none",xmlns:"http://www.w3.org/2000/svg",...t,children:[(0,oe.jsx)("circle",{cx:"10",cy:"10",r:"5.375",stroke:"currentColor",strokeWidth:"1.25"}),(0,oe.jsx)("path",{d:"M8.5 8.5C8.73 7.85 9.31 7.49 10 7.5C10.86 7.51 11.5 8.13 11.5 9C11.5 10.08 10 10.5 10 10.5V10.75",stroke:"currentColor",strokeWidth:"1.25",strokeLinecap:"round",strokeLinejoin:"round"}),(0,oe.jsx)("circle",{cx:"10",cy:"12.625",r:"0.625",fill:"currentColor"})]});var j2=({size:e=24,copied:t=!1,tint:n})=>(0,oe.jsxs)("svg",{ref:lf("icon-transitions",Oc),width:e,height:e,viewBox:"0 0 24 24",fill:"none",style:n?{color:n,transition:"color 0.3s ease"}:void 0,children:[(0,oe.jsxs)("g",{className:`${ht.iconState} ${t?ht.hiddenScaled:ht.visibleScaled}`,children:[(0,oe.jsx)("path",{d:"M4.75 11.25C4.75 10.4216 5.42157 9.75 6.25 9.75H12.75C13.5784 9.75 14.25 10.4216 14.25 11.25V17.75C14.25 18.5784 13.5784 19.25 12.75 19.25H6.25C5.42157 19.25 4.75 18.5784 4.75 17.75V11.25Z",stroke:"currentColor",strokeWidth:"1.5"}),(0,oe.jsx)("path",{d:"M17.25 14.25H17.75C18.5784 14.25 19.25 13.5784 19.25 12.75V6.25C19.25 5.42157 18.5784 4.75 17.75 4.75H11.25C10.4216 4.75 9.75 5.42157 9.75 6.25V6.75",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]}),(0,oe.jsxs)("g",{className:`${ht.iconState} ${t?ht.visibleScaled:ht.hiddenScaled}`,children:[(0,oe.jsx)("path",{d:"M12 20C7.58172 20 4 16.4182 4 12C4 7.58172 7.58172 4 12 4C16.4182 4 20 7.58172 20 12C20 16.4182 16.4182 20 12 20Z",stroke:"var(--agentation-color-green)",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),(0,oe.jsx)("path",{d:"M15 10L11 14.25L9.25 12.25",stroke:"var(--agentation-color-green)",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})]})]}),H2=({size:e=24,state:t="idle"})=>{let n=t==="idle",o=t==="sent",r=t==="failed",i=t==="sending";return(0,oe.jsxs)("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",children:[(0,oe.jsx)("g",{className:`${ht.iconStateFast} ${n?ht.visibleScaled:i?ht.sending:ht.hiddenScaled}`,children:(0,oe.jsx)("path",{d:"M9.875 14.125L12.3506 19.6951C12.7184 20.5227 13.9091 20.4741 14.2083 19.6193L18.8139 6.46032C19.0907 5.6695 18.3305 4.90933 17.5397 5.18611L4.38072 9.79174C3.52589 10.0909 3.47731 11.2816 4.30494 11.6494L9.875 14.125ZM9.875 14.125L13.375 10.625",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})}),(0,oe.jsxs)("g",{className:`${ht.iconStateFast} ${o?ht.visibleScaled:ht.hiddenScaled}`,children:[(0,oe.jsx)("path",{d:"M12 20C7.58172 20 4 16.4182 4 12C4 7.58172 7.58172 4 12 4C16.4182 4 20 7.58172 20 12C20 16.4182 16.4182 20 12 20Z",stroke:"var(--agentation-color-green)",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),(0,oe.jsx)("path",{d:"M15 10L11 14.25L9.25 12.25",stroke:"var(--agentation-color-green)",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})]}),(0,oe.jsxs)("g",{className:`${ht.iconStateFast} ${r?ht.visibleScaled:ht.hiddenScaled}`,children:[(0,oe.jsx)("path",{d:"M12 20C7.58172 20 4 16.4182 4 12C4 7.58172 7.58172 4 12 4C16.4182 4 20 7.58172 20 12C20 16.4182 16.4182 20 12 20Z",stroke:"var(--agentation-color-red)",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),(0,oe.jsx)("path",{d:"M12 8V12",stroke:"var(--agentation-color-red)",strokeWidth:"1.5",strokeLinecap:"round"}),(0,oe.jsx)("circle",{cx:"12",cy:"15",r:"0.5",fill:"var(--agentation-color-red)",stroke:"var(--agentation-color-red)",strokeWidth:"1"})]})]})};var U2=({size:e=24,isOpen:t=!0})=>(0,oe.jsxs)("svg",{ref:lf("icon-transitions",Oc),width:e,height:e,viewBox:"0 0 24 24",fill:"none",children:[(0,oe.jsxs)("g",{className:`${ht.iconFade} ${t?ht.visible:ht.hidden}`,children:[(0,oe.jsx)("path",{d:"M3.91752 12.7539C3.65127 12.2996 3.65037 11.7515 3.9149 11.2962C4.9042 9.59346 7.72688 5.49994 12 5.49994C16.2731 5.49994 19.0958 9.59346 20.0851 11.2962C20.3496 11.7515 20.3487 12.2996 20.0825 12.7539C19.0908 14.4459 16.2694 18.4999 12 18.4999C7.73064 18.4999 4.90918 14.4459 3.91752 12.7539Z",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),(0,oe.jsx)("path",{d:"M12 14.8261C13.5608 14.8261 14.8261 13.5608 14.8261 12C14.8261 10.4392 13.5608 9.17392 12 9.17392C10.4392 9.17392 9.17391 10.4392 9.17391 12C9.17391 13.5608 10.4392 14.8261 12 14.8261Z",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})]}),(0,oe.jsxs)("g",{className:`${ht.iconFade} ${t?ht.hidden:ht.visible}`,children:[(0,oe.jsx)("path",{d:"M18.6025 9.28503C18.9174 8.9701 19.4364 8.99481 19.7015 9.35271C20.1484 9.95606 20.4943 10.507 20.7342 10.9199C21.134 11.6086 21.1329 12.4454 20.7303 13.1328C20.2144 14.013 19.2151 15.5225 17.7723 16.8193C16.3293 18.1162 14.3852 19.2497 12.0008 19.25C11.4192 19.25 10.8638 19.1823 10.3355 19.0613C9.77966 18.934 9.63498 18.2525 10.0382 17.8493C10.2412 17.6463 10.5374 17.573 10.8188 17.6302C11.1993 17.7076 11.5935 17.75 12.0008 17.75C13.8848 17.7497 15.4867 16.8568 16.7693 15.7041C18.0522 14.5511 18.9606 13.1867 19.4363 12.375C19.5656 12.1543 19.5659 11.8943 19.4373 11.6729C19.2235 11.3049 18.921 10.8242 18.5364 10.3003C18.3085 9.98991 18.3302 9.5573 18.6025 9.28503ZM12.0008 4.75C12.5814 4.75006 13.1358 4.81803 13.6632 4.93953C14.2182 5.06741 14.362 5.74812 13.9593 6.15091C13.7558 6.35435 13.4589 6.42748 13.1771 6.36984C12.7983 6.29239 12.4061 6.25006 12.0008 6.25C10.1167 6.25 8.51415 7.15145 7.23028 8.31543C5.94678 9.47919 5.03918 10.8555 4.56426 11.6729C4.43551 11.8945 4.43582 12.1542 4.56524 12.375C4.77587 12.7343 5.07189 13.2012 5.44718 13.7105C5.67623 14.0213 5.65493 14.4552 5.38193 14.7282C5.0671 15.0431 4.54833 15.0189 4.28292 14.6614C3.84652 14.0736 3.50813 13.5369 3.27129 13.1328C2.86831 12.4451 2.86717 11.6088 3.26739 10.9199C3.78185 10.0345 4.77959 8.51239 6.22247 7.2041C7.66547 5.89584 9.61202 4.75 12.0008 4.75Z",fill:"currentColor"}),(0,oe.jsx)("path",{d:"M5 19L19 5",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]})]}),Y2=({size:e=24,isPaused:t=!1})=>(0,oe.jsxs)("svg",{ref:lf("icon-transitions",Oc),width:e,height:e,viewBox:"0 0 24 24",fill:"none",children:[(0,oe.jsxs)("g",{className:`${ht.iconFadeFast} ${t?ht.hidden:ht.visible}`,children:[(0,oe.jsx)("path",{d:"M8 6L8 18",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),(0,oe.jsx)("path",{d:"M16 18L16 6",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]}),(0,oe.jsx)("path",{className:`${ht.iconFadeFast} ${t?ht.visible:ht.hidden}`,d:"M17.75 10.701C18.75 11.2783 18.75 12.7217 17.75 13.299L8.75 18.4952C7.75 19.0725 6.5 18.3509 6.5 17.1962L6.5 6.80384C6.5 5.64914 7.75 4.92746 8.75 5.50481L17.75 10.701Z",stroke:"currentColor",strokeWidth:"1.5"})]});var Q2=({size:e=16})=>(0,oe.jsxs)("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",children:[(0,oe.jsx)("path",{d:"M10.6504 5.81117C10.9939 4.39628 13.0061 4.39628 13.3496 5.81117C13.5715 6.72517 14.6187 7.15891 15.4219 6.66952C16.6652 5.91193 18.0881 7.33479 17.3305 8.57815C16.8411 9.38134 17.2748 10.4285 18.1888 10.6504C19.6037 10.9939 19.6037 13.0061 18.1888 13.3496C17.2748 13.5715 16.8411 14.6187 17.3305 15.4219C18.0881 16.6652 16.6652 18.0881 15.4219 17.3305C14.6187 16.8411 13.5715 17.2748 13.3496 18.1888C13.0061 19.6037 10.9939 19.6037 10.6504 18.1888C10.4285 17.2748 9.38135 16.8411 8.57815 17.3305C7.33479 18.0881 5.91193 16.6652 6.66952 15.4219C7.15891 14.6187 6.72517 13.5715 5.81117 13.3496C4.39628 13.0061 4.39628 10.9939 5.81117 10.6504C6.72517 10.4285 7.15891 9.38134 6.66952 8.57815C5.91193 7.33479 7.33479 5.91192 8.57815 6.66952C9.38135 7.15891 10.4285 6.72517 10.6504 5.81117Z",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),(0,oe.jsx)("circle",{cx:"12",cy:"12",r:"2.5",stroke:"currentColor",strokeWidth:"1.5"})]});var V2=({size:e=16})=>(0,oe.jsx)("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",children:(0,oe.jsx)("path",{d:"M13.5 4C14.7426 4 15.75 5.00736 15.75 6.25V7H18.5C18.9142 7 19.25 7.33579 19.25 7.75C19.25 8.16421 18.9142 8.5 18.5 8.5H17.9678L17.6328 16.2217C17.61 16.7475 17.5912 17.1861 17.5469 17.543C17.5015 17.9087 17.4225 18.2506 17.2461 18.5723C16.9747 19.0671 16.5579 19.4671 16.0518 19.7168C15.7227 19.8791 15.3772 19.9422 15.0098 19.9717C14.6514 20.0004 14.2126 20 13.6865 20H10.3135C9.78735 20 9.34856 20.0004 8.99023 19.9717C8.62278 19.9422 8.27729 19.8791 7.94824 19.7168C7.44205 19.4671 7.02532 19.0671 6.75391 18.5723C6.57751 18.2506 6.49853 17.9087 6.45312 17.543C6.40883 17.1861 6.39005 16.7475 6.36719 16.2217L6.03223 8.5H5.5C5.08579 8.5 4.75 8.16421 4.75 7.75C4.75 7.33579 5.08579 7 5.5 7H8.25V6.25C8.25 5.00736 9.25736 4 10.5 4H13.5ZM7.86621 16.1562C7.89013 16.7063 7.90624 17.0751 7.94141 17.3584C7.97545 17.6326 8.02151 17.7644 8.06934 17.8516C8.19271 18.0763 8.38239 18.2577 8.6123 18.3711C8.70153 18.4151 8.83504 18.4545 9.11035 18.4766C9.39482 18.4994 9.76335 18.5 10.3135 18.5H13.6865C14.2367 18.5 14.6052 18.4994 14.8896 18.4766C15.165 18.4545 15.2985 18.4151 15.3877 18.3711C15.6176 18.2577 15.8073 18.0763 15.9307 17.8516C15.9785 17.7644 16.0245 17.6326 16.0586 17.3584C16.0938 17.0751 16.1099 16.7063 16.1338 16.1562L16.4668 8.5H7.5332L7.86621 16.1562ZM9.97656 10.75C10.3906 10.7371 10.7371 11.0626 10.75 11.4766L10.875 15.4766C10.8879 15.8906 10.5624 16.2371 10.1484 16.25C9.73443 16.2629 9.38794 15.9374 9.375 15.5234L9.25 11.5234C9.23706 11.1094 9.56255 10.7629 9.97656 10.75ZM14.0244 10.75C14.4384 10.7635 14.7635 11.1105 14.75 11.5244L14.6201 15.5244C14.6066 15.9384 14.2596 16.2634 13.8457 16.25C13.4317 16.2365 13.1067 15.8896 13.1201 15.4756L13.251 11.4756C13.2645 11.0617 13.6105 10.7366 14.0244 10.75ZM10.5 5.5C10.0858 5.5 9.75 5.83579 9.75 6.25V7H14.25V6.25C14.25 5.83579 13.9142 5.5 13.5 5.5H10.5Z",fill:"currentColor"})});var X2=({size:e=16})=>(0,oe.jsxs)("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",children:[(0,oe.jsxs)("g",{clipPath:"url(#clip0_2_53)",children:[(0,oe.jsx)("path",{d:"M16.25 16.25L7.75 7.75",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),(0,oe.jsx)("path",{d:"M7.75 16.25L16.25 7.75",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})]}),(0,oe.jsx)("defs",{children:(0,oe.jsx)("clipPath",{id:"clip0_2_53",children:(0,oe.jsx)("rect",{width:"24",height:"24",fill:"white"})})})]});var G2=({size:e=16})=>(0,oe.jsxs)("svg",{width:e,height:e,viewBox:"0 0 20 20",fill:"none",children:[(0,oe.jsx)("path",{d:"M9.99999 12.7082C11.4958 12.7082 12.7083 11.4956 12.7083 9.99984C12.7083 8.50407 11.4958 7.2915 9.99999 7.2915C8.50422 7.2915 7.29166 8.50407 7.29166 9.99984C7.29166 11.4956 8.50422 12.7082 9.99999 12.7082Z",stroke:"currentColor",strokeWidth:"1.25",strokeLinecap:"round",strokeLinejoin:"round"}),(0,oe.jsx)("path",{d:"M10 3.9585V5.05698",stroke:"currentColor",strokeWidth:"1.25",strokeLinecap:"round",strokeLinejoin:"round"}),(0,oe.jsx)("path",{d:"M10 14.9429V16.0414",stroke:"currentColor",strokeWidth:"1.25",strokeLinecap:"round",strokeLinejoin:"round"}),(0,oe.jsx)("path",{d:"M5.7269 5.72656L6.50682 6.50649",stroke:"currentColor",strokeWidth:"1.25",strokeLinecap:"round",strokeLinejoin:"round"}),(0,oe.jsx)("path",{d:"M13.4932 13.4932L14.2731 14.2731",stroke:"currentColor",strokeWidth:"1.25",strokeLinecap:"round",strokeLinejoin:"round"}),(0,oe.jsx)("path",{d:"M3.95834 10H5.05683",stroke:"currentColor",strokeWidth:"1.25",strokeLinecap:"round",strokeLinejoin:"round"}),(0,oe.jsx)("path",{d:"M14.9432 10H16.0417",stroke:"currentColor",strokeWidth:"1.25",strokeLinecap:"round",strokeLinejoin:"round"}),(0,oe.jsx)("path",{d:"M5.7269 14.2731L6.50682 13.4932",stroke:"currentColor",strokeWidth:"1.25",strokeLinecap:"round",strokeLinejoin:"round"}),(0,oe.jsx)("path",{d:"M13.4932 6.50649L14.2731 5.72656",stroke:"currentColor",strokeWidth:"1.25",strokeLinecap:"round",strokeLinejoin:"round"})]}),q2=({size:e=16})=>(0,oe.jsx)("svg",{width:e,height:e,viewBox:"0 0 20 20",fill:"none",children:(0,oe.jsx)("path",{d:"M15.5 10.4955C15.4037 11.5379 15.0124 12.5314 14.3721 13.3596C13.7317 14.1878 12.8688 14.8165 11.8841 15.1722C10.8995 15.5278 9.83397 15.5957 8.81217 15.3679C7.79038 15.1401 6.8546 14.6259 6.11434 13.8857C5.37408 13.1454 4.85995 12.2096 4.63211 11.1878C4.40427 10.166 4.47215 9.10048 4.82781 8.11585C5.18346 7.13123 5.81218 6.26825 6.64039 5.62791C7.4686 4.98756 8.46206 4.59634 9.5045 4.5C8.89418 5.32569 8.60049 6.34302 8.67685 7.36695C8.75321 8.39087 9.19454 9.35339 9.92058 10.0794C10.6466 10.8055 11.6091 11.2468 12.6331 11.3231C13.657 11.3995 14.6743 11.1058 15.5 10.4955Z",stroke:"currentColor",strokeWidth:"1.13793",strokeLinecap:"round",strokeLinejoin:"round"})}),K2=({size:e=16})=>(0,oe.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:(0,oe.jsx)("path",{d:"M11.3799 6.9572L9.05645 4.63375M11.3799 6.9572L6.74949 11.5699C6.61925 11.6996 6.45577 11.791 6.277 11.8339L4.29549 12.3092C3.93194 12.3964 3.60478 12.0683 3.69297 11.705L4.16585 9.75693C4.20893 9.57947 4.29978 9.4172 4.42854 9.28771L9.05645 4.63375M11.3799 6.9572L12.3455 5.98759C12.9839 5.34655 12.9839 4.31002 12.3455 3.66897C11.7033 3.02415 10.6594 3.02415 10.0172 3.66897L9.06126 4.62892L9.05645 4.63375",stroke:"currentColor",strokeWidth:"0.9",strokeLinecap:"round",strokeLinejoin:"round"})});var J2=({size:e=16})=>(0,oe.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:(0,oe.jsx)("path",{d:"M8.5 3.5L4 8L8.5 12.5",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})});var Z2=({size:e=24})=>(0,oe.jsxs)("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",children:[(0,oe.jsx)("rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",stroke:"currentColor",strokeWidth:"1.5"}),(0,oe.jsx)("line",{x1:"3",y1:"9",x2:"21",y2:"9",stroke:"currentColor",strokeWidth:"1.5"}),(0,oe.jsx)("line",{x1:"9",y1:"9",x2:"9",y2:"21",stroke:"currentColor",strokeWidth:"1.5"})]}),ex=({content:e,children:t,...n})=>{let[o,r]=(0,No.useState)(!1),[i,s]=(0,No.useState)(!1),[l,a]=(0,No.useState)({top:0,right:0}),u=(0,No.useRef)(null),p=(0,No.useRef)(null),_=(0,No.useRef)(null),m=()=>{if(u.current){let I=u.current.getBoundingClientRect();a({top:I.top+I.height/2,right:window.innerWidth-I.left+8})}},C=()=>{s(!0),_.current&&(clearTimeout(_.current),_.current=null),m(),p.current=ot(()=>{r(!0)},500)},b=()=>{p.current&&(clearTimeout(p.current),p.current=null),r(!1),_.current=ot(()=>{s(!1)},150)};return(0,No.useEffect)(()=>()=>{p.current&&clearTimeout(p.current),_.current&&clearTimeout(_.current)},[]),(0,li.jsxs)(li.Fragment,{children:[(0,li.jsx)("span",{ref:u,onMouseEnter:C,onMouseLeave:b,...n,children:t}),i&&(0,Bg.createPortal)((0,li.jsx)("div",{"data-feedback-toolbar":!0,style:{position:"fixed",top:l.top,right:l.right,transform:"translateY(-50%)",padding:"6px 10px",background:"#383838",color:"rgba(255, 255, 255, 0.7)",fontSize:"11px",fontWeight:400,lineHeight:"14px",borderRadius:"10px",width:"180px",textAlign:"left",zIndex:100020,pointerEvents:"none",boxShadow:"0px 1px 8px rgba(0, 0, 0, 0.28)",opacity:o?1:0,transition:"opacity 0.15s ease"},children:e}),document.body)]})},tx=`.styles-module__tooltip___mcXL2 {
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: help;
}

.styles-module__tooltipIcon___Nq2nD {
  transform: translateY(0.5px);
  color: #fff;
  opacity: 0.2;
  transition: opacity 0.15s ease;
  will-change: transform;
}
.styles-module__tooltip___mcXL2:hover .styles-module__tooltipIcon___Nq2nD {
  opacity: 0.5;
}
[data-agentation-theme=light] .styles-module__tooltipIcon___Nq2nD {
  color: #000;
}`,X0={tooltip:"styles-module__tooltip___mcXL2",tooltipIcon:"styles-module__tooltipIcon___Nq2nD"},ii=({content:e})=>(0,G_.jsx)(ex,{className:X0.tooltip,content:e,children:(0,G_.jsx)(W2,{className:X0.tooltipIcon})}),nx=`.styles-module__toolbar___wNsdK svg[fill=none],
.styles-module__markersLayer___-25j1 svg[fill=none],
.styles-module__fixedMarkersLayer___ffyX6 svg[fill=none] {
  fill: none !important;
}
.styles-module__toolbar___wNsdK svg[fill=none] :not([fill]),
.styles-module__markersLayer___-25j1 svg[fill=none] :not([fill]),
.styles-module__fixedMarkersLayer___ffyX6 svg[fill=none] :not([fill]) {
  fill: none !important;
}

.styles-module__controlsContent___9GJWU :where(button, input, select, textarea, label) {
  background: unset;
  border: unset;
  border-radius: unset;
  padding: unset;
  margin: unset;
  color: unset;
  font-family: unset;
  font-weight: unset;
  font-style: unset;
  line-height: unset;
  letter-spacing: unset;
  text-transform: unset;
  text-decoration: unset;
  box-shadow: unset;
  outline: unset;
}

@keyframes styles-module__toolbarEnter___u8RRu {
  from {
    opacity: 0;
    transform: scale(0.5) rotate(90deg);
  }
  to {
    opacity: 1;
    transform: scale(1) rotate(0deg);
  }
}
@keyframes styles-module__toolbarHide___y8kaT {
  from {
    opacity: 1;
    transform: scale(1);
  }
  to {
    opacity: 0;
    transform: scale(0.8);
  }
}
@keyframes styles-module__badgeEnter___mVQLj {
  from {
    opacity: 0;
    transform: scale(0);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes styles-module__scaleIn___c-r1K {
  from {
    opacity: 0;
    transform: scale(0.85);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes styles-module__scaleOut___Wctwz {
  from {
    opacity: 1;
    transform: scale(1);
  }
  to {
    opacity: 0;
    transform: scale(0.85);
  }
}
@keyframes styles-module__slideUp___kgD36 {
  from {
    opacity: 0;
    transform: scale(0.85) translateY(8px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}
@keyframes styles-module__slideDown___zcdje {
  from {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
  to {
    opacity: 0;
    transform: scale(0.85) translateY(8px);
  }
}
@keyframes styles-module__fadeIn___b9qmf {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
@keyframes styles-module__fadeOut___6Ut6- {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
@keyframes styles-module__hoverHighlightIn___6WYHY {
  from {
    opacity: 0;
    transform: scale(0.98);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes styles-module__hoverTooltipIn___FYGQx {
  from {
    opacity: 0;
    transform: scale(0.95) translateY(4px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}
.styles-module__disableTransitions___EopxO :is(*, *::before, *::after) {
  transition: none !important;
}

:host {
  /* Set here rather than inline so a consumer className rule can still hide the toolbar. */
  display: contents;
  position: fixed;
  top: auto;
  left: auto;
  bottom: 1.25rem;
  right: 1.25rem;
  z-index: 100000;
}

.styles-module__positionContext___AZFHE,
.styles-module__toolbar___wNsdK {
  position: inherit;
  top: inherit;
  left: inherit;
  bottom: inherit;
  right: inherit;
  z-index: inherit;
}

.styles-module__toolbar___wNsdK {
  width: 337px;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  pointer-events: none;
  transition: left 0.36s cubic-bezier(0.19, 1, 0.22, 1), top 0s, right 0s, bottom 0s;
}
.styles-module__toolbar___wNsdK[data-dragging=true] {
  transition: none;
}

.styles-module__toolbarContainer___dIhma {
  position: relative;
  -webkit-user-select: none;
  user-select: none;
  margin-left: auto;
  align-self: flex-end;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #1a1a1a;
  color: #fff;
  border: none;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2), 0 4px 16px rgba(0, 0, 0, 0.1);
  pointer-events: auto;
  transition: width 0.36s cubic-bezier(0.19, 1, 0.22, 1), transform 0.36s cubic-bezier(0.19, 1, 0.22, 1);
}
.styles-module__toolbarContainer___dIhma.styles-module__entrance___sgHd8 {
  animation: styles-module__toolbarEnter___u8RRu 0.5s cubic-bezier(0.34, 1.2, 0.64, 1) forwards;
}
.styles-module__toolbarContainer___dIhma.styles-module__hiding___1td44 {
  animation: styles-module__toolbarHide___y8kaT 0.4s cubic-bezier(0.4, 0, 1, 1) forwards;
  pointer-events: none;
}
.styles-module__toolbarContainer___dIhma.styles-module__collapsed___Rydsn {
  width: 44px;
  height: 44px;
  border-radius: 22px;
  padding: 0;
  cursor: pointer;
}
.styles-module__toolbarContainer___dIhma.styles-module__collapsed___Rydsn:hover {
  background: #2a2a2a;
}
.styles-module__toolbarContainer___dIhma.styles-module__collapsed___Rydsn:active {
  transform: scale(0.95);
}
.styles-module__toolbarContainer___dIhma.styles-module__expanded___ofKPx {
  height: 44px;
  border-radius: 22px;
  padding: 5px;
  width: 297px;
}
.styles-module__toolbarContainer___dIhma.styles-module__expanded___ofKPx.styles-module__serverConnected___Gfbou {
  width: 337px;
}

@media (prefers-reduced-motion: reduce) {
  .styles-module__toolbar___wNsdK,
  .styles-module__toolbarContainer___dIhma {
    transition: none;
  }
}
.styles-module__buttonWrapper___rBcdv.styles-module__toggleWrapper___7N0-q {
  position: absolute;
  top: 0;
  right: 0;
  width: 44px;
  height: 44px;
}

.styles-module__togglePlaceholder___wnqrL {
  width: 34px;
  flex: 0 0 34px;
  height: 34px;
}

.styles-module__toggleContent___0yfyP {
  position: absolute;
  top: 0;
  right: 0;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 0;
  border-radius: 50%;
  padding: 0;
  margin: 0;
  background: transparent;
  color: #fff;
  cursor: pointer;
  transition: color 0.15s ease;
}
.styles-module__toggleContent___0yfyP::before {
  content: "";
  position: absolute;
  inset: 5px;
  border-radius: 50%;
  pointer-events: none;
  background: transparent;
  transition: background-color 0.15s ease, transform 0.1s ease;
}
.styles-module__toggleContent___0yfyP.styles-module__expandedToggle___F7SRN {
  color: rgba(255, 255, 255, 0.85);
}
.styles-module__toggleContent___0yfyP.styles-module__expandedToggle___F7SRN:hover {
  color: #fff;
}
.styles-module__toggleContent___0yfyP.styles-module__expandedToggle___F7SRN:hover::before {
  background: rgba(255, 255, 255, 0.12);
}
.styles-module__toggleContent___0yfyP.styles-module__expandedToggle___F7SRN:active::before, .styles-module__toggleContent___0yfyP.styles-module__expandedToggle___F7SRN:active .styles-module__toggleGlyph___R7Oom {
  transform: scale(0.92);
}

.styles-module__toggleIcon___Jbtus {
  transform: translateY(-0.5px);
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.styles-module__expandedToggle___F7SRN .styles-module__toggleIcon___Jbtus {
  transform: none;
}

.styles-module__toggleGlyph___R7Oom {
  overflow: visible;
  transition: transform 0.1s ease;
}
.styles-module__toggleGlyph___R7Oom path {
  transform-box: fill-box;
  transform-origin: center;
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.16s ease;
}

.styles-module__toggleTopLine___hQaCm,
.styles-module__toggleMiddleLine___sFFVe {
  vector-effect: non-scaling-stroke;
}

.styles-module__toggleBottomLine___V-jX3 {
  transform-origin: left center;
}

.styles-module__toggleGlyph___R7Oom[data-active=true] .styles-module__toggleTopLine___hQaCm {
  transform: translateY(5.25px) rotate(45deg) scaleX(1.1422494);
}
.styles-module__toggleGlyph___R7Oom[data-active=true] .styles-module__toggleMiddleLine___sFFVe {
  transform: translateX(3.5px) rotate(-45deg) scaleX(2.4748737);
}
.styles-module__toggleGlyph___R7Oom[data-active=true] .styles-module__toggleBottomLine___V-jX3 {
  transform: scaleX(0);
  opacity: 0;
}
.styles-module__toggleGlyph___R7Oom[data-active=true] .styles-module__toggleSparkle___eeF99 {
  transform: scale(0);
  opacity: 0;
}

.styles-module__toggleContent___0yfyP:focus-visible,
.styles-module__controlButton___8Q0jc:focus-visible {
  outline: 2px solid var(--agentation-color-accent);
  outline-offset: 3px;
}

.styles-module__controlsContent___9GJWU {
  display: flex;
  align-items: center;
  gap: 6px;
  transition: filter 0.14s ease-out, opacity 0.14s ease-out, transform 0.36s cubic-bezier(0.19, 1, 0.22, 1);
}
.styles-module__controlsContent___9GJWU.styles-module__visible___KHwEW {
  transition: filter 0.3s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.24s ease-out, transform 0.42s cubic-bezier(0.19, 1, 0.22, 1);
  opacity: 1;
  filter: blur(0px);
  transform: scale(1);
  visibility: visible;
  pointer-events: auto;
}
.styles-module__controlsContent___9GJWU.styles-module__hidden___Ae8H4 {
  pointer-events: none;
  opacity: 0;
  filter: blur(6px);
  transform: scale(0.4);
}

@media (prefers-reduced-motion: reduce) {
  .styles-module__controlsContent___9GJWU,
  .styles-module__controlsContent___9GJWU.styles-module__visible___KHwEW,
  .styles-module__toggleContent___0yfyP,
  .styles-module__toggleContent___0yfyP::before,
  .styles-module__toggleGlyph___R7Oom,
  .styles-module__toggleIcon___Jbtus,
  .styles-module__toggleGlyph___R7Oom path {
    transition: none;
  }
  .styles-module__controlsContent___9GJWU.styles-module__hidden___Ae8H4 {
    filter: none;
    transform: none;
  }
}
.styles-module__badge___2XsgF {
  position: absolute;
  top: -13px;
  right: -13px;
  -webkit-user-select: none;
  user-select: none;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 9px;
  background-color: var(--agentation-color-accent);
  color: white;
  font-size: 0.625rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.15), inset 0 0 0 1px rgba(255, 255, 255, 0.04);
  opacity: 1;
  transition: transform 0.3s ease, opacity 0.2s ease;
  transform: scale(1);
}
.styles-module__badge___2XsgF.styles-module__fadeOut___6Ut6- {
  opacity: 0;
  transform: scale(0);
  pointer-events: none;
}
.styles-module__badge___2XsgF.styles-module__entrance___sgHd8 {
  animation: styles-module__badgeEnter___mVQLj 0.3s cubic-bezier(0.34, 1.2, 0.64, 1) 0.4s both;
}

.styles-module__controlButton___8Q0jc {
  position: relative;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: none;
  background: transparent;
  color: rgba(255, 255, 255, 0.85);
  transition: background-color 0.15s ease, color 0.15s ease, transform 0.1s ease, opacity 0.2s ease;
}
.styles-module__controlButton___8Q0jc:hover:not(:disabled):not([data-active=true]):not([data-failed=true]):not([data-auto-sync=true]):not([data-error=true]):not([data-no-hover=true]) {
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
}
.styles-module__controlButton___8Q0jc:active:not(:disabled) {
  transform: scale(0.92);
}
.styles-module__controlButton___8Q0jc:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}
.styles-module__controlButton___8Q0jc[data-active=true] {
  color: var(--agentation-color-blue);
  background-color: color-mix(in srgb, var(--agentation-color-blue) 25%, transparent);
}
.styles-module__controlButton___8Q0jc[data-error=true] {
  color: var(--agentation-color-red);
  background-color: color-mix(in srgb, var(--agentation-color-red) 25%, transparent);
}
.styles-module__controlButton___8Q0jc[data-danger]:hover:not(:disabled):not([data-active=true]):not([data-failed=true]) {
  background-color: color-mix(in srgb, var(--agentation-color-red) 25%, transparent);
  color: var(--agentation-color-red);
}
.styles-module__controlButton___8Q0jc[data-no-hover=true], .styles-module__controlButton___8Q0jc.styles-module__statusShowing___te6iu {
  cursor: default;
  pointer-events: none;
  background: transparent !important;
}
.styles-module__controlButton___8Q0jc[data-auto-sync=true] {
  color: var(--agentation-color-green);
  background: transparent;
  cursor: default;
}
.styles-module__controlButton___8Q0jc[data-failed=true] {
  color: var(--agentation-color-red);
  background-color: color-mix(in srgb, var(--agentation-color-red) 25%, transparent);
}

.styles-module__buttonBadge___NeFWb {
  position: absolute;
  top: 0px;
  right: 0px;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: 8px;
  background-color: var(--agentation-color-accent);
  color: white;
  font-size: 0.625rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 0 2px #1a1a1a, 0 1px 3px rgba(0, 0, 0, 0.2);
  pointer-events: none;
}
[data-agentation-theme=light] .styles-module__buttonBadge___NeFWb {
  box-shadow: 0 0 0 2px #fff, 0 1px 3px rgba(0, 0, 0, 0.2);
}

@keyframes styles-module__mcpIndicatorPulseConnected___EDodZ {
  0%, 100% {
    box-shadow: 0 0 0 0 color-mix(in srgb, var(--agentation-color-green) 50%, transparent);
  }
  50% {
    box-shadow: 0 0 0 5px color-mix(in srgb, var(--agentation-color-green) 0%, transparent);
  }
}
@keyframes styles-module__mcpIndicatorPulseConnecting___cCYte {
  0%, 100% {
    box-shadow: 0 0 0 0 color-mix(in srgb, var(--agentation-color-yellow) 50%, transparent);
  }
  50% {
    box-shadow: 0 0 0 5px color-mix(in srgb, var(--agentation-color-yellow) 0%, transparent);
  }
}
.styles-module__mcpIndicator___zGJeL {
  position: absolute;
  top: 3px;
  right: 3px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  pointer-events: none;
  transition: background-color 0.3s ease, opacity 0.15s ease, transform 0.15s ease;
  opacity: 1;
  transform: scale(1);
}
.styles-module__mcpIndicator___zGJeL.styles-module__connected___7c28g {
  background-color: var(--agentation-color-green);
  animation: styles-module__mcpIndicatorPulseConnected___EDodZ 2.5s ease-in-out infinite;
}
.styles-module__mcpIndicator___zGJeL.styles-module__connecting___uo-CW {
  background-color: var(--agentation-color-yellow);
  animation: styles-module__mcpIndicatorPulseConnecting___cCYte 1.5s ease-in-out infinite;
}
.styles-module__mcpIndicator___zGJeL.styles-module__hidden___Ae8H4 {
  opacity: 0;
  transform: scale(0);
  animation: none;
}

@keyframes styles-module__connectionPulse___-Zycw {
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.6;
    transform: scale(0.9);
  }
}
.styles-module__connectionIndicatorWrapper___L-e-3 {
  width: 8px;
  height: 34px;
  margin-left: 6px;
  margin-right: 6px;
}

.styles-module__connectionIndicator___afk9p {
  position: relative;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  opacity: 0;
  transition: opacity 0.3s ease, background-color 0.3s ease;
  cursor: default;
}

.styles-module__connectionIndicatorVisible___C-i5B {
  opacity: 1;
}

.styles-module__connectionIndicatorConnected___IY8pR {
  background-color: var(--agentation-color-green);
  animation: styles-module__connectionPulse___-Zycw 2.5s ease-in-out infinite;
}

.styles-module__connectionIndicatorDisconnected___kmpaZ {
  background-color: var(--agentation-color-red);
  animation: none;
}

.styles-module__connectionIndicatorConnecting___QmSLH {
  background-color: var(--agentation-color-yellow);
  animation: styles-module__connectionPulse___-Zycw 1s ease-in-out infinite;
}

.styles-module__buttonWrapper___rBcdv {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}
.styles-module__buttonWrapper___rBcdv:hover .styles-module__buttonTooltip___Burd9 {
  opacity: 1;
  visibility: visible;
  transform: translateX(-50%) scale(1);
  transition-delay: 0.85s;
}
.styles-module__buttonWrapper___rBcdv:has(.styles-module__controlButton___8Q0jc:disabled):hover .styles-module__buttonTooltip___Burd9 {
  opacity: 0;
  visibility: hidden;
}

.styles-module__tooltipsInSession___-0lHH .styles-module__buttonWrapper___rBcdv:hover .styles-module__buttonTooltip___Burd9 {
  transition-delay: 0s;
}

.styles-module__sendButtonWrapper___UUxG6 {
  width: 0;
  opacity: 0;
  overflow: hidden;
  pointer-events: none;
  margin-left: -6px;
  transition: width 0.36s cubic-bezier(0.19, 1, 0.22, 1), opacity 0.2s cubic-bezier(0.19, 1, 0.22, 1), margin 0.36s cubic-bezier(0.19, 1, 0.22, 1);
}
.styles-module__sendButtonWrapper___UUxG6 .styles-module__controlButton___8Q0jc {
  transform: scale(0.8);
  transition: transform 0.36s cubic-bezier(0.19, 1, 0.22, 1);
}
.styles-module__sendButtonWrapper___UUxG6.styles-module__sendButtonVisible___WPSQU {
  width: 34px;
  opacity: 1;
  overflow: visible;
  pointer-events: auto;
  margin-left: 0;
}
.styles-module__sendButtonWrapper___UUxG6.styles-module__sendButtonVisible___WPSQU .styles-module__controlButton___8Q0jc {
  transform: scale(1);
}

.styles-module__buttonTooltip___Burd9 {
  position: absolute;
  bottom: calc(100% + 14px);
  left: 50%;
  transform: translateX(-50%) scale(0.95);
  padding: 6px 10px;
  background: #1a1a1a;
  color: rgba(255, 255, 255, 0.9);
  font-size: 12px;
  font-weight: 500;
  border-radius: 8px;
  white-space: nowrap;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  z-index: 100001;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
  transition: opacity 0.135s ease, transform 0.135s ease, visibility 0.135s ease;
}
.styles-module__buttonTooltip___Burd9::after {
  content: "";
  position: absolute;
  top: calc(100% - 4px);
  left: 50%;
  transform: translateX(-50%) rotate(45deg);
  width: 8px;
  height: 8px;
  background: #1a1a1a;
  border-radius: 0 0 2px 0;
}

.styles-module__shortcut___lEAQk {
  margin-left: 4px;
  opacity: 0.5;
}

.styles-module__tooltipBelow___m6ats .styles-module__buttonTooltip___Burd9 {
  bottom: auto;
  top: calc(100% + 14px);
  transform: translateX(-50%) scale(0.95);
}
.styles-module__tooltipBelow___m6ats .styles-module__buttonTooltip___Burd9::after {
  top: -4px;
  bottom: auto;
  border-radius: 2px 0 0 0;
}

.styles-module__tooltipBelow___m6ats .styles-module__buttonWrapper___rBcdv:hover .styles-module__buttonTooltip___Burd9 {
  transform: translateX(-50%) scale(1);
}

.styles-module__tooltipsHidden___VtLJG .styles-module__buttonTooltip___Burd9 {
  opacity: 0 !important;
  visibility: hidden !important;
  transition: none !important;
}

.styles-module__tooltipVisible___0jcCv,
.styles-module__tooltipsHidden___VtLJG .styles-module__tooltipVisible___0jcCv {
  opacity: 1 !important;
  visibility: visible !important;
  transform: translateX(-50%) scale(1) !important;
  transition-delay: 0s !important;
}

.styles-module__buttonWrapperAlignLeft___myzIp .styles-module__buttonTooltip___Burd9 {
  left: 50%;
  transform: translateX(-12px) scale(0.95);
}
.styles-module__buttonWrapperAlignLeft___myzIp .styles-module__buttonTooltip___Burd9::after {
  left: 16px;
}
.styles-module__buttonWrapperAlignLeft___myzIp:hover .styles-module__buttonTooltip___Burd9 {
  transform: translateX(-12px) scale(1);
}

.styles-module__tooltipBelow___m6ats .styles-module__buttonWrapperAlignLeft___myzIp .styles-module__buttonTooltip___Burd9 {
  transform: translateX(-12px) scale(0.95);
}
.styles-module__tooltipBelow___m6ats .styles-module__buttonWrapperAlignLeft___myzIp:hover .styles-module__buttonTooltip___Burd9 {
  transform: translateX(-12px) scale(1);
}

.styles-module__buttonWrapperAlignRight___HCQFR .styles-module__buttonTooltip___Burd9 {
  left: 50%;
  transform: translateX(calc(-100% + 12px)) scale(0.95);
}
.styles-module__buttonWrapperAlignRight___HCQFR .styles-module__buttonTooltip___Burd9::after {
  left: auto;
  right: 8px;
}
.styles-module__buttonWrapperAlignRight___HCQFR:hover .styles-module__buttonTooltip___Burd9 {
  transform: translateX(calc(-100% + 12px)) scale(1);
}

.styles-module__tooltipBelow___m6ats .styles-module__buttonWrapperAlignRight___HCQFR .styles-module__buttonTooltip___Burd9 {
  transform: translateX(calc(-100% + 12px)) scale(0.95);
}
.styles-module__tooltipBelow___m6ats .styles-module__buttonWrapperAlignRight___HCQFR:hover .styles-module__buttonTooltip___Burd9 {
  transform: translateX(calc(-100% + 12px)) scale(1);
}

.styles-module__divider___c--s1 {
  width: 1px;
  height: 12px;
  background: rgba(255, 255, 255, 0.15);
  margin: 0 3px;
}

.styles-module__overlay___Q1O9y {
  position: fixed;
  inset: 0;
  z-index: 99997;
  pointer-events: none;
}
.styles-module__overlay___Q1O9y > * {
  pointer-events: auto;
}

.styles-module__hoverHighlight___ogakW {
  position: fixed;
  border: 2px solid color-mix(in srgb, var(--agentation-color-accent) 50%, transparent);
  border-radius: 4px;
  background-color: color-mix(in srgb, var(--agentation-color-accent) 4%, transparent);
  pointer-events: none !important;
  box-sizing: border-box;
  will-change: opacity;
  contain: layout style;
}
.styles-module__hoverHighlight___ogakW.styles-module__enter___WFIki {
  animation: styles-module__hoverHighlightIn___6WYHY 0.12s ease-out forwards;
}

.styles-module__multiSelectOutline___cSJ-m {
  position: fixed;
  border: 2px dashed color-mix(in srgb, var(--agentation-color-green) 60%, transparent);
  border-radius: 4px;
  pointer-events: none !important;
  background-color: color-mix(in srgb, var(--agentation-color-green) 5%, transparent);
  box-sizing: border-box;
  will-change: opacity;
}
.styles-module__multiSelectOutline___cSJ-m.styles-module__enter___WFIki {
  animation: styles-module__fadeIn___b9qmf 0.15s ease-out forwards;
}
.styles-module__multiSelectOutline___cSJ-m.styles-module__exit___fyOJ0 {
  animation: styles-module__fadeOut___6Ut6- 0.15s ease-out forwards;
}

.styles-module__singleSelectOutline___QhX-O {
  position: fixed;
  border: 2px solid color-mix(in srgb, var(--agentation-color-blue) 60%, transparent);
  border-radius: 4px;
  pointer-events: none !important;
  background-color: color-mix(in srgb, var(--agentation-color-blue) 5%, transparent);
  box-sizing: border-box;
  will-change: opacity;
}
.styles-module__singleSelectOutline___QhX-O.styles-module__enter___WFIki {
  animation: styles-module__fadeIn___b9qmf 0.15s ease-out forwards;
}
.styles-module__singleSelectOutline___QhX-O.styles-module__exit___fyOJ0 {
  animation: styles-module__fadeOut___6Ut6- 0.15s ease-out forwards;
}

.styles-module__hoverTooltip___bvLk7 {
  position: fixed;
  z-index: 99999;
  font-size: 0.6875rem;
  font-weight: 500;
  color: #fff;
  background: rgba(0, 0, 0, 0.85);
  padding: 0.35rem 0.6rem;
  border-radius: 0.375rem;
  pointer-events: none !important;
  white-space: nowrap;
  max-width: min(280px, 100vw - 16px - 1.2rem);
  overflow: hidden;
  text-overflow: ellipsis;
}
.styles-module__hoverTooltip___bvLk7.styles-module__enter___WFIki {
  animation: styles-module__hoverTooltipIn___FYGQx 0.1s ease-out forwards;
}

.styles-module__hoverReactPath___gx1IJ {
  font-size: 0.625rem;
  color: rgba(255, 255, 255, 0.6);
  margin-bottom: 0.15rem;
  overflow: hidden;
  text-overflow: ellipsis;
}

.styles-module__hoverElementName___QMLMl {
  overflow: hidden;
  text-overflow: ellipsis;
}

.styles-module__markersLayer___-25j1 {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 0;
  z-index: 99998;
  pointer-events: none;
}
.styles-module__markersLayer___-25j1 > * {
  pointer-events: auto;
}

.styles-module__fixedMarkersLayer___ffyX6 {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 99998;
  pointer-events: none;
}
.styles-module__fixedMarkersLayer___ffyX6 > * {
  pointer-events: auto;
}

.styles-module__marker___6sQrs {
  position: absolute;
  width: 22px;
  height: 22px;
  background: var(--agentation-color-blue);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.6875rem;
  font-weight: 600;
  transform: translate(-50%, -50%) scale(1);
  opacity: 1;
  cursor: pointer;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2), inset 0 0 0 1px rgba(0, 0, 0, 0.04);
  -webkit-user-select: none;
  user-select: none;
  will-change: transform, opacity;
  contain: layout style;
  z-index: 1;
}
.styles-module__marker___6sQrs:hover {
  z-index: 2;
}
.styles-module__marker___6sQrs:not(.styles-module__enter___WFIki):not(.styles-module__exit___fyOJ0):not(.styles-module__clearing___FQ--7) {
  transition: background-color 0.15s ease, transform 0.1s ease;
}
.styles-module__marker___6sQrs.styles-module__enter___WFIki {
  animation: styles-module__markerIn___5FaAP 0.25s cubic-bezier(0.22, 1, 0.36, 1) both;
}
.styles-module__marker___6sQrs.styles-module__exit___fyOJ0 {
  animation: styles-module__markerOut___GU5jX 0.2s ease-out both;
  pointer-events: none;
}
.styles-module__marker___6sQrs.styles-module__clearing___FQ--7 {
  animation: styles-module__markerOut___GU5jX 0.15s ease-out both;
  pointer-events: none;
}
.styles-module__marker___6sQrs:not(.styles-module__enter___WFIki):not(.styles-module__exit___fyOJ0):not(.styles-module__clearing___FQ--7):hover {
  transform: translate(-50%, -50%) scale(1.1);
}
.styles-module__marker___6sQrs.styles-module__pending___2IHLC {
  position: fixed;
  background-color: var(--agentation-color-blue);
  cursor: default;
}
.styles-module__marker___6sQrs.styles-module__fixed___dBMHC {
  position: fixed;
}
.styles-module__marker___6sQrs.styles-module__multiSelect___YWiuz {
  background-color: var(--agentation-color-green);
  width: 26px;
  height: 26px;
  border-radius: 6px;
  font-size: 0.75rem;
}
.styles-module__marker___6sQrs.styles-module__multiSelect___YWiuz.styles-module__pending___2IHLC {
  background-color: var(--agentation-color-green);
}
.styles-module__marker___6sQrs.styles-module__hovered___ZgXIy {
  background-color: var(--agentation-color-red);
}

.styles-module__renumber___nCTxD {
  display: block;
  animation: styles-module__renumberRoll___Wgbq3 0.2s ease-out;
}

@keyframes styles-module__renumberRoll___Wgbq3 {
  0% {
    transform: translateX(-40%);
    opacity: 0;
  }
  100% {
    transform: translateX(0);
    opacity: 1;
  }
}
.styles-module__markerTooltip___aLJID {
  position: absolute;
  top: calc(100% + 10px);
  left: 50%;
  transform: translateX(-50%) scale(0.909);
  z-index: 100002;
  background: #1a1a1a;
  padding: 8px 0.75rem;
  border-radius: 0.75rem;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  font-weight: 400;
  color: #fff;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.08);
  min-width: 120px;
  max-width: 200px;
  pointer-events: none;
  cursor: default;
}
.styles-module__markerTooltip___aLJID.styles-module__enter___WFIki {
  animation: styles-module__tooltipIn___0N31w 0.1s ease-out forwards;
}

.styles-module__markerQuote___FHmrz {
  display: block;
  font-size: 12px;
  font-style: italic;
  color: rgba(255, 255, 255, 0.6);
  margin-bottom: 0.3125rem;
  line-height: 1.4;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.styles-module__markerNote___QkrrS {
  display: block;
  font-size: 13px;
  font-weight: 400;
  line-height: 1.4;
  color: #fff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  padding-bottom: 2px;
}

.styles-module__markerHint___2iF-6 {
  display: block;
  font-size: 0.625rem;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.6);
  margin-top: 0.375rem;
  white-space: nowrap;
}

.styles-module__settingsPanel___OxX3Y {
  position: absolute;
  right: 5px;
  bottom: calc(100% + 0.5rem);
  z-index: 1;
  overflow: hidden;
  background: #1c1c1c;
  border-radius: 1rem;
  padding: 13px 0 16px;
  min-width: 205px;
  cursor: default;
  opacity: 1;
  box-shadow: 0 1px 8px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(0, 0, 0, 0.04);
  transition: background-color 0.25s ease, box-shadow 0.25s ease;
}
.styles-module__settingsPanel___OxX3Y::before, .styles-module__settingsPanel___OxX3Y::after {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  width: 16px;
  z-index: 2;
  pointer-events: none;
}
.styles-module__settingsPanel___OxX3Y::before {
  left: 0;
  background: linear-gradient(to right, #1c1c1c 0%, transparent 100%);
}
.styles-module__settingsPanel___OxX3Y::after {
  right: 0;
  background: linear-gradient(to left, #1c1c1c 0%, transparent 100%);
}
.styles-module__settingsPanel___OxX3Y .styles-module__settingsHeader___pwDY9,
.styles-module__settingsPanel___OxX3Y .styles-module__settingsBrand___0gJeM,
.styles-module__settingsPanel___OxX3Y .styles-module__settingsBrandSlash___uTG18,
.styles-module__settingsPanel___OxX3Y .styles-module__settingsVersion___TUcFq,
.styles-module__settingsPanel___OxX3Y .styles-module__settingsSection___m-YM2,
.styles-module__settingsPanel___OxX3Y .styles-module__settingsLabel___8UjfX,
.styles-module__settingsPanel___OxX3Y .styles-module__cycleButton___FMKfw,
.styles-module__settingsPanel___OxX3Y .styles-module__cycleDot___nPgLY,
.styles-module__settingsPanel___OxX3Y .styles-module__dropdownButton___16NPz,
.styles-module__settingsPanel___OxX3Y .styles-module__toggleLabel___Xm8Aa,
.styles-module__settingsPanel___OxX3Y .styles-module__customCheckbox___U39ax,
.styles-module__settingsPanel___OxX3Y .styles-module__sliderLabel___U8sPr,
.styles-module__settingsPanel___OxX3Y .styles-module__slider___GLdxp,
.styles-module__settingsPanel___OxX3Y .styles-module__themeToggle___2rUjA {
  transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease;
}
.styles-module__settingsPanel___OxX3Y.styles-module__enter___WFIki {
  opacity: 1;
  transform: translateY(0) scale(1);
  filter: blur(0px);
  transition: opacity 0.2s ease, transform 0.2s ease, filter 0.2s ease;
}
.styles-module__settingsPanel___OxX3Y.styles-module__exit___fyOJ0 {
  opacity: 0;
  transform: translateY(8px) scale(0.95);
  filter: blur(5px);
  pointer-events: none;
  transition: opacity 0.1s ease, transform 0.1s ease, filter 0.1s ease;
}
[data-agentation-theme=dark] .styles-module__settingsPanel___OxX3Y {
  background: #1a1a1a;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.08);
}
[data-agentation-theme=dark] .styles-module__settingsPanel___OxX3Y .styles-module__settingsLabel___8UjfX {
  color: rgba(255, 255, 255, 0.6);
}
[data-agentation-theme=dark] .styles-module__settingsPanel___OxX3Y .styles-module__settingsOption___UNa12 {
  color: rgba(255, 255, 255, 0.85);
}
[data-agentation-theme=dark] .styles-module__settingsPanel___OxX3Y .styles-module__settingsOption___UNa12:hover {
  background: rgba(255, 255, 255, 0.1);
}
[data-agentation-theme=dark] .styles-module__settingsPanel___OxX3Y .styles-module__settingsOption___UNa12.styles-module__selected___OwRqP {
  background: rgba(255, 255, 255, 0.15);
  color: #fff;
}
[data-agentation-theme=dark] .styles-module__settingsPanel___OxX3Y .styles-module__toggleLabel___Xm8Aa {
  color: rgba(255, 255, 255, 0.85);
}

.styles-module__settingsPanelContainer___Xksv8 {
  overflow: visible;
  position: relative;
  display: flex;
  padding: 0 1rem;
}

.styles-module__settingsPage___6YfHH {
  min-width: 100%;
  flex-shrink: 0;
  transition: transform 0.2s ease, opacity 0.2s ease;
  transition-delay: 0s;
  opacity: 1;
}

.styles-module__settingsPage___6YfHH.styles-module__slideLeft___Ps01J {
  transform: translateX(-24px);
  opacity: 0;
  pointer-events: none;
}

.styles-module__automationsPage___uvCq6 {
  position: absolute;
  top: 0;
  left: 24px;
  width: 100%;
  height: 100%;
  padding: 3px 1rem 0;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s ease, opacity 0.2s ease;
  opacity: 0;
  pointer-events: none;
}

.styles-module__automationsPage___uvCq6.styles-module__slideIn___4-qXe {
  transform: translateX(-24px);
  opacity: 1;
  pointer-events: auto;
}

.styles-module__settingsNavLink___wCzJt {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 0;
  border: none;
  background: transparent;
  font-family: inherit;
  font-size: 0.8125rem;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.5);
  cursor: pointer;
  transition: color 0.15s ease;
}
.styles-module__settingsNavLink___wCzJt:hover {
  color: rgba(255, 255, 255, 0.9);
}
[data-agentation-theme=light] .styles-module__settingsNavLink___wCzJt {
  color: rgba(0, 0, 0, 0.5);
}
[data-agentation-theme=light] .styles-module__settingsNavLink___wCzJt:hover {
  color: rgba(0, 0, 0, 0.8);
}
.styles-module__settingsNavLink___wCzJt svg {
  color: rgba(255, 255, 255, 0.4);
  transition: color 0.15s ease;
}
.styles-module__settingsNavLink___wCzJt:hover svg {
  color: #fff;
}
[data-agentation-theme=light] .styles-module__settingsNavLink___wCzJt svg {
  color: rgba(0, 0, 0, 0.25);
}
[data-agentation-theme=light] .styles-module__settingsNavLink___wCzJt:hover svg {
  color: rgba(0, 0, 0, 0.8);
}

.styles-module__settingsNavLinkRight___ZWwhj {
  display: flex;
  align-items: center;
  gap: 6px;
}

.styles-module__mcpNavIndicator___cl9pO {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}
.styles-module__mcpNavIndicator___cl9pO.styles-module__connected___7c28g {
  background-color: var(--agentation-color-green);
  animation: styles-module__mcpPulse___uNggr 2.5s ease-in-out infinite;
}
.styles-module__mcpNavIndicator___cl9pO.styles-module__connecting___uo-CW {
  background-color: var(--agentation-color-yellow);
  animation: styles-module__mcpPulse___uNggr 1.5s ease-in-out infinite;
}

.styles-module__settingsBackButton___bIe2j {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 0 12px 0;
  margin: -6px 0 0.5rem 0;
  border: none;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 0;
  background: transparent;
  font-family: inherit;
  font-size: 0.8125rem;
  font-weight: 500;
  letter-spacing: -0.15px;
  color: #fff;
  cursor: pointer;
  transition: transform 0.12s cubic-bezier(0.32, 0.72, 0, 1);
}
.styles-module__settingsBackButton___bIe2j svg {
  opacity: 0.4;
  flex-shrink: 0;
  transition: opacity 0.15s ease, transform 0.18s cubic-bezier(0.32, 0.72, 0, 1);
}
.styles-module__settingsBackButton___bIe2j:hover {
  border-bottom-color: rgba(255, 255, 255, 0.07);
}
.styles-module__settingsBackButton___bIe2j:hover svg {
  opacity: 1;
}
[data-agentation-theme=light] .styles-module__settingsBackButton___bIe2j {
  color: rgba(0, 0, 0, 0.85);
  border-bottom-color: rgba(0, 0, 0, 0.08);
}
[data-agentation-theme=light] .styles-module__settingsBackButton___bIe2j:hover {
  border-bottom-color: rgba(0, 0, 0, 0.08);
}

.styles-module__automationHeader___InP0r {
  display: flex;
  align-items: center;
  gap: 0.125rem;
  font-size: 0.8125rem;
  font-weight: 400;
  color: #fff;
}
[data-agentation-theme=light] .styles-module__automationHeader___InP0r {
  color: rgba(0, 0, 0, 0.85);
}

.styles-module__automationDescription___NKlmo {
  font-size: 0.6875rem;
  font-weight: 300;
  color: rgba(255, 255, 255, 0.5);
  margin-top: 2px;
  line-height: 14px;
}
[data-agentation-theme=light] .styles-module__automationDescription___NKlmo {
  color: rgba(0, 0, 0, 0.5);
}

.styles-module__learnMoreLink___8xv-x {
  color: rgba(255, 255, 255, 0.8);
  text-decoration: underline dotted;
  text-decoration-color: rgba(255, 255, 255, 0.2);
  text-underline-offset: 2px;
  transition: color 0.15s ease;
}
.styles-module__learnMoreLink___8xv-x:hover {
  color: #fff;
}
[data-agentation-theme=light] .styles-module__learnMoreLink___8xv-x {
  color: rgba(0, 0, 0, 0.6);
  text-decoration-color: rgba(0, 0, 0, 0.2);
}
[data-agentation-theme=light] .styles-module__learnMoreLink___8xv-x:hover {
  color: rgba(0, 0, 0, 0.85);
}

.styles-module__autoSendRow___UblX5 {
  display: flex;
  align-items: center;
  gap: 8px;
}

.styles-module__autoSendLabel___icDc2 {
  font-size: 0.6875rem;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.4);
  transition: color 0.15s ease;
}
.styles-module__autoSendLabel___icDc2.styles-module__active___-zoN6 {
  color: #66b8ff;
  color: color(display-p3 0.4 0.72 1);
}
[data-agentation-theme=light] .styles-module__autoSendLabel___icDc2 {
  color: rgba(0, 0, 0, 0.4);
}
[data-agentation-theme=light] .styles-module__autoSendLabel___icDc2.styles-module__active___-zoN6 {
  color: var(--agentation-color-blue);
}

.styles-module__webhookUrlInput___2375C {
  display: block;
  width: 100%;
  flex: 1;
  min-height: 60px;
  box-sizing: border-box;
  margin-top: 11px;
  padding: 8px 10px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.03);
  font-family: inherit;
  font-size: 0.75rem;
  font-weight: 400;
  color: #fff;
  outline: none;
  resize: none;
  user-select: text;
  transition: border-color 0.15s ease, background-color 0.15s ease, box-shadow 0.15s ease;
}
.styles-module__webhookUrlInput___2375C::placeholder {
  color: rgba(255, 255, 255, 0.3);
}
.styles-module__webhookUrlInput___2375C:focus {
  border-color: rgba(255, 255, 255, 0.3);
  background: rgba(255, 255, 255, 0.08);
}
[data-agentation-theme=light] .styles-module__webhookUrlInput___2375C {
  border-color: rgba(0, 0, 0, 0.1);
  background: rgba(0, 0, 0, 0.03);
  color: rgba(0, 0, 0, 0.85);
}
[data-agentation-theme=light] .styles-module__webhookUrlInput___2375C::placeholder {
  color: rgba(0, 0, 0, 0.3);
}
[data-agentation-theme=light] .styles-module__webhookUrlInput___2375C:focus {
  border-color: rgba(0, 0, 0, 0.25);
  background: rgba(0, 0, 0, 0.05);
}

.styles-module__settingsHeader___pwDY9 {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 24px;
  margin-bottom: 0.5rem;
  padding-bottom: 9px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
}

.styles-module__settingsBrand___0gJeM {
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: -0.0094em;
  color: #fff;
  text-decoration: none;
}

.styles-module__settingsBrandSlash___uTG18 {
  color: var(--agentation-color-accent);
  transition: color 0.2s ease;
}

.styles-module__settingsVersion___TUcFq {
  font-size: 11px;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.4);
  margin-left: auto;
  letter-spacing: -0.0094em;
}

.styles-module__settingsSection___m-YM2 + .styles-module__settingsSection___m-YM2 {
  margin-top: 0.5rem;
  padding-top: 0.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.07);
}
.styles-module__settingsSection___m-YM2.styles-module__settingsSectionExtraPadding___jdhFV {
  padding-top: calc(0.5rem + 4px);
}

.styles-module__settingsSectionGrow___h-5HZ {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.styles-module__settingsRow___3sdhc {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 24px;
}
.styles-module__settingsRow___3sdhc.styles-module__settingsRowMarginTop___zA0Sp {
  margin-top: 8px;
}

.styles-module__dropdownContainer___BVnxe {
  position: relative;
}

.styles-module__dropdownButton___16NPz {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.25rem 0.5rem;
  border: none;
  border-radius: 0.375rem;
  background: transparent;
  font-size: 0.8125rem;
  font-weight: 600;
  color: #fff;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
  letter-spacing: -0.0094em;
}
.styles-module__dropdownButton___16NPz:hover {
  background: rgba(255, 255, 255, 0.08);
}
.styles-module__dropdownButton___16NPz svg {
  opacity: 0.6;
}

.styles-module__cycleButton___FMKfw {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0;
  border: none;
  background: transparent;
  font-size: 0.8125rem;
  font-weight: 500;
  color: #fff;
  cursor: pointer;
  letter-spacing: -0.0094em;
}
[data-agentation-theme=light] .styles-module__cycleButton___FMKfw {
  color: rgba(0, 0, 0, 0.85);
}
.styles-module__cycleButton___FMKfw:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.styles-module__settingsRowDisabled___EgS0V .styles-module__settingsLabel___8UjfX {
  color: rgba(255, 255, 255, 0.2);
}
[data-agentation-theme=light] .styles-module__settingsRowDisabled___EgS0V .styles-module__settingsLabel___8UjfX {
  color: rgba(0, 0, 0, 0.2);
}
.styles-module__settingsRowDisabled___EgS0V .styles-module__toggleSwitch___l4Ygm {
  opacity: 0.4;
  cursor: not-allowed;
}

@keyframes styles-module__cycleTextIn___Q6zJf {
  0% {
    opacity: 0;
    transform: translateY(-6px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}
.styles-module__cycleButtonText___fD1LR {
  display: inline-block;
  animation: styles-module__cycleTextIn___Q6zJf 0.2s ease-out;
}

.styles-module__cycleDots___LWuoQ {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.styles-module__cycleDot___nPgLY {
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.3);
  transform: scale(0.667);
  transition: background-color 0.25s ease-out, transform 0.25s ease-out;
}
.styles-module__cycleDot___nPgLY.styles-module__active___-zoN6 {
  background: #fff;
  transform: scale(1);
}
[data-agentation-theme=light] .styles-module__cycleDot___nPgLY {
  background: rgba(0, 0, 0, 0.2);
}
[data-agentation-theme=light] .styles-module__cycleDot___nPgLY.styles-module__active___-zoN6 {
  background: rgba(0, 0, 0, 0.7);
}

.styles-module__dropdownMenu___k73ER {
  position: absolute;
  right: 0;
  top: calc(100% + 0.25rem);
  background: #1a1a1a;
  border-radius: 0.5rem;
  padding: 0.25rem;
  min-width: 120px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.1);
  z-index: 10;
  animation: styles-module__scaleIn___c-r1K 0.15s ease-out;
}

.styles-module__dropdownItem___ylsLj {
  width: 100%;
  display: flex;
  align-items: center;
  padding: 0.5rem 0.625rem;
  border: none;
  border-radius: 0.375rem;
  background: transparent;
  font-size: 0.8125rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.85);
  cursor: pointer;
  text-align: left;
  transition: background-color 0.15s ease, color 0.15s ease;
  letter-spacing: -0.0094em;
}
.styles-module__dropdownItem___ylsLj:hover {
  background: rgba(255, 255, 255, 0.08);
}
.styles-module__dropdownItem___ylsLj.styles-module__selected___OwRqP {
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
  font-weight: 600;
}

.styles-module__settingsLabel___8UjfX {
  font-size: 0.8125rem;
  font-weight: 400;
  letter-spacing: -0.0094em;
  color: rgba(255, 255, 255, 0.5);
  display: flex;
  align-items: center;
  gap: 0.125rem;
}
[data-agentation-theme=light] .styles-module__settingsLabel___8UjfX {
  color: rgba(0, 0, 0, 0.5);
}

.styles-module__settingsLabelMarker___ewdtV {
  padding-top: 3px;
  margin-bottom: 10px;
}

.styles-module__settingsOptions___LyrBA {
  display: flex;
  gap: 0.25rem;
}

.styles-module__settingsOption___UNa12 {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;
  padding: 0.375rem 0.5rem;
  border: none;
  border-radius: 0.375rem;
  background: transparent;
  font-size: 0.6875rem;
  font-weight: 500;
  color: rgba(0, 0, 0, 0.7);
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}
.styles-module__settingsOption___UNa12:hover {
  background: rgba(0, 0, 0, 0.05);
}
.styles-module__settingsOption___UNa12.styles-module__selected___OwRqP {
  background: color-mix(in srgb, var(--agentation-color-blue) 15%, transparent);
  color: var(--agentation-color-blue);
}

.styles-module__sliderContainer___ducXj {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.styles-module__slider___GLdxp {
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: 4px;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 2px;
  outline: none;
  cursor: pointer;
}
.styles-module__slider___GLdxp::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 14px;
  height: 14px;
  background: white;
  border-radius: 50%;
  cursor: pointer;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
}
.styles-module__slider___GLdxp::-moz-range-thumb {
  width: 14px;
  height: 14px;
  background: white;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
}
.styles-module__slider___GLdxp:hover::-webkit-slider-thumb {
  transform: scale(1.15);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.4);
}
.styles-module__slider___GLdxp:hover::-moz-range-thumb {
  transform: scale(1.15);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.4);
}

.styles-module__sliderLabels___FhLDB {
  display: flex;
  justify-content: space-between;
}

.styles-module__sliderLabel___U8sPr {
  font-size: 0.625rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.4);
  cursor: pointer;
  transition: color 0.15s ease;
}
.styles-module__sliderLabel___U8sPr:hover {
  color: rgba(255, 255, 255, 0.7);
}
.styles-module__sliderLabel___U8sPr.styles-module__active___-zoN6 {
  color: rgba(255, 255, 255, 0.9);
}

.styles-module__colorOptions___iHCNX {
  display: flex;
  gap: 0.5rem;
  margin-top: 0.375rem;
  margin-bottom: 1px;
}

.styles-module__colorOption___IodiY {
  display: block;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 2px solid transparent;
  background-color: var(--swatch);
  cursor: pointer;
  transition: transform 0.2s cubic-bezier(0.25, 1, 0.5, 1);
}
@supports (color: color(display-p3 0 0 0)) {
  .styles-module__colorOption___IodiY {
    background-color: var(--swatch-p3);
  }
}
.styles-module__colorOption___IodiY:hover {
  transform: scale(1.15);
}
.styles-module__colorOption___IodiY.styles-module__selected___OwRqP {
  transform: scale(0.83);
}

.styles-module__colorOptionRing___U2xpo {
  display: flex;
  width: 24px;
  height: 24px;
  border: 2px solid transparent;
  border-radius: 50%;
  transition: border-color 0.3s ease;
}
.styles-module__colorOptionRing___U2xpo.styles-module__selected___OwRqP {
  border-color: var(--swatch);
}
@supports (color: color(display-p3 0 0 0)) {
  .styles-module__colorOptionRing___U2xpo.styles-module__selected___OwRqP {
    border-color: var(--swatch-p3);
  }
}

.styles-module__settingsToggle___fBrFn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
}
.styles-module__settingsToggle___fBrFn + .styles-module__settingsToggle___fBrFn {
  margin-top: calc(0.5rem + 6px);
}
.styles-module__settingsToggle___fBrFn input[type=checkbox] {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
}
.styles-module__settingsToggle___fBrFn.styles-module__settingsToggleMarginBottom___MZUyF {
  margin-bottom: calc(0.5rem + 6px);
}

@keyframes styles-module__mcpPulse___uNggr {
  0% {
    box-shadow: 0 0 0 0 color-mix(in srgb, var(--agentation-color-green) 50%, transparent);
  }
  70% {
    box-shadow: 0 0 0 6px color-mix(in srgb, var(--agentation-color-green) 0%, transparent);
  }
  100% {
    box-shadow: 0 0 0 0 color-mix(in srgb, var(--agentation-color-green) 0%, transparent);
  }
}
@keyframes styles-module__mcpPulseError___fov9B {
  0% {
    box-shadow: 0 0 0 0 color-mix(in srgb, var(--agentation-color-red) 50%, transparent);
  }
  70% {
    box-shadow: 0 0 0 6px color-mix(in srgb, var(--agentation-color-red) 0%, transparent);
  }
  100% {
    box-shadow: 0 0 0 0 color-mix(in srgb, var(--agentation-color-red) 0%, transparent);
  }
}
.styles-module__mcpStatusDot___ibgkc {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}
.styles-module__mcpStatusDot___ibgkc.styles-module__connecting___uo-CW {
  background-color: var(--agentation-color-yellow);
  animation: styles-module__mcpPulse___uNggr 1.5s infinite;
}
.styles-module__mcpStatusDot___ibgkc.styles-module__connected___7c28g {
  background-color: var(--agentation-color-green);
  animation: styles-module__mcpPulse___uNggr 2.5s ease-in-out infinite;
}
.styles-module__mcpStatusDot___ibgkc.styles-module__disconnected___cHPxR {
  background-color: var(--agentation-color-red);
  animation: styles-module__mcpPulseError___fov9B 2s infinite;
}

.styles-module__drawCanvas___7cG9U {
  position: fixed;
  inset: 0;
  z-index: 99996;
  pointer-events: none !important;
}
.styles-module__drawCanvas___7cG9U.styles-module__active___-zoN6 {
  pointer-events: auto !important;
  cursor: crosshair !important;
}
.styles-module__drawCanvas___7cG9U.styles-module__active___-zoN6[data-stroke-hover] {
  cursor: pointer !important;
}

.styles-module__dragSelection___kZLq2 {
  position: fixed;
  top: 0;
  left: 0;
  border: 2px solid color-mix(in srgb, var(--agentation-color-green) 60%, transparent);
  border-radius: 4px;
  background-color: color-mix(in srgb, var(--agentation-color-green) 8%, transparent);
  pointer-events: none;
  z-index: 99997;
  will-change: transform, width, height;
  contain: layout style;
}

.styles-module__dragCount___KM90j {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background-color: var(--agentation-color-green);
  color: white;
  font-size: 0.875rem;
  font-weight: 600;
  padding: 0.25rem 0.5rem;
  border-radius: 1rem;
  min-width: 1.5rem;
  text-align: center;
}

.styles-module__highlightsContainer___-0xzG {
  position: fixed;
  top: 0;
  left: 0;
  pointer-events: none;
  z-index: 99996;
}

.styles-module__selectedElementHighlight___fyVlI {
  position: fixed;
  top: 0;
  left: 0;
  border: 2px solid color-mix(in srgb, var(--agentation-color-green) 50%, transparent);
  border-radius: 4px;
  background: color-mix(in srgb, var(--agentation-color-green) 6%, transparent);
  pointer-events: none;
  will-change: transform, width, height;
  contain: layout style;
}

[data-agentation-theme=light] .styles-module__toolbarContainer___dIhma {
  background: #fff;
  color: rgba(0, 0, 0, 0.85);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08), 0 4px 16px rgba(0, 0, 0, 0.06), 0 0 0 1px rgba(0, 0, 0, 0.04);
}
[data-agentation-theme=light] .styles-module__toolbarContainer___dIhma.styles-module__collapsed___Rydsn:hover {
  background: #f5f5f5;
}
[data-agentation-theme=light] .styles-module__toggleContent___0yfyP {
  color: rgba(0, 0, 0, 0.85);
}
[data-agentation-theme=light] .styles-module__toggleContent___0yfyP.styles-module__expandedToggle___F7SRN {
  color: rgba(0, 0, 0, 0.5);
}
[data-agentation-theme=light] .styles-module__toggleContent___0yfyP.styles-module__expandedToggle___F7SRN:hover {
  color: rgba(0, 0, 0, 0.85);
}
[data-agentation-theme=light] .styles-module__toggleContent___0yfyP.styles-module__expandedToggle___F7SRN:hover::before {
  background: rgba(0, 0, 0, 0.06);
}
[data-agentation-theme=light] .styles-module__controlButton___8Q0jc {
  color: rgba(0, 0, 0, 0.5);
}
[data-agentation-theme=light] .styles-module__controlButton___8Q0jc:hover:not(:disabled):not([data-active=true]):not([data-failed=true]):not([data-auto-sync=true]):not([data-error=true]):not([data-no-hover=true]) {
  background: rgba(0, 0, 0, 0.06);
  color: rgba(0, 0, 0, 0.85);
}
[data-agentation-theme=light] .styles-module__controlButton___8Q0jc[data-active=true] {
  color: var(--agentation-color-blue);
  background: color-mix(in srgb, var(--agentation-color-blue) 15%, transparent);
}
[data-agentation-theme=light] .styles-module__controlButton___8Q0jc[data-error=true] {
  color: var(--agentation-color-red);
  background: color-mix(in srgb, var(--agentation-color-red) 15%, transparent);
}
[data-agentation-theme=light] .styles-module__controlButton___8Q0jc[data-danger]:hover:not(:disabled):not([data-active=true]):not([data-failed=true]) {
  color: var(--agentation-color-red);
  background: color-mix(in srgb, var(--agentation-color-red) 15%, transparent);
}
[data-agentation-theme=light] .styles-module__controlButton___8Q0jc[data-auto-sync=true] {
  color: var(--agentation-color-green);
  background: transparent;
}
[data-agentation-theme=light] .styles-module__controlButton___8Q0jc[data-failed=true] {
  color: var(--agentation-color-red);
  background: color-mix(in srgb, var(--agentation-color-red) 15%, transparent);
}
[data-agentation-theme=light] .styles-module__buttonTooltip___Burd9 {
  background: #fff;
  color: rgba(0, 0, 0, 0.85);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08), 0 4px 16px rgba(0, 0, 0, 0.06), 0 0 0 1px rgba(0, 0, 0, 0.04);
}
[data-agentation-theme=light] .styles-module__buttonTooltip___Burd9::after {
  background: #fff;
}
[data-agentation-theme=light] .styles-module__divider___c--s1 {
  background: rgba(0, 0, 0, 0.1);
}`,j={toolbar:"styles-module__toolbar___wNsdK",markersLayer:"styles-module__markersLayer___-25j1",fixedMarkersLayer:"styles-module__fixedMarkersLayer___ffyX6",controlsContent:"styles-module__controlsContent___9GJWU",disableTransitions:"styles-module__disableTransitions___EopxO",positionContext:"styles-module__positionContext___AZFHE",toolbarContainer:"styles-module__toolbarContainer___dIhma",entrance:"styles-module__entrance___sgHd8",toolbarEnter:"styles-module__toolbarEnter___u8RRu",hiding:"styles-module__hiding___1td44",toolbarHide:"styles-module__toolbarHide___y8kaT",collapsed:"styles-module__collapsed___Rydsn",expanded:"styles-module__expanded___ofKPx",serverConnected:"styles-module__serverConnected___Gfbou",buttonWrapper:"styles-module__buttonWrapper___rBcdv",toggleWrapper:"styles-module__toggleWrapper___7N0-q",togglePlaceholder:"styles-module__togglePlaceholder___wnqrL",toggleContent:"styles-module__toggleContent___0yfyP",expandedToggle:"styles-module__expandedToggle___F7SRN",toggleGlyph:"styles-module__toggleGlyph___R7Oom",toggleIcon:"styles-module__toggleIcon___Jbtus",toggleTopLine:"styles-module__toggleTopLine___hQaCm",toggleMiddleLine:"styles-module__toggleMiddleLine___sFFVe",toggleBottomLine:"styles-module__toggleBottomLine___V-jX3",toggleSparkle:"styles-module__toggleSparkle___eeF99",controlButton:"styles-module__controlButton___8Q0jc",visible:"styles-module__visible___KHwEW",hidden:"styles-module__hidden___Ae8H4",badge:"styles-module__badge___2XsgF",fadeOut:"styles-module__fadeOut___6Ut6-",badgeEnter:"styles-module__badgeEnter___mVQLj",statusShowing:"styles-module__statusShowing___te6iu",buttonBadge:"styles-module__buttonBadge___NeFWb",mcpIndicator:"styles-module__mcpIndicator___zGJeL",connected:"styles-module__connected___7c28g",mcpIndicatorPulseConnected:"styles-module__mcpIndicatorPulseConnected___EDodZ",connecting:"styles-module__connecting___uo-CW",mcpIndicatorPulseConnecting:"styles-module__mcpIndicatorPulseConnecting___cCYte",connectionIndicatorWrapper:"styles-module__connectionIndicatorWrapper___L-e-3",connectionIndicator:"styles-module__connectionIndicator___afk9p",connectionIndicatorVisible:"styles-module__connectionIndicatorVisible___C-i5B",connectionIndicatorConnected:"styles-module__connectionIndicatorConnected___IY8pR",connectionPulse:"styles-module__connectionPulse___-Zycw",connectionIndicatorDisconnected:"styles-module__connectionIndicatorDisconnected___kmpaZ",connectionIndicatorConnecting:"styles-module__connectionIndicatorConnecting___QmSLH",buttonTooltip:"styles-module__buttonTooltip___Burd9",tooltipsInSession:"styles-module__tooltipsInSession___-0lHH",sendButtonWrapper:"styles-module__sendButtonWrapper___UUxG6",sendButtonVisible:"styles-module__sendButtonVisible___WPSQU",shortcut:"styles-module__shortcut___lEAQk",tooltipBelow:"styles-module__tooltipBelow___m6ats",tooltipsHidden:"styles-module__tooltipsHidden___VtLJG",tooltipVisible:"styles-module__tooltipVisible___0jcCv",buttonWrapperAlignLeft:"styles-module__buttonWrapperAlignLeft___myzIp",buttonWrapperAlignRight:"styles-module__buttonWrapperAlignRight___HCQFR",divider:"styles-module__divider___c--s1",overlay:"styles-module__overlay___Q1O9y",hoverHighlight:"styles-module__hoverHighlight___ogakW",enter:"styles-module__enter___WFIki",hoverHighlightIn:"styles-module__hoverHighlightIn___6WYHY",multiSelectOutline:"styles-module__multiSelectOutline___cSJ-m",fadeIn:"styles-module__fadeIn___b9qmf",exit:"styles-module__exit___fyOJ0",singleSelectOutline:"styles-module__singleSelectOutline___QhX-O",hoverTooltip:"styles-module__hoverTooltip___bvLk7",hoverTooltipIn:"styles-module__hoverTooltipIn___FYGQx",hoverReactPath:"styles-module__hoverReactPath___gx1IJ",hoverElementName:"styles-module__hoverElementName___QMLMl",marker:"styles-module__marker___6sQrs",clearing:"styles-module__clearing___FQ--7",markerIn:"styles-module__markerIn___5FaAP",markerOut:"styles-module__markerOut___GU5jX",pending:"styles-module__pending___2IHLC",fixed:"styles-module__fixed___dBMHC",multiSelect:"styles-module__multiSelect___YWiuz",hovered:"styles-module__hovered___ZgXIy",renumber:"styles-module__renumber___nCTxD",renumberRoll:"styles-module__renumberRoll___Wgbq3",markerTooltip:"styles-module__markerTooltip___aLJID",tooltipIn:"styles-module__tooltipIn___0N31w",markerQuote:"styles-module__markerQuote___FHmrz",markerNote:"styles-module__markerNote___QkrrS",markerHint:"styles-module__markerHint___2iF-6",settingsPanel:"styles-module__settingsPanel___OxX3Y",settingsHeader:"styles-module__settingsHeader___pwDY9",settingsBrand:"styles-module__settingsBrand___0gJeM",settingsBrandSlash:"styles-module__settingsBrandSlash___uTG18",settingsVersion:"styles-module__settingsVersion___TUcFq",settingsSection:"styles-module__settingsSection___m-YM2",settingsLabel:"styles-module__settingsLabel___8UjfX",cycleButton:"styles-module__cycleButton___FMKfw",cycleDot:"styles-module__cycleDot___nPgLY",dropdownButton:"styles-module__dropdownButton___16NPz",toggleLabel:"styles-module__toggleLabel___Xm8Aa",customCheckbox:"styles-module__customCheckbox___U39ax",sliderLabel:"styles-module__sliderLabel___U8sPr",slider:"styles-module__slider___GLdxp",themeToggle:"styles-module__themeToggle___2rUjA",settingsOption:"styles-module__settingsOption___UNa12",selected:"styles-module__selected___OwRqP",settingsPanelContainer:"styles-module__settingsPanelContainer___Xksv8",settingsPage:"styles-module__settingsPage___6YfHH",slideLeft:"styles-module__slideLeft___Ps01J",automationsPage:"styles-module__automationsPage___uvCq6",slideIn:"styles-module__slideIn___4-qXe",settingsNavLink:"styles-module__settingsNavLink___wCzJt",settingsNavLinkRight:"styles-module__settingsNavLinkRight___ZWwhj",mcpNavIndicator:"styles-module__mcpNavIndicator___cl9pO",mcpPulse:"styles-module__mcpPulse___uNggr",settingsBackButton:"styles-module__settingsBackButton___bIe2j",automationHeader:"styles-module__automationHeader___InP0r",automationDescription:"styles-module__automationDescription___NKlmo",learnMoreLink:"styles-module__learnMoreLink___8xv-x",autoSendRow:"styles-module__autoSendRow___UblX5",autoSendLabel:"styles-module__autoSendLabel___icDc2",active:"styles-module__active___-zoN6",webhookUrlInput:"styles-module__webhookUrlInput___2375C",settingsSectionExtraPadding:"styles-module__settingsSectionExtraPadding___jdhFV",settingsSectionGrow:"styles-module__settingsSectionGrow___h-5HZ",settingsRow:"styles-module__settingsRow___3sdhc",settingsRowMarginTop:"styles-module__settingsRowMarginTop___zA0Sp",dropdownContainer:"styles-module__dropdownContainer___BVnxe",settingsRowDisabled:"styles-module__settingsRowDisabled___EgS0V",toggleSwitch:"styles-module__toggleSwitch___l4Ygm",cycleButtonText:"styles-module__cycleButtonText___fD1LR",cycleTextIn:"styles-module__cycleTextIn___Q6zJf",cycleDots:"styles-module__cycleDots___LWuoQ",dropdownMenu:"styles-module__dropdownMenu___k73ER",scaleIn:"styles-module__scaleIn___c-r1K",dropdownItem:"styles-module__dropdownItem___ylsLj",settingsLabelMarker:"styles-module__settingsLabelMarker___ewdtV",settingsOptions:"styles-module__settingsOptions___LyrBA",sliderContainer:"styles-module__sliderContainer___ducXj",sliderLabels:"styles-module__sliderLabels___FhLDB",colorOptions:"styles-module__colorOptions___iHCNX",colorOption:"styles-module__colorOption___IodiY",colorOptionRing:"styles-module__colorOptionRing___U2xpo",settingsToggle:"styles-module__settingsToggle___fBrFn",settingsToggleMarginBottom:"styles-module__settingsToggleMarginBottom___MZUyF",mcpStatusDot:"styles-module__mcpStatusDot___ibgkc",disconnected:"styles-module__disconnected___cHPxR",mcpPulseError:"styles-module__mcpPulseError___fov9B",drawCanvas:"styles-module__drawCanvas___7cG9U",dragSelection:"styles-module__dragSelection___kZLq2",dragCount:"styles-module__dragCount___KM90j",highlightsContainer:"styles-module__highlightsContainer___-0xzG",selectedElementHighlight:"styles-module__selectedElementHighlight___fyVlI",scaleOut:"styles-module__scaleOut___Wctwz",slideUp:"styles-module__slideUp___kgD36",slideDown:"styles-module__slideDown___zcdje"};function ox({active:e}){return(0,si.jsxs)("svg",{className:j.toggleGlyph,"data-active":e,width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,si.jsx)("path",{className:j.toggleTopLine,d:"M5.5 6.75H18.5"}),(0,si.jsx)("path",{className:j.toggleMiddleLine,d:"M5.5 12H11.5"}),(0,si.jsx)("path",{className:j.toggleBottomLine,d:"M5.5 17.25H9.25"}),(0,si.jsx)("path",{className:j.toggleSparkle,d:"M16 12.75L16.5179 13.9677C16.8078 14.6494 17.3506 15.1922 18.0323 15.4821L19.25 16L18.0323 16.5179C17.3506 16.8078 16.8078 17.3506 16.5179 18.0323L16 19.25L15.4821 18.0323C15.1922 17.3506 14.6494 16.8078 13.9677 16.5179L12.75 16L13.9677 15.4821C14.6494 15.1922 15.1922 14.6494 15.4821 13.9677L16 12.75Z"})]})}var re={navigation:{width:800,height:56},hero:{width:800,height:320},header:{width:800,height:80},section:{width:800,height:400},sidebar:{width:240,height:400},footer:{width:800,height:160},modal:{width:480,height:300},card:{width:280,height:240},text:{width:400,height:120},image:{width:320,height:200},video:{width:480,height:270},table:{width:560,height:220},grid:{width:600,height:300},list:{width:300,height:180},chart:{width:400,height:240},button:{width:140,height:40},input:{width:280,height:56},form:{width:360,height:320},tabs:{width:480,height:240},dropdown:{width:200,height:200},toggle:{width:44,height:24},search:{width:320,height:44},avatar:{width:48,height:48},badge:{width:80,height:28},breadcrumb:{width:300,height:24},pagination:{width:300,height:36},progress:{width:240,height:8},divider:{width:600,height:1},accordion:{width:400,height:200},carousel:{width:600,height:300},toast:{width:320,height:64},tooltip:{width:180,height:40},pricing:{width:300,height:360},testimonial:{width:360,height:200},cta:{width:600,height:160},alert:{width:400,height:56},banner:{width:800,height:48},stat:{width:200,height:120},stepper:{width:480,height:48},tag:{width:72,height:28},rating:{width:160,height:28},map:{width:480,height:300},timeline:{width:360,height:320},fileUpload:{width:360,height:180},codeBlock:{width:480,height:200},calendar:{width:300,height:300},notification:{width:360,height:72},productCard:{width:280,height:360},profile:{width:280,height:200},drawer:{width:320,height:400},popover:{width:240,height:160},logo:{width:120,height:40},faq:{width:560,height:320},gallery:{width:560,height:360},checkbox:{width:20,height:20},radio:{width:20,height:20},slider:{width:240,height:32},datePicker:{width:300,height:320},skeleton:{width:320,height:120},chip:{width:96,height:32},icon:{width:24,height:24},spinner:{width:32,height:32},feature:{width:360,height:200},team:{width:560,height:280},login:{width:360,height:360},contact:{width:400,height:320}},Ag=[{section:"Layout",items:[{type:"navigation",label:"Navigation",...re.navigation},{type:"header",label:"Header",...re.header},{type:"hero",label:"Hero",...re.hero},{type:"section",label:"Section",...re.section},{type:"sidebar",label:"Sidebar",...re.sidebar},{type:"footer",label:"Footer",...re.footer},{type:"modal",label:"Modal",...re.modal},{type:"banner",label:"Banner",...re.banner},{type:"drawer",label:"Drawer",...re.drawer},{type:"popover",label:"Popover",...re.popover},{type:"divider",label:"Divider",...re.divider}]},{section:"Content",items:[{type:"card",label:"Card",...re.card},{type:"text",label:"Text",...re.text},{type:"image",label:"Image",...re.image},{type:"video",label:"Video",...re.video},{type:"table",label:"Table",...re.table},{type:"grid",label:"Grid",...re.grid},{type:"list",label:"List",...re.list},{type:"chart",label:"Chart",...re.chart},{type:"codeBlock",label:"Code Block",...re.codeBlock},{type:"map",label:"Map",...re.map},{type:"timeline",label:"Timeline",...re.timeline},{type:"calendar",label:"Calendar",...re.calendar},{type:"accordion",label:"Accordion",...re.accordion},{type:"carousel",label:"Carousel",...re.carousel},{type:"logo",label:"Logo",...re.logo},{type:"faq",label:"FAQ",...re.faq},{type:"gallery",label:"Gallery",...re.gallery}]},{section:"Controls",items:[{type:"button",label:"Button",...re.button},{type:"input",label:"Input",...re.input},{type:"search",label:"Search",...re.search},{type:"form",label:"Form",...re.form},{type:"tabs",label:"Tabs",...re.tabs},{type:"dropdown",label:"Dropdown",...re.dropdown},{type:"toggle",label:"Toggle",...re.toggle},{type:"stepper",label:"Stepper",...re.stepper},{type:"rating",label:"Rating",...re.rating},{type:"fileUpload",label:"File Upload",...re.fileUpload},{type:"checkbox",label:"Checkbox",...re.checkbox},{type:"radio",label:"Radio",...re.radio},{type:"slider",label:"Slider",...re.slider},{type:"datePicker",label:"Date Picker",...re.datePicker}]},{section:"Elements",items:[{type:"avatar",label:"Avatar",...re.avatar},{type:"badge",label:"Badge",...re.badge},{type:"tag",label:"Tag",...re.tag},{type:"breadcrumb",label:"Breadcrumb",...re.breadcrumb},{type:"pagination",label:"Pagination",...re.pagination},{type:"progress",label:"Progress",...re.progress},{type:"alert",label:"Alert",...re.alert},{type:"toast",label:"Toast",...re.toast},{type:"notification",label:"Notification",...re.notification},{type:"tooltip",label:"Tooltip",...re.tooltip},{type:"stat",label:"Stat",...re.stat},{type:"skeleton",label:"Skeleton",...re.skeleton},{type:"chip",label:"Chip",...re.chip},{type:"icon",label:"Icon",...re.icon},{type:"spinner",label:"Spinner",...re.spinner}]},{section:"Blocks",items:[{type:"pricing",label:"Pricing",...re.pricing},{type:"testimonial",label:"Testimonial",...re.testimonial},{type:"cta",label:"CTA",...re.cta},{type:"productCard",label:"Product Card",...re.productCard},{type:"profile",label:"Profile",...re.profile},{type:"feature",label:"Feature",...re.feature},{type:"team",label:"Team",...re.team},{type:"login",label:"Login",...re.login},{type:"contact",label:"Contact",...re.contact}]}],po={};for(let e of Ag)for(let t of e.items)po[t.type]=t;function H({w:e,h:t=3,strong:n}){return(0,d.jsx)("div",{style:{width:typeof e=="number"?`${e}px`:e,height:t,borderRadius:2,background:n?"var(--agd-bar-strong)":"var(--agd-bar)",flexShrink:0}})}function _t({w:e,h:t,radius:n=3,style:o}){return(0,d.jsx)("div",{style:{width:typeof e=="number"?`${e}px`:e,height:typeof t=="number"?`${t}px`:t,borderRadius:n,border:"1px dashed var(--agd-stroke)",background:"var(--agd-fill)",flexShrink:0,...o}})}function yn({size:e}){return(0,d.jsx)("div",{style:{width:e,height:e,borderRadius:"50%",border:"1px dashed var(--agd-stroke)",background:"var(--agd-fill)",flexShrink:0}})}function rx({width:e,height:t}){let n=Math.max(8,t*.2);return(0,d.jsxs)("div",{style:{display:"flex",alignItems:"center",height:"100%",padding:`0 ${n}px`,gap:e*.02},children:[(0,d.jsx)(_t,{w:Math.max(20,t*.5),h:Math.max(12,t*.4),radius:2}),(0,d.jsxs)("div",{style:{flex:1,display:"flex",gap:e*.03,marginLeft:e*.04},children:[(0,d.jsx)(H,{w:e*.06}),(0,d.jsx)(H,{w:e*.07}),(0,d.jsx)(H,{w:e*.05}),(0,d.jsx)(H,{w:e*.06})]}),(0,d.jsx)(_t,{w:e*.1,h:Math.min(28,t*.5),radius:4})]})}function ix({width:e,height:t,text:n}){return(0,d.jsxs)("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",height:"100%",gap:t*.05},children:[n?(0,d.jsx)("span",{style:{fontSize:Math.min(20,t*.08),fontWeight:600,color:"var(--agd-text-3)",textAlign:"center",maxWidth:"80%"},children:n}):(0,d.jsx)(H,{w:e*.5,h:Math.max(6,t*.04),strong:!0}),(0,d.jsx)(H,{w:e*.6}),(0,d.jsx)(H,{w:e*.4}),(0,d.jsx)(_t,{w:Math.min(140,e*.2),h:Math.min(36,t*.12),radius:6,style:{marginTop:t*.06}})]})}function sx({width:e,height:t}){let n=Math.max(3,Math.floor(t/36));return(0,d.jsxs)("div",{style:{padding:e*.08,display:"flex",flexDirection:"column",gap:t*.03},children:[(0,d.jsx)(H,{w:e*.6,h:4,strong:!0}),Array.from({length:n},(o,r)=>(0,d.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:6},children:[(0,d.jsx)(_t,{w:10,h:10,radius:2}),(0,d.jsx)(H,{w:e*(.4+r*17%30/100)})]},r))]})}function lx({width:e,height:t}){let n=Math.max(2,Math.min(4,Math.floor(e/160)));return(0,d.jsx)("div",{style:{display:"flex",padding:`${t*.12}px ${e*.03}px`,gap:e*.05},children:Array.from({length:n},(o,r)=>(0,d.jsxs)("div",{style:{flex:1,display:"flex",flexDirection:"column",gap:4},children:[(0,d.jsx)(H,{w:"60%",h:3,strong:!0}),(0,d.jsx)(H,{w:"80%",h:2}),(0,d.jsx)(H,{w:"70%",h:2}),(0,d.jsx)(H,{w:"60%",h:2})]},r))})}function ax({width:e,height:t}){return(0,d.jsxs)("div",{style:{height:"100%",display:"flex",flexDirection:"column"},children:[(0,d.jsxs)("div",{style:{padding:"10px 12px",borderBottom:"1px solid var(--agd-stroke)",display:"flex",alignItems:"center",justifyContent:"space-between"},children:[(0,d.jsx)(H,{w:e*.3,h:4,strong:!0}),(0,d.jsx)("div",{style:{width:14,height:14,border:"1px solid var(--agd-stroke)",borderRadius:3}})]}),(0,d.jsxs)("div",{style:{flex:1,padding:12,display:"flex",flexDirection:"column",gap:6},children:[(0,d.jsx)(H,{w:"90%"}),(0,d.jsx)(H,{w:"70%"}),(0,d.jsx)(H,{w:"80%"})]}),(0,d.jsxs)("div",{style:{padding:"10px 12px",borderTop:"1px solid var(--agd-stroke)",display:"flex",justifyContent:"flex-end",gap:8},children:[(0,d.jsx)(_t,{w:70,h:26,radius:4}),(0,d.jsx)(_t,{w:70,h:26,radius:4,style:{background:"var(--agd-bar)"}})]})]})}function cx({width:e,height:t}){return(0,d.jsxs)("div",{style:{height:"100%",display:"flex",flexDirection:"column"},children:[(0,d.jsx)("div",{style:{height:"40%",background:"var(--agd-fill)",borderBottom:"1px dashed var(--agd-stroke)"}}),(0,d.jsxs)("div",{style:{flex:1,padding:10,display:"flex",flexDirection:"column",gap:5},children:[(0,d.jsx)(H,{w:"70%",h:4,strong:!0}),(0,d.jsx)(H,{w:"95%",h:2}),(0,d.jsx)(H,{w:"85%",h:2}),(0,d.jsx)(H,{w:"50%",h:2})]})]})}function dx({width:e,height:t,text:n}){if(n)return(0,d.jsx)("div",{style:{padding:4,fontSize:Math.min(14,t*.3),lineHeight:1.5,color:"var(--agd-text-3)",wordBreak:"break-word",overflow:"hidden"},children:n});let o=Math.max(2,Math.floor(t/18));return(0,d.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:6,padding:4},children:[(0,d.jsx)(H,{w:e*.6,h:5,strong:!0}),Array.from({length:o},(r,i)=>(0,d.jsx)(H,{w:`${70+i*13%25}%`,h:2},i))]})}function ux({width:e,height:t}){return(0,d.jsx)("div",{style:{height:"100%",position:"relative"},children:(0,d.jsxs)("svg",{width:"100%",height:"100%",viewBox:`0 0 ${e} ${t}`,preserveAspectRatio:"none",fill:"none",children:[(0,d.jsx)("line",{x1:"0",y1:"0",x2:e,y2:t,stroke:"var(--agd-stroke)",strokeWidth:"1"}),(0,d.jsx)("line",{x1:e,y1:"0",x2:"0",y2:t,stroke:"var(--agd-stroke)",strokeWidth:"1"}),(0,d.jsx)("circle",{cx:e*.3,cy:t*.3,r:Math.min(e,t)*.08,fill:"var(--agd-fill)",stroke:"var(--agd-stroke)",strokeWidth:"0.8"})]})})}function _x({width:e,height:t}){let n=Math.max(2,Math.min(5,Math.floor(e/100))),o=Math.max(2,Math.min(6,Math.floor(t/32)));return(0,d.jsxs)("div",{style:{height:"100%",display:"flex",flexDirection:"column"},children:[(0,d.jsx)("div",{style:{display:"flex",borderBottom:"1px solid var(--agd-stroke)",padding:"6px 0"},children:Array.from({length:n},(r,i)=>(0,d.jsx)("div",{style:{flex:1,padding:"0 8px"},children:(0,d.jsx)(H,{w:"70%",h:3,strong:!0})},i))}),Array.from({length:o},(r,i)=>(0,d.jsx)("div",{style:{display:"flex",borderBottom:"1px solid rgba(255,255,255,0.03)",padding:"6px 0"},children:Array.from({length:n},(s,l)=>(0,d.jsx)("div",{style:{flex:1,padding:"0 8px"},children:(0,d.jsx)(H,{w:`${50+(i*7+l*13)%40}%`,h:2})},l))},i))]})}function fx({width:e,height:t}){let n=Math.max(2,Math.floor(t/28));return(0,d.jsx)("div",{style:{display:"flex",flexDirection:"column",gap:4,padding:4},children:Array.from({length:n},(o,r)=>(0,d.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:8,padding:"4px 0"},children:[(0,d.jsx)(yn,{size:8}),(0,d.jsx)(H,{w:`${55+r*17%35}%`,h:2})]},r))})}function px({width:e,height:t,text:n}){return(0,d.jsx)("div",{style:{height:"100%",borderRadius:Math.min(8,t/3),border:"1px solid var(--agd-stroke)",background:"var(--agd-fill)",display:"flex",alignItems:"center",justifyContent:"center"},children:n?(0,d.jsx)("span",{style:{fontSize:Math.min(13,t*.4),fontWeight:500,color:"var(--agd-text-3)",letterSpacing:"-0.01em"},children:n}):(0,d.jsx)(H,{w:Math.max(20,e*.5),h:3,strong:!0})})}function hx({width:e,height:t}){return(0,d.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:4,height:"100%",justifyContent:"center"},children:[(0,d.jsx)(H,{w:Math.min(80,e*.3),h:2}),(0,d.jsx)("div",{style:{height:Math.min(36,t*.6),borderRadius:4,border:"1px dashed var(--agd-stroke)",background:"var(--agd-fill)",display:"flex",alignItems:"center",paddingLeft:8},children:(0,d.jsx)(H,{w:"40%",h:2})})]})}function mx({width:e,height:t}){let n=Math.max(2,Math.min(5,Math.floor(t/56)));return(0,d.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:t*.04,padding:8},children:[Array.from({length:n},(o,r)=>(0,d.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:4},children:[(0,d.jsx)(H,{w:60+r*17%30,h:2}),(0,d.jsx)(_t,{w:"100%",h:28,radius:4})]},r)),(0,d.jsx)(_t,{w:Math.min(120,e*.35),h:30,radius:6,style:{marginTop:8,alignSelf:"flex-end",background:"var(--agd-bar)"}})]})}function gx({width:e,height:t}){let n=Math.max(2,Math.min(4,Math.floor(e/120)));return(0,d.jsxs)("div",{style:{height:"100%",display:"flex",flexDirection:"column"},children:[(0,d.jsx)("div",{style:{display:"flex",gap:2,borderBottom:"1px solid var(--agd-stroke)"},children:Array.from({length:n},(o,r)=>(0,d.jsx)("div",{style:{padding:"8px 12px",borderBottom:r===0?"2px solid var(--agd-bar-strong)":"none"},children:(0,d.jsx)(H,{w:60,h:3,strong:r===0})},r))}),(0,d.jsxs)("div",{style:{flex:1,padding:12,display:"flex",flexDirection:"column",gap:6},children:[(0,d.jsx)(H,{w:"80%",h:2}),(0,d.jsx)(H,{w:"65%",h:2}),(0,d.jsx)(H,{w:"75%",h:2})]})]})}function yx({width:e,height:t}){let n=Math.min(e,t)/2;return(0,d.jsxs)("svg",{width:"100%",height:"100%",viewBox:`0 0 ${e} ${t}`,fill:"none",children:[(0,d.jsx)("circle",{cx:e/2,cy:t/2,r:n-1,stroke:"var(--agd-stroke)",fill:"var(--agd-fill)",strokeWidth:"1.5",strokeDasharray:"3 2"}),(0,d.jsx)("circle",{cx:e/2,cy:t*.38,r:n*.28,stroke:"var(--agd-stroke)",fill:"var(--agd-fill)",strokeWidth:"0.8"}),(0,d.jsx)("path",{d:`M${e/2-n*.55} ${t*.78} C${e/2-n*.55} ${t*.55} ${e/2+n*.55} ${t*.55} ${e/2+n*.55} ${t*.78}`,stroke:"var(--agd-stroke)",fill:"var(--agd-fill)",strokeWidth:"0.8"})]})}function xx({width:e,height:t}){return(0,d.jsx)("div",{style:{height:"100%",borderRadius:t/2,border:"1px solid var(--agd-stroke)",background:"var(--agd-fill)",display:"flex",alignItems:"center",justifyContent:"center"},children:(0,d.jsx)(H,{w:Math.max(16,e*.5),h:2,strong:!0})})}function vx({width:e,height:t}){return(0,d.jsxs)("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",height:"100%",gap:t*.08},children:[(0,d.jsx)(H,{w:e*.5,h:Math.max(5,t*.06),strong:!0}),(0,d.jsx)(H,{w:e*.35})]})}function wx({width:e,height:t}){return(0,d.jsxs)("div",{style:{display:"flex",flexDirection:"column",height:"100%",gap:t*.04,padding:e*.04},children:[(0,d.jsx)(H,{w:e*.3,h:4,strong:!0}),(0,d.jsx)(H,{w:e*.7}),(0,d.jsx)(H,{w:e*.5}),(0,d.jsxs)("div",{style:{flex:1,display:"flex",gap:e*.03,marginTop:t*.06},children:[(0,d.jsx)(_t,{w:"33%",h:"100%",radius:4}),(0,d.jsx)(_t,{w:"33%",h:"100%",radius:4}),(0,d.jsx)(_t,{w:"33%",h:"100%",radius:4})]})]})}function bx({width:e,height:t}){let n=Math.max(2,Math.min(4,Math.floor(e/140))),o=Math.max(1,Math.min(3,Math.floor(t/120)));return(0,d.jsx)("div",{style:{display:"grid",gridTemplateColumns:`repeat(${n}, 1fr)`,gridTemplateRows:`repeat(${o}, 1fr)`,gap:6,height:"100%"},children:Array.from({length:n*o},(r,i)=>(0,d.jsx)(_t,{w:"100%",h:"100%",radius:4},i))})}function kx({width:e,height:t}){let n=Math.max(2,Math.floor((t-32)/28));return(0,d.jsxs)("div",{style:{height:"100%",display:"flex",flexDirection:"column"},children:[(0,d.jsx)("div",{style:{padding:"6px 8px",borderBottom:"1px solid var(--agd-stroke)"},children:(0,d.jsx)(H,{w:e*.5,h:3,strong:!0})}),(0,d.jsx)("div",{style:{flex:1,padding:4,display:"flex",flexDirection:"column",gap:2},children:Array.from({length:n},(o,r)=>(0,d.jsx)("div",{style:{padding:"4px 6px",borderRadius:3,background:r===0?"var(--agd-fill)":"transparent"},children:(0,d.jsx)(H,{w:`${50+r*17%35}%`,h:2,strong:r===0})},r))})]})}function Cx({width:e,height:t}){let n=Math.min(e,t)/2;return(0,d.jsxs)("svg",{width:"100%",height:"100%",viewBox:`0 0 ${e} ${t}`,fill:"none",children:[(0,d.jsx)("rect",{x:"1",y:"1",width:e-2,height:t-2,rx:n,stroke:"var(--agd-stroke)",strokeWidth:"1"}),(0,d.jsx)("circle",{cx:e-n,cy:t/2,r:n*.7,fill:"var(--agd-bar)"})]})}function Sx({width:e,height:t}){let n=Math.min(t/2,20);return(0,d.jsxs)("div",{style:{height:"100%",borderRadius:n,border:"1px dashed var(--agd-stroke)",background:"var(--agd-fill)",display:"flex",alignItems:"center",padding:`0 ${n*.6}px`,gap:6},children:[(0,d.jsx)(yn,{size:Math.min(14,t*.4)}),(0,d.jsx)(H,{w:"50%",h:2})]})}function Ex({width:e,height:t}){return(0,d.jsxs)("div",{style:{height:"100%",borderRadius:8,border:"1px dashed var(--agd-stroke)",background:"var(--agd-fill)",display:"flex",alignItems:"center",padding:"0 10px",gap:8},children:[(0,d.jsx)(yn,{size:Math.min(20,t*.5)}),(0,d.jsxs)("div",{style:{flex:1,display:"flex",flexDirection:"column",gap:3},children:[(0,d.jsx)(H,{w:"60%",h:3,strong:!0}),(0,d.jsx)(H,{w:"80%",h:2})]}),(0,d.jsx)("div",{style:{width:14,height:14,border:"1px solid var(--agd-stroke)",borderRadius:3,flexShrink:0}})]})}function Mx({width:e,height:t}){return(0,d.jsxs)("svg",{width:"100%",height:"100%",viewBox:`0 0 ${e} ${t}`,fill:"none",children:[(0,d.jsx)("rect",{x:"0",y:"0",width:e,height:t,rx:t/2,stroke:"var(--agd-stroke)",strokeWidth:"0.8"}),(0,d.jsx)("rect",{x:"1",y:"1",width:e*.65,height:t-2,rx:(t-2)/2,fill:"var(--agd-bar)"})]})}function Lx({width:e,height:t}){let n=Math.max(3,Math.min(7,Math.floor(e/50))),o=e/(n*2);return(0,d.jsx)("div",{style:{height:"100%",display:"flex",alignItems:"flex-end",justifyContent:"space-around",padding:"0 4px",borderBottom:"1px solid var(--agd-stroke)"},children:Array.from({length:n},(r,i)=>{let s=30+(i*37+17)%55;return(0,d.jsx)(_t,{w:o,h:`${s}%`,radius:2},i)})})}function Nx({width:e,height:t}){let n=Math.min(e,t)*.12;return(0,d.jsxs)("div",{style:{height:"100%",position:"relative",display:"flex",alignItems:"center",justifyContent:"center"},children:[(0,d.jsx)(_t,{w:"100%",h:"100%",radius:4}),(0,d.jsx)("div",{style:{position:"absolute",width:n*2,height:n*2,borderRadius:"50%",border:"1.5px solid var(--agd-stroke)",background:"var(--agd-fill)",display:"flex",alignItems:"center",justifyContent:"center"},children:(0,d.jsx)("div",{style:{width:0,height:0,borderLeft:`${n*.6}px solid var(--agd-bar-strong)`,borderTop:`${n*.4}px solid transparent`,borderBottom:`${n*.4}px solid transparent`,marginLeft:n*.15}})})]})}function Ix({width:e,height:t}){return(0,d.jsxs)("div",{style:{height:"100%",display:"flex",flexDirection:"column",alignItems:"center"},children:[(0,d.jsx)("div",{style:{flex:1,width:"100%",borderRadius:6,border:"1px dashed var(--agd-stroke)",background:"var(--agd-fill)",display:"flex",alignItems:"center",justifyContent:"center"},children:(0,d.jsx)(H,{w:"60%",h:2})}),(0,d.jsx)("div",{style:{width:8,height:8,background:"var(--agd-fill)",border:"1px dashed var(--agd-stroke)",borderTop:"none",borderLeft:"none",transform:"rotate(45deg)",marginTop:-5}})]})}function Rx({width:e,height:t}){let n=Math.max(2,Math.min(4,Math.floor(e/80)));return(0,d.jsx)("div",{style:{display:"flex",alignItems:"center",height:"100%",gap:4},children:Array.from({length:n},(o,r)=>(0,d.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:4},children:[r>0&&(0,d.jsx)("span",{style:{color:"var(--agd-stroke)",fontSize:10},children:"/"}),(0,d.jsx)(H,{w:40+r*13%20,h:2,strong:r===n-1})]},r))})}function $x({width:e,height:t}){let n=Math.max(3,Math.min(5,Math.floor(e/40))),o=Math.min(28,t*.8);return(0,d.jsx)("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",height:"100%",gap:4},children:Array.from({length:n},(r,i)=>(0,d.jsx)(_t,{w:o,h:o,radius:4,style:i===1?{background:"var(--agd-bar)"}:void 0},i))})}function Tx({width:e}){return(0,d.jsx)("div",{style:{display:"flex",alignItems:"center",height:"100%"},children:(0,d.jsx)("div",{style:{width:"100%",height:1,background:"var(--agd-stroke)"}})})}function Px({width:e,height:t}){let n=Math.max(2,Math.min(4,Math.floor(t/40)));return(0,d.jsx)("div",{style:{display:"flex",flexDirection:"column",height:"100%"},children:Array.from({length:n},(o,r)=>(0,d.jsxs)("div",{style:{borderBottom:"1px solid var(--agd-stroke)",padding:"8px 6px",display:"flex",alignItems:"center",justifyContent:"space-between",flex:r===0?2:1},children:[(0,d.jsx)(H,{w:`${40+r*17%25}%`,h:3,strong:!0}),(0,d.jsx)("span",{style:{fontSize:8,color:"var(--agd-stroke)"},children:r===0?"\u25BC":"\u25B6"})]},r))})}function Dx({width:e,height:t}){return(0,d.jsxs)("div",{style:{height:"100%",display:"flex",flexDirection:"column",gap:6},children:[(0,d.jsxs)("div",{style:{flex:1,display:"flex",gap:6,alignItems:"center"},children:[(0,d.jsx)("span",{style:{fontSize:12,color:"var(--agd-stroke)"},children:"\u2039"}),(0,d.jsx)(_t,{w:"100%",h:"100%",radius:4}),(0,d.jsx)("span",{style:{fontSize:12,color:"var(--agd-stroke)"},children:"\u203A"})]}),(0,d.jsxs)("div",{style:{display:"flex",justifyContent:"center",gap:4},children:[(0,d.jsx)(yn,{size:5}),(0,d.jsx)(yn,{size:5}),(0,d.jsx)(yn,{size:5})]})]})}function Bx({width:e,height:t}){return(0,d.jsxs)("div",{style:{height:"100%",display:"flex",flexDirection:"column",alignItems:"center",padding:10,gap:t*.04},children:[(0,d.jsx)(H,{w:e*.4,h:3,strong:!0}),(0,d.jsx)(H,{w:e*.3,h:6,strong:!0}),(0,d.jsx)("div",{style:{flex:1,display:"flex",flexDirection:"column",gap:4,width:"100%",padding:"8px 0"},children:Array.from({length:4},(n,o)=>(0,d.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:4},children:[(0,d.jsx)(yn,{size:5}),(0,d.jsx)(H,{w:`${50+o*17%35}%`,h:2})]},o))}),(0,d.jsx)(_t,{w:e*.7,h:Math.min(32,t*.1),radius:6,style:{background:"var(--agd-bar)"}})]})}function Ax({width:e,height:t}){return(0,d.jsxs)("div",{style:{height:"100%",display:"flex",flexDirection:"column",padding:10,gap:8},children:[(0,d.jsx)("span",{style:{fontSize:18,lineHeight:1,color:"var(--agd-stroke)",fontFamily:"serif"},children:"\u201C"}),(0,d.jsxs)("div",{style:{flex:1,display:"flex",flexDirection:"column",gap:4},children:[(0,d.jsx)(H,{w:"90%",h:2}),(0,d.jsx)(H,{w:"75%",h:2}),(0,d.jsx)(H,{w:"60%",h:2})]}),(0,d.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:6},children:[(0,d.jsx)(yn,{size:20}),(0,d.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:2},children:[(0,d.jsx)(H,{w:60,h:3,strong:!0}),(0,d.jsx)(H,{w:40,h:2})]})]})]})}function Ox({width:e,height:t}){return(0,d.jsxs)("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",height:"100%",gap:t*.08},children:[(0,d.jsx)(H,{w:e*.5,h:Math.max(4,t*.05),strong:!0}),(0,d.jsx)(H,{w:e*.35}),(0,d.jsx)(_t,{w:Math.min(140,e*.25),h:Math.min(32,t*.15),radius:6,style:{marginTop:t*.04,background:"var(--agd-bar)"}})]})}function zx({width:e,height:t}){return(0,d.jsxs)("div",{style:{height:"100%",borderRadius:6,border:"1px dashed var(--agd-stroke)",background:"var(--agd-fill)",display:"flex",alignItems:"center",padding:"0 10px",gap:8},children:[(0,d.jsx)("div",{style:{width:16,height:16,borderRadius:"50%",border:"1.5px solid var(--agd-bar-strong)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0},children:(0,d.jsx)("div",{style:{width:2,height:6,background:"var(--agd-bar-strong)",borderRadius:1}})}),(0,d.jsxs)("div",{style:{flex:1,display:"flex",flexDirection:"column",gap:3},children:[(0,d.jsx)(H,{w:"40%",h:3,strong:!0}),(0,d.jsx)(H,{w:"70%",h:2})]})]})}function Fx({width:e,height:t}){return(0,d.jsxs)("div",{style:{height:"100%",background:"var(--agd-fill)",display:"flex",alignItems:"center",justifyContent:"center",gap:8,padding:"0 12px"},children:[(0,d.jsx)(H,{w:e*.4,h:3,strong:!0}),(0,d.jsx)(_t,{w:60,h:Math.min(24,t*.6),radius:4})]})}function Wx({width:e,height:t}){return(0,d.jsxs)("div",{style:{height:"100%",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:t*.06},children:[(0,d.jsx)(H,{w:e*.5,h:2}),(0,d.jsx)(H,{w:e*.4,h:Math.max(8,t*.18),strong:!0}),(0,d.jsx)(H,{w:e*.3,h:2})]})}function jx({width:e,height:t}){let n=Math.max(3,Math.min(5,Math.floor(e/100))),o=Math.min(12,t*.35);return(0,d.jsx)("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",height:"100%",padding:"0 8px"},children:Array.from({length:n},(r,i)=>(0,d.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:0,flex:1},children:[(0,d.jsx)("div",{style:{width:o,height:o,borderRadius:"50%",border:"1.5px solid var(--agd-stroke)",background:i===0?"var(--agd-bar)":"transparent",flexShrink:0}}),i<n-1&&(0,d.jsx)("div",{style:{flex:1,height:1,background:"var(--agd-stroke)",margin:"0 4px"}})]},i))})}function Hx({width:e,height:t}){return(0,d.jsxs)("div",{style:{height:"100%",borderRadius:4,border:"1px solid var(--agd-stroke)",background:"var(--agd-fill)",display:"flex",alignItems:"center",justifyContent:"center",gap:4,padding:"0 6px"},children:[(0,d.jsx)(H,{w:Math.max(16,e*.5),h:2,strong:!0}),(0,d.jsx)("div",{style:{width:8,height:8,borderRadius:"50%",border:"1px solid var(--agd-stroke)",flexShrink:0}})]})}function Ux({width:e,height:t}){let o=Math.min(t*.7,e/7.5);return(0,d.jsx)("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",height:"100%",gap:o*.2},children:Array.from({length:5},(r,i)=>(0,d.jsx)("svg",{width:o,height:o,viewBox:"0 0 16 16",fill:"none",children:(0,d.jsx)("path",{d:"M8 1.5l2 4 4.5.7-3.25 3.1.75 4.5L8 11.4l-4 2.4.75-4.5L1.5 6.2 6 5.5z",stroke:"var(--agd-stroke)",strokeWidth:"0.8",fill:i<3?"var(--agd-bar)":"none"})},i))})}function Yx({width:e,height:t}){return(0,d.jsxs)("div",{style:{height:"100%",position:"relative",borderRadius:4,border:"1px dashed var(--agd-stroke)",background:"var(--agd-fill)",overflow:"hidden"},children:[(0,d.jsxs)("svg",{width:"100%",height:"100%",viewBox:`0 0 ${e} ${t}`,fill:"none",style:{position:"absolute",inset:0},children:[(0,d.jsx)("line",{x1:0,y1:t*.3,x2:e,y2:t*.7,stroke:"var(--agd-stroke)",strokeWidth:"0.5",opacity:".2"}),(0,d.jsx)("line",{x1:0,y1:t*.6,x2:e,y2:t*.2,stroke:"var(--agd-stroke)",strokeWidth:"0.5",opacity:".15"}),(0,d.jsx)("line",{x1:e*.4,y1:0,x2:e*.6,y2:t,stroke:"var(--agd-stroke)",strokeWidth:"0.5",opacity:".15"})]}),(0,d.jsx)("div",{style:{position:"absolute",left:"50%",top:"40%",transform:"translate(-50%, -100%)"},children:(0,d.jsxs)("svg",{width:"16",height:"22",viewBox:"0 0 16 22",fill:"none",children:[(0,d.jsx)("path",{d:"M8 0C3.6 0 0 3.6 0 8c0 6 8 14 8 14s8-8 8-14c0-4.4-3.6-8-8-8z",fill:"var(--agd-bar)",opacity:".4"}),(0,d.jsx)("circle",{cx:"8",cy:"8",r:"3",fill:"var(--agd-fill)"})]})})]})}function Qx({width:e,height:t}){let n=Math.max(3,Math.min(5,Math.floor(t/60)));return(0,d.jsxs)("div",{style:{display:"flex",height:"100%",padding:"8px 0"},children:[(0,d.jsx)("div",{style:{width:16,display:"flex",flexDirection:"column",alignItems:"center"},children:Array.from({length:n},(o,r)=>(0,d.jsxs)("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",flex:1},children:[(0,d.jsx)(yn,{size:8}),r<n-1&&(0,d.jsx)("div",{style:{flex:1,width:1,background:"var(--agd-stroke)"}})]},r))}),(0,d.jsx)("div",{style:{flex:1,display:"flex",flexDirection:"column",justifyContent:"space-around",paddingLeft:8},children:Array.from({length:n},(o,r)=>(0,d.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:3},children:[(0,d.jsx)(H,{w:`${35+r*13%25}%`,h:3,strong:!0}),(0,d.jsx)(H,{w:`${50+r*17%30}%`,h:2})]},r))})]})}function Vx({width:e,height:t}){return(0,d.jsxs)("div",{style:{height:"100%",borderRadius:8,border:"2px dashed var(--agd-stroke)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:t*.06},children:[(0,d.jsxs)("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",children:[(0,d.jsx)("path",{d:"M12 16V4m0 0l-4 4m4-4l4 4",stroke:"var(--agd-stroke)",strokeWidth:"1.5"}),(0,d.jsx)("path",{d:"M4 17v2a1 1 0 001 1h14a1 1 0 001-1v-2",stroke:"var(--agd-stroke)",strokeWidth:"1.5"})]}),(0,d.jsx)(H,{w:e*.4,h:2}),(0,d.jsx)(H,{w:e*.25,h:2})]})}function Xx({width:e,height:t}){let n=Math.max(3,Math.min(8,Math.floor(t/20)));return(0,d.jsxs)("div",{style:{height:"100%",borderRadius:6,background:"var(--agd-fill)",border:"1px solid var(--agd-stroke)",padding:8,display:"flex",flexDirection:"column",gap:4},children:[(0,d.jsxs)("div",{style:{display:"flex",gap:3,marginBottom:4},children:[(0,d.jsx)(yn,{size:6}),(0,d.jsx)(yn,{size:6}),(0,d.jsx)(yn,{size:6})]}),Array.from({length:n},(o,r)=>(0,d.jsx)("div",{style:{display:"flex",gap:6,paddingLeft:r>0&&r<n-1?12:0},children:(0,d.jsx)(H,{w:`${25+r*23%50}%`,h:2,strong:r===0})},r))]})}function Gx({width:e,height:t}){let r=Math.min((e-16)/7,(t-40)/6);return(0,d.jsxs)("div",{style:{height:"100%",display:"flex",flexDirection:"column"},children:[(0,d.jsxs)("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"6px 8px"},children:[(0,d.jsx)("span",{style:{fontSize:8,color:"var(--agd-stroke)"},children:"\u2039"}),(0,d.jsx)(H,{w:e*.3,h:3,strong:!0}),(0,d.jsx)("span",{style:{fontSize:8,color:"var(--agd-stroke)"},children:"\u203A"})]}),(0,d.jsxs)("div",{style:{display:"grid",gridTemplateColumns:"repeat(7, 1fr)",gap:2,padding:"0 4px",flex:1},children:[Array.from({length:7},(i,s)=>(0,d.jsx)("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",height:r*.6},children:(0,d.jsx)(H,{w:r*.5,h:2})},`h${s}`)),Array.from({length:7*5},(i,s)=>(0,d.jsx)("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",height:r},children:(0,d.jsx)("div",{style:{width:r*.6,height:r*.6,borderRadius:"50%",background:s===12?"var(--agd-bar)":"transparent",display:"flex",alignItems:"center",justifyContent:"center"},children:(0,d.jsx)("div",{style:{width:2,height:2,borderRadius:1,background:"var(--agd-bar-strong)",opacity:s===12?1:.3}})})},s))]})]})}function qx({width:e,height:t}){return(0,d.jsxs)("div",{style:{height:"100%",borderRadius:8,border:"1px dashed var(--agd-stroke)",background:"var(--agd-fill)",display:"flex",alignItems:"center",padding:"0 10px",gap:8},children:[(0,d.jsx)(yn,{size:Math.min(32,t*.55)}),(0,d.jsxs)("div",{style:{flex:1,display:"flex",flexDirection:"column",gap:3},children:[(0,d.jsx)(H,{w:"50%",h:3,strong:!0}),(0,d.jsx)(H,{w:"75%",h:2})]}),(0,d.jsx)(H,{w:30,h:2})]})}function Kx({width:e,height:t}){return(0,d.jsxs)("div",{style:{height:"100%",display:"flex",flexDirection:"column"},children:[(0,d.jsx)("div",{style:{height:"50%",background:"var(--agd-fill)",borderBottom:"1px dashed var(--agd-stroke)"}}),(0,d.jsxs)("div",{style:{flex:1,padding:10,display:"flex",flexDirection:"column",gap:5},children:[(0,d.jsx)(H,{w:"65%",h:4,strong:!0}),(0,d.jsx)(H,{w:"40%",h:3}),(0,d.jsx)("div",{style:{flex:1}}),(0,d.jsxs)("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between"},children:[(0,d.jsx)(H,{w:"30%",h:5,strong:!0}),(0,d.jsx)(_t,{w:Math.min(70,e*.3),h:26,radius:4,style:{background:"var(--agd-bar)"}})]})]})]})}function Jx({width:e,height:t}){let n=Math.min(48,t*.3);return(0,d.jsxs)("div",{style:{height:"100%",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:t*.06},children:[(0,d.jsx)(yn,{size:n}),(0,d.jsx)(H,{w:e*.45,h:4,strong:!0}),(0,d.jsx)(H,{w:e*.3,h:2}),(0,d.jsxs)("div",{style:{display:"flex",gap:e*.08,marginTop:t*.04},children:[(0,d.jsxs)("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:2},children:[(0,d.jsx)(H,{w:20,h:3,strong:!0}),(0,d.jsx)(H,{w:28,h:2})]}),(0,d.jsxs)("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:2},children:[(0,d.jsx)(H,{w:20,h:3,strong:!0}),(0,d.jsx)(H,{w:28,h:2})]}),(0,d.jsxs)("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:2},children:[(0,d.jsx)(H,{w:20,h:3,strong:!0}),(0,d.jsx)(H,{w:28,h:2})]})]})]})}function Zx({width:e,height:t}){let n=Math.max(e*.6,80),o=Math.max(3,Math.floor(t/40));return(0,d.jsxs)("div",{style:{height:"100%",display:"flex"},children:[(0,d.jsx)("div",{style:{width:e-n,background:"var(--agd-fill)",opacity:.3}}),(0,d.jsxs)("div",{style:{flex:1,borderLeft:"1px solid var(--agd-stroke)",display:"flex",flexDirection:"column",padding:e*.04},children:[(0,d.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:t*.06},children:[(0,d.jsx)(H,{w:n*.4,h:4,strong:!0}),(0,d.jsx)("div",{style:{width:12,height:12,border:"1px solid var(--agd-stroke)",borderRadius:3}})]}),Array.from({length:o},(r,i)=>(0,d.jsx)("div",{style:{padding:"6px 0"},children:(0,d.jsx)(H,{w:`${50+i*17%35}%`,h:2,strong:i===0})},i))]})]})}function ev({width:e,height:t}){return(0,d.jsxs)("div",{style:{height:"100%",display:"flex",flexDirection:"column",alignItems:"center"},children:[(0,d.jsxs)("div",{style:{flex:1,width:"100%",borderRadius:8,border:"1px dashed var(--agd-stroke)",background:"var(--agd-fill)",padding:10,display:"flex",flexDirection:"column",gap:5},children:[(0,d.jsx)(H,{w:"70%",h:3,strong:!0}),(0,d.jsx)(H,{w:"90%",h:2}),(0,d.jsx)(H,{w:"60%",h:2})]}),(0,d.jsx)("div",{style:{width:10,height:10,background:"var(--agd-fill)",border:"1px dashed var(--agd-stroke)",borderTop:"none",borderLeft:"none",transform:"rotate(45deg)",marginTop:-6}})]})}function tv({width:e,height:t}){let n=Math.min(t*.7,e*.3);return(0,d.jsxs)("div",{style:{height:"100%",display:"flex",alignItems:"center",gap:e*.08},children:[(0,d.jsx)(_t,{w:n,h:n,radius:n*.25}),(0,d.jsx)(H,{w:e*.45,h:Math.max(4,t*.2),strong:!0})]})}function nv({width:e,height:t}){let n=Math.max(2,Math.min(5,Math.floor(t/56)));return(0,d.jsx)("div",{style:{display:"flex",flexDirection:"column",height:"100%"},children:Array.from({length:n},(o,r)=>(0,d.jsxs)("div",{style:{borderBottom:"1px solid var(--agd-stroke)",padding:"8px 6px",display:"flex",alignItems:"center",justifyContent:"space-between",flex:r===0?2:1},children:[(0,d.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:6},children:[(0,d.jsx)("span",{style:{fontSize:9,fontWeight:700,color:"var(--agd-stroke)"},children:"Q"}),(0,d.jsx)(H,{w:e*(.3+r*13%25/100),h:3,strong:!0})]}),(0,d.jsx)("span",{style:{fontSize:8,color:"var(--agd-stroke)"},children:r===0?"\u25BC":"\u25B6"})]},r))})}function ov({width:e,height:t}){let n=Math.max(2,Math.min(4,Math.floor(e/120))),o=Math.max(1,Math.min(3,Math.floor(t/120)));return(0,d.jsx)("div",{style:{display:"grid",gridTemplateColumns:`repeat(${n}, 1fr)`,gridTemplateRows:`repeat(${o}, 1fr)`,gap:4,height:"100%"},children:Array.from({length:n*o},(r,i)=>(0,d.jsx)("div",{style:{borderRadius:4,border:"1px dashed var(--agd-stroke)",background:"var(--agd-fill)",position:"relative",overflow:"hidden"},children:(0,d.jsxs)("svg",{width:"100%",height:"100%",viewBox:"0 0 100 100",preserveAspectRatio:"none",fill:"none",children:[(0,d.jsx)("line",{x1:"0",y1:"0",x2:"100",y2:"100",stroke:"var(--agd-stroke)",strokeWidth:"0.5"}),(0,d.jsx)("line",{x1:"100",y1:"0",x2:"0",y2:"100",stroke:"var(--agd-stroke)",strokeWidth:"0.5"})]})},i))})}function rv({width:e,height:t}){let n=Math.min(e,t);return(0,d.jsxs)("svg",{width:"100%",height:"100%",viewBox:`0 0 ${e} ${t}`,fill:"none",children:[(0,d.jsx)("rect",{x:"1",y:(t-n+2)/2,width:n-2,height:n-2,rx:n*.15,stroke:"var(--agd-stroke)",strokeWidth:"1.5"}),(0,d.jsx)("path",{d:`M${n*.25} ${t/2}l${n*.2} ${n*.2} ${n*.3}-${n*.35}`,stroke:"var(--agd-bar)",strokeWidth:"1.5",fill:"none",strokeLinecap:"round",strokeLinejoin:"round"})]})}function iv({width:e,height:t}){let n=Math.min(e,t)/2-1;return(0,d.jsxs)("svg",{width:"100%",height:"100%",viewBox:`0 0 ${e} ${t}`,fill:"none",children:[(0,d.jsx)("circle",{cx:e/2,cy:t/2,r:n,stroke:"var(--agd-stroke)",strokeWidth:"1.5"}),(0,d.jsx)("circle",{cx:e/2,cy:t/2,r:n*.45,fill:"var(--agd-bar)"})]})}function sv({width:e,height:t}){let n=Math.max(2,t*.12),o=Math.min(t*.35,10),r=e*.55;return(0,d.jsxs)("div",{style:{height:"100%",display:"flex",alignItems:"center",position:"relative"},children:[(0,d.jsx)("div",{style:{width:"100%",height:n,borderRadius:n/2,background:"var(--agd-fill)",border:"1px solid var(--agd-stroke)",position:"relative"},children:(0,d.jsx)("div",{style:{width:r,height:"100%",borderRadius:n/2,background:"var(--agd-bar)"}})}),(0,d.jsx)("div",{style:{position:"absolute",left:r-o,width:o*2,height:o*2,borderRadius:"50%",border:"1.5px solid var(--agd-stroke)",background:"var(--agd-fill)"}})]})}function lv({width:e,height:t}){let n=Math.min(36,t*.15),o=7,r=4,i=Math.min((e-16)/o,(t-n-40)/(r+1));return(0,d.jsxs)("div",{style:{height:"100%",display:"flex",flexDirection:"column",gap:4},children:[(0,d.jsxs)("div",{style:{height:n,borderRadius:4,border:"1px dashed var(--agd-stroke)",background:"var(--agd-fill)",display:"flex",alignItems:"center",padding:"0 8px",justifyContent:"space-between"},children:[(0,d.jsx)(H,{w:"40%",h:2}),(0,d.jsxs)("svg",{width:"12",height:"12",viewBox:"0 0 16 16",fill:"none",children:[(0,d.jsx)("rect",{x:"2",y:"3",width:"12",height:"11",rx:"1",stroke:"var(--agd-stroke)",strokeWidth:"1"}),(0,d.jsx)("line",{x1:"2",y1:"6",x2:"14",y2:"6",stroke:"var(--agd-stroke)",strokeWidth:"0.5"})]})]}),(0,d.jsxs)("div",{style:{flex:1,borderRadius:6,border:"1px dashed var(--agd-stroke)",background:"var(--agd-fill)",display:"flex",flexDirection:"column"},children:[(0,d.jsxs)("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"4px 6px"},children:[(0,d.jsx)("span",{style:{fontSize:7,color:"var(--agd-stroke)"},children:"\u2039"}),(0,d.jsx)(H,{w:e*.25,h:2,strong:!0}),(0,d.jsx)("span",{style:{fontSize:7,color:"var(--agd-stroke)"},children:"\u203A"})]}),(0,d.jsx)("div",{style:{display:"grid",gridTemplateColumns:`repeat(${o}, 1fr)`,gap:1,padding:"0 4px",flex:1},children:Array.from({length:o*r},(s,l)=>(0,d.jsx)("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",height:i},children:(0,d.jsx)("div",{style:{width:i*.5,height:i*.5,borderRadius:"50%",background:l===10?"var(--agd-bar)":"transparent"},children:(0,d.jsx)("div",{style:{width:"100%",height:"100%",display:"flex",alignItems:"center",justifyContent:"center"},children:(0,d.jsx)("div",{style:{width:1.5,height:1.5,borderRadius:1,background:"var(--agd-bar-strong)",opacity:l===10?1:.25}})})})},l))})]})]})}function av({width:e,height:t}){return(0,d.jsxs)("div",{style:{height:"100%",display:"flex",flexDirection:"column",gap:t*.08,padding:4},children:[(0,d.jsx)("div",{style:{width:"100%",height:t*.2,borderRadius:4,background:"var(--agd-fill)"}}),(0,d.jsx)("div",{style:{width:"70%",height:Math.max(6,t*.1),borderRadius:3,background:"var(--agd-fill)"}}),(0,d.jsx)("div",{style:{width:"90%",height:Math.max(4,t*.06),borderRadius:3,background:"var(--agd-fill)"}}),(0,d.jsx)("div",{style:{width:"50%",height:Math.max(4,t*.06),borderRadius:3,background:"var(--agd-fill)"}})]})}function cv({width:e,height:t}){return(0,d.jsx)("div",{style:{height:"100%",display:"flex",alignItems:"center",gap:6},children:(0,d.jsxs)("div",{style:{height:"100%",flex:1,borderRadius:t/2,border:"1px solid var(--agd-stroke)",background:"var(--agd-fill)",display:"flex",alignItems:"center",padding:`0 ${t*.3}px`,gap:4},children:[(0,d.jsx)(H,{w:"60%",h:2,strong:!0}),(0,d.jsx)("div",{style:{width:Math.max(6,t*.3),height:Math.max(6,t*.3),borderRadius:"50%",border:"1px solid var(--agd-stroke)",flexShrink:0,marginLeft:"auto"}})]})})}function dv({width:e,height:t}){let n=Math.min(e,t);return(0,d.jsx)("svg",{width:"100%",height:"100%",viewBox:`0 0 ${e} ${t}`,fill:"none",children:(0,d.jsx)("path",{d:`M${e/2} ${(t-n)/2+n*.1}l${n*.12} ${n*.25} ${n*.28} ${n*.04}-${n*.2} ${n*.2} ${n*.05} ${n*.28}-${n*.25}-${n*.12}-${n*.25} ${n*.12} ${n*.05}-${n*.28}-${n*.2}-${n*.2} ${n*.28}-${n*.04}z`,stroke:"var(--agd-stroke)",strokeWidth:"1",fill:"var(--agd-fill)"})})}function uv({width:e,height:t}){let n=Math.min(e,t)/2-2;return(0,d.jsxs)("svg",{width:"100%",height:"100%",viewBox:`0 0 ${e} ${t}`,fill:"none",children:[(0,d.jsx)("circle",{cx:e/2,cy:t/2,r:n,stroke:"var(--agd-stroke)",strokeWidth:"1.5",opacity:".2"}),(0,d.jsx)("path",{d:`M${e/2} ${t/2-n}a${n} ${n} 0 0 1 ${n} ${n}`,stroke:"var(--agd-bar-strong)",strokeWidth:"1.5",strokeLinecap:"round"})]})}function _v({width:e,height:t}){let n=Math.min(36,t*.25,e*.12),o=Math.max(1,Math.min(3,Math.floor(t/80)));return(0,d.jsx)("div",{style:{display:"flex",flexDirection:"column",height:"100%",justifyContent:"space-around",padding:8},children:Array.from({length:o},(r,i)=>(0,d.jsxs)("div",{style:{display:"flex",gap:e*.04,alignItems:"flex-start"},children:[(0,d.jsx)(_t,{w:n,h:n,radius:n*.25}),(0,d.jsxs)("div",{style:{flex:1,display:"flex",flexDirection:"column",gap:4},children:[(0,d.jsx)(H,{w:`${40+i*13%20}%`,h:3,strong:!0}),(0,d.jsx)(H,{w:`${60+i*17%25}%`,h:2})]})]},i))})}function fv({width:e,height:t}){let n=Math.max(2,Math.min(4,Math.floor(e/120))),o=Math.min(36,t*.25);return(0,d.jsxs)("div",{style:{height:"100%",display:"flex",flexDirection:"column",alignItems:"center",gap:t*.06,padding:t*.06},children:[(0,d.jsx)(H,{w:e*.3,h:4,strong:!0}),(0,d.jsx)("div",{style:{display:"flex",gap:e*.06,justifyContent:"center",flex:1,alignItems:"center"},children:Array.from({length:n},(r,i)=>(0,d.jsxs)("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:6},children:[(0,d.jsx)(yn,{size:o}),(0,d.jsx)(H,{w:e*.12,h:3,strong:!0}),(0,d.jsx)(H,{w:e*.08,h:2})]},i))})]})}function pv({width:e,height:t}){let n=Math.max(2,Math.min(3,Math.floor(t/80)));return(0,d.jsxs)("div",{style:{height:"100%",display:"flex",flexDirection:"column",alignItems:"center",padding:e*.06,gap:t*.04},children:[(0,d.jsx)(H,{w:e*.5,h:Math.max(5,t*.04),strong:!0}),(0,d.jsx)(H,{w:e*.35,h:2}),(0,d.jsx)("div",{style:{width:"100%",display:"flex",flexDirection:"column",gap:t*.03,marginTop:t*.04},children:Array.from({length:n},(o,r)=>(0,d.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:3},children:[(0,d.jsx)(H,{w:Math.min(60,e*.2),h:2}),(0,d.jsx)(_t,{w:"100%",h:Math.min(32,t*.1),radius:4})]},r))}),(0,d.jsx)(_t,{w:"100%",h:Math.min(36,t*.12),radius:6,style:{marginTop:t*.03,background:"var(--agd-bar)"}}),(0,d.jsx)(H,{w:e*.4,h:2})]})}function hv({width:e,height:t}){return(0,d.jsxs)("div",{style:{height:"100%",display:"flex",flexDirection:"column",padding:e*.04,gap:t*.03},children:[(0,d.jsx)(H,{w:e*.4,h:4,strong:!0}),(0,d.jsx)(H,{w:e*.6,h:2}),(0,d.jsxs)("div",{style:{display:"flex",gap:6,marginTop:t*.03},children:[(0,d.jsxs)("div",{style:{flex:1,display:"flex",flexDirection:"column",gap:3},children:[(0,d.jsx)(H,{w:50,h:2}),(0,d.jsx)(_t,{w:"100%",h:Math.min(28,t*.1),radius:4})]}),(0,d.jsxs)("div",{style:{flex:1,display:"flex",flexDirection:"column",gap:3},children:[(0,d.jsx)(H,{w:40,h:2}),(0,d.jsx)(_t,{w:"100%",h:Math.min(28,t*.1),radius:4})]})]}),(0,d.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:3},children:[(0,d.jsx)(H,{w:50,h:2}),(0,d.jsx)(_t,{w:"100%",h:Math.min(28,t*.1),radius:4})]}),(0,d.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:3,flex:1},children:[(0,d.jsx)(H,{w:60,h:2}),(0,d.jsx)(_t,{w:"100%",h:"100%",radius:4})]}),(0,d.jsx)(_t,{w:Math.min(120,e*.3),h:Math.min(30,t*.1),radius:6,style:{alignSelf:"flex-end",background:"var(--agd-bar)"}})]})}var mv={navigation:rx,hero:ix,sidebar:sx,footer:lx,modal:ax,card:cx,text:dx,image:ux,table:_x,list:fx,button:px,input:hx,form:mx,tabs:gx,avatar:yx,badge:xx,header:vx,section:wx,grid:bx,dropdown:kx,toggle:Cx,search:Sx,toast:Ex,progress:Mx,chart:Lx,video:Nx,tooltip:Ix,breadcrumb:Rx,pagination:$x,divider:Tx,accordion:Px,carousel:Dx,pricing:Bx,testimonial:Ax,cta:Ox,alert:zx,banner:Fx,stat:Wx,stepper:jx,tag:Hx,rating:Ux,map:Yx,timeline:Qx,fileUpload:Vx,codeBlock:Xx,calendar:Gx,notification:qx,productCard:Kx,profile:Jx,drawer:Zx,popover:ev,logo:tv,faq:nv,gallery:ov,checkbox:rv,radio:iv,slider:sv,datePicker:lv,skeleton:av,chip:cv,icon:dv,spinner:uv,feature:_v,team:fv,login:pv,contact:hv};function gv({type:e,width:t,height:n,text:o}){let r=mv[e];return r?(0,d.jsx)("div",{style:{width:"100%",height:"100%",padding:8,position:"relative",pointerEvents:"none"},children:(0,d.jsx)(r,{width:t,height:n,text:o})}):(0,d.jsx)("div",{style:{width:"100%",height:"100%",display:"flex",alignItems:"center",justifyContent:"center"},children:(0,d.jsx)("span",{style:{fontSize:10,fontWeight:600,color:"var(--agd-text-3)",textTransform:"uppercase",letterSpacing:"0.06em",opacity:.5},children:e})})}var yv=`.styles-module__overlay___aWh-q svg[fill=none],
.styles-module__rearrangeOverlay___-3R3t svg[fill=none] {
  fill: none !important;
}
.styles-module__overlay___aWh-q svg[fill=none] :not([fill]),
.styles-module__rearrangeOverlay___-3R3t svg[fill=none] :not([fill]) {
  fill: none !important;
}

.styles-module__overlayExiting___iEmYr {
  opacity: 0 !important;
  transition: opacity 0.25s ease !important;
  pointer-events: none !important;
}

.styles-module__overlay___aWh-q {
  position: fixed;
  inset: 0;
  z-index: 99995;
  pointer-events: auto;
  cursor: default;
  animation: styles-module__overlayFadeIn___aECVy 0.15s ease;
  --agd-stroke: rgba(59, 130, 246, 0.35);
  --agd-fill: rgba(59, 130, 246, 0.06);
  --agd-bar: rgba(59, 130, 246, 0.18);
  --agd-bar-strong: rgba(59, 130, 246, 0.28);
  --agd-text-3: rgba(255, 255, 255, 0.6);
  --agd-surface: #fff;
}
.styles-module__overlay___aWh-q.styles-module__light___ORIft {
  --agd-surface: #fff;
}
.styles-module__overlay___aWh-q:not(.styles-module__light___ORIft) {
  --agd-surface: #141414;
}
.styles-module__overlay___aWh-q.styles-module__wireframe___itvQU {
  --agd-stroke: rgba(249, 115, 22, 0.35);
  --agd-fill: rgba(249, 115, 22, 0.06);
  --agd-bar: rgba(249, 115, 22, 0.18);
  --agd-bar-strong: rgba(249, 115, 22, 0.28);
}
.styles-module__overlay___aWh-q.styles-module__placing___45yD8 {
  cursor: crosshair;
}
.styles-module__overlay___aWh-q.styles-module__passthrough___xaFeE {
  pointer-events: none;
}

.styles-module__blankCanvas___t2Eue {
  position: fixed;
  inset: 0;
  z-index: 99994;
  background: #fff;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.25s ease;
}
.styles-module__blankCanvas___t2Eue.styles-module__visible___OKKqX {
  opacity: var(--canvas-opacity, 1);
  pointer-events: auto;
}
.styles-module__blankCanvas___t2Eue::after {
  content: "";
  position: absolute;
  inset: 0;
  background-image: radial-gradient(circle, rgba(0, 0, 0, 0.08) 1px, transparent 1px);
  background-size: 24px 24px;
  background-position: 12px 12px;
  pointer-events: none;
  transition: opacity 0.2s ease;
}
.styles-module__blankCanvas___t2Eue.styles-module__gridActive___OZ-cf::after {
  opacity: 1;
  background-image: radial-gradient(circle, rgba(0, 0, 0, 0.22) 1px, transparent 1px);
}

.styles-module__paletteHeader___-Q5gQ {
  padding: 0 1rem 0.375rem;
}

.styles-module__paletteHeaderTitle___oHqZC {
  font-size: 0.8125rem;
  font-weight: 500;
  color: #fff;
  letter-spacing: -0.0094em;
}
.styles-module__light___ORIft .styles-module__paletteHeaderTitle___oHqZC {
  color: rgba(0, 0, 0, 0.85);
}

.styles-module__paletteHeaderDesc___6i74T {
  font-size: 0.6875rem;
  font-weight: 300;
  color: rgba(255, 255, 255, 0.45);
  margin-top: 2px;
  line-height: 14px;
}
.styles-module__light___ORIft .styles-module__paletteHeaderDesc___6i74T {
  color: rgba(0, 0, 0, 0.45);
}
.styles-module__paletteHeaderDesc___6i74T a {
  color: rgba(255, 255, 255, 0.8);
  text-decoration: underline dotted;
  text-decoration-color: rgba(255, 255, 255, 0.2);
  text-underline-offset: 2px;
  transition: color 0.15s ease;
}
.styles-module__paletteHeaderDesc___6i74T a:hover {
  color: #fff;
}
.styles-module__light___ORIft .styles-module__paletteHeaderDesc___6i74T a {
  color: rgba(0, 0, 0, 0.6);
  text-decoration-color: rgba(0, 0, 0, 0.2);
}
.styles-module__light___ORIft .styles-module__paletteHeaderDesc___6i74T a:hover {
  color: rgba(0, 0, 0, 0.85);
}

.styles-module__wireframePurposeWrap___To-tS {
  display: grid;
  grid-template-rows: 1fr;
  transition: grid-template-rows 0.2s ease, opacity 0.15s ease;
  opacity: 1;
}
.styles-module__wireframePurposeWrap___To-tS.styles-module__collapsed___Ms9vS {
  grid-template-rows: 0fr;
  opacity: 0;
}

.styles-module__wireframePurposeInner___Lrahs {
  overflow: hidden;
}

.styles-module__wireframePurposeInput___7EtBN {
  display: block;
  width: calc(100% - 2rem);
  margin: 0.25rem 1rem 0.375rem;
  padding: 0.375rem 0.5rem;
  font-size: 0.8125rem;
  font-family: inherit;
  color: rgba(255, 255, 255, 0.85);
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 0.375rem;
  resize: none;
  outline: none;
  transition: border-color 0.15s ease;
  letter-spacing: -0.0094em;
}
.styles-module__wireframePurposeInput___7EtBN::placeholder {
  color: rgba(255, 255, 255, 0.3);
}
.styles-module__wireframePurposeInput___7EtBN:focus {
  border-color: rgba(255, 255, 255, 0.3);
  background: rgba(255, 255, 255, 0.05);
}
.styles-module__light___ORIft .styles-module__wireframePurposeInput___7EtBN {
  color: rgba(0, 0, 0, 0.7);
  background: rgba(0, 0, 0, 0.03);
  border-color: rgba(0, 0, 0, 0.1);
}
.styles-module__light___ORIft .styles-module__wireframePurposeInput___7EtBN::placeholder {
  color: rgba(0, 0, 0, 0.3);
}
.styles-module__light___ORIft .styles-module__wireframePurposeInput___7EtBN:focus {
  border-color: rgba(0, 0, 0, 0.25);
  background: rgba(0, 0, 0, 0.05);
}

.styles-module__canvasToggle___-QqSy {
  width: calc(100% - 2rem);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.375rem;
  margin: 0.25rem 1rem 0.25rem;
  padding: 0.375rem 0.5rem;
  border-radius: 0.5rem;
  cursor: pointer;
  border: 1px dashed rgba(255, 255, 255, 0.1);
  background: transparent;
  transition: background 0.15s ease, border-color 0.15s ease;
}
.styles-module__canvasToggle___-QqSy:hover {
  background: rgba(255, 255, 255, 0.04);
  border-color: rgba(255, 255, 255, 0.15);
}
.styles-module__canvasToggle___-QqSy.styles-module__active___hosp7 {
  background: #f97316;
  border-color: transparent;
  border-style: solid;
  box-shadow: none;
}
.styles-module__light___ORIft .styles-module__canvasToggle___-QqSy {
  border-color: rgba(0, 0, 0, 0.08);
}
.styles-module__light___ORIft .styles-module__canvasToggle___-QqSy:hover {
  background: rgba(0, 0, 0, 0.02);
  border-color: rgba(0, 0, 0, 0.12);
}
.styles-module__light___ORIft .styles-module__canvasToggle___-QqSy.styles-module__active___hosp7 {
  background: #f97316;
  border-color: transparent;
  border-style: solid;
  box-shadow: none;
}

.styles-module__canvasToggleIcon___7pJ82 {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.35);
}
.styles-module__active___hosp7 .styles-module__canvasToggleIcon___7pJ82 {
  color: rgba(255, 255, 255, 0.85);
}
.styles-module__light___ORIft .styles-module__canvasToggleIcon___7pJ82 {
  color: rgba(0, 0, 0, 0.25);
}
.styles-module__light___ORIft .styles-module__active___hosp7 .styles-module__canvasToggleIcon___7pJ82 {
  color: rgba(255, 255, 255, 0.85);
}

.styles-module__canvasToggleLabel___OanpY {
  font-size: 0.8125rem;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.6);
  letter-spacing: -0.0094em;
}
.styles-module__active___hosp7 .styles-module__canvasToggleLabel___OanpY {
  color: #fff;
}
.styles-module__light___ORIft .styles-module__canvasToggleLabel___OanpY {
  color: rgba(0, 0, 0, 0.5);
}
.styles-module__light___ORIft .styles-module__active___hosp7 .styles-module__canvasToggleLabel___OanpY {
  color: #fff;
}

.styles-module__placement___zcxv8 {
  position: absolute;
  border: 1.5px dashed rgba(59, 130, 246, 0.4);
  border-radius: 6px;
  background: rgba(59, 130, 246, 0.08);
  cursor: grab;
  transition: box-shadow 0.15s, border-color 0.15s, opacity 0.15s ease, transform 0.15s ease;
  -webkit-user-select: none;
  user-select: none;
  pointer-events: auto;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
  animation: styles-module__placementEnter___TdRhf 0.25s cubic-bezier(0.34, 1.2, 0.64, 1);
}
.styles-module__placement___zcxv8:active {
  cursor: grabbing;
}
.styles-module__placement___zcxv8:hover {
  border-color: rgba(59, 130, 246, 0.5);
  background: rgba(59, 130, 246, 0.1);
  box-shadow: 0 2px 8px rgba(59, 130, 246, 0.12);
}
.styles-module__placement___zcxv8.styles-module__selected___6yrp6 {
  border-color: #3c82f7;
  border-style: solid;
  background: rgba(59, 130, 246, 0.1);
  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.15), 0 2px 8px rgba(59, 130, 246, 0.15);
}
.styles-module__placement___zcxv8.styles-module__selected___6yrp6:hover {
  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.15), 0 2px 8px rgba(59, 130, 246, 0.15);
}
.styles-module__wireframe___itvQU .styles-module__placement___zcxv8 {
  border-color: rgba(249, 115, 22, 0.4);
  background: rgba(249, 115, 22, 0.08);
}
.styles-module__wireframe___itvQU .styles-module__placement___zcxv8:hover {
  border-color: rgba(249, 115, 22, 0.5);
  background: rgba(249, 115, 22, 0.1);
  box-shadow: 0 2px 8px rgba(249, 115, 22, 0.12);
}
.styles-module__wireframe___itvQU .styles-module__placement___zcxv8.styles-module__selected___6yrp6 {
  border-color: #f97316;
  background: rgba(249, 115, 22, 0.1);
  box-shadow: 0 0 0 2px rgba(249, 115, 22, 0.15), 0 2px 8px rgba(249, 115, 22, 0.15);
}
.styles-module__wireframe___itvQU .styles-module__placement___zcxv8.styles-module__selected___6yrp6:hover {
  box-shadow: 0 0 0 2px rgba(249, 115, 22, 0.15), 0 2px 8px rgba(249, 115, 22, 0.15);
}
.styles-module__placement___zcxv8.styles-module__dragging___le6KZ {
  opacity: 0.85;
  z-index: 50;
}
.styles-module__placement___zcxv8.styles-module__exiting___YrM8F {
  opacity: 0;
  transform: scale(0.97);
  pointer-events: none;
  animation: none;
  transition: opacity 0.2s ease, transform 0.2s cubic-bezier(0.32, 0.72, 0, 1);
}

.styles-module__placementContent___f64A4 {
  width: 100%;
  height: 100%;
  overflow: hidden;
  pointer-events: none;
}

.styles-module__placementLabel___0KvWl {
  position: absolute;
  top: -18px;
  left: 0;
  font-size: 10px;
  font-weight: 600;
  color: rgba(59, 130, 246, 0.7);
  white-space: nowrap;
  pointer-events: none;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  text-shadow: 0 0 4px rgba(255, 255, 255, 0.8), 0 0 8px rgba(255, 255, 255, 0.5);
}
.styles-module__selected___6yrp6 .styles-module__placementLabel___0KvWl {
  color: #3c82f7;
}
.styles-module__wireframe___itvQU .styles-module__placementLabel___0KvWl {
  color: rgba(249, 115, 22, 0.7);
}
.styles-module__wireframe___itvQU .styles-module__selected___6yrp6 .styles-module__placementLabel___0KvWl {
  color: #f97316;
}

.styles-module__placementAnnotation___78pTr {
  position: absolute;
  bottom: -18px;
  left: 0;
  right: 0;
  font-weight: 450;
  color: rgba(0, 0, 0, 0.5);
  font-size: 10px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  pointer-events: none;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  text-shadow: 0 0 4px rgba(255, 255, 255, 0.9), 0 0 8px rgba(255, 255, 255, 0.6);
  opacity: 0;
  transform: translateY(-2px);
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.styles-module__placementAnnotation___78pTr.styles-module__annotationVisible___mrUyA {
  opacity: 1;
  transform: translateY(0);
}

.styles-module__sectionAnnotation___aUIs0 {
  position: absolute;
  bottom: -18px;
  left: 0;
  right: 0;
  font-weight: 450;
  color: rgba(59, 130, 246, 0.6);
  font-size: 10px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  pointer-events: none;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  text-shadow: 0 0 4px rgba(255, 255, 255, 0.9), 0 0 8px rgba(255, 255, 255, 0.6);
  opacity: 0;
  transform: translateY(-2px);
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.styles-module__sectionAnnotation___aUIs0.styles-module__annotationVisible___mrUyA {
  opacity: 1;
  transform: translateY(0);
}

.styles-module__handle___Ikbxm {
  position: absolute;
  width: 8px;
  height: 8px;
  background: #fff;
  border: 1.5px solid #3c82f7;
  border-radius: 2px;
  z-index: 12;
  box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.12);
  opacity: 0;
  transform: scale(0.3);
  pointer-events: none;
  will-change: opacity, transform;
  transition: opacity 0.2s ease-out, transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.styles-module__placement___zcxv8:hover .styles-module__handle___Ikbxm, .styles-module__sectionOutline___s0hy-:hover .styles-module__handle___Ikbxm, .styles-module__ghostOutline___po-kO:hover .styles-module__handle___Ikbxm, .styles-module__placement___zcxv8:active .styles-module__handle___Ikbxm, .styles-module__sectionOutline___s0hy-:active .styles-module__handle___Ikbxm, .styles-module__ghostOutline___po-kO:active .styles-module__handle___Ikbxm, .styles-module__selected___6yrp6 .styles-module__handle___Ikbxm {
  opacity: 1;
  transform: scale(1);
  pointer-events: auto;
}
.styles-module__sectionOutline___s0hy- .styles-module__handle___Ikbxm {
  border-color: inherit;
}
.styles-module__wireframe___itvQU .styles-module__handle___Ikbxm {
  border-color: #f97316;
}

.styles-module__handleNw___4TMIj {
  top: -4px;
  left: -4px;
  cursor: nw-resize;
}

.styles-module__handleNe___mnsTh {
  top: -4px;
  right: -4px;
  cursor: ne-resize;
}

.styles-module__handleSe___oSFnk {
  bottom: -4px;
  right: -4px;
  cursor: se-resize;
}

.styles-module__handleSw___pi--Z {
  bottom: -4px;
  left: -4px;
  cursor: sw-resize;
}

.styles-module__handleN___aBA-Q,
.styles-module__handleE___0hM5u,
.styles-module__handleS___JjDRv,
.styles-module__handleW___ERWGQ {
  opacity: 0 !important;
  pointer-events: none !important;
}

.styles-module__edgeHandle___XxXdT {
  position: absolute;
  z-index: 11;
  display: flex;
  align-items: center;
  justify-content: center;
}
.styles-module__edgeHandle___XxXdT::after {
  content: "";
  position: absolute;
  border-radius: 4px;
  background: #3c82f7;
}
.styles-module__wireframe___itvQU .styles-module__edgeHandle___XxXdT::after {
  background: #f97316;
}
.styles-module__edgeHandle___XxXdT::after {
  opacity: 0;
  transition: opacity 0.1s ease, transform 0.1s ease;
  transform: scale(0.8);
}
.styles-module__edgeHandle___XxXdT:hover::after {
  opacity: 0.85;
  transform: scale(1);
}
.styles-module__edgeHandle___XxXdT svg {
  position: relative;
  z-index: 1;
  opacity: 0;
  transition: opacity 0.1s ease;
  filter: drop-shadow(0 0 2px var(--agd-surface));
}
.styles-module__edgeHandle___XxXdT:hover svg {
  opacity: 1;
}

.styles-module__edgeN___-JJDj,
.styles-module__edgeS___66lMX {
  left: 12px;
  right: 12px;
  height: 12px;
  cursor: n-resize;
}
.styles-module__edgeN___-JJDj::after,
.styles-module__edgeS___66lMX::after {
  width: 24px;
  height: 4px;
}

.styles-module__edgeN___-JJDj {
  top: -6px;
}

.styles-module__edgeS___66lMX {
  bottom: -6px;
  cursor: s-resize;
}

.styles-module__edgeE___1bGDa,
.styles-module__edgeW___lHQNo {
  top: 12px;
  bottom: 12px;
  width: 12px;
  cursor: e-resize;
}
.styles-module__edgeE___1bGDa::after,
.styles-module__edgeW___lHQNo::after {
  width: 4px;
  height: 24px;
}

.styles-module__edgeE___1bGDa {
  right: -6px;
}

.styles-module__edgeW___lHQNo {
  left: -6px;
  cursor: w-resize;
}

.styles-module__deleteButton___LkGCb {
  position: absolute;
  top: -8px;
  right: -8px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(0, 0, 0, 0.08);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  color: rgba(0, 0, 0, 0.35);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  line-height: 1;
  z-index: 15;
  pointer-events: none;
  opacity: 0;
  transform: scale(0.8);
  will-change: opacity, transform;
  transition: opacity 0.2s ease-out, transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.12s ease, color 0.12s ease, border-color 0.12s ease, box-shadow 0.12s ease;
}
.styles-module__placement___zcxv8:hover .styles-module__deleteButton___LkGCb, .styles-module__selected___6yrp6 .styles-module__deleteButton___LkGCb, .styles-module__sectionOutline___s0hy-:hover .styles-module__deleteButton___LkGCb, .styles-module__sectionOutline___s0hy-.styles-module__selected___6yrp6 .styles-module__deleteButton___LkGCb, .styles-module__ghostOutline___po-kO:hover .styles-module__deleteButton___LkGCb, .styles-module__ghostOutline___po-kO.styles-module__selected___6yrp6 .styles-module__deleteButton___LkGCb {
  opacity: 1;
  transform: scale(1);
  pointer-events: auto;
}
.styles-module__deleteButton___LkGCb:hover {
  background: #ef4444;
  color: #fff;
  border-color: #ef4444;
  box-shadow: 0 1px 4px rgba(239, 68, 68, 0.3);
  transform: scale(1.1);
}
.styles-module__overlay___aWh-q:not(.styles-module__light___ORIft) .styles-module__deleteButton___LkGCb, .styles-module__rearrangeOverlay___-3R3t:not(.styles-module__light___ORIft) .styles-module__deleteButton___LkGCb {
  background: rgba(40, 40, 40, 0.9);
  border-color: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.5);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
}
.styles-module__overlay___aWh-q:not(.styles-module__light___ORIft) .styles-module__deleteButton___LkGCb:hover, .styles-module__rearrangeOverlay___-3R3t:not(.styles-module__light___ORIft) .styles-module__deleteButton___LkGCb:hover {
  background: #ef4444;
  color: #fff;
  border-color: #ef4444;
}

.styles-module__drawBox___BrVAa {
  position: fixed;
  pointer-events: none;
  z-index: 99996;
  border: 2px solid #3c82f7;
  border-radius: 6px;
  background: rgba(59, 130, 246, 0.15);
}

.styles-module__selectBox___Iu8kB {
  position: fixed;
  pointer-events: none;
  z-index: 99996;
  border: 1px dashed #3c82f7;
  background: rgba(59, 130, 246, 0.08);
  border-radius: 2px;
}

.styles-module__sizeIndicator___7zJ4y {
  position: fixed;
  pointer-events: none;
  z-index: 100001;
  font-size: 10px;
  color: #fff;
  background: #3c82f7;
  padding: 2px 6px;
  border-radius: 4px;
  white-space: nowrap;
  font-weight: 500;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
}

.styles-module__guideLine___DUQY2 {
  pointer-events: none;
  z-index: 100001;
  background: #f0f;
  opacity: 0.5;
}

.styles-module__dragPreview___onPbU {
  position: fixed;
  z-index: 100002;
  pointer-events: none;
  border: 1.5px dashed #3c82f7;
  border-radius: 6px;
  background: rgba(59, 130, 246, 0.1);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 9px;
  font-weight: 600;
  color: #3c82f7;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  box-shadow: 0 4px 16px rgba(59, 130, 246, 0.15);
  transition: width 0.08s ease, height 0.08s ease, opacity 0.08s ease;
}

.styles-module__dragPreviewWireframe___jsg0G {
  border-color: #f97316;
  background: rgba(249, 115, 22, 0.1);
  color: #f97316;
  box-shadow: 0 4px 16px rgba(249, 115, 22, 0.15);
}

.styles-module__palette___C7iSH {
  position: absolute;
  right: 5px;
  bottom: calc(100% + 0.5rem);
  width: 256px;
  overflow: hidden;
  background: #1c1c1c;
  border: none;
  border-radius: 1rem;
  padding: 13px 0 16px;
  box-shadow: 0 1px 8px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(0, 0, 0, 0.04);
  z-index: 100001;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  cursor: default;
  opacity: 0;
  filter: blur(5px);
}
.styles-module__palette___C7iSH .styles-module__paletteItem___6TlnA,
.styles-module__palette___C7iSH .styles-module__paletteItemLabel___6ncO4,
.styles-module__palette___C7iSH .styles-module__paletteSectionTitle___PqnjX,
.styles-module__palette___C7iSH .styles-module__paletteFooter___QYnAG {
  transition: background 0.25s ease, color 0.25s ease, border-color 0.25s ease;
}
.styles-module__palette___C7iSH {
  opacity: 0;
  transform: translateY(var(--panel-offset-y, 4px)) scale(0.98);
  transform-origin: var(--panel-origin, bottom right);
  filter: blur(2px);
  pointer-events: none;
  visibility: hidden;
  transition: opacity 120ms cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 120ms cubic-bezier(0.25, 0.46, 0.45, 0.94), filter 120ms cubic-bezier(0.25, 0.46, 0.45, 0.94);
}
.styles-module__palette___C7iSH[data-panel-present=true] {
  visibility: visible;
}
.styles-module__palette___C7iSH[data-panel-open=true] {
  opacity: 1;
  transform: translateY(0) scale(1);
  filter: blur(0);
  pointer-events: auto;
  transition-duration: 160ms;
}
@media (prefers-reduced-motion: reduce) {
  .styles-module__palette___C7iSH {
    transition: none;
    transform: none;
    filter: none;
  }
}
.styles-module__palette___C7iSH.styles-module__light___ORIft {
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08), 0 4px 16px rgba(0, 0, 0, 0.06), 0 0 0 1px rgba(0, 0, 0, 0.04);
}

.styles-module__paletteSection___V8DEA {
  padding: 0 1rem;
}
.styles-module__paletteSection___V8DEA + .styles-module__paletteSection___V8DEA {
  margin-top: 0.5rem;
  padding-top: 0.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.07);
}
.styles-module__light___ORIft .styles-module__paletteSection___V8DEA + .styles-module__paletteSection___V8DEA {
  border-top-color: rgba(0, 0, 0, 0.07);
}

.styles-module__paletteSectionTitle___PqnjX {
  font-size: 0.6875rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.5);
  letter-spacing: -0.0094em;
  padding: 0 0 3px 3px;
}
.styles-module__light___ORIft .styles-module__paletteSectionTitle___PqnjX {
  color: rgba(0, 0, 0, 0.4);
}

.styles-module__paletteItem___6TlnA {
  width: 100%;
  text-align: left;
  background: transparent;
  display: flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.25rem 0.25rem;
  margin-bottom: 1px;
  border-radius: 0.375rem;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease;
  border: 1px solid transparent;
  -webkit-user-select: none;
  user-select: none;
  min-height: 24px;
}
.styles-module__paletteItem___6TlnA:hover {
  background: rgba(255, 255, 255, 0.1);
}
.styles-module__paletteItem___6TlnA.styles-module__active___hosp7 {
  background: #3c82f7;
  border-color: transparent;
}
.styles-module__paletteItem___6TlnA.styles-module__wireframe___itvQU.styles-module__active___hosp7 {
  background: #f97316;
}
.styles-module__light___ORIft .styles-module__paletteItem___6TlnA:hover {
  background: rgba(0, 0, 0, 0.05);
}
.styles-module__light___ORIft .styles-module__paletteItem___6TlnA.styles-module__active___hosp7 {
  background: #3c82f7;
  border-color: transparent;
}
.styles-module__light___ORIft .styles-module__paletteItem___6TlnA.styles-module__wireframe___itvQU.styles-module__active___hosp7 {
  background: #f97316;
}

.styles-module__paletteItemIcon___0NPQK {
  width: 20px;
  height: 16px;
  border-radius: 2px;
  border: 1px dashed rgba(255, 255, 255, 0.15);
  background: rgba(255, 255, 255, 0.04);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  overflow: hidden;
  color: rgba(255, 255, 255, 0.45);
}
.styles-module__paletteItemIcon___0NPQK svg {
  display: block;
  width: 20px;
  height: 16px;
}
.styles-module__active___hosp7 .styles-module__paletteItemIcon___0NPQK {
  border-color: rgba(255, 255, 255, 0.3);
  background: rgba(255, 255, 255, 0.15);
  color: #fff;
}
.styles-module__light___ORIft .styles-module__paletteItemIcon___0NPQK {
  border-color: rgba(0, 0, 0, 0.12);
  background: rgba(0, 0, 0, 0.02);
  color: rgba(0, 0, 0, 0.4);
}
.styles-module__light___ORIft .styles-module__active___hosp7 .styles-module__paletteItemIcon___0NPQK {
  border-color: rgba(255, 255, 255, 0.3);
  background: rgba(255, 255, 255, 0.15);
  color: #fff;
}

.styles-module__paletteItemLabel___6ncO4 {
  font-size: 0.8125rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.85);
  letter-spacing: -0.0094em;
  line-height: 1;
  min-width: 0;
}
.styles-module__active___hosp7 .styles-module__paletteItemLabel___6ncO4 {
  color: #fff;
  font-weight: 600;
}
.styles-module__light___ORIft .styles-module__paletteItemLabel___6ncO4 {
  color: rgba(0, 0, 0, 0.7);
}
.styles-module__light___ORIft .styles-module__active___hosp7 .styles-module__paletteItemLabel___6ncO4 {
  color: #fff;
  font-weight: 600;
}

.styles-module__placeScroll___7sClM {
  max-height: 240px;
  overflow-y: auto;
  overflow-x: hidden;
  padding-top: 0.25rem;
}
.styles-module__placeScroll___7sClM.styles-module__fadeTop___KT9tF {
  -webkit-mask-image: linear-gradient(to bottom, transparent 0, black 32px);
  mask-image: linear-gradient(to bottom, transparent 0, black 32px);
}
.styles-module__placeScroll___7sClM.styles-module__fadeBottom___x3ShT {
  -webkit-mask-image: linear-gradient(to bottom, black calc(100% - 32px), transparent 100%);
  mask-image: linear-gradient(to bottom, black calc(100% - 32px), transparent 100%);
}
.styles-module__placeScroll___7sClM.styles-module__fadeTop___KT9tF.styles-module__fadeBottom___x3ShT {
  -webkit-mask-image: linear-gradient(to bottom, transparent 0, black 32px, black calc(100% - 32px), transparent 100%);
  mask-image: linear-gradient(to bottom, transparent 0, black 32px, black calc(100% - 32px), transparent 100%);
}
.styles-module__placeScroll___7sClM::-webkit-scrollbar {
  width: 3px;
}
.styles-module__placeScroll___7sClM::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.12);
  border-radius: 2px;
}
.styles-module__light___ORIft .styles-module__placeScroll___7sClM::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.1);
}

.styles-module__paletteFooterWrap___71-fI {
  display: grid;
  grid-template-rows: 1fr;
  transition: grid-template-rows 0.25s cubic-bezier(0.32, 0.72, 0, 1);
}
.styles-module__paletteFooterWrap___71-fI.styles-module__footerHidden___fJUik {
  grid-template-rows: 0fr;
}

.styles-module__paletteFooterInnerContent___VC26h {
  opacity: 1;
  transform: translateY(0);
  transition: opacity 0.15s ease, transform 0.15s ease;
}
.styles-module__footerHidden___fJUik .styles-module__paletteFooterInnerContent___VC26h {
  opacity: 0;
  transform: translateY(4px);
}

.styles-module__paletteFooterInner___dfylY {
  overflow: hidden;
}

.styles-module__paletteFooter___QYnAG {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 24px;
  padding: 0 1rem;
  margin-top: 0.5rem;
  padding-top: 0.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.07);
}
.styles-module__light___ORIft .styles-module__paletteFooter___QYnAG {
  border-top-color: rgba(0, 0, 0, 0.07);
}

.styles-module__paletteFooterCount___D3Fia {
  font-size: 0.8125rem;
  font-weight: 400;
  letter-spacing: -0.0094em;
  color: rgba(255, 255, 255, 0.5);
}
.styles-module__light___ORIft .styles-module__paletteFooterCount___D3Fia {
  color: rgba(0, 0, 0, 0.5);
}

.styles-module__paletteFooterClear___ybBoa {
  font-size: 0.8125rem;
  font-weight: 400;
  letter-spacing: -0.0094em;
  color: rgba(255, 255, 255, 0.5);
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  font-family: inherit;
  transition: color 0.15s ease;
}
.styles-module__paletteFooterClear___ybBoa:hover {
  color: rgba(255, 255, 255, 0.7);
}
.styles-module__light___ORIft .styles-module__paletteFooterClear___ybBoa {
  color: rgba(0, 0, 0, 0.5);
}
.styles-module__light___ORIft .styles-module__paletteFooterClear___ybBoa:hover {
  color: rgba(0, 0, 0, 0.6);
}

.styles-module__paletteFooterActions___fLzv8 {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.styles-module__rollingWrap___S75jM {
  display: inline-block;
  overflow: hidden;
  height: 1.15em;
  position: relative;
  vertical-align: bottom;
}

.styles-module__rollingNum___1RKDx {
  position: absolute;
  left: 0;
  top: 0;
}

.styles-module__exitUp___AFDRW {
  animation: styles-module__numExitUp___FRQqx 0.25s cubic-bezier(0.32, 0.72, 0, 1) forwards;
}

.styles-module__enterUp___CPlXb {
  animation: styles-module__numEnterUp___2Yd-w 0.25s cubic-bezier(0.32, 0.72, 0, 1) forwards;
}

.styles-module__exitDown___-1yAy {
  animation: styles-module__numExitDown___xm5by 0.25s cubic-bezier(0.32, 0.72, 0, 1) forwards;
}

.styles-module__enterDown___DDuFR {
  animation: styles-module__numEnterDown___hpxBk 0.25s cubic-bezier(0.32, 0.72, 0, 1) forwards;
}

@keyframes styles-module__numExitUp___FRQqx {
  from {
    transform: translateY(0);
    opacity: 1;
  }
  to {
    transform: translateY(-110%);
    opacity: 0;
  }
}
@keyframes styles-module__numEnterUp___2Yd-w {
  from {
    transform: translateY(110%);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}
@keyframes styles-module__numExitDown___xm5by {
  from {
    transform: translateY(0);
    opacity: 1;
  }
  to {
    transform: translateY(110%);
    opacity: 0;
  }
}
@keyframes styles-module__numEnterDown___hpxBk {
  from {
    transform: translateY(-110%);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}
.styles-module__rearrangeOverlay___-3R3t {
  position: fixed;
  inset: 0;
  z-index: 99995;
  pointer-events: none;
  cursor: default;
  -webkit-user-select: none;
  user-select: none;
  animation: styles-module__overlayFadeIn___aECVy 0.15s ease;
}

.styles-module__hoverHighlight___8eT-v {
  position: fixed;
  pointer-events: none;
  z-index: 99994;
  border: 2px dashed rgba(59, 130, 246, 0.5);
  border-radius: 4px;
  background: rgba(59, 130, 246, 0.06);
  animation: styles-module__highlightFadeIn___Lg7KY 0.12s ease;
}

.styles-module__sectionOutline___s0hy- {
  position: fixed;
  border: 2px solid;
  border-radius: 4px;
  cursor: grab;
}
.styles-module__sectionOutline___s0hy-:active {
  cursor: grabbing;
}
.styles-module__sectionOutline___s0hy- {
  transition: box-shadow 0.15s, border-color 0.3s, background-color 0.3s, border-style 0s;
  -webkit-user-select: none;
  user-select: none;
  pointer-events: auto;
  animation: styles-module__sectionEnter___-8BXT 0.2s ease;
}
.styles-module__sectionOutline___s0hy-:hover {
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.1), 0 4px 12px rgba(0, 0, 0, 0.15);
}
.styles-module__sectionOutline___s0hy-.styles-module__selected___6yrp6 {
  border-style: solid;
  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.15), 0 2px 8px rgba(59, 130, 246, 0.15);
}
.styles-module__sectionOutline___s0hy-.styles-module__selected___6yrp6:hover {
  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.15), 0 2px 8px rgba(59, 130, 246, 0.15);
}
.styles-module__sectionOutline___s0hy-.styles-module__settled___b5U5o:not(.styles-module__selected___6yrp6) {
  border: 1.5px dashed rgba(150, 150, 150, 0.35);
  background-color: transparent !important;
  box-shadow: none;
}
.styles-module__sectionOutline___s0hy-.styles-module__settled___b5U5o:not(.styles-module__selected___6yrp6):hover {
  border-color: rgba(150, 150, 150, 0.6);
  box-shadow: none;
}
.styles-module__sectionOutline___s0hy-.styles-module__settled___b5U5o:not(.styles-module__selected___6yrp6) .styles-module__sectionLabel___F80HQ {
  opacity: 0;
  transition: opacity 0.15s ease;
}
.styles-module__sectionOutline___s0hy-.styles-module__settled___b5U5o:not(.styles-module__selected___6yrp6):hover .styles-module__sectionLabel___F80HQ {
  opacity: 1;
}
.styles-module__sectionOutline___s0hy-.styles-module__settled___b5U5o:not(.styles-module__selected___6yrp6) .styles-module__movedBadge___s8z-q,
.styles-module__sectionOutline___s0hy-.styles-module__settled___b5U5o:not(.styles-module__selected___6yrp6) .styles-module__sectionDimensions___RcJSL {
  opacity: 0;
  transition: opacity 0.15s ease;
}
.styles-module__sectionOutline___s0hy-.styles-module__settled___b5U5o:not(.styles-module__selected___6yrp6):hover .styles-module__sectionDimensions___RcJSL {
  opacity: 1;
}
.styles-module__sectionOutline___s0hy-.styles-module__exiting___YrM8F {
  opacity: 0;
  transform: scale(0.97);
  pointer-events: none;
  animation: none;
  transition: opacity 0.2s ease, transform 0.2s cubic-bezier(0.32, 0.72, 0, 1);
}

.styles-module__sectionLabel___F80HQ {
  position: absolute;
  top: 4px;
  left: 4px;
  font-size: 10px;
  font-weight: 600;
  color: #fff;
  padding: 2px 8px;
  border-radius: 4px;
  white-space: nowrap;
  pointer-events: none;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
  max-width: calc(100% - 8px);
  overflow: hidden;
  text-overflow: ellipsis;
}

.styles-module__movedBadge___s8z-q {
  position: absolute;
  bottom: 22px;
  right: 4px;
  font-size: 9px;
  font-weight: 700;
  color: #fff;
  background: #22c55e;
  padding: 2px 6px;
  border-radius: 4px;
  white-space: nowrap;
  pointer-events: none;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
  opacity: 0;
  transform: scale(0.8);
  transition: opacity 0.15s ease, transform 0.15s ease;
}
.styles-module__movedBadge___s8z-q.styles-module__badgeVisible___npbdS {
  opacity: 1;
  transform: scale(1);
  transition: opacity 0.2s cubic-bezier(0.34, 1.2, 0.64, 1), transform 0.2s cubic-bezier(0.34, 1.2, 0.64, 1);
}

.styles-module__resizedBadge___u51V8 {
  background: #3c82f7;
  bottom: 40px;
}

.styles-module__sectionDimensions___RcJSL {
  position: absolute;
  bottom: 4px;
  right: 4px;
  font-size: 9px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.7);
  background: rgba(0, 0, 0, 0.5);
  padding: 1px 5px;
  border-radius: 3px;
  white-space: nowrap;
  pointer-events: none;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}
.styles-module__light___ORIft .styles-module__sectionDimensions___RcJSL {
  color: rgba(0, 0, 0, 0.5);
  background: rgba(255, 255, 255, 0.7);
}

.styles-module__wireframeNotice___4GJyB {
  position: fixed;
  bottom: 16px;
  left: 24px;
  z-index: 99995;
  font-size: 9.5px;
  font-weight: 400;
  color: rgba(0, 0, 0, 0.4);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  pointer-events: auto;
  animation: styles-module__overlayFadeIn___aECVy 0.3s ease;
  line-height: 1.5;
  max-width: 280px;
}

.styles-module__wireframeOpacityRow___CJXzi {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.styles-module__wireframeOpacityLabel___afkfT {
  font-size: 9px;
  font-weight: 500;
  color: rgba(0, 0, 0, 0.32);
  letter-spacing: 0.02em;
  white-space: nowrap;
  -webkit-user-select: none;
  user-select: none;
}

.styles-module__wireframeOpacitySlider___YcoEs {
  -webkit-appearance: none;
  appearance: none;
  width: 56px;
  height: 4px;
  background: rgba(0, 0, 0, 0.08);
  border-radius: 2px;
  outline: none;
  cursor: pointer;
  flex-shrink: 0;
  transition: background 0.15s ease;
}
.styles-module__wireframeOpacitySlider___YcoEs:hover {
  background: rgba(0, 0, 0, 0.13);
}
.styles-module__wireframeOpacitySlider___YcoEs::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #f97316;
  cursor: pointer;
  transition: background 0.15s ease;
}
.styles-module__wireframeOpacitySlider___YcoEs::-webkit-slider-thumb:hover {
  background: rgb(88.0082041185%, 37.39404381%, 2.2663056855%);
}
.styles-module__wireframeOpacitySlider___YcoEs::-moz-range-thumb {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #f97316;
  border: none;
  cursor: pointer;
}
.styles-module__wireframeOpacitySlider___YcoEs::-moz-range-track {
  background: rgba(0, 0, 0, 0.08);
  height: 4px;
  border-radius: 2px;
}

.styles-module__wireframeNoticeTitleRow___PJqyG {
  display: flex;
  align-items: center;
  gap: 0;
  margin-bottom: 2px;
}

.styles-module__wireframeNoticeTitle___okr08 {
  font-weight: 600;
  color: rgba(0, 0, 0, 0.55);
}

.styles-module__wireframeNoticeDivider___PNKQ6 {
  width: 1px;
  height: 8px;
  background: rgba(0, 0, 0, 0.12);
  margin: 0 8px;
  flex-shrink: 0;
}

.styles-module__wireframeStartOver___YFk-I {
  font-size: 9.5px;
  font-weight: 500;
  color: rgba(0, 0, 0, 0.35);
  cursor: pointer;
  background: none;
  border: none;
  padding: 0;
  font-family: inherit;
  text-decoration: none;
  transition: color 0.12s ease;
  white-space: nowrap;
}
.styles-module__wireframeStartOver___YFk-I:hover {
  color: rgba(0, 0, 0, 0.6);
}

.styles-module__ghostOutline___po-kO {
  position: fixed;
  border: 1.5px dashed rgba(59, 130, 246, 0.4);
  border-radius: 4px;
  background: rgba(59, 130, 246, 0.04);
  cursor: grab;
  opacity: 0.5;
  -webkit-user-select: none;
  user-select: none;
  pointer-events: auto;
  animation: styles-module__ghostEnter___EC3Mb 0.25s ease;
  transition: box-shadow 0.15s, border-color 0.3s, opacity 0.25s;
}
.styles-module__ghostOutline___po-kO:active {
  cursor: grabbing;
}
.styles-module__ghostOutline___po-kO:hover {
  opacity: 0.7;
  box-shadow: 0 0 0 1px rgba(59, 130, 246, 0.1), 0 4px 12px rgba(0, 0, 0, 0.08);
}
.styles-module__ghostOutline___po-kO.styles-module__selected___6yrp6 {
  opacity: 1;
  border-style: solid;
  border-width: 2px;
  border-color: #3c82f7;
  background: rgba(59, 130, 246, 0.08);
  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.15), 0 2px 8px rgba(59, 130, 246, 0.15);
}
.styles-module__ghostOutline___po-kO.styles-module__exiting___YrM8F {
  opacity: 0;
  transform: scale(0.97);
  pointer-events: none;
  animation: none;
  transition: opacity 0.2s ease, transform 0.2s cubic-bezier(0.32, 0.72, 0, 1);
}

.styles-module__ghostBadge___tsQUK {
  position: absolute;
  bottom: calc(100% + 4px);
  left: -1px;
  font-size: 9px;
  font-weight: 600;
  color: rgba(59, 130, 246, 0.9);
  background: rgba(59, 130, 246, 0.08);
  border: 1px solid rgba(59, 130, 246, 0.2);
  padding: 1px 5px;
  border-radius: 3px;
  white-space: nowrap;
  pointer-events: none;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  letter-spacing: 0.02em;
  line-height: 1.2;
  animation: styles-module__badgeSlideIn___typJ7 0.2s ease both;
}

@keyframes styles-module__badgeSlideIn___typJ7 {
  from {
    opacity: 0;
    transform: translateY(4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.styles-module__ghostBadgeExtra___6CVoD {
  display: inline;
  animation: styles-module__badgeExtraIn___i4W8F 0.2s ease both;
}

@keyframes styles-module__badgeExtraIn___i4W8F {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
.styles-module__originalOutline___Y6DD1 {
  position: fixed;
  border: 1.5px dashed rgba(150, 150, 150, 0.3);
  border-radius: 4px;
  background: transparent;
  pointer-events: none;
  -webkit-user-select: none;
  user-select: none;
  animation: styles-module__sectionEnter___-8BXT 0.2s ease;
}

.styles-module__originalLabel___HqI9g {
  position: absolute;
  top: 4px;
  left: 4px;
  font-size: 9px;
  font-weight: 500;
  color: rgba(150, 150, 150, 0.5);
  padding: 1px 6px;
  border-radius: 3px;
  white-space: nowrap;
  pointer-events: none;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  background: rgba(150, 150, 150, 0.08);
}

.styles-module__connectorSvg___Lovld {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  pointer-events: none;
  z-index: 99996;
}

.styles-module__connectorLine___XeWh- {
  transition: opacity 0.2s ease;
  animation: styles-module__connectorDraw___8sK5I 0.3s ease both;
}

.styles-module__connectorDot___yvf7C {
  transform-box: fill-box;
  transform-origin: center;
  animation: styles-module__connectorDotIn___NwTUq 0.25s cubic-bezier(0.34, 1.56, 0.64, 1) 0.15s both;
}

@keyframes styles-module__connectorDraw___8sK5I {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
@keyframes styles-module__connectorDotIn___NwTUq {
  from {
    transform: scale(0);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}
.styles-module__connectorExiting___2lLOs {
  animation: styles-module__connectorOut___5QoPl 0.2s ease forwards;
}
.styles-module__connectorExiting___2lLOs .styles-module__connectorDot___yvf7C {
  animation: styles-module__connectorDotOut___FEq7e 0.2s ease forwards;
}

@keyframes styles-module__connectorOut___5QoPl {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
@keyframes styles-module__connectorDotOut___FEq7e {
  from {
    transform: scale(1);
    opacity: 1;
  }
  to {
    transform: scale(0);
    opacity: 0;
  }
}
@keyframes styles-module__placementEnter___TdRhf {
  from {
    opacity: 0;
    transform: scale(0.85);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes styles-module__sectionEnter___-8BXT {
  from {
    opacity: 0;
    transform: scale(0.96);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes styles-module__highlightFadeIn___Lg7KY {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
@keyframes styles-module__overlayFadeIn___aECVy {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
@keyframes styles-module__ghostEnter___EC3Mb {
  from {
    opacity: 0;
    transform: scale(0.96);
  }
  to {
    opacity: 0.6;
    transform: scale(1);
  }
}
.styles-module__canvasToggle___-QqSy:focus-visible,
.styles-module__paletteItem___6TlnA:focus-visible {
  outline: 2px solid var(--agentation-color-accent);
  outline-offset: -2px;
}`,z={overlay:"styles-module__overlay___aWh-q",rearrangeOverlay:"styles-module__rearrangeOverlay___-3R3t",overlayExiting:"styles-module__overlayExiting___iEmYr",overlayFadeIn:"styles-module__overlayFadeIn___aECVy",light:"styles-module__light___ORIft",wireframe:"styles-module__wireframe___itvQU",placing:"styles-module__placing___45yD8",passthrough:"styles-module__passthrough___xaFeE",blankCanvas:"styles-module__blankCanvas___t2Eue",visible:"styles-module__visible___OKKqX",gridActive:"styles-module__gridActive___OZ-cf",paletteHeader:"styles-module__paletteHeader___-Q5gQ",paletteHeaderTitle:"styles-module__paletteHeaderTitle___oHqZC",paletteHeaderDesc:"styles-module__paletteHeaderDesc___6i74T",wireframePurposeWrap:"styles-module__wireframePurposeWrap___To-tS",collapsed:"styles-module__collapsed___Ms9vS",wireframePurposeInner:"styles-module__wireframePurposeInner___Lrahs",wireframePurposeInput:"styles-module__wireframePurposeInput___7EtBN",canvasToggle:"styles-module__canvasToggle___-QqSy",active:"styles-module__active___hosp7",canvasToggleIcon:"styles-module__canvasToggleIcon___7pJ82",canvasToggleLabel:"styles-module__canvasToggleLabel___OanpY",placement:"styles-module__placement___zcxv8",placementEnter:"styles-module__placementEnter___TdRhf",selected:"styles-module__selected___6yrp6",dragging:"styles-module__dragging___le6KZ",exiting:"styles-module__exiting___YrM8F",placementContent:"styles-module__placementContent___f64A4",placementLabel:"styles-module__placementLabel___0KvWl",placementAnnotation:"styles-module__placementAnnotation___78pTr",annotationVisible:"styles-module__annotationVisible___mrUyA",sectionAnnotation:"styles-module__sectionAnnotation___aUIs0",handle:"styles-module__handle___Ikbxm",sectionOutline:"styles-module__sectionOutline___s0hy-",ghostOutline:"styles-module__ghostOutline___po-kO",handleNw:"styles-module__handleNw___4TMIj",handleNe:"styles-module__handleNe___mnsTh",handleSe:"styles-module__handleSe___oSFnk",handleSw:"styles-module__handleSw___pi--Z",handleN:"styles-module__handleN___aBA-Q",handleE:"styles-module__handleE___0hM5u",handleS:"styles-module__handleS___JjDRv",handleW:"styles-module__handleW___ERWGQ",edgeHandle:"styles-module__edgeHandle___XxXdT",edgeN:"styles-module__edgeN___-JJDj",edgeS:"styles-module__edgeS___66lMX",edgeE:"styles-module__edgeE___1bGDa",edgeW:"styles-module__edgeW___lHQNo",deleteButton:"styles-module__deleteButton___LkGCb",drawBox:"styles-module__drawBox___BrVAa",selectBox:"styles-module__selectBox___Iu8kB",sizeIndicator:"styles-module__sizeIndicator___7zJ4y",guideLine:"styles-module__guideLine___DUQY2",dragPreview:"styles-module__dragPreview___onPbU",dragPreviewWireframe:"styles-module__dragPreviewWireframe___jsg0G",palette:"styles-module__palette___C7iSH",paletteItem:"styles-module__paletteItem___6TlnA",paletteItemLabel:"styles-module__paletteItemLabel___6ncO4",paletteSectionTitle:"styles-module__paletteSectionTitle___PqnjX",paletteFooter:"styles-module__paletteFooter___QYnAG",paletteSection:"styles-module__paletteSection___V8DEA",paletteItemIcon:"styles-module__paletteItemIcon___0NPQK",placeScroll:"styles-module__placeScroll___7sClM",fadeTop:"styles-module__fadeTop___KT9tF",fadeBottom:"styles-module__fadeBottom___x3ShT",paletteFooterWrap:"styles-module__paletteFooterWrap___71-fI",footerHidden:"styles-module__footerHidden___fJUik",paletteFooterInnerContent:"styles-module__paletteFooterInnerContent___VC26h",paletteFooterInner:"styles-module__paletteFooterInner___dfylY",paletteFooterCount:"styles-module__paletteFooterCount___D3Fia",paletteFooterClear:"styles-module__paletteFooterClear___ybBoa",paletteFooterActions:"styles-module__paletteFooterActions___fLzv8",rollingWrap:"styles-module__rollingWrap___S75jM",rollingNum:"styles-module__rollingNum___1RKDx",exitUp:"styles-module__exitUp___AFDRW",numExitUp:"styles-module__numExitUp___FRQqx",enterUp:"styles-module__enterUp___CPlXb",numEnterUp:"styles-module__numEnterUp___2Yd-w",exitDown:"styles-module__exitDown___-1yAy",numExitDown:"styles-module__numExitDown___xm5by",enterDown:"styles-module__enterDown___DDuFR",numEnterDown:"styles-module__numEnterDown___hpxBk",hoverHighlight:"styles-module__hoverHighlight___8eT-v",highlightFadeIn:"styles-module__highlightFadeIn___Lg7KY",sectionEnter:"styles-module__sectionEnter___-8BXT",settled:"styles-module__settled___b5U5o",sectionLabel:"styles-module__sectionLabel___F80HQ",movedBadge:"styles-module__movedBadge___s8z-q",sectionDimensions:"styles-module__sectionDimensions___RcJSL",badgeVisible:"styles-module__badgeVisible___npbdS",resizedBadge:"styles-module__resizedBadge___u51V8",wireframeNotice:"styles-module__wireframeNotice___4GJyB",wireframeOpacityRow:"styles-module__wireframeOpacityRow___CJXzi",wireframeOpacityLabel:"styles-module__wireframeOpacityLabel___afkfT",wireframeOpacitySlider:"styles-module__wireframeOpacitySlider___YcoEs",wireframeNoticeTitleRow:"styles-module__wireframeNoticeTitleRow___PJqyG",wireframeNoticeTitle:"styles-module__wireframeNoticeTitle___okr08",wireframeNoticeDivider:"styles-module__wireframeNoticeDivider___PNKQ6",wireframeStartOver:"styles-module__wireframeStartOver___YFk-I",ghostEnter:"styles-module__ghostEnter___EC3Mb",ghostBadge:"styles-module__ghostBadge___tsQUK",badgeSlideIn:"styles-module__badgeSlideIn___typJ7",ghostBadgeExtra:"styles-module__ghostBadgeExtra___6CVoD",badgeExtraIn:"styles-module__badgeExtraIn___i4W8F",originalOutline:"styles-module__originalOutline___Y6DD1",originalLabel:"styles-module__originalLabel___HqI9g",connectorSvg:"styles-module__connectorSvg___Lovld",connectorLine:"styles-module__connectorLine___XeWh-",connectorDraw:"styles-module__connectorDraw___8sK5I",connectorDot:"styles-module__connectorDot___yvf7C",connectorDotIn:"styles-module__connectorDotIn___NwTUq",connectorExiting:"styles-module__connectorExiting___2lLOs",connectorOut:"styles-module__connectorOut___5QoPl",connectorDotOut:"styles-module__connectorDotOut___FEq7e"},qi=24,bc=5;function G0(e,t,n,o,r){let i=1/0,s=1/0,l=e.x,a=e.x+e.width,u=e.x+e.width/2,p=e.y,_=e.y+e.height,m=e.y+e.height/2,C=!o,b=C?[l,a,u]:[...o.left?[l]:[],...o.right?[a]:[]],I=C?[p,_,m]:[...o.top?[p]:[],...o.bottom?[_]:[]],M=[];for(let q of t)n.has(q.id)||M.push(q);r&&M.push(...r);for(let q of M){let Z=q.x,ce=q.x+q.width,ee=q.x+q.width/2,de=q.y,he=q.y+q.height,bt=q.y+q.height/2;for(let Ae of b)for(let Ke of[Z,ce,ee]){let Oe=Ke-Ae;Math.abs(Oe)<bc&&Math.abs(Oe)<Math.abs(i)&&(i=Oe)}for(let Ae of I)for(let Ke of[de,he,bt]){let Oe=Ke-Ae;Math.abs(Oe)<bc&&Math.abs(Oe)<Math.abs(s)&&(s=Oe)}}let y=Math.abs(i)<bc?i:0,w=Math.abs(s)<bc?s:0,h=[],g=new Set,A=l+y,$=a+y,E=u+y,F=p+w,T=_+w,Q=m+w;for(let q of M){let Z=q.x,ce=q.x+q.width,ee=q.x+q.width/2,de=q.y,he=q.y+q.height,bt=q.y+q.height/2;for(let Ae of[Z,ee,ce])for(let Ke of[A,E,$])if(Math.abs(Ke-Ae)<.5){let Oe=`x:${Math.round(Ae)}`;g.has(Oe)||(g.add(Oe),h.push({axis:"x",pos:Ae}))}for(let Ae of[de,bt,he])for(let Ke of[F,Q,T])if(Math.abs(Ke-Ae)<.5){let Oe=`y:${Math.round(Ae)}`;g.has(Oe)||(g.add(Oe),h.push({axis:"y",pos:Ae}))}}return{dx:y,dy:w,guides:h}}function q0(){return`dp-${Date.now()}-${Math.random().toString(36).slice(2,7)}`}function xv({placements:e,onChange:t,activeComponent:n,onActiveComponentChange:o,isDarkMode:r,exiting:i,onInteractionChange:s,className:l,passthrough:a,extraSnapRects:u,onSelectionChange:p,deselectSignal:_,onDragMove:m,onDragEnd:C,clearingPlacements:b,wireframe:I}){let[M,y]=(0,rt.useState)(new Set),[w,h]=(0,rt.useState)(null),[g,A]=(0,rt.useState)(null),[$,E]=(0,rt.useState)(null),[F,T]=(0,rt.useState)([]),[Q,q]=(0,rt.useState)(null),[Z,ce]=(0,rt.useState)(!1),ee=(0,rt.useRef)(!1),[de,he]=(0,rt.useState)(new Set),bt=(0,rt.useRef)(new Map),Ae=(0,rt.useRef)(null),Ke=(0,rt.useRef)(null),Oe=(0,rt.useRef)(e);Oe.current=e;let ft=(0,rt.useRef)(p);ft.current=p;let Gt=(0,rt.useRef)(m);Gt.current=m;let xn=(0,rt.useRef)(C);xn.current=C;let Re=(0,rt.useRef)(_);(0,rt.useEffect)(()=>{_!==Re.current&&(Re.current=_,y(new Set))},[_]),(0,rt.useEffect)(()=>{b?.length&&(y(J=>new Set([...J].filter(pe=>!b.some(Ne=>Ne.id===pe)))),Ke.current=null)},[b]),(0,rt.useEffect)(()=>{let J=pe=>{let Ne=pe.composedPath()[0]||pe.target;if(!(Ne.tagName==="INPUT"||Ne.tagName==="TEXTAREA"||Ne.isContentEditable)){if((pe.key==="Backspace"||pe.key==="Delete")&&M.size>0){pe.preventDefault();let we=new Set(M);he(we),y(new Set),ot(()=>{t(Oe.current.filter(Je=>!we.has(Je.id))),he(new Set)},180);return}if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(pe.key)&&M.size>0){pe.preventDefault();let we=pe.shiftKey?20:1,Je=pe.key==="ArrowLeft"?-we:pe.key==="ArrowRight"?we:0,Fe=pe.key==="ArrowUp"?-we:pe.key==="ArrowDown"?we:0;t(e.map(Qe=>M.has(Qe.id)?{...Qe,x:Math.max(0,Qe.x+Je),y:Math.max(0,Qe.y+Fe)}:Qe));return}if(pe.key==="Escape"){n?o(null):M.size>0&&y(new Set);return}}};return document.addEventListener("keydown",J),()=>document.removeEventListener("keydown",J)},[M,n,e,t,o]);let Jn=(0,rt.useCallback)(J=>{if(J.button!==0||a||J.target.closest(`.${z.placement}`))return;J.preventDefault(),J.stopPropagation();let Ne=window.scrollY,Se=J.clientX,we=J.clientY;if(n){Ke.current="place",s?.(!0);let Je=!1,Fe=Se,Qe=we,Ue=N=>{Fe=N.clientX,Qe=N.clientY;let P=Math.abs(Fe-Se),W=Math.abs(Qe-we);if((P>5||W>5)&&(Je=!0),Je){let U=Math.min(Se,Fe),te=Math.min(we,Qe),ne=Math.abs(Fe-Se),X=Math.abs(Qe-we);h({x:U,y:te,w:ne,h:X}),E({x:N.clientX+12,y:N.clientY+12,text:`${Math.round(ne)} \xD7 ${Math.round(X)}`})}},Y=N=>{window.removeEventListener("mousemove",Ue),window.removeEventListener("mouseup",Y),h(null),E(null),Ke.current=null,s?.(!1);let P=re[n],W,U,te,ne;Je?(W=Math.min(Se,Fe),U=Math.min(we,Qe)+Ne,te=Math.max(qi,Math.abs(Fe-Se)),ne=Math.max(qi,Math.abs(Qe-we))):(te=P.width,ne=P.height,W=Se-te/2,U=we+Ne-ne/2),W=Math.max(0,W),U=Math.max(0,U);let X={id:q0(),type:n,x:W,y:U,width:te,height:ne,scrollY:Ne,timestamp:Date.now()},ue=[...e,X];t(ue),y(new Set([X.id])),o(null)};window.addEventListener("mousemove",Ue),window.addEventListener("mouseup",Y)}else{J.shiftKey||y(new Set),Ke.current="select";let Je=!1,Fe=Ue=>{let Y=Math.abs(Ue.clientX-Se),N=Math.abs(Ue.clientY-we);if((Y>4||N>4)&&(Je=!0),Je){let P=Math.min(Se,Ue.clientX),W=Math.min(we,Ue.clientY);A({x:P,y:W,w:Math.abs(Ue.clientX-Se),h:Math.abs(Ue.clientY-we)})}},Qe=Ue=>{if(window.removeEventListener("mousemove",Fe),window.removeEventListener("mouseup",Qe),Ke.current=null,Je){let Y=Math.min(Se,Ue.clientX),N=Math.min(we,Ue.clientY)+Ne,P=Math.abs(Ue.clientX-Se),W=Math.abs(Ue.clientY-we),U=new Set(J.shiftKey?M:new Set);for(let te of e){let ne=te.y-Ne;te.x+te.width>Y&&te.x<Y+P&&te.y+te.height>N&&te.y<N+W&&U.add(te.id)}y(U)}A(null)};window.addEventListener("mousemove",Fe),window.addEventListener("mouseup",Qe)}},[n,a,e,t,M]),Io=(0,rt.useCallback)((J,pe)=>{if(J.button!==0)return;let Ne=J.target;if(Ne.closest(`.${z.handle}`)||Ne.closest(`.${z.deleteButton}`))return;J.preventDefault(),J.stopPropagation();let Se;J.shiftKey?(Se=new Set(M),Se.has(pe)?Se.delete(pe):Se.add(pe)):M.has(pe)?Se=new Set(M):Se=new Set([pe]),y(Se),(Se.size!==M.size||[...Se].some(ue=>!M.has(ue)))&&ft.current?.(Se,J.shiftKey);let Je=window.scrollY,Fe=J.clientX,Qe=J.clientY,Ue=new Map;for(let ue of e)Se.has(ue.id)&&Ue.set(ue.id,{x:ue.x,y:ue.y});Ke.current="move",s?.(!0);let Y=!1,N=!1,P=e,W=0,U=0,te=new Map;for(let ue of e)Ue.has(ue.id)&&te.set(ue.id,{w:ue.width,h:ue.height});let ne=ue=>{let be=ue.clientX-Fe,Te=ue.clientY-Qe;if((Math.abs(be)>2||Math.abs(Te)>2)&&(Y=!0),!Y)return;if(ue.altKey&&!N){N=!0;let pt=[];for(let dt of e)Ue.has(dt.id)&&pt.push({...dt,id:q0(),timestamp:Date.now()});P=[...e,...pt]}let it=1/0,at=1/0,Ze=-1/0,We=-1/0;for(let[pt,dt]of Ue){let le=te.get(pt);le&&(it=Math.min(it,dt.x+be),at=Math.min(at,dt.y+Te),Ze=Math.max(Ze,dt.x+be+le.w),We=Math.max(We,dt.y+Te+le.h))}let Ie={x:it,y:at,width:Ze-it,height:We-at},{dx:yt,dy:mt,guides:ct}=G0(Ie,P,new Set(Ue.keys()),void 0,u);T(ct);let Pe=be+yt,et=Te+mt;W=Pe,U=et,t(P.map(pt=>{let dt=Ue.get(pt.id);return dt?{...pt,x:Math.max(0,dt.x+Pe),y:Math.max(0,dt.y+et)}:pt})),Gt.current?.(Pe,et)},X=()=>{window.removeEventListener("mousemove",ne),window.removeEventListener("mouseup",X),Ke.current=null,s?.(!1),T([]),xn.current?.(W,U,Y)};window.addEventListener("mousemove",ne),window.addEventListener("mouseup",X)},[M,e,t,s]),Ko=(0,rt.useCallback)((J,pe,Ne)=>{J.preventDefault(),J.stopPropagation();let Se=e.find(U=>U.id===pe);if(!Se)return;y(new Set([pe])),Ke.current="resize",s?.(!0);let we=J.clientX,Je=J.clientY,Fe=Se.width,Qe=Se.height,Ue=Se.x,Y=Se.y,N={left:Ne.includes("w"),right:Ne.includes("e"),top:Ne.includes("n"),bottom:Ne.includes("s")},P=U=>{let te=U.clientX-we,ne=U.clientY-Je,X=Fe,ue=Qe,be=Ue,Te=Y;Ne.includes("e")&&(X=Math.max(qi,Fe+te)),Ne.includes("w")&&(X=Math.max(qi,Fe-te),be=Ue+Fe-X),Ne.includes("s")&&(ue=Math.max(qi,Qe+ne)),Ne.includes("n")&&(ue=Math.max(qi,Qe-ne),Te=Y+Qe-ue);let it={x:be,y:Te,width:X,height:ue},{dx:at,dy:Ze,guides:We}=G0(it,Oe.current,new Set([pe]),N,u);T(We),at!==0&&(N.right?X+=at:N.left&&(be+=at,X-=at)),Ze!==0&&(N.bottom?ue+=Ze:N.top&&(Te+=Ze,ue-=Ze)),t(Oe.current.map(Ie=>Ie.id===pe?{...Ie,x:be,y:Te,width:X,height:ue}:Ie)),E({x:U.clientX+12,y:U.clientY+12,text:`${Math.round(X)} \xD7 ${Math.round(ue)}`})},W=()=>{window.removeEventListener("mousemove",P),window.removeEventListener("mouseup",W),E(null),Ke.current=null,s?.(!1),T([])};window.addEventListener("mousemove",P),window.addEventListener("mouseup",W)},[e,t,s]),Jo=(0,rt.useCallback)(J=>{Ke.current=null,he(pe=>{let Ne=new Set(pe);return Ne.add(J),Ne}),y(pe=>{let Ne=new Set(pe);return Ne.delete(J),Ne}),ot(()=>{t(Oe.current.filter(pe=>pe.id!==J)),he(pe=>{let Ne=new Set(pe);return Ne.delete(J),Ne})},180)},[t]),Ro=new Set(["text","hero","button","badge","cta","toast","modal","card","navigation","tabs","input","search","breadcrumb","pricing","testimonial","alert","banner","tag","notification","stat","productCard"]),$o={hero:"Headline text",button:"Button label",badge:"Badge label",cta:"Call to action text",toast:"Notification message",modal:"Dialog title",card:"Card title",navigation:"Brand / nav items",tabs:"Tab labels",input:"Placeholder text",search:"Search placeholder",pricing:"Plan name or price",testimonial:"Quote text",alert:"Alert message",banner:"Banner text",tag:"Tag label",notification:"Notification message",stat:"Metric value",productCard:"Product name"},To=(0,rt.useCallback)(J=>{let pe=e.find(Ne=>Ne.id===J);pe&&(ee.current=!!pe.text,q(J),ce(!1))},[e]),Bt=(0,rt.useCallback)(()=>{Q&&(ce(!0),ot(()=>{q(null),ce(!1)},150))},[Q]);(0,rt.useEffect)(()=>{i&&Q&&Bt()},[i]);let Zn=(0,rt.useCallback)(J=>{Q&&(t(e.map(pe=>pe.id===Q?{...pe,text:J.trim()||void 0}:pe)),Bt())},[Q,e,t,Bt]),ho=typeof window<"u"?window.scrollY:0,Nr=["nw","ne","se","sw"],An=I?"#f97316":"#3c82f7",Po=[{dir:"n",cls:z.edgeN,arrow:(0,gt.jsx)("svg",{width:"8",height:"6",viewBox:"0 0 8 6",fill:"none",children:(0,gt.jsx)("path",{d:"M4 0.5L1 4.5h6z",fill:An})})},{dir:"e",cls:z.edgeE,arrow:(0,gt.jsx)("svg",{width:"6",height:"8",viewBox:"0 0 6 8",fill:"none",children:(0,gt.jsx)("path",{d:"M5.5 4L1.5 1v6z",fill:An})})},{dir:"s",cls:z.edgeS,arrow:(0,gt.jsx)("svg",{width:"8",height:"6",viewBox:"0 0 8 6",fill:"none",children:(0,gt.jsx)("path",{d:"M4 5.5L1 1.5h6z",fill:An})})},{dir:"w",cls:z.edgeW,arrow:(0,gt.jsx)("svg",{width:"6",height:"8",viewBox:"0 0 6 8",fill:"none",children:(0,gt.jsx)("path",{d:"M0.5 4L4.5 1v6z",fill:An})})}];return(0,gt.jsxs)(gt.Fragment,{children:[(0,gt.jsx)("div",{ref:Ae,className:`${z.overlay} ${r?"":z.light} ${n?z.placing:""} ${a?z.passthrough:""} ${i?z.overlayExiting:""} ${I?z.wireframe:""}${l?` ${l}`:""}`,"data-feedback-toolbar":!0,onMouseDown:Jn,children:e.map(J=>{let pe=M.has(J.id),Ne=po[J.type]?.label||J.type,Se=J.y-ho;return(0,gt.jsxs)("div",{"data-design-placement":J.id,className:`${z.placement} ${pe?z.selected:""} ${de.has(J.id)||b?.includes(J)?z.exiting:""}`,style:{left:J.x,top:Se,width:J.width,height:J.height,position:"fixed"},onMouseDown:we=>Io(we,J.id),onDoubleClick:()=>To(J.id),children:[(0,gt.jsx)("span",{className:z.placementLabel,children:Ne}),(0,gt.jsx)("span",{className:`${z.placementAnnotation} ${J.text?z.annotationVisible:""}`,children:(J.text&&bt.current.set(J.id,J.text),J.text||bt.current.get(J.id)||"")}),(0,gt.jsx)("div",{className:z.placementContent,children:(0,gt.jsx)(gv,{type:J.type,width:J.width,height:J.height,text:J.text})}),(0,gt.jsx)("div",{className:z.deleteButton,onMouseDown:we=>we.stopPropagation(),onClick:()=>Jo(J.id),children:"\u2715"}),Nr.map(we=>(0,gt.jsx)("div",{className:`${z.handle} ${z[`handle${we.charAt(0).toUpperCase()}${we.slice(1)}`]}`,onMouseDown:Je=>Ko(Je,J.id,we)},we)),Po.map(({dir:we,cls:Je,arrow:Fe})=>(0,gt.jsx)("div",{className:`${z.edgeHandle} ${Je}`,onMouseDown:Qe=>Ko(Qe,J.id,we),children:Fe},we))]},J.id)})}),Q&&(()=>{let J=e.find(Y=>Y.id===Q);if(!J)return null;let pe=J.y-ho,Ne=J.x+J.width/2,Se=pe-8,we=pe+J.height+8,Je=Se>200,Fe=we<window.innerHeight-100,Qe=Math.max(160,Math.min(window.innerWidth-160,Ne)),Ue;return Je?Ue={left:Qe,bottom:window.innerHeight-Se}:Fe?Ue={left:Qe,top:we}:Ue={left:Qe,top:Math.max(80,window.innerHeight/2-80)},(0,gt.jsx)(af,{element:po[J.type]?.label||J.type,placeholder:$o[J.type]||"Label or content text",initialValue:J.text??"",submitLabel:ee.current?"Save":"Set",onSubmit:Zn,onCancel:Bt,onDelete:ee.current?()=>{Zn("")}:void 0,isExiting:Z,lightMode:!r,style:Ue})})(),w&&(0,gt.jsx)("div",{className:z.drawBox,style:{left:w.x,top:w.y,width:w.w,height:w.h},"data-feedback-toolbar":!0}),g&&(0,gt.jsx)("div",{className:z.selectBox,style:{left:g.x,top:g.y,width:g.w,height:g.h},"data-feedback-toolbar":!0}),$&&(0,gt.jsx)("div",{className:z.sizeIndicator,style:{left:$.x,top:$.y},"data-feedback-toolbar":!0,children:$.text}),F.map((J,pe)=>(0,gt.jsx)("div",{className:z.guideLine,style:J.axis==="x"?{position:"fixed",left:J.pos,top:0,width:1,bottom:0}:{position:"fixed",left:0,top:J.pos-ho,right:0,height:1},"data-feedback-toolbar":!0},`${J.axis}-${J.pos}-${pe}`))]})}function Og(e,{keepMounted:t=!1,onExited:n}={}){let[o,r]=(0,Er.useState)(t||e),i=(0,Er.useRef)(null),s=(0,Er.useRef)(n);return e&&!o&&r(!0),(0,Er.useLayoutEffect)(()=>{s.current=n},[n]),(0,Er.useLayoutEffect)(()=>{let l=i.current;if(!l||l.dataset.panelOpen==="true"===e)return;getComputedStyle(l).opacity,l.dataset.panelPresent="true",l.dataset.panelOpen=String(e);let a=!1,u=l.getAnimations?.()??[];return Promise.allSettled(u.map(p=>p.finished)).then(()=>{a||e||(delete l.dataset.panelPresent,t||r(!1),s.current?.())}),()=>{a=!0}},[e,o,t]),{ref:i,mounted:o}}function vv(e){if(!e)return"";let t=e.scrollTop>2,n=e.scrollTop+e.clientHeight<e.scrollHeight-2;return`${t?z.fadeTop:""} ${n?z.fadeBottom:""}`}var v="currentColor",O="0.5";function wv({type:e}){switch(e){case"navigation":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"1",y:"4",width:"18",height:"8",rx:"1",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"2.5",y:"7",width:"3",height:"1.5",rx:".5",fill:v,opacity:".4"}),(0,c.jsx)("rect",{x:"7",y:"7",width:"2.5",height:"1.5",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"11",y:"7",width:"2.5",height:"1.5",rx:".5",fill:v,opacity:".25"})]});case"header":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"1",y:"2",width:"18",height:"12",rx:"1",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"3",y:"5.5",width:"8",height:"2",rx:".5",fill:v,opacity:".35"}),(0,c.jsx)("rect",{x:"3",y:"9",width:"12",height:"1",rx:".5",fill:v,opacity:".15"})]});case"hero":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"1",y:"1",width:"18",height:"14",rx:"1",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"5",y:"5",width:"10",height:"1.5",rx:".5",fill:v,opacity:".35"}),(0,c.jsx)("rect",{x:"7",y:"8",width:"6",height:"1",rx:".5",fill:v,opacity:".15"}),(0,c.jsx)("rect",{x:"7.5",y:"10.5",width:"5",height:"2.5",rx:"1",stroke:v,strokeWidth:O})]});case"section":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"1",y:"1",width:"18",height:"14",rx:"1",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"3",y:"4",width:"6",height:"1",rx:".5",fill:v,opacity:".3"}),(0,c.jsx)("rect",{x:"3",y:"6.5",width:"14",height:"1",rx:".5",fill:v,opacity:".15"}),(0,c.jsx)("rect",{x:"3",y:"9",width:"10",height:"1",rx:".5",fill:v,opacity:".15"})]});case"sidebar":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"1",y:"1",width:"7",height:"14",rx:"1",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"2.5",y:"4",width:"4",height:"1",rx:".5",fill:v,opacity:".3"}),(0,c.jsx)("rect",{x:"2.5",y:"6.5",width:"3.5",height:"1",rx:".5",fill:v,opacity:".15"}),(0,c.jsx)("rect",{x:"2.5",y:"9",width:"4",height:"1",rx:".5",fill:v,opacity:".15"})]});case"footer":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"1",y:"7",width:"18",height:"8",rx:"1",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"3",y:"9.5",width:"4",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"9",y:"9.5",width:"4",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"15",y:"9.5",width:"3",height:"1",rx:".5",fill:v,opacity:".2"})]});case"modal":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"3",y:"2",width:"14",height:"12",rx:"1.5",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"5",y:"4.5",width:"7",height:"1",rx:".5",fill:v,opacity:".3"}),(0,c.jsx)("rect",{x:"5",y:"7",width:"10",height:"1",rx:".5",fill:v,opacity:".15"}),(0,c.jsx)("rect",{x:"11",y:"11",width:"5",height:"2",rx:".75",stroke:v,strokeWidth:O})]});case"divider":return(0,c.jsx)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:(0,c.jsx)("line",{x1:"2",y1:"8",x2:"18",y2:"8",stroke:v,strokeWidth:"0.5",opacity:".3"})});case"card":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"1",width:"16",height:"14",rx:"1.5",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"2",y:"1",width:"16",height:"5.5",rx:"1",fill:v,opacity:".04"}),(0,c.jsx)("rect",{x:"4",y:"8.5",width:"8",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"4",y:"11",width:"11",height:"1",rx:".5",fill:v,opacity:".12"})]});case"text":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"4",width:"14",height:"1.5",rx:".5",fill:v,opacity:".3"}),(0,c.jsx)("rect",{x:"2",y:"7",width:"11",height:"1",rx:".5",fill:v,opacity:".15"}),(0,c.jsx)("rect",{x:"2",y:"9.5",width:"13",height:"1",rx:".5",fill:v,opacity:".15"}),(0,c.jsx)("rect",{x:"2",y:"12",width:"8",height:"1",rx:".5",fill:v,opacity:".12"})]});case"image":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"2",width:"16",height:"12",rx:"1",stroke:v,strokeWidth:O}),(0,c.jsx)("line",{x1:"2",y1:"2",x2:"18",y2:"14",stroke:v,strokeWidth:".3",opacity:".25"}),(0,c.jsx)("line",{x1:"18",y1:"2",x2:"2",y2:"14",stroke:v,strokeWidth:".3",opacity:".25"})]});case"video":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"2",width:"16",height:"12",rx:"1",stroke:v,strokeWidth:O}),(0,c.jsx)("path",{d:"M8.5 5.5v5l4.5-2.5z",stroke:v,strokeWidth:O,fill:v,opacity:".15"})]});case"table":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"1",y:"2",width:"18",height:"12",rx:"1",stroke:v,strokeWidth:O}),(0,c.jsx)("line",{x1:"1",y1:"5.5",x2:"19",y2:"5.5",stroke:v,strokeWidth:".3",opacity:".25"}),(0,c.jsx)("line",{x1:"1",y1:"9",x2:"19",y2:"9",stroke:v,strokeWidth:".3",opacity:".25"}),(0,c.jsx)("line",{x1:"7",y1:"2",x2:"7",y2:"14",stroke:v,strokeWidth:".3",opacity:".25"}),(0,c.jsx)("line",{x1:"13",y1:"2",x2:"13",y2:"14",stroke:v,strokeWidth:".3",opacity:".25"})]});case"grid":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"1.5",y:"2",width:"7",height:"5.5",rx:"1",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"11.5",y:"2",width:"7",height:"5.5",rx:"1",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"1.5",y:"9.5",width:"7",height:"5.5",rx:"1",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"11.5",y:"9.5",width:"7",height:"5.5",rx:"1",stroke:v,strokeWidth:O})]});case"list":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("circle",{cx:"3.5",cy:"4.5",r:"1",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"6.5",y:"4",width:"10",height:"1",rx:".5",fill:v,opacity:".2"}),(0,c.jsx)("circle",{cx:"3.5",cy:"8",r:"1",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"6.5",y:"7.5",width:"8",height:"1",rx:".5",fill:v,opacity:".2"}),(0,c.jsx)("circle",{cx:"3.5",cy:"11.5",r:"1",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"6.5",y:"11",width:"11",height:"1",rx:".5",fill:v,opacity:".2"})]});case"chart":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"3",y:"9",width:"2.5",height:"4",rx:".5",fill:v,opacity:".2"}),(0,c.jsx)("rect",{x:"7",y:"6",width:"2.5",height:"7",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"11",y:"3",width:"2.5",height:"10",rx:".5",fill:v,opacity:".3"}),(0,c.jsx)("rect",{x:"15",y:"5",width:"2.5",height:"8",rx:".5",fill:v,opacity:".2"})]});case"accordion":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"1.5",y:"2",width:"17",height:"4",rx:"1",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"3",y:"3.5",width:"6",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"1.5",y:"7.5",width:"17",height:"3",rx:"1",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"1.5",y:"12",width:"17",height:"3",rx:"1",stroke:v,strokeWidth:O})]});case"carousel":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"3",y:"2",width:"14",height:"10",rx:"1",stroke:v,strokeWidth:O}),(0,c.jsx)("path",{d:"M1.5 7L3 8.5 1.5 10",stroke:v,strokeWidth:O,opacity:".35"}),(0,c.jsx)("path",{d:"M18.5 7L17 8.5 18.5 10",stroke:v,strokeWidth:O,opacity:".35"}),(0,c.jsx)("circle",{cx:"8.5",cy:"14",r:".6",fill:v,opacity:".35"}),(0,c.jsx)("circle",{cx:"10",cy:"14",r:".6",fill:v,opacity:".15"}),(0,c.jsx)("circle",{cx:"11.5",cy:"14",r:".6",fill:v,opacity:".15"})]});case"button":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"3",y:"5",width:"14",height:"6",rx:"2",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"6.5",y:"7.5",width:"7",height:"1",rx:".5",fill:v,opacity:".25"})]});case"input":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"4",width:"5.5",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"2",y:"6.5",width:"16",height:"5.5",rx:"1",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"3.5",y:"8.5",width:"7",height:"1",rx:".5",fill:v,opacity:".12"})]});case"search":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"4.5",width:"16",height:"7",rx:"3.5",stroke:v,strokeWidth:O}),(0,c.jsx)("circle",{cx:"6",cy:"8",r:"2",stroke:v,strokeWidth:O,opacity:".3"}),(0,c.jsx)("line",{x1:"7.5",y1:"9.5",x2:"9",y2:"11",stroke:v,strokeWidth:O,opacity:".3"}),(0,c.jsx)("rect",{x:"9.5",y:"7.5",width:"6",height:"1",rx:".5",fill:v,opacity:".12"})]});case"form":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"1.5",width:"5.5",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"2",y:"3.5",width:"16",height:"3",rx:".75",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"2",y:"8",width:"7",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"2",y:"10",width:"16",height:"3",rx:".75",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"12",y:"14",width:"6",height:"2",rx:".75",stroke:v,strokeWidth:O})]});case"tabs":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"1",y:"5",width:"18",height:"10",rx:"1",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"1",y:"2",width:"6",height:"3.5",rx:".75",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"2.5",y:"3.25",width:"3",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"7",y:"2",width:"6",height:"3.5",rx:".75",stroke:v,strokeWidth:O})]});case"dropdown":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"2",width:"16",height:"4",rx:"1",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"3.5",y:"3.5",width:"7",height:"1",rx:".5",fill:v,opacity:".2"}),(0,c.jsx)("path",{d:"M15 3.5l1.5 1.5L18 3.5",stroke:v,strokeWidth:O,opacity:".3"}),(0,c.jsx)("rect",{x:"2",y:"7",width:"16",height:"7",rx:"1",stroke:v,strokeWidth:O,strokeDasharray:"2 1",opacity:".3"})]});case"toggle":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"4",y:"5",width:"12",height:"6",rx:"3",stroke:v,strokeWidth:O}),(0,c.jsx)("circle",{cx:"13",cy:"8",r:"2",fill:v,opacity:".3"})]});case"avatar":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("circle",{cx:"10",cy:"8",r:"6",stroke:v,strokeWidth:O}),(0,c.jsx)("circle",{cx:"10",cy:"6.5",r:"2",stroke:v,strokeWidth:O}),(0,c.jsx)("path",{d:"M6.5 13c0-2 1.5-3.5 3.5-3.5s3.5 1.5 3.5 3.5",stroke:v,strokeWidth:O})]});case"badge":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"3",y:"5",width:"14",height:"6",rx:"3",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"6",y:"7.5",width:"8",height:"1",rx:".5",fill:v,opacity:".25"})]});case"breadcrumb":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"1.5",y:"7",width:"3.5",height:"1",rx:".5",fill:v,opacity:".3"}),(0,c.jsx)("path",{d:"M6.5 7l1 1-1 1",stroke:v,strokeWidth:O,opacity:".2"}),(0,c.jsx)("rect",{x:"9",y:"7",width:"3.5",height:"1",rx:".5",fill:v,opacity:".2"}),(0,c.jsx)("path",{d:"M14 7l1 1-1 1",stroke:v,strokeWidth:O,opacity:".2"}),(0,c.jsx)("rect",{x:"16.5",y:"7",width:"2",height:"1",rx:".5",fill:v,opacity:".15"})]});case"pagination":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"5.5",width:"3.5",height:"5",rx:"1",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"6.5",y:"5.5",width:"3.5",height:"5",rx:"1",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"11",y:"5.5",width:"3.5",height:"5",rx:"1",fill:v,opacity:".15",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"15.5",y:"5.5",width:"3.5",height:"5",rx:"1",stroke:v,strokeWidth:O})]});case"progress":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"7",width:"16",height:"2",rx:"1",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"2",y:"7",width:"10",height:"2",rx:"1",fill:v,opacity:".2"})]});case"toast":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"4",width:"16",height:"8",rx:"1.5",stroke:v,strokeWidth:O}),(0,c.jsx)("circle",{cx:"5",cy:"8",r:"1.5",stroke:v,strokeWidth:O,opacity:".3"}),(0,c.jsx)("rect",{x:"8",y:"6.5",width:"7",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"8",y:"9",width:"5",height:"1",rx:".5",fill:v,opacity:".12"})]});case"tooltip":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"3",y:"3",width:"14",height:"7",rx:"1.5",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"5.5",y:"5.5",width:"9",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("path",{d:"M9 10l1 2.5 1-2.5",stroke:v,strokeWidth:O})]});case"pricing":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"1",width:"16",height:"14",rx:"1.5",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"6",y:"3",width:"8",height:"1.5",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"7",y:"5.5",width:"6",height:"2",rx:".5",fill:v,opacity:".15"}),(0,c.jsx)("rect",{x:"5",y:"9",width:"10",height:"1",rx:".5",fill:v,opacity:".1"}),(0,c.jsx)("rect",{x:"5",y:"11",width:"10",height:"1",rx:".5",fill:v,opacity:".1"}),(0,c.jsx)("rect",{x:"6",y:"13",width:"8",height:"1.5",rx:".5",fill:v,opacity:".2"})]});case"testimonial":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"1",width:"16",height:"14",rx:"1.5",stroke:v,strokeWidth:O}),(0,c.jsx)("text",{x:"4",y:"5.5",fontSize:"4",fill:v,opacity:".2",fontFamily:"serif",children:"\u201C"}),(0,c.jsx)("rect",{x:"4",y:"7",width:"12",height:"1",rx:".5",fill:v,opacity:".15"}),(0,c.jsx)("rect",{x:"4",y:"9",width:"9",height:"1",rx:".5",fill:v,opacity:".12"}),(0,c.jsx)("circle",{cx:"5.5",cy:"12.5",r:"1.5",stroke:v,strokeWidth:O,opacity:".25"}),(0,c.jsx)("rect",{x:"8",y:"12",width:"5",height:"1",rx:".5",fill:v,opacity:".15"})]});case"cta":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"1",y:"2",width:"18",height:"12",rx:"1",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"5",y:"4.5",width:"10",height:"1.5",rx:".5",fill:v,opacity:".3"}),(0,c.jsx)("rect",{x:"6",y:"7.5",width:"8",height:"1",rx:".5",fill:v,opacity:".15"}),(0,c.jsx)("rect",{x:"7",y:"10",width:"6",height:"2.5",rx:"1",stroke:v,strokeWidth:O})]});case"alert":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"4",width:"16",height:"8",rx:"1.5",stroke:v,strokeWidth:O}),(0,c.jsx)("circle",{cx:"6",cy:"8",r:"2",stroke:v,strokeWidth:O,opacity:".3"}),(0,c.jsx)("line",{x1:"6",y1:"7",x2:"6",y2:"8.5",stroke:v,strokeWidth:"0.6",opacity:".5"}),(0,c.jsx)("circle",{cx:"6",cy:"9.3",r:".3",fill:v,opacity:".5"}),(0,c.jsx)("rect",{x:"9.5",y:"7",width:"6",height:"1",rx:".5",fill:v,opacity:".2"})]});case"banner":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"1",y:"5",width:"18",height:"6",rx:"1",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"4",y:"7.5",width:"8",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"14",y:"7",width:"3.5",height:"2",rx:".75",stroke:v,strokeWidth:O})]});case"stat":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"3",y:"2",width:"14",height:"12",rx:"1.5",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"6",y:"4.5",width:"8",height:"1",rx:".5",fill:v,opacity:".15"}),(0,c.jsx)("rect",{x:"5",y:"7",width:"10",height:"2.5",rx:".5",fill:v,opacity:".3"}),(0,c.jsx)("rect",{x:"7",y:"11",width:"6",height:"1",rx:".5",fill:v,opacity:".12"})]});case"stepper":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("circle",{cx:"4",cy:"8",r:"2",fill:v,opacity:".2",stroke:v,strokeWidth:O}),(0,c.jsx)("line",{x1:"6",y1:"8",x2:"8",y2:"8",stroke:v,strokeWidth:".4",opacity:".3"}),(0,c.jsx)("circle",{cx:"10",cy:"8",r:"2",stroke:v,strokeWidth:O}),(0,c.jsx)("line",{x1:"12",y1:"8",x2:"14",y2:"8",stroke:v,strokeWidth:".4",opacity:".3"}),(0,c.jsx)("circle",{cx:"16",cy:"8",r:"2",stroke:v,strokeWidth:O})]});case"tag":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"3",y:"5",width:"14",height:"6",rx:"1.5",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"5.5",y:"7.5",width:"6",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("line",{x1:"14",y1:"6.5",x2:"15.5",y2:"9.5",stroke:v,strokeWidth:O,opacity:".2"}),(0,c.jsx)("line",{x1:"15.5",y1:"6.5",x2:"14",y2:"9.5",stroke:v,strokeWidth:O,opacity:".2"})]});case"rating":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("path",{d:"M4 5.5l1 2 2.2.3-1.6 1.5.4 2.2L4 10.3l-2 1.2.4-2.2L.8 7.8 3 7.5z",fill:v,opacity:".25"}),(0,c.jsx)("path",{d:"M10 5.5l1 2 2.2.3-1.6 1.5.4 2.2L10 10.3l-2 1.2.4-2.2L6.8 7.8 9 7.5z",fill:v,opacity:".25"}),(0,c.jsx)("path",{d:"M16 5.5l1 2 2.2.3-1.6 1.5.4 2.2L16 10.3l-2 1.2.4-2.2-1.6-1.5 2.2-.3z",stroke:v,strokeWidth:O,opacity:".25"})]});case"map":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"2",width:"16",height:"12",rx:"1",stroke:v,strokeWidth:O}),(0,c.jsx)("line",{x1:"2",y1:"6",x2:"18",y2:"10",stroke:v,strokeWidth:".3",opacity:".15"}),(0,c.jsx)("line",{x1:"7",y1:"2",x2:"11",y2:"14",stroke:v,strokeWidth:".3",opacity:".15"}),(0,c.jsx)("path",{d:"M10 5c-1.7 0-3 1.3-3 3 0 2.5 3 5 3 5s3-2.5 3-5c0-1.7-1.3-3-3-3z",fill:v,opacity:".15",stroke:v,strokeWidth:O})]});case"timeline":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("line",{x1:"5",y1:"2",x2:"5",y2:"14",stroke:v,strokeWidth:".4",opacity:".25"}),(0,c.jsx)("circle",{cx:"5",cy:"4",r:"1.5",fill:v,opacity:".2",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"8",y:"3",width:"8",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("circle",{cx:"5",cy:"8.5",r:"1.5",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"8",y:"7.5",width:"6",height:"1",rx:".5",fill:v,opacity:".15"}),(0,c.jsx)("circle",{cx:"5",cy:"13",r:"1.5",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"8",y:"12",width:"7",height:"1",rx:".5",fill:v,opacity:".15"})]});case"fileUpload":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"3",y:"2",width:"14",height:"12",rx:"1.5",stroke:v,strokeWidth:O,strokeDasharray:"2 1"}),(0,c.jsx)("path",{d:"M10 10V5.5m0 0L7.5 8m2.5-2.5L12.5 8",stroke:v,strokeWidth:O,opacity:".3"}),(0,c.jsx)("rect",{x:"7",y:"11.5",width:"6",height:"1",rx:".5",fill:v,opacity:".15"})]});case"codeBlock":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"2",width:"16",height:"12",rx:"1",stroke:v,strokeWidth:O}),(0,c.jsx)("circle",{cx:"4",cy:"4",r:".6",fill:v,opacity:".3"}),(0,c.jsx)("circle",{cx:"5.5",cy:"4",r:".6",fill:v,opacity:".3"}),(0,c.jsx)("circle",{cx:"7",cy:"4",r:".6",fill:v,opacity:".3"}),(0,c.jsx)("rect",{x:"4",y:"7",width:"7",height:"1",rx:".5",fill:v,opacity:".2"}),(0,c.jsx)("rect",{x:"6",y:"9",width:"5",height:"1",rx:".5",fill:v,opacity:".15"}),(0,c.jsx)("rect",{x:"4",y:"11",width:"8",height:"1",rx:".5",fill:v,opacity:".12"})]});case"calendar":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"3",width:"16",height:"12",rx:"1",stroke:v,strokeWidth:O}),(0,c.jsx)("line",{x1:"2",y1:"6.5",x2:"18",y2:"6.5",stroke:v,strokeWidth:".4",opacity:".25"}),(0,c.jsx)("rect",{x:"5",y:"4",width:"1",height:"1.5",rx:".3",fill:v,opacity:".2"}),(0,c.jsx)("rect",{x:"14",y:"4",width:"1",height:"1.5",rx:".3",fill:v,opacity:".2"}),(0,c.jsx)("circle",{cx:"7",cy:"9",r:".6",fill:v,opacity:".2"}),(0,c.jsx)("circle",{cx:"10",cy:"9",r:".6",fill:v,opacity:".2"}),(0,c.jsx)("circle",{cx:"13",cy:"9",r:".6",fill:v,opacity:".3"}),(0,c.jsx)("circle",{cx:"7",cy:"12",r:".6",fill:v,opacity:".2"}),(0,c.jsx)("circle",{cx:"10",cy:"12",r:".6",fill:v,opacity:".2"})]});case"notification":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"3",width:"16",height:"10",rx:"1.5",stroke:v,strokeWidth:O}),(0,c.jsx)("circle",{cx:"5.5",cy:"8",r:"2",stroke:v,strokeWidth:O,opacity:".25"}),(0,c.jsx)("rect",{x:"9",y:"6",width:"6",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"9",y:"8.5",width:"4.5",height:"1",rx:".5",fill:v,opacity:".12"}),(0,c.jsx)("circle",{cx:"16.5",cy:"4.5",r:"1.5",fill:v,opacity:".25"})]});case"productCard":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"3",y:"1",width:"14",height:"14",rx:"1.5",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"3",y:"1",width:"14",height:"6",rx:"1",fill:v,opacity:".04"}),(0,c.jsx)("rect",{x:"5",y:"8.5",width:"7",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"5",y:"10.5",width:"4",height:"1.5",rx:".5",fill:v,opacity:".15"}),(0,c.jsx)("rect",{x:"12",y:"12",width:"4",height:"2",rx:".75",stroke:v,strokeWidth:O})]});case"profile":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("circle",{cx:"10",cy:"5",r:"3",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"5",y:"10",width:"10",height:"1.5",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"7",y:"12.5",width:"6",height:"1",rx:".5",fill:v,opacity:".12"})]});case"drawer":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"9",y:"1",width:"10",height:"14",rx:"1",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"10.5",y:"4",width:"5",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"10.5",y:"6.5",width:"7",height:"1",rx:".5",fill:v,opacity:".15"}),(0,c.jsx)("rect",{x:"10.5",y:"9",width:"6",height:"1",rx:".5",fill:v,opacity:".15"}),(0,c.jsx)("rect",{x:"1",y:"1",width:"7",height:"14",rx:"1",stroke:v,strokeWidth:O,opacity:".15"})]});case"popover":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"3",y:"2",width:"14",height:"9",rx:"1.5",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"5",y:"4.5",width:"8",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"5",y:"7",width:"6",height:"1",rx:".5",fill:v,opacity:".15"}),(0,c.jsx)("path",{d:"M9 11l1 2.5 1-2.5",stroke:v,strokeWidth:O})]});case"logo":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"3",width:"10",height:"10",rx:"2",stroke:v,strokeWidth:O}),(0,c.jsx)("path",{d:"M5 9.5l2-4 2 4",stroke:v,strokeWidth:O,opacity:".3"}),(0,c.jsx)("rect",{x:"14",y:"6",width:"4",height:"1",rx:".5",fill:v,opacity:".2"}),(0,c.jsx)("rect",{x:"14",y:"8.5",width:"3",height:"1",rx:".5",fill:v,opacity:".12"})]});case"faq":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("text",{x:"2.5",y:"5.5",fontSize:"4",fill:v,opacity:".3",fontWeight:"bold",children:"?"}),(0,c.jsx)("rect",{x:"7",y:"3",width:"10",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"7",y:"5.5",width:"8",height:"1",rx:".5",fill:v,opacity:".12"}),(0,c.jsx)("text",{x:"2.5",y:"11.5",fontSize:"4",fill:v,opacity:".3",fontWeight:"bold",children:"?"}),(0,c.jsx)("rect",{x:"7",y:"9",width:"9",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"7",y:"11.5",width:"7",height:"1",rx:".5",fill:v,opacity:".12"})]});case"gallery":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"1.5",y:"1.5",width:"5",height:"5",rx:".75",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"7.5",y:"1.5",width:"5",height:"5",rx:".75",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"13.5",y:"1.5",width:"5",height:"5",rx:".75",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"1.5",y:"9.5",width:"5",height:"5",rx:".75",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"7.5",y:"9.5",width:"5",height:"5",rx:".75",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"13.5",y:"9.5",width:"5",height:"5",rx:".75",stroke:v,strokeWidth:O})]});case"checkbox":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"5",y:"4",width:"8",height:"8",rx:"1.5",stroke:v,strokeWidth:O}),(0,c.jsx)("path",{d:"M7.5 8l1.5 1.5 3-3",stroke:v,strokeWidth:O,opacity:".35"})]});case"radio":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("circle",{cx:"10",cy:"8",r:"4",stroke:v,strokeWidth:O}),(0,c.jsx)("circle",{cx:"10",cy:"8",r:"2",fill:v,opacity:".3"})]});case"slider":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"7.5",width:"16",height:"1",rx:".5",fill:v,opacity:".15"}),(0,c.jsx)("rect",{x:"2",y:"7.5",width:"10",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("circle",{cx:"12",cy:"8",r:"2.5",stroke:v,strokeWidth:O})]});case"datePicker":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"1",width:"16",height:"5",rx:"1",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"3.5",y:"3",width:"5",height:"1",rx:".5",fill:v,opacity:".2"}),(0,c.jsx)("rect",{x:"14",y:"2.5",width:"2.5",height:"2",rx:".5",fill:v,opacity:".12"}),(0,c.jsx)("rect",{x:"2",y:"7",width:"16",height:"8",rx:"1",stroke:v,strokeWidth:O,strokeDasharray:"2 1",opacity:".3"}),(0,c.jsx)("circle",{cx:"6",cy:"10",r:".6",fill:v,opacity:".2"}),(0,c.jsx)("circle",{cx:"10",cy:"10",r:".6",fill:v,opacity:".3"}),(0,c.jsx)("circle",{cx:"14",cy:"10",r:".6",fill:v,opacity:".2"}),(0,c.jsx)("circle",{cx:"6",cy:"13",r:".6",fill:v,opacity:".2"}),(0,c.jsx)("circle",{cx:"10",cy:"13",r:".6",fill:v,opacity:".2"})]});case"skeleton":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"2",width:"16",height:"3",rx:"1",fill:v,opacity:".08"}),(0,c.jsx)("rect",{x:"2",y:"7",width:"10",height:"2",rx:".75",fill:v,opacity:".08"}),(0,c.jsx)("rect",{x:"2",y:"11",width:"13",height:"2",rx:".75",fill:v,opacity:".08"})]});case"chip":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"1.5",y:"5",width:"10",height:"6",rx:"3",fill:v,opacity:".08",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"4",y:"7.5",width:"4",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("line",{x1:"9.5",y1:"6.5",x2:"10.5",y2:"9.5",stroke:v,strokeWidth:O,opacity:".2"}),(0,c.jsx)("line",{x1:"10.5",y1:"6.5",x2:"9.5",y2:"9.5",stroke:v,strokeWidth:O,opacity:".2"}),(0,c.jsx)("rect",{x:"13",y:"5",width:"5.5",height:"6",rx:"3",stroke:v,strokeWidth:O,opacity:".25"})]});case"icon":return(0,c.jsx)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:(0,c.jsx)("path",{d:"M10 3l1.5 3 3.5.5-2.5 2.5.5 3.5L10 11l-3 1.5.5-3.5L5 6.5l3.5-.5z",stroke:v,strokeWidth:O,opacity:".3"})});case"spinner":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("circle",{cx:"10",cy:"8",r:"5",stroke:v,strokeWidth:O,opacity:".12"}),(0,c.jsx)("path",{d:"M10 3a5 5 0 0 1 5 5",stroke:v,strokeWidth:O,opacity:".35",strokeLinecap:"round"})]});case"feature":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"2",width:"5",height:"5",rx:"1.5",stroke:v,strokeWidth:O}),(0,c.jsx)("path",{d:"M4.5 3.5v3m-1.5-1.5h3",stroke:v,strokeWidth:O,opacity:".25"}),(0,c.jsx)("rect",{x:"9",y:"2.5",width:"8",height:"1.5",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"9",y:"5.5",width:"6",height:"1",rx:".5",fill:v,opacity:".12"}),(0,c.jsx)("rect",{x:"2",y:"10",width:"5",height:"5",rx:"1.5",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"9",y:"10.5",width:"7",height:"1.5",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"9",y:"13.5",width:"5",height:"1",rx:".5",fill:v,opacity:".12"})]});case"team":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("circle",{cx:"5",cy:"5",r:"2.5",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"2.5",y:"9",width:"5",height:"1",rx:".5",fill:v,opacity:".2"}),(0,c.jsx)("circle",{cx:"15",cy:"5",r:"2.5",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"12.5",y:"9",width:"5",height:"1",rx:".5",fill:v,opacity:".2"}),(0,c.jsx)("circle",{cx:"10",cy:"5",r:"2.5",stroke:v,strokeWidth:O,opacity:".5"}),(0,c.jsx)("rect",{x:"7.5",y:"9",width:"5",height:"1",rx:".5",fill:v,opacity:".15"}),(0,c.jsx)("rect",{x:"4",y:"12",width:"12",height:"1",rx:".5",fill:v,opacity:".1"})]});case"login":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"3",y:"1",width:"14",height:"14",rx:"1.5",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"6",y:"3",width:"8",height:"1.5",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"5",y:"5.5",width:"10",height:"3",rx:".75",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"5",y:"9.5",width:"10",height:"3",rx:".75",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"6.5",y:"13.5",width:"7",height:"2",rx:".75",fill:v,opacity:".2"})]});case"contact":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"1",width:"16",height:"14",rx:"1.5",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"4",y:"3",width:"5",height:"1",rx:".5",fill:v,opacity:".2"}),(0,c.jsx)("rect",{x:"4",y:"5",width:"12",height:"2.5",rx:".75",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"4",y:"8.5",width:"12",height:"4",rx:".75",stroke:v,strokeWidth:O}),(0,c.jsx)("rect",{x:"11",y:"13.5",width:"5",height:"1.5",rx:".5",fill:v,opacity:".2"})]});default:return null}}function bv({activeType:e,onSelect:t,onDragStart:n,scrollRef:o,fadeClass:r,blankCanvas:i}){return(0,c.jsx)("div",{ref:o,className:`${z.placeScroll} ${r||""}`,children:Ag.map(s=>(0,c.jsxs)("div",{className:z.paletteSection,children:[(0,c.jsx)("div",{className:z.paletteSectionTitle,children:s.section}),s.items.map(l=>(0,c.jsxs)("button",{type:"button","aria-pressed":e===l.type,className:`${z.paletteItem} ${e===l.type?z.active:""} ${i?z.wireframe:""}`,onClick:()=>t(l.type),onMouseDown:a=>{a.button===0&&n(l.type,a)},children:[(0,c.jsx)("span",{className:z.paletteItemIcon,"aria-hidden":"true",children:(0,c.jsx)(wv,{type:l.type})}),(0,c.jsx)("span",{className:z.paletteItemLabel,children:l.label})]},l.type))]},s.section))})}function kv({value:e,suffix:t}){let[n,o]=(0,Xt.useState)(null),[r,i]=(0,Xt.useState)(t),[s,l]=(0,Xt.useState)("up"),a=(0,Xt.useRef)(e),u=(0,Xt.useRef)(t),p=(0,Xt.useRef)(),_=n!==null&&r!==t;return(0,Xt.useEffect)(()=>{if(e!==a.current){if(e===0){a.current=e,u.current=t,o(null);return}l(e>a.current?"up":"down"),o(a.current),i(u.current),a.current=e,u.current=t,clearTimeout(p.current),p.current=ot(()=>o(null),250)}else u.current=t},[e,t]),n===null?(0,c.jsxs)(c.Fragment,{children:[e,t?` ${t}`:""]}):_?(0,c.jsxs)("span",{className:z.rollingWrap,children:[(0,c.jsxs)("span",{style:{visibility:"hidden"},children:[e," ",t]}),(0,c.jsxs)("span",{className:`${z.rollingNum} ${s==="up"?z.exitUp:z.exitDown}`,children:[n," ",r]},`o${n}-${e}`),(0,c.jsxs)("span",{className:`${z.rollingNum} ${s==="up"?z.enterUp:z.enterDown}`,children:[e," ",t]},`n${e}`)]}):(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)("span",{className:z.rollingWrap,children:[(0,c.jsx)("span",{style:{visibility:"hidden"},children:e}),(0,c.jsx)("span",{className:`${z.rollingNum} ${s==="up"?z.exitUp:z.exitDown}`,children:n},`o${n}-${e}`),(0,c.jsx)("span",{className:`${z.rollingNum} ${s==="up"?z.enterUp:z.enterDown}`,children:e},`n${e}`)]}),t?` ${t}`:""]})}function Cv({activeType:e,onSelect:t,isDarkMode:n,sectionCount:o,onDetectSections:r,visible:i,onExited:s,placementCount:l,onClearPlacements:a,onDragStart:u,blankCanvas:p,onBlankCanvasChange:_,wireframePurpose:m,onWireframePurposeChange:C,Tooltip:b}){let{ref:I,mounted:M}=Og(i,{onExited:s}),[y,w]=(0,Xt.useState)(!1),[h,g]=(0,Xt.useState)(!0),A=(0,Xt.useRef)(0),$=(0,Xt.useRef)(""),E=(0,Xt.useRef)(null),[F,T]=(0,Xt.useState)(""),Q=l>0||o>0,q=l+o;if(q>0&&(A.current=q,$.current=p?q===1?"Component":"Components":q===1?"Change":"Changes"),(0,Xt.useEffect)(()=>{if(Q)y?g(!1):(g(!0),w(!0),Tc(()=>{Tc(()=>{g(!1)})}));else{g(!0);let ce=ot(()=>w(!1),300);return()=>clearTimeout(ce)}},[Q]),(0,Xt.useEffect)(()=>{if(!i)return;let ce=E.current;if(!ce)return;let ee=()=>T(vv(ce));ce.addEventListener("scroll",ee,{passive:!0});let de=new ResizeObserver(ee);return de.observe(ce),()=>{ce.removeEventListener("scroll",ee),de.disconnect()}},[i]),!M)return null;let Z=[];return l>0&&Z.push("placed"),o>0&&Z.push("captured"),(0,c.jsxs)("div",{className:`${z.palette} ${n?"":z.light}`,ref:ce=>{I.current=ce,ce?.toggleAttribute("inert",!i)},"aria-hidden":!i,"data-feedback-toolbar":!0,"data-agentation-palette":!0,onClick:ce=>ce.stopPropagation(),onMouseDown:ce=>ce.stopPropagation(),children:[(0,c.jsxs)("div",{className:z.paletteHeader,children:[(0,c.jsx)("div",{className:z.paletteHeaderTitle,children:"Layout Mode"}),(0,c.jsxs)("div",{className:z.paletteHeaderDesc,children:["Rearrange and resize existing elements, add new components, and explore layout ideas. Agent results may vary."," ",(0,c.jsx)("a",{href:"https://agentation.com/features#layout-mode",target:"_blank",rel:"noopener noreferrer",children:"Learn more."})]})]}),(0,c.jsxs)("button",{type:"button","aria-pressed":p,className:`${z.canvasToggle} ${p?z.active:""}`,onClick:()=>_(!p),children:[(0,c.jsx)("span",{className:z.canvasToggleIcon,"aria-hidden":"true",children:(0,c.jsxs)("svg",{viewBox:"0 0 14 14",width:"14",height:"14",fill:"none",children:[(0,c.jsx)("rect",{x:"1",y:"1",width:"12",height:"12",rx:"2",stroke:"currentColor",strokeWidth:"1"}),(0,c.jsx)("circle",{cx:"4.5",cy:"4.5",r:"0.8",fill:"currentColor",opacity:".6"}),(0,c.jsx)("circle",{cx:"7",cy:"4.5",r:"0.8",fill:"currentColor",opacity:".6"}),(0,c.jsx)("circle",{cx:"9.5",cy:"4.5",r:"0.8",fill:"currentColor",opacity:".6"}),(0,c.jsx)("circle",{cx:"4.5",cy:"7",r:"0.8",fill:"currentColor",opacity:".6"}),(0,c.jsx)("circle",{cx:"7",cy:"7",r:"0.8",fill:"currentColor",opacity:".6"}),(0,c.jsx)("circle",{cx:"9.5",cy:"7",r:"0.8",fill:"currentColor",opacity:".6"}),(0,c.jsx)("circle",{cx:"4.5",cy:"9.5",r:"0.8",fill:"currentColor",opacity:".6"}),(0,c.jsx)("circle",{cx:"7",cy:"9.5",r:"0.8",fill:"currentColor",opacity:".6"}),(0,c.jsx)("circle",{cx:"9.5",cy:"9.5",r:"0.8",fill:"currentColor",opacity:".6"})]})}),(0,c.jsx)("span",{className:z.canvasToggleLabel,children:"Wireframe New Page"})]}),(0,c.jsx)("div",{className:`${z.wireframePurposeWrap} ${p?"":z.collapsed}`,"aria-hidden":!p,ref:ce=>{ce?.toggleAttribute("inert",!p)},children:(0,c.jsx)("div",{className:z.wireframePurposeInner,children:(0,c.jsx)("textarea",{className:z.wireframePurposeInput,placeholder:"Describe this page to provide additional context for your agent.",value:m,onChange:ce=>C(ce.target.value),rows:2})})}),(0,c.jsx)(bv,{activeType:e,onSelect:t,onDragStart:u,scrollRef:E,fadeClass:F,blankCanvas:p}),y&&(0,c.jsx)("div",{className:`${z.paletteFooterWrap} ${h?z.footerHidden:""}`,children:(0,c.jsx)("div",{className:z.paletteFooterInner,children:(0,c.jsx)("div",{className:z.paletteFooterInnerContent,children:(0,c.jsxs)("div",{className:z.paletteFooter,children:[(0,c.jsx)("span",{className:z.paletteFooterCount,children:(0,c.jsx)(kv,{value:A.current,suffix:$.current})}),(0,c.jsx)("button",{className:z.paletteFooterClear,onClick:a,children:"Clear"})]})})})})]})}var Sv=new Set(["nav","header","main","section","article","footer","aside"]),q_={banner:"Header",navigation:"Navigation",main:"Main Content",contentinfo:"Footer",complementary:"Sidebar",region:"Section"},K0={nav:"Navigation",header:"Header",main:"Main Content",section:"Section",article:"Article",footer:"Footer",aside:"Sidebar"},Ev=new Set(["script","style","noscript","link","meta"]),Mv=40;function zg(e){let t=e;for(;t&&t!==document.body&&t!==document.documentElement;){let n=window.getComputedStyle(t).position;if(n==="fixed"||n==="sticky")return!0;t=t.parentElement}return!1}function ai(e){let t=e.tagName.toLowerCase();if(["nav","header","footer","main"].includes(t)&&document.querySelectorAll(t).length===1)return t;if(e.id)return`#${CSS.escape(e.id)}`;if(e.className&&typeof e.className=="string"){let r=e.className.split(/\s+/).filter(i=>i.length>0).find(i=>i.length>2&&!/^[a-zA-Z0-9]{6,}$/.test(i)&&!/^[a-z]{1,2}$/.test(i));if(r){let i=`${t}.${CSS.escape(r)}`;if(document.querySelectorAll(i).length===1)return i}}let n=e.parentElement;if(n){let r=Array.from(n.children).indexOf(e)+1;return`${n===document.body?"body":ai(n)} > ${t}:nth-child(${r})`}return t}function Pc(e){let t=e.tagName.toLowerCase(),n=e.getAttribute("aria-label");if(n)return n;let o=e.getAttribute("role");if(o&&q_[o])return q_[o];if(K0[t])return K0[t];let r=e.querySelector("h1, h2, h3, h4, h5, h6");if(r){let s=r.textContent?.trim();if(s&&s.length<=50)return s;if(s)return s.slice(0,47)+"..."}let{name:i}=Ji(e);return i.charAt(0).toUpperCase()+i.slice(1)}function Fg(e){let t=e.className;return typeof t!="string"||!t?null:t.split(/\s+/).map(o=>o.replace(/[_][a-zA-Z0-9]{5,}.*$/,"")).find(o=>o.length>2&&!/^[a-z]{1,2}$/.test(o))||null}function Wg(e){let t=e.textContent?.trim();if(!t)return null;let n=t.replace(/\s+/g," ");return n.length<=30?n:n.slice(0,30)+"\u2026"}function Lv(){let e=document.querySelector("main")||document.body,t=Array.from(e.children),n=t;e!==document.body&&t.length<3&&(n=Array.from(document.body.children));let o=[];return n.forEach((r,i)=>{if(!(r instanceof HTMLElement))return;let s=r.tagName.toLowerCase();if(Ev.has(s)||r.hasAttribute("data-feedback-toolbar")||r.closest("[data-feedback-toolbar]"))return;let l=window.getComputedStyle(r);if(l.display==="none"||l.visibility==="hidden")return;let a=r.getBoundingClientRect();if(a.height<Mv)return;let u=Sv.has(s),p=r.getAttribute("role")&&q_[r.getAttribute("role")],_=s==="div"&&a.height>=60;if(!u&&!p&&!_)return;let m=window.scrollY,C=zg(r),b={x:a.x,y:C?a.y:a.y+m,width:a.width,height:a.height};o.push({id:`rs-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,label:Pc(r),tagName:s,selector:ai(r),role:r.getAttribute("role"),className:Fg(r),textSnippet:Wg(r),originalRect:b,currentRect:{...b},originalIndex:i,isFixed:C})}),o}function Nv(e){let t=window.scrollY,n=e.getBoundingClientRect(),o=zg(e),r={x:n.x,y:o?n.y:n.y+t,width:n.width,height:n.height},i=e.parentElement,s=0;return i&&(s=Array.from(i.children).indexOf(e)),{id:`rs-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,label:Pc(e),tagName:e.tagName.toLowerCase(),selector:ai(e),role:e.getAttribute("role"),className:Fg(e),textSnippet:Wg(e),originalRect:r,currentRect:{...r},originalIndex:s,isFixed:o}}var J0={bg:"rgba(59, 130, 246, 0.08)",border:"rgba(59, 130, 246, 0.5)",pill:"#3b82f6"},Z0=["nw","n","ne","e","se","s","sw","w"],kc=24,eg=16,Cc=5;function tg(e,t,n,o){let r=1/0,i=1/0,s=e.x,l=e.x+e.width,a=e.x+e.width/2,u=e.y,p=e.y+e.height,_=e.y+e.height/2,m=[];for(let E of t)n.has(E.id)||m.push(E.currentRect);o&&m.push(...o);for(let E of m){let F=E.x,T=E.x+E.width,Q=E.x+E.width/2,q=E.y,Z=E.y+E.height,ce=E.y+E.height/2;for(let ee of[s,l,a])for(let de of[F,T,Q]){let he=de-ee;Math.abs(he)<Cc&&Math.abs(he)<Math.abs(r)&&(r=he)}for(let ee of[u,p,_])for(let de of[q,Z,ce]){let he=de-ee;Math.abs(he)<Cc&&Math.abs(he)<Math.abs(i)&&(i=he)}}let C=Math.abs(r)<Cc?r:0,b=Math.abs(i)<Cc?i:0,I=[],M=new Set,y=s+C,w=l+C,h=a+C,g=u+b,A=p+b,$=_+b;for(let E of m){let F=E.x,T=E.x+E.width,Q=E.x+E.width/2,q=E.y,Z=E.y+E.height,ce=E.y+E.height/2;for(let ee of[F,Q,T])for(let de of[y,h,w])if(Math.abs(de-ee)<.5){let he=`x:${Math.round(ee)}`;M.has(he)||(M.add(he),I.push({axis:"x",pos:ee}))}for(let ee of[q,ce,Z])for(let de of[g,$,A])if(Math.abs(de-ee)<.5){let he=`y:${Math.round(ee)}`;M.has(he)||(M.add(he),I.push({axis:"y",pos:ee}))}}return{dx:C,dy:b,guides:I}}var Iv=new Set(["script","style","noscript","link","meta","br","hr"]);function ng(e){let t=e;for(;t&&t!==document.body&&t!==document.documentElement;){if(t.closest("[data-feedback-toolbar]"))return null;if(Iv.has(t.tagName.toLowerCase())){t=t.parentElement;continue}let n=t.getBoundingClientRect();if(n.width>=eg&&n.height>=eg)return t;t=t.parentElement}return null}function Rv({rearrangeState:e,onChange:t,isDarkMode:n,exiting:o,className:r,blankCanvas:i,extraSnapRects:s,onSelectionChange:l,deselectSignal:a,onDragMove:u,onDragEnd:p,clearing:_}){let{sections:m}=e,C=(0,Ce.useRef)(e);C.current=e;let[b,I]=(0,Ce.useState)(new Set);(0,Ce.useEffect)(()=>{_&&I(new Set)},[_]);let M=(0,Ce.useRef)(a);(0,Ce.useEffect)(()=>{a!==M.current&&(M.current=a,I(new Set))},[a]);let[y,w]=(0,Ce.useState)(null),[h,g]=(0,Ce.useState)(!1),A=(0,Ce.useRef)(!1),$=(0,Ce.useCallback)(N=>{let P=m.find(W=>W.id===N);P&&(A.current=!!P.note,w(N),g(!1))},[m]),E=(0,Ce.useCallback)(()=>{y&&(g(!0),ot(()=>{w(null),g(!1)},150))},[y]),F=(0,Ce.useCallback)(N=>{y&&(t({...e,sections:m.map(P=>P.id===y?{...P,note:N.trim()||void 0}:P)}),E())},[y,m,e,t,E]);(0,Ce.useEffect)(()=>{o&&y&&E()},[o]);let[T,Q]=(0,Ce.useState)(new Set),q=(0,Ce.useRef)(new Map),[Z,ce]=(0,Ce.useState)(null),[ee,de]=(0,Ce.useState)(null),[he,bt]=(0,Ce.useState)([]),[Ae,Ke]=(0,Ce.useState)(0),Oe=(0,Ce.useRef)(null),ft=(0,Ce.useRef)(new Set),Gt=(0,Ce.useRef)(new Map),[xn,Re]=(0,Ce.useState)(new Map),[Jn,Io]=(0,Ce.useState)(new Map),Ko=(0,Ce.useRef)(new Set),Jo=(0,Ce.useRef)(new Map),Ro=(0,Ce.useRef)(l);Ro.current=l;let $o=(0,Ce.useRef)(u);$o.current=u;let To=(0,Ce.useRef)(p);To.current=p,(0,Ce.useEffect)(()=>{i&&I(new Set)},[i]);let[Bt,Zn]=(0,Ce.useState)(()=>!e.sections.some(N=>{let P=N.originalRect,W=N.currentRect;return Math.abs(P.x-W.x)>1||Math.abs(P.y-W.y)>1||Math.abs(P.width-W.width)>1||Math.abs(P.height-W.height)>1}));(0,Ce.useEffect)(()=>{if(!Bt){let N=ot(()=>Zn(!0),380);return()=>clearTimeout(N)}},[]);let ho=(0,Ce.useRef)(new Set);(0,Ce.useEffect)(()=>{ho.current=new Set(m.map(N=>N.selector))},[m]),(0,Ce.useEffect)(()=>{let N=()=>Ke(window.scrollY);return N(),window.addEventListener("scroll",N,{passive:!0}),window.addEventListener("resize",N,{passive:!0}),()=>{window.removeEventListener("scroll",N),window.removeEventListener("resize",N)}},[]),(0,Ce.useEffect)(()=>{let N=P=>{if(Oe.current){ce(null);return}let W=document.elementFromPoint(P.clientX,P.clientY);if(!W){ce(null);return}if(W.closest("[data-feedback-toolbar]")){ce(null);return}if(W.closest("[data-design-placement]")){ce(null);return}if(W.closest("[data-annotation-popup]")){ce(null);return}let U=ng(W);if(!U){ce(null);return}for(let ne of ho.current)try{let X=document.querySelector(ne);if(X&&(X===U||U.contains(X))){ce(null);return}}catch{}let te=U.getBoundingClientRect();ce({x:te.x,y:te.y,w:te.width,h:te.height})};return document.addEventListener("mousemove",N,{passive:!0}),()=>document.removeEventListener("mousemove",N)},[m]),(0,Ce.useEffect)(()=>{let N=document.body.style.userSelect;return document.body.style.webkitUserSelect="none",document.body.style.userSelect="none",()=>{document.body.style.webkitUserSelect=N,document.body.style.userSelect=N}},[]),(0,Ce.useEffect)(()=>{let N=P=>{if(Oe.current||P.button!==0)return;let W=P.composedPath()[0]??P.target;if(!W||W.closest("[data-feedback-toolbar]")||W.closest("[data-design-placement]")||W.closest("[data-annotation-popup]"))return;let U=ng(W),te=!1;if(U)for(let X of ho.current)try{let ue=document.querySelector(X);if(ue&&(ue===U||U.contains(ue))){te=!0;break}}catch{}let ne=!!(P.shiftKey||P.metaKey||P.ctrlKey);if(U&&!te){P.preventDefault(),P.stopPropagation();let X=Nv(U),ue=[...m,X],be=[...e.originalOrder,X.id];t({...e,sections:ue,originalOrder:be});let Te=new Set([X.id]);I(Te),Ro.current?.(Te,ne),ce(null);let it=P.clientX,at=P.clientY,Ze={x:X.currentRect.x,y:X.currentRect.y},We=X.originalRect,Ie=!1,yt=0,mt=0;Oe.current="move";let ct=et=>{let pt=et.clientX-it,dt=et.clientY-at;if(!Ie&&(Math.abs(pt)>2||Math.abs(dt)>2)&&(Ie=!0),!Ie)return;let le={x:Ze.x+pt,y:Ze.y+dt,width:X.currentRect.width,height:X.currentRect.height},Nn=tg(le,ue,new Set([X.id]),s);bt(Nn.guides);let vn=pt+Nn.dx,nn=dt+Nn.dy;yt=vn,mt=nn;let mo=Y().querySelector(`[data-rearrange-section="${X.id}"]`);mo&&(mo.style.transform=`translate(${vn}px, ${nn}px)`),Re(new Map([[X.id,{x:Ze.x+vn,y:Ze.y+nn,width:X.currentRect.width,height:X.currentRect.height}]])),$o.current?.(vn,nn)},Pe=()=>{window.removeEventListener("mousemove",ct),window.removeEventListener("mouseup",Pe),Oe.current=null,bt([]),Re(new Map);let et=Y().querySelector(`[data-rearrange-section="${X.id}"]`);et&&(et.style.transform=""),Ie&&t({...e,sections:ue.map(pt=>pt.id===X.id?{...pt,currentRect:{...pt.currentRect,x:Math.max(0,Ze.x+yt),y:Math.max(0,Ze.y+mt)}}:pt),originalOrder:be}),To.current?.(yt,mt,Ie)};window.addEventListener("mousemove",ct),window.addEventListener("mouseup",Pe)}else if(te&&U){P.preventDefault();for(let X of m)try{let ue=document.querySelector(X.selector);if(ue&&ue===U){let be=new Set([X.id]);I(be),Ro.current?.(be,ne);return}}catch{}ne||(I(new Set),Ro.current?.(new Set,!1))}else ne||(I(new Set),Ro.current?.(new Set,!1))};return document.addEventListener("mousedown",N,!0),()=>document.removeEventListener("mousedown",N,!0)},[m,e,t]),(0,Ce.useEffect)(()=>{let N=P=>{let W=P.composedPath()[0]||P.target;if(!(W.tagName==="INPUT"||W.tagName==="TEXTAREA"||W.isContentEditable)){if((P.key==="Backspace"||P.key==="Delete")&&b.size>0){P.preventDefault();let U=new Set(b);Q(te=>{let ne=new Set(te);for(let X of U)ne.add(X);return ne}),I(new Set),ot(()=>{let te=C.current;t({...te,sections:te.sections.filter(ne=>!U.has(ne.id)),originalOrder:te.originalOrder.filter(ne=>!U.has(ne))}),Q(ne=>{let X=new Set(ne);for(let ue of U)X.delete(ue);return X})},180);return}if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(P.key)&&b.size>0){P.preventDefault();let U=P.shiftKey?20:1,te=P.key==="ArrowLeft"?-U:P.key==="ArrowRight"?U:0,ne=P.key==="ArrowUp"?-U:P.key==="ArrowDown"?U:0;t({...e,sections:m.map(X=>b.has(X.id)?{...X,currentRect:{...X.currentRect,x:Math.max(0,X.currentRect.x+te),y:Math.max(0,X.currentRect.y+ne)}}:X)});return}P.key==="Escape"&&b.size>0&&I(new Set)}};return document.addEventListener("keydown",N),()=>document.removeEventListener("keydown",N)},[b,m,e,t]);let Nr=(0,Ce.useCallback)((N,P)=>{if(N.button!==0)return;let W=N.target;if(W.closest(`.${z.handle}`)||W.closest(`.${z.deleteButton}`))return;N.preventDefault(),N.stopPropagation();let U;N.shiftKey||N.metaKey||N.ctrlKey?(U=new Set(b),U.has(P)?U.delete(P):U.add(P)):b.has(P)?U=new Set(b):U=new Set([P]),I(U),(U.size!==b.size||[...U].some(Ie=>!b.has(Ie)))&&Ro.current?.(U,!!(N.shiftKey||N.metaKey||N.ctrlKey));let ne=N.clientX,X=N.clientY,ue=new Map;for(let Ie of m)U.has(Ie.id)&&ue.set(Ie.id,{x:Ie.currentRect.x,y:Ie.currentRect.y});Oe.current="move";let be=!1,Te=0,it=0,at=new Map;for(let Ie of m)if(U.has(Ie.id)){let yt=Y().querySelector(`[data-rearrange-section="${Ie.id}"]`);at.set(Ie.id,{outlineEl:yt,curW:Ie.currentRect.width,curH:Ie.currentRect.height})}let Ze=Ie=>{let yt=Ie.clientX-ne,mt=Ie.clientY-X;if(yt===0&&mt===0)return;be=!0;let ct=1/0,Pe=1/0,et=-1/0,pt=-1/0;for(let[nn,{curW:mo,curH:Do}]of at){let eo=ue.get(nn);if(!eo)continue;let On=eo.x+yt,is=eo.y+mt;ct=Math.min(ct,On),Pe=Math.min(Pe,is),et=Math.max(et,On+mo),pt=Math.max(pt,is+Do)}let dt=tg({x:ct,y:Pe,width:et-ct,height:pt-Pe},m,U,s),le=yt+dt.dx,Nn=mt+dt.dy;Te=le,it=Nn,bt(dt.guides);for(let[,{outlineEl:nn}]of at)nn&&(nn.style.transform=`translate(${le}px, ${Nn}px)`);let vn=new Map;for(let[nn,{curW:mo,curH:Do}]of at){let eo=ue.get(nn);if(eo){let On={x:Math.max(0,eo.x+le),y:Math.max(0,eo.y+Nn),width:mo,height:Do};vn.set(nn,On)}}Re(vn),$o.current?.(le,Nn)},We=Ie=>{window.removeEventListener("mousemove",Ze),window.removeEventListener("mouseup",We),Oe.current=null,bt([]),Re(new Map);for(let[,{outlineEl:yt}]of at)yt&&(yt.style.transform="");if(be){let yt=Ie.clientX-ne,mt=Ie.clientY-X;if(Math.abs(yt)<5&&Math.abs(mt)<5)t({...e,sections:m.map(ct=>{let Pe=ue.get(ct.id);return Pe?{...ct,currentRect:{...ct.currentRect,x:Pe.x,y:Pe.y}}:ct})});else{t({...e,sections:m.map(ct=>{let Pe=ue.get(ct.id);return Pe?{...ct,currentRect:{...ct.currentRect,x:Math.max(0,Pe.x+Te),y:Math.max(0,Pe.y+it)}}:ct})}),To.current?.(Te,it,!0);return}}To.current?.(0,0,!1)};window.addEventListener("mousemove",Ze),window.addEventListener("mouseup",We)},[b,m,e,t]),An=(0,Ce.useCallback)((N,P,W)=>{N.preventDefault(),N.stopPropagation();let U=m.find(We=>We.id===P);if(!U)return;I(new Set([P])),Oe.current="resize";let te=N.clientX,ne=N.clientY,X={...U.currentRect},ue=U.originalRect,be=X.width/X.height,Te={...X},it=Y().querySelector(`[data-rearrange-section="${P}"]`),at=We=>{let Ie=We.clientX-te,yt=We.clientY-ne,mt=X.x,ct=X.y,Pe=X.width,et=X.height;if(W.includes("e")&&(Pe=Math.max(kc,X.width+Ie)),W.includes("w")&&(Pe=Math.max(kc,X.width-Ie),mt=X.x+X.width-Pe),W.includes("s")&&(et=Math.max(kc,X.height+yt)),W.includes("n")&&(et=Math.max(kc,X.height-yt),ct=X.y+X.height-et),We.shiftKey)if(W.length===2){let dt=Math.abs(Pe-X.width),le=Math.abs(et-X.height);dt>le?et=Pe/be:Pe=et*be,W.includes("w")&&(mt=X.x+X.width-Pe),W.includes("n")&&(ct=X.y+X.height-et)}else W==="e"||W==="w"?et=Pe/be:Pe=et*be,W==="w"&&(mt=X.x+X.width-Pe),W==="n"&&(ct=X.y+X.height-et);Te={x:mt,y:ct,width:Pe,height:et},it&&(it.style.left=`${mt}px`,it.style.top=`${ct-Ae}px`,it.style.width=`${Pe}px`,it.style.height=`${et}px`),de({x:We.clientX+12,y:We.clientY+12,text:`${Math.round(Pe)} \xD7 ${Math.round(et)}`}),Re(new Map([[P,Te]]))},Ze=()=>{window.removeEventListener("mousemove",at),window.removeEventListener("mouseup",Ze),de(null),Oe.current=null,Re(new Map),t({...e,sections:m.map(We=>We.id===P?{...We,currentRect:Te}:We)})};window.addEventListener("mousemove",at),window.addEventListener("mouseup",Ze)},[m,e,t,Ae]),Po=(0,Ce.useCallback)(N=>{Q(P=>{let W=new Set(P);return W.add(N),W}),I(P=>{let W=new Set(P);return W.delete(N),W}),ot(()=>{let P=C.current;t({...P,sections:P.sections.filter(W=>W.id!==N),originalOrder:P.originalOrder.filter(W=>W!==N)}),Q(W=>{let U=new Set(W);return U.delete(N),U})},180)},[t]),J=N=>{let P=N.originalRect,W=N.currentRect;return Math.abs(P.x-W.x)>1||Math.abs(P.y-W.y)>1||Math.abs(P.width-W.width)>1||Math.abs(P.height-W.height)>1},pe=N=>{let P=N.originalRect,W=N.currentRect;return Math.abs(P.x-W.x)>1||Math.abs(P.y-W.y)>1},Ne=N=>{let P=N.originalRect,W=N.currentRect;return Math.abs(P.width-W.width)>1||Math.abs(P.height-W.height)>1};for(let N of m)Gt.current.has(N.id)||(pe(N)?Gt.current.set(N.id,"move"):Ne(N)&&Gt.current.set(N.id,"resize"));for(let N of Gt.current.keys())m.some(P=>P.id===N)||Gt.current.delete(N);let Se=m.filter(N=>{try{if(T.has(N.id)||b.has(N.id))return!0;let P=document.querySelector(N.selector);if(!P)return!1;let W=P.getBoundingClientRect(),U=N.originalRect;return Math.abs(W.width-U.width)+Math.abs(W.height-U.height)<200}catch{return!1}}),we=Se.filter(N=>J(N)),Je=Se.filter(N=>!J(N)),Fe=new Set(we.map(N=>N.id));for(let N of ft.current)Fe.has(N)||ft.current.delete(N);let Qe=[...Fe].sort().join(",");for(let N of we)Jo.current.set(N.id,{currentRect:N.currentRect,originalRect:N.originalRect,isFixed:N.isFixed});(0,Ce.useEffect)(()=>{let N=Ko.current;Ko.current=Fe;let P=new Map;for(let W of N)if(!Fe.has(W)){if(!m.some(te=>te.id===W))continue;let U=Jo.current.get(W);U&&(P.set(W,{orig:U.originalRect,target:U.currentRect,isFixed:U.isFixed}),Jo.current.delete(W))}if(P.size>0){Io(U=>{let te=new Map(U);for(let[ne,X]of P)te.set(ne,X);return te});let W=ot(()=>{Io(U=>{let te=new Map(U);for(let ne of P.keys())te.delete(ne);return te})},250);return()=>clearTimeout(W)}},[Qe,m]);let Ue=(0,Ce.useRef)(null),Y=()=>Ue.current?.getRootNode()??document;return(0,Ye.jsxs)(Ye.Fragment,{children:[(0,Ye.jsxs)("div",{ref:Ue,className:`${z.rearrangeOverlay} ${n?"":z.light} ${o?z.overlayExiting:""}${r?` ${r}`:""}`,"data-feedback-toolbar":!0,children:[Z&&(0,Ye.jsx)("div",{className:z.hoverHighlight,style:{left:Z.x,top:Z.y,width:Z.w,height:Z.h}}),Je.map(N=>{let P=N.currentRect,W=N.isFixed?P.y:P.y-Ae,U=J0,te=b.has(N.id);return(0,Ye.jsxs)("div",{"data-rearrange-section":N.id,className:`${z.sectionOutline} ${te?z.selected:""} ${_||o||T.has(N.id)?z.exiting:""}`,style:{left:P.x,top:W,width:P.width,height:P.height,borderColor:U.border,backgroundColor:U.bg,...Bt?{}:{opacity:0,animation:"none",transition:"none"}},onMouseDown:ne=>Nr(ne,N.id),onDoubleClick:()=>$(N.id),children:[(0,Ye.jsx)("span",{className:z.sectionLabel,style:{backgroundColor:U.pill},children:N.label}),(0,Ye.jsx)("span",{className:`${z.sectionAnnotation} ${N.note?z.annotationVisible:""}`,children:(N.note&&q.current.set(N.id,N.note),N.note||q.current.get(N.id)||"")}),(0,Ye.jsxs)("span",{className:z.sectionDimensions,children:[Math.round(P.width)," \xD7 ",Math.round(P.height)]}),(0,Ye.jsx)("div",{className:z.deleteButton,onMouseDown:ne=>ne.stopPropagation(),onClick:()=>Po(N.id),children:"\u2715"}),Z0.map(ne=>(0,Ye.jsx)("div",{className:`${z.handle} ${z[`handle${ne.charAt(0).toUpperCase()}${ne.slice(1)}`]}`,onMouseDown:X=>An(X,N.id,ne)},ne))]},N.id)}),we.map(N=>{let P=N.currentRect,W=N.isFixed?P.y:P.y-Ae,U=b.has(N.id),te=pe(N),ne=Ne(N);if(i&&!U)return null;let ue=!ft.current.has(N.id);return ue&&ft.current.add(N.id),(0,Ye.jsxs)("div",{"data-rearrange-section":N.id,className:`${z.ghostOutline} ${U?z.selected:""} ${_||o||T.has(N.id)?z.exiting:""}`,style:{left:P.x,top:W,width:P.width,height:P.height,...Bt?{}:{opacity:0,animation:"none",transition:"none"},...ue?{}:{animation:"none"}},onMouseDown:be=>Nr(be,N.id),onDoubleClick:()=>$(N.id),children:[(0,Ye.jsx)("span",{className:z.sectionLabel,style:{backgroundColor:J0.pill},children:N.label}),(0,Ye.jsx)("span",{className:`${z.sectionAnnotation} ${N.note?z.annotationVisible:""}`,children:(N.note&&q.current.set(N.id,N.note),N.note||q.current.get(N.id)||"")}),(0,Ye.jsxs)("span",{className:z.sectionDimensions,children:[Math.round(P.width)," \xD7 ",Math.round(P.height)]}),(0,Ye.jsx)("div",{className:z.deleteButton,onMouseDown:be=>be.stopPropagation(),onClick:()=>Po(N.id),children:"\u2715"}),Z0.map(be=>(0,Ye.jsx)("div",{className:`${z.handle} ${z[`handle${be.charAt(0).toUpperCase()}${be.slice(1)}`]}`,onMouseDown:Te=>An(Te,N.id,be)},be)),(0,Ye.jsx)("span",{className:z.ghostBadge,children:(()=>{let be=Gt.current.get(N.id);if(te&&ne){let[Te,it]=be==="resize"?["Resize","Move"]:["Move","Resize"];return(0,Ye.jsxs)(Ye.Fragment,{children:["Suggested ",Te," ",(0,Ye.jsxs)("span",{className:z.ghostBadgeExtra,children:["& ",it]})]})}return`Suggested ${ne?"Resize":"Move"}`})()})]},N.id)})]}),!i&&(()=>{let N=[];for(let P of we){let W=xn.get(P.id);N.push({id:P.id,orig:P.originalRect,target:W||P.currentRect,isFixed:P.isFixed,isSelected:b.has(P.id),isExiting:T.has(P.id)})}for(let[P,W]of xn)if(!N.some(U=>U.id===P)){let U=m.find(te=>te.id===P);U&&N.push({id:P,orig:U.originalRect,target:W,isFixed:U.isFixed,isSelected:b.has(P)})}for(let[P,W]of Jn)N.some(U=>U.id===P)||N.push({id:P,orig:W.orig,target:W.target,isFixed:W.isFixed,isSelected:!1,isExiting:!0});return N.length===0?null:(0,Ye.jsxs)("svg",{className:`${z.connectorSvg} ${_||o?z.connectorExiting:""}`,children:[N.map(({id:P,orig:W,target:U,isFixed:te,isSelected:ne,isExiting:X})=>{let ue=W.x+W.width/2,be=(te?W.y:W.y-Ae)+W.height/2,Te=U.x+U.width/2,it=(te?U.y:U.y-Ae)+U.height/2,at=Te-ue,Ze=it-be,We=Math.sqrt(at*at+Ze*Ze);if(We<2)return null;let Ie=Math.min(1,We/40),yt=Math.min(We*.3,60),mt=We>0?-Ze/We:0,ct=We>0?at/We:0,Pe=(ue+Te)/2+mt*yt,et=(be+it)/2+ct*yt,pt=xn.has(P),dt=pt||ne?1:.4,le=pt||ne?1:.5;return(0,Ye.jsxs)("g",{className:X?z.connectorExiting:"",children:[(0,Ye.jsx)("path",{className:z.connectorLine,d:`M ${ue} ${be} Q ${Pe} ${et} ${Te} ${it}`,fill:"none",stroke:"rgba(59, 130, 246, 0.45)",strokeWidth:"1.5",opacity:dt*Ie}),(0,Ye.jsx)("circle",{className:z.connectorDot,cx:ue,cy:be,r:4*Ie,fill:"rgba(59, 130, 246, 0.8)",stroke:"#fff",strokeWidth:"1.5",opacity:le*Ie,filter:"url(#connDotShadow)"}),(0,Ye.jsx)("circle",{className:z.connectorDot,cx:Te,cy:it,r:4*Ie,fill:"rgba(59, 130, 246, 0.8)",stroke:"#fff",strokeWidth:"1.5",opacity:le*Ie,filter:"url(#connDotShadow)"})]},`conn-${P}`)}),(0,Ye.jsx)("defs",{children:(0,Ye.jsx)("filter",{id:"connDotShadow",x:"-50%",y:"-50%",width:"200%",height:"200%",children:(0,Ye.jsx)("feDropShadow",{dx:"0",dy:"0.5",stdDeviation:"1",floodOpacity:"0.15"})})})]})})(),y&&(()=>{let N=m.find(it=>it.id===y);if(!N)return null;let P=N.currentRect,W=N.isFixed?P.y:P.y-Ae,U=P.x+P.width/2,te=W-8,ne=W+P.height+8,X=te>200,ue=ne<window.innerHeight-100,be=Math.max(160,Math.min(window.innerWidth-160,U)),Te;return X?Te={left:be,bottom:window.innerHeight-te}:ue?Te={left:be,top:ne}:Te={left:be,top:Math.max(80,window.innerHeight/2-80)},(0,Ye.jsx)(af,{element:N.label,placeholder:"Add a note about this section",initialValue:N.note??"",submitLabel:A.current?"Save":"Set",onSubmit:F,onCancel:E,onDelete:A.current?()=>{F("")}:void 0,isExiting:h,lightMode:!n,style:Te})})(),ee&&(0,Ye.jsx)("div",{className:z.sizeIndicator,style:{left:ee.x,top:ee.y},"data-feedback-toolbar":!0,children:ee.text}),he.map((N,P)=>(0,Ye.jsx)("div",{className:z.guideLine,style:N.axis==="x"?{position:"fixed",left:N.pos,top:0,width:1,height:"100vh"}:{position:"fixed",left:0,top:N.pos-Ae,width:"100vw",height:1}},`${N.axis}-${N.pos}-${P}`))]})}var K_=new Set(["script","style","noscript","link","meta","br","hr"]);function $v(){let e=document.querySelector("main")||document.body,t=[],n=Array.from(e.children),o=e!==document.body&&n.length<3?Array.from(document.body.children):n;for(let r of o){if(!(r instanceof HTMLElement)||K_.has(r.tagName.toLowerCase())||r.hasAttribute("data-feedback-toolbar"))continue;let i=window.getComputedStyle(r);if(i.display==="none"||i.visibility==="hidden")continue;let s=r.getBoundingClientRect();if(!(s.height<10||s.width<10)){t.push({label:Pc(r),selector:ai(r),top:s.top,bottom:s.bottom,left:s.left,right:s.right,area:s.width*s.height});for(let l of Array.from(r.children)){if(!(l instanceof HTMLElement)||K_.has(l.tagName.toLowerCase())||l.hasAttribute("data-feedback-toolbar"))continue;let a=window.getComputedStyle(l);if(a.display==="none"||a.visibility==="hidden")continue;let u=l.getBoundingClientRect();u.height<10||u.width<10||t.push({label:Pc(l),selector:ai(l),top:u.top,bottom:u.bottom,left:u.left,right:u.right,area:u.width*u.height})}}}return t}function Tv(e){let t=window.scrollY;return e.map(({label:n,selector:o,rect:r})=>{let i=r.y-t;return{label:n,selector:o,top:i,bottom:i+r.height,left:r.x,right:r.x+r.width,area:r.width*r.height}})}function Pv(e){let t=window.scrollY,n=e.y-t,o=e.x;return{top:n,bottom:n+e.height,left:o,right:o+e.width,area:e.width*e.height}}function J_(e,t){let n=t?Tv(t):$v(),o=Pv(e),r=null,i=null,s=null,l=null,a=null;for(let b of n){if(Math.abs(b.left-o.left)<2&&Math.abs(b.top-o.top)<2&&Math.abs(b.right-b.left-e.width)<2&&Math.abs(b.bottom-b.top-e.height)<2)continue;b.left<=o.left+2&&b.right>=o.right-2&&b.top<=o.top+2&&b.bottom>=o.bottom-2&&b.area>o.area*1.5&&(!a||b.area<a._area)&&(a={label:b.label,selector:b.selector,_area:b.area});let I=o.right>b.left+5&&o.left<b.right-5,M=o.bottom>b.top+5&&o.top<b.bottom-5;if(I&&b.bottom<=o.top+5){let y=Math.round(o.top-b.bottom);(!r||y<r._dist)&&(r={label:b.label,selector:b.selector,gap:Math.max(0,y),_dist:y})}if(I&&b.top>=o.bottom-5){let y=Math.round(b.top-o.bottom);(!i||y<i._dist)&&(i={label:b.label,selector:b.selector,gap:Math.max(0,y),_dist:y})}if(M&&b.right<=o.left+5){let y=Math.round(o.left-b.right);(!s||y<s._dist)&&(s={label:b.label,selector:b.selector,gap:Math.max(0,y),_dist:y})}if(M&&b.left>=o.right-5){let y=Math.round(b.left-o.right);(!l||y<l._dist)&&(l={label:b.label,selector:b.selector,gap:Math.max(0,y),_dist:y})}}let u=window.innerWidth,p=window.innerHeight,_=Bv(e,u),m=b=>b?{label:b.label,selector:b.selector,gap:b.gap}:null,C=Dv(o,e,u,p,a?{label:a.label,selector:a.selector,_area:a._area}:null,n);return{above:m(r),below:m(i),left:m(s),right:m(l),alignment:_,containedIn:a?{label:a.label,selector:a.selector}:null,outOfBounds:C}}function Dv(e,t,n,o,r,i){let s={},l=!1,a=[];if(e.left<-2&&a.push("left"),e.right>n+2&&a.push("right"),e.top<-2&&a.push("top"),e.bottom>o+2&&a.push("bottom"),a.length>0&&(s.viewport=a,l=!0),r){let u=i.find(p=>p.label===r.label&&p.selector===r.selector&&Math.abs(p.area-r._area)<10);if(u){let p=[];e.left<u.left-2&&p.push("left"),e.right>u.right+2&&p.push("right"),e.top<u.top-2&&p.push("top"),e.bottom>u.bottom+2&&p.push("bottom"),p.length>0&&(s.container={label:r.label,edges:p},l=!0)}}return l?s:null}function Bv(e,t){if(e.width/t>.85)return"full-width";let o=e.x+e.width/2,r=t/2,i=o-r,s=t*.08;return Math.abs(i)<s?"center":i<0?"left":"right"}function jg(e){switch(e){case"full-width":return"full-width";case"center":return"centered";case"left":return"left-aligned";case"right":return"right-aligned"}}function Hg(e,t={}){let n=[];e.above&&n.push(`Below \`${e.above.label}\`${e.above.gap>0?` (${e.above.gap}px gap)`:""}`),e.below&&n.push(`Above \`${e.below.label}\`${e.below.gap>0?` (${e.below.gap}px gap)`:""}`),t.includeLeftRight&&(e.left&&n.push(`Right of \`${e.left.label}\`${e.left.gap>0?` (${e.left.gap}px gap)`:""}`),e.right&&n.push(`Left of \`${e.right.label}\`${e.right.gap>0?` (${e.right.gap}px gap)`:""}`));let o=jg(e.alignment);return e.containedIn?n.push(`${o.charAt(0).toUpperCase()+o.slice(1)} in \`${e.containedIn.label}\``):n.push(`${o.charAt(0).toUpperCase()+o.slice(1)} in page`),t.includePixelRef&&t.pixelRef&&n.push(`Pixel ref: \`${t.pixelRef}\``),e.outOfBounds&&(e.outOfBounds.viewport&&n.push(`**Outside viewport** (${e.outOfBounds.viewport.join(", ")} edge${e.outOfBounds.viewport.length>1?"s":""})`),e.outOfBounds.container&&n.push(`**Outside \`${e.outOfBounds.container.label}\`** (${e.outOfBounds.container.edges.join(", ")} edge${e.outOfBounds.container.edges.length>1?"s":""})`)),n}function Av(e,t,n){let o=[];e.above&&o.push(`below \`${e.above.label}\``),e.below&&o.push(`above \`${e.below.label}\``),e.left&&o.push(`right of \`${e.left.label}\``),e.right&&o.push(`left of \`${e.right.label}\``),e.containedIn&&o.push(`inside \`${e.containedIn.label}\``),o.push(jg(e.alignment)),e.outOfBounds?.viewport&&o.push(`**outside viewport** (${e.outOfBounds.viewport.join(", ")})`),e.outOfBounds?.container&&o.push(`**outside \`${e.outOfBounds.container.label}\`** (${e.outOfBounds.container.edges.join(", ")})`);let r=n?`, ${Math.round(n.width)}\xD7${Math.round(n.height)}px`:"";return`at (${Math.round(t.x)}, ${Math.round(t.y)})${r}: ${o.join(", ")}`}var og=15;function rg(e){if(e.length<2)return[];let t=[],n=new Set;for(let o=0;o<e.length;o++){if(n.has(o))continue;let r=[o];for(let i=o+1;i<e.length;i++)n.has(i)||Math.abs(e[o].rect.y-e[i].rect.y)<og&&r.push(i);if(r.length>=2){let i=r.map(a=>e[a]);i.sort((a,u)=>a.rect.x-u.rect.x);let s=[];for(let a=0;a<i.length-1;a++)s.push(Math.round(i[a+1].rect.x-(i[a].rect.x+i[a].rect.width)));let l=Math.round(i.reduce((a,u)=>a+u.rect.y,0)/i.length);t.push({labels:i.map(a=>a.label),type:"row",sharedEdge:l,gaps:s,avgGap:s.length?Math.round(s.reduce((a,u)=>a+u,0)/s.length):0}),r.forEach(a=>n.add(a))}}for(let o=0;o<e.length;o++){if(n.has(o))continue;let r=[o];for(let i=o+1;i<e.length;i++)n.has(i)||Math.abs(e[o].rect.x-e[i].rect.x)<og&&r.push(i);if(r.length>=2){let i=r.map(a=>e[a]);i.sort((a,u)=>a.rect.y-u.rect.y);let s=[];for(let a=0;a<i.length-1;a++)s.push(Math.round(i[a+1].rect.y-(i[a].rect.y+i[a].rect.height)));let l=Math.round(i.reduce((a,u)=>a+u.rect.x,0)/i.length);t.push({labels:i.map(a=>a.label),type:"column",sharedEdge:l,gaps:s,avgGap:s.length?Math.round(s.reduce((a,u)=>a+u,0)/s.length):0}),r.forEach(a=>n.add(a))}}return t}function Ov(e){if(e.length<2)return[];let t=rg(e.map(s=>({label:s.label,rect:s.originalRect}))),n=rg(e.map(s=>({label:s.label,rect:s.currentRect}))),o=[],r=new Set;for(let s of t){let l=new Set(s.labels),a=null,u=0;for(let p of n){let _=p.labels.filter(m=>l.has(m)).length;_>=2&&_>u&&(a=p,u=_)}if(a){let p=a.labels.filter(m=>l.has(m)),_=p.join(", ");if(a.type!==s.type){let m=s.type==="row"?"y":"x",C=a.type==="row"?"y":"x";o.push(`**${_}**: ${s.type} (${m}\u2248${s.sharedEdge}, ${s.avgGap}px gaps) \u2192 ${a.type} (${C}\u2248${a.sharedEdge}, ${a.avgGap}px gaps)`)}else if(Math.abs(s.sharedEdge-a.sharedEdge)>20||Math.abs(s.avgGap-a.avgGap)>5){let m=s.type==="row"?"y":"x",C=Math.abs(s.sharedEdge-a.sharedEdge)>20?` ${m}: ${s.sharedEdge} \u2192 ${a.sharedEdge}`:"",b=Math.abs(s.avgGap-a.avgGap)>5?` gaps: ${s.avgGap}px \u2192 ${a.avgGap}px`:"";o.push(`**${_}**: ${s.type} shifted \u2014${C}${b}`)}p.forEach(m=>r.add(m))}else{let p=s.labels.join(", "),_=s.type==="row"?"y":"x";o.push(`**${p}**: ${s.type} (${_}\u2248${s.sharedEdge}) dissolved`),s.labels.forEach(m=>r.add(m))}}for(let s of n){if(s.labels.every(u=>r.has(u))||s.labels.filter(u=>!r.has(u)).length<2)continue;if(!t.some(u=>u.labels.filter(_=>s.labels.includes(_)).length>=2)){let u=s.type==="row"?"y":"x";o.push(`**${s.labels.join(", ")}**: new ${s.type} (${u}\u2248${s.sharedEdge}, ${s.avgGap}px gaps)`),s.labels.forEach(p=>r.add(p))}}let i=e.filter(s=>!r.has(s.label));if(i.length>=2){let s={};for(let l of i){let a=Math.round(l.currentRect.x/5)*5;(s[a]??(s[a]=[])).push(l.label)}for(let[l,a]of Object.entries(s))a.length>=2&&o.push(`**${a.join(", ")}**: shared left edge at x\u2248${l}`)}return o}function Ug(e){if(typeof document>"u")return{viewport:e,contentArea:null};let t=[],n=new Set,o=l=>{n.has(l)||l instanceof HTMLElement&&(l.hasAttribute("data-feedback-toolbar")||K_.has(l.tagName.toLowerCase())||(n.add(l),t.push(l)))},r=document.querySelector("main");r&&o(r);let i=document.querySelector("[role='main']");i&&o(i);for(let l of Array.from(document.body.children))if(o(l),l.children){for(let a of Array.from(l.children))if(o(a),a.children)for(let u of Array.from(a.children))o(u)}let s=null;for(let l of t){let a=l.getBoundingClientRect();if(a.height<50)continue;let u=getComputedStyle(l);if(u.maxWidth&&u.maxWidth!=="none"&&u.maxWidth!=="0px"){(!s||a.width<s.rect.width)&&(s={el:l,rect:a});continue}!s&&a.width<e.width-20&&a.width>100&&(s={el:l,rect:a})}if(s){let{el:l,rect:a}=s;return{viewport:e,contentArea:{width:Math.round(a.width),left:Math.round(a.left),right:Math.round(a.right),centerX:Math.round(a.left+a.width/2),selector:ai(l)}}}return{viewport:e,contentArea:null}}function zv(e){if(typeof document>"u")return null;let t=document.querySelector(e);if(!t?.parentElement)return null;let n=getComputedStyle(t.parentElement),o={parentDisplay:n.display,parentSelector:ai(t.parentElement)};return n.display.includes("flex")&&(o.flexDirection=n.flexDirection),n.display.includes("grid")&&n.gridTemplateColumns!=="none"&&(o.gridCols=n.gridTemplateColumns),n.gap&&n.gap!=="normal"&&n.gap!=="0px"&&(o.gap=n.gap),o}function Yg(e,t){let n=t.contentArea,o=n?n.width:t.viewport.width,r=n?n.left:0,i=n?n.centerX:Math.round(t.viewport.width/2),s=Math.round(e.x-r),l=Math.round(r+o-(e.x+e.width)),a=(e.width/o*100).toFixed(1),u=e.x+e.width/2,p=Math.abs(u-i)<20,_=e.width/o>.95,m=[];return _?m.push("`width: 100%` of container"):m.push(`left \`${s}px\` in container, right \`${l}px\`, width \`${a}%\` (\`${Math.round(e.width)}px\`)`),p&&!_&&m.push("centered \u2014 `margin-inline: auto`"),m.join(" \u2014 ")}function Qg(e){let{viewport:t,contentArea:n}=e,o=`### Reference Frame
`;if(o+=`- Viewport: \`${t.width}\xD7${t.height}px\`
`,n){let r=n;o+=`- Content area: \`${r.width}px\` wide, left edge at \`x=${r.left}\`, right at \`x=${r.right}\` (\`${r.selector}\`)
`,o+=`- Pixel \u2192 CSS translation:
`,o+=`  - **Horizontal position in container**: \`element.x - ${r.left}\` \u2192 use as \`margin-left\` or \`left\`
`,o+=`  - **Width as % of container**: \`element.width / ${r.width} \xD7 100\` \u2192 use as \`width: X%\`
`,o+="  - **Vertical gap between elements**: `nextElement.y - (prevElement.y + prevElement.height)` \u2192 use as `margin-top` or `gap`\n",o+=`  - **Centered**: if \`|element.centerX - ${r.centerX}| < 20px\` \u2192 use \`margin-inline: auto\`
`}else o+=`- No distinct content container \u2014 elements positioned relative to full viewport
`,o+=`- Pixel \u2192 CSS translation:
`,o+=`  - **Width as % of viewport**: \`element.width / ${t.width} \xD7 100\` \u2192 use as \`width: X%\`
`,o+=`  - **Centered**: if \`|(element.x + element.width/2) - ${Math.round(t.width/2)}| < 20px\` \u2192 use \`margin-inline: auto\`
`;return o+=`
`,o}function Fv(e){let t=zv(e);if(!t)return null;let n=`\`${t.parentDisplay}\``;return t.flexDirection&&(n+=`, flex-direction: \`${t.flexDirection}\``),t.gridCols&&(n+=`, grid-template-columns: \`${t.gridCols}\``),t.gap&&(n+=`, gap: \`${t.gap}\``),`Parent: ${n} (\`${t.parentSelector}\`)`}function ig(e,t,n,o="standard"){if(e.length===0)return"";let r=[...e].sort((M,y)=>Math.abs(M.y-y.y)<20?M.x-y.x:M.y-y.y),i="";if(n?.blankCanvas?(i+=`## Wireframe: New Page

`,n.wireframePurpose&&(i+=`> **Purpose:** ${n.wireframePurpose}
>
`),i+=`> ${e.length} component${e.length!==1?"s":""} placed \u2014 this is a standalone wireframe, not related to the current page.
>
> This wireframe is a rough sketch for exploring ideas.

`):i+=`## Design Layout

> ${e.length} component${e.length!==1?"s":""} placed

`,o==="compact")return i+=`### Components
`,r.forEach((M,y)=>{let w=po[M.type]?.label||M.type;i+=`${y+1}. **${w}** \u2014 \`${Math.round(M.width)}\xD7${Math.round(M.height)}px\` at \`(${Math.round(M.x)}, ${Math.round(M.y)})\`
`,M.text&&(i+=`   - Note: "${M.text}"
`)}),i;let s=Ug(t);i+=Qg(s),i+=`### Components
`,r.forEach((M,y)=>{let w=po[M.type]?.label||M.type,h={x:M.x,y:M.y,width:M.width,height:M.height};i+=`${y+1}. **${w}** \u2014 \`${Math.round(M.width)}\xD7${Math.round(M.height)}px\` at \`(${Math.round(M.x)}, ${Math.round(M.y)})\`
`,M.text&&(i+=`   - Note: "${M.text}"
`);let g=J_(h),$=Hg(g,{includeLeftRight:o==="detailed"||o==="forensic"});for(let F of $)i+=`   - ${F}
`;let E=Yg(h,s);E&&(i+=`   - CSS: ${E}
`)}),i+=`
### Layout Analysis
`;let l=[];for(let M of r){let y=l.find(w=>Math.abs(w.y-M.y)<30);y?y.items.push(M):l.push({y:M.y,items:[M]})}if(l.sort((M,y)=>M.y-y.y),l.forEach((M,y)=>{M.items.sort((h,g)=>h.x-g.x);let w=M.items.map(h=>po[h.type]?.label||h.type);if(M.items.length===1){let g=M.items[0].width>t.width*.8;i+=`- Row ${y+1} (y\u2248${Math.round(M.y)}): ${w[0]}${g?" \u2014 full width":""}
`}else i+=`- Row ${y+1} (y\u2248${Math.round(M.y)}): ${w.join(" | ")} \u2014 ${M.items.length} items side by side
`}),o==="detailed"||o==="forensic"){i+=`
### Spacing & Gaps
`;for(let M=0;M<r.length-1;M++){let y=r[M],w=r[M+1],h=po[y.type]?.label||y.type,g=po[w.type]?.label||w.type,A=Math.round(w.y-(y.y+y.height)),$=Math.round(w.x-(y.x+y.width));Math.abs(y.y-w.y)<30?i+=`- ${h} \u2192 ${g}: \`${$}px\` horizontal gap
`:i+=`- ${h} \u2192 ${g}: \`${A}px\` vertical gap
`}if(o==="forensic"&&r.length>2){i+=`
### All Pairwise Gaps
`;for(let M=0;M<r.length;M++)for(let y=M+1;y<r.length;y++){let w=r[M],h=r[y],g=po[w.type]?.label||w.type,A=po[h.type]?.label||h.type,$=Math.round(h.y-(w.y+w.height)),E=Math.round(h.x-(w.x+w.width));i+=`- ${g} \u2194 ${A}: h=\`${E}px\` v=\`${$}px\`
`}}o==="forensic"&&(i+=`
### Z-Order (placement order)
`,e.forEach((M,y)=>{let w=po[M.type]?.label||M.type;i+=`${y}. ${w} at \`(${Math.round(M.x)}, ${Math.round(M.y)})\`
`}))}i+=`
### Suggested Implementation
`;let a=r.some(M=>M.type==="navigation"),u=r.some(M=>M.type==="hero"),p=r.some(M=>M.type==="sidebar"),_=r.some(M=>M.type==="footer"),m=r.filter(M=>M.type==="card"),C=r.filter(M=>M.type==="form"),b=r.filter(M=>M.type==="table"),I=r.filter(M=>M.type==="modal");if(a&&(i+=`- Top navigation bar with logo + nav links + CTA
`),u&&(i+=`- Hero section with heading, subtext, and call-to-action
`),p&&(i+=`- Sidebar layout \u2014 use CSS Grid with sidebar + main content area
`),m.length>1?i+=`- ${m.length}-column card grid \u2014 use CSS Grid or Flexbox
`:m.length===1&&(i+=`- Card component with image + content area
`),C.length>0&&(i+=`- ${C.length} form${C.length>1?"s":""} \u2014 add proper labels, validation, and submit handling
`),b.length>0&&(i+=`- Data table \u2014 consider sortable columns and pagination
`),I.length>0&&(i+=`- Modal dialog \u2014 add overlay backdrop and focus trapping
`),_&&(i+=`- Multi-column footer with links
`),o==="detailed"||o==="forensic"){if(i+=`
### CSS Suggestions
`,p){let M=r.find(y=>y.type==="sidebar");i+=`- \`display: grid; grid-template-columns: ${Math.round(M.width)}px 1fr;\`
`}if(m.length>1){let M=Math.round(m[0].width);i+=`- \`display: grid; grid-template-columns: repeat(${m.length}, ${M}px); gap: 16px;\`
`}a&&(i+="- Navigation: `position: sticky; top: 0; z-index: 50;`\n")}return i}function sg(e,t="standard",n){let{sections:o}=e,r=[];for(let p of o){let _=p.originalRect,m=p.currentRect,C=Math.abs(_.x-m.x)>1||Math.abs(_.y-m.y)>1,b=Math.abs(_.width-m.width)>1||Math.abs(_.height-m.height)>1,I=!!p.note;if(!C&&!b&&!I){t==="forensic"&&r.push({section:p,posMoved:!1,sizeChanged:!1});continue}r.push({section:p,posMoved:C,sizeChanged:b})}if(r.length===0||t!=="forensic"&&r.every(p=>!p.posMoved&&!p.sizeChanged&&!p.section.note))return"";let i=`## Suggested Layout Changes

`,s=n?n.width:typeof window<"u"?window.innerWidth:0,l=n?n.height:typeof window<"u"?window.innerHeight:0,a=Ug({width:s,height:l});t!=="compact"&&(i+=Qg(a)),t==="forensic"&&(i+=`> Detected at: \`${new Date(e.detectedAt).toISOString()}\`
`,i+=`> Total sections: ${o.length}

`);let u=p=>o.map(_=>({label:_.label,selector:_.selector,rect:p==="original"?_.originalRect:_.currentRect}));i+=`**Changes:**
`;for(let{section:p,posMoved:_,sizeChanged:m}of r){let C=p.originalRect,b=p.currentRect;if(!_&&!m){p.note?(i+=`- **${p.label}** \u2014 note only
`,i+=`  - Note: "${p.note}"
`):i+=`- ${p.label} \u2014 unchanged at (${Math.round(b.x)}, ${Math.round(b.y)}) ${Math.round(b.width)}\xD7${Math.round(b.height)}px
`;continue}if(t==="compact"){_&&m?i+=`- Suggested: move **${p.label}** to (${Math.round(b.x)}, ${Math.round(b.y)}) ${Math.round(b.width)}\xD7${Math.round(b.height)}px
`:_?i+=`- Suggested: move **${p.label}** to (${Math.round(b.x)}, ${Math.round(b.y)})
`:i+=`- Suggested: resize **${p.label}** to ${Math.round(b.width)}\xD7${Math.round(b.height)}px
`,p.note&&(i+=`  - Note: "${p.note}"
`);continue}if(_&&m?i+=`- Suggested: move and resize **${p.label}**
`:_?i+=`- Suggested: move **${p.label}**
`:i+=`- Suggested: resize **${p.label}** from ${Math.round(C.width)}\xD7${Math.round(C.height)}px to ${Math.round(b.width)}\xD7${Math.round(b.height)}px
`,p.note&&(i+=`  - Note: "${p.note}"
`),_){let M=J_(C,u("original")),y=J_(b,u("current")),w=m?{width:C.width,height:C.height}:void 0;i+=`  - Currently ${Av(M,{x:C.x,y:C.y},w)}
`;let h=m?{width:b.width,height:b.height}:void 0,g=`at (${Math.round(b.x)}, ${Math.round(b.y)})`,A=h?`, ${Math.round(h.width)}\xD7${Math.round(h.height)}px`:"",E=Hg(y,{includeLeftRight:t==="detailed"||t==="forensic"});if(E.length>0){i+=`  - Suggested position ${g}${A}: ${E[0]}
`;for(let T=1;T<E.length;T++)i+=`    ${E[T]}
`}else i+=`  - Suggested position ${g}${A}
`;let F=Yg(b,a);F&&(i+=`  - CSS: ${F}
`)}let I=Fv(p.selector);if(I&&(i+=`  - ${I}
`),i+=`  - Selector: \`${p.selector}\`
`,t==="detailed"||t==="forensic"){let M=p.className?`${p.tagName}.${p.className.split(" ")[0]}`:p.tagName;M!==p.selector&&(i+=`  - Element: \`${M}\`
`),p.role&&(i+=`  - Role: \`${p.role}\`
`),t==="forensic"&&p.textSnippet&&(i+=`  - Text: "${p.textSnippet}"
`)}t==="forensic"&&(i+=`  - Original rect: \`{ x: ${Math.round(C.x)}, y: ${Math.round(C.y)}, w: ${Math.round(C.width)}, h: ${Math.round(C.height)} }\`
`,i+=`  - Current rect: \`{ x: ${Math.round(b.x)}, y: ${Math.round(b.y)}, w: ${Math.round(b.width)}, h: ${Math.round(b.height)} }\`
`)}if(t!=="compact"){let p=r.filter(m=>m.posMoved).map(m=>({label:m.section.label,originalRect:m.section.originalRect,currentRect:m.section.currentRect})),_=Ov(p);if(_.length>0){i+=`
### Layout Summary
`;for(let m of _)i+=`- ${m}
`}}if(t!=="compact"&&o.length>1){i+=`
### All Sections (current positions)
`;let p=[...o].sort((_,m)=>Math.abs(_.currentRect.y-m.currentRect.y)<20?_.currentRect.x-m.currentRect.x:_.currentRect.y-m.currentRect.y);for(let _ of p){let m=_.currentRect,C=Math.abs(m.x-_.originalRect.x)>1||Math.abs(m.y-_.originalRect.y)>1||Math.abs(m.width-_.originalRect.width)>1||Math.abs(m.height-_.originalRect.height)>1;i+=`- ${_.label}: \`${Math.round(m.width)}\xD7${Math.round(m.height)}px\` at \`(${Math.round(m.x)}, ${Math.round(m.y)})\`${C?" \u2190 suggested":""}
`}}return i}var Z_="feedback-annotations-",Vg=7;function cf(e){return`${Z_}${e}`}function kr(e){if(typeof window>"u")return[];try{let t=localStorage.getItem(cf(e));if(!t)return[];let n=JSON.parse(t),o=Date.now()-Vg*24*60*60*1e3;return n.filter(r=>!r.timestamp||r.timestamp>o)}catch{return[]}}function Xg(e,t){if(!(typeof window>"u"))try{localStorage.setItem(cf(e),JSON.stringify(t))}catch{}}function Wv(){let e=new Map;if(typeof window>"u")return e;try{let t=Date.now()-Vg*24*60*60*1e3;for(let n=0;n<localStorage.length;n++){let o=localStorage.key(n);if(o?.startsWith(Z_)){let r=o.slice(Z_.length),i=localStorage.getItem(o);if(i){let l=JSON.parse(i).filter(a=>!a.timestamp||a.timestamp>t);l.length>0&&e.set(r,l)}}}}catch{}return e}function A_(e,t,n){let o=t.map(r=>({...r,_syncedTo:n}));Xg(e,o)}var df="agentation-design-";function jv(e){if(typeof window>"u")return[];try{let t=localStorage.getItem(`${df}${e}`);return t?JSON.parse(t):[]}catch{return[]}}function Hv(e,t){if(!(typeof window>"u"))try{localStorage.setItem(`${df}${e}`,JSON.stringify(t))}catch{}}function Uv(e){if(!(typeof window>"u"))try{localStorage.removeItem(`${df}${e}`)}catch{}}var uf="agentation-rearrange-";function Yv(e){if(typeof window>"u")return null;try{let t=localStorage.getItem(`${uf}${e}`);return t?JSON.parse(t):null}catch{return null}}function Qv(e,t){if(!(typeof window>"u"))try{localStorage.setItem(`${uf}${e}`,JSON.stringify(t))}catch{}}function Vv(e){if(!(typeof window>"u"))try{localStorage.removeItem(`${uf}${e}`)}catch{}}var _f="agentation-wireframe-";function Xv(e){if(typeof window>"u")return null;try{let t=localStorage.getItem(`${_f}${e}`);return t?JSON.parse(t):null}catch{return null}}function lg(e,t){if(!(typeof window>"u"))try{localStorage.setItem(`${_f}${e}`,JSON.stringify(t))}catch{}}function Sc(e){if(!(typeof window>"u"))try{localStorage.removeItem(`${_f}${e}`)}catch{}}var Gg="agentation-session-";function ff(e){return`${Gg}${e}`}function Gv(e){if(typeof window>"u")return null;try{return localStorage.getItem(ff(e))}catch{return null}}function O_(e,t){if(!(typeof window>"u"))try{localStorage.setItem(ff(e),t)}catch{}}function qv(e){if(!(typeof window>"u"))try{localStorage.removeItem(ff(e))}catch{}}var ef=`${Gg}toolbar-hidden`;function Kv(){if(typeof window>"u")return!1;try{return sessionStorage.getItem(ef)==="1"}catch{return!1}}function Jv(e){if(!(typeof window>"u"))try{e?sessionStorage.setItem(ef,"1"):sessionStorage.removeItem(ef)}catch{}}async function z_(e,t){let n=await fetch(`${e}/sessions`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({url:t})});if(!n.ok)throw new Error(`Failed to create session: ${n.status}`);return n.json()}async function ag(e,t){let n=await fetch(`${e}/sessions/${t}`);if(!n.ok)throw new Error(`Failed to get session: ${n.status}`);return n.json()}async function cg(e,t,n){!n.elementPath&&(n.element==="body"||n.element==="html")&&(n={...n,elementPath:n.element});let o=await fetch(`${e}/sessions/${t}/annotations`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(n)});if(!o.ok)throw new Error(`Failed to sync annotation: ${o.status}`);return o.json()}async function F_(e,t,n){let o=await fetch(`${e}/annotations/${t}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(n)});if(!o.ok)throw new Error(`Failed to update annotation: ${o.status}`);return o.json()}async function Ec(e,t){let n=await fetch(`${e}/annotations/${t}`,{method:"DELETE"});if(!n.ok)throw new Error(`Failed to delete annotation: ${n.status}`)}var lt={FunctionComponent:0,ClassComponent:1,IndeterminateComponent:2,HostRoot:3,HostPortal:4,HostComponent:5,HostText:6,Fragment:7,Mode:8,ContextConsumer:9,ContextProvider:10,ForwardRef:11,Profiler:12,SuspenseComponent:13,MemoComponent:14,SimpleMemoComponent:15,LazyComponent:16,IncompleteClassComponent:17,DehydratedFragment:18,SuspenseListComponent:19,ScopeComponent:21,OffscreenComponent:22,LegacyHiddenComponent:23,CacheComponent:24,TracingMarkerComponent:25,HostHoistable:26,HostSingleton:27,IncompleteFunctionComponent:28,Throw:29,ViewTransitionComponent:30,ActivityComponent:31},dg=new Set(["Component","PureComponent","Fragment","Suspense","Profiler","StrictMode","Routes","Route","Outlet","Root","ErrorBoundaryHandler","HotReload","Hot"]),ug=[/Boundary$/,/BoundaryHandler$/,/Provider$/,/Consumer$/,/^(Inner|Outer)/,/Router$/,/^Client(Page|Segment|Root)/,/^Segment(ViewNode|Node)$/,/^LayoutSegment/,/^Server(Root|Component|Render)/,/^RSC/,/Context$/,/^Hot(Reload)?$/,/^(Dev|React)(Overlay|Tools|Root)/,/Overlay$/,/Handler$/,/^With[A-Z]/,/Wrapper$/,/^Root$/],Zv=[/Page$/,/View$/,/Screen$/,/Section$/,/Card$/,/List$/,/Item$/,/Form$/,/Modal$/,/Dialog$/,/Button$/,/Nav$/,/Header$/,/Footer$/,/Layout$/,/Panel$/,/Tab$/,/Menu$/];function ew(e){let t=e?.mode??"filtered",n=dg;if(e?.skipExact){let o=e.skipExact instanceof Set?e.skipExact:new Set(e.skipExact);n=new Set([...dg,...o])}return{maxComponents:e?.maxComponents??6,maxDepth:e?.maxDepth??30,mode:t,skipExact:n,skipPatterns:e?.skipPatterns?[...ug,...e.skipPatterns]:ug,userPatterns:e?.userPatterns??Zv,filter:e?.filter}}function tw(e){return e.replace(/([a-z])([A-Z])/g,"$1-$2").replace(/([A-Z])([A-Z][a-z])/g,"$1-$2").toLowerCase()}function nw(e,t=10){let n=new Set,o=e,r=0;for(;o&&r<t;)o.className&&typeof o.className=="string"&&o.className.split(/\s+/).forEach(i=>{if(i.length>1){let s=i.replace(/[_][a-zA-Z0-9]{5,}.*$/,"").toLowerCase();s.length>1&&n.add(s)}}),o=o.parentElement,r++;return n}function ow(e,t){let n=tw(e);for(let o of t){if(o===n)return!0;let r=n.split("-").filter(s=>s.length>2),i=o.split("-").filter(s=>s.length>2);for(let s of r)for(let l of i)if(s===l||s.includes(l)||l.includes(s))return!0}return!1}function rw(e,t,n,o){if(n.filter)return n.filter(e,t);switch(n.mode){case"all":return!0;case"filtered":return!(n.skipExact.has(e)||n.skipPatterns.some(r=>r.test(e)));case"smart":return n.skipExact.has(e)||n.skipPatterns.some(r=>r.test(e))?!1:!!(o&&ow(e,o)||n.userPatterns.some(r=>r.test(e)));default:return!0}}var Ki=null,iw=new WeakMap;function W_(e){return Object.keys(e).some(t=>t.startsWith("__reactFiber$")||t.startsWith("__reactInternalInstance$")||t.startsWith("__reactProps$"))}function sw(){if(Ki!==null)return Ki;if(typeof document>"u")return!1;if(document.body&&W_(document.body))return Ki=!0,!0;let e=["#root","#app","#__next","[data-reactroot]"];for(let t of e){let n=document.querySelector(t);if(n&&W_(n))return Ki=!0,!0}if(document.body){for(let t of document.body.children)if(W_(t))return Ki=!0,!0}return Ki=!1,!1}var hl={map:iw};function lw(e){return Object.keys(e).find(n=>n.startsWith("__reactFiber$")||n.startsWith("__reactInternalInstance$"))||null}function aw(e){let t=lw(e);return t?e[t]:null}function ri(e){return e?e.displayName?e.displayName:e.name?e.name:null:null}function cw(e){let{tag:t,type:n,elementType:o}=e;if(t===lt.HostComponent||t===lt.HostText||t===lt.HostHoistable||t===lt.HostSingleton||t===lt.Fragment||t===lt.Mode||t===lt.Profiler||t===lt.DehydratedFragment||t===lt.HostRoot||t===lt.HostPortal||t===lt.ScopeComponent||t===lt.OffscreenComponent||t===lt.LegacyHiddenComponent||t===lt.CacheComponent||t===lt.TracingMarkerComponent||t===lt.Throw||t===lt.ViewTransitionComponent||t===lt.ActivityComponent)return null;if(t===lt.ForwardRef){let r=o;if(r?.render){let i=ri(r.render);if(i)return i}return r?.displayName?r.displayName:ri(n)}if(t===lt.MemoComponent||t===lt.SimpleMemoComponent){let r=o;if(r?.type){let i=ri(r.type);if(i)return i}return r?.displayName?r.displayName:ri(n)}if(t===lt.ContextProvider){let r=n;return r?._context?.displayName?`${r._context.displayName}.Provider`:null}if(t===lt.ContextConsumer){let r=n;return r?.displayName?`${r.displayName}.Consumer`:null}if(t===lt.LazyComponent){let r=o;return r?._status===1&&r._result?ri(r._result):null}return t===lt.SuspenseComponent||t===lt.SuspenseListComponent?null:t===lt.IncompleteClassComponent||t===lt.IncompleteFunctionComponent||t===lt.FunctionComponent||t===lt.ClassComponent||t===lt.IndeterminateComponent?ri(n):null}function dw(e){return e.length<=2||e.length<=3&&e===e.toLowerCase()}function uw(e,t){let n=ew(t),o=n.mode==="all";if(o){let a=hl.map.get(e);if(a!==void 0)return a}if(!sw()){let a={path:null,components:[]};return o&&hl.map.set(e,a),a}let r=n.mode==="smart"?nw(e):void 0,i=[];try{let a=aw(e),u=0;for(;a&&u<n.maxDepth&&i.length<n.maxComponents;){let p=cw(a);p&&!dw(p)&&rw(p,u,n,r)&&i.push(p),a=a.return,u++}}catch{let a={path:null,components:[]};return o&&hl.map.set(e,a),a}if(i.length===0){let a={path:null,components:[]};return o&&hl.map.set(e,a),a}let l={path:i.slice().reverse().map(a=>`<${a}>`).join(" "),components:i};return o&&hl.map.set(e,l),l}var ml={FunctionComponent:0,ClassComponent:1,IndeterminateComponent:2,HostRoot:3,HostPortal:4,HostComponent:5,HostText:6,Fragment:7,Mode:8,ContextConsumer:9,ContextProvider:10,ForwardRef:11,Profiler:12,SuspenseComponent:13,MemoComponent:14,SimpleMemoComponent:15,LazyComponent:16};function fw(e){if(!e||typeof e!="object")return null;let t=Object.keys(e),n=t.find(i=>i.startsWith("__reactFiber$"));if(n)return e[n]||null;let o=t.find(i=>i.startsWith("__reactInternalInstance$"));if(o)return e[o]||null;let r=t.find(i=>{if(!i.startsWith("__react"))return!1;let s=e[i];return s&&typeof s=="object"&&"_debugSource"in s});return r&&e[r]||null}function kl(e){if(!e.type||typeof e.type=="string")return null;if(typeof e.type=="object"||typeof e.type=="function"){let t=e.type;if(t.displayName)return t.displayName;if(t.name)return t.name}return null}function pw(e,t=50){let n=e,o=0;for(;n&&o<t;){if(n._debugSource)return{source:n._debugSource,componentName:kl(n)};if(n._debugOwner?._debugSource)return{source:n._debugOwner._debugSource,componentName:kl(n._debugOwner)};n=n.return,o++}return null}function hw(e){let t=e,n=0,o=50;for(;t&&n<o;){let r=t,i=["_debugSource","__source","_source","debugSource"];for(let s of i){let l=r[s];if(l&&typeof l=="object"&&"fileName"in l)return{source:l,componentName:kl(t)}}if(t.memoizedProps){let s=t.memoizedProps;if(s.__source&&typeof s.__source=="object"){let l=s.__source;if(l.fileName&&l.lineNumber)return{source:{fileName:l.fileName,lineNumber:l.lineNumber,columnNumber:l.columnNumber},componentName:kl(t)}}}t=t.return,n++}return null}var Mc=new Map;function mw(e){let t=e.tag,n=e.type,o=e.elementType;if(typeof n=="string"||n==null||typeof n=="function"&&n.prototype?.isReactComponent)return null;if((t===ml.FunctionComponent||t===ml.IndeterminateComponent)&&typeof n=="function")return n;if(t===ml.ForwardRef&&o){let r=o.render;if(typeof r=="function")return r}if((t===ml.MemoComponent||t===ml.SimpleMemoComponent)&&o){let r=o.type;if(typeof r=="function")return r}return typeof n=="function"?n:null}function gw(){let e=_w,t=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;if(t&&"H"in t)return{get:()=>t.H,set:o=>{t.H=o}};let n=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;if(n){let o=n.ReactCurrentDispatcher;if(o&&"current"in o)return{get:()=>o.current,set:r=>{o.current=r}}}return null}function yw(e,t){let n=e.split(`
`),o=[/source-location/,/\/dist\/index\./,/node_modules\//,/react-dom/,/react\.development/,/react\.production/,/chunk-[A-Z0-9]+/i,/\/_next\/static\/chunks\//,/\/\.vite\/deps\//,/\/_astro\//,/\/assets\/[^\s/]+[-.][\w-]{8,}\.m?js(?:[?:]|$)/,/react-stack-bottom-frame/,/react-reconciler/,/scheduler/,/<anonymous>/],r=/^\s*at\s+(?:.*?\s+\()?(.+?):(\d+):(\d+)\)?$/,i=/^[^@]*@(.+?):(\d+):(\d+)$/;for(let s of n){let l=s.trim();if(!l||o.some(u=>u.test(l)))continue;if(t){let u=t.replace(/^bound /,"").replace(/[.*+?^${}()|[\]\\]/g,"\\$&");if(!new RegExp(`(?:at (?:Object\\.)?|^)${u}(?: \\(|@| \\[)`).test(l))continue}let a=r.exec(l)||i.exec(l);if(a)return{fileName:a[1],line:parseInt(a[2],10),column:parseInt(a[3],10)}}return null}function xw(e){let t=e;return t=t.replace(/[?#].*$/,""),t=t.replace(/^turbopack:\/\/\/\[project\]\//,""),t=t.replace(/^webpack-internal:\/\/\/\.\//,""),t=t.replace(/^webpack-internal:\/\/\//,""),t=t.replace(/^webpack:\/\/\/\.\//,""),t=t.replace(/^webpack:\/\/\//,""),t=t.replace(/^turbopack:\/\/\//,""),t=t.replace(/^https?:\/\/[^/]+\//,""),t=t.replace(/^file:\/\/\//,"/"),t=t.replace(/^\([^)]+\)\/\.\//,""),t=t.replace(/^\.\//,""),t}function vw(e){let t=mw(e);if(!t)return null;if(Mc.has(t))return Mc.get(t);let n=gw();if(!n)return Mc.set(t,null),null;let o=n.get(),r=null;try{let i=new Proxy({},{get(){throw new Error("probe")}});n.set(i);try{t({})}catch(s){if(s instanceof Error&&s.message==="probe"&&s.stack){let l=yw(s.stack,t.name);l&&(r={fileName:xw(l.fileName),lineNumber:l.line,columnNumber:l.column,componentName:kl(e)||void 0})}}}finally{n.set(o)}return Mc.set(t,r),r}function ww(e,t=15){let n=e,o=0;for(;n&&o<t;){let r=vw(n);if(r)return r;n=n.return,o++}return null}function tf(e){let t=fw(e);if(!t)return{found:!1,reason:"no-fiber",isReactApp:!1,isProduction:!1};let n=pw(t);if(n||(n=hw(t)),n?.source)return{found:!0,source:{fileName:n.source.fileName,lineNumber:n.source.lineNumber,columnNumber:n.source.columnNumber,componentName:n.componentName||void 0},isReactApp:!0,isProduction:!1};let o=ww(t);return o?{found:!0,source:o,isReactApp:!0,isProduction:!1}:{found:!1,reason:"no-debug-source",isReactApp:!0,isProduction:!1}}function bw(e,t="path"){let{fileName:n,lineNumber:o,columnNumber:r}=e,i=`${n}:${o}`;return r!==void 0&&(i+=`:${r}`),t==="vscode"?`vscode://file${n.startsWith("/")?"":"/"}${i}`:i}function kw(e,t=10){let n=e,o=0;for(;n&&o<t;){let r=tf(n);if(r.found)return r;n=n.parentElement,o++}return tf(e)}var gl=[{value:"compact",label:"Compact"},{value:"standard",label:"Standard"},{value:"detailed",label:"Detailed"},{value:"forensic",label:"Forensic"}];function $c(e,t){let n=`## Page Feedback: ${e}
`,o=t?.replace(/[\r\n\t]+/g," ").trim();return o&&(n+=`**App:** ${o.replace(/[\\`*_\[\]<>]/g,"\\$&")}
`),n}function _g(e,t,n="standard",o={}){if(e.length===0)return"";let r=typeof window<"u"?`${window.innerWidth}\xD7${window.innerHeight}`:"unknown",i=$c(t,o.appName);return n==="forensic"?(i+=`
**Environment:**
`,i+=`- Viewport: ${r}
`,typeof window<"u"&&(i+=`- URL: ${window.location.href}
`,i+=`- User Agent: ${navigator.userAgent}
`,i+=`- Timestamp: ${new Date().toISOString()}
`,i+=`- Device Pixel Ratio: ${window.devicePixelRatio}
`),i+=`
---
`):n!=="compact"&&(i+=`**Viewport:** ${r}
`),i+=`
`,e.forEach((s,l)=>{n==="compact"?(i+=`${l+1}. **${s.element}**${s.sourceFile?` (${s.sourceFile})`:""}: ${s.comment}`,s.selectedText&&(i+=` (re: "${s.selectedText.slice(0,30)}${s.selectedText.length>30?"...":""}")`),i+=`
`):n==="forensic"?(i+=`### ${l+1}. ${s.element}
`,s.isMultiSelect&&s.fullPath&&(i+=`*Forensic data shown for first element of selection*
`),s.fullPath&&(i+=`**Full DOM Path:** ${s.fullPath}
`),s.cssClasses&&(i+=`**CSS Classes:** ${s.cssClasses}
`),s.boundingBox&&(i+=`**Position:** x:${Math.round(s.boundingBox.x)}, y:${Math.round(s.boundingBox.y)} (${Math.round(s.boundingBox.width)}\xD7${Math.round(s.boundingBox.height)}px)
`),i+=`**Annotation at:** ${s.x.toFixed(1)}% from left, ${Math.round(s.y)}px from top
`,s.selectedText&&(i+=`**Selected text:** "${s.selectedText}"
`),s.nearbyText&&!s.selectedText&&(i+=`**Context:** ${s.nearbyText.slice(0,100)}
`),s.computedStyles&&(i+=`**Computed Styles:** ${s.computedStyles}
`),s.accessibility&&(i+=`**Accessibility:** ${s.accessibility}
`),s.nearbyElements&&(i+=`**Nearby Elements:** ${s.nearbyElements}
`),s.sourceFile&&(i+=`**Source:** ${s.sourceFile}
`),s.reactComponents&&(i+=`**React:** ${s.reactComponents}
`),i+=`**Feedback:** ${s.comment}

`):(i+=`### ${l+1}. ${s.element}
`,i+=`**Location:** ${s.elementPath}
`,s.sourceFile&&(i+=`**Source:** ${s.sourceFile}
`),s.reactComponents&&(i+=`**React:** ${s.reactComponents}
`),n==="detailed"&&(s.cssClasses&&(i+=`**Classes:** ${s.cssClasses}
`),s.boundingBox&&(i+=`**Position:** ${Math.round(s.boundingBox.x)}px, ${Math.round(s.boundingBox.y)}px (${Math.round(s.boundingBox.width)}\xD7${Math.round(s.boundingBox.height)}px)
`)),s.selectedText&&(i+=`**Selected text:** "${s.selectedText}"
`),n==="detailed"&&s.nearbyText&&!s.selectedText&&(i+=`**Context:** ${s.nearbyText.slice(0,100)}
`),i+=`**Feedback:** ${s.comment}

`)}),i.trim()}function fg(e,t,n="markdown"){return n==="markdown"?t:[...new Set(e.map(o=>n==="source"?o.sourceFile:n==="classes"?o.cssClasses:o.attributes?.[n.attribute]).filter(o=>typeof o=="string"&&o.length>0))].join(`
`)}async function Cw(e){if(typeof window>"u")return!1;try{if(navigator.clipboard?.writeText)return await navigator.clipboard.writeText(e),!0}catch{}return Sw(e)}function Sw(e){let t=document.createElement("textarea"),n=document.activeElement;for(;n?.shadowRoot?.activeElement;)n=n.shadowRoot.activeElement;let o=n instanceof HTMLInputElement||n instanceof HTMLTextAreaElement?n:null,r=o&&o.selectionStart!==null?{start:o.selectionStart,end:o.selectionEnd,direction:o.selectionDirection}:null,i=document.getSelection(),s=i?Array.from({length:i.rangeCount},(l,a)=>i.getRangeAt(a).cloneRange()):[];try{return t.value=e,t.setAttribute("readonly",""),t.style.cssText="position:fixed;left:-9999px;top:0;opacity:0;pointer-events:none;",document.body.appendChild(t),t.focus({preventScroll:!0}),t.select(),t.setSelectionRange(0,e.length),document.execCommand("copy")}catch{return!1}finally{if(t.remove(),n instanceof HTMLElement&&n.isConnected&&(n.focus({preventScroll:!0}),o&&r&&o.setSelectionRange(r.start,r.end,r.direction)),i){i.removeAllRanges();for(let l of s)i.addRange(l)}}}function pg(e){if(!e)return e;try{let t=new URL(e,"http://agentation.invalid");return t.pathname+t.search+t.hash}catch{return e}}function hg(e,t,n=[]){let o=new Map,r=new Map(n.map(l=>[l.id,l])),i=!1;async function s(l,a){if(i||a.running||a.timer)return;let u=a.desired,p=t.get(l);if(!u&&!p){o.delete(l),t.delete(l);return}let _=u?JSON.stringify(u):void 0;if(!(u&&p&&a.synced===_)){a.running=!0;try{if(!u)await e.remove(p),t.delete(l),a.synced=void 0;else if(p)await e.update(p,u),a.synced=_;else{t.set(l,"");let m=await e.create(u);t.set(l,m.id),a.synced=_}a.retries=0,a.running=!1,!i&&o.get(l)===a&&s(l,a)}catch(m){if(a.running=!1,!i&&o.get(l)===a&&(console.warn("[Agentation] Failed to sync layout feedback:",m),t.get(l)&&a.retries<3)){let C=500*2**a.retries++;a.timer=ot(()=>{a.timer=void 0,s(l,a)},C)}}}}return{replace(l){let a=new Map(l.map(u=>[u.id,u]));for(let[u,p]of a){let _=o.get(u);if(!_){_={running:!1,retries:0},o.set(u,_);let m=[...r.values()].find(C=>C.kind===p.kind&&pg(C.url)===pg(p.url)&&(p.kind==="placement"?C.timestamp===p.timestamp&&C.element===p.element:C.element===p.element));m&&(t.set(u,m.id),r.delete(m.id))}JSON.stringify(_.desired)!==JSON.stringify(p)&&(_.retries=0,_.timer&&clearTimeout(_.timer),_.timer=void 0),_.desired=p}for(let[u,p]of o)a.has(u)||(p.desired=void 0),s(u,p)},forget(l){let a=o.get(l);a?.timer&&clearTimeout(a.timer),o.delete(l),t.delete(l)},dispose(){i=!0;for(let l of o.values())l.timer&&clearTimeout(l.timer)}}}function Ew(e,t,n,o){let r=!1,i,s,l=1e3,a,u=C=>{!r&&(C?.status==="resolved"||C?.status==="dismissed")&&o(C)},p=async()=>{if(r||a||!n())return;let C=new AbortController;a=C;let b=ot(()=>C.abort(),5e3);try{let I=await fetch(`${e}/sessions/${t}`,{signal:C.signal});if(!I.ok)return;let M=await I.json();!r&&!C.signal.aborted&&Array.isArray(M.annotations)&&M.annotations.forEach(u)}catch{}finally{clearTimeout(b),a===C&&(a=void 0)}},_=()=>{if(r)return;let C=new EventSource(`${e}/sessions/${t}/events`),b=()=>{l=1e3,p()},I=y=>{try{u(JSON.parse(y.data).payload)}catch{}},M=()=>{C.readyState!==EventSource.CLOSED||r||s!==void 0||(i?.(),s=ot(()=>{s=void 0,_()},l),l=Math.min(l*2,1e4))};C.addEventListener("open",b),C.addEventListener("annotation.updated",I),C.addEventListener("error",M),i=()=>{C.removeEventListener("open",b),C.removeEventListener("annotation.updated",I),C.removeEventListener("error",M),C.close()}};_();let m=kg(()=>{p()},1e4);return()=>{r=!0,i?.(),s!==void 0&&clearTimeout(s),clearInterval(m),a?.abort()}}var Mw=`.styles-module__surface___7qnpJ {
  padding: 0;
  width: var(--preview-width, 200px);
  max-width: calc(100vw - 24px);
  overflow: auto;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  border-radius: 12px;
  z-index: inherit;
  will-change: auto;
  transform: translateX(-50%);
  transition: left 200ms cubic-bezier(0.2, 0.8, 0.2, 1), top 200ms cubic-bezier(0.2, 0.8, 0.2, 1), transform 200ms cubic-bezier(0.2, 0.8, 0.2, 1), width 200ms cubic-bezier(0.2, 0.8, 0.2, 1), opacity 100ms ease-out, visibility 0s 200ms;
}
.styles-module__surface___7qnpJ[data-positioning] {
  transition: none;
}
.styles-module__surface___7qnpJ[data-direct-entry] *, .styles-module__surface___7qnpJ[data-direct-entry] *::before, .styles-module__surface___7qnpJ[data-direct-entry] *::after {
  transition: none !important;
}
.styles-module__surface___7qnpJ[data-state=preview], .styles-module__surface___7qnpJ[data-state=edit] {
  opacity: 1;
  visibility: visible;
  transition-delay: 0s;
}
.styles-module__surface___7qnpJ[data-state=edit], .styles-module__surface___7qnpJ[data-annotation-popup][data-state=hidden] {
  width: 280px;
  border-radius: 16px;
}
.styles-module__surface___7qnpJ[data-state=edit] {
  pointer-events: auto;
}
.styles-module__surface___7qnpJ[data-state=preview] {
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.08);
}
[data-agentation-theme=light] .styles-module__surface___7qnpJ[data-state=preview] {
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.12), 0 0 0 1px rgba(0, 0, 0, 0.06);
}

@media (prefers-reduced-motion: reduce) {
  .styles-module__surface___7qnpJ {
    transition: opacity 100ms ease-out, visibility 0s 100ms;
  }
}`,Lw={surface:"styles-module__surface___7qnpJ"},Nw=(0,Ln.forwardRef)(function({annotation:t,editing:n,exiting:o,restorePreview:r,editorProps:i,lightMode:s,scrollY:l,onExited:a},u){let p=(0,Ln.useRef)({annotation:t,editorProps:i}),_=t??p.current.annotation,m=t?i:p.current.editorProps,C=(0,Ln.useRef)(null),b=(0,Ln.useRef)(null),I=(0,Ln.useRef)(),M=(0,Ln.useRef)(l),y=n&&!o?"edit":t&&(!n||r)?"preview":"hidden",w=y==="preview"||!n;return(0,Ln.useLayoutEffect)(()=>{t&&(p.current={annotation:t,editorProps:i})},[t,i]),(0,Ln.useLayoutEffect)(()=>{let h=C.current;if(!h||!_)return;let g=y==="edit"&&(I.current!==_.id||h.dataset.state==="hidden"&&getComputedStyle(h).opacity==="0");g&&(h.dataset.directEntry="true");let A=()=>{let F=_.x/100*window.innerWidth,T=_.isFixed?_.y:_.y-l,Q=y==="preview"||!n,q=parseFloat(h.style.getPropertyValue("--preview-width"))||200,Z=Math.min(q,window.innerWidth-24),ce=Math.max(12,Math.min(window.innerWidth-Z-12,F-Z/2)),ee=Q?Z:Math.min(280,window.innerWidth-24),de=Math.min(Q?12:20,(window.innerWidth-ee)/2),he=T>window.innerHeight-(Q?101:290);h.style.left=`${Math.max(de,Math.min(window.innerWidth-ee-de,ce))}px`,h.style.right="auto",h.style.top=`${Math.max(12,Math.min(window.innerHeight-12,T+(he?-21:21)))}px`,h.style.bottom="auto",h.style.transform=he?"translateY(-100%)":"translateY(0)",h.style.maxHeight=`${Math.max(100,he?T-33:window.innerHeight-T-33)}px`},$=I.current!==_.id||M.current!==l||h.dataset.state==="hidden";$&&(h.dataset.positioning="true"),A(),($||g)&&h.getBoundingClientRect(),delete h.dataset.positioning,delete h.dataset.directEntry,h.dataset.state=y,h.inert=y!=="edit",I.current=_.id,M.current=l;let E=()=>{h.dataset.positioning="true",A(),h.getBoundingClientRect(),delete h.dataset.positioning};return window.addEventListener("resize",E),()=>window.removeEventListener("resize",E)},[_?.id,_?.x,_?.y,_?.isFixed,y,n,l,_?.comment]),(0,Ln.useLayoutEffect)(()=>{n&&!o&&b.current?.focus()},[n,o,_?.id]),sf(C,o,a),(0,Ln.useImperativeHandle)(u,()=>({shake(){C.current?.animate?.([{translate:"0px"},{translate:"-3px"},{translate:"3px"},{translate:"-2px"},{translate:"2px"},{translate:"0px"}],{duration:250}),b.current?.focus()}}),[]),!_||!m?null:(0,nf.jsx)("div",{ref:C,className:`${De.popup} ${Lw.surface} ${s?De.light:""}`,"data-feedback-toolbar":!0,"data-annotation-card":!0,"data-annotation-popup":n?"":void 0,"data-state":"hidden","aria-hidden":y==="hidden",onClick:h=>h.stopPropagation(),onKeyDownCapture:h=>{h.key!=="Escape"||h.nativeEvent.isComposing||!n||(h.preventDefault(),h.stopPropagation(),m.onCancel())},children:(0,nf.jsx)(Dg,{ref:b,...m,variant:"card",preview:w,resetOnPreview:!n,disabled:!n||o},_.id)})}),Iw=`@keyframes styles-module__markerIn___x4G8D {
  0% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.3);
  }
  100% {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
  }
}
@keyframes styles-module__markerOut___6VhQN {
  0% {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
  }
  100% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.3);
  }
}
@keyframes styles-module__renumberRoll___akV9B {
  0% {
    transform: translateX(-40%);
    opacity: 0;
  }
  100% {
    transform: translateX(0);
    opacity: 1;
  }
}
.styles-module__marker___9CKF7 {
  padding: 0;
  border: 0;
  box-sizing: border-box;
  font-family: inherit;
  line-height: 1;
  text-align: center;
  appearance: none;
  position: absolute;
  width: 22px;
  height: 22px;
  background: var(--agentation-color-blue);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.6875rem;
  font-weight: 600;
  transform: translate(-50%, -50%) scale(1);
  opacity: 1;
  cursor: pointer;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2), inset 0 0 0 1px rgba(0, 0, 0, 0.04);
  -webkit-user-select: none;
  user-select: none;
  will-change: transform, opacity;
  contain: layout style;
  z-index: 1;
}
.styles-module__marker___9CKF7 > * {
  pointer-events: none;
}
.styles-module__marker___9CKF7:focus-visible {
  outline: 2px solid var(--agentation-color-accent);
  outline-offset: 3px;
}
.styles-module__marker___9CKF7:hover, .styles-module__marker___9CKF7:focus-visible, .styles-module__marker___9CKF7.styles-module__previewVisible___imMag {
  z-index: 2;
}
.styles-module__marker___9CKF7:not(.styles-module__enter___8kI3q):not(.styles-module__exit___KBdR3):not(.styles-module__clearing___8rM7K):not(.styles-module__confirm___BtMvq) {
  transition: background-color 0.15s ease, transform 0.1s ease, z-index 0s 0.1s;
}
.styles-module__marker___9CKF7:not(.styles-module__enter___8kI3q):not(.styles-module__exit___KBdR3):not(.styles-module__clearing___8rM7K):not(.styles-module__confirm___BtMvq):hover, .styles-module__marker___9CKF7:not(.styles-module__enter___8kI3q):not(.styles-module__exit___KBdR3):not(.styles-module__clearing___8rM7K):not(.styles-module__confirm___BtMvq):focus-visible, .styles-module__marker___9CKF7:not(.styles-module__enter___8kI3q):not(.styles-module__exit___KBdR3):not(.styles-module__clearing___8rM7K):not(.styles-module__confirm___BtMvq).styles-module__previewVisible___imMag {
  transition-delay: 0s;
}
.styles-module__marker___9CKF7.styles-module__enter___8kI3q {
  animation: styles-module__markerIn___x4G8D 0.25s cubic-bezier(0.22, 1, 0.36, 1) both;
}
.styles-module__marker___9CKF7.styles-module__confirm___BtMvq {
  animation: styles-module__markerConfirm___RT4Sk 220ms ease-out both;
}
.styles-module__marker___9CKF7.styles-module__exit___KBdR3 {
  animation: styles-module__markerOut___6VhQN 0.2s ease-out both;
  pointer-events: none;
}
.styles-module__marker___9CKF7.styles-module__clearing___8rM7K {
  animation: styles-module__markerOut___6VhQN 0.15s ease-out both;
  pointer-events: none;
}
.styles-module__marker___9CKF7:not(.styles-module__enter___8kI3q):not(.styles-module__exit___KBdR3):not(.styles-module__clearing___8rM7K):not(.styles-module__confirm___BtMvq):hover {
  transform: translate(-50%, -50%) scale(1.1);
}
.styles-module__marker___9CKF7.styles-module__pending___BiY-U {
  background-color: var(--agentation-color-blue);
  cursor: default;
}
.styles-module__marker___9CKF7.styles-module__pending___BiY-U.styles-module__exit___KBdR3 {
  animation-duration: 150ms;
}
.styles-module__marker___9CKF7.styles-module__multiSelect___CPfTC {
  background-color: var(--agentation-color-green);
  width: 26px;
  height: 26px;
  border-radius: 6px;
  font-size: 0.75rem;
}
.styles-module__marker___9CKF7.styles-module__multiSelect___CPfTC.styles-module__pending___BiY-U {
  background-color: var(--agentation-color-green);
}
.styles-module__marker___9CKF7.styles-module__hovered___-mg2N {
  background-color: var(--agentation-color-red);
}

.styles-module__renumber___16lvD {
  display: block;
  animation: styles-module__renumberRoll___akV9B 0.2s ease-out;
}

@keyframes styles-module__markerConfirm___RT4Sk {
  0% {
    transform: translate(-50%, -50%) scale(1);
  }
  25% {
    transform: translate(-50%, -50%) scale(0.94);
  }
  65% {
    transform: translate(-50%, -50%) scale(1.06);
  }
  100% {
    transform: translate(-50%, -50%) scale(1);
  }
}
.styles-module__number___1JFu9 {
  display: block;
}

.styles-module__numberGlyph___qchdk {
  display: block;
  opacity: 1;
  transform: translateY(0);
  filter: blur(0);
  transition: opacity 140ms ease-out, transform 180ms cubic-bezier(0.22, 1, 0.36, 1), filter 140ms ease-out;
}

.styles-module__actionGlyph___AFRt0 {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  opacity: 0;
  transform: translateY(2px) scale(0.8) rotate(-12deg);
  filter: blur(1px);
  transition: opacity 120ms ease-out, transform 160ms cubic-bezier(0.22, 1, 0.36, 1), filter 120ms ease-out;
}

.styles-module__actionVisible___Kb--l .styles-module__numberGlyph___qchdk {
  opacity: 0;
  transform: translateY(-2px) scale(0.8);
  filter: blur(1px);
}
.styles-module__actionVisible___Kb--l .styles-module__actionGlyph___AFRt0 {
  opacity: 1;
  transform: translateY(0) scale(1) rotate(0);
  filter: blur(0);
}

.styles-module__plus___xslMP {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  opacity: 0;
  transform: rotate(-90deg) scale(0.6);
  filter: blur(1px);
  transition: opacity 100ms ease-out, transform 140ms ease-out, filter 100ms ease-out;
  pointer-events: none;
}

.styles-module__pending___BiY-U .styles-module__numberGlyph___qchdk {
  opacity: 0;
  transform: translateY(5px);
  filter: blur(2px);
}
.styles-module__pending___BiY-U .styles-module__plus___xslMP {
  opacity: 1;
  transform: rotate(0) scale(1);
  filter: blur(0);
}

@media (prefers-reduced-motion: reduce) {
  .styles-module__marker___9CKF7.styles-module__enter___8kI3q, .styles-module__marker___9CKF7.styles-module__exit___KBdR3, .styles-module__marker___9CKF7.styles-module__clearing___8rM7K, .styles-module__marker___9CKF7.styles-module__confirm___BtMvq {
    animation-duration: 1ms;
    animation-delay: 0ms !important;
  }
  .styles-module__numberGlyph___qchdk, .styles-module__actionGlyph___AFRt0, .styles-module__plus___xslMP {
    transition: opacity 100ms ease-out;
    transform: none;
    filter: none;
  }
  .styles-module__pending___BiY-U .styles-module__numberGlyph___qchdk, .styles-module__pending___BiY-U .styles-module__plus___xslMP,
  .styles-module__actionVisible___Kb--l .styles-module__numberGlyph___qchdk, .styles-module__actionVisible___Kb--l .styles-module__actionGlyph___AFRt0 {
    transform: none;
    filter: none;
  }
}`,en={marker:"styles-module__marker___9CKF7",previewVisible:"styles-module__previewVisible___imMag",enter:"styles-module__enter___8kI3q",exit:"styles-module__exit___KBdR3",clearing:"styles-module__clearing___8rM7K",confirm:"styles-module__confirm___BtMvq",markerIn:"styles-module__markerIn___x4G8D",markerConfirm:"styles-module__markerConfirm___RT4Sk",markerOut:"styles-module__markerOut___6VhQN",pending:"styles-module__pending___BiY-U",multiSelect:"styles-module__multiSelect___CPfTC",hovered:"styles-module__hovered___-mg2N",renumber:"styles-module__renumber___16lvD",renumberRoll:"styles-module__renumberRoll___akV9B",number:"styles-module__number___1JFu9",numberGlyph:"styles-module__numberGlyph___qchdk",actionGlyph:"styles-module__actionGlyph___AFRt0",actionVisible:"styles-module__actionVisible___Kb--l",plus:"styles-module__plus___xslMP"},mg=(0,Kn.memo)(function({annotation:t,pending:n=!1,globalIndex:o,layerIndex:r,layerSize:i,isExiting:s,isClearing:l,isAnimated:a,isNew:u,isHovered:p,isRemoving:_,onRemoveComplete:m,isEditingAny:C,renumberFrom:b,markerClickBehavior:I,onHoverEnter:M,onEnterComplete:y,onHoverLeave:w,onClick:h,onContextMenu:g}){let[A,$]=(0,Kn.useState)(a),E=(0,Kn.useRef)(n),[F,T]=(0,Kn.useState)(!1),Q=E.current&&!n&&A&&!F;(0,Kn.useLayoutEffect)(()=>{s&&$(!1)},[s]);let q=(0,Kn.useRef)(null),Z=(0,Kn.useRef)({action:!1,delete:!1}),ce=p&&!C,ee=ce&&I==="delete";(0,Kn.useLayoutEffect)(()=>{_||(Z.current={action:ce,delete:ee})},[_,ce,ee]);let de=_?Z.current.action:ce,he=_?Z.current.delete:ee;sf(q,_,()=>m(t.id));let bt=t.isMultiSelect,Ae=bt?"var(--agentation-color-green)":"var(--agentation-color-accent)",Ke=l?en.clearing:s||_?en.exit:Q?en.confirm:!a&&!A?en.enter:"",Oe=l?`${Math.min(r*20,120)}ms`:_||n||Q?"0ms":s?`${(i-1-r)*20}ms`:`${u?0:r*20}ms`;return(0,Lo.jsxs)("button",{ref:q,type:"button","aria-label":n?"Pending annotation":`${I==="delete"?"Delete":"Edit"} annotation ${o+1}: ${t.element}`,disabled:n||s||_||l,tabIndex:n||C?-1:0,className:`${en.marker} ${n?en.pending:""} ${bt?en.multiSelect:""} ${Ke} ${!n&&de?en.actionVisible:""} ${he?en.hovered:""} ${p&&!C&&!_?en.previewVisible:""}`,"data-annotation-marker":n?void 0:"","data-annotation-pending":n?"":void 0,style:{left:`${t.x}%`,top:t.y,backgroundColor:he?void 0:Ae,animationDelay:Oe},onAnimationEnd:ft=>{ft.target===ft.currentTarget&&(Ke===en.enter||Ke===en.confirm)&&($(!0),n||T(!0),n||y(t.id))},onMouseOver:()=>{n||M(t)},onMouseOut:ft=>{let Gt=ft.relatedTarget;(!(Gt instanceof Node)||!ft.currentTarget.contains(Gt))&&w(t.id)},onFocus:ft=>{!n&&ft.currentTarget.matches(":focus-visible")&&M(t)},onBlur:()=>w(t.id),onClick:ft=>{ft.stopPropagation(),!n&&!s&&!_&&h(t,ft.currentTarget)},onContextMenu:g?ft=>{I==="delete"&&(ft.preventDefault(),ft.stopPropagation(),!n&&!s&&!_&&g(t,ft.currentTarget))}:void 0,children:[(0,Lo.jsx)("span",{className:`${en.number} ${b!==null&&o>=b?en.renumber:""}`,"aria-hidden":"true",children:(0,Lo.jsx)("span",{className:en.numberGlyph,children:o+1})},o),(0,Lo.jsx)("span",{className:en.actionGlyph,"aria-hidden":"true",children:I==="delete"?(0,Lo.jsx)(X2,{size:bt?18:16}):(0,Lo.jsx)(K2,{size:16})}),E.current&&(0,Lo.jsx)("span",{className:en.plus,"aria-hidden":"true",children:(0,Lo.jsx)(F2,{size:12})})]})}),Rw=`.styles-module__switchContainer___Ka-AB {
  display: flex;
  align-items: center;
  position: relative;
  padding: 2px;
  width: 24px;
  height: 16px;
  border-radius: 8px;
  background-color: #cdcdcd;
  transition: background-color 0.15s, opacity 0.15s;
}
[data-agentation-theme=dark] .styles-module__switchContainer___Ka-AB {
  background-color: #484848;
}
.styles-module__switchContainer___Ka-AB:has(.styles-module__switchInput___kYDSD:checked) {
  background-color: var(--agentation-color-blue);
}
.styles-module__switchContainer___Ka-AB:has(.styles-module__switchInput___kYDSD:disabled) {
  opacity: 0.3;
}

.styles-module__switchInput___kYDSD {
  position: absolute;
  z-index: 1;
  inset: 0;
  border-radius: inherit;
  opacity: 0;
  cursor: pointer;
}
.styles-module__switchInput___kYDSD:disabled {
  cursor: not-allowed;
}

.styles-module__switchThumb___4sCPH {
  border-radius: 50%;
  width: 12px;
  height: 12px;
  background-color: #fff;
  transition: transform 0.15s;
}
.styles-module__switchContainer___Ka-AB[data-checked] .styles-module__switchThumb___4sCPH {
  transform: translateX(8px);
}`,j_={switchContainer:"styles-module__switchContainer___Ka-AB",switchInput:"styles-module__switchInput___kYDSD",switchThumb:"styles-module__switchThumb___4sCPH"},H_=({className:e="",checked:t,onChange:n,...o})=>(0,Cl.jsxs)("div",{className:`${j_.switchContainer} ${e}`,"data-checked":t?"":void 0,children:[(0,Cl.jsx)("input",{className:j_.switchInput,checked:t,onChange:n,type:"checkbox",...o}),(0,Cl.jsx)("div",{className:j_.switchThumb})]}),$w=`.styles-module__checkboxContainer___joqZk {
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  border: 1px solid rgba(26, 26, 26, 0.2);
  border-radius: 4px;
  width: 14px;
  height: 14px;
  background-color: #fff;
  transition: background-color 0.2s ease;
}
[data-agentation-theme=dark] .styles-module__checkboxContainer___joqZk {
  border-color: rgba(255, 255, 255, 0.2);
  background-color: #252525;
}
.styles-module__checkboxContainer___joqZk:has(.styles-module__checkboxInput___ECzzO:checked) {
  background-color: #1a1a1a;
}
[data-agentation-theme=dark] .styles-module__checkboxContainer___joqZk:has(.styles-module__checkboxInput___ECzzO:checked) {
  background-color: #fff;
}

.styles-module__checkboxInput___ECzzO {
  position: absolute;
  z-index: 1;
  inset: -1px;
  border-radius: inherit;
  opacity: 0;
  cursor: pointer;
}

.styles-module__checkboxCheck___fUXpr {
  color: #fafafa;
}
[data-agentation-theme=dark] .styles-module__checkboxCheck___fUXpr {
  color: #1a1a1a;
}

.styles-module__checkboxCheckPath___cDyh8 {
  stroke-dasharray: 9.29px;
  stroke-dashoffset: 9.29px;
  color: #fafafa;
  transition: stroke-dashoffset 0.1s ease;
}
[data-agentation-theme=dark] .styles-module__checkboxCheckPath___cDyh8 {
  color: #1a1a1a;
}
.styles-module__checkboxContainer___joqZk[data-checked] .styles-module__checkboxCheckPath___cDyh8 {
  transition-duration: 0.2s;
  stroke-dashoffset: 0;
}`,Lc={checkboxContainer:"styles-module__checkboxContainer___joqZk",checkboxInput:"styles-module__checkboxInput___ECzzO",checkboxCheck:"styles-module__checkboxCheck___fUXpr",checkboxCheckPath:"styles-module__checkboxCheckPath___cDyh8"},Tw=({className:e="",checked:t,onChange:n,...o})=>(0,Zi.jsxs)("div",{className:`${Lc.checkboxContainer} ${e}`,"data-checked":t?"":void 0,children:[(0,Zi.jsx)("input",{className:Lc.checkboxInput,type:"checkbox",checked:t,onChange:n,...o}),(0,Zi.jsx)("svg",{className:Lc.checkboxCheck,width:"14",height:"14",viewBox:"0 0 14 14",fill:"none",children:(0,Zi.jsx)("path",{className:Lc.checkboxCheckPath,d:"M3.94 7L6.13 9.19L10.5 4.81",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})})]}),Pw=`.styles-module__container___w8eAF {
  display: flex;
  align-items: center;
  height: 24px;
}

.styles-module__label___J5mxE {
  padding-inline: 8px 2px;
  line-height: 20px;
  font-size: 13px;
  letter-spacing: -0.15px;
  color: rgba(26, 26, 26, 0.5);
  -webkit-user-select: none;
  user-select: none;
  cursor: pointer;
}
[data-agentation-theme=dark] .styles-module__label___J5mxE {
  color: rgba(255, 255, 255, 0.5);
}`,gg={container:"styles-module__container___w8eAF",label:"styles-module__label___J5mxE"},yg=({className:e="",label:t,tooltip:n,checked:o,onChange:r,...i})=>{let s=(0,qg.useId)();return(0,es.jsxs)("div",{className:`${gg.container} ${e}`,...i,children:[(0,es.jsx)(Tw,{id:s,onChange:r,checked:o}),(0,es.jsx)("label",{className:gg.label,htmlFor:s,children:t}),n&&(0,es.jsx)(ii,{content:n})]})},Dw=`@keyframes styles-module__cycleTextIn___VBNTi {
  0% {
    opacity: 0;
    transform: translateY(-6px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}
@keyframes styles-module__scaleIn___QpQ8E {
  from {
    opacity: 0;
    transform: scale(0.85);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes styles-module__mcpPulse___5Q3Jj {
  0% {
    box-shadow: 0 0 0 0 color-mix(in srgb, var(--agentation-color-green) 50%, transparent);
  }
  70% {
    box-shadow: 0 0 0 6px color-mix(in srgb, var(--agentation-color-green) 0%, transparent);
  }
  100% {
    box-shadow: 0 0 0 0 color-mix(in srgb, var(--agentation-color-green) 0%, transparent);
  }
}
@keyframes styles-module__mcpPulseError___VHxhx {
  0% {
    box-shadow: 0 0 0 0 color-mix(in srgb, var(--agentation-color-red) 50%, transparent);
  }
  70% {
    box-shadow: 0 0 0 6px color-mix(in srgb, var(--agentation-color-red) 0%, transparent);
  }
  100% {
    box-shadow: 0 0 0 0 color-mix(in srgb, var(--agentation-color-red) 0%, transparent);
  }
}
@keyframes styles-module__themeIconIn___qUWMV {
  0% {
    opacity: 0;
    transform: scale(0.8) rotate(-30deg);
  }
  100% {
    opacity: 1;
    transform: scale(1) rotate(0deg);
  }
}
.styles-module__settingsPanel___qNkn- :where(button, a, input, select, textarea):focus-visible {
  outline: 2px solid var(--agentation-color-accent);
  outline-offset: 2px;
}
.styles-module__settingsPanel___qNkn- {
  position: absolute;
  right: 5px;
  bottom: calc(100% + 0.5rem);
  z-index: 1;
  overflow: hidden;
  background: #1c1c1c;
  border-radius: 16px;
  padding: 12px 0;
  width: 253px;
  max-width: calc(100vw - 20px);
  cursor: default;
  opacity: 1;
  box-shadow: 0 1px 8px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(0, 0, 0, 0.04);
  transition: background-color 0.25s ease, box-shadow 0.25s ease;
}
.styles-module__settingsPanel___qNkn-::before, .styles-module__settingsPanel___qNkn-::after {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  width: 16px;
  z-index: 2;
  pointer-events: none;
}
.styles-module__settingsPanel___qNkn-::before {
  left: 0;
  background: linear-gradient(to right, #1c1c1c 0%, transparent 100%);
}
.styles-module__settingsPanel___qNkn-::after {
  right: 0;
  background: linear-gradient(to left, #1c1c1c 0%, transparent 100%);
}
.styles-module__settingsPanel___qNkn- .styles-module__settingsHeader___Fn1DP,
.styles-module__settingsPanel___qNkn- .styles-module__settingsBrand___OoKlM,
.styles-module__settingsPanel___qNkn- .styles-module__settingsVersion___rXmL9,
.styles-module__settingsPanel___qNkn- .styles-module__settingsSection___n5V-4,
.styles-module__settingsPanel___qNkn- .styles-module__settingsLabel___VCVOQ,
.styles-module__settingsPanel___qNkn- .styles-module__cycleButton___XMBx3,
.styles-module__settingsPanel___qNkn- .styles-module__cycleDot___zgSXY,
.styles-module__settingsPanel___qNkn- .styles-module__dropdownButton___mKHe8,
.styles-module__settingsPanel___qNkn- .styles-module__sliderLabel___6K5v1,
.styles-module__settingsPanel___qNkn- .styles-module__slider___v5z-c,
.styles-module__settingsPanel___qNkn- .styles-module__themeToggle___3imlT {
  transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease;
}
.styles-module__settingsPanel___qNkn- {
  opacity: 0;
  transform: translateY(var(--panel-offset-y, 4px)) scale(0.98);
  transform-origin: var(--panel-origin, bottom right);
  filter: blur(2px);
  pointer-events: none;
  visibility: hidden;
  transition: opacity 120ms cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 120ms cubic-bezier(0.25, 0.46, 0.45, 0.94), filter 120ms cubic-bezier(0.25, 0.46, 0.45, 0.94);
}
.styles-module__settingsPanel___qNkn-[data-panel-present=true] {
  visibility: visible;
}
.styles-module__settingsPanel___qNkn-[data-panel-open=true] {
  opacity: 1;
  transform: translateY(0) scale(1);
  filter: blur(0);
  pointer-events: auto;
  transition-duration: 160ms;
}
@media (prefers-reduced-motion: reduce) {
  .styles-module__settingsPanel___qNkn- {
    transition: none;
    transform: none;
    filter: none;
  }
}
.styles-module__settingsPanel___qNkn-.styles-module__below___Vpv-k {
  --panel-offset-y: -4px;
  --panel-origin: top right;
}
[data-agentation-theme=dark] .styles-module__settingsPanel___qNkn- {
  background: #1a1a1a;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.08);
}
[data-agentation-theme=dark] .styles-module__settingsPanel___qNkn- .styles-module__settingsLabel___VCVOQ {
  color: rgba(255, 255, 255, 0.6);
}
[data-agentation-theme=dark] .styles-module__settingsPanel___qNkn- .styles-module__settingsOption___JoyH- {
  color: rgba(255, 255, 255, 0.85);
}
[data-agentation-theme=dark] .styles-module__settingsPanel___qNkn- .styles-module__settingsOption___JoyH-:hover {
  background: rgba(255, 255, 255, 0.1);
}
[data-agentation-theme=dark] .styles-module__settingsPanel___qNkn- .styles-module__settingsOption___JoyH-.styles-module__selected___k1-Vq {
  background: rgba(255, 255, 255, 0.15);
  color: #fff;
}

.styles-module__settingsPanelContainer___5it-H {
  overflow: visible;
  position: relative;
  display: flex;
  padding: 0 16px;
}

.styles-module__settingsPage___BMn-3 {
  min-width: 100%;
  flex-basis: 0;
  flex-shrink: 0;
  transition: transform 0.2s ease, opacity 0.2s ease;
  transition-delay: 0s;
  opacity: 1;
}

.styles-module__settingsPage___BMn-3.styles-module__slideLeft___qUvW4 {
  transform: translateX(-24px);
  opacity: 0;
  pointer-events: none;
}

.styles-module__automationsPage___N7By0 {
  position: absolute;
  top: 0;
  left: 24px;
  width: 100%;
  height: 100%;
  padding: 0 16px 4px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s ease, opacity 0.2s ease;
  opacity: 0;
  pointer-events: none;
}

.styles-module__automationsPage___N7By0.styles-module__slideIn___uXDSu {
  transform: translateX(-24px);
  opacity: 1;
  pointer-events: auto;
}

.styles-module__settingsHeader___Fn1DP {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 24px;
}

.styles-module__settingsBrand___OoKlM {
  display: flex;
  align-items: center;
  font-size: 0.8125rem;
  font-weight: 500;
  letter-spacing: -0.0094em;
  color: #bbb;
  text-decoration: none;
}

.styles-module__settingsVersion___rXmL9 {
  font-size: 11px;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.4);
  margin-left: 6px;
  letter-spacing: -0.0094em;
}

.styles-module__themeToggle___3imlT {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  margin-left: auto;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: rgba(255, 255, 255, 0.4);
  transition: background-color 0.15s ease, color 0.15s ease;
  cursor: pointer;
}
.styles-module__themeToggle___3imlT:hover {
  background: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.8);
}
[data-agentation-theme=light] .styles-module__themeToggle___3imlT {
  color: rgba(0, 0, 0, 0.4);
}
[data-agentation-theme=light] .styles-module__themeToggle___3imlT:hover {
  background: rgba(0, 0, 0, 0.06);
  color: rgba(0, 0, 0, 0.7);
}

.styles-module__themeIconWrapper___pyaYa {
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  width: 20px;
  height: 20px;
}

.styles-module__themeIcon___w7lAm {
  display: flex;
  align-items: center;
  justify-content: center;
  animation: styles-module__themeIconIn___qUWMV 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

.styles-module__settingsSectionGrow___eZTRw {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.styles-module__settingsRow___y-tDE {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 24px;
}
.styles-module__settingsRow___y-tDE.styles-module__settingsRowMarginTop___uLpGb {
  margin-top: 8px;
}

.styles-module__settingsRowDisabled___ydl3Q .styles-module__settingsLabel___VCVOQ {
  color: rgba(255, 255, 255, 0.2);
}
[data-agentation-theme=light] .styles-module__settingsRowDisabled___ydl3Q .styles-module__settingsLabel___VCVOQ {
  color: rgba(0, 0, 0, 0.2);
}

.styles-module__settingsLabel___VCVOQ {
  display: flex;
  align-items: center;
  column-gap: 2px;
  line-height: 20px;
  font-size: 13px;
  font-weight: 400;
  letter-spacing: -0.15px;
  color: rgba(255, 255, 255, 0.5);
}
[data-agentation-theme=light] .styles-module__settingsLabel___VCVOQ {
  color: rgba(0, 0, 0, 0.5);
}

.styles-module__cycleButton___XMBx3 {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0;
  border: none;
  background: transparent;
  font-size: 0.8125rem;
  font-weight: 500;
  color: #fff;
  cursor: pointer;
  letter-spacing: -0.0094em;
}
[data-agentation-theme=light] .styles-module__cycleButton___XMBx3 {
  color: rgba(0, 0, 0, 0.85);
}
.styles-module__cycleButton___XMBx3:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.styles-module__cycleButtonText___mbbnD {
  display: inline-block;
  animation: styles-module__cycleTextIn___VBNTi 0.2s ease-out;
}

.styles-module__cycleDots___ehp6i {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.styles-module__cycleDot___zgSXY {
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.3);
  transform: scale(0.667);
  transition: background-color 0.25s ease-out, transform 0.25s ease-out;
}
.styles-module__cycleDot___zgSXY.styles-module__active___dpAhM {
  background: #fff;
  transform: scale(1);
}
[data-agentation-theme=light] .styles-module__cycleDot___zgSXY {
  background: rgba(0, 0, 0, 0.2);
}
[data-agentation-theme=light] .styles-module__cycleDot___zgSXY.styles-module__active___dpAhM {
  background: rgba(0, 0, 0, 0.7);
}

.styles-module__colorOptions___pbxZx {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 6px;
  height: 26px;
}

.styles-module__colorOption___Co955 {
  padding: 0;
  position: relative;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  background-color: #fff;
  cursor: pointer;
}
[data-agentation-theme=dark] .styles-module__colorOption___Co955 {
  background-color: #1a1a1a;
}
.styles-module__colorOption___Co955::before, .styles-module__colorOption___Co955::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background-color: var(--swatch);
  transition: opacity 0.2s, transform 0.2s;
}
@supports (color: color(display-p3 0 0 0)) {
  .styles-module__colorOption___Co955::before, .styles-module__colorOption___Co955::after {
    --color: var(--swatch-p3);
  }
}
.styles-module__colorOption___Co955::after {
  z-index: -1;
  transform: scale(1.2);
  opacity: 0;
}
.styles-module__colorOption___Co955.styles-module__selected___k1-Vq::before {
  transform: scale(0.8);
}
.styles-module__colorOption___Co955.styles-module__selected___k1-Vq::after {
  opacity: 1;
}

.styles-module__settingsNavLink___uYIwM {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 24px;
  padding: 0;
  border: none;
  background: transparent;
  font-family: inherit;
  line-height: 20px;
  font-size: 13px;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.5);
  transition: color 0.15s ease;
  cursor: pointer;
}
.styles-module__settingsNavLink___uYIwM:hover {
  color: rgba(255, 255, 255, 0.9);
}
.styles-module__settingsNavLink___uYIwM svg {
  color: rgba(255, 255, 255, 0.4);
  transition: color 0.15s ease;
}
.styles-module__settingsNavLink___uYIwM:hover svg {
  color: #fff;
}
[data-agentation-theme=light] .styles-module__settingsNavLink___uYIwM {
  color: rgba(0, 0, 0, 0.5);
}
[data-agentation-theme=light] .styles-module__settingsNavLink___uYIwM:hover {
  color: rgba(0, 0, 0, 0.8);
}
[data-agentation-theme=light] .styles-module__settingsNavLink___uYIwM svg {
  color: rgba(0, 0, 0, 0.25);
}
[data-agentation-theme=light] .styles-module__settingsNavLink___uYIwM:hover svg {
  color: rgba(0, 0, 0, 0.8);
}

.styles-module__settingsNavLinkRight___XBUzC {
  display: flex;
  align-items: center;
  gap: 6px;
}

.styles-module__settingsBackButton___fflll {
  display: flex;
  align-items: center;
  gap: 4px;
  height: 24px;
  border: none;
  background: transparent;
  font-family: inherit;
  line-height: 20px;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: -0.15px;
  color: #fff;
  cursor: pointer;
  transition: transform 0.12s cubic-bezier(0.32, 0.72, 0, 1);
}
.styles-module__settingsBackButton___fflll svg {
  opacity: 0.4;
  flex-shrink: 0;
  transition: opacity 0.15s ease, transform 0.18s cubic-bezier(0.32, 0.72, 0, 1);
}
.styles-module__settingsBackButton___fflll:hover svg {
  opacity: 1;
}
[data-agentation-theme=light] .styles-module__settingsBackButton___fflll {
  color: rgba(0, 0, 0, 0.85);
  border-bottom-color: rgba(0, 0, 0, 0.08);
}

.styles-module__automationHeader___Avra9 {
  display: flex;
  align-items: center;
  gap: 0.125rem;
  font-size: 0.8125rem;
  font-weight: 400;
  color: #fff;
}
[data-agentation-theme=light] .styles-module__automationHeader___Avra9 {
  color: rgba(0, 0, 0, 0.85);
}

.styles-module__automationDescription___vFTmJ {
  font-size: 0.6875rem;
  font-weight: 300;
  color: rgba(255, 255, 255, 0.5);
  margin-top: 2px;
  line-height: 14px;
}
[data-agentation-theme=light] .styles-module__automationDescription___vFTmJ {
  color: rgba(0, 0, 0, 0.5);
}

.styles-module__learnMoreLink___cG7OI {
  color: rgba(255, 255, 255, 0.8);
  text-decoration-line: underline;
  text-decoration-style: dotted;
  text-decoration-color: rgba(255, 255, 255, 0.2);
  text-underline-offset: 2px;
  transition: color 0.15s ease;
}
.styles-module__learnMoreLink___cG7OI:hover {
  color: #fff;
}
[data-agentation-theme=light] .styles-module__learnMoreLink___cG7OI {
  color: rgba(0, 0, 0, 0.6);
  text-decoration-color: rgba(0, 0, 0, 0.2);
}
[data-agentation-theme=light] .styles-module__learnMoreLink___cG7OI:hover {
  color: rgba(0, 0, 0, 0.85);
}

.styles-module__autoSendContainer___VpkXk {
  display: flex;
  align-items: center;
}

.styles-module__autoSendLabel___ngNdC {
  padding-inline-end: 8px;
  font-size: 11px;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.4);
  transition: color 0.15s, opacity 0.15s;
  cursor: pointer;
}
.styles-module__autoSendLabel___ngNdC.styles-module__active___dpAhM {
  color: #66b8ff;
  color: color(display-p3 0.4 0.72 1);
}
[data-agentation-theme=light] .styles-module__autoSendLabel___ngNdC {
  color: rgba(0, 0, 0, 0.4);
}
[data-agentation-theme=light] .styles-module__autoSendLabel___ngNdC.styles-module__active___dpAhM {
  color: var(--agentation-color-blue);
}
.styles-module__autoSendLabel___ngNdC.styles-module__disabled___9AZYS {
  opacity: 0.3;
  cursor: not-allowed;
}

.styles-module__mcpStatusDot___8AMxP {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}
.styles-module__mcpStatusDot___8AMxP.styles-module__connecting___QEO1r {
  background-color: var(--agentation-color-yellow);
  animation: styles-module__mcpPulse___5Q3Jj 1.5s infinite;
}
.styles-module__mcpStatusDot___8AMxP.styles-module__connected___WyFkx {
  background-color: var(--agentation-color-green);
  animation: styles-module__mcpPulse___5Q3Jj 2.5s ease-in-out infinite;
}
.styles-module__mcpStatusDot___8AMxP.styles-module__disconnected___mvmvQ {
  background-color: var(--agentation-color-red);
  animation: styles-module__mcpPulseError___VHxhx 2s infinite;
}

.styles-module__mcpNavIndicator___auBHI {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}
.styles-module__mcpNavIndicator___auBHI.styles-module__connected___WyFkx {
  background-color: var(--agentation-color-green);
  animation: styles-module__mcpPulse___5Q3Jj 2.5s ease-in-out infinite;
}
.styles-module__mcpNavIndicator___auBHI.styles-module__connecting___QEO1r {
  background-color: var(--agentation-color-yellow);
  animation: styles-module__mcpPulse___5Q3Jj 1.5s ease-in-out infinite;
}

.styles-module__webhookUrlInput___WDDDC {
  display: block;
  width: 100%;
  flex: 1;
  min-height: 60px;
  box-sizing: border-box;
  margin-top: 11px;
  padding: 8px 10px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.03);
  font-family: inherit;
  font-size: 0.75rem;
  font-weight: 400;
  color: #fff;
  outline: none;
  resize: none;
  user-select: text;
  transition: border-color 0.15s ease, background-color 0.15s ease, box-shadow 0.15s ease;
}
.styles-module__webhookUrlInput___WDDDC::placeholder {
  color: rgba(255, 255, 255, 0.3);
}
.styles-module__webhookUrlInput___WDDDC:focus {
  border-color: rgba(255, 255, 255, 0.3);
  background: rgba(255, 255, 255, 0.08);
}
[data-agentation-theme=light] .styles-module__webhookUrlInput___WDDDC {
  border-color: rgba(0, 0, 0, 0.1);
  background: rgba(0, 0, 0, 0.03);
  color: rgba(0, 0, 0, 0.85);
}
[data-agentation-theme=light] .styles-module__webhookUrlInput___WDDDC::placeholder {
  color: rgba(0, 0, 0, 0.3);
}
[data-agentation-theme=light] .styles-module__webhookUrlInput___WDDDC:focus {
  border-color: rgba(0, 0, 0, 0.25);
  background: rgba(0, 0, 0, 0.05);
}

[data-agentation-theme=light] .styles-module__settingsPanel___qNkn- {
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08), 0 4px 16px rgba(0, 0, 0, 0.06), 0 0 0 1px rgba(0, 0, 0, 0.04);
}
[data-agentation-theme=light] .styles-module__settingsPanel___qNkn-::before {
  background: linear-gradient(to right, #fff 0%, transparent 100%);
}
[data-agentation-theme=light] .styles-module__settingsPanel___qNkn-::after {
  background: linear-gradient(to left, #fff 0%, transparent 100%);
}
[data-agentation-theme=light] .styles-module__settingsPanel___qNkn- .styles-module__settingsHeader___Fn1DP {
  border-bottom-color: rgba(0, 0, 0, 0.08);
}
[data-agentation-theme=light] .styles-module__settingsPanel___qNkn- .styles-module__settingsBrand___OoKlM {
  color: #333;
}
[data-agentation-theme=light] .styles-module__settingsPanel___qNkn- .styles-module__settingsVersion___rXmL9 {
  color: rgba(0, 0, 0, 0.4);
}
[data-agentation-theme=light] .styles-module__settingsPanel___qNkn- .styles-module__settingsSection___n5V-4 {
  border-top-color: rgba(0, 0, 0, 0.08);
}
[data-agentation-theme=light] .styles-module__settingsPanel___qNkn- .styles-module__settingsLabel___VCVOQ {
  color: rgba(0, 0, 0, 0.5);
}
[data-agentation-theme=light] .styles-module__settingsPanel___qNkn- .styles-module__cycleButton___XMBx3 {
  color: rgba(0, 0, 0, 0.85);
}
[data-agentation-theme=light] .styles-module__settingsPanel___qNkn- .styles-module__cycleDot___zgSXY {
  background: rgba(0, 0, 0, 0.2);
}
[data-agentation-theme=light] .styles-module__settingsPanel___qNkn- .styles-module__cycleDot___zgSXY.styles-module__active___dpAhM {
  background: rgba(0, 0, 0, 0.7);
}
[data-agentation-theme=light] .styles-module__settingsPanel___qNkn- .styles-module__dropdownButton___mKHe8 {
  color: rgba(0, 0, 0, 0.85);
}
[data-agentation-theme=light] .styles-module__settingsPanel___qNkn- .styles-module__dropdownButton___mKHe8:hover {
  background: rgba(0, 0, 0, 0.05);
}

.styles-module__checkboxField___ZrSqv:not(:first-child) {
  margin-top: 8px;
}

.styles-module__divider___h6Yux {
  margin-block: 8px;
  width: 100%;
  height: 1px;
  background-color: rgba(26, 26, 26, 0.07);
}
[data-agentation-theme=dark] .styles-module__divider___h6Yux {
  background-color: rgba(255, 255, 255, 0.07);
}`,ae={settingsPanel:"styles-module__settingsPanel___qNkn-",settingsHeader:"styles-module__settingsHeader___Fn1DP",settingsBrand:"styles-module__settingsBrand___OoKlM",settingsVersion:"styles-module__settingsVersion___rXmL9",settingsSection:"styles-module__settingsSection___n5V-4",settingsLabel:"styles-module__settingsLabel___VCVOQ",cycleButton:"styles-module__cycleButton___XMBx3",cycleDot:"styles-module__cycleDot___zgSXY",dropdownButton:"styles-module__dropdownButton___mKHe8",sliderLabel:"styles-module__sliderLabel___6K5v1",slider:"styles-module__slider___v5z-c",themeToggle:"styles-module__themeToggle___3imlT",below:"styles-module__below___Vpv-k",settingsOption:"styles-module__settingsOption___JoyH-",selected:"styles-module__selected___k1-Vq",settingsPanelContainer:"styles-module__settingsPanelContainer___5it-H",settingsPage:"styles-module__settingsPage___BMn-3",slideLeft:"styles-module__slideLeft___qUvW4",automationsPage:"styles-module__automationsPage___N7By0",slideIn:"styles-module__slideIn___uXDSu",themeIconWrapper:"styles-module__themeIconWrapper___pyaYa",themeIcon:"styles-module__themeIcon___w7lAm",themeIconIn:"styles-module__themeIconIn___qUWMV",settingsSectionGrow:"styles-module__settingsSectionGrow___eZTRw",settingsRow:"styles-module__settingsRow___y-tDE",settingsRowMarginTop:"styles-module__settingsRowMarginTop___uLpGb",settingsRowDisabled:"styles-module__settingsRowDisabled___ydl3Q",cycleButtonText:"styles-module__cycleButtonText___mbbnD",cycleTextIn:"styles-module__cycleTextIn___VBNTi",cycleDots:"styles-module__cycleDots___ehp6i",active:"styles-module__active___dpAhM",colorOptions:"styles-module__colorOptions___pbxZx",colorOption:"styles-module__colorOption___Co955",settingsNavLink:"styles-module__settingsNavLink___uYIwM",settingsNavLinkRight:"styles-module__settingsNavLinkRight___XBUzC",settingsBackButton:"styles-module__settingsBackButton___fflll",automationHeader:"styles-module__automationHeader___Avra9",automationDescription:"styles-module__automationDescription___vFTmJ",learnMoreLink:"styles-module__learnMoreLink___cG7OI",autoSendContainer:"styles-module__autoSendContainer___VpkXk",autoSendLabel:"styles-module__autoSendLabel___ngNdC",disabled:"styles-module__disabled___9AZYS",mcpStatusDot:"styles-module__mcpStatusDot___8AMxP",connecting:"styles-module__connecting___QEO1r",mcpPulse:"styles-module__mcpPulse___5Q3Jj",connected:"styles-module__connected___WyFkx",disconnected:"styles-module__disconnected___mvmvQ",mcpPulseError:"styles-module__mcpPulseError___VHxhx",mcpNavIndicator:"styles-module__mcpNavIndicator___auBHI",webhookUrlInput:"styles-module__webhookUrlInput___WDDDC",checkboxField:"styles-module__checkboxField___ZrSqv",divider:"styles-module__divider___h6Yux",scaleIn:"styles-module__scaleIn___QpQ8E"},Bw=(0,Sr.memo)(function({settings:t,onSettingsChange:n,isDarkMode:o,onToggleTheme:r,isDevMode:i,connectionStatus:s,endpoint:l,onExited:a,isOpen:u,toolbarNearBottom:p,settingsPage:_,onSettingsPageChange:m,onHideToolbar:C}){let{ref:b}=Og(u,{keepMounted:!0,onExited:a}),I=(0,Sr.useRef)(null),M=(0,Sr.useRef)(null),y=(0,Sr.useRef)(!1);(0,Sr.useLayoutEffect)(()=>{!u||!y.current||(y.current=!1,(_==="automations"?M:I).current?.focus())},[u,_]);let w=o?"Switch to light mode":"Switch to dark mode";return(0,ie.jsx)("div",{className:`${ae.settingsPanel} ${p?ae.below:""}`,style:p?{bottom:"auto",top:"calc(100% + 0.5rem)"}:void 0,"data-agentation-settings-panel":!0,ref:h=>{b.current=h,h?.toggleAttribute("inert",!u)},role:"group","aria-label":"Feedback settings","aria-hidden":!u,children:(0,ie.jsxs)("div",{className:ae.settingsPanelContainer,children:[(0,ie.jsxs)("div",{className:`${ae.settingsPage} ${_==="automations"?ae.slideLeft:""}`,ref:h=>{h?.toggleAttribute("inert",_!=="main")},"aria-hidden":_!=="main",children:[(0,ie.jsxs)("div",{className:ae.settingsHeader,children:[(0,ie.jsx)("a",{className:ae.settingsBrand,href:"https://agentation.com",target:"_blank",rel:"noopener noreferrer","aria-label":"Agentation",children:"Agentation"}),(0,ie.jsxs)("p",{className:ae.settingsVersion,children:["v","3.1.2"]}),(0,ie.jsx)("button",{className:ae.themeToggle,onClick:r,title:w,"aria-label":w,children:(0,ie.jsx)("span",{className:ae.themeIconWrapper,children:(0,ie.jsx)("span",{className:ae.themeIcon,children:o?(0,ie.jsx)(G2,{size:20}):(0,ie.jsx)(q2,{size:20})},o?"sun":"moon")})})]}),(0,ie.jsx)("div",{className:ae.divider}),(0,ie.jsxs)("div",{className:ae.settingsSection,children:[(0,ie.jsxs)("div",{className:ae.settingsRow,children:[(0,ie.jsxs)("div",{className:ae.settingsLabel,children:["Output Detail",(0,ie.jsx)(ii,{content:"Controls how much detail is included in the copied output"})]}),(0,ie.jsxs)("button",{className:ae.cycleButton,onClick:()=>{let g=(gl.findIndex(A=>A.value===t.outputDetail)+1)%gl.length;n({outputDetail:gl[g].value})},children:[(0,ie.jsx)("span",{className:ae.cycleButtonText,children:gl.find(h=>h.value===t.outputDetail)?.label},t.outputDetail),(0,ie.jsx)("span",{className:ae.cycleDots,children:gl.map(h=>(0,ie.jsx)("span",{className:`${ae.cycleDot} ${t.outputDetail===h.value?ae.active:""}`},h.value))})]})]}),(0,ie.jsxs)("div",{className:`${ae.settingsRow} ${ae.settingsRowMarginTop} ${i?"":ae.settingsRowDisabled}`,children:[(0,ie.jsxs)("div",{className:ae.settingsLabel,children:["React Components",(0,ie.jsx)(ii,{content:i?"Include React component names in annotations":"Disabled \u2014 production builds minify component names, making detection unreliable. Use in development mode."})]}),(0,ie.jsx)(H_,{"aria-label":"React Components",checked:i&&t.reactEnabled,onChange:h=>n({reactEnabled:h.target.checked}),disabled:!i})]}),(0,ie.jsxs)("div",{className:`${ae.settingsRow} ${ae.settingsRowMarginTop}`,children:[(0,ie.jsxs)("div",{className:ae.settingsLabel,children:["Hide Until Restart",(0,ie.jsx)(ii,{content:"Hides the toolbar until you open a new tab"})]}),(0,ie.jsx)(H_,{"aria-label":"Hide Until Restart",checked:!1,onChange:h=>{h.target.checked&&C()}})]})]}),(0,ie.jsx)("div",{className:ae.divider}),(0,ie.jsxs)("div",{className:ae.settingsSection,children:[(0,ie.jsx)("div",{className:`${ae.settingsLabel} ${ae.settingsLabelMarker}`,children:"Marker Color"}),(0,ie.jsx)("div",{className:ae.colorOptions,children:wl.map(h=>(0,ie.jsx)("button",{className:`${ae.colorOption} ${t.annotationColorId===h.id?ae.selected:""}`,style:{"--swatch":h.srgb,"--swatch-p3":h.p3},onClick:()=>n({annotationColorId:h.id}),title:h.label,"aria-label":h.label,type:"button"},h.id))})]}),(0,ie.jsx)("div",{className:ae.divider}),(0,ie.jsxs)("div",{className:ae.settingsSection,children:[(0,ie.jsx)(yg,{className:"checkbox-field",label:"Clear on copy/send",checked:t.autoClearAfterCopy,onChange:h=>n({autoClearAfterCopy:h.target.checked}),tooltip:"Automatically clear annotations after copying"}),(0,ie.jsx)(yg,{className:ae.checkboxField,label:"Block page interactions",checked:t.blockInteractions,onChange:h=>n({blockInteractions:h.target.checked})})]}),(0,ie.jsx)("div",{className:ae.divider}),(0,ie.jsxs)("button",{className:ae.settingsNavLink,ref:I,onClick:h=>{y.current=h.detail===0,h.currentTarget.blur(),m("automations")},children:[(0,ie.jsx)("span",{children:"Manage MCP & Webhooks"}),(0,ie.jsxs)("span",{className:ae.settingsNavLinkRight,children:[l&&s!=="disconnected"&&(0,ie.jsx)("span",{className:`${ae.mcpNavIndicator} ${ae[s]}`}),(0,ie.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:(0,ie.jsx)("path",{d:"M7.5 12.5L12 8L7.5 3.5",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})})]})]})]}),(0,ie.jsxs)("div",{className:`${ae.settingsPage} ${ae.automationsPage} ${_==="automations"?ae.slideIn:""}`,ref:h=>{h?.toggleAttribute("inert",_!=="automations")},"aria-hidden":_!=="automations",children:[(0,ie.jsxs)("button",{className:ae.settingsBackButton,ref:M,"aria-label":"Back to settings",onClick:h=>{y.current=h.detail===0,h.currentTarget.blur(),m("main")},children:[(0,ie.jsx)(J2,{size:16}),(0,ie.jsx)("span",{children:"Manage MCP & Webhooks"})]}),(0,ie.jsx)("div",{className:ae.divider}),(0,ie.jsxs)("div",{className:ae.settingsSection,children:[(0,ie.jsxs)("div",{className:ae.settingsRow,children:[(0,ie.jsxs)("span",{className:ae.automationHeader,children:["MCP Connection",(0,ie.jsx)(ii,{content:"Connect via Model Context Protocol to let AI agents like Claude Code receive annotations in real-time."})]}),l&&(0,ie.jsx)("div",{className:`${ae.mcpStatusDot} ${ae[s]}`,title:s==="connected"?"Connected":s==="connecting"?"Connecting...":"Disconnected"})]}),(0,ie.jsxs)("p",{className:ae.automationDescription,style:{paddingBottom:6},children:["MCP connection allows agents to receive and act on annotations."," ",(0,ie.jsx)("a",{href:"https://agentation.com/mcp",target:"_blank",rel:"noopener noreferrer",className:ae.learnMoreLink,children:"Learn more"})]})]}),(0,ie.jsx)("div",{className:ae.divider}),(0,ie.jsxs)("div",{className:`${ae.settingsSection} ${ae.settingsSectionGrow}`,children:[(0,ie.jsxs)("div",{className:ae.settingsRow,children:[(0,ie.jsxs)("span",{className:ae.automationHeader,children:["Webhooks",(0,ie.jsx)(ii,{content:"Send annotation data to any URL endpoint when annotations change. Useful for custom integrations."})]}),(0,ie.jsxs)("div",{className:ae.autoSendContainer,children:[(0,ie.jsx)("label",{htmlFor:"agentation-auto-send",className:`${ae.autoSendLabel} ${t.webhooksEnabled?ae.active:""} ${t.webhookUrl?"":ae.disabled}`,children:"Auto-Send"}),(0,ie.jsx)(H_,{id:"agentation-auto-send",checked:t.webhooksEnabled,onChange:h=>n({webhooksEnabled:h.target.checked}),disabled:!t.webhookUrl})]})]}),(0,ie.jsx)("p",{className:ae.automationDescription,children:"The webhook URL will receive live annotation changes and annotation data."}),(0,ie.jsx)("textarea",{className:ae.webhookUrlInput,placeholder:"Webhook URL","aria-label":"Webhook URL",value:t.webhookUrl,onKeyDown:h=>h.stopPropagation(),onChange:h=>n({webhookUrl:h.target.value})})]})]})]})})});function Aw({x:e,y:t,elementName:n,reactComponents:o}){let r=(0,zc.useRef)(null);return(0,zc.useLayoutEffect)(()=>{let i=r.current;if(!i)return;let s=()=>{let l=i.offsetWidth,a=i.offsetHeight;i.style.left=`${Math.max(8,Math.min(e,window.innerWidth-l-8))}px`;let u=t-a-8;i.style.top=`${Math.max(8,Math.min(u,window.innerHeight-a-8))}px`};return s(),window.addEventListener("resize",s),()=>window.removeEventListener("resize",s)},[e,t,n,o]),(0,Sl.jsxs)("div",{ref:r,className:`${j.hoverTooltip} ${j.enter}`,children:[o&&(0,Sl.jsx)("div",{className:j.hoverReactPath,children:o}),(0,Sl.jsx)("div",{className:j.hoverElementName,children:n})]})}var Ow=`@charset "UTF-8";
/* Reset box-model and set borders */
/* ============================================ */
*,
::before,
::after {
  border-width: 0;
  border-style: solid;
  box-sizing: border-box;
}

/* Document */
/* ============================================ */
/**
 * 1. Correct line height in all browsers.
 * 2. Prevent adjustments of font size after orientation changes in iOS.
 * 3. Remove gray overlay on links for iOS.
 * 4. Render kerning consistently in all browsers.
 * 5. Correct font smoothing for macOS.
 */
:host {
  /* Inherited properties cross the shadow boundary, so a host page's
     text-transform, letter-spacing or font would otherwise restyle the UI. */
  font: 400 16px/1.5 system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  font-variant: normal;
  color: initial;
  letter-spacing: normal;
  word-spacing: normal;
  text-transform: none;
  text-align: start;
  text-indent: 0;
  text-shadow: none;
  white-space: normal;
  direction: ltr;
  writing-mode: horizontal-tb;
  hyphens: manual;
  word-break: normal;
  overflow-wrap: normal;
  tab-size: 8;
  list-style: none;
  quotes: initial;
  caret-color: auto;
  user-select: auto;
  -webkit-text-fill-color: initial;
  -webkit-text-stroke: 0;
  text-rendering: auto;
  -webkit-text-size-adjust: 100%; /* 2 */
  -webkit-tap-highlight-color: transparent; /* 3 */
  font-feature-settings: "kern"; /* 4 */
  -webkit-font-feature-settings: "kern"; /* 5 */
  -moz-font-feature-settings: "kern"; /* 5 */
  -webkit-font-smoothing: antialiased; /* 5 */
  -moz-osx-font-smoothing: grayscale; /* 5 */
}

/* Vertical rhythm */
/* ============================================ */
p,
table,
blockquote,
address,
pre,
iframe,
form,
figure,
dl {
  margin: 0;
}

/* Headings */
/* ============================================ */
h1,
h2,
h3,
h4,
h5,
h6 {
  margin: 0;
  font-size: inherit;
  font-weight: inherit;
}

/* Lists (enumeration) */
/* ============================================ */
ul,
ol,
menu {
  list-style: none;
  margin: 0;
  padding: 0;
}

/* Lists (definition) */
/* ============================================ */
dd {
  margin-left: 0;
}

/* Grouping content */
/* ============================================ */
/**
 * 1. Add the correct box sizing in Firefox.
 * 2. Show the overflow in Edge and IE.
 */
hr {
  clear: both;
  margin: 0;
  border-top-width: 1px;
  height: 0; /* 1 */
  box-sizing: content-box; /* 1 */
  overflow: visible; /* 2 */
  color: inherit;
}

/**
 * 1. Correct the inheritance and scaling of font size in all browsers.
 * 2. Correct the odd \`em\` font sizing in all browsers.
 * 3. Wrap lines by default instead of overflow.
 */
pre {
  font-family: inherit; /* 1 */
  font-size: inherit; /* 2 */
  white-space: pre-line; /* 3 */
}

address {
  font-style: inherit;
}

/* Text-level semantics */
/* ============================================ */
/**
 * Remove the gray background on active links in IE 10.
 */
a {
  background-color: transparent;
  text-decoration: none;
  color: inherit;
}

/**
 * 1. Remove the bottom border in Chrome 57-
 * 2. Add the correct text decoration in Chrome, Edge, IE, Opera, and Safari.
 */
abbr[title] {
  border-bottom: none; /* 1 */
  text-decoration: none; /* 2 */
}

/**
 * Add the correct font weight in Chrome, Edge, and Safari.
 */
b,
strong {
  font-weight: bolder;
}

/**
 * 1. Correct the inheritance and scaling of font size in all browsers.
 * 2. Correct the odd \`em\` font sizing in all browsers.
 */
code,
kbd,
samp {
  font-family: "Menlo", "Monaco", "Consolas", "Courier New", monospace; /* 1 */
  font-size: inherit; /* 2 */
}

/**
 * Add the correct font size in all browsers.
 */
small {
  font-size: 80%;
}

/**
 * Prevent \`sub\` and \`sup\` elements from affecting the line height in all browsers.
 */
sub,
sup {
  position: relative;
  vertical-align: baseline;
  line-height: 0;
  font-size: 75%;
}

sub {
  bottom: -0.25em;
}

sup {
  top: -0.5em;
}

/* Replaced content */
/* ============================================ */
/**
 * Prevent vertical alignment issues.
 */
svg,
img,
embed,
object,
iframe {
  vertical-align: bottom;
}

/*
 * 1. Remove image default bottom space.
 * 2. Prevent image from overflowing the container.
 */
img {
  display: block;
  max-width: 100%;
}

/**
 * Prevent alignment issues on Safari.
 */
@supports (background: -webkit-named-image(i)) {
  svg {
    will-change: transform;
  }
}
/* Forms */
/* ============================================ */
/**
 * Reset form fields to make them styleable.
 * 1. Make form elements stylable across systems iOS especially.
 * 2. Inherit text-transform from parent.
 */
button,
input,
optgroup,
select,
textarea {
  -webkit-appearance: none; /* 1 */
  appearance: none;
  border-radius: 0;
  margin: 0;
  padding: 0;
  background: transparent;
  vertical-align: middle;
  text-align: inherit;
  text-transform: inherit; /* 2 */
  font: inherit;
  color: inherit;
}

/**
 * Correct cursors for clickable elements.
 */
button,
[type=button],
[type=reset],
[type=submit] {
  cursor: pointer;
}

button:disabled,
[type=button]:disabled,
[type=reset]:disabled,
[type=submit]:disabled {
  cursor: default;
}

/**
 * Clickable labels and selects.
 */
select,
label {
  cursor: pointer;
}

/**
 * Improve outlines for Firefox and unify style with input elements & buttons.
 */
:-moz-focusring {
  outline: auto;
}

select:disabled {
  opacity: inherit;
}

/**
 * 1. Remove padding.
 */
option {
  padding: 0; /* 1 */
}

/**
 * Reset to invisible
 */
fieldset {
  margin: 0;
  padding: 0;
  min-width: 0;
}

legend {
  display: contents;
  padding: 0;
}

/**
 * Add the correct vertical alignment in Chrome, Firefox, and Opera.
 */
progress {
  vertical-align: baseline;
}

/**
 * Remove the default vertical scrollbar in IE 10+.
 */
textarea {
  overflow: auto;
}

/**
 * Remove increment and decrement buttons in Chrome.
 */
[type=number]::-webkit-inner-spin-button,
[type=number]::-webkit-outer-spin-button {
  -webkit-appearance: none;
}

/**
 * Correct the outline style in Safari.
 */
[type=search] {
  outline-offset: -2px;
}

/**
 * Remove the inner padding in Chrome and Safari on macOS.
 */
[type=search]::-webkit-search-decoration {
  -webkit-appearance: none;
}

/*
 * Remove the \u2018X\u2019 from Chrome and Safari.
 */
[type=search]::-webkit-search-decoration,
[type=search]::-webkit-search-cancel-button,
[type=search]::-webkit-search-results-button,
[type=search]::-webkit-search-results-decoration {
  display: none;
}

/**
 * 1. Hide file input completely.
 * 2. Remove selected file text.
 * 3. Set cursor to pointer for all browsers.
 */
[type=file] {
  opacity: 0; /* 1 */
  font-size: 0; /* 2 */
  cursor: pointer; /* 3 */
}

/**
	* Fix appearance for Firefox
	*/
[type=number] {
  -moz-appearance: textfield;
}

/**
 * Set cursor to pointer for all browsers.
 */
[type=range] {
  cursor: pointer;
}

/**
 * Reset slider thumbs to make them styleable.
 */
[type=range]::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
}

[type=range]::-moz-range-thumb {
  -moz-appearance: none;
  appearance: none;
  border-width: 0;
  border-radius: 0;
  background-color: transparent;
}

/* Interactive */
/* ============================================ */
/*
 * Add the correct display in Edge, IE 10+, and Firefox.
 */
details {
  display: block;
}

/*
 * Add the correct display in all browsers.
 */
summary {
  display: list-item;
}

/*
 * Remove outline for editable content.
 */
[contenteditable]:focus {
  outline: auto;
}

/* Tables */
/* ============================================ */
/**
1. Correct table border color inheritance in all Chrome and Safari.
*/
table {
  border-color: inherit; /* 1 */
  border-collapse: collapse;
}

caption {
  text-align: left;
}

td,
th {
  vertical-align: top;
  padding: 0;
}

th {
  text-align: left;
  font-weight: inherit;
}

/* Misc */
/* ============================================ */
/*
 * Make placeholder style consistent across all browsers.
 */
::placeholder {
  color: #999;
  opacity: 1;
}

/*
 * Hide focus outline but keep it visible for Windows High Contrast Mode.
 */
:focus {
  outline-style: solid;
  outline-color: transparent;
}

/*
 * Hide input arrow when used with datalist.
 */
::-webkit-calendar-picker-indicator {
  display: none !important;
}`,zw=[Ow,nx,$g,$w,yv,tx,Oc,Iw,Mw,Pw,Dw,Rw].join(`
`);function Nc(e,t="filtered",n){let{name:o,path:r}=Ji(e,n);if(t==="off")return{name:o,elementName:o,path:r,reactComponents:null};let i=uw(e,{mode:t});return{name:i.path?`${i.path} ${o}`:o,elementName:o,path:r,reactComponents:i.path}}var xg=!1,U_={outputDetail:"standard",autoClearAfterCopy:!1,annotationColorId:"blue",blockInteractions:!0,reactEnabled:!0,markerClickBehavior:"edit",webhookUrl:"",webhooksEnabled:!0},vg=e=>{if(!e||!e.trim())return!1;try{let t=new URL(e.trim());return t.protocol==="http:"||t.protocol==="https:"}catch{return!1}},Fw={compact:"off",standard:"filtered",detailed:"smart",forensic:"all"},Cr=e=>e.metaKey||e.ctrlKey,wl=[{id:"indigo",label:"Indigo",srgb:"#6155F5",p3:"color(display-p3 0.38 0.33 0.96)"},{id:"blue",label:"Blue",srgb:"#0088FF",p3:"color(display-p3 0.00 0.53 1.00)"},{id:"cyan",label:"Cyan",srgb:"#00C3D0",p3:"color(display-p3 0.00 0.76 0.82)"},{id:"green",label:"Green",srgb:"#34C759",p3:"color(display-p3 0.20 0.78 0.35)"},{id:"yellow",label:"Yellow",srgb:"#FFCC00",p3:"color(display-p3 1.00 0.80 0.00)"},{id:"orange",label:"Orange",srgb:"#FF8D28",p3:"color(display-p3 1.00 0.55 0.16)"},{id:"red",label:"Red",srgb:"#FF383C",p3:"color(display-p3 1.00 0.22 0.24)"}],Ww=[...wl.map(e=>`
    [data-agentation-accent="${e.id}"] {
      --agentation-color-accent: ${e.srgb};
    }
    @supports (color: color(display-p3 0 0 0)) {
      [data-agentation-accent="${e.id}"] {
        --agentation-color-accent: ${e.p3};
      }
    }
  `),`:host {
    ${wl.map(e=>`--agentation-color-${e.id}: ${e.srgb};`).join(`
`)}
  }`,`@supports (color: color(display-p3 0 0 0)) {
    :host {
      ${wl.map(e=>`--agentation-color-${e.id}: ${e.p3};`).join(`
`)}
    }
  }`].join("");function Y_(e){let t=e;for(let o=Bn(t.ownerDocument);o;o=Bn(t.ownerDocument))t=o;let n=t;for(;n&&n!==document.body;){let r=window.getComputedStyle(n).position;if(r==="fixed"||r==="sticky")return!0;n=n.parentElement}return!1}function yl(e){return e.kind!=="placement"&&e.kind!=="rearrange"&&e.status!=="resolved"&&e.status!=="dismissed"}function Ic(e){let t=tf(e),n=t.found?t:kw(e);if(n.found&&n.source)return bw(n.source,"path")}function Jg(e={}){let t=D2(e.useHashLocation??!1),n=(0,S.useState)(!1),o=O2(e.portalContainer);return o?(0,Ng.createPortal)((0,Kg.createElement)(jw,{...e,key:e.useHashLocation?t:void 0,pathname:t,activeState:n,portalHost:o}),o):null}function jw({pathname:e,activeState:t,portalHost:n,useHashLocation:o=!1,appName:r,enableKeyboardShortcuts:i=!0,identifyingAttributes:s=rf,copyFormat:l="markdown",onOpenSource:a,portalContainer:u,demoAnnotations:p,demoDelay:_=1e3,enableDemoMode:m=!1,onAnnotationAdd:C,onAnnotationDelete:b,onAnnotationUpdate:I,onAnnotationsClear:M,onCopy:y,onSubmit:w,copyToClipboard:h=!0,endpoint:g,sessionId:A,onSessionCreated:$,webhookUrl:E,className:F}){let[T,Q]=t,[,q]=(0,S.useState)(0),[Z]=(0,S.useState)(()=>C2(document,()=>q(f=>f+1)));(0,S.useEffect)(()=>(Z.start(),()=>Z.stop()),[Z]);let ce=typeof l=="object"?l.attribute:void 0,ee=(0,S.useMemo)(()=>ce?[...s,ce]:s,[s,ce]),de=(0,S.useRef)(!0);(0,S.useLayoutEffect)(()=>(de.current=!0,()=>{de.current=!1}),[]);let he=(0,S.useCallback)(f=>o?B2(JSON.stringify([g,e]),f):f(),[g,e,o]),bt=(0,S.useRef)(new Map),Ae=(0,S.useRef)(new Set),Ke=f=>yl(f)&&!Ae.current.has(f.id),Oe=async(...f)=>{let x=await cg(...f),k=f[2],L=k.id;if(L&&(bt.current.set(L,x.id),Ae.current.has(L)&&Ae.current.add(x.id)),!o){let D=new URL(k.url||window.location.href).pathname,R=kr(D).find(B=>B.id===L);try{if(Ae.current.has(L))await Ec(f[0],x.id);else if(R&&R.comment!==k.comment)return await F_(f[0],x.id,{comment:R.comment}),{...x,comment:R.comment}}catch(B){console.warn("[Agentation] Failed to apply changes made during sync:",B)}}return x},ft=f=>o?{...f,annotations:f.annotations.filter(x=>!Ae.current.has(x.id)&&A2(x.url||f.url,e,window.location.origin))}:f,Gt=(0,S.useRef)(e);Gt.current=e;let xn=(f,x,k,L=e)=>{let D=y2(f,kr(L),x,bt.current).filter(Ke);L===Gt.current&&de.current&&Jn(D),A_(L,D,k)},[Re,Jn]=(0,S.useState)([]),[Io,Ko]=(0,S.useState)(!0),[Jo,Ro]=(0,S.useState)(()=>Kv()),[$o,To]=(0,S.useState)(!1);(0,S.useLayoutEffect)(()=>{bg()},[]);let Bt=(0,S.useRef)(null),Zn=(0,S.useRef)(null),ho=(0,S.useRef)(null),Nr=(0,S.useRef)(null),An=(0,S.useRef)(!1),Po=(0,S.useRef)(!1),J=(0,S.useRef)(!1);(0,S.useLayoutEffect)(()=>{T&&An.current?(An.current=!1,ho.current?.querySelector("button:not(:disabled)")?.focus()):!T&&Po.current&&(Po.current=!1,Zn.current?.focus())},[T]),(0,S.useEffect)(()=>{let f=k=>{let L=Bt.current;L&&k.composedPath().includes(L)&&k.stopPropagation()},x=["mousedown","click","pointerdown"];return x.forEach(k=>n.addEventListener(k,f)),()=>{x.forEach(k=>n.removeEventListener(k,f))}},[n]);let[pe,Ne]=(0,S.useState)(!1),[Se,we]=(0,S.useState)(!1),[Je,Fe]=(0,S.useState)(null),[Qe,Ue]=(0,S.useState)({x:0,y:0}),[Y,N]=(0,S.useState)(null),[P,W]=(0,S.useState)(!1),U=H0(),te=H0(),[ne,X]=(0,S.useState)("idle"),[ue,be]=(0,S.useState)(!1),Te=(0,S.useRef)(new Set),it=(0,S.useRef)(new Set),at=(0,S.useRef)(),Ze=(0,S.useCallback)(()=>{!Te.current.size&&!at.current&&be(!1)},[]);(0,S.useEffect)(()=>()=>clearTimeout(at.current),[]);let[We,Ie]=(0,S.useState)(null),[yt,mt]=(0,S.useState)(null),[ct,Pe]=(0,S.useState)([]),[et,pt]=(0,S.useState)(null),dt=(0,S.useRef)(null);(0,S.useEffect)(()=>()=>{dt.current&&clearTimeout(dt.current)},[]);let[le,Nn]=(0,S.useState)(null),vn=(0,S.useRef)(null),nn=(0,S.useRef)(!1),[mo,Do]=(0,S.useState)(!1);(0,S.useLayoutEffect)(()=>{if(le||!vn.current)return;let f=vn.current;if(vn.current=null,Y)return;(T&&f.isConnected&&!f.disabled?f:Zn.current)?.focus({preventScroll:!0})},[le,T,Y]);let[eo,On]=(0,S.useState)(null),[is,ss]=(0,S.useState)([]),[Ir,gf]=(0,S.useState)(0),[yf,xf]=(0,S.useState)(!1),[st,f1]=(0,S.useState)(!1),[zn,vf]=(0,S.useState)(!1),[on,Rr]=(0,S.useState)(!1),[p1,wf]=(0,S.useState)("main"),[bf,jc]=(0,S.useState)(!1),[Ve,Hc]=(0,S.useState)(!1),[$r,ls]=(0,S.useState)(!1),[Be,Bo]=(0,S.useState)([]),[di,Tr]=(0,S.useState)(null),Uc=(0,S.useRef)(!1),[xt,kf]=(0,S.useState)(!1),[Cf,Yc]=(0,S.useState)(!1),[Sf,h1]=(0,S.useState)(1),[Ef,mb]=(0,S.useState)("new-page"),[rn,Ll]=(0,S.useState)(""),[m1,g1]=(0,S.useState)(!1),[me,go]=(0,S.useState)(null),Qc=(0,S.useRef)(!1),Vc=(0,S.useRef)({rearrange:null,placements:[]}),Pr=(0,S.useRef)({rearrange:null,placements:[]}),[y1,Mf]=(0,S.useState)(0),[x1,v1]=(0,S.useState)(0),[ui,Lf]=(0,S.useState)([]),[_i,Nf]=(0,S.useState)(null),If=(0,S.useRef)({designPlacements:Be,rearrangeState:me,blankCanvas:xt,wireframePurpose:rn});If.current={designPlacements:Be,rearrangeState:me,blankCanvas:xt,wireframePurpose:rn};let fi=(0,S.useRef)({placements:ui,rearrange:_i}),as=(0,S.useRef)(new Set),Nl=(0,S.useRef)(new Set),to=(0,S.useRef)(null),pi=(0,S.useRef)(),Rf=Ve&&T&&!$r&&xt;(0,S.useEffect)(()=>{if(Rf){Yc(!1);let f=Tc(()=>{Yc(!0)});return()=>cancelAnimationFrame(f)}else Yc(!1)},[Rf]);let Xc=(0,S.useRef)(new Map),Gc=(0,S.useRef)([]),qc=(0,S.useRef)(new Map),Dr=(0,S.useRef)(null),[Fn,Kc]=(0,S.useState)(!1),[no,w1]=(0,S.useState)([]),Jc=(0,S.useRef)(no);Jc.current=no;let[$f,gb]=(0,S.useState)(null),Zc=(0,S.useRef)(null),yb=(0,S.useRef)(!1),xb=(0,S.useRef)([]),vb=(0,S.useRef)(0),wb=(0,S.useRef)(null),bb=(0,S.useRef)(null),kb=(0,S.useRef)(1),[ed,Tf]=(0,S.useState)(!1),hi=(0,S.useRef)(null),[wn,Zo]=(0,S.useState)([]),cs=(0,S.useRef)(!1),sn=()=>{jc(!0)},b1=()=>{jc(!1)},Pf=()=>{ed||(hi.current=ot(()=>Tf(!0),850))},Df=()=>{hi.current&&(clearTimeout(hi.current),hi.current=null),Tf(!1),b1()};(0,S.useEffect)(()=>()=>{hi.current&&clearTimeout(hi.current)},[]);let[tt,k1]=(0,S.useState)(()=>{try{let f=JSON.parse(localStorage.getItem("feedback-toolbar-settings")??"");return{...U_,...f,annotationColorId:wl.find(x=>x.id===f.annotationColorId)?f.annotationColorId:U_.annotationColorId}}catch{return U_}}),[yo,Bf]=(0,S.useState)(!0),[Af,Of]=(0,S.useState)(!1),C1=(0,S.useCallback)(f=>{k1(x=>({...x,...f}))},[]),S1=(0,S.useCallback)(()=>{Bt.current?.classList.add(j.disableTransitions),Bf(f=>!f),Tc(()=>{Bt.current?.classList.remove(j.disableTransitions)})},[]),zf=!1,Ao=zf&&tt.reactEnabled?Fw[tt.outputDetail]:"off",[Wt,td]=(0,S.useState)(o?null:A??null),Ff=(0,S.useRef)(!1),[Br,Ar]=(0,S.useState)(g?"connecting":"disconnected"),[$t,nd]=(0,S.useState)(null),[Il,Wf]=(0,S.useState)(!1),ds=(0,S.useRef)(null),Rl=(0,S.useRef)(!1),Or=(0,S.useRef)(new Set),$l=(0,S.useRef)(new Map),jf=(0,S.useCallback)(f=>{Or.current.add(f),oo.current===f&&(oo.current=null)},[]),[er,Tl]=(0,S.useState)(new Set),[Wn,us]=(0,S.useState)(!1),[zr,mi]=(0,S.useState)(!1),[Oo,od]=(0,S.useState)(!1),Fr=(0,S.useRef)(null),jn=(0,S.useRef)(null),_s=(0,S.useRef)(null),gi=(0,S.useRef)(null),fs=(0,S.useRef)(!1),Hf=(0,S.useRef)(0),oo=(0,S.useRef)(null),Uf=(0,S.useRef)(null),rd=8,E1=50,id=(0,S.useRef)(null),Pl=(0,S.useRef)(null),ps=(0,S.useRef)(null),M1=(0,S.useCallback)(()=>wf("main"),[]);(0,S.useEffect)(()=>{on||jc(!1)},[on]),(0,S.useLayoutEffect)(()=>{on&&J.current&&(J.current=!1,Bt.current?.querySelector("[data-agentation-settings-panel] button")?.focus())},[on]);let Dl=T&&Io&&!Ve;(0,S.useEffect)(()=>{if(Dl)we(!1),Ne(!0),Or.current.clear();else if(pe){we(!0);let f=ot(()=>{Ne(!1),we(!1)},250);return()=>clearTimeout(f)}},[Dl]),(0,S.useEffect)(()=>{f1(!0),gf(window.scrollY);let f=kr(e);Jn(f.filter(yl)),xg||(Of(!0),xg=!0,ot(()=>Of(!1),750));try{let x=localStorage.getItem("feedback-toolbar-theme");x!==null&&Bf(x==="dark")}catch{}try{let x=localStorage.getItem("feedback-toolbar-position");if(x){let k=JSON.parse(x);typeof k.x=="number"&&typeof k.y=="number"&&nd(k)}}catch{}},[e]),(0,S.useEffect)(()=>{st&&localStorage.setItem("feedback-toolbar-settings",JSON.stringify(tt))},[tt,st]),(0,S.useEffect)(()=>{st&&localStorage.setItem("feedback-toolbar-theme",yo?"dark":"light")},[yo,st]);let Yf=(0,S.useRef)(!1);(0,S.useEffect)(()=>{let f=Yf.current;Yf.current=Il,f&&!Il&&$t&&st&&localStorage.setItem("feedback-toolbar-position",JSON.stringify($t))},[Il,$t,st]),(0,S.useEffect)(()=>{if(!g||!st||Ff.current)return;Ff.current=!0,Ar("connecting");let f=window.location.href;he(async()=>{try{let k=Gv(e),L=A||k,D=!1;if(L)try{let R=kr(e),B=ft(await ag(g,L));Gc.current=B.annotations.filter(ge=>ge.kind==="placement"||ge.kind==="rearrange"),de.current&&(td(B.id),Ar("connected")),O_(e,B.id),D=!0;let K=kr(e).filter(yl),fe=new Set(B.annotations.map(ge=>ge.id)),ye=K.filter(ge=>!fe.has(ge.id));if(ye.length>0){let xe=`${typeof window<"u"?window.location.origin:""}${e}`,ze=(await Promise.allSettled(ye.map(ve=>Oe(g,B.id,{...ve,sessionId:B.id,url:xe})))).map((ve,Me)=>ve.status==="fulfilled"?ve.value:(console.warn("[Agentation] Failed to sync annotation:",ve.reason),ye[Me])),_e=[...B.annotations,...ze];xn(R,_e,B.id)}else xn(R,B.annotations,B.id)}catch(R){console.warn("[Agentation] Could not join session, creating new:",R),qv(e)}if(!D){let R=await z_(g,f);O_(e,R.id),de.current&&(td(R.id),Ar("connected"),$?.(R.id));let B=o?new Map([[e,kr(e)]]):Wv(),K=typeof window<"u"?window.location.origin:"",fe=[];for(let[ye,ge]of B){let xe=ge.filter(_e=>yl(_e)&&!_e._syncedTo);if(xe.length===0)continue;let $e=`${K}${ye}`,ze=ye===e;fe.push((async()=>{try{let _e=ze?R:await z_(g,$e),Me=(await Promise.allSettled(xe.map(Xe=>Oe(g,_e.id,{...Xe,sessionId:_e.id,url:$e})))).map((Xe,kt)=>Xe.status==="fulfilled"?Xe.value:(console.warn("[Agentation] Failed to sync annotation:",Xe.reason),xe[kt]));xn(xe,Me,_e.id,ye)}catch(_e){console.warn(`[Agentation] Failed to sync annotations for ${ye}:`,_e)}})())}await Promise.allSettled(fe)}}catch(k){de.current&&Ar("disconnected"),console.warn("[Agentation] Failed to initialize session, using local storage:",k)}})},[g,A,st,$,e,he]),(0,S.useEffect)(()=>{if(!g||!st)return;let f=async()=>{try{(await fetch(`${g}/health`)).ok?Ar("connected"):Ar("disconnected")}catch{Ar("disconnected")}};f();let x=kg(f,1e4);return()=>clearInterval(x)},[g,st]);let Bl=(0,S.useRef)(Re),Qf=(0,S.useRef)(!1);(0,S.useLayoutEffect)(()=>{Bl.current=Re,Qf.current=Re.length>0||Be.length>0||(me?.sections.length??0)>0},[Re,Be.length,me?.sections.length]);let sd=(0,S.useCallback)(f=>{let x=Te.current.has(f);if(x&&(it.current.delete(f),it.current.size))return;let k=x?new Set(Te.current):new Set([f]);x&&(Te.current.clear(),Ze());for(let R of k)$l.current.delete(R),Or.current.delete(R);Jn(R=>R.filter(B=>!k.has(B.id))),Tl(R=>new Set([...R].filter(B=>!k.has(B))));let L=x?[]:Bl.current.filter(R=>R.kind!=="placement"&&R.kind!=="rearrange"),D=L.findIndex(R=>R.id===f);D>=0&&D<L.length-1&&(pt(R=>R===null?D:Math.min(R,D)),dt.current&&clearTimeout(dt.current),dt.current=ot(()=>pt(null),200))},[Ze]);(0,S.useEffect)(()=>!g||!st||!Wt?void 0:Ew(g,Wt,()=>Qf.current,k=>{let{id:L,kind:D}=k;if(D==="placement"){for(let[R,B]of Xc.current)if(B===L){Dr.current?.placements.forget(R),Bo(K=>K.filter(fe=>fe.id!==R));break}}else if(D==="rearrange"){for(let[R,B]of qc.current)if(B===L){Dr.current?.rearrange.forget(R),go(K=>{if(!K)return null;let fe=K.sections.filter(ye=>ye.id!==R);return fe.length===0?null:{...K,sections:fe}});break}}else{if(!Bl.current.some(R=>R.id===L))return;Tl(R=>new Set(R).add(L))}}),[g,st,Wt]),(0,S.useEffect)(()=>{if(!g||!st)return;let f=Uf.current==="disconnected",x=Br==="connected";Uf.current=Br,f&&x&&he(async()=>{try{let L=kr(e).filter(yl);if(L.length===0)return;let R=`${typeof window<"u"?window.location.origin:""}${e}`,B=Wt,K=[];if(B)try{K=ft(await ag(g,B)).annotations}catch{B=null}B||(B=(await z_(g,R)).id,de.current&&td(B),O_(e,B));let fe=new Set(K.map(ge=>ge.id)),ye=L.filter(ge=>!fe.has(ge.id));if(ye.length>0){let xe=(await Promise.allSettled(ye.map(ze=>Oe(g,B,{...ze,sessionId:B,url:R})))).map((ze,_e)=>ze.status==="fulfilled"?ze.value:(console.warn("[Agentation] Failed to sync annotation on reconnect:",ze.reason),ye[_e])),$e=[...K,...xe];xn(L,$e,B)}}catch(L){console.warn("[Agentation] Failed to sync on reconnect:",L)}})},[Br,g,st,Wt,e,he]);let L1=(0,S.useCallback)(()=>{$o||(To(!0),Rr(!1),Q(!1),ot(()=>{Jv(!0),Ro(!0),To(!1)},400))},[$o]);(0,S.useEffect)(()=>{if(!m||!st||!p||p.length===0||Re.length>0)return;let f=[];return f.push(ot(()=>{Q(!0)},_-200)),p.forEach((x,k)=>{let L=_+k*300;f.push(ot(()=>{let D=document.querySelector(x.selector);if(!D)return;let R=Ft(D),{name:B,path:K}=Ji(D),fe={id:`demo-${Date.now()}-${k}`,x:(R.left+R.width/2)/window.innerWidth*100,y:R.top+R.height/2+window.scrollY,comment:x.comment,element:B,elementPath:K,timestamp:Date.now(),selectedText:x.selectedText,boundingBox:{x:R.left,y:R.top+window.scrollY,width:R.width,height:R.height},nearbyText:fl(D),cssClasses:pl(D)};Jn(ye=>[...ye,fe])},L))}),()=>{f.forEach(clearTimeout)}},[m,st,p,_]),(0,S.useEffect)(()=>{let f=()=>{gf(window.scrollY),q(x=>x+1),xf(!0),ps.current&&clearTimeout(ps.current),ps.current=ot(()=>{xf(!1)},150)};return Z.addEventListener("scroll",f,{passive:!0,capture:!0}),()=>{Z.removeEventListener("scroll",f,!0),ps.current&&clearTimeout(ps.current)}},[Z]),(0,S.useEffect)(()=>{if(!st)return;let f=Re.filter(x=>!er.has(x.id));f.length>0?Wt?A_(e,f,Wt):Xg(e,f):localStorage.removeItem(cf(e))},[Re,e,st,Wt,ue,er]),(0,S.useEffect)(()=>{if(st&&!Uc.current){Uc.current=!0;let f=jv(e);f.length>0&&Bo(f)}},[st,e]),(0,S.useEffect)(()=>{if(st&&Uc.current&&!xt){let f=Be.filter(x=>!ui.includes(x));f.length>0?Hv(e,f):Uv(e)}},[Be,e,st,xt,ui]),(0,S.useEffect)(()=>{if(st&&!Qc.current){Qc.current=!0;let f=Yv(e);if(f){let x={...f,sections:f.sections.map(k=>({...k,currentRect:k.currentRect??{...k.originalRect}}))};go(x)}}},[st,e]),(0,S.useEffect)(()=>{st&&Qc.current&&!xt&&(me&&me!==_i?Qv(e,me):Vv(e))},[me,e,st,xt,_i]);let ld=(0,S.useRef)(!1);(0,S.useEffect)(()=>{if(st&&!ld.current){ld.current=!0;let f=Xv(e);f&&(Pr.current={rearrange:f.rearrange,placements:f.placements||[]},f.purpose&&Ll(f.purpose))}},[st,e]),(0,S.useEffect)(()=>{if(!st||!ld.current||ue)return;let f=Pr.current;xt?(me?.sections?.length??0)>0||Be.length>0||rn?lg(e,{rearrange:me,placements:Be,purpose:rn}):Sc(e):(f.rearrange?.sections?.length??0)>0||f.placements.length>0||rn?lg(e,{rearrange:f.rearrange,placements:f.placements,purpose:rn}):Sc(e)},[me,Be,rn,xt,e,st,ue]),(0,S.useEffect)(()=>{Ve&&!me&&go({sections:[],originalOrder:[],detectedAt:Date.now()})},[Ve,me]),(0,S.useEffect)(()=>{if(!g||!Wt)return;let f={create:k=>he(()=>cg(g,Wt,k)),update:(k,L)=>he(()=>F_(g,k,L)),remove:k=>he(()=>Ec(g,k))};Xc.current=new Map,qc.current=new Map;let x={placements:hg(f,Xc.current,Gc.current.filter(k=>k.kind==="placement")),rearrange:hg(f,qc.current,Gc.current.filter(k=>k.kind==="rearrange"))};return Dr.current=x,()=>{x.placements.dispose(),x.rearrange.dispose(),Dr.current===x&&(Dr.current=null)}},[g,Wt,e,he]),(0,S.useEffect)(()=>{let f=window.location.pathname+window.location.search+window.location.hash;Dr.current?.placements.replace(Be.filter(x=>!ui.includes(x)).map(x=>({id:x.id,x:x.x/window.innerWidth*100,y:x.y,comment:`Place ${x.type} at (${Math.round(x.x)}, ${Math.round(x.y)}), ${x.width}\xD7${x.height}px${x.text?` \u2014 "${x.text}"`:""}`,element:`[design:${x.type}]`,elementPath:"[placement]",timestamp:x.timestamp,url:f,intent:"change",severity:"important",kind:"placement",placement:{componentType:x.type,width:x.width,height:x.height,scrollY:x.scrollY,text:x.text}})))},[Be,g,Wt,e,ui]),(0,S.useEffect)(()=>{let f=Dr.current;if(!f)return;if(me===_i){f.rearrange.replace([]);return}let x=ot(()=>{let k=window.location.pathname+window.location.search+window.location.hash,L=[];for(let D of me?.sections??[]){let R=D.originalRect,B=D.currentRect,K=Math.abs(R.x-B.x)>1||Math.abs(R.y-B.y)>1||Math.abs(R.width-B.width)>1||Math.abs(R.height-B.height)>1;if(!K&&!D.note)continue;let fe=D.note?` \u2014 "${D.note}"`:"";L.push({id:D.id,x:B.x/window.innerWidth*100,y:B.y,comment:K?`Move ${D.label} section (${D.tagName}) \u2014 from (${Math.round(R.x)},${Math.round(R.y)}) ${Math.round(R.width)}\xD7${Math.round(R.height)} to (${Math.round(B.x)},${Math.round(B.y)}) ${Math.round(B.width)}\xD7${Math.round(B.height)}${fe}`:`Note on ${D.label} section (${D.tagName})${fe}`,element:D.selector,elementPath:"[rearrange]",timestamp:me.detectedAt,url:k,intent:"change",severity:"important",kind:"rearrange",rearrange:{selector:D.selector,label:D.label,tagName:D.tagName,originalRect:R,currentRect:B}})}f.rearrange.replace(L)},300);return()=>clearTimeout(x)},[me,g,Wt,e,_i]);let ad=(0,S.useCallback)(()=>{clearTimeout(pi.current),ls(!1),Hc(!0)},[]);(0,S.useEffect)(()=>()=>clearTimeout(pi.current),[]);let hs=(0,S.useCallback)(()=>{ls(!0),Hc(!1),Tr(null),clearTimeout(pi.current),pi.current=ot(()=>{ls(!1)},300)},[]),Al=(0,S.useCallback)(()=>{let f=Zn.current?.getRootNode();Po.current=!!f?.activeElement&&!!Bt.current?.contains(f.activeElement),Po.current&&f?.activeElement?.blur(),Rr(!1),Ve&&(ls(!0),Hc(!1),Tr(null),clearTimeout(pi.current),pi.current=ot(()=>{ls(!1)},300)),Q(!1)},[Ve]),Vf=(0,S.useCallback)(()=>{zn||(g2(),vf(!0))},[zn]),Ol=(0,S.useCallback)(()=>{zn&&(j0(),vf(!1))},[zn]),cd=(0,S.useCallback)(()=>{zn?Ol():Vf()},[zn,Vf,Ol]),ms=(0,S.useCallback)((f=wn)=>{let x=f.filter(B=>B.element.isConnected);if(x.length===0){Zo([]);return}let k=x[0],L=k.element,D=x.length>1,R=x.map(B=>Ft(B.element));if(D){let B={left:Math.min(...R.map(Me=>Me.left)),top:Math.min(...R.map(Me=>Me.top)),right:Math.max(...R.map(Me=>Me.right)),bottom:Math.max(...R.map(Me=>Me.bottom))},K=x.slice(0,5).map(Me=>Me.name).join(", "),fe=x.length>5?` +${x.length-5} more`:"",ye=R.map(Me=>({x:Me.left,y:Me.top+window.scrollY,width:Me.width,height:Me.height})),xe=x[x.length-1].element,$e=R[R.length-1],ze=$e.left+$e.width/2,_e=$e.top+$e.height/2,ve=Y_(xe);N({id:Date.now().toString(),x:ze/window.innerWidth*100,y:ve?_e:_e+window.scrollY,clientY:_e,element:`${x.length} elements: ${K}${fe}`,elementPath:"multi-select",boundingBox:{x:B.left,y:B.top+window.scrollY,width:B.right-B.left,height:B.bottom-B.top},isMultiSelect:!0,isFixed:ve,elementBoundingBoxes:ye,multiSelectElements:x.map(Me=>Me.element),targetElement:xe,fullPath:vl(L),accessibility:xc(L),computedStyles:yc(L),computedStylesObj:gc(L),nearbyElements:mc(L),cssClasses:pl(L),nearbyText:fl(L),sourceFile:Ic(L),attributes:xl(L,ee)})}else{let B=R[0],K=Y_(L);N({id:Date.now().toString(),x:B.left/window.innerWidth*100,y:K?B.top:B.top+window.scrollY,clientY:B.top,element:k.name,elementPath:k.path,boundingBox:{x:B.left,y:K?B.top:B.top+window.scrollY,width:B.width,height:B.height},isFixed:K,fullPath:vl(L),accessibility:xc(L),computedStyles:yc(L),computedStylesObj:gc(L),nearbyElements:mc(L),cssClasses:pl(L),nearbyText:fl(L),reactComponents:k.reactComponents,targetElement:L,sourceFile:Ic(L),attributes:xl(L,ee)})}Zo([]),Fe(null)},[wn,ee]);(0,S.useEffect)(()=>{T||(N(null),Nn(null),On(null),ss([]),Fe(null),Rr(!1),Zo([]),cs.current=!1,zn&&Ol())},[T,zn,Ol]),(0,S.useEffect)(()=>()=>{j0()},[]),(0,S.useEffect)(()=>{if(!T)return;let f=["p","span","h1","h2","h3","h4","h5","h6","li","td","th","label","blockquote","figcaption","caption","legend","dt","dd","pre","code","em","strong","b","i","u","s","a","time","address","cite","q","abbr","dfn","mark","small","sub","sup","[contenteditable]"].join(", "),x=document.createElement("style");return x.id="agentation-cursor",x.textContent=`
      body { cursor: crosshair !important; }
      body :is(${f}) { cursor: text !important; }
    `,document.head.appendChild(x),()=>{let k=document.getElementById("agentation-cursor");k&&k.remove()}},[T]),(0,S.useEffect)(()=>{if($f!==null&&T)return document.documentElement.setAttribute("data-drawing-hover",""),()=>document.documentElement.removeAttribute("data-drawing-hover")},[$f,T]),(0,S.useEffect)(()=>{if(!T||Y||le||Fn||Ve)return;let f=null,x=(R,B,K)=>{let fe=Rc(R,B),ye=K?Y0(R,B):fe;if(!ye||tn(ye,"[data-feedback-toolbar], [data-annotation-popup], [data-annotation-marker]")){Fe(null);return}let{name:ge,elementName:xe,path:$e,reactComponents:ze}=Nc(ye,Ao,ee);Fe({element:ge,elementName:xe,elementPath:$e,rect:Ft(ye),reactComponents:ze,isPiercing:K&&ye!==fe}),Ue({x:R,y:B})},k=R=>{let B=R.composedPath()[0]||R.target;if(tn(B,"[data-feedback-toolbar], [data-annotation-popup], [data-annotation-marker]")){f=null,Fe(null);return}f={x:R.clientX,y:R.clientY},x(R.clientX,R.clientY,Cr(R))},L=R=>{(R.key==="Meta"||R.key==="Control")&&f&&x(f.x,f.y,Cr(R))},D=()=>{f=null,Fe(null)};return Z.addEventListener("mousemove",k),Z.addEventListener("keydown",L),Z.addEventListener("keyup",L),Z.addEventListener("mouseleave",D),window.addEventListener("blur",D),()=>{Z.removeEventListener("mousemove",k),Z.removeEventListener("keydown",L),Z.removeEventListener("keyup",L),Z.removeEventListener("mouseleave",D),window.removeEventListener("blur",D)}},[T,Y,le,Fn,Ve,Ao,ee]);let zl=(0,S.useCallback)((f,x)=>{if(le&&!zr){Pl.current?.shake();return}if(Y&&!Wn){if(Bt.current?.querySelector("[data-annotation-popup]:not([data-annotation-card]) textarea")?.value.trim()){id.current?.shake();return}us(!0)}if(vn.current=x??null,nn.current=x?.matches(":focus-visible")??!1,Do(!1),mi(!1),Nn(f),Ie(null),mt(null),Pe([]),f.elementBoundingBoxes?.length){let k=[];for(let L of f.elementBoundingBoxes){let D=L.x+L.width/2,R=L.y+L.height/2-window.scrollY,B=vc(D,R,L);B&&k.push(B)}ss(k),On(null)}else if(f.boundingBox){let k=f.boundingBox,L=k.x+k.width/2,D=f.isFixed?k.y+k.height/2:k.y+k.height/2-window.scrollY,R=vc(L,D,k);if(R){let B=Ft(R),K=B.width/k.width,fe=B.height/k.height;K<.5||fe<.5?On(null):On(R)}else On(null);ss([])}else On(null),ss([])},[Y,Wn,le,zr]);(0,S.useEffect)(()=>{if(!T||Fn||Ve)return;let f=x=>{if(fs.current){fs.current=!1,x.preventDefault(),x.stopPropagation();return}let k=x.composedPath()[0]||x.target;if(tn(k,"[data-feedback-toolbar]")||tn(k,"[data-annotation-popup]")||tn(k,"[data-annotation-marker]"))return;if(Cr(x)&&!Y&&!le){x.preventDefault(),x.stopPropagation(),cs.current=x.shiftKey;let Me=Y0(x.clientX,x.clientY);if(!Me)return;let Xe=Ft(Me),{name:kt,path:fn,reactComponents:Le}=Nc(Me,Ao,ee),ke=wn.findIndex(nt=>nt.element===Me);ke>=0?Zo(nt=>nt.filter((Tt,wo)=>wo!==ke)):Zo(nt=>[...nt,{element:Me,rect:Xe,name:kt,path:fn,reactComponents:Le??void 0}]);return}let L=tn(k,"button, a, input, select, textarea, [role='button'], [onclick]");if(tt.blockInteractions&&(x.preventDefault(),x.stopPropagation()),Y&&!Wn){if(L&&!tt.blockInteractions)return;x.preventDefault(),id.current?.shake();return}if(le&&!zr){if(L&&!tt.blockInteractions)return;x.preventDefault(),Pl.current?.shake();return}x.preventDefault();let D=Rc(x.clientX,x.clientY);if(!D)return;let{name:R,path:B,reactComponents:K}=Nc(D,Ao,ee),fe=Ft(D),ye=x.clientX/window.innerWidth*100,ge=Y_(D),xe=ge?x.clientY:x.clientY+window.scrollY,$e=D.ownerDocument.defaultView?.getSelection(),ze;$e&&$e.toString().trim().length>0&&(ze=$e.toString().trim().slice(0,500));let _e=gc(D),ve=yc(D);us(!1),N({id:Date.now().toString(),x:ye,y:xe,clientY:x.clientY,element:R,elementPath:B,selectedText:ze,boundingBox:{x:fe.left,y:ge?fe.top:fe.top+window.scrollY,width:fe.width,height:fe.height},nearbyText:fl(D),cssClasses:pl(D),isFixed:ge,fullPath:vl(D),accessibility:xc(D),computedStyles:ve,computedStylesObj:_e,nearbyElements:mc(D),reactComponents:K??void 0,sourceFile:Ic(D),attributes:xl(D,ee),frame:v2(D,x.clientX,x.clientY),targetElement:D}),Fe(null)};return Z.addEventListener("click",f,!0),()=>Z.removeEventListener("click",f,!0)},[T,Fn,Ve,Y,Wn,le,zr,tt.blockInteractions,Ao,ee,wn]),(0,S.useEffect)(()=>{if(!T)return;let f=k=>{let L=(k.key==="Meta"||k.key==="Control")&&!Cr(k),D=k.key==="Shift"&&cs.current;(L||D)&&!jn.current&&wn.length>0&&ms()},x=()=>{cs.current=!1,Zo([]),Fe(null),Fr.current=null,jn.current=null,od(!1),gi.current?.replaceChildren()};return Z.addEventListener("keyup",f),window.addEventListener("blur",x),()=>{Z.removeEventListener("keyup",f),window.removeEventListener("blur",x)}},[T,wn,ms]),(0,S.useEffect)(()=>{if(!T||Y||Fn||Ve)return;let f=x=>{if(x.button!==0)return;fs.current=!1;let k=x.composedPath()[0]||x.target;if(tn(k,"[data-feedback-toolbar]")||tn(k,"[data-annotation-marker]")||tn(k,"[data-annotation-popup]"))return;let L=new Set(["P","SPAN","H1","H2","H3","H4","H5","H6","LI","TD","TH","LABEL","BLOCKQUOTE","FIGCAPTION","CAPTION","LEGEND","DT","DD","PRE","CODE","EM","STRONG","B","I","U","S","A","TIME","ADDRESS","CITE","Q","ABBR","DFN","MARK","SMALL","SUB","SUP"]);!Cr(x)&&(L.has(k.tagName)||k.isContentEditable)||(x.preventDefault(),Fr.current={x:x.clientX,y:x.clientY})};return Z.addEventListener("mousedown",f),()=>Z.removeEventListener("mousedown",f)},[T,Y,Fn,Ve]),(0,S.useEffect)(()=>{if(!T||Y)return;let f=x=>{if(!Fr.current)return;let k=x.clientX-Fr.current.x,L=x.clientY-Fr.current.y,D=k*k+L*L,R=rd*rd;if(!Oo&&D>=R&&(jn.current=Fr.current,od(!0),x.preventDefault()),(Oo||D>=R)&&jn.current){if(_s.current){let Le=Math.min(jn.current.x,x.clientX),ke=Math.min(jn.current.y,x.clientY),nt=Math.abs(x.clientX-jn.current.x),Tt=Math.abs(x.clientY-jn.current.y);_s.current.style.transform=`translate(${Le}px, ${ke}px)`,_s.current.style.width=`${nt}px`,_s.current.style.height=`${Tt}px`}let B=Date.now();if(B-Hf.current<E1)return;Hf.current=B;let K=jn.current.x,fe=jn.current.y,ye=Math.min(K,x.clientX),ge=Math.min(fe,x.clientY),xe=Math.max(K,x.clientX),$e=Math.max(fe,x.clientY),ze=(ye+xe)/2,_e=(ge+$e)/2,ve=new Set,Me=[[ye,ge],[xe,ge],[ye,$e],[xe,$e],[ze,_e],[ze,ge],[ze,$e],[ye,_e],[xe,_e]];for(let[Le,ke]of Me){let nt=document.elementsFromPoint(Le,ke);for(let Tt of nt)Tt instanceof HTMLElement&&ve.add(Tt)}let Xe=Z.querySelectorAll("button, a, input, img, p, h1, h2, h3, h4, h5, h6, li, label, td, th, div, span, section, article, aside, nav");for(let Le of Xe)if(Le instanceof HTMLElement){let ke=Ft(Le),nt=ke.left+ke.width/2,Tt=ke.top+ke.height/2,wo=nt>=ye&&nt<=xe&&Tt>=ge&&Tt<=$e,ro=Math.min(ke.right,xe)-Math.max(ke.left,ye),ys=Math.min(ke.bottom,$e)-Math.max(ke.top,ge),Yl=ro>0&&ys>0?ro*ys:0,qt=ke.width*ke.height,xs=qt>0?Yl/qt:0;(wo||xs>.5)&&ve.add(Le)}let kt=[],fn=new Set(["BUTTON","A","INPUT","IMG","P","H1","H2","H3","H4","H5","H6","LI","LABEL","TD","TH","SECTION","ARTICLE","ASIDE","NAV"]);for(let Le of ve){if(tn(Le,"[data-feedback-toolbar]")||tn(Le,"[data-annotation-marker]"))continue;let ke=Ft(Le);if(!(ke.width>window.innerWidth*.8&&ke.height>window.innerHeight*.5)&&!(ke.width<10||ke.height<10)&&ke.left<xe&&ke.right>ye&&ke.top<$e&&ke.bottom>ge){let nt=Le.tagName,Tt=fn.has(nt);if(!Tt&&(nt==="DIV"||nt==="SPAN")){let wo=Le.textContent&&Le.textContent.trim().length>0,ro=Le.onclick!==null||Le.getAttribute("role")==="button"||Le.getAttribute("role")==="link"||Le.classList.contains("clickable")||Le.hasAttribute("data-clickable");(wo||ro)&&!Le.querySelector("p, h1, h2, h3, h4, h5, h6, button, a")&&(Tt=!0)}if(Tt){let wo=!1;for(let ro of kt)if(ro.left<=ke.left&&ro.right>=ke.right&&ro.top<=ke.top&&ro.bottom>=ke.bottom){wo=!0;break}wo||kt.push(ke)}}}if(gi.current){let Le=gi.current;for(;Le.children.length>kt.length;)Le.removeChild(Le.lastChild);kt.forEach((ke,nt)=>{let Tt=Le.children[nt];Tt||(Tt=document.createElement("div"),Tt.className=j.selectedElementHighlight,Le.appendChild(Tt)),Tt.style.transform=`translate(${ke.left}px, ${ke.top}px)`,Tt.style.width=`${ke.width}px`,Tt.style.height=`${ke.height}px`})}}};return Z.addEventListener("mousemove",f,{passive:!0}),()=>Z.removeEventListener("mousemove",f)},[T,Y,Oo,rd]),(0,S.useEffect)(()=>{if(!T)return;let f=x=>{let k=Oo,L=jn.current;if(Oo&&L){fs.current=!0;let D=Math.min(L.x,x.clientX),R=Math.min(L.y,x.clientY),B=Math.max(L.x,x.clientX),K=Math.max(L.y,x.clientY),fe=[];Z.querySelectorAll("button, a, input, img, p, h1, h2, h3, h4, h5, h6, li, label, td, th").forEach(_e=>{if(!(_e instanceof HTMLElement)||tn(_e,"[data-feedback-toolbar]")||tn(_e,"[data-annotation-marker]"))return;let ve=Ft(_e);ve.width>window.innerWidth*.8&&ve.height>window.innerHeight*.5||ve.width<10||ve.height<10||ve.left<B&&ve.right>D&&ve.top<K&&ve.bottom>R&&fe.push({element:_e,rect:ve})});let ge=fe.filter(({element:_e})=>!fe.some(({element:ve})=>ve!==_e&&_e.contains(ve))),xe=x.clientX/window.innerWidth*100,$e=x.clientY+window.scrollY,ze=(Cr(x)||wn.length>0)&&!Y&&!le;if(ge.length>0)if(ze){let _e=[...wn];for(let{element:ve,rect:Me}of ge){if(_e.some(Le=>Le.element===ve))continue;let{name:Xe,path:kt,reactComponents:fn}=Nc(ve,Ao,ee);_e.push({element:ve,rect:Me,name:Xe,path:kt,reactComponents:fn??void 0})}cs.current=x.shiftKey,Cr(x)?Zo(_e):ms(_e)}else{let _e=ge.reduce((Le,{rect:ke})=>({left:Math.min(Le.left,ke.left),top:Math.min(Le.top,ke.top),right:Math.max(Le.right,ke.right),bottom:Math.max(Le.bottom,ke.bottom)}),{left:1/0,top:1/0,right:-1/0,bottom:-1/0}),ve=ge.slice(0,5).map(({element:Le})=>Ji(Le).name).join(", "),Me=ge.length>5?` +${ge.length-5} more`:"",Xe=ge[0].element,kt=gc(Xe),fn=yc(Xe);N({id:Date.now().toString(),x:xe,y:$e,clientY:x.clientY,element:`${ge.length} elements: ${ve}${Me}`,elementPath:"multi-select",boundingBox:{x:_e.left,y:_e.top+window.scrollY,width:_e.right-_e.left,height:_e.bottom-_e.top},isMultiSelect:!0,fullPath:vl(Xe),accessibility:xc(Xe),computedStyles:fn,computedStylesObj:kt,nearbyElements:mc(Xe),cssClasses:pl(Xe),nearbyText:fl(Xe),sourceFile:Ic(Xe),attributes:xl(Xe,ee)})}else if(ze&&!Cr(x))ms();else if(!ze){let _e=Math.abs(B-D),ve=Math.abs(K-R);_e>20&&ve>20&&N({id:Date.now().toString(),x:xe,y:$e,clientY:x.clientY,element:"Area selection",elementPath:`region at (${Math.round(D)}, ${Math.round(R)})`,boundingBox:{x:D,y:R+window.scrollY,width:_e,height:ve},isMultiSelect:!0})}Fe(null)}else k&&(fs.current=!0);Fr.current=null,jn.current=null,od(!1),gi.current&&(gi.current.innerHTML="")};return Z.addEventListener("mouseup",f),()=>Z.removeEventListener("mouseup",f)},[T,Oo,Y,le,Ao,ee,wn,ms]);let xo=(0,S.useCallback)(async(f,x,k)=>{let L=tt.webhookUrl||E;if(!L||!tt.webhooksEnabled&&!k)return!1;try{return(await fetch(L,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({event:f,timestamp:Date.now(),url:typeof window<"u"?window.location.href:void 0,...x})})).ok}catch(D){return console.warn("[Agentation] Webhook failed:",D),!1}},[E,tt.webhookUrl,tt.webhooksEnabled]),N1=(0,S.useCallback)(f=>{if(!Y||Y.isSubmitted)return;let x={id:Y.id,x:Y.x,y:Y.y,comment:f,element:Y.element,elementPath:Y.elementPath,timestamp:Date.now(),selectedText:Y.selectedText,boundingBox:Y.boundingBox,nearbyText:Y.nearbyText,cssClasses:Y.cssClasses,isMultiSelect:Y.isMultiSelect,isFixed:Y.isFixed,fullPath:Y.fullPath,accessibility:Y.accessibility,computedStyles:Y.computedStyles,nearbyElements:Y.nearbyElements,reactComponents:Y.reactComponents,sourceFile:Y.sourceFile,attributes:Y.attributes,frame:Y.frame,elementBoundingBoxes:Y.elementBoundingBoxes,...g&&Wt?{sessionId:Wt,url:typeof window<"u"?window.location.href:void 0,status:"pending"}:{}};Jn(k=>[...k,x]),N({...Y,isSubmitted:!0}),oo.current=x.id,C?.(x),xo("annotation.add",{annotation:x}),us(!0),window.getSelection()?.removeAllRanges(),g&&Wt&&he(async()=>{let k=await Oe(g,Wt,x);if(o){let L=kr(e);A_(e,L.map(D=>D.id===x.id?{...D,id:k.id}:D),Wt)}!de.current||Ae.current.has(x.id)||k.id!==x.id&&($l.current.set(k.id,x.id),oo.current===x.id&&(oo.current=k.id),Jn(L=>L.map(D=>D.id===x.id?{...D,id:k.id}:D)),Or.current.delete(x.id)&&Or.current.add(k.id))}).catch(k=>{console.warn("[Agentation] Failed to sync annotation:",k)})},[Y,C,xo,g,Wt,he,e,o]),dd=(0,S.useCallback)(()=>{us(!0)},[]),ud=(0,S.useCallback)(()=>{N(null),us(!1)},[]),_d=(0,S.useCallback)(f=>{if(Ae.current.has(f))return;Ae.current.add(f);let x=Re.find(k=>k.id===f);le?.id===f&&(Do(!1),mi(!0)),Tl(k=>new Set(k).add(f)),x&&(b?.(x),xo("annotation.delete",{annotation:x})),g&&he(()=>Ec(g,bt.current.get(f)??f)).catch(k=>{console.warn("[Agentation] Failed to delete annotation from server:",k)})},[Re,le,b,xo,g,he]),Fl=(0,S.useCallback)(f=>{if(!f){Ie(null),mt(null),Pe([]);return}if(Ie(f.id),f.elementBoundingBoxes?.length){let x=[];for(let k of f.elementBoundingBoxes){let L=k.x+k.width/2,D=k.y+k.height/2-window.scrollY,R=vc(L,D,k);R&&x.push(R)}Pe(x),mt(null)}else if(f.boundingBox){let x=f.boundingBox,k=x.x+x.width/2,L=f.isFixed?x.y+x.height/2:x.y+x.height/2-window.scrollY,D=vc(k,L,x);if(D){let R=Ft(D),B=R.width/x.width,K=R.height/x.height;B<.5||K<.5?mt(null):mt(D)}else mt(null);Pe([])}else mt(null),Pe([])},[]),I1=(0,S.useCallback)(f=>{if(!le)return;let x={...le,comment:f};Nn(x),Jn(k=>k.map(L=>L.id===le.id?x:L)),I?.(x),xo("annotation.update",{annotation:x}),g&&he(()=>F_(g,bt.current.get(le.id)??le.id,{comment:f})).catch(k=>{console.warn("[Agentation] Failed to update annotation on server:",k)}),Do(nn.current||!!vn.current?.matches(":hover")),mi(!0)},[le,I,xo,g,he]),R1=(0,S.useCallback)(()=>{Do(nn.current||!!vn.current?.matches(":hover")),mi(!0)},[]),$1=(0,S.useCallback)(()=>{mo&&le&&!Y&&Ie(le.id),Nn(null),On(null),ss([]),mi(!1)},[mo,le,Y]),Wl=(0,S.useCallback)((f,x)=>{if(!f.length&&!x)return;be(!0);let k={placements:[...fi.current.placements,...f],rearrange:x??fi.current.rearrange};fi.current=k,Lf(k.placements),Nf(k.rearrange),clearTimeout(at.current),at.current=ot(()=>{Bo(L=>L.filter(D=>!k.placements.includes(D))),go(L=>L===k.rearrange?null:L),fi.current={placements:[],rearrange:null},Lf([]),Nf(null),at.current=void 0,Ze()},200)},[Ze]),Wr=(0,S.useCallback)(()=>{if(!de.current)return;let f=new Map(Bl.current.map(K=>[K.id,K])),x=[];for(let K of Re){let fe=f.get(bt.current.get(K.id)??K.id)??f.get(K.id);fe&&fe.comment===K.comment&&!Ae.current.has(fe.id)&&!x.includes(fe)&&x.push(fe)}let k=x.length,L=If.current,D=Be.filter(K=>L.designPlacements.includes(K)&&!fi.current.placements.includes(K)),R=me===L.rearrangeState&&me!==fi.current.rearrange?me:null,B=no.filter(K=>Jc.current.includes(K));if(!(k===0&&B.length===0&&D.length===0&&!R)){for(let K of x)Ae.current.add(K.id),Te.current.add(K.id),it.current.add(K.id);if(Tl(K=>new Set([...K,...x.map(fe=>fe.id)])),M?.(x),xo("annotations.clear",{annotations:x}),g&&Promise.all(x.map(K=>he(()=>Ec(g,bt.current.get(K.id)??K.id)).catch(fe=>{console.warn("[Agentation] Failed to delete annotation from server:",fe)}))),be(!0),w1(K=>K.filter(fe=>!B.includes(fe))),B.length>0&&B.length===Jc.current.length){let K=Zc.current;K?.getContext("2d")?.clearRect(0,0,K.width,K.height)}Wl(D,R),xt===L.blankCanvas&&rn===L.wireframePurpose&&Be===L.designPlacements&&me===L.rearrangeState&&(xt&&kf(!1),rn&&Ll(""),Pr.current={rearrange:null,placements:[]},Sc(e)),Ze()}},[e,Re,no,Be,me,xt,rn,M,xo,g,he,Ze,Wl]),fd=(0,S.useCallback)(async()=>{let f=U.start(),x=typeof window<"u"?window.location.pathname+window.location.search+window.location.hash:e,k=Ve&&xt,L;if(k){if(Be.length===0&&!me&&!rn)return;L=r?$c(x,r):""}else{if(L=_g(Re,x,tt.outputDetail,{appName:r}),!L&&no.length===0&&Be.length===0&&!me)return;L||(L=$c(x,r))}if(!k&&no.length>0){let R=new Set;for(let ye of Re)ye.drawingIndex!=null&&R.add(ye.drawingIndex);let B=Zc.current;B&&(B.style.visibility="hidden");let K=[],fe=window.scrollY;for(let ye=0;ye<no.length;ye++){if(R.has(ye))continue;let ge=no[ye];if(ge.points.length<2)continue;let xe=ge.fixed?ge.points:ge.points.map(Ot=>({x:Ot.x,y:Ot.y-fe})),$e=1/0,ze=1/0,_e=-1/0,ve=-1/0;for(let Ot of xe)$e=Math.min($e,Ot.x),ze=Math.min(ze,Ot.y),_e=Math.max(_e,Ot.x),ve=Math.max(ve,Ot.y);let Me=_e-$e,Xe=ve-ze,kt=Math.hypot(Me,Xe),fn=xe[0],Le=xe[xe.length-1],ke=Math.hypot(Le.x-fn.x,Le.y-fn.y),nt,Tt=ke<kt*.35,wo=Me/Math.max(Xe,1);if(Tt&&kt>20){let Ot=Math.max(Me,Xe)*.15,tr=0;for(let jr of xe){let P1=jr.x-$e<Ot,D1=_e-jr.x<Ot,B1=jr.y-ze<Ot,A1=ve-jr.y<Ot;(P1||D1)&&(B1||A1)&&tr++}nt=tr>xe.length*.15?"box":"circle"}else wo>3&&Xe<40?nt="underline":ke>kt*.5?nt="arrow":nt="drawing";let ro=Math.min(10,xe.length),ys=Math.max(1,Math.floor(xe.length/ro)),Yl=new Set,qt=[],xs=[fn];for(let Ot=ys;Ot<xe.length-1;Ot+=ys)xs.push(xe[Ot]);xs.push(Le);for(let Ot of xs){let tr=Rc(Ot.x,Ot.y);if(!tr||Yl.has(tr)||tn(tr,"[data-feedback-toolbar]"))continue;Yl.add(tr);let{name:jr}=Ji(tr);qt.includes(jr)||qt.push(jr)}let Ql=`${Math.round($e)},${Math.round(ze)} \u2192 ${Math.round(_e)},${Math.round(ve)}`,xi;(nt==="circle"||nt==="box")&&qt.length>0?xi=`${nt==="box"?"Boxed":"Circled"} **${qt[0]}**${qt.length>1?` (and ${qt.slice(1).join(", ")})`:""} (region: ${Ql})`:nt==="underline"&&qt.length>0?xi=`Underlined **${qt[0]}** (${Ql})`:nt==="arrow"&&qt.length>=2?xi=`Arrow from **${qt[0]}** to **${qt[qt.length-1]}** (${Math.round(fn.x)},${Math.round(fn.y)} \u2192 ${Math.round(Le.x)},${Math.round(Le.y)})`:qt.length>0?xi=`${nt==="arrow"?"Arrow":"Drawing"} near **${qt.join("**, **")}** (region: ${Ql})`:xi=`Drawing at ${Ql}`,K.push(xi)}B&&(B.style.visibility=""),K.length>0&&(L+=`
**Drawings:**
`,K.forEach((ye,ge)=>{L+=`${ge+1}. ${ye}
`}))}if((Be.length>0||k&&rn)&&(L+=`
`+ig(Be,{width:window.innerWidth,height:window.innerHeight},{blankCanvas:xt,wireframePurpose:rn||void 0},tt.outputDetail)),me){let R=sg(me,tt.outputDetail,{width:window.innerWidth,height:window.innerHeight});R&&(L+=`
`+R)}if(L=fg(Re,L,l),!L){W(!1);return}let D=!h||await Cw(L);y?.(L),U.isCurrent(f)&&(W(D),D&&(U.schedule(f,()=>W(!1),2e3),tt.autoClearAfterCopy&&U.schedule(f,Wr,500)))},[Re,no,Be,me,xt,Ve,Ef,rn,e,tt.outputDetail,Ao,ee,tt.autoClearAfterCopy,Wr,U,h,l,r,y]),pd=vg(tt.webhookUrl)||vg(E||""),vo=w!=null||pd&&!tt.webhooksEnabled,jl=T?vo?337:297:44,hd=(0,S.useCallback)(async()=>{let f=te.start(),x=typeof window<"u"?window.location.href:e,k=typeof window<"u"?window.location.pathname+window.location.search+window.location.hash:e,L=_g(Re,k,tt.outputDetail,{appName:r});if(!L&&Be.length===0&&!me)return;if(L||(L=$c(k,r)),Be.length>0&&(L+=`
`+ig(Be,{width:window.innerWidth,height:window.innerHeight},{blankCanvas:xt,wireframePurpose:rn||void 0},tt.outputDetail)),me){let K=sg(me,tt.outputDetail,{width:window.innerWidth,height:window.innerHeight});K&&(L+=`
`+K)}X("sending");let D=!0;try{await w?.(L,Re)}catch(K){console.warn("[Agentation] Submit callback failed:",K),D=!1}if(!te.isCurrent(f))return;let R=pd?await xo("submit",{output:L,annotations:Re,url:x},!0):!0,B=D&&R&&vo;te.isCurrent(f)&&(X(B?"sent":"failed"),te.schedule(f,()=>X("idle"),2500),B&&tt.autoClearAfterCopy&&te.schedule(f,Wr,500))},[w,r,xo,Re,Be,me,xt,Ef,e,tt.outputDetail,Ao,ee,tt.autoClearAfterCopy,Wr,pd,vo,te]);(0,S.useEffect)(()=>{let x=(R=!1)=>{ds.current?.dragging&&(Rl.current=R,Wf(!1)),ds.current=null},k=R=>{let B=ds.current;if(!B)return;if(!(R.buttons&1)){x();return}let K=R.clientX-B.x,fe=R.clientY-B.y,ye=Math.sqrt(K*K+fe*fe);if(!B.dragging&&ye>10&&(B.dragging=!0,Wf(!0)),B.dragging){let ge=B.toolbarX+K,xe=B.toolbarY+fe,$e=20,ze=337,_e=44,Me=ze-jl,Xe=$e-Me,kt=window.innerWidth-$e-ze;ge=Math.max(Xe,Math.min(kt,ge)),xe=Math.max($e,Math.min(window.innerHeight-_e-$e,xe)),nd({x:ge,y:xe})}},L=()=>x(!0),D=()=>x();return Z.addEventListener("mousemove",k),Z.addEventListener("mouseup",L,!0),window.addEventListener("blur",D),()=>{Z.removeEventListener("mousemove",k),Z.removeEventListener("mouseup",L,!0),window.removeEventListener("blur",D)}},[jl]);let T1=(0,S.useCallback)(f=>{if(Rl.current=!1,ds.current=null,f.button!==0||f.target.closest("button")&&(f.target.closest("button")!==Zn.current||T)||f.target.closest("[data-agentation-settings-panel]"))return;let x=f.currentTarget.parentElement;if(!x)return;let k=Ft(x);ds.current={x:f.clientX,y:f.clientY,toolbarX:k.left,toolbarY:k.top,dragging:!1}},[T]);(0,S.useLayoutEffect)(()=>{if(!$t)return;let f=()=>{let D=$t.x,R=$t.y,fe=20-(337-jl),ye=window.innerWidth-20-337;D=Math.max(fe,Math.min(ye,D)),R=Math.max(20,Math.min(window.innerHeight-44-20,R)),(D!==$t.x||R!==$t.y)&&nd({x:D,y:R})};return f(),window.addEventListener("resize",f),()=>window.removeEventListener("resize",f)},[$t,jl]),(0,S.useEffect)(()=>{if(!i)return;let f=k=>{if(k.defaultPrevented||k.isComposing||k.altKey)return;let L=k.composedPath()[0]||k.target,D=L.tagName==="INPUT"||L.tagName==="TEXTAREA"||L.tagName==="SELECT"||L.isContentEditable;if(k.key==="Escape"){if(u&&!Y&&!le&&(T||on||Ve||Fn||wn.length)&&(k.preventDefault(),k.stopPropagation()),on){k.preventDefault(),Rr(!1),Nr.current?.focus();return}if(Ve){di?Tr(null):hs();return}if(Fn){Kc(!1);return}if(wn.length>0){Zo([]);return}Y||le||T&&(sn(),Al())}if((k.metaKey||k.ctrlKey)&&k.shiftKey&&(k.key==="f"||k.key==="F")){k.preventDefault(),sn(),T?Al():(Zn.current?.blur(),An.current=!0,Q(!0));return}!T||D||k.metaKey||k.ctrlKey||k.repeat||((k.key==="p"||k.key==="P")&&(k.preventDefault(),sn(),cd()),(k.key==="l"||k.key==="L")&&(k.preventDefault(),sn(),Fn&&Kc(!1),on&&Rr(!1),Y&&dd(),Ve?hs():ad()),(k.key==="h"||k.key==="H")&&Re.length>0&&(k.preventDefault(),sn(),Ko(R=>!R)),(k.key==="c"||k.key==="C")&&(Re.length>0||Be.length>0||me)&&(k.preventDefault(),sn(),fd()),(k.key==="x"||k.key==="X")&&(Re.length>0||Be.length>0||me)&&(k.preventDefault(),sn(),Wr(),Be.length>0&&Bo([]),me&&go(null)),(k.key==="s"||k.key==="S")&&Re.length>0&&vo&&ne==="idle"&&(k.preventDefault(),sn(),hd()))},x=!!u;return Z.addEventListener("keydown",f,x),()=>Z.removeEventListener("keydown",f,x)},[i,u,le,T,Fn,Ve,di,Be,me,Y,Re.length,vo,ne,hd,cd,fd,Wr,wn,on,Al,ad,hs]);let gs=Re.length>0,Hl=w2(),Ul=Re.filter(f=>f.kind!=="placement"&&f.kind!=="rearrange"),Xf=Ul.flatMap((f,x)=>{let k=Hl(f);return k?[{annotation:k,index:x}]:[]}),Gf=Y&&!Y.isSubmitted?Hl({...Y,comment:"",timestamp:0}):null,qf=[...pe?Xf.map(f=>({...f,pending:!1})):[],...Gf?[{annotation:Gf,index:Ul.length,pending:!0}]:[]];(0,S.useEffect)(()=>{let f=new Set(pe&&!Jo?Xf.map(({annotation:x})=>x.id):[]);oo.current&&!f.has(oo.current)&&(oo.current=null);for(let x of er)f.has(x)||sd(x)}),(0,S.useEffect)(()=>{le&&er.has(le.id)&&(Do(!1),mi(!0))},[le,er]);let Kf=(0,S.useCallback)(f=>{!Se&&f.id!==oo.current&&Fl(f)},[Se,Fl]),Jf=(0,S.useCallback)(f=>{We===f&&Fl(null)},[We,Fl]),Zf=(0,S.useCallback)((f,x)=>{if(le&&!zr){Pl.current?.shake();return}Wn&&ud(),tt.markerClickBehavior==="delete"?_d(f.id):zl(f,x)},[tt.markerClickBehavior,_d,zl,Wn,ud,le,zr]),Hn=le??(Dl&&!Y&&!ue?Re.find(f=>f.id===We&&!er.has(f.id)):null),ep=zn?"Resume animations":"Pause animations",tp=Ve?"Exit layout mode":"Layout mode",np=Io?"Hide markers":"Show markers",op=l!=="markdown"&&!fg(Re,"",l),rp=typeof l=="object"?`Copy ${l.attribute}`:l==="source"?"Copy source paths":l==="classes"?"Copy classes":Ve&&xt?"Copy layout":"Copy feedback",yi=T?0:-1;return!st||Jo?null:(0,V.jsxs)(z2,{host:"agentation-toolbar",className:F,children:[(0,V.jsxs)("style",{"data-agentation-styles":"toolbar",children:[zw,Ww]}),(0,V.jsxs)("div",{ref:Bt,className:j.positionContext,style:{display:"contents"},"data-agentation-theme":yo?"dark":"light","data-agentation-accent":tt.annotationColorId,"data-agentation-root":"",children:[(0,V.jsx)("div",{className:j.toolbar,"data-feedback-toolbar":!0,"data-agentation-toolbar":!0,"data-dragging":Il||void 0,style:$t?{left:$t.x,top:$t.y,right:"auto",bottom:"auto"}:void 0,children:(0,V.jsxs)("div",{className:`${j.toolbarContainer} ${T?j.expanded:j.collapsed} ${Af?j.entrance:""} ${$o?j.hiding:""} ${vo?j.serverConnected:""}`,onMouseDown:T1,children:[(0,V.jsxs)("div",{className:`${j.controlsContent} ${T?j.visible:j.hidden} ${$t&&$t.y<100?j.tooltipBelow:""} ${bf||on?j.tooltipsHidden:""} ${ed?j.tooltipsInSession:""}`,ref:f=>{ho.current=f,f?.toggleAttribute("inert",!T)},role:"group","aria-label":"Feedback controls","aria-hidden":!T,onMouseEnter:Pf,onMouseLeave:Df,children:[(0,V.jsxs)("div",{className:`${j.buttonWrapper} ${$t&&$t.x<120?j.buttonWrapperAlignLeft:""}`,children:[(0,V.jsx)("button",{className:j.controlButton,onClick:f=>{f.stopPropagation(),sn(),cd()},"data-active":zn,"aria-label":ep,"aria-pressed":zn,tabIndex:yi,children:(0,V.jsx)(Y2,{size:24,isPaused:zn})}),(0,V.jsxs)("span",{className:j.buttonTooltip,children:[ep,i&&(0,V.jsx)("span",{className:j.shortcut,children:"P"})]})]}),(0,V.jsxs)("div",{className:j.buttonWrapper,children:[(0,V.jsx)("button",{className:`${j.controlButton} ${yo?"":j.light}`,onClick:f=>{f.stopPropagation(),sn(),Fn&&Kc(!1),on&&Rr(!1),Y&&dd(),Ve?hs():ad()},"data-active":Ve,"aria-label":tp,"aria-pressed":Ve,tabIndex:yi,style:Ve&&xt?{color:"#f97316",background:"rgba(249, 115, 22, 0.25)"}:void 0,children:(0,V.jsx)(Z2,{size:21})}),(0,V.jsxs)("span",{className:j.buttonTooltip,children:[tp,i&&(0,V.jsx)("span",{className:j.shortcut,children:"L"})]})]}),(0,V.jsxs)("div",{className:j.buttonWrapper,children:[(0,V.jsx)("button",{className:j.controlButton,onClick:f=>{f.stopPropagation(),sn(),Ko(!Io)},disabled:!gs||Ve,"aria-label":np,tabIndex:yi,children:(0,V.jsx)(U2,{size:24,isOpen:Io})}),(0,V.jsxs)("span",{className:j.buttonTooltip,children:[np,i&&(0,V.jsx)("span",{className:j.shortcut,children:"H"})]})]}),(0,V.jsxs)("div",{className:j.buttonWrapper,children:[(0,V.jsx)("button",{className:`${j.controlButton} ${P?j.statusShowing:""}`,onClick:f=>{f.stopPropagation(),sn(),fd()},disabled:op||(Ve&&xt?Be.length===0&&!me?.sections?.length:!gs&&no.length===0&&Be.length===0&&!me?.sections?.length),"data-active":P,"aria-label":rp,tabIndex:yi,children:(0,V.jsx)(j2,{size:24,copied:P,tint:Ve&&xt&&(Be.length>0||me?.sections?.length)?"#f97316":void 0})}),(0,V.jsxs)("span",{className:j.buttonTooltip,children:[op?"No matching metadata":rp,i&&(0,V.jsx)("span",{className:j.shortcut,children:"C"})]})]}),(0,V.jsxs)("div",{className:`${j.buttonWrapper} ${j.sendButtonWrapper} ${T&&vo?j.sendButtonVisible:""}`,children:[(0,V.jsxs)("button",{className:`${j.controlButton} ${ne==="sent"||ne==="failed"?j.statusShowing:""}`,onClick:f=>{f.stopPropagation(),sn(),hd()},disabled:!gs||!vo||ne==="sending","data-no-hover":ne==="sent"||ne==="failed",tabIndex:T&&vo?0:-1,"aria-label":"Send Annotations","aria-hidden":!vo,children:[(0,V.jsx)(H2,{size:24,state:ne}),gs&&ne==="idle"&&(0,V.jsx)("span",{className:j.buttonBadge,children:Re.length})]}),(0,V.jsxs)("span",{className:j.buttonTooltip,children:["Send Annotations",i&&(0,V.jsx)("span",{className:j.shortcut,children:"S"})]})]}),(0,V.jsxs)("div",{className:j.buttonWrapper,children:[(0,V.jsx)("button",{className:j.controlButton,onClick:f=>{f.stopPropagation(),sn(),Wr()},disabled:!gs&&no.length===0&&Be.length===0&&!me?.sections?.length,"data-danger":!0,"aria-label":"Clear all",tabIndex:yi,children:(0,V.jsx)(V2,{size:24})}),(0,V.jsxs)("span",{className:j.buttonTooltip,children:["Clear all",i&&(0,V.jsx)("span",{className:j.shortcut,children:"X"})]})]}),(0,V.jsxs)("div",{className:j.buttonWrapper,children:[(0,V.jsx)("button",{ref:Nr,"aria-label":"Settings","aria-expanded":on,tabIndex:yi,className:j.controlButton,onClick:f=>{f.stopPropagation(),sn(),Ve&&hs(),J.current=!on&&f.detail===0,Rr(!on)},children:(0,V.jsx)(Q2,{size:24})}),g&&Br!=="disconnected"&&(0,V.jsx)("span",{className:`${j.mcpIndicator} ${j[Br]} ${on?j.hidden:""}`,title:Br==="connected"?"MCP Connected":"MCP Connecting..."}),(0,V.jsx)("span",{className:j.buttonTooltip,children:"Settings"})]}),(0,V.jsx)("div",{className:j.divider}),(0,V.jsx)("div",{className:j.togglePlaceholder,"aria-hidden":"true"})]}),(0,V.jsxs)("div",{className:`${j.buttonWrapper} ${j.toggleWrapper} ${$t&&$t.y<100?j.tooltipBelow:""} ${!T||bf||on?j.tooltipsHidden:""} ${ed?j.tooltipsInSession:""} ${$t&&typeof window<"u"&&$t.x>window.innerWidth-120?j.buttonWrapperAlignRight:""}`,onMouseEnter:Pf,onMouseLeave:Df,children:[(0,V.jsx)("button",{ref:Zn,type:"button",className:`${j.toggleContent} ${T?j.expandedToggle:""}`,"aria-label":T?"Exit":"Start feedback mode","aria-expanded":T,"aria-keyshortcuts":i?"Meta+Shift+F Control+Shift+F":void 0,title:T?void 0:i?"Start feedback mode (\u2318\u21E7F / Ctrl+Shift+F)":"Start feedback mode",onClick:f=>{if(Rl.current){Rl.current=!1,f.preventDefault();return}f.stopPropagation(),T?(sn(),Al()):(f.currentTarget.blur(),An.current=f.detail===0,Q(!0))},children:(0,V.jsxs)("span",{className:j.toggleIcon,children:[(0,V.jsx)(ox,{active:T}),Ul.length>0&&(0,V.jsx)("span",{className:`${j.badge} ${T?j.fadeOut:""} ${Af?j.entrance:""}`,children:Ul.length})]})}),(0,V.jsxs)("span",{className:j.buttonTooltip,"aria-hidden":!T,children:["Exit",i&&(0,V.jsx)("span",{className:j.shortcut,children:"Esc"})]})]}),(0,V.jsx)(Cv,{visible:Ve&&T,activeType:di,onSelect:f=>{Tr(di===f?null:f)},isDarkMode:yo,sectionCount:me?.sections.length??0,onDetectSections:()=>{let f=Lv(),x=me?.sections??[],k=new Set(x.map(B=>B.selector)),L=f.filter(B=>!k.has(B.selector)),D=[...x,...L],R=[...me?.originalOrder??[],...L.map(B=>B.id)];go({sections:D,originalOrder:R,detectedAt:Date.now()})},placementCount:Be.length,onClearPlacements:()=>{Wl(Be,me)},blankCanvas:xt,onBlankCanvasChange:f=>{let x={sections:[],originalOrder:[],detectedAt:Date.now()};f?(Vc.current={rearrange:me,placements:Be},go(Pr.current.rearrange||x),Bo(Pr.current.placements),Tr(null)):(Pr.current={rearrange:me,placements:Be},go(Vc.current.rearrange||x),Bo(Vc.current.placements)),kf(f)},wireframePurpose:rn,onWireframePurposeChange:Ll,Tooltip:ii,onDragStart:(f,x)=>{x.preventDefault();let k=re[f],L=null,D=!1,R=x.clientX,B=x.clientY,fe=x.target.closest("[data-feedback-toolbar]")?.getBoundingClientRect().top??window.innerHeight,ye=xe=>{let $e=xe.clientX-R,ze=xe.clientY-B;if(!D&&(Math.abs($e)>4||Math.abs(ze)>4)&&(D=!0,L=document.createElement("div"),L.className=`${z.dragPreview}${xt?` ${z.dragPreviewWireframe}`:""}`,Bt.current?.appendChild(L)),!L)return;let _e=Math.max(0,fe-xe.clientY),ve=Math.min(1,_e/180),Me=1-Math.pow(1-ve,2),Xe=28,kt=20,fn=Math.min(140,k.width*.18),Le=Math.min(90,k.height*.18),ke=Xe+(fn-Xe)*Me,nt=kt+(Le-kt)*Me;L.style.width=`${ke}px`,L.style.height=`${nt}px`,L.style.left=`${xe.clientX-ke/2}px`,L.style.top=`${xe.clientY-nt/2}px`,L.style.opacity=`${.5+.5*Me}`,L.textContent=Me>.25?f:""},ge=xe=>{if(window.removeEventListener("mousemove",ye),window.removeEventListener("mouseup",ge),L&&L.remove(),D){let $e=k.width,ze=k.height,_e=window.scrollY,ve=Math.max(0,xe.clientX-$e/2),Me=Math.max(0,xe.clientY+_e-ze/2),Xe={id:`dp-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,type:f,x:ve,y:Me,width:$e,height:ze,scrollY:_e,timestamp:Date.now()};Bo(kt=>[...kt,Xe]),Tr(null),as.current=new Set,Mf(kt=>kt+1)}};window.addEventListener("mousemove",ye),window.addEventListener("mouseup",ge)}}),(0,V.jsx)(Bw,{settings:tt,onSettingsChange:C1,isDarkMode:yo,onToggleTheme:S1,isDevMode:zf,connectionStatus:Br,endpoint:g,onExited:M1,isOpen:T&&on,toolbarNearBottom:!!$t&&$t.y<230,settingsPage:p1,onSettingsPageChange:wf,onHideToolbar:L1})]})}),(Ve||$r)&&(0,V.jsx)("div",{className:`${z.blankCanvas} ${Cf?z.visible:""} ${m1?z.gridActive:""}`,style:{"--canvas-opacity":Sf},"data-feedback-toolbar":!0}),Ve&&xt&&Cf&&(0,V.jsxs)("div",{className:z.wireframeNotice,"data-feedback-toolbar":!0,children:[(0,V.jsxs)("div",{className:z.wireframeOpacityRow,children:[(0,V.jsx)("span",{className:z.wireframeOpacityLabel,children:"Toggle Opacity"}),(0,V.jsx)("input",{type:"range",className:z.wireframeOpacitySlider,min:0,max:1,step:.01,value:Sf,onChange:f=>h1(Number(f.target.value))})]}),(0,V.jsxs)("div",{className:z.wireframeNoticeTitleRow,children:[(0,V.jsx)("span",{className:z.wireframeNoticeTitle,children:"Wireframe Mode"}),(0,V.jsx)("span",{className:z.wireframeNoticeDivider}),(0,V.jsx)("button",{className:z.wireframeStartOver,onClick:()=>{Wl(Be,me),Pr.current={rearrange:null,placements:[]},Ll(""),Sc(e)},children:"Start Over"})]}),"Drag components onto the canvas.",(0,V.jsx)("br",{}),"Copied output will only include the wireframed layout."]}),(Ve||$r)&&(0,V.jsx)(xv,{placements:Be,onChange:Bo,activeComponent:$r?null:di,onActiveComponentChange:Tr,isDarkMode:yo,exiting:$r,onInteractionChange:g1,passthrough:!di,extraSnapRects:me?.sections.map(f=>f.currentRect),deselectSignal:y1,clearingPlacements:ui,wireframe:xt,onSelectionChange:(f,x)=>{as.current=f,x||(Nl.current=new Set,v1(k=>k+1))},onDragMove:(f,x)=>{let k=Nl.current;if(!(!k.size||!me)){if(!to.current){to.current=new Map;for(let L of me.sections)k.has(L.id)&&to.current.set(L.id,{x:L.currentRect.x,y:L.currentRect.y})}for(let L of me.sections){if(!k.has(L.id)||!to.current.get(L.id))continue;let R=Bt.current?.querySelector(`[data-rearrange-section="${L.id}"]`);R&&(R.style.transform=`translate(${f}px, ${x}px)`)}}},onDragEnd:(f,x,k)=>{let L=Nl.current,D=to.current;if(to.current=null,!(!L.size||!me||!D)){for(let R of L){let B=Bt.current?.querySelector(`[data-rearrange-section="${R}"]`);B&&(B.style.transform="")}k&&go(R=>R&&{...R,sections:R.sections.map(B=>{let K=D.get(B.id);return K?{...B,currentRect:{...B.currentRect,x:Math.max(0,K.x+f),y:Math.max(0,K.y+x)}}:B})})}}}),(Ve||$r)&&me&&(0,V.jsx)(Rv,{rearrangeState:me,onChange:go,isDarkMode:yo,exiting:$r,blankCanvas:xt,extraSnapRects:Be.map(f=>({x:f.x,y:f.y,width:f.width,height:f.height})),clearing:me===_i,deselectSignal:x1,onSelectionChange:(f,x)=>{Nl.current=f,x||(as.current=new Set,Mf(k=>k+1))},onDragMove:(f,x)=>{let k=as.current;if(k.size){if(!to.current){to.current=new Map;for(let L of Be)k.has(L.id)&&to.current.set(L.id,{x:L.x,y:L.y})}for(let L of k){let D=Bt.current?.querySelector(`[data-design-placement="${L}"]`);D&&(D.style.transform=`translate(${f}px, ${x}px)`)}}},onDragEnd:(f,x,k)=>{let L=as.current,D=to.current;if(to.current=null,!(!L.size||!D)){for(let R of L){let B=Bt.current?.querySelector(`[data-design-placement="${R}"]`);B&&(B.style.transform="")}k&&Bo(R=>R.map(B=>{let K=D.get(B.id);return K?{...B,x:Math.max(0,K.x+f),y:Math.max(0,K.y+x)}:B}))}}}),(0,V.jsx)("canvas",{ref:Zc,className:`${j.drawCanvas} ${Fn?j.active:""}`,"aria-hidden":"true",style:{opacity:Dl?1:0,transition:"opacity 0.15s ease"},"data-feedback-toolbar":!0}),(0,V.jsx)("div",{className:j.markersLayer,"data-feedback-toolbar":!0,children:qf.filter(({annotation:f})=>!f.isFixed).map(({annotation:f,index:x,pending:k},L,D)=>(0,V.jsx)(mg,{annotation:f,pending:k,globalIndex:x,layerIndex:L,layerSize:D.length,isExiting:k?Wn:Se,isClearing:Te.current.has(f.id),isAnimated:Or.current.has(f.id),isNew:oo.current===f.id,onEnterComplete:jf,isHovered:!Se&&We===f.id,isRemoving:er.has(f.id),onRemoveComplete:sd,isEditingAny:!!le,renumberFrom:et,markerClickBehavior:tt.markerClickBehavior,onHoverEnter:Kf,onHoverLeave:Jf,onClick:Zf,onContextMenu:zl},$l.current.get(f.id)??f.id))}),(0,V.jsx)("div",{className:j.fixedMarkersLayer,"data-feedback-toolbar":!0,children:qf.filter(({annotation:f})=>f.isFixed).map(({annotation:f,index:x,pending:k},L,D)=>(0,V.jsx)(mg,{annotation:f,pending:k,globalIndex:x,layerIndex:L,layerSize:D.length,isExiting:k?Wn:Se,isClearing:Te.current.has(f.id),isAnimated:Or.current.has(f.id),isNew:oo.current===f.id,onEnterComplete:jf,isHovered:!Se&&We===f.id,isRemoving:er.has(f.id),onRemoveComplete:sd,isEditingAny:!!le,renumberFrom:et,markerClickBehavior:tt.markerClickBehavior,onHoverEnter:Kf,onHoverLeave:Jf,onClick:Zf,onContextMenu:zl},$l.current.get(f.id)??f.id))}),T&&Je&&!Y&&!le&&!yf&&!Oo&&(0,V.jsx)(Aw,{x:Qe.x,y:Qe.y,elementName:Je.elementName,reactComponents:Je.reactComponents}),T&&(0,V.jsxs)("div",{className:j.overlay,"data-feedback-toolbar":!0,style:Y||le?{zIndex:"inherit"}:void 0,children:[Je?.rect&&!Y&&!yf&&!Oo&&(0,V.jsx)("div",{className:`${j.hoverHighlight} ${j.enter}`,style:{left:Je.rect.left,top:Je.rect.top,width:Je.rect.width,height:Je.rect.height,borderColor:"color-mix(in srgb, var(--agentation-color-accent) 50%, transparent)",backgroundColor:"color-mix(in srgb, var(--agentation-color-accent) 4%, transparent)",...Je.isPiercing?{borderStyle:"dashed"}:{}}}),wn.filter(f=>f.element.isConnected).map((f,x)=>{let k=Ft(f.element),L=wn.length>1;return(0,V.jsx)("div",{className:L?j.multiSelectOutline:j.singleSelectOutline,style:{position:"fixed",left:k.left,top:k.top,width:k.width,height:k.height,...L?{}:{borderColor:"color-mix(in srgb, var(--agentation-color-accent) 60%, transparent)",backgroundColor:"color-mix(in srgb, var(--agentation-color-accent) 5%, transparent)"}}},x)}),We&&!Y&&(()=>{let f=Re.find(D=>D.id===We);if(!f?.boundingBox)return null;if(f.elementBoundingBoxes?.length)return ct.length>0?ct.filter(D=>D.isConnected).map((D,R)=>{let B=Ft(D);return(0,V.jsx)("div",{className:`${j.multiSelectOutline} ${j.enter}`,style:{left:B.left,top:B.top,width:B.width,height:B.height}},`hover-outline-live-${R}`)}):f.elementBoundingBoxes.map((D,R)=>(0,V.jsx)("div",{className:`${j.multiSelectOutline} ${j.enter}`,style:{left:D.x,top:D.y-Ir,width:D.width,height:D.height}},`hover-outline-${R}`));let x=yt&&yt.isConnected?Ft(yt):null,k=x?{x:x.left,y:x.top,width:x.width,height:x.height}:{x:f.boundingBox.x,y:f.isFixed?f.boundingBox.y:f.boundingBox.y-Ir,width:f.boundingBox.width,height:f.boundingBox.height},L=f.isMultiSelect;return(0,V.jsx)("div",{className:`${L?j.multiSelectOutline:j.singleSelectOutline} ${j.enter}`,style:{left:k.x,top:k.y,width:k.width,height:k.height,...L?{}:{borderColor:"color-mix(in srgb, var(--agentation-color-accent) 60%, transparent)",backgroundColor:"color-mix(in srgb, var(--agentation-color-accent) 5%, transparent)"}}})})(),Y&&(0,V.jsxs)(V.Fragment,{children:[Y.multiSelectElements?.length?Y.multiSelectElements.filter(f=>f.isConnected).map((f,x)=>{let k=Ft(f);return(0,V.jsx)("div",{className:`${j.multiSelectOutline} ${Wn?j.exit:j.enter}`,style:{left:k.left,top:k.top,width:k.width,height:k.height}},`pending-multi-${x}`)}):Y.targetElement&&Y.targetElement.isConnected?(()=>{let f=Ft(Y.targetElement);return(0,V.jsx)("div",{className:`${j.singleSelectOutline} ${Wn?j.exit:j.enter}`,style:{left:f.left,top:f.top,width:f.width,height:f.height,borderColor:"color-mix(in srgb, var(--agentation-color-accent) 60%, transparent)",backgroundColor:"color-mix(in srgb, var(--agentation-color-accent) 5%, transparent)"}})})():Y.boundingBox&&(0,V.jsx)("div",{className:`${Y.isMultiSelect?j.multiSelectOutline:j.singleSelectOutline} ${Wn?j.exit:j.enter}`,style:{left:Y.boundingBox.x,top:Y.boundingBox.y-Ir,width:Y.boundingBox.width,height:Y.boundingBox.height,...Y.isMultiSelect?{}:{borderColor:"color-mix(in srgb, var(--agentation-color-accent) 60%, transparent)",backgroundColor:"color-mix(in srgb, var(--agentation-color-accent) 5%, transparent)"}}}),(()=>{let f=Hl(Y)??Y,x=f.x,k=f.isFixed?f.y:f.y-Ir;return(0,V.jsx)(V.Fragment,{children:(0,V.jsx)(af,{ref:id,element:Y.element,selectedText:Y.selectedText,allowEmpty:typeof l=="object"&&!!Y.attributes?.[l.attribute],onOpenSource:a&&Y.sourceFile?()=>a(Y.sourceFile):void 0,computedStyles:Y.computedStylesObj,placeholder:typeof l=="object"&&Y.attributes?.[l.attribute]?"Add a note (optional)":Y.element==="Area selection"?"What should change in this area?":Y.isMultiSelect?"Feedback for this group of elements...":"What should change?",onSubmit:N1,onExitComplete:ud,onCancel:dd,isExiting:Wn,lightMode:!yo,accentColor:Y.isMultiSelect?"var(--agentation-color-green)":"var(--agentation-color-accent)",style:{left:Math.max(160,Math.min(window.innerWidth-160,x/100*window.innerWidth)),...k>window.innerHeight-290?{bottom:window.innerHeight-k+20}:{top:k+20}}},Y.id)})})()]}),le&&(0,V.jsx)(V.Fragment,{children:le.elementBoundingBoxes?.length?is.length>0?is.filter(f=>f.isConnected).map((f,x)=>{let k=Ft(f);return(0,V.jsx)("div",{className:`${j.multiSelectOutline} ${j.enter}`,style:{left:k.left,top:k.top,width:k.width,height:k.height}},`edit-multi-live-${x}`)}):le.elementBoundingBoxes.map((f,x)=>(0,V.jsx)("div",{className:`${j.multiSelectOutline} ${j.enter}`,style:{left:f.x,top:f.y-Ir,width:f.width,height:f.height}},`edit-multi-${x}`)):(()=>{let f=eo&&eo.isConnected?Ft(eo):null,x=f?{x:f.left,y:f.top,width:f.width,height:f.height}:le.boundingBox?{x:le.boundingBox.x,y:le.isFixed?le.boundingBox.y:le.boundingBox.y-Ir,width:le.boundingBox.width,height:le.boundingBox.height}:null;return x?(0,V.jsx)("div",{className:`${le.isMultiSelect?j.multiSelectOutline:j.singleSelectOutline} ${j.enter}`,style:{left:x.x,top:x.y,width:x.width,height:x.height,...le.isMultiSelect?{}:{borderColor:"color-mix(in srgb, var(--agentation-color-accent) 60%, transparent)",backgroundColor:"color-mix(in srgb, var(--agentation-color-accent) 5%, transparent)"}}}):null})()}),Oo&&(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)("div",{ref:_s,className:j.dragSelection}),(0,V.jsx)("div",{ref:gi,className:j.highlightsContainer})]})]}),(0,V.jsx)(Nw,{ref:Pl,annotation:Hn?Hl(Hn)??le:null,editing:!!le,exiting:zr,restorePreview:mo,scrollY:Ir,lightMode:!yo,onExited:$1,editorProps:Hn?{element:Hn.element,selectedText:Hn.selectedText,allowEmpty:typeof l=="object"&&!!Hn.attributes?.[l.attribute],onOpenSource:a&&Hn.sourceFile?()=>a(Hn.sourceFile):void 0,computedStyles:$2(Hn.computedStyles),placeholder:"Edit your feedback...",initialValue:Hn.comment,submitLabel:"Save",onSubmit:I1,onCancel:R1,onDelete:()=>_d(Hn.id),accentColor:Hn.isMultiSelect?"var(--agentation-color-green)":"var(--agentation-color-accent)"}:void 0})]})]})}Ct();var o1="unpeel-agentation-images-v1",Hw=/^image\/(png|jpeg|gif|webp)$/;var Uw=e=>`{{unpeel-image:${e}}}`,Fc="Each [Image #N] above is an image the user attached to that comment, saved as a file on this Mac. Read the image file at that path to see it.",Yw=/^\[Image #\d+\]: .*$/,Mr=e=>`[Image #${e}]`,Qw=/\[Image #(\d+)\]/g,Vw=`
.unpeel-images { display: flex; flex-wrap: wrap; gap: 8px; margin: 8px 0 2px; }
.unpeel-images:empty { display: none; }
.unpeel-images .ui-item { position: relative; width: 52px; height: 52px; flex: none; border-radius: 8px;
  overflow: hidden; background: rgba(255,255,255,.1); box-shadow: inset 0 0 0 1px rgba(255,255,255,.1); }
.unpeel-images .ui-thumb { display: block; width: 100%; height: 100%; object-fit: cover; }
.unpeel-images .ui-thumb:not([src]) { visibility: hidden; }
.unpeel-images .ui-item.uploading .ui-thumb { opacity: .4; }
.unpeel-images .ui-label { position: absolute; left: 3px; bottom: 3px; padding: 1px 5px; border-radius: 5px;
  font: 600 10px/14px system-ui, -apple-system, sans-serif; color: #fff; background: rgba(0,0,0,.62); }
.unpeel-images .ui-item.uploading .ui-label::after { content: "\u2026"; }
.unpeel-images .ui-remove { all: unset; position: absolute; top: 3px; right: 3px; width: 16px; height: 16px;
  cursor: pointer; display: flex; align-items: center; justify-content: center; border-radius: 50%;
  color: #fff; background: rgba(0,0,0,.62); font: 600 12px/1 system-ui, -apple-system, sans-serif; }
.unpeel-images .ui-remove:hover { background: rgba(0,0,0,.85); }
.unpeel-images .ui-error { flex-basis: 100%; font: 11.5px/1.3 system-ui, -apple-system, sans-serif; color: #ff8a80; }
[data-agentation-theme="light"] .unpeel-images .ui-item { background: rgba(0,0,0,.05); box-shadow: inset 0 0 0 1px rgba(0,0,0,.08); }
[data-agentation-theme="light"] .unpeel-images .ui-error { color: #c62828; }
textarea.unpeel-drop-target { outline: 2px dashed currentColor; outline-offset: -4px; }
`;function Xw(){try{let e=JSON.parse(localStorage.getItem(o1)||"{}");return e&&typeof e=="object"?e:{}}catch{return{}}}function ci(e){return String(e||"").split(`
`).filter(o=>!Yw.test(o)&&o!==Fc).join(`
`).replace(/\s+$/,"")}function Gw(e,t,n){let o=e,r=0,i=[],s=[];for(let l of t||[]){let a=n(l);if(!a)continue;let u=ci(l.comment),p=a.images.filter(C=>C.id&&u.includes(Mr(C.n))).sort((C,b)=>C.n-b.n);if(!p.length)continue;let _=p.map(C=>`${Mr(C.n)}: ${Uw(C.id)}`);i.push(...p.map(C=>C.id));let m=o.indexOf(l.comment,r);if(m>=0){let C=`${u}
${_.join(`
`)}`;o=o.slice(0,m)+C+o.slice(m+l.comment.length),r=m+C.length}else{let C=u.length>60?`${u.slice(0,60)}\u2026`:u;s.push(`Images for "${C}":
${_.join(`
`)}`)}}return i.length?(s.length&&(o+=`

${s.join(`

`)}`),{text:`${o}

${Fc}`,images:[...new Set(i)]}):{text:e,images:[]}}function pf(e,t){Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,"value").set.call(e,t),e.dispatchEvent(new Event("input",{bubbles:!0}))}function qw(e,t){let n=e.value,o=e.getRootNode().activeElement===e,r=o?e.selectionStart:n.length,i=o?e.selectionEnd:n.length,s=n.slice(0,r),l=n.slice(i),a=s&&!/\s$/.test(s)?" ":"",u=l&&/^\s/.test(l)?"":" ",p=a+t+u;pf(e,s+p+l);let _=s.length+p.length;e.setSelectionRange(_,_)}function Zg(e,t){let n=Mr(t).replace(/[[\]#]/g,"\\$&"),o=e.value.replace(new RegExp(` ?${n} ?`,"g"),r=>r.startsWith(" ")&&r.endsWith(" ")?" ":"").replace(/^ +/,"");pf(e,o)}function Kw(e){return new Promise(t=>{let n=URL.createObjectURL(e),o=new Image;o.onload=()=>{try{let i=Math.max(96/o.naturalWidth,96/o.naturalHeight),s=document.createElement("canvas");s.width=96,s.height=96;let l=s.getContext("2d"),a=o.naturalWidth*i,u=o.naturalHeight*i;l.drawImage(o,(96-a)/2,(96-u)/2,a,u),t(s.toDataURL("image/jpeg",.75))}catch{t(null)}finally{URL.revokeObjectURL(n)}},o.onerror=()=>{URL.revokeObjectURL(n),t(null)},o.src=n})}function e1(e){return[...e||[]].filter(t=>Hw.test(t.type))}function Jw(e){let t=e.querySelector("[data-annotation-editor]"),n=t&&Object.keys(t).find(r=>r.startsWith("__reactFiber$")),o=n?t[n]:null;for(let r=0;o&&r<8;r+=1,o=o.return)if(o.key!=null&&o.memoizedProps?.variant==="card")return String(o.key);return null}function r1({upload:e,syncToServer:t}){let n=Xw(),o=new WeakMap,r=new WeakSet,i=null,s=null,l=null;function a(){let g={};for(let[A,$]of Object.entries(n)){let E=$.images.filter(F=>F.id).map(({n:F,id:T,path:Q,thumb:q})=>({n:F,id:T,path:Q,thumb:q}));E.length&&(g[A]={comment:$.comment,images:E})}try{localStorage.setItem(o1,JSON.stringify(g))}catch{}}function u(g){if(!g)return null;if(n[g.id])return n[g.id];let A=ci(g.comment);return Object.values(n).find($=>$.comment===A)||null}function p(g,A){let $=0;for(let E of g.images)$=Math.max($,E.n);for(let E of A.value.matchAll(Qw))$=Math.max($,Number(E[1]));return $+1}async function _(g,A){let $=C(g);if(!(!$||$.mode==="preview"))for(let E of A){let F={n:p($,g),id:null,path:null,thumb:null,uploading:!0};$.images.push(F),qw(g,Mr(F.n)),b(g),Kw(E).then(T=>{F.thumb=T,b(g)});try{if(E.size>20971520)throw new Error("Images can be up to 20 MB");let T=await e(E);F.id=T.id,F.path=T.path,F.uploading=!1,a()}catch(T){$.images=$.images.filter(Q=>Q!==F),g.isConnected&&Zg(g,F.n),$.error=T?.message||"Couldn't attach the image",setTimeout(()=>{$.error=null,b(g)},4e3)}b(g)}}function m(g,A){let $=C(g);$&&($.images=$.images.filter(E=>E!==A),Zg(g,A.n),b(g),g.focus())}function C(g){let A=g.closest("[data-annotation-card]"),$=o.get(g);if(!A)return $||o.set(g,{mode:"create",images:[]}),i=o.get(g),i;let E=Jw(A),F=!g.readOnly,T=E?n[E]:null;if(F){if($?.mode!=="edit"||$.annotationId!==E){o.set(g,{mode:"edit",annotationId:E,images:(T?.images||[]).map(q=>({...q}))});let Q=ci(g.value);Q!==g.value&&pf(g,Q)}return s=o.get(g),s}return o.set(g,{mode:"preview",annotationId:E,images:T?.images||[]}),o.get(g)}function b(g){let A=o.get(g),$=g.closest("[data-shared-note]")||g,E=A?.strip;if(E||(E=document.createElement("div"),E.className="unpeel-images",E.setAttribute("data-unpeel-images",""),A&&(A.strip=E)),$.nextElementSibling!==E&&$.after(E),E.replaceChildren(),!A)return;let F=A.mode!=="preview";for(let T of[...A.images].sort((Q,q)=>Q.n-q.n)){let Q=document.createElement("div");Q.className=`ui-item${T.uploading?" uploading":""}`;let q=document.createElement("img");q.className="ui-thumb",q.alt="",T.thumb&&(q.src=T.thumb);let Z=document.createElement("span");if(Z.className="ui-label",Z.textContent=`#${T.n}`,Q.title=Mr(T.n),Q.append(q,Z),F){let ce=document.createElement("button");ce.type="button",ce.className="ui-remove",ce.setAttribute("aria-label",`Remove ${Mr(T.n)}`),ce.textContent="\xD7",ce.addEventListener("mousedown",ee=>ee.preventDefault()),ce.addEventListener("click",ee=>{ee.stopPropagation(),m(g,T)}),Q.appendChild(ce)}E.appendChild(Q)}if(A.error){let T=document.createElement("div");T.className="ui-error",T.textContent=A.error,E.appendChild(T)}}function I(g){if(r.has(g))return;r.add(g),g.addEventListener("paste",$=>{let E=e1($.clipboardData?.files);!E.length||g.readOnly||($.preventDefault(),$.stopPropagation(),_(g,E))},!0);let A=$=>[...$.dataTransfer?.types||[]].includes("Files");for(let $ of["dragenter","dragover"])g.addEventListener($,E=>{!A(E)||g.readOnly||(E.preventDefault(),E.stopPropagation(),E.dataTransfer.dropEffect="copy",g.classList.add("unpeel-drop-target"))},!0);g.addEventListener("dragleave",()=>g.classList.remove("unpeel-drop-target")),g.addEventListener("drop",$=>{g.classList.remove("unpeel-drop-target");let E=e1($.dataTransfer?.files);!E.length||g.readOnly||($.preventDefault(),$.stopPropagation(),g.focus(),_(g,E))},!0),g.addEventListener("input",()=>{let $=o.get(g);if(!$||$.mode==="preview")return;let E=$.images.filter(F=>g.value.includes(Mr(F.n)));E.length!==$.images.length&&($.images=E,b(g))})}function M(){if(l)for(let g of l.querySelectorAll("[data-annotation-editor] textarea"))I(g),C(g),b(g)}function y(g){if(l=g,!g.querySelector("style[data-unpeel-images]")){let E=document.createElement("style");E.setAttribute("data-unpeel-images",""),E.textContent=Vw,g.appendChild(E)}let A=!1;new MutationObserver(E=>{E.every(F=>F.target.closest?.("[data-unpeel-images]")||F.target.matches?.("[data-unpeel-images]"))||A||(A=!0,requestAnimationFrame(()=>{A=!1;try{M()}catch(F){console.warn("[Unpeel] comment images:",F)}}))}).observe(g,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["readonly","data-annotation-popup","data-state","data-preview"]}),M()}function w(){let g=()=>{let $=document.querySelector("agentation-toolbar")?.shadowRoot;return $?(y($),!0):!1};if(g())return;let A=new MutationObserver(()=>{g()&&A.disconnect()});A.observe(document.documentElement,{childList:!0,subtree:!0})}function h(g,A){let $=ci(g.comment),E=(A?.images||[]).filter(F=>$.includes(Mr(F.n)));E.length?n[g.id]={comment:$,images:E}:delete n[g.id],a(),E.length&&t?.(g,E)}return{start:w,entryFor:u,expand:(g,A)=>Gw(g,A,u),onAnnotationAdd(g){h(g,i),i=null},onAnnotationUpdate(g){let A=s?.annotationId===g.id?s:n[g.id];h(g,A),s=null},onAnnotationDelete(g){delete n[g.id],a()},onAnnotationsClear(g){for(let A of g||[])delete n[A.id];a()}}}var t1="feedback-toolbar-settings",n1="unpeel-agentation-defaults-v1";function i1(e=window.localStorage){try{if(e.getItem(n1))return!1;let t={};try{let n=JSON.parse(e.getItem(t1)||"{}");n&&typeof n=="object"&&!Array.isArray(n)&&(t=n)}catch{}return e.setItem(t1,JSON.stringify({...t,outputDetail:"detailed"})),e.setItem(n1,"1"),!0}catch{return!1}}var _1=Ee(Dt()),qo=typeof UNPEEL_BRIDGE=="object"&&UNPEEL_BRIDGE?UNPEEL_BRIDGE:null,Ml=window.fetch.bind(window),d1=qo?`http://127.0.0.1:${qo.port}/browser-bridge`:null;async function s1(e,t){let n=await Ml(`${d1}${e}`,{method:"POST",headers:{"Content-Type":"text/plain"},body:JSON.stringify({token:qo.token,...t})}),o=await n.json().catch(()=>({}));if(!n.ok)throw new Error(o.error||`Unpeel answered ${n.status}`);return o}var Zw=typeof bn=="object"?bn:{},eb='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',tb='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><line x1="16.5" y1="16.5" x2="21" y2="21"/></svg>',nb=`
[data-unpeel-send], [data-unpeel-send] *:not(svg):not(svg *) { all: revert; box-sizing: border-box; }
[data-unpeel-send] svg { display: block; overflow: visible; }
[data-unpeel-send] { position: fixed; z-index: 2147483647; width: 300px;
  background: #1a1a1a; color: #fff; border-radius: 1rem; padding: 13px 0 8px;
  box-shadow: 0 4px 20px rgba(0,0,0,.3), 0 0 0 1px rgba(255,255,255,.08);
  font: 13px/1.35 system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  -webkit-font-smoothing: antialiased; cursor: default; user-select: none;
  transform-origin: bottom right; animation: unpeel-send-in .22s cubic-bezier(.19,1,.22,1); }
[data-unpeel-send].below { transform-origin: top right; }
@keyframes unpeel-send-in { from { opacity: 0; transform: scale(.94) translateY(6px); } }
[data-unpeel-send] .us-head { display: flex; align-items: center; justify-content: space-between;
  min-height: 24px; margin: 0 16px 8px; padding-bottom: 9px; border-bottom: 1px solid rgba(255,255,255,.07); }
[data-unpeel-send] .us-title { font-size: .8125rem; font-weight: 600; letter-spacing: -.0094em; }
[data-unpeel-send] .us-hint { font-size: 11px; color: rgba(255,255,255,.45); }
[data-unpeel-send] .us-search { display: flex; align-items: center; gap: 7px; margin: 0 10px 6px;
  padding: 0 10px; height: 30px; border-radius: 8px; background: rgba(255,255,255,.06);
  color: rgba(255,255,255,.45); }
[data-unpeel-send] .us-search input { all: unset; flex: 1; min-width: 0; font: inherit;
  color: #fff; caret-color: #fff; }
[data-unpeel-send] .us-search input::placeholder { color: rgba(255,255,255,.4); }
[data-unpeel-send] .us-list { max-height: 300px; overflow-y: auto; padding: 0 6px; scrollbar-width: none; }
[data-unpeel-send] .us-list::-webkit-scrollbar { display: none; }
[data-unpeel-send] .us-section { padding: 8px 10px 4px; font-size: 11px; font-weight: 500;
  color: rgba(255,255,255,.4); }
[data-unpeel-send] .us-row { display: flex; align-items: center; gap: 9px; padding: 6px 10px;
  border-radius: 8px; cursor: pointer; }
[data-unpeel-send] .us-row.active { background: rgba(255,255,255,.08); }
[data-unpeel-send] .us-icon { flex: none; width: 24px; height: 24px; border-radius: 6px;
  display: flex; align-items: center; justify-content: center;
  background: rgba(255,255,255,.08); color: rgba(255,255,255,.85); }
[data-unpeel-send] .us-icon svg { display: block; }
[data-unpeel-send] .us-text { min-width: 0; flex: 1; }
[data-unpeel-send] .us-name { font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
[data-unpeel-send] .us-project { display: flex; align-items: center; gap: 5px; font-size: 11.5px;
  font-weight: 600; color: rgba(255,255,255,.7); }
[data-unpeel-send] .us-project span:last-child { min-width: 0; white-space: nowrap; overflow: hidden;
  text-overflow: ellipsis; }
[data-unpeel-send] .us-dot { flex: none; width: 7px; height: 7px; border-radius: 50%;
  background: rgba(255,255,255,.35); }
[data-unpeel-send].light .us-project { color: rgba(0,0,0,.6); }
[data-unpeel-send].light .us-dot { background: rgba(0,0,0,.25); }
[data-unpeel-send] .us-meta { font-size: 11.5px; color: rgba(255,255,255,.5); white-space: nowrap;
  overflow: hidden; text-overflow: ellipsis; }
[data-unpeel-send] .us-empty { padding: 18px 16px; text-align: center; color: rgba(255,255,255,.5); }
[data-unpeel-send] .us-foot { margin: 6px 16px 0; padding-top: 8px; border-top: 1px solid rgba(255,255,255,.07);
  font-size: 11px; color: rgba(255,255,255,.4); }
[data-unpeel-send].light { background: #fff; color: rgba(0,0,0,.85);
  box-shadow: 0 2px 8px rgba(0,0,0,.08), 0 4px 16px rgba(0,0,0,.06), 0 0 0 1px rgba(0,0,0,.04); }
[data-unpeel-send].light .us-head, [data-unpeel-send].light .us-foot { border-color: rgba(0,0,0,.07); }
[data-unpeel-send].light .us-hint, [data-unpeel-send].light .us-section,
[data-unpeel-send].light .us-foot, [data-unpeel-send].light .us-meta { color: rgba(0,0,0,.45); }
[data-unpeel-send].light .us-search { background: rgba(0,0,0,.05); color: rgba(0,0,0,.4); }
[data-unpeel-send].light .us-search input { color: rgba(0,0,0,.85); caret-color: rgba(0,0,0,.85); }
[data-unpeel-send].light .us-search input::placeholder { color: rgba(0,0,0,.35); }
[data-unpeel-send].light .us-row.active { background: rgba(0,0,0,.05); }
[data-unpeel-send].light .us-icon { background: rgba(0,0,0,.06); color: rgba(0,0,0,.75); }
`;function Ut(e,t,n){let o=document.createElement(e);return t&&(o.className=t),n!=null&&(o.textContent=n),o}function ob(e){let t=Ut("span","us-icon");return t.innerHTML=e,t}function rb(){if(document.getElementById("unpeel-send-style"))return;let e=Ut("style");e.id="unpeel-send-style",e.textContent=nb,(document.head||document.documentElement).appendChild(e)}function u1(){return document.querySelector("agentation-toolbar")?.shadowRoot||document}function ib(){let e=u1(),t=e.querySelector('[class*="toolbarContainer"]')||e.querySelector("[data-feedback-toolbar]");return t?{rect:t.getBoundingClientRect(),bar:t}:null}function sb(e){let t=getComputedStyle(e).backgroundColor.match(/\d+/g);return!!t&&Number(t[0])>200}var hf=null,lb={sky:["#2095C9","#7DD3FC"],blue:["#4F73E6","#7EA6FF"],violet:["#7B5BDA","#B79CFF"],rose:["#D75F8F","#F79AC0"],amber:["#B87511","#F8C86A"],moss:["#5F9A3D","#9DD67A"],teal:["#159B91","#64DCCB"],graphite:["#687083","#B8BCC8"]};function ab(e,t){let n=Ut("div","us-project"),o=Ut("span","us-dot"),r=lb[e.color];return r&&(o.style.background=r[t?0:1]),n.append(o,Ut("span",null,e.project||"No project")),n}function cb(){return[...u1().querySelectorAll("button")].find(e=>!e.closest("[data-unpeel-send]")&&(e.getAttribute("aria-label")==="Settings"||e.title==="Settings"))||null}function db(e){return hf?.cancel(),new Promise((t,n)=>{rb();let o=Ut("div");o.setAttribute("data-unpeel-send",""),o.setAttribute("data-feedback-toolbar","");let r=Ut("div","us-head");r.append(Ut("span","us-title","Send to session"));let i=Ut("label","us-search"),s=Ut("span");s.innerHTML=tb;let l=Ut("input");l.placeholder="Search open sessions",l.spellcheck=!1,i.append(s,l);let a=Ut("div","us-list"),u=Ut("div","us-foot","\u2191\u2193 move \xB7 \u21B5 send \xB7 esc close");o.append(r,i,a,u);let p=ib();if(p){let{rect:E,bar:F}=p;sb(F)&&o.classList.add("light"),o.style.right=`${Math.max(8,window.innerWidth-E.right)}px`,E.top>380?o.style.bottom=`${window.innerHeight-E.top+8}px`:(o.classList.add("below"),o.style.top=`${E.bottom+8}px`)}else o.style.right="20px",o.style.bottom="80px";let _=[],m=0,C=E=>{E.composedPath().includes(o)||y()},b=()=>{},I=()=>{b(),o.remove(),document.removeEventListener("mousedown",C,!0),hf=null},M=E=>{I(),t(E)},y=()=>{I(),n(new Error("cancelled"))};hf={cancel:y};let w=cb();w?.getAttribute("aria-expanded")==="true"&&w.click();let h=w&&new MutationObserver(()=>{w.getAttribute("aria-expanded")==="true"&&y()});h?.observe(w,{attributes:!0,attributeFilter:["aria-expanded"]}),b=()=>h?.disconnect();function g(E,F){let T=Ut("div","us-row"+(F===m?" active":""));T.appendChild(ob(Zw[E.agent]||eb));let Q=Ut("div","us-text");return Q.append(ab(E,o.classList.contains("light")),Ut("div","us-name",E.title)),T.appendChild(Q),T.title=E.agent?`${E.agent} \u2014 ${E.title}`:E.title,T.addEventListener("mouseenter",()=>{m=F,$()}),T.addEventListener("click",q=>{q.stopPropagation(),M(E)}),T}function A(){let E=l.value.trim().toLowerCase(),F=q=>!E||[q.title,q.project,q.workspace,q.agent].some(Z=>Z&&Z.toLowerCase().includes(E)),T=e.filter(q=>q.inThisProject&&F(q)),Q=e.filter(q=>!q.inThisProject&&F(q));if(_=[...T,...Q],m=Math.min(m,Math.max(_.length-1,0)),a.replaceChildren(),!_.length){a.appendChild(Ut("div","us-empty",e.length?"No matching sessions":"No open sessions"));return}T.length&&(a.appendChild(Ut("div","us-section",qo?.projectName||"This project")),T.forEach((q,Z)=>a.appendChild(g(q,Z)))),Q.length&&(a.appendChild(Ut("div","us-section",T.length?"Other sessions":"Open sessions")),Q.forEach((q,Z)=>a.appendChild(g(q,T.length+Z))))}function $(){let E=a.querySelectorAll(".us-row");E.forEach((F,T)=>F.classList.toggle("active",T===m)),E[m]?.scrollIntoView({block:"nearest"})}l.addEventListener("input",()=>{m=0,A()}),o.addEventListener("keydown",E=>{E.stopPropagation(),E.key==="Escape"?y():E.key==="ArrowDown"?(m=Math.min(m+1,_.length-1),$(),E.preventDefault()):E.key==="ArrowUp"?(m=Math.max(m-1,0),$(),E.preventDefault()):E.key==="Enter"&&_[m]&&(M(_[m]),E.preventDefault())});for(let E of["mousedown","mouseup","click","pointerdown","pointerup"])o.addEventListener(E,F=>F.stopPropagation());document.documentElement.appendChild(o),setTimeout(()=>document.addEventListener("mousedown",C,!0),0),A(),l.focus()})}var Wc=qo?.agentationEndpoint||"http://localhost:4747",mf=null;async function ub(){let e=new AbortController,t=setTimeout(()=>e.abort(),800);try{return(await Ml(`${Wc}/health`,{signal:e.signal})).ok}catch{return!1}finally{clearTimeout(t)}}function _b(e,t){if(!t)return"";let n=(e||[]).map(r=>r.id).filter(Boolean),o=e?.find(r=>r.sessionId)?.sessionId||mf;return n.length?`

---
These comments are synced to Agentation`+(o?` (session ${o})`:"")+". As you finish each one, mark it done with the Agentation MCP tool `agentation_resolve` so it disappears from the page. Annotation ids: "+n.join(", ")+".":""}async function fb(e){if(!qo)throw new Error("Unpeel bridge unavailable");let t=JSON.stringify({token:qo.token})+`
`,n=await Ml(`${d1}/image`,{method:"POST",headers:{"Content-Type":"text/plain"},body:new Blob([t,e])}),o=await n.json().catch(()=>({}));if(!n.ok||!o.image)throw new Error(o.error||`Unpeel answered ${n.status}`);return o.image}var l1=e=>new Promise(t=>setTimeout(t,e));async function pb(e,t){for(let i=0;i<40&&t.some(s=>s.uploading);i+=1)await l1(500);let n=t.filter(i=>i.path);if(!n.length)return;let o=ci(e.comment),r=`${o}

${n.map(i=>`[Image #${i.n}]: ${i.path}`).join(`
`)}
${Fc}`;for(let i=1;i<=6;i+=1){await l1(400*i);let s=e.sessionId||mf;if(s)try{let l=await(await Ml(`${Wc}/sessions/${s}`)).json(),a=(l.annotations||[]).find(u=>u.id===e.id)||(l.annotations||[]).find(u=>ci(u.comment)===o);if(!a)continue;a.comment!==r&&await Ml(`${Wc}/annotations/${a.id}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({comment:r})});return}catch{}}}var Lr=null;async function hb(e,t,n){if(!qo)throw new Error("Unpeel bridge unavailable");let{sessions:o=[]}=await s1("/sessions",{projectId:qo.projectId}),r=await db(o),i=Lr?Lr.expand(e,t):{text:e,images:[]},s=i.text+_b(t,n);await s1("/send",{sessionId:r.id,home:r.home,text:s,images:i.images})}async function a1(){if(window.top!==window||window.__unpeelAgentationMounted)return;window.__unpeelAgentationMounted=!0,i1();let e=await ub();Lr=r1({upload:fb,syncToServer:e?pb:null});let t=document.createElement("div");t.setAttribute("data-unpeel-agentation",""),document.documentElement.appendChild(t),(0,c1.createRoot)(t).render((0,_1.jsx)(Jg,{endpoint:e?Wc:void 0,onSessionCreated:n=>{mf=n},onSubmit:(n,o)=>hb(n,o,e),onAnnotationAdd:Lr.onAnnotationAdd,onAnnotationUpdate:Lr.onAnnotationUpdate,onAnnotationDelete:Lr.onAnnotationDelete,onAnnotationsClear:Lr.onAnnotationsClear})),Lr.start()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",a1,{once:!0}):a1();})();
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.min.js:
  (**
   * @license React
   * react-jsx-runtime.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
