import{r as e}from"./shapes-BV-G_ZsE.js";import{n as t}from"./icon-shape-BQndlDQZ.js";import{i as n,n as r,o as i,s as a,t as o}from"./geometry-CmOulKRv.js";import{i as s}from"./borders-WE6YLGKD.js";var c=`studio`,l=e=>e===`studio`||e===`studio-card`||e===`studio-well`,u={angle:0,length:14,soft:12,dark:45},d=e=>({...u,...e}),f=e=>({x:-Math.sin(e.angle*Math.PI/180),y:Math.cos(e.angle*Math.PI/180)}),p={icon:100,widget:140,dock:100},m=[`small`,`medium`,`large`];function h(e){let t=i(e.screen)?.layouts[e.layout];if(!t)return[];let r=[];l(e.dock)&&r.push({rect:t.dock,radius:t.radius.dock,kind:`dock`});let a=m.flatMap(n=>t.widgets[n].filter((t,r)=>e.widgets[n][r]));for(let n of m)t.widgets[n].forEach((i,a)=>{let o=e.widgets[n][a];l(o)&&r.push({rect:i,radius:t.radius.widget,kind:`widget`})});return t.icons.forEach((i,o)=>{let s=e.icons[o];l(s)&&!a.some(e=>n(i,e))&&r.push({rect:i,radius:t.radius.icon,kind:`icon`})}),r}function g(e){return l(e.dock)||e.icons.some(l)||m.some(t=>e.widgets[t].some(l))}function _(e){return g(e)?JSON.stringify([e.screen,e.layout,d(e.light),h(e).map(e=>e.rect)]):``}var v=6;function y(e,t,n,r,i,a,o){let s=f(n),c=Array.from({length:v},(e,t)=>1-.65*t/5),l=c.reduce((e,t)=>e+t,0),u=1-Math.min(.98,Math.max(0,n.dark/100));e.save(),o&&e.clip(o,`evenodd`),e.translate(-a,0),e.fillStyle=`#000`;for(let o=0;o<v;o++){let d=(o+1)/v;e.shadowColor=`rgba(0,0,0,${1-u**+(c[o]/l)})`,e.shadowBlur=n.soft*(.2+.8*d)*i,e.shadowOffsetX=(a+s.x*r*d)*i,e.shadowOffsetY=s.y*r*d*i,e.fill(t)}e.restore()}function b(t,n,r,a=!1){let o=h(n),s=i(n.screen);if(!o.length||!s)return;let c=d(n.light),l=[];for(let n of[`dock`,`widget`,`icon`]){let i=o.filter(e=>e.kind===n);if(!i.length)continue;let a=new Path2D;for(let t of i)e(t.rect.x,t.rect.y,t.rect.w,t.rect.h,t.radius).trace(a);l.push(()=>y(t,a,c,c.length*p[n]/100,r,s.ptWidth*3))}t.save(),a&&(t.globalCompositeOperation=`destination-over`,l.reverse());for(let e of l)e();t.restore()}var x=[`glow`,`neon`,`inset`,`long`,`platform`],S=e=>x.includes(e??``),C=e=>e===`glow`?`#5b7cfa`:e===`neon`?`#ff3ea5`:e===`platform`?`#f2f2f7`:`#000000`,w=.7,ee=e=>/^#[0-9a-f]{6}$/i.test(e??``);function te(n,r,a,o){let s=i(n)?.layouts[r];if(!s||a===`dock`||a===`border`)return null;let c=a===`icon`?s.icons[o-1]:s.widgets[a.slice(7)][o-1];if(!c)return null;let l=a===`icon`?s.radius.icon:s.radius.widget;return{rect:c,radius:l,path:(n=0,r=0,i=0)=>a===`icon`&&!n?t(c.x+r,c.y+i,c.w,c.h).toSvg(3):e(c.x-n+r,c.y-n+i,c.w+n*2,c.h+n*2,l+n).toSvg(3)}}function T(e,t,n,r,i,a={}){let o=S(r)?te(e,t,n,i):null;if(!o||!S(r))return null;let{rect:s,radius:c,path:l}=o,u=ee(a.color)?a.color:C(r),d=Math.max(0,Math.min(1,a.strength??.7)),f=e=>(e*d/w).toFixed(3),p=`x="${s.x-60}" y="${s.y-60}" width="${s.w+120}" height="${s.h+120}" filterUnits="userSpaceOnUse"`,m=``;if(r===`glow`)m=`<defs><filter id="soft" ${p}><feGaussianBlur stdDeviation="11"/></filter><filter id="core" ${p}><feGaussianBlur stdDeviation="4"/></filter></defs><path d="${l(5)}" fill="${u}" opacity="${f(.75)}" filter="url(#soft)"/><path d="${l(1)}" fill="${u}" opacity="${f(.7)}" filter="url(#core)"/>`;else if(r===`neon`)m=`<defs><filter id="haze" ${p}><feGaussianBlur stdDeviation="5"/></filter></defs><path d="${l(2.5)}" fill="none" stroke="${u}" stroke-width="5" opacity="${f(.8)}" filter="url(#haze)"/><path d="${l(2.5)}" fill="none" stroke="${u}" stroke-width="2.4" opacity="${f(.95)}"/><path d="${l(2.5)}" fill="none" stroke="#fff" stroke-width="0.8" opacity="${f(.75)}"/>`;else if(r===`inset`)m=`<path d="${l(6)}" fill="${u}" opacity="${f(.32)}"/><path d="${l(6,0,1.2)}" fill="none" stroke="#fff" stroke-width="1" opacity="${f(.3)}"/><path d="${l(6,0,-.6)}" fill="none" stroke="#000" stroke-width="1.2" opacity="${f(.45)}"/>`;else if(r===`long`){let e=Math.min(s.w,s.h)*.7,t=c*(1-Math.SQRT1_2),n=[s.x+s.w-t,s.y+t],r=[s.x+t,s.y+s.h-t],i=`M${n[0]} ${n[1]}L${n[0]+e} ${n[1]+e}L${r[0]+e} ${r[1]+e}L${r[0]} ${r[1]}Z`;m=`<defs><linearGradient id="fade" gradientUnits="userSpaceOnUse" x1="${s.x+s.w/2}" y1="${s.y+s.h/2}" x2="${s.x+s.w/2+e}" y2="${s.y+s.h/2+e}"><stop offset="0" stop-color="${u}" stop-opacity="${f(.5)}"/><stop offset="1" stop-color="${u}" stop-opacity="0"/></linearGradient></defs><clipPath id="swept"><path d="${i}"/><path d="${l(0,e,e)}"/></clipPath><rect x="${s.x}" y="${s.y}" width="${s.w+e}" height="${s.h+e}" fill="url(#fade)" clip-path="url(#swept)"/>`}else{let e=s.x-5,t=s.w+10,n=s.y+s.h-5;m=`<defs><filter id="under" ${p}><feGaussianBlur stdDeviation="3"/></filter></defs><rect x="${e+4}" y="${n+13-3}" width="${t-8}" height="7" rx="3.5" fill="#000" opacity="${f(.4)}" filter="url(#under)"/><rect x="${e}" y="${n}" width="${t}" height="13" rx="5" fill="${u}" opacity="${Math.min(1,.55+d*.45).toFixed(3)}"/><rect x="${e}" y="${n}" width="${t}" height="1.2" rx="0.6" fill="#fff" opacity="0.5"/>`}return{key:`shadow:${e}/${t}/${n}/${r}/${i}/${u}/${d}`,screen:e,layout:t,kind:n,style:r,slot:i,svg:`<svg xmlns="http://www.w3.org/2000/svg">${m}</svg>`}}var ne=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/border/btns-no-notch</title>
    <g id="14P/border/btns-no-notch" stroke="none" fill="none">
        <g id="Group-3" stroke-width="1" fill-rule="evenodd"></g>
        <g id="Group-4" stroke-width="1" fill-rule="evenodd" transform="translate(-5, 172.2787)"></g>
        <path d="M383.6,263.866667 L389.5,256 C390.880712,254.159051 393.492384,253.785955 395.333333,255.166667 C396.382524,255.95356 397,257.188511 397,258.5 L397,373.5 C397,375.801186 395.13452,377.666667 392.833333,377.666667 C391.521845,377.666667 390.286893,377.049191 389.5,376 L383.6,368.133333 C382.561423,366.748564 382,365.064295 382,363.333333 L382,268.666667 C382,266.935705 382.561423,265.251436 383.6,263.866667 Z" id="Rectangle" fill="color(display-p3 0.000 0.000 0.000)" fill-rule="evenodd"></path>
        <path d="M-2.4,220.866667 L3.5,213 C4.88071187,211.159051 7.49238417,210.785955 9.33333333,212.166667 C10.3825243,212.95356 11,214.188511 11,215.5 L11,286.932736 C11,289.233922 9.13451979,291.099403 6.83333333,291.099403 C5.52184457,291.099403 4.28689326,290.481927 3.5,289.432736 L-2.4,281.566069 C-3.43857703,280.1813 -4,278.497031 -4,276.766069 L-4,225.666667 C-4,223.935705 -3.43857703,222.251436 -2.4,220.866667 Z" id="Rectangle" fill="color(display-p3 0.000 0.000 0.000)" fill-rule="evenodd" transform="translate(3.5, 251.2164) scale(-1, 1) translate(-3.5, -251.2164)"></path>
        <path d="M-2.4,306.866667 L3.5,299 C4.88071187,297.159051 7.49238417,296.785955 9.33333333,298.166667 C10.3825243,298.95356 11,300.188511 11,301.5 L11,372.932736 C11,375.233922 9.13451979,377.099403 6.83333333,377.099403 C5.52184457,377.099403 4.28689326,376.481927 3.5,375.432736 L-2.4,367.566069 C-3.43857703,366.1813 -4,364.497031 -4,362.766069 L-4,311.666667 C-4,309.935705 -3.43857703,308.251436 -2.4,306.866667 Z" id="Rectangle" fill="color(display-p3 0.000 0.000 0.000)" fill-rule="evenodd" transform="translate(3.5, 337.2164) scale(-1, 1) translate(-3.5, -337.2164)"></path>
        <path d="M70.506843,-3.62733656e-15 L322.493157,3.62733656e-15 C347.009922,-2.107587e-15 355.900294,2.55270431 364.863257,7.34614935 C373.82622,12.1395944 380.860406,19.1737802 385.653851,28.1367432 C390.447296,37.0997061 393,45.9900777 393,70.506843 L393,781.493157 C393,806.009922 390.447296,814.900294 385.653851,823.863257 C380.860406,832.82622 373.82622,839.860406 364.863257,844.653851 C355.900294,849.447296 347.009922,852 322.493157,852 L70.506843,852 C45.9900777,852 37.0997061,849.447296 28.1367432,844.653851 C19.1737802,839.860406 12.1395944,832.82622 7.34614935,823.863257 C2.55270431,814.900294 0,806.009922 0,781.493157 L3.62733656e-15,70.506843 C-2.107587e-15,45.9900777 2.55270431,37.0997061 7.34614935,28.1367432 C12.1395944,19.1737802 19.1737802,12.1395944 28.1367432,7.34614935 C37.0997061,2.55270431 45.9900777,2.107587e-15 70.506843,-3.62733656e-15 Z" id="device" stroke="color(display-p3 0.000 0.000 0.000)" stroke-width="7"></path>
        <path d="M393,0 L393,852 L389.499,852 L389.5,96.458278 C389.5,83.2850907 388.148869,78.3828571 385.609264,73.5662219 L385.493009,73.3473144 C382.878403,68.4584256 379.041574,64.6215969 374.152686,62.0069906 L373.495439,61.6631414 L373.055261,61.4421219 C368.566145,59.2286072 363.580143,58.038737 351.634835,58.00093 L41.3651645,58.00093 L40.1950409,58.0085317 L39.051975,58.0240742 C27.8478435,58.2188036 23.3644805,59.5911837 18.8473144,62.0069906 C13.9584256,64.6215969 10.1215969,68.4584256 7.50699056,73.3473144 L7.16314135,74.0045614 L6.94212193,74.4447392 C4.72860718,78.9338552 3.53873704,83.9198566 3.50092996,95.8651645 L3.5,848.5 C3.5,850.368564 2.03572318,851.895126 0.192035275,852 L0,852 L0,0 L393,0 Z" id="Path" fill="color(display-p3 0.000 0.000 0.000)" fill-rule="evenodd"></path>
    </g>
</svg>`,re=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/border/btns</title>
    <g id="14P/border/btns" stroke="none" fill="none">
        <g id="Group-3" stroke-width="1" fill-rule="evenodd"></g>
        <g id="Group-4" stroke-width="1" fill-rule="evenodd" transform="translate(-5, 172.2787)"></g>
        <path d="M383.6,263.866667 L389.5,256 C390.880712,254.159051 393.492384,253.785955 395.333333,255.166667 C396.382524,255.95356 397,257.188511 397,258.5 L397,373.5 C397,375.801186 395.13452,377.666667 392.833333,377.666667 C391.521845,377.666667 390.286893,377.049191 389.5,376 L383.6,368.133333 C382.561423,366.748564 382,365.064295 382,363.333333 L382,268.666667 C382,266.935705 382.561423,265.251436 383.6,263.866667 Z" id="Rectangle" fill="color(display-p3 0.000 0.000 0.000)" fill-rule="evenodd"></path>
        <path d="M-2.4,220.866667 L3.5,213 C4.88071187,211.159051 7.49238417,210.785955 9.33333333,212.166667 C10.3825243,212.95356 11,214.188511 11,215.5 L11,286.932736 C11,289.233922 9.13451979,291.099403 6.83333333,291.099403 C5.52184457,291.099403 4.28689326,290.481927 3.5,289.432736 L-2.4,281.566069 C-3.43857703,280.1813 -4,278.497031 -4,276.766069 L-4,225.666667 C-4,223.935705 -3.43857703,222.251436 -2.4,220.866667 Z" id="Rectangle" fill="color(display-p3 0.000 0.000 0.000)" fill-rule="evenodd" transform="translate(3.5, 251.2164) scale(-1, 1) translate(-3.5, -251.2164)"></path>
        <path d="M-2.4,306.866667 L3.5,299 C4.88071187,297.159051 7.49238417,296.785955 9.33333333,298.166667 C10.3825243,298.95356 11,300.188511 11,301.5 L11,372.932736 C11,375.233922 9.13451979,377.099403 6.83333333,377.099403 C5.52184457,377.099403 4.28689326,376.481927 3.5,375.432736 L-2.4,367.566069 C-3.43857703,366.1813 -4,364.497031 -4,362.766069 L-4,311.666667 C-4,309.935705 -3.43857703,308.251436 -2.4,306.866667 Z" id="Rectangle" fill="color(display-p3 0.000 0.000 0.000)" fill-rule="evenodd" transform="translate(3.5, 337.2164) scale(-1, 1) translate(-3.5, -337.2164)"></path>
        <path d="M70.506843,-3.62733656e-15 L322.493157,3.62733656e-15 C347.009922,-2.107587e-15 355.900294,2.55270431 364.863257,7.34614935 C373.82622,12.1395944 380.860406,19.1737802 385.653851,28.1367432 C390.447296,37.0997061 393,45.9900777 393,70.506843 L393,781.493157 C393,806.009922 390.447296,814.900294 385.653851,823.863257 C380.860406,832.82622 373.82622,839.860406 364.863257,844.653851 C355.900294,849.447296 347.009922,852 322.493157,852 L70.506843,852 C45.9900777,852 37.0997061,849.447296 28.1367432,844.653851 C19.1737802,839.860406 12.1395944,832.82622 7.34614935,823.863257 C2.55270431,814.900294 0,806.009922 0,781.493157 L3.62733656e-15,70.506843 C-2.107587e-15,45.9900777 2.55270431,37.0997061 7.34614935,28.1367432 C12.1395944,19.1737802 19.1737802,12.1395944 28.1367432,7.34614935 C37.0997061,2.55270431 45.9900777,2.107587e-15 70.506843,-3.62733656e-15 Z" id="device" stroke="color(display-p3 0.000 0.000 0.000)" stroke-width="7"></path>
    </g>
</svg>`,ie=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/border/hide-island</title>
    <g id="14P/border/hide-island" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M393,96.458278 C393,83.0854969 391.607616,78.2362033 388.993009,73.3473144 C386.378403,68.4584256 382.541574,64.6215969 377.652686,62.0069906 C372.763797,59.3923842 367.914503,58 354.541722,58 L37.8651645,58.00093 C24.940733,58.041836 20.1632348,59.4314081 15.3473144,62.0069906 C10.4584256,64.6215969 6.62159695,68.4584256 4.00699056,73.3473144 C1.39238417,78.2362033 -1.0537935e-15,83.0854969 1.81366828e-15,96.458278 L0,0 L393,0 Z" id="Combined-Shape" fill="color(display-p3 0.000 0.000 0.000)"></path>
    </g>
</svg>`,ae=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/border/holo-dark</title>
    <defs>
        <linearGradient x1="60.6383902%" y1="100%" x2="39.3616098%" y2="1.2468325e-14%" id="linearGradient-1">
            <stop stop-color="color(display-p3 0.455 0.310 0.478)" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.404 0.349 0.522)" offset="1.19902572%"></stop>
            <stop stop-color="color(display-p3 0.349 0.376 0.506)" offset="2.90310802%"></stop>
            <stop stop-color="color(display-p3 0.329 0.373 0.431)" offset="4.32733322%"></stop>
            <stop stop-color="color(display-p3 0.369 0.380 0.396)" offset="5.77923273%"></stop>
            <stop stop-color="color(display-p3 0.439 0.443 0.455)" offset="7.23758954%"></stop>
            <stop stop-color="color(display-p3 0.600 0.592 0.600)" offset="9.860082%"></stop>
            <stop stop-color="color(display-p3 0.596 0.588 0.675)" offset="11.4575192%"></stop>
            <stop stop-color="color(display-p3 0.553 0.545 0.624)" offset="12.642848%"></stop>
            <stop stop-color="color(display-p3 0.639 0.576 0.710)" offset="13.7814856%"></stop>
            <stop stop-color="color(display-p3 0.788 0.635 0.843)" offset="14.7510743%"></stop>
            <stop stop-color="color(display-p3 0.714 0.588 0.784)" offset="15.6198298%"></stop>
            <stop stop-color="color(display-p3 0.718 0.588 0.812)" offset="16.4677232%"></stop>
            <stop stop-color="color(display-p3 0.847 0.722 0.980)" offset="17.2904497%"></stop>
            <stop stop-color="color(display-p3 0.976 0.875 0.992)" offset="18.4189874%"></stop>
            <stop stop-color="color(display-p3 0.992 0.961 0.996)" offset="19.0024626%"></stop>
            <stop stop-color="color(display-p3 0.988 0.941 0.996)" offset="19.7092888%"></stop>
            <stop stop-color="color(display-p3 0.867 0.863 0.988)" offset="20.5419496%"></stop>
            <stop stop-color="color(display-p3 0.784 0.733 0.980)" offset="21.2582134%"></stop>
            <stop stop-color="color(display-p3 0.714 0.631 0.961)" offset="21.850795%"></stop>
            <stop stop-color="color(display-p3 0.612 0.482 0.769)" offset="22.6712035%"></stop>
            <stop stop-color="color(display-p3 0.592 0.447 0.722)" offset="23.6204269%"></stop>
            <stop stop-color="color(display-p3 0.639 0.455 0.741)" offset="24.7711512%"></stop>
            <stop stop-color="color(display-p3 0.753 0.467 0.835)" offset="25.8703827%"></stop>
            <stop stop-color="color(display-p3 0.722 0.569 0.969)" offset="26.7621527%"></stop>
            <stop stop-color="color(display-p3 0.776 0.698 0.980)" offset="27.8042619%"></stop>
            <stop stop-color="color(display-p3 0.882 0.733 0.980)" offset="28.7115956%"></stop>
            <stop stop-color="color(display-p3 0.980 0.894 0.992)" offset="29.8164565%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" offset="30.7845551%"></stop>
            <stop stop-color="color(display-p3 0.976 0.855 0.941)" offset="31.9846198%"></stop>
            <stop stop-color="color(display-p3 0.969 0.800 0.988)" offset="33.1134887%"></stop>
            <stop stop-color="color(display-p3 0.953 0.686 0.980)" offset="34.6084368%"></stop>
            <stop stop-color="color(display-p3 0.773 0.573 0.812)" offset="35.8232375%"></stop>
            <stop stop-color="color(display-p3 0.529 0.471 0.533)" offset="37.1555941%"></stop>
            <stop stop-color="color(display-p3 0.737 0.592 0.663)" offset="38.232639%"></stop>
            <stop stop-color="color(display-p3 0.682 0.639 0.592)" offset="39.1773919%"></stop>
            <stop stop-color="color(display-p3 0.541 0.537 0.541)" offset="39.9954824%"></stop>
            <stop stop-color="color(display-p3 0.576 0.545 0.576)" offset="41.4412948%"></stop>
            <stop stop-color="color(display-p3 0.698 0.608 0.682)" offset="42.6815941%"></stop>
            <stop stop-color="color(display-p3 0.643 0.576 0.627)" offset="43.8285536%"></stop>
            <stop stop-color="color(display-p3 0.847 0.667 0.851)" offset="44.9204449%"></stop>
            <stop stop-color="color(display-p3 0.690 0.647 0.871)" offset="45.6840323%"></stop>
            <stop stop-color="color(display-p3 0.690 0.706 0.976)" offset="46.5488116%"></stop>
            <stop stop-color="color(display-p3 0.675 0.878 0.988)" offset="47.3872845%"></stop>
            <stop stop-color="color(display-p3 0.667 0.957 0.992)" offset="48.4086747%"></stop>
            <stop stop-color="color(display-p3 0.592 0.773 0.718)" offset="49.2510059%"></stop>
            <stop stop-color="color(display-p3 0.600 0.553 0.596)" offset="49.7753803%"></stop>
            <stop stop-color="color(display-p3 0.467 0.420 0.431)" offset="50.3793754%"></stop>
            <stop stop-color="color(display-p3 0.557 0.471 0.475)" offset="51.6087616%"></stop>
            <stop stop-color="color(display-p3 0.788 0.655 0.529)" offset="52.639096%"></stop>
            <stop stop-color="color(display-p3 0.969 0.820 0.584)" offset="53.669781%"></stop>
            <stop stop-color="color(display-p3 0.953 0.690 0.588)" offset="54.6075168%"></stop>
            <stop stop-color="color(display-p3 0.914 0.553 0.659)" offset="55.5387637%"></stop>
            <stop stop-color="color(display-p3 0.604 0.357 0.525)" offset="56.3333926%"></stop>
            <stop stop-color="color(display-p3 0.459 0.322 0.427)" offset="57.4079217%"></stop>
            <stop stop-color="color(display-p3 0.518 0.345 0.475)" offset="58.3838895%"></stop>
            <stop stop-color="color(display-p3 0.525 0.333 0.478)" offset="59.2186795%"></stop>
            <stop stop-color="color(display-p3 0.443 0.341 0.396)" offset="60.4626219%"></stop>
            <stop stop-color="color(display-p3 0.529 0.412 0.443)" offset="63.2414555%"></stop>
            <stop stop-color="color(display-p3 0.584 0.471 0.498)" offset="64.391221%"></stop>
            <stop stop-color="color(display-p3 0.435 0.373 0.427)" offset="66.0806185%"></stop>
            <stop stop-color="color(display-p3 0.545 0.443 0.608)" offset="67.4709999%"></stop>
            <stop stop-color="color(display-p3 0.706 0.612 0.800)" offset="69.1565392%"></stop>
            <stop stop-color="color(display-p3 0.780 0.753 0.745)" offset="70.5928691%"></stop>
            <stop stop-color="color(display-p3 0.776 0.749 0.710)" offset="71.6917755%"></stop>
            <stop stop-color="color(display-p3 0.565 0.518 0.463)" offset="72.6630081%"></stop>
            <stop stop-color="color(display-p3 0.392 0.365 0.341)" offset="73.6465171%"></stop>
            <stop stop-color="color(display-p3 0.651 0.604 0.431)" offset="75.145807%"></stop>
            <stop stop-color="color(display-p3 0.906 0.827 0.475)" offset="76.2815423%"></stop>
            <stop stop-color="color(display-p3 0.941 0.592 0.627)" offset="77.4877788%"></stop>
            <stop stop-color="color(display-p3 0.741 0.533 0.604)" offset="79.0414353%"></stop>
            <stop stop-color="color(display-p3 0.475 0.475 0.490)" offset="82.0824562%"></stop>
            <stop stop-color="color(display-p3 0.573 0.612 0.635)" offset="84.4030322%"></stop>
            <stop stop-color="color(display-p3 0.914 0.937 0.675)" offset="85.4356464%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 0.639)" offset="86.6634542%"></stop>
            <stop stop-color="color(display-p3 0.910 0.792 0.557)" offset="88.1722144%"></stop>
            <stop stop-color="color(display-p3 0.655 0.561 0.475)" offset="89.5988987%"></stop>
            <stop stop-color="color(display-p3 0.384 0.361 0.361)" offset="91.9143887%"></stop>
            <stop stop-color="color(display-p3 0.408 0.333 0.333)" offset="93.8151145%"></stop>
            <stop stop-color="color(display-p3 0.710 0.412 0.486)" offset="94.5011856%"></stop>
            <stop stop-color="color(display-p3 0.588 0.357 0.435)" offset="95.4687353%"></stop>
            <stop stop-color="color(display-p3 0.361 0.286 0.314)" offset="96.5937727%"></stop>
            <stop stop-color="color(display-p3 0.282 0.255 0.263)" offset="98.0336102%"></stop>
            <stop stop-color="color(display-p3 0.259 0.247 0.247)" offset="100%"></stop>
        </linearGradient>
        <path d="M69.7928752,8.00060241 L323.185726,8.00060241 L325.209779,8.0097295 L327.155604,8.03007511 L329.025965,8.06194619 L330.23231,8.08974819 L331.407161,8.12289998 L333.112176,8.18285747 L334.211871,8.22978163 L335.807986,8.31082398 L337.342443,8.4049265 L338.332524,8.47506875 L339.297248,8.55124287 L340.237432,8.63353983 L341.153894,8.72205057 L342.047454,8.81686602 L342.918929,8.91807715 L343.769136,9.02577488 L344.598896,9.14005018 L345.409025,9.26099397 L346.200343,9.38869722 L346.973666,9.52325087 L347.729815,9.66474585 L348.469606,9.81327312 L349.193857,9.96892363 L349.903388,10.1317883 L350.599017,10.3019581 L351.281561,10.479524 L351.951839,10.6645769 C352.062575,10.696048 352.172834,10.7278349 352.282634,10.7599394 L352.936047,10.9563933 L353.579239,11.1605616 L354.213029,11.3725352 L354.838235,11.5924051 L355.455675,11.8202623 L356.066167,12.0561976 L356.67053,12.3003019 L357.269582,12.5526664 C357.369026,12.5954205 357.468284,12.6385226 357.567371,12.6819745 L358.159991,12.9468996 L358.749344,13.220312 L359.33625,13.5023029 L359.921527,13.792963 L360.505993,14.0923834 L361.090466,14.4006549 C368.659281,18.4485016 374.551498,24.3407188 378.599345,31.909534 L378.907617,32.4940072 L379.207037,33.0784731 L379.497697,33.66375 L379.779688,34.250656 L380.0531,34.8400095 L380.318025,35.4326286 L380.574554,36.0293315 L380.822777,36.6309366 L381.062786,37.238262 L381.29467,37.8521259 C381.332646,37.9550269 381.370287,38.0582345 381.407595,38.1617656 L381.627465,38.7869715 L381.839438,39.4207616 L382.043607,40.0639541 L382.240061,40.7173671 L382.428891,41.381819 L382.610189,42.0581279 C382.639783,42.1718796 382.669066,42.2861594 382.698042,42.4009845 L382.868212,43.0966131 L383.031076,43.8061444 L383.186727,44.5303965 L383.335254,45.2701878 L383.476749,46.0263363 L383.611303,46.7996603 L383.739006,47.5909782 L383.85995,48.401108 L383.974225,49.230868 L384.081923,50.0810766 L384.183134,50.9525518 L384.277949,51.8461119 L384.36646,52.7625751 L384.448757,53.7027597 L384.524931,54.667484 L384.595073,55.657566 L384.659275,56.6738242 L384.717626,57.7170766 L384.770218,58.7881415 L384.817143,59.8878372 L384.8771,61.5928532 L384.910252,62.7677055 L384.938054,63.9740524 L384.960597,65.212712 L384.98475,67.1330778 L385,69.1307499 L385,70.506843 L385,782.185703 L384.990271,784.209757 L384.969925,786.155585 L384.938054,788.025948 L384.910252,789.232294 L384.8771,790.407147 L384.817143,792.112163 L384.770218,793.211859 L384.689176,794.807975 L384.595073,796.342434 L384.524931,797.332516 L384.448757,798.29724 L384.36646,799.237425 L384.277949,800.153888 L384.183134,801.047448 L384.081923,801.918923 L383.974225,802.769132 L383.85995,803.598892 L383.739006,804.409022 L383.611303,805.20034 L383.476749,805.973664 L383.335254,806.729812 L383.186727,807.469603 L383.031076,808.193856 L382.868212,808.903387 L382.698042,809.599016 L382.520476,810.28156 L382.335423,810.951838 C382.303952,811.062574 382.272165,811.172834 382.240061,811.282633 L382.043607,811.936046 L381.839438,812.579238 L381.627465,813.213028 L381.407595,813.838234 L381.179738,814.455674 L380.943802,815.066167 L380.699698,815.67053 L380.447334,816.269582 C380.404579,816.369026 380.361477,816.468284 380.318025,816.567371 L380.0531,817.159991 L379.779688,817.749344 L379.497697,818.33625 L379.207037,818.921527 L378.907617,819.505993 L378.599345,820.090466 C374.551498,827.659281 368.659281,833.551498 361.090466,837.599345 L360.505993,837.907617 L359.921527,838.207037 L359.33625,838.497697 L358.749344,838.779688 L358.159991,839.0531 L357.567371,839.318025 L356.970668,839.574554 L356.369063,839.822777 L355.761738,840.062786 L355.147874,840.29467 C355.044973,840.332646 354.941766,840.370287 354.838234,840.407595 L354.213028,840.627465 L353.579238,840.839438 L352.936046,841.043607 L352.282633,841.240061 L351.618181,841.428891 L350.941872,841.610189 C350.82812,841.639783 350.713841,841.669066 350.599016,841.698042 L349.903387,841.868212 L349.193856,842.031076 L348.469603,842.186727 L347.729812,842.335254 L346.973664,842.476749 L346.20034,842.611303 L345.409022,842.739006 L344.598892,842.85995 L343.769132,842.974225 L342.918923,843.081923 L342.047448,843.183134 L341.153888,843.277949 L340.237425,843.36646 L339.29724,843.448757 L338.332516,843.524931 L337.342434,843.595073 L336.326176,843.659275 L335.282923,843.717626 L334.211859,843.770218 L333.112163,843.817143 L331.407147,843.8771 L330.232294,843.910252 L329.025948,843.938054 L327.787288,843.960597 L325.866922,843.98475 L323.86925,844 L322.493157,844 L69.8142971,844 L67.7902426,843.990271 L65.8444148,843.969925 L63.9740524,843.938054 L62.7677055,843.910252 L61.5928532,843.8771 L59.8878372,843.817143 L58.7881415,843.770218 L57.1920249,843.689176 L55.657566,843.595073 L54.667484,843.524931 L53.7027597,843.448757 L52.7625751,843.36646 L51.8461119,843.277949 L50.9525518,843.183134 L50.0810766,843.081923 L49.230868,842.974225 L48.401108,842.85995 L47.5909782,842.739006 L46.7996603,842.611303 L46.0263363,842.476749 L45.2701878,842.335254 L44.5303965,842.186727 L43.8061444,842.031076 L43.0966131,841.868212 L42.4009845,841.698042 L41.7184402,841.520476 L41.0481621,841.335423 C40.9374258,841.303952 40.8271665,841.272165 40.7173671,841.240061 L40.0639541,841.043607 L39.4207616,840.839438 L38.7869715,840.627465 L38.1617656,840.407595 L37.5443255,840.179738 L36.9338331,839.943802 L36.3294702,839.699698 L35.7304184,839.447334 C35.6309736,839.404579 35.531716,839.361477 35.4326286,839.318025 L34.8400095,839.0531 L34.250656,838.779688 L33.66375,838.497697 L33.0784731,838.207037 L32.4940072,837.907617 L31.909534,837.599345 C24.3407188,833.551498 18.4485016,827.659281 14.4006549,820.090466 L14.0886218,819.498786 L13.7856925,818.907223 L13.4917705,818.314928 L13.2067589,817.721049 L12.9305611,817.124734 C12.8852573,817.025099 12.8403167,816.925326 12.7957372,816.825398 L12.5325789,816.223836 L12.2779926,815.617712 L12.0318817,815.006175 C11.9915641,814.903754 11.9515957,814.801071 11.9119743,814.69811 L11.6783951,814.076858 C11.6401541,813.972711 11.6022561,813.86825 11.5646992,813.763457 L11.3434342,813.130575 C11.3072335,813.024383 11.2713697,812.917824 11.235841,812.81088 L11.0266726,812.164453 L10.8254478,811.507933 C10.7925669,811.397625 10.7600129,811.28686 10.7277839,811.175622 L10.5382931,810.502366 C10.5073558,810.389162 10.4767394,810.275449 10.4464419,810.161209 L10.2684675,809.469303 C10.2394375,809.352884 10.2107223,809.235903 10.1823201,809.118341 L10.0156445,808.405871 L9.85638064,807.678626 C9.83044893,807.556141 9.80482202,807.433004 9.77949788,807.309198 L9.63117026,806.558198 C9.60704917,806.431647 9.58322683,806.304391 9.55970122,806.176414 L9.42209228,805.399743 C9.39974555,805.268807 9.37769152,805.137114 9.35592819,805.004645 L9.22882035,804.200389 C9.20821172,804.064749 9.18788975,803.928299 9.16785242,803.79102 L9.05102812,802.957265 L8.94093864,802.102779 L8.83748729,801.226713 L8.74057736,800.328215 L8.65011216,799.406434 L8.56599499,798.460519 L8.48812916,797.489619 L8.41641796,796.492883 L8.35076471,795.469461 L8.26343195,793.882429 L8.21250051,792.788567 L8.14679718,791.091886 L8.10998318,789.922266 L8.07864694,788.720854 L8.05269176,787.486798 L8.02363696,785.572648 L8.01071139,784.253261 L8.00060241,782.207125 L8.00060241,69.8142888 L8.0097295,67.7902351 L8.03007511,65.8444081 L8.06194619,63.9740463 L8.08974819,62.7676999 L8.12289998,61.592848 L8.18285747,59.8878326 L8.22978163,58.7881372 L8.31082398,57.1920212 L8.4049265,55.6575627 L8.47506875,54.667481 L8.55124287,53.702757 L8.63353983,52.7625726 L8.72205057,51.8461096 L8.81686602,50.9525497 L8.91807715,50.0810748 L9.02577488,49.2308664 L9.14005018,48.4011066 L9.26099397,47.5909769 L9.38869722,46.7996592 L9.52325087,46.0263353 L9.66474585,45.2701869 L9.81327312,44.5303958 L9.96892363,43.8061438 L10.1317883,43.0966126 L10.3019581,42.400984 L10.479524,41.7184398 L10.6645769,41.0481618 C10.696048,40.9374255 10.7278349,40.8271662 10.7599394,40.7173669 L10.9563933,40.0639539 L11.1605616,39.4207615 L11.3725352,38.7869714 L11.5924051,38.1617655 L11.8202623,37.5443254 L12.0561976,36.9338331 L12.3003019,36.3294701 L12.5526664,35.7304184 C12.5954205,35.6309736 12.6385226,35.531716 12.6819745,35.4326286 L12.9468996,34.8400095 L13.220312,34.250656 L13.5023029,33.66375 L13.792963,33.0784731 L14.0923834,32.4940072 L14.4006549,31.909534 C18.4485016,24.3407188 24.3407188,18.4485016 31.909534,14.4006549 L32.5012144,14.0886218 L33.0927767,13.7856925 L33.6850721,13.4917705 L34.2789514,13.2067589 L34.8752655,12.9305611 C34.9749014,12.8852573 35.0746742,12.8403167 35.1746016,12.7957372 L35.7761635,12.5325789 L36.3822877,12.2779926 L36.993825,12.0318817 C37.0962463,11.9915641 37.1989286,11.9515957 37.3018896,11.9119743 L37.9231422,11.6783951 C38.027289,11.6401541 38.13175,11.6022561 38.236543,11.5646992 L38.8694254,11.3434342 C38.9756169,11.3072335 39.0821758,11.2713697 39.1891198,11.235841 L39.8355468,11.0266726 L40.4920671,10.8254478 C40.6023755,10.7925669 40.7131399,10.7600129 40.8243781,10.7277839 L41.4976339,10.5382931 C41.610838,10.5073558 41.7245512,10.4767394 41.8387914,10.4464419 L42.5306974,10.2684675 C42.6471162,10.2394375 42.7640973,10.2107223 42.8816586,10.1823201 L43.5941293,10.0156445 L44.3213735,9.85638064 C44.4438593,9.83044893 44.5669961,9.80482202 44.6908016,9.77949788 L45.4418016,9.63117026 C45.5683531,9.60704917 45.6956087,9.58322683 45.8235863,9.55970122 L46.6002567,9.42209228 C46.7311929,9.39974555 46.8628865,9.37769152 46.9953552,9.35592819 L47.7996106,9.22882035 C47.9352507,9.20821172 48.0717014,9.18788975 48.2089803,9.16785242 L49.0427354,9.05102812 L49.8972206,8.94093864 L50.7732868,8.83748729 L51.6717851,8.74057736 L52.5935662,8.65011216 L53.5394812,8.56599499 L54.5103811,8.48812916 L55.5071167,8.41641796 L56.530539,8.35076471 L58.1175714,8.26343195 L59.2114333,8.21250051 L60.9081139,8.14679718 L62.0777338,8.10998318 L63.279146,8.07864694 L64.5132015,8.05269176 L66.4273524,8.02363696 L67.746739,8.01071139 L69.7928752,8.00060241 Z" id="path-2"></path>
        <filter x="-0.4%" y="-0.2%" width="100.8%" height="100.4%" filterUnits="objectBoundingBox" id="filter-3">
            <feMorphology radius="0.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="0" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feComposite in="shadowOffsetOuter1" in2="SourceAlpha" operator="out" result="shadowOffsetOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.423732517 0" type="matrix" in="shadowOffsetOuter1"></feColorMatrix>
        </filter>
        <filter x="-0.8%" y="-0.4%" width="101.6%" height="100.7%" filterUnits="objectBoundingBox" id="filter-4">
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner1"></feMorphology>
            <feGaussianBlur stdDeviation="1.5" in="shadowSpreadInner1" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="0" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.53477382 0" type="matrix" in="shadowInnerInner1"></feColorMatrix>
        </filter>
    </defs>
    <g id="14P/border/holo-dark" stroke="none" fill="none">
        <path d="M70.506843,-3.62733656e-15 L322.493157,3.62733656e-15 C347.009922,-2.107587e-15 355.900294,2.55270431 364.863257,7.34614935 C373.82622,12.1395944 380.860406,19.1737802 385.653851,28.1367432 C390.447296,37.0997061 393,45.9900777 393,70.506843 L393,781.493157 C393,806.009922 390.447296,814.900294 385.653851,823.863257 C380.860406,832.82622 373.82622,839.860406 364.863257,844.653851 C355.900294,849.447296 347.009922,852 322.493157,852 L70.506843,852 C45.9900777,852 37.0997061,849.447296 28.1367432,844.653851 C19.1737802,839.860406 12.1395944,832.82622 7.34614935,823.863257 C2.55270431,814.900294 0,806.009922 0,781.493157 L3.62733656e-15,70.506843 C-2.107587e-15,45.9900777 2.55270431,37.0997061 7.34614935,28.1367432 C12.1395944,19.1737802 19.1737802,12.1395944 28.1367432,7.34614935 C37.0997061,2.55270431 45.9900777,2.107587e-15 70.506843,-3.62733656e-15 Z" id="device" stroke="url(#linearGradient-1)" stroke-width="16" fill-opacity="0" fill="color(display-p3 0.847 0.847 0.847)" fill-rule="evenodd"></path>
        <g id="shadow" fill-rule="nonzero">
            <use fill="black" fill-opacity="1" filter="url(#filter-3)" xlink:href="#path-2"></use>
            <use fill-opacity="0" fill="color(display-p3 0.000 0.000 0.000)" xlink:href="#path-2"></use>
            <use fill="black" fill-opacity="1" filter="url(#filter-4)" xlink:href="#path-2"></use>
        </g>
        <path d="M70.506843,-3.62733656e-15 L322.493157,3.62733656e-15 C347.009922,-2.107587e-15 355.900294,2.55270431 364.863257,7.34614935 C373.82622,12.1395944 380.860406,19.1737802 385.653851,28.1367432 C390.447296,37.0997061 393,45.9900777 393,70.506843 L393,781.493157 C393,806.009922 390.447296,814.900294 385.653851,823.863257 C380.860406,832.82622 373.82622,839.860406 364.863257,844.653851 C355.900294,849.447296 347.009922,852 322.493157,852 L70.506843,852 C45.9900777,852 37.0997061,849.447296 28.1367432,844.653851 C19.1737802,839.860406 12.1395944,832.82622 7.34614935,823.863257 C2.55270431,814.900294 0,806.009922 0,781.493157 L3.62733656e-15,70.506843 C-2.107587e-15,45.9900777 2.55270431,37.0997061 7.34614935,28.1367432 C12.1395944,19.1737802 19.1737802,12.1395944 28.1367432,7.34614935 C37.0997061,2.55270431 45.9900777,2.107587e-15 70.506843,-3.62733656e-15 Z" id="saturator"></path>
    </g>
</svg>`,oe=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/border/holo-gold</title>
    <defs>
        <linearGradient x1="60.6383902%" y1="100%" x2="40.0847975%" y2="1.80515897%" id="linearGradient-1">
            <stop stop-color="color(display-p3 0.878 0.839 0.435)" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.984 0.992 0.482)" offset="0.46897881%"></stop>
            <stop stop-color="color(display-p3 0.984 0.992 0.596)" offset="1.52282932%"></stop>
            <stop stop-color="color(display-p3 0.945 0.871 0.447)" offset="3.86179501%"></stop>
            <stop stop-color="color(display-p3 0.749 0.663 0.341)" offset="4.41909766%"></stop>
            <stop stop-color="color(display-p3 0.557 0.463 0.224)" offset="5.88381305%"></stop>
            <stop stop-color="color(display-p3 0.518 0.424 0.196)" offset="7.76928166%"></stop>
            <stop stop-color="color(display-p3 0.773 0.510 0.408)" offset="11.4550284%"></stop>
            <stop stop-color="color(display-p3 0.757 0.494 0.776)" offset="12.3566149%"></stop>
            <stop stop-color="color(display-p3 0.643 0.459 0.906)" offset="12.7043052%"></stop>
            <stop stop-color="color(display-p3 0.514 0.471 0.906)" offset="13.5385956%"></stop>
            <stop stop-color="color(display-p3 0.451 0.545 0.718)" offset="14.3036429%"></stop>
            <stop stop-color="color(display-p3 0.420 0.655 0.420)" offset="15.4573873%"></stop>
            <stop stop-color="color(display-p3 0.412 0.710 0.322)" offset="16.5754748%"></stop>
            <stop stop-color="color(display-p3 0.435 0.718 0.314)" offset="17.8187909%"></stop>
            <stop stop-color="color(display-p3 0.937 0.992 0.345)" offset="18.6288107%"></stop>
            <stop stop-color="color(display-p3 0.996 0.996 0.333)" offset="20.4873415%"></stop>
            <stop stop-color="color(display-p3 0.973 0.851 0.298)" offset="22.066651%"></stop>
            <stop stop-color="color(display-p3 0.953 0.718 0.271)" offset="23.3972418%"></stop>
            <stop stop-color="color(display-p3 0.953 0.706 0.263)" offset="24.8217283%"></stop>
            <stop stop-color="color(display-p3 0.686 0.600 0.275)" offset="27.0817343%"></stop>
            <stop stop-color="color(display-p3 0.580 0.514 0.247)" offset="28.9530085%"></stop>
            <stop stop-color="color(display-p3 0.875 0.725 0.388)" offset="30.015624%"></stop>
            <stop stop-color="color(display-p3 0.973 0.871 0.498)" offset="30.4800606%"></stop>
            <stop stop-color="color(display-p3 0.992 0.980 0.620)" offset="30.7278886%"></stop>
            <stop stop-color="color(display-p3 0.996 0.996 0.933)" offset="31.5222486%"></stop>
            <stop stop-color="color(display-p3 0.992 0.973 0.631)" offset="32.9804382%"></stop>
            <stop stop-color="color(display-p3 0.788 0.722 0.412)" offset="33.5769469%"></stop>
            <stop stop-color="color(display-p3 0.506 0.420 0.188)" offset="35.1411282%"></stop>
            <stop stop-color="color(display-p3 0.545 0.443 0.204)" offset="36.9207249%"></stop>
            <stop stop-color="color(display-p3 0.612 0.498 0.235)" offset="39.8711868%"></stop>
            <stop stop-color="color(display-p3 0.749 0.635 0.306)" offset="41.2156796%"></stop>
            <stop stop-color="color(display-p3 0.976 0.914 0.427)" offset="42.266939%"></stop>
            <stop stop-color="color(display-p3 0.945 0.675 0.294)" offset="43.983114%"></stop>
            <stop stop-color="color(display-p3 0.992 0.996 0.329)" offset="47.3497044%"></stop>
            <stop stop-color="color(display-p3 0.992 0.992 0.424)" offset="49.0438595%"></stop>
            <stop stop-color="color(display-p3 0.945 0.737 0.573)" offset="50.3150475%"></stop>
            <stop stop-color="color(display-p3 0.690 0.537 0.592)" offset="52.4896134%"></stop>
            <stop stop-color="color(display-p3 0.624 0.592 0.773)" offset="54.4465512%"></stop>
            <stop stop-color="color(display-p3 0.565 0.733 0.890)" offset="55.1747407%"></stop>
            <stop stop-color="color(display-p3 0.549 0.808 0.471)" offset="56.4807948%"></stop>
            <stop stop-color="color(display-p3 0.533 0.839 0.325)" offset="57.7852772%"></stop>
            <stop stop-color="color(display-p3 0.620 0.910 0.314)" offset="58.7585304%"></stop>
            <stop stop-color="color(display-p3 0.918 0.941 0.337)" offset="59.9955666%"></stop>
            <stop stop-color="color(display-p3 0.957 0.816 0.341)" offset="61.281044%"></stop>
            <stop stop-color="color(display-p3 0.933 0.686 0.365)" offset="62.3999066%"></stop>
            <stop stop-color="color(display-p3 0.929 0.573 0.443)" offset="63.8402814%"></stop>
            <stop stop-color="color(display-p3 0.933 0.600 0.443)" offset="64.9059873%"></stop>
            <stop stop-color="color(display-p3 0.867 0.694 0.384)" offset="66.385801%"></stop>
            <stop stop-color="color(display-p3 0.988 0.992 0.545)" offset="67.9126269%"></stop>
            <stop stop-color="color(display-p3 0.988 0.992 0.996)" offset="70.4745793%"></stop>
            <stop stop-color="color(display-p3 0.988 0.992 0.631)" offset="72.2082106%"></stop>
            <stop stop-color="color(display-p3 0.725 0.580 0.263)" offset="73.457927%"></stop>
            <stop stop-color="color(display-p3 0.686 0.537 0.239)" offset="75.3558495%"></stop>
            <stop stop-color="color(display-p3 0.808 0.686 0.310)" offset="76.6839704%"></stop>
            <stop stop-color="color(display-p3 0.988 0.992 0.333)" offset="78.0656032%"></stop>
            <stop stop-color="color(display-p3 0.949 0.733 0.451)" offset="80.1132497%"></stop>
            <stop stop-color="color(display-p3 0.843 0.522 0.541)" offset="81.3713917%"></stop>
            <stop stop-color="color(display-p3 0.671 0.392 0.682)" offset="83.2413369%"></stop>
            <stop stop-color="color(display-p3 0.545 0.384 0.718)" offset="83.9910732%"></stop>
            <stop stop-color="color(display-p3 0.447 0.467 0.643)" offset="84.4911736%"></stop>
            <stop stop-color="color(display-p3 0.420 0.682 0.451)" offset="85.7942155%"></stop>
            <stop stop-color="color(display-p3 0.486 0.808 0.345)" offset="87.0272731%"></stop>
            <stop stop-color="color(display-p3 0.596 0.910 0.306)" offset="88.2522556%"></stop>
            <stop stop-color="color(display-p3 0.733 0.984 0.318)" offset="89.0265696%"></stop>
            <stop stop-color="color(display-p3 0.863 0.969 0.322)" offset="89.491722%"></stop>
            <stop stop-color="color(display-p3 0.914 0.886 0.306)" offset="90.0832564%"></stop>
            <stop stop-color="color(display-p3 0.965 0.863 0.306)" offset="90.86885%"></stop>
            <stop stop-color="color(display-p3 0.976 0.918 0.314)" offset="91.3491272%"></stop>
            <stop stop-color="color(display-p3 0.984 0.980 0.329)" offset="92.1176933%"></stop>
            <stop stop-color="color(display-p3 0.937 0.741 0.282)" offset="93.1120663%"></stop>
            <stop stop-color="color(display-p3 0.882 0.702 0.275)" offset="95.2124941%"></stop>
            <stop stop-color="color(display-p3 0.882 0.702 0.275)" offset="96.9046798%"></stop>
            <stop stop-color="color(display-p3 0.914 0.725 0.278)" offset="97.9372694%"></stop>
            <stop stop-color="color(display-p3 0.957 0.824 0.294)" offset="98.6899216%"></stop>
            <stop stop-color="color(display-p3 0.898 0.718 0.278)" offset="99.4198865%"></stop>
            <stop stop-color="color(display-p3 0.957 0.941 0.345)" offset="100%"></stop>
        </linearGradient>
        <path d="M69.7928752,8.00060241 L323.185726,8.00060241 L325.209779,8.0097295 L327.155604,8.03007511 L329.025965,8.06194619 L330.23231,8.08974819 L331.407161,8.12289998 L333.112176,8.18285747 L334.211871,8.22978163 L335.807986,8.31082398 L337.342443,8.4049265 L338.332524,8.47506875 L339.297248,8.55124287 L340.237432,8.63353983 L341.153894,8.72205057 L342.047454,8.81686602 L342.918929,8.91807715 L343.769136,9.02577488 L344.598896,9.14005018 L345.409025,9.26099397 L346.200343,9.38869722 L346.973666,9.52325087 L347.729815,9.66474585 L348.469606,9.81327312 L349.193857,9.96892363 L349.903388,10.1317883 L350.599017,10.3019581 L351.281561,10.479524 L351.951839,10.6645769 C352.062575,10.696048 352.172834,10.7278349 352.282634,10.7599394 L352.936047,10.9563933 L353.579239,11.1605616 L354.213029,11.3725352 L354.838235,11.5924051 L355.455675,11.8202623 L356.066167,12.0561976 L356.67053,12.3003019 L357.269582,12.5526664 C357.369026,12.5954205 357.468284,12.6385226 357.567371,12.6819745 L358.159991,12.9468996 L358.749344,13.220312 L359.33625,13.5023029 L359.921527,13.792963 L360.505993,14.0923834 L361.090466,14.4006549 C368.659281,18.4485016 374.551498,24.3407188 378.599345,31.909534 L378.907617,32.4940072 L379.207037,33.0784731 L379.497697,33.66375 L379.779688,34.250656 L380.0531,34.8400095 L380.318025,35.4326286 L380.574554,36.0293315 L380.822777,36.6309366 L381.062786,37.238262 L381.29467,37.8521259 C381.332646,37.9550269 381.370287,38.0582345 381.407595,38.1617656 L381.627465,38.7869715 L381.839438,39.4207616 L382.043607,40.0639541 L382.240061,40.7173671 L382.428891,41.381819 L382.610189,42.0581279 C382.639783,42.1718796 382.669066,42.2861594 382.698042,42.4009845 L382.868212,43.0966131 L383.031076,43.8061444 L383.186727,44.5303965 L383.335254,45.2701878 L383.476749,46.0263363 L383.611303,46.7996603 L383.739006,47.5909782 L383.85995,48.401108 L383.974225,49.230868 L384.081923,50.0810766 L384.183134,50.9525518 L384.277949,51.8461119 L384.36646,52.7625751 L384.448757,53.7027597 L384.524931,54.667484 L384.595073,55.657566 L384.659275,56.6738242 L384.717626,57.7170766 L384.770218,58.7881415 L384.817143,59.8878372 L384.8771,61.5928532 L384.910252,62.7677055 L384.938054,63.9740524 L384.960597,65.212712 L384.98475,67.1330778 L385,69.1307499 L385,70.506843 L385,782.185703 L384.990271,784.209757 L384.969925,786.155585 L384.938054,788.025948 L384.910252,789.232294 L384.8771,790.407147 L384.817143,792.112163 L384.770218,793.211859 L384.689176,794.807975 L384.595073,796.342434 L384.524931,797.332516 L384.448757,798.29724 L384.36646,799.237425 L384.277949,800.153888 L384.183134,801.047448 L384.081923,801.918923 L383.974225,802.769132 L383.85995,803.598892 L383.739006,804.409022 L383.611303,805.20034 L383.476749,805.973664 L383.335254,806.729812 L383.186727,807.469603 L383.031076,808.193856 L382.868212,808.903387 L382.698042,809.599016 L382.520476,810.28156 L382.335423,810.951838 C382.303952,811.062574 382.272165,811.172834 382.240061,811.282633 L382.043607,811.936046 L381.839438,812.579238 L381.627465,813.213028 L381.407595,813.838234 L381.179738,814.455674 L380.943802,815.066167 L380.699698,815.67053 L380.447334,816.269582 C380.404579,816.369026 380.361477,816.468284 380.318025,816.567371 L380.0531,817.159991 L379.779688,817.749344 L379.497697,818.33625 L379.207037,818.921527 L378.907617,819.505993 L378.599345,820.090466 C374.551498,827.659281 368.659281,833.551498 361.090466,837.599345 L360.505993,837.907617 L359.921527,838.207037 L359.33625,838.497697 L358.749344,838.779688 L358.159991,839.0531 L357.567371,839.318025 L356.970668,839.574554 L356.369063,839.822777 L355.761738,840.062786 L355.147874,840.29467 C355.044973,840.332646 354.941766,840.370287 354.838234,840.407595 L354.213028,840.627465 L353.579238,840.839438 L352.936046,841.043607 L352.282633,841.240061 L351.618181,841.428891 L350.941872,841.610189 C350.82812,841.639783 350.713841,841.669066 350.599016,841.698042 L349.903387,841.868212 L349.193856,842.031076 L348.469603,842.186727 L347.729812,842.335254 L346.973664,842.476749 L346.20034,842.611303 L345.409022,842.739006 L344.598892,842.85995 L343.769132,842.974225 L342.918923,843.081923 L342.047448,843.183134 L341.153888,843.277949 L340.237425,843.36646 L339.29724,843.448757 L338.332516,843.524931 L337.342434,843.595073 L336.326176,843.659275 L335.282923,843.717626 L334.211859,843.770218 L333.112163,843.817143 L331.407147,843.8771 L330.232294,843.910252 L329.025948,843.938054 L327.787288,843.960597 L325.866922,843.98475 L323.86925,844 L322.493157,844 L69.8142971,844 L67.7902426,843.990271 L65.8444148,843.969925 L63.9740524,843.938054 L62.7677055,843.910252 L61.5928532,843.8771 L59.8878372,843.817143 L58.7881415,843.770218 L57.1920249,843.689176 L55.657566,843.595073 L54.667484,843.524931 L53.7027597,843.448757 L52.7625751,843.36646 L51.8461119,843.277949 L50.9525518,843.183134 L50.0810766,843.081923 L49.230868,842.974225 L48.401108,842.85995 L47.5909782,842.739006 L46.7996603,842.611303 L46.0263363,842.476749 L45.2701878,842.335254 L44.5303965,842.186727 L43.8061444,842.031076 L43.0966131,841.868212 L42.4009845,841.698042 L41.7184402,841.520476 L41.0481621,841.335423 C40.9374258,841.303952 40.8271665,841.272165 40.7173671,841.240061 L40.0639541,841.043607 L39.4207616,840.839438 L38.7869715,840.627465 L38.1617656,840.407595 L37.5443255,840.179738 L36.9338331,839.943802 L36.3294702,839.699698 L35.7304184,839.447334 C35.6309736,839.404579 35.531716,839.361477 35.4326286,839.318025 L34.8400095,839.0531 L34.250656,838.779688 L33.66375,838.497697 L33.0784731,838.207037 L32.4940072,837.907617 L31.909534,837.599345 C24.3407188,833.551498 18.4485016,827.659281 14.4006549,820.090466 L14.0886218,819.498786 L13.7856925,818.907223 L13.4917705,818.314928 L13.2067589,817.721049 L12.9305611,817.124734 C12.8852573,817.025099 12.8403167,816.925326 12.7957372,816.825398 L12.5325789,816.223836 L12.2779926,815.617712 L12.0318817,815.006175 C11.9915641,814.903754 11.9515957,814.801071 11.9119743,814.69811 L11.6783951,814.076858 C11.6401541,813.972711 11.6022561,813.86825 11.5646992,813.763457 L11.3434342,813.130575 C11.3072335,813.024383 11.2713697,812.917824 11.235841,812.81088 L11.0266726,812.164453 L10.8254478,811.507933 C10.7925669,811.397625 10.7600129,811.28686 10.7277839,811.175622 L10.5382931,810.502366 C10.5073558,810.389162 10.4767394,810.275449 10.4464419,810.161209 L10.2684675,809.469303 C10.2394375,809.352884 10.2107223,809.235903 10.1823201,809.118341 L10.0156445,808.405871 L9.85638064,807.678626 C9.83044893,807.556141 9.80482202,807.433004 9.77949788,807.309198 L9.63117026,806.558198 C9.60704917,806.431647 9.58322683,806.304391 9.55970122,806.176414 L9.42209228,805.399743 C9.39974555,805.268807 9.37769152,805.137114 9.35592819,805.004645 L9.22882035,804.200389 C9.20821172,804.064749 9.18788975,803.928299 9.16785242,803.79102 L9.05102812,802.957265 L8.94093864,802.102779 L8.83748729,801.226713 L8.74057736,800.328215 L8.65011216,799.406434 L8.56599499,798.460519 L8.48812916,797.489619 L8.41641796,796.492883 L8.35076471,795.469461 L8.26343195,793.882429 L8.21250051,792.788567 L8.14679718,791.091886 L8.10998318,789.922266 L8.07864694,788.720854 L8.05269176,787.486798 L8.02363696,785.572648 L8.01071139,784.253261 L8.00060241,782.207125 L8.00060241,69.8142888 L8.0097295,67.7902351 L8.03007511,65.8444081 L8.06194619,63.9740463 L8.08974819,62.7676999 L8.12289998,61.592848 L8.18285747,59.8878326 L8.22978163,58.7881372 L8.31082398,57.1920212 L8.4049265,55.6575627 L8.47506875,54.667481 L8.55124287,53.702757 L8.63353983,52.7625726 L8.72205057,51.8461096 L8.81686602,50.9525497 L8.91807715,50.0810748 L9.02577488,49.2308664 L9.14005018,48.4011066 L9.26099397,47.5909769 L9.38869722,46.7996592 L9.52325087,46.0263353 L9.66474585,45.2701869 L9.81327312,44.5303958 L9.96892363,43.8061438 L10.1317883,43.0966126 L10.3019581,42.400984 L10.479524,41.7184398 L10.6645769,41.0481618 C10.696048,40.9374255 10.7278349,40.8271662 10.7599394,40.7173669 L10.9563933,40.0639539 L11.1605616,39.4207615 L11.3725352,38.7869714 L11.5924051,38.1617655 L11.8202623,37.5443254 L12.0561976,36.9338331 L12.3003019,36.3294701 L12.5526664,35.7304184 C12.5954205,35.6309736 12.6385226,35.531716 12.6819745,35.4326286 L12.9468996,34.8400095 L13.220312,34.250656 L13.5023029,33.66375 L13.792963,33.0784731 L14.0923834,32.4940072 L14.4006549,31.909534 C18.4485016,24.3407188 24.3407188,18.4485016 31.909534,14.4006549 L32.5012144,14.0886218 L33.0927767,13.7856925 L33.6850721,13.4917705 L34.2789514,13.2067589 L34.8752655,12.9305611 C34.9749014,12.8852573 35.0746742,12.8403167 35.1746016,12.7957372 L35.7761635,12.5325789 L36.3822877,12.2779926 L36.993825,12.0318817 C37.0962463,11.9915641 37.1989286,11.9515957 37.3018896,11.9119743 L37.9231422,11.6783951 C38.027289,11.6401541 38.13175,11.6022561 38.236543,11.5646992 L38.8694254,11.3434342 C38.9756169,11.3072335 39.0821758,11.2713697 39.1891198,11.235841 L39.8355468,11.0266726 L40.4920671,10.8254478 C40.6023755,10.7925669 40.7131399,10.7600129 40.8243781,10.7277839 L41.4976339,10.5382931 C41.610838,10.5073558 41.7245512,10.4767394 41.8387914,10.4464419 L42.5306974,10.2684675 C42.6471162,10.2394375 42.7640973,10.2107223 42.8816586,10.1823201 L43.5941293,10.0156445 L44.3213735,9.85638064 C44.4438593,9.83044893 44.5669961,9.80482202 44.6908016,9.77949788 L45.4418016,9.63117026 C45.5683531,9.60704917 45.6956087,9.58322683 45.8235863,9.55970122 L46.6002567,9.42209228 C46.7311929,9.39974555 46.8628865,9.37769152 46.9953552,9.35592819 L47.7996106,9.22882035 C47.9352507,9.20821172 48.0717014,9.18788975 48.2089803,9.16785242 L49.0427354,9.05102812 L49.8972206,8.94093864 L50.7732868,8.83748729 L51.6717851,8.74057736 L52.5935662,8.65011216 L53.5394812,8.56599499 L54.5103811,8.48812916 L55.5071167,8.41641796 L56.530539,8.35076471 L58.1175714,8.26343195 L59.2114333,8.21250051 L60.9081139,8.14679718 L62.0777338,8.10998318 L63.279146,8.07864694 L64.5132015,8.05269176 L66.4273524,8.02363696 L67.746739,8.01071139 L69.7928752,8.00060241 Z" id="path-2"></path>
        <filter x="-0.4%" y="-0.2%" width="100.8%" height="100.4%" filterUnits="objectBoundingBox" id="filter-3">
            <feMorphology radius="0.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="0" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feComposite in="shadowOffsetOuter1" in2="SourceAlpha" operator="out" result="shadowOffsetOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.835773601 0" type="matrix" in="shadowOffsetOuter1"></feColorMatrix>
        </filter>
        <filter x="-0.8%" y="-0.4%" width="101.6%" height="100.7%" filterUnits="objectBoundingBox" id="filter-4">
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner1"></feMorphology>
            <feGaussianBlur stdDeviation="1.5" in="shadowSpreadInner1" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="0" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.53477382 0" type="matrix" in="shadowInnerInner1"></feColorMatrix>
        </filter>
    </defs>
    <g id="14P/border/holo-gold" stroke="none" fill="none">
        <path d="M70.506843,-3.62733656e-15 L322.493157,3.62733656e-15 C347.009922,-2.107587e-15 355.900294,2.55270431 364.863257,7.34614935 C373.82622,12.1395944 380.860406,19.1737802 385.653851,28.1367432 C390.447296,37.0997061 393,45.9900777 393,70.506843 L393,781.493157 C393,806.009922 390.447296,814.900294 385.653851,823.863257 C380.860406,832.82622 373.82622,839.860406 364.863257,844.653851 C355.900294,849.447296 347.009922,852 322.493157,852 L70.506843,852 C45.9900777,852 37.0997061,849.447296 28.1367432,844.653851 C19.1737802,839.860406 12.1395944,832.82622 7.34614935,823.863257 C2.55270431,814.900294 0,806.009922 0,781.493157 L3.62733656e-15,70.506843 C-2.107587e-15,45.9900777 2.55270431,37.0997061 7.34614935,28.1367432 C12.1395944,19.1737802 19.1737802,12.1395944 28.1367432,7.34614935 C37.0997061,2.55270431 45.9900777,2.107587e-15 70.506843,-3.62733656e-15 Z" id="device" stroke="url(#linearGradient-1)" stroke-width="16" fill-opacity="0" fill="color(display-p3 0.847 0.847 0.847)" fill-rule="evenodd"></path>
        <g id="Path" fill-rule="nonzero">
            <use fill="black" fill-opacity="1" filter="url(#filter-3)" xlink:href="#path-2"></use>
            <use fill-opacity="0" fill="color(display-p3 0.000 0.000 0.000)" xlink:href="#path-2"></use>
            <use fill="black" fill-opacity="1" filter="url(#filter-4)" xlink:href="#path-2"></use>
        </g>
        <path d="M70.506843,-3.62733656e-15 L322.493157,3.62733656e-15 C347.009922,-2.107587e-15 355.900294,2.55270431 364.863257,7.34614935 C373.82622,12.1395944 380.860406,19.1737802 385.653851,28.1367432 C390.447296,37.0997061 393,45.9900777 393,70.506843 L393,781.493157 C393,806.009922 390.447296,814.900294 385.653851,823.863257 C380.860406,832.82622 373.82622,839.860406 364.863257,844.653851 C355.900294,849.447296 347.009922,852 322.493157,852 L70.506843,852 C45.9900777,852 37.0997061,849.447296 28.1367432,844.653851 C19.1737802,839.860406 12.1395944,832.82622 7.34614935,823.863257 C2.55270431,814.900294 0,806.009922 0,781.493157 L3.62733656e-15,70.506843 C-2.107587e-15,45.9900777 2.55270431,37.0997061 7.34614935,28.1367432 C12.1395944,19.1737802 19.1737802,12.1395944 28.1367432,7.34614935 C37.0997061,2.55270431 45.9900777,2.107587e-15 70.506843,-3.62733656e-15 Z" id="saturator"></path>
    </g>
</svg>`,se=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/border/holo-metal</title>
    <defs>
        <linearGradient x1="100%" y1="50%" x2="0%" y2="50%" id="linearGradient-1">
            <stop stop-color="color(display-p3 0.565 0.584 0.627)" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.776 0.886 0.969)" offset="0.135717818%"></stop>
            <stop stop-color="color(display-p3 0.651 0.706 0.820)" offset="1.52282932%"></stop>
            <stop stop-color="color(display-p3 0.561 0.576 0.600)" offset="6.82249092%"></stop>
            <stop stop-color="color(display-p3 0.827 0.918 0.965)" offset="7.76928166%"></stop>
            <stop stop-color="color(display-p3 0.976 0.984 0.965)" offset="11.4550284%"></stop>
            <stop stop-color="color(display-p3 0.980 0.988 0.608)" offset="14.3036429%"></stop>
            <stop stop-color="color(display-p3 0.886 0.851 0.588)" offset="15.4573873%"></stop>
            <stop stop-color="color(display-p3 0.953 0.898 0.600)" offset="16.5754748%"></stop>
            <stop stop-color="color(display-p3 0.976 0.992 0.604)" offset="18.2348671%"></stop>
            <stop stop-color="color(display-p3 0.576 0.569 0.565)" offset="23.3972418%"></stop>
            <stop stop-color="color(display-p3 0.957 0.906 0.890)" offset="24.8217283%"></stop>
            <stop stop-color="color(display-p3 0.980 0.988 0.992)" offset="27.0817343%"></stop>
            <stop stop-color="color(display-p3 0.961 0.890 0.694)" offset="28.5092668%"></stop>
            <stop stop-color="color(display-p3 0.561 0.573 0.573)" offset="30.8860986%"></stop>
            <stop stop-color="color(display-p3 0.545 0.553 0.557)" offset="36.9207249%"></stop>
            <stop stop-color="color(display-p3 0.682 0.710 0.702)" offset="38.1285819%"></stop>
            <stop stop-color="color(display-p3 0.878 0.890 0.788)" offset="38.6666615%"></stop>
            <stop stop-color="color(display-p3 0.957 0.965 0.792)" offset="39.4231623%"></stop>
            <stop stop-color="color(display-p3 0.988 0.961 0.608)" offset="41.5025542%"></stop>
            <stop stop-color="color(display-p3 0.949 0.827 0.573)" offset="42.266939%"></stop>
            <stop stop-color="color(display-p3 0.694 0.608 0.549)" offset="44.5903749%"></stop>
            <stop stop-color="color(display-p3 0.918 0.757 0.612)" offset="45.7701005%"></stop>
            <stop stop-color="color(display-p3 0.988 0.973 0.792)" offset="46.6208504%"></stop>
            <stop stop-color="color(display-p3 0.945 0.745 0.600)" offset="47.450457%"></stop>
            <stop stop-color="color(display-p3 0.780 0.714 0.714)" offset="48.4339798%"></stop>
            <stop stop-color="color(display-p3 0.596 0.671 0.769)" offset="49.7593793%"></stop>
            <stop stop-color="color(display-p3 0.612 0.714 0.847)" offset="51.8117149%"></stop>
            <stop stop-color="color(display-p3 0.573 0.694 0.690)" offset="54.1435723%"></stop>
            <stop stop-color="color(display-p3 0.643 0.698 0.580)" offset="55.46718%"></stop>
            <stop stop-color="color(display-p3 0.576 0.553 0.565)" offset="58.4543012%"></stop>
            <stop stop-color="color(display-p3 0.914 0.702 0.769)" offset="60.6008858%"></stop>
            <stop stop-color="color(display-p3 0.953 0.796 0.882)" offset="62.0176675%"></stop>
            <stop stop-color="color(display-p3 0.894 0.698 0.753)" offset="63.0796714%"></stop>
            <stop stop-color="color(display-p3 0.545 0.541 0.549)" offset="64.8200534%"></stop>
            <stop stop-color="color(display-p3 0.561 0.553 0.561)" offset="68.8120199%"></stop>
            <stop stop-color="color(display-p3 0.933 0.757 0.835)" offset="70.3434772%"></stop>
            <stop stop-color="color(display-p3 0.969 0.953 0.980)" offset="71.2028278%"></stop>
            <stop stop-color="color(display-p3 0.969 0.925 0.984)" offset="72.2082106%"></stop>
            <stop stop-color="color(display-p3 0.871 0.867 0.976)" offset="73.0872711%"></stop>
            <stop stop-color="color(display-p3 0.855 0.984 0.992)" offset="75.7932578%"></stop>
            <stop stop-color="color(display-p3 0.941 0.984 0.988)" offset="77.3182646%"></stop>
            <stop stop-color="color(display-p3 0.882 0.863 0.922)" offset="78.3008915%"></stop>
            <stop stop-color="color(display-p3 0.792 0.749 0.776)" offset="78.8482884%"></stop>
            <stop stop-color="color(display-p3 0.557 0.549 0.553)" offset="83.4790341%"></stop>
            <stop stop-color="color(display-p3 0.937 0.745 0.698)" offset="86.0069152%"></stop>
            <stop stop-color="color(display-p3 0.969 0.906 0.765)" offset="86.6089623%"></stop>
            <stop stop-color="color(display-p3 0.969 0.898 0.733)" offset="87.2531168%"></stop>
            <stop stop-color="color(display-p3 0.980 0.988 0.796)" offset="87.9230734%"></stop>
            <stop stop-color="color(display-p3 0.976 0.980 0.918)" offset="89.9705711%"></stop>
            <stop stop-color="color(display-p3 0.973 0.973 0.757)" offset="92.1176933%"></stop>
            <stop stop-color="color(display-p3 0.765 0.737 0.678)" offset="93.6787154%"></stop>
            <stop stop-color="color(display-p3 0.780 0.682 0.784)" offset="95.6599162%"></stop>
            <stop stop-color="color(display-p3 0.886 0.761 0.922)" offset="98.2883528%"></stop>
            <stop stop-color="color(display-p3 0.529 0.537 0.541)" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="100%" x2="50%" y2="0%" id="linearGradient-2">
            <stop stop-color="color(display-p3 0.565 0.584 0.627)" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.776 0.886 0.969)" offset="0.135717818%"></stop>
            <stop stop-color="color(display-p3 0.651 0.706 0.820)" offset="1.52282932%"></stop>
            <stop stop-color="color(display-p3 0.561 0.576 0.600)" offset="6.82249092%"></stop>
            <stop stop-color="color(display-p3 0.827 0.918 0.965)" offset="7.76928166%"></stop>
            <stop stop-color="color(display-p3 0.976 0.984 0.965)" offset="11.4550284%"></stop>
            <stop stop-color="color(display-p3 0.980 0.988 0.608)" offset="14.3036429%"></stop>
            <stop stop-color="color(display-p3 0.886 0.851 0.588)" offset="15.4573873%"></stop>
            <stop stop-color="color(display-p3 0.953 0.898 0.600)" offset="16.5754748%"></stop>
            <stop stop-color="color(display-p3 0.976 0.992 0.604)" offset="18.2348671%"></stop>
            <stop stop-color="color(display-p3 0.576 0.569 0.565)" offset="23.3972418%"></stop>
            <stop stop-color="color(display-p3 0.957 0.906 0.890)" offset="24.8217283%"></stop>
            <stop stop-color="color(display-p3 0.980 0.988 0.992)" offset="27.0817343%"></stop>
            <stop stop-color="color(display-p3 0.961 0.890 0.694)" offset="28.5092668%"></stop>
            <stop stop-color="color(display-p3 0.561 0.573 0.573)" offset="30.8860986%"></stop>
            <stop stop-color="color(display-p3 0.545 0.553 0.557)" offset="36.9207249%"></stop>
            <stop stop-color="color(display-p3 0.682 0.710 0.702)" offset="38.1285819%"></stop>
            <stop stop-color="color(display-p3 0.878 0.890 0.788)" offset="38.6666615%"></stop>
            <stop stop-color="color(display-p3 0.957 0.965 0.792)" offset="39.4231623%"></stop>
            <stop stop-color="color(display-p3 0.988 0.961 0.608)" offset="41.5025542%"></stop>
            <stop stop-color="color(display-p3 0.949 0.827 0.573)" offset="42.266939%"></stop>
            <stop stop-color="color(display-p3 0.694 0.608 0.549)" offset="44.5903749%"></stop>
            <stop stop-color="color(display-p3 0.918 0.757 0.612)" offset="45.7701005%"></stop>
            <stop stop-color="color(display-p3 0.988 0.973 0.792)" offset="46.6208504%"></stop>
            <stop stop-color="color(display-p3 0.945 0.745 0.600)" offset="47.450457%"></stop>
            <stop stop-color="color(display-p3 0.780 0.714 0.714)" offset="48.4339798%"></stop>
            <stop stop-color="color(display-p3 0.596 0.671 0.769)" offset="49.7593793%"></stop>
            <stop stop-color="color(display-p3 0.612 0.714 0.847)" offset="51.8117149%"></stop>
            <stop stop-color="color(display-p3 0.573 0.694 0.690)" offset="54.1435723%"></stop>
            <stop stop-color="color(display-p3 0.643 0.698 0.580)" offset="55.46718%"></stop>
            <stop stop-color="color(display-p3 0.576 0.553 0.565)" offset="58.4543012%"></stop>
            <stop stop-color="color(display-p3 0.914 0.702 0.769)" offset="60.6008858%"></stop>
            <stop stop-color="color(display-p3 0.953 0.796 0.882)" offset="62.0176675%"></stop>
            <stop stop-color="color(display-p3 0.894 0.698 0.753)" offset="63.0796714%"></stop>
            <stop stop-color="color(display-p3 0.545 0.541 0.549)" offset="64.8200534%"></stop>
            <stop stop-color="color(display-p3 0.561 0.553 0.561)" offset="68.8120199%"></stop>
            <stop stop-color="color(display-p3 0.933 0.757 0.835)" offset="70.3434772%"></stop>
            <stop stop-color="color(display-p3 0.969 0.953 0.980)" offset="71.2028278%"></stop>
            <stop stop-color="color(display-p3 0.969 0.925 0.984)" offset="72.2082106%"></stop>
            <stop stop-color="color(display-p3 0.871 0.867 0.976)" offset="73.0872711%"></stop>
            <stop stop-color="color(display-p3 0.855 0.984 0.992)" offset="75.7932578%"></stop>
            <stop stop-color="color(display-p3 0.941 0.984 0.988)" offset="77.3182646%"></stop>
            <stop stop-color="color(display-p3 0.882 0.863 0.922)" offset="78.3008915%"></stop>
            <stop stop-color="color(display-p3 0.792 0.749 0.776)" offset="78.8482884%"></stop>
            <stop stop-color="color(display-p3 0.557 0.549 0.553)" offset="83.4790341%"></stop>
            <stop stop-color="color(display-p3 0.937 0.745 0.698)" offset="86.0069152%"></stop>
            <stop stop-color="color(display-p3 0.969 0.906 0.765)" offset="86.6089623%"></stop>
            <stop stop-color="color(display-p3 0.969 0.898 0.733)" offset="87.2531168%"></stop>
            <stop stop-color="color(display-p3 0.980 0.988 0.796)" offset="87.9230734%"></stop>
            <stop stop-color="color(display-p3 0.976 0.980 0.918)" offset="89.9705711%"></stop>
            <stop stop-color="color(display-p3 0.973 0.973 0.757)" offset="92.1176933%"></stop>
            <stop stop-color="color(display-p3 0.765 0.737 0.678)" offset="93.6787154%"></stop>
            <stop stop-color="color(display-p3 0.780 0.682 0.784)" offset="95.6599162%"></stop>
            <stop stop-color="color(display-p3 0.886 0.761 0.922)" offset="98.2883528%"></stop>
            <stop stop-color="color(display-p3 0.529 0.537 0.541)" offset="100%"></stop>
        </linearGradient>
        <path d="M69.7928752,8.00060241 L323.185726,8.00060241 L325.209779,8.0097295 L327.155604,8.03007511 L329.025965,8.06194619 L330.23231,8.08974819 L331.407161,8.12289998 L333.112176,8.18285747 L334.211871,8.22978163 L335.807986,8.31082398 L337.342443,8.4049265 L338.332524,8.47506875 L339.297248,8.55124287 L340.237432,8.63353983 L341.153894,8.72205057 L342.047454,8.81686602 L342.918929,8.91807715 L343.769136,9.02577488 L344.598896,9.14005018 L345.409025,9.26099397 L346.200343,9.38869722 L346.973666,9.52325087 L347.729815,9.66474585 L348.469606,9.81327312 L349.193857,9.96892363 L349.903388,10.1317883 L350.599017,10.3019581 L351.281561,10.479524 L351.951839,10.6645769 C352.062575,10.696048 352.172834,10.7278349 352.282634,10.7599394 L352.936047,10.9563933 L353.579239,11.1605616 L354.213029,11.3725352 L354.838235,11.5924051 L355.455675,11.8202623 L356.066167,12.0561976 L356.67053,12.3003019 L357.269582,12.5526664 C357.369026,12.5954205 357.468284,12.6385226 357.567371,12.6819745 L358.159991,12.9468996 L358.749344,13.220312 L359.33625,13.5023029 L359.921527,13.792963 L360.505993,14.0923834 L361.090466,14.4006549 C368.659281,18.4485016 374.551498,24.3407188 378.599345,31.909534 L378.907617,32.4940072 L379.207037,33.0784731 L379.497697,33.66375 L379.779688,34.250656 L380.0531,34.8400095 L380.318025,35.4326286 L380.574554,36.0293315 L380.822777,36.6309366 L381.062786,37.238262 L381.29467,37.8521259 C381.332646,37.9550269 381.370287,38.0582345 381.407595,38.1617656 L381.627465,38.7869715 L381.839438,39.4207616 L382.043607,40.0639541 L382.240061,40.7173671 L382.428891,41.381819 L382.610189,42.0581279 C382.639783,42.1718796 382.669066,42.2861594 382.698042,42.4009845 L382.868212,43.0966131 L383.031076,43.8061444 L383.186727,44.5303965 L383.335254,45.2701878 L383.476749,46.0263363 L383.611303,46.7996603 L383.739006,47.5909782 L383.85995,48.401108 L383.974225,49.230868 L384.081923,50.0810766 L384.183134,50.9525518 L384.277949,51.8461119 L384.36646,52.7625751 L384.448757,53.7027597 L384.524931,54.667484 L384.595073,55.657566 L384.659275,56.6738242 L384.717626,57.7170766 L384.770218,58.7881415 L384.817143,59.8878372 L384.8771,61.5928532 L384.910252,62.7677055 L384.938054,63.9740524 L384.960597,65.212712 L384.98475,67.1330778 L385,69.1307499 L385,70.506843 L385,782.185703 L384.990271,784.209757 L384.969925,786.155585 L384.938054,788.025948 L384.910252,789.232294 L384.8771,790.407147 L384.817143,792.112163 L384.770218,793.211859 L384.689176,794.807975 L384.595073,796.342434 L384.524931,797.332516 L384.448757,798.29724 L384.36646,799.237425 L384.277949,800.153888 L384.183134,801.047448 L384.081923,801.918923 L383.974225,802.769132 L383.85995,803.598892 L383.739006,804.409022 L383.611303,805.20034 L383.476749,805.973664 L383.335254,806.729812 L383.186727,807.469603 L383.031076,808.193856 L382.868212,808.903387 L382.698042,809.599016 L382.520476,810.28156 L382.335423,810.951838 C382.303952,811.062574 382.272165,811.172834 382.240061,811.282633 L382.043607,811.936046 L381.839438,812.579238 L381.627465,813.213028 L381.407595,813.838234 L381.179738,814.455674 L380.943802,815.066167 L380.699698,815.67053 L380.447334,816.269582 C380.404579,816.369026 380.361477,816.468284 380.318025,816.567371 L380.0531,817.159991 L379.779688,817.749344 L379.497697,818.33625 L379.207037,818.921527 L378.907617,819.505993 L378.599345,820.090466 C374.551498,827.659281 368.659281,833.551498 361.090466,837.599345 L360.505993,837.907617 L359.921527,838.207037 L359.33625,838.497697 L358.749344,838.779688 L358.159991,839.0531 L357.567371,839.318025 L356.970668,839.574554 L356.369063,839.822777 L355.761738,840.062786 L355.147874,840.29467 C355.044973,840.332646 354.941766,840.370287 354.838234,840.407595 L354.213028,840.627465 L353.579238,840.839438 L352.936046,841.043607 L352.282633,841.240061 L351.618181,841.428891 L350.941872,841.610189 C350.82812,841.639783 350.713841,841.669066 350.599016,841.698042 L349.903387,841.868212 L349.193856,842.031076 L348.469603,842.186727 L347.729812,842.335254 L346.973664,842.476749 L346.20034,842.611303 L345.409022,842.739006 L344.598892,842.85995 L343.769132,842.974225 L342.918923,843.081923 L342.047448,843.183134 L341.153888,843.277949 L340.237425,843.36646 L339.29724,843.448757 L338.332516,843.524931 L337.342434,843.595073 L336.326176,843.659275 L335.282923,843.717626 L334.211859,843.770218 L333.112163,843.817143 L331.407147,843.8771 L330.232294,843.910252 L329.025948,843.938054 L327.787288,843.960597 L325.866922,843.98475 L323.86925,844 L322.493157,844 L69.8142971,844 L67.7902426,843.990271 L65.8444148,843.969925 L63.9740524,843.938054 L62.7677055,843.910252 L61.5928532,843.8771 L59.8878372,843.817143 L58.7881415,843.770218 L57.1920249,843.689176 L55.657566,843.595073 L54.667484,843.524931 L53.7027597,843.448757 L52.7625751,843.36646 L51.8461119,843.277949 L50.9525518,843.183134 L50.0810766,843.081923 L49.230868,842.974225 L48.401108,842.85995 L47.5909782,842.739006 L46.7996603,842.611303 L46.0263363,842.476749 L45.2701878,842.335254 L44.5303965,842.186727 L43.8061444,842.031076 L43.0966131,841.868212 L42.4009845,841.698042 L41.7184402,841.520476 L41.0481621,841.335423 C40.9374258,841.303952 40.8271665,841.272165 40.7173671,841.240061 L40.0639541,841.043607 L39.4207616,840.839438 L38.7869715,840.627465 L38.1617656,840.407595 L37.5443255,840.179738 L36.9338331,839.943802 L36.3294702,839.699698 L35.7304184,839.447334 C35.6309736,839.404579 35.531716,839.361477 35.4326286,839.318025 L34.8400095,839.0531 L34.250656,838.779688 L33.66375,838.497697 L33.0784731,838.207037 L32.4940072,837.907617 L31.909534,837.599345 C24.3407188,833.551498 18.4485016,827.659281 14.4006549,820.090466 L14.0886218,819.498786 L13.7856925,818.907223 L13.4917705,818.314928 L13.2067589,817.721049 L12.9305611,817.124734 C12.8852573,817.025099 12.8403167,816.925326 12.7957372,816.825398 L12.5325789,816.223836 L12.2779926,815.617712 L12.0318817,815.006175 C11.9915641,814.903754 11.9515957,814.801071 11.9119743,814.69811 L11.6783951,814.076858 C11.6401541,813.972711 11.6022561,813.86825 11.5646992,813.763457 L11.3434342,813.130575 C11.3072335,813.024383 11.2713697,812.917824 11.235841,812.81088 L11.0266726,812.164453 L10.8254478,811.507933 C10.7925669,811.397625 10.7600129,811.28686 10.7277839,811.175622 L10.5382931,810.502366 C10.5073558,810.389162 10.4767394,810.275449 10.4464419,810.161209 L10.2684675,809.469303 C10.2394375,809.352884 10.2107223,809.235903 10.1823201,809.118341 L10.0156445,808.405871 L9.85638064,807.678626 C9.83044893,807.556141 9.80482202,807.433004 9.77949788,807.309198 L9.63117026,806.558198 C9.60704917,806.431647 9.58322683,806.304391 9.55970122,806.176414 L9.42209228,805.399743 C9.39974555,805.268807 9.37769152,805.137114 9.35592819,805.004645 L9.22882035,804.200389 C9.20821172,804.064749 9.18788975,803.928299 9.16785242,803.79102 L9.05102812,802.957265 L8.94093864,802.102779 L8.83748729,801.226713 L8.74057736,800.328215 L8.65011216,799.406434 L8.56599499,798.460519 L8.48812916,797.489619 L8.41641796,796.492883 L8.35076471,795.469461 L8.26343195,793.882429 L8.21250051,792.788567 L8.14679718,791.091886 L8.10998318,789.922266 L8.07864694,788.720854 L8.05269176,787.486798 L8.02363696,785.572648 L8.01071139,784.253261 L8.00060241,782.207125 L8.00060241,69.8142888 L8.0097295,67.7902351 L8.03007511,65.8444081 L8.06194619,63.9740463 L8.08974819,62.7676999 L8.12289998,61.592848 L8.18285747,59.8878326 L8.22978163,58.7881372 L8.31082398,57.1920212 L8.4049265,55.6575627 L8.47506875,54.667481 L8.55124287,53.702757 L8.63353983,52.7625726 L8.72205057,51.8461096 L8.81686602,50.9525497 L8.91807715,50.0810748 L9.02577488,49.2308664 L9.14005018,48.4011066 L9.26099397,47.5909769 L9.38869722,46.7996592 L9.52325087,46.0263353 L9.66474585,45.2701869 L9.81327312,44.5303958 L9.96892363,43.8061438 L10.1317883,43.0966126 L10.3019581,42.400984 L10.479524,41.7184398 L10.6645769,41.0481618 C10.696048,40.9374255 10.7278349,40.8271662 10.7599394,40.7173669 L10.9563933,40.0639539 L11.1605616,39.4207615 L11.3725352,38.7869714 L11.5924051,38.1617655 L11.8202623,37.5443254 L12.0561976,36.9338331 L12.3003019,36.3294701 L12.5526664,35.7304184 C12.5954205,35.6309736 12.6385226,35.531716 12.6819745,35.4326286 L12.9468996,34.8400095 L13.220312,34.250656 L13.5023029,33.66375 L13.792963,33.0784731 L14.0923834,32.4940072 L14.4006549,31.909534 C18.4485016,24.3407188 24.3407188,18.4485016 31.909534,14.4006549 L32.5012144,14.0886218 L33.0927767,13.7856925 L33.6850721,13.4917705 L34.2789514,13.2067589 L34.8752655,12.9305611 C34.9749014,12.8852573 35.0746742,12.8403167 35.1746016,12.7957372 L35.7761635,12.5325789 L36.3822877,12.2779926 L36.993825,12.0318817 C37.0962463,11.9915641 37.1989286,11.9515957 37.3018896,11.9119743 L37.9231422,11.6783951 C38.027289,11.6401541 38.13175,11.6022561 38.236543,11.5646992 L38.8694254,11.3434342 C38.9756169,11.3072335 39.0821758,11.2713697 39.1891198,11.235841 L39.8355468,11.0266726 L40.4920671,10.8254478 C40.6023755,10.7925669 40.7131399,10.7600129 40.8243781,10.7277839 L41.4976339,10.5382931 C41.610838,10.5073558 41.7245512,10.4767394 41.8387914,10.4464419 L42.5306974,10.2684675 C42.6471162,10.2394375 42.7640973,10.2107223 42.8816586,10.1823201 L43.5941293,10.0156445 L44.3213735,9.85638064 C44.4438593,9.83044893 44.5669961,9.80482202 44.6908016,9.77949788 L45.4418016,9.63117026 C45.5683531,9.60704917 45.6956087,9.58322683 45.8235863,9.55970122 L46.6002567,9.42209228 C46.7311929,9.39974555 46.8628865,9.37769152 46.9953552,9.35592819 L47.7996106,9.22882035 C47.9352507,9.20821172 48.0717014,9.18788975 48.2089803,9.16785242 L49.0427354,9.05102812 L49.8972206,8.94093864 L50.7732868,8.83748729 L51.6717851,8.74057736 L52.5935662,8.65011216 L53.5394812,8.56599499 L54.5103811,8.48812916 L55.5071167,8.41641796 L56.530539,8.35076471 L58.1175714,8.26343195 L59.2114333,8.21250051 L60.9081139,8.14679718 L62.0777338,8.10998318 L63.279146,8.07864694 L64.5132015,8.05269176 L66.4273524,8.02363696 L67.746739,8.01071139 L69.7928752,8.00060241 Z" id="path-3"></path>
        <filter x="-0.4%" y="-0.2%" width="100.8%" height="100.4%" filterUnits="objectBoundingBox" id="filter-4">
            <feMorphology radius="0.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="0" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feComposite in="shadowOffsetOuter1" in2="SourceAlpha" operator="out" result="shadowOffsetOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.835773601 0" type="matrix" in="shadowOffsetOuter1"></feColorMatrix>
        </filter>
        <filter x="-0.8%" y="-0.4%" width="101.6%" height="100.7%" filterUnits="objectBoundingBox" id="filter-5">
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner1"></feMorphology>
            <feGaussianBlur stdDeviation="1.5" in="shadowSpreadInner1" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="0" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.53477382 0" type="matrix" in="shadowInnerInner1"></feColorMatrix>
        </filter>
    </defs>
    <g id="14P/border/holo-metal" stroke="none" fill="none">
        <path d="M70.506843,-3.62733656e-15 L322.493157,3.62733656e-15 C347.009922,-2.107587e-15 355.900294,2.55270431 364.863257,7.34614935 C373.82622,12.1395944 380.860406,19.1737802 385.653851,28.1367432 C390.447296,37.0997061 393,45.9900777 393,70.506843 L393,781.493157 C393,806.009922 390.447296,814.900294 385.653851,823.863257 C380.860406,832.82622 373.82622,839.860406 364.863257,844.653851 C355.900294,849.447296 347.009922,852 322.493157,852 L70.506843,852 C45.9900777,852 37.0997061,849.447296 28.1367432,844.653851 C19.1737802,839.860406 12.1395944,832.82622 7.34614935,823.863257 C2.55270431,814.900294 0,806.009922 0,781.493157 L3.62733656e-15,70.506843 C-2.107587e-15,45.9900777 2.55270431,37.0997061 7.34614935,28.1367432 C12.1395944,19.1737802 19.1737802,12.1395944 28.1367432,7.34614935 C37.0997061,2.55270431 45.9900777,2.107587e-15 70.506843,-3.62733656e-15 Z" id="device" stroke="url(#linearGradient-1)" stroke-width="16" fill-opacity="0" fill="color(display-p3 0.847 0.847 0.847)" fill-rule="evenodd"></path>
        <path d="M70.506843,-3.62733656e-15 L322.493157,3.62733656e-15 C347.009922,-2.107587e-15 355.900294,2.55270431 364.863257,7.34614935 C373.82622,12.1395944 380.860406,19.1737802 385.653851,28.1367432 C390.447296,37.0997061 393,45.9900777 393,70.506843 L393,781.493157 C393,806.009922 390.447296,814.900294 385.653851,823.863257 C380.860406,832.82622 373.82622,839.860406 364.863257,844.653851 C355.900294,849.447296 347.009922,852 322.493157,852 L70.506843,852 C45.9900777,852 37.0997061,849.447296 28.1367432,844.653851 C19.1737802,839.860406 12.1395944,832.82622 7.34614935,823.863257 C2.55270431,814.900294 0,806.009922 0,781.493157 L3.62733656e-15,70.506843 C-2.107587e-15,45.9900777 2.55270431,37.0997061 7.34614935,28.1367432 C12.1395944,19.1737802 19.1737802,12.1395944 28.1367432,7.34614935 C37.0997061,2.55270431 45.9900777,2.107587e-15 70.506843,-3.62733656e-15 Z" id="device" stroke="url(#linearGradient-2)" stroke-width="16" style="mix-blend-mode: lighten;"></path>
        <g id="Path" fill-rule="nonzero">
            <use fill="black" fill-opacity="1" filter="url(#filter-4)" xlink:href="#path-3"></use>
            <use fill-opacity="0" fill="color(display-p3 0.000 0.000 0.000)" xlink:href="#path-3"></use>
            <use fill="black" fill-opacity="1" filter="url(#filter-5)" xlink:href="#path-3"></use>
        </g>
        <path d="M70.506843,-3.62733656e-15 L322.493157,3.62733656e-15 C347.009922,-2.107587e-15 355.900294,2.55270431 364.863257,7.34614935 C373.82622,12.1395944 380.860406,19.1737802 385.653851,28.1367432 C390.447296,37.0997061 393,45.9900777 393,70.506843 L393,781.493157 C393,806.009922 390.447296,814.900294 385.653851,823.863257 C380.860406,832.82622 373.82622,839.860406 364.863257,844.653851 C355.900294,849.447296 347.009922,852 322.493157,852 L70.506843,852 C45.9900777,852 37.0997061,849.447296 28.1367432,844.653851 C19.1737802,839.860406 12.1395944,832.82622 7.34614935,823.863257 C2.55270431,814.900294 0,806.009922 0,781.493157 L3.62733656e-15,70.506843 C-2.107587e-15,45.9900777 2.55270431,37.0997061 7.34614935,28.1367432 C12.1395944,19.1737802 19.1737802,12.1395944 28.1367432,7.34614935 C37.0997061,2.55270431 45.9900777,2.107587e-15 70.506843,-3.62733656e-15 Z" id="saturator" opacity="0.389671689"></path>
    </g>
</svg>`,ce=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/border/sink</title>
    <defs>
        <path d="M70.506843,-3.62733656e-15 L322.493157,3.62733656e-15 C347.009922,-2.107587e-15 355.900294,2.55270431 364.863257,7.34614935 C373.82622,12.1395944 380.860406,19.1737802 385.653851,28.1367432 C390.447296,37.0997061 393,45.9900777 393,70.506843 L393,781.493157 C393,806.009922 390.447296,814.900294 385.653851,823.863257 C380.860406,832.82622 373.82622,839.860406 364.863257,844.653851 C355.900294,849.447296 347.009922,852 322.493157,852 L70.506843,852 C45.9900777,852 37.0997061,849.447296 28.1367432,844.653851 C19.1737802,839.860406 12.1395944,832.82622 7.34614935,823.863257 C2.55270431,814.900294 0,806.009922 0,781.493157 L3.62733656e-15,70.506843 C-2.107587e-15,45.9900777 2.55270431,37.0997061 7.34614935,28.1367432 C12.1395944,19.1737802 19.1737802,12.1395944 28.1367432,7.34614935 C37.0997061,2.55270431 45.9900777,2.107587e-15 70.506843,-3.62733656e-15 Z" id="path-1"></path>
        <filter x="-2.8%" y="-1.3%" width="105.6%" height="102.6%" filterUnits="objectBoundingBox" id="filter-2">
            <feMorphology radius="4" operator="erode" in="SourceAlpha" result="shadowSpreadInner1"></feMorphology>
            <feGaussianBlur stdDeviation="3" in="shadowSpreadInner1" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="0" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feMorphology radius="5" operator="erode" in="SourceAlpha" result="shadowSpreadInner2"></feMorphology>
            <feGaussianBlur stdDeviation="7.5" in="shadowSpreadInner2" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="0" dy="0" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
            </feMerge>
        </filter>
    </defs>
    <g id="device" stroke="none" fill="none">
        <use fill-opacity="0" fill="color(display-p3 1.000 1.000 1.000)" fill-rule="evenodd" xlink:href="#path-1"></use>
        <use fill="black" fill-opacity="1" filter="url(#filter-2)" xlink:href="#path-1"></use>
        <use stroke="color(display-p3 0.000 0.000 0.000)" stroke-width="2" xlink:href="#path-1"></use>
    </g>
</svg>`,le=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/border/spectrum</title>
    <defs>
        <linearGradient x1="60.6383902%" y1="3.46944695e-16%" x2="39.3616098%" y2="100%" id="linearGradient-1">
            <stop stop-color="color(display-p3 0.878 0.125 0.125)" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.980 0.392 0.000)" offset="16.7194618%"></stop>
            <stop stop-color="color(display-p3 0.969 0.710 0.000)" offset="33.3898731%"></stop>
            <stop stop-color="color(display-p3 0.427 0.831 0.000)" offset="50.0513863%"></stop>
            <stop stop-color="color(display-p3 0.000 0.569 1.000)" offset="66.5668601%"></stop>
            <stop stop-color="color(display-p3 0.384 0.212 1.000)" offset="83.3200233%"></stop>
            <stop stop-color="color(display-p3 0.714 0.125 0.878)" offset="100%"></stop>
        </linearGradient>
        <path d="M70.506843,-3.62733656e-15 L322.493157,3.62733656e-15 C347.009922,-2.107587e-15 355.900294,2.55270431 364.863257,7.34614935 C373.82622,12.1395944 380.860406,19.1737802 385.653851,28.1367432 C390.447296,37.0997061 393,45.9900777 393,70.506843 L393,781.493157 C393,806.009922 390.447296,814.900294 385.653851,823.863257 C380.860406,832.82622 373.82622,839.860406 364.863257,844.653851 C355.900294,849.447296 347.009922,852 322.493157,852 L70.506843,852 C45.9900777,852 37.0997061,849.447296 28.1367432,844.653851 C19.1737802,839.860406 12.1395944,832.82622 7.34614935,823.863257 C2.55270431,814.900294 0,806.009922 0,781.493157 L3.62733656e-15,70.506843 C-2.107587e-15,45.9900777 2.55270431,37.0997061 7.34614935,28.1367432 C12.1395944,19.1737802 19.1737802,12.1395944 28.1367432,7.34614935 C37.0997061,2.55270431 45.9900777,2.107587e-15 70.506843,-3.62733656e-15 Z" id="path-2"></path>
        <filter x="-3.3%" y="-1.5%" width="106.6%" height="103.1%" filterUnits="objectBoundingBox" id="filter-3">
            <feMorphology radius="6" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="0" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="1" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.181872815 0" type="matrix" in="shadowBlurOuter1"></feColorMatrix>
        </filter>
    </defs>
    <g id="device" stroke="none" fill="none">
        <use fill="black" fill-opacity="1" filter="url(#filter-3)" xlink:href="#path-2"></use>
        <use stroke="url(#linearGradient-1)" stroke-width="8" fill-opacity="0" fill="color(display-p3 0.847 0.847 0.847)" fill-rule="evenodd" xlink:href="#path-2"></use>
    </g>
</svg>`,ue=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/default/dock/cutaway-blue</title>
    <defs>
        <linearGradient x1="50%" y1="100%" x2="50%" y2="3.061617e-15%" id="linearGradient-1">
            <stop stop-color="color(display-p3 0.029 0.821 1.000)" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.474 0.640 1.000)" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="38.6613176%" id="linearGradient-2">
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.188456075" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.108391608" offset="68.8423775%"></stop>
            <stop stop-color="color(display-p3 0.000 0.000 0.000)" stop-opacity="0.34995083" offset="100%"></stop>
        </linearGradient>
        <rect id="path-3" x="50.3115942" y="0" width="292.376812" height="16.129432" rx="7.594203"></rect>
        <filter x="-7.3%" y="-95.8%" width="117.4%" height="415.6%" filterUnits="objectBoundingBox" id="filter-4">
            <feMorphology radius="0.949275362" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="4" dy="10" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="6.5" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.000599855414   0 0 0 0 0.138106399   0 0 0 0 0.185178895  0 0 0 0.829326923 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="0.949275362" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="1" dy="2" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="1" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0.250344548   0 0 0 0 0.372424139  0 0 0 0.510598776 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <filter x="-7.3%" y="-95.8%" width="117.4%" height="415.6%" filterUnits="objectBoundingBox" id="filter-5">
            <feMorphology radius="3" operator="erode" in="SourceAlpha" result="shadowSpreadInner1"></feMorphology>
            <feGaussianBlur stdDeviation="6" in="shadowSpreadInner1" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="-3" dy="-8" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0.335101813   0 0 0 0 0.417827219  0 0 0 0.204081075 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner2"></feMorphology>
            <feGaussianBlur stdDeviation="2" in="shadowSpreadInner2" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="-2" dy="-2" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0.550793496   0 0 0 0 0.619536911  0 0 0 1 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feGaussianBlur stdDeviation="1" in="SourceAlpha" result="shadowBlurInner3"></feGaussianBlur>
            <feOffset dx="1" dy="1" in="shadowBlurInner3" result="shadowOffsetInner3"></feOffset>
            <feComposite in="shadowOffsetInner3" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner3"></feComposite>
            <feColorMatrix values="0 0 0 0 0.736242378   0 0 0 0 0.935112512   0 0 0 0 1  0 0 0 0.734129152 0" type="matrix" in="shadowInnerInner3" result="shadowMatrixInner3"></feColorMatrix>
            <feGaussianBlur stdDeviation="4" in="SourceAlpha" result="shadowBlurInner4"></feGaussianBlur>
            <feOffset dx="2" dy="0" in="shadowBlurInner4" result="shadowOffsetInner4"></feOffset>
            <feComposite in="shadowOffsetInner4" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner4"></feComposite>
            <feColorMatrix values="0 0 0 0 0.196078431   0 0 0 0 0.80950869   0 0 0 0 0.858823529  0 0 0 1 0" type="matrix" in="shadowInnerInner4" result="shadowMatrixInner4"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner5"></feMorphology>
            <feGaussianBlur stdDeviation="1" in="shadowSpreadInner5" result="shadowBlurInner5"></feGaussianBlur>
            <feOffset dx="0" dy="-1" in="shadowBlurInner5" result="shadowOffsetInner5"></feOffset>
            <feComposite in="shadowOffsetInner5" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner5"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0.836265297   0 0 0 0 1  0 0 0 0.307774257 0" type="matrix" in="shadowInnerInner5" result="shadowMatrixInner5"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner6"></feMorphology>
            <feGaussianBlur stdDeviation="1" in="shadowSpreadInner6" result="shadowBlurInner6"></feGaussianBlur>
            <feOffset dx="-1" dy="-1" in="shadowBlurInner6" result="shadowOffsetInner6"></feOffset>
            <feComposite in="shadowOffsetInner6" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner6"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0.827906469   0 0 0 0 1  0 0 0 0.23475743 0" type="matrix" in="shadowInnerInner6" result="shadowMatrixInner6"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner7"></feMorphology>
            <feGaussianBlur stdDeviation="0.5" in="shadowSpreadInner7" result="shadowBlurInner7"></feGaussianBlur>
            <feOffset dx="0" dy="1" in="shadowBlurInner7" result="shadowOffsetInner7"></feOffset>
            <feComposite in="shadowOffsetInner7" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner7"></feComposite>
            <feColorMatrix values="0 0 0 0 0.035734153   0 0 0 0 0.171561986   0 0 0 0 0.251924819  0 0 0 0.952059659 0" type="matrix" in="shadowInnerInner7" result="shadowMatrixInner7"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
                <feMergeNode in="shadowMatrixInner3"></feMergeNode>
                <feMergeNode in="shadowMatrixInner4"></feMergeNode>
                <feMergeNode in="shadowMatrixInner5"></feMergeNode>
                <feMergeNode in="shadowMatrixInner6"></feMergeNode>
                <feMergeNode in="shadowMatrixInner7"></feMergeNode>
            </feMerge>
        </filter>
        <linearGradient x1="100%" y1="50%" x2="0%" y2="50%" id="linearGradient-6">
            <stop stop-color="color(display-p3 0.933 0.933 0.933)" stop-opacity="0.0494427448" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.380381337" offset="49.7096706%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="100%" x2="50%" y2="3.061617e-15%" id="linearGradient-7">
            <stop stop-color="color(display-p3 0.029 1.000 0.935)" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.474 0.772 1.000)" offset="100%"></stop>
        </linearGradient>
        <filter x="-13.0%" y="-247.2%" width="126.1%" height="594.4%" filterUnits="objectBoundingBox" id="filter-8">
            <feGaussianBlur stdDeviation="13.2898551" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <rect id="path-9" x="0" y="8.53911106" width="393" height="166.987061"></rect>
        <filter x="-10.6%" y="-26.0%" width="121.1%" height="149.7%" filterUnits="objectBoundingBox" id="filter-10">
            <feMorphology radius="1.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="-2" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="12" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.289963942 0" type="matrix" in="shadowBlurOuter1"></feColorMatrix>
        </filter>
        <filter x="-12.6%" y="-30.8%" width="125.2%" height="159.3%" filterUnits="objectBoundingBox" id="filter-11">
            <feGaussianBlur stdDeviation="9" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="8" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feGaussianBlur stdDeviation="15.5" in="SourceAlpha" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="0" dy="14" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
            </feMerge>
        </filter>
        <linearGradient x1="50%" y1="32.9703313%" x2="50%" y2="50%" id="linearGradient-12">
            <stop stop-color="color(display-p3 0.573 0.878 0.961)" stop-opacity="0.437199519" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.208 0.416 0.471)" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
        <filter x="-10.3%" y="-64.0%" width="120.6%" height="228.0%" filterUnits="objectBoundingBox" id="filter-13">
            <feGaussianBlur stdDeviation="13.2898551" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <radialGradient cx="50%" cy="0%" fx="50%" fy="0%" r="100%" gradientTransform="translate(0.5, 0), scale(0.1062, 1), rotate(90), scale(1, 7.3937), translate(-0.5, -0)" id="radialGradient-14">
            <stop stop-color="color(display-p3 0.380 0.907 1.000)" stop-opacity="0.532042177" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.656 0.656 0.656)" stop-opacity="0" offset="100%"></stop>
        </radialGradient>
        <filter x="-2.9%" y="-27.7%" width="105.9%" height="155.3%" filterUnits="objectBoundingBox" id="filter-15">
            <feGaussianBlur stdDeviation="3.79710145" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-16">
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.0466291521" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.109812063" offset="100%"></stop>
        </linearGradient>
        <path d="M52.4737625,42.94 L340.526238,42.94 C357.452173,42.94 363.589926,44.7023413 369.777795,48.0116499 C375.965664,51.3209585 380.82194,56.1772343 384.131249,62.3651033 C387.440557,68.5529723 389.202899,74.6907255 389.202899,91.616661 L389.202899,178.854656 L389.202899,178.854656 L3.79710145,178.854656 L3.79710145,91.616661 C3.79710145,74.6907255 5.55944276,68.5529723 8.86875133,62.3651033 C12.1780599,56.1772343 17.0343357,51.3209585 23.2222048,48.0116499 C29.4100738,44.7023413 35.547827,42.94 52.4737625,42.94 Z" id="path-17"></path>
        <filter x="-4.5%" y="-18.0%" width="109.0%" height="135.9%" filterUnits="objectBoundingBox" id="filter-18">
            <feMorphology radius="1.89855072" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="7" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="4" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.155966938   0 0 0 0 0.155966938   0 0 0 0 0.155966938  0 0 0 0.850661058 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="1.89855072" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="0" dy="-7" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="4" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.0526660839 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <filter x="-3.7%" y="-15.7%" width="107.5%" height="131.5%" filterUnits="objectBoundingBox" id="filter-19">
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="-3" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.0430506993 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="0" dy="3" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
            </feMerge>
        </filter>
    </defs>
    <g id="14P/default/dock/cutaway-blue" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="Group" transform="translate(0, 680)">
            <g id="Rectangle">
                <use fill="black" fill-opacity="1" filter="url(#filter-4)" xlink:href="#path-3"></use>
                <use fill="url(#linearGradient-1)" fill-rule="evenodd" xlink:href="#path-3"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-5)" xlink:href="#path-3"></use>
                <rect stroke="url(#linearGradient-2)" stroke-width="0.949275362" x="49.8369565" y="-0.474637681" width="293.326087" height="17.0787074" rx="7.594203"></rect>
            </g>
            <rect id="Rectangle" fill="url(#linearGradient-6)" x="0" y="2.84637035" width="393" height="1.89758024"></rect>
            <rect id="Rectangle" fill-opacity="0.4" fill="color(display-p3 0.000 0.000 0.000)" x="0" y="4.74395059" width="393" height="3.79516047"></rect>
            <rect id="Rectangle" fill="url(#linearGradient-7)" filter="url(#filter-8)" x="43.6666667" y="0" width="305.666667" height="16.129432" rx="7.594203"></rect>
            <g id="Rectangle">
                <use fill="black" fill-opacity="1" filter="url(#filter-10)" xlink:href="#path-9"></use>
                <use fill="color(display-p3 0.240 0.240 0.240)" fill-rule="evenodd" xlink:href="#path-9"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-11)" xlink:href="#path-9"></use>
            </g>
            <path d="M350.177765,24.2560257 C361.097285,24.2560257 367.231318,32.9584132 373.139238,36.1163885 C378.564355,39.01629 382.827695,43.2774505 385.72908,48.6997947 C388.771648,54.3859951 390.05598,60.2817614 390.146942,70.4563222 L390.152174,71.6495303 L390.152174,82.8254316 C390.152174,83.8688911 390.140057,84.8672866 390.115805,85.8241322 L390.095339,86.5340307 L388.197782,86.4726414 C388.22756,85.5531643 388.245431,84.5926279 388.251389,83.5875991 L388.253623,82.8254316 L388.253623,71.6495303 L388.248649,70.4886111 C388.162169,60.5942811 386.941239,54.9888929 384.054913,49.5946914 C381.330473,44.5030355 377.338143,40.5127472 372.243884,37.7896998 C366.743136,34.8493714 361.022888,33.6382236 350.763369,33.5943747 L42.8222349,33.5931355 C32.1930485,33.5931355 26.3606522,34.7938935 20.7561164,37.7896998 C15.6618565,40.5127472 11.6695274,44.5030355 8.94508739,49.5946914 C6.00325515,55.0926276 4.79148797,60.8099511 4.74761657,71.0642252 L4.74637681,82.8254316 C4.74637681,83.852179 4.75827597,84.834241 4.78203424,85.7739688 L4.80207589,86.4708637 L2.90451449,86.5321151 C2.87428732,85.596638 2.85614304,84.619796 2.84782609,83.5991589 L2.84782609,82.8254316 L2.84782609,71.6495303 C2.84782609,60.7355919 4.11132991,54.6046951 7.27092031,48.6997947 C10.1723049,43.2774505 14.4356446,39.01629 19.8607621,36.1163885 C25.6592765,33.0168943 31.6756059,24.3034481 42.2204893,24.2573289 L350.177765,24.2560257 Z" id="Path" fill="url(#linearGradient-12)" fill-rule="nonzero" opacity="0.402483259" filter="url(#filter-13)"></path>
            <path d="M350.177765,31.6955553 C360.895072,31.6955553 369.153718,36.6375212 380.577139,48.9498666 L390.712667,72.8592707 C379.442767,60.9145261 371.229526,55.9943782 360.264002,55.8162468 L33.379809,55.811213 C22.3057785,55.811213 14.102197,60.5101619 2.96506538,72.19064 L11.7771368,49.6546797 C23.3225559,37.0633422 31.594698,31.8882034 42.2184082,31.7008496 L350.177765,31.6955553 Z" id="Path" fill="url(#radialGradient-14)" fill-rule="nonzero" filter="url(#filter-15)"></path>
            <g id="Dock">
                <use fill="black" fill-opacity="1" filter="url(#filter-18)" xlink:href="#path-17"></use>
                <use fill="color(display-p3 0.141 0.141 0.141)" fill-rule="evenodd" xlink:href="#path-17"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-19)" xlink:href="#path-17"></use>
                <path stroke="url(#linearGradient-16)" stroke-width="1.89855072" d="M370.225472,47.1745663 C376.57877,50.5723472 381.570551,55.5641283 384.968332,61.9174261 C388.812856,69.1060606 390.152174,76.041618 390.152174,91.616661 L390.152174,179.803931 L2.84782609,179.803931 L2.84782609,91.616661 C2.84782609,76.041618 4.18714401,69.1060606 8.03166779,61.9174261 C11.4294486,55.5641283 16.4212298,50.5723472 22.7745276,47.1745663 C29.963162,43.3300426 36.8987195,41.9907246 52.4737625,41.9907246 L340.526238,41.9907246 C356.101281,41.9907246 363.036838,43.3300426 370.225472,47.1745663 Z"></path>
            </g>
        </g>
    </g>
</svg>`,de=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/default/dock/cutaway-green</title>
    <defs>
        <linearGradient x1="50%" y1="100%" x2="50%" y2="3.061617e-15%" id="linearGradient-1">
            <stop stop-color="color(display-p3 0.545 1.000 0.029)" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.679 1.000 0.474)" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="38.6613176%" id="linearGradient-2">
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.188456075" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.108391608" offset="68.8423775%"></stop>
            <stop stop-color="color(display-p3 0.000 0.000 0.000)" stop-opacity="0.34995083" offset="100%"></stop>
        </linearGradient>
        <rect id="path-3" x="50.3115942" y="0" width="292.376812" height="16.129432" rx="7.594203"></rect>
        <filter x="-7.3%" y="-95.8%" width="117.4%" height="415.6%" filterUnits="objectBoundingBox" id="filter-4">
            <feMorphology radius="0.949275362" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="4" dy="10" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="6.5" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.0316890807   0 0 0 0 0.185178895   0 0 0 0 0.000599855414  0 0 0 0.829326923 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="0.949275362" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="1" dy="2" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="1" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0.372424139   0 0 0 0 0.185031967  0 0 0 0.510598776 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <filter x="-7.3%" y="-95.8%" width="117.4%" height="415.6%" filterUnits="objectBoundingBox" id="filter-5">
            <feMorphology radius="3" operator="erode" in="SourceAlpha" result="shadowSpreadInner1"></feMorphology>
            <feGaussianBlur stdDeviation="6" in="shadowSpreadInner1" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="-3" dy="-8" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.091125779   0 0 0 0 0.417827219   0 0 0 0 0  0 0 0 0.204081075 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner2"></feMorphology>
            <feGaussianBlur stdDeviation="2" in="shadowSpreadInner2" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="-2" dy="-2" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0.328553584   0 0 0 0 0.619536911   0 0 0 0 0  0 0 0 1 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feGaussianBlur stdDeviation="1" in="SourceAlpha" result="shadowBlurInner3"></feGaussianBlur>
            <feOffset dx="1" dy="1" in="shadowBlurInner3" result="shadowOffsetInner3"></feOffset>
            <feComposite in="shadowOffsetInner3" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner3"></feComposite>
            <feColorMatrix values="0 0 0 0 0.736242378   0 0 0 0 1   0 0 0 0 0.800625521  0 0 0 0.734129152 0" type="matrix" in="shadowInnerInner3" result="shadowMatrixInner3"></feColorMatrix>
            <feGaussianBlur stdDeviation="4" in="SourceAlpha" result="shadowBlurInner4"></feGaussianBlur>
            <feOffset dx="2" dy="0" in="shadowBlurInner4" result="shadowOffsetInner4"></feOffset>
            <feComposite in="shadowOffsetInner4" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner4"></feComposite>
            <feColorMatrix values="0 0 0 0 0.320089684   0 0 0 0 0.858823529   0 0 0 0 0.196078431  0 0 0 1 0" type="matrix" in="shadowInnerInner4" result="shadowMatrixInner4"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner5"></feMorphology>
            <feGaussianBlur stdDeviation="1" in="shadowSpreadInner5" result="shadowBlurInner5"></feGaussianBlur>
            <feOffset dx="0" dy="-1" in="shadowBlurInner5" result="shadowOffsetInner5"></feOffset>
            <feComposite in="shadowOffsetInner5" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner5"></feComposite>
            <feColorMatrix values="0 0 0 0 0.219077797   0 0 0 0 1   0 0 0 0 0  0 0 0 0.307774257 0" type="matrix" in="shadowInnerInner5" result="shadowMatrixInner5"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner6"></feMorphology>
            <feGaussianBlur stdDeviation="1" in="shadowSpreadInner6" result="shadowBlurInner6"></feGaussianBlur>
            <feOffset dx="-1" dy="-1" in="shadowBlurInner6" result="shadowOffsetInner6"></feOffset>
            <feComposite in="shadowOffsetInner6" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner6"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 1   0 0 0 0 0.438483392  0 0 0 0.23475743 0" type="matrix" in="shadowInnerInner6" result="shadowMatrixInner6"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner7"></feMorphology>
            <feGaussianBlur stdDeviation="0.5" in="shadowSpreadInner7" result="shadowBlurInner7"></feGaussianBlur>
            <feOffset dx="0" dy="1" in="shadowBlurInner7" result="shadowOffsetInner7"></feOffset>
            <feComposite in="shadowOffsetInner7" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner7"></feComposite>
            <feColorMatrix values="0 0 0 0 0.115341074   0 0 0 0 0.251924819   0 0 0 0 0.035734153  0 0 0 0.952059659 0" type="matrix" in="shadowInnerInner7" result="shadowMatrixInner7"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
                <feMergeNode in="shadowMatrixInner3"></feMergeNode>
                <feMergeNode in="shadowMatrixInner4"></feMergeNode>
                <feMergeNode in="shadowMatrixInner5"></feMergeNode>
                <feMergeNode in="shadowMatrixInner6"></feMergeNode>
                <feMergeNode in="shadowMatrixInner7"></feMergeNode>
            </feMerge>
        </filter>
        <linearGradient x1="100%" y1="50%" x2="0%" y2="50%" id="linearGradient-6">
            <stop stop-color="color(display-p3 0.933 0.933 0.933)" stop-opacity="0.0494427448" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.380381337" offset="49.7096706%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="100%" x2="50%" y2="3.061617e-15%" id="linearGradient-7">
            <stop stop-color="color(display-p3 0.545 1.000 0.029)" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.679 1.000 0.474)" offset="100%"></stop>
        </linearGradient>
        <filter x="-13.0%" y="-247.2%" width="126.1%" height="594.4%" filterUnits="objectBoundingBox" id="filter-8">
            <feGaussianBlur stdDeviation="13.2898551" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <rect id="path-9" x="0" y="8.53911106" width="393" height="166.987061"></rect>
        <filter x="-10.6%" y="-26.0%" width="121.1%" height="149.7%" filterUnits="objectBoundingBox" id="filter-10">
            <feMorphology radius="1.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="-2" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="12" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.289963942 0" type="matrix" in="shadowBlurOuter1"></feColorMatrix>
        </filter>
        <filter x="-12.6%" y="-30.8%" width="125.2%" height="159.3%" filterUnits="objectBoundingBox" id="filter-11">
            <feGaussianBlur stdDeviation="9" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="8" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feGaussianBlur stdDeviation="15.5" in="SourceAlpha" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="0" dy="14" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
            </feMerge>
        </filter>
        <linearGradient x1="50%" y1="32.9703313%" x2="50%" y2="50%" id="linearGradient-12">
            <stop stop-color="color(display-p3 0.745 0.961 0.573)" stop-opacity="0.437199519" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.329 0.471 0.208)" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
        <filter x="-10.3%" y="-64.0%" width="120.6%" height="228.0%" filterUnits="objectBoundingBox" id="filter-13">
            <feGaussianBlur stdDeviation="13.2898551" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <radialGradient cx="50%" cy="0%" fx="50%" fy="0%" r="100%" gradientTransform="translate(0.5, 0), scale(0.1062, 1), rotate(90), scale(1, 7.3937), translate(-0.5, -0)" id="radialGradient-14">
            <stop stop-color="color(display-p3 0.656 1.000 0.380)" stop-opacity="0.532042177" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.656 0.656 0.656)" stop-opacity="0" offset="100%"></stop>
        </radialGradient>
        <filter x="-2.9%" y="-27.7%" width="105.9%" height="155.3%" filterUnits="objectBoundingBox" id="filter-15">
            <feGaussianBlur stdDeviation="3.79710145" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-16">
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.0466291521" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.109812063" offset="100%"></stop>
        </linearGradient>
        <path d="M52.4737625,42.94 L340.526238,42.94 C357.452173,42.94 363.589926,44.7023413 369.777795,48.0116499 C375.965664,51.3209585 380.82194,56.1772343 384.131249,62.3651033 C387.440557,68.5529723 389.202899,74.6907255 389.202899,91.616661 L389.202899,178.854656 L389.202899,178.854656 L3.79710145,178.854656 L3.79710145,91.616661 C3.79710145,74.6907255 5.55944276,68.5529723 8.86875133,62.3651033 C12.1780599,56.1772343 17.0343357,51.3209585 23.2222048,48.0116499 C29.4100738,44.7023413 35.547827,42.94 52.4737625,42.94 Z" id="path-17"></path>
        <filter x="-4.5%" y="-18.0%" width="109.0%" height="135.9%" filterUnits="objectBoundingBox" id="filter-18">
            <feMorphology radius="1.89855072" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="7" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="4" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.155966938   0 0 0 0 0.155966938   0 0 0 0 0.155966938  0 0 0 0.850661058 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="1.89855072" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="0" dy="-7" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="4" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.0526660839 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <filter x="-3.7%" y="-15.7%" width="107.5%" height="131.5%" filterUnits="objectBoundingBox" id="filter-19">
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="-3" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.0430506993 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="0" dy="3" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
            </feMerge>
        </filter>
    </defs>
    <g id="14P/default/dock/cutaway-green" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="Group" transform="translate(0, 680)">
            <g id="Rectangle">
                <use fill="black" fill-opacity="1" filter="url(#filter-4)" xlink:href="#path-3"></use>
                <use fill="url(#linearGradient-1)" fill-rule="evenodd" xlink:href="#path-3"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-5)" xlink:href="#path-3"></use>
                <rect stroke="url(#linearGradient-2)" stroke-width="0.949275362" x="49.8369565" y="-0.474637681" width="293.326087" height="17.0787074" rx="7.594203"></rect>
            </g>
            <rect id="Rectangle" fill="url(#linearGradient-6)" x="0" y="2.84637035" width="393" height="1.89758024"></rect>
            <rect id="Rectangle" fill-opacity="0.4" fill="color(display-p3 0.000 0.000 0.000)" x="0" y="4.74395059" width="393" height="3.79516047"></rect>
            <rect id="Rectangle" fill="url(#linearGradient-7)" filter="url(#filter-8)" x="43.6666667" y="0" width="305.666667" height="16.129432" rx="7.594203"></rect>
            <g id="Rectangle">
                <use fill="black" fill-opacity="1" filter="url(#filter-10)" xlink:href="#path-9"></use>
                <use fill="color(display-p3 0.240 0.240 0.240)" fill-rule="evenodd" xlink:href="#path-9"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-11)" xlink:href="#path-9"></use>
            </g>
            <path d="M350.177765,24.2560257 C361.097285,24.2560257 367.231318,32.9584132 373.139238,36.1163885 C378.564355,39.01629 382.827695,43.2774505 385.72908,48.6997947 C388.771648,54.3859951 390.05598,60.2817614 390.146942,70.4563222 L390.152174,71.6495303 L390.152174,82.8254316 C390.152174,83.8688911 390.140057,84.8672866 390.115805,85.8241322 L390.095339,86.5340307 L388.197782,86.4726414 C388.22756,85.5531643 388.245431,84.5926279 388.251389,83.5875991 L388.253623,82.8254316 L388.253623,71.6495303 L388.248649,70.4886111 C388.162169,60.5942811 386.941239,54.9888929 384.054913,49.5946914 C381.330473,44.5030355 377.338143,40.5127472 372.243884,37.7896998 C366.743136,34.8493714 361.022888,33.6382236 350.763369,33.5943747 L42.8222349,33.5931355 C32.1930485,33.5931355 26.3606522,34.7938935 20.7561164,37.7896998 C15.6618565,40.5127472 11.6695274,44.5030355 8.94508739,49.5946914 C6.00325515,55.0926276 4.79148797,60.8099511 4.74761657,71.0642252 L4.74637681,82.8254316 C4.74637681,83.852179 4.75827597,84.834241 4.78203424,85.7739688 L4.80207589,86.4708637 L2.90451449,86.5321151 C2.87428732,85.596638 2.85614304,84.619796 2.84782609,83.5991589 L2.84782609,82.8254316 L2.84782609,71.6495303 C2.84782609,60.7355919 4.11132991,54.6046951 7.27092031,48.6997947 C10.1723049,43.2774505 14.4356446,39.01629 19.8607621,36.1163885 C25.6592765,33.0168943 31.6756059,24.3034481 42.2204893,24.2573289 L350.177765,24.2560257 Z" id="Path" fill="url(#linearGradient-12)" fill-rule="nonzero" opacity="0.402483259" filter="url(#filter-13)"></path>
            <path d="M350.177765,31.6955553 C360.895072,31.6955553 369.153718,36.6375212 380.577139,48.9498666 L390.712667,72.8592707 C379.442767,60.9145261 371.229526,55.9943782 360.264002,55.8162468 L33.379809,55.811213 C22.3057785,55.811213 14.102197,60.5101619 2.96506538,72.19064 L11.7771368,49.6546797 C23.3225559,37.0633422 31.594698,31.8882034 42.2184082,31.7008496 L350.177765,31.6955553 Z" id="Path" fill="url(#radialGradient-14)" fill-rule="nonzero" filter="url(#filter-15)"></path>
            <g id="Dock">
                <use fill="black" fill-opacity="1" filter="url(#filter-18)" xlink:href="#path-17"></use>
                <use fill="color(display-p3 0.141 0.141 0.141)" fill-rule="evenodd" xlink:href="#path-17"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-19)" xlink:href="#path-17"></use>
                <path stroke="url(#linearGradient-16)" stroke-width="1.89855072" d="M370.225472,47.1745663 C376.57877,50.5723472 381.570551,55.5641283 384.968332,61.9174261 C388.812856,69.1060606 390.152174,76.041618 390.152174,91.616661 L390.152174,179.803931 L2.84782609,179.803931 L2.84782609,91.616661 C2.84782609,76.041618 4.18714401,69.1060606 8.03166779,61.9174261 C11.4294486,55.5641283 16.4212298,50.5723472 22.7745276,47.1745663 C29.963162,43.3300426 36.8987195,41.9907246 52.4737625,41.9907246 L340.526238,41.9907246 C356.101281,41.9907246 363.036838,43.3300426 370.225472,47.1745663 Z"></path>
            </g>
        </g>
    </g>
</svg>`,fe=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/default/dock/cutaway-orange</title>
    <defs>
        <linearGradient x1="50%" y1="100%" x2="50%" y2="3.061617e-15%" id="linearGradient-1">
            <stop stop-color="color(display-p3 1.000 0.482 0.029)" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 0.794 0.474)" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="38.6613176%" id="linearGradient-2">
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.188456075" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.108391608" offset="68.8423775%"></stop>
            <stop stop-color="color(display-p3 0.000 0.000 0.000)" stop-opacity="0.34995083" offset="100%"></stop>
        </linearGradient>
        <rect id="path-3" x="50.3115942" y="0" width="292.376812" height="16.129432" rx="7.594203"></rect>
        <filter x="-7.3%" y="-95.8%" width="117.4%" height="415.6%" filterUnits="objectBoundingBox" id="filter-4">
            <feMorphology radius="0.949275362" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="4" dy="10" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="6.5" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.185178895   0 0 0 0 0.15373483187614148   0 0 0 0 0.0005998554140000112  0 0 0 0.829326923 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="0.949275362" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="1" dy="2" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="1" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 0.18810812640384503   0 0 0 0 0.372424139   0 0 0 0 0  0 0 0 0.510598776 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <filter x="-7.3%" y="-95.8%" width="117.4%" height="415.6%" filterUnits="objectBoundingBox" id="filter-5">
            <feMorphology radius="3" operator="erode" in="SourceAlpha" result="shadowSpreadInner1"></feMorphology>
            <feGaussianBlur stdDeviation="6" in="shadowSpreadInner1" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="-3" dy="-8" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.417827219   0 0 0 0 0.3258982019545489   0 0 0 0 0  0 0 0 0.204081075 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner2"></feMorphology>
            <feGaussianBlur stdDeviation="2" in="shadowSpreadInner2" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="-2" dy="-2" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0.619536911   0 0 0 0 0.28979231886350815   0 0 0 0 0  0 0 0 1 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feGaussianBlur stdDeviation="1" in="SourceAlpha" result="shadowBlurInner3"></feGaussianBlur>
            <feOffset dx="1" dy="1" in="shadowBlurInner3" result="shadowOffsetInner3"></feOffset>
            <feComposite in="shadowOffsetInner3" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner3"></feComposite>
            <feColorMatrix values="0 0 0 0 0.9361239090711295   0 0 0 0 1   0 0 0 0 0.736242378  0 0 0 0.734129152 0" type="matrix" in="shadowInnerInner3" result="shadowMatrixInner3"></feColorMatrix>
            <feGaussianBlur stdDeviation="4" in="SourceAlpha" result="shadowBlurInner4"></feGaussianBlur>
            <feOffset dx="2" dy="0" in="shadowBlurInner4" result="shadowOffsetInner4"></feOffset>
            <feComposite in="shadowOffsetInner4" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner4"></feComposite>
            <feColorMatrix values="0 0 0 0 0.858823529   0 0 0 0 0.733538203720975   0 0 0 0 0.196078431  0 0 0 1 0" type="matrix" in="shadowInnerInner4" result="shadowMatrixInner4"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner5"></feMorphology>
            <feGaussianBlur stdDeviation="1" in="shadowSpreadInner5" result="shadowBlurInner5"></feGaussianBlur>
            <feOffset dx="0" dy="-1" in="shadowBlurInner5" result="shadowOffsetInner5"></feOffset>
            <feComposite in="shadowOffsetInner5" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner5"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 0.7789997862475113   0 0 0 0 0  0 0 0 0.307774257 0" type="matrix" in="shadowInnerInner5" result="shadowMatrixInner5"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner6"></feMorphology>
            <feGaussianBlur stdDeviation="1" in="shadowSpreadInner6" result="shadowBlurInner6"></feGaussianBlur>
            <feOffset dx="-1" dy="-1" in="shadowBlurInner6" result="shadowOffsetInner6"></feOffset>
            <feComposite in="shadowOffsetInner6" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner6"></feComposite>
            <feColorMatrix values="0 0 0 0 0.5634390247524892   0 0 0 0 1   0 0 0 0 0  0 0 0 0.23475743 0" type="matrix" in="shadowInnerInner6" result="shadowMatrixInner6"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner7"></feMorphology>
            <feGaussianBlur stdDeviation="0.5" in="shadowSpreadInner7" result="shadowBlurInner7"></feGaussianBlur>
            <feOffset dx="0" dy="1" in="shadowBlurInner7" result="shadowOffsetInner7"></feOffset>
            <feComposite in="shadowOffsetInner7" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner7"></feComposite>
            <feColorMatrix values="0 0 0 0 0.251924819   0 0 0 0 0.1719022894419499   0 0 0 0 0.03573415299999999  0 0 0 0.952059659 0" type="matrix" in="shadowInnerInner7" result="shadowMatrixInner7"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
                <feMergeNode in="shadowMatrixInner3"></feMergeNode>
                <feMergeNode in="shadowMatrixInner4"></feMergeNode>
                <feMergeNode in="shadowMatrixInner5"></feMergeNode>
                <feMergeNode in="shadowMatrixInner6"></feMergeNode>
                <feMergeNode in="shadowMatrixInner7"></feMergeNode>
            </feMerge>
        </filter>
        <linearGradient x1="100%" y1="50%" x2="0%" y2="50%" id="linearGradient-6">
            <stop stop-color="color(display-p3 0.933 0.933 0.933)" stop-opacity="0.0494427448" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.380381337" offset="49.7096706%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="100%" x2="50%" y2="3.061617e-15%" id="linearGradient-7">
            <stop stop-color="color(display-p3 1.000 0.482 0.029)" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 0.794 0.474)" offset="100%"></stop>
        </linearGradient>
        <filter x="-13.0%" y="-247.2%" width="126.1%" height="594.4%" filterUnits="objectBoundingBox" id="filter-8">
            <feGaussianBlur stdDeviation="13.2898551" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <rect id="path-9" x="0" y="8.53911106" width="393" height="166.987061"></rect>
        <filter x="-10.6%" y="-26.0%" width="121.1%" height="149.7%" filterUnits="objectBoundingBox" id="filter-10">
            <feMorphology radius="1.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="-2" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="12" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.289963942 0" type="matrix" in="shadowBlurOuter1"></feColorMatrix>
        </filter>
        <filter x="-12.6%" y="-30.8%" width="125.2%" height="159.3%" filterUnits="objectBoundingBox" id="filter-11">
            <feGaussianBlur stdDeviation="9" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="8" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feGaussianBlur stdDeviation="15.5" in="SourceAlpha" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="0" dy="14" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
            </feMerge>
        </filter>
        <linearGradient x1="50%" y1="32.9703313%" x2="50%" y2="50%" id="linearGradient-12">
            <stop stop-color="color(display-p3 0.961 0.788 0.573)" stop-opacity="0.437199519" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.471 0.349 0.208)" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
        <filter x="-10.3%" y="-64.0%" width="120.6%" height="228.0%" filterUnits="objectBoundingBox" id="filter-13">
            <feGaussianBlur stdDeviation="13.2898551" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <radialGradient cx="50%" cy="0%" fx="50%" fy="0%" r="100%" gradientTransform="translate(0.5, 0), scale(0.1062, 1), rotate(90), scale(1, 7.3937), translate(-0.5, -0)" id="radialGradient-14">
            <stop stop-color="color(display-p3 1.000 0.723 0.380)" stop-opacity="0.532042177" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.656 0.656 0.656)" stop-opacity="0" offset="100%"></stop>
        </radialGradient>
        <filter x="-2.9%" y="-27.7%" width="105.9%" height="155.3%" filterUnits="objectBoundingBox" id="filter-15">
            <feGaussianBlur stdDeviation="3.79710145" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-16">
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.0466291521" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.109812063" offset="100%"></stop>
        </linearGradient>
        <path d="M52.4737625,42.94 L340.526238,42.94 C357.452173,42.94 363.589926,44.7023413 369.777795,48.0116499 C375.965664,51.3209585 380.82194,56.1772343 384.131249,62.3651033 C387.440557,68.5529723 389.202899,74.6907255 389.202899,91.616661 L389.202899,178.854656 L389.202899,178.854656 L3.79710145,178.854656 L3.79710145,91.616661 C3.79710145,74.6907255 5.55944276,68.5529723 8.86875133,62.3651033 C12.1780599,56.1772343 17.0343357,51.3209585 23.2222048,48.0116499 C29.4100738,44.7023413 35.547827,42.94 52.4737625,42.94 Z" id="path-17"></path>
        <filter x="-4.5%" y="-18.0%" width="109.0%" height="135.9%" filterUnits="objectBoundingBox" id="filter-18">
            <feMorphology radius="1.89855072" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="7" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="4" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.155966938   0 0 0 0 0.155966938   0 0 0 0 0.155966938  0 0 0 0.850661058 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="1.89855072" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="0" dy="-7" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="4" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.0526660839 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <filter x="-3.7%" y="-15.7%" width="107.5%" height="131.5%" filterUnits="objectBoundingBox" id="filter-19">
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="-3" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.0430506993 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="0" dy="3" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
            </feMerge>
        </filter>
    </defs>
    <g id="14P/default/dock/cutaway-orange" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="Group" transform="translate(0, 680)">
            <g id="Rectangle">
                <use fill="black" fill-opacity="1" filter="url(#filter-4)" xlink:href="#path-3"></use>
                <use fill="url(#linearGradient-1)" fill-rule="evenodd" xlink:href="#path-3"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-5)" xlink:href="#path-3"></use>
                <rect stroke="url(#linearGradient-2)" stroke-width="0.949275362" x="49.8369565" y="-0.474637681" width="293.326087" height="17.0787074" rx="7.594203"></rect>
            </g>
            <rect id="Rectangle" fill="url(#linearGradient-6)" x="0" y="2.84637035" width="393" height="1.89758024"></rect>
            <rect id="Rectangle" fill-opacity="0.4" fill="color(display-p3 0.000 0.000 0.000)" x="0" y="4.74395059" width="393" height="3.79516047"></rect>
            <rect id="Rectangle" fill="url(#linearGradient-7)" filter="url(#filter-8)" x="43.6666667" y="0" width="305.666667" height="16.129432" rx="7.594203"></rect>
            <g id="Rectangle">
                <use fill="black" fill-opacity="1" filter="url(#filter-10)" xlink:href="#path-9"></use>
                <use fill="color(display-p3 0.240 0.240 0.240)" fill-rule="evenodd" xlink:href="#path-9"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-11)" xlink:href="#path-9"></use>
            </g>
            <path d="M350.177765,24.2560257 C361.097285,24.2560257 367.231318,32.9584132 373.139238,36.1163885 C378.564355,39.01629 382.827695,43.2774505 385.72908,48.6997947 C388.771648,54.3859951 390.05598,60.2817614 390.146942,70.4563222 L390.152174,71.6495303 L390.152174,82.8254316 C390.152174,83.8688911 390.140057,84.8672866 390.115805,85.8241322 L390.095339,86.5340307 L388.197782,86.4726414 C388.22756,85.5531643 388.245431,84.5926279 388.251389,83.5875991 L388.253623,82.8254316 L388.253623,71.6495303 L388.248649,70.4886111 C388.162169,60.5942811 386.941239,54.9888929 384.054913,49.5946914 C381.330473,44.5030355 377.338143,40.5127472 372.243884,37.7896998 C366.743136,34.8493714 361.022888,33.6382236 350.763369,33.5943747 L42.8222349,33.5931355 C32.1930485,33.5931355 26.3606522,34.7938935 20.7561164,37.7896998 C15.6618565,40.5127472 11.6695274,44.5030355 8.94508739,49.5946914 C6.00325515,55.0926276 4.79148797,60.8099511 4.74761657,71.0642252 L4.74637681,82.8254316 C4.74637681,83.852179 4.75827597,84.834241 4.78203424,85.7739688 L4.80207589,86.4708637 L2.90451449,86.5321151 C2.87428732,85.596638 2.85614304,84.619796 2.84782609,83.5991589 L2.84782609,82.8254316 L2.84782609,71.6495303 C2.84782609,60.7355919 4.11132991,54.6046951 7.27092031,48.6997947 C10.1723049,43.2774505 14.4356446,39.01629 19.8607621,36.1163885 C25.6592765,33.0168943 31.6756059,24.3034481 42.2204893,24.2573289 L350.177765,24.2560257 Z" id="Path" fill="url(#linearGradient-12)" fill-rule="nonzero" opacity="0.402483259" filter="url(#filter-13)"></path>
            <path d="M350.177765,31.6955553 C360.895072,31.6955553 369.153718,36.6375212 380.577139,48.9498666 L390.712667,72.8592707 C379.442767,60.9145261 371.229526,55.9943782 360.264002,55.8162468 L33.379809,55.811213 C22.3057785,55.811213 14.102197,60.5101619 2.96506538,72.19064 L11.7771368,49.6546797 C23.3225559,37.0633422 31.594698,31.8882034 42.2184082,31.7008496 L350.177765,31.6955553 Z" id="Path" fill="url(#radialGradient-14)" fill-rule="nonzero" filter="url(#filter-15)"></path>
            <g id="Dock">
                <use fill="black" fill-opacity="1" filter="url(#filter-18)" xlink:href="#path-17"></use>
                <use fill="color(display-p3 0.141 0.141 0.141)" fill-rule="evenodd" xlink:href="#path-17"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-19)" xlink:href="#path-17"></use>
                <path stroke="url(#linearGradient-16)" stroke-width="1.89855072" d="M370.225472,47.1745663 C376.57877,50.5723472 381.570551,55.5641283 384.968332,61.9174261 C388.812856,69.1060606 390.152174,76.041618 390.152174,91.616661 L390.152174,179.803931 L2.84782609,179.803931 L2.84782609,91.616661 C2.84782609,76.041618 4.18714401,69.1060606 8.03166779,61.9174261 C11.4294486,55.5641283 16.4212298,50.5723472 22.7745276,47.1745663 C29.963162,43.3300426 36.8987195,41.9907246 52.4737625,41.9907246 L340.526238,41.9907246 C356.101281,41.9907246 363.036838,43.3300426 370.225472,47.1745663 Z"></path>
            </g>
        </g>
    </g>
</svg>`,pe=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/default/dock/cutaway-pink</title>
    <defs>
        <linearGradient x1="50%" y1="100%" x2="50%" y2="3.061617e-15%" id="linearGradient-1">
            <stop stop-color="color(display-p3 1.000 0.029 0.514)" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 0.474 0.662)" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="38.6613176%" id="linearGradient-2">
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.188456075" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.108391608" offset="68.8423775%"></stop>
            <stop stop-color="color(display-p3 0.000 0.000 0.000)" stop-opacity="0.34995083" offset="100%"></stop>
        </linearGradient>
        <rect id="path-3" x="50.3115942" y="0" width="292.376812" height="16.129432" rx="7.594203"></rect>
        <filter x="-7.3%" y="-95.8%" width="117.4%" height="415.6%" filterUnits="objectBoundingBox" id="filter-4">
            <feMorphology radius="0.949275362" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="4" dy="10" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="6.5" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.185178895   0 0 0 0 0.0005998554140000112   0 0 0 0 0.02589128388499172  0 0 0 0.829326923 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="0.949275362" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="1" dy="2" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="1" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 0.372424139   0 0 0 0 0.19673015056282167   0 0 0 0 0  0 0 0 0.510598776 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <filter x="-7.3%" y="-95.8%" width="117.4%" height="415.6%" filterUnits="objectBoundingBox" id="filter-5">
            <feMorphology radius="3" operator="erode" in="SourceAlpha" result="shadowSpreadInner1"></feMorphology>
            <feGaussianBlur stdDeviation="6" in="shadowSpreadInner1" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="-3" dy="-8" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.417827219   0 0 0 0 0   0 0 0 0 0.07800144307878457  0 0 0 0.204081075 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner2"></feMorphology>
            <feGaussianBlur stdDeviation="2" in="shadowSpreadInner2" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="-2" dy="-2" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0.619536911   0 0 0 0 0   0 0 0 0 0.30909336176982577  0 0 0 1 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feGaussianBlur stdDeviation="1" in="SourceAlpha" result="shadowBlurInner3"></feGaussianBlur>
            <feOffset dx="1" dy="1" in="shadowBlurInner3" result="shadowOffsetInner3"></feOffset>
            <feComposite in="shadowOffsetInner3" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner3"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 0.8089103896622042   0 0 0 0 0.736242378  0 0 0 0.734129152 0" type="matrix" in="shadowInnerInner3" result="shadowMatrixInner3"></feColorMatrix>
            <feGaussianBlur stdDeviation="4" in="SourceAlpha" result="shadowBlurInner4"></feGaussianBlur>
            <feOffset dx="2" dy="0" in="shadowBlurInner4" result="shadowOffsetInner4"></feOffset>
            <feComposite in="shadowOffsetInner4" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner4"></feComposite>
            <feColorMatrix values="0 0 0 0 0.858823529   0 0 0 0 0.196078431   0 0 0 0 0.2992722530123578  0 0 0 1 0" type="matrix" in="shadowInnerInner4" result="shadowMatrixInner4"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner5"></feMorphology>
            <feGaussianBlur stdDeviation="1" in="shadowSpreadInner5" result="shadowBlurInner5"></feGaussianBlur>
            <feOffset dx="0" dy="-1" in="shadowBlurInner5" result="shadowOffsetInner5"></feOffset>
            <feComposite in="shadowOffsetInner5" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner5"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 0   0 0 0 0 0.18766688041915458  0 0 0 0.307774257 0" type="matrix" in="shadowInnerInner5" result="shadowMatrixInner5"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner6"></feMorphology>
            <feGaussianBlur stdDeviation="1" in="shadowSpreadInner6" result="shadowBlurInner6"></feGaussianBlur>
            <feOffset dx="-1" dy="-1" in="shadowBlurInner6" result="shadowOffsetInner6"></feOffset>
            <feComposite in="shadowOffsetInner6" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner6"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 0.46989430858084447   0 0 0 0 0  0 0 0 0.23475743 0" type="matrix" in="shadowInnerInner6" result="shadowMatrixInner6"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner7"></feMorphology>
            <feGaussianBlur stdDeviation="0.5" in="shadowSpreadInner7" result="shadowBlurInner7"></feGaussianBlur>
            <feOffset dx="0" dy="1" in="shadowBlurInner7" result="shadowOffsetInner7"></feOffset>
            <feComposite in="shadowOffsetInner7" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner7"></feComposite>
            <feColorMatrix values="0 0 0 0 0.251924819   0 0 0 0 0.03573415299999999   0 0 0 0 0.10855032702471662  0 0 0 0.952059659 0" type="matrix" in="shadowInnerInner7" result="shadowMatrixInner7"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
                <feMergeNode in="shadowMatrixInner3"></feMergeNode>
                <feMergeNode in="shadowMatrixInner4"></feMergeNode>
                <feMergeNode in="shadowMatrixInner5"></feMergeNode>
                <feMergeNode in="shadowMatrixInner6"></feMergeNode>
                <feMergeNode in="shadowMatrixInner7"></feMergeNode>
            </feMerge>
        </filter>
        <linearGradient x1="100%" y1="50%" x2="0%" y2="50%" id="linearGradient-6">
            <stop stop-color="color(display-p3 0.933 0.933 0.933)" stop-opacity="0.0494427448" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.380381337" offset="49.7096706%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="100%" x2="50%" y2="3.061617e-15%" id="linearGradient-7">
            <stop stop-color="color(display-p3 1.000 0.029 0.514)" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 0.474 0.662)" offset="100%"></stop>
        </linearGradient>
        <filter x="-13.0%" y="-247.2%" width="126.1%" height="594.4%" filterUnits="objectBoundingBox" id="filter-8">
            <feGaussianBlur stdDeviation="13.2898551" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <rect id="path-9" x="0" y="8.53911106" width="393" height="166.987061"></rect>
        <filter x="-10.6%" y="-26.0%" width="121.1%" height="149.7%" filterUnits="objectBoundingBox" id="filter-10">
            <feMorphology radius="1.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="-2" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="12" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.289963942 0" type="matrix" in="shadowBlurOuter1"></feColorMatrix>
        </filter>
        <filter x="-12.6%" y="-30.8%" width="125.2%" height="159.3%" filterUnits="objectBoundingBox" id="filter-11">
            <feGaussianBlur stdDeviation="9" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="8" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feGaussianBlur stdDeviation="15.5" in="SourceAlpha" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="0" dy="14" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
            </feMerge>
        </filter>
        <linearGradient x1="50%" y1="32.9703313%" x2="50%" y2="50%" id="linearGradient-12">
            <stop stop-color="color(display-p3 0.961 0.573 0.733)" stop-opacity="0.437199519" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.471 0.208 0.321)" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
        <filter x="-10.3%" y="-64.0%" width="120.6%" height="228.0%" filterUnits="objectBoundingBox" id="filter-13">
            <feGaussianBlur stdDeviation="13.2898551" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <radialGradient cx="50%" cy="0%" fx="50%" fy="0%" r="100%" gradientTransform="translate(0.5, 0), scale(0.1062, 1), rotate(90), scale(1, 7.3937), translate(-0.5, -0)" id="radialGradient-14">
            <stop stop-color="color(display-p3 1.000 0.380 0.637)" stop-opacity="0.532042177" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.656 0.656 0.656)" stop-opacity="0" offset="100%"></stop>
        </radialGradient>
        <filter x="-2.9%" y="-27.7%" width="105.9%" height="155.3%" filterUnits="objectBoundingBox" id="filter-15">
            <feGaussianBlur stdDeviation="3.79710145" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-16">
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.0466291521" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.109812063" offset="100%"></stop>
        </linearGradient>
        <path d="M52.4737625,42.94 L340.526238,42.94 C357.452173,42.94 363.589926,44.7023413 369.777795,48.0116499 C375.965664,51.3209585 380.82194,56.1772343 384.131249,62.3651033 C387.440557,68.5529723 389.202899,74.6907255 389.202899,91.616661 L389.202899,178.854656 L389.202899,178.854656 L3.79710145,178.854656 L3.79710145,91.616661 C3.79710145,74.6907255 5.55944276,68.5529723 8.86875133,62.3651033 C12.1780599,56.1772343 17.0343357,51.3209585 23.2222048,48.0116499 C29.4100738,44.7023413 35.547827,42.94 52.4737625,42.94 Z" id="path-17"></path>
        <filter x="-4.5%" y="-18.0%" width="109.0%" height="135.9%" filterUnits="objectBoundingBox" id="filter-18">
            <feMorphology radius="1.89855072" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="7" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="4" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.155966938   0 0 0 0 0.155966938   0 0 0 0 0.155966938  0 0 0 0.850661058 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="1.89855072" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="0" dy="-7" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="4" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.0526660839 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <filter x="-3.7%" y="-15.7%" width="107.5%" height="131.5%" filterUnits="objectBoundingBox" id="filter-19">
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="-3" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.0430506993 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="0" dy="3" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
            </feMerge>
        </filter>
    </defs>
    <g id="14P/default/dock/cutaway-pink" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="Group" transform="translate(0, 680)">
            <g id="Rectangle">
                <use fill="black" fill-opacity="1" filter="url(#filter-4)" xlink:href="#path-3"></use>
                <use fill="url(#linearGradient-1)" fill-rule="evenodd" xlink:href="#path-3"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-5)" xlink:href="#path-3"></use>
                <rect stroke="url(#linearGradient-2)" stroke-width="0.949275362" x="49.8369565" y="-0.474637681" width="293.326087" height="17.0787074" rx="7.594203"></rect>
            </g>
            <rect id="Rectangle" fill="url(#linearGradient-6)" x="0" y="2.84637035" width="393" height="1.89758024"></rect>
            <rect id="Rectangle" fill-opacity="0.4" fill="color(display-p3 0.000 0.000 0.000)" x="0" y="4.74395059" width="393" height="3.79516047"></rect>
            <rect id="Rectangle" fill="url(#linearGradient-7)" filter="url(#filter-8)" x="43.6666667" y="0" width="305.666667" height="16.129432" rx="7.594203"></rect>
            <g id="Rectangle">
                <use fill="black" fill-opacity="1" filter="url(#filter-10)" xlink:href="#path-9"></use>
                <use fill="color(display-p3 0.240 0.240 0.240)" fill-rule="evenodd" xlink:href="#path-9"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-11)" xlink:href="#path-9"></use>
            </g>
            <path d="M350.177765,24.2560257 C361.097285,24.2560257 367.231318,32.9584132 373.139238,36.1163885 C378.564355,39.01629 382.827695,43.2774505 385.72908,48.6997947 C388.771648,54.3859951 390.05598,60.2817614 390.146942,70.4563222 L390.152174,71.6495303 L390.152174,82.8254316 C390.152174,83.8688911 390.140057,84.8672866 390.115805,85.8241322 L390.095339,86.5340307 L388.197782,86.4726414 C388.22756,85.5531643 388.245431,84.5926279 388.251389,83.5875991 L388.253623,82.8254316 L388.253623,71.6495303 L388.248649,70.4886111 C388.162169,60.5942811 386.941239,54.9888929 384.054913,49.5946914 C381.330473,44.5030355 377.338143,40.5127472 372.243884,37.7896998 C366.743136,34.8493714 361.022888,33.6382236 350.763369,33.5943747 L42.8222349,33.5931355 C32.1930485,33.5931355 26.3606522,34.7938935 20.7561164,37.7896998 C15.6618565,40.5127472 11.6695274,44.5030355 8.94508739,49.5946914 C6.00325515,55.0926276 4.79148797,60.8099511 4.74761657,71.0642252 L4.74637681,82.8254316 C4.74637681,83.852179 4.75827597,84.834241 4.78203424,85.7739688 L4.80207589,86.4708637 L2.90451449,86.5321151 C2.87428732,85.596638 2.85614304,84.619796 2.84782609,83.5991589 L2.84782609,82.8254316 L2.84782609,71.6495303 C2.84782609,60.7355919 4.11132991,54.6046951 7.27092031,48.6997947 C10.1723049,43.2774505 14.4356446,39.01629 19.8607621,36.1163885 C25.6592765,33.0168943 31.6756059,24.3034481 42.2204893,24.2573289 L350.177765,24.2560257 Z" id="Path" fill="url(#linearGradient-12)" fill-rule="nonzero" opacity="0.402483259" filter="url(#filter-13)"></path>
            <path d="M350.177765,31.6955553 C360.895072,31.6955553 369.153718,36.6375212 380.577139,48.9498666 L390.712667,72.8592707 C379.442767,60.9145261 371.229526,55.9943782 360.264002,55.8162468 L33.379809,55.811213 C22.3057785,55.811213 14.102197,60.5101619 2.96506538,72.19064 L11.7771368,49.6546797 C23.3225559,37.0633422 31.594698,31.8882034 42.2184082,31.7008496 L350.177765,31.6955553 Z" id="Path" fill="url(#radialGradient-14)" fill-rule="nonzero" filter="url(#filter-15)"></path>
            <g id="Dock">
                <use fill="black" fill-opacity="1" filter="url(#filter-18)" xlink:href="#path-17"></use>
                <use fill="color(display-p3 0.141 0.141 0.141)" fill-rule="evenodd" xlink:href="#path-17"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-19)" xlink:href="#path-17"></use>
                <path stroke="url(#linearGradient-16)" stroke-width="1.89855072" d="M370.225472,47.1745663 C376.57877,50.5723472 381.570551,55.5641283 384.968332,61.9174261 C388.812856,69.1060606 390.152174,76.041618 390.152174,91.616661 L390.152174,179.803931 L2.84782609,179.803931 L2.84782609,91.616661 C2.84782609,76.041618 4.18714401,69.1060606 8.03166779,61.9174261 C11.4294486,55.5641283 16.4212298,50.5723472 22.7745276,47.1745663 C29.963162,43.3300426 36.8987195,41.9907246 52.4737625,41.9907246 L340.526238,41.9907246 C356.101281,41.9907246 363.036838,43.3300426 370.225472,47.1745663 Z"></path>
            </g>
        </g>
    </g>
</svg>`,me=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/default/dock/cutaway-purple</title>
    <defs>
        <linearGradient x1="50%" y1="100%" x2="50%" y2="3.061617e-15%" id="linearGradient-1">
            <stop stop-color="color(display-p3 0.595 0.029 1.000)" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.855 0.474 1.000)" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="38.6613176%" id="linearGradient-2">
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.188456075" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.108391608" offset="68.8423775%"></stop>
            <stop stop-color="color(display-p3 0.000 0.000 0.000)" stop-opacity="0.34995083" offset="100%"></stop>
        </linearGradient>
        <rect id="path-3" x="50.3115942" y="0" width="292.376812" height="16.129432" rx="7.594203"></rect>
        <filter x="-7.3%" y="-95.8%" width="117.4%" height="415.6%" filterUnits="objectBoundingBox" id="filter-4">
            <feMorphology radius="0.949275362" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="4" dy="10" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="6.5" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.17526905316117508   0 0 0 0 0.0005998554140000112   0 0 0 0 0.185178895  0 0 0 0.829326923 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="0.949275362" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="1" dy="2" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="1" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 0.372424139   0 0 0 0 0   0 0 0 0 0.14465864352051175  0 0 0 0.510598776 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <filter x="-7.3%" y="-95.8%" width="117.4%" height="415.6%" filterUnits="objectBoundingBox" id="filter-5">
            <feMorphology radius="3" operator="erode" in="SourceAlpha" result="shadowSpreadInner1"></feMorphology>
            <feGaussianBlur stdDeviation="6" in="shadowSpreadInner1" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="-3" dy="-8" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.374644710837882   0 0 0 0 0   0 0 0 0 0.417827219  0 0 0 0.204081075 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner2"></feMorphology>
            <feGaussianBlur stdDeviation="2" in="shadowSpreadInner2" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="-2" dy="-2" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0.3620716251468412   0 0 0 0 0   0 0 0 0 0.619536911  0 0 0 1 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feGaussianBlur stdDeviation="1" in="SourceAlpha" result="shadowBlurInner3"></feGaussianBlur>
            <feOffset dx="1" dy="1" in="shadowBlurInner3" result="shadowOffsetInner3"></feOffset>
            <feComposite in="shadowOffsetInner3" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner3"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 0.736242378   0 0 0 0 0.9053521865044626  0 0 0 0.734129152 0" type="matrix" in="shadowInnerInner3" result="shadowMatrixInner3"></feColorMatrix>
            <feGaussianBlur stdDeviation="4" in="SourceAlpha" result="shadowBlurInner4"></feGaussianBlur>
            <feOffset dx="2" dy="0" in="shadowBlurInner4" result="shadowOffsetInner4"></feOffset>
            <feComposite in="shadowOffsetInner4" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner4"></feComposite>
            <feColorMatrix values="0 0 0 0 0.8108584651543093   0 0 0 0 0.196078431   0 0 0 0 0.858823529  0 0 0 1 0" type="matrix" in="shadowInnerInner4" result="shadowMatrixInner4"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner5"></feMorphology>
            <feGaussianBlur stdDeviation="1" in="shadowSpreadInner5" result="shadowBlurInner5"></feGaussianBlur>
            <feOffset dx="0" dy="-1" in="shadowBlurInner5" result="shadowOffsetInner5"></feOffset>
            <feComposite in="shadowOffsetInner5" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner5"></feComposite>
            <feColorMatrix values="0 0 0 0 0.8956664529141793   0 0 0 0 0   0 0 0 0 1  0 0 0 0.307774257 0" type="matrix" in="shadowInnerInner5" result="shadowMatrixInner5"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner6"></feMorphology>
            <feGaussianBlur stdDeviation="1" in="shadowSpreadInner6" result="shadowBlurInner6"></feGaussianBlur>
            <feOffset dx="-1" dy="-1" in="shadowBlurInner6" result="shadowOffsetInner6"></feOffset>
            <feComposite in="shadowOffsetInner6" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner6"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 0   0 0 0 0 0.4467723580858225  0 0 0 0.23475743 0" type="matrix" in="shadowInnerInner6" result="shadowMatrixInner6"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner7"></feMorphology>
            <feGaussianBlur stdDeviation="0.5" in="shadowSpreadInner7" result="shadowBlurInner7"></feGaussianBlur>
            <feOffset dx="0" dy="1" in="shadowBlurInner7" result="shadowOffsetInner7"></feOffset>
            <feComposite in="shadowOffsetInner7" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner7"></feComposite>
            <feColorMatrix values="0 0 0 0 0.19712453380861666   0 0 0 0 0.03573415299999999   0 0 0 0 0.251924819  0 0 0 0.952059659 0" type="matrix" in="shadowInnerInner7" result="shadowMatrixInner7"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
                <feMergeNode in="shadowMatrixInner3"></feMergeNode>
                <feMergeNode in="shadowMatrixInner4"></feMergeNode>
                <feMergeNode in="shadowMatrixInner5"></feMergeNode>
                <feMergeNode in="shadowMatrixInner6"></feMergeNode>
                <feMergeNode in="shadowMatrixInner7"></feMergeNode>
            </feMerge>
        </filter>
        <linearGradient x1="100%" y1="50%" x2="0%" y2="50%" id="linearGradient-6">
            <stop stop-color="color(display-p3 0.933 0.933 0.933)" stop-opacity="0.0494427448" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.380381337" offset="49.7096706%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="100%" x2="50%" y2="3.061617e-15%" id="linearGradient-7">
            <stop stop-color="color(display-p3 0.595 0.029 1.000)" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.855 0.474 1.000)" offset="100%"></stop>
        </linearGradient>
        <filter x="-13.0%" y="-247.2%" width="126.1%" height="594.4%" filterUnits="objectBoundingBox" id="filter-8">
            <feGaussianBlur stdDeviation="13.2898551" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <rect id="path-9" x="0" y="8.53911106" width="393" height="166.987061"></rect>
        <filter x="-10.6%" y="-26.0%" width="121.1%" height="149.7%" filterUnits="objectBoundingBox" id="filter-10">
            <feMorphology radius="1.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="-2" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="12" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.289963942 0" type="matrix" in="shadowBlurOuter1"></feColorMatrix>
        </filter>
        <filter x="-12.6%" y="-30.8%" width="125.2%" height="159.3%" filterUnits="objectBoundingBox" id="filter-11">
            <feGaussianBlur stdDeviation="9" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="8" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feGaussianBlur stdDeviation="15.5" in="SourceAlpha" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="0" dy="14" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
            </feMerge>
        </filter>
        <linearGradient x1="50%" y1="32.9703313%" x2="50%" y2="50%" id="linearGradient-12">
            <stop stop-color="color(display-p3 0.834 0.573 0.961)" stop-opacity="0.437199519" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.380 0.208 0.471)" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
        <filter x="-10.3%" y="-64.0%" width="120.6%" height="228.0%" filterUnits="objectBoundingBox" id="filter-13">
            <feGaussianBlur stdDeviation="13.2898551" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <radialGradient cx="50%" cy="0%" fx="50%" fy="0%" r="100%" gradientTransform="translate(0.5, 0), scale(0.1062, 1), rotate(90), scale(1, 7.3937), translate(-0.5, -0)" id="radialGradient-14">
            <stop stop-color="color(display-p3 0.795 0.380 1.000)" stop-opacity="0.532042177" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.656 0.656 0.656)" stop-opacity="0" offset="100%"></stop>
        </radialGradient>
        <filter x="-2.9%" y="-27.7%" width="105.9%" height="155.3%" filterUnits="objectBoundingBox" id="filter-15">
            <feGaussianBlur stdDeviation="3.79710145" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-16">
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.0466291521" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.109812063" offset="100%"></stop>
        </linearGradient>
        <path d="M52.4737625,42.94 L340.526238,42.94 C357.452173,42.94 363.589926,44.7023413 369.777795,48.0116499 C375.965664,51.3209585 380.82194,56.1772343 384.131249,62.3651033 C387.440557,68.5529723 389.202899,74.6907255 389.202899,91.616661 L389.202899,178.854656 L389.202899,178.854656 L3.79710145,178.854656 L3.79710145,91.616661 C3.79710145,74.6907255 5.55944276,68.5529723 8.86875133,62.3651033 C12.1780599,56.1772343 17.0343357,51.3209585 23.2222048,48.0116499 C29.4100738,44.7023413 35.547827,42.94 52.4737625,42.94 Z" id="path-17"></path>
        <filter x="-4.5%" y="-18.0%" width="109.0%" height="135.9%" filterUnits="objectBoundingBox" id="filter-18">
            <feMorphology radius="1.89855072" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="7" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="4" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.155966938   0 0 0 0 0.155966938   0 0 0 0 0.155966938  0 0 0 0.850661058 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="1.89855072" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="0" dy="-7" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="4" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.0526660839 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <filter x="-3.7%" y="-15.7%" width="107.5%" height="131.5%" filterUnits="objectBoundingBox" id="filter-19">
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="-3" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.0430506993 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="0" dy="3" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
            </feMerge>
        </filter>
    </defs>
    <g id="14P/default/dock/cutaway-purple" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="Group" transform="translate(0, 680)">
            <g id="Rectangle">
                <use fill="black" fill-opacity="1" filter="url(#filter-4)" xlink:href="#path-3"></use>
                <use fill="url(#linearGradient-1)" fill-rule="evenodd" xlink:href="#path-3"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-5)" xlink:href="#path-3"></use>
                <rect stroke="url(#linearGradient-2)" stroke-width="0.949275362" x="49.8369565" y="-0.474637681" width="293.326087" height="17.0787074" rx="7.594203"></rect>
            </g>
            <rect id="Rectangle" fill="url(#linearGradient-6)" x="0" y="2.84637035" width="393" height="1.89758024"></rect>
            <rect id="Rectangle" fill-opacity="0.4" fill="color(display-p3 0.000 0.000 0.000)" x="0" y="4.74395059" width="393" height="3.79516047"></rect>
            <rect id="Rectangle" fill="url(#linearGradient-7)" filter="url(#filter-8)" x="43.6666667" y="0" width="305.666667" height="16.129432" rx="7.594203"></rect>
            <g id="Rectangle">
                <use fill="black" fill-opacity="1" filter="url(#filter-10)" xlink:href="#path-9"></use>
                <use fill="color(display-p3 0.240 0.240 0.240)" fill-rule="evenodd" xlink:href="#path-9"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-11)" xlink:href="#path-9"></use>
            </g>
            <path d="M350.177765,24.2560257 C361.097285,24.2560257 367.231318,32.9584132 373.139238,36.1163885 C378.564355,39.01629 382.827695,43.2774505 385.72908,48.6997947 C388.771648,54.3859951 390.05598,60.2817614 390.146942,70.4563222 L390.152174,71.6495303 L390.152174,82.8254316 C390.152174,83.8688911 390.140057,84.8672866 390.115805,85.8241322 L390.095339,86.5340307 L388.197782,86.4726414 C388.22756,85.5531643 388.245431,84.5926279 388.251389,83.5875991 L388.253623,82.8254316 L388.253623,71.6495303 L388.248649,70.4886111 C388.162169,60.5942811 386.941239,54.9888929 384.054913,49.5946914 C381.330473,44.5030355 377.338143,40.5127472 372.243884,37.7896998 C366.743136,34.8493714 361.022888,33.6382236 350.763369,33.5943747 L42.8222349,33.5931355 C32.1930485,33.5931355 26.3606522,34.7938935 20.7561164,37.7896998 C15.6618565,40.5127472 11.6695274,44.5030355 8.94508739,49.5946914 C6.00325515,55.0926276 4.79148797,60.8099511 4.74761657,71.0642252 L4.74637681,82.8254316 C4.74637681,83.852179 4.75827597,84.834241 4.78203424,85.7739688 L4.80207589,86.4708637 L2.90451449,86.5321151 C2.87428732,85.596638 2.85614304,84.619796 2.84782609,83.5991589 L2.84782609,82.8254316 L2.84782609,71.6495303 C2.84782609,60.7355919 4.11132991,54.6046951 7.27092031,48.6997947 C10.1723049,43.2774505 14.4356446,39.01629 19.8607621,36.1163885 C25.6592765,33.0168943 31.6756059,24.3034481 42.2204893,24.2573289 L350.177765,24.2560257 Z" id="Path" fill="url(#linearGradient-12)" fill-rule="nonzero" opacity="0.402483259" filter="url(#filter-13)"></path>
            <path d="M350.177765,31.6955553 C360.895072,31.6955553 369.153718,36.6375212 380.577139,48.9498666 L390.712667,72.8592707 C379.442767,60.9145261 371.229526,55.9943782 360.264002,55.8162468 L33.379809,55.811213 C22.3057785,55.811213 14.102197,60.5101619 2.96506538,72.19064 L11.7771368,49.6546797 C23.3225559,37.0633422 31.594698,31.8882034 42.2184082,31.7008496 L350.177765,31.6955553 Z" id="Path" fill="url(#radialGradient-14)" fill-rule="nonzero" filter="url(#filter-15)"></path>
            <g id="Dock">
                <use fill="black" fill-opacity="1" filter="url(#filter-18)" xlink:href="#path-17"></use>
                <use fill="color(display-p3 0.141 0.141 0.141)" fill-rule="evenodd" xlink:href="#path-17"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-19)" xlink:href="#path-17"></use>
                <path stroke="url(#linearGradient-16)" stroke-width="1.89855072" d="M370.225472,47.1745663 C376.57877,50.5723472 381.570551,55.5641283 384.968332,61.9174261 C388.812856,69.1060606 390.152174,76.041618 390.152174,91.616661 L390.152174,179.803931 L2.84782609,179.803931 L2.84782609,91.616661 C2.84782609,76.041618 4.18714401,69.1060606 8.03166779,61.9174261 C11.4294486,55.5641283 16.4212298,50.5723472 22.7745276,47.1745663 C29.963162,43.3300426 36.8987195,41.9907246 52.4737625,41.9907246 L340.526238,41.9907246 C356.101281,41.9907246 363.036838,43.3300426 370.225472,47.1745663 Z"></path>
            </g>
        </g>
    </g>
</svg>`,he=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/default/dock/cutaway-red</title>
    <defs>
        <linearGradient x1="50%" y1="100%" x2="50%" y2="3.061617e-15%" id="linearGradient-1">
            <stop stop-color="color(display-p3 1.000 0.029 0.110)" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 0.505 0.474)" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="38.6613176%" id="linearGradient-2">
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.188456075" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.108391608" offset="68.8423775%"></stop>
            <stop stop-color="color(display-p3 0.000 0.000 0.000)" stop-opacity="0.34995083" offset="100%"></stop>
        </linearGradient>
        <rect id="path-3" x="50.3115942" y="0" width="292.376812" height="16.129432" rx="7.594203"></rect>
        <filter x="-7.3%" y="-95.8%" width="117.4%" height="415.6%" filterUnits="objectBoundingBox" id="filter-4">
            <feMorphology radius="0.949275362" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="4" dy="10" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="6.5" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.185178895   0 0 0 0 0.05221636010384168   0 0 0 0 0.0005998554140000112  0 0 0 0.829326923 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="0.949275362" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="1" dy="2" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="1" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 0.372424139   0 0 0 0 0.35190687514615515   0 0 0 0 0  0 0 0 0.510598776 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <filter x="-7.3%" y="-95.8%" width="117.4%" height="415.6%" filterUnits="objectBoundingBox" id="filter-5">
            <feMorphology radius="3" operator="erode" in="SourceAlpha" result="shadowSpreadInner1"></feMorphology>
            <feGaussianBlur stdDeviation="6" in="shadowSpreadInner1" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="-3" dy="-8" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.417827219   0 0 0 0 0.09609323150454854   0 0 0 0 0  0 0 0 0.204081075 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner2"></feMorphology>
            <feGaussianBlur stdDeviation="2" in="shadowSpreadInner2" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="-2" dy="-2" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0.619536911   0 0 0 0 0   0 0 0 0 0.050952982186492246  0 0 0 1 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feGaussianBlur stdDeviation="1" in="SourceAlpha" result="shadowBlurInner3"></feGaussianBlur>
            <feOffset dx="1" dy="1" in="shadowBlurInner3" result="shadowOffsetInner3"></feOffset>
            <feComposite in="shadowOffsetInner3" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner3"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 0.9188093988288707   0 0 0 0 0.736242378  0 0 0 0.734129152 0" type="matrix" in="shadowInnerInner3" result="shadowMatrixInner3"></feColorMatrix>
            <feGaussianBlur stdDeviation="4" in="SourceAlpha" result="shadowBlurInner4"></feGaussianBlur>
            <feOffset dx="2" dy="0" in="shadowBlurInner4" result="shadowOffsetInner4"></feOffset>
            <feComposite in="shadowOffsetInner4" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner4"></feComposite>
            <feColorMatrix values="0 0 0 0 0.858823529   0 0 0 0 0.3690283998209757   0 0 0 0 0.196078431  0 0 0 1 0" type="matrix" in="shadowInnerInner4" result="shadowMatrixInner4"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner5"></feMorphology>
            <feGaussianBlur stdDeviation="1" in="shadowSpreadInner5" result="shadowBlurInner5"></feGaussianBlur>
            <feOffset dx="0" dy="-1" in="shadowBlurInner5" result="shadowOffsetInner5"></feOffset>
            <feComposite in="shadowOffsetInner5" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner5"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 0.22899978624751238   0 0 0 0 0  0 0 0 0.307774257 0" type="matrix" in="shadowInnerInner5" result="shadowMatrixInner5"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner6"></feMorphology>
            <feGaussianBlur stdDeviation="1" in="shadowSpreadInner6" result="shadowBlurInner6"></feGaussianBlur>
            <feOffset dx="-1" dy="-1" in="shadowBlurInner6" result="shadowOffsetInner6"></feOffset>
            <feComposite in="shadowOffsetInner6" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner6"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 0.8865609752475105   0 0 0 0 0  0 0 0 0.23475743 0" type="matrix" in="shadowInnerInner6" result="shadowMatrixInner6"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner7"></feMorphology>
            <feGaussianBlur stdDeviation="0.5" in="shadowSpreadInner7" result="shadowBlurInner7"></feGaussianBlur>
            <feOffset dx="0" dy="1" in="shadowBlurInner7" result="shadowOffsetInner7"></feOffset>
            <feComposite in="shadowOffsetInner7" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner7"></feComposite>
            <feColorMatrix values="0 0 0 0 0.251924819   0 0 0 0 0.052997423141950106   0 0 0 0 0.03573415299999999  0 0 0 0.952059659 0" type="matrix" in="shadowInnerInner7" result="shadowMatrixInner7"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
                <feMergeNode in="shadowMatrixInner3"></feMergeNode>
                <feMergeNode in="shadowMatrixInner4"></feMergeNode>
                <feMergeNode in="shadowMatrixInner5"></feMergeNode>
                <feMergeNode in="shadowMatrixInner6"></feMergeNode>
                <feMergeNode in="shadowMatrixInner7"></feMergeNode>
            </feMerge>
        </filter>
        <linearGradient x1="100%" y1="50%" x2="0%" y2="50%" id="linearGradient-6">
            <stop stop-color="color(display-p3 0.933 0.933 0.933)" stop-opacity="0.0494427448" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.380381337" offset="49.7096706%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="100%" x2="50%" y2="3.061617e-15%" id="linearGradient-7">
            <stop stop-color="color(display-p3 1.000 0.029 0.110)" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 0.505 0.474)" offset="100%"></stop>
        </linearGradient>
        <filter x="-13.0%" y="-247.2%" width="126.1%" height="594.4%" filterUnits="objectBoundingBox" id="filter-8">
            <feGaussianBlur stdDeviation="13.2898551" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <rect id="path-9" x="0" y="8.53911106" width="393" height="166.987061"></rect>
        <filter x="-10.6%" y="-26.0%" width="121.1%" height="149.7%" filterUnits="objectBoundingBox" id="filter-10">
            <feMorphology radius="1.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="-2" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="12" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.289963942 0" type="matrix" in="shadowBlurOuter1"></feColorMatrix>
        </filter>
        <filter x="-12.6%" y="-30.8%" width="125.2%" height="159.3%" filterUnits="objectBoundingBox" id="filter-11">
            <feGaussianBlur stdDeviation="9" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="8" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feGaussianBlur stdDeviation="15.5" in="SourceAlpha" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="0" dy="14" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
            </feMerge>
        </filter>
        <linearGradient x1="50%" y1="32.9703313%" x2="50%" y2="50%" id="linearGradient-12">
            <stop stop-color="color(display-p3 0.961 0.575 0.573)" stop-opacity="0.437199519" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.471 0.208 0.211)" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
        <filter x="-10.3%" y="-64.0%" width="120.6%" height="228.0%" filterUnits="objectBoundingBox" id="filter-13">
            <feGaussianBlur stdDeviation="13.2898551" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <radialGradient cx="50%" cy="0%" fx="50%" fy="0%" r="100%" gradientTransform="translate(0.5, 0), scale(0.1062, 1), rotate(90), scale(1, 7.3937), translate(-0.5, -0)" id="radialGradient-14">
            <stop stop-color="color(display-p3 1.000 0.382 0.380)" stop-opacity="0.532042177" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.656 0.656 0.656)" stop-opacity="0" offset="100%"></stop>
        </radialGradient>
        <filter x="-2.9%" y="-27.7%" width="105.9%" height="155.3%" filterUnits="objectBoundingBox" id="filter-15">
            <feGaussianBlur stdDeviation="3.79710145" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-16">
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.0466291521" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.109812063" offset="100%"></stop>
        </linearGradient>
        <path d="M52.4737625,42.94 L340.526238,42.94 C357.452173,42.94 363.589926,44.7023413 369.777795,48.0116499 C375.965664,51.3209585 380.82194,56.1772343 384.131249,62.3651033 C387.440557,68.5529723 389.202899,74.6907255 389.202899,91.616661 L389.202899,178.854656 L389.202899,178.854656 L3.79710145,178.854656 L3.79710145,91.616661 C3.79710145,74.6907255 5.55944276,68.5529723 8.86875133,62.3651033 C12.1780599,56.1772343 17.0343357,51.3209585 23.2222048,48.0116499 C29.4100738,44.7023413 35.547827,42.94 52.4737625,42.94 Z" id="path-17"></path>
        <filter x="-4.5%" y="-18.0%" width="109.0%" height="135.9%" filterUnits="objectBoundingBox" id="filter-18">
            <feMorphology radius="1.89855072" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="7" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="4" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.155966938   0 0 0 0 0.155966938   0 0 0 0 0.155966938  0 0 0 0.850661058 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="1.89855072" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="0" dy="-7" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="4" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.0526660839 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <filter x="-3.7%" y="-15.7%" width="107.5%" height="131.5%" filterUnits="objectBoundingBox" id="filter-19">
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="-3" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.0430506993 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="0" dy="3" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
            </feMerge>
        </filter>
    </defs>
    <g id="14P/default/dock/cutaway-red" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="Group" transform="translate(0, 680)">
            <g id="Rectangle">
                <use fill="black" fill-opacity="1" filter="url(#filter-4)" xlink:href="#path-3"></use>
                <use fill="url(#linearGradient-1)" fill-rule="evenodd" xlink:href="#path-3"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-5)" xlink:href="#path-3"></use>
                <rect stroke="url(#linearGradient-2)" stroke-width="0.949275362" x="49.8369565" y="-0.474637681" width="293.326087" height="17.0787074" rx="7.594203"></rect>
            </g>
            <rect id="Rectangle" fill="url(#linearGradient-6)" x="0" y="2.84637035" width="393" height="1.89758024"></rect>
            <rect id="Rectangle" fill-opacity="0.4" fill="color(display-p3 0.000 0.000 0.000)" x="0" y="4.74395059" width="393" height="3.79516047"></rect>
            <rect id="Rectangle" fill="url(#linearGradient-7)" filter="url(#filter-8)" x="43.6666667" y="0" width="305.666667" height="16.129432" rx="7.594203"></rect>
            <g id="Rectangle">
                <use fill="black" fill-opacity="1" filter="url(#filter-10)" xlink:href="#path-9"></use>
                <use fill="color(display-p3 0.240 0.240 0.240)" fill-rule="evenodd" xlink:href="#path-9"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-11)" xlink:href="#path-9"></use>
            </g>
            <path d="M350.177765,24.2560257 C361.097285,24.2560257 367.231318,32.9584132 373.139238,36.1163885 C378.564355,39.01629 382.827695,43.2774505 385.72908,48.6997947 C388.771648,54.3859951 390.05598,60.2817614 390.146942,70.4563222 L390.152174,71.6495303 L390.152174,82.8254316 C390.152174,83.8688911 390.140057,84.8672866 390.115805,85.8241322 L390.095339,86.5340307 L388.197782,86.4726414 C388.22756,85.5531643 388.245431,84.5926279 388.251389,83.5875991 L388.253623,82.8254316 L388.253623,71.6495303 L388.248649,70.4886111 C388.162169,60.5942811 386.941239,54.9888929 384.054913,49.5946914 C381.330473,44.5030355 377.338143,40.5127472 372.243884,37.7896998 C366.743136,34.8493714 361.022888,33.6382236 350.763369,33.5943747 L42.8222349,33.5931355 C32.1930485,33.5931355 26.3606522,34.7938935 20.7561164,37.7896998 C15.6618565,40.5127472 11.6695274,44.5030355 8.94508739,49.5946914 C6.00325515,55.0926276 4.79148797,60.8099511 4.74761657,71.0642252 L4.74637681,82.8254316 C4.74637681,83.852179 4.75827597,84.834241 4.78203424,85.7739688 L4.80207589,86.4708637 L2.90451449,86.5321151 C2.87428732,85.596638 2.85614304,84.619796 2.84782609,83.5991589 L2.84782609,82.8254316 L2.84782609,71.6495303 C2.84782609,60.7355919 4.11132991,54.6046951 7.27092031,48.6997947 C10.1723049,43.2774505 14.4356446,39.01629 19.8607621,36.1163885 C25.6592765,33.0168943 31.6756059,24.3034481 42.2204893,24.2573289 L350.177765,24.2560257 Z" id="Path" fill="url(#linearGradient-12)" fill-rule="nonzero" opacity="0.402483259" filter="url(#filter-13)"></path>
            <path d="M350.177765,31.6955553 C360.895072,31.6955553 369.153718,36.6375212 380.577139,48.9498666 L390.712667,72.8592707 C379.442767,60.9145261 371.229526,55.9943782 360.264002,55.8162468 L33.379809,55.811213 C22.3057785,55.811213 14.102197,60.5101619 2.96506538,72.19064 L11.7771368,49.6546797 C23.3225559,37.0633422 31.594698,31.8882034 42.2184082,31.7008496 L350.177765,31.6955553 Z" id="Path" fill="url(#radialGradient-14)" fill-rule="nonzero" filter="url(#filter-15)"></path>
            <g id="Dock">
                <use fill="black" fill-opacity="1" filter="url(#filter-18)" xlink:href="#path-17"></use>
                <use fill="color(display-p3 0.141 0.141 0.141)" fill-rule="evenodd" xlink:href="#path-17"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-19)" xlink:href="#path-17"></use>
                <path stroke="url(#linearGradient-16)" stroke-width="1.89855072" d="M370.225472,47.1745663 C376.57877,50.5723472 381.570551,55.5641283 384.968332,61.9174261 C388.812856,69.1060606 390.152174,76.041618 390.152174,91.616661 L390.152174,179.803931 L2.84782609,179.803931 L2.84782609,91.616661 C2.84782609,76.041618 4.18714401,69.1060606 8.03166779,61.9174261 C11.4294486,55.5641283 16.4212298,50.5723472 22.7745276,47.1745663 C29.963162,43.3300426 36.8987195,41.9907246 52.4737625,41.9907246 L340.526238,41.9907246 C356.101281,41.9907246 363.036838,43.3300426 370.225472,47.1745663 Z"></path>
            </g>
        </g>
    </g>
</svg>`,ge=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/default/dock/cutaway-trans</title>
    <defs>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-1">
            <stop stop-color="color(display-p3 0.180 0.180 0.180)" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.160 0.160 0.160)" offset="100%"></stop>
        </linearGradient>
        <path d="M59.4274625,69.8283868 L337.603307,69.8283868 C349.04712,69.8283868 356.673642,71.7038568 363.258724,75.2255974 C369.843807,78.747338 375.011818,83.9153492 378.533559,90.5004316 C382.055299,97.0855139 383.930769,104.712036 383.930769,116.155849 L383.930769,122.118208 C383.930769,133.562021 382.055299,141.188543 378.533559,147.773625 C375.011818,154.358708 369.843807,159.526719 363.258724,163.048459 C356.673642,166.5702 349.04712,168.44567 337.603307,168.44567 L59.4274625,168.44567 C47.9836494,168.44567 40.3571271,166.5702 33.7720447,163.048459 C27.1869624,159.526719 22.0189512,154.358708 18.4972106,147.773625 C14.97547,141.188543 13.1,133.562021 13.1,122.118208 L13.1,116.155849 C13.1,104.712036 14.97547,97.0855139 18.4972106,90.5004316 C22.0189512,83.9153492 27.1869624,78.747338 33.7720447,75.2255974 C40.3571271,71.7038568 47.9836494,69.8283868 59.4274625,69.8283868 Z" id="path-2"></path>
        <filter x="-6.9%" y="-16.8%" width="113.8%" height="151.8%" filterUnits="objectBoundingBox" id="filter-3">
            <feMorphology radius="3.02307692" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="3" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="1" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.166083916 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="3.02307692" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="0" dy="9" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="6" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <rect id="path-4" x="0" y="5.68777587" width="393" height="166.841426"></rect>
        <filter x="-10.6%" y="-26.1%" width="121.1%" height="149.7%" filterUnits="objectBoundingBox" id="filter-5">
            <feMorphology radius="1.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="-2" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="12" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.289963942 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feOffset dx="0" dy="-4" in="SourceAlpha" result="shadowOffsetOuter2"></feOffset>
            <feComposite in="shadowOffsetOuter2" in2="SourceAlpha" operator="out" result="shadowOffsetOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowOffsetOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <filter x="-12.6%" y="-30.9%" width="125.2%" height="159.3%" filterUnits="objectBoundingBox" id="filter-6">
            <feGaussianBlur stdDeviation="9" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="8" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feGaussianBlur stdDeviation="15.5" in="SourceAlpha" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="0" dy="14" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
            </feMerge>
        </filter>
        <linearGradient x1="100%" y1="50%" x2="0%" y2="50%" id="linearGradient-7">
            <stop stop-color="color(display-p3 0.933 0.933 0.933)" stop-opacity="0.0494427448" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.380381337" offset="49.7096706%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-8">
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.0466291521" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.109812063" offset="100%"></stop>
        </linearGradient>
        <path d="M61.4845184,42.9393571 L331.515482,42.9393571 C351.574653,42.9393571 358.848594,45.0279334 366.181927,48.949843 C373.51526,52.8717526 379.270503,58.6269955 383.192413,65.9603288 C387.114322,73.2936622 389.202899,80.5676025 389.202899,100.626774 L389.202899,176 L389.202899,176 L3.79710145,176 L3.79710145,100.626774 C3.79710145,80.5676025 5.8856777,73.2936622 9.80758728,65.9603288 C13.7294969,58.6269955 19.4847398,52.8717526 26.8180731,48.949843 C34.1514065,45.0279334 41.4253468,42.9393571 61.4845184,42.9393571 Z" id="path-9"></path>
        <filter x="-4.5%" y="-18.3%" width="109.0%" height="136.7%" filterUnits="objectBoundingBox" id="filter-10">
            <feMorphology radius="1.89855072" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="7" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="4" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.155966938   0 0 0 0 0.155966938   0 0 0 0 0.155966938  0 0 0 0.850661058 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="1.89855072" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="0" dy="-7" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="4" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.0526660839 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <filter x="-3.7%" y="-16.1%" width="107.5%" height="132.2%" filterUnits="objectBoundingBox" id="filter-11">
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="-3" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.0430506993 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="0" dy="3" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
            </feMerge>
        </filter>
    </defs>
    <g id="14P/default/dock/cutaway-trans" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="Group" transform="translate(0, 680)">
            <g id="Rectangle">
                <use fill="black" fill-opacity="1" filter="url(#filter-3)" xlink:href="#path-2"></use>
                <path stroke="url(#linearGradient-1)" stroke-width="3.02307692" d="M363.971564,73.8927029 C370.82006,77.5553185 376.203838,82.9390959 379.866453,89.7875918 C383.690381,96.9377156 385.442308,104.95505 385.442308,116.155849 L385.442308,122.118208 C385.442308,133.319007 383.690381,141.336341 379.866453,148.486465 C376.203838,155.334961 370.82006,160.718738 363.971564,164.381354 C356.82144,168.205282 348.804106,169.957208 337.603307,169.957208 L59.4274625,169.957208 C48.2266628,169.957208 40.2093288,168.205282 33.0592049,164.381354 C26.210709,160.718738 20.8269317,155.334961 17.164316,148.486465 C13.3403879,141.336341 11.5884615,133.319007 11.5884615,122.118208 L11.5884615,116.155849 C11.5884615,104.95505 13.3403879,96.9377156 17.164316,89.7875918 C20.8269317,82.9390959 26.210709,77.5553185 33.0592049,73.8927029 C40.2093288,70.0687748 48.2266628,68.3168484 59.4274625,68.3168484 L337.603307,68.3168484 C348.804106,68.3168484 356.82144,70.0687748 363.971564,73.8927029 Z" fill="color(display-p3 0.141 0.141 0.141)" fill-rule="evenodd"></path>
            </g>
            <g id="Rectangle">
                <use fill="black" fill-opacity="1" filter="url(#filter-5)" xlink:href="#path-4"></use>
                <use fill-opacity="0.65" fill="color(display-p3 0.240 0.240 0.240)" fill-rule="evenodd" xlink:href="#path-4"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-6)" xlink:href="#path-4"></use>
            </g>
            <rect id="Rectangle" fill="url(#linearGradient-7)" x="0" y="0" width="393" height="1.89592529"></rect>
            <g id="Dock">
                <use fill="black" fill-opacity="1" filter="url(#filter-10)" xlink:href="#path-9"></use>
                <use fill="color(display-p3 0.141 0.141 0.141)" fill-rule="evenodd" xlink:href="#path-9"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-11)" xlink:href="#path-9"></use>
                <path stroke="url(#linearGradient-8)" stroke-width="1.89855072" d="M366.629604,48.1127594 C374.128366,52.1231413 380.019114,58.0138895 384.029496,65.5126516 C388.570221,74.0030689 390.152174,82.195093 390.152174,100.626774 L390.152174,176.949275 L2.84782609,176.949275 L2.84782609,100.626774 C2.84782609,82.195093 4.42977892,74.0030689 8.97050374,65.5126516 C12.9808856,58.0138895 18.8716338,52.1231413 26.3703959,48.1127594 C34.8608132,43.5720346 43.0528373,41.9900818 61.4845184,41.9900818 L331.515482,41.9900818 C349.947163,41.9900818 358.139187,43.5720346 366.629604,48.1127594 Z"></path>
            </g>
        </g>
    </g>
</svg>`,_e=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/default/dock/cutaway-white</title>
    <defs>
        <linearGradient x1="50%" y1="100%" x2="50%" y2="3.061617e-15%" id="linearGradient-1">
            <stop stop-color="color(display-p3 0.684 0.684 0.684)" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.829 0.829 0.829)" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="38.6613176%" id="linearGradient-2">
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.188456075" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.108391608" offset="68.8423775%"></stop>
            <stop stop-color="color(display-p3 0.000 0.000 0.000)" stop-opacity="0.34995083" offset="100%"></stop>
        </linearGradient>
        <rect id="path-3" x="50.3115942" y="0" width="292.376812" height="16.129432" rx="7.594203"></rect>
        <filter x="-7.3%" y="-95.8%" width="117.4%" height="415.6%" filterUnits="objectBoundingBox" id="filter-4">
            <feMorphology radius="0.949275362" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="4" dy="10" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="6.5" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.41037809388455   0 0 0 0 0.41037809388455   0 0 0 0 0.41037809388455  0 0 0 0.829326923 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="0.949275362" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="1" dy="2" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="1" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 0.4710378451749999   0 0 0 0 0.4710378451749999   0 0 0 0 0.4710378451749999  0 0 0 0.510598776 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <filter x="-7.3%" y="-95.8%" width="117.4%" height="415.6%" filterUnits="objectBoundingBox" id="filter-5">
            <feMorphology radius="3" operator="erode" in="SourceAlpha" result="shadowSpreadInner1"></feMorphology>
            <feGaussianBlur stdDeviation="6" in="shadowSpreadInner1" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="-3" dy="-8" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.485793846175   0 0 0 0 0.485793846175   0 0 0 0 0.485793846175  0 0 0 0.204081075 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner2"></feMorphology>
            <feGaussianBlur stdDeviation="2" in="shadowSpreadInner2" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="-2" dy="-2" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0.551349496075   0 0 0 0 0.551349496075   0 0 0 0 0.551349496075  0 0 0 1 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feGaussianBlur stdDeviation="1" in="SourceAlpha" result="shadowBlurInner3"></feGaussianBlur>
            <feOffset dx="1" dy="1" in="shadowBlurInner3" result="shadowOffsetInner3"></feOffset>
            <feComposite in="shadowOffsetInner3" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner3"></feComposite>
            <feColorMatrix values="0 0 0 0 0.91427877285   0 0 0 0 0.91427877285   0 0 0 0 0.91427877285  0 0 0 0.734129152 0" type="matrix" in="shadowInnerInner3" result="shadowMatrixInner3"></feColorMatrix>
            <feGaussianBlur stdDeviation="4" in="SourceAlpha" result="shadowBlurInner4"></feGaussianBlur>
            <feOffset dx="2" dy="0" in="shadowBlurInner4" result="shadowOffsetInner4"></feOffset>
            <feComposite in="shadowOffsetInner4" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner4"></feComposite>
            <feColorMatrix values="0 0 0 0 0.692843137   0 0 0 0 0.692843137   0 0 0 0 0.692843137  0 0 0 1 0" type="matrix" in="shadowInnerInner4" result="shadowMatrixInner4"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner5"></feMorphology>
            <feGaussianBlur stdDeviation="1" in="shadowSpreadInner5" result="shadowBlurInner5"></feGaussianBlur>
            <feOffset dx="0" dy="-1" in="shadowBlurInner5" result="shadowOffsetInner5"></feOffset>
            <feComposite in="shadowOffsetInner5" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner5"></feComposite>
            <feColorMatrix values="0 0 0 0 0.675   0 0 0 0 0.675   0 0 0 0 0.675  0 0 0 0.307774257 0" type="matrix" in="shadowInnerInner5" result="shadowMatrixInner5"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner6"></feMorphology>
            <feGaussianBlur stdDeviation="1" in="shadowSpreadInner6" result="shadowBlurInner6"></feGaussianBlur>
            <feOffset dx="-1" dy="-1" in="shadowBlurInner6" result="shadowOffsetInner6"></feOffset>
            <feComposite in="shadowOffsetInner6" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner6"></feComposite>
            <feColorMatrix values="0 0 0 0 0.675   0 0 0 0 0.675   0 0 0 0 0.675  0 0 0 0.23475743 0" type="matrix" in="shadowInnerInner6" result="shadowMatrixInner6"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner7"></feMorphology>
            <feGaussianBlur stdDeviation="0.5" in="shadowSpreadInner7" result="shadowBlurInner7"></feGaussianBlur>
            <feOffset dx="0" dy="1" in="shadowBlurInner7" result="shadowOffsetInner7"></feOffset>
            <feComposite in="shadowOffsetInner7" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner7"></feComposite>
            <feColorMatrix values="0 0 0 0 0.4434891659   0 0 0 0 0.4434891659   0 0 0 0 0.4434891659  0 0 0 0.952059659 0" type="matrix" in="shadowInnerInner7" result="shadowMatrixInner7"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
                <feMergeNode in="shadowMatrixInner3"></feMergeNode>
                <feMergeNode in="shadowMatrixInner4"></feMergeNode>
                <feMergeNode in="shadowMatrixInner5"></feMergeNode>
                <feMergeNode in="shadowMatrixInner6"></feMergeNode>
                <feMergeNode in="shadowMatrixInner7"></feMergeNode>
            </feMerge>
        </filter>
        <linearGradient x1="100%" y1="50%" x2="0%" y2="50%" id="linearGradient-6">
            <stop stop-color="color(display-p3 0.933 0.933 0.933)" stop-opacity="0.0494427448" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.380381337" offset="49.7096706%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="100%" x2="50%" y2="3.061617e-15%" id="linearGradient-7">
            <stop stop-color="color(display-p3 0.684 0.684 0.684)" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.829 0.829 0.829)" offset="100%"></stop>
        </linearGradient>
        <filter x="-13.0%" y="-247.2%" width="126.1%" height="594.4%" filterUnits="objectBoundingBox" id="filter-8">
            <feGaussianBlur stdDeviation="13.2898551" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <rect id="path-9" x="0" y="8.53911106" width="393" height="166.987061"></rect>
        <filter x="-10.6%" y="-26.0%" width="121.1%" height="149.7%" filterUnits="objectBoundingBox" id="filter-10">
            <feMorphology radius="1.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="-2" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="12" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.289963942 0" type="matrix" in="shadowBlurOuter1"></feColorMatrix>
        </filter>
        <filter x="-12.6%" y="-30.8%" width="125.2%" height="159.3%" filterUnits="objectBoundingBox" id="filter-11">
            <feGaussianBlur stdDeviation="9" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="8" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feGaussianBlur stdDeviation="15.5" in="SourceAlpha" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="0" dy="14" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
            </feMerge>
        </filter>
        <linearGradient x1="50%" y1="32.9703313%" x2="50%" y2="50%" id="linearGradient-12">
            <stop stop-color="color(display-p3 0.849 0.849 0.849)" stop-opacity="0.437199519" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.571 0.571 0.571)" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
        <filter x="-10.3%" y="-64.0%" width="120.6%" height="228.0%" filterUnits="objectBoundingBox" id="filter-13">
            <feGaussianBlur stdDeviation="13.2898551" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <radialGradient cx="50%" cy="0%" fx="50%" fy="0%" r="100%" gradientTransform="translate(0.5, 0), scale(0.1062, 1), rotate(90), scale(1, 7.3937), translate(-0.5, -0)" id="radialGradient-14">
            <stop stop-color="color(display-p3 0.798 0.798 0.798)" stop-opacity="0.532042177" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.656 0.656 0.656)" stop-opacity="0" offset="100%"></stop>
        </radialGradient>
        <filter x="-2.9%" y="-27.7%" width="105.9%" height="155.3%" filterUnits="objectBoundingBox" id="filter-15">
            <feGaussianBlur stdDeviation="3.79710145" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-16">
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.0466291521" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.109812063" offset="100%"></stop>
        </linearGradient>
        <path d="M52.4737625,42.94 L340.526238,42.94 C357.452173,42.94 363.589926,44.7023413 369.777795,48.0116499 C375.965664,51.3209585 380.82194,56.1772343 384.131249,62.3651033 C387.440557,68.5529723 389.202899,74.6907255 389.202899,91.616661 L389.202899,178.854656 L389.202899,178.854656 L3.79710145,178.854656 L3.79710145,91.616661 C3.79710145,74.6907255 5.55944276,68.5529723 8.86875133,62.3651033 C12.1780599,56.1772343 17.0343357,51.3209585 23.2222048,48.0116499 C29.4100738,44.7023413 35.547827,42.94 52.4737625,42.94 Z" id="path-17"></path>
        <filter x="-4.5%" y="-18.0%" width="109.0%" height="135.9%" filterUnits="objectBoundingBox" id="filter-18">
            <feMorphology radius="1.89855072" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="7" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="4" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.155966938   0 0 0 0 0.155966938   0 0 0 0 0.155966938  0 0 0 0.850661058 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="1.89855072" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="0" dy="-7" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="4" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.0526660839 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <filter x="-3.7%" y="-15.7%" width="107.5%" height="131.5%" filterUnits="objectBoundingBox" id="filter-19">
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="-3" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.0430506993 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="0" dy="3" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
            </feMerge>
        </filter>
    </defs>
    <g id="14P/default/dock/cutaway-white" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="Group" transform="translate(0, 680)">
            <g id="Rectangle">
                <use fill="black" fill-opacity="1" filter="url(#filter-4)" xlink:href="#path-3"></use>
                <use fill="url(#linearGradient-1)" fill-rule="evenodd" xlink:href="#path-3"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-5)" xlink:href="#path-3"></use>
                <rect stroke="url(#linearGradient-2)" stroke-width="0.949275362" x="49.8369565" y="-0.474637681" width="293.326087" height="17.0787074" rx="7.594203"></rect>
            </g>
            <rect id="Rectangle" fill="url(#linearGradient-6)" x="0" y="2.84637035" width="393" height="1.89758024"></rect>
            <rect id="Rectangle" fill-opacity="0.4" fill="color(display-p3 0.000 0.000 0.000)" x="0" y="4.74395059" width="393" height="3.79516047"></rect>
            <rect id="Rectangle" fill="url(#linearGradient-7)" filter="url(#filter-8)" x="43.6666667" y="0" width="305.666667" height="16.129432" rx="7.594203"></rect>
            <g id="Rectangle">
                <use fill="black" fill-opacity="1" filter="url(#filter-10)" xlink:href="#path-9"></use>
                <use fill="color(display-p3 0.240 0.240 0.240)" fill-rule="evenodd" xlink:href="#path-9"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-11)" xlink:href="#path-9"></use>
            </g>
            <path d="M350.177765,24.2560257 C361.097285,24.2560257 367.231318,32.9584132 373.139238,36.1163885 C378.564355,39.01629 382.827695,43.2774505 385.72908,48.6997947 C388.771648,54.3859951 390.05598,60.2817614 390.146942,70.4563222 L390.152174,71.6495303 L390.152174,82.8254316 C390.152174,83.8688911 390.140057,84.8672866 390.115805,85.8241322 L390.095339,86.5340307 L388.197782,86.4726414 C388.22756,85.5531643 388.245431,84.5926279 388.251389,83.5875991 L388.253623,82.8254316 L388.253623,71.6495303 L388.248649,70.4886111 C388.162169,60.5942811 386.941239,54.9888929 384.054913,49.5946914 C381.330473,44.5030355 377.338143,40.5127472 372.243884,37.7896998 C366.743136,34.8493714 361.022888,33.6382236 350.763369,33.5943747 L42.8222349,33.5931355 C32.1930485,33.5931355 26.3606522,34.7938935 20.7561164,37.7896998 C15.6618565,40.5127472 11.6695274,44.5030355 8.94508739,49.5946914 C6.00325515,55.0926276 4.79148797,60.8099511 4.74761657,71.0642252 L4.74637681,82.8254316 C4.74637681,83.852179 4.75827597,84.834241 4.78203424,85.7739688 L4.80207589,86.4708637 L2.90451449,86.5321151 C2.87428732,85.596638 2.85614304,84.619796 2.84782609,83.5991589 L2.84782609,82.8254316 L2.84782609,71.6495303 C2.84782609,60.7355919 4.11132991,54.6046951 7.27092031,48.6997947 C10.1723049,43.2774505 14.4356446,39.01629 19.8607621,36.1163885 C25.6592765,33.0168943 31.6756059,24.3034481 42.2204893,24.2573289 L350.177765,24.2560257 Z" id="Path" fill="url(#linearGradient-12)" fill-rule="nonzero" opacity="0.402483259" filter="url(#filter-13)"></path>
            <path d="M350.177765,31.6955553 C360.895072,31.6955553 369.153718,36.6375212 380.577139,48.9498666 L390.712667,72.8592707 C379.442767,60.9145261 371.229526,55.9943782 360.264002,55.8162468 L33.379809,55.811213 C22.3057785,55.811213 14.102197,60.5101619 2.96506538,72.19064 L11.7771368,49.6546797 C23.3225559,37.0633422 31.594698,31.8882034 42.2184082,31.7008496 L350.177765,31.6955553 Z" id="Path" fill="url(#radialGradient-14)" fill-rule="nonzero" filter="url(#filter-15)"></path>
            <g id="Dock">
                <use fill="black" fill-opacity="1" filter="url(#filter-18)" xlink:href="#path-17"></use>
                <use fill="color(display-p3 0.141 0.141 0.141)" fill-rule="evenodd" xlink:href="#path-17"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-19)" xlink:href="#path-17"></use>
                <path stroke="url(#linearGradient-16)" stroke-width="1.89855072" d="M370.225472,47.1745663 C376.57877,50.5723472 381.570551,55.5641283 384.968332,61.9174261 C388.812856,69.1060606 390.152174,76.041618 390.152174,91.616661 L390.152174,179.803931 L2.84782609,179.803931 L2.84782609,91.616661 C2.84782609,76.041618 4.18714401,69.1060606 8.03166779,61.9174261 C11.4294486,55.5641283 16.4212298,50.5723472 22.7745276,47.1745663 C29.963162,43.3300426 36.8987195,41.9907246 52.4737625,41.9907246 L340.526238,41.9907246 C356.101281,41.9907246 363.036838,43.3300426 370.225472,47.1745663 Z"></path>
            </g>
        </g>
    </g>
</svg>`,ve=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/default/dock/cutaway-yellow</title>
    <defs>
        <linearGradient x1="50%" y1="100%" x2="50%" y2="3.061617e-15%" id="linearGradient-1">
            <stop stop-color="color(display-p3 1.000 0.838 0.029)" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 0.987 0.474)" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="38.6613176%" id="linearGradient-2">
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.188456075" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.108391608" offset="68.8423775%"></stop>
            <stop stop-color="color(display-p3 0.000 0.000 0.000)" stop-opacity="0.34995083" offset="100%"></stop>
        </linearGradient>
        <rect id="path-3" x="50.3115942" y="0" width="292.376812" height="16.129432" rx="7.594203"></rect>
        <filter x="-7.3%" y="-95.8%" width="117.4%" height="415.6%" filterUnits="objectBoundingBox" id="filter-4">
            <feMorphology radius="0.949275362" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="4" dy="10" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="6.5" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.14894397694232514   0 0 0 0 0.185178895   0 0 0 0 0.0005998554140000112  0 0 0 0.829326923 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="0.949275362" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="1" dy="2" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="1" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 0.05155260877051168   0 0 0 0 0.372424139   0 0 0 0 0  0 0 0 0.510598776 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <filter x="-7.3%" y="-95.8%" width="117.4%" height="415.6%" filterUnits="objectBoundingBox" id="filter-5">
            <feMorphology radius="3" operator="erode" in="SourceAlpha" result="shadowSpreadInner1"></feMorphology>
            <feGaussianBlur stdDeviation="6" in="shadowSpreadInner1" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="-3" dy="-8" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.35655292241211795   0 0 0 0 0.417827219   0 0 0 0 0  0 0 0 0.204081075 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner2"></feMorphology>
            <feGaussianBlur stdDeviation="2" in="shadowSpreadInner2" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="-2" dy="-2" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0.619536911   0 0 0 0 0.5169558528968418   0 0 0 0 0  0 0 0 1 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feGaussianBlur stdDeviation="1" in="SourceAlpha" result="shadowBlurInner3"></feGaussianBlur>
            <feOffset dx="1" dy="1" in="shadowBlurInner3" result="shadowOffsetInner3"></feOffset>
            <feComposite in="shadowOffsetInner3" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner3"></feComposite>
            <feColorMatrix values="0 0 0 0 0.8394127810044628   0 0 0 0 1   0 0 0 0 0.736242378  0 0 0 0.734129152 0" type="matrix" in="shadowInnerInner3" result="shadowMatrixInner3"></feColorMatrix>
            <feGaussianBlur stdDeviation="4" in="SourceAlpha" result="shadowBlurInner4"></feGaussianBlur>
            <feOffset dx="2" dy="0" in="shadowBlurInner4" result="shadowOffsetInner4"></feOffset>
            <feComposite in="shadowOffsetInner4" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner4"></feComposite>
            <feColorMatrix values="0 0 0 0 0.7411023183456917   0 0 0 0 0.858823529   0 0 0 0 0.196078431  0 0 0 1 0" type="matrix" in="shadowInnerInner4" result="shadowMatrixInner4"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner5"></feMorphology>
            <feGaussianBlur stdDeviation="1" in="shadowSpreadInner5" result="shadowBlurInner5"></feGaussianBlur>
            <feOffset dx="0" dy="-1" in="shadowBlurInner5" result="shadowOffsetInner5"></feOffset>
            <feComposite in="shadowOffsetInner5" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner5"></feComposite>
            <feColorMatrix values="0 0 0 0 0.854333547085822   0 0 0 0 1   0 0 0 0 0  0 0 0 0.307774257 0" type="matrix" in="shadowInnerInner5" result="shadowMatrixInner5"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner6"></feMorphology>
            <feGaussianBlur stdDeviation="1" in="shadowSpreadInner6" result="shadowBlurInner6"></feGaussianBlur>
            <feOffset dx="-1" dy="-1" in="shadowBlurInner6" result="shadowOffsetInner6"></feOffset>
            <feComposite in="shadowOffsetInner6" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner6"></feComposite>
            <feColorMatrix values="0 0 0 0 0.1967723580858225   0 0 0 0 1   0 0 0 0 0  0 0 0 0.23475743 0" type="matrix" in="shadowInnerInner6" result="shadowMatrixInner6"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner7"></feMorphology>
            <feGaussianBlur stdDeviation="0.5" in="shadowSpreadInner7" result="shadowBlurInner7"></feGaussianBlur>
            <feOffset dx="0" dy="1" in="shadowBlurInner7" result="shadowOffsetInner7"></feOffset>
            <feComposite in="shadowOffsetInner7" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner7"></feComposite>
            <feColorMatrix values="0 0 0 0 0.251924819   0 0 0 0 0.2511722003086165   0 0 0 0 0.03573415299999999  0 0 0 0.952059659 0" type="matrix" in="shadowInnerInner7" result="shadowMatrixInner7"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
                <feMergeNode in="shadowMatrixInner3"></feMergeNode>
                <feMergeNode in="shadowMatrixInner4"></feMergeNode>
                <feMergeNode in="shadowMatrixInner5"></feMergeNode>
                <feMergeNode in="shadowMatrixInner6"></feMergeNode>
                <feMergeNode in="shadowMatrixInner7"></feMergeNode>
            </feMerge>
        </filter>
        <linearGradient x1="100%" y1="50%" x2="0%" y2="50%" id="linearGradient-6">
            <stop stop-color="color(display-p3 0.933 0.933 0.933)" stop-opacity="0.0494427448" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.380381337" offset="49.7096706%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="100%" x2="50%" y2="3.061617e-15%" id="linearGradient-7">
            <stop stop-color="color(display-p3 1.000 0.838 0.029)" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 0.987 0.474)" offset="100%"></stop>
        </linearGradient>
        <filter x="-13.0%" y="-247.2%" width="126.1%" height="594.4%" filterUnits="objectBoundingBox" id="filter-8">
            <feGaussianBlur stdDeviation="13.2898551" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <rect id="path-9" x="0" y="8.53911106" width="393" height="166.987061"></rect>
        <filter x="-10.6%" y="-26.0%" width="121.1%" height="149.7%" filterUnits="objectBoundingBox" id="filter-10">
            <feMorphology radius="1.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="-2" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="12" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.289963942 0" type="matrix" in="shadowBlurOuter1"></feColorMatrix>
        </filter>
        <filter x="-12.6%" y="-30.8%" width="125.2%" height="159.3%" filterUnits="objectBoundingBox" id="filter-11">
            <feGaussianBlur stdDeviation="9" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="8" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feGaussianBlur stdDeviation="15.5" in="SourceAlpha" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="0" dy="14" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
            </feMerge>
        </filter>
        <linearGradient x1="50%" y1="32.9703313%" x2="50%" y2="50%" id="linearGradient-12">
            <stop stop-color="color(display-p3 0.961 0.931 0.573)" stop-opacity="0.437199519" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.471 0.446 0.208)" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
        <filter x="-10.3%" y="-64.0%" width="120.6%" height="228.0%" filterUnits="objectBoundingBox" id="filter-13">
            <feGaussianBlur stdDeviation="13.2898551" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <radialGradient cx="50%" cy="0%" fx="50%" fy="0%" r="100%" gradientTransform="translate(0.5, 0), scale(0.1062, 1), rotate(90), scale(1, 7.3937), translate(-0.5, -0)" id="radialGradient-14">
            <stop stop-color="color(display-p3 1.000 0.950 0.380)" stop-opacity="0.532042177" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.656 0.656 0.656)" stop-opacity="0" offset="100%"></stop>
        </radialGradient>
        <filter x="-2.9%" y="-27.7%" width="105.9%" height="155.3%" filterUnits="objectBoundingBox" id="filter-15">
            <feGaussianBlur stdDeviation="3.79710145" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-16">
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.0466291521" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.109812063" offset="100%"></stop>
        </linearGradient>
        <path d="M52.4737625,42.94 L340.526238,42.94 C357.452173,42.94 363.589926,44.7023413 369.777795,48.0116499 C375.965664,51.3209585 380.82194,56.1772343 384.131249,62.3651033 C387.440557,68.5529723 389.202899,74.6907255 389.202899,91.616661 L389.202899,178.854656 L389.202899,178.854656 L3.79710145,178.854656 L3.79710145,91.616661 C3.79710145,74.6907255 5.55944276,68.5529723 8.86875133,62.3651033 C12.1780599,56.1772343 17.0343357,51.3209585 23.2222048,48.0116499 C29.4100738,44.7023413 35.547827,42.94 52.4737625,42.94 Z" id="path-17"></path>
        <filter x="-4.5%" y="-18.0%" width="109.0%" height="135.9%" filterUnits="objectBoundingBox" id="filter-18">
            <feMorphology radius="1.89855072" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="7" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="4" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.155966938   0 0 0 0 0.155966938   0 0 0 0 0.155966938  0 0 0 0.850661058 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="1.89855072" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="0" dy="-7" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="4" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.0526660839 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <filter x="-3.7%" y="-15.7%" width="107.5%" height="131.5%" filterUnits="objectBoundingBox" id="filter-19">
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="-3" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.0430506993 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="0" dy="3" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
            </feMerge>
        </filter>
    </defs>
    <g id="14P/default/dock/cutaway-yellow" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="Group" transform="translate(0, 680)">
            <g id="Rectangle">
                <use fill="black" fill-opacity="1" filter="url(#filter-4)" xlink:href="#path-3"></use>
                <use fill="url(#linearGradient-1)" fill-rule="evenodd" xlink:href="#path-3"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-5)" xlink:href="#path-3"></use>
                <rect stroke="url(#linearGradient-2)" stroke-width="0.949275362" x="49.8369565" y="-0.474637681" width="293.326087" height="17.0787074" rx="7.594203"></rect>
            </g>
            <rect id="Rectangle" fill="url(#linearGradient-6)" x="0" y="2.84637035" width="393" height="1.89758024"></rect>
            <rect id="Rectangle" fill-opacity="0.4" fill="color(display-p3 0.000 0.000 0.000)" x="0" y="4.74395059" width="393" height="3.79516047"></rect>
            <rect id="Rectangle" fill="url(#linearGradient-7)" filter="url(#filter-8)" x="43.6666667" y="0" width="305.666667" height="16.129432" rx="7.594203"></rect>
            <g id="Rectangle">
                <use fill="black" fill-opacity="1" filter="url(#filter-10)" xlink:href="#path-9"></use>
                <use fill="color(display-p3 0.240 0.240 0.240)" fill-rule="evenodd" xlink:href="#path-9"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-11)" xlink:href="#path-9"></use>
            </g>
            <path d="M350.177765,24.2560257 C361.097285,24.2560257 367.231318,32.9584132 373.139238,36.1163885 C378.564355,39.01629 382.827695,43.2774505 385.72908,48.6997947 C388.771648,54.3859951 390.05598,60.2817614 390.146942,70.4563222 L390.152174,71.6495303 L390.152174,82.8254316 C390.152174,83.8688911 390.140057,84.8672866 390.115805,85.8241322 L390.095339,86.5340307 L388.197782,86.4726414 C388.22756,85.5531643 388.245431,84.5926279 388.251389,83.5875991 L388.253623,82.8254316 L388.253623,71.6495303 L388.248649,70.4886111 C388.162169,60.5942811 386.941239,54.9888929 384.054913,49.5946914 C381.330473,44.5030355 377.338143,40.5127472 372.243884,37.7896998 C366.743136,34.8493714 361.022888,33.6382236 350.763369,33.5943747 L42.8222349,33.5931355 C32.1930485,33.5931355 26.3606522,34.7938935 20.7561164,37.7896998 C15.6618565,40.5127472 11.6695274,44.5030355 8.94508739,49.5946914 C6.00325515,55.0926276 4.79148797,60.8099511 4.74761657,71.0642252 L4.74637681,82.8254316 C4.74637681,83.852179 4.75827597,84.834241 4.78203424,85.7739688 L4.80207589,86.4708637 L2.90451449,86.5321151 C2.87428732,85.596638 2.85614304,84.619796 2.84782609,83.5991589 L2.84782609,82.8254316 L2.84782609,71.6495303 C2.84782609,60.7355919 4.11132991,54.6046951 7.27092031,48.6997947 C10.1723049,43.2774505 14.4356446,39.01629 19.8607621,36.1163885 C25.6592765,33.0168943 31.6756059,24.3034481 42.2204893,24.2573289 L350.177765,24.2560257 Z" id="Path" fill="url(#linearGradient-12)" fill-rule="nonzero" opacity="0.402483259" filter="url(#filter-13)"></path>
            <path d="M350.177765,31.6955553 C360.895072,31.6955553 369.153718,36.6375212 380.577139,48.9498666 L390.712667,72.8592707 C379.442767,60.9145261 371.229526,55.9943782 360.264002,55.8162468 L33.379809,55.811213 C22.3057785,55.811213 14.102197,60.5101619 2.96506538,72.19064 L11.7771368,49.6546797 C23.3225559,37.0633422 31.594698,31.8882034 42.2184082,31.7008496 L350.177765,31.6955553 Z" id="Path" fill="url(#radialGradient-14)" fill-rule="nonzero" filter="url(#filter-15)"></path>
            <g id="Dock">
                <use fill="black" fill-opacity="1" filter="url(#filter-18)" xlink:href="#path-17"></use>
                <use fill="color(display-p3 0.141 0.141 0.141)" fill-rule="evenodd" xlink:href="#path-17"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-19)" xlink:href="#path-17"></use>
                <path stroke="url(#linearGradient-16)" stroke-width="1.89855072" d="M370.225472,47.1745663 C376.57877,50.5723472 381.570551,55.5641283 384.968332,61.9174261 C388.812856,69.1060606 390.152174,76.041618 390.152174,91.616661 L390.152174,179.803931 L2.84782609,179.803931 L2.84782609,91.616661 C2.84782609,76.041618 4.18714401,69.1060606 8.03166779,61.9174261 C11.4294486,55.5641283 16.4212298,50.5723472 22.7745276,47.1745663 C29.963162,43.3300426 36.8987195,41.9907246 52.4737625,41.9907246 L340.526238,41.9907246 C356.101281,41.9907246 363.036838,43.3300426 370.225472,47.1745663 Z"></path>
            </g>
        </g>
    </g>
</svg>`,ye=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/default/dock/cutaway</title>
    <defs>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-1">
            <stop stop-color="color(display-p3 0.180 0.180 0.180)" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.160 0.160 0.160)" offset="100%"></stop>
        </linearGradient>
        <path d="M59.4274625,69.8283868 L337.603307,69.8283868 C349.04712,69.8283868 356.673642,71.7038568 363.258724,75.2255974 C369.843807,78.747338 375.011818,83.9153492 378.533559,90.5004316 C382.055299,97.0855139 383.930769,104.712036 383.930769,116.155849 L383.930769,122.118208 C383.930769,133.562021 382.055299,141.188543 378.533559,147.773625 C375.011818,154.358708 369.843807,159.526719 363.258724,163.048459 C356.673642,166.5702 349.04712,168.44567 337.603307,168.44567 L59.4274625,168.44567 C47.9836494,168.44567 40.3571271,166.5702 33.7720447,163.048459 C27.1869624,159.526719 22.0189512,154.358708 18.4972106,147.773625 C14.97547,141.188543 13.1,133.562021 13.1,122.118208 L13.1,116.155849 C13.1,104.712036 14.97547,97.0855139 18.4972106,90.5004316 C22.0189512,83.9153492 27.1869624,78.747338 33.7720447,75.2255974 C40.3571271,71.7038568 47.9836494,69.8283868 59.4274625,69.8283868 Z" id="path-2"></path>
        <filter x="-6.9%" y="-16.8%" width="113.8%" height="151.8%" filterUnits="objectBoundingBox" id="filter-3">
            <feMorphology radius="3.02307692" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="3" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="1" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.166083916 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="3.02307692" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="0" dy="9" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="6" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <rect id="path-4" x="0" y="5.68777587" width="393" height="166.841426"></rect>
        <filter x="-10.6%" y="-26.1%" width="121.1%" height="149.7%" filterUnits="objectBoundingBox" id="filter-5">
            <feMorphology radius="1.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="-2" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="12" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.289963942 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feOffset dx="0" dy="-4" in="SourceAlpha" result="shadowOffsetOuter2"></feOffset>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowOffsetOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <filter x="-12.6%" y="-30.9%" width="125.2%" height="159.3%" filterUnits="objectBoundingBox" id="filter-6">
            <feGaussianBlur stdDeviation="9" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="8" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feGaussianBlur stdDeviation="15.5" in="SourceAlpha" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="0" dy="14" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
            </feMerge>
        </filter>
        <linearGradient x1="100%" y1="50%" x2="0%" y2="50%" id="linearGradient-7">
            <stop stop-color="color(display-p3 0.933 0.933 0.933)" stop-opacity="0.0494427448" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.380381337" offset="49.7096706%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-8">
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.0466291521" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.109812063" offset="100%"></stop>
        </linearGradient>
        <path d="M61.4845184,42.9393571 L331.515482,42.9393571 C351.574653,42.9393571 358.848594,45.0279334 366.181927,48.949843 C373.51526,52.8717526 379.270503,58.6269955 383.192413,65.9603288 C387.114322,73.2936622 389.202899,80.5676025 389.202899,100.626774 L389.202899,176 L389.202899,176 L3.79710145,176 L3.79710145,100.626774 C3.79710145,80.5676025 5.8856777,73.2936622 9.80758728,65.9603288 C13.7294969,58.6269955 19.4847398,52.8717526 26.8180731,48.949843 C34.1514065,45.0279334 41.4253468,42.9393571 61.4845184,42.9393571 Z" id="path-9"></path>
        <filter x="-4.5%" y="-18.3%" width="109.0%" height="136.7%" filterUnits="objectBoundingBox" id="filter-10">
            <feMorphology radius="1.89855072" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="7" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="4" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.155966938   0 0 0 0 0.155966938   0 0 0 0 0.155966938  0 0 0 0.850661058 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="1.89855072" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="0" dy="-7" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="4" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.0526660839 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <filter x="-3.7%" y="-16.1%" width="107.5%" height="132.2%" filterUnits="objectBoundingBox" id="filter-11">
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="-3" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.0430506993 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="0" dy="3" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
            </feMerge>
        </filter>
    </defs>
    <g id="14P/default/dock/cutaway" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="Group" transform="translate(0, 680)">
            <g id="Rectangle">
                <use fill="black" fill-opacity="1" filter="url(#filter-3)" xlink:href="#path-2"></use>
                <path stroke="url(#linearGradient-1)" stroke-width="3.02307692" d="M363.971564,73.8927029 C370.82006,77.5553185 376.203838,82.9390959 379.866453,89.7875918 C383.690381,96.9377156 385.442308,104.95505 385.442308,116.155849 L385.442308,122.118208 C385.442308,133.319007 383.690381,141.336341 379.866453,148.486465 C376.203838,155.334961 370.82006,160.718738 363.971564,164.381354 C356.82144,168.205282 348.804106,169.957208 337.603307,169.957208 L59.4274625,169.957208 C48.2266628,169.957208 40.2093288,168.205282 33.0592049,164.381354 C26.210709,160.718738 20.8269317,155.334961 17.164316,148.486465 C13.3403879,141.336341 11.5884615,133.319007 11.5884615,122.118208 L11.5884615,116.155849 C11.5884615,104.95505 13.3403879,96.9377156 17.164316,89.7875918 C20.8269317,82.9390959 26.210709,77.5553185 33.0592049,73.8927029 C40.2093288,70.0687748 48.2266628,68.3168484 59.4274625,68.3168484 L337.603307,68.3168484 C348.804106,68.3168484 356.82144,70.0687748 363.971564,73.8927029 Z" fill="color(display-p3 0.141 0.141 0.141)" fill-rule="evenodd"></path>
            </g>
            <g id="Rectangle">
                <use fill="black" fill-opacity="1" filter="url(#filter-5)" xlink:href="#path-4"></use>
                <use fill="color(display-p3 0.240 0.240 0.240)" fill-rule="evenodd" xlink:href="#path-4"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-6)" xlink:href="#path-4"></use>
            </g>
            <rect id="Rectangle" fill="url(#linearGradient-7)" x="0" y="0" width="393" height="1.89592529"></rect>
            <g id="Dock">
                <use fill="black" fill-opacity="1" filter="url(#filter-10)" xlink:href="#path-9"></use>
                <use fill="color(display-p3 0.141 0.141 0.141)" fill-rule="evenodd" xlink:href="#path-9"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-11)" xlink:href="#path-9"></use>
                <path stroke="url(#linearGradient-8)" stroke-width="1.89855072" d="M366.629604,48.1127594 C374.128366,52.1231413 380.019114,58.0138895 384.029496,65.5126516 C388.570221,74.0030689 390.152174,82.195093 390.152174,100.626774 L390.152174,176.949275 L2.84782609,176.949275 L2.84782609,100.626774 C2.84782609,82.195093 4.42977892,74.0030689 8.97050374,65.5126516 C12.9808856,58.0138895 18.8716338,52.1231413 26.3703959,48.1127594 C34.8608132,43.5720346 43.0528373,41.9900818 61.4845184,41.9900818 L331.515482,41.9900818 C349.947163,41.9900818 358.139187,43.5720346 366.629604,48.1127594 Z"></path>
            </g>
        </g>
    </g>
</svg>`,be=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/default/dock/separator</title>
    <defs>
        <rect id="path-1" x="0" y="682" width="393" height="4"></rect>
        <filter x="-6.5%" y="-487.5%" width="113.0%" height="1375.0%" filterUnits="objectBoundingBox" id="filter-2">
            <feMorphology radius="2" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="6" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="5.5" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.25 0" type="matrix" in="shadowBlurOuter1"></feColorMatrix>
        </filter>
        <rect id="path-3" x="0" y="-147.312224" width="393" height="151"></rect>
        <rect id="path-5" x="0" y="0" width="393" height="4"></rect>
        <filter x="-22.0%" y="-2512.5%" width="144.0%" height="4425.0%" filterUnits="objectBoundingBox" id="filter-6">
            <feMorphology radius="1.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="-14" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="25" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.289963942 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="2" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="0" dy="6" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="5.5" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.25 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <linearGradient x1="100%" y1="50%" x2="0%" y2="50%" id="linearGradient-7">
            <stop stop-color="color(display-p3 0.933 0.933 0.933)" stop-opacity="0.0494427448" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.380381337" offset="49.7096706%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
    </defs>
    <g id="14P/default/dock/separator" stroke="none" fill="none">
        <rect id="Rectangle" fill-opacity="0.2" fill="color(display-p3 0.240 0.240 0.240)" fill-rule="evenodd" x="0" y="685.687776" width="393" height="166.841426"></rect>
        <g id="Rectangle-2">
            <use fill="black" fill-opacity="1" filter="url(#filter-2)" xlink:href="#path-1"></use>
            <use fill-opacity="0" fill="color(display-p3 0.000 0.000 0.000)" fill-rule="evenodd" xlink:href="#path-1"></use>
        </g>
        <g id="Group" stroke-width="1" fill-rule="evenodd" transform="translate(0, 680)">
            <g transform="translate(0, 2)">
                <mask id="mask-4" fill="white">
                    <use xlink:href="#path-3" transform="translate(196.5, -71.8122) scale(1, -1) translate(-196.5, 71.8122)"></use>
                </mask>
                <g id="Rectangle" transform="translate(196.5, -71.8122) scale(1, -1) translate(-196.5, 71.8122)"></g>
                <g id="Rectangle-2" mask="url(#mask-4)">
                    <use fill="black" fill-opacity="1" filter="url(#filter-6)" xlink:href="#path-5"></use>
                    <use fill-opacity="0.5" fill="color(display-p3 0.000 0.000 0.000)" fill-rule="evenodd" xlink:href="#path-5"></use>
                </g>
            </g>
            <rect id="Rectangle" fill="url(#linearGradient-7)" x="0" y="7.86037901e-14" width="393" height="1.89592529"></rect>
        </g>
    </g>
</svg>`,xe=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/default/icons/big/1</title>
    <defs>
        <path d="M52.6414922,80 L67.3585078,80 C75.9616637,80 79.0813759,80.8957671 82.226561,82.5778306 C85.3717462,84.259894 87.840106,86.7282538 89.5221694,89.873439 C91.2042329,93.0186241 92.1,96.1383363 92.1,104.741492 L92.1,119.458508 C92.1,128.061664 91.2042329,131.181376 89.5221694,134.326561 C87.840106,137.471746 85.3717462,139.940106 82.226561,141.622169 C79.0813759,143.304233 75.9616637,144.2 67.3585078,144.2 L52.6414922,144.2 C44.0383363,144.2 40.9186241,143.304233 37.773439,141.622169 C34.6282538,139.940106 32.159894,137.471746 30.4778306,134.326561 C28.7957671,131.181376 27.9,128.061664 27.9,119.458508 L27.9,104.741492 C27.9,96.1383363 28.7957671,93.0186241 30.4778306,89.873439 C32.159894,86.7282538 34.6282538,84.259894 37.773439,82.5778306 C40.9186241,80.8957671 44.0383363,80 52.6414922,80 Z" id="path-1"></path>
        <filter x="-132.4%" y="-101.2%" width="364.8%" height="364.8%" filterUnits="objectBoundingBox" id="filter-2">
            <feOffset dx="0" dy="20" in="SourceAlpha" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="25" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.3 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feOffset dx="0" dy="20" in="SourceAlpha" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="25" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.3 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feOffset dx="0" dy="10" in="SourceAlpha" result="shadowOffsetOuter3"></feOffset>
            <feGaussianBlur stdDeviation="15" in="shadowOffsetOuter3" result="shadowBlurOuter3"></feGaussianBlur>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.15 0" type="matrix" in="shadowBlurOuter3" result="shadowMatrixOuter3"></feColorMatrix>
            <feOffset dx="0" dy="10" in="SourceAlpha" result="shadowOffsetOuter4"></feOffset>
            <feGaussianBlur stdDeviation="15" in="shadowOffsetOuter4" result="shadowBlurOuter4"></feGaussianBlur>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.15 0" type="matrix" in="shadowBlurOuter4" result="shadowMatrixOuter4"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter3"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter4"></feMergeNode>
            </feMerge>
        </filter>
    </defs>
    <g id="14P/default/icons/big/1" stroke="none" fill="none" fill-opacity="1">
        <g id="Rectangle" fill="black">
            <use filter="url(#filter-2)" xlink:href="#path-1"></use>
        </g>
    </g>
</svg>`,Se=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/default/icons/default/1</title>
    <defs>
        <path d="M52.6414922,80 L67.3585078,80 C75.9616637,80 79.0813759,80.8957671 82.226561,82.5778306 C85.3717462,84.259894 87.840106,86.7282538 89.5221694,89.873439 C91.2042329,93.0186241 92.1,96.1383363 92.1,104.741492 L92.1,119.458508 C92.1,128.061664 91.2042329,131.181376 89.5221694,134.326561 C87.840106,137.471746 85.3717462,139.940106 82.226561,141.622169 C79.0813759,143.304233 75.9616637,144.2 67.3585078,144.2 L52.6414922,144.2 C44.0383363,144.2 40.9186241,143.304233 37.773439,141.622169 C34.6282538,139.940106 32.159894,137.471746 30.4778306,134.326561 C28.7957671,131.181376 27.9,128.061664 27.9,119.458508 L27.9,104.741492 C27.9,96.1383363 28.7957671,93.0186241 30.4778306,89.873439 C32.159894,86.7282538 34.6282538,84.259894 37.773439,82.5778306 C40.9186241,80.8957671 44.0383363,80 52.6414922,80 Z" id="path-1"></path>
        <filter x="-43.6%" y="-31.2%" width="187.2%" height="187.2%" filterUnits="objectBoundingBox" id="filter-2">
            <feOffset dx="0" dy="8" in="SourceAlpha" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="8" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.35 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feOffset dx="0" dy="2" in="SourceAlpha" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="2" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.35 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
    </defs>
    <g id="14P/default/icons/default/1" stroke="none" fill="none" fill-opacity="1">
        <g id="Rectangle" fill="black">
            <use filter="url(#filter-2)" xlink:href="#path-1"></use>
        </g>
    </g>
</svg>`,Ce=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/default/icons/depths/1</title>
    <defs>
        <path d="M52.6414922,80 L67.3585078,80 C75.9616637,80 79.0813759,80.8957671 82.226561,82.5778306 C85.3717462,84.259894 87.840106,86.7282538 89.5221694,89.873439 C91.2042329,93.0186241 92.1,96.1383363 92.1,104.741492 L92.1,119.458508 C92.1,128.061664 91.2042329,131.181376 89.5221694,134.326561 C87.840106,137.471746 85.3717462,139.940106 82.226561,141.622169 C79.0813759,143.304233 75.9616637,144.2 67.3585078,144.2 L52.6414922,144.2 C44.0383363,144.2 40.9186241,143.304233 37.773439,141.622169 C34.6282538,139.940106 32.159894,137.471746 30.4778306,134.326561 C28.7957671,131.181376 27.9,128.061664 27.9,119.458508 L27.9,104.741492 C27.9,96.1383363 28.7957671,93.0186241 30.4778306,89.873439 C32.159894,86.7282538 34.6282538,84.259894 37.773439,82.5778306 C40.9186241,80.8957671 44.0383363,80 52.6414922,80 Z" id="path-1"></path>
        <filter x="-65.4%" y="-24.9%" width="191.9%" height="190.3%" filterUnits="objectBoundingBox" id="filter-2">
            <feMorphology radius="3.5" operator="erode" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="-13" dy="13" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="11" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.519121503 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feOffset dx="-3" dy="3" in="SourceAlpha" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="2" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.0762128497 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feOffset dx="-1" dy="2" in="SourceAlpha" result="shadowOffsetOuter3"></feOffset>
            <feGaussianBlur stdDeviation="2" in="shadowOffsetOuter3" result="shadowBlurOuter3"></feGaussianBlur>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.158571897 0" type="matrix" in="shadowBlurOuter3" result="shadowMatrixOuter3"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter3"></feMergeNode>
            </feMerge>
        </filter>
    </defs>
    <g id="14P/default/icons/depths/1" stroke="none" fill="none" fill-opacity="1">
        <g id="Rectangle" fill="black">
            <use filter="url(#filter-2)" xlink:href="#path-1"></use>
        </g>
    </g>
</svg>`,we=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/default/icons/far/1</title>
    <defs>
        <path d="M52.6414922,80 L67.3585078,80 C75.9616637,80 79.0813759,80.8957671 82.226561,82.5778306 C85.3717462,84.259894 87.840106,86.7282538 89.5221694,89.873439 C91.2042329,93.0186241 92.1,96.1383363 92.1,104.741492 L92.1,119.458508 C92.1,128.061664 91.2042329,131.181376 89.5221694,134.326561 C87.840106,137.471746 85.3717462,139.940106 82.226561,141.622169 C79.0813759,143.304233 75.9616637,144.2 67.3585078,144.2 L52.6414922,144.2 C44.0383363,144.2 40.9186241,143.304233 37.773439,141.622169 C34.6282538,139.940106 32.159894,137.471746 30.4778306,134.326561 C28.7957671,131.181376 27.9,128.061664 27.9,119.458508 L27.9,104.741492 C27.9,96.1383363 28.7957671,93.0186241 30.4778306,89.873439 C32.159894,86.7282538 34.6282538,84.259894 37.773439,82.5778306 C40.9186241,80.8957671 44.0383363,80 52.6414922,80 Z" id="path-1"></path>
        <filter x="-46.7%" y="-28.0%" width="193.5%" height="193.5%" filterUnits="objectBoundingBox" id="filter-2">
            <feOffset dx="0" dy="12" in="SourceAlpha" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="8" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.382074956 0" type="matrix" in="shadowBlurOuter1"></feColorMatrix>
        </filter>
    </defs>
    <g id="14P/default/icons/far/1" stroke="none" fill="none" fill-opacity="1">
        <g id="Rectangle" fill="black">
            <use filter="url(#filter-2)" xlink:href="#path-1"></use>
        </g>
    </g>
</svg>`,Te=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/default/icons/raised/1</title>
    <defs>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-1">
            <stop stop-color="color(display-p3 0.000 0.000 0.000)" stop-opacity="0.399475524" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.000 0.000 0.000)" stop-opacity="0.829381556" offset="100%"></stop>
        </linearGradient>
        <path d="M52.6414922,80 L67.3585078,80 C75.9616637,80 79.0813759,80.8957671 82.226561,82.5778306 C85.3717462,84.259894 87.840106,86.7282538 89.5221694,89.873439 C91.2042329,93.0186241 92.1,96.1383363 92.1,104.741492 L92.1,119.458508 C92.1,128.061664 91.2042329,131.181376 89.5221694,134.326561 C87.840106,137.471746 85.3717462,139.940106 82.226561,141.622169 C79.0813759,143.304233 75.9616637,144.2 67.3585078,144.2 L52.6414922,144.2 C44.0383363,144.2 40.9186241,143.304233 37.773439,141.622169 C34.6282538,139.940106 32.159894,137.471746 30.4778306,134.326561 C28.7957671,131.181376 27.9,128.061664 27.9,119.458508 L27.9,104.741492 C27.9,96.1383363 28.7957671,93.0186241 30.4778306,89.873439 C32.159894,86.7282538 34.6282538,84.259894 37.773439,82.5778306 C40.9186241,80.8957671 44.0383363,80 52.6414922,80 Z" id="path-2"></path>
        <filter x="-30.4%" y="-22.6%" width="160.7%" height="162.3%" filterUnits="objectBoundingBox" id="filter-3">
            <feMorphology radius="2.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="6" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="3" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.382074956 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="2.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="0" dy="-1" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feComposite in="shadowOffsetOuter2" in2="SourceAlpha" operator="out" result="shadowOffsetOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.173322771 0" type="matrix" in="shadowOffsetOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMorphology radius="3.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter3"></feMorphology>
            <feOffset dx="0" dy="2" in="shadowSpreadOuter3" result="shadowOffsetOuter3"></feOffset>
            <feComposite in="shadowOffsetOuter3" in2="SourceAlpha" operator="out" result="shadowOffsetOuter3"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.13794799 0" type="matrix" in="shadowOffsetOuter3" result="shadowMatrixOuter3"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter3"></feMergeNode>
            </feMerge>
        </filter>
    </defs>
    <g id="Rectangle" stroke="none" fill="none">
        <use fill="black" fill-opacity="1" filter="url(#filter-3)" xlink:href="#path-2"></use>
        <use fill-opacity="0.5" fill="url(#linearGradient-1)" fill-rule="evenodd" xlink:href="#path-2"></use>
    </g>
</svg>`,Ee=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/default/icons/short/1</title>
    <defs>
        <path d="M52.6414922,80 L67.3585078,80 C75.9616637,80 79.0813759,80.8957671 82.226561,82.5778306 C85.3717462,84.259894 87.840106,86.7282538 89.5221694,89.873439 C91.2042329,93.0186241 92.1,96.1383363 92.1,104.741492 L92.1,119.458508 C92.1,128.061664 91.2042329,131.181376 89.5221694,134.326561 C87.840106,137.471746 85.3717462,139.940106 82.226561,141.622169 C79.0813759,143.304233 75.9616637,144.2 67.3585078,144.2 L52.6414922,144.2 C44.0383363,144.2 40.9186241,143.304233 37.773439,141.622169 C34.6282538,139.940106 32.159894,137.471746 30.4778306,134.326561 C28.7957671,131.181376 27.9,128.061664 27.9,119.458508 L27.9,104.741492 C27.9,96.1383363 28.7957671,93.0186241 30.4778306,89.873439 C32.159894,86.7282538 34.6282538,84.259894 37.773439,82.5778306 C40.9186241,80.8957671 44.0383363,80 52.6414922,80 Z" id="path-1"></path>
        <filter x="-14.0%" y="-9.3%" width="128.0%" height="128.0%" filterUnits="objectBoundingBox" id="filter-2">
            <feOffset dx="0" dy="3" in="SourceAlpha" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="2.5" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.382074956 0" type="matrix" in="shadowBlurOuter1"></feColorMatrix>
        </filter>
    </defs>
    <g id="14P/default/icons/short/1" stroke="none" fill="none" fill-opacity="1">
        <g id="Rectangle" fill="black">
            <use filter="url(#filter-2)" xlink:href="#path-1"></use>
        </g>
    </g>
</svg>`,De=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/dock/cutaway-blue</title>
    <defs>
        <linearGradient x1="50%" y1="100%" x2="50%" y2="3.061617e-15%" id="linearGradient-1">
            <stop stop-color="color(display-p3 0.029 0.821 1.000)" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.474 0.640 1.000)" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="38.6613176%" id="linearGradient-2">
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.188456075" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.108391608" offset="68.8423775%"></stop>
            <stop stop-color="color(display-p3 0.000 0.000 0.000)" stop-opacity="0.34995083" offset="100%"></stop>
        </linearGradient>
        <rect id="path-3" x="50.3115942" y="0" width="292.376812" height="16.129432" rx="7.594203"></rect>
        <filter x="-7.3%" y="-95.8%" width="117.4%" height="415.6%" filterUnits="objectBoundingBox" id="filter-4">
            <feMorphology radius="0.949275362" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="4" dy="10" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="6.5" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.000599855414   0 0 0 0 0.138106399   0 0 0 0 0.185178895  0 0 0 0.829326923 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="0.949275362" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="1" dy="2" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="1" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0.250344548   0 0 0 0 0.372424139  0 0 0 0.510598776 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <filter x="-7.3%" y="-95.8%" width="117.4%" height="415.6%" filterUnits="objectBoundingBox" id="filter-5">
            <feMorphology radius="3" operator="erode" in="SourceAlpha" result="shadowSpreadInner1"></feMorphology>
            <feGaussianBlur stdDeviation="6" in="shadowSpreadInner1" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="-3" dy="-8" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0.335101813   0 0 0 0 0.417827219  0 0 0 0.204081075 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner2"></feMorphology>
            <feGaussianBlur stdDeviation="2" in="shadowSpreadInner2" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="-2" dy="-2" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0.550793496   0 0 0 0 0.619536911  0 0 0 1 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feGaussianBlur stdDeviation="1" in="SourceAlpha" result="shadowBlurInner3"></feGaussianBlur>
            <feOffset dx="1" dy="1" in="shadowBlurInner3" result="shadowOffsetInner3"></feOffset>
            <feComposite in="shadowOffsetInner3" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner3"></feComposite>
            <feColorMatrix values="0 0 0 0 0.736242378   0 0 0 0 0.935112512   0 0 0 0 1  0 0 0 0.734129152 0" type="matrix" in="shadowInnerInner3" result="shadowMatrixInner3"></feColorMatrix>
            <feGaussianBlur stdDeviation="4" in="SourceAlpha" result="shadowBlurInner4"></feGaussianBlur>
            <feOffset dx="2" dy="0" in="shadowBlurInner4" result="shadowOffsetInner4"></feOffset>
            <feComposite in="shadowOffsetInner4" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner4"></feComposite>
            <feColorMatrix values="0 0 0 0 0.196078431   0 0 0 0 0.80950869   0 0 0 0 0.858823529  0 0 0 1 0" type="matrix" in="shadowInnerInner4" result="shadowMatrixInner4"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner5"></feMorphology>
            <feGaussianBlur stdDeviation="1" in="shadowSpreadInner5" result="shadowBlurInner5"></feGaussianBlur>
            <feOffset dx="0" dy="-1" in="shadowBlurInner5" result="shadowOffsetInner5"></feOffset>
            <feComposite in="shadowOffsetInner5" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner5"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0.836265297   0 0 0 0 1  0 0 0 0.307774257 0" type="matrix" in="shadowInnerInner5" result="shadowMatrixInner5"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner6"></feMorphology>
            <feGaussianBlur stdDeviation="1" in="shadowSpreadInner6" result="shadowBlurInner6"></feGaussianBlur>
            <feOffset dx="-1" dy="-1" in="shadowBlurInner6" result="shadowOffsetInner6"></feOffset>
            <feComposite in="shadowOffsetInner6" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner6"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0.827906469   0 0 0 0 1  0 0 0 0.23475743 0" type="matrix" in="shadowInnerInner6" result="shadowMatrixInner6"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner7"></feMorphology>
            <feGaussianBlur stdDeviation="0.5" in="shadowSpreadInner7" result="shadowBlurInner7"></feGaussianBlur>
            <feOffset dx="0" dy="1" in="shadowBlurInner7" result="shadowOffsetInner7"></feOffset>
            <feComposite in="shadowOffsetInner7" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner7"></feComposite>
            <feColorMatrix values="0 0 0 0 0.035734153   0 0 0 0 0.171561986   0 0 0 0 0.251924819  0 0 0 0.952059659 0" type="matrix" in="shadowInnerInner7" result="shadowMatrixInner7"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
                <feMergeNode in="shadowMatrixInner3"></feMergeNode>
                <feMergeNode in="shadowMatrixInner4"></feMergeNode>
                <feMergeNode in="shadowMatrixInner5"></feMergeNode>
                <feMergeNode in="shadowMatrixInner6"></feMergeNode>
                <feMergeNode in="shadowMatrixInner7"></feMergeNode>
            </feMerge>
        </filter>
        <linearGradient x1="100%" y1="50%" x2="0%" y2="50%" id="linearGradient-6">
            <stop stop-color="color(display-p3 0.933 0.933 0.933)" stop-opacity="0.0494427448" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.380381337" offset="49.7096706%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="100%" x2="50%" y2="3.061617e-15%" id="linearGradient-7">
            <stop stop-color="color(display-p3 0.029 1.000 0.935)" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.474 0.772 1.000)" offset="100%"></stop>
        </linearGradient>
        <filter x="-13.0%" y="-247.2%" width="126.1%" height="594.4%" filterUnits="objectBoundingBox" id="filter-8">
            <feGaussianBlur stdDeviation="13.2898551" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <rect id="path-9" x="0" y="8.53911106" width="393" height="166.987061"></rect>
        <filter x="-10.6%" y="-26.0%" width="121.1%" height="149.7%" filterUnits="objectBoundingBox" id="filter-10">
            <feMorphology radius="1.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="-2" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="12" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.289963942 0" type="matrix" in="shadowBlurOuter1"></feColorMatrix>
        </filter>
        <filter x="-12.6%" y="-30.8%" width="125.2%" height="159.3%" filterUnits="objectBoundingBox" id="filter-11">
            <feGaussianBlur stdDeviation="9" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="8" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feGaussianBlur stdDeviation="15.5" in="SourceAlpha" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="0" dy="14" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
            </feMerge>
        </filter>
        <linearGradient x1="50%" y1="32.9703313%" x2="50%" y2="50%" id="linearGradient-12">
            <stop stop-color="color(display-p3 0.573 0.878 0.961)" stop-opacity="0.437199519" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.208 0.416 0.471)" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
        <filter x="-10.3%" y="-64.0%" width="120.6%" height="228.0%" filterUnits="objectBoundingBox" id="filter-13">
            <feGaussianBlur stdDeviation="13.2898551" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <radialGradient cx="50%" cy="0%" fx="50%" fy="0%" r="100%" gradientTransform="translate(0.5, 0), scale(0.1062, 1), rotate(90), scale(1, 7.3937), translate(-0.5, -0)" id="radialGradient-14">
            <stop stop-color="color(display-p3 0.380 0.907 1.000)" stop-opacity="0.532042177" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.656 0.656 0.656)" stop-opacity="0" offset="100%"></stop>
        </radialGradient>
        <filter x="-2.9%" y="-27.7%" width="105.9%" height="155.3%" filterUnits="objectBoundingBox" id="filter-15">
            <feGaussianBlur stdDeviation="3.79710145" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-16">
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.0466291521" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.109812063" offset="100%"></stop>
        </linearGradient>
        <path d="M52.4737625,42.94 L340.526238,42.94 C357.452173,42.94 363.589926,44.7023413 369.777795,48.0116499 C375.965664,51.3209585 380.82194,56.1772343 384.131249,62.3651033 C387.440557,68.5529723 389.202899,74.6907255 389.202899,91.616661 L389.202899,178.854656 L389.202899,178.854656 L3.79710145,178.854656 L3.79710145,91.616661 C3.79710145,74.6907255 5.55944276,68.5529723 8.86875133,62.3651033 C12.1780599,56.1772343 17.0343357,51.3209585 23.2222048,48.0116499 C29.4100738,44.7023413 35.547827,42.94 52.4737625,42.94 Z" id="path-17"></path>
        <filter x="-4.5%" y="-18.0%" width="109.0%" height="135.9%" filterUnits="objectBoundingBox" id="filter-18">
            <feMorphology radius="1.89855072" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="7" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="4" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.155966938   0 0 0 0 0.155966938   0 0 0 0 0.155966938  0 0 0 0.850661058 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="1.89855072" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="0" dy="-7" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="4" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.0526660839 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <filter x="-3.7%" y="-15.7%" width="107.5%" height="131.5%" filterUnits="objectBoundingBox" id="filter-19">
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="-3" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.0430506993 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="0" dy="3" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
            </feMerge>
        </filter>
    </defs>
    <g id="14P/large/dock/cutaway-blue" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="Group" transform="translate(0, 680)">
            <g id="Rectangle">
                <use fill="black" fill-opacity="1" filter="url(#filter-4)" xlink:href="#path-3"></use>
                <use fill="url(#linearGradient-1)" fill-rule="evenodd" xlink:href="#path-3"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-5)" xlink:href="#path-3"></use>
                <rect stroke="url(#linearGradient-2)" stroke-width="0.949275362" x="49.8369565" y="-0.474637681" width="293.326087" height="17.0787074" rx="7.594203"></rect>
            </g>
            <rect id="Rectangle" fill="url(#linearGradient-6)" x="0" y="2.84637035" width="393" height="1.89758024"></rect>
            <rect id="Rectangle" fill-opacity="0.4" fill="color(display-p3 0.000 0.000 0.000)" x="0" y="4.74395059" width="393" height="3.79516047"></rect>
            <rect id="Rectangle" fill="url(#linearGradient-7)" filter="url(#filter-8)" x="43.6666667" y="0" width="305.666667" height="16.129432" rx="7.594203"></rect>
            <g id="Rectangle">
                <use fill="black" fill-opacity="1" filter="url(#filter-10)" xlink:href="#path-9"></use>
                <use fill="color(display-p3 0.240 0.240 0.240)" fill-rule="evenodd" xlink:href="#path-9"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-11)" xlink:href="#path-9"></use>
            </g>
            <path d="M350.177765,24.2560257 C361.097285,24.2560257 367.231318,32.9584132 373.139238,36.1163885 C378.564355,39.01629 382.827695,43.2774505 385.72908,48.6997947 C388.771648,54.3859951 390.05598,60.2817614 390.146942,70.4563222 L390.152174,71.6495303 L390.152174,82.8254316 C390.152174,83.8688911 390.140057,84.8672866 390.115805,85.8241322 L390.095339,86.5340307 L388.197782,86.4726414 C388.22756,85.5531643 388.245431,84.5926279 388.251389,83.5875991 L388.253623,82.8254316 L388.253623,71.6495303 L388.248649,70.4886111 C388.162169,60.5942811 386.941239,54.9888929 384.054913,49.5946914 C381.330473,44.5030355 377.338143,40.5127472 372.243884,37.7896998 C366.743136,34.8493714 361.022888,33.6382236 350.763369,33.5943747 L42.8222349,33.5931355 C32.1930485,33.5931355 26.3606522,34.7938935 20.7561164,37.7896998 C15.6618565,40.5127472 11.6695274,44.5030355 8.94508739,49.5946914 C6.00325515,55.0926276 4.79148797,60.8099511 4.74761657,71.0642252 L4.74637681,82.8254316 C4.74637681,83.852179 4.75827597,84.834241 4.78203424,85.7739688 L4.80207589,86.4708637 L2.90451449,86.5321151 C2.87428732,85.596638 2.85614304,84.619796 2.84782609,83.5991589 L2.84782609,82.8254316 L2.84782609,71.6495303 C2.84782609,60.7355919 4.11132991,54.6046951 7.27092031,48.6997947 C10.1723049,43.2774505 14.4356446,39.01629 19.8607621,36.1163885 C25.6592765,33.0168943 31.6756059,24.3034481 42.2204893,24.2573289 L350.177765,24.2560257 Z" id="Path" fill="url(#linearGradient-12)" fill-rule="nonzero" opacity="0.402483259" filter="url(#filter-13)"></path>
            <path d="M350.177765,31.6955553 C360.895072,31.6955553 369.153718,36.6375212 380.577139,48.9498666 L390.712667,72.8592707 C379.442767,60.9145261 371.229526,55.9943782 360.264002,55.8162468 L33.379809,55.811213 C22.3057785,55.811213 14.102197,60.5101619 2.96506538,72.19064 L11.7771368,49.6546797 C23.3225559,37.0633422 31.594698,31.8882034 42.2184082,31.7008496 L350.177765,31.6955553 Z" id="Path" fill="url(#radialGradient-14)" fill-rule="nonzero" filter="url(#filter-15)"></path>
            <g id="Dock">
                <use fill="black" fill-opacity="1" filter="url(#filter-18)" xlink:href="#path-17"></use>
                <use fill="color(display-p3 0.141 0.141 0.141)" fill-rule="evenodd" xlink:href="#path-17"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-19)" xlink:href="#path-17"></use>
                <path stroke="url(#linearGradient-16)" stroke-width="1.89855072" d="M370.225472,47.1745663 C376.57877,50.5723472 381.570551,55.5641283 384.968332,61.9174261 C388.812856,69.1060606 390.152174,76.041618 390.152174,91.616661 L390.152174,179.803931 L2.84782609,179.803931 L2.84782609,91.616661 C2.84782609,76.041618 4.18714401,69.1060606 8.03166779,61.9174261 C11.4294486,55.5641283 16.4212298,50.5723472 22.7745276,47.1745663 C29.963162,43.3300426 36.8987195,41.9907246 52.4737625,41.9907246 L340.526238,41.9907246 C356.101281,41.9907246 363.036838,43.3300426 370.225472,47.1745663 Z"></path>
            </g>
        </g>
    </g>
</svg>`,Oe=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/dock/cutaway-green</title>
    <defs>
        <linearGradient x1="50%" y1="100%" x2="50%" y2="3.061617e-15%" id="linearGradient-1">
            <stop stop-color="color(display-p3 0.545 1.000 0.029)" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.679 1.000 0.474)" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="38.6613176%" id="linearGradient-2">
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.188456075" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.108391608" offset="68.8423775%"></stop>
            <stop stop-color="color(display-p3 0.000 0.000 0.000)" stop-opacity="0.34995083" offset="100%"></stop>
        </linearGradient>
        <rect id="path-3" x="50.3115942" y="0" width="292.376812" height="16.129432" rx="7.594203"></rect>
        <filter x="-7.3%" y="-95.8%" width="117.4%" height="415.6%" filterUnits="objectBoundingBox" id="filter-4">
            <feMorphology radius="0.949275362" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="4" dy="10" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="6.5" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.0316890807   0 0 0 0 0.185178895   0 0 0 0 0.000599855414  0 0 0 0.829326923 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="0.949275362" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="1" dy="2" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="1" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0.372424139   0 0 0 0 0.185031967  0 0 0 0.510598776 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <filter x="-7.3%" y="-95.8%" width="117.4%" height="415.6%" filterUnits="objectBoundingBox" id="filter-5">
            <feMorphology radius="3" operator="erode" in="SourceAlpha" result="shadowSpreadInner1"></feMorphology>
            <feGaussianBlur stdDeviation="6" in="shadowSpreadInner1" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="-3" dy="-8" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.091125779   0 0 0 0 0.417827219   0 0 0 0 0  0 0 0 0.204081075 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner2"></feMorphology>
            <feGaussianBlur stdDeviation="2" in="shadowSpreadInner2" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="-2" dy="-2" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0.328553584   0 0 0 0 0.619536911   0 0 0 0 0  0 0 0 1 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feGaussianBlur stdDeviation="1" in="SourceAlpha" result="shadowBlurInner3"></feGaussianBlur>
            <feOffset dx="1" dy="1" in="shadowBlurInner3" result="shadowOffsetInner3"></feOffset>
            <feComposite in="shadowOffsetInner3" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner3"></feComposite>
            <feColorMatrix values="0 0 0 0 0.736242378   0 0 0 0 1   0 0 0 0 0.800625521  0 0 0 0.734129152 0" type="matrix" in="shadowInnerInner3" result="shadowMatrixInner3"></feColorMatrix>
            <feGaussianBlur stdDeviation="4" in="SourceAlpha" result="shadowBlurInner4"></feGaussianBlur>
            <feOffset dx="2" dy="0" in="shadowBlurInner4" result="shadowOffsetInner4"></feOffset>
            <feComposite in="shadowOffsetInner4" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner4"></feComposite>
            <feColorMatrix values="0 0 0 0 0.320089684   0 0 0 0 0.858823529   0 0 0 0 0.196078431  0 0 0 1 0" type="matrix" in="shadowInnerInner4" result="shadowMatrixInner4"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner5"></feMorphology>
            <feGaussianBlur stdDeviation="1" in="shadowSpreadInner5" result="shadowBlurInner5"></feGaussianBlur>
            <feOffset dx="0" dy="-1" in="shadowBlurInner5" result="shadowOffsetInner5"></feOffset>
            <feComposite in="shadowOffsetInner5" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner5"></feComposite>
            <feColorMatrix values="0 0 0 0 0.219077797   0 0 0 0 1   0 0 0 0 0  0 0 0 0.307774257 0" type="matrix" in="shadowInnerInner5" result="shadowMatrixInner5"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner6"></feMorphology>
            <feGaussianBlur stdDeviation="1" in="shadowSpreadInner6" result="shadowBlurInner6"></feGaussianBlur>
            <feOffset dx="-1" dy="-1" in="shadowBlurInner6" result="shadowOffsetInner6"></feOffset>
            <feComposite in="shadowOffsetInner6" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner6"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 1   0 0 0 0 0.438483392  0 0 0 0.23475743 0" type="matrix" in="shadowInnerInner6" result="shadowMatrixInner6"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner7"></feMorphology>
            <feGaussianBlur stdDeviation="0.5" in="shadowSpreadInner7" result="shadowBlurInner7"></feGaussianBlur>
            <feOffset dx="0" dy="1" in="shadowBlurInner7" result="shadowOffsetInner7"></feOffset>
            <feComposite in="shadowOffsetInner7" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner7"></feComposite>
            <feColorMatrix values="0 0 0 0 0.115341074   0 0 0 0 0.251924819   0 0 0 0 0.035734153  0 0 0 0.952059659 0" type="matrix" in="shadowInnerInner7" result="shadowMatrixInner7"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
                <feMergeNode in="shadowMatrixInner3"></feMergeNode>
                <feMergeNode in="shadowMatrixInner4"></feMergeNode>
                <feMergeNode in="shadowMatrixInner5"></feMergeNode>
                <feMergeNode in="shadowMatrixInner6"></feMergeNode>
                <feMergeNode in="shadowMatrixInner7"></feMergeNode>
            </feMerge>
        </filter>
        <linearGradient x1="100%" y1="50%" x2="0%" y2="50%" id="linearGradient-6">
            <stop stop-color="color(display-p3 0.933 0.933 0.933)" stop-opacity="0.0494427448" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.380381337" offset="49.7096706%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="100%" x2="50%" y2="3.061617e-15%" id="linearGradient-7">
            <stop stop-color="color(display-p3 0.545 1.000 0.029)" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.679 1.000 0.474)" offset="100%"></stop>
        </linearGradient>
        <filter x="-13.0%" y="-247.2%" width="126.1%" height="594.4%" filterUnits="objectBoundingBox" id="filter-8">
            <feGaussianBlur stdDeviation="13.2898551" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <rect id="path-9" x="0" y="8.53911106" width="393" height="166.987061"></rect>
        <filter x="-10.6%" y="-26.0%" width="121.1%" height="149.7%" filterUnits="objectBoundingBox" id="filter-10">
            <feMorphology radius="1.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="-2" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="12" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.289963942 0" type="matrix" in="shadowBlurOuter1"></feColorMatrix>
        </filter>
        <filter x="-12.6%" y="-30.8%" width="125.2%" height="159.3%" filterUnits="objectBoundingBox" id="filter-11">
            <feGaussianBlur stdDeviation="9" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="8" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feGaussianBlur stdDeviation="15.5" in="SourceAlpha" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="0" dy="14" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
            </feMerge>
        </filter>
        <linearGradient x1="50%" y1="32.9703313%" x2="50%" y2="50%" id="linearGradient-12">
            <stop stop-color="color(display-p3 0.745 0.961 0.573)" stop-opacity="0.437199519" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.329 0.471 0.208)" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
        <filter x="-10.3%" y="-64.0%" width="120.6%" height="228.0%" filterUnits="objectBoundingBox" id="filter-13">
            <feGaussianBlur stdDeviation="13.2898551" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <radialGradient cx="50%" cy="0%" fx="50%" fy="0%" r="100%" gradientTransform="translate(0.5, 0), scale(0.1062, 1), rotate(90), scale(1, 7.3937), translate(-0.5, -0)" id="radialGradient-14">
            <stop stop-color="color(display-p3 0.656 1.000 0.380)" stop-opacity="0.532042177" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.656 0.656 0.656)" stop-opacity="0" offset="100%"></stop>
        </radialGradient>
        <filter x="-2.9%" y="-27.7%" width="105.9%" height="155.3%" filterUnits="objectBoundingBox" id="filter-15">
            <feGaussianBlur stdDeviation="3.79710145" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-16">
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.0466291521" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.109812063" offset="100%"></stop>
        </linearGradient>
        <path d="M52.4737625,42.94 L340.526238,42.94 C357.452173,42.94 363.589926,44.7023413 369.777795,48.0116499 C375.965664,51.3209585 380.82194,56.1772343 384.131249,62.3651033 C387.440557,68.5529723 389.202899,74.6907255 389.202899,91.616661 L389.202899,178.854656 L389.202899,178.854656 L3.79710145,178.854656 L3.79710145,91.616661 C3.79710145,74.6907255 5.55944276,68.5529723 8.86875133,62.3651033 C12.1780599,56.1772343 17.0343357,51.3209585 23.2222048,48.0116499 C29.4100738,44.7023413 35.547827,42.94 52.4737625,42.94 Z" id="path-17"></path>
        <filter x="-4.5%" y="-18.0%" width="109.0%" height="135.9%" filterUnits="objectBoundingBox" id="filter-18">
            <feMorphology radius="1.89855072" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="7" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="4" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.155966938   0 0 0 0 0.155966938   0 0 0 0 0.155966938  0 0 0 0.850661058 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="1.89855072" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="0" dy="-7" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="4" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.0526660839 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <filter x="-3.7%" y="-15.7%" width="107.5%" height="131.5%" filterUnits="objectBoundingBox" id="filter-19">
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="-3" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.0430506993 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="0" dy="3" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
            </feMerge>
        </filter>
    </defs>
    <g id="14P/large/dock/cutaway-green" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="Group" transform="translate(0, 680)">
            <g id="Rectangle">
                <use fill="black" fill-opacity="1" filter="url(#filter-4)" xlink:href="#path-3"></use>
                <use fill="url(#linearGradient-1)" fill-rule="evenodd" xlink:href="#path-3"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-5)" xlink:href="#path-3"></use>
                <rect stroke="url(#linearGradient-2)" stroke-width="0.949275362" x="49.8369565" y="-0.474637681" width="293.326087" height="17.0787074" rx="7.594203"></rect>
            </g>
            <rect id="Rectangle" fill="url(#linearGradient-6)" x="0" y="2.84637035" width="393" height="1.89758024"></rect>
            <rect id="Rectangle" fill-opacity="0.4" fill="color(display-p3 0.000 0.000 0.000)" x="0" y="4.74395059" width="393" height="3.79516047"></rect>
            <rect id="Rectangle" fill="url(#linearGradient-7)" filter="url(#filter-8)" x="43.6666667" y="0" width="305.666667" height="16.129432" rx="7.594203"></rect>
            <g id="Rectangle">
                <use fill="black" fill-opacity="1" filter="url(#filter-10)" xlink:href="#path-9"></use>
                <use fill="color(display-p3 0.240 0.240 0.240)" fill-rule="evenodd" xlink:href="#path-9"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-11)" xlink:href="#path-9"></use>
            </g>
            <path d="M350.177765,24.2560257 C361.097285,24.2560257 367.231318,32.9584132 373.139238,36.1163885 C378.564355,39.01629 382.827695,43.2774505 385.72908,48.6997947 C388.771648,54.3859951 390.05598,60.2817614 390.146942,70.4563222 L390.152174,71.6495303 L390.152174,82.8254316 C390.152174,83.8688911 390.140057,84.8672866 390.115805,85.8241322 L390.095339,86.5340307 L388.197782,86.4726414 C388.22756,85.5531643 388.245431,84.5926279 388.251389,83.5875991 L388.253623,82.8254316 L388.253623,71.6495303 L388.248649,70.4886111 C388.162169,60.5942811 386.941239,54.9888929 384.054913,49.5946914 C381.330473,44.5030355 377.338143,40.5127472 372.243884,37.7896998 C366.743136,34.8493714 361.022888,33.6382236 350.763369,33.5943747 L42.8222349,33.5931355 C32.1930485,33.5931355 26.3606522,34.7938935 20.7561164,37.7896998 C15.6618565,40.5127472 11.6695274,44.5030355 8.94508739,49.5946914 C6.00325515,55.0926276 4.79148797,60.8099511 4.74761657,71.0642252 L4.74637681,82.8254316 C4.74637681,83.852179 4.75827597,84.834241 4.78203424,85.7739688 L4.80207589,86.4708637 L2.90451449,86.5321151 C2.87428732,85.596638 2.85614304,84.619796 2.84782609,83.5991589 L2.84782609,82.8254316 L2.84782609,71.6495303 C2.84782609,60.7355919 4.11132991,54.6046951 7.27092031,48.6997947 C10.1723049,43.2774505 14.4356446,39.01629 19.8607621,36.1163885 C25.6592765,33.0168943 31.6756059,24.3034481 42.2204893,24.2573289 L350.177765,24.2560257 Z" id="Path" fill="url(#linearGradient-12)" fill-rule="nonzero" opacity="0.402483259" filter="url(#filter-13)"></path>
            <path d="M350.177765,31.6955553 C360.895072,31.6955553 369.153718,36.6375212 380.577139,48.9498666 L390.712667,72.8592707 C379.442767,60.9145261 371.229526,55.9943782 360.264002,55.8162468 L33.379809,55.811213 C22.3057785,55.811213 14.102197,60.5101619 2.96506538,72.19064 L11.7771368,49.6546797 C23.3225559,37.0633422 31.594698,31.8882034 42.2184082,31.7008496 L350.177765,31.6955553 Z" id="Path" fill="url(#radialGradient-14)" fill-rule="nonzero" filter="url(#filter-15)"></path>
            <g id="Dock">
                <use fill="black" fill-opacity="1" filter="url(#filter-18)" xlink:href="#path-17"></use>
                <use fill="color(display-p3 0.141 0.141 0.141)" fill-rule="evenodd" xlink:href="#path-17"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-19)" xlink:href="#path-17"></use>
                <path stroke="url(#linearGradient-16)" stroke-width="1.89855072" d="M370.225472,47.1745663 C376.57877,50.5723472 381.570551,55.5641283 384.968332,61.9174261 C388.812856,69.1060606 390.152174,76.041618 390.152174,91.616661 L390.152174,179.803931 L2.84782609,179.803931 L2.84782609,91.616661 C2.84782609,76.041618 4.18714401,69.1060606 8.03166779,61.9174261 C11.4294486,55.5641283 16.4212298,50.5723472 22.7745276,47.1745663 C29.963162,43.3300426 36.8987195,41.9907246 52.4737625,41.9907246 L340.526238,41.9907246 C356.101281,41.9907246 363.036838,43.3300426 370.225472,47.1745663 Z"></path>
            </g>
        </g>
    </g>
</svg>`,ke=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/dock/cutaway-orange</title>
    <defs>
        <linearGradient x1="50%" y1="100%" x2="50%" y2="3.061617e-15%" id="linearGradient-1">
            <stop stop-color="color(display-p3 1.000 0.482 0.029)" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 0.794 0.474)" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="38.6613176%" id="linearGradient-2">
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.188456075" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.108391608" offset="68.8423775%"></stop>
            <stop stop-color="color(display-p3 0.000 0.000 0.000)" stop-opacity="0.34995083" offset="100%"></stop>
        </linearGradient>
        <rect id="path-3" x="50.3115942" y="0" width="292.376812" height="16.129432" rx="7.594203"></rect>
        <filter x="-7.3%" y="-95.8%" width="117.4%" height="415.6%" filterUnits="objectBoundingBox" id="filter-4">
            <feMorphology radius="0.949275362" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="4" dy="10" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="6.5" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.185178895   0 0 0 0 0.15373483187614148   0 0 0 0 0.0005998554140000112  0 0 0 0.829326923 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="0.949275362" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="1" dy="2" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="1" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 0.18810812640384503   0 0 0 0 0.372424139   0 0 0 0 0  0 0 0 0.510598776 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <filter x="-7.3%" y="-95.8%" width="117.4%" height="415.6%" filterUnits="objectBoundingBox" id="filter-5">
            <feMorphology radius="3" operator="erode" in="SourceAlpha" result="shadowSpreadInner1"></feMorphology>
            <feGaussianBlur stdDeviation="6" in="shadowSpreadInner1" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="-3" dy="-8" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.417827219   0 0 0 0 0.3258982019545489   0 0 0 0 0  0 0 0 0.204081075 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner2"></feMorphology>
            <feGaussianBlur stdDeviation="2" in="shadowSpreadInner2" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="-2" dy="-2" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0.619536911   0 0 0 0 0.28979231886350815   0 0 0 0 0  0 0 0 1 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feGaussianBlur stdDeviation="1" in="SourceAlpha" result="shadowBlurInner3"></feGaussianBlur>
            <feOffset dx="1" dy="1" in="shadowBlurInner3" result="shadowOffsetInner3"></feOffset>
            <feComposite in="shadowOffsetInner3" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner3"></feComposite>
            <feColorMatrix values="0 0 0 0 0.9361239090711295   0 0 0 0 1   0 0 0 0 0.736242378  0 0 0 0.734129152 0" type="matrix" in="shadowInnerInner3" result="shadowMatrixInner3"></feColorMatrix>
            <feGaussianBlur stdDeviation="4" in="SourceAlpha" result="shadowBlurInner4"></feGaussianBlur>
            <feOffset dx="2" dy="0" in="shadowBlurInner4" result="shadowOffsetInner4"></feOffset>
            <feComposite in="shadowOffsetInner4" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner4"></feComposite>
            <feColorMatrix values="0 0 0 0 0.858823529   0 0 0 0 0.733538203720975   0 0 0 0 0.196078431  0 0 0 1 0" type="matrix" in="shadowInnerInner4" result="shadowMatrixInner4"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner5"></feMorphology>
            <feGaussianBlur stdDeviation="1" in="shadowSpreadInner5" result="shadowBlurInner5"></feGaussianBlur>
            <feOffset dx="0" dy="-1" in="shadowBlurInner5" result="shadowOffsetInner5"></feOffset>
            <feComposite in="shadowOffsetInner5" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner5"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 0.7789997862475113   0 0 0 0 0  0 0 0 0.307774257 0" type="matrix" in="shadowInnerInner5" result="shadowMatrixInner5"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner6"></feMorphology>
            <feGaussianBlur stdDeviation="1" in="shadowSpreadInner6" result="shadowBlurInner6"></feGaussianBlur>
            <feOffset dx="-1" dy="-1" in="shadowBlurInner6" result="shadowOffsetInner6"></feOffset>
            <feComposite in="shadowOffsetInner6" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner6"></feComposite>
            <feColorMatrix values="0 0 0 0 0.5634390247524892   0 0 0 0 1   0 0 0 0 0  0 0 0 0.23475743 0" type="matrix" in="shadowInnerInner6" result="shadowMatrixInner6"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner7"></feMorphology>
            <feGaussianBlur stdDeviation="0.5" in="shadowSpreadInner7" result="shadowBlurInner7"></feGaussianBlur>
            <feOffset dx="0" dy="1" in="shadowBlurInner7" result="shadowOffsetInner7"></feOffset>
            <feComposite in="shadowOffsetInner7" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner7"></feComposite>
            <feColorMatrix values="0 0 0 0 0.251924819   0 0 0 0 0.1719022894419499   0 0 0 0 0.03573415299999999  0 0 0 0.952059659 0" type="matrix" in="shadowInnerInner7" result="shadowMatrixInner7"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
                <feMergeNode in="shadowMatrixInner3"></feMergeNode>
                <feMergeNode in="shadowMatrixInner4"></feMergeNode>
                <feMergeNode in="shadowMatrixInner5"></feMergeNode>
                <feMergeNode in="shadowMatrixInner6"></feMergeNode>
                <feMergeNode in="shadowMatrixInner7"></feMergeNode>
            </feMerge>
        </filter>
        <linearGradient x1="100%" y1="50%" x2="0%" y2="50%" id="linearGradient-6">
            <stop stop-color="color(display-p3 0.933 0.933 0.933)" stop-opacity="0.0494427448" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.380381337" offset="49.7096706%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="100%" x2="50%" y2="3.061617e-15%" id="linearGradient-7">
            <stop stop-color="color(display-p3 1.000 0.482 0.029)" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 0.794 0.474)" offset="100%"></stop>
        </linearGradient>
        <filter x="-13.0%" y="-247.2%" width="126.1%" height="594.4%" filterUnits="objectBoundingBox" id="filter-8">
            <feGaussianBlur stdDeviation="13.2898551" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <rect id="path-9" x="0" y="8.53911106" width="393" height="166.987061"></rect>
        <filter x="-10.6%" y="-26.0%" width="121.1%" height="149.7%" filterUnits="objectBoundingBox" id="filter-10">
            <feMorphology radius="1.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="-2" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="12" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.289963942 0" type="matrix" in="shadowBlurOuter1"></feColorMatrix>
        </filter>
        <filter x="-12.6%" y="-30.8%" width="125.2%" height="159.3%" filterUnits="objectBoundingBox" id="filter-11">
            <feGaussianBlur stdDeviation="9" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="8" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feGaussianBlur stdDeviation="15.5" in="SourceAlpha" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="0" dy="14" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
            </feMerge>
        </filter>
        <linearGradient x1="50%" y1="32.9703313%" x2="50%" y2="50%" id="linearGradient-12">
            <stop stop-color="color(display-p3 0.961 0.788 0.573)" stop-opacity="0.437199519" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.471 0.349 0.208)" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
        <filter x="-10.3%" y="-64.0%" width="120.6%" height="228.0%" filterUnits="objectBoundingBox" id="filter-13">
            <feGaussianBlur stdDeviation="13.2898551" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <radialGradient cx="50%" cy="0%" fx="50%" fy="0%" r="100%" gradientTransform="translate(0.5, 0), scale(0.1062, 1), rotate(90), scale(1, 7.3937), translate(-0.5, -0)" id="radialGradient-14">
            <stop stop-color="color(display-p3 1.000 0.723 0.380)" stop-opacity="0.532042177" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.656 0.656 0.656)" stop-opacity="0" offset="100%"></stop>
        </radialGradient>
        <filter x="-2.9%" y="-27.7%" width="105.9%" height="155.3%" filterUnits="objectBoundingBox" id="filter-15">
            <feGaussianBlur stdDeviation="3.79710145" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-16">
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.0466291521" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.109812063" offset="100%"></stop>
        </linearGradient>
        <path d="M52.4737625,42.94 L340.526238,42.94 C357.452173,42.94 363.589926,44.7023413 369.777795,48.0116499 C375.965664,51.3209585 380.82194,56.1772343 384.131249,62.3651033 C387.440557,68.5529723 389.202899,74.6907255 389.202899,91.616661 L389.202899,178.854656 L389.202899,178.854656 L3.79710145,178.854656 L3.79710145,91.616661 C3.79710145,74.6907255 5.55944276,68.5529723 8.86875133,62.3651033 C12.1780599,56.1772343 17.0343357,51.3209585 23.2222048,48.0116499 C29.4100738,44.7023413 35.547827,42.94 52.4737625,42.94 Z" id="path-17"></path>
        <filter x="-4.5%" y="-18.0%" width="109.0%" height="135.9%" filterUnits="objectBoundingBox" id="filter-18">
            <feMorphology radius="1.89855072" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="7" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="4" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.155966938   0 0 0 0 0.155966938   0 0 0 0 0.155966938  0 0 0 0.850661058 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="1.89855072" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="0" dy="-7" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="4" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.0526660839 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <filter x="-3.7%" y="-15.7%" width="107.5%" height="131.5%" filterUnits="objectBoundingBox" id="filter-19">
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="-3" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.0430506993 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="0" dy="3" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
            </feMerge>
        </filter>
    </defs>
    <g id="14P/large/dock/cutaway-orange" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="Group" transform="translate(0, 680)">
            <g id="Rectangle">
                <use fill="black" fill-opacity="1" filter="url(#filter-4)" xlink:href="#path-3"></use>
                <use fill="url(#linearGradient-1)" fill-rule="evenodd" xlink:href="#path-3"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-5)" xlink:href="#path-3"></use>
                <rect stroke="url(#linearGradient-2)" stroke-width="0.949275362" x="49.8369565" y="-0.474637681" width="293.326087" height="17.0787074" rx="7.594203"></rect>
            </g>
            <rect id="Rectangle" fill="url(#linearGradient-6)" x="0" y="2.84637035" width="393" height="1.89758024"></rect>
            <rect id="Rectangle" fill-opacity="0.4" fill="color(display-p3 0.000 0.000 0.000)" x="0" y="4.74395059" width="393" height="3.79516047"></rect>
            <rect id="Rectangle" fill="url(#linearGradient-7)" filter="url(#filter-8)" x="43.6666667" y="0" width="305.666667" height="16.129432" rx="7.594203"></rect>
            <g id="Rectangle">
                <use fill="black" fill-opacity="1" filter="url(#filter-10)" xlink:href="#path-9"></use>
                <use fill="color(display-p3 0.240 0.240 0.240)" fill-rule="evenodd" xlink:href="#path-9"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-11)" xlink:href="#path-9"></use>
            </g>
            <path d="M350.177765,24.2560257 C361.097285,24.2560257 367.231318,32.9584132 373.139238,36.1163885 C378.564355,39.01629 382.827695,43.2774505 385.72908,48.6997947 C388.771648,54.3859951 390.05598,60.2817614 390.146942,70.4563222 L390.152174,71.6495303 L390.152174,82.8254316 C390.152174,83.8688911 390.140057,84.8672866 390.115805,85.8241322 L390.095339,86.5340307 L388.197782,86.4726414 C388.22756,85.5531643 388.245431,84.5926279 388.251389,83.5875991 L388.253623,82.8254316 L388.253623,71.6495303 L388.248649,70.4886111 C388.162169,60.5942811 386.941239,54.9888929 384.054913,49.5946914 C381.330473,44.5030355 377.338143,40.5127472 372.243884,37.7896998 C366.743136,34.8493714 361.022888,33.6382236 350.763369,33.5943747 L42.8222349,33.5931355 C32.1930485,33.5931355 26.3606522,34.7938935 20.7561164,37.7896998 C15.6618565,40.5127472 11.6695274,44.5030355 8.94508739,49.5946914 C6.00325515,55.0926276 4.79148797,60.8099511 4.74761657,71.0642252 L4.74637681,82.8254316 C4.74637681,83.852179 4.75827597,84.834241 4.78203424,85.7739688 L4.80207589,86.4708637 L2.90451449,86.5321151 C2.87428732,85.596638 2.85614304,84.619796 2.84782609,83.5991589 L2.84782609,82.8254316 L2.84782609,71.6495303 C2.84782609,60.7355919 4.11132991,54.6046951 7.27092031,48.6997947 C10.1723049,43.2774505 14.4356446,39.01629 19.8607621,36.1163885 C25.6592765,33.0168943 31.6756059,24.3034481 42.2204893,24.2573289 L350.177765,24.2560257 Z" id="Path" fill="url(#linearGradient-12)" fill-rule="nonzero" opacity="0.402483259" filter="url(#filter-13)"></path>
            <path d="M350.177765,31.6955553 C360.895072,31.6955553 369.153718,36.6375212 380.577139,48.9498666 L390.712667,72.8592707 C379.442767,60.9145261 371.229526,55.9943782 360.264002,55.8162468 L33.379809,55.811213 C22.3057785,55.811213 14.102197,60.5101619 2.96506538,72.19064 L11.7771368,49.6546797 C23.3225559,37.0633422 31.594698,31.8882034 42.2184082,31.7008496 L350.177765,31.6955553 Z" id="Path" fill="url(#radialGradient-14)" fill-rule="nonzero" filter="url(#filter-15)"></path>
            <g id="Dock">
                <use fill="black" fill-opacity="1" filter="url(#filter-18)" xlink:href="#path-17"></use>
                <use fill="color(display-p3 0.141 0.141 0.141)" fill-rule="evenodd" xlink:href="#path-17"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-19)" xlink:href="#path-17"></use>
                <path stroke="url(#linearGradient-16)" stroke-width="1.89855072" d="M370.225472,47.1745663 C376.57877,50.5723472 381.570551,55.5641283 384.968332,61.9174261 C388.812856,69.1060606 390.152174,76.041618 390.152174,91.616661 L390.152174,179.803931 L2.84782609,179.803931 L2.84782609,91.616661 C2.84782609,76.041618 4.18714401,69.1060606 8.03166779,61.9174261 C11.4294486,55.5641283 16.4212298,50.5723472 22.7745276,47.1745663 C29.963162,43.3300426 36.8987195,41.9907246 52.4737625,41.9907246 L340.526238,41.9907246 C356.101281,41.9907246 363.036838,43.3300426 370.225472,47.1745663 Z"></path>
            </g>
        </g>
    </g>
</svg>`,Ae=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/dock/cutaway-pink</title>
    <defs>
        <linearGradient x1="50%" y1="100%" x2="50%" y2="3.061617e-15%" id="linearGradient-1">
            <stop stop-color="color(display-p3 1.000 0.029 0.514)" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 0.474 0.662)" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="38.6613176%" id="linearGradient-2">
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.188456075" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.108391608" offset="68.8423775%"></stop>
            <stop stop-color="color(display-p3 0.000 0.000 0.000)" stop-opacity="0.34995083" offset="100%"></stop>
        </linearGradient>
        <rect id="path-3" x="50.3115942" y="0" width="292.376812" height="16.129432" rx="7.594203"></rect>
        <filter x="-7.3%" y="-95.8%" width="117.4%" height="415.6%" filterUnits="objectBoundingBox" id="filter-4">
            <feMorphology radius="0.949275362" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="4" dy="10" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="6.5" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.185178895   0 0 0 0 0.0005998554140000112   0 0 0 0 0.02589128388499172  0 0 0 0.829326923 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="0.949275362" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="1" dy="2" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="1" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 0.372424139   0 0 0 0 0.19673015056282167   0 0 0 0 0  0 0 0 0.510598776 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <filter x="-7.3%" y="-95.8%" width="117.4%" height="415.6%" filterUnits="objectBoundingBox" id="filter-5">
            <feMorphology radius="3" operator="erode" in="SourceAlpha" result="shadowSpreadInner1"></feMorphology>
            <feGaussianBlur stdDeviation="6" in="shadowSpreadInner1" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="-3" dy="-8" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.417827219   0 0 0 0 0   0 0 0 0 0.07800144307878457  0 0 0 0.204081075 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner2"></feMorphology>
            <feGaussianBlur stdDeviation="2" in="shadowSpreadInner2" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="-2" dy="-2" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0.619536911   0 0 0 0 0   0 0 0 0 0.30909336176982577  0 0 0 1 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feGaussianBlur stdDeviation="1" in="SourceAlpha" result="shadowBlurInner3"></feGaussianBlur>
            <feOffset dx="1" dy="1" in="shadowBlurInner3" result="shadowOffsetInner3"></feOffset>
            <feComposite in="shadowOffsetInner3" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner3"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 0.8089103896622042   0 0 0 0 0.736242378  0 0 0 0.734129152 0" type="matrix" in="shadowInnerInner3" result="shadowMatrixInner3"></feColorMatrix>
            <feGaussianBlur stdDeviation="4" in="SourceAlpha" result="shadowBlurInner4"></feGaussianBlur>
            <feOffset dx="2" dy="0" in="shadowBlurInner4" result="shadowOffsetInner4"></feOffset>
            <feComposite in="shadowOffsetInner4" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner4"></feComposite>
            <feColorMatrix values="0 0 0 0 0.858823529   0 0 0 0 0.196078431   0 0 0 0 0.2992722530123578  0 0 0 1 0" type="matrix" in="shadowInnerInner4" result="shadowMatrixInner4"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner5"></feMorphology>
            <feGaussianBlur stdDeviation="1" in="shadowSpreadInner5" result="shadowBlurInner5"></feGaussianBlur>
            <feOffset dx="0" dy="-1" in="shadowBlurInner5" result="shadowOffsetInner5"></feOffset>
            <feComposite in="shadowOffsetInner5" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner5"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 0   0 0 0 0 0.18766688041915458  0 0 0 0.307774257 0" type="matrix" in="shadowInnerInner5" result="shadowMatrixInner5"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner6"></feMorphology>
            <feGaussianBlur stdDeviation="1" in="shadowSpreadInner6" result="shadowBlurInner6"></feGaussianBlur>
            <feOffset dx="-1" dy="-1" in="shadowBlurInner6" result="shadowOffsetInner6"></feOffset>
            <feComposite in="shadowOffsetInner6" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner6"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 0.46989430858084447   0 0 0 0 0  0 0 0 0.23475743 0" type="matrix" in="shadowInnerInner6" result="shadowMatrixInner6"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner7"></feMorphology>
            <feGaussianBlur stdDeviation="0.5" in="shadowSpreadInner7" result="shadowBlurInner7"></feGaussianBlur>
            <feOffset dx="0" dy="1" in="shadowBlurInner7" result="shadowOffsetInner7"></feOffset>
            <feComposite in="shadowOffsetInner7" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner7"></feComposite>
            <feColorMatrix values="0 0 0 0 0.251924819   0 0 0 0 0.03573415299999999   0 0 0 0 0.10855032702471662  0 0 0 0.952059659 0" type="matrix" in="shadowInnerInner7" result="shadowMatrixInner7"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
                <feMergeNode in="shadowMatrixInner3"></feMergeNode>
                <feMergeNode in="shadowMatrixInner4"></feMergeNode>
                <feMergeNode in="shadowMatrixInner5"></feMergeNode>
                <feMergeNode in="shadowMatrixInner6"></feMergeNode>
                <feMergeNode in="shadowMatrixInner7"></feMergeNode>
            </feMerge>
        </filter>
        <linearGradient x1="100%" y1="50%" x2="0%" y2="50%" id="linearGradient-6">
            <stop stop-color="color(display-p3 0.933 0.933 0.933)" stop-opacity="0.0494427448" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.380381337" offset="49.7096706%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="100%" x2="50%" y2="3.061617e-15%" id="linearGradient-7">
            <stop stop-color="color(display-p3 1.000 0.029 0.514)" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 0.474 0.662)" offset="100%"></stop>
        </linearGradient>
        <filter x="-13.0%" y="-247.2%" width="126.1%" height="594.4%" filterUnits="objectBoundingBox" id="filter-8">
            <feGaussianBlur stdDeviation="13.2898551" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <rect id="path-9" x="0" y="8.53911106" width="393" height="166.987061"></rect>
        <filter x="-10.6%" y="-26.0%" width="121.1%" height="149.7%" filterUnits="objectBoundingBox" id="filter-10">
            <feMorphology radius="1.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="-2" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="12" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.289963942 0" type="matrix" in="shadowBlurOuter1"></feColorMatrix>
        </filter>
        <filter x="-12.6%" y="-30.8%" width="125.2%" height="159.3%" filterUnits="objectBoundingBox" id="filter-11">
            <feGaussianBlur stdDeviation="9" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="8" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feGaussianBlur stdDeviation="15.5" in="SourceAlpha" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="0" dy="14" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
            </feMerge>
        </filter>
        <linearGradient x1="50%" y1="32.9703313%" x2="50%" y2="50%" id="linearGradient-12">
            <stop stop-color="color(display-p3 0.961 0.573 0.733)" stop-opacity="0.437199519" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.471 0.208 0.321)" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
        <filter x="-10.3%" y="-64.0%" width="120.6%" height="228.0%" filterUnits="objectBoundingBox" id="filter-13">
            <feGaussianBlur stdDeviation="13.2898551" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <radialGradient cx="50%" cy="0%" fx="50%" fy="0%" r="100%" gradientTransform="translate(0.5, 0), scale(0.1062, 1), rotate(90), scale(1, 7.3937), translate(-0.5, -0)" id="radialGradient-14">
            <stop stop-color="color(display-p3 1.000 0.380 0.637)" stop-opacity="0.532042177" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.656 0.656 0.656)" stop-opacity="0" offset="100%"></stop>
        </radialGradient>
        <filter x="-2.9%" y="-27.7%" width="105.9%" height="155.3%" filterUnits="objectBoundingBox" id="filter-15">
            <feGaussianBlur stdDeviation="3.79710145" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-16">
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.0466291521" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.109812063" offset="100%"></stop>
        </linearGradient>
        <path d="M52.4737625,42.94 L340.526238,42.94 C357.452173,42.94 363.589926,44.7023413 369.777795,48.0116499 C375.965664,51.3209585 380.82194,56.1772343 384.131249,62.3651033 C387.440557,68.5529723 389.202899,74.6907255 389.202899,91.616661 L389.202899,178.854656 L389.202899,178.854656 L3.79710145,178.854656 L3.79710145,91.616661 C3.79710145,74.6907255 5.55944276,68.5529723 8.86875133,62.3651033 C12.1780599,56.1772343 17.0343357,51.3209585 23.2222048,48.0116499 C29.4100738,44.7023413 35.547827,42.94 52.4737625,42.94 Z" id="path-17"></path>
        <filter x="-4.5%" y="-18.0%" width="109.0%" height="135.9%" filterUnits="objectBoundingBox" id="filter-18">
            <feMorphology radius="1.89855072" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="7" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="4" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.155966938   0 0 0 0 0.155966938   0 0 0 0 0.155966938  0 0 0 0.850661058 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="1.89855072" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="0" dy="-7" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="4" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.0526660839 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <filter x="-3.7%" y="-15.7%" width="107.5%" height="131.5%" filterUnits="objectBoundingBox" id="filter-19">
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="-3" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.0430506993 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="0" dy="3" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
            </feMerge>
        </filter>
    </defs>
    <g id="14P/large/dock/cutaway-pink" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="Group" transform="translate(0, 680)">
            <g id="Rectangle">
                <use fill="black" fill-opacity="1" filter="url(#filter-4)" xlink:href="#path-3"></use>
                <use fill="url(#linearGradient-1)" fill-rule="evenodd" xlink:href="#path-3"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-5)" xlink:href="#path-3"></use>
                <rect stroke="url(#linearGradient-2)" stroke-width="0.949275362" x="49.8369565" y="-0.474637681" width="293.326087" height="17.0787074" rx="7.594203"></rect>
            </g>
            <rect id="Rectangle" fill="url(#linearGradient-6)" x="0" y="2.84637035" width="393" height="1.89758024"></rect>
            <rect id="Rectangle" fill-opacity="0.4" fill="color(display-p3 0.000 0.000 0.000)" x="0" y="4.74395059" width="393" height="3.79516047"></rect>
            <rect id="Rectangle" fill="url(#linearGradient-7)" filter="url(#filter-8)" x="43.6666667" y="0" width="305.666667" height="16.129432" rx="7.594203"></rect>
            <g id="Rectangle">
                <use fill="black" fill-opacity="1" filter="url(#filter-10)" xlink:href="#path-9"></use>
                <use fill="color(display-p3 0.240 0.240 0.240)" fill-rule="evenodd" xlink:href="#path-9"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-11)" xlink:href="#path-9"></use>
            </g>
            <path d="M350.177765,24.2560257 C361.097285,24.2560257 367.231318,32.9584132 373.139238,36.1163885 C378.564355,39.01629 382.827695,43.2774505 385.72908,48.6997947 C388.771648,54.3859951 390.05598,60.2817614 390.146942,70.4563222 L390.152174,71.6495303 L390.152174,82.8254316 C390.152174,83.8688911 390.140057,84.8672866 390.115805,85.8241322 L390.095339,86.5340307 L388.197782,86.4726414 C388.22756,85.5531643 388.245431,84.5926279 388.251389,83.5875991 L388.253623,82.8254316 L388.253623,71.6495303 L388.248649,70.4886111 C388.162169,60.5942811 386.941239,54.9888929 384.054913,49.5946914 C381.330473,44.5030355 377.338143,40.5127472 372.243884,37.7896998 C366.743136,34.8493714 361.022888,33.6382236 350.763369,33.5943747 L42.8222349,33.5931355 C32.1930485,33.5931355 26.3606522,34.7938935 20.7561164,37.7896998 C15.6618565,40.5127472 11.6695274,44.5030355 8.94508739,49.5946914 C6.00325515,55.0926276 4.79148797,60.8099511 4.74761657,71.0642252 L4.74637681,82.8254316 C4.74637681,83.852179 4.75827597,84.834241 4.78203424,85.7739688 L4.80207589,86.4708637 L2.90451449,86.5321151 C2.87428732,85.596638 2.85614304,84.619796 2.84782609,83.5991589 L2.84782609,82.8254316 L2.84782609,71.6495303 C2.84782609,60.7355919 4.11132991,54.6046951 7.27092031,48.6997947 C10.1723049,43.2774505 14.4356446,39.01629 19.8607621,36.1163885 C25.6592765,33.0168943 31.6756059,24.3034481 42.2204893,24.2573289 L350.177765,24.2560257 Z" id="Path" fill="url(#linearGradient-12)" fill-rule="nonzero" opacity="0.402483259" filter="url(#filter-13)"></path>
            <path d="M350.177765,31.6955553 C360.895072,31.6955553 369.153718,36.6375212 380.577139,48.9498666 L390.712667,72.8592707 C379.442767,60.9145261 371.229526,55.9943782 360.264002,55.8162468 L33.379809,55.811213 C22.3057785,55.811213 14.102197,60.5101619 2.96506538,72.19064 L11.7771368,49.6546797 C23.3225559,37.0633422 31.594698,31.8882034 42.2184082,31.7008496 L350.177765,31.6955553 Z" id="Path" fill="url(#radialGradient-14)" fill-rule="nonzero" filter="url(#filter-15)"></path>
            <g id="Dock">
                <use fill="black" fill-opacity="1" filter="url(#filter-18)" xlink:href="#path-17"></use>
                <use fill="color(display-p3 0.141 0.141 0.141)" fill-rule="evenodd" xlink:href="#path-17"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-19)" xlink:href="#path-17"></use>
                <path stroke="url(#linearGradient-16)" stroke-width="1.89855072" d="M370.225472,47.1745663 C376.57877,50.5723472 381.570551,55.5641283 384.968332,61.9174261 C388.812856,69.1060606 390.152174,76.041618 390.152174,91.616661 L390.152174,179.803931 L2.84782609,179.803931 L2.84782609,91.616661 C2.84782609,76.041618 4.18714401,69.1060606 8.03166779,61.9174261 C11.4294486,55.5641283 16.4212298,50.5723472 22.7745276,47.1745663 C29.963162,43.3300426 36.8987195,41.9907246 52.4737625,41.9907246 L340.526238,41.9907246 C356.101281,41.9907246 363.036838,43.3300426 370.225472,47.1745663 Z"></path>
            </g>
        </g>
    </g>
</svg>`,je=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/dock/cutaway-purple</title>
    <defs>
        <linearGradient x1="50%" y1="100%" x2="50%" y2="3.061617e-15%" id="linearGradient-1">
            <stop stop-color="color(display-p3 0.595 0.029 1.000)" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.855 0.474 1.000)" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="38.6613176%" id="linearGradient-2">
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.188456075" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.108391608" offset="68.8423775%"></stop>
            <stop stop-color="color(display-p3 0.000 0.000 0.000)" stop-opacity="0.34995083" offset="100%"></stop>
        </linearGradient>
        <rect id="path-3" x="50.3115942" y="0" width="292.376812" height="16.129432" rx="7.594203"></rect>
        <filter x="-7.3%" y="-95.8%" width="117.4%" height="415.6%" filterUnits="objectBoundingBox" id="filter-4">
            <feMorphology radius="0.949275362" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="4" dy="10" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="6.5" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.17526905316117508   0 0 0 0 0.0005998554140000112   0 0 0 0 0.185178895  0 0 0 0.829326923 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="0.949275362" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="1" dy="2" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="1" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 0.372424139   0 0 0 0 0   0 0 0 0 0.14465864352051175  0 0 0 0.510598776 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <filter x="-7.3%" y="-95.8%" width="117.4%" height="415.6%" filterUnits="objectBoundingBox" id="filter-5">
            <feMorphology radius="3" operator="erode" in="SourceAlpha" result="shadowSpreadInner1"></feMorphology>
            <feGaussianBlur stdDeviation="6" in="shadowSpreadInner1" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="-3" dy="-8" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.374644710837882   0 0 0 0 0   0 0 0 0 0.417827219  0 0 0 0.204081075 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner2"></feMorphology>
            <feGaussianBlur stdDeviation="2" in="shadowSpreadInner2" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="-2" dy="-2" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0.3620716251468412   0 0 0 0 0   0 0 0 0 0.619536911  0 0 0 1 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feGaussianBlur stdDeviation="1" in="SourceAlpha" result="shadowBlurInner3"></feGaussianBlur>
            <feOffset dx="1" dy="1" in="shadowBlurInner3" result="shadowOffsetInner3"></feOffset>
            <feComposite in="shadowOffsetInner3" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner3"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 0.736242378   0 0 0 0 0.9053521865044626  0 0 0 0.734129152 0" type="matrix" in="shadowInnerInner3" result="shadowMatrixInner3"></feColorMatrix>
            <feGaussianBlur stdDeviation="4" in="SourceAlpha" result="shadowBlurInner4"></feGaussianBlur>
            <feOffset dx="2" dy="0" in="shadowBlurInner4" result="shadowOffsetInner4"></feOffset>
            <feComposite in="shadowOffsetInner4" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner4"></feComposite>
            <feColorMatrix values="0 0 0 0 0.8108584651543093   0 0 0 0 0.196078431   0 0 0 0 0.858823529  0 0 0 1 0" type="matrix" in="shadowInnerInner4" result="shadowMatrixInner4"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner5"></feMorphology>
            <feGaussianBlur stdDeviation="1" in="shadowSpreadInner5" result="shadowBlurInner5"></feGaussianBlur>
            <feOffset dx="0" dy="-1" in="shadowBlurInner5" result="shadowOffsetInner5"></feOffset>
            <feComposite in="shadowOffsetInner5" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner5"></feComposite>
            <feColorMatrix values="0 0 0 0 0.8956664529141793   0 0 0 0 0   0 0 0 0 1  0 0 0 0.307774257 0" type="matrix" in="shadowInnerInner5" result="shadowMatrixInner5"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner6"></feMorphology>
            <feGaussianBlur stdDeviation="1" in="shadowSpreadInner6" result="shadowBlurInner6"></feGaussianBlur>
            <feOffset dx="-1" dy="-1" in="shadowBlurInner6" result="shadowOffsetInner6"></feOffset>
            <feComposite in="shadowOffsetInner6" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner6"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 0   0 0 0 0 0.4467723580858225  0 0 0 0.23475743 0" type="matrix" in="shadowInnerInner6" result="shadowMatrixInner6"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner7"></feMorphology>
            <feGaussianBlur stdDeviation="0.5" in="shadowSpreadInner7" result="shadowBlurInner7"></feGaussianBlur>
            <feOffset dx="0" dy="1" in="shadowBlurInner7" result="shadowOffsetInner7"></feOffset>
            <feComposite in="shadowOffsetInner7" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner7"></feComposite>
            <feColorMatrix values="0 0 0 0 0.19712453380861666   0 0 0 0 0.03573415299999999   0 0 0 0 0.251924819  0 0 0 0.952059659 0" type="matrix" in="shadowInnerInner7" result="shadowMatrixInner7"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
                <feMergeNode in="shadowMatrixInner3"></feMergeNode>
                <feMergeNode in="shadowMatrixInner4"></feMergeNode>
                <feMergeNode in="shadowMatrixInner5"></feMergeNode>
                <feMergeNode in="shadowMatrixInner6"></feMergeNode>
                <feMergeNode in="shadowMatrixInner7"></feMergeNode>
            </feMerge>
        </filter>
        <linearGradient x1="100%" y1="50%" x2="0%" y2="50%" id="linearGradient-6">
            <stop stop-color="color(display-p3 0.933 0.933 0.933)" stop-opacity="0.0494427448" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.380381337" offset="49.7096706%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="100%" x2="50%" y2="3.061617e-15%" id="linearGradient-7">
            <stop stop-color="color(display-p3 0.595 0.029 1.000)" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.855 0.474 1.000)" offset="100%"></stop>
        </linearGradient>
        <filter x="-13.0%" y="-247.2%" width="126.1%" height="594.4%" filterUnits="objectBoundingBox" id="filter-8">
            <feGaussianBlur stdDeviation="13.2898551" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <rect id="path-9" x="0" y="8.53911106" width="393" height="166.987061"></rect>
        <filter x="-10.6%" y="-26.0%" width="121.1%" height="149.7%" filterUnits="objectBoundingBox" id="filter-10">
            <feMorphology radius="1.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="-2" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="12" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.289963942 0" type="matrix" in="shadowBlurOuter1"></feColorMatrix>
        </filter>
        <filter x="-12.6%" y="-30.8%" width="125.2%" height="159.3%" filterUnits="objectBoundingBox" id="filter-11">
            <feGaussianBlur stdDeviation="9" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="8" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feGaussianBlur stdDeviation="15.5" in="SourceAlpha" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="0" dy="14" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
            </feMerge>
        </filter>
        <linearGradient x1="50%" y1="32.9703313%" x2="50%" y2="50%" id="linearGradient-12">
            <stop stop-color="color(display-p3 0.834 0.573 0.961)" stop-opacity="0.437199519" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.380 0.208 0.471)" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
        <filter x="-10.3%" y="-64.0%" width="120.6%" height="228.0%" filterUnits="objectBoundingBox" id="filter-13">
            <feGaussianBlur stdDeviation="13.2898551" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <radialGradient cx="50%" cy="0%" fx="50%" fy="0%" r="100%" gradientTransform="translate(0.5, 0), scale(0.1062, 1), rotate(90), scale(1, 7.3937), translate(-0.5, -0)" id="radialGradient-14">
            <stop stop-color="color(display-p3 0.795 0.380 1.000)" stop-opacity="0.532042177" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.656 0.656 0.656)" stop-opacity="0" offset="100%"></stop>
        </radialGradient>
        <filter x="-2.9%" y="-27.7%" width="105.9%" height="155.3%" filterUnits="objectBoundingBox" id="filter-15">
            <feGaussianBlur stdDeviation="3.79710145" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-16">
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.0466291521" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.109812063" offset="100%"></stop>
        </linearGradient>
        <path d="M52.4737625,42.94 L340.526238,42.94 C357.452173,42.94 363.589926,44.7023413 369.777795,48.0116499 C375.965664,51.3209585 380.82194,56.1772343 384.131249,62.3651033 C387.440557,68.5529723 389.202899,74.6907255 389.202899,91.616661 L389.202899,178.854656 L389.202899,178.854656 L3.79710145,178.854656 L3.79710145,91.616661 C3.79710145,74.6907255 5.55944276,68.5529723 8.86875133,62.3651033 C12.1780599,56.1772343 17.0343357,51.3209585 23.2222048,48.0116499 C29.4100738,44.7023413 35.547827,42.94 52.4737625,42.94 Z" id="path-17"></path>
        <filter x="-4.5%" y="-18.0%" width="109.0%" height="135.9%" filterUnits="objectBoundingBox" id="filter-18">
            <feMorphology radius="1.89855072" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="7" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="4" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.155966938   0 0 0 0 0.155966938   0 0 0 0 0.155966938  0 0 0 0.850661058 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="1.89855072" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="0" dy="-7" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="4" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.0526660839 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <filter x="-3.7%" y="-15.7%" width="107.5%" height="131.5%" filterUnits="objectBoundingBox" id="filter-19">
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="-3" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.0430506993 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="0" dy="3" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
            </feMerge>
        </filter>
    </defs>
    <g id="14P/large/dock/cutaway-purple" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="Group" transform="translate(0, 680)">
            <g id="Rectangle">
                <use fill="black" fill-opacity="1" filter="url(#filter-4)" xlink:href="#path-3"></use>
                <use fill="url(#linearGradient-1)" fill-rule="evenodd" xlink:href="#path-3"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-5)" xlink:href="#path-3"></use>
                <rect stroke="url(#linearGradient-2)" stroke-width="0.949275362" x="49.8369565" y="-0.474637681" width="293.326087" height="17.0787074" rx="7.594203"></rect>
            </g>
            <rect id="Rectangle" fill="url(#linearGradient-6)" x="0" y="2.84637035" width="393" height="1.89758024"></rect>
            <rect id="Rectangle" fill-opacity="0.4" fill="color(display-p3 0.000 0.000 0.000)" x="0" y="4.74395059" width="393" height="3.79516047"></rect>
            <rect id="Rectangle" fill="url(#linearGradient-7)" filter="url(#filter-8)" x="43.6666667" y="0" width="305.666667" height="16.129432" rx="7.594203"></rect>
            <g id="Rectangle">
                <use fill="black" fill-opacity="1" filter="url(#filter-10)" xlink:href="#path-9"></use>
                <use fill="color(display-p3 0.240 0.240 0.240)" fill-rule="evenodd" xlink:href="#path-9"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-11)" xlink:href="#path-9"></use>
            </g>
            <path d="M350.177765,24.2560257 C361.097285,24.2560257 367.231318,32.9584132 373.139238,36.1163885 C378.564355,39.01629 382.827695,43.2774505 385.72908,48.6997947 C388.771648,54.3859951 390.05598,60.2817614 390.146942,70.4563222 L390.152174,71.6495303 L390.152174,82.8254316 C390.152174,83.8688911 390.140057,84.8672866 390.115805,85.8241322 L390.095339,86.5340307 L388.197782,86.4726414 C388.22756,85.5531643 388.245431,84.5926279 388.251389,83.5875991 L388.253623,82.8254316 L388.253623,71.6495303 L388.248649,70.4886111 C388.162169,60.5942811 386.941239,54.9888929 384.054913,49.5946914 C381.330473,44.5030355 377.338143,40.5127472 372.243884,37.7896998 C366.743136,34.8493714 361.022888,33.6382236 350.763369,33.5943747 L42.8222349,33.5931355 C32.1930485,33.5931355 26.3606522,34.7938935 20.7561164,37.7896998 C15.6618565,40.5127472 11.6695274,44.5030355 8.94508739,49.5946914 C6.00325515,55.0926276 4.79148797,60.8099511 4.74761657,71.0642252 L4.74637681,82.8254316 C4.74637681,83.852179 4.75827597,84.834241 4.78203424,85.7739688 L4.80207589,86.4708637 L2.90451449,86.5321151 C2.87428732,85.596638 2.85614304,84.619796 2.84782609,83.5991589 L2.84782609,82.8254316 L2.84782609,71.6495303 C2.84782609,60.7355919 4.11132991,54.6046951 7.27092031,48.6997947 C10.1723049,43.2774505 14.4356446,39.01629 19.8607621,36.1163885 C25.6592765,33.0168943 31.6756059,24.3034481 42.2204893,24.2573289 L350.177765,24.2560257 Z" id="Path" fill="url(#linearGradient-12)" fill-rule="nonzero" opacity="0.402483259" filter="url(#filter-13)"></path>
            <path d="M350.177765,31.6955553 C360.895072,31.6955553 369.153718,36.6375212 380.577139,48.9498666 L390.712667,72.8592707 C379.442767,60.9145261 371.229526,55.9943782 360.264002,55.8162468 L33.379809,55.811213 C22.3057785,55.811213 14.102197,60.5101619 2.96506538,72.19064 L11.7771368,49.6546797 C23.3225559,37.0633422 31.594698,31.8882034 42.2184082,31.7008496 L350.177765,31.6955553 Z" id="Path" fill="url(#radialGradient-14)" fill-rule="nonzero" filter="url(#filter-15)"></path>
            <g id="Dock">
                <use fill="black" fill-opacity="1" filter="url(#filter-18)" xlink:href="#path-17"></use>
                <use fill="color(display-p3 0.141 0.141 0.141)" fill-rule="evenodd" xlink:href="#path-17"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-19)" xlink:href="#path-17"></use>
                <path stroke="url(#linearGradient-16)" stroke-width="1.89855072" d="M370.225472,47.1745663 C376.57877,50.5723472 381.570551,55.5641283 384.968332,61.9174261 C388.812856,69.1060606 390.152174,76.041618 390.152174,91.616661 L390.152174,179.803931 L2.84782609,179.803931 L2.84782609,91.616661 C2.84782609,76.041618 4.18714401,69.1060606 8.03166779,61.9174261 C11.4294486,55.5641283 16.4212298,50.5723472 22.7745276,47.1745663 C29.963162,43.3300426 36.8987195,41.9907246 52.4737625,41.9907246 L340.526238,41.9907246 C356.101281,41.9907246 363.036838,43.3300426 370.225472,47.1745663 Z"></path>
            </g>
        </g>
    </g>
</svg>`,Me=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/dock/cutaway-red</title>
    <defs>
        <linearGradient x1="50%" y1="100%" x2="50%" y2="3.061617e-15%" id="linearGradient-1">
            <stop stop-color="color(display-p3 1.000 0.029 0.110)" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 0.505 0.474)" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="38.6613176%" id="linearGradient-2">
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.188456075" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.108391608" offset="68.8423775%"></stop>
            <stop stop-color="color(display-p3 0.000 0.000 0.000)" stop-opacity="0.34995083" offset="100%"></stop>
        </linearGradient>
        <rect id="path-3" x="50.3115942" y="0" width="292.376812" height="16.129432" rx="7.594203"></rect>
        <filter x="-7.3%" y="-95.8%" width="117.4%" height="415.6%" filterUnits="objectBoundingBox" id="filter-4">
            <feMorphology radius="0.949275362" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="4" dy="10" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="6.5" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.185178895   0 0 0 0 0.05221636010384168   0 0 0 0 0.0005998554140000112  0 0 0 0.829326923 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="0.949275362" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="1" dy="2" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="1" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 0.372424139   0 0 0 0 0.35190687514615515   0 0 0 0 0  0 0 0 0.510598776 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <filter x="-7.3%" y="-95.8%" width="117.4%" height="415.6%" filterUnits="objectBoundingBox" id="filter-5">
            <feMorphology radius="3" operator="erode" in="SourceAlpha" result="shadowSpreadInner1"></feMorphology>
            <feGaussianBlur stdDeviation="6" in="shadowSpreadInner1" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="-3" dy="-8" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.417827219   0 0 0 0 0.09609323150454854   0 0 0 0 0  0 0 0 0.204081075 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner2"></feMorphology>
            <feGaussianBlur stdDeviation="2" in="shadowSpreadInner2" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="-2" dy="-2" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0.619536911   0 0 0 0 0   0 0 0 0 0.050952982186492246  0 0 0 1 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feGaussianBlur stdDeviation="1" in="SourceAlpha" result="shadowBlurInner3"></feGaussianBlur>
            <feOffset dx="1" dy="1" in="shadowBlurInner3" result="shadowOffsetInner3"></feOffset>
            <feComposite in="shadowOffsetInner3" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner3"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 0.9188093988288707   0 0 0 0 0.736242378  0 0 0 0.734129152 0" type="matrix" in="shadowInnerInner3" result="shadowMatrixInner3"></feColorMatrix>
            <feGaussianBlur stdDeviation="4" in="SourceAlpha" result="shadowBlurInner4"></feGaussianBlur>
            <feOffset dx="2" dy="0" in="shadowBlurInner4" result="shadowOffsetInner4"></feOffset>
            <feComposite in="shadowOffsetInner4" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner4"></feComposite>
            <feColorMatrix values="0 0 0 0 0.858823529   0 0 0 0 0.3690283998209757   0 0 0 0 0.196078431  0 0 0 1 0" type="matrix" in="shadowInnerInner4" result="shadowMatrixInner4"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner5"></feMorphology>
            <feGaussianBlur stdDeviation="1" in="shadowSpreadInner5" result="shadowBlurInner5"></feGaussianBlur>
            <feOffset dx="0" dy="-1" in="shadowBlurInner5" result="shadowOffsetInner5"></feOffset>
            <feComposite in="shadowOffsetInner5" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner5"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 0.22899978624751238   0 0 0 0 0  0 0 0 0.307774257 0" type="matrix" in="shadowInnerInner5" result="shadowMatrixInner5"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner6"></feMorphology>
            <feGaussianBlur stdDeviation="1" in="shadowSpreadInner6" result="shadowBlurInner6"></feGaussianBlur>
            <feOffset dx="-1" dy="-1" in="shadowBlurInner6" result="shadowOffsetInner6"></feOffset>
            <feComposite in="shadowOffsetInner6" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner6"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 0.8865609752475105   0 0 0 0 0  0 0 0 0.23475743 0" type="matrix" in="shadowInnerInner6" result="shadowMatrixInner6"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner7"></feMorphology>
            <feGaussianBlur stdDeviation="0.5" in="shadowSpreadInner7" result="shadowBlurInner7"></feGaussianBlur>
            <feOffset dx="0" dy="1" in="shadowBlurInner7" result="shadowOffsetInner7"></feOffset>
            <feComposite in="shadowOffsetInner7" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner7"></feComposite>
            <feColorMatrix values="0 0 0 0 0.251924819   0 0 0 0 0.052997423141950106   0 0 0 0 0.03573415299999999  0 0 0 0.952059659 0" type="matrix" in="shadowInnerInner7" result="shadowMatrixInner7"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
                <feMergeNode in="shadowMatrixInner3"></feMergeNode>
                <feMergeNode in="shadowMatrixInner4"></feMergeNode>
                <feMergeNode in="shadowMatrixInner5"></feMergeNode>
                <feMergeNode in="shadowMatrixInner6"></feMergeNode>
                <feMergeNode in="shadowMatrixInner7"></feMergeNode>
            </feMerge>
        </filter>
        <linearGradient x1="100%" y1="50%" x2="0%" y2="50%" id="linearGradient-6">
            <stop stop-color="color(display-p3 0.933 0.933 0.933)" stop-opacity="0.0494427448" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.380381337" offset="49.7096706%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="100%" x2="50%" y2="3.061617e-15%" id="linearGradient-7">
            <stop stop-color="color(display-p3 1.000 0.029 0.110)" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 0.505 0.474)" offset="100%"></stop>
        </linearGradient>
        <filter x="-13.0%" y="-247.2%" width="126.1%" height="594.4%" filterUnits="objectBoundingBox" id="filter-8">
            <feGaussianBlur stdDeviation="13.2898551" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <rect id="path-9" x="0" y="8.53911106" width="393" height="166.987061"></rect>
        <filter x="-10.6%" y="-26.0%" width="121.1%" height="149.7%" filterUnits="objectBoundingBox" id="filter-10">
            <feMorphology radius="1.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="-2" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="12" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.289963942 0" type="matrix" in="shadowBlurOuter1"></feColorMatrix>
        </filter>
        <filter x="-12.6%" y="-30.8%" width="125.2%" height="159.3%" filterUnits="objectBoundingBox" id="filter-11">
            <feGaussianBlur stdDeviation="9" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="8" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feGaussianBlur stdDeviation="15.5" in="SourceAlpha" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="0" dy="14" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
            </feMerge>
        </filter>
        <linearGradient x1="50%" y1="32.9703313%" x2="50%" y2="50%" id="linearGradient-12">
            <stop stop-color="color(display-p3 0.961 0.575 0.573)" stop-opacity="0.437199519" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.471 0.208 0.211)" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
        <filter x="-10.3%" y="-64.0%" width="120.6%" height="228.0%" filterUnits="objectBoundingBox" id="filter-13">
            <feGaussianBlur stdDeviation="13.2898551" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <radialGradient cx="50%" cy="0%" fx="50%" fy="0%" r="100%" gradientTransform="translate(0.5, 0), scale(0.1062, 1), rotate(90), scale(1, 7.3937), translate(-0.5, -0)" id="radialGradient-14">
            <stop stop-color="color(display-p3 1.000 0.382 0.380)" stop-opacity="0.532042177" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.656 0.656 0.656)" stop-opacity="0" offset="100%"></stop>
        </radialGradient>
        <filter x="-2.9%" y="-27.7%" width="105.9%" height="155.3%" filterUnits="objectBoundingBox" id="filter-15">
            <feGaussianBlur stdDeviation="3.79710145" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-16">
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.0466291521" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.109812063" offset="100%"></stop>
        </linearGradient>
        <path d="M52.4737625,42.94 L340.526238,42.94 C357.452173,42.94 363.589926,44.7023413 369.777795,48.0116499 C375.965664,51.3209585 380.82194,56.1772343 384.131249,62.3651033 C387.440557,68.5529723 389.202899,74.6907255 389.202899,91.616661 L389.202899,178.854656 L389.202899,178.854656 L3.79710145,178.854656 L3.79710145,91.616661 C3.79710145,74.6907255 5.55944276,68.5529723 8.86875133,62.3651033 C12.1780599,56.1772343 17.0343357,51.3209585 23.2222048,48.0116499 C29.4100738,44.7023413 35.547827,42.94 52.4737625,42.94 Z" id="path-17"></path>
        <filter x="-4.5%" y="-18.0%" width="109.0%" height="135.9%" filterUnits="objectBoundingBox" id="filter-18">
            <feMorphology radius="1.89855072" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="7" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="4" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.155966938   0 0 0 0 0.155966938   0 0 0 0 0.155966938  0 0 0 0.850661058 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="1.89855072" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="0" dy="-7" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="4" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.0526660839 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <filter x="-3.7%" y="-15.7%" width="107.5%" height="131.5%" filterUnits="objectBoundingBox" id="filter-19">
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="-3" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.0430506993 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="0" dy="3" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
            </feMerge>
        </filter>
    </defs>
    <g id="14P/large/dock/cutaway-red" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="Group" transform="translate(0, 680)">
            <g id="Rectangle">
                <use fill="black" fill-opacity="1" filter="url(#filter-4)" xlink:href="#path-3"></use>
                <use fill="url(#linearGradient-1)" fill-rule="evenodd" xlink:href="#path-3"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-5)" xlink:href="#path-3"></use>
                <rect stroke="url(#linearGradient-2)" stroke-width="0.949275362" x="49.8369565" y="-0.474637681" width="293.326087" height="17.0787074" rx="7.594203"></rect>
            </g>
            <rect id="Rectangle" fill="url(#linearGradient-6)" x="0" y="2.84637035" width="393" height="1.89758024"></rect>
            <rect id="Rectangle" fill-opacity="0.4" fill="color(display-p3 0.000 0.000 0.000)" x="0" y="4.74395059" width="393" height="3.79516047"></rect>
            <rect id="Rectangle" fill="url(#linearGradient-7)" filter="url(#filter-8)" x="43.6666667" y="0" width="305.666667" height="16.129432" rx="7.594203"></rect>
            <g id="Rectangle">
                <use fill="black" fill-opacity="1" filter="url(#filter-10)" xlink:href="#path-9"></use>
                <use fill="color(display-p3 0.240 0.240 0.240)" fill-rule="evenodd" xlink:href="#path-9"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-11)" xlink:href="#path-9"></use>
            </g>
            <path d="M350.177765,24.2560257 C361.097285,24.2560257 367.231318,32.9584132 373.139238,36.1163885 C378.564355,39.01629 382.827695,43.2774505 385.72908,48.6997947 C388.771648,54.3859951 390.05598,60.2817614 390.146942,70.4563222 L390.152174,71.6495303 L390.152174,82.8254316 C390.152174,83.8688911 390.140057,84.8672866 390.115805,85.8241322 L390.095339,86.5340307 L388.197782,86.4726414 C388.22756,85.5531643 388.245431,84.5926279 388.251389,83.5875991 L388.253623,82.8254316 L388.253623,71.6495303 L388.248649,70.4886111 C388.162169,60.5942811 386.941239,54.9888929 384.054913,49.5946914 C381.330473,44.5030355 377.338143,40.5127472 372.243884,37.7896998 C366.743136,34.8493714 361.022888,33.6382236 350.763369,33.5943747 L42.8222349,33.5931355 C32.1930485,33.5931355 26.3606522,34.7938935 20.7561164,37.7896998 C15.6618565,40.5127472 11.6695274,44.5030355 8.94508739,49.5946914 C6.00325515,55.0926276 4.79148797,60.8099511 4.74761657,71.0642252 L4.74637681,82.8254316 C4.74637681,83.852179 4.75827597,84.834241 4.78203424,85.7739688 L4.80207589,86.4708637 L2.90451449,86.5321151 C2.87428732,85.596638 2.85614304,84.619796 2.84782609,83.5991589 L2.84782609,82.8254316 L2.84782609,71.6495303 C2.84782609,60.7355919 4.11132991,54.6046951 7.27092031,48.6997947 C10.1723049,43.2774505 14.4356446,39.01629 19.8607621,36.1163885 C25.6592765,33.0168943 31.6756059,24.3034481 42.2204893,24.2573289 L350.177765,24.2560257 Z" id="Path" fill="url(#linearGradient-12)" fill-rule="nonzero" opacity="0.402483259" filter="url(#filter-13)"></path>
            <path d="M350.177765,31.6955553 C360.895072,31.6955553 369.153718,36.6375212 380.577139,48.9498666 L390.712667,72.8592707 C379.442767,60.9145261 371.229526,55.9943782 360.264002,55.8162468 L33.379809,55.811213 C22.3057785,55.811213 14.102197,60.5101619 2.96506538,72.19064 L11.7771368,49.6546797 C23.3225559,37.0633422 31.594698,31.8882034 42.2184082,31.7008496 L350.177765,31.6955553 Z" id="Path" fill="url(#radialGradient-14)" fill-rule="nonzero" filter="url(#filter-15)"></path>
            <g id="Dock">
                <use fill="black" fill-opacity="1" filter="url(#filter-18)" xlink:href="#path-17"></use>
                <use fill="color(display-p3 0.141 0.141 0.141)" fill-rule="evenodd" xlink:href="#path-17"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-19)" xlink:href="#path-17"></use>
                <path stroke="url(#linearGradient-16)" stroke-width="1.89855072" d="M370.225472,47.1745663 C376.57877,50.5723472 381.570551,55.5641283 384.968332,61.9174261 C388.812856,69.1060606 390.152174,76.041618 390.152174,91.616661 L390.152174,179.803931 L2.84782609,179.803931 L2.84782609,91.616661 C2.84782609,76.041618 4.18714401,69.1060606 8.03166779,61.9174261 C11.4294486,55.5641283 16.4212298,50.5723472 22.7745276,47.1745663 C29.963162,43.3300426 36.8987195,41.9907246 52.4737625,41.9907246 L340.526238,41.9907246 C356.101281,41.9907246 363.036838,43.3300426 370.225472,47.1745663 Z"></path>
            </g>
        </g>
    </g>
</svg>`,Ne=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/dock/cutaway-trans</title>
    <defs>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-1">
            <stop stop-color="color(display-p3 0.180 0.180 0.180)" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.160 0.160 0.160)" offset="100%"></stop>
        </linearGradient>
        <path d="M59.4274625,69.8283868 L337.603307,69.8283868 C349.04712,69.8283868 356.673642,71.7038568 363.258724,75.2255974 C369.843807,78.747338 375.011818,83.9153492 378.533559,90.5004316 C382.055299,97.0855139 383.930769,104.712036 383.930769,116.155849 L383.930769,122.118208 C383.930769,133.562021 382.055299,141.188543 378.533559,147.773625 C375.011818,154.358708 369.843807,159.526719 363.258724,163.048459 C356.673642,166.5702 349.04712,168.44567 337.603307,168.44567 L59.4274625,168.44567 C47.9836494,168.44567 40.3571271,166.5702 33.7720447,163.048459 C27.1869624,159.526719 22.0189512,154.358708 18.4972106,147.773625 C14.97547,141.188543 13.1,133.562021 13.1,122.118208 L13.1,116.155849 C13.1,104.712036 14.97547,97.0855139 18.4972106,90.5004316 C22.0189512,83.9153492 27.1869624,78.747338 33.7720447,75.2255974 C40.3571271,71.7038568 47.9836494,69.8283868 59.4274625,69.8283868 Z" id="path-2"></path>
        <filter x="-6.9%" y="-16.8%" width="113.8%" height="151.8%" filterUnits="objectBoundingBox" id="filter-3">
            <feMorphology radius="3.02307692" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="3" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="1" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.166083916 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="3.02307692" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="0" dy="9" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="6" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <rect id="path-4" x="0" y="5.68777587" width="393" height="166.841426"></rect>
        <filter x="-10.6%" y="-26.1%" width="121.1%" height="149.7%" filterUnits="objectBoundingBox" id="filter-5">
            <feMorphology radius="1.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="-2" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="12" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.289963942 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feOffset dx="0" dy="-4" in="SourceAlpha" result="shadowOffsetOuter2"></feOffset>
            <feComposite in="shadowOffsetOuter2" in2="SourceAlpha" operator="out" result="shadowOffsetOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowOffsetOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <filter x="-12.6%" y="-30.9%" width="125.2%" height="159.3%" filterUnits="objectBoundingBox" id="filter-6">
            <feGaussianBlur stdDeviation="9" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="8" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feGaussianBlur stdDeviation="15.5" in="SourceAlpha" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="0" dy="14" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
            </feMerge>
        </filter>
        <linearGradient x1="100%" y1="50%" x2="0%" y2="50%" id="linearGradient-7">
            <stop stop-color="color(display-p3 0.933 0.933 0.933)" stop-opacity="0.0494427448" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.380381337" offset="49.7096706%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-8">
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.0466291521" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.109812063" offset="100%"></stop>
        </linearGradient>
        <path d="M61.4845184,42.9393571 L331.515482,42.9393571 C351.574653,42.9393571 358.848594,45.0279334 366.181927,48.949843 C373.51526,52.8717526 379.270503,58.6269955 383.192413,65.9603288 C387.114322,73.2936622 389.202899,80.5676025 389.202899,100.626774 L389.202899,176 L389.202899,176 L3.79710145,176 L3.79710145,100.626774 C3.79710145,80.5676025 5.8856777,73.2936622 9.80758728,65.9603288 C13.7294969,58.6269955 19.4847398,52.8717526 26.8180731,48.949843 C34.1514065,45.0279334 41.4253468,42.9393571 61.4845184,42.9393571 Z" id="path-9"></path>
        <filter x="-4.5%" y="-18.3%" width="109.0%" height="136.7%" filterUnits="objectBoundingBox" id="filter-10">
            <feMorphology radius="1.89855072" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="7" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="4" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.155966938   0 0 0 0 0.155966938   0 0 0 0 0.155966938  0 0 0 0.850661058 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="1.89855072" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="0" dy="-7" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="4" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.0526660839 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <filter x="-3.7%" y="-16.1%" width="107.5%" height="132.2%" filterUnits="objectBoundingBox" id="filter-11">
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="-3" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.0430506993 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="0" dy="3" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
            </feMerge>
        </filter>
    </defs>
    <g id="14P/large/dock/cutaway-trans" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="Group" transform="translate(0, 680)">
            <g id="Rectangle">
                <use fill="black" fill-opacity="1" filter="url(#filter-3)" xlink:href="#path-2"></use>
                <path stroke="url(#linearGradient-1)" stroke-width="3.02307692" d="M363.971564,73.8927029 C370.82006,77.5553185 376.203838,82.9390959 379.866453,89.7875918 C383.690381,96.9377156 385.442308,104.95505 385.442308,116.155849 L385.442308,122.118208 C385.442308,133.319007 383.690381,141.336341 379.866453,148.486465 C376.203838,155.334961 370.82006,160.718738 363.971564,164.381354 C356.82144,168.205282 348.804106,169.957208 337.603307,169.957208 L59.4274625,169.957208 C48.2266628,169.957208 40.2093288,168.205282 33.0592049,164.381354 C26.210709,160.718738 20.8269317,155.334961 17.164316,148.486465 C13.3403879,141.336341 11.5884615,133.319007 11.5884615,122.118208 L11.5884615,116.155849 C11.5884615,104.95505 13.3403879,96.9377156 17.164316,89.7875918 C20.8269317,82.9390959 26.210709,77.5553185 33.0592049,73.8927029 C40.2093288,70.0687748 48.2266628,68.3168484 59.4274625,68.3168484 L337.603307,68.3168484 C348.804106,68.3168484 356.82144,70.0687748 363.971564,73.8927029 Z" fill="color(display-p3 0.141 0.141 0.141)" fill-rule="evenodd"></path>
            </g>
            <g id="Rectangle">
                <use fill="black" fill-opacity="1" filter="url(#filter-5)" xlink:href="#path-4"></use>
                <use fill-opacity="0.65" fill="color(display-p3 0.240 0.240 0.240)" fill-rule="evenodd" xlink:href="#path-4"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-6)" xlink:href="#path-4"></use>
            </g>
            <rect id="Rectangle" fill="url(#linearGradient-7)" x="0" y="0" width="393" height="1.89592529"></rect>
            <g id="Dock">
                <use fill="black" fill-opacity="1" filter="url(#filter-10)" xlink:href="#path-9"></use>
                <use fill="color(display-p3 0.141 0.141 0.141)" fill-rule="evenodd" xlink:href="#path-9"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-11)" xlink:href="#path-9"></use>
                <path stroke="url(#linearGradient-8)" stroke-width="1.89855072" d="M366.629604,48.1127594 C374.128366,52.1231413 380.019114,58.0138895 384.029496,65.5126516 C388.570221,74.0030689 390.152174,82.195093 390.152174,100.626774 L390.152174,176.949275 L2.84782609,176.949275 L2.84782609,100.626774 C2.84782609,82.195093 4.42977892,74.0030689 8.97050374,65.5126516 C12.9808856,58.0138895 18.8716338,52.1231413 26.3703959,48.1127594 C34.8608132,43.5720346 43.0528373,41.9900818 61.4845184,41.9900818 L331.515482,41.9900818 C349.947163,41.9900818 358.139187,43.5720346 366.629604,48.1127594 Z"></path>
            </g>
        </g>
    </g>
</svg>`,Pe=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/dock/cutaway-white</title>
    <defs>
        <linearGradient x1="50%" y1="100%" x2="50%" y2="3.061617e-15%" id="linearGradient-1">
            <stop stop-color="color(display-p3 0.684 0.684 0.684)" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.829 0.829 0.829)" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="38.6613176%" id="linearGradient-2">
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.188456075" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.108391608" offset="68.8423775%"></stop>
            <stop stop-color="color(display-p3 0.000 0.000 0.000)" stop-opacity="0.34995083" offset="100%"></stop>
        </linearGradient>
        <rect id="path-3" x="50.3115942" y="0" width="292.376812" height="16.129432" rx="7.594203"></rect>
        <filter x="-7.3%" y="-95.8%" width="117.4%" height="415.6%" filterUnits="objectBoundingBox" id="filter-4">
            <feMorphology radius="0.949275362" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="4" dy="10" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="6.5" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.41037809388455   0 0 0 0 0.41037809388455   0 0 0 0 0.41037809388455  0 0 0 0.829326923 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="0.949275362" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="1" dy="2" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="1" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 0.4710378451749999   0 0 0 0 0.4710378451749999   0 0 0 0 0.4710378451749999  0 0 0 0.510598776 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <filter x="-7.3%" y="-95.8%" width="117.4%" height="415.6%" filterUnits="objectBoundingBox" id="filter-5">
            <feMorphology radius="3" operator="erode" in="SourceAlpha" result="shadowSpreadInner1"></feMorphology>
            <feGaussianBlur stdDeviation="6" in="shadowSpreadInner1" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="-3" dy="-8" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.485793846175   0 0 0 0 0.485793846175   0 0 0 0 0.485793846175  0 0 0 0.204081075 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner2"></feMorphology>
            <feGaussianBlur stdDeviation="2" in="shadowSpreadInner2" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="-2" dy="-2" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0.551349496075   0 0 0 0 0.551349496075   0 0 0 0 0.551349496075  0 0 0 1 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feGaussianBlur stdDeviation="1" in="SourceAlpha" result="shadowBlurInner3"></feGaussianBlur>
            <feOffset dx="1" dy="1" in="shadowBlurInner3" result="shadowOffsetInner3"></feOffset>
            <feComposite in="shadowOffsetInner3" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner3"></feComposite>
            <feColorMatrix values="0 0 0 0 0.91427877285   0 0 0 0 0.91427877285   0 0 0 0 0.91427877285  0 0 0 0.734129152 0" type="matrix" in="shadowInnerInner3" result="shadowMatrixInner3"></feColorMatrix>
            <feGaussianBlur stdDeviation="4" in="SourceAlpha" result="shadowBlurInner4"></feGaussianBlur>
            <feOffset dx="2" dy="0" in="shadowBlurInner4" result="shadowOffsetInner4"></feOffset>
            <feComposite in="shadowOffsetInner4" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner4"></feComposite>
            <feColorMatrix values="0 0 0 0 0.692843137   0 0 0 0 0.692843137   0 0 0 0 0.692843137  0 0 0 1 0" type="matrix" in="shadowInnerInner4" result="shadowMatrixInner4"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner5"></feMorphology>
            <feGaussianBlur stdDeviation="1" in="shadowSpreadInner5" result="shadowBlurInner5"></feGaussianBlur>
            <feOffset dx="0" dy="-1" in="shadowBlurInner5" result="shadowOffsetInner5"></feOffset>
            <feComposite in="shadowOffsetInner5" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner5"></feComposite>
            <feColorMatrix values="0 0 0 0 0.675   0 0 0 0 0.675   0 0 0 0 0.675  0 0 0 0.307774257 0" type="matrix" in="shadowInnerInner5" result="shadowMatrixInner5"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner6"></feMorphology>
            <feGaussianBlur stdDeviation="1" in="shadowSpreadInner6" result="shadowBlurInner6"></feGaussianBlur>
            <feOffset dx="-1" dy="-1" in="shadowBlurInner6" result="shadowOffsetInner6"></feOffset>
            <feComposite in="shadowOffsetInner6" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner6"></feComposite>
            <feColorMatrix values="0 0 0 0 0.675   0 0 0 0 0.675   0 0 0 0 0.675  0 0 0 0.23475743 0" type="matrix" in="shadowInnerInner6" result="shadowMatrixInner6"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner7"></feMorphology>
            <feGaussianBlur stdDeviation="0.5" in="shadowSpreadInner7" result="shadowBlurInner7"></feGaussianBlur>
            <feOffset dx="0" dy="1" in="shadowBlurInner7" result="shadowOffsetInner7"></feOffset>
            <feComposite in="shadowOffsetInner7" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner7"></feComposite>
            <feColorMatrix values="0 0 0 0 0.4434891659   0 0 0 0 0.4434891659   0 0 0 0 0.4434891659  0 0 0 0.952059659 0" type="matrix" in="shadowInnerInner7" result="shadowMatrixInner7"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
                <feMergeNode in="shadowMatrixInner3"></feMergeNode>
                <feMergeNode in="shadowMatrixInner4"></feMergeNode>
                <feMergeNode in="shadowMatrixInner5"></feMergeNode>
                <feMergeNode in="shadowMatrixInner6"></feMergeNode>
                <feMergeNode in="shadowMatrixInner7"></feMergeNode>
            </feMerge>
        </filter>
        <linearGradient x1="100%" y1="50%" x2="0%" y2="50%" id="linearGradient-6">
            <stop stop-color="color(display-p3 0.933 0.933 0.933)" stop-opacity="0.0494427448" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.380381337" offset="49.7096706%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="100%" x2="50%" y2="3.061617e-15%" id="linearGradient-7">
            <stop stop-color="color(display-p3 0.684 0.684 0.684)" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.829 0.829 0.829)" offset="100%"></stop>
        </linearGradient>
        <filter x="-13.0%" y="-247.2%" width="126.1%" height="594.4%" filterUnits="objectBoundingBox" id="filter-8">
            <feGaussianBlur stdDeviation="13.2898551" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <rect id="path-9" x="0" y="8.53911106" width="393" height="166.987061"></rect>
        <filter x="-10.6%" y="-26.0%" width="121.1%" height="149.7%" filterUnits="objectBoundingBox" id="filter-10">
            <feMorphology radius="1.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="-2" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="12" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.289963942 0" type="matrix" in="shadowBlurOuter1"></feColorMatrix>
        </filter>
        <filter x="-12.6%" y="-30.8%" width="125.2%" height="159.3%" filterUnits="objectBoundingBox" id="filter-11">
            <feGaussianBlur stdDeviation="9" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="8" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feGaussianBlur stdDeviation="15.5" in="SourceAlpha" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="0" dy="14" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
            </feMerge>
        </filter>
        <linearGradient x1="50%" y1="32.9703313%" x2="50%" y2="50%" id="linearGradient-12">
            <stop stop-color="color(display-p3 0.849 0.849 0.849)" stop-opacity="0.437199519" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.571 0.571 0.571)" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
        <filter x="-10.3%" y="-64.0%" width="120.6%" height="228.0%" filterUnits="objectBoundingBox" id="filter-13">
            <feGaussianBlur stdDeviation="13.2898551" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <radialGradient cx="50%" cy="0%" fx="50%" fy="0%" r="100%" gradientTransform="translate(0.5, 0), scale(0.1062, 1), rotate(90), scale(1, 7.3937), translate(-0.5, -0)" id="radialGradient-14">
            <stop stop-color="color(display-p3 0.798 0.798 0.798)" stop-opacity="0.532042177" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.656 0.656 0.656)" stop-opacity="0" offset="100%"></stop>
        </radialGradient>
        <filter x="-2.9%" y="-27.7%" width="105.9%" height="155.3%" filterUnits="objectBoundingBox" id="filter-15">
            <feGaussianBlur stdDeviation="3.79710145" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-16">
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.0466291521" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.109812063" offset="100%"></stop>
        </linearGradient>
        <path d="M52.4737625,42.94 L340.526238,42.94 C357.452173,42.94 363.589926,44.7023413 369.777795,48.0116499 C375.965664,51.3209585 380.82194,56.1772343 384.131249,62.3651033 C387.440557,68.5529723 389.202899,74.6907255 389.202899,91.616661 L389.202899,178.854656 L389.202899,178.854656 L3.79710145,178.854656 L3.79710145,91.616661 C3.79710145,74.6907255 5.55944276,68.5529723 8.86875133,62.3651033 C12.1780599,56.1772343 17.0343357,51.3209585 23.2222048,48.0116499 C29.4100738,44.7023413 35.547827,42.94 52.4737625,42.94 Z" id="path-17"></path>
        <filter x="-4.5%" y="-18.0%" width="109.0%" height="135.9%" filterUnits="objectBoundingBox" id="filter-18">
            <feMorphology radius="1.89855072" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="7" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="4" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.155966938   0 0 0 0 0.155966938   0 0 0 0 0.155966938  0 0 0 0.850661058 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="1.89855072" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="0" dy="-7" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="4" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.0526660839 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <filter x="-3.7%" y="-15.7%" width="107.5%" height="131.5%" filterUnits="objectBoundingBox" id="filter-19">
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="-3" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.0430506993 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="0" dy="3" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
            </feMerge>
        </filter>
    </defs>
    <g id="14P/large/dock/cutaway-white" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="Group" transform="translate(0, 680)">
            <g id="Rectangle">
                <use fill="black" fill-opacity="1" filter="url(#filter-4)" xlink:href="#path-3"></use>
                <use fill="url(#linearGradient-1)" fill-rule="evenodd" xlink:href="#path-3"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-5)" xlink:href="#path-3"></use>
                <rect stroke="url(#linearGradient-2)" stroke-width="0.949275362" x="49.8369565" y="-0.474637681" width="293.326087" height="17.0787074" rx="7.594203"></rect>
            </g>
            <rect id="Rectangle" fill="url(#linearGradient-6)" x="0" y="2.84637035" width="393" height="1.89758024"></rect>
            <rect id="Rectangle" fill-opacity="0.4" fill="color(display-p3 0.000 0.000 0.000)" x="0" y="4.74395059" width="393" height="3.79516047"></rect>
            <rect id="Rectangle" fill="url(#linearGradient-7)" filter="url(#filter-8)" x="43.6666667" y="0" width="305.666667" height="16.129432" rx="7.594203"></rect>
            <g id="Rectangle">
                <use fill="black" fill-opacity="1" filter="url(#filter-10)" xlink:href="#path-9"></use>
                <use fill="color(display-p3 0.240 0.240 0.240)" fill-rule="evenodd" xlink:href="#path-9"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-11)" xlink:href="#path-9"></use>
            </g>
            <path d="M350.177765,24.2560257 C361.097285,24.2560257 367.231318,32.9584132 373.139238,36.1163885 C378.564355,39.01629 382.827695,43.2774505 385.72908,48.6997947 C388.771648,54.3859951 390.05598,60.2817614 390.146942,70.4563222 L390.152174,71.6495303 L390.152174,82.8254316 C390.152174,83.8688911 390.140057,84.8672866 390.115805,85.8241322 L390.095339,86.5340307 L388.197782,86.4726414 C388.22756,85.5531643 388.245431,84.5926279 388.251389,83.5875991 L388.253623,82.8254316 L388.253623,71.6495303 L388.248649,70.4886111 C388.162169,60.5942811 386.941239,54.9888929 384.054913,49.5946914 C381.330473,44.5030355 377.338143,40.5127472 372.243884,37.7896998 C366.743136,34.8493714 361.022888,33.6382236 350.763369,33.5943747 L42.8222349,33.5931355 C32.1930485,33.5931355 26.3606522,34.7938935 20.7561164,37.7896998 C15.6618565,40.5127472 11.6695274,44.5030355 8.94508739,49.5946914 C6.00325515,55.0926276 4.79148797,60.8099511 4.74761657,71.0642252 L4.74637681,82.8254316 C4.74637681,83.852179 4.75827597,84.834241 4.78203424,85.7739688 L4.80207589,86.4708637 L2.90451449,86.5321151 C2.87428732,85.596638 2.85614304,84.619796 2.84782609,83.5991589 L2.84782609,82.8254316 L2.84782609,71.6495303 C2.84782609,60.7355919 4.11132991,54.6046951 7.27092031,48.6997947 C10.1723049,43.2774505 14.4356446,39.01629 19.8607621,36.1163885 C25.6592765,33.0168943 31.6756059,24.3034481 42.2204893,24.2573289 L350.177765,24.2560257 Z" id="Path" fill="url(#linearGradient-12)" fill-rule="nonzero" opacity="0.402483259" filter="url(#filter-13)"></path>
            <path d="M350.177765,31.6955553 C360.895072,31.6955553 369.153718,36.6375212 380.577139,48.9498666 L390.712667,72.8592707 C379.442767,60.9145261 371.229526,55.9943782 360.264002,55.8162468 L33.379809,55.811213 C22.3057785,55.811213 14.102197,60.5101619 2.96506538,72.19064 L11.7771368,49.6546797 C23.3225559,37.0633422 31.594698,31.8882034 42.2184082,31.7008496 L350.177765,31.6955553 Z" id="Path" fill="url(#radialGradient-14)" fill-rule="nonzero" filter="url(#filter-15)"></path>
            <g id="Dock">
                <use fill="black" fill-opacity="1" filter="url(#filter-18)" xlink:href="#path-17"></use>
                <use fill="color(display-p3 0.141 0.141 0.141)" fill-rule="evenodd" xlink:href="#path-17"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-19)" xlink:href="#path-17"></use>
                <path stroke="url(#linearGradient-16)" stroke-width="1.89855072" d="M370.225472,47.1745663 C376.57877,50.5723472 381.570551,55.5641283 384.968332,61.9174261 C388.812856,69.1060606 390.152174,76.041618 390.152174,91.616661 L390.152174,179.803931 L2.84782609,179.803931 L2.84782609,91.616661 C2.84782609,76.041618 4.18714401,69.1060606 8.03166779,61.9174261 C11.4294486,55.5641283 16.4212298,50.5723472 22.7745276,47.1745663 C29.963162,43.3300426 36.8987195,41.9907246 52.4737625,41.9907246 L340.526238,41.9907246 C356.101281,41.9907246 363.036838,43.3300426 370.225472,47.1745663 Z"></path>
            </g>
        </g>
    </g>
</svg>`,Fe=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/dock/cutaway-yellow</title>
    <defs>
        <linearGradient x1="50%" y1="100%" x2="50%" y2="3.061617e-15%" id="linearGradient-1">
            <stop stop-color="color(display-p3 1.000 0.838 0.029)" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 0.987 0.474)" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="38.6613176%" id="linearGradient-2">
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.188456075" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.108391608" offset="68.8423775%"></stop>
            <stop stop-color="color(display-p3 0.000 0.000 0.000)" stop-opacity="0.34995083" offset="100%"></stop>
        </linearGradient>
        <rect id="path-3" x="50.3115942" y="0" width="292.376812" height="16.129432" rx="7.594203"></rect>
        <filter x="-7.3%" y="-95.8%" width="117.4%" height="415.6%" filterUnits="objectBoundingBox" id="filter-4">
            <feMorphology radius="0.949275362" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="4" dy="10" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="6.5" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.14894397694232514   0 0 0 0 0.185178895   0 0 0 0 0.0005998554140000112  0 0 0 0.829326923 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="0.949275362" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="1" dy="2" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="1" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 0.05155260877051168   0 0 0 0 0.372424139   0 0 0 0 0  0 0 0 0.510598776 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <filter x="-7.3%" y="-95.8%" width="117.4%" height="415.6%" filterUnits="objectBoundingBox" id="filter-5">
            <feMorphology radius="3" operator="erode" in="SourceAlpha" result="shadowSpreadInner1"></feMorphology>
            <feGaussianBlur stdDeviation="6" in="shadowSpreadInner1" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="-3" dy="-8" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.35655292241211795   0 0 0 0 0.417827219   0 0 0 0 0  0 0 0 0.204081075 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner2"></feMorphology>
            <feGaussianBlur stdDeviation="2" in="shadowSpreadInner2" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="-2" dy="-2" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0.619536911   0 0 0 0 0.5169558528968418   0 0 0 0 0  0 0 0 1 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feGaussianBlur stdDeviation="1" in="SourceAlpha" result="shadowBlurInner3"></feGaussianBlur>
            <feOffset dx="1" dy="1" in="shadowBlurInner3" result="shadowOffsetInner3"></feOffset>
            <feComposite in="shadowOffsetInner3" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner3"></feComposite>
            <feColorMatrix values="0 0 0 0 0.8394127810044628   0 0 0 0 1   0 0 0 0 0.736242378  0 0 0 0.734129152 0" type="matrix" in="shadowInnerInner3" result="shadowMatrixInner3"></feColorMatrix>
            <feGaussianBlur stdDeviation="4" in="SourceAlpha" result="shadowBlurInner4"></feGaussianBlur>
            <feOffset dx="2" dy="0" in="shadowBlurInner4" result="shadowOffsetInner4"></feOffset>
            <feComposite in="shadowOffsetInner4" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner4"></feComposite>
            <feColorMatrix values="0 0 0 0 0.7411023183456917   0 0 0 0 0.858823529   0 0 0 0 0.196078431  0 0 0 1 0" type="matrix" in="shadowInnerInner4" result="shadowMatrixInner4"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner5"></feMorphology>
            <feGaussianBlur stdDeviation="1" in="shadowSpreadInner5" result="shadowBlurInner5"></feGaussianBlur>
            <feOffset dx="0" dy="-1" in="shadowBlurInner5" result="shadowOffsetInner5"></feOffset>
            <feComposite in="shadowOffsetInner5" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner5"></feComposite>
            <feColorMatrix values="0 0 0 0 0.854333547085822   0 0 0 0 1   0 0 0 0 0  0 0 0 0.307774257 0" type="matrix" in="shadowInnerInner5" result="shadowMatrixInner5"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner6"></feMorphology>
            <feGaussianBlur stdDeviation="1" in="shadowSpreadInner6" result="shadowBlurInner6"></feGaussianBlur>
            <feOffset dx="-1" dy="-1" in="shadowBlurInner6" result="shadowOffsetInner6"></feOffset>
            <feComposite in="shadowOffsetInner6" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner6"></feComposite>
            <feColorMatrix values="0 0 0 0 0.1967723580858225   0 0 0 0 1   0 0 0 0 0  0 0 0 0.23475743 0" type="matrix" in="shadowInnerInner6" result="shadowMatrixInner6"></feColorMatrix>
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner7"></feMorphology>
            <feGaussianBlur stdDeviation="0.5" in="shadowSpreadInner7" result="shadowBlurInner7"></feGaussianBlur>
            <feOffset dx="0" dy="1" in="shadowBlurInner7" result="shadowOffsetInner7"></feOffset>
            <feComposite in="shadowOffsetInner7" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner7"></feComposite>
            <feColorMatrix values="0 0 0 0 0.251924819   0 0 0 0 0.2511722003086165   0 0 0 0 0.03573415299999999  0 0 0 0.952059659 0" type="matrix" in="shadowInnerInner7" result="shadowMatrixInner7"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
                <feMergeNode in="shadowMatrixInner3"></feMergeNode>
                <feMergeNode in="shadowMatrixInner4"></feMergeNode>
                <feMergeNode in="shadowMatrixInner5"></feMergeNode>
                <feMergeNode in="shadowMatrixInner6"></feMergeNode>
                <feMergeNode in="shadowMatrixInner7"></feMergeNode>
            </feMerge>
        </filter>
        <linearGradient x1="100%" y1="50%" x2="0%" y2="50%" id="linearGradient-6">
            <stop stop-color="color(display-p3 0.933 0.933 0.933)" stop-opacity="0.0494427448" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.380381337" offset="49.7096706%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="100%" x2="50%" y2="3.061617e-15%" id="linearGradient-7">
            <stop stop-color="color(display-p3 1.000 0.838 0.029)" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 0.987 0.474)" offset="100%"></stop>
        </linearGradient>
        <filter x="-13.0%" y="-247.2%" width="126.1%" height="594.4%" filterUnits="objectBoundingBox" id="filter-8">
            <feGaussianBlur stdDeviation="13.2898551" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <rect id="path-9" x="0" y="8.53911106" width="393" height="166.987061"></rect>
        <filter x="-10.6%" y="-26.0%" width="121.1%" height="149.7%" filterUnits="objectBoundingBox" id="filter-10">
            <feMorphology radius="1.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="-2" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="12" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.289963942 0" type="matrix" in="shadowBlurOuter1"></feColorMatrix>
        </filter>
        <filter x="-12.6%" y="-30.8%" width="125.2%" height="159.3%" filterUnits="objectBoundingBox" id="filter-11">
            <feGaussianBlur stdDeviation="9" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="8" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feGaussianBlur stdDeviation="15.5" in="SourceAlpha" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="0" dy="14" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
            </feMerge>
        </filter>
        <linearGradient x1="50%" y1="32.9703313%" x2="50%" y2="50%" id="linearGradient-12">
            <stop stop-color="color(display-p3 0.961 0.931 0.573)" stop-opacity="0.437199519" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.471 0.446 0.208)" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
        <filter x="-10.3%" y="-64.0%" width="120.6%" height="228.0%" filterUnits="objectBoundingBox" id="filter-13">
            <feGaussianBlur stdDeviation="13.2898551" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <radialGradient cx="50%" cy="0%" fx="50%" fy="0%" r="100%" gradientTransform="translate(0.5, 0), scale(0.1062, 1), rotate(90), scale(1, 7.3937), translate(-0.5, -0)" id="radialGradient-14">
            <stop stop-color="color(display-p3 1.000 0.950 0.380)" stop-opacity="0.532042177" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.656 0.656 0.656)" stop-opacity="0" offset="100%"></stop>
        </radialGradient>
        <filter x="-2.9%" y="-27.7%" width="105.9%" height="155.3%" filterUnits="objectBoundingBox" id="filter-15">
            <feGaussianBlur stdDeviation="3.79710145" in="SourceGraphic"></feGaussianBlur>
        </filter>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-16">
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.0466291521" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.109812063" offset="100%"></stop>
        </linearGradient>
        <path d="M52.4737625,42.94 L340.526238,42.94 C357.452173,42.94 363.589926,44.7023413 369.777795,48.0116499 C375.965664,51.3209585 380.82194,56.1772343 384.131249,62.3651033 C387.440557,68.5529723 389.202899,74.6907255 389.202899,91.616661 L389.202899,178.854656 L389.202899,178.854656 L3.79710145,178.854656 L3.79710145,91.616661 C3.79710145,74.6907255 5.55944276,68.5529723 8.86875133,62.3651033 C12.1780599,56.1772343 17.0343357,51.3209585 23.2222048,48.0116499 C29.4100738,44.7023413 35.547827,42.94 52.4737625,42.94 Z" id="path-17"></path>
        <filter x="-4.5%" y="-18.0%" width="109.0%" height="135.9%" filterUnits="objectBoundingBox" id="filter-18">
            <feMorphology radius="1.89855072" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="7" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="4" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.155966938   0 0 0 0 0.155966938   0 0 0 0 0.155966938  0 0 0 0.850661058 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="1.89855072" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="0" dy="-7" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="4" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.0526660839 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <filter x="-3.7%" y="-15.7%" width="107.5%" height="131.5%" filterUnits="objectBoundingBox" id="filter-19">
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="-3" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.0430506993 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="0" dy="3" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
            </feMerge>
        </filter>
    </defs>
    <g id="14P/large/dock/cutaway-yellow" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="Group" transform="translate(0, 680)">
            <g id="Rectangle">
                <use fill="black" fill-opacity="1" filter="url(#filter-4)" xlink:href="#path-3"></use>
                <use fill="url(#linearGradient-1)" fill-rule="evenodd" xlink:href="#path-3"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-5)" xlink:href="#path-3"></use>
                <rect stroke="url(#linearGradient-2)" stroke-width="0.949275362" x="49.8369565" y="-0.474637681" width="293.326087" height="17.0787074" rx="7.594203"></rect>
            </g>
            <rect id="Rectangle" fill="url(#linearGradient-6)" x="0" y="2.84637035" width="393" height="1.89758024"></rect>
            <rect id="Rectangle" fill-opacity="0.4" fill="color(display-p3 0.000 0.000 0.000)" x="0" y="4.74395059" width="393" height="3.79516047"></rect>
            <rect id="Rectangle" fill="url(#linearGradient-7)" filter="url(#filter-8)" x="43.6666667" y="0" width="305.666667" height="16.129432" rx="7.594203"></rect>
            <g id="Rectangle">
                <use fill="black" fill-opacity="1" filter="url(#filter-10)" xlink:href="#path-9"></use>
                <use fill="color(display-p3 0.240 0.240 0.240)" fill-rule="evenodd" xlink:href="#path-9"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-11)" xlink:href="#path-9"></use>
            </g>
            <path d="M350.177765,24.2560257 C361.097285,24.2560257 367.231318,32.9584132 373.139238,36.1163885 C378.564355,39.01629 382.827695,43.2774505 385.72908,48.6997947 C388.771648,54.3859951 390.05598,60.2817614 390.146942,70.4563222 L390.152174,71.6495303 L390.152174,82.8254316 C390.152174,83.8688911 390.140057,84.8672866 390.115805,85.8241322 L390.095339,86.5340307 L388.197782,86.4726414 C388.22756,85.5531643 388.245431,84.5926279 388.251389,83.5875991 L388.253623,82.8254316 L388.253623,71.6495303 L388.248649,70.4886111 C388.162169,60.5942811 386.941239,54.9888929 384.054913,49.5946914 C381.330473,44.5030355 377.338143,40.5127472 372.243884,37.7896998 C366.743136,34.8493714 361.022888,33.6382236 350.763369,33.5943747 L42.8222349,33.5931355 C32.1930485,33.5931355 26.3606522,34.7938935 20.7561164,37.7896998 C15.6618565,40.5127472 11.6695274,44.5030355 8.94508739,49.5946914 C6.00325515,55.0926276 4.79148797,60.8099511 4.74761657,71.0642252 L4.74637681,82.8254316 C4.74637681,83.852179 4.75827597,84.834241 4.78203424,85.7739688 L4.80207589,86.4708637 L2.90451449,86.5321151 C2.87428732,85.596638 2.85614304,84.619796 2.84782609,83.5991589 L2.84782609,82.8254316 L2.84782609,71.6495303 C2.84782609,60.7355919 4.11132991,54.6046951 7.27092031,48.6997947 C10.1723049,43.2774505 14.4356446,39.01629 19.8607621,36.1163885 C25.6592765,33.0168943 31.6756059,24.3034481 42.2204893,24.2573289 L350.177765,24.2560257 Z" id="Path" fill="url(#linearGradient-12)" fill-rule="nonzero" opacity="0.402483259" filter="url(#filter-13)"></path>
            <path d="M350.177765,31.6955553 C360.895072,31.6955553 369.153718,36.6375212 380.577139,48.9498666 L390.712667,72.8592707 C379.442767,60.9145261 371.229526,55.9943782 360.264002,55.8162468 L33.379809,55.811213 C22.3057785,55.811213 14.102197,60.5101619 2.96506538,72.19064 L11.7771368,49.6546797 C23.3225559,37.0633422 31.594698,31.8882034 42.2184082,31.7008496 L350.177765,31.6955553 Z" id="Path" fill="url(#radialGradient-14)" fill-rule="nonzero" filter="url(#filter-15)"></path>
            <g id="Dock">
                <use fill="black" fill-opacity="1" filter="url(#filter-18)" xlink:href="#path-17"></use>
                <use fill="color(display-p3 0.141 0.141 0.141)" fill-rule="evenodd" xlink:href="#path-17"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-19)" xlink:href="#path-17"></use>
                <path stroke="url(#linearGradient-16)" stroke-width="1.89855072" d="M370.225472,47.1745663 C376.57877,50.5723472 381.570551,55.5641283 384.968332,61.9174261 C388.812856,69.1060606 390.152174,76.041618 390.152174,91.616661 L390.152174,179.803931 L2.84782609,179.803931 L2.84782609,91.616661 C2.84782609,76.041618 4.18714401,69.1060606 8.03166779,61.9174261 C11.4294486,55.5641283 16.4212298,50.5723472 22.7745276,47.1745663 C29.963162,43.3300426 36.8987195,41.9907246 52.4737625,41.9907246 L340.526238,41.9907246 C356.101281,41.9907246 363.036838,43.3300426 370.225472,47.1745663 Z"></path>
            </g>
        </g>
    </g>
</svg>`,Ie=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/dock/cutaway</title>
    <defs>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-1">
            <stop stop-color="color(display-p3 0.180 0.180 0.180)" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.160 0.160 0.160)" offset="100%"></stop>
        </linearGradient>
        <path d="M59.4274625,69.8283868 L337.603307,69.8283868 C349.04712,69.8283868 356.673642,71.7038568 363.258724,75.2255974 C369.843807,78.747338 375.011818,83.9153492 378.533559,90.5004316 C382.055299,97.0855139 383.930769,104.712036 383.930769,116.155849 L383.930769,122.118208 C383.930769,133.562021 382.055299,141.188543 378.533559,147.773625 C375.011818,154.358708 369.843807,159.526719 363.258724,163.048459 C356.673642,166.5702 349.04712,168.44567 337.603307,168.44567 L59.4274625,168.44567 C47.9836494,168.44567 40.3571271,166.5702 33.7720447,163.048459 C27.1869624,159.526719 22.0189512,154.358708 18.4972106,147.773625 C14.97547,141.188543 13.1,133.562021 13.1,122.118208 L13.1,116.155849 C13.1,104.712036 14.97547,97.0855139 18.4972106,90.5004316 C22.0189512,83.9153492 27.1869624,78.747338 33.7720447,75.2255974 C40.3571271,71.7038568 47.9836494,69.8283868 59.4274625,69.8283868 Z" id="path-2"></path>
        <filter x="-6.9%" y="-16.8%" width="113.8%" height="151.8%" filterUnits="objectBoundingBox" id="filter-3">
            <feMorphology radius="3.02307692" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="3" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="1" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.166083916 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="3.02307692" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="0" dy="9" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="6" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <rect id="path-4" x="0" y="5.68777587" width="393" height="166.841426"></rect>
        <filter x="-10.6%" y="-26.1%" width="121.1%" height="149.7%" filterUnits="objectBoundingBox" id="filter-5">
            <feMorphology radius="1.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="-2" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="12" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.289963942 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feOffset dx="0" dy="-4" in="SourceAlpha" result="shadowOffsetOuter2"></feOffset>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowOffsetOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <filter x="-12.6%" y="-30.9%" width="125.2%" height="159.3%" filterUnits="objectBoundingBox" id="filter-6">
            <feGaussianBlur stdDeviation="9" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="8" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feGaussianBlur stdDeviation="15.5" in="SourceAlpha" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="0" dy="14" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
            </feMerge>
        </filter>
        <linearGradient x1="100%" y1="50%" x2="0%" y2="50%" id="linearGradient-7">
            <stop stop-color="color(display-p3 0.933 0.933 0.933)" stop-opacity="0.0494427448" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.380381337" offset="49.7096706%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-8">
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.0466291521" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.109812063" offset="100%"></stop>
        </linearGradient>
        <path d="M61.4845184,42.9393571 L331.515482,42.9393571 C351.574653,42.9393571 358.848594,45.0279334 366.181927,48.949843 C373.51526,52.8717526 379.270503,58.6269955 383.192413,65.9603288 C387.114322,73.2936622 389.202899,80.5676025 389.202899,100.626774 L389.202899,176 L389.202899,176 L3.79710145,176 L3.79710145,100.626774 C3.79710145,80.5676025 5.8856777,73.2936622 9.80758728,65.9603288 C13.7294969,58.6269955 19.4847398,52.8717526 26.8180731,48.949843 C34.1514065,45.0279334 41.4253468,42.9393571 61.4845184,42.9393571 Z" id="path-9"></path>
        <filter x="-4.5%" y="-18.3%" width="109.0%" height="136.7%" filterUnits="objectBoundingBox" id="filter-10">
            <feMorphology radius="1.89855072" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="7" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="4" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.155966938   0 0 0 0 0.155966938   0 0 0 0 0.155966938  0 0 0 0.850661058 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="1.89855072" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="0" dy="-7" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="4" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.0526660839 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <filter x="-3.7%" y="-16.1%" width="107.5%" height="132.2%" filterUnits="objectBoundingBox" id="filter-11">
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="-3" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.0430506993 0" type="matrix" in="shadowInnerInner1" result="shadowMatrixInner1"></feColorMatrix>
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner2"></feGaussianBlur>
            <feOffset dx="0" dy="3" in="shadowBlurInner2" result="shadowOffsetInner2"></feOffset>
            <feComposite in="shadowOffsetInner2" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.5 0" type="matrix" in="shadowInnerInner2" result="shadowMatrixInner2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixInner1"></feMergeNode>
                <feMergeNode in="shadowMatrixInner2"></feMergeNode>
            </feMerge>
        </filter>
    </defs>
    <g id="14P/large/dock/cutaway" stroke="none" fill="none" fill-rule="evenodd" stroke-width="1">
        <g id="Group" transform="translate(0, 680)">
            <g id="Rectangle">
                <use fill="black" fill-opacity="1" filter="url(#filter-3)" xlink:href="#path-2"></use>
                <path stroke="url(#linearGradient-1)" stroke-width="3.02307692" d="M363.971564,73.8927029 C370.82006,77.5553185 376.203838,82.9390959 379.866453,89.7875918 C383.690381,96.9377156 385.442308,104.95505 385.442308,116.155849 L385.442308,122.118208 C385.442308,133.319007 383.690381,141.336341 379.866453,148.486465 C376.203838,155.334961 370.82006,160.718738 363.971564,164.381354 C356.82144,168.205282 348.804106,169.957208 337.603307,169.957208 L59.4274625,169.957208 C48.2266628,169.957208 40.2093288,168.205282 33.0592049,164.381354 C26.210709,160.718738 20.8269317,155.334961 17.164316,148.486465 C13.3403879,141.336341 11.5884615,133.319007 11.5884615,122.118208 L11.5884615,116.155849 C11.5884615,104.95505 13.3403879,96.9377156 17.164316,89.7875918 C20.8269317,82.9390959 26.210709,77.5553185 33.0592049,73.8927029 C40.2093288,70.0687748 48.2266628,68.3168484 59.4274625,68.3168484 L337.603307,68.3168484 C348.804106,68.3168484 356.82144,70.0687748 363.971564,73.8927029 Z" fill="color(display-p3 0.141 0.141 0.141)" fill-rule="evenodd"></path>
            </g>
            <g id="Rectangle">
                <use fill="black" fill-opacity="1" filter="url(#filter-5)" xlink:href="#path-4"></use>
                <use fill="color(display-p3 0.240 0.240 0.240)" fill-rule="evenodd" xlink:href="#path-4"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-6)" xlink:href="#path-4"></use>
            </g>
            <rect id="Rectangle" fill="url(#linearGradient-7)" x="0" y="0" width="393" height="1.89592529"></rect>
            <g id="Dock">
                <use fill="black" fill-opacity="1" filter="url(#filter-10)" xlink:href="#path-9"></use>
                <use fill="color(display-p3 0.141 0.141 0.141)" fill-rule="evenodd" xlink:href="#path-9"></use>
                <use fill="black" fill-opacity="1" filter="url(#filter-11)" xlink:href="#path-9"></use>
                <path stroke="url(#linearGradient-8)" stroke-width="1.89855072" d="M366.629604,48.1127594 C374.128366,52.1231413 380.019114,58.0138895 384.029496,65.5126516 C388.570221,74.0030689 390.152174,82.195093 390.152174,100.626774 L390.152174,176.949275 L2.84782609,176.949275 L2.84782609,100.626774 C2.84782609,82.195093 4.42977892,74.0030689 8.97050374,65.5126516 C12.9808856,58.0138895 18.8716338,52.1231413 26.3703959,48.1127594 C34.8608132,43.5720346 43.0528373,41.9900818 61.4845184,41.9900818 L331.515482,41.9900818 C349.947163,41.9900818 358.139187,43.5720346 366.629604,48.1127594 Z"></path>
            </g>
        </g>
    </g>
</svg>`,Le=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/dock/separator</title>
    <defs>
        <rect id="path-1" x="0" y="682" width="393" height="4"></rect>
        <filter x="-6.5%" y="-487.5%" width="113.0%" height="1375.0%" filterUnits="objectBoundingBox" id="filter-2">
            <feMorphology radius="2" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="6" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="5.5" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.25 0" type="matrix" in="shadowBlurOuter1"></feColorMatrix>
        </filter>
        <rect id="path-3" x="0" y="-147.312224" width="393" height="151"></rect>
        <rect id="path-5" x="0" y="0" width="393" height="4"></rect>
        <filter x="-22.0%" y="-2512.5%" width="144.0%" height="4425.0%" filterUnits="objectBoundingBox" id="filter-6">
            <feMorphology radius="1.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="-14" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="25" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.289963942 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="2" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="0" dy="6" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="5.5" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feComposite in="shadowBlurOuter2" in2="SourceAlpha" operator="out" result="shadowBlurOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.25 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
        <linearGradient x1="100%" y1="50%" x2="0%" y2="50%" id="linearGradient-7">
            <stop stop-color="color(display-p3 0.933 0.933 0.933)" stop-opacity="0.0494427448" offset="0%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0.380381337" offset="49.7096706%"></stop>
            <stop stop-color="color(display-p3 1.000 1.000 1.000)" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
    </defs>
    <g id="14P/large/dock/separator" stroke="none" fill="none">
        <rect id="Rectangle" fill-opacity="0.2" fill="color(display-p3 0.240 0.240 0.240)" fill-rule="evenodd" x="0" y="685.687776" width="393" height="166.841426"></rect>
        <g id="Rectangle-2">
            <use fill="black" fill-opacity="1" filter="url(#filter-2)" xlink:href="#path-1"></use>
            <use fill-opacity="0" fill="color(display-p3 0.000 0.000 0.000)" fill-rule="evenodd" xlink:href="#path-1"></use>
        </g>
        <g id="Group" stroke-width="1" fill-rule="evenodd" transform="translate(0, 680)">
            <g transform="translate(0, 2)">
                <mask id="mask-4" fill="white">
                    <use xlink:href="#path-3" transform="translate(196.5, -71.8122) scale(1, -1) translate(-196.5, 71.8122)"></use>
                </mask>
                <g id="Rectangle" transform="translate(196.5, -71.8122) scale(1, -1) translate(-196.5, 71.8122)"></g>
                <g id="Rectangle-2" mask="url(#mask-4)">
                    <use fill="black" fill-opacity="1" filter="url(#filter-6)" xlink:href="#path-5"></use>
                    <use fill-opacity="0.5" fill="color(display-p3 0.000 0.000 0.000)" fill-rule="evenodd" xlink:href="#path-5"></use>
                </g>
            </g>
            <rect id="Rectangle" fill="url(#linearGradient-7)" x="0" y="7.86037901e-14" width="393" height="1.89592529"></rect>
        </g>
    </g>
</svg>`,Re=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/icons/big/1</title>
    <defs>
        <path d="M43.7414922,82 L69.7585078,82 C78.3616637,82 81.4813759,82.8957671 84.626561,84.5778306 C87.7717462,86.259894 90.240106,88.7282538 91.9221694,91.873439 C93.6042329,95.0186241 94.5,98.1383363 94.5,106.741492 L94.5,132.758508 C94.5,141.361664 93.6042329,144.481376 91.9221694,147.626561 C90.240106,150.771746 87.7717462,153.240106 84.626561,154.922169 C81.4813759,156.604233 78.3616637,157.5 69.7585078,157.5 L43.7414922,157.5 C35.1383363,157.5 32.0186241,156.604233 28.873439,154.922169 C25.7282538,153.240106 23.259894,150.771746 21.5778306,147.626561 C19.8957671,144.481376 19,141.361664 19,132.758508 L19,106.741492 C19,98.1383363 19.8957671,95.0186241 21.5778306,91.873439 C23.259894,88.7282538 25.7282538,86.259894 28.873439,84.5778306 C32.0186241,82.8957671 35.1383363,82 43.7414922,82 Z" id="path-1"></path>
        <filter x="-112.6%" y="-86.1%" width="325.2%" height="325.2%" filterUnits="objectBoundingBox" id="filter-2">
            <feOffset dx="0" dy="20" in="SourceAlpha" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="25" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.3 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feOffset dx="0" dy="20" in="SourceAlpha" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="25" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.3 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feOffset dx="0" dy="10" in="SourceAlpha" result="shadowOffsetOuter3"></feOffset>
            <feGaussianBlur stdDeviation="15" in="shadowOffsetOuter3" result="shadowBlurOuter3"></feGaussianBlur>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.15 0" type="matrix" in="shadowBlurOuter3" result="shadowMatrixOuter3"></feColorMatrix>
            <feOffset dx="0" dy="10" in="SourceAlpha" result="shadowOffsetOuter4"></feOffset>
            <feGaussianBlur stdDeviation="15" in="shadowOffsetOuter4" result="shadowBlurOuter4"></feGaussianBlur>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.15 0" type="matrix" in="shadowBlurOuter4" result="shadowMatrixOuter4"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter3"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter4"></feMergeNode>
            </feMerge>
        </filter>
    </defs>
    <g id="14P/large/icons/big/1" stroke="none" fill="none" fill-opacity="1">
        <g id="icon" fill="black">
            <use filter="url(#filter-2)" xlink:href="#path-1"></use>
        </g>
    </g>
</svg>`,ze=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/icons/default/1</title>
    <defs>
        <path d="M43.7414922,82 L69.7585078,82 C78.3616637,82 81.4813759,82.8957671 84.626561,84.5778306 C87.7717462,86.259894 90.240106,88.7282538 91.9221694,91.873439 C93.6042329,95.0186241 94.5,98.1383363 94.5,106.741492 L94.5,132.758508 C94.5,141.361664 93.6042329,144.481376 91.9221694,147.626561 C90.240106,150.771746 87.7717462,153.240106 84.626561,154.922169 C81.4813759,156.604233 78.3616637,157.5 69.7585078,157.5 L43.7414922,157.5 C35.1383363,157.5 32.0186241,156.604233 28.873439,154.922169 C25.7282538,153.240106 23.259894,150.771746 21.5778306,147.626561 C19.8957671,144.481376 19,141.361664 19,132.758508 L19,106.741492 C19,98.1383363 19.8957671,95.0186241 21.5778306,91.873439 C23.259894,88.7282538 25.7282538,86.259894 28.873439,84.5778306 C32.0186241,82.8957671 35.1383363,82 43.7414922,82 Z" id="path-1"></path>
        <filter x="-37.1%" y="-26.5%" width="174.2%" height="174.2%" filterUnits="objectBoundingBox" id="filter-2">
            <feOffset dx="0" dy="8" in="SourceAlpha" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="8" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.35 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feOffset dx="0" dy="2" in="SourceAlpha" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="2" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.35 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
            </feMerge>
        </filter>
    </defs>
    <g id="14P/large/icons/default/1" stroke="none" fill="none" fill-opacity="1">
        <g id="icon" fill="black">
            <use filter="url(#filter-2)" xlink:href="#path-1"></use>
        </g>
    </g>
</svg>`,Be=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/icons/depths/1</title>
    <defs>
        <path d="M43.7414922,82 L69.7585078,82 C78.3616637,82 81.4813759,82.8957671 84.626561,84.5778306 C87.7717462,86.259894 90.240106,88.7282538 91.9221694,91.873439 C93.6042329,95.0186241 94.5,98.1383363 94.5,106.741492 L94.5,132.758508 C94.5,141.361664 93.6042329,144.481376 91.9221694,147.626561 C90.240106,150.771746 87.7717462,153.240106 84.626561,154.922169 C81.4813759,156.604233 78.3616637,157.5 69.7585078,157.5 L43.7414922,157.5 C35.1383363,157.5 32.0186241,156.604233 28.873439,154.922169 C25.7282538,153.240106 23.259894,150.771746 21.5778306,147.626561 C19.8957671,144.481376 19,141.361664 19,132.758508 L19,106.741492 C19,98.1383363 19.8957671,95.0186241 21.5778306,91.873439 C23.259894,88.7282538 25.7282538,86.259894 28.873439,84.5778306 C32.0186241,82.8957671 35.1383363,82 43.7414922,82 Z" id="path-1"></path>
        <filter x="-55.6%" y="-21.2%" width="178.1%" height="176.8%" filterUnits="objectBoundingBox" id="filter-2">
            <feMorphology radius="3.5" operator="erode" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="-13" dy="13" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="11" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.519121503 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feOffset dx="-3" dy="3" in="SourceAlpha" result="shadowOffsetOuter2"></feOffset>
            <feGaussianBlur stdDeviation="2" in="shadowOffsetOuter2" result="shadowBlurOuter2"></feGaussianBlur>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.0762128497 0" type="matrix" in="shadowBlurOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feOffset dx="-1" dy="2" in="SourceAlpha" result="shadowOffsetOuter3"></feOffset>
            <feGaussianBlur stdDeviation="2" in="shadowOffsetOuter3" result="shadowBlurOuter3"></feGaussianBlur>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.158571897 0" type="matrix" in="shadowBlurOuter3" result="shadowMatrixOuter3"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter3"></feMergeNode>
            </feMerge>
        </filter>
    </defs>
    <g id="14P/large/icons/depths/1" stroke="none" fill="none" fill-opacity="1">
        <g id="icon" fill="black">
            <use filter="url(#filter-2)" xlink:href="#path-1"></use>
        </g>
    </g>
</svg>`,Ve=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/icons/far/1</title>
    <defs>
        <path d="M43.7414922,82 L69.7585078,82 C78.3616637,82 81.4813759,82.8957671 84.626561,84.5778306 C87.7717462,86.259894 90.240106,88.7282538 91.9221694,91.873439 C93.6042329,95.0186241 94.5,98.1383363 94.5,106.741492 L94.5,132.758508 C94.5,141.361664 93.6042329,144.481376 91.9221694,147.626561 C90.240106,150.771746 87.7717462,153.240106 84.626561,154.922169 C81.4813759,156.604233 78.3616637,157.5 69.7585078,157.5 L43.7414922,157.5 C35.1383363,157.5 32.0186241,156.604233 28.873439,154.922169 C25.7282538,153.240106 23.259894,150.771746 21.5778306,147.626561 C19.8957671,144.481376 19,141.361664 19,132.758508 L19,106.741492 C19,98.1383363 19.8957671,95.0186241 21.5778306,91.873439 C23.259894,88.7282538 25.7282538,86.259894 28.873439,84.5778306 C32.0186241,82.8957671 35.1383363,82 43.7414922,82 Z" id="path-1"></path>
        <filter x="-39.7%" y="-23.8%" width="179.5%" height="179.5%" filterUnits="objectBoundingBox" id="filter-2">
            <feOffset dx="0" dy="12" in="SourceAlpha" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="8" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.382074956 0" type="matrix" in="shadowBlurOuter1"></feColorMatrix>
        </filter>
    </defs>
    <g id="14P/large/icons/far/1" stroke="none" fill="none" fill-opacity="1">
        <g id="icon" fill="black">
            <use filter="url(#filter-2)" xlink:href="#path-1"></use>
        </g>
    </g>
</svg>`,He=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/icons/raised/1</title>
    <defs>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-1">
            <stop stop-color="color(display-p3 0.000 0.000 0.000)" stop-opacity="0.399475524" offset="0%"></stop>
            <stop stop-color="color(display-p3 0.000 0.000 0.000)" stop-opacity="0.829381556" offset="100%"></stop>
        </linearGradient>
        <path d="M43.7414922,82 L69.7585078,82 C78.3616637,82 81.4813759,82.8957671 84.626561,84.5778306 C87.7717462,86.259894 90.240106,88.7282538 91.9221694,91.873439 C93.6042329,95.0186241 94.5,98.1383363 94.5,106.741492 L94.5,132.758508 C94.5,141.361664 93.6042329,144.481376 91.9221694,147.626561 C90.240106,150.771746 87.7717462,153.240106 84.626561,154.922169 C81.4813759,156.604233 78.3616637,157.5 69.7585078,157.5 L43.7414922,157.5 C35.1383363,157.5 32.0186241,156.604233 28.873439,154.922169 C25.7282538,153.240106 23.259894,150.771746 21.5778306,147.626561 C19.8957671,144.481376 19,141.361664 19,132.758508 L19,106.741492 C19,98.1383363 19.8957671,95.0186241 21.5778306,91.873439 C23.259894,88.7282538 25.7282538,86.259894 28.873439,84.5778306 C32.0186241,82.8957671 35.1383363,82 43.7414922,82 Z" id="path-2"></path>
        <filter x="-25.8%" y="-19.2%" width="151.7%" height="153.0%" filterUnits="objectBoundingBox" id="filter-3">
            <feMorphology radius="2.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter1"></feMorphology>
            <feOffset dx="0" dy="6" in="shadowSpreadOuter1" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="3" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feComposite in="shadowBlurOuter1" in2="SourceAlpha" operator="out" result="shadowBlurOuter1"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.382074956 0" type="matrix" in="shadowBlurOuter1" result="shadowMatrixOuter1"></feColorMatrix>
            <feMorphology radius="2.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter2"></feMorphology>
            <feOffset dx="0" dy="-1" in="shadowSpreadOuter2" result="shadowOffsetOuter2"></feOffset>
            <feComposite in="shadowOffsetOuter2" in2="SourceAlpha" operator="out" result="shadowOffsetOuter2"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.173322771 0" type="matrix" in="shadowOffsetOuter2" result="shadowMatrixOuter2"></feColorMatrix>
            <feMorphology radius="3.5" operator="dilate" in="SourceAlpha" result="shadowSpreadOuter3"></feMorphology>
            <feOffset dx="0" dy="2" in="shadowSpreadOuter3" result="shadowOffsetOuter3"></feOffset>
            <feComposite in="shadowOffsetOuter3" in2="SourceAlpha" operator="out" result="shadowOffsetOuter3"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.13794799 0" type="matrix" in="shadowOffsetOuter3" result="shadowMatrixOuter3"></feColorMatrix>
            <feMerge>
                <feMergeNode in="shadowMatrixOuter1"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter2"></feMergeNode>
                <feMergeNode in="shadowMatrixOuter3"></feMergeNode>
            </feMerge>
        </filter>
    </defs>
    <g id="icon" stroke="none" fill="none">
        <use fill="black" fill-opacity="1" filter="url(#filter-3)" xlink:href="#path-2"></use>
        <use fill-opacity="0.5" fill="url(#linearGradient-1)" fill-rule="evenodd" xlink:href="#path-2"></use>
    </g>
</svg>`,Ue=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/icons/short/1</title>
    <defs>
        <path d="M43.7414922,82 L69.7585078,82 C78.3616637,82 81.4813759,82.8957671 84.626561,84.5778306 C87.7717462,86.259894 90.240106,88.7282538 91.9221694,91.873439 C93.6042329,95.0186241 94.5,98.1383363 94.5,106.741492 L94.5,132.758508 C94.5,141.361664 93.6042329,144.481376 91.9221694,147.626561 C90.240106,150.771746 87.7717462,153.240106 84.626561,154.922169 C81.4813759,156.604233 78.3616637,157.5 69.7585078,157.5 L43.7414922,157.5 C35.1383363,157.5 32.0186241,156.604233 28.873439,154.922169 C25.7282538,153.240106 23.259894,150.771746 21.5778306,147.626561 C19.8957671,144.481376 19,141.361664 19,132.758508 L19,106.741492 C19,98.1383363 19.8957671,95.0186241 21.5778306,91.873439 C23.259894,88.7282538 25.7282538,86.259894 28.873439,84.5778306 C32.0186241,82.8957671 35.1383363,82 43.7414922,82 Z" id="path-1"></path>
        <filter x="-11.9%" y="-7.9%" width="123.8%" height="123.8%" filterUnits="objectBoundingBox" id="filter-2">
            <feOffset dx="0" dy="3" in="SourceAlpha" result="shadowOffsetOuter1"></feOffset>
            <feGaussianBlur stdDeviation="2.5" in="shadowOffsetOuter1" result="shadowBlurOuter1"></feGaussianBlur>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.382074956 0" type="matrix" in="shadowBlurOuter1"></feColorMatrix>
        </filter>
    </defs>
    <g id="14P/large/icons/short/1" stroke="none" fill="none" fill-opacity="1">
        <g id="icon" fill="black">
            <use filter="url(#filter-2)" xlink:href="#path-1"></use>
        </g>
    </g>
</svg>`,We=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/large/1/big</title>
    <g id="14P/large/widgets/large/1/big" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,82.1 L338.577413,82.1 C351.103251,82.1 355.645423,83.4041998 360.224682,85.8532145 C364.803941,88.3022291 368.397771,91.8960586 370.846786,96.4753179 C373.2958,101.054577 374.6,105.596749 374.6,118.122587 L374.6,400.277413 C374.6,412.803251 373.2958,417.345423 370.846786,421.924682 C368.397771,426.503941 364.803941,430.097771 360.224682,432.546786 C355.645423,434.9958 351.103251,436.3 338.577413,436.3 L55.6225871,436.3 C43.0967488,436.3 38.5545771,434.9958 33.9753179,432.546786 C29.3960586,430.097771 25.8022291,426.503941 23.3532145,421.924682 C20.9041998,417.345423 19.6,412.803251 19.6,400.277413 L19.6,118.122587 C19.6,105.596749 20.9041998,101.054577 23.3532145,96.4753179 C25.8022291,91.8960586 29.3960586,88.3022291 33.9753179,85.8532145 C38.5545771,83.4041998 43.0967488,82.1 55.6225871,82.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,Ge=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/large/1/default</title>
    <g id="14P/large/widgets/large/1/default" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,82.1 L338.577413,82.1 C351.103251,82.1 355.645423,83.4041998 360.224682,85.8532145 C364.803941,88.3022291 368.397771,91.8960586 370.846786,96.4753179 C373.2958,101.054577 374.6,105.596749 374.6,118.122587 L374.6,400.277413 C374.6,412.803251 373.2958,417.345423 370.846786,421.924682 C368.397771,426.503941 364.803941,430.097771 360.224682,432.546786 C355.645423,434.9958 351.103251,436.3 338.577413,436.3 L55.6225871,436.3 C43.0967488,436.3 38.5545771,434.9958 33.9753179,432.546786 C29.3960586,430.097771 25.8022291,426.503941 23.3532145,421.924682 C20.9041998,417.345423 19.6,412.803251 19.6,400.277413 L19.6,118.122587 C19.6,105.596749 20.9041998,101.054577 23.3532145,96.4753179 C25.8022291,91.8960586 29.3960586,88.3022291 33.9753179,85.8532145 C38.5545771,83.4041998 43.0967488,82.1 55.6225871,82.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,Ke=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/large/1/depths</title>
    <g id="14P/large/widgets/large/1/depths" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,82.1 L338.577413,82.1 C351.103251,82.1 355.645423,83.4041998 360.224682,85.8532145 C364.803941,88.3022291 368.397771,91.8960586 370.846786,96.4753179 C373.2958,101.054577 374.6,105.596749 374.6,118.122587 L374.6,400.277413 C374.6,412.803251 373.2958,417.345423 370.846786,421.924682 C368.397771,426.503941 364.803941,430.097771 360.224682,432.546786 C355.645423,434.9958 351.103251,436.3 338.577413,436.3 L55.6225871,436.3 C43.0967488,436.3 38.5545771,434.9958 33.9753179,432.546786 C29.3960586,430.097771 25.8022291,426.503941 23.3532145,421.924682 C20.9041998,417.345423 19.6,412.803251 19.6,400.277413 L19.6,118.122587 C19.6,105.596749 20.9041998,101.054577 23.3532145,96.4753179 C25.8022291,91.8960586 29.3960586,88.3022291 33.9753179,85.8532145 C38.5545771,83.4041998 43.0967488,82.1 55.6225871,82.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,qe=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/large/1/far</title>
    <g id="14P/large/widgets/large/1/far" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,82.1 L338.577413,82.1 C351.103251,82.1 355.645423,83.4041998 360.224682,85.8532145 C364.803941,88.3022291 368.397771,91.8960586 370.846786,96.4753179 C373.2958,101.054577 374.6,105.596749 374.6,118.122587 L374.6,400.277413 C374.6,412.803251 373.2958,417.345423 370.846786,421.924682 C368.397771,426.503941 364.803941,430.097771 360.224682,432.546786 C355.645423,434.9958 351.103251,436.3 338.577413,436.3 L55.6225871,436.3 C43.0967488,436.3 38.5545771,434.9958 33.9753179,432.546786 C29.3960586,430.097771 25.8022291,426.503941 23.3532145,421.924682 C20.9041998,417.345423 19.6,412.803251 19.6,400.277413 L19.6,118.122587 C19.6,105.596749 20.9041998,101.054577 23.3532145,96.4753179 C25.8022291,91.8960586 29.3960586,88.3022291 33.9753179,85.8532145 C38.5545771,83.4041998 43.0967488,82.1 55.6225871,82.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,Je=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/large/1/raised</title>
    <g id="14P/large/widgets/large/1/raised" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,82.1 L338.577413,82.1 C351.103251,82.1 355.645423,83.4041998 360.224682,85.8532145 C364.803941,88.3022291 368.397771,91.8960586 370.846786,96.4753179 C373.2958,101.054577 374.6,105.596749 374.6,118.122587 L374.6,400.277413 C374.6,412.803251 373.2958,417.345423 370.846786,421.924682 C368.397771,426.503941 364.803941,430.097771 360.224682,432.546786 C355.645423,434.9958 351.103251,436.3 338.577413,436.3 L55.6225871,436.3 C43.0967488,436.3 38.5545771,434.9958 33.9753179,432.546786 C29.3960586,430.097771 25.8022291,426.503941 23.3532145,421.924682 C20.9041998,417.345423 19.6,412.803251 19.6,400.277413 L19.6,118.122587 C19.6,105.596749 20.9041998,101.054577 23.3532145,96.4753179 C25.8022291,91.8960586 29.3960586,88.3022291 33.9753179,85.8532145 C38.5545771,83.4041998 43.0967488,82.1 55.6225871,82.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,Ye=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/large/1/short</title>
    <g id="14P/large/widgets/large/1/short" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,82.1 L338.577413,82.1 C351.103251,82.1 355.645423,83.4041998 360.224682,85.8532145 C364.803941,88.3022291 368.397771,91.8960586 370.846786,96.4753179 C373.2958,101.054577 374.6,105.596749 374.6,118.122587 L374.6,400.277413 C374.6,412.803251 373.2958,417.345423 370.846786,421.924682 C368.397771,426.503941 364.803941,430.097771 360.224682,432.546786 C355.645423,434.9958 351.103251,436.3 338.577413,436.3 L55.6225871,436.3 C43.0967488,436.3 38.5545771,434.9958 33.9753179,432.546786 C29.3960586,430.097771 25.8022291,426.503941 23.3532145,421.924682 C20.9041998,417.345423 19.6,412.803251 19.6,400.277413 L19.6,118.122587 C19.6,105.596749 20.9041998,101.054577 23.3532145,96.4753179 C25.8022291,91.8960586 29.3960586,88.3022291 33.9753179,85.8532145 C38.5545771,83.4041998 43.0967488,82.1 55.6225871,82.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,Xe=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/large/2/big</title>
    <g id="14P/large/widgets/large/2/big" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,268.1 L338.577413,268.1 C351.103251,268.1 355.645423,269.4042 360.224682,271.853214 C364.803941,274.302229 368.397771,277.896059 370.846786,282.475318 C373.2958,287.054577 374.6,291.596749 374.6,304.122587 L374.6,586.277413 C374.6,598.803251 373.2958,603.345423 370.846786,607.924682 C368.397771,612.503941 364.803941,616.097771 360.224682,618.546786 C355.645423,620.9958 351.103251,622.3 338.577413,622.3 L55.6225871,622.3 C43.0967488,622.3 38.5545771,620.9958 33.9753179,618.546786 C29.3960586,616.097771 25.8022291,612.503941 23.3532145,607.924682 C20.9041998,603.345423 19.6,598.803251 19.6,586.277413 L19.6,304.122587 C19.6,291.596749 20.9041998,287.054577 23.3532145,282.475318 C25.8022291,277.896059 29.3960586,274.302229 33.9753179,271.853214 C38.5545771,269.4042 43.0967488,268.1 55.6225871,268.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,Ze=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/large/2/default</title>
    <g id="14P/large/widgets/large/2/default" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,268.1 L338.577413,268.1 C351.103251,268.1 355.645423,269.4042 360.224682,271.853214 C364.803941,274.302229 368.397771,277.896059 370.846786,282.475318 C373.2958,287.054577 374.6,291.596749 374.6,304.122587 L374.6,586.277413 C374.6,598.803251 373.2958,603.345423 370.846786,607.924682 C368.397771,612.503941 364.803941,616.097771 360.224682,618.546786 C355.645423,620.9958 351.103251,622.3 338.577413,622.3 L55.6225871,622.3 C43.0967488,622.3 38.5545771,620.9958 33.9753179,618.546786 C29.3960586,616.097771 25.8022291,612.503941 23.3532145,607.924682 C20.9041998,603.345423 19.6,598.803251 19.6,586.277413 L19.6,304.122587 C19.6,291.596749 20.9041998,287.054577 23.3532145,282.475318 C25.8022291,277.896059 29.3960586,274.302229 33.9753179,271.853214 C38.5545771,269.4042 43.0967488,268.1 55.6225871,268.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,Qe=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/large/2/depths</title>
    <g id="14P/large/widgets/large/2/depths" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,268.1 L338.577413,268.1 C351.103251,268.1 355.645423,269.4042 360.224682,271.853214 C364.803941,274.302229 368.397771,277.896059 370.846786,282.475318 C373.2958,287.054577 374.6,291.596749 374.6,304.122587 L374.6,586.277413 C374.6,598.803251 373.2958,603.345423 370.846786,607.924682 C368.397771,612.503941 364.803941,616.097771 360.224682,618.546786 C355.645423,620.9958 351.103251,622.3 338.577413,622.3 L55.6225871,622.3 C43.0967488,622.3 38.5545771,620.9958 33.9753179,618.546786 C29.3960586,616.097771 25.8022291,612.503941 23.3532145,607.924682 C20.9041998,603.345423 19.6,598.803251 19.6,586.277413 L19.6,304.122587 C19.6,291.596749 20.9041998,287.054577 23.3532145,282.475318 C25.8022291,277.896059 29.3960586,274.302229 33.9753179,271.853214 C38.5545771,269.4042 43.0967488,268.1 55.6225871,268.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,$e=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/large/2/far</title>
    <g id="14P/large/widgets/large/2/far" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,268.1 L338.577413,268.1 C351.103251,268.1 355.645423,269.4042 360.224682,271.853214 C364.803941,274.302229 368.397771,277.896059 370.846786,282.475318 C373.2958,287.054577 374.6,291.596749 374.6,304.122587 L374.6,586.277413 C374.6,598.803251 373.2958,603.345423 370.846786,607.924682 C368.397771,612.503941 364.803941,616.097771 360.224682,618.546786 C355.645423,620.9958 351.103251,622.3 338.577413,622.3 L55.6225871,622.3 C43.0967488,622.3 38.5545771,620.9958 33.9753179,618.546786 C29.3960586,616.097771 25.8022291,612.503941 23.3532145,607.924682 C20.9041998,603.345423 19.6,598.803251 19.6,586.277413 L19.6,304.122587 C19.6,291.596749 20.9041998,287.054577 23.3532145,282.475318 C25.8022291,277.896059 29.3960586,274.302229 33.9753179,271.853214 C38.5545771,269.4042 43.0967488,268.1 55.6225871,268.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,et=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/large/2/raised</title>
    <g id="14P/large/widgets/large/2/raised" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,268.1 L338.577413,268.1 C351.103251,268.1 355.645423,269.4042 360.224682,271.853214 C364.803941,274.302229 368.397771,277.896059 370.846786,282.475318 C373.2958,287.054577 374.6,291.596749 374.6,304.122587 L374.6,586.277413 C374.6,598.803251 373.2958,603.345423 370.846786,607.924682 C368.397771,612.503941 364.803941,616.097771 360.224682,618.546786 C355.645423,620.9958 351.103251,622.3 338.577413,622.3 L55.6225871,622.3 C43.0967488,622.3 38.5545771,620.9958 33.9753179,618.546786 C29.3960586,616.097771 25.8022291,612.503941 23.3532145,607.924682 C20.9041998,603.345423 19.6,598.803251 19.6,586.277413 L19.6,304.122587 C19.6,291.596749 20.9041998,287.054577 23.3532145,282.475318 C25.8022291,277.896059 29.3960586,274.302229 33.9753179,271.853214 C38.5545771,269.4042 43.0967488,268.1 55.6225871,268.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,tt=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/large/2/short</title>
    <g id="14P/large/widgets/large/2/short" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,268.1 L338.577413,268.1 C351.103251,268.1 355.645423,269.4042 360.224682,271.853214 C364.803941,274.302229 368.397771,277.896059 370.846786,282.475318 C373.2958,287.054577 374.6,291.596749 374.6,304.122587 L374.6,586.277413 C374.6,598.803251 373.2958,603.345423 370.846786,607.924682 C368.397771,612.503941 364.803941,616.097771 360.224682,618.546786 C355.645423,620.9958 351.103251,622.3 338.577413,622.3 L55.6225871,622.3 C43.0967488,622.3 38.5545771,620.9958 33.9753179,618.546786 C29.3960586,616.097771 25.8022291,612.503941 23.3532145,607.924682 C20.9041998,603.345423 19.6,598.803251 19.6,586.277413 L19.6,304.122587 C19.6,291.596749 20.9041998,287.054577 23.3532145,282.475318 C25.8022291,277.896059 29.3960586,274.302229 33.9753179,271.853214 C38.5545771,269.4042 43.0967488,268.1 55.6225871,268.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,nt=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/medium/1/big</title>
    <g id="14P/large/widgets/medium/1/big" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,82.1 L338.377413,82.1 C350.903251,82.1 355.445423,83.4041998 360.024682,85.8532145 C364.603941,88.3022291 368.197771,91.8960586 370.646786,96.4753179 C373.0958,101.054577 374.4,105.596749 374.4,118.122587 L374.4,214.277413 C374.4,226.803251 373.0958,231.345423 370.646786,235.924682 C368.197771,240.503941 364.603941,244.097771 360.024682,246.546786 C355.445423,248.9958 350.903251,250.3 338.377413,250.3 L55.6225871,250.3 C43.0967488,250.3 38.5545771,248.9958 33.9753179,246.546786 C29.3960586,244.097771 25.8022291,240.503941 23.3532145,235.924682 C20.9041998,231.345423 19.6,226.803251 19.6,214.277413 L19.6,118.122587 C19.6,105.596749 20.9041998,101.054577 23.3532145,96.4753179 C25.8022291,91.8960586 29.3960586,88.3022291 33.9753179,85.8532145 C38.5545771,83.4041998 43.0967488,82.1 55.6225871,82.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,rt=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/medium/1/default</title>
    <g id="14P/large/widgets/medium/1/default" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,82.1 L338.377413,82.1 C350.903251,82.1 355.445423,83.4041998 360.024682,85.8532145 C364.603941,88.3022291 368.197771,91.8960586 370.646786,96.4753179 C373.0958,101.054577 374.4,105.596749 374.4,118.122587 L374.4,214.277413 C374.4,226.803251 373.0958,231.345423 370.646786,235.924682 C368.197771,240.503941 364.603941,244.097771 360.024682,246.546786 C355.445423,248.9958 350.903251,250.3 338.377413,250.3 L55.6225871,250.3 C43.0967488,250.3 38.5545771,248.9958 33.9753179,246.546786 C29.3960586,244.097771 25.8022291,240.503941 23.3532145,235.924682 C20.9041998,231.345423 19.6,226.803251 19.6,214.277413 L19.6,118.122587 C19.6,105.596749 20.9041998,101.054577 23.3532145,96.4753179 C25.8022291,91.8960586 29.3960586,88.3022291 33.9753179,85.8532145 C38.5545771,83.4041998 43.0967488,82.1 55.6225871,82.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,it=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/medium/1/depths</title>
    <g id="14P/large/widgets/medium/1/depths" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,82.1 L338.377413,82.1 C350.903251,82.1 355.445423,83.4041998 360.024682,85.8532145 C364.603941,88.3022291 368.197771,91.8960586 370.646786,96.4753179 C373.0958,101.054577 374.4,105.596749 374.4,118.122587 L374.4,214.277413 C374.4,226.803251 373.0958,231.345423 370.646786,235.924682 C368.197771,240.503941 364.603941,244.097771 360.024682,246.546786 C355.445423,248.9958 350.903251,250.3 338.377413,250.3 L55.6225871,250.3 C43.0967488,250.3 38.5545771,248.9958 33.9753179,246.546786 C29.3960586,244.097771 25.8022291,240.503941 23.3532145,235.924682 C20.9041998,231.345423 19.6,226.803251 19.6,214.277413 L19.6,118.122587 C19.6,105.596749 20.9041998,101.054577 23.3532145,96.4753179 C25.8022291,91.8960586 29.3960586,88.3022291 33.9753179,85.8532145 C38.5545771,83.4041998 43.0967488,82.1 55.6225871,82.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,at=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/medium/1/far</title>
    <g id="14P/large/widgets/medium/1/far" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,82.1 L338.377413,82.1 C350.903251,82.1 355.445423,83.4041998 360.024682,85.8532145 C364.603941,88.3022291 368.197771,91.8960586 370.646786,96.4753179 C373.0958,101.054577 374.4,105.596749 374.4,118.122587 L374.4,214.277413 C374.4,226.803251 373.0958,231.345423 370.646786,235.924682 C368.197771,240.503941 364.603941,244.097771 360.024682,246.546786 C355.445423,248.9958 350.903251,250.3 338.377413,250.3 L55.6225871,250.3 C43.0967488,250.3 38.5545771,248.9958 33.9753179,246.546786 C29.3960586,244.097771 25.8022291,240.503941 23.3532145,235.924682 C20.9041998,231.345423 19.6,226.803251 19.6,214.277413 L19.6,118.122587 C19.6,105.596749 20.9041998,101.054577 23.3532145,96.4753179 C25.8022291,91.8960586 29.3960586,88.3022291 33.9753179,85.8532145 C38.5545771,83.4041998 43.0967488,82.1 55.6225871,82.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,ot=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/medium/1/raised</title>
    <g id="14P/large/widgets/medium/1/raised" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,82.1 L338.377413,82.1 C350.903251,82.1 355.445423,83.4041998 360.024682,85.8532145 C364.603941,88.3022291 368.197771,91.8960586 370.646786,96.4753179 C373.0958,101.054577 374.4,105.596749 374.4,118.122587 L374.4,214.277413 C374.4,226.803251 373.0958,231.345423 370.646786,235.924682 C368.197771,240.503941 364.603941,244.097771 360.024682,246.546786 C355.445423,248.9958 350.903251,250.3 338.377413,250.3 L55.6225871,250.3 C43.0967488,250.3 38.5545771,248.9958 33.9753179,246.546786 C29.3960586,244.097771 25.8022291,240.503941 23.3532145,235.924682 C20.9041998,231.345423 19.6,226.803251 19.6,214.277413 L19.6,118.122587 C19.6,105.596749 20.9041998,101.054577 23.3532145,96.4753179 C25.8022291,91.8960586 29.3960586,88.3022291 33.9753179,85.8532145 C38.5545771,83.4041998 43.0967488,82.1 55.6225871,82.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,st=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/medium/1/short</title>
    <g id="14P/large/widgets/medium/1/short" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,82.1 L338.377413,82.1 C350.903251,82.1 355.445423,83.4041998 360.024682,85.8532145 C364.603941,88.3022291 368.197771,91.8960586 370.646786,96.4753179 C373.0958,101.054577 374.4,105.596749 374.4,118.122587 L374.4,214.277413 C374.4,226.803251 373.0958,231.345423 370.646786,235.924682 C368.197771,240.503941 364.603941,244.097771 360.024682,246.546786 C355.445423,248.9958 350.903251,250.3 338.377413,250.3 L55.6225871,250.3 C43.0967488,250.3 38.5545771,248.9958 33.9753179,246.546786 C29.3960586,244.097771 25.8022291,240.503941 23.3532145,235.924682 C20.9041998,231.345423 19.6,226.803251 19.6,214.277413 L19.6,118.122587 C19.6,105.596749 20.9041998,101.054577 23.3532145,96.4753179 C25.8022291,91.8960586 29.3960586,88.3022291 33.9753179,85.8532145 C38.5545771,83.4041998 43.0967488,82.1 55.6225871,82.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,ct=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/medium/2/big</title>
    <g id="14P/large/widgets/medium/2/big" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,268.1 L338.377413,268.1 C350.903251,268.1 355.445423,269.4042 360.024682,271.853214 C364.603941,274.302229 368.197771,277.896059 370.646786,282.475318 C373.0958,287.054577 374.4,291.596749 374.4,304.122587 L374.4,400.277413 C374.4,412.803251 373.0958,417.345423 370.646786,421.924682 C368.197771,426.503941 364.603941,430.097771 360.024682,432.546786 C355.445423,434.9958 350.903251,436.3 338.377413,436.3 L55.6225871,436.3 C43.0967488,436.3 38.5545771,434.9958 33.9753179,432.546786 C29.3960586,430.097771 25.8022291,426.503941 23.3532145,421.924682 C20.9041998,417.345423 19.6,412.803251 19.6,400.277413 L19.6,304.122587 C19.6,291.596749 20.9041998,287.054577 23.3532145,282.475318 C25.8022291,277.896059 29.3960586,274.302229 33.9753179,271.853214 C38.5545771,269.4042 43.0967488,268.1 55.6225871,268.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,lt=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/medium/2/default</title>
    <g id="14P/large/widgets/medium/2/default" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,268.1 L338.377413,268.1 C350.903251,268.1 355.445423,269.4042 360.024682,271.853214 C364.603941,274.302229 368.197771,277.896059 370.646786,282.475318 C373.0958,287.054577 374.4,291.596749 374.4,304.122587 L374.4,400.277413 C374.4,412.803251 373.0958,417.345423 370.646786,421.924682 C368.197771,426.503941 364.603941,430.097771 360.024682,432.546786 C355.445423,434.9958 350.903251,436.3 338.377413,436.3 L55.6225871,436.3 C43.0967488,436.3 38.5545771,434.9958 33.9753179,432.546786 C29.3960586,430.097771 25.8022291,426.503941 23.3532145,421.924682 C20.9041998,417.345423 19.6,412.803251 19.6,400.277413 L19.6,304.122587 C19.6,291.596749 20.9041998,287.054577 23.3532145,282.475318 C25.8022291,277.896059 29.3960586,274.302229 33.9753179,271.853214 C38.5545771,269.4042 43.0967488,268.1 55.6225871,268.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,ut=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/medium/2/depths</title>
    <g id="14P/large/widgets/medium/2/depths" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,268.1 L338.377413,268.1 C350.903251,268.1 355.445423,269.4042 360.024682,271.853214 C364.603941,274.302229 368.197771,277.896059 370.646786,282.475318 C373.0958,287.054577 374.4,291.596749 374.4,304.122587 L374.4,400.277413 C374.4,412.803251 373.0958,417.345423 370.646786,421.924682 C368.197771,426.503941 364.603941,430.097771 360.024682,432.546786 C355.445423,434.9958 350.903251,436.3 338.377413,436.3 L55.6225871,436.3 C43.0967488,436.3 38.5545771,434.9958 33.9753179,432.546786 C29.3960586,430.097771 25.8022291,426.503941 23.3532145,421.924682 C20.9041998,417.345423 19.6,412.803251 19.6,400.277413 L19.6,304.122587 C19.6,291.596749 20.9041998,287.054577 23.3532145,282.475318 C25.8022291,277.896059 29.3960586,274.302229 33.9753179,271.853214 C38.5545771,269.4042 43.0967488,268.1 55.6225871,268.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,dt=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/medium/2/far</title>
    <g id="14P/large/widgets/medium/2/far" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,268.1 L338.377413,268.1 C350.903251,268.1 355.445423,269.4042 360.024682,271.853214 C364.603941,274.302229 368.197771,277.896059 370.646786,282.475318 C373.0958,287.054577 374.4,291.596749 374.4,304.122587 L374.4,400.277413 C374.4,412.803251 373.0958,417.345423 370.646786,421.924682 C368.197771,426.503941 364.603941,430.097771 360.024682,432.546786 C355.445423,434.9958 350.903251,436.3 338.377413,436.3 L55.6225871,436.3 C43.0967488,436.3 38.5545771,434.9958 33.9753179,432.546786 C29.3960586,430.097771 25.8022291,426.503941 23.3532145,421.924682 C20.9041998,417.345423 19.6,412.803251 19.6,400.277413 L19.6,304.122587 C19.6,291.596749 20.9041998,287.054577 23.3532145,282.475318 C25.8022291,277.896059 29.3960586,274.302229 33.9753179,271.853214 C38.5545771,269.4042 43.0967488,268.1 55.6225871,268.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,ft=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/medium/2/raised</title>
    <g id="14P/large/widgets/medium/2/raised" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,268.1 L338.377413,268.1 C350.903251,268.1 355.445423,269.4042 360.024682,271.853214 C364.603941,274.302229 368.197771,277.896059 370.646786,282.475318 C373.0958,287.054577 374.4,291.596749 374.4,304.122587 L374.4,400.277413 C374.4,412.803251 373.0958,417.345423 370.646786,421.924682 C368.197771,426.503941 364.603941,430.097771 360.024682,432.546786 C355.445423,434.9958 350.903251,436.3 338.377413,436.3 L55.6225871,436.3 C43.0967488,436.3 38.5545771,434.9958 33.9753179,432.546786 C29.3960586,430.097771 25.8022291,426.503941 23.3532145,421.924682 C20.9041998,417.345423 19.6,412.803251 19.6,400.277413 L19.6,304.122587 C19.6,291.596749 20.9041998,287.054577 23.3532145,282.475318 C25.8022291,277.896059 29.3960586,274.302229 33.9753179,271.853214 C38.5545771,269.4042 43.0967488,268.1 55.6225871,268.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,pt=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/medium/2/short</title>
    <g id="14P/large/widgets/medium/2/short" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,268.1 L338.377413,268.1 C350.903251,268.1 355.445423,269.4042 360.024682,271.853214 C364.603941,274.302229 368.197771,277.896059 370.646786,282.475318 C373.0958,287.054577 374.4,291.596749 374.4,304.122587 L374.4,400.277413 C374.4,412.803251 373.0958,417.345423 370.646786,421.924682 C368.197771,426.503941 364.603941,430.097771 360.024682,432.546786 C355.445423,434.9958 350.903251,436.3 338.377413,436.3 L55.6225871,436.3 C43.0967488,436.3 38.5545771,434.9958 33.9753179,432.546786 C29.3960586,430.097771 25.8022291,426.503941 23.3532145,421.924682 C20.9041998,417.345423 19.6,412.803251 19.6,400.277413 L19.6,304.122587 C19.6,291.596749 20.9041998,287.054577 23.3532145,282.475318 C25.8022291,277.896059 29.3960586,274.302229 33.9753179,271.853214 C38.5545771,269.4042 43.0967488,268.1 55.6225871,268.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,mt=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/medium/3/big</title>
    <g id="14P/large/widgets/medium/3/big" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,454.1 L338.377413,454.1 C350.903251,454.1 355.445423,455.4042 360.024682,457.853214 C364.603941,460.302229 368.197771,463.896059 370.646786,468.475318 C373.0958,473.054577 374.4,477.596749 374.4,490.122587 L374.4,586.277413 C374.4,598.803251 373.0958,603.345423 370.646786,607.924682 C368.197771,612.503941 364.603941,616.097771 360.024682,618.546786 C355.445423,620.9958 350.903251,622.3 338.377413,622.3 L55.6225871,622.3 C43.0967488,622.3 38.5545771,620.9958 33.9753179,618.546786 C29.3960586,616.097771 25.8022291,612.503941 23.3532145,607.924682 C20.9041998,603.345423 19.6,598.803251 19.6,586.277413 L19.6,490.122587 C19.6,477.596749 20.9041998,473.054577 23.3532145,468.475318 C25.8022291,463.896059 29.3960586,460.302229 33.9753179,457.853214 C38.5545771,455.4042 43.0967488,454.1 55.6225871,454.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,ht=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/medium/3/default</title>
    <g id="14P/large/widgets/medium/3/default" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,454.1 L338.377413,454.1 C350.903251,454.1 355.445423,455.4042 360.024682,457.853214 C364.603941,460.302229 368.197771,463.896059 370.646786,468.475318 C373.0958,473.054577 374.4,477.596749 374.4,490.122587 L374.4,586.277413 C374.4,598.803251 373.0958,603.345423 370.646786,607.924682 C368.197771,612.503941 364.603941,616.097771 360.024682,618.546786 C355.445423,620.9958 350.903251,622.3 338.377413,622.3 L55.6225871,622.3 C43.0967488,622.3 38.5545771,620.9958 33.9753179,618.546786 C29.3960586,616.097771 25.8022291,612.503941 23.3532145,607.924682 C20.9041998,603.345423 19.6,598.803251 19.6,586.277413 L19.6,490.122587 C19.6,477.596749 20.9041998,473.054577 23.3532145,468.475318 C25.8022291,463.896059 29.3960586,460.302229 33.9753179,457.853214 C38.5545771,455.4042 43.0967488,454.1 55.6225871,454.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,gt=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/medium/3/depths</title>
    <g id="14P/large/widgets/medium/3/depths" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,454.1 L338.377413,454.1 C350.903251,454.1 355.445423,455.4042 360.024682,457.853214 C364.603941,460.302229 368.197771,463.896059 370.646786,468.475318 C373.0958,473.054577 374.4,477.596749 374.4,490.122587 L374.4,586.277413 C374.4,598.803251 373.0958,603.345423 370.646786,607.924682 C368.197771,612.503941 364.603941,616.097771 360.024682,618.546786 C355.445423,620.9958 350.903251,622.3 338.377413,622.3 L55.6225871,622.3 C43.0967488,622.3 38.5545771,620.9958 33.9753179,618.546786 C29.3960586,616.097771 25.8022291,612.503941 23.3532145,607.924682 C20.9041998,603.345423 19.6,598.803251 19.6,586.277413 L19.6,490.122587 C19.6,477.596749 20.9041998,473.054577 23.3532145,468.475318 C25.8022291,463.896059 29.3960586,460.302229 33.9753179,457.853214 C38.5545771,455.4042 43.0967488,454.1 55.6225871,454.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,_t=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/medium/3/far</title>
    <g id="14P/large/widgets/medium/3/far" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,454.1 L338.377413,454.1 C350.903251,454.1 355.445423,455.4042 360.024682,457.853214 C364.603941,460.302229 368.197771,463.896059 370.646786,468.475318 C373.0958,473.054577 374.4,477.596749 374.4,490.122587 L374.4,586.277413 C374.4,598.803251 373.0958,603.345423 370.646786,607.924682 C368.197771,612.503941 364.603941,616.097771 360.024682,618.546786 C355.445423,620.9958 350.903251,622.3 338.377413,622.3 L55.6225871,622.3 C43.0967488,622.3 38.5545771,620.9958 33.9753179,618.546786 C29.3960586,616.097771 25.8022291,612.503941 23.3532145,607.924682 C20.9041998,603.345423 19.6,598.803251 19.6,586.277413 L19.6,490.122587 C19.6,477.596749 20.9041998,473.054577 23.3532145,468.475318 C25.8022291,463.896059 29.3960586,460.302229 33.9753179,457.853214 C38.5545771,455.4042 43.0967488,454.1 55.6225871,454.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,vt=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/medium/3/raised</title>
    <g id="14P/large/widgets/medium/3/raised" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,454.1 L338.377413,454.1 C350.903251,454.1 355.445423,455.4042 360.024682,457.853214 C364.603941,460.302229 368.197771,463.896059 370.646786,468.475318 C373.0958,473.054577 374.4,477.596749 374.4,490.122587 L374.4,586.277413 C374.4,598.803251 373.0958,603.345423 370.646786,607.924682 C368.197771,612.503941 364.603941,616.097771 360.024682,618.546786 C355.445423,620.9958 350.903251,622.3 338.377413,622.3 L55.6225871,622.3 C43.0967488,622.3 38.5545771,620.9958 33.9753179,618.546786 C29.3960586,616.097771 25.8022291,612.503941 23.3532145,607.924682 C20.9041998,603.345423 19.6,598.803251 19.6,586.277413 L19.6,490.122587 C19.6,477.596749 20.9041998,473.054577 23.3532145,468.475318 C25.8022291,463.896059 29.3960586,460.302229 33.9753179,457.853214 C38.5545771,455.4042 43.0967488,454.1 55.6225871,454.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,yt=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/medium/3/short</title>
    <g id="14P/large/widgets/medium/3/short" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,454.1 L338.377413,454.1 C350.903251,454.1 355.445423,455.4042 360.024682,457.853214 C364.603941,460.302229 368.197771,463.896059 370.646786,468.475318 C373.0958,473.054577 374.4,477.596749 374.4,490.122587 L374.4,586.277413 C374.4,598.803251 373.0958,603.345423 370.646786,607.924682 C368.197771,612.503941 364.603941,616.097771 360.024682,618.546786 C355.445423,620.9958 350.903251,622.3 338.377413,622.3 L55.6225871,622.3 C43.0967488,622.3 38.5545771,620.9958 33.9753179,618.546786 C29.3960586,616.097771 25.8022291,612.503941 23.3532145,607.924682 C20.9041998,603.345423 19.6,598.803251 19.6,586.277413 L19.6,490.122587 C19.6,477.596749 20.9041998,473.054577 23.3532145,468.475318 C25.8022291,463.896059 29.3960586,460.302229 33.9753179,457.853214 C38.5545771,455.4042 43.0967488,454.1 55.6225871,454.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,bt=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/small/1/big</title>
    <g id="14P/large/widgets/small/1/big" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,82.1 L151.777413,82.1 C164.303251,82.1 168.845423,83.4041998 173.424682,85.8532145 C178.003941,88.3022291 181.597771,91.8960586 184.046786,96.4753179 C186.4958,101.054577 187.8,105.596749 187.8,118.122587 L187.8,214.277413 C187.8,226.803251 186.4958,231.345423 184.046786,235.924682 C181.597771,240.503941 178.003941,244.097771 173.424682,246.546786 C168.845423,248.9958 164.303251,250.3 151.777413,250.3 L55.6225871,250.3 C43.0967488,250.3 38.5545771,248.9958 33.9753179,246.546786 C29.3960586,244.097771 25.8022291,240.503941 23.3532145,235.924682 C20.9041998,231.345423 19.6,226.803251 19.6,214.277413 L19.6,118.122587 C19.6,105.596749 20.9041998,101.054577 23.3532145,96.4753179 C25.8022291,91.8960586 29.3960586,88.3022291 33.9753179,85.8532145 C38.5545771,83.4041998 43.0967488,82.1 55.6225871,82.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,xt=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/small/1/default</title>
    <g id="14P/large/widgets/small/1/default" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,82.1 L151.777413,82.1 C164.303251,82.1 168.845423,83.4041998 173.424682,85.8532145 C178.003941,88.3022291 181.597771,91.8960586 184.046786,96.4753179 C186.4958,101.054577 187.8,105.596749 187.8,118.122587 L187.8,214.277413 C187.8,226.803251 186.4958,231.345423 184.046786,235.924682 C181.597771,240.503941 178.003941,244.097771 173.424682,246.546786 C168.845423,248.9958 164.303251,250.3 151.777413,250.3 L55.6225871,250.3 C43.0967488,250.3 38.5545771,248.9958 33.9753179,246.546786 C29.3960586,244.097771 25.8022291,240.503941 23.3532145,235.924682 C20.9041998,231.345423 19.6,226.803251 19.6,214.277413 L19.6,118.122587 C19.6,105.596749 20.9041998,101.054577 23.3532145,96.4753179 C25.8022291,91.8960586 29.3960586,88.3022291 33.9753179,85.8532145 C38.5545771,83.4041998 43.0967488,82.1 55.6225871,82.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,St=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/small/1/depths</title>
    <g id="14P/large/widgets/small/1/depths" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,82.1 L151.777413,82.1 C164.303251,82.1 168.845423,83.4041998 173.424682,85.8532145 C178.003941,88.3022291 181.597771,91.8960586 184.046786,96.4753179 C186.4958,101.054577 187.8,105.596749 187.8,118.122587 L187.8,214.277413 C187.8,226.803251 186.4958,231.345423 184.046786,235.924682 C181.597771,240.503941 178.003941,244.097771 173.424682,246.546786 C168.845423,248.9958 164.303251,250.3 151.777413,250.3 L55.6225871,250.3 C43.0967488,250.3 38.5545771,248.9958 33.9753179,246.546786 C29.3960586,244.097771 25.8022291,240.503941 23.3532145,235.924682 C20.9041998,231.345423 19.6,226.803251 19.6,214.277413 L19.6,118.122587 C19.6,105.596749 20.9041998,101.054577 23.3532145,96.4753179 C25.8022291,91.8960586 29.3960586,88.3022291 33.9753179,85.8532145 C38.5545771,83.4041998 43.0967488,82.1 55.6225871,82.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,Ct=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/small/1/far</title>
    <g id="14P/large/widgets/small/1/far" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,82.1 L151.777413,82.1 C164.303251,82.1 168.845423,83.4041998 173.424682,85.8532145 C178.003941,88.3022291 181.597771,91.8960586 184.046786,96.4753179 C186.4958,101.054577 187.8,105.596749 187.8,118.122587 L187.8,214.277413 C187.8,226.803251 186.4958,231.345423 184.046786,235.924682 C181.597771,240.503941 178.003941,244.097771 173.424682,246.546786 C168.845423,248.9958 164.303251,250.3 151.777413,250.3 L55.6225871,250.3 C43.0967488,250.3 38.5545771,248.9958 33.9753179,246.546786 C29.3960586,244.097771 25.8022291,240.503941 23.3532145,235.924682 C20.9041998,231.345423 19.6,226.803251 19.6,214.277413 L19.6,118.122587 C19.6,105.596749 20.9041998,101.054577 23.3532145,96.4753179 C25.8022291,91.8960586 29.3960586,88.3022291 33.9753179,85.8532145 C38.5545771,83.4041998 43.0967488,82.1 55.6225871,82.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,wt=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/small/1/raised</title>
    <g id="14P/large/widgets/small/1/raised" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,82.1 L151.777413,82.1 C164.303251,82.1 168.845423,83.4041998 173.424682,85.8532145 C178.003941,88.3022291 181.597771,91.8960586 184.046786,96.4753179 C186.4958,101.054577 187.8,105.596749 187.8,118.122587 L187.8,214.277413 C187.8,226.803251 186.4958,231.345423 184.046786,235.924682 C181.597771,240.503941 178.003941,244.097771 173.424682,246.546786 C168.845423,248.9958 164.303251,250.3 151.777413,250.3 L55.6225871,250.3 C43.0967488,250.3 38.5545771,248.9958 33.9753179,246.546786 C29.3960586,244.097771 25.8022291,240.503941 23.3532145,235.924682 C20.9041998,231.345423 19.6,226.803251 19.6,214.277413 L19.6,118.122587 C19.6,105.596749 20.9041998,101.054577 23.3532145,96.4753179 C25.8022291,91.8960586 29.3960586,88.3022291 33.9753179,85.8532145 C38.5545771,83.4041998 43.0967488,82.1 55.6225871,82.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,Tt=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/small/1/short</title>
    <g id="14P/large/widgets/small/1/short" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,82.1 L151.777413,82.1 C164.303251,82.1 168.845423,83.4041998 173.424682,85.8532145 C178.003941,88.3022291 181.597771,91.8960586 184.046786,96.4753179 C186.4958,101.054577 187.8,105.596749 187.8,118.122587 L187.8,214.277413 C187.8,226.803251 186.4958,231.345423 184.046786,235.924682 C181.597771,240.503941 178.003941,244.097771 173.424682,246.546786 C168.845423,248.9958 164.303251,250.3 151.777413,250.3 L55.6225871,250.3 C43.0967488,250.3 38.5545771,248.9958 33.9753179,246.546786 C29.3960586,244.097771 25.8022291,240.503941 23.3532145,235.924682 C20.9041998,231.345423 19.6,226.803251 19.6,214.277413 L19.6,118.122587 C19.6,105.596749 20.9041998,101.054577 23.3532145,96.4753179 C25.8022291,91.8960586 29.3960586,88.3022291 33.9753179,85.8532145 C38.5545771,83.4041998 43.0967488,82.1 55.6225871,82.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,Et=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/small/2/big</title>
    <g id="14P/large/widgets/small/2/big" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M242.222587,82.1 L338.377413,82.1 C350.903251,82.1 355.445423,83.4041998 360.024682,85.8532145 C364.603941,88.3022291 368.197771,91.8960586 370.646786,96.4753179 C373.0958,101.054577 374.4,105.596749 374.4,118.122587 L374.4,214.277413 C374.4,226.803251 373.0958,231.345423 370.646786,235.924682 C368.197771,240.503941 364.603941,244.097771 360.024682,246.546786 C355.445423,248.9958 350.903251,250.3 338.377413,250.3 L242.222587,250.3 C229.696749,250.3 225.154577,248.9958 220.575318,246.546786 C215.996059,244.097771 212.402229,240.503941 209.953214,235.924682 C207.5042,231.345423 206.2,226.803251 206.2,214.277413 L206.2,118.122587 C206.2,105.596749 207.5042,101.054577 209.953214,96.4753179 C212.402229,91.8960586 215.996059,88.3022291 220.575318,85.8532145 C225.154577,83.4041998 229.696749,82.1 242.222587,82.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,Dt=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/small/2/default</title>
    <g id="14P/large/widgets/small/2/default" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M242.222587,82.1 L338.377413,82.1 C350.903251,82.1 355.445423,83.4041998 360.024682,85.8532145 C364.603941,88.3022291 368.197771,91.8960586 370.646786,96.4753179 C373.0958,101.054577 374.4,105.596749 374.4,118.122587 L374.4,214.277413 C374.4,226.803251 373.0958,231.345423 370.646786,235.924682 C368.197771,240.503941 364.603941,244.097771 360.024682,246.546786 C355.445423,248.9958 350.903251,250.3 338.377413,250.3 L242.222587,250.3 C229.696749,250.3 225.154577,248.9958 220.575318,246.546786 C215.996059,244.097771 212.402229,240.503941 209.953214,235.924682 C207.5042,231.345423 206.2,226.803251 206.2,214.277413 L206.2,118.122587 C206.2,105.596749 207.5042,101.054577 209.953214,96.4753179 C212.402229,91.8960586 215.996059,88.3022291 220.575318,85.8532145 C225.154577,83.4041998 229.696749,82.1 242.222587,82.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,Ot=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/small/2/depths</title>
    <g id="14P/large/widgets/small/2/depths" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M242.222587,82.1 L338.377413,82.1 C350.903251,82.1 355.445423,83.4041998 360.024682,85.8532145 C364.603941,88.3022291 368.197771,91.8960586 370.646786,96.4753179 C373.0958,101.054577 374.4,105.596749 374.4,118.122587 L374.4,214.277413 C374.4,226.803251 373.0958,231.345423 370.646786,235.924682 C368.197771,240.503941 364.603941,244.097771 360.024682,246.546786 C355.445423,248.9958 350.903251,250.3 338.377413,250.3 L242.222587,250.3 C229.696749,250.3 225.154577,248.9958 220.575318,246.546786 C215.996059,244.097771 212.402229,240.503941 209.953214,235.924682 C207.5042,231.345423 206.2,226.803251 206.2,214.277413 L206.2,118.122587 C206.2,105.596749 207.5042,101.054577 209.953214,96.4753179 C212.402229,91.8960586 215.996059,88.3022291 220.575318,85.8532145 C225.154577,83.4041998 229.696749,82.1 242.222587,82.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,kt=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/small/2/far</title>
    <g id="14P/large/widgets/small/2/far" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M242.222587,82.1 L338.377413,82.1 C350.903251,82.1 355.445423,83.4041998 360.024682,85.8532145 C364.603941,88.3022291 368.197771,91.8960586 370.646786,96.4753179 C373.0958,101.054577 374.4,105.596749 374.4,118.122587 L374.4,214.277413 C374.4,226.803251 373.0958,231.345423 370.646786,235.924682 C368.197771,240.503941 364.603941,244.097771 360.024682,246.546786 C355.445423,248.9958 350.903251,250.3 338.377413,250.3 L242.222587,250.3 C229.696749,250.3 225.154577,248.9958 220.575318,246.546786 C215.996059,244.097771 212.402229,240.503941 209.953214,235.924682 C207.5042,231.345423 206.2,226.803251 206.2,214.277413 L206.2,118.122587 C206.2,105.596749 207.5042,101.054577 209.953214,96.4753179 C212.402229,91.8960586 215.996059,88.3022291 220.575318,85.8532145 C225.154577,83.4041998 229.696749,82.1 242.222587,82.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,At=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/small/2/raised</title>
    <g id="14P/large/widgets/small/2/raised" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M242.222587,82.1 L338.377413,82.1 C350.903251,82.1 355.445423,83.4041998 360.024682,85.8532145 C364.603941,88.3022291 368.197771,91.8960586 370.646786,96.4753179 C373.0958,101.054577 374.4,105.596749 374.4,118.122587 L374.4,214.277413 C374.4,226.803251 373.0958,231.345423 370.646786,235.924682 C368.197771,240.503941 364.603941,244.097771 360.024682,246.546786 C355.445423,248.9958 350.903251,250.3 338.377413,250.3 L242.222587,250.3 C229.696749,250.3 225.154577,248.9958 220.575318,246.546786 C215.996059,244.097771 212.402229,240.503941 209.953214,235.924682 C207.5042,231.345423 206.2,226.803251 206.2,214.277413 L206.2,118.122587 C206.2,105.596749 207.5042,101.054577 209.953214,96.4753179 C212.402229,91.8960586 215.996059,88.3022291 220.575318,85.8532145 C225.154577,83.4041998 229.696749,82.1 242.222587,82.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,jt=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/small/2/short</title>
    <g id="14P/large/widgets/small/2/short" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M242.222587,82.1 L338.377413,82.1 C350.903251,82.1 355.445423,83.4041998 360.024682,85.8532145 C364.603941,88.3022291 368.197771,91.8960586 370.646786,96.4753179 C373.0958,101.054577 374.4,105.596749 374.4,118.122587 L374.4,214.277413 C374.4,226.803251 373.0958,231.345423 370.646786,235.924682 C368.197771,240.503941 364.603941,244.097771 360.024682,246.546786 C355.445423,248.9958 350.903251,250.3 338.377413,250.3 L242.222587,250.3 C229.696749,250.3 225.154577,248.9958 220.575318,246.546786 C215.996059,244.097771 212.402229,240.503941 209.953214,235.924682 C207.5042,231.345423 206.2,226.803251 206.2,214.277413 L206.2,118.122587 C206.2,105.596749 207.5042,101.054577 209.953214,96.4753179 C212.402229,91.8960586 215.996059,88.3022291 220.575318,85.8532145 C225.154577,83.4041998 229.696749,82.1 242.222587,82.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,Mt=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/small/3/big</title>
    <g id="14P/large/widgets/small/3/big" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,268.1 L151.777413,268.1 C164.303251,268.1 168.845423,269.4042 173.424682,271.853214 C178.003941,274.302229 181.597771,277.896059 184.046786,282.475318 C186.4958,287.054577 187.8,291.596749 187.8,304.122587 L187.8,400.277413 C187.8,412.803251 186.4958,417.345423 184.046786,421.924682 C181.597771,426.503941 178.003941,430.097771 173.424682,432.546786 C168.845423,434.9958 164.303251,436.3 151.777413,436.3 L55.6225871,436.3 C43.0967488,436.3 38.5545771,434.9958 33.9753179,432.546786 C29.3960586,430.097771 25.8022291,426.503941 23.3532145,421.924682 C20.9041998,417.345423 19.6,412.803251 19.6,400.277413 L19.6,304.122587 C19.6,291.596749 20.9041998,287.054577 23.3532145,282.475318 C25.8022291,277.896059 29.3960586,274.302229 33.9753179,271.853214 C38.5545771,269.4042 43.0967488,268.1 55.6225871,268.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,Nt=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/small/3/default</title>
    <g id="14P/large/widgets/small/3/default" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,268.1 L151.777413,268.1 C164.303251,268.1 168.845423,269.4042 173.424682,271.853214 C178.003941,274.302229 181.597771,277.896059 184.046786,282.475318 C186.4958,287.054577 187.8,291.596749 187.8,304.122587 L187.8,400.277413 C187.8,412.803251 186.4958,417.345423 184.046786,421.924682 C181.597771,426.503941 178.003941,430.097771 173.424682,432.546786 C168.845423,434.9958 164.303251,436.3 151.777413,436.3 L55.6225871,436.3 C43.0967488,436.3 38.5545771,434.9958 33.9753179,432.546786 C29.3960586,430.097771 25.8022291,426.503941 23.3532145,421.924682 C20.9041998,417.345423 19.6,412.803251 19.6,400.277413 L19.6,304.122587 C19.6,291.596749 20.9041998,287.054577 23.3532145,282.475318 C25.8022291,277.896059 29.3960586,274.302229 33.9753179,271.853214 C38.5545771,269.4042 43.0967488,268.1 55.6225871,268.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,Pt=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/small/3/depths</title>
    <g id="14P/large/widgets/small/3/depths" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,268.1 L151.777413,268.1 C164.303251,268.1 168.845423,269.4042 173.424682,271.853214 C178.003941,274.302229 181.597771,277.896059 184.046786,282.475318 C186.4958,287.054577 187.8,291.596749 187.8,304.122587 L187.8,400.277413 C187.8,412.803251 186.4958,417.345423 184.046786,421.924682 C181.597771,426.503941 178.003941,430.097771 173.424682,432.546786 C168.845423,434.9958 164.303251,436.3 151.777413,436.3 L55.6225871,436.3 C43.0967488,436.3 38.5545771,434.9958 33.9753179,432.546786 C29.3960586,430.097771 25.8022291,426.503941 23.3532145,421.924682 C20.9041998,417.345423 19.6,412.803251 19.6,400.277413 L19.6,304.122587 C19.6,291.596749 20.9041998,287.054577 23.3532145,282.475318 C25.8022291,277.896059 29.3960586,274.302229 33.9753179,271.853214 C38.5545771,269.4042 43.0967488,268.1 55.6225871,268.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,Ft=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/small/3/far</title>
    <g id="14P/large/widgets/small/3/far" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,268.1 L151.777413,268.1 C164.303251,268.1 168.845423,269.4042 173.424682,271.853214 C178.003941,274.302229 181.597771,277.896059 184.046786,282.475318 C186.4958,287.054577 187.8,291.596749 187.8,304.122587 L187.8,400.277413 C187.8,412.803251 186.4958,417.345423 184.046786,421.924682 C181.597771,426.503941 178.003941,430.097771 173.424682,432.546786 C168.845423,434.9958 164.303251,436.3 151.777413,436.3 L55.6225871,436.3 C43.0967488,436.3 38.5545771,434.9958 33.9753179,432.546786 C29.3960586,430.097771 25.8022291,426.503941 23.3532145,421.924682 C20.9041998,417.345423 19.6,412.803251 19.6,400.277413 L19.6,304.122587 C19.6,291.596749 20.9041998,287.054577 23.3532145,282.475318 C25.8022291,277.896059 29.3960586,274.302229 33.9753179,271.853214 C38.5545771,269.4042 43.0967488,268.1 55.6225871,268.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,It=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/small/3/raised</title>
    <g id="14P/large/widgets/small/3/raised" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,268.1 L151.777413,268.1 C164.303251,268.1 168.845423,269.4042 173.424682,271.853214 C178.003941,274.302229 181.597771,277.896059 184.046786,282.475318 C186.4958,287.054577 187.8,291.596749 187.8,304.122587 L187.8,400.277413 C187.8,412.803251 186.4958,417.345423 184.046786,421.924682 C181.597771,426.503941 178.003941,430.097771 173.424682,432.546786 C168.845423,434.9958 164.303251,436.3 151.777413,436.3 L55.6225871,436.3 C43.0967488,436.3 38.5545771,434.9958 33.9753179,432.546786 C29.3960586,430.097771 25.8022291,426.503941 23.3532145,421.924682 C20.9041998,417.345423 19.6,412.803251 19.6,400.277413 L19.6,304.122587 C19.6,291.596749 20.9041998,287.054577 23.3532145,282.475318 C25.8022291,277.896059 29.3960586,274.302229 33.9753179,271.853214 C38.5545771,269.4042 43.0967488,268.1 55.6225871,268.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,Lt=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/small/3/short</title>
    <g id="14P/large/widgets/small/3/short" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,268.1 L151.777413,268.1 C164.303251,268.1 168.845423,269.4042 173.424682,271.853214 C178.003941,274.302229 181.597771,277.896059 184.046786,282.475318 C186.4958,287.054577 187.8,291.596749 187.8,304.122587 L187.8,400.277413 C187.8,412.803251 186.4958,417.345423 184.046786,421.924682 C181.597771,426.503941 178.003941,430.097771 173.424682,432.546786 C168.845423,434.9958 164.303251,436.3 151.777413,436.3 L55.6225871,436.3 C43.0967488,436.3 38.5545771,434.9958 33.9753179,432.546786 C29.3960586,430.097771 25.8022291,426.503941 23.3532145,421.924682 C20.9041998,417.345423 19.6,412.803251 19.6,400.277413 L19.6,304.122587 C19.6,291.596749 20.9041998,287.054577 23.3532145,282.475318 C25.8022291,277.896059 29.3960586,274.302229 33.9753179,271.853214 C38.5545771,269.4042 43.0967488,268.1 55.6225871,268.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,Rt=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/small/4/big</title>
    <g id="14P/large/widgets/small/4/big" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M242.222587,268.1 L338.377413,268.1 C350.903251,268.1 355.445423,269.4042 360.024682,271.853214 C364.603941,274.302229 368.197771,277.896059 370.646786,282.475318 C373.0958,287.054577 374.4,291.596749 374.4,304.122587 L374.4,400.277413 C374.4,412.803251 373.0958,417.345423 370.646786,421.924682 C368.197771,426.503941 364.603941,430.097771 360.024682,432.546786 C355.445423,434.9958 350.903251,436.3 338.377413,436.3 L242.222587,436.3 C229.696749,436.3 225.154577,434.9958 220.575318,432.546786 C215.996059,430.097771 212.402229,426.503941 209.953214,421.924682 C207.5042,417.345423 206.2,412.803251 206.2,400.277413 L206.2,304.122587 C206.2,291.596749 207.5042,287.054577 209.953214,282.475318 C212.402229,277.896059 215.996059,274.302229 220.575318,271.853214 C225.154577,269.4042 229.696749,268.1 242.222587,268.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,zt=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/small/4/default</title>
    <g id="14P/large/widgets/small/4/default" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M242.222587,268.1 L338.377413,268.1 C350.903251,268.1 355.445423,269.4042 360.024682,271.853214 C364.603941,274.302229 368.197771,277.896059 370.646786,282.475318 C373.0958,287.054577 374.4,291.596749 374.4,304.122587 L374.4,400.277413 C374.4,412.803251 373.0958,417.345423 370.646786,421.924682 C368.197771,426.503941 364.603941,430.097771 360.024682,432.546786 C355.445423,434.9958 350.903251,436.3 338.377413,436.3 L242.222587,436.3 C229.696749,436.3 225.154577,434.9958 220.575318,432.546786 C215.996059,430.097771 212.402229,426.503941 209.953214,421.924682 C207.5042,417.345423 206.2,412.803251 206.2,400.277413 L206.2,304.122587 C206.2,291.596749 207.5042,287.054577 209.953214,282.475318 C212.402229,277.896059 215.996059,274.302229 220.575318,271.853214 C225.154577,269.4042 229.696749,268.1 242.222587,268.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,Bt=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/small/4/depths</title>
    <g id="14P/large/widgets/small/4/depths" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M242.222587,268.1 L338.377413,268.1 C350.903251,268.1 355.445423,269.4042 360.024682,271.853214 C364.603941,274.302229 368.197771,277.896059 370.646786,282.475318 C373.0958,287.054577 374.4,291.596749 374.4,304.122587 L374.4,400.277413 C374.4,412.803251 373.0958,417.345423 370.646786,421.924682 C368.197771,426.503941 364.603941,430.097771 360.024682,432.546786 C355.445423,434.9958 350.903251,436.3 338.377413,436.3 L242.222587,436.3 C229.696749,436.3 225.154577,434.9958 220.575318,432.546786 C215.996059,430.097771 212.402229,426.503941 209.953214,421.924682 C207.5042,417.345423 206.2,412.803251 206.2,400.277413 L206.2,304.122587 C206.2,291.596749 207.5042,287.054577 209.953214,282.475318 C212.402229,277.896059 215.996059,274.302229 220.575318,271.853214 C225.154577,269.4042 229.696749,268.1 242.222587,268.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,Vt=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/small/4/far</title>
    <g id="14P/large/widgets/small/4/far" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M242.222587,268.1 L338.377413,268.1 C350.903251,268.1 355.445423,269.4042 360.024682,271.853214 C364.603941,274.302229 368.197771,277.896059 370.646786,282.475318 C373.0958,287.054577 374.4,291.596749 374.4,304.122587 L374.4,400.277413 C374.4,412.803251 373.0958,417.345423 370.646786,421.924682 C368.197771,426.503941 364.603941,430.097771 360.024682,432.546786 C355.445423,434.9958 350.903251,436.3 338.377413,436.3 L242.222587,436.3 C229.696749,436.3 225.154577,434.9958 220.575318,432.546786 C215.996059,430.097771 212.402229,426.503941 209.953214,421.924682 C207.5042,417.345423 206.2,412.803251 206.2,400.277413 L206.2,304.122587 C206.2,291.596749 207.5042,287.054577 209.953214,282.475318 C212.402229,277.896059 215.996059,274.302229 220.575318,271.853214 C225.154577,269.4042 229.696749,268.1 242.222587,268.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,Ht=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/small/4/raised</title>
    <g id="14P/large/widgets/small/4/raised" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M242.222587,268.1 L338.377413,268.1 C350.903251,268.1 355.445423,269.4042 360.024682,271.853214 C364.603941,274.302229 368.197771,277.896059 370.646786,282.475318 C373.0958,287.054577 374.4,291.596749 374.4,304.122587 L374.4,400.277413 C374.4,412.803251 373.0958,417.345423 370.646786,421.924682 C368.197771,426.503941 364.603941,430.097771 360.024682,432.546786 C355.445423,434.9958 350.903251,436.3 338.377413,436.3 L242.222587,436.3 C229.696749,436.3 225.154577,434.9958 220.575318,432.546786 C215.996059,430.097771 212.402229,426.503941 209.953214,421.924682 C207.5042,417.345423 206.2,412.803251 206.2,400.277413 L206.2,304.122587 C206.2,291.596749 207.5042,287.054577 209.953214,282.475318 C212.402229,277.896059 215.996059,274.302229 220.575318,271.853214 C225.154577,269.4042 229.696749,268.1 242.222587,268.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,Ut=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/small/4/short</title>
    <g id="14P/large/widgets/small/4/short" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M242.222587,268.1 L338.377413,268.1 C350.903251,268.1 355.445423,269.4042 360.024682,271.853214 C364.603941,274.302229 368.197771,277.896059 370.646786,282.475318 C373.0958,287.054577 374.4,291.596749 374.4,304.122587 L374.4,400.277413 C374.4,412.803251 373.0958,417.345423 370.646786,421.924682 C368.197771,426.503941 364.603941,430.097771 360.024682,432.546786 C355.445423,434.9958 350.903251,436.3 338.377413,436.3 L242.222587,436.3 C229.696749,436.3 225.154577,434.9958 220.575318,432.546786 C215.996059,430.097771 212.402229,426.503941 209.953214,421.924682 C207.5042,417.345423 206.2,412.803251 206.2,400.277413 L206.2,304.122587 C206.2,291.596749 207.5042,287.054577 209.953214,282.475318 C212.402229,277.896059 215.996059,274.302229 220.575318,271.853214 C225.154577,269.4042 229.696749,268.1 242.222587,268.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,Wt=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/small/5/big</title>
    <g id="14P/large/widgets/small/5/big" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,454.1 L151.777413,454.1 C164.303251,454.1 168.845423,455.4042 173.424682,457.853214 C178.003941,460.302229 181.597771,463.896059 184.046786,468.475318 C186.4958,473.054577 187.8,477.596749 187.8,490.122587 L187.8,586.277413 C187.8,598.803251 186.4958,603.345423 184.046786,607.924682 C181.597771,612.503941 178.003941,616.097771 173.424682,618.546786 C168.845423,620.9958 164.303251,622.3 151.777413,622.3 L55.6225871,622.3 C43.0967488,622.3 38.5545771,620.9958 33.9753179,618.546786 C29.3960586,616.097771 25.8022291,612.503941 23.3532145,607.924682 C20.9041998,603.345423 19.6,598.803251 19.6,586.277413 L19.6,490.122587 C19.6,477.596749 20.9041998,473.054577 23.3532145,468.475318 C25.8022291,463.896059 29.3960586,460.302229 33.9753179,457.853214 C38.5545771,455.4042 43.0967488,454.1 55.6225871,454.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,Gt=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/small/5/default</title>
    <g id="14P/large/widgets/small/5/default" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,454.1 L151.777413,454.1 C164.303251,454.1 168.845423,455.4042 173.424682,457.853214 C178.003941,460.302229 181.597771,463.896059 184.046786,468.475318 C186.4958,473.054577 187.8,477.596749 187.8,490.122587 L187.8,586.277413 C187.8,598.803251 186.4958,603.345423 184.046786,607.924682 C181.597771,612.503941 178.003941,616.097771 173.424682,618.546786 C168.845423,620.9958 164.303251,622.3 151.777413,622.3 L55.6225871,622.3 C43.0967488,622.3 38.5545771,620.9958 33.9753179,618.546786 C29.3960586,616.097771 25.8022291,612.503941 23.3532145,607.924682 C20.9041998,603.345423 19.6,598.803251 19.6,586.277413 L19.6,490.122587 C19.6,477.596749 20.9041998,473.054577 23.3532145,468.475318 C25.8022291,463.896059 29.3960586,460.302229 33.9753179,457.853214 C38.5545771,455.4042 43.0967488,454.1 55.6225871,454.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,Kt=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/small/5/depths</title>
    <g id="14P/large/widgets/small/5/depths" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,454.1 L151.777413,454.1 C164.303251,454.1 168.845423,455.4042 173.424682,457.853214 C178.003941,460.302229 181.597771,463.896059 184.046786,468.475318 C186.4958,473.054577 187.8,477.596749 187.8,490.122587 L187.8,586.277413 C187.8,598.803251 186.4958,603.345423 184.046786,607.924682 C181.597771,612.503941 178.003941,616.097771 173.424682,618.546786 C168.845423,620.9958 164.303251,622.3 151.777413,622.3 L55.6225871,622.3 C43.0967488,622.3 38.5545771,620.9958 33.9753179,618.546786 C29.3960586,616.097771 25.8022291,612.503941 23.3532145,607.924682 C20.9041998,603.345423 19.6,598.803251 19.6,586.277413 L19.6,490.122587 C19.6,477.596749 20.9041998,473.054577 23.3532145,468.475318 C25.8022291,463.896059 29.3960586,460.302229 33.9753179,457.853214 C38.5545771,455.4042 43.0967488,454.1 55.6225871,454.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,qt=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/small/5/far</title>
    <g id="14P/large/widgets/small/5/far" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,454.1 L151.777413,454.1 C164.303251,454.1 168.845423,455.4042 173.424682,457.853214 C178.003941,460.302229 181.597771,463.896059 184.046786,468.475318 C186.4958,473.054577 187.8,477.596749 187.8,490.122587 L187.8,586.277413 C187.8,598.803251 186.4958,603.345423 184.046786,607.924682 C181.597771,612.503941 178.003941,616.097771 173.424682,618.546786 C168.845423,620.9958 164.303251,622.3 151.777413,622.3 L55.6225871,622.3 C43.0967488,622.3 38.5545771,620.9958 33.9753179,618.546786 C29.3960586,616.097771 25.8022291,612.503941 23.3532145,607.924682 C20.9041998,603.345423 19.6,598.803251 19.6,586.277413 L19.6,490.122587 C19.6,477.596749 20.9041998,473.054577 23.3532145,468.475318 C25.8022291,463.896059 29.3960586,460.302229 33.9753179,457.853214 C38.5545771,455.4042 43.0967488,454.1 55.6225871,454.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,Jt=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/small/5/raised</title>
    <g id="14P/large/widgets/small/5/raised" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,454.1 L151.777413,454.1 C164.303251,454.1 168.845423,455.4042 173.424682,457.853214 C178.003941,460.302229 181.597771,463.896059 184.046786,468.475318 C186.4958,473.054577 187.8,477.596749 187.8,490.122587 L187.8,586.277413 C187.8,598.803251 186.4958,603.345423 184.046786,607.924682 C181.597771,612.503941 178.003941,616.097771 173.424682,618.546786 C168.845423,620.9958 164.303251,622.3 151.777413,622.3 L55.6225871,622.3 C43.0967488,622.3 38.5545771,620.9958 33.9753179,618.546786 C29.3960586,616.097771 25.8022291,612.503941 23.3532145,607.924682 C20.9041998,603.345423 19.6,598.803251 19.6,586.277413 L19.6,490.122587 C19.6,477.596749 20.9041998,473.054577 23.3532145,468.475318 C25.8022291,463.896059 29.3960586,460.302229 33.9753179,457.853214 C38.5545771,455.4042 43.0967488,454.1 55.6225871,454.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,Yt=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/small/5/short</title>
    <g id="14P/large/widgets/small/5/short" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M55.6225871,454.1 L151.777413,454.1 C164.303251,454.1 168.845423,455.4042 173.424682,457.853214 C178.003941,460.302229 181.597771,463.896059 184.046786,468.475318 C186.4958,473.054577 187.8,477.596749 187.8,490.122587 L187.8,586.277413 C187.8,598.803251 186.4958,603.345423 184.046786,607.924682 C181.597771,612.503941 178.003941,616.097771 173.424682,618.546786 C168.845423,620.9958 164.303251,622.3 151.777413,622.3 L55.6225871,622.3 C43.0967488,622.3 38.5545771,620.9958 33.9753179,618.546786 C29.3960586,616.097771 25.8022291,612.503941 23.3532145,607.924682 C20.9041998,603.345423 19.6,598.803251 19.6,586.277413 L19.6,490.122587 C19.6,477.596749 20.9041998,473.054577 23.3532145,468.475318 C25.8022291,463.896059 29.3960586,460.302229 33.9753179,457.853214 C38.5545771,455.4042 43.0967488,454.1 55.6225871,454.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,Xt=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/small/6/big</title>
    <g id="14P/large/widgets/small/6/big" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M242.222587,454.1 L338.377413,454.1 C350.903251,454.1 355.445423,455.4042 360.024682,457.853214 C364.603941,460.302229 368.197771,463.896059 370.646786,468.475318 C373.0958,473.054577 374.4,477.596749 374.4,490.122587 L374.4,586.277413 C374.4,598.803251 373.0958,603.345423 370.646786,607.924682 C368.197771,612.503941 364.603941,616.097771 360.024682,618.546786 C355.445423,620.9958 350.903251,622.3 338.377413,622.3 L242.222587,622.3 C229.696749,622.3 225.154577,620.9958 220.575318,618.546786 C215.996059,616.097771 212.402229,612.503941 209.953214,607.924682 C207.5042,603.345423 206.2,598.803251 206.2,586.277413 L206.2,490.122587 C206.2,477.596749 207.5042,473.054577 209.953214,468.475318 C212.402229,463.896059 215.996059,460.302229 220.575318,457.853214 C225.154577,455.4042 229.696749,454.1 242.222587,454.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,Zt=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/small/6/default</title>
    <g id="14P/large/widgets/small/6/default" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M242.222587,454.1 L338.377413,454.1 C350.903251,454.1 355.445423,455.4042 360.024682,457.853214 C364.603941,460.302229 368.197771,463.896059 370.646786,468.475318 C373.0958,473.054577 374.4,477.596749 374.4,490.122587 L374.4,586.277413 C374.4,598.803251 373.0958,603.345423 370.646786,607.924682 C368.197771,612.503941 364.603941,616.097771 360.024682,618.546786 C355.445423,620.9958 350.903251,622.3 338.377413,622.3 L242.222587,622.3 C229.696749,622.3 225.154577,620.9958 220.575318,618.546786 C215.996059,616.097771 212.402229,612.503941 209.953214,607.924682 C207.5042,603.345423 206.2,598.803251 206.2,586.277413 L206.2,490.122587 C206.2,477.596749 207.5042,473.054577 209.953214,468.475318 C212.402229,463.896059 215.996059,460.302229 220.575318,457.853214 C225.154577,455.4042 229.696749,454.1 242.222587,454.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,Qt=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/small/6/depths</title>
    <g id="14P/large/widgets/small/6/depths" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M242.222587,454.1 L338.377413,454.1 C350.903251,454.1 355.445423,455.4042 360.024682,457.853214 C364.603941,460.302229 368.197771,463.896059 370.646786,468.475318 C373.0958,473.054577 374.4,477.596749 374.4,490.122587 L374.4,586.277413 C374.4,598.803251 373.0958,603.345423 370.646786,607.924682 C368.197771,612.503941 364.603941,616.097771 360.024682,618.546786 C355.445423,620.9958 350.903251,622.3 338.377413,622.3 L242.222587,622.3 C229.696749,622.3 225.154577,620.9958 220.575318,618.546786 C215.996059,616.097771 212.402229,612.503941 209.953214,607.924682 C207.5042,603.345423 206.2,598.803251 206.2,586.277413 L206.2,490.122587 C206.2,477.596749 207.5042,473.054577 209.953214,468.475318 C212.402229,463.896059 215.996059,460.302229 220.575318,457.853214 C225.154577,455.4042 229.696749,454.1 242.222587,454.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,$t=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/small/6/far</title>
    <g id="14P/large/widgets/small/6/far" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M242.222587,454.1 L338.377413,454.1 C350.903251,454.1 355.445423,455.4042 360.024682,457.853214 C364.603941,460.302229 368.197771,463.896059 370.646786,468.475318 C373.0958,473.054577 374.4,477.596749 374.4,490.122587 L374.4,586.277413 C374.4,598.803251 373.0958,603.345423 370.646786,607.924682 C368.197771,612.503941 364.603941,616.097771 360.024682,618.546786 C355.445423,620.9958 350.903251,622.3 338.377413,622.3 L242.222587,622.3 C229.696749,622.3 225.154577,620.9958 220.575318,618.546786 C215.996059,616.097771 212.402229,612.503941 209.953214,607.924682 C207.5042,603.345423 206.2,598.803251 206.2,586.277413 L206.2,490.122587 C206.2,477.596749 207.5042,473.054577 209.953214,468.475318 C212.402229,463.896059 215.996059,460.302229 220.575318,457.853214 C225.154577,455.4042 229.696749,454.1 242.222587,454.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,en=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/small/6/raised</title>
    <g id="14P/large/widgets/small/6/raised" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M242.222587,454.1 L338.377413,454.1 C350.903251,454.1 355.445423,455.4042 360.024682,457.853214 C364.603941,460.302229 368.197771,463.896059 370.646786,468.475318 C373.0958,473.054577 374.4,477.596749 374.4,490.122587 L374.4,586.277413 C374.4,598.803251 373.0958,603.345423 370.646786,607.924682 C368.197771,612.503941 364.603941,616.097771 360.024682,618.546786 C355.445423,620.9958 350.903251,622.3 338.377413,622.3 L242.222587,622.3 C229.696749,622.3 225.154577,620.9958 220.575318,618.546786 C215.996059,616.097771 212.402229,612.503941 209.953214,607.924682 C207.5042,603.345423 206.2,598.803251 206.2,586.277413 L206.2,490.122587 C206.2,477.596749 207.5042,473.054577 209.953214,468.475318 C212.402229,463.896059 215.996059,460.302229 220.575318,457.853214 C225.154577,455.4042 229.696749,454.1 242.222587,454.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,tn=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="393px" height="852px" viewBox="0 0 393 852" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>14P/large/widgets/small/6/short</title>
    <g id="14P/large/widgets/small/6/short" stroke="none" fill="none" fill-rule="evenodd">
        <path d="M242.222587,454.1 L338.377413,454.1 C350.903251,454.1 355.445423,455.4042 360.024682,457.853214 C364.603941,460.302229 368.197771,463.896059 370.646786,468.475318 C373.0958,473.054577 374.4,477.596749 374.4,490.122587 L374.4,586.277413 C374.4,598.803251 373.0958,603.345423 370.646786,607.924682 C368.197771,612.503941 364.603941,616.097771 360.024682,618.546786 C355.445423,620.9958 350.903251,622.3 338.377413,622.3 L242.222587,622.3 C229.696749,622.3 225.154577,620.9958 220.575318,618.546786 C215.996059,616.097771 212.402229,612.503941 209.953214,607.924682 C207.5042,603.345423 206.2,598.803251 206.2,586.277413 L206.2,490.122587 C206.2,477.596749 207.5042,473.054577 209.953214,468.475318 C212.402229,463.896059 215.996059,460.302229 220.575318,457.853214 C225.154577,455.4042 229.696749,454.1 242.222587,454.1 Z" id="Rectangle" fill="color(display-p3 1.000 0.000 0.000)"></path>
    </g>
</svg>`,E={"14P/large":`M196.0 841.8L194.7 841.8L193.3 841.8L192.0 841.8L190.7 841.8L189.3 841.8L188.0 841.8L186.7 841.8L185.3 841.8L184.0 841.8L182.7 841.8L181.3 841.8L180.0 841.8L178.7 841.8L177.3 841.8L176.0 841.8L174.7 841.8L173.3 841.8L172.0 841.8L170.7 841.8L169.3 841.8L168.0 841.8L166.7 841.8L165.3 841.8L164.0 841.8L162.7 841.8L161.3 841.8L160.0 841.8L158.7 841.8L157.3 841.8L156.0 841.8L154.7 841.8L153.3 841.8L152.0 841.8L150.7 841.8L149.3 841.8L148.0 841.8L146.7 841.8L145.3 841.8L144.0 841.8L142.7 841.8L141.3 841.8L140.0 841.8L138.7 841.8L137.3 841.8L136.0 841.8L134.7 841.8L133.3 841.8L132.0 841.8L130.7 841.8L129.3 841.8L128.0 841.8L126.7 841.8L125.3 841.8L124.0 841.8L122.7 841.8L121.3 841.8L120.0 841.8L118.7 841.8L117.3 841.8L116.0 841.8L114.7 841.8L113.3 841.8L112.0 841.8L110.7 841.8L109.3 841.8L108.0 841.8L106.7 841.8L105.3 841.8L104.0 841.8L102.7 841.8L101.3 841.8L100.0 841.8L98.7 841.8L97.3 841.8L96.0 841.8L94.7 841.8L93.3 841.8L92.0 841.8L90.7 841.8L89.3 841.8L88.0 841.8L86.7 841.8L85.3 841.8L84.0 841.8L82.7 841.8L81.3 841.8L80.0 841.8L78.7 841.8L77.3 841.8L76.0 841.8L74.7 841.8L73.3 841.8L72.0 841.8L70.7 841.8L69.3 841.5L68.0 841.5L66.7 841.5L65.3 841.5L64.0 841.5L62.7 841.5L61.3 841.5L60.0 841.5L58.7 841.5L57.3 841.5L56.0 841.5L54.7 841.2L53.3 841.2L52.0 841.2L50.7 841.2L49.3 840.8L48.0 840.8L46.7 840.8L45.3 840.5L44.0 840.5L42.7 840.2L41.3 839.8L40.0 839.5L38.7 839.2L37.3 838.8L36.0 838.5L34.7 837.8L33.3 837.5L32.0 836.8L30.7 836.2L29.3 835.2L28.0 834.5L26.7 833.5L25.3 832.5L24.3 831.5L22.7 830.2L21.3 828.8L20.0 827.5L19.0 826.2L18.0 824.8L17.0 823.5L16.3 822.2L15.3 820.8L14.7 819.5L14.0 818.2L13.7 816.8L13.0 815.5L12.7 814.2L12.0 812.8L11.7 811.5L11.3 810.2L11.0 808.8L11.0 807.5L10.7 806.2L10.7 804.8L10.3 803.5L10.3 802.2L10.3 800.8L10.0 799.5L10.0 798.2L10.0 796.8L10.0 795.5L10.0 794.2L10.0 792.8L10.0 791.5L10.0 790.2L10.0 788.8L10.0 787.5L10.0 786.2L10.0 784.8L10.0 783.5L10.0 782.2L10.0 780.8L10.0 779.5L10.0 778.2L10.0 776.8L10.0 775.5L10.0 774.2L10.3 772.8L10.3 771.5L10.3 770.2L10.7 768.8L10.7 767.5L11.0 766.2L11.3 764.8L11.7 763.5L12.0 762.2L12.3 760.8L12.7 759.5L13.3 758.2L13.7 756.8L14.3 755.5L15.0 754.2L15.7 752.8L16.7 751.5L17.7 750.2L18.7 748.8L19.7 747.5L20.7 746.2L22.0 744.8L23.3 743.5L24.7 742.5L25.7 741.5L27.3 740.5L28.7 739.5L30.0 738.5L31.3 737.8L32.7 737.2L34.0 736.8L35.3 736.2L36.7 735.8L38.0 735.2L39.3 734.8L40.7 734.5L42.0 734.5L43.3 734.2L44.7 733.8L46.0 733.8L47.3 733.5L48.7 733.5L50.0 733.2L51.3 733.2L52.7 733.2L54.0 733.2L55.3 733.2L56.7 732.8L58.0 732.8L59.3 732.8L60.7 732.8L62.0 732.8L63.3 732.8L64.7 732.8L66.0 732.8L67.3 732.8L68.7 732.8L70.0 732.8L71.3 732.5L72.7 732.5L74.0 732.5L75.3 732.5L76.7 732.5L78.0 732.5L79.3 732.5L80.7 732.5L82.0 732.5L83.3 732.5L84.7 732.5L86.0 732.5L87.3 732.5L88.7 732.5L90.0 732.5L91.3 732.5L92.7 732.5L94.0 732.5L95.3 732.5L96.7 732.5L98.0 732.5L99.3 732.5L100.7 732.5L102.0 732.5L103.3 732.5L104.7 732.5L106.0 732.5L107.3 732.5L108.7 732.5L110.0 732.5L111.3 732.5L112.7 732.5L114.0 732.5L115.3 732.5L116.7 732.5L118.0 732.5L119.3 732.5L120.7 732.5L122.0 732.5L123.3 732.5L124.7 732.5L126.0 732.5L127.3 732.5L128.7 732.5L130.0 732.5L131.3 732.5L132.7 732.5L134.0 732.5L135.3 732.5L136.7 732.5L138.0 732.5L139.3 732.5L140.7 732.5L142.0 732.5L143.3 732.5L144.7 732.5L146.0 732.5L147.3 732.5L148.7 732.5L150.0 732.5L151.3 732.5L152.7 732.5L154.0 732.5L155.3 732.5L156.7 732.5L158.0 732.5L159.3 732.5L160.7 732.5L162.0 732.5L231.0 732.5L232.3 732.5L233.7 732.5L235.0 732.5L236.3 732.5L237.7 732.5L239.0 732.5L240.3 732.5L241.7 732.5L243.0 732.5L244.3 732.5L245.7 732.5L247.0 732.5L248.3 732.5L249.7 732.5L251.0 732.5L252.3 732.5L253.7 732.5L255.0 732.5L256.3 732.5L257.7 732.5L259.0 732.5L260.3 732.5L261.7 732.5L263.0 732.5L264.3 732.5L265.7 732.5L267.0 732.5L268.3 732.5L269.7 732.5L271.0 732.5L272.3 732.5L273.7 732.5L275.0 732.5L276.3 732.5L277.7 732.5L279.0 732.5L280.3 732.5L281.7 732.5L283.0 732.5L284.3 732.5L285.7 732.5L287.0 732.5L288.3 732.5L289.7 732.5L291.0 732.5L292.3 732.5L293.7 732.5L295.0 732.5L296.3 732.5L297.7 732.5L299.0 732.5L300.3 732.5L301.7 732.5L303.0 732.5L304.3 732.5L305.7 732.5L307.0 732.5L308.3 732.5L309.7 732.5L311.0 732.5L312.3 732.5L313.7 732.5L315.0 732.5L316.3 732.5L317.7 732.5L319.0 732.5L320.3 732.5L321.7 732.5L323.0 732.8L324.3 732.8L325.7 732.8L327.0 732.8L328.3 732.8L329.7 732.8L331.0 732.8L332.3 732.8L333.7 732.8L335.0 732.8L336.3 732.8L337.7 733.2L339.0 733.2L340.3 733.2L341.7 733.2L343.0 733.2L344.3 733.5L345.7 733.5L347.0 733.8L348.3 733.8L349.7 734.2L351.0 734.5L352.3 734.5L353.7 734.8L355.0 735.2L356.3 735.8L357.7 736.2L359.0 736.8L360.3 737.2L361.7 737.8L363.0 738.5L364.3 739.5L365.7 740.5L367.3 741.5L368.3 742.5L369.7 743.5L371.0 744.8L372.3 746.2L373.3 747.5L374.3 748.8L375.3 750.2L376.3 751.5L377.3 752.8L378.0 754.2L378.7 755.5L379.3 756.8L379.7 758.2L380.3 759.5L380.7 760.8L381.0 762.2L381.3 763.5L381.7 764.8L382.0 766.2L382.3 767.5L382.3 768.8L382.7 770.2L382.7 771.5L382.7 772.8L383.0 774.2L383.0 775.5L383.0 776.8L383.0 778.2L383.0 779.5L383.0 780.8L383.0 782.2L383.0 783.5L383.0 784.8L383.0 786.2L383.0 787.5L383.0 788.8L383.0 790.2L383.0 791.5L383.0 792.8L383.0 794.2L383.0 795.5L383.0 796.8L383.0 798.2L383.0 799.5L382.7 800.8L382.7 802.2L382.7 803.5L382.3 804.8L382.3 806.2L382.0 807.5L382.0 808.8L381.7 810.2L381.3 811.5L381.0 812.8L380.3 814.2L380.0 815.5L379.3 816.8L379.0 818.2L378.3 819.5L377.7 820.8L376.7 822.2L376.0 823.5L375.0 824.8L374.0 826.2L373.0 827.5L371.7 828.8L370.3 830.2L368.7 831.5L367.7 832.5L366.3 833.5L365.0 834.5L363.7 835.2L362.3 836.2L361.0 836.8L359.7 837.5L358.3 837.8L357.0 838.5L355.7 838.8L354.3 839.2L353.0 839.5L351.7 839.8L350.3 840.2L349.0 840.5L347.7 840.5L346.3 840.8L345.0 840.8L343.7 840.8L342.3 841.2L341.0 841.2L339.7 841.2L338.3 841.2L337.0 841.5L335.7 841.5L334.3 841.5L333.0 841.5L331.7 841.5L330.3 841.5L329.0 841.5L327.7 841.5L326.3 841.5L325.0 841.5L323.7 841.5L322.3 841.8L321.0 841.8L319.7 841.8L318.3 841.8L317.0 841.8L315.7 841.8L314.3 841.8L313.0 841.8L311.7 841.8L310.3 841.8L309.0 841.8L307.7 841.8L306.3 841.8L305.0 841.8L303.7 841.8L302.3 841.8L301.0 841.8L299.7 841.8L298.3 841.8L297.0 841.8L295.7 841.8L294.3 841.8L293.0 841.8L291.7 841.8L290.3 841.8L289.0 841.8L287.7 841.8L286.3 841.8L285.0 841.8L283.7 841.8L282.3 841.8L281.0 841.8L279.7 841.8L278.3 841.8L277.0 841.8L275.7 841.8L274.3 841.8L273.0 841.8L271.7 841.8L270.3 841.8L269.0 841.8L267.7 841.8L266.3 841.8L265.0 841.8L263.7 841.8L262.3 841.8L261.0 841.8L259.7 841.8L258.3 841.8L257.0 841.8L255.7 841.8L254.3 841.8L253.0 841.8L251.7 841.8L250.3 841.8L249.0 841.8L247.7 841.8L246.3 841.8L245.0 841.8L243.7 841.8L242.3 841.8L241.0 841.8L239.7 841.8L238.3 841.8L237.0 841.8L235.7 841.8L234.3 841.8L233.0 841.8L231.7 841.8L230.3 841.8L229.0 841.8L227.7 841.8L226.3 841.8L225.0 841.8L223.7 841.8L222.3 841.8L221.0 841.8L219.7 841.8L218.3 841.8L217.0 841.8L215.7 841.8L214.3 841.8L213.0 841.8L211.7 841.8L210.3 841.8L209.0 841.8L207.7 841.8L206.3 841.8L205.0 841.8L203.7 841.8L202.3 841.8L201.0 841.8L199.7 841.8L198.3 841.8L197.0 841.8Z`,"14P/default":`M59.7 730.7L46.0 731.7L41.0 732.7L37.7 733.7L35.0 734.7L33.0 735.7L31.3 736.7L29.7 737.7L28.3 738.7L27.0 739.7L25.7 740.7L24.7 741.7L23.7 742.7L22.7 743.7L22.0 744.7L21.0 745.7L20.3 746.7L19.7 747.7L19.0 748.7L18.3 749.7L17.7 750.7L17.0 751.7L16.7 752.7L16.0 753.7L15.7 754.7L15.3 755.7L15.0 756.7L14.7 757.7L14.3 758.7L14.0 759.7L13.7 760.7L13.7 761.7L13.3 762.7L13.0 763.7L13.0 764.7L13.0 765.7L12.7 766.7L12.7 767.7L12.7 768.7L12.3 769.7L12.3 770.7L12.3 771.7L12.3 772.7L12.3 773.7L12.3 774.7L12.3 775.7L12.3 776.7L12.3 777.7L12.3 778.7L12.3 779.7L12.3 780.7L12.3 781.7L12.3 782.7L12.3 783.7L12.3 784.7L12.3 785.7L12.3 786.7L12.3 787.7L12.3 788.7L12.3 789.7L12.3 790.7L12.3 791.7L12.3 792.7L12.3 793.7L12.3 794.7L12.3 795.7L12.3 796.7L12.3 797.7L12.3 798.7L12.3 799.7L12.3 800.7L12.7 801.7L12.7 802.7L12.7 803.7L13.0 804.7L13.0 805.7L13.0 806.7L13.3 807.7L13.7 808.7L13.7 809.7L14.0 810.7L14.3 811.7L14.7 812.7L15.0 813.7L15.3 814.7L15.7 815.7L16.0 816.7L16.7 817.7L17.0 818.7L17.7 819.7L18.3 820.7L19.0 821.7L19.7 822.7L20.3 823.7L21.0 824.7L22.0 825.7L22.7 826.7L23.7 827.7L24.7 828.7L25.7 829.7L27.0 830.7L28.3 831.7L29.7 832.7L31.3 833.7L33.0 834.7L35.0 835.7L37.7 836.7L41.0 837.7L46.0 838.7L59.7 839.7L333.3 839.7L347.0 838.7L352.0 837.7L355.3 836.7L358.0 835.7L360.0 834.7L361.7 833.7L363.3 832.7L364.7 831.7L366.0 830.7L367.3 829.7L368.3 828.7L369.3 827.7L370.3 826.7L371.0 825.7L372.0 824.7L372.7 823.7L373.3 822.7L374.0 821.7L374.7 820.7L375.3 819.7L376.0 818.7L376.3 817.7L377.0 816.7L377.3 815.7L377.7 814.7L378.0 813.7L378.3 812.7L378.7 811.7L379.0 810.7L379.3 809.7L379.3 808.7L379.7 807.7L380.0 806.7L380.0 805.7L380.0 804.7L380.3 803.7L380.3 802.7L380.3 801.7L380.7 800.7L380.7 799.7L380.7 798.7L380.7 797.7L380.7 796.7L380.7 795.7L380.7 794.7L380.7 793.7L380.7 792.7L380.7 791.7L380.7 790.7L380.7 789.7L380.7 788.7L380.7 787.7L380.7 786.7L380.7 785.7L380.7 784.7L380.7 783.7L380.7 782.7L380.7 781.7L380.7 780.7L380.7 779.7L380.7 778.7L380.7 777.7L380.7 776.7L380.7 775.7L380.7 774.7L380.7 773.7L380.7 772.7L380.7 771.7L380.7 770.7L380.7 769.7L380.3 768.7L380.3 767.7L380.3 766.7L380.0 765.7L380.0 764.7L380.0 763.7L379.7 762.7L379.3 761.7L379.3 760.7L379.0 759.7L378.7 758.7L378.3 757.7L378.0 756.7L377.7 755.7L377.3 754.7L377.0 753.7L376.3 752.7L376.0 751.7L375.3 750.7L374.7 749.7L374.0 748.7L373.3 747.7L372.7 746.7L372.0 745.7L371.0 744.7L370.3 743.7L369.3 742.7L368.3 741.7L367.3 740.7L366.0 739.7L364.7 738.7L363.3 737.7L361.7 736.7L360.0 735.7L358.0 734.7L355.3 733.7L352.0 732.7L347.0 731.7L333.3 730.7Z`},D=Object.assign({"../../../../shortcuts/wallcraft/source images/14P/border/btns-no-notch.svg":ne,"../../../../shortcuts/wallcraft/source images/14P/border/btns.svg":re,"../../../../shortcuts/wallcraft/source images/14P/border/hide-island.svg":ie,"../../../../shortcuts/wallcraft/source images/14P/border/holo-dark.svg":ae,"../../../../shortcuts/wallcraft/source images/14P/border/holo-gold.svg":oe,"../../../../shortcuts/wallcraft/source images/14P/border/holo-metal.svg":se,"../../../../shortcuts/wallcraft/source images/14P/border/sink.svg":ce,"../../../../shortcuts/wallcraft/source images/14P/border/spectrum.svg":le,"../../../../shortcuts/wallcraft/source images/14P/default/dock/cutaway-blue.svg":ue,"../../../../shortcuts/wallcraft/source images/14P/default/dock/cutaway-green.svg":de,"../../../../shortcuts/wallcraft/source images/14P/default/dock/cutaway-orange.svg":fe,"../../../../shortcuts/wallcraft/source images/14P/default/dock/cutaway-pink.svg":pe,"../../../../shortcuts/wallcraft/source images/14P/default/dock/cutaway-purple.svg":me,"../../../../shortcuts/wallcraft/source images/14P/default/dock/cutaway-red.svg":he,"../../../../shortcuts/wallcraft/source images/14P/default/dock/cutaway-trans.svg":ge,"../../../../shortcuts/wallcraft/source images/14P/default/dock/cutaway-white.svg":_e,"../../../../shortcuts/wallcraft/source images/14P/default/dock/cutaway-yellow.svg":ve,"../../../../shortcuts/wallcraft/source images/14P/default/dock/cutaway.svg":ye,"../../../../shortcuts/wallcraft/source images/14P/default/dock/separator.svg":be,"../../../../shortcuts/wallcraft/source images/14P/default/icons/big/1.svg":xe,"../../../../shortcuts/wallcraft/source images/14P/default/icons/default/1.svg":Se,"../../../../shortcuts/wallcraft/source images/14P/default/icons/depths/1.svg":Ce,"../../../../shortcuts/wallcraft/source images/14P/default/icons/far/1.svg":we,"../../../../shortcuts/wallcraft/source images/14P/default/icons/raised/1.svg":Te,"../../../../shortcuts/wallcraft/source images/14P/default/icons/short/1.svg":Ee,"../../../../shortcuts/wallcraft/source images/14P/large/dock/cutaway-blue.svg":De,"../../../../shortcuts/wallcraft/source images/14P/large/dock/cutaway-green.svg":Oe,"../../../../shortcuts/wallcraft/source images/14P/large/dock/cutaway-orange.svg":ke,"../../../../shortcuts/wallcraft/source images/14P/large/dock/cutaway-pink.svg":Ae,"../../../../shortcuts/wallcraft/source images/14P/large/dock/cutaway-purple.svg":je,"../../../../shortcuts/wallcraft/source images/14P/large/dock/cutaway-red.svg":Me,"../../../../shortcuts/wallcraft/source images/14P/large/dock/cutaway-trans.svg":Ne,"../../../../shortcuts/wallcraft/source images/14P/large/dock/cutaway-white.svg":Pe,"../../../../shortcuts/wallcraft/source images/14P/large/dock/cutaway-yellow.svg":Fe,"../../../../shortcuts/wallcraft/source images/14P/large/dock/cutaway.svg":Ie,"../../../../shortcuts/wallcraft/source images/14P/large/dock/separator.svg":Le,"../../../../shortcuts/wallcraft/source images/14P/large/icons/big/1.svg":Re,"../../../../shortcuts/wallcraft/source images/14P/large/icons/default/1.svg":ze,"../../../../shortcuts/wallcraft/source images/14P/large/icons/depths/1.svg":Be,"../../../../shortcuts/wallcraft/source images/14P/large/icons/far/1.svg":Ve,"../../../../shortcuts/wallcraft/source images/14P/large/icons/raised/1.svg":He,"../../../../shortcuts/wallcraft/source images/14P/large/icons/short/1.svg":Ue,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/large/1/big.svg":We,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/large/1/default.svg":Ge,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/large/1/depths.svg":Ke,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/large/1/far.svg":qe,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/large/1/raised.svg":Je,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/large/1/short.svg":Ye,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/large/2/big.svg":Xe,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/large/2/default.svg":Ze,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/large/2/depths.svg":Qe,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/large/2/far.svg":$e,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/large/2/raised.svg":et,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/large/2/short.svg":tt,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/medium/1/big.svg":nt,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/medium/1/default.svg":rt,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/medium/1/depths.svg":it,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/medium/1/far.svg":at,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/medium/1/raised.svg":ot,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/medium/1/short.svg":st,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/medium/2/big.svg":ct,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/medium/2/default.svg":lt,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/medium/2/depths.svg":ut,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/medium/2/far.svg":dt,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/medium/2/raised.svg":ft,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/medium/2/short.svg":pt,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/medium/3/big.svg":mt,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/medium/3/default.svg":ht,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/medium/3/depths.svg":gt,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/medium/3/far.svg":_t,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/medium/3/raised.svg":vt,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/medium/3/short.svg":yt,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/small/1/big.svg":bt,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/small/1/default.svg":xt,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/small/1/depths.svg":St,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/small/1/far.svg":Ct,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/small/1/raised.svg":wt,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/small/1/short.svg":Tt,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/small/2/big.svg":Et,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/small/2/default.svg":Dt,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/small/2/depths.svg":Ot,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/small/2/far.svg":kt,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/small/2/raised.svg":At,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/small/2/short.svg":jt,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/small/3/big.svg":Mt,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/small/3/default.svg":Nt,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/small/3/depths.svg":Pt,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/small/3/far.svg":Ft,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/small/3/raised.svg":It,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/small/3/short.svg":Lt,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/small/4/big.svg":Rt,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/small/4/default.svg":zt,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/small/4/depths.svg":Bt,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/small/4/far.svg":Vt,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/small/4/raised.svg":Ht,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/small/4/short.svg":Ut,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/small/5/big.svg":Wt,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/small/5/default.svg":Gt,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/small/5/depths.svg":Kt,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/small/5/far.svg":qt,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/small/5/raised.svg":Jt,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/small/5/short.svg":Yt,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/small/6/big.svg":Xt,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/small/6/default.svg":Zt,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/small/6/depths.svg":Qt,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/small/6/far.svg":$t,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/small/6/raised.svg":en,"../../../../shortcuts/wallcraft/source images/14P/large/widgets/small/6/short.svg":tn}),nn=new Set([`btns`,`btns-no-notch`]),O=Object.entries(D).flatMap(([e,t])=>{let n=e.match(/source images\/([^/]+)\/border\/([^/]+)\.svg$/);return n?[{screen:n[1],style:n[2],svg:t}]:[]}),k=new Map;function A(e,t,n=1){let r=`${e}/${t}/${n}`;if(!k.has(r)){if(n!==1)for(let e of[...k.keys()].filter(e=>!e.endsWith(`/1`)).slice(0,-4))k.delete(e);let a=O.find(e=>e.style===t),o=i(e);k.set(r,a&&o?s(a.svg,o,n):null)}return k.get(r)}function rn(e){let t=O.find(t=>t.style===e);return!!(t&&/stroke-width|feMorphology/.test(t.svg))}function an(e){let t=O.find(t=>t.style===e)?.svg.match(/<linearGradient([^>]*)>([\s\S]*?)<\/linearGradient>/);if(!t)return null;let n=e=>parseFloat(t[1].match(RegExp(`${e}="([^"]+)"`))?.[1]??`0`),r=Math.round(Math.atan2(n(`x2`)-n(`x1`),n(`y1`)-n(`y2`))*180/Math.PI),i=[...t[2].matchAll(/<stop stop-color="([^"]+)" offset="([^"]+)"/g)].map(e=>`${e[1]} ${parseFloat(e[2]).toFixed(1)}%`);return i.length?`linear-gradient(${r}deg, ${i.join(`, `)})`:null}function j(e,t,n,r=1){let i=A(e,n,r);return i?{key:`border:${e}/${n}/${r}`,screen:e,layout:t,kind:`border`,style:n,slot:1,svg:i,anchor:`screen`}:null}var on=/color\(display-p3 1\.000 0\.000 0\.000\)/,sn=e=>on.test(e)&&!/<filter|Gradient/.test(e);function M(e,t){let n=e.indexOf(`source images/`);if(n<0||sn(t))return null;let r=e.slice(n+14).replace(/\.svg$/,``).split(`/`),[i,a,o]=r;if(a!==`large`&&a!=="default")return null;let s={screen:i,layout:a,svg:t};return o===`icons`&&r.length===5?{...s,kind:`icon`,style:r[3],slot:Number(r[4]),key:e}:o===`widgets`&&r.length===6&&[`small`,`medium`,`large`].includes(r[3])?{...s,kind:`widget-${r[3]}`,style:r[5],slot:Number(r[4]),key:e}:o===`dock`&&r.length===4?{...s,kind:`dock`,style:r[3],slot:1,key:e,anchor:`bottom`}:null}var N=Object.entries(D).map(([e,t])=>M(e,t)).filter(e=>!!(e&&e.slot>0));function P(e){let t=i(e.screen)?.layouts[e.layout];if(t){if(e.kind===`border`){let t=i(e.screen);return{x:0,y:0,w:t.ptWidth,h:t.ptHeight}}return e.kind===`icon`?t.icons[e.slot-1]:e.kind===`dock`?t.dock:t.widgets[e.kind.slice(7)][e.slot-1]}}function cn(n,r,a){let o=i(n)?.layouts[r],s=o&&P({screen:n,layout:r,kind:a,slot:1});if(!o||!s)return null;let c=a===`icon`?o.radius.icon:a===`dock`?o.radius.dock:o.radius.widget,l=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 393 852"><defs><filter id="shadow" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#000" flood-opacity="0.3"/></filter></defs><path d="${(a===`icon`?t(s.x,s.y,s.w,s.h):e(s.x,s.y,s.w,s.h,c)).toSvg(3)}" fill="#fff" fill-opacity="0.2" stroke="#fff" stroke-opacity="0.45" stroke-width="0.75" filter="url(#shadow)"/></svg>`;return{key:`placeholder:${n}/${r}/${a}`,screen:n,layout:r,kind:a,style:`placeholder`,slot:1,svg:l}}var ln=e=>{let t=(e.match(/-?\d*\.?\d+(?:e-?\d+)?/g)??[]).map(Number),n=t.filter((e,t)=>t%2==0),r=t.filter((e,t)=>t%2==1);return{x:Math.min(...n),y:Math.min(...r),w:Math.max(...n)-Math.min(...n),h:Math.max(...r)-Math.min(...r)}},F=new Map;function I(e,t){let n=`${t}:${e.key}`;return F.has(n)||F.set(n,z(e,t)),F.get(n)}var L=new Map;function R(e){return L.has(e.key)||L.set(e.key,z(e,`icon`)??e),L.get(e.key)}function z(n,r){let a=i(n.screen)?.layouts[n.layout],o=P(n),s=r===`icon`?o:P({...n,kind:r,slot:1}),c=r===`icon`?a?.radius.icon:a?.radius.widget;if(!a||!o||!s)return null;let l=0,u=n.svg.replace(/(<path\b[^>]*\sd=")([^"]+)(")/g,(n,i,a,u)=>{let d=ln(a);if(Math.abs(d.w-o.w)>4||Math.abs(d.h-o.h)>4||Math.abs(d.x-o.x)>4||Math.abs(d.y-o.y)>4)return n;l++;let f=o.x-d.x,p=o.y-d.y,m=(d.w-o.w)/2,h={x:s.x-f,y:s.y-p,w:s.w+(d.w-o.w),h:s.h+(d.h-o.h)};return i+(r===`icon`?t(h.x,h.y,h.w,h.h):e(h.x,h.y,h.w,h.h,c+m)).toSvg(3)+u});return l?r===`icon`?{...n,svg:u,key:`shaped:${n.key}`}:{...n,kind:r,slot:1,svg:u,key:`derived:${r}:${n.key}`}:null}function B(e,t,n,r){let a=n=>{let i=r.filter(e=>e.layout===t&&e.kind===n),a=i.filter(t=>t.screen===e);return a.length?a:i},o=a(n);if(n===`dock`&&i(e)?.layouts[t]?.radius.dock===0)return o.filter(t=>t.screen===e);if(n===`icon`)return o.map(R);if(n===`dock`||n===`border`)return o;let s=new Set(o.map(e=>e.style)),c=a(`icon`).filter(e=>!s.has(e.style)).map(e=>I(e,n)).filter(e=>!!e);return[...o,...c]}function V(t,n=0){let i=r(t,n);return e(i.x,i.y,i.w,i.h,i.r,i.corner)}var H={"solid-242424":`#242424`,"solid-ababab":`#ababab`};function un(e,t,n){let r=i(e)?.layouts[t];if(!r)return null;r.dock;let a=`<svg xmlns="http://www.w3.org/2000/svg"><defs><filter id="lift" x="-10%" y="-30%" width="120%" height="160%"><feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#000" flood-opacity="0.25"/></filter></defs><path d="${V(r,r.radius.dock===0?0:3.5).toSvg(3)}" fill="${H[n]}" filter="url(#lift)"/></svg>`;return{key:`solid:${e}/${t}/${n}`,screen:e,layout:t,kind:`dock`,style:n,slot:1,svg:a}}var U=[`pill`,`split`,`wells`,`outline`,`band`,`section`,`ledge`],W=[`trim`,`trim-thin`,`trim-wide`,`trim-lit`,`trim-soft`],G=`frosted`,K=`simulator-trace`,dn=`#242424`,q=e=>U.includes(e??``),J=e=>W.includes(e??``),Y=e=>/^#[0-9a-f]{6}$/i.test(e??``)?e:null;function X(e,t,n,a={}){let o=i(e),s=o?.layouts[t];if(!o||!s||!J(n))return null;let c=n===`trim-thin`?3:n===`trim-wide`?10:6,l=Y(a.color)??`#3a3a3c`,u=Y(a.color2),d=V(s,c).toSvg(3),f=V(s,0).toSvg(3),p=n===`trim-soft`?2.6:n===`trim-thin`?1:1.6,m=n===`trim-soft`?.8:1,h=u?`url(#paint)`:n===`trim-soft`?`url(#soft)`:l,g=r(s,c),_=`<svg xmlns="http://www.w3.org/2000/svg">${`<defs>`+(u?`<linearGradient id="paint" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${l}"/><stop offset="1" stop-color="${u}"/></linearGradient>`:``)+`<linearGradient id="soft" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${l}" stop-opacity="0.82"/><stop offset="1" stop-color="${l}"/></linearGradient><clipPath id="band"><path d="${d}${f}" clip-rule="evenodd"/></clipPath><filter id="blur" x="${g.x-20}" y="${g.y-20}" width="${g.w+40}" height="${g.h+40}" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="${p}"/></filter><linearGradient id="lit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0.5"/><stop offset="0.12" stop-color="#fff" stop-opacity="0"/><stop offset="0.88" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity="0.3"/></linearGradient><linearGradient id="sides" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity="0.6"/><stop offset="0.07" stop-color="#000" stop-opacity="0"/><stop offset="0.93" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.6"/></linearGradient></defs>`}${`<path d="${d}${f}" fill-rule="evenodd" fill="${h}"/>`}${`<g clip-path="url(#band)"><path d="${f}" fill="none" stroke="#000" stroke-opacity="${m}" stroke-width="${p*2}" filter="url(#blur)"/></g>`}${n===`trim-lit`?`<path d="${d}" fill="none" stroke="url(#lit)" stroke-width="1.25" clip-path="url(#band)"/><path d="${d}" fill="none" stroke="url(#sides)" stroke-width="1.25" clip-path="url(#band)"/>`:``}</svg>`;return{key:`trim:${e}/${t}/${n}/${l}/${u??``}`,screen:e,layout:t,kind:`dock`,style:n,slot:1,svg:_}}function fn(t,n,r,a={}){let o=i(t),s=o?.layouts[n];if(!o||!s||!q(r))return null;let c=o.ptWidth,l=o.ptHeight,u=s.dock,d=s.radius.dock===0,f=s.radius.dock,p=Y(a.color)??(r===`outline`?`#ffffff`:`#242424`),m=Y(a.color2),h=(t,n,r,i,a)=>e(t,n,r,i,Math.max(0,Math.min(a,r/2,i/2))).toSvg(3),g=s.icons[23],_=!d&&u.y-(g.y+g.h)>=60?u.y-16:u.y,v=(e,t)=>`M0 ${l}V${e+t}Q0 ${e} ${t} ${e}H${c-t}Q${c} ${e} ${c} ${e+t}V${l}Z`,y=s.icons[0].w+10,b={pill:[h(u.x+u.w*.07,u.y+u.h*.13,u.w*.86,u.h*.74,u.h)],split:[h(u.x,u.y,u.w/2-5,u.h,d?14:f),h(u.x+u.w/2+5,u.y,u.w/2-5,u.h,d?14:f)],wells:s.icons.slice(0,4).map(e=>h(e.x-5,u.y+(u.h-y)/2,y,y,s.radius.icon+5)),outline:[V(s,-.75).toSvg(3)],band:[`M0 ${u.y-6}H${c}V${l}H0Z`],section:[v(_,d?0:30)],ledge:[v(_,d?0:12)]},x=m?`url(#paint)`:p,S=`<svg xmlns="http://www.w3.org/2000/svg">${`<defs><filter id="lift" x="-10%" y="-40%" width="120%" height="180%"><feDropShadow dx="0" dy="${r===`pill`?5:2}" stdDeviation="${r===`pill`?7:3}" flood-color="#000" flood-opacity="${r===`pill`?.35:.25}"/></filter>`+(m?`<linearGradient id="paint" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p}"/><stop offset="1" stop-color="${m}"/></linearGradient>`:``)+`</defs>`}${r===`outline`?`<path d="${b.outline[0]}" fill="none" stroke="${x}" stroke-width="1.5"/>`:`<g filter="url(#lift)">${b[r].map(e=>`<path d="${e}" fill="${x}"/>`).join(``)}</g>`+(r===`band`?`<path d="M0 ${u.y-6}H${c}" stroke="#fff" stroke-opacity="0.22" stroke-width="1"/>`:``)+(r===`ledge`?`<path d="${v(_,d?0:12)}${v(_+7,d?0:12)}" fill-rule="evenodd" fill="#fff" fill-opacity="0.2"/><path d="M0 ${_+7.5}H${c}" stroke="#000" stroke-opacity="0.3" stroke-width="1"/>`:``)}</svg>`;return{key:`drawn:${t}/${n}/${r}/${p}/${m??``}`,screen:t,layout:n,kind:`dock`,style:r,slot:1,svg:S}}function pn(e,t,n,r=N){if(n===`border`)return[...new Set(O.map(e=>e.style))].filter(t=>!nn.has(t)&&A(e,t)).sort(hn);let i=[...new Set(B(e,t,n,r).map(e=>e.style))].sort(hn);return n===`dock`?[...i,...Object.keys(H),...U,...W,G,...E[`${e}/${t}`]?[K]:[],c]:[...i.length?i:[`placeholder`],...x,c]}var mn=[`default`,`big`,`depths`,`far`,`raised`,`short`];function hn(e,t){let n=mn.indexOf(e),r=mn.indexOf(t);return(n<0?99:n)-(r<0?99:r)||e.localeCompare(t)}function gn(e,t,n,r,i,a=N){if(n===`border`)return j(e,t,r);if(r===`placeholder`)return cn(e,t,n);if(S(r)&&n!==`dock`)return T(e,t,n,r,i);if(n===`dock`&&r in H)return un(e,t,r);if(n===`dock`&&q(r))return fn(e,t,r);if(n===`dock`&&J(r))return X(e,t,r);if(n===`dock`&&r===`frosted`)return null;if(n===`dock`&&r===`simulator-trace`){let n=E[`${e}/${t}`];return n?{key:`trace:${e}/${t}`,screen:e,layout:t,kind:`dock`,style:r,slot:1,svg:`<svg xmlns="http://www.w3.org/2000/svg"><path d="${n}" fill="none" stroke="#ff2d95" stroke-width="1"/></svg>`}:null}let o=B(e,t,n,a).filter(e=>e.style===r).sort((e,t)=>e.slot-t.slot);return o.find(e=>e.slot===i)??o[0]??null}var Z=new Map;function Q(e,t){let n=`${t}|${e.key}`,r=Z.get(n);if(r)return r;Z.size>200&&Z.clear();let i=new DOMParser().parseFromString(e.svg,`image/svg+xml`),a=i.documentElement;if(a.nodeName!==`svg`||i.querySelector(`parsererror`))throw Error(`WallCraft style ${e.key} is not a valid SVG.`);a.querySelectorAll(`title, desc, script, foreignObject`).forEach(e=>e.remove());let o=e=>`${t}-${e}`;a.querySelectorAll(`[id]`).forEach(e=>e.setAttribute(`id`,o(e.getAttribute(`id`))));for(let e of Array.from(a.querySelectorAll(`*`)))for(let t of Array.from(e.attributes))t.localName===`href`&&t.value.startsWith(`#`)?e.setAttributeNS(t.namespaceURI,t.name,`#${o(t.value.slice(1))}`):t.value.includes(`url(#`)&&e.setAttribute(t.name,t.value.replace(/url\(#([^)]+)\)/g,(e,t)=>`url(#${o(t)})`));let s=new XMLSerializer,c=`<g id="${t}">${Array.from(a.childNodes).map(e=>s.serializeToString(e)).join(``)}</g>`;return Z.set(n,c),c}function _n(e,t,n,r,s){let c=new Map,l=[],u=s.map(({source:e,to:t,screen:n})=>{let r=c.get(e.key);if(r||(r=`wc${c.size}`,c.set(e.key,r),l.push(Q(e,r))),e.anchor===`screen`)return`<use href="#${r}"/>`;if(e.anchor===`bottom`){let t=i(e.screen),a=i(n);if(!t||!a)throw Error(`WallCraft dock style ${e.key} has no screen.`);return`<use href="#${r}" transform="${o(t,a)}"/>`}let s=P(e);if(!s)throw Error(`WallCraft style ${e.key} has no matching slot on its screen.`);return`<use href="#${r}" transform="${a(s,t)}"/>`});return`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${e}" height="${t}" viewBox="0 0 ${n} ${r}"><defs>${l.join(``)}</defs>${u.join(``)}</svg>`}var $=new Map;function vn(e,t,n,r){let i=`${e}/${t}/${n}/${r}`;return $.has(i)||$.set(i,yn(e,t,n,r)),$.get(i)}function yn(e,t,n,r){let a=gn(e,t,n,r,1),o=a&&P(a);if(!a||!o)return null;let s=Math.min(o.w,o.h),c=s*.18,l=i(a.screen),u=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="${a.anchor===`screen`?`0 0 110 110`:a.anchor===`bottom`&&l?`0 ${l.ptHeight-182} ${l.ptWidth} 100`:`${o.x-c} ${o.y-c} ${s+c*2} ${s+c*2}`}" preserveAspectRatio="xMidYMid slice"><defs>${Q(a,`thumb`)}</defs><use href="#thumb"/></svg>`;return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(u)}`}export{dn as DOCK_COLOR,U as DRAWN_DOCKS,G as FROSTED_DOCK,K as SIM_TRACE,W as TRIM_DOCKS,c as a,an as borderGradient,rn as borderHasThickness,j as borderSource,g as c,_n as composeSvg,_ as d,V as dockPath,fn as drawnDock,C as i,q as isDrawnDock,J as isTrimDock,l,T as n,f as o,R as onIconShape,M as parseStylePath,gn as pickSource,S as r,b as s,P as sourceSlot,Q as styleFragment,vn as styleThumbnail,pn as stylesFor,w as t,X as trimDock,d as u,I as widgetFromIcon};