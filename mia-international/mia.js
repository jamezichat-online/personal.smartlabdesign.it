var Ti=Uint8Array,Vs=Uint16Array,oy=Int32Array,Nm=new Ti([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Bm=new Ti([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),ly=new Ti([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Om=function(n,e){for(var t=new Vs(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new oy(t[30]),i=1;i<30;++i)for(var a=t[i];a<t[i+1];++a)r[a]=a-t[i]<<5|i;return{b:t,r}},km=Om(Nm,2),Vm=km.b,cy=km.r;Vm[28]=258,cy[258]=28;var Gm=Om(Bm,0),hy=Gm.b,x2=Gm.r,fd=new Vs(32768);for(Ut=0;Ut<32768;++Ut)Gr=(Ut&43690)>>1|(Ut&21845)<<1,Gr=(Gr&52428)>>2|(Gr&13107)<<2,Gr=(Gr&61680)>>4|(Gr&3855)<<4,fd[Ut]=((Gr&65280)>>8|(Gr&255)<<8)>>1;var Gr,Ut,dl=(function(n,e,t){for(var i=n.length,r=0,a=new Vs(e);r<i;++r)n[r]&&++a[n[r]-1];var s=new Vs(e);for(r=1;r<e;++r)s[r]=s[r-1]+a[r-1]<<1;var o;if(t){o=new Vs(1<<e);var c=15-e;for(r=0;r<i;++r)if(n[r])for(var l=r<<4|n[r],h=e-n[r],u=s[n[r]-1]++<<h,d=u|(1<<h)-1;u<=d;++u)o[fd[u]>>c]=l}else for(o=new Vs(i),r=0;r<i;++r)n[r]&&(o[r]=fd[s[n[r]-1]++]>>15-n[r]);return o}),pl=new Ti(288);for(Ut=0;Ut<144;++Ut)pl[Ut]=8;var Ut;for(Ut=144;Ut<256;++Ut)pl[Ut]=9;var Ut;for(Ut=256;Ut<280;++Ut)pl[Ut]=7;var Ut;for(Ut=280;Ut<288;++Ut)pl[Ut]=8;var Ut,Hm=new Ti(32);for(Ut=0;Ut<32;++Ut)Hm[Ut]=5;var Ut;var uy=dl(pl,9,1);var dy=dl(Hm,5,1),dd=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},nr=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},pd=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},py=function(n){return(n+7)/8|0},fy=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Ti(n.subarray(e,t))};var my=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],ir=function(n,e,t){var i=new Error(e||my[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,ir),!t)throw i;return i},gy=function(n,e,t,i){var r=n.length,a=i?i.length:0,s=r*8,o=!t,c=e.i,l=o||c!=2,h=e.f||0,u=e.p||0,d=e.b||0,p=e.l,m=e.d,v=e.m,f=e.n;if(!r||h&&!p)return o?new Ti(0):t.subarray(0,e.b||0);o&&(t=new Ti(r*3));var g=function(C){var w=t.length;if(C>w){var T=new Ti(Math.max(w*2,C));T.set(t),t=T}};do{if(!p){h=nr(n,u,1);var y=nr(n,u+1,3);if(u+=3,y)if(y==1)p=uy,m=dy,v=9,f=5;else if(y==2){var E=nr(n,u,31)+257,V=nr(n,u+10,15)+4,_=E+nr(n,u+5,31)+1;u+=14;for(var D=new Ti(_),k=new Ti(19),R=0;R<V;++R)k[ly[R]]=nr(n,u+R*3,7);u+=V*3;for(var H=dd(k),X=(1<<H)-1,Y=dl(k,H,1),R=0;R<_;){var J=Y[nr(n,u,X)];u+=J&15;var x=J>>4;if(x<16)D[R++]=x;else{var te=0,ue=0;for(x==16?(ue=3+nr(n,u,3),u+=2,te=D[R-1]):x==17?(ue=3+nr(n,u,7),u+=3):x==18&&(ue=11+nr(n,u,127),u+=7);ue--;)D[R++]=te}}var re=D.subarray(0,E),de=D.subarray(E);v=dd(re),f=dd(de),p=dl(re,v,1),m=dl(de,f,1)}else ir(1);else{var x=py(u)+4,b=n[x-4]|n[x-3]<<8,I=x+b;if(I>r){c&&ir(0);break}l&&g(d+b),t.set(n.subarray(x,Math.min(I,x+t.length-d)),d),e.b=d+=b,e.p=u=I*8,e.f=h;continue}if(u>s){c&&ir(0);break}}l&&g(d+131072);for(var ae=(1<<v)-1,$=(1<<f)-1,ee=u;;ee=u){var te=p[pd(n,u)&ae],pe=te>>4;if(u+=te&15,u>s){c&&ir(0);break}if(te||ir(2),pe<256)t[d++]=pe;else if(pe==256){ee=u,p=null;break}else{var ne=pe-254;if(pe>264){var R=pe-257,me=Nm[R];ne=nr(n,u,(1<<me)-1)+Vm[R],u+=me}var P=m[pd(n,u)&$],A=P>>4;P||ir(3),u+=P&15;var de=hy[A];if(A>3){var me=Bm[A];de+=pd(n,u)&(1<<me)-1,u+=me}if(u>s){c&&ir(0);break}l&&g(d+131072);var F=d+ne;if(d<de){var W=a-de,U=Math.min(de,F);for(W+d<0&&ir(3);d<U;++d)t[d]=i[W+d]}for(;d<F;++d)t[d]=t[d-de]}}e.l=p,e.p=ee,e.b=d,e.f=h,p&&(h=1,e.m=v,e.d=m,e.n=f)}while(!h&&(l||d<t.length));return d!=t.length&&o?fy(t,0,d):t.subarray(0,d)};var vy=new Ti(0);var yy=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&ir(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},xy=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function Wm(n,e){var t=yy(n),i=n.length-t-8,r=xy(n);return(i<0||r>i*1032)&&ir(6,"invalid gzip data"),gy(n.subarray(t,-8),{i:2},e&&e.out||new Ti(r),e&&e.dictionary)}var _y=typeof TextDecoder<"u"&&new TextDecoder,My=0;try{_y.decode(vy,{stream:!0}),My=1}catch{}var kc=async n=>{if(!n.ok)throw new Error(n.url+" "+n.status);let e=new Uint8Array(await n.arrayBuffer());return(e[0]===31&&e[1]===139?Wm(e):e).slice().buffer};var jt={box:[104,114,1382,822],word:"M983.2 709.8A194.2 194.2 0 0 1 1182.1 573.8A748.3 748.3 0 0 0 1068.8 508.1L1069.0 520.0L968.0 520.0L984.7 475.0A748.3 748.3 0 0 0 867.2 447.1L762.0 831.4L883.0 827.6L914.6 711.0L983.2 709.8ZM883.7 406.4A781.8 781.8 0 0 1 1002.0 428.6L1064.0 262.0L1067.6 449.4A781.8 781.8 0 0 1 1187.2 504.9L1184.0 153.0L988.0 160.0L883.7 406.4ZM703.3 440.2L614.0 836.0L737.0 832.0L835.4 442.9A748.3 748.3 0 0 0 703.3 440.2ZM710.8 406.8A781.8 781.8 0 0 1 845.4 403.2L906.0 163.5L764.4 169.0L710.8 406.8ZM680.0 411.0L736.0 170.0L559.0 177.0L443.0 462.0L466.5 181.0L291.0 188.0L117.0 849.0L251.0 844.5L314.4 580.9A748.3 748.3 0 0 0 188.8 695.8A781.8 781.8 0 0 1 317.5 567.9L345.0 453.5L341.8 549.6A781.8 781.8 0 0 1 680.0 411.0ZM535.7 470.9A748.3 748.3 0 0 0 341.4 562.3L332.0 843.0L389.4 841.5L535.7 470.9ZM672.6 442.9A748.3 748.3 0 0 0 537.9 470.2L462.6 840.0L581.0 837.0L672.6 442.9Z",mark:"M1202.4 576.3A194.2 194.2 0 0 1 1301.3 625.8L1473.4 127.0L1284.7 138.0L1202.4 576.3Z",ball:"M1223.8 623.6C1217.2 624.3 1210.5 624.3 1204.0 625.7C1197.8 627.0 1191.8 629.3 1186.0 631.7C1179.1 634.6 1172.5 638.0 1166.0 641.6C1161.1 644.3 1156.4 647.4 1152.0 650.8C1145.8 655.6 1139.7 660.6 1134.0 666.0C1129.3 670.4 1125.0 675.1 1120.9 680.0C1116.6 685.1 1112.3 690.4 1108.6 696.0C1103.5 703.7 1099.3 712.0 1094.6 720.0L1093.0 720.4C1087.9 715.3 1082.4 710.5 1077.7 705.0C1074.3 701.0 1071.3 696.6 1068.6 692.0C1065.2 686.2 1062.1 680.2 1059.7 674.0C1058.1 670.0 1057.7 665.7 1056.7 661.5A154.2 154.2 0 0 1 1223.8 623.6ZM1252.6 638.3A154.2 154.2 0 0 1 1306.6 698.9C1298.1 698.2 1289.6 697.1 1281.0 696.8C1276.3 696.6 1271.6 696.9 1267.0 697.5C1261.3 698.2 1255.6 699.2 1250.0 700.7C1243.9 702.3 1237.8 704.3 1232.0 706.8C1225.4 709.6 1219.1 712.9 1213.0 716.7C1207.3 720.2 1202.1 724.3 1197.0 728.7C1192.6 732.5 1188.6 736.6 1184.8 741.0C1180.9 745.5 1177.6 750.6 1174.0 755.4C1169.3 755.0 1164.6 755.0 1160.0 754.2C1153.6 753.0 1147.2 751.3 1141.0 749.4C1136.6 748.0 1132.2 746.4 1128.0 744.3C1121.9 741.2 1116.3 737.4 1110.4 734.0C1112.8 729.0 1114.8 723.7 1117.7 719.0C1122.9 710.7 1128.7 702.7 1134.8 695.0C1138.5 690.3 1142.6 685.9 1147.0 681.8C1152.7 676.4 1158.7 671.3 1165.0 666.6C1170.4 662.6 1176.1 659.0 1182.0 655.7C1188.1 652.3 1194.5 649.2 1201.0 646.7C1207.5 644.2 1214.2 642.2 1221.0 640.7C1227.0 639.3 1233.1 638.5 1239.2 638.0C1243.7 637.7 1248.1 638.2 1252.6 638.3ZM1040.9 681.1C1044.2 687.4 1047.1 693.9 1050.7 700.0C1054.6 706.6 1058.9 713.0 1063.6 719.0C1067.8 724.3 1072.4 729.4 1077.4 734.0C1083.3 739.5 1089.4 744.8 1096.0 749.4C1102.3 753.8 1109.1 757.6 1116.0 761.1C1122.1 764.2 1128.5 766.9 1135.0 769.1C1141.9 771.4 1148.9 773.1 1156.0 774.4C1161.9 775.5 1168.0 775.7 1174.0 776.4C1175.1 779.9 1176.5 783.4 1177.2 787.0C1178.9 795.3 1180.4 803.6 1181.3 812.0C1181.9 817.6 1181.7 823.3 1181.5 829.0C1181.3 834.2 1180.5 839.3 1180.0 844.4C1172.0 844.7 1164.0 845.6 1156.0 845.4C1149.6 845.2 1143.3 844.4 1137.0 843.3C1129.3 842.0 1121.6 840.3 1114.0 838.2C1107.2 836.3 1100.5 833.8 1094.0 831.1C1088.5 828.9 1083.2 826.3 1078.0 823.5C1072.2 820.3 1066.4 817.0 1061.0 813.2C1054.7 808.8 1048.7 804.1 1043.0 799.0C1038.2 794.7 1034.0 789.7 1029.6 785.0C1024.4 779.4 1019.4 773.7 1014.4 768.0A154.2 154.2 0 0 1 1040.9 681.1ZM1315.7 721.4A154.2 154.2 0 0 1 1266.9 886.3C1269.0 880.5 1271.4 874.9 1273.2 869.0C1275.2 862.7 1276.9 856.4 1278.3 850.0C1279.6 844.1 1280.5 838.0 1281.2 832.0C1281.9 826.4 1282.4 820.7 1282.4 815.0C1282.4 806.3 1282.2 797.6 1281.2 789.0C1280.2 780.2 1278.5 771.6 1276.4 763.0C1274.5 755.5 1272.1 748.2 1269.3 741.0C1266.5 733.8 1262.8 727.0 1259.5 720.0C1263.5 719.0 1267.4 717.4 1271.5 717.0C1278.3 716.3 1285.2 716.4 1292.0 716.8C1296.0 717.0 1300.0 718.0 1304.0 718.8C1307.9 719.6 1311.8 720.5 1315.7 721.4ZM1236.3 906.1A154.2 154.2 0 0 1 1170.0 921.8C1173.1 917.5 1176.6 913.5 1179.3 909.0C1183.1 902.6 1186.4 895.9 1189.2 889.0C1192.0 882.2 1194.4 875.1 1196.3 868.0C1198.1 861.1 1199.3 854.1 1200.3 847.0C1201.2 840.4 1201.7 833.7 1201.9 827.0C1202.1 820.3 1201.9 813.6 1201.2 807.0C1200.4 799.3 1199.1 791.6 1197.4 784.0C1196.0 777.6 1193.7 771.3 1191.9 765.0C1194.6 761.5 1197.0 757.7 1200.0 754.4C1204.1 749.9 1208.3 745.5 1213.0 741.6C1217.0 738.2 1221.5 735.3 1226.0 732.6C1230.2 730.1 1234.7 728.2 1239.0 726.0C1241.5 730.3 1244.3 734.5 1246.4 739.0C1249.4 745.5 1252.2 752.2 1254.3 759.0C1256.8 767.2 1258.7 775.6 1260.4 784.0C1261.4 788.9 1262.1 794.0 1262.3 799.0C1262.7 810.3 1262.8 821.7 1262.1 833.0C1261.7 839.4 1260.6 845.7 1259.2 852.0C1257.6 859.4 1255.5 866.8 1253.2 874.0C1251.6 879.1 1250.0 884.3 1247.5 889.0C1244.3 895.0 1240.0 900.4 1236.3 906.1ZM1018.9 804.7C1025.3 809.5 1031.7 814.3 1038.0 819.2C1042.7 822.8 1047.1 826.9 1052.0 830.3C1057.5 834.2 1063.1 837.8 1069.0 841.0C1075.8 844.8 1082.8 848.2 1090.0 851.2C1096.5 854.0 1103.2 856.4 1110.0 858.3C1117.6 860.4 1125.3 861.9 1133.0 863.3C1138.6 864.3 1144.3 865.0 1150.0 865.3C1158.7 865.8 1167.3 865.6 1176.0 865.7C1174.4 871.1 1173.0 876.7 1171.1 882.0C1169.5 886.5 1167.5 890.8 1165.3 895.0C1162.6 900.1 1159.9 905.3 1156.5 910.0C1153.8 913.7 1150.4 916.9 1147.3 920.3A154.2 154.2 0 0 1 1018.9 804.7Z",c:[1168.6,767.6],cut:"M1187 501L1155 484L1125 469L1093 456L1068 446L1069 511L1104 529L1132 545L1160 562L1188 581ZM866 450L902 456L928 462L953 469L984 478L1003 426L976 419L942 412L915 407L885 404L869 442ZM846 400L813 399L779 399L744 401L711 404L703 443L734 442L767 442L799 443L835 446ZM341 566L370 548L392 535L415 523L439 511L462 501L487 491L511 482L534 474L540 460L537 474L573 464L605 456L637 451L672 446L681 408L649 413L623 419L596 426L570 433L544 442L518 451L493 461L468 472L437 487L401 507L372 525L342 546ZM319 563L290 587L269 605L235 638L202 674L170 714L174 718L209 678L241 646L275 616L295 599L313 585Z",leg:"M1187 571L1174 570L1162 570L1148 571L1136 573L1123 576L1109 579L1096 584L1085 589L1074 594L1063 601L1051 609L1040 618L1030 627L1022 636L1013 646L1006 656L998 669L991 681L985 695L980 710L992 710L1012 828L1192 822L1189 690Z"};var T0=0,tp=1,A0=2;var np=1,Xh=2,Cr=3,yo=0,hi=1,Bt=2,Ra=0,Xl=1,ip=2,rp=3,ap=4,La=5,xo=100,E0=101,C0=102,R0=103,L0=104,ta=200,Pa=201,$h=202,P0=203,Yh=204,$l=205,I0=206,D0=207,U0=208,z0=209,F0=210,N0=211,B0=212,O0=213,k0=214,Zh=0,Kh=1,Jh=2,Yl=3,Qh=4,eu=5,tu=6,nu=7,V0=0,G0=1,H0=2,na=0,W0=1,q0=2,j0=3,iu=4,X0=5,$0=6,Y0=7,Hd="attached",Z0="detached",sp=300,ls=301,cs=302,ru=303,au=304,Zl=306,Sn=1e3,ro=1001,fh=1002,Oi=1003,K0=1004;var Kl=1005;var an=1006,su=1007;var In=1008;var cr=1009,op=1010,lp=1011,_o=1012,ou=1013,Ia=1014,Qn=1015,un=1016,lu=1017,cu=1018,Mo=1020,cp=35902,J0=1021,Q0=1022,dn=1023,eg=1024,tg=1025,ao=1026,es=1027,bo=1028,hu=1029,ng=1030,hp=1031;var up=1033,uu=33776,du=33777,pu=33778,fu=33779,dp=35840,pp=35841,fp=35842,mp=35843,gp=36196,vp=37492,yp=37496,xp=37808,_p=37809,Mp=37810,bp=37811,wp=37812,Sp=37813,Tp=37814,Ap=37815,Ep=37816,Cp=37817,Rp=37818,Lp=37819,Pp=37820,Ip=37821,mu=36492,Dp=36494,Up=36495,ig=36283,zp=36284,Fp=36285,Np=36286;var wl=2300,mh=2301,ph=2302,Wd=2400,qd=2401,jd=2402;var rg=3201;var ag=0,sg=1,ia="",hn="srgb",Kr="srgb-linear",Sl="linear",kt="srgb";var Qa=7680;var og=512,lg=513,cg=514,Bp=515,hg=516,ug=517,dg=518,pg=519,Xd=35044,Op=35048;var kp="300 es",ts=2e3,Tl=2001,Jr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qm=1234567,no=Math.PI/180,so=180/Math.PI;function Da(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Zn[255&n]+Zn[n>>8&255]+Zn[n>>16&255]+Zn[n>>24&255]+"-"+Zn[255&e]+Zn[e>>8&255]+"-"+Zn[e>>16&15|64]+Zn[e>>24&255]+"-"+Zn[63&t|128]+Zn[t>>8&255]+"-"+Zn[t>>16&255]+Zn[t>>24&255]+Zn[255&i]+Zn[i>>8&255]+Zn[i>>16&255]+Zn[i>>24&255]).toLowerCase()}function gt(n,e,t){return Math.max(e,Math.min(t,n))}function $d(n,e){return(n%e+e)%e}function _l(n,e,t){return(1-t)*n+t*e}function eo(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function oi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}var Qt={DEG2RAD:no,RAD2DEG:so,generateUUID:Da,clamp:gt,euclideanModulo:$d,mapLinear:function(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)},inverseLerp:function(n,e,t){return n!==e?(t-n)/(e-n):0},lerp:_l,damp:function(n,e,t,i){return _l(n,e,1-Math.exp(-t*i))},pingpong:function(n,e=1){return e-Math.abs($d(n,2*e)-e)},smoothstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*(3-2*n)},smootherstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*n*(n*(6*n-15)+10)},randInt:function(n,e){return n+Math.floor(Math.random()*(e-n+1))},randFloat:function(n,e){return n+Math.random()*(e-n)},randFloatSpread:function(n){return n*(.5-Math.random())},seededRandom:function(n){n!==void 0&&(qm=n);let e=qm+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(n){return n*no},radToDeg:function(n){return n*so},isPowerOfTwo:function(n){return!(n&n-1)&&n!==0},ceilPowerOfTwo:function(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))},floorPowerOfTwo:function(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))},setQuaternionFromProperEuler:function(n,e,t,i,r){let a=Math.cos,s=Math.sin,o=a(t/2),c=s(t/2),l=a((e+i)/2),h=s((e+i)/2),u=a((e-i)/2),d=s((e-i)/2),p=a((i-e)/2),m=s((i-e)/2);switch(r){case"XYX":n.set(o*h,c*u,c*d,o*l);break;case"YZY":n.set(c*d,o*h,c*u,o*l);break;case"ZXZ":n.set(c*u,c*d,o*h,o*l);break;case"XZX":n.set(o*h,c*m,c*p,o*l);break;case"YXY":n.set(c*p,o*h,c*m,o*l);break;case"ZYZ":n.set(c*m,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:oi,denormalize:eo},Se=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class n{constructor(e,t,i,r,a,s,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,c,l)}set(e,t,i,r,a,s,o,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=a,h[5]=c,h[6]=i,h[7]=s,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],p=i[5],m=i[8],v=r[0],f=r[3],g=r[6],y=r[1],x=r[4],b=r[7],I=r[2],E=r[5],V=r[8];return a[0]=s*v+o*y+c*I,a[3]=s*f+o*x+c*E,a[6]=s*g+o*b+c*V,a[1]=l*v+h*y+u*I,a[4]=l*f+h*x+u*E,a[7]=l*g+h*b+u*V,a[2]=d*v+p*y+m*I,a[5]=d*f+p*x+m*E,a[8]=d*g+p*b+m*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*s*h-t*o*l-i*a*h+i*o*c+r*a*l-r*s*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*s-o*l,d=o*c-h*a,p=l*a-s*c,m=t*u+i*d+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(r*l-h*i)*v,e[2]=(o*i-r*s)*v,e[3]=d*v,e[4]=(h*t-r*c)*v,e[5]=(r*a-o*t)*v,e[6]=p*v,e[7]=(i*c-l*t)*v,e[8]=(s*t-i*a)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let c=Math.cos(a),l=Math.sin(a);return this.set(i*c,i*l,-i*(c*s+l*o)+s+e,-r*l,r*c,-r*(-l*s+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(md.makeScale(e,t)),this}rotate(e){return this.premultiply(md.makeRotation(-e)),this}translate(e,t){return this.premultiply(md.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},md=new Je;function Vp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function oo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function fg(){let n=oo("canvas");return n.style.display="block",n}var jm={};function hs(n){n in jm||(jm[n]=!0,console.warn(n))}function mg(n,e,t){return new Promise((function(i,r){setTimeout((function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}),t)}))}function gg(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function vg(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=1-e[14])}var Xm=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$m=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function by(){let n={enabled:!0,workingColorSpace:Kr,spaces:{},convert:function(r,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer===kt&&(r.r=Yr(r.r),r.g=Yr(r.g),r.b=Yr(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===kt&&(r.r=io(r.r),r.g=io(r.g),r.b=io(r.b))),r},fromWorkingColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},toWorkingColorSpace:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?Sl:this.spaces[r].transfer},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Kr]:{primaries:e,whitePoint:i,transfer:Sl,toXYZ:Xm,fromXYZ:$m,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:i,transfer:kt,toXYZ:Xm,fromXYZ:$m,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),n}var Ct=by();function Yr(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function io(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var Gs,gh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Gs===void 0&&(Gs=oo("canvas")),Gs.width=e.width,Gs.height=e.height;let i=Gs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Gs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=oo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*Yr(a[s]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*Yr(t[i]/255)):t[i]=Yr(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wy=0,Al=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wy++}),this.uuid=Da(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(gd(r[s].image)):a.push(gd(r[s]))}else a=gd(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function gd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?gh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Sy=0,Ht=class n extends Jr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,a=1006,s=1008,o=1023,c=1009,l=n.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sy++}),this.uuid=Da(),this.name="",this.source=new Al(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sn:e.x=e.x-Math.floor(e.x);break;case ro:e.x=e.x<0?0:1;break;case fh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Sn:e.y=e.y-Math.floor(e.y);break;case ro:e.y=e.y<0?0:1;break;case fh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null,Ht.DEFAULT_MAPPING=sp,Ht.DEFAULT_ANISOTROPY=1;var je=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],m=c[9],v=c[2],f=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+f)<.1&&Math.abs(l+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,b=(p+1)/2,I=(g+1)/2,E=(h+d)/4,V=(u+v)/4,_=(m+f)/4;return x>b&&x>I?x<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(x),r=E/i,a=V/i):b>I?b<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(b),i=E/r,a=_/r):I<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(I),i=V/a,r=_/a),this.set(i,r,a,t),this}let y=Math.sqrt((f-m)*(f-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(f-m)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((l+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vh=class extends Jr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new je(0,0,e,t),this.scissorTest=!1,this.viewport=new je(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let a=new Ht(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new Al(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends vh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ta=class extends Ht{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Oi,this.minFilter=Oi,this.wrapR=ro,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var lo=class extends Ht{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Oi,this.minFilter=Oi,this.wrapR=ro,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ct=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let c=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3],d=a[s+0],p=a[s+1],m=a[s+2],v=a[s+3];if(o===0)return e[t+0]=c,e[t+1]=l,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=m,void(e[t+3]=v);if(u!==v||c!==d||l!==p||h!==m){let f=1-o,g=c*d+l*p+h*m+u*v,y=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){let I=Math.sqrt(x),E=Math.atan2(I,g*y);f=Math.sin(f*E)/I,o=Math.sin(o*E)/I}let b=o*y;if(c=c*f+d*b,l=l*f+p*b,h=h*f+m*b,u=u*f+v*b,f===1-o){let I=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=I,l*=I,h*=I,u*=I}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],c=i[r+1],l=i[r+2],h=i[r+3],u=a[s],d=a[s+1],p=a[s+2],m=a[s+3];return e[t]=o*m+h*u+c*p-l*d,e[t+1]=c*m+h*d+l*u-o*p,e[t+2]=l*m+h*p+o*d-c*u,e[t+3]=h*m-o*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(r/2),u=o(a/2),d=c(i/2),p=c(r/2),m=c(a/2);switch(s){case"XYZ":this._x=d*h*u+l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u+d*p*m;break;case"YZX":this._x=d*h*u+l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u-d*p*m;break;case"XZY":this._x=d*h*u-l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(a-l)*p,this._z=(s-r)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(a+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(a-l)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(s-r)/p,this._x=(a+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+s*o+r*l-a*c,this._y=r*h+s*c+a*o-i*l,this._z=a*h+s*l+i*c-r*o,this._w=s*h-i*o-r*c-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+i*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*s+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*a+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=s*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=a*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ym.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ym.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,c=e.w,l=2*(s*r-o*i),h=2*(o*t-a*r),u=2*(a*i-s*t);return this.x=t+c*l+s*u-o*h,this.y=i+c*h+o*l-a*u,this.z=r+c*u+a*h-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,c=t.z;return this.x=r*c-a*o,this.y=a*s-i*c,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return vd.copy(this).projectOnVector(e),this.sub(vd)}reflect(e){return this.sub(vd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vd=new z,Ym=new ct,li=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(rr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(rr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=rr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,rr):rr.fromBufferAttribute(a,s),rr.applyMatrix4(e.matrixWorld),this.expandByPoint(rr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Vc.copy(i.boundingBox)),Vc.applyMatrix4(e.matrixWorld),this.union(Vc)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,rr),rr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fl),Gc.subVectors(this.max,fl),Hs.subVectors(e.a,fl),Ws.subVectors(e.b,fl),qs.subVectors(e.c,fl),va.subVectors(Ws,Hs),ya.subVectors(qs,Ws),Ya.subVectors(Hs,qs);let t=[0,-va.z,va.y,0,-ya.z,ya.y,0,-Ya.z,Ya.y,va.z,0,-va.x,ya.z,0,-ya.x,Ya.z,0,-Ya.x,-va.y,va.x,0,-ya.y,ya.x,0,-Ya.y,Ya.x,0];return!!yd(t,Hs,Ws,qs,Gc)&&(t=[1,0,0,0,1,0,0,0,1],!!yd(t,Hs,Ws,qs,Gc)&&(Hc.crossVectors(va,ya),t=[Hc.x,Hc.y,Hc.z],yd(t,Hs,Ws,qs,Gc)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(rr).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Hr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Hr=[new z,new z,new z,new z,new z,new z,new z,new z],rr=new z,Vc=new li,Hs=new z,Ws=new z,qs=new z,va=new z,ya=new z,Ya=new z,fl=new z,Gc=new z,Hc=new z,Za=new z;function yd(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){Za.fromArray(n,a);let o=r.x*Math.abs(Za.x)+r.y*Math.abs(Za.y)+r.z*Math.abs(Za.z),c=e.dot(Za),l=t.dot(Za),h=i.dot(Za);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Ty=new li,ml=new z,xd=new z,Bn=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ty.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ml.subVectors(e,this.center);let t=ml.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(ml,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ml.copy(e.center).add(xd)),this.expandByPoint(ml.copy(e.center).sub(xd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Wr=new z,_d=new z,Wc=new z,xa=new z,Md=new z,qc=new z,bd=new z,Qr=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wr.copy(this.origin).addScaledVector(this.direction,t),Wr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){_d.copy(e).add(t).multiplyScalar(.5),Wc.copy(t).sub(e).normalize(),xa.copy(this.origin).sub(_d);let a=.5*e.distanceTo(t),s=-this.direction.dot(Wc),o=xa.dot(this.direction),c=-xa.dot(Wc),l=xa.lengthSq(),h=Math.abs(1-s*s),u,d,p,m;if(h>0)if(u=s*c-o,d=s*o-c,m=a*h,u>=0)if(d>=-m)if(d<=m){let v=1/h;u*=v,d*=v,p=u*(u+s*d+2*o)+d*(s*u+d+2*c)+l}else d=a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*c)+l;else d=-a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-s*a+o)),d=u>0?-a:Math.min(Math.max(-a,-c),a),p=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-a,-c),a),p=d*(d+2*c)+l):(u=Math.max(0,-(s*a+o)),d=u>0?a:Math.min(Math.max(-a,-c),a),p=-u*u+d*(d+2*c)+l);else d=s>0?-a:a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(_d).addScaledVector(Wc,d),p}intersectSphere(e,t){Wr.subVectors(e.center,this.origin);let i=Wr.dot(this.direction),r=Wr.dot(Wr)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,c=i+s;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(a=(e.min.y-d.y)*h,s=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,s=(e.min.y-d.y)*h),i>s||a>r?null:((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||o>r?null:((o>i||i!=i)&&(i=o),(c<r||r!=r)&&(r=c),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,Wr)!==null}intersectTriangle(e,t,i,r,a){Md.subVectors(t,e),qc.subVectors(i,e),bd.crossVectors(Md,qc);let s,o=this.direction.dot(bd);if(o>0){if(r)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}xa.subVectors(this.origin,e);let c=s*this.direction.dot(qc.crossVectors(xa,qc));if(c<0)return null;let l=s*this.direction.dot(Md.cross(xa));if(l<0||c+l>o)return null;let h=-s*xa.dot(bd);return h<0?null:this.at(h/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class n{constructor(e,t,i,r,a,s,o,c,l,h,u,d,p,m,v,f){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,c,l,h,u,d,p,m,v,f)}set(e,t,i,r,a,s,o,c,l,h,u,d,p,m,v,f){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=a,g[5]=s,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=m,g[11]=v,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/js.setFromMatrixColumn(e,0).length(),a=1/js.setFromMatrixColumn(e,1).length(),s=1/js.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let d=s*h,p=s*u,m=o*h,v=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+m*l,t[5]=d-v*l,t[9]=-o*c,t[2]=v-d*l,t[6]=m+p*l,t[10]=s*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,m=l*h,v=l*u;t[0]=d+v*o,t[4]=m*o-p,t[8]=s*l,t[1]=s*u,t[5]=s*h,t[9]=-o,t[2]=p*o-m,t[6]=v+d*o,t[10]=s*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,m=l*h,v=l*u;t[0]=d-v*o,t[4]=-s*u,t[8]=m+p*o,t[1]=p+m*o,t[5]=s*h,t[9]=v-d*o,t[2]=-s*l,t[6]=o,t[10]=s*c}else if(e.order==="ZYX"){let d=s*h,p=s*u,m=o*h,v=o*u;t[0]=c*h,t[4]=m*l-p,t[8]=d*l+v,t[1]=c*u,t[5]=v*l+d,t[9]=p*l-m,t[2]=-l,t[6]=o*c,t[10]=s*c}else if(e.order==="YZX"){let d=s*c,p=s*l,m=o*c,v=o*l;t[0]=c*h,t[4]=v-d*u,t[8]=m*u+p,t[1]=u,t[5]=s*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*u+m,t[10]=d-v*u}else if(e.order==="XZY"){let d=s*c,p=s*l,m=o*c,v=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+v,t[5]=s*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ay,e,Ey)}lookAt(e,t,i){let r=this.elements;return Ai.subVectors(e,t),Ai.lengthSq()===0&&(Ai.z=1),Ai.normalize(),_a.crossVectors(i,Ai),_a.lengthSq()===0&&(Math.abs(i.z)===1?Ai.x+=1e-4:Ai.z+=1e-4,Ai.normalize(),_a.crossVectors(i,Ai)),_a.normalize(),jc.crossVectors(Ai,_a),r[0]=_a.x,r[4]=jc.x,r[8]=Ai.x,r[1]=_a.y,r[5]=jc.y,r[9]=Ai.y,r[2]=_a.z,r[6]=jc.z,r[10]=Ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],p=i[13],m=i[2],v=i[6],f=i[10],g=i[14],y=i[3],x=i[7],b=i[11],I=i[15],E=r[0],V=r[4],_=r[8],D=r[12],k=r[1],R=r[5],H=r[9],X=r[13],Y=r[2],J=r[6],te=r[10],ue=r[14],re=r[3],de=r[7],ae=r[11],$=r[15];return a[0]=s*E+o*k+c*Y+l*re,a[4]=s*V+o*R+c*J+l*de,a[8]=s*_+o*H+c*te+l*ae,a[12]=s*D+o*X+c*ue+l*$,a[1]=h*E+u*k+d*Y+p*re,a[5]=h*V+u*R+d*J+p*de,a[9]=h*_+u*H+d*te+p*ae,a[13]=h*D+u*X+d*ue+p*$,a[2]=m*E+v*k+f*Y+g*re,a[6]=m*V+v*R+f*J+g*de,a[10]=m*_+v*H+f*te+g*ae,a[14]=m*D+v*X+f*ue+g*$,a[3]=y*E+x*k+b*Y+I*re,a[7]=y*V+x*R+b*J+I*de,a[11]=y*_+x*H+b*te+I*ae,a[15]=y*D+x*X+b*ue+I*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+a*c*u-r*l*u-a*o*d+i*l*d+r*o*p-i*c*p)+e[7]*(+t*c*p-t*l*d+a*s*d-r*s*p+r*l*h-a*c*h)+e[11]*(+t*l*u-t*o*p-a*s*u+i*s*p+a*o*h-i*l*h)+e[15]*(-r*o*h-t*c*u+t*o*d+r*s*u-i*s*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],m=e[12],v=e[13],f=e[14],g=e[15],y=u*f*l-v*d*l+v*c*p-o*f*p-u*c*g+o*d*g,x=m*d*l-h*f*l-m*c*p+s*f*p+h*c*g-s*d*g,b=h*v*l-m*u*l+m*o*p-s*v*p-h*o*g+s*u*g,I=m*u*c-h*v*c-m*o*d+s*v*d+h*o*f-s*u*f,E=t*y+i*x+r*b+a*I;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/E;return e[0]=y*V,e[1]=(v*d*a-u*f*a-v*r*p+i*f*p+u*r*g-i*d*g)*V,e[2]=(o*f*a-v*c*a+v*r*l-i*f*l-o*r*g+i*c*g)*V,e[3]=(u*c*a-o*d*a-u*r*l+i*d*l+o*r*p-i*c*p)*V,e[4]=x*V,e[5]=(h*f*a-m*d*a+m*r*p-t*f*p-h*r*g+t*d*g)*V,e[6]=(m*c*a-s*f*a-m*r*l+t*f*l+s*r*g-t*c*g)*V,e[7]=(s*d*a-h*c*a+h*r*l-t*d*l-s*r*p+t*c*p)*V,e[8]=b*V,e[9]=(m*u*a-h*v*a-m*i*p+t*v*p+h*i*g-t*u*g)*V,e[10]=(s*v*a-m*o*a+m*i*l-t*v*l-s*i*g+t*o*g)*V,e[11]=(h*o*a-s*u*a-h*i*l+t*u*l+s*i*p-t*o*p)*V,e[12]=I*V,e[13]=(h*v*r-m*u*r+m*i*d-t*v*d-h*i*f+t*u*f)*V,e[14]=(m*o*r-s*v*r-m*i*c+t*v*c+s*i*f-t*o*f)*V,e[15]=(s*u*r-h*o*r+h*i*c-t*u*c-s*i*d+t*o*d)*V,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,c=e.z,l=a*s,h=a*o;return this.set(l*s+i,l*o-r*c,l*c+r*o,0,l*o+r*c,h*o+i,h*c-r*s,0,l*c-r*o,h*c+r*s,a*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,c=t._w,l=a+a,h=s+s,u=o+o,d=a*l,p=a*h,m=a*u,v=s*h,f=s*u,g=o*u,y=c*l,x=c*h,b=c*u,I=i.x,E=i.y,V=i.z;return r[0]=(1-(v+g))*I,r[1]=(p+b)*I,r[2]=(m-x)*I,r[3]=0,r[4]=(p-b)*E,r[5]=(1-(d+g))*E,r[6]=(f+y)*E,r[7]=0,r[8]=(m+x)*V,r[9]=(f-y)*V,r[10]=(1-(d+v))*V,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,a=js.set(r[0],r[1],r[2]).length(),s=js.set(r[4],r[5],r[6]).length(),o=js.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],ar.copy(this);let c=1/a,l=1/s,h=1/o;return ar.elements[0]*=c,ar.elements[1]*=c,ar.elements[2]*=c,ar.elements[4]*=l,ar.elements[5]*=l,ar.elements[6]*=l,ar.elements[8]*=h,ar.elements[9]*=h,ar.elements[10]*=h,t.setFromRotationMatrix(ar),i.x=a,i.y=s,i.z=o,this}makePerspective(e,t,i,r,a,s,o=2e3){let c=this.elements,l=2*a/(t-e),h=2*a/(i-r),u=(t+e)/(t-e),d=(i+r)/(i-r),p,m;if(o===ts)p=-(s+a)/(s-a),m=-2*s*a/(s-a);else{if(o!==Tl)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-s/(s-a),m=-s*a/(s-a)}return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=2e3){let c=this.elements,l=1/(t-e),h=1/(i-r),u=1/(s-a),d=(t+e)*l,p=(i+r)*h,m,v;if(o===ts)m=(s+a)*u,v=-2*u;else{if(o!==Tl)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=a*u,v=-1*u}return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=v,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},js=new z,ar=new Ue,Ay=new z(0,0,0),Ey=new z(1,1,1),_a=new z,jc=new z,Ai=new z,Zm=new Ue,Km=new ct,xn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],c=r[1],l=r[5],h=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(gt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(gt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-gt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Zm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Km.setFromEuler(this),this.setFromQuaternion(Km,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";var El=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},Cy=0,Jm=new z,Xs=new ct,qr=new Ue,Xc=new z,gl=new z,Ry=new z,Ly=new ct,Qm=new z(1,0,0),e0=new z(0,1,0),t0=new z(0,0,1),n0={type:"added"},Py={type:"removed"},$s={type:"childadded",child:null},wd={type:"childremoved",child:null},jn=class n extends Jr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cy++}),this.uuid=Da(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new z,t=new xn,i=new ct,r=new z(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ue},normalMatrix:{value:new Je}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new El,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.premultiply(Xs),this}rotateX(e){return this.rotateOnAxis(Qm,e)}rotateY(e){return this.rotateOnAxis(e0,e)}rotateZ(e){return this.rotateOnAxis(t0,e)}translateOnAxis(e,t){return Jm.copy(e).applyQuaternion(this.quaternion),this.position.add(Jm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qm,e)}translateY(e){return this.translateOnAxis(e0,e)}translateZ(e){return this.translateOnAxis(t0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Xc.copy(e):Xc.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),gl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qr.lookAt(gl,Xc,this.up):qr.lookAt(Xc,gl,this.up),this.quaternion.setFromRotationMatrix(qr),r&&(qr.extractRotation(r.matrixWorld),Xs.setFromRotationMatrix(qr),this.quaternion.premultiply(Xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(n0),$s.child=e,this.dispatchEvent($s),$s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Py),wd.child=e,this.dispatchEvent(wd),wd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qr.multiply(e.parent.matrixWorld)),e.applyMatrix4(qr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(n0),$s.child=e,this.dispatchEvent($s),$s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gl,e,Ry),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gl,Ly,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];a(e.shapes,u)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(a(e.animations,c))}}if(t){let o=s(e.geometries),c=s(e.materials),l=s(e.textures),h=s(e.images),u=s(e.shapes),d=s(e.skeletons),p=s(e.animations),m=s(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function s(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};jn.DEFAULT_UP=new z(0,1,0),jn.DEFAULT_MATRIX_AUTO_UPDATE=!0,jn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var sr=new z,jr=new z,Sd=new z,Xr=new z,Ys=new z,Zs=new z,i0=new z,Td=new z,Ad=new z,Ed=new z,Cd=new je,Rd=new je,Ld=new je,or=class n{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),sr.subVectors(e,t),r.cross(sr);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){sr.subVectors(r,t),jr.subVectors(i,t),Sd.subVectors(e,t);let s=sr.dot(sr),o=sr.dot(jr),c=sr.dot(Sd),l=jr.dot(jr),h=jr.dot(Sd),u=s*l-o*o;if(u===0)return a.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,m=(s*h-o*c)*d;return a.set(1-p-m,m,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Xr)!==null&&Xr.x>=0&&Xr.y>=0&&Xr.x+Xr.y<=1}static getInterpolation(e,t,i,r,a,s,o,c){return this.getBarycoord(e,t,i,r,Xr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,Xr.x),c.addScaledVector(s,Xr.y),c.addScaledVector(o,Xr.z),c)}static getInterpolatedAttribute(e,t,i,r,a,s){return Cd.setScalar(0),Rd.setScalar(0),Ld.setScalar(0),Cd.fromBufferAttribute(e,t),Rd.fromBufferAttribute(e,i),Ld.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Cd,a.x),s.addScaledVector(Rd,a.y),s.addScaledVector(Ld,a.z),s}static isFrontFacing(e,t,i,r){return sr.subVectors(i,t),jr.subVectors(e,t),sr.cross(jr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return sr.subVectors(this.c,this.b),jr.subVectors(this.a,this.b),.5*sr.cross(jr).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;Ys.subVectors(r,i),Zs.subVectors(a,i),Td.subVectors(e,i);let c=Ys.dot(Td),l=Zs.dot(Td);if(c<=0&&l<=0)return t.copy(i);Ad.subVectors(e,r);let h=Ys.dot(Ad),u=Zs.dot(Ad);if(h>=0&&u<=h)return t.copy(r);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return s=c/(c-h),t.copy(i).addScaledVector(Ys,s);Ed.subVectors(e,a);let p=Ys.dot(Ed),m=Zs.dot(Ed);if(m>=0&&p<=m)return t.copy(a);let v=p*l-c*m;if(v<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(i).addScaledVector(Zs,o);let f=h*m-p*u;if(f<=0&&u-h>=0&&p-m>=0)return i0.subVectors(a,r),o=(u-h)/(u-h+(p-m)),t.copy(r).addScaledVector(i0,o);let g=1/(f+v+d);return s=v*g,o=d*g,t.copy(i).addScaledVector(Ys,s).addScaledVector(Zs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},yg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ma={h:0,s:0,l:0},$c={h:0,s:0,l:0};function Pd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var $e=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ct.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ct.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Ct.workingColorSpace){if(e=$d(e,1),t=gt(t,0,1),i=gt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=Pd(s,a,e+1/3),this.g=Pd(s,a,e),this.b=Pd(s,a,e-1/3)}return Ct.toWorkingColorSpace(this,r),this}setStyle(e,t=hn){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){let i=yg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yr(e.r),this.g=Yr(e.g),this.b=Yr(e.b),this}copyLinearToSRGB(e){return this.r=io(e.r),this.g=io(e.g),this.b=io(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return Ct.fromWorkingColorSpace(Kn.copy(this),e),65536*Math.round(gt(255*Kn.r,0,255))+256*Math.round(gt(255*Kn.g,0,255))+Math.round(gt(255*Kn.b,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.fromWorkingColorSpace(Kn.copy(this),t);let i=Kn.r,r=Kn.g,a=Kn.b,s=Math.max(i,r,a),o=Math.min(i,r,a),c,l,h=(o+s)/2;if(o===s)c=0,l=0;else{let u=s-o;switch(l=h<=.5?u/(s+o):u/(2-s-o),s){case i:c=(r-a)/u+(r<a?6:0);break;case r:c=(a-i)/u+2;break;case a:c=(i-r)/u+4}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ct.workingColorSpace){return Ct.fromWorkingColorSpace(Kn.copy(this),t),e.r=Kn.r,e.g=Kn.g,e.b=Kn.b,e}getStyle(e=hn){Ct.fromWorkingColorSpace(Kn.copy(this),e);let t=Kn.r,i=Kn.g,r=Kn.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(Ma),this.setHSL(Ma.h+e,Ma.s+t,Ma.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ma),e.getHSL($c);let i=_l(Ma.h,$c.h,t),r=_l(Ma.s,$c.s,t),a=_l(Ma.l,$c.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kn=new $e;$e.NAMES=yg;var Iy=0,Aa=class extends Jr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Iy++}),this.uuid=Da(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qa,this.stencilZFail=Qa,this.stencilZPass=Qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let c=a[o];delete c.metadata,s.push(c)}return s}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qa&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Qa&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Qa&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ci=class extends Aa{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$r=Dy();function Dy(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[256|c]=32768,r[c]=24,r[256|c]=24):l<-14?(i[c]=1024>>-l-14,i[256|c]=1024>>-l-14|32768,r[c]=-l-1,r[256|c]=-l-1):l<=15?(i[c]=l+15<<10,i[256|c]=l+15<<10|32768,r[c]=13,r[256|c]=13):l<128?(i[c]=31744,i[256|c]=64512,r[c]=24,r[256|c]=24):(i[c]=31744,i[256|c]=64512,r[c]=13,r[256|c]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;!(8388608&l);)l<<=1,h-=8388608;l&=-8388609,h+=947912704,a[c]=l|h}for(let c=1024;c<2048;++c)a[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)s[c]=c<<23;s[31]=1199570944,s[32]=2147483648;for(let c=33;c<63;++c)s[c]=2147483648+(c-32<<23);s[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}function Uy(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=gt(n,-65504,65504),$r.floatView[0]=n;let e=$r.uint32View[0],t=e>>23&511;return $r.baseTable[t]+((8388607&e)>>$r.shiftTable[t])}function zy(n){let e=n>>10;return $r.uint32View[0]=$r.mantissaTable[$r.offsetTable[e]+(1023&n)]+$r.exponentTable[e],$r.floatView[0]}var Ua={toHalfFloat:Uy,fromHalfFloat:zy},wn=new z,Yc=new Se,Ze=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Xd,this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Yc.fromBufferAttribute(this,t),Yc.applyMatrix3(e),this.setXY(t,Yc.x,Yc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix3(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=eo(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=oi(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=eo(t,this.array)),t}setX(e,t){return this.normalized&&(t=oi(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=eo(t,this.array)),t}setY(e,t){return this.normalized&&(t=oi(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=eo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=oi(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=eo(t,this.array)),t}setW(e,t){return this.normalized&&(t=oi(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=oi(t,this.array),i=oi(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=oi(t,this.array),i=oi(i,this.array),r=oi(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=oi(t,this.array),i=oi(i,this.array),r=oi(r,this.array),a=oi(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xd&&(e.usage=this.usage),e}};var Cl=class extends Ze{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Rl=class extends Ze{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Be=class extends Ze{constructor(e,t,i){super(new Float32Array(e),t,i)}},Fy=0,Ni=new Ue,Id=new jn,Ks=new z,Ei=new li,vl=new li,Nn=new z,ht=class n extends Jr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fy++}),this.uuid=Da(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vp(e)?Rl:Cl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Je().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ni.makeRotationFromQuaternion(e),this.applyMatrix4(Ni),this}rotateX(e){return Ni.makeRotationX(e),this.applyMatrix4(Ni),this}rotateY(e){return Ni.makeRotationY(e),this.applyMatrix4(Ni),this}rotateZ(e){return Ni.makeRotationZ(e),this.applyMatrix4(Ni),this}translate(e,t,i){return Ni.makeTranslation(e,t,i),this.applyMatrix4(Ni),this}scale(e,t,i){return Ni.makeScale(e,t,i),this.applyMatrix4(Ni),this}lookAt(e){return Id.lookAt(e),Id.updateMatrix(),this.applyMatrix4(Id.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Be(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];Ei.setFromBufferAttribute(a),this.morphTargetsRelative?(Nn.addVectors(this.boundingBox.min,Ei.min),this.boundingBox.expandByPoint(Nn),Nn.addVectors(this.boundingBox.max,Ei.max),this.boundingBox.expandByPoint(Nn)):(this.boundingBox.expandByPoint(Ei.min),this.boundingBox.expandByPoint(Ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new z,1/0);if(e){let i=this.boundingSphere.center;if(Ei.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];vl.setFromBufferAttribute(o),this.morphTargetsRelative?(Nn.addVectors(Ei.min,vl.min),Ei.expandByPoint(Nn),Nn.addVectors(Ei.max,vl.max),Ei.expandByPoint(Nn)):(Ei.expandByPoint(vl.min),Ei.expandByPoint(vl.max))}Ei.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)Nn.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(Nn));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Nn.fromBufferAttribute(o,l),c&&(Ks.fromBufferAttribute(e,l),Nn.add(Ks)),r=Math.max(r,i.distanceToSquared(Nn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,r=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ze(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],c=[];for(let _=0;_<i.count;_++)o[_]=new z,c[_]=new z;let l=new z,h=new z,u=new z,d=new Se,p=new Se,m=new Se,v=new z,f=new z;function g(_,D,k){l.fromBufferAttribute(i,_),h.fromBufferAttribute(i,D),u.fromBufferAttribute(i,k),d.fromBufferAttribute(a,_),p.fromBufferAttribute(a,D),m.fromBufferAttribute(a,k),h.sub(l),u.sub(l),p.sub(d),m.sub(d);let R=1/(p.x*m.y-m.x*p.y);isFinite(R)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(R),f.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(R),o[_].add(v),o[D].add(v),o[k].add(v),c[_].add(f),c[D].add(f),c[k].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let _=0,D=y.length;_<D;++_){let k=y[_],R=k.start;for(let H=R,X=R+k.count;H<X;H+=3)g(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let x=new z,b=new z,I=new z,E=new z;function V(_){I.fromBufferAttribute(r,_),E.copy(I);let D=o[_];x.copy(D),x.sub(I.multiplyScalar(I.dot(D))).normalize(),b.crossVectors(E,D);let k=b.dot(c[_])<0?-1:1;s.setXYZW(_,x.x,x.y,x.z,k)}for(let _=0,D=y.length;_<D;++_){let k=y[_],R=k.start;for(let H=R,X=R+k.count;H<X;H+=3)V(e.getX(H+0)),V(e.getX(H+1)),V(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ze(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let r=new z,a=new z,s=new z,o=new z,c=new z,l=new z,h=new z,u=new z;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),v=e.getX(d+1),f=e.getX(d+2);r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,f),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,f),o.add(h),c.add(h),l.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(f,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Nn.fromBufferAttribute(e,t),Nn.normalize(),e.setXYZ(t,Nn.x,Nn.y,Nn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,m=0;for(let v=0,f=c.length;v<f;v++){p=o.isInterleavedBufferAttribute?c[v]*o.data.stride+o.offset:c[v]*h;for(let g=0;g<h;g++)d[m++]=l[p++]}return new Ze(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let c=e(r[o],i);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let c=[],l=a[o];for(let h=0,u=l.length;h<u;h++){let d=e(l[h],i);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,c=s.length;o<c;o++){let l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},a=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(r[c]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let a=e.morphAttributes;for(let l in a){let h=[],u=a[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let l=0,h=s.length;l<h;l++){let u=s[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},r0=new Ue,Ka=new Qr,Zc=new Bn,a0=new z,Kc=new z,Jc=new z,Qc=new z,Dd=new z,eh=new z,s0=new z,th=new z,We=class extends jn{constructor(e=new ht,t=new ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){eh.set(0,0,0);for(let c=0,l=a.length;c<l;c++){let h=o[c],u=a[c];h!==0&&(Dd.fromBufferAttribute(u,e),s?eh.addScaledVector(Dd,h):eh.addScaledVector(Dd.sub(t),h))}t.add(eh)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Zc.copy(i.boundingSphere),Zc.applyMatrix4(a),Ka.copy(e.ray).recast(e.near),Zc.containsPoint(Ka.origin)===!1&&(Ka.intersectSphere(Zc,a0)===null||Ka.origin.distanceToSquared(a0)>(e.far-e.near)**2))return;r0.copy(a).invert(),Ka.copy(e.ray).applyMatrix4(r0),i.boundingBox!==null&&Ka.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,Ka)}}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let m=0,v=d.length;m<v;m++){let f=d[m],g=s[f.materialIndex];for(let y=Math.max(f.start,p.start),x=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));y<x;y+=3)r=nh(this,g,e,i,l,h,u,o.getX(y),o.getX(y+1),o.getX(y+2)),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let m=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);m<v;m+=3)r=nh(this,s,e,i,l,h,u,o.getX(m),o.getX(m+1),o.getX(m+2)),r&&(r.faceIndex=Math.floor(m/3),t.push(r));else if(c!==void 0)if(Array.isArray(s))for(let m=0,v=d.length;m<v;m++){let f=d[m],g=s[f.materialIndex];for(let y=Math.max(f.start,p.start),x=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));y<x;y+=3)r=nh(this,g,e,i,l,h,u,y,y+1,y+2),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let m=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);m<v;m+=3)r=nh(this,s,e,i,l,h,u,m,m+1,m+2),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}};function nh(n,e,t,i,r,a,s,o,c,l){n.getVertexPosition(o,Kc),n.getVertexPosition(c,Jc),n.getVertexPosition(l,Qc);let h=(function(u,d,p,m,v,f,g,y){let x;if(x=d.side===1?m.intersectTriangle(g,f,v,!0,y):m.intersectTriangle(v,f,g,d.side===0,y),x===null)return null;th.copy(y),th.applyMatrix4(u.matrixWorld);let b=p.ray.origin.distanceTo(th);return b<p.near||b>p.far?null:{distance:b,point:th.clone(),object:u}})(n,e,t,i,Kc,Jc,Qc,s0);if(h){let u=new z;or.getBarycoord(s0,Kc,Jc,Qc,u),r&&(h.uv=or.getInterpolatedAttribute(r,o,c,l,u,new Se)),a&&(h.uv1=or.getInterpolatedAttribute(a,o,c,l,u,new Se)),s&&(h.normal=or.getInterpolatedAttribute(s,o,c,l,u,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new z,materialIndex:0};or.getNormal(Kc,Jc,Qc,d.normal),h.face=d,h.barycoord=u}return h}var ki=class n extends ht{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let c=[],l=[],h=[],u=[],d=0,p=0;function m(v,f,g,y,x,b,I,E,V,_,D){let k=b/V,R=I/_,H=b/2,X=I/2,Y=E/2,J=V+1,te=_+1,ue=0,re=0,de=new z;for(let ae=0;ae<te;ae++){let $=ae*R-X;for(let ee=0;ee<J;ee++){let pe=ee*k-H;de[v]=pe*y,de[f]=$*x,de[g]=Y,l.push(de.x,de.y,de.z),de[v]=0,de[f]=0,de[g]=E>0?1:-1,h.push(de.x,de.y,de.z),u.push(ee/V),u.push(1-ae/_),ue+=1}}for(let ae=0;ae<_;ae++)for(let $=0;$<V;$++){let ee=d+$+J*ae,pe=d+$+J*(ae+1),ne=d+($+1)+J*(ae+1),me=d+($+1)+J*ae;c.push(ee,pe,me),c.push(pe,ne,me),re+=6}o.addGroup(p,re,D),p+=re,d+=ue}m("z","y","x",-1,-1,i,t,e,s,a,0),m("z","y","x",1,-1,i,t,-e,s,a,1),m("x","z","y",1,1,e,i,t,r,s,2),m("x","z","y",1,-1,e,i,-t,r,s,3),m("x","y","z",1,-1,e,t,i,r,a,4),m("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(c),this.setAttribute("position",new Be(l,3)),this.setAttribute("normal",new Be(h,3)),this.setAttribute("uv",new Be(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function us(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function ei(n){let e={};for(let t=0;t<n.length;t++){let i=us(n[t]);for(let r in i)e[r]=i[r]}return e}function Gp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}var xg={clone:us,merge:ei},zt=class extends Aa{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=us(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Vi=class extends jn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=ts}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ba=new z,o0=new Se,l0=new Se,vn=class extends Vi{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*so*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*no*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*so*Math.atan(Math.tan(.5*no*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ba.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ba.x,ba.y).multiplyScalar(-e/ba.z),ba.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ba.x,ba.y).multiplyScalar(-e/ba.z)}getViewSize(e,t){return this.getViewBounds(e,o0,l0),t.subVectors(l0,o0)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*no*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let c=s.fullWidth,l=s.fullHeight;a+=s.offsetX*r/c,t-=s.offsetY*i/l,r*=s.width/c,i*=s.height/l}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Js=-90,co=class extends jn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new vn(Js,1,e,t);r.layers=this.layers,this.add(r);let a=new vn(Js,1,e,t);a.layers=this.layers,this.add(a);let s=new vn(Js,1,e,t);s.layers=this.layers,this.add(s);let o=new vn(Js,1,e,t);o.layers=this.layers,this.add(o);let c=new vn(Js,1,e,t);c.layers=this.layers,this.add(c);let l=new vn(Js,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,c]=t;for(let l of t)this.remove(l);if(e===ts)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==Tl)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Ll=class extends Ht{constructor(e,t,i,r,a,s,o,c,l,h){super(e=e!==void 0?e:[],t=t!==void 0?t:ls,i,r,a,s,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ho=class extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ll(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:an}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ki(5,5,5),a=new zt({name:"CubemapFromEquirect",uniforms:us(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let s=new We(r,a),o=t.minFilter;return t.minFilter===In&&(t.minFilter=an),new co(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,r){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}};var Pl=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new $e(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Gi=class extends jn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var S2=new z;var T2=new z,A2=new z,E2=new z,C2=new Se,R2=new Se,L2=new Ue,P2=new z,I2=new z,D2=new z,U2=new Se,z2=new Se,F2=new Se;var N2=new z,B2=new z;var c0=new z,h0=new je,u0=new je,Ny=new z,d0=new Ue,ih=new z,Ud=new Bn,p0=new Ue,zd=new Qr,Ar=class extends We{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Hd,this.bindMatrix=new Ue,this.bindMatrixInverse=new Ue,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new li),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ih),this.boundingBox.expandByPoint(ih)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ih),this.boundingSphere.expandByPoint(ih)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ud.copy(this.boundingSphere),Ud.applyMatrix4(r),e.ray.intersectsSphere(Ud)!==!1&&(p0.copy(r).invert(),zd.copy(e.ray).applyMatrix4(p0),this.boundingBox!==null&&zd.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,zd)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new je,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Hd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Z0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;h0.fromBufferAttribute(r.attributes.skinIndex,e),u0.fromBufferAttribute(r.attributes.skinWeight,e),c0.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){let s=u0.getComponent(a);if(s!==0){let o=h0.getComponent(a);d0.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(Ny.copy(c0).applyMatrix4(d0),s)}}return t.applyMatrix4(this.bindMatrixInverse)}},On=class extends jn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Tn=class extends Ht{constructor(e=null,t=1,i=1,r,a,s,o,c,l=1003,h=1003,u,d){super(null,s,o,c,l,h,r,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},f0=new Ue,By=new Ue,Er=class n{constructor(e=[],t=[]){this.uuid=Da(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Ue)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ue;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let a=0,s=e.length;a<s;a++){let o=e[a]?e[a].matrixWorld:By;f0.multiplyMatrices(o,t[a]),f0.toArray(i,16*a)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Tn(t,e,e,dn,Qn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let a=e.bones[i],s=t[a];s===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),s=new On),this.bones.push(s),this.boneInverses.push(new Ue().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,a=t.length;r<a;r++){let s=t[r];e.bones.push(s.uuid);let o=i[r];e.boneInverses.push(o.toArray())}return e}},Jn=class extends Ze{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qs=new Ue,m0=new Ue,rh=[],g0=new li,Oy=new Ue,yl=new We,xl=new Bn,Hi=class extends We{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Jn(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Oy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Qs),g0.copy(e.boundingBox).applyMatrix4(Qs),this.boundingBox.union(g0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Qs),xl.copy(e.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(xl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(i.length+1)+1;for(let s=0;s<i.length;s++)i[s]=r[a+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(yl.geometry=this.geometry,yl.material=this.material,yl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xl.copy(this.boundingSphere),xl.applyMatrix4(i),e.ray.intersectsSphere(xl)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Qs),m0.multiplyMatrices(i,Qs),yl.matrixWorld=m0,yl.raycast(e,rh);for(let s=0,o=rh.length;s<o;s++){let c=rh[s];c.instanceId=a,c.object=this,t.push(c)}rh.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Jn(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Tn(new Float32Array(r*this.count),r,this.count,bo,Qn));let a=this.morphTexture.source.data.data,s=0;for(let l=0;l<i.length;l++)s+=i[l];let o=this.geometry.morphTargetsRelative?1:1-s,c=r*e;a[c]=o,a.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Fd=new z,ky=new z,Vy=new Je,Tr=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Fd.subVectors(i,t).cross(ky.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Fd),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Vy.getNormalMatrix(e),r=this.coplanarPoint(Fd).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ja=new Bn,ah=new z,ea=class{constructor(e=new Tr,t=new Tr,i=new Tr,r=new Tr,a=new Tr,s=new Tr){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,r=e.elements,a=r[0],s=r[1],o=r[2],c=r[3],l=r[4],h=r[5],u=r[6],d=r[7],p=r[8],m=r[9],v=r[10],f=r[11],g=r[12],y=r[13],x=r[14],b=r[15];if(i[0].setComponents(c-a,d-l,f-p,b-g).normalize(),i[1].setComponents(c+a,d+l,f+p,b+g).normalize(),i[2].setComponents(c+s,d+h,f+m,b+y).normalize(),i[3].setComponents(c-s,d-h,f-m,b-y).normalize(),i[4].setComponents(c-o,d-u,f-v,b-x).normalize(),t===ts)i[5].setComponents(c+o,d+u,f+v,b+x).normalize();else{if(t!==Tl)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,u,v,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ja.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ja.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ja)}intersectsSprite(e){return Ja.center.set(0,0,0),Ja.radius=.7071067811865476,Ja.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ja)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(ah.x=r.normal.x>0?e.max.x:e.min.x,ah.y=r.normal.y>0?e.max.y:e.min.y,ah.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ah)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Yd=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=r}reset(){this.list.length=0,this.index=0}},O2=new Ue,k2=new $e(1,1,1),V2=new ea,G2=new li,H2=new Bn,W2=new z,q2=new z,j2=new z,X2=new Yd,$2=new We;var Y2=new z,Z2=new z,K2=new Ue,J2=new Qr,Q2=new Bn,eb=new z,tb=new z;var nb=new z,ib=new z;var rb=new Ue,ab=new Qr,sb=new Bn,ob=new z;var _n=class extends jn{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Il=class extends Ht{constructor(e,t,i,r,a,s,o,c,l){super(e,t,i,r,a,s,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Dl=class extends Ht{constructor(e,t,i,r,a,s,o,c,l,h=1026){if(h!==ao&&h!==es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ao&&(i=Ia),i===void 0&&h===es&&(i=1020),super(null,r,a,s,o,c,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Oi,this.minFilter=c!==void 0?c:Oi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,a=i.length,s;s=t||e*i[a-1];let o,c=0,l=a-1;for(;c<=l;)if(r=Math.floor(c+(l-c)/2),o=i[r]-s,o<0)c=r+1;else{if(!(o>0)){l=r;break}l=r-1}if(r=l,i[r]===s)return r/(a-1);let h=i[r];return(r+(s-h)/(i[r+1]-h))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),c=t||(s.isVector2?new Se:new z);return c.copy(o).sub(s).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new z,r=[],a=[],s=[],o=new z,c=new Ue;for(let p=0;p<=e;p++){let m=p/e;r[p]=this.getTangentAt(m,new z)}a[0]=new z,s[0]=new z;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),s[p]=s[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(gt(r[p-1].dot(r[p]),-1,1));a[p].applyMatrix4(c.makeRotationAxis(o,m))}s[p].crossVectors(r[p],a[p])}if(t===!0){let p=Math.acos(gt(a[0].dot(a[e]),-1,1));p/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(p=-p);for(let m=1;m<=e;m++)a[m].applyMatrix4(c.makeRotationAxis(r[m],p*m)),s[m].crossVectors(r[m],a[m])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},uo=class extends Ci{constructor(e=0,t=0,i=1,r=1,a=0,s=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Se){let i=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},yh=class extends uo{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Hp(){let n=0,e=0,t=0,i=0;function r(a,s,o,c){n=a,e=o,t=-3*a+3*s-2*o-c,i=2*a-2*s+o+c}return{initCatmullRom:function(a,s,o,c,l){r(s,o,l*(o-a),l*(c-s))},initNonuniformCatmullRom:function(a,s,o,c,l,h,u){let d=(s-a)/l-(o-a)/(l+h)+(o-s)/h,p=(o-s)/h-(c-s)/(h+u)+(c-o)/u;d*=h,p*=h,r(s,o,d,p)},calc:function(a){let s=a*a;return n+e*a+t*s+i*(s*a)}}}var sh=new z,Nd=new Hp,Bd=new Hp,Od=new Hp,po=class extends Ci{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new z){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o,c,l=Math.floor(s),h=s-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/a)+1)*a:h===0&&l===a-1&&(l=a-2,h=1),this.closed||l>0?o=r[(l-1)%a]:(sh.subVectors(r[0],r[1]).add(r[0]),o=sh);let u=r[l%a],d=r[(l+1)%a];if(this.closed||l+2<a?c=r[(l+2)%a]:(sh.subVectors(r[a-1],r[a-2]).add(r[a-1]),c=sh),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(c),p);v<1e-4&&(v=1),m<1e-4&&(m=v),f<1e-4&&(f=v),Nd.initNonuniformCatmullRom(o.x,u.x,d.x,c.x,m,v,f),Bd.initNonuniformCatmullRom(o.y,u.y,d.y,c.y,m,v,f),Od.initNonuniformCatmullRom(o.z,u.z,d.z,c.z,m,v,f)}else this.curveType==="catmullrom"&&(Nd.initCatmullRom(o.x,u.x,d.x,c.x,this.tension),Bd.initCatmullRom(o.y,u.y,d.y,c.y,this.tension),Od.initCatmullRom(o.z,u.z,d.z,c.z,this.tension));return i.set(Nd.calc(h),Bd.calc(h),Od.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new z().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function v0(n,e,t,i,r){let a=.5*(i-e),s=.5*(r-t),o=n*n;return(2*t-2*i+a+s)*(n*o)+(-3*t+3*i-2*a-s)*o+a*n+t}function Ml(n,e,t,i){return(function(r,a){let s=1-r;return s*s*a})(n,e)+(function(r,a){return 2*(1-r)*r*a})(n,t)+(function(r,a){return r*r*a})(n,i)}function bl(n,e,t,i,r){return(function(a,s){let o=1-a;return o*o*o*s})(n,e)+(function(a,s){let o=1-a;return 3*o*o*a*s})(n,t)+(function(a,s){return 3*(1-a)*a*a*s})(n,i)+(function(a,s){return a*a*a*s})(n,r)}var Ul=class extends Ci{constructor(e=new Se,t=new Se,i=new Se,r=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Se){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(bl(e,r.x,a.x,s.x,o.x),bl(e,r.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xh=class extends Ci{constructor(e=new z,t=new z,i=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new z){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(bl(e,r.x,a.x,s.x,o.x),bl(e,r.y,a.y,s.y,o.y),bl(e,r.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zl=class extends Ci{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_h=class extends Ci{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fl=class extends Ci{constructor(e=new Se,t=new Se,i=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Se){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(Ml(e,r.x,a.x,s.x),Ml(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nl=class extends Ci{constructor(e=new z,t=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new z){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(Ml(e,r.x,a.x,s.x),Ml(e,r.y,a.y,s.y),Ml(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bl=class extends Ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,c=r[s===0?s:s-1],l=r[s],h=r[s>r.length-2?r.length-1:s+1],u=r[s>r.length-3?r.length-1:s+2];return i.set(v0(o,c.x,l.x,h.x,u.x),v0(o,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Se().fromArray(r))}return this}},Mh=Object.freeze({__proto__:null,ArcCurve:yh,CatmullRomCurve3:po,CubicBezierCurve:Ul,CubicBezierCurve3:xh,EllipseCurve:uo,LineCurve:zl,LineCurve3:_h,QuadraticBezierCurve:Fl,QuadraticBezierCurve3:Nl,SplineCurve:Bl}),bh=class extends Ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,o=this.curves[a],c=o.getLength(),l=c===0?0:1-s/c;return o.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,c=s.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Mh[r.type]().fromJSON(r))}return this}},fo=class extends bh{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new zl(this.currentPoint.clone(),new Se(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Fl(this.currentPoint.clone(),new Se(e,t),new Se(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let o=new Ul(this.currentPoint.clone(),new Se(e,t),new Se(i,r),new Se(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Bl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,a,s,o,c),this}absellipse(e,t,i,r,a,s,o,c){let l=new uo(e,t,i,r,a,s,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ns=class n extends ht{constructor(e=[new Se(0,-.5),new Se(.5,0),new Se(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=gt(r,0,2*Math.PI);let a=[],s=[],o=[],c=[],l=[],h=1/t,u=new z,d=new Se,p=new z,m=new z,v=new z,f=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:f=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,p.x=1*g,p.y=-f,p.z=0*g,v.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:f=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,p.x=1*g,p.y=-f,p.z=0*g,m.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),c.push(p.x,p.y,p.z),v.copy(m)}for(let y=0;y<=t;y++){let x=i+y*h*r,b=Math.sin(x),I=Math.cos(x);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*b,u.y=e[E].y,u.z=e[E].x*I,s.push(u.x,u.y,u.z),d.x=y/t,d.y=E/(e.length-1),o.push(d.x,d.y);let V=c[3*E+0]*b,_=c[3*E+1],D=c[3*E+0]*I;l.push(V,_,D)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){let b=x+y*e.length,I=b,E=b+e.length,V=b+e.length+1,_=b+1;a.push(I,E,_),a.push(V,_,E)}this.setIndex(a),this.setAttribute("position",new Be(s,3)),this.setAttribute("uv",new Be(o,2)),this.setAttribute("normal",new Be(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},wh=class n extends ns{constructor(e=1,t=1,i=4,r=8){let a=new fo;a.absarc(0,-t/2,e,1.5*Math.PI,0),a.absarc(0,t/2,e,0,.5*Math.PI),super(a.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},mo=class n extends ht{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],c=[],l=new z,h=new Se;s.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*r;l.x=e*Math.cos(p),l.y=e*Math.sin(p),s.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(s[d]/e+1)/2,h.y=(s[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new Be(s,3)),this.setAttribute("normal",new Be(o,3)),this.setAttribute("uv",new Be(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},lr=class n extends ht{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),a=Math.floor(a);let h=[],u=[],d=[],p=[],m=0,v=[],f=i/2,g=0;function y(x){let b=m,I=new Se,E=new z,V=0,_=x===!0?e:t,D=x===!0?1:-1;for(let R=1;R<=r;R++)u.push(0,f*D,0),d.push(0,D,0),p.push(.5,.5),m++;let k=m;for(let R=0;R<=r;R++){let H=R/r*c+o,X=Math.cos(H),Y=Math.sin(H);E.x=_*Y,E.y=f*D,E.z=_*X,u.push(E.x,E.y,E.z),d.push(0,D,0),I.x=.5*X+.5,I.y=.5*Y*D+.5,p.push(I.x,I.y),m++}for(let R=0;R<r;R++){let H=b+R,X=k+R;x===!0?h.push(X,X+1,H):h.push(X+1,X,H),V+=3}l.addGroup(g,V,x===!0?1:2),g+=V}(function(){let x=new z,b=new z,I=0,E=(t-e)/i;for(let V=0;V<=a;V++){let _=[],D=V/a,k=D*(t-e)+e;for(let R=0;R<=r;R++){let H=R/r,X=H*c+o,Y=Math.sin(X),J=Math.cos(X);b.x=k*Y,b.y=-D*i+f,b.z=k*J,u.push(b.x,b.y,b.z),x.set(Y,E,J).normalize(),d.push(x.x,x.y,x.z),p.push(H,1-D),_.push(m++)}v.push(_)}for(let V=0;V<r;V++)for(let _=0;_<a;_++){let D=v[_][V],k=v[_+1][V],R=v[_+1][V+1],H=v[_][V+1];(e>0||_!==0)&&(h.push(D,k,H),I+=3),(t>0||_!==a-1)&&(h.push(k,R,H),I+=3)}l.addGroup(g,I,0),g+=I})(),s===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Be(u,3)),this.setAttribute("normal",new Be(d,3)),this.setAttribute("uv",new Be(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Sh=class n extends lr{constructor(e=1,t=1,i=32,r=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,i,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ea=class n extends ht{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];function o(d,p,m,v){let f=v+1,g=[];for(let y=0;y<=f;y++){g[y]=[];let x=d.clone().lerp(m,y/f),b=p.clone().lerp(m,y/f),I=f-y;for(let E=0;E<=I;E++)g[y][E]=E===0&&y===f?x:x.clone().lerp(b,E/I)}for(let y=0;y<f;y++)for(let x=0;x<2*(f-y)-1;x++){let b=Math.floor(x/2);x%2==0?(c(g[y][b+1]),c(g[y+1][b]),c(g[y][b])):(c(g[y][b+1]),c(g[y+1][b+1]),c(g[y+1][b]))}}function c(d){a.push(d.x,d.y,d.z)}function l(d,p){let m=3*d;p.x=e[m+0],p.y=e[m+1],p.z=e[m+2]}function h(d,p,m,v){v<0&&d.x===1&&(s[p]=d.x-1),m.x===0&&m.z===0&&(s[p]=v/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new z,m=new z,v=new z;for(let f=0;f<t.length;f+=3)l(t[f+0],p),l(t[f+1],m),l(t[f+2],v),o(p,m,v,d)})(r),(function(d){let p=new z;for(let m=0;m<a.length;m+=3)p.x=a[m+0],p.y=a[m+1],p.z=a[m+2],p.normalize().multiplyScalar(d),a[m+0]=p.x,a[m+1]=p.y,a[m+2]=p.z})(i),(function(){let d=new z;for(let m=0;m<a.length;m+=3){d.x=a[m+0],d.y=a[m+1],d.z=a[m+2];let v=u(d)/2/Math.PI+.5,f=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);s.push(v,1-f)}var p;(function(){let m=new z,v=new z,f=new z,g=new z,y=new Se,x=new Se,b=new Se;for(let I=0,E=0;I<a.length;I+=9,E+=6){m.set(a[I+0],a[I+1],a[I+2]),v.set(a[I+3],a[I+4],a[I+5]),f.set(a[I+6],a[I+7],a[I+8]),y.set(s[E+0],s[E+1]),x.set(s[E+2],s[E+3]),b.set(s[E+4],s[E+5]),g.copy(m).add(v).add(f).divideScalar(3);let V=u(g);h(y,E+0,m,V),h(x,E+2,v,V),h(b,E+4,f,V)}})(),(function(){for(let m=0;m<s.length;m+=6){let v=s[m+0],f=s[m+2],g=s[m+4],y=Math.max(v,f,g),x=Math.min(v,f,g);y>.9&&x<.1&&(v<.2&&(s[m+0]+=1),f<.2&&(s[m+2]+=1),g<.2&&(s[m+4]+=1))}})()})(),this.setAttribute("position",new Be(a,3)),this.setAttribute("normal",new Be(a.slice(),3)),this.setAttribute("uv",new Be(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Th=class n extends Ea{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},oh=new z,lh=new z,kd=new z,ch=new or,Ah=class extends ht{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(no*t),s=e.getIndex(),o=e.getAttribute("position"),c=s?s.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let m=0;m<c;m+=3){s?(l[0]=s.getX(m),l[1]=s.getX(m+1),l[2]=s.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:v,b:f,c:g}=ch;if(v.fromBufferAttribute(o,l[0]),f.fromBufferAttribute(o,l[1]),g.fromBufferAttribute(o,l[2]),ch.getNormal(kd),u[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[1]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,u[2]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let y=0;y<3;y++){let x=(y+1)%3,b=u[y],I=u[x],E=ch[h[y]],V=ch[h[x]],_=`${b}_${I}`,D=`${I}_${b}`;D in d&&d[D]?(kd.dot(d[D].normal)<=a&&(p.push(E.x,E.y,E.z),p.push(V.x,V.y,V.z)),d[D]=null):_ in d||(d[_]={index0:l[y],index1:l[x],normal:kd.clone()})}}for(let m in d)if(d[m]){let{index0:v,index1:f}=d[m];oh.fromBufferAttribute(o,v),lh.fromBufferAttribute(o,f),p.push(oh.x,oh.y,oh.z),p.push(lh.x,lh.y,lh.z)}this.setAttribute("position",new Be(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Ol=class extends fo{constructor(e){super(e),this.uuid=Da(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new fo().fromJSON(r))}return this}},Gy=function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,a=y0(n,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,c,l,h,u,d,p;if(i&&(a=(function(m,v,f,g){let y=[],x,b,I,E,V;for(x=0,b=v.length;x<b;x++)I=v[x]*g,E=x<b-1?v[x+1]*g:m.length,V=y0(m,I,E,g,!1),V===V.next&&(V.steiner=!0),y.push(Zy(V));for(y.sort(Xy),x=0;x<y.length;x++)f=$y(y[x],f);return f})(n,e,a,t)),n.length>80*t){o=l=n[0],c=h=n[1];for(let m=t;m<r;m+=t)u=n[m],d=n[m+1],u<o&&(o=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);p=Math.max(l-o,h-c),p=p!==0?32767/p:0}return kl(a,s,t,o,c,p,0),s};function y0(n,e,t,i,r){let a,s;if(r===(function(o,c,l,h){let u=0;for(let d=c,p=l-h;d<l;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u})(n,e,t,i)>0)for(a=e;a<t;a+=i)s=x0(a,n[a],n[a+1],s);else for(a=t-i;a>=e;a-=i)s=x0(a,n[a],n[a+1],s);return s&&gu(s,s.next)&&(Gl(s),s=s.next),s}function is(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!gu(i,i.next)&&sn(i.prev,i,i.next)!==0)i=i.next;else{if(Gl(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function kl(n,e,t,i,r,a,s){if(!n)return;!s&&a&&(function(h,u,d,p){let m=h;do m.z===0&&(m.z=Zd(m.x,m.y,u,d,p)),m.prevZ=m.prev,m.nextZ=m.next,m=m.next;while(m!==h);m.prevZ.nextZ=null,m.prevZ=null,(function(v){let f,g,y,x,b,I,E,V,_=1;do{for(g=v,v=null,b=null,I=0;g;){for(I++,y=g,E=0,f=0;f<_&&(E++,y=y.nextZ,y);f++);for(V=_;E>0||V>0&&y;)E!==0&&(V===0||!y||g.z<=y.z)?(x=g,g=g.nextZ,E--):(x=y,y=y.nextZ,V--),b?b.nextZ=x:v=x,x.prevZ=b,b=x;g=y}b.nextZ=null,_*=2}while(I>1)})(m)})(n,i,r,a);let o,c,l=n;for(;n.prev!==n.next;)if(o=n.prev,c=n.next,a?Wy(n,i,r,a):Hy(n))e.push(o.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),Gl(n),n=c.next,l=c.next;else if((n=c)===l){s?s===1?kl(n=qy(is(n),e,t),e,t,i,r,a,2):s===2&&jy(n,e,t,i,r,a):kl(is(n),e,t,i,r,a,1);break}}function Hy(n){let e=n.prev,t=n,i=n.next;if(sn(e,t,i)>=0)return!1;let r=e.x,a=t.x,s=i.x,o=e.y,c=t.y,l=i.y,h=r<a?r<s?r:s:a<s?a:s,u=o<c?o<l?o:l:c<l?c:l,d=r>a?r>s?r:s:a>s?a:s,p=o>c?o>l?o:l:c>l?c:l,m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&to(r,o,a,c,s,l,m.x,m.y)&&sn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Wy(n,e,t,i){let r=n.prev,a=n,s=n.next;if(sn(r,a,s)>=0)return!1;let o=r.x,c=a.x,l=s.x,h=r.y,u=a.y,d=s.y,p=o<c?o<l?o:l:c<l?c:l,m=h<u?h<d?h:d:u<d?u:d,v=o>c?o>l?o:l:c>l?c:l,f=h>u?h>d?h:d:u>d?u:d,g=Zd(p,m,e,t,i),y=Zd(v,f,e,t,i),x=n.prevZ,b=n.nextZ;for(;x&&x.z>=g&&b&&b.z<=y;){if(x.x>=p&&x.x<=v&&x.y>=m&&x.y<=f&&x!==r&&x!==s&&to(o,h,c,u,l,d,x.x,x.y)&&sn(x.prev,x,x.next)>=0||(x=x.prevZ,b.x>=p&&b.x<=v&&b.y>=m&&b.y<=f&&b!==r&&b!==s&&to(o,h,c,u,l,d,b.x,b.y)&&sn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;x&&x.z>=g;){if(x.x>=p&&x.x<=v&&x.y>=m&&x.y<=f&&x!==r&&x!==s&&to(o,h,c,u,l,d,x.x,x.y)&&sn(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;b&&b.z<=y;){if(b.x>=p&&b.x<=v&&b.y>=m&&b.y<=f&&b!==r&&b!==s&&to(o,h,c,u,l,d,b.x,b.y)&&sn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function qy(n,e,t){let i=n;do{let r=i.prev,a=i.next.next;!gu(r,a)&&_g(r,i,i.next,a)&&Vl(r,a)&&Vl(a,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(a.i/t|0),Gl(i),Gl(i.next),i=n=a),i=i.next}while(i!==n);return is(i)}function jy(n,e,t,i,r,a){let s=n;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Ky(s,o)){let c=Mg(s,o);return s=is(s,s.next),c=is(c,c.next),kl(s,e,t,i,r,a,0),void kl(c,e,t,i,r,a,0)}o=o.next}s=s.next}while(s!==n)}function Xy(n,e){return n.x-e.x}function $y(n,e){let t=(function(r,a){let s,o=a,c=-1/0,l=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let f=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(f<=l&&f>c&&(c=f,s=o.x<o.next.x?o:o.next,f===l))return s}o=o.next}while(o!==a);if(!s)return null;let u=s,d=s.x,p=s.y,m,v=1/0;o=s;do l>=o.x&&o.x>=d&&l!==o.x&&to(h<p?l:c,h,d,p,h<p?c:l,h,o.x,o.y)&&(m=Math.abs(h-o.y)/(l-o.x),Vl(o,r)&&(m<v||m===v&&(o.x>s.x||o.x===s.x&&Yy(s,o)))&&(s=o,v=m)),o=o.next;while(o!==u);return s})(n,e);if(!t)return e;let i=Mg(t,n);return is(i,i.next),is(t,t.next)}function Yy(n,e){return sn(n.prev,n,e.prev)<0&&sn(e.next,n,n.next)<0}function Zd(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Zy(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function to(n,e,t,i,r,a,s,o){return(r-s)*(e-o)>=(n-s)*(a-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(i-o)}function Ky(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.next.i!==i.i&&_g(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(Vl(n,e)&&Vl(e,n)&&(function(t,i){let r=t,a=!1,s=(t.x+i.x)/2,o=(t.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&s<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==t);return a})(n,e)&&(sn(n.prev,n,e.prev)||sn(n,e.prev,e))||gu(n,e)&&sn(n.prev,n,n.next)>0&&sn(e.prev,e,e.next)>0)}function sn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function gu(n,e){return n.x===e.x&&n.y===e.y}function _g(n,e,t,i){let r=uh(sn(n,e,t)),a=uh(sn(n,e,i)),s=uh(sn(t,i,n)),o=uh(sn(t,i,e));return r!==a&&s!==o||!(r!==0||!hh(n,t,e))||!(a!==0||!hh(n,i,e))||!(s!==0||!hh(t,n,i))||!(o!==0||!hh(t,e,i))}function hh(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function uh(n){return n>0?1:n<0?-1:0}function Vl(n,e){return sn(n.prev,n,n.next)<0?sn(n,e,n.next)>=0&&sn(n,n.prev,e)>=0:sn(n,e,n.prev)<0||sn(n,n.next,e)<0}function Mg(n,e){let t=new Kd(n.i,n.x,n.y),i=new Kd(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function x0(n,e,t,i){let r=new Kd(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Gl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Kd(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Zr=class n{static area(e){let t=e.length,i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],a=[];_0(e),M0(i,e);let s=e.length;t.forEach(_0);for(let c=0;c<t.length;c++)r.push(s),s+=t[c].length,M0(i,t[c]);let o=Gy(i,r);for(let c=0;c<o.length;c+=3)a.push(o.slice(c,c+3));return a}};function _0(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function M0(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Eh=class n extends ht{constructor(e=new Ol([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],a=[];for(let o=0,c=e.length;o<c;o++)s(e[o]);function s(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Jy,x,b,I,E,V,_=!1;g&&(x=g.getSpacedPoints(h),_=!0,d=!1,b=g.computeFrenetFrames(h,!1),I=new z,E=new z,V=new z),d||(f=0,p=0,m=0,v=0);let D=o.extractPoints(l),k=D.shape,R=D.holes;if(!Zr.isClockWise(k)){k=k.reverse();for(let W=0,U=R.length;W<U;W++){let C=R[W];Zr.isClockWise(C)&&(R[W]=C.reverse())}}let H=Zr.triangulateShape(k,R),X=k;for(let W=0,U=R.length;W<U;W++){let C=R[W];k=k.concat(C)}function Y(W,U,C){return U||console.error("THREE.ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(U,C)}let J=k.length,te=H.length;function ue(W,U,C){let w,T,G,se=W.x-U.x,q=W.y-U.y,S=C.x-W.x,L=C.y-W.y,Z=se*se+q*q,oe=se*L-q*S;if(Math.abs(oe)>Number.EPSILON){let Q=Math.sqrt(Z),le=Math.sqrt(S*S+L*L),ge=U.x-q/Q,xe=U.y+se/Q,be=((C.x-L/le-ge)*L-(C.y+S/le-xe)*S)/(se*L-q*S);w=ge+se*be-W.x,T=xe+q*be-W.y;let he=w*w+T*T;if(he<=2)return new Se(w,T);G=Math.sqrt(he/2)}else{let Q=!1;se>Number.EPSILON?S>Number.EPSILON&&(Q=!0):se<-Number.EPSILON?S<-Number.EPSILON&&(Q=!0):Math.sign(q)===Math.sign(L)&&(Q=!0),Q?(w=-q,T=se,G=Math.sqrt(Z)):(w=se,T=q,G=Math.sqrt(Z/2))}return new Se(w/G,T/G)}let re=[];for(let W=0,U=X.length,C=U-1,w=W+1;W<U;W++,C++,w++)C===U&&(C=0),w===U&&(w=0),re[W]=ue(X[W],X[C],X[w]);let de=[],ae,$=re.concat();for(let W=0,U=R.length;W<U;W++){let C=R[W];ae=[];for(let w=0,T=C.length,G=T-1,se=w+1;w<T;w++,G++,se++)G===T&&(G=0),se===T&&(se=0),ae[w]=ue(C[w],C[G],C[se]);de.push(ae),$=$.concat(ae)}for(let W=0;W<f;W++){let U=W/f,C=p*Math.cos(U*Math.PI/2),w=m*Math.sin(U*Math.PI/2)+v;for(let T=0,G=X.length;T<G;T++){let se=Y(X[T],re[T],w);ne(se.x,se.y,-C)}for(let T=0,G=R.length;T<G;T++){let se=R[T];ae=de[T];for(let q=0,S=se.length;q<S;q++){let L=Y(se[q],ae[q],w);ne(L.x,L.y,-C)}}}let ee=m+v;for(let W=0;W<J;W++){let U=d?Y(k[W],$[W],ee):k[W];_?(E.copy(b.normals[0]).multiplyScalar(U.x),I.copy(b.binormals[0]).multiplyScalar(U.y),V.copy(x[0]).add(E).add(I),ne(V.x,V.y,V.z)):ne(U.x,U.y,0)}for(let W=1;W<=h;W++)for(let U=0;U<J;U++){let C=d?Y(k[U],$[U],ee):k[U];_?(E.copy(b.normals[W]).multiplyScalar(C.x),I.copy(b.binormals[W]).multiplyScalar(C.y),V.copy(x[W]).add(E).add(I),ne(V.x,V.y,V.z)):ne(C.x,C.y,u/h*W)}for(let W=f-1;W>=0;W--){let U=W/f,C=p*Math.cos(U*Math.PI/2),w=m*Math.sin(U*Math.PI/2)+v;for(let T=0,G=X.length;T<G;T++){let se=Y(X[T],re[T],w);ne(se.x,se.y,u+C)}for(let T=0,G=R.length;T<G;T++){let se=R[T];ae=de[T];for(let q=0,S=se.length;q<S;q++){let L=Y(se[q],ae[q],w);_?ne(L.x,L.y+x[h-1].y,x[h-1].x+C):ne(L.x,L.y,u+C)}}}function pe(W,U){let C=W.length;for(;--C>=0;){let w=C,T=C-1;T<0&&(T=W.length-1);for(let G=0,se=h+2*f;G<se;G++){let q=J*G,S=J*(G+1);P(U+w+q,U+T+q,U+T+S,U+w+S)}}}function ne(W,U,C){c.push(W),c.push(U),c.push(C)}function me(W,U,C){A(W),A(U),A(C);let w=r.length/3,T=y.generateTopUV(i,r,w-3,w-2,w-1);F(T[0]),F(T[1]),F(T[2])}function P(W,U,C,w){A(W),A(U),A(w),A(U),A(C),A(w);let T=r.length/3,G=y.generateSideWallUV(i,r,T-6,T-3,T-2,T-1);F(G[0]),F(G[1]),F(G[3]),F(G[1]),F(G[2]),F(G[3])}function A(W){r.push(c[3*W+0]),r.push(c[3*W+1]),r.push(c[3*W+2])}function F(W){a.push(W.x),a.push(W.y)}(function(){let W=r.length/3;if(d){let U=0,C=J*U;for(let w=0;w<te;w++){let T=H[w];me(T[2]+C,T[1]+C,T[0]+C)}U=h+2*f,C=J*U;for(let w=0;w<te;w++){let T=H[w];me(T[0]+C,T[1]+C,T[2]+C)}}else{for(let U=0;U<te;U++){let C=H[U];me(C[2],C[1],C[0])}for(let U=0;U<te;U++){let C=H[U];me(C[0]+J*h,C[1]+J*h,C[2]+J*h)}}i.addGroup(W,r.length/3-W,0)})(),(function(){let W=r.length/3,U=0;pe(X,U),U+=X.length;for(let C=0,w=R.length;C<w;C++){let T=R[C];pe(T,U),U+=T.length}i.addGroup(W,r.length/3-W,1)})()}this.setAttribute("position",new Be(r,3)),this.setAttribute("uv",new Be(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(t))for(let a=0,s=t.length;a<s;a++){let o=t[a];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Mh[r.type]().fromJSON(r)),new n(i,e.options)}},Jy={generateTopUV:function(n,e,t,i,r){let a=e[3*t],s=e[3*t+1],o=e[3*i],c=e[3*i+1],l=e[3*r],h=e[3*r+1];return[new Se(a,s),new Se(o,c),new Se(l,h)]},generateSideWallUV:function(n,e,t,i,r,a){let s=e[3*t],o=e[3*t+1],c=e[3*t+2],l=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*r],p=e[3*r+1],m=e[3*r+2],v=e[3*a],f=e[3*a+1],g=e[3*a+2];return Math.abs(o-h)<Math.abs(s-l)?[new Se(s,1-c),new Se(l,1-u),new Se(d,1-m),new Se(v,1-g)]:[new Se(o,1-c),new Se(h,1-u),new Se(p,1-m),new Se(f,1-g)]}},Ch=class n extends Ea{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Rh=class n extends Ea{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Nt=class n extends ht{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,h=c+1,u=e/o,d=t/c,p=[],m=[],v=[],f=[];for(let g=0;g<h;g++){let y=g*d-s;for(let x=0;x<l;x++){let b=x*u-a;m.push(b,-y,0),v.push(0,0,1),f.push(x/o),f.push(1-g/c)}}for(let g=0;g<c;g++)for(let y=0;y<o;y++){let x=y+l*g,b=y+l*(g+1),I=y+1+l*(g+1),E=y+1+l*g;p.push(x,b,E),p.push(b,I,E)}this.setIndex(p),this.setAttribute("position",new Be(m,3)),this.setAttribute("normal",new Be(v,3)),this.setAttribute("uv",new Be(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ca=class n extends ht{constructor(e=.5,t=1,i=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/(r=Math.max(1,r)),p=new z,m=new Se;for(let v=0;v<=r;v++){for(let f=0;f<=i;f++){let g=a+f/i*s;p.x=u*Math.cos(g),p.y=u*Math.sin(g),c.push(p.x,p.y,p.z),l.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let v=0;v<r;v++){let f=v*(i+1);for(let g=0;g<i;g++){let y=g+f,x=y,b=y+i+1,I=y+i+2,E=y+1;o.push(x,b,E),o.push(b,I,E)}}this.setIndex(o),this.setAttribute("position",new Be(c,3)),this.setAttribute("normal",new Be(l,3)),this.setAttribute("uv",new Be(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Lh=class n extends ht{constructor(e=new Ol([new Se(0,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],a=[],s=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;function l(h){let u=r.length/3,d=h.extractPoints(t),p=d.shape,m=d.holes;Zr.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,g=m.length;f<g;f++){let y=m[f];Zr.isClockWise(y)===!0&&(m[f]=y.reverse())}let v=Zr.triangulateShape(p,m);for(let f=0,g=m.length;f<g;f++){let y=m[f];p=p.concat(y)}for(let f=0,g=p.length;f<g;f++){let y=p[f];r.push(y.x,y.y,0),a.push(0,0,1),s.push(y.x,y.y)}for(let f=0,g=v.length;f<g;f++){let y=v[f],x=y[0]+u,b=y[1]+u,I=y[2]+u;i.push(x,b,I),c+=3}}this.setIndex(i),this.setAttribute("position",new Be(r,3)),this.setAttribute("normal",new Be(a,3)),this.setAttribute("uv",new Be(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let s=t[r];i.shapes.push(s.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];i.push(s)}return new n(i,e.curveSegments)}},Wi=class n extends ht{constructor(e=1,t=32,i=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(s+o,Math.PI),l=0,h=[],u=new z,d=new z,p=[],m=[],v=[],f=[];for(let g=0;g<=i;g++){let y=[],x=g/i,b=0;g===0&&s===0?b=.5/t:g===i&&c===Math.PI&&(b=-.5/t);for(let I=0;I<=t;I++){let E=I/t;u.x=-e*Math.cos(r+E*a)*Math.sin(s+x*o),u.y=e*Math.cos(s+x*o),u.z=e*Math.sin(r+E*a)*Math.sin(s+x*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),f.push(E+b,1-x),y.push(l++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<t;y++){let x=h[g][y+1],b=h[g][y],I=h[g+1][y],E=h[g+1][y+1];(g!==0||s>0)&&p.push(x,b,E),(g!==i-1||c<Math.PI)&&p.push(b,I,E)}this.setIndex(p),this.setAttribute("position",new Be(m,3)),this.setAttribute("normal",new Be(v,3)),this.setAttribute("uv",new Be(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Ph=class n extends Ea{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},go=class n extends ht{constructor(e=1,t=.4,i=12,r=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);let s=[],o=[],c=[],l=[],h=new z,u=new z,d=new z;for(let p=0;p<=i;p++)for(let m=0;m<=r;m++){let v=m/r*a,f=p/i*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(v),u.y=(e+t*Math.cos(f))*Math.sin(v),u.z=t*Math.sin(f),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/r),l.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=r;m++){let v=(r+1)*p+m-1,f=(r+1)*(p-1)+m-1,g=(r+1)*(p-1)+m,y=(r+1)*p+m;s.push(v,f,y),s.push(f,g,y)}this.setIndex(s),this.setAttribute("position",new Be(o,3)),this.setAttribute("normal",new Be(c,3)),this.setAttribute("uv",new Be(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Ih=class n extends ht{constructor(e=1,t=.4,i=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:a,q:s},i=Math.floor(i),r=Math.floor(r);let o=[],c=[],l=[],h=[],u=new z,d=new z,p=new z,m=new z,v=new z,f=new z,g=new z;for(let x=0;x<=i;++x){let b=x/i*a*Math.PI*2;y(b,a,s,e,p),y(b+.01,a,s,e,m),f.subVectors(m,p),g.addVectors(m,p),v.crossVectors(f,g),g.crossVectors(v,f),v.normalize(),g.normalize();for(let I=0;I<=r;++I){let E=I/r*Math.PI*2,V=-t*Math.cos(E),_=t*Math.sin(E);u.x=p.x+(V*g.x+_*v.x),u.y=p.y+(V*g.y+_*v.y),u.z=p.z+(V*g.z+_*v.z),c.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),l.push(d.x,d.y,d.z),h.push(x/i),h.push(I/r)}}for(let x=1;x<=i;x++)for(let b=1;b<=r;b++){let I=(r+1)*(x-1)+(b-1),E=(r+1)*x+(b-1),V=(r+1)*x+b,_=(r+1)*(x-1)+b;o.push(I,E,_),o.push(E,V,_)}function y(x,b,I,E,V){let _=Math.cos(x),D=Math.sin(x),k=I/b*x,R=Math.cos(k);V.x=E*(2+R)*.5*_,V.y=E*(2+R)*D*.5,V.z=E*Math.sin(k)*.5}this.setIndex(o),this.setAttribute("position",new Be(c,3)),this.setAttribute("normal",new Be(l,3)),this.setAttribute("uv",new Be(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Dh=class n extends ht{constructor(e=new Nl(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,i=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new z,c=new z,l=new Se,h=new z,u=[],d=[],p=[],m=[];function v(f){h=e.getPointAt(f/t,h);let g=s.normals[f],y=s.binormals[f];for(let x=0;x<=r;x++){let b=x/r*Math.PI*2,I=Math.sin(b),E=-Math.cos(b);c.x=E*g.x+I*y.x,c.y=E*g.y+I*y.y,c.z=E*g.z+I*y.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,u.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)v(f);v(a===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let g=0;g<=r;g++)l.x=f/t,l.y=g/r,p.push(l.x,l.y)})(),(function(){for(let f=1;f<=t;f++)for(let g=1;g<=r;g++){let y=(r+1)*(f-1)+(g-1),x=(r+1)*f+(g-1),b=(r+1)*f+g,I=(r+1)*(f-1)+g;m.push(y,x,I),m.push(x,b,I)}})()})(),this.setIndex(m),this.setAttribute("position",new Be(u,3)),this.setAttribute("normal",new Be(d,3)),this.setAttribute("uv",new Be(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Mh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Uh=class extends ht{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new z,a=new z;if(e.index!==null){let s=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let u=c[l],d=u.start;for(let p=d,m=d+u.count;p<m;p+=3)for(let v=0;v<3;v++){let f=o.getX(p+v),g=o.getX(p+(v+1)%3);r.fromBufferAttribute(s,f),a.fromBufferAttribute(s,g),b0(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,c=s.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,u=3*o+(l+1)%3;r.fromBufferAttribute(s,h),a.fromBufferAttribute(s,u),b0(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Be(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function b0(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var lb=Object.freeze({__proto__:null,BoxGeometry:ki,CapsuleGeometry:wh,CircleGeometry:mo,ConeGeometry:Sh,CylinderGeometry:lr,DodecahedronGeometry:Th,EdgesGeometry:Ah,ExtrudeGeometry:Eh,IcosahedronGeometry:Ch,LatheGeometry:ns,OctahedronGeometry:Rh,PlaneGeometry:Nt,PolyhedronGeometry:Ea,RingGeometry:Ca,ShapeGeometry:Lh,SphereGeometry:Wi,TetrahedronGeometry:Ph,TorusGeometry:go,TorusKnotGeometry:Ih,TubeGeometry:Dh,WireframeGeometry:Uh});var bt=class extends Aa{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var zh=class extends Aa{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fh=class extends Aa{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function dh(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Qy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var rs=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];t:{e:{let s;n:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break n}if(e>=a)break t;{let o=t[1];e<o&&(i=2,a=o);for(let c=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0}}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Nh=class extends rs{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wd,endingEnd:Wd}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],c=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case qd:a=e,o=2*t-i;break;case jd:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case qd:s=e,c=2*i-t;break;case jd:s=1,c=i+r[1]-r[0];break;default:s=e-1,c=t}let l=.5*(i-t),h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-t)/(r-t),v=m*m,f=v*m,g=-d*f+2*d*v-d*m,y=(1+d)*f+(-1.5-2*d)*v+(-.5+d)*m+1,x=(-1-p)*f+(1.5+p)*v+.5*m,b=p*f-p*v;for(let I=0;I!==o;++I)a[I]=g*s[h+I]+y*s[l+I]+x*s[c+I]+b*s[u+I];return a}},Bh=class extends rs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)a[d]=s[l+d]*u+s[c+d]*h;return a}},Oh=class extends rs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Bi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=dh(t,this.TimeBufferType),this.values=dh(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:dh(e.times,Array),values:dh(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Oh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Nh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case wl:t=this.InterpolantFactoryMethodDiscrete;break;case mh:t=this.InterpolantFactoryMethodLinear;break;case ph:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wl;case this.InterpolantFactoryMethodLinear:return mh;case this.InterpolantFactoryMethodSmooth:return ph}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(s!==null&&s>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,s),e=!1;break}s=c}if(r!==void 0&&Qy(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===ph,a=e.length-1,s=1;for(let o=1;o<a;++o){let c=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(r)c=!0;else{let h=o*i,u=h-i,d=h+i;for(let p=0;p!==i;++p){let m=t[h+p];if(m!==t[u+p]||m!==t[d+p]){c=!0;break}}}if(c){if(o!==s){e[s]=e[o];let h=o*i,u=s*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,c=s*i,l=0;l!==i;++l)t[c+l]=t[o+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Bi.prototype.TimeBufferType=Float32Array,Bi.prototype.ValueBufferType=Float32Array,Bi.prototype.DefaultInterpolation=mh;var wa=class extends Bi{constructor(e,t,i){super(e,t,i)}};wa.prototype.ValueTypeName="bool",wa.prototype.ValueBufferType=Array,wa.prototype.DefaultInterpolation=wl,wa.prototype.InterpolantFactoryMethodLinear=void 0,wa.prototype.InterpolantFactoryMethodSmooth=void 0;var kh=class extends Bi{};kh.prototype.ValueTypeName="color";var Vh=class extends Bi{};Vh.prototype.ValueTypeName="number";var Gh=class extends rs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=(i-t)/(r-t),l=e*o;for(let h=l+o;l!==h;l+=4)ct.slerpFlat(a,0,s,l-o,s,l,c);return a}},Hl=class extends Bi{InterpolantFactoryMethodLinear(e){return new Gh(this.times,this.values,this.getValueSize(),e)}};Hl.prototype.ValueTypeName="quaternion",Hl.prototype.InterpolantFactoryMethodSmooth=void 0;var Sa=class extends Bi{constructor(e,t,i){super(e,t,i)}};Sa.prototype.ValueTypeName="string",Sa.prototype.ValueBufferType=Array,Sa.prototype.DefaultInterpolation=wl,Sa.prototype.InterpolantFactoryMethodLinear=void 0,Sa.prototype.InterpolantFactoryMethodSmooth=void 0;var Hh=class extends Bi{};Hh.prototype.ValueTypeName="vector";var Jd={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Wh=class{constructor(e,t,i){let r=this,a,s=!1,o=0,c=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){c++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,c),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,c),o===c&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],m=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},bg=new Wh,vo=class{constructor(e){this.manager=e!==void 0?e:bg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(r,a){i.load(e,r,t,a)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};vo.DEFAULT_MATERIAL_NAME="__DEFAULT";var qh=class extends vo{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=Jd.get(e);if(s!==void 0)return a.manager.itemStart(e),setTimeout((function(){t&&t(s),a.manager.itemEnd(e)}),0),s;let o=oo("img");function c(){h(),Jd.add(e,this),t&&t(this),a.manager.itemEnd(e)}function l(u){h(),r&&r(u),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),a.manager.itemStart(e),o.src=e,o}};var as=class extends vo{constructor(e){super(e)}load(e,t,i,r){let a=new Ht,s=new qh(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,(function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)}),i,r),a}},Wl=class extends jn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ql=class extends Wl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Vd=new Ue,w0=new z,S0=new z,Qd=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ea,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;w0.setFromMatrixPosition(e.matrixWorld),t.position.copy(w0),S0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(S0),t.updateMatrixWorld(),Vd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vd),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Vd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var cb=new Ue,hb=new z,ub=new z;var jl=class extends Vi{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ep=class extends Qd{constructor(){super(new jl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ss=class extends Wl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jn.DEFAULT_UP),this.updateMatrix(),this.target=new jn,this.shadow=new ep}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var os=class extends ht{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var db=new Ue,pb=new Ue,fb=new Ue;var jh=class extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var mb=new z,gb=new ct,vb=new z,yb=new z;var xb=new z,_b=new ct,Mb=new z,bb=new z;var Wp="\\[\\]\\.:\\/",ex=new RegExp("["+Wp+"]","g"),Gd="[^"+Wp+"]",tx="[^"+Wp.replace("\\.","")+"]",nx=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Gd)+/(WCOD+)?/.source.replace("WCOD",tx)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gd)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gd)+"$"),ix=["material","materials","bones","map"],Jt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ex,"")}static parseTrackName(e){let t=nx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);ix.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let s=e[r];if(s===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Jt.Composite=class{constructor(n,e,t){let i=t||Jt.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},Jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Jt.prototype.GetterByBindingType=[Jt.prototype._getValue_direct,Jt.prototype._getValue_array,Jt.prototype._getValue_arrayElement,Jt.prototype._getValue_toArray],Jt.prototype.SetterByBindingTypeAndVersioning=[[Jt.prototype._setValue_direct,Jt.prototype._setValue_direct_setNeedsUpdate,Jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_array,Jt.prototype._setValue_array_setNeedsUpdate,Jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_arrayElement,Jt.prototype._setValue_arrayElement_setNeedsUpdate,Jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_fromArray,Jt.prototype._setValue_fromArray_setNeedsUpdate,Jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wb=new Float32Array(1);var Sb=new Ue;var Tb=new Se;var Ab=new z,Eb=new z;var Cb=new z;var Rb=new z,Lb=new Ue,Pb=new Ue;var Ib=new z,Db=new $e,Ub=new $e;var zb=new z,Fb=new z,Nb=new z;var Bb=new z,Ob=new Vi;var kb=new li;var Vb=new z;function qp(n,e,t,i){let r=(function(a){switch(a){case cr:case op:return{byteLength:1,components:1};case _o:case lp:case un:return{byteLength:2,components:1};case lu:case cu:return{byteLength:2,components:4};case Ia:case ou:case Qn:return{byteLength:4,components:1};case cp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)})(i);switch(t){case 1021:case 1024:return n*e;case 1025:return n*e*2;case bo:case hu:return n*e/r.components*r.byteLength;case 1030:case 1031:return n*e*2/r.components*r.byteLength;case 1022:return n*e*3/r.components*r.byteLength;case dn:case 1033:return n*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(n,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(n,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(n/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(n/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");function jg(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function ax(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let o=a.array,c=a.usage,l=o.byteLength,h=n.createBuffer(),u;if(n.bindBuffer(s,h),n.bufferData(s,o,c),a.onUploadCallback(),o instanceof Float32Array)u=n.FLOAT;else if(o instanceof Uint16Array)u=a.isFloat16BufferAttribute?n.HALF_FLOAT:n.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=n.SHORT;else if(o instanceof Uint32Array)u=n.UNSIGNED_INT;else if(o instanceof Int32Array)u=n.INT;else if(o instanceof Int8Array)u=n.BYTE;else if(o instanceof Uint8Array)u=n.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=n.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:l}})(t,i));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let c=s.array,l=s.updateRanges;if(n.bindBuffer(o,a),l.length===0)n.bufferSubData(o,0,c);else{l.sort(((u,d)=>u.start-d.start));let h=0;for(let u=1;u<l.length;u++){let d=l[h],p=l[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,l[h]=p)}l.length=h+1;for(let u=0,d=l.length;u<d;u++){let p=l[u];n.bufferSubData(o,p.start*c.BYTES_PER_ELEMENT,c,p.start,p.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,i),r.version=t.version}}}}var ft={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Ie={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},qi={basic:{uniforms:ei([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:ei([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new $e(0)}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:ei([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:ei([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:ei([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new $e(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:ei([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:ei([Ie.points,Ie.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:ei([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:ei([Ie.common,Ie.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:ei([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:ei([Ie.sprite,Ie.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distanceRGBA:{uniforms:ei([Ie.common,Ie.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distanceRGBA_vert,fragmentShader:ft.distanceRGBA_frag},shadow:{uniforms:ei([Ie.lights,Ie.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};qi.physical={uniforms:ei([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var vu={r:0,b:0,g:0},ds=new xn,sx=new Ue;function ox(n,e,t,i,r,a,s){let o=new $e(0),c,l,h=a===!0?0:1,u=null,d=0,p=null;function m(f){let g=f.isScene===!0?f.background:null;return g&&g.isTexture&&(g=(f.backgroundBlurriness>0?t:e).get(g)),g}function v(f,g){f.getRGB(vu,Gp(n)),i.buffers.color.setClear(vu.r,vu.g,vu.b,g,s)}return{getClearColor:function(){return o},setClearColor:function(f,g=1){o.set(f),h=g,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(f){h=f,v(o,h)},render:function(f){let g=!1,y=m(f);y===null?v(o,h):y&&y.isColor&&(v(y,1),g=!0);let x=n.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,s):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(f,g){let y=m(g);y&&(y.isCubeTexture||y.mapping===Zl)?(l===void 0&&(l=new We(new ki(1,1,1),new zt({name:"BackgroundCubeMaterial",uniforms:us(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(x,b,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),ds.copy(g.backgroundRotation),ds.x*=-1,ds.y*=-1,ds.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),l.material.uniforms.envMap.value=y,l.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(sx.makeRotationFromEuler(ds)),l.material.toneMapped=Ct.getTransfer(y.colorSpace)!==kt,u===y&&d===y.version&&p===n.toneMapping||(l.material.needsUpdate=!0,u=y,d=y.version,p=n.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new We(new Nt(2,2),new zt({name:"BackgroundMaterial",uniforms:us(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:yo,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=Ct.getTransfer(y.colorSpace)!==kt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),u===y&&d===y.version&&p===n.toneMapping||(c.material.needsUpdate=!0,u=y,d=y.version,p=n.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}}}function lx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=l(null),a=r,s=!1;function o(g){return n.bindVertexArray(g)}function c(g){return n.deleteVertexArray(g)}function l(g){let y=[],x=[],b=[];for(let I=0;I<t;I++)y[I]=0,x[I]=0,b[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:x,attributeDivisors:b,object:g,attributes:{},index:null}}function h(){let g=a.newAttributes;for(let y=0,x=g.length;y<x;y++)g[y]=0}function u(g){d(g,0)}function d(g,y){let x=a.newAttributes,b=a.enabledAttributes,I=a.attributeDivisors;x[g]=1,b[g]===0&&(n.enableVertexAttribArray(g),b[g]=1),I[g]!==y&&(n.vertexAttribDivisor(g,y),I[g]=y)}function p(){let g=a.newAttributes,y=a.enabledAttributes;for(let x=0,b=y.length;x<b;x++)y[x]!==g[x]&&(n.disableVertexAttribArray(x),y[x]=0)}function m(g,y,x,b,I,E,V){V===!0?n.vertexAttribIPointer(g,y,x,I,E):n.vertexAttribPointer(g,y,x,b,I,E)}function v(){f(),s=!0,a!==r&&(a=r,o(a.object))}function f(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(g,y,x,b,I){let E=!1,V=(function(_,D,k){let R=k.wireframe===!0,H=i[_.id];H===void 0&&(H={},i[_.id]=H);let X=H[D.id];X===void 0&&(X={},H[D.id]=X);let Y=X[R];return Y===void 0&&(Y=l(n.createVertexArray()),X[R]=Y),Y})(b,x,y);a!==V&&(a=V,o(a.object)),E=(function(_,D,k,R){let H=a.attributes,X=D.attributes,Y=0,J=k.getAttributes();for(let te in J)if(J[te].location>=0){let ue=H[te],re=X[te];if(re===void 0&&(te==="instanceMatrix"&&_.instanceMatrix&&(re=_.instanceMatrix),te==="instanceColor"&&_.instanceColor&&(re=_.instanceColor)),ue===void 0||ue.attribute!==re||re&&ue.data!==re.data)return!0;Y++}return a.attributesNum!==Y||a.index!==R})(g,b,x,I),E&&(function(_,D,k,R){let H={},X=D.attributes,Y=0,J=k.getAttributes();for(let te in J)if(J[te].location>=0){let ue=X[te];ue===void 0&&(te==="instanceMatrix"&&_.instanceMatrix&&(ue=_.instanceMatrix),te==="instanceColor"&&_.instanceColor&&(ue=_.instanceColor));let re={};re.attribute=ue,ue&&ue.data&&(re.data=ue.data),H[te]=re,Y++}a.attributes=H,a.attributesNum=Y,a.index=R})(g,b,x,I),I!==null&&e.update(I,n.ELEMENT_ARRAY_BUFFER),(E||s)&&(s=!1,(function(_,D,k,R){h();let H=R.attributes,X=k.getAttributes(),Y=D.defaultAttributeValues;for(let J in X){let te=X[J];if(te.location>=0){let ue=H[J];if(ue===void 0&&(J==="instanceMatrix"&&_.instanceMatrix&&(ue=_.instanceMatrix),J==="instanceColor"&&_.instanceColor&&(ue=_.instanceColor)),ue!==void 0){let re=ue.normalized,de=ue.itemSize,ae=e.get(ue);if(ae===void 0)continue;let $=ae.buffer,ee=ae.type,pe=ae.bytesPerElement,ne=ee===n.INT||ee===n.UNSIGNED_INT||ue.gpuType===ou;if(ue.isInterleavedBufferAttribute){let me=ue.data,P=me.stride,A=ue.offset;if(me.isInstancedInterleavedBuffer){for(let F=0;F<te.locationSize;F++)d(te.location+F,me.meshPerAttribute);_.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let F=0;F<te.locationSize;F++)u(te.location+F);n.bindBuffer(n.ARRAY_BUFFER,$);for(let F=0;F<te.locationSize;F++)m(te.location+F,de/te.locationSize,ee,re,P*pe,(A+de/te.locationSize*F)*pe,ne)}else{if(ue.isInstancedBufferAttribute){for(let me=0;me<te.locationSize;me++)d(te.location+me,ue.meshPerAttribute);_.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let me=0;me<te.locationSize;me++)u(te.location+me);n.bindBuffer(n.ARRAY_BUFFER,$);for(let me=0;me<te.locationSize;me++)m(te.location+me,de/te.locationSize,ee,re,de*pe,de/te.locationSize*me*pe,ne)}}else if(Y!==void 0){let re=Y[J];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(te.location,re);break;case 3:n.vertexAttrib3fv(te.location,re);break;case 4:n.vertexAttrib4fv(te.location,re);break;default:n.vertexAttrib1fv(te.location,re)}}}}p()})(g,y,x,b),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))},reset:v,resetDefaultState:f,dispose:function(){v();for(let g in i){let y=i[g];for(let x in y){let b=y[x];for(let I in b)c(b[I].object),delete b[I];delete y[x]}delete i[g]}},releaseStatesOfGeometry:function(g){if(i[g.id]===void 0)return;let y=i[g.id];for(let x in y){let b=y[x];for(let I in b)c(b[I].object),delete b[I];delete y[x]}delete i[g.id]},releaseStatesOfProgram:function(g){for(let y in i){let x=i[y];if(x[g.id]===void 0)continue;let b=x[g.id];for(let I in b)c(b[I].object),delete b[I];delete x[g.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function cx(n,e,t){let i;function r(a,s,o){o!==0&&(n.drawArraysInstanced(i,a,s,o),t.update(s,i,o))}this.setMode=function(a){i=a},this.render=function(a,s){n.drawArrays(i,a,s),t.update(s,i,1)},this.renderInstances=r,this.renderMultiDraw=function(a,s,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,s,0,o);let c=0;for(let l=0;l<o;l++)c+=s[l];t.update(c,i,1)},this.renderMultiDrawInstances=function(a,s,o,c){if(o===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let h=0;h<a.length;h++)r(a[h],s[h],c[h]);else{l.multiDrawArraysInstancedWEBGL(i,a,0,s,0,c,0,o);let h=0;for(let u=0;u<o;u++)h+=s[u]*c[u];t.update(h,i,1)}}}function hx(n,e,t,i){let r;function a(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let c=t.logarithmicDepthBuffer===!0,l=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(d){return d===dn||i.convert(d)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==cr&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==Qn&&!p)},precision:s,logarithmicDepthBuffer:c,reverseDepthBuffer:l,maxTextures:h,maxVertexTextures:u,maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:n.getParameter(n.MAX_SAMPLES)}}function ux(n){let e=this,t=null,i=0,r=!1,a=!1,s=new Tr,o=new Je,c={value:null,needsUpdate:!1};function l(h,u,d,p){let m=h!==null?h.length:0,v=null;if(m!==0){if(v=c.value,p!==!0||v===null){let f=d+4*m,g=u.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<f)&&(v=new Float32Array(f));for(let y=0,x=d;y!==m;++y,x+=4)s.copy(h[y]).applyMatrix4(g,o),s.normal.toArray(v,x),v[x+3]=s.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,v}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||r;return r=u,i=h.length,d},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=l(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,m=h.clipIntersection,v=h.clipShadows,f=n.get(h);if(!r||p===null||p.length===0||a&&!v)a?l(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let g=a?0:i,y=4*g,x=f.clippingState||null;c.value=x,x=l(p,u,y,d);for(let b=0;b!==y;++b)x[b]=t[b];f.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=g}}}function dx(n){let e=new WeakMap;function t(r,a){return a===ru?r.mapping=ls:a===au&&(r.mapping=cs),r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping;if(a===ru||a===au){if(e.has(r))return t(e.get(r).texture,r.mapping);{let s=r.image;if(s&&s.height>0){let o=new ho(s.height);return o.fromEquirectangularTexture(n,r),e.set(r,o),r.addEventListener("dispose",i),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var wg=[.125,.215,.35,.446,.526,.582],Jl=20,jp=new jl,Sg=new $e,Xp=null,$p=0,Yp=0,Zp=!1,fs=(1+Math.sqrt(5))/2,wo=1/fs,Tg=[new z(-fs,wo,0),new z(fs,wo,0),new z(-wo,0,fs),new z(wo,0,fs),new z(0,fs,-wo),new z(0,fs,wo),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],ms=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Xp=this._renderer.getRenderTarget(),$p=this._renderer.getActiveCubeFace(),Yp=this._renderer.getActiveMipmapLevel(),Zp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xp,$p,Yp),this._renderer.xr.enabled=Zp,e.scissorTest=!1,yu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ls||e.mapping===cs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xp=this._renderer.getRenderTarget(),$p=this._renderer.getActiveCubeFace(),Yp=this._renderer.getActiveMipmapLevel(),Zp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:an,minFilter:an,generateMipmaps:!1,type:un,format:dn,colorSpace:Kr,depthBuffer:!1},r=Ag(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ag(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(s){let o=[],c=[],l=[],h=s,u=s-4+1+wg.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);c.push(p);let m=1/p;d>s-4?m=wg[d-s+4-1]:d===0&&(m=0),l.push(m);let v=1/(p-2),f=-v,g=1+v,y=[f,f,g,f,g,g,f,f,g,g,f,g],x=6,b=6,I=3,E=2,V=1,_=new Float32Array(I*b*x),D=new Float32Array(E*b*x),k=new Float32Array(V*b*x);for(let H=0;H<x;H++){let X=H%3*2/3-1,Y=H>2?0:-1,J=[X,Y,0,X+2/3,Y,0,X+2/3,Y+1,0,X,Y,0,X+2/3,Y+1,0,X,Y+1,0];_.set(J,I*b*H),D.set(y,E*b*H);let te=[H,H,H,H,H,H];k.set(te,V*b*H)}let R=new ht;R.setAttribute("position",new Ze(_,I)),R.setAttribute("uv",new Ze(D,E)),R.setAttribute("faceIndex",new Ze(k,V)),o.push(R),h>4&&h--}return{lodPlanes:o,sizeLods:c,sigmas:l}})(a)),this._blurMaterial=(function(s,o,c){let l=new Float32Array(Jl),h=new z(0,1,0);return new zt({name:"SphericalGaussianBlur",defines:{n:Jl,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:of(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ra,depthTest:!1,depthWrite:!1})})(a,e,t)}return r}_compileMaterial(e){let t=new We(this._lodPlanes[0],e);this._renderer.compile(t,jp)}_sceneToCubeUV(e,t,i,r){let a=new vn(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,h=c.toneMapping;c.getClearColor(Sg),c.toneMapping=na,c.autoClear=!1;let u=new ci({name:"PMREM.Background",side:hi,depthWrite:!1,depthTest:!1}),d=new We(new ki,u),p=!1,m=e.background;m?m.isColor&&(u.color.copy(m),e.background=null,p=!0):(u.color.copy(Sg),p=!0);for(let v=0;v<6;v++){let f=v%3;f===0?(a.up.set(0,s[v],0),a.lookAt(o[v],0,0)):f===1?(a.up.set(0,0,s[v]),a.lookAt(0,o[v],0)):(a.up.set(0,s[v],0),a.lookAt(0,0,o[v]));let g=this._cubeSize;yu(r,f*g,v>2?g:0,g,g),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}d.geometry.dispose(),d.material.dispose(),c.toneMapping=h,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===ls||e.mapping===cs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Eg());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new We(this._lodPlanes[0],a);a.uniforms.envMap.value=e;let o=this._cubeSize;yu(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(s,jp)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Tg[(r-a-1)%Tg.length];this._blur(e,a-1,a,s,o)}t.autoClear=i}_blur(e,t,i,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,o){let c=this._renderer,l=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new We(this._lodPlanes[r],l),u=l.uniforms,d=this._sizeLods[i]-1,p=isFinite(a)?Math.PI/(2*d):2*Math.PI/39,m=a/p,v=isFinite(a)?1+Math.floor(3*m):Jl;v>Jl&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let f=[],g=0;for(let b=0;b<Jl;++b){let I=b/m,E=Math.exp(-I*I/2);f.push(E),b===0?g+=E:b<v&&(g+=2*E)}for(let b=0;b<f.length;b++)f[b]=f[b]/g;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=f,u.latitudinal.value=s==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:y}=this;u.dTheta.value=p,u.mipInt.value=y-i;let x=this._sizeLods[r];yu(t,3*x*(r>y-4?r-y+4:0),4*(this._cubeSize-x),3*x,2*x),c.setRenderTarget(t),c.render(h,jp)}};function Ag(n,e,t){let i=new yn(n,e,t);return i.texture.mapping=Zl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function yu(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Eg(){return new zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:of(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ra,depthTest:!1,depthWrite:!1})}function Cg(){return new zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:of(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ra,depthTest:!1,depthWrite:!1})}function of(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function px(n){let e=new WeakMap,t=null;function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping,s=a===ru||a===au,o=a===ls||a===cs;if(s||o){let c=e.get(r),l=c!==void 0?c.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==l)return t===null&&(t=new ms(n)),c=s?t.fromEquirectangular(r,c):t.fromCubemap(r,c),c.texture.pmremVersion=r.pmremVersion,e.set(r,c),c.texture;if(c!==void 0)return c.texture;{let h=r.image;return s&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let m=0;m<p;m++)u[m]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new ms(n)),c=s?t.fromEquirectangular(r):t.fromCubemap(r),c.texture.pmremVersion=r.pmremVersion,e.set(r,c),r.addEventListener("dispose",i),c.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function fx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&hs("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function mx(n,e,t,i){let r={},a=new WeakMap;function s(c){let l=c.target;l.index!==null&&e.remove(l.index);for(let u in l.attributes)e.remove(l.attributes[u]);l.removeEventListener("dispose",s),delete r[l.id];let h=a.get(l);h&&(e.remove(h),a.delete(l)),i.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function o(c){let l=[],h=c.index,u=c.attributes.position,d=0;if(h!==null){let v=h.array;d=h.version;for(let f=0,g=v.length;f<g;f+=3){let y=v[f+0],x=v[f+1],b=v[f+2];l.push(y,x,x,b,b,y)}}else{if(u===void 0)return;{let v=u.array;d=u.version;for(let f=0,g=v.length/3-1;f<g;f+=3){let y=f+0,x=f+1,b=f+2;l.push(y,x,x,b,b,y)}}}let p=new(Vp(l)?Rl:Cl)(l,1);p.version=d;let m=a.get(c);m&&e.remove(m),a.set(c,p)}return{get:function(c,l){return r[l.id]===!0||(l.addEventListener("dispose",s),r[l.id]=!0,t.memory.geometries++),l},update:function(c){let l=c.attributes;for(let h in l)e.update(l[h],n.ARRAY_BUFFER)},getWireframeAttribute:function(c){let l=a.get(c);if(l){let h=c.index;h!==null&&l.version<h.version&&o(c)}else o(c);return a.get(c)}}}function gx(n,e,t){let i,r,a;function s(o,c,l){l!==0&&(n.drawElementsInstanced(i,c,r,o*a,l),t.update(c,i,l))}this.setMode=function(o){i=o},this.setIndex=function(o){r=o.type,a=o.bytesPerElement},this.render=function(o,c){n.drawElements(i,c,r,o*a),t.update(c,i,1)},this.renderInstances=s,this.renderMultiDraw=function(o,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,r,o,0,l);let h=0;for(let u=0;u<l;u++)h+=c[u];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,c,l,h){if(l===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)s(o[d]/a,c[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(i,c,0,r,o,0,h,0,l);let d=0;for(let p=0;p<l;p++)d+=c[p]*h[p];t.update(d,i,1)}}}function vx(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function yx(n,e,t){let i=new WeakMap,r=new je;return{update:function(a,s,o){let c=a.morphTargetInfluences,l=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=l!==void 0?l.length:0,u=i.get(s);if(u===void 0||u.count!==h){let _=function(){E.dispose(),i.delete(s),s.removeEventListener("dispose",_)};u!==void 0&&u.texture.dispose();let d=s.morphAttributes.position!==void 0,p=s.morphAttributes.normal!==void 0,m=s.morphAttributes.color!==void 0,v=s.morphAttributes.position||[],f=s.morphAttributes.normal||[],g=s.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),m===!0&&(y=3);let x=s.attributes.position.count*y,b=1;x>e.maxTextureSize&&(b=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let I=new Float32Array(x*b*4*h),E=new Ta(I,x,b,h);E.type=Qn,E.needsUpdate=!0;let V=4*y;for(let D=0;D<h;D++){let k=v[D],R=f[D],H=g[D],X=x*b*4*D;for(let Y=0;Y<k.count;Y++){let J=Y*V;d===!0&&(r.fromBufferAttribute(k,Y),I[X+J+0]=r.x,I[X+J+1]=r.y,I[X+J+2]=r.z,I[X+J+3]=0),p===!0&&(r.fromBufferAttribute(R,Y),I[X+J+4]=r.x,I[X+J+5]=r.y,I[X+J+6]=r.z,I[X+J+7]=0),m===!0&&(r.fromBufferAttribute(H,Y),I[X+J+8]=r.x,I[X+J+9]=r.y,I[X+J+10]=r.z,I[X+J+11]=H.itemSize===4?r.w:1)}}u={count:h,texture:E,size:new Se(x,b)},i.set(s,u),s.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let m=0;m<c.length;m++)d+=c[m];let p=s.morphTargetsRelative?1:1-d;o.getUniforms().setValue(n,"morphTargetBaseInfluence",p),o.getUniforms().setValue(n,"morphTargetInfluences",c)}o.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}}}function xx(n,e,t,i){let r=new WeakMap;function a(s){let o=s.target;o.removeEventListener("dispose",a),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=i.render.frame,c=s.geometry,l=e.get(s,c);if(r.get(l)!==o&&(e.update(l),r.set(l,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),r.get(s)!==o&&(t.update(s.instanceMatrix,n.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,n.ARRAY_BUFFER),r.set(s,o))),s.isSkinnedMesh){let h=s.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return l},dispose:function(){r=new WeakMap}}}var Xg=new Ht,Rg=new Dl(1,1),$g=new Ta,Yg=new lo,Zg=new Ll,Lg=[],Pg=[],Ig=new Float32Array(16),Dg=new Float32Array(9),Ug=new Float32Array(4);function To(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=Lg[r];if(a===void 0&&(a=new Float32Array(r),Lg[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function Dn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Un(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Mu(n,e){let t=Pg[e];t===void 0&&(t=new Int32Array(e),Pg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function _x(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Mx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dn(t,e))return;n.uniform2fv(this.addr,e),Un(t,e)}}function bx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dn(t,e))return;n.uniform3fv(this.addr,e),Un(t,e)}}function wx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dn(t,e))return;n.uniform4fv(this.addr,e),Un(t,e)}}function Sx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Un(t,e)}else{if(Dn(t,i))return;Ug.set(i),n.uniformMatrix2fv(this.addr,!1,Ug),Un(t,i)}}function Tx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Un(t,e)}else{if(Dn(t,i))return;Dg.set(i),n.uniformMatrix3fv(this.addr,!1,Dg),Un(t,i)}}function Ax(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Un(t,e)}else{if(Dn(t,i))return;Ig.set(i),n.uniformMatrix4fv(this.addr,!1,Ig),Un(t,i)}}function Ex(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Cx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dn(t,e))return;n.uniform2iv(this.addr,e),Un(t,e)}}function Rx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dn(t,e))return;n.uniform3iv(this.addr,e),Un(t,e)}}function Lx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dn(t,e))return;n.uniform4iv(this.addr,e),Un(t,e)}}function Px(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ix(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dn(t,e))return;n.uniform2uiv(this.addr,e),Un(t,e)}}function Dx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dn(t,e))return;n.uniform3uiv(this.addr,e),Un(t,e)}}function Ux(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dn(t,e))return;n.uniform4uiv(this.addr,e),Un(t,e)}}function zx(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),a;i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),this.type===n.SAMPLER_2D_SHADOW?(Rg.compareFunction=Bp,a=Rg):a=Xg,t.setTexture2D(e||a,r)}function Fx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Yg,r)}function Nx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Zg,r)}function Bx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||$g,r)}function Ox(n,e){n.uniform1fv(this.addr,e)}function kx(n,e){let t=To(e,this.size,2);n.uniform2fv(this.addr,t)}function Vx(n,e){let t=To(e,this.size,3);n.uniform3fv(this.addr,t)}function Gx(n,e){let t=To(e,this.size,4);n.uniform4fv(this.addr,t)}function Hx(n,e){let t=To(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Wx(n,e){let t=To(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function qx(n,e){let t=To(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function jx(n,e){n.uniform1iv(this.addr,e)}function Xx(n,e){n.uniform2iv(this.addr,e)}function $x(n,e){n.uniform3iv(this.addr,e)}function Yx(n,e){n.uniform4iv(this.addr,e)}function Zx(n,e){n.uniform1uiv(this.addr,e)}function Kx(n,e){n.uniform2uiv(this.addr,e)}function Jx(n,e){n.uniform3uiv(this.addr,e)}function Qx(n,e){n.uniform4uiv(this.addr,e)}function e_(n,e,t){let i=this.cache,r=e.length,a=Mu(t,r);Dn(i,a)||(n.uniform1iv(this.addr,a),Un(i,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||Xg,a[s])}function t_(n,e,t){let i=this.cache,r=e.length,a=Mu(t,r);Dn(i,a)||(n.uniform1iv(this.addr,a),Un(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Yg,a[s])}function n_(n,e,t){let i=this.cache,r=e.length,a=Mu(t,r);Dn(i,a)||(n.uniform1iv(this.addr,a),Un(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||Zg,a[s])}function i_(n,e,t){let i=this.cache,r=e.length,a=Mu(t,r);Dn(i,a)||(n.uniform1iv(this.addr,a),Un(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||$g,a[s])}var Jp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return _x;case 35664:return Mx;case 35665:return bx;case 35666:return wx;case 35674:return Sx;case 35675:return Tx;case 35676:return Ax;case 5124:case 35670:return Ex;case 35667:case 35671:return Cx;case 35668:case 35672:return Rx;case 35669:case 35673:return Lx;case 5125:return Px;case 36294:return Ix;case 36295:return Dx;case 36296:return Ux;case 35678:case 36198:case 36298:case 36306:case 35682:return zx;case 35679:case 36299:case 36307:return Fx;case 35680:case 36300:case 36308:case 36293:return Nx;case 36289:case 36303:case 36311:case 36292:return Bx}})(t.type)}},Qp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return Ox;case 35664:return kx;case 35665:return Vx;case 35666:return Gx;case 35674:return Hx;case 35675:return Wx;case 35676:return qx;case 5124:case 35670:return jx;case 35667:case 35671:return Xx;case 35668:case 35672:return $x;case 35669:case 35673:return Yx;case 5125:return Zx;case 36294:return Kx;case 36295:return Jx;case 36296:return Qx;case 35678:case 36198:case 36298:case 36306:case 35682:return e_;case 35679:case 36299:case 36307:return t_;case 35680:case 36300:case 36308:case 36293:return n_;case 36289:case 36303:case 36311:case 36292:return i_}})(t.type)}},ef=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},Kp=/(\w+)(\])?(\[|\.)?/g;function zg(n,e){n.seq.push(e),n.map[e.id]=e}function r_(n,e,t){let i=n.name,r=i.length;for(Kp.lastIndex=0;;){let a=Kp.exec(i),s=Kp.lastIndex,o=a[1],c=a[2]==="]",l=a[3];if(c&&(o|=0),l===void 0||l==="["&&s+2===r){zg(t,l===void 0?new Jp(o,n,e):new Qp(o,n,e));break}{let h=t.map[o];h===void 0&&(h=new ef(o),zg(t,h)),t=h}}}var So=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r);r_(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function Fg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var a_=0,Ng=new Je;function Bg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,c){let l=o.split(`
`),h=[],u=Math.max(c-6,0),d=Math.min(c+6,l.length);for(let p=u;p<d;p++){let m=p+1;h.push(`${m===c?">":" "} ${m}: ${l[p]}`)}return h.join(`
`)})(n.getShaderSource(e),s)}return r}function s_(n,e){let t=(function(i){Ct._getMatrix(Ng,Ct.workingColorSpace,i);let r=`mat3( ${Ng.elements.map((a=>a.toFixed(4)))} )`;switch(Ct.getTransfer(i)){case Sl:return[r,"LinearTransferOETF"];case kt:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function o_(n,e){let t;switch(e){case W0:t="Linear";break;case q0:t="Reinhard";break;case j0:t="Cineon";break;case iu:t="ACESFilmic";break;case $0:t="AgX";break;case Y0:t="Neutral";break;case X0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var xu=new z;function l_(){return Ct.getLuminanceCoefficients(xu),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${xu.x.toFixed(4)}, ${xu.y.toFixed(4)}, ${xu.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ql(n){return n!==""}function Og(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function kg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var c_=/^[ \t]*#include +<([\w\d./]+)>/gm;function tf(n){return n.replace(c_,u_)}var h_=new Map;function u_(n,e){let t=ft[e];if(t===void 0){let i=h_.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=ft[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return tf(t)}var d_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vg(n){return n.replace(d_,p_)}function p_(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Gg(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function f_(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,c=(function(R){let H="SHADOWMAP_TYPE_BASIC";return R.shadowMapType===np?H="SHADOWMAP_TYPE_PCF":R.shadowMapType===Xh?H="SHADOWMAP_TYPE_PCF_SOFT":R.shadowMapType===Cr&&(H="SHADOWMAP_TYPE_VSM"),H})(t),l=(function(R){let H="ENVMAP_TYPE_CUBE";if(R.envMap)switch(R.envMapMode){case ls:case cs:H="ENVMAP_TYPE_CUBE";break;case Zl:H="ENVMAP_TYPE_CUBE_UV"}return H})(t),h=(function(R){let H="ENVMAP_MODE_REFLECTION";return R.envMap&&R.envMapMode===cs&&(H="ENVMAP_MODE_REFRACTION"),H})(t),u=(function(R){let H="ENVMAP_BLENDING_NONE";if(R.envMap)switch(R.combine){case V0:H="ENVMAP_BLENDING_MULTIPLY";break;case G0:H="ENVMAP_BLENDING_MIX";break;case H0:H="ENVMAP_BLENDING_ADD"}return H})(t),d=(function(R){let H=R.envMapCubeUVHeight;if(H===null)return null;let X=Math.log2(H)-2,Y=1/H;return{texelWidth:1/(3*Math.max(Math.pow(2,X),112)),texelHeight:Y,maxMip:X}})(t),p=(function(R){return[R.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",R.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ql).join(`
`)})(t),m=(function(R){let H=[];for(let X in R){let Y=R[X];Y!==!1&&H.push("#define "+X+" "+Y)}return H.join(`
`)})(a),v=r.createProgram(),f,g,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ql).join(`
`),f.length>0&&(f+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ql).join(`
`),g.length>0&&(g+=`
`)):(f=[Gg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ql).join(`
`),g=[Gg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==na?"#define TONE_MAPPING":"",t.toneMapping!==na?ft.tonemapping_pars_fragment:"",t.toneMapping!==na?o_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,s_("linearToOutputTexel",t.outputColorSpace),l_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ql).join(`
`)),s=tf(s),s=Og(s,t),s=kg(s,t),o=tf(o),o=Og(o,t),o=kg(o,t),s=Vg(s),o=Vg(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,g=["#define varying in",t.glslVersion===kp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=y+f+s,b=y+g+o,I=Fg(r,r.VERTEX_SHADER,x),E=Fg(r,r.FRAGMENT_SHADER,b);function V(R){if(n.debug.checkShaderErrors){let H=r.getProgramInfoLog(v).trim(),X=r.getShaderInfoLog(I).trim(),Y=r.getShaderInfoLog(E).trim(),J=!0,te=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(J=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,I,E);else{let ue=Bg(r,I,"vertex"),re=Bg(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+ue+`
`+re)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):X!==""&&Y!==""||(te=!1);te&&(R.diagnostics={runnable:J,programLog:H,vertexShader:{log:X,prefix:f},fragmentShader:{log:Y,prefix:g}})}r.deleteShader(I),r.deleteShader(E),_=new So(r,v),D=(function(H,X){let Y={},J=H.getProgramParameter(X,H.ACTIVE_ATTRIBUTES);for(let te=0;te<J;te++){let ue=H.getActiveAttrib(X,te),re=ue.name,de=1;ue.type===H.FLOAT_MAT2&&(de=2),ue.type===H.FLOAT_MAT3&&(de=3),ue.type===H.FLOAT_MAT4&&(de=4),Y[re]={type:ue.type,location:H.getAttribLocation(X,re),locationSize:de}}return Y})(r,v)}let _,D;r.attachShader(v,I),r.attachShader(v,E),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v),this.getUniforms=function(){return _===void 0&&V(this),_},this.getAttributes=function(){return D===void 0&&V(this),D};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=r.getProgramParameter(v,37297)),k},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=a_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=E,this}var m_=0,nf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new rf(e),t.set(e,i)),i}},rf=class{constructor(e){this.id=m_++,this.code=e,this.usedTimes=0}};function g_(n,e,t,i,r,a,s){let o=new El,c=new nf,l=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(f){return l.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,g,y,x,b){let I=x.fog,E=b.geometry,V=f.isMeshStandardMaterial?x.environment:null,_=(f.isMeshStandardMaterial?t:e).get(f.envMap||V),D=_&&_.mapping===Zl?_.image.height:null,k=m[f.type];f.precision!==null&&(p=r.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let R=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,H=R!==void 0?R.length:0,X,Y,J,te,ue=0;if(E.morphAttributes.position!==void 0&&(ue=1),E.morphAttributes.normal!==void 0&&(ue=2),E.morphAttributes.color!==void 0&&(ue=3),k){let It=qi[k];X=It.vertexShader,Y=It.fragmentShader}else X=f.vertexShader,Y=f.fragmentShader,c.update(f),J=c.getVertexShaderID(f),te=c.getFragmentShaderID(f);let re=n.getRenderTarget(),de=n.state.buffers.depth.getReversed(),ae=b.isInstancedMesh===!0,$=b.isBatchedMesh===!0,ee=!!f.map,pe=!!f.matcap,ne=!!_,me=!!f.aoMap,P=!!f.lightMap,A=!!f.bumpMap,F=!!f.normalMap,W=!!f.displacementMap,U=!!f.emissiveMap,C=!!f.metalnessMap,w=!!f.roughnessMap,T=f.anisotropy>0,G=f.clearcoat>0,se=f.dispersion>0,q=f.iridescence>0,S=f.sheen>0,L=f.transmission>0,Z=T&&!!f.anisotropyMap,oe=G&&!!f.clearcoatMap,Q=G&&!!f.clearcoatNormalMap,le=G&&!!f.clearcoatRoughnessMap,ge=q&&!!f.iridescenceMap,xe=q&&!!f.iridescenceThicknessMap,be=S&&!!f.sheenColorMap,he=S&&!!f.sheenRoughnessMap,Te=!!f.specularMap,Re=!!f.specularColorMap,_e=!!f.specularIntensityMap,Me=L&&!!f.transmissionMap,Ae=L&&!!f.thicknessMap,Le=!!f.gradientMap,qe=!!f.alphaMap,nt=f.alphaTest>0,He=!!f.alphaHash,it=!!f.extensions,lt=na;f.toneMapped&&(re!==null&&re.isXRRenderTarget!==!0||(lt=n.toneMapping));let K={shaderID:k,shaderType:f.type,shaderName:f.name,vertexShader:X,fragmentShader:Y,defines:f.defines,customVertexShaderID:J,customFragmentShaderID:te,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:$,batchingColor:$&&b._colorsTexture!==null,instancing:ae,instancingColor:ae&&b.instanceColor!==null,instancingMorph:ae&&b.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:re===null?n.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Kr,alphaToCoverage:!!f.alphaToCoverage,map:ee,matcap:pe,envMap:ne,envMapMode:ne&&_.mapping,envMapCubeUVHeight:D,aoMap:me,lightMap:P,bumpMap:A,normalMap:F,displacementMap:d&&W,emissiveMap:U,normalMapObjectSpace:F&&f.normalMapType===sg,normalMapTangentSpace:F&&f.normalMapType===ag,metalnessMap:C,roughnessMap:w,anisotropy:T,anisotropyMap:Z,clearcoat:G,clearcoatMap:oe,clearcoatNormalMap:Q,clearcoatRoughnessMap:le,dispersion:se,iridescence:q,iridescenceMap:ge,iridescenceThicknessMap:xe,sheen:S,sheenColorMap:be,sheenRoughnessMap:he,specularMap:Te,specularColorMap:Re,specularIntensityMap:_e,transmission:L,transmissionMap:Me,thicknessMap:Ae,gradientMap:Le,opaque:f.transparent===!1&&f.blending===Xl&&f.alphaToCoverage===!1,alphaMap:qe,alphaTest:nt,alphaHash:He,combine:f.combine,mapUv:ee&&v(f.map.channel),aoMapUv:me&&v(f.aoMap.channel),lightMapUv:P&&v(f.lightMap.channel),bumpMapUv:A&&v(f.bumpMap.channel),normalMapUv:F&&v(f.normalMap.channel),displacementMapUv:W&&v(f.displacementMap.channel),emissiveMapUv:U&&v(f.emissiveMap.channel),metalnessMapUv:C&&v(f.metalnessMap.channel),roughnessMapUv:w&&v(f.roughnessMap.channel),anisotropyMapUv:Z&&v(f.anisotropyMap.channel),clearcoatMapUv:oe&&v(f.clearcoatMap.channel),clearcoatNormalMapUv:Q&&v(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&v(f.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&v(f.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&v(f.iridescenceThicknessMap.channel),sheenColorMapUv:be&&v(f.sheenColorMap.channel),sheenRoughnessMapUv:he&&v(f.sheenRoughnessMap.channel),specularMapUv:Te&&v(f.specularMap.channel),specularColorMapUv:Re&&v(f.specularColorMap.channel),specularIntensityMapUv:_e&&v(f.specularIntensityMap.channel),transmissionMapUv:Me&&v(f.transmissionMap.channel),thicknessMapUv:Ae&&v(f.thicknessMap.channel),alphaMapUv:qe&&v(f.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(F||T),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!E.attributes.uv&&(ee||qe),fog:!!I,useFog:f.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:f.flatShading===!0,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:de,skinning:b.isSkinnedMesh===!0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:ue,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.enabled&&y.length>0,shadowMapType:n.shadowMap.type,toneMapping:lt,decodeVideoTexture:ee&&f.map.isVideoTexture===!0&&Ct.getTransfer(f.map.colorSpace)===kt,decodeVideoTextureEmissive:U&&f.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(f.emissiveMap.colorSpace)===kt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Bt,flipSided:f.side===hi,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:it&&f.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&f.extensions.multiDraw===!0||$)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return K.vertexUv1s=l.has(1),K.vertexUv2s=l.has(2),K.vertexUv3s=l.has(3),l.clear(),K},getProgramCacheKey:function(f){let g=[];if(f.shaderID?g.push(f.shaderID):(g.push(f.customVertexShaderID),g.push(f.customFragmentShaderID)),f.defines!==void 0)for(let y in f.defines)g.push(y),g.push(f.defines[y]);return f.isRawShaderMaterial===!1&&((function(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)})(g,f),(function(y,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),y.push(o.mask)})(g,f),g.push(n.outputColorSpace)),g.push(f.customProgramCacheKey),g.join()},getUniforms:function(f){let g=m[f.type],y;if(g){let x=qi[g];y=xg.clone(x.uniforms)}else y=f.uniforms;return y},acquireProgram:function(f,g){let y;for(let x=0,b=h.length;x<b;x++){let I=h[x];if(I.cacheKey===g){y=I,++y.usedTimes;break}}return y===void 0&&(y=new f_(n,g,f,a),h.push(y)),y},releaseProgram:function(f){if(--f.usedTimes==0){let g=h.indexOf(f);h[g]=h[h.length-1],h.pop(),f.destroy()}},releaseShaderCache:function(f){c.remove(f)},programs:h,dispose:function(){c.dispose()}}}function v_(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function y_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Hg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Wg(){let n=[],e=0,t=[],i=[],r=[];function a(s,o,c,l,h,u){let d=n[e];return d===void 0?(d={id:s.id,object:s,geometry:o,material:c,groupOrder:l,renderOrder:s.renderOrder,z:h,group:u},n[e]=d):(d.id=s.id,d.object=s,d.geometry=o,d.material=c,d.groupOrder=l,d.renderOrder=s.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(s,o,c,l,h,u){let d=a(s,o,c,l,h,u);c.transmission>0?i.push(d):c.transparent===!0?r.push(d):t.push(d)},unshift:function(s,o,c,l,h,u){let d=a(s,o,c,l,h,u);c.transmission>0?i.unshift(d):c.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let s=e,o=n.length;s<o;s++){let c=n[s];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(s,o){t.length>1&&t.sort(s||y_),i.length>1&&i.sort(o||Hg),r.length>1&&r.sort(o||Hg)}}}function x_(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new Wg,n.set(e,[r])):t>=i.length?(r=new Wg,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function __(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new $e};break;case"SpotLight":t={position:new z,direction:new z,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new z,halfWidth:new z,halfHeight:new z}}return n[e.id]=t,t}}}var M_=0;function b_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function w_(n){let e=new __,t=(function(){let o={};return{get:function(c){if(o[c.id]!==void 0)return o[c.id];let l;switch(c.type){case"DirectionalLight":case"SpotLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3}}return o[c.id]=l,l}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new z);let r=new z,a=new Ue,s=new Ue;return{setup:function(o){let c=0,l=0,h=0;for(let V=0;V<9;V++)i.probe[V].set(0,0,0);let u=0,d=0,p=0,m=0,v=0,f=0,g=0,y=0,x=0,b=0,I=0;o.sort(b_);for(let V=0,_=o.length;V<_;V++){let D=o[V],k=D.color,R=D.intensity,H=D.distance,X=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)c+=k.r*R,l+=k.g*R,h+=k.b*R;else if(D.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(D.sh.coefficients[Y],R);I++}else if(D.isDirectionalLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let J=D.shadow,te=t.get(D);te.shadowIntensity=J.intensity,te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize=J.mapSize,i.directionalShadow[u]=te,i.directionalShadowMap[u]=X,i.directionalShadowMatrix[u]=D.shadow.matrix,f++}i.directional[u]=Y,u++}else if(D.isSpotLight){let Y=e.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(k).multiplyScalar(R),Y.distance=H,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,i.spot[p]=Y;let J=D.shadow;if(D.map&&(i.spotLightMap[x]=D.map,x++,J.updateMatrices(D),D.castShadow&&b++),i.spotLightMatrix[p]=J.matrix,D.castShadow){let te=t.get(D);te.shadowIntensity=J.intensity,te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize=J.mapSize,i.spotShadow[p]=te,i.spotShadowMap[p]=X,y++}p++}else if(D.isRectAreaLight){let Y=e.get(D);Y.color.copy(k).multiplyScalar(R),Y.halfWidth.set(.5*D.width,0,0),Y.halfHeight.set(0,.5*D.height,0),i.rectArea[m]=Y,m++}else if(D.isPointLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){let J=D.shadow,te=t.get(D);te.shadowIntensity=J.intensity,te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize=J.mapSize,te.shadowCameraNear=J.camera.near,te.shadowCameraFar=J.camera.far,i.pointShadow[d]=te,i.pointShadowMap[d]=X,i.pointShadowMatrix[d]=D.shadow.matrix,g++}i.point[d]=Y,d++}else if(D.isHemisphereLight){let Y=e.get(D);Y.skyColor.copy(D.color).multiplyScalar(R),Y.groundColor.copy(D.groundColor).multiplyScalar(R),i.hemi[v]=Y,v++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ie.LTC_FLOAT_1,i.rectAreaLTC2=Ie.LTC_FLOAT_2):(i.rectAreaLTC1=Ie.LTC_HALF_1,i.rectAreaLTC2=Ie.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=l,i.ambient[2]=h;let E=i.hash;E.directionalLength===u&&E.pointLength===d&&E.spotLength===p&&E.rectAreaLength===m&&E.hemiLength===v&&E.numDirectionalShadows===f&&E.numPointShadows===g&&E.numSpotShadows===y&&E.numSpotMaps===x&&E.numLightProbes===I||(i.directional.length=u,i.spot.length=p,i.rectArea.length=m,i.point.length=d,i.hemi.length=v,i.directionalShadow.length=f,i.directionalShadowMap.length=f,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=f,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=y+x-b,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=I,E.directionalLength=u,E.pointLength=d,E.spotLength=p,E.rectAreaLength=m,E.hemiLength=v,E.numDirectionalShadows=f,E.numPointShadows=g,E.numSpotShadows=y,E.numSpotMaps=x,E.numLightProbes=I,i.version=M_++)},setupView:function(o,c){let l=0,h=0,u=0,d=0,p=0,m=c.matrixWorldInverse;for(let v=0,f=o.length;v<f;v++){let g=o[v];if(g.isDirectionalLight){let y=i.directional[l];y.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),l++}else if(g.isSpotLight){let y=i.spot[u];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),u++}else if(g.isRectAreaLight){let y=i.rectArea[d];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),s.identity(),a.copy(g.matrixWorld),a.premultiply(m),s.extractRotation(a),y.halfWidth.set(.5*g.width,0,0),y.halfHeight.set(0,.5*g.height,0),y.halfWidth.applyMatrix4(s),y.halfHeight.applyMatrix4(s),d++}else if(g.isPointLight){let y=i.point[h];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),h++}else if(g.isHemisphereLight){let y=i.hemi[p];y.direction.setFromMatrixPosition(g.matrixWorld),y.direction.transformDirection(m),p++}}},state:i}}function qg(n){let e=new w_(n),t=[],i=[],r={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(a){r.camera=a,t.length=0,i.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(a){e.setupView(t,a)},pushLight:function(a){t.push(a)},pushShadow:function(a){i.push(a)}}}function S_(n){let e=new WeakMap;return{get:function(t,i=0){let r=e.get(t),a;return r===void 0?(a=new qg(n),e.set(t,[a])):i>=r.length?(a=new qg(n),r.push(a)):a=r[i],a},dispose:function(){e=new WeakMap}}}function T_(n,e,t){let i=new ea,r=new Se,a=new Se,s=new je,o=new zh({depthPacking:rg}),c=new Fh,l={},h=t.maxTextureSize,u={[yo]:hi,[hi]:yo,[Bt]:Bt},d=new zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new ht;m.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new We(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=np;let g=this.type;function y(E,V){let _=e.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new yn(r.x,r.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(V,null,_,d,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(V,null,_,p,v,null)}function x(E,V,_,D){let k=null,R=_.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)k=R;else if(k=_.isPointLight===!0?c:o,n.localClippingEnabled&&V.clipShadows===!0&&Array.isArray(V.clippingPlanes)&&V.clippingPlanes.length!==0||V.displacementMap&&V.displacementScale!==0||V.alphaMap&&V.alphaTest>0||V.map&&V.alphaTest>0){let H=k.uuid,X=V.uuid,Y=l[H];Y===void 0&&(Y={},l[H]=Y);let J=Y[X];J===void 0&&(J=k.clone(),Y[X]=J,V.addEventListener("dispose",I)),k=J}return k.visible=V.visible,k.wireframe=V.wireframe,k.side=D===Cr?V.shadowSide!==null?V.shadowSide:V.side:V.shadowSide!==null?V.shadowSide:u[V.side],k.alphaMap=V.alphaMap,k.alphaTest=V.alphaTest,k.map=V.map,k.clipShadows=V.clipShadows,k.clippingPlanes=V.clippingPlanes,k.clipIntersection=V.clipIntersection,k.displacementMap=V.displacementMap,k.displacementScale=V.displacementScale,k.displacementBias=V.displacementBias,k.wireframeLinewidth=V.wireframeLinewidth,k.linewidth=V.linewidth,_.isPointLight===!0&&k.isMeshDistanceMaterial===!0&&(n.properties.get(k).light=_),k}function b(E,V,_,D,k){if(E.visible===!1)return;if(E.layers.test(V.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&k===Cr)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,E.matrixWorld);let H=e.update(E),X=E.material;if(Array.isArray(X)){let Y=H.groups;for(let J=0,te=Y.length;J<te;J++){let ue=Y[J],re=X[ue.materialIndex];if(re&&re.visible){let de=x(E,re,D,k);E.onBeforeShadow(n,E,V,_,H,de,ue),n.renderBufferDirect(_,null,H,de,E,ue),E.onAfterShadow(n,E,V,_,H,de,ue)}}}else if(X.visible){let Y=x(E,X,D,k);E.onBeforeShadow(n,E,V,_,H,Y,null),n.renderBufferDirect(_,null,H,Y,E,null),E.onAfterShadow(n,E,V,_,H,Y,null)}}let R=E.children;for(let H=0,X=R.length;H<X;H++)b(R[H],V,_,D,k)}function I(E){E.target.removeEventListener("dispose",I);for(let V in l){let _=l[V],D=E.target.uuid;D in _&&(_[D].dispose(),delete _[D])}}this.render=function(E,V,_){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||E.length===0)return;let D=n.getRenderTarget(),k=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Ra),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let X=g!==Cr&&this.type===Cr,Y=g===Cr&&this.type!==Cr;for(let J=0,te=E.length;J<te;J++){let ue=E[J],re=ue.shadow;if(re===void 0){console.warn("THREE.WebGLShadowMap:",ue,"has no shadow.");continue}if(re.autoUpdate===!1&&re.needsUpdate===!1)continue;r.copy(re.mapSize);let de=re.getFrameExtents();if(r.multiply(de),a.copy(re.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/de.x),r.x=a.x*de.x,re.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/de.y),r.y=a.y*de.y,re.mapSize.y=a.y)),re.map===null||X===!0||Y===!0){let $=this.type!==Cr?{minFilter:Oi,magFilter:Oi}:{};re.map!==null&&re.map.dispose(),re.map=new yn(r.x,r.y,$),re.map.texture.name=ue.name+".shadowMap",re.camera.updateProjectionMatrix()}n.setRenderTarget(re.map),n.clear();let ae=re.getViewportCount();for(let $=0;$<ae;$++){let ee=re.getViewport($);s.set(a.x*ee.x,a.y*ee.y,a.x*ee.z,a.y*ee.w),H.viewport(s),re.updateMatrices(ue,$),i=re.getFrustum(),b(V,_,re.camera,ue,this.type)}re.isPointLightShadow!==!0&&this.type===Cr&&y(re,_),re.needsUpdate=!1}g=this.type,f.needsUpdate=!1,n.setRenderTarget(D,k,R)}}var A_={[Zh]:Kh,[Jh]:tu,[Qh]:nu,[Yl]:eu,[Kh]:Zh,[tu]:Jh,[nu]:Qh,[eu]:Yl};function E_(n,e){let t=new function(){let w=!1,T=new je,G=null,se=new je(0,0,0,0);return{setMask:function(q){G===q||w||(n.colorMask(q,q,q,q),G=q)},setLocked:function(q){w=q},setClear:function(q,S,L,Z,oe){oe===!0&&(q*=Z,S*=Z,L*=Z),T.set(q,S,L,Z),se.equals(T)===!1&&(n.clearColor(q,S,L,Z),se.copy(T))},reset:function(){w=!1,G=null,se.set(-1,0,0,0)}}},i=new function(){let w=!1,T=!1,G=null,se=null,q=null;return{setReversed:function(S){if(T!==S){let L=e.get("EXT_clip_control");T?L.clipControlEXT(L.LOWER_LEFT_EXT,L.ZERO_TO_ONE_EXT):L.clipControlEXT(L.LOWER_LEFT_EXT,L.NEGATIVE_ONE_TO_ONE_EXT);let Z=q;q=null,this.setClear(Z)}T=S},getReversed:function(){return T},setTest:function(S){S?ne(n.DEPTH_TEST):me(n.DEPTH_TEST)},setMask:function(S){G===S||w||(n.depthMask(S),G=S)},setFunc:function(S){if(T&&(S=A_[S]),se!==S){switch(S){case Zh:n.depthFunc(n.NEVER);break;case Kh:n.depthFunc(n.ALWAYS);break;case Jh:n.depthFunc(n.LESS);break;case Yl:n.depthFunc(n.LEQUAL);break;case Qh:n.depthFunc(n.EQUAL);break;case eu:n.depthFunc(n.GEQUAL);break;case tu:n.depthFunc(n.GREATER);break;case nu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}se=S}},setLocked:function(S){w=S},setClear:function(S){q!==S&&(T&&(S=1-S),n.clearDepth(S),q=S)},reset:function(){w=!1,G=null,se=null,q=null,T=!1}}},r=new function(){let w=!1,T=null,G=null,se=null,q=null,S=null,L=null,Z=null,oe=null;return{setTest:function(Q){w||(Q?ne(n.STENCIL_TEST):me(n.STENCIL_TEST))},setMask:function(Q){T===Q||w||(n.stencilMask(Q),T=Q)},setFunc:function(Q,le,ge){G===Q&&se===le&&q===ge||(n.stencilFunc(Q,le,ge),G=Q,se=le,q=ge)},setOp:function(Q,le,ge){S===Q&&L===le&&Z===ge||(n.stencilOp(Q,le,ge),S=Q,L=le,Z=ge)},setLocked:function(Q){w=Q},setClear:function(Q){oe!==Q&&(n.clearStencil(Q),oe=Q)},reset:function(){w=!1,T=null,G=null,se=null,q=null,S=null,L=null,Z=null,oe=null}}},a=new WeakMap,s=new WeakMap,o={},c={},l=new WeakMap,h=[],u=null,d=!1,p=null,m=null,v=null,f=null,g=null,y=null,x=null,b=new $e(0,0,0),I=0,E=!1,V=null,_=null,D=null,k=null,R=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,Y=0,J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(J)[1]),X=Y>=1):J.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),X=Y>=2);let te=null,ue={},re=n.getParameter(n.SCISSOR_BOX),de=n.getParameter(n.VIEWPORT),ae=new je().fromArray(re),$=new je().fromArray(de);function ee(w,T,G,se){let q=new Uint8Array(4),S=n.createTexture();n.bindTexture(w,S),n.texParameteri(w,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(w,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let L=0;L<G;L++)w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY?n.texImage3D(T,0,n.RGBA,1,1,se,0,n.RGBA,n.UNSIGNED_BYTE,q):n.texImage2D(T+L,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,q);return S}let pe={};function ne(w){o[w]!==!0&&(n.enable(w),o[w]=!0)}function me(w){o[w]!==!1&&(n.disable(w),o[w]=!1)}pe[n.TEXTURE_2D]=ee(n.TEXTURE_2D,n.TEXTURE_2D,1),pe[n.TEXTURE_CUBE_MAP]=ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[n.TEXTURE_2D_ARRAY]=ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),pe[n.TEXTURE_3D]=ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),r.setClear(0),ne(n.DEPTH_TEST),i.setFunc(Yl),W(!1),U(tp),ne(n.CULL_FACE),F(Ra);let P={[xo]:n.FUNC_ADD,[E0]:n.FUNC_SUBTRACT,[C0]:n.FUNC_REVERSE_SUBTRACT};P[R0]=n.MIN,P[L0]=n.MAX;let A={[ta]:n.ZERO,[Pa]:n.ONE,[$h]:n.SRC_COLOR,[Yh]:n.SRC_ALPHA,[F0]:n.SRC_ALPHA_SATURATE,[U0]:n.DST_COLOR,[I0]:n.DST_ALPHA,[P0]:n.ONE_MINUS_SRC_COLOR,[$l]:n.ONE_MINUS_SRC_ALPHA,[z0]:n.ONE_MINUS_DST_COLOR,[D0]:n.ONE_MINUS_DST_ALPHA,[N0]:n.CONSTANT_COLOR,[B0]:n.ONE_MINUS_CONSTANT_COLOR,[O0]:n.CONSTANT_ALPHA,[k0]:n.ONE_MINUS_CONSTANT_ALPHA};function F(w,T,G,se,q,S,L,Z,oe,Q){if(w!==Ra){if(d===!1&&(ne(n.BLEND),d=!0),w===La)q=q||T,S=S||G,L=L||se,T===m&&q===g||(n.blendEquationSeparate(P[T],P[q]),m=T,g=q),G===v&&se===f&&S===y&&L===x||(n.blendFuncSeparate(A[G],A[se],A[S],A[L]),v=G,f=se,y=S,x=L),Z.equals(b)!==!1&&oe===I||(n.blendColor(Z.r,Z.g,Z.b,oe),b.copy(Z),I=oe),p=w,E=!1;else if(w!==p||Q!==E){if(m===xo&&g===xo||(n.blendEquation(n.FUNC_ADD),m=xo,g=xo),Q)switch(w){case Xl:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ip:n.blendFunc(n.ONE,n.ONE);break;case rp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ap:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}else switch(w){case Xl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ip:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case rp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ap:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}v=null,f=null,y=null,x=null,b.set(0,0,0),I=0,p=w,E=Q}}else d===!0&&(me(n.BLEND),d=!1)}function W(w){V!==w&&(w?n.frontFace(n.CW):n.frontFace(n.CCW),V=w)}function U(w){w!==T0?(ne(n.CULL_FACE),w!==_&&(w===tp?n.cullFace(n.BACK):w===A0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):me(n.CULL_FACE),_=w}function C(w,T,G){w?(ne(n.POLYGON_OFFSET_FILL),k===T&&R===G||(n.polygonOffset(T,G),k=T,R=G)):me(n.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:r},enable:ne,disable:me,bindFramebuffer:function(w,T){return c[w]!==T&&(n.bindFramebuffer(w,T),c[w]=T,w===n.DRAW_FRAMEBUFFER&&(c[n.FRAMEBUFFER]=T),w===n.FRAMEBUFFER&&(c[n.DRAW_FRAMEBUFFER]=T),!0)},drawBuffers:function(w,T){let G=h,se=!1;if(w){G=l.get(T),G===void 0&&(G=[],l.set(T,G));let q=w.textures;if(G.length!==q.length||G[0]!==n.COLOR_ATTACHMENT0){for(let S=0,L=q.length;S<L;S++)G[S]=n.COLOR_ATTACHMENT0+S;G.length=q.length,se=!0}}else G[0]!==n.BACK&&(G[0]=n.BACK,se=!0);se&&n.drawBuffers(G)},useProgram:function(w){return u!==w&&(n.useProgram(w),u=w,!0)},setBlending:F,setMaterial:function(w,T){w.side===Bt?me(n.CULL_FACE):ne(n.CULL_FACE);let G=w.side===hi;T&&(G=!G),W(G),w.blending===Xl&&w.transparent===!1?F(Ra):F(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),i.setFunc(w.depthFunc),i.setTest(w.depthTest),i.setMask(w.depthWrite),t.setMask(w.colorWrite);let se=w.stencilWrite;r.setTest(se),se&&(r.setMask(w.stencilWriteMask),r.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),r.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),C(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?ne(n.SAMPLE_ALPHA_TO_COVERAGE):me(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:W,setCullFace:U,setLineWidth:function(w){w!==D&&(X&&n.lineWidth(w),D=w)},setPolygonOffset:C,setScissorTest:function(w){w?ne(n.SCISSOR_TEST):me(n.SCISSOR_TEST)},activeTexture:function(w){w===void 0&&(w=n.TEXTURE0+H-1),te!==w&&(n.activeTexture(w),te=w)},bindTexture:function(w,T,G){G===void 0&&(G=te===null?n.TEXTURE0+H-1:te);let se=ue[G];se===void 0&&(se={type:void 0,texture:void 0},ue[G]=se),se.type===w&&se.texture===T||(te!==G&&(n.activeTexture(G),te=G),n.bindTexture(w,T||pe[w]),se.type=w,se.texture=T)},unbindTexture:function(){let w=ue[te];w!==void 0&&w.type!==void 0&&(n.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexImage3D:function(){try{n.compressedTexImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage2D:function(){try{n.texImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage3D:function(){try{n.texImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},updateUBOMapping:function(w,T){let G=s.get(T);G===void 0&&(G=new WeakMap,s.set(T,G));let se=G.get(w);se===void 0&&(se=n.getUniformBlockIndex(T,w.name),G.set(w,se))},uniformBlockBinding:function(w,T){let G=s.get(T).get(w);a.get(T)!==G&&(n.uniformBlockBinding(T,G,w.__bindingPointIndex),a.set(T,G))},texStorage2D:function(){try{n.texStorage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texStorage3D:function(){try{n.texStorage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage2D:function(){try{n.texSubImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage3D:function(){try{n.texSubImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},scissor:function(w){ae.equals(w)===!1&&(n.scissor(w.x,w.y,w.z,w.w),ae.copy(w))},viewport:function(w){$.equals(w)===!1&&(n.viewport(w.x,w.y,w.z,w.w),$.copy(w))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),o={},te=null,ue={},c={},l=new WeakMap,h=[],u=null,d=!1,p=null,m=null,v=null,f=null,g=null,y=null,x=null,b=new $e(0,0,0),I=0,E=!1,V=null,_=null,D=null,k=null,R=null,ae.set(0,0,n.canvas.width,n.canvas.height),$.set(0,0,n.canvas.width,n.canvas.height),t.reset(),i.reset(),r.reset()}}}function C_(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),l=new Se,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,A){return p?new OffscreenCanvas(P,A):oo("canvas")}function v(P,A,F){let W=1,U=me(P);if((U.width>F||U.height>F)&&(W=F/Math.max(U.width,U.height)),W<1){if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let C=Math.floor(W*U.width),w=Math.floor(W*U.height);u===void 0&&(u=m(C,w));let T=A?m(C,w):u;return T.width=C,T.height=w,T.getContext("2d").drawImage(P,0,0,C,w),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+U.width+"x"+U.height+") to ("+C+"x"+w+")."),T}return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+U.width+"x"+U.height+")."),P}return P}function f(P){return P.generateMipmaps}function g(P){n.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(P,A,F,W,U=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let C=A;if(A===n.RED&&(F===n.FLOAT&&(C=n.R32F),F===n.HALF_FLOAT&&(C=n.R16F),F===n.UNSIGNED_BYTE&&(C=n.R8)),A===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(C=n.R8UI),F===n.UNSIGNED_SHORT&&(C=n.R16UI),F===n.UNSIGNED_INT&&(C=n.R32UI),F===n.BYTE&&(C=n.R8I),F===n.SHORT&&(C=n.R16I),F===n.INT&&(C=n.R32I)),A===n.RG&&(F===n.FLOAT&&(C=n.RG32F),F===n.HALF_FLOAT&&(C=n.RG16F),F===n.UNSIGNED_BYTE&&(C=n.RG8)),A===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&(C=n.RG8UI),F===n.UNSIGNED_SHORT&&(C=n.RG16UI),F===n.UNSIGNED_INT&&(C=n.RG32UI),F===n.BYTE&&(C=n.RG8I),F===n.SHORT&&(C=n.RG16I),F===n.INT&&(C=n.RG32I)),A===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&(C=n.RGB8UI),F===n.UNSIGNED_SHORT&&(C=n.RGB16UI),F===n.UNSIGNED_INT&&(C=n.RGB32UI),F===n.BYTE&&(C=n.RGB8I),F===n.SHORT&&(C=n.RGB16I),F===n.INT&&(C=n.RGB32I)),A===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&(C=n.RGBA8UI),F===n.UNSIGNED_SHORT&&(C=n.RGBA16UI),F===n.UNSIGNED_INT&&(C=n.RGBA32UI),F===n.BYTE&&(C=n.RGBA8I),F===n.SHORT&&(C=n.RGBA16I),F===n.INT&&(C=n.RGBA32I)),A===n.RGB&&F===n.UNSIGNED_INT_5_9_9_9_REV&&(C=n.RGB9_E5),A===n.RGBA){let w=U?Sl:Ct.getTransfer(W);F===n.FLOAT&&(C=n.RGBA32F),F===n.HALF_FLOAT&&(C=n.RGBA16F),F===n.UNSIGNED_BYTE&&(C=w===kt?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT_4_4_4_4&&(C=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(C=n.RGB5_A1)}return C!==n.R16F&&C!==n.R32F&&C!==n.RG16F&&C!==n.RG32F&&C!==n.RGBA16F&&C!==n.RGBA32F||e.get("EXT_color_buffer_float"),C}function b(P,A){let F;return P?A===null||A===Ia||A===Mo?F=n.DEPTH24_STENCIL8:A===Qn?F=n.DEPTH32F_STENCIL8:A===_o&&(F=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ia||A===Mo?F=n.DEPTH_COMPONENT24:A===Qn?F=n.DEPTH_COMPONENT32F:A===_o&&(F=n.DEPTH_COMPONENT16),F}function I(P,A){return f(P)===!0||P.isFramebufferTexture&&P.minFilter!==Oi&&P.minFilter!==an?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function E(P){let A=P.target;A.removeEventListener("dispose",E),(function(F){let W=i.get(F);if(W.__webglInit===void 0)return;let U=F.source,C=d.get(U);if(C){let w=C[W.__cacheKey];w.usedTimes--,w.usedTimes===0&&_(F),Object.keys(C).length===0&&d.delete(U)}i.remove(F)})(A),A.isVideoTexture&&h.delete(A)}function V(P){let A=P.target;A.removeEventListener("dispose",V),(function(F){let W=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let C=0;C<6;C++){if(Array.isArray(W.__webglFramebuffer[C]))for(let w=0;w<W.__webglFramebuffer[C].length;w++)n.deleteFramebuffer(W.__webglFramebuffer[C][w]);else n.deleteFramebuffer(W.__webglFramebuffer[C]);W.__webglDepthbuffer&&n.deleteRenderbuffer(W.__webglDepthbuffer[C])}else{if(Array.isArray(W.__webglFramebuffer))for(let C=0;C<W.__webglFramebuffer.length;C++)n.deleteFramebuffer(W.__webglFramebuffer[C]);else n.deleteFramebuffer(W.__webglFramebuffer);if(W.__webglDepthbuffer&&n.deleteRenderbuffer(W.__webglDepthbuffer),W.__webglMultisampledFramebuffer&&n.deleteFramebuffer(W.__webglMultisampledFramebuffer),W.__webglColorRenderbuffer)for(let C=0;C<W.__webglColorRenderbuffer.length;C++)W.__webglColorRenderbuffer[C]&&n.deleteRenderbuffer(W.__webglColorRenderbuffer[C]);W.__webglDepthRenderbuffer&&n.deleteRenderbuffer(W.__webglDepthRenderbuffer)}let U=F.textures;for(let C=0,w=U.length;C<w;C++){let T=i.get(U[C]);T.__webglTexture&&(n.deleteTexture(T.__webglTexture),s.memory.textures--),i.remove(U[C])}i.remove(F)})(A)}function _(P){let A=i.get(P);n.deleteTexture(A.__webglTexture);let F=P.source;delete d.get(F)[A.__cacheKey],s.memory.textures--}let D=0;function k(P,A){let F=i.get(P);if(P.isVideoTexture&&(function(W){let U=s.render.frame;h.get(W)!==U&&(h.set(W,U),W.update())})(P),P.isRenderTargetTexture===!1&&P.version>0&&F.__version!==P.version){let W=P.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(W.complete!==!1)return void te(F,P,A);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+A)}let R={[Sn]:n.REPEAT,[ro]:n.CLAMP_TO_EDGE,[fh]:n.MIRRORED_REPEAT},H={[Oi]:n.NEAREST,[K0]:n.NEAREST_MIPMAP_NEAREST,[Kl]:n.NEAREST_MIPMAP_LINEAR,[an]:n.LINEAR,[su]:n.LINEAR_MIPMAP_NEAREST,[In]:n.LINEAR_MIPMAP_LINEAR},X={[og]:n.NEVER,[pg]:n.ALWAYS,[lg]:n.LESS,[Bp]:n.LEQUAL,[cg]:n.EQUAL,[dg]:n.GEQUAL,[hg]:n.GREATER,[ug]:n.NOTEQUAL};function Y(P,A){if(A.type!==Qn||e.has("OES_texture_float_linear")!==!1||A.magFilter!==an&&A.magFilter!==su&&A.magFilter!==Kl&&A.magFilter!==In&&A.minFilter!==an&&A.minFilter!==su&&A.minFilter!==Kl&&A.minFilter!==In||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,R[A.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,R[A.wrapT]),P!==n.TEXTURE_3D&&P!==n.TEXTURE_2D_ARRAY||n.texParameteri(P,n.TEXTURE_WRAP_R,R[A.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,H[A.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,H[A.minFilter]),A.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,X[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Oi||A.minFilter!==Kl&&A.minFilter!==In||A.type===Qn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function J(P,A){let F=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",E));let W=A.source,U=d.get(W);U===void 0&&(U={},d.set(W,U));let C=(function(w){let T=[];return T.push(w.wrapS),T.push(w.wrapT),T.push(w.wrapR||0),T.push(w.magFilter),T.push(w.minFilter),T.push(w.anisotropy),T.push(w.internalFormat),T.push(w.format),T.push(w.type),T.push(w.generateMipmaps),T.push(w.premultiplyAlpha),T.push(w.flipY),T.push(w.unpackAlignment),T.push(w.colorSpace),T.join()})(A);if(C!==P.__cacheKey){U[C]===void 0&&(U[C]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,F=!0),U[C].usedTimes++;let w=U[P.__cacheKey];w!==void 0&&(U[P.__cacheKey].usedTimes--,w.usedTimes===0&&_(A)),P.__cacheKey=C,P.__webglTexture=U[C].texture}return F}function te(P,A,F){let W=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(W=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(W=n.TEXTURE_3D);let U=J(P,A),C=A.source;t.bindTexture(W,P.__webglTexture,n.TEXTURE0+F);let w=i.get(C);if(C.version!==w.__version||U===!0){t.activeTexture(n.TEXTURE0+F);let T=Ct.getPrimaries(Ct.workingColorSpace),G=A.colorSpace===ia?null:Ct.getPrimaries(A.colorSpace),se=A.colorSpace===ia||T===G?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let q=v(A.image,!1,r.maxTextureSize);q=ne(A,q);let S=a.convert(A.format,A.colorSpace),L=a.convert(A.type),Z,oe=x(A.internalFormat,S,L,A.colorSpace,A.isVideoTexture);Y(W,A);let Q=A.mipmaps,le=A.isVideoTexture!==!0,ge=w.__version===void 0||U===!0,xe=C.dataReady,be=I(A,q);if(A.isDepthTexture)oe=b(A.format===es,A.type),ge&&(le?t.texStorage2D(n.TEXTURE_2D,1,oe,q.width,q.height):t.texImage2D(n.TEXTURE_2D,0,oe,q.width,q.height,0,S,L,null));else if(A.isDataTexture)if(Q.length>0){le&&ge&&t.texStorage2D(n.TEXTURE_2D,be,oe,Q[0].width,Q[0].height);for(let he=0,Te=Q.length;he<Te;he++)Z=Q[he],le?xe&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,Z.width,Z.height,S,L,Z.data):t.texImage2D(n.TEXTURE_2D,he,oe,Z.width,Z.height,0,S,L,Z.data);A.generateMipmaps=!1}else le?(ge&&t.texStorage2D(n.TEXTURE_2D,be,oe,q.width,q.height),xe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,q.width,q.height,S,L,q.data)):t.texImage2D(n.TEXTURE_2D,0,oe,q.width,q.height,0,S,L,q.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){le&&ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,oe,Q[0].width,Q[0].height,q.depth);for(let he=0,Te=Q.length;he<Te;he++)if(Z=Q[he],A.format!==dn)if(S!==null)if(le){if(xe)if(A.layerUpdates.size>0){let Re=qp(Z.width,Z.height,A.format,A.type);for(let _e of A.layerUpdates){let Me=Z.data.subarray(_e*Re/Z.data.BYTES_PER_ELEMENT,(_e+1)*Re/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,_e,Z.width,Z.height,1,S,Me)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,Z.width,Z.height,q.depth,S,Z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,he,oe,Z.width,Z.height,q.depth,0,Z.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?xe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,Z.width,Z.height,q.depth,S,L,Z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,he,oe,Z.width,Z.height,q.depth,0,S,L,Z.data)}else{le&&ge&&t.texStorage2D(n.TEXTURE_2D,be,oe,Q[0].width,Q[0].height);for(let he=0,Te=Q.length;he<Te;he++)Z=Q[he],A.format!==dn?S!==null?le?xe&&t.compressedTexSubImage2D(n.TEXTURE_2D,he,0,0,Z.width,Z.height,S,Z.data):t.compressedTexImage2D(n.TEXTURE_2D,he,oe,Z.width,Z.height,0,Z.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?xe&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,Z.width,Z.height,S,L,Z.data):t.texImage2D(n.TEXTURE_2D,he,oe,Z.width,Z.height,0,S,L,Z.data)}else if(A.isDataArrayTexture)if(le){if(ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,oe,q.width,q.height,q.depth),xe)if(A.layerUpdates.size>0){let he=qp(q.width,q.height,A.format,A.type);for(let Te of A.layerUpdates){let Re=q.data.subarray(Te*he/q.data.BYTES_PER_ELEMENT,(Te+1)*he/q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Te,q.width,q.height,1,S,L,Re)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,S,L,q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,oe,q.width,q.height,q.depth,0,S,L,q.data);else if(A.isData3DTexture)le?(ge&&t.texStorage3D(n.TEXTURE_3D,be,oe,q.width,q.height,q.depth),xe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,S,L,q.data)):t.texImage3D(n.TEXTURE_3D,0,oe,q.width,q.height,q.depth,0,S,L,q.data);else if(A.isFramebufferTexture){if(ge)if(le)t.texStorage2D(n.TEXTURE_2D,be,oe,q.width,q.height);else{let he=q.width,Te=q.height;for(let Re=0;Re<be;Re++)t.texImage2D(n.TEXTURE_2D,Re,oe,he,Te,0,S,L,null),he>>=1,Te>>=1}}else if(Q.length>0){if(le&&ge){let he=me(Q[0]);t.texStorage2D(n.TEXTURE_2D,be,oe,he.width,he.height)}for(let he=0,Te=Q.length;he<Te;he++)Z=Q[he],le?xe&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,S,L,Z):t.texImage2D(n.TEXTURE_2D,he,oe,S,L,Z);A.generateMipmaps=!1}else if(le){if(ge){let he=me(q);t.texStorage2D(n.TEXTURE_2D,be,oe,he.width,he.height)}xe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,S,L,q)}else t.texImage2D(n.TEXTURE_2D,0,oe,S,L,q);f(A)&&g(W),w.__version=C.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function ue(P,A,F,W,U,C){let w=a.convert(F.format,F.colorSpace),T=a.convert(F.type),G=x(F.internalFormat,w,T,F.colorSpace),se=i.get(A),q=i.get(F);if(q.__renderTarget=A,!se.__hasExternalTextures){let S=Math.max(1,A.width>>C),L=Math.max(1,A.height>>C);U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?t.texImage3D(U,C,G,S,L,A.depth,0,w,T,null):t.texImage2D(U,C,G,S,L,0,w,T,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),pe(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,W,U,q.__webglTexture,0,ee(A)):(U===n.TEXTURE_2D||U>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&U<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,W,U,q.__webglTexture,C),t.bindFramebuffer(n.FRAMEBUFFER,null)}function re(P,A,F){if(n.bindRenderbuffer(n.RENDERBUFFER,P),A.depthBuffer){let W=A.depthTexture,U=W&&W.isDepthTexture?W.type:null,C=b(A.stencilBuffer,U),w=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,T=ee(A);pe(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,T,C,A.width,A.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,T,C,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,C,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,w,n.RENDERBUFFER,P)}else{let W=A.textures;for(let U=0;U<W.length;U++){let C=W[U],w=a.convert(C.format,C.colorSpace),T=a.convert(C.type),G=x(C.internalFormat,w,T,C.colorSpace),se=ee(A);F&&pe(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,se,G,A.width,A.height):pe(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se,G,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,G,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function de(P){let A=i.get(P),F=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){let W=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),W){let U=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,W.removeEventListener("dispose",U)};W.addEventListener("dispose",U),A.__depthDisposeCallback=U}A.__boundDepthTexture=W}if(P.depthTexture&&!A.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");(function(W,U){if(U&&U.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,W),!U.depthTexture||!U.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let C=i.get(U.depthTexture);C.__renderTarget=U,C.__webglTexture&&U.depthTexture.image.width===U.width&&U.depthTexture.image.height===U.height||(U.depthTexture.image.width=U.width,U.depthTexture.image.height=U.height,U.depthTexture.needsUpdate=!0),k(U.depthTexture,0);let w=C.__webglTexture,T=ee(U);if(U.depthTexture.format===ao)pe(U)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,w,0,T):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,w,0);else{if(U.depthTexture.format!==es)throw new Error("Unknown depthTexture format");pe(U)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,w,0,T):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,w,0)}})(A.__webglFramebuffer,P)}else if(F){A.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[W]),A.__webglDepthbuffer[W]===void 0)A.__webglDepthbuffer[W]=n.createRenderbuffer(),re(A.__webglDepthbuffer[W],P,!1);else{let U=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,C=A.__webglDepthbuffer[W];n.bindRenderbuffer(n.RENDERBUFFER,C),n.framebufferRenderbuffer(n.FRAMEBUFFER,U,n.RENDERBUFFER,C)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),re(A.__webglDepthbuffer,P,!1);else{let W=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,U=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,U),n.framebufferRenderbuffer(n.FRAMEBUFFER,W,n.RENDERBUFFER,U)}t.bindFramebuffer(n.FRAMEBUFFER,null)}let ae=[],$=[];function ee(P){return Math.min(r.maxSamples,P.samples)}function pe(P){let A=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ne(P,A){let F=P.colorSpace,W=P.format,U=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||F!==Kr&&F!==ia&&(Ct.getTransfer(F)===kt?W===dn&&U===cr||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),A}function me(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=function(){let P=D;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),D+=1,P},this.resetTextureUnits=function(){D=0},this.setTexture2D=k,this.setTexture2DArray=function(P,A){let F=i.get(P);P.version>0&&F.__version!==P.version?te(F,P,A):t.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+A)},this.setTexture3D=function(P,A){let F=i.get(P);P.version>0&&F.__version!==P.version?te(F,P,A):t.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+A)},this.setTextureCube=function(P,A){let F=i.get(P);P.version>0&&F.__version!==P.version?(function(W,U,C){if(U.image.length!==6)return;let w=J(W,U),T=U.source;t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+C);let G=i.get(T);if(T.version!==G.__version||w===!0){t.activeTexture(n.TEXTURE0+C);let se=Ct.getPrimaries(Ct.workingColorSpace),q=U.colorSpace===ia?null:Ct.getPrimaries(U.colorSpace),S=U.colorSpace===ia||se===q?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,U.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,U.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,S);let L=U.isCompressedTexture||U.image[0].isCompressedTexture,Z=U.image[0]&&U.image[0].isDataTexture,oe=[];for(let Me=0;Me<6;Me++)oe[Me]=L||Z?Z?U.image[Me].image:U.image[Me]:v(U.image[Me],!0,r.maxCubemapSize),oe[Me]=ne(U,oe[Me]);let Q=oe[0],le=a.convert(U.format,U.colorSpace),ge=a.convert(U.type),xe=x(U.internalFormat,le,ge,U.colorSpace),be=U.isVideoTexture!==!0,he=G.__version===void 0||w===!0,Te=T.dataReady,Re,_e=I(U,Q);if(Y(n.TEXTURE_CUBE_MAP,U),L){be&&he&&t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,xe,Q.width,Q.height);for(let Me=0;Me<6;Me++){Re=oe[Me].mipmaps;for(let Ae=0;Ae<Re.length;Ae++){let Le=Re[Ae];U.format!==dn?le!==null?be?Te&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ae,0,0,Le.width,Le.height,le,Le.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ae,xe,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ae,0,0,Le.width,Le.height,le,ge,Le.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ae,xe,Le.width,Le.height,0,le,ge,Le.data)}}}else{if(Re=U.mipmaps,be&&he){Re.length>0&&_e++;let Me=me(oe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,xe,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(Z){be?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,oe[Me].width,oe[Me].height,le,ge,oe[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,xe,oe[Me].width,oe[Me].height,0,le,ge,oe[Me].data);for(let Ae=0;Ae<Re.length;Ae++){let Le=Re[Ae].image[Me].image;be?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ae+1,0,0,Le.width,Le.height,le,ge,Le.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ae+1,xe,Le.width,Le.height,0,le,ge,Le.data)}}else{be?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,le,ge,oe[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,xe,le,ge,oe[Me]);for(let Ae=0;Ae<Re.length;Ae++){let Le=Re[Ae];be?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ae+1,0,0,le,ge,Le.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ae+1,xe,le,ge,Le.image[Me])}}}f(U)&&g(n.TEXTURE_CUBE_MAP),G.__version=T.version,U.onUpdate&&U.onUpdate(U)}W.__version=U.version})(F,P,A):t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+A)},this.rebindTextures=function(P,A,F){let W=i.get(P);A!==void 0&&ue(W.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&de(P)},this.setupRenderTarget=function(P){let A=P.texture,F=i.get(P),W=i.get(A);P.addEventListener("dispose",V);let U=P.textures,C=P.isWebGLCubeRenderTarget===!0,w=U.length>1;if(w||(W.__webglTexture===void 0&&(W.__webglTexture=n.createTexture()),W.__version=A.version,s.memory.textures++),C){F.__webglFramebuffer=[];for(let T=0;T<6;T++)if(A.mipmaps&&A.mipmaps.length>0){F.__webglFramebuffer[T]=[];for(let G=0;G<A.mipmaps.length;G++)F.__webglFramebuffer[T][G]=n.createFramebuffer()}else F.__webglFramebuffer[T]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){F.__webglFramebuffer=[];for(let T=0;T<A.mipmaps.length;T++)F.__webglFramebuffer[T]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(w)for(let T=0,G=U.length;T<G;T++){let se=i.get(U[T]);se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture(),s.memory.textures++)}if(P.samples>0&&pe(P)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let T=0;T<U.length;T++){let G=U[T];F.__webglColorRenderbuffer[T]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[T]);let se=a.convert(G.format,G.colorSpace),q=a.convert(G.type),S=x(G.internalFormat,se,q,G.colorSpace,P.isXRRenderTarget===!0),L=ee(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,L,S,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+T,n.RENDERBUFFER,F.__webglColorRenderbuffer[T])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),re(F.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(C){t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture),Y(n.TEXTURE_CUBE_MAP,A);for(let T=0;T<6;T++)if(A.mipmaps&&A.mipmaps.length>0)for(let G=0;G<A.mipmaps.length;G++)ue(F.__webglFramebuffer[T][G],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+T,G);else ue(F.__webglFramebuffer[T],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+T,0);f(A)&&g(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(w){for(let T=0,G=U.length;T<G;T++){let se=U[T],q=i.get(se);t.bindTexture(n.TEXTURE_2D,q.__webglTexture),Y(n.TEXTURE_2D,se),ue(F.__webglFramebuffer,P,se,n.COLOR_ATTACHMENT0+T,n.TEXTURE_2D,0),f(se)&&g(n.TEXTURE_2D)}t.unbindTexture()}else{let T=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(T=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(T,W.__webglTexture),Y(T,A),A.mipmaps&&A.mipmaps.length>0)for(let G=0;G<A.mipmaps.length;G++)ue(F.__webglFramebuffer[G],P,A,n.COLOR_ATTACHMENT0,T,G);else ue(F.__webglFramebuffer,P,A,n.COLOR_ATTACHMENT0,T,0);f(A)&&g(T),t.unbindTexture()}P.depthBuffer&&de(P)},this.updateRenderTargetMipmap=function(P){let A=P.textures;for(let F=0,W=A.length;F<W;F++){let U=A[F];if(f(U)){let C=y(P),w=i.get(U).__webglTexture;t.bindTexture(C,w),g(C),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(P){if(P.samples>0){if(pe(P)===!1){let A=P.textures,F=P.width,W=P.height,U=n.COLOR_BUFFER_BIT,C=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,w=i.get(P),T=A.length>1;if(T)for(let G=0;G<A.length;G++)t.bindFramebuffer(n.FRAMEBUFFER,w.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,w.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,w.__webglFramebuffer);for(let G=0;G<A.length;G++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(U|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(U|=n.STENCIL_BUFFER_BIT)),T){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,w.__webglColorRenderbuffer[G]);let se=i.get(A[G]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,se,0)}n.blitFramebuffer(0,0,F,W,0,0,F,W,U,n.NEAREST),c===!0&&(ae.length=0,$.length=0,ae.push(n.COLOR_ATTACHMENT0+G),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ae.push(C),$.push(C),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,$)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ae))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),T)for(let G=0;G<A.length;G++){t.bindFramebuffer(n.FRAMEBUFFER,w.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,w.__webglColorRenderbuffer[G]);let se=i.get(A[G]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.TEXTURE_2D,se,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,w.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let A=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}},this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=pe}function R_(n,e){return{convert:function(t,i=ia){let r,a=Ct.getTransfer(i);if(t===cr)return n.UNSIGNED_BYTE;if(t===lu)return n.UNSIGNED_SHORT_4_4_4_4;if(t===cu)return n.UNSIGNED_SHORT_5_5_5_1;if(t===cp)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===op)return n.BYTE;if(t===lp)return n.SHORT;if(t===_o)return n.UNSIGNED_SHORT;if(t===ou)return n.INT;if(t===Ia)return n.UNSIGNED_INT;if(t===Qn)return n.FLOAT;if(t===un)return n.HALF_FLOAT;if(t===J0)return n.ALPHA;if(t===Q0)return n.RGB;if(t===dn)return n.RGBA;if(t===eg)return n.LUMINANCE;if(t===tg)return n.LUMINANCE_ALPHA;if(t===ao)return n.DEPTH_COMPONENT;if(t===es)return n.DEPTH_STENCIL;if(t===bo)return n.RED;if(t===hu)return n.RED_INTEGER;if(t===ng)return n.RG;if(t===hp)return n.RG_INTEGER;if(t===up)return n.RGBA_INTEGER;if(t===uu||t===du||t===pu||t===fu)if(a===kt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===uu)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===du)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===pu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===fu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===uu)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===du)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===pu)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===fu)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===dp||t===pp||t===fp||t===mp){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===dp)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===pp)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===fp)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===mp)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===gp||t===vp||t===yp){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===gp||t===vp)return a===kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===yp)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===xp||t===_p||t===Mp||t===bp||t===wp||t===Sp||t===Tp||t===Ap||t===Ep||t===Cp||t===Rp||t===Lp||t===Pp||t===Ip){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===xp)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===_p)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Mp)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===bp)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===wp)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Sp)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Tp)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Ap)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Ep)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Cp)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Rp)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Lp)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Pp)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Ip)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===mu||t===Dp||t===Up){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===mu)return a===kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Dp)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Up)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===ig||t===zp||t===Fp||t===Np){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===mu)return r.COMPRESSED_RED_RGTC1_EXT;if(t===zp)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Fp)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Np)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Mo?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}var L_={type:"move"},ec=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let v of e.hand.values()){let f=t.getJointPose(v,i),g=this._getHandJoint(l,v);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;l.inputState.pinching&&d>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(L_)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new _n;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},af=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new Ht;e.properties.get(r).__webglTexture=t.texture,t.depthNear===i.depthNear&&t.depthFar===i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new zt({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new We(new Nt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sf=class extends Jr{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,m=null,v=new af,f=t.getContextAttributes(),g=null,y=null,x=[],b=[],I=new Se,E=null,V=new vn;V.viewport=new je;let _=new vn;_.viewport=new je;let D=[V,_],k=new jh,R=null,H=null;function X($){let ee=b.indexOf($.inputSource);if(ee===-1)return;let pe=x[ee];pe!==void 0&&(pe.update($.inputSource,$.frame,l||s),pe.dispatchEvent({type:$.type,data:$.inputSource}))}function Y(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",Y),r.removeEventListener("inputsourceschange",J);for(let $=0;$<x.length;$++){let ee=b[$];ee!==null&&(b[$]=null,x[$].disconnect(ee))}R=null,H=null,v.reset(),e.setRenderTarget(g),p=null,d=null,u=null,r=null,y=null,ae.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}function J($){for(let ee=0;ee<$.removed.length;ee++){let pe=$.removed[ee],ne=b.indexOf(pe);ne>=0&&(b[ne]=null,x[ne].disconnect(pe))}for(let ee=0;ee<$.added.length;ee++){let pe=$.added[ee],ne=b.indexOf(pe);if(ne===-1){for(let P=0;P<x.length;P++){if(P>=b.length){b.push(pe),ne=P;break}if(b[P]===null){b[P]=pe,ne=P;break}}if(ne===-1)break}let me=x[ne];me&&me.connect(pe)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ee=x[$];return ee===void 0&&(ee=new ec,x[$]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function($){let ee=x[$];return ee===void 0&&(ee=new ec,x[$]=ee),ee.getGripSpace()},this.getHand=function($){let ee=x[$];return ee===void 0&&(ee=new ec,x[$]=ee),ee.getHandSpace()},this.setFramebufferScaleFactor=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",Y),r.addEventListener("inputsourceschange",J),f.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(I),r.enabledFeatures!==void 0&&r.enabledFeatures.includes("layers")){let ee=null,pe=null,ne=null;f.depth&&(ne=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=f.stencil?es:ao,pe=f.stencil?Mo:Ia);let me={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:a};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(me),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new yn(d.textureWidth,d.textureHeight,{format:dn,type:cr,depthTexture:new Dl(d.textureWidth,d.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{let ee={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,ee),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new yn(p.framebufferWidth,p.framebufferHeight,{format:dn,type:cr,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await r.requestReferenceSpace(o),ae.setContext(r),ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let te=new z,ue=new z;function re($,ee){ee===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ee.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let ee=$.near,pe=$.far;v.texture!==null&&(v.depthNear>0&&(ee=v.depthNear),v.depthFar>0&&(pe=v.depthFar)),k.near=_.near=V.near=ee,k.far=_.far=V.far=pe,R===k.near&&H===k.far||(r.updateRenderState({depthNear:k.near,depthFar:k.far}),R=k.near,H=k.far),V.layers.mask=2|$.layers.mask,_.layers.mask=4|$.layers.mask,k.layers.mask=V.layers.mask|_.layers.mask;let ne=$.parent,me=k.cameras;re(k,ne);for(let P=0;P<me.length;P++)re(me[P],ne);me.length===2?(function(P,A,F){te.setFromMatrixPosition(A.matrixWorld),ue.setFromMatrixPosition(F.matrixWorld);let W=te.distanceTo(ue),U=A.projectionMatrix.elements,C=F.projectionMatrix.elements,w=U[14]/(U[10]-1),T=U[14]/(U[10]+1),G=(U[9]+1)/U[5],se=(U[9]-1)/U[5],q=(U[8]-1)/U[0],S=(C[8]+1)/C[0],L=w*q,Z=w*S,oe=W/(-q+S),Q=oe*-q;if(A.matrixWorld.decompose(P.position,P.quaternion,P.scale),P.translateX(Q),P.translateZ(oe),P.matrixWorld.compose(P.position,P.quaternion,P.scale),P.matrixWorldInverse.copy(P.matrixWorld).invert(),U[10]===-1)P.projectionMatrix.copy(A.projectionMatrix),P.projectionMatrixInverse.copy(A.projectionMatrixInverse);else{let le=w+oe,ge=T+oe,xe=L-Q,be=Z+(W-Q),he=G*T/ge*le,Te=se*T/ge*le;P.projectionMatrix.makePerspective(xe,be,he,Te,le,ge),P.projectionMatrixInverse.copy(P.projectionMatrix).invert()}})(k,V,_):k.projectionMatrix.copy(V.projectionMatrix),(function(P,A,F){F===null?P.matrix.copy(A.matrixWorld):(P.matrix.copy(F.matrixWorld),P.matrix.invert(),P.matrix.multiply(A.matrixWorld)),P.matrix.decompose(P.position,P.quaternion,P.scale),P.updateMatrixWorld(!0),P.projectionMatrix.copy(A.projectionMatrix),P.projectionMatrixInverse.copy(A.projectionMatrixInverse),P.isPerspectiveCamera&&(P.fov=2*so*Math.atan(1/P.projectionMatrix.elements[5]),P.zoom=1)})($,k,ne)},this.getCamera=function(){return k},this.getFoveation=function(){if(d!==null||p!==null)return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(k)};let de=null,ae=new jg;ae.setAnimationLoop((function($,ee){if(h=ee.getViewerPose(l||s),m=ee,h!==null){let pe=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let ne=!1;pe.length!==k.cameras.length&&(k.cameras.length=0,ne=!0);for(let P=0;P<pe.length;P++){let A=pe[P],F=null;if(p!==null)F=p.getViewport(A);else{let U=u.getViewSubImage(d,A);F=U.viewport,P===0&&(e.setRenderTargetTextures(y,U.colorTexture,d.ignoreDepthValues?void 0:U.depthStencilTexture),e.setRenderTarget(y))}let W=D[P];W===void 0&&(W=new vn,W.layers.enable(P),W.viewport=new je,D[P]=W),W.matrix.fromArray(A.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(A.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(F.x,F.y,F.width,F.height),P===0&&(k.matrix.copy(W.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),ne===!0&&k.cameras.push(W)}let me=r.enabledFeatures;if(me&&me.includes("depth-sensing")){let P=u.getDepthInformation(pe[0]);P&&P.isValid&&P.texture&&v.init(e,P,r.renderState)}}for(let pe=0;pe<x.length;pe++){let ne=b[pe],me=x[pe];ne!==null&&me!==void 0&&me.update(ne,ee,l||s)}de&&de($,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),m=null})),this.setAnimationLoop=function($){de=$},this.dispose=function(){}}},ps=new xn,P_=new Ue;function I_(n,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function i(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===hi&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===hi&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,c=s.envMapRotation;o&&(r.envMap.value=o,ps.copy(c),ps.x*=-1,ps.y*=-1,ps.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),r.envMapRotation.value.setFromMatrix4(P_.makeRotationFromEuler(ps)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,Gp(n)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,c){a.isMeshBasicMaterial||a.isMeshLambertMaterial?i(r,a):a.isMeshToonMaterial?(i(r,a),(function(l,h){h.gradientMap&&(l.gradientMap.value=h.gradientMap)})(r,a)):a.isMeshPhongMaterial?(i(r,a),(function(l,h){l.specular.value.copy(h.specular),l.shininess.value=Math.max(h.shininess,1e-4)})(r,a)):a.isMeshStandardMaterial?(i(r,a),(function(l,h){l.metalness.value=h.metalness,h.metalnessMap&&(l.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,l.metalnessMapTransform)),l.roughness.value=h.roughness,h.roughnessMap&&(l.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,l.roughnessMapTransform)),h.envMap&&(l.envMapIntensity.value=h.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(l,h,u){l.ior.value=h.ior,h.sheen>0&&(l.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),l.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(l.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,l.sheenColorMapTransform)),h.sheenRoughnessMap&&(l.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,l.sheenRoughnessMapTransform))),h.clearcoat>0&&(l.clearcoat.value=h.clearcoat,l.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(l.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,l.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(l.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===hi&&l.clearcoatNormalScale.value.negate())),h.dispersion>0&&(l.dispersion.value=h.dispersion),h.iridescence>0&&(l.iridescence.value=h.iridescence,l.iridescenceIOR.value=h.iridescenceIOR,l.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(l.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,l.iridescenceMapTransform)),h.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),h.transmission>0&&(l.transmission.value=h.transmission,l.transmissionSamplerMap.value=u.texture,l.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(l.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,l.transmissionMapTransform)),l.thickness.value=h.thickness,h.thicknessMap&&(l.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=h.attenuationDistance,l.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(l.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(l.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=h.specularIntensity,l.specularColor.value.copy(h.specularColor),h.specularColorMap&&(l.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,l.specularColorMapTransform)),h.specularIntensityMap&&(l.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,l.specularIntensityMapTransform))})(r,a,c)):a.isMeshMatcapMaterial?(i(r,a),(function(l,h){h.matcap&&(l.matcap.value=h.matcap)})(r,a)):a.isMeshDepthMaterial?i(r,a):a.isMeshDistanceMaterial?(i(r,a),(function(l,h){let u=e.get(h).light;l.referencePosition.value.setFromMatrixPosition(u.matrixWorld),l.nearDistance.value=u.shadow.camera.near,l.farDistance.value=u.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?i(r,a):a.isLineBasicMaterial?((function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(l,h){l.dashSize.value=h.dashSize,l.totalSize.value=h.dashSize+h.gapSize,l.scale.value=h.scale})(r,a)):a.isPointsMaterial?(function(l,h,u,d){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.size.value=h.size*u,l.scale.value=.5*d,h.map&&(l.map.value=h.map,t(h.map,l.uvTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(r,a,s,o):a.isSpriteMaterial?(function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.rotation.value=h.rotation,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function D_(n,e,t,i){let r={},a={},s=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(u,d,p,m){let v=u.value,f=d+"_"+p;if(m[f]===void 0)return m[f]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let g=m[f];if(typeof v=="number"||typeof v=="boolean"){if(g!==v)return m[f]=v,!0}else if(g.equals(v)===!1)return g.copy(v),!0}return!1}function l(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=s.indexOf(d.__bindingPointIndex);s.splice(p,1),n.deleteBuffer(r[d.id]),delete r[d.id],delete a[d.id]}return{bind:function(u,d){let p=d.program;i.uniformBlockBinding(u,p)},update:function(u,d){let p=r[u.id];p===void 0&&((function(f){let g=f.uniforms,y=0,x=16;for(let I=0,E=g.length;I<E;I++){let V=Array.isArray(g[I])?g[I]:[g[I]];for(let _=0,D=V.length;_<D;_++){let k=V[_],R=Array.isArray(k.value)?k.value:[k.value];for(let H=0,X=R.length;H<X;H++){let Y=l(R[H]),J=y%x,te=J%Y.boundary,ue=J+te;y+=te,ue!==0&&x-ue<Y.storage&&(y+=x-ue),k.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=y,y+=Y.storage}}}let b=y%x;b>0&&(y+=x-b),f.__size=y,f.__cache={}})(u),p=(function(f){let g=(function(){for(let I=0;I<o;I++)if(s.indexOf(I)===-1)return s.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=g;let y=n.createBuffer(),x=f.__size,b=f.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,x,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,g,y),y})(u),r[u.id]=p,u.addEventListener("dispose",h));let m=d.program;i.updateUBOMapping(u,m);let v=e.render.frame;a[u.id]!==v&&((function(f){let g=r[f.id],y=f.uniforms,x=f.__cache;n.bindBuffer(n.UNIFORM_BUFFER,g);for(let b=0,I=y.length;b<I;b++){let E=Array.isArray(y[b])?y[b]:[y[b]];for(let V=0,_=E.length;V<_;V++){let D=E[V];if(c(D,b,V,x)===!0){let k=D.__offset,R=Array.isArray(D.value)?D.value:[D.value],H=0;for(let X=0;X<R.length;X++){let Y=R[X],J=l(Y);typeof Y=="number"||typeof Y=="boolean"?(D.__data[0]=Y,n.bufferSubData(n.UNIFORM_BUFFER,k+H,D.__data)):Y.isMatrix3?(D.__data[0]=Y.elements[0],D.__data[1]=Y.elements[1],D.__data[2]=Y.elements[2],D.__data[3]=0,D.__data[4]=Y.elements[3],D.__data[5]=Y.elements[4],D.__data[6]=Y.elements[5],D.__data[7]=0,D.__data[8]=Y.elements[6],D.__data[9]=Y.elements[7],D.__data[10]=Y.elements[8],D.__data[11]=0):(Y.toArray(D.__data,H),H+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(u),a[u.id]=v)},dispose:function(){for(let u in r)n.deleteBuffer(r[u]);s=[],r={},a={}}}}var _u=class{constructor(e={}){let{canvas:t=fg(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=s;let m=new Uint32Array(4),v=new Int32Array(4),f=null,g=null,y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=hn,this.toneMapping=na,this.toneMappingExposure=1;let b=this,I=!1,E=0,V=0,_=null,D=-1,k=null,R=new je,H=new je,X=null,Y=new $e(0),J=0,te=t.width,ue=t.height,re=1,de=null,ae=null,$=new je(0,0,te,ue),ee=new je(0,0,te,ue),pe=!1,ne=new ea,me=!1,P=!1;this.transmissionResolutionScale=1;let A=new Ue,F=new Ue,W=new z,U=new je,C={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},w=!1;function T(){return _===null?re:1}let G,se,q,S,L,Z,oe,Q,le,ge,xe,be,he,Te,Re,_e,Me,Ae,Le,qe,nt,He,it,lt,K=i;function It(O,fe){return t.getContext(O,fe)}try{let O={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"172"}`),t.addEventListener("webglcontextlost",xt,!1),t.addEventListener("webglcontextrestored",Dt,!1),t.addEventListener("webglcontextcreationerror",Yt,!1),K===null){let fe="webgl2";if(K=It(fe,O),K===null)throw It(fe)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(O){throw console.error("THREE.WebGLRenderer: "+O.message),O}function Kt(){G=new fx(K),G.init(),He=new R_(K,G),se=new hx(K,G,e,He),q=new E_(K,G),se.reverseDepthBuffer&&d&&q.buffers.depth.setReversed(!0),S=new vx(K),L=new v_,Z=new C_(K,G,q,L,se,He,S),oe=new dx(b),Q=new px(b),le=new ax(K),it=new lx(K,le),ge=new mx(K,le,S,it),xe=new xx(K,ge,le,S),Le=new yx(K,se,Z),_e=new ux(L),be=new g_(b,oe,Q,G,se,it,_e),he=new I_(b,L),Te=new x_,Re=new S_(G),Ae=new ox(b,oe,Q,q,xe,p,c),Me=new T_(b,xe,se),lt=new D_(K,S,se,q),qe=new cx(K,G,S),nt=new gx(K,G,S),S.programs=be.programs,b.capabilities=se,b.extensions=G,b.properties=L,b.renderLists=Te,b.shadowMap=Me,b.state=q,b.info=S}Kt();let at=new sf(b,K);function xt(O){O.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let O=S.autoReset,fe=Me.enabled,M=Me.autoUpdate,N=Me.needsUpdate,B=Me.type;Kt(),S.autoReset=O,Me.enabled=fe,Me.autoUpdate=M,Me.needsUpdate=N,Me.type=B}function Yt(O){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function ln(O){let fe=O.target;fe.removeEventListener("dispose",ln),(function(M){(function(N){let B=L.get(N).programs;B!==void 0&&(B.forEach((function(j){be.releaseProgram(j)})),N.isShaderMaterial&&be.releaseShaderCache(N))})(M),L.remove(M)})(fe)}function zn(O,fe,M){O.transparent===!0&&O.side===Bt&&O.forceSinglePass===!1?(O.side=hi,O.needsUpdate=!0,Ns(O,fe,M),O.side=yo,O.needsUpdate=!0,Ns(O,fe,M),O.side=Bt):Ns(O,fe,M)}this.xr=at,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let O=G.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=G.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(O){O!==void 0&&(re=O,this.setSize(te,ue,!1))},this.getSize=function(O){return O.set(te,ue)},this.setSize=function(O,fe,M=!0){at.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(te=O,ue=fe,t.width=Math.floor(O*re),t.height=Math.floor(fe*re),M===!0&&(t.style.width=O+"px",t.style.height=fe+"px"),this.setViewport(0,0,O,fe))},this.getDrawingBufferSize=function(O){return O.set(te*re,ue*re).floor()},this.setDrawingBufferSize=function(O,fe,M){te=O,ue=fe,re=M,t.width=Math.floor(O*M),t.height=Math.floor(fe*M),this.setViewport(0,0,O,fe)},this.getCurrentViewport=function(O){return O.copy(R)},this.getViewport=function(O){return O.copy($)},this.setViewport=function(O,fe,M,N){O.isVector4?$.set(O.x,O.y,O.z,O.w):$.set(O,fe,M,N),q.viewport(R.copy($).multiplyScalar(re).round())},this.getScissor=function(O){return O.copy(ee)},this.setScissor=function(O,fe,M,N){O.isVector4?ee.set(O.x,O.y,O.z,O.w):ee.set(O,fe,M,N),q.scissor(H.copy(ee).multiplyScalar(re).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(O){q.setScissorTest(pe=O)},this.setOpaqueSort=function(O){de=O},this.setTransparentSort=function(O){ae=O},this.getClearColor=function(O){return O.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor.apply(Ae,arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha.apply(Ae,arguments)},this.clear=function(O=!0,fe=!0,M=!0){let N=0;if(O){let B=!1;if(_!==null){let j=_.texture.format;B=j===up||j===hp||j===hu}if(B){let j=_.texture.type,ce=j===cr||j===Ia||j===_o||j===Mo||j===lu||j===cu,ve=Ae.getClearColor(),ye=Ae.getClearAlpha(),Ce=ve.r,Fe=ve.g,Pe=ve.b;ce?(m[0]=Ce,m[1]=Fe,m[2]=Pe,m[3]=ye,K.clearBufferuiv(K.COLOR,0,m)):(v[0]=Ce,v[1]=Fe,v[2]=Pe,v[3]=ye,K.clearBufferiv(K.COLOR,0,v))}else N|=K.COLOR_BUFFER_BIT}fe&&(N|=K.DEPTH_BUFFER_BIT),M&&(N|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K.clear(N)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xt,!1),t.removeEventListener("webglcontextrestored",Dt,!1),t.removeEventListener("webglcontextcreationerror",Yt,!1),Ae.dispose(),Te.dispose(),Re.dispose(),L.dispose(),oe.dispose(),Q.dispose(),xe.dispose(),it.dispose(),lt.dispose(),be.dispose(),at.dispose(),at.removeEventListener("sessionstart",Yn),at.removeEventListener("sessionend",cn),Tt.stop()},this.renderBufferDirect=function(O,fe,M,N,B,j){fe===null&&(fe=C);let ce=B.isMesh&&B.matrixWorld.determinant()<0,ve=(function(_t,Zt,Fn,yt,dt){Zt.isScene!==!0&&(Zt=C),Z.resetTextureUnits();let Qi=Zt.fog,od=yt.isMeshStandardMaterial?Zt.environment:null,Oc=_===null?b.outputColorSpace:_.isXRRenderTarget===!0?_.texture.colorSpace:Kr,ma=(yt.isMeshStandardMaterial?Q:oe).get(yt.envMap||od),wr=yt.vertexColors===!0&&!!Fn.attributes.color&&Fn.attributes.color.itemSize===4,Os=!!Fn.attributes.tangent&&(!!yt.normalMap||yt.anisotropy>0),Vr=!!Fn.morphAttributes.position,ld=!!Fn.morphAttributes.normal,ks=!!Fn.morphAttributes.color,Dm=na;yt.toneMapped&&(_!==null&&_.isXRRenderTarget!==!0||(Dm=b.toneMapping));let Um=Fn.morphAttributes.position||Fn.morphAttributes.normal||Fn.morphAttributes.color,ry=Um!==void 0?Um.length:0,Mt=L.get(yt),ay=g.state.lights;if(me===!0&&(P===!0||_t!==k)){let Fi=_t===k&&yt.id===D;_e.setState(yt,_t,Fi)}let er=!1;yt.version===Mt.__version?Mt.needsLights&&Mt.lightsStateVersion!==ay.state.version||Mt.outputColorSpace!==Oc||dt.isBatchedMesh&&Mt.batching===!1?er=!0:dt.isBatchedMesh||Mt.batching!==!0?dt.isBatchedMesh&&Mt.batchingColor===!0&&dt.colorTexture===null||dt.isBatchedMesh&&Mt.batchingColor===!1&&dt.colorTexture!==null||dt.isInstancedMesh&&Mt.instancing===!1?er=!0:dt.isInstancedMesh||Mt.instancing!==!0?dt.isSkinnedMesh&&Mt.skinning===!1?er=!0:dt.isSkinnedMesh||Mt.skinning!==!0?dt.isInstancedMesh&&Mt.instancingColor===!0&&dt.instanceColor===null||dt.isInstancedMesh&&Mt.instancingColor===!1&&dt.instanceColor!==null||dt.isInstancedMesh&&Mt.instancingMorph===!0&&dt.morphTexture===null||dt.isInstancedMesh&&Mt.instancingMorph===!1&&dt.morphTexture!==null||Mt.envMap!==ma||yt.fog===!0&&Mt.fog!==Qi?er=!0:Mt.numClippingPlanes===void 0||Mt.numClippingPlanes===_e.numPlanes&&Mt.numIntersection===_e.numIntersection?(Mt.vertexAlphas!==wr||Mt.vertexTangents!==Os||Mt.morphTargets!==Vr||Mt.morphNormals!==ld||Mt.morphColors!==ks||Mt.toneMapping!==Dm||Mt.morphTargetsCount!==ry)&&(er=!0):er=!0:er=!0:er=!0:er=!0:(er=!0,Mt.__version=yt.version);let $a=Mt.currentProgram;er===!0&&($a=Ns(yt,Zt,dt));let zm=!1,ul=!1,cd=!1,gn=$a.getUniforms(),ga=Mt.uniforms;if(q.useProgram($a.program)&&(zm=!0,ul=!0,cd=!0),yt.id!==D&&(D=yt.id,ul=!0),zm||k!==_t){q.buffers.depth.getReversed()?(A.copy(_t.projectionMatrix),gg(A),vg(A),gn.setValue(K,"projectionMatrix",A)):gn.setValue(K,"projectionMatrix",_t.projectionMatrix),gn.setValue(K,"viewMatrix",_t.matrixWorldInverse);let Fi=gn.map.cameraPosition;Fi!==void 0&&Fi.setValue(K,W.setFromMatrixPosition(_t.matrixWorld)),se.logarithmicDepthBuffer&&gn.setValue(K,"logDepthBufFC",2/(Math.log(_t.far+1)/Math.LN2)),(yt.isMeshPhongMaterial||yt.isMeshToonMaterial||yt.isMeshLambertMaterial||yt.isMeshBasicMaterial||yt.isMeshStandardMaterial||yt.isShaderMaterial)&&gn.setValue(K,"isOrthographic",_t.isOrthographicCamera===!0),k!==_t&&(k=_t,ul=!0,cd=!0)}if(dt.isSkinnedMesh){gn.setOptional(K,dt,"bindMatrix"),gn.setOptional(K,dt,"bindMatrixInverse");let Fi=dt.skeleton;Fi&&(Fi.boneTexture===null&&Fi.computeBoneTexture(),gn.setValue(K,"boneTexture",Fi.boneTexture,Z))}dt.isBatchedMesh&&(gn.setOptional(K,dt,"batchingTexture"),gn.setValue(K,"batchingTexture",dt._matricesTexture,Z),gn.setOptional(K,dt,"batchingIdTexture"),gn.setValue(K,"batchingIdTexture",dt._indirectTexture,Z),gn.setOptional(K,dt,"batchingColorTexture"),dt._colorsTexture!==null&&gn.setValue(K,"batchingColorTexture",dt._colorsTexture,Z));let hd=Fn.morphAttributes;hd.position===void 0&&hd.normal===void 0&&hd.color===void 0||Le.update(dt,Fn,$a),(ul||Mt.receiveShadow!==dt.receiveShadow)&&(Mt.receiveShadow=dt.receiveShadow,gn.setValue(K,"receiveShadow",dt.receiveShadow)),yt.isMeshGouraudMaterial&&yt.envMap!==null&&(ga.envMap.value=ma,ga.flipEnvMap.value=ma.isCubeTexture&&ma.isRenderTargetTexture===!1?-1:1),yt.isMeshStandardMaterial&&yt.envMap===null&&Zt.environment!==null&&(ga.envMapIntensity.value=Zt.environmentIntensity),ul&&(gn.setValue(K,"toneMappingExposure",b.toneMappingExposure),Mt.needsLights&&(tr=cd,(Sr=ga).ambientLightColor.needsUpdate=tr,Sr.lightProbe.needsUpdate=tr,Sr.directionalLights.needsUpdate=tr,Sr.directionalLightShadows.needsUpdate=tr,Sr.pointLights.needsUpdate=tr,Sr.pointLightShadows.needsUpdate=tr,Sr.spotLights.needsUpdate=tr,Sr.spotLightShadows.needsUpdate=tr,Sr.rectAreaLights.needsUpdate=tr,Sr.hemisphereLights.needsUpdate=tr),Qi&&yt.fog===!0&&he.refreshFogUniforms(ga,Qi),he.refreshMaterialUniforms(ga,yt,re,ue,g.state.transmissionRenderTarget[_t.id]),So.upload(K,Bs(Mt),ga,Z));var Sr,tr;if(yt.isShaderMaterial&&yt.uniformsNeedUpdate===!0&&(So.upload(K,Bs(Mt),ga,Z),yt.uniformsNeedUpdate=!1),yt.isSpriteMaterial&&gn.setValue(K,"center",dt.center),gn.setValue(K,"modelViewMatrix",dt.modelViewMatrix),gn.setValue(K,"normalMatrix",dt.normalMatrix),gn.setValue(K,"modelMatrix",dt.matrixWorld),yt.isShaderMaterial||yt.isRawShaderMaterial){let Fi=yt.uniformsGroups;for(let ud=0,sy=Fi.length;ud<sy;ud++){let Fm=Fi[ud];lt.update(Fm,$a),lt.bind(Fm,$a)}}return $a})(O,fe,M,N,B);q.setMaterial(N,ce);let ye=M.index,Ce=1;if(N.wireframe===!0){if(ye=ge.getWireframeAttribute(M),ye===void 0)return;Ce=2}let Fe=M.drawRange,Pe=M.attributes.position,Ve=Fe.start*Ce,Oe=(Fe.start+Fe.count)*Ce;j!==null&&(Ve=Math.max(Ve,j.start*Ce),Oe=Math.min(Oe,(j.start+j.count)*Ce)),ye!==null?(Ve=Math.max(Ve,0),Oe=Math.min(Oe,ye.count)):Pe!=null&&(Ve=Math.max(Ve,0),Oe=Math.min(Oe,Pe.count));let st=Oe-Ve;if(st<0||st===1/0)return;let Ye;it.setup(B,N,ve,M,ye);let pt=qe;if(ye!==null&&(Ye=le.get(ye),pt=nt,pt.setIndex(Ye)),B.isMesh)N.wireframe===!0?(q.setLineWidth(N.wireframeLinewidth*T()),pt.setMode(K.LINES)):pt.setMode(K.TRIANGLES);else if(B.isLine){let _t=N.linewidth;_t===void 0&&(_t=1),q.setLineWidth(_t*T()),B.isLineSegments?pt.setMode(K.LINES):B.isLineLoop?pt.setMode(K.LINE_LOOP):pt.setMode(K.LINE_STRIP)}else B.isPoints?pt.setMode(K.POINTS):B.isSprite&&pt.setMode(K.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)pt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(G.get("WEBGL_multi_draw"))pt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let _t=B._multiDrawStarts,Zt=B._multiDrawCounts,Fn=B._multiDrawCount,yt=ye?le.get(ye).bytesPerElement:1,dt=L.get(N).currentProgram.getUniforms();for(let Qi=0;Qi<Fn;Qi++)dt.setValue(K,"_gl_DrawID",Qi),pt.render(_t[Qi]/yt,Zt[Qi])}else if(B.isInstancedMesh)pt.renderInstances(Ve,st,B.count);else if(M.isInstancedBufferGeometry){let _t=M._maxInstanceCount!==void 0?M._maxInstanceCount:1/0,Zt=Math.min(M.instanceCount,_t);pt.renderInstances(Ve,st,Zt)}else pt.render(Ve,st)},this.compile=function(O,fe,M=null){M===null&&(M=O),g=Re.get(M),g.init(fe),x.push(g),M.traverseVisible((function(B){B.isLight&&B.layers.test(fe.layers)&&(g.pushLight(B),B.castShadow&&g.pushShadow(B))})),O!==M&&O.traverseVisible((function(B){B.isLight&&B.layers.test(fe.layers)&&(g.pushLight(B),B.castShadow&&g.pushShadow(B))})),g.setupLights();let N=new Set;return O.traverse((function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let j=B.material;if(j)if(Array.isArray(j))for(let ce=0;ce<j.length;ce++){let ve=j[ce];zn(ve,M,B),N.add(ve)}else zn(j,M,B),N.add(j)})),x.pop(),g=null,N},this.compileAsync=function(O,fe,M=null){let N=this.compile(O,fe,M);return new Promise((B=>{function j(){N.forEach((function(ce){L.get(ce).currentProgram.isReady()&&N.delete(ce)})),N.size!==0?setTimeout(j,10):B(O)}G.get("KHR_parallel_shader_compile")!==null?j():setTimeout(j,10)}))};let bi=null;function Yn(){Tt.stop()}function cn(){Tt.start()}let Tt=new jg;function zi(O,fe,M,N){if(O.visible===!1)return;if(O.layers.test(fe.layers)){if(O.isGroup)M=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(fe);else if(O.isLight)g.pushLight(O),O.castShadow&&g.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||ne.intersectsSprite(O)){N&&U.setFromMatrixPosition(O.matrixWorld).applyMatrix4(F);let j=xe.update(O),ce=O.material;ce.visible&&f.push(O,j,ce,M,U.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||ne.intersectsObject(O))){let j=xe.update(O),ce=O.material;if(N&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),U.copy(O.boundingSphere.center)):(j.boundingSphere===null&&j.computeBoundingSphere(),U.copy(j.boundingSphere.center)),U.applyMatrix4(O.matrixWorld).applyMatrix4(F)),Array.isArray(ce)){let ve=j.groups;for(let ye=0,Ce=ve.length;ye<Ce;ye++){let Fe=ve[ye],Pe=ce[Fe.materialIndex];Pe&&Pe.visible&&f.push(O,j,Pe,M,U.z,Fe)}}else ce.visible&&f.push(O,j,ce,M,U.z,null)}}let B=O.children;for(let j=0,ce=B.length;j<ce;j++)zi(B[j],fe,M,N)}function wi(O,fe,M,N){let B=O.opaque,j=O.transmissive,ce=O.transparent;g.setupLightsView(M),me===!0&&_e.setGlobalState(b.clippingPlanes,M),N&&q.viewport(R.copy(N)),B.length>0&&Ji(B,fe,M),j.length>0&&Ji(j,fe,M),ce.length>0&&Ji(ce,fe,M),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function Si(O,fe,M,N){if((M.isScene===!0?M.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[N.id]===void 0&&(g.state.transmissionRenderTarget[N.id]=new yn(1,1,{generateMipmaps:!0,type:G.has("EXT_color_buffer_half_float")||G.has("EXT_color_buffer_float")?un:cr,minFilter:In,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ct.workingColorSpace}));let B=g.state.transmissionRenderTarget[N.id],j=N.viewport||R;B.setSize(j.z*b.transmissionResolutionScale,j.w*b.transmissionResolutionScale);let ce=b.getRenderTarget();b.setRenderTarget(B),b.getClearColor(Y),J=b.getClearAlpha(),J<1&&b.setClearColor(16777215,.5),b.clear(),w&&Ae.render(M);let ve=b.toneMapping;b.toneMapping=na;let ye=N.viewport;if(N.viewport!==void 0&&(N.viewport=void 0),g.setupLightsView(N),me===!0&&_e.setGlobalState(b.clippingPlanes,N),Ji(O,M,N),Z.updateMultisampleRenderTarget(B),Z.updateRenderTargetMipmap(B),G.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let Fe=0,Pe=fe.length;Fe<Pe;Fe++){let Ve=fe[Fe],Oe=Ve.object,st=Ve.geometry,Ye=Ve.material,pt=Ve.group;if(Ye.side===Bt&&Oe.layers.test(N.layers)){let _t=Ye.side;Ye.side=hi,Ye.needsUpdate=!0,hl(Oe,M,N,st,Ye,pt),Ye.side=_t,Ye.needsUpdate=!0,Ce=!0}}Ce===!0&&(Z.updateMultisampleRenderTarget(B),Z.updateRenderTargetMipmap(B))}b.setRenderTarget(ce),b.setClearColor(Y,J),ye!==void 0&&(N.viewport=ye),b.toneMapping=ve}function Ji(O,fe,M){let N=fe.isScene===!0?fe.overrideMaterial:null;for(let B=0,j=O.length;B<j;B++){let ce=O[B],ve=ce.object,ye=ce.geometry,Ce=N===null?ce.material:N,Fe=ce.group;ve.layers.test(M.layers)&&hl(ve,fe,M,ye,Ce,Fe)}}function hl(O,fe,M,N,B,j){O.onBeforeRender(b,fe,M,N,B,j),O.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),B.onBeforeRender(b,fe,M,N,O,j),B.transparent===!0&&B.side===Bt&&B.forceSinglePass===!1?(B.side=hi,B.needsUpdate=!0,b.renderBufferDirect(M,fe,N,B,O,j),B.side=yo,B.needsUpdate=!0,b.renderBufferDirect(M,fe,N,B,O,j),B.side=Bt):b.renderBufferDirect(M,fe,N,B,O,j),O.onAfterRender(b,fe,M,N,B,j)}function Ns(O,fe,M){fe.isScene!==!0&&(fe=C);let N=L.get(O),B=g.state.lights,j=g.state.shadowsArray,ce=B.state.version,ve=be.getParameters(O,B.state,j,fe,M),ye=be.getProgramCacheKey(ve),Ce=N.programs;N.environment=O.isMeshStandardMaterial?fe.environment:null,N.fog=fe.fog,N.envMap=(O.isMeshStandardMaterial?Q:oe).get(O.envMap||N.environment),N.envMapRotation=N.environment!==null&&O.envMap===null?fe.environmentRotation:O.envMapRotation,Ce===void 0&&(O.addEventListener("dispose",ln),Ce=new Map,N.programs=Ce);let Fe=Ce.get(ye);if(Fe!==void 0){if(N.currentProgram===Fe&&N.lightsStateVersion===ce)return br(O,ve),Fe}else ve.uniforms=be.getUniforms(O),O.onBeforeCompile(ve,b),Fe=be.acquireProgram(ve,ye),Ce.set(ye,Fe),N.uniforms=ve.uniforms;let Pe=N.uniforms;return(O.isShaderMaterial||O.isRawShaderMaterial)&&O.clipping!==!0||(Pe.clippingPlanes=_e.uniform),br(O,ve),N.needsLights=(function(Ve){return Ve.isMeshLambertMaterial||Ve.isMeshToonMaterial||Ve.isMeshPhongMaterial||Ve.isMeshStandardMaterial||Ve.isShadowMaterial||Ve.isShaderMaterial&&Ve.lights===!0})(O),N.lightsStateVersion=ce,N.needsLights&&(Pe.ambientLightColor.value=B.state.ambient,Pe.lightProbe.value=B.state.probe,Pe.directionalLights.value=B.state.directional,Pe.directionalLightShadows.value=B.state.directionalShadow,Pe.spotLights.value=B.state.spot,Pe.spotLightShadows.value=B.state.spotShadow,Pe.rectAreaLights.value=B.state.rectArea,Pe.ltc_1.value=B.state.rectAreaLTC1,Pe.ltc_2.value=B.state.rectAreaLTC2,Pe.pointLights.value=B.state.point,Pe.pointLightShadows.value=B.state.pointShadow,Pe.hemisphereLights.value=B.state.hemi,Pe.directionalShadowMap.value=B.state.directionalShadowMap,Pe.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Pe.spotShadowMap.value=B.state.spotShadowMap,Pe.spotLightMatrix.value=B.state.spotLightMatrix,Pe.spotLightMap.value=B.state.spotLightMap,Pe.pointShadowMap.value=B.state.pointShadowMap,Pe.pointShadowMatrix.value=B.state.pointShadowMatrix),N.currentProgram=Fe,N.uniformsList=null,Fe}function Bs(O){if(O.uniformsList===null){let fe=O.currentProgram.getUniforms();O.uniformsList=So.seqWithValue(fe.seq,O.uniforms)}return O.uniformsList}function br(O,fe){let M=L.get(O);M.outputColorSpace=fe.outputColorSpace,M.batching=fe.batching,M.batchingColor=fe.batchingColor,M.instancing=fe.instancing,M.instancingColor=fe.instancingColor,M.instancingMorph=fe.instancingMorph,M.skinning=fe.skinning,M.morphTargets=fe.morphTargets,M.morphNormals=fe.morphNormals,M.morphColors=fe.morphColors,M.morphTargetsCount=fe.morphTargetsCount,M.numClippingPlanes=fe.numClippingPlanes,M.numIntersection=fe.numClipIntersection,M.vertexAlphas=fe.vertexAlphas,M.vertexTangents=fe.vertexTangents,M.toneMapping=fe.toneMapping}Tt.setAnimationLoop((function(O){bi&&bi(O)})),typeof self<"u"&&Tt.setContext(self),this.setAnimationLoop=function(O){bi=O,at.setAnimationLoop(O),O===null?Tt.stop():Tt.start()},at.addEventListener("sessionstart",Yn),at.addEventListener("sessionend",cn),this.render=function(O,fe){if(fe!==void 0&&fe.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(I===!0)return;if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),fe.parent===null&&fe.matrixWorldAutoUpdate===!0&&fe.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(fe),fe=at.getCamera()),O.isScene===!0&&O.onBeforeRender(b,O,fe,_),g=Re.get(O,x.length),g.init(fe),x.push(g),F.multiplyMatrices(fe.projectionMatrix,fe.matrixWorldInverse),ne.setFromProjectionMatrix(F),P=this.localClippingEnabled,me=_e.init(this.clippingPlanes,P),f=Te.get(O,y.length),f.init(),y.push(f),at.enabled===!0&&at.isPresenting===!0){let j=b.xr.getDepthSensingMesh();j!==null&&zi(j,fe,-1/0,b.sortObjects)}zi(O,fe,0,b.sortObjects),f.finish(),b.sortObjects===!0&&f.sort(de,ae),w=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,w&&Ae.addToRenderList(f,O),this.info.render.frame++,me===!0&&_e.beginShadows();let M=g.state.shadowsArray;Me.render(M,O,fe),me===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();let N=f.opaque,B=f.transmissive;if(g.setupLights(),fe.isArrayCamera){let j=fe.cameras;if(B.length>0)for(let ce=0,ve=j.length;ce<ve;ce++)Si(N,B,O,j[ce]);w&&Ae.render(O);for(let ce=0,ve=j.length;ce<ve;ce++){let ye=j[ce];wi(f,O,ye,ye.viewport)}}else B.length>0&&Si(N,B,O,fe),w&&Ae.render(O),wi(f,O,fe);_!==null&&V===0&&(Z.updateMultisampleRenderTarget(_),Z.updateRenderTargetMipmap(_)),O.isScene===!0&&O.onAfterRender(b,O,fe),it.resetDefaultState(),D=-1,k=null,x.pop(),x.length>0?(g=x[x.length-1],me===!0&&_e.setGlobalState(b.clippingPlanes,g.state.camera)):g=null,y.pop(),f=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return _},this.setRenderTargetTextures=function(O,fe,M){L.get(O.texture).__webglTexture=fe,L.get(O.depthTexture).__webglTexture=M;let N=L.get(O);N.__hasExternalTextures=!0,N.__autoAllocateDepthBuffer=M===void 0,N.__autoAllocateDepthBuffer||G.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),N.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(O,fe){let M=L.get(O);M.__webglFramebuffer=fe,M.__useDefaultFramebuffer=fe===void 0};let Nc=K.createFramebuffer();this.setRenderTarget=function(O,fe=0,M=0){_=O,E=fe,V=M;let N=!0,B=null,j=!1,ce=!1;if(O){let ve=L.get(O);if(ve.__useDefaultFramebuffer!==void 0)q.bindFramebuffer(K.FRAMEBUFFER,null),N=!1;else if(ve.__webglFramebuffer===void 0)Z.setupRenderTarget(O);else if(ve.__hasExternalTextures)Z.rebindTextures(O,L.get(O.texture).__webglTexture,L.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let Fe=O.depthTexture;if(ve.__boundDepthTexture!==Fe){if(Fe!==null&&L.has(Fe)&&(O.width!==Fe.image.width||O.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(O)}}let ye=O.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(ce=!0);let Ce=L.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(B=Array.isArray(Ce[fe])?Ce[fe][M]:Ce[fe],j=!0):B=O.samples>0&&Z.useMultisampledRTT(O)===!1?L.get(O).__webglMultisampledFramebuffer:Array.isArray(Ce)?Ce[M]:Ce,R.copy(O.viewport),H.copy(O.scissor),X=O.scissorTest}else R.copy($).multiplyScalar(re).floor(),H.copy(ee).multiplyScalar(re).floor(),X=pe;if(M!==0&&(B=Nc),q.bindFramebuffer(K.FRAMEBUFFER,B)&&N&&q.drawBuffers(O,B),q.viewport(R),q.scissor(H),q.setScissorTest(X),j){let ve=L.get(O.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ve.__webglTexture,M)}else if(ce){let ve=L.get(O.texture),ye=fe;K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,ve.__webglTexture,M,ye)}else if(O!==null&&M!==0){let ve=L.get(O.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,ve.__webglTexture,M)}D=-1},this.readRenderTargetPixels=function(O,fe,M,N,B,j,ce){if(!O||!O.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=L.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&ce!==void 0&&(ve=ve[ce]),ve){q.bindFramebuffer(K.FRAMEBUFFER,ve);try{let ye=O.texture,Ce=ye.format,Fe=ye.type;if(!se.textureFormatReadable(Ce))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!se.textureTypeReadable(Fe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");fe>=0&&fe<=O.width-N&&M>=0&&M<=O.height-B&&K.readPixels(fe,M,N,B,He.convert(Ce),He.convert(Fe),j)}finally{let ye=_!==null?L.get(_).__webglFramebuffer:null;q.bindFramebuffer(K.FRAMEBUFFER,ye)}}},this.readRenderTargetPixelsAsync=async function(O,fe,M,N,B,j,ce){if(!O||!O.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=L.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&ce!==void 0&&(ve=ve[ce]),ve){let ye=O.texture,Ce=ye.format,Fe=ye.type;if(!se.textureFormatReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!se.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(fe>=0&&fe<=O.width-N&&M>=0&&M<=O.height-B){q.bindFramebuffer(K.FRAMEBUFFER,ve);let Pe=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,Pe),K.bufferData(K.PIXEL_PACK_BUFFER,j.byteLength,K.STREAM_READ),K.readPixels(fe,M,N,B,He.convert(Ce),He.convert(Fe),0);let Ve=_!==null?L.get(_).__webglFramebuffer:null;q.bindFramebuffer(K.FRAMEBUFFER,Ve);let Oe=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await mg(K,Oe,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,Pe),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,j),K.deleteBuffer(Pe),K.deleteSync(Oe),j}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(O,fe=null,M=0){O.isTexture!==!0&&(hs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),fe=arguments[0]||null,O=arguments[1]);let N=Math.pow(2,-M),B=Math.floor(O.image.width*N),j=Math.floor(O.image.height*N),ce=fe!==null?fe.x:0,ve=fe!==null?fe.y:0;Z.setTexture2D(O,0),K.copyTexSubImage2D(K.TEXTURE_2D,M,0,0,ce,ve,B,j),q.unbindTexture()};let Bc=K.createFramebuffer(),sd=K.createFramebuffer();this.copyTextureToTexture=function(O,fe,M=null,N=null,B=0,j=null){let ce,ve,ye,Ce,Fe,Pe,Ve,Oe,st;O.isTexture!==!0&&(hs("WebGLRenderer: copyTextureToTexture function signature has changed."),N=arguments[0]||null,O=arguments[1],fe=arguments[2],j=arguments[3]||0,M=null),j===null&&(B!==0?(hs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),j=B,B=0):j=0);let Ye=O.isCompressedTexture?O.mipmaps[j]:O.image;if(M!==null)ce=M.max.x-M.min.x,ve=M.max.y-M.min.y,ye=M.isBox3?M.max.z-M.min.z:1,Ce=M.min.x,Fe=M.min.y,Pe=M.isBox3?M.min.z:0;else{let wr=Math.pow(2,-B);ce=Math.floor(Ye.width*wr),ve=Math.floor(Ye.height*wr),ye=O.isDataArrayTexture?Ye.depth:O.isData3DTexture?Math.floor(Ye.depth*wr):1,Ce=0,Fe=0,Pe=0}N!==null?(Ve=N.x,Oe=N.y,st=N.z):(Ve=0,Oe=0,st=0);let pt=He.convert(fe.format),_t=He.convert(fe.type),Zt;fe.isData3DTexture?(Z.setTexture3D(fe,0),Zt=K.TEXTURE_3D):fe.isDataArrayTexture||fe.isCompressedArrayTexture?(Z.setTexture2DArray(fe,0),Zt=K.TEXTURE_2D_ARRAY):(Z.setTexture2D(fe,0),Zt=K.TEXTURE_2D),K.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,fe.flipY),K.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,fe.premultiplyAlpha),K.pixelStorei(K.UNPACK_ALIGNMENT,fe.unpackAlignment);let Fn=K.getParameter(K.UNPACK_ROW_LENGTH),yt=K.getParameter(K.UNPACK_IMAGE_HEIGHT),dt=K.getParameter(K.UNPACK_SKIP_PIXELS),Qi=K.getParameter(K.UNPACK_SKIP_ROWS),od=K.getParameter(K.UNPACK_SKIP_IMAGES);K.pixelStorei(K.UNPACK_ROW_LENGTH,Ye.width),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Ye.height),K.pixelStorei(K.UNPACK_SKIP_PIXELS,Ce),K.pixelStorei(K.UNPACK_SKIP_ROWS,Fe),K.pixelStorei(K.UNPACK_SKIP_IMAGES,Pe);let Oc=O.isDataArrayTexture||O.isData3DTexture,ma=fe.isDataArrayTexture||fe.isData3DTexture;if(O.isDepthTexture){let wr=L.get(O),Os=L.get(fe),Vr=L.get(wr.__renderTarget),ld=L.get(Os.__renderTarget);q.bindFramebuffer(K.READ_FRAMEBUFFER,Vr.__webglFramebuffer),q.bindFramebuffer(K.DRAW_FRAMEBUFFER,ld.__webglFramebuffer);for(let ks=0;ks<ye;ks++)Oc&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,L.get(O).__webglTexture,B,Pe+ks),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,L.get(fe).__webglTexture,j,st+ks)),K.blitFramebuffer(Ce,Fe,ce,ve,Ve,Oe,ce,ve,K.DEPTH_BUFFER_BIT,K.NEAREST);q.bindFramebuffer(K.READ_FRAMEBUFFER,null),q.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(B!==0||O.isRenderTargetTexture||L.has(O)){let wr=L.get(O),Os=L.get(fe);q.bindFramebuffer(K.READ_FRAMEBUFFER,Bc),q.bindFramebuffer(K.DRAW_FRAMEBUFFER,sd);for(let Vr=0;Vr<ye;Vr++)Oc?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,wr.__webglTexture,B,Pe+Vr):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,wr.__webglTexture,B),ma?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Os.__webglTexture,j,st+Vr):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Os.__webglTexture,j),B!==0?K.blitFramebuffer(Ce,Fe,ce,ve,Ve,Oe,ce,ve,K.COLOR_BUFFER_BIT,K.NEAREST):ma?K.copyTexSubImage3D(Zt,j,Ve,Oe,st+Vr,Ce,Fe,ce,ve):K.copyTexSubImage2D(Zt,j,Ve,Oe,Ce,Fe,ce,ve);q.bindFramebuffer(K.READ_FRAMEBUFFER,null),q.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else ma?O.isDataTexture||O.isData3DTexture?K.texSubImage3D(Zt,j,Ve,Oe,st,ce,ve,ye,pt,_t,Ye.data):fe.isCompressedArrayTexture?K.compressedTexSubImage3D(Zt,j,Ve,Oe,st,ce,ve,ye,pt,Ye.data):K.texSubImage3D(Zt,j,Ve,Oe,st,ce,ve,ye,pt,_t,Ye):O.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,j,Ve,Oe,ce,ve,pt,_t,Ye.data):O.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,j,Ve,Oe,Ye.width,Ye.height,pt,Ye.data):K.texSubImage2D(K.TEXTURE_2D,j,Ve,Oe,ce,ve,pt,_t,Ye);K.pixelStorei(K.UNPACK_ROW_LENGTH,Fn),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,yt),K.pixelStorei(K.UNPACK_SKIP_PIXELS,dt),K.pixelStorei(K.UNPACK_SKIP_ROWS,Qi),K.pixelStorei(K.UNPACK_SKIP_IMAGES,od),j===0&&fe.generateMipmaps&&K.generateMipmap(Zt),q.unbindTexture()},this.copyTextureToTexture3D=function(O,fe,M=null,N=null,B=0){return O.isTexture!==!0&&(hs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),M=arguments[0]||null,N=arguments[1]||null,O=arguments[2],fe=arguments[3],B=arguments[4]||0),hs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(O,fe,M,N,B)},this.initRenderTarget=function(O){L.get(O).__webglFramebuffer===void 0&&Z.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?Z.setTextureCube(O,0):O.isData3DTexture?Z.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?Z.setTexture2DArray(O,0):Z.setTexture2D(O,0),q.unbindTexture()},this.resetState=function(){E=0,V=0,_=null,q.reset(),it.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ts}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}};var U_=-3.75,Ao={x:1,y:1,z:0,w:0},bu={x:0,y:1,z:0},z_={anello:{value:Ao},alba:{value:bu}};for(let n of["standard","physical"])Object.assign(qi[n].uniforms,z_);var tc=ft,F_=`uniform vec4 anello;uniform vec3 alba;
float alSole(vec3 p){if(anello.w<.5)return 1.;float l=length(alba.xz);vec2 q=(p.xz-vec2(0.,${U_}))/anello.xy,d=alba.xz/l/anello.xy;float a=dot(d,d),b=dot(q,d),c=dot(q,q)-1.,t=(-b+sqrt(max(0.,b*b-a*c)))/a;return smoothstep(-.4,.4,p.y+t*alba.y/l-anello.z);}
`;tc.lights_pars_begin=F_+tc.lights_pars_begin;var lf="getDirectionalLightInfo( directionalLight, directLight );";tc.lights_fragment_begin.includes(lf)||console.error("ring: directional light not found");tc.lights_fragment_begin=tc.lights_fragment_begin.replace(lf,lf+`
		#if UNROLLED_LOOP_INDEX == 0
		if(anello.w>.5)directLight.color*=alSole((vec4(-vViewPosition,0.)*viewMatrix).xyz+cameraPosition);
		#endif`);function Kg(n){Ao.w=n?.anello&&n.sole?1:0,Ao.w&&([Ao.x,Ao.y,Ao.z]=n.anello,[bu.x,bu.y,bu.z]=n.sole)}var N_=[.0091,.0097,.009,.0073];async function Qg(n=new URL("./arm/",import.meta.url).href){let[e,t]=await Promise.all([fetch(n+"arm.json?v=41").then(u=>u.json()),fetch(n+"arm.bin?v=59dbce27").then(kc)]),i=e.vertexCount,r=e.parts,a=(u,d,p)=>new d(t,r[u].offset,u==="index"?e.indexCount:i*p),s=new as,o=(u,d)=>new Promise((p,m)=>s.load(n+u,v=>{v.colorSpace=d?hn:ia,v.anisotropy=8,(v.image.decode?v.image.decode().catch(()=>{}):Promise.resolve()).then(()=>p(v))},void 0,m)),[c,l,h]=await Promise.all([o("skin.webp?v=41",!0),o("normal.webp?v=41",!1),o("rm.webp?v=41",!1)]);return{meta:e,pos:a("position",Float32Array,3),nrm:a("normal",Int8Array,4),uv:a("uv",Float32Array,2),si:a("skinIndex",Uint8Array,4),sw:a("skinWeight",Uint8Array,4),idx:a("index",Uint16Array,1),albedo:c,normal:l,rm:h}}var cf=8,hf=.043;function ev(n){let e=[],t=[],i=new z,r=new z,a=new z(0,1,0),s=new ct,o=new z;for(let l=0;l<cf;l++)if(t.push(new Ue),l){let h=new On;n.add(h),e.push(h)}function c(l,h){i.copy(l).applyQuaternion(s.copy(h).invert()).normalize();for(let u=0;u<cf;u++){let d=u/cf;r.copy(i).lerp(a,d).normalize(),s.setFromUnitVectors(a,r),o.copy(i).multiplyScalar(-hf*(1-d)*(1-d)).addScaledVector(a,hf*d*d).addScaledVector(r,hf*(1-2*d)),t[u].makeRotationFromQuaternion(s).setPosition(o),u&&(e[u-1].position.copy(o),e[u-1].quaternion.copy(s))}}return{nodes:e,matrices:t,update:c}}function tv(n,e){let t=n.meta.vertexCount,i=new Float32Array(n.pos),r=new Float32Array(t*3),a=new Uint16Array(t*4),s=new Float32Array(t*4),o=new Uint16Array(n.idx);for(let l=0;l<t;l++)r[3*l]=n.nrm[4*l]/127,r[3*l+1]=n.nrm[4*l+1]/127,r[3*l+2]=n.nrm[4*l+2]/127,e<0&&(i[3*l]=-i[3*l],r[3*l]=-r[3*l]);for(let l=0;l<t*4;l++)a[l]=n.si[l],s[l]=n.sw[l]/255;if(e<0)for(let l=0;l<o.length;l+=3){let h=o[l+1];o[l+1]=o[l+2],o[l+2]=h}let c=new ht;return c.setAttribute("position",new Ze(i,3)),c.setAttribute("normal",new Ze(r,3)),c.setAttribute("uv",new Ze(new Float32Array(n.uv),2)),c.setAttribute("skinIndex",new Ze(a,4)),c.setAttribute("skinWeight",new Ze(s,4)),c.setIndex(new Ze(o,1)),c}function nv(n,e={}){let t=new bt({roughnessMap:n.rm,map:n.albedo,normalMap:n.normal,normalScale:new Se(e.normal??.44,e.normal??.44),roughness:e.roughness??.8,metalness:0,...e.extra||{}});return t.userData.contactBall=new je(0,0,10,0),t.onBeforeCompile=i=>{i.uniforms.contactBall={value:t.userData.contactBall},i.vertexShader=`varying float vAlto;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vAlto=position.y;`),i.fragmentShader=`uniform vec4 contactBall;varying float vAlto;
`+i.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
   float nudo=1.-smoothstep(.196,.222,vAlto);{vec2 g=vMapUv*900.;float n=fract(sin(dot(floor(g),vec2(12.98,78.23)))*43758.5);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.4714,.2162,.1125)*(.97+.06*n),nudo);}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=normalize(mix(normal,nonPerturbedNormal,nudo));`),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
   // Warm grazing response from the existing irradiance, without emissive skin at night.
   float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
   outgoingLight+=reflectedLight.indirectDiffuse*edge*vec3(.51,.25,.13);
   vec3 toBall=contactBall.xyz+vViewPosition;
   float gap=length(toBall)-contactBall.w;
   float facingBall=max(0.,dot(normal,toBall)/max(.001,length(toBall)));
   outgoingLight*=1.-(.16+.27*facingBall)*(1.-smoothstep(.0,.034,gap));
   #include <opaque_fragment>
  `),i.fragmentShader=i.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(clamp(.49+.43*roughnessFactor,.52,.78),.70,nudo);`)},t}function Jg(n,e,t,i){let r=n.meta.rig,a=new z(0,1,0),s=[];return[...r.fingers.map(c=>({pts:c.pts})),{pts:r.thumb,thumb:!0}].forEach((c,l)=>{let h=c.pts.map(m=>new z(e*m[0],m[1]-r.wrist[1],m[2])),u=new ct,d=[];for(let m=0;m<h.length-1;m++){let v=h[m+1].clone().sub(h[m]),f=v.length(),g=new ct().setFromUnitVectors(a,v.clone().normalize()),y=new On;y.quaternion.copy(u.clone().invert().multiply(g)),y.position.copy(m===0?h[0]:new z(0,d[m-1].len,0)),(m===0?t:d[m-1].bone).add(y),d.push({bone:y,len:f}),i.push(y),u=g}let p=!!c.thumb;s.push({base:d[0].bone,pivots:d.map(m=>m.bone),lens:d.map(m=>m.len),thumb:p,spread:p?e*.68:e*[.111,.035,-.054,-.153][l],wide:(p?.0139:N_[l])*.77,anchor:h[0].clone()})}),s}function iv(n,e,t,i,r,a,s){let o=new On,c=new On,l=new On;o.add(c),c.position.copy(i.position),c.add(l),l.position.copy(r.position);let h=[o,c,l],u=new Ar(new ht);u.add(o),Jg(n,e,l,h),u.bind(new Er(h));let d=[t,i,r],p=Jg(n,e,r,d),m=u.skeleton.boneInverses.map(v=>v.clone());for(let v of s.nodes)d.push(v),m.push(m[2].clone());return a.bind(new Er(d,m),new Ue),p}var ot=(n=0,e=0,t=0)=>new z(n,e,t),ji=Math.PI/180,Po=Qt.clamp,gs=(n,e,t)=>Qt.smoothstep(t,n,e),uf=ot(1,0,0),Rr=ot(0,1,0),wT=ot(0,0,1);function Qe(n,e,t=20,i=0,r=.4,a=null){let s=ot(...n).normalize(),o=ot(...e).normalize(),c=s.angleTo(o)/ji,l=a?ot(...a):c>20?s.clone().cross(o):ot(-1,0,0);return l.addScaledVector(s,-l.dot(s)).normalize(),[s.x,s.y,s.z,l.x,l.y,l.z,c,t,i,r]}var At=(n,e,t,i=t)=>({t:n,v:Float64Array.from([...e,...t,...i])}),Eo=[.035,7,0,0,0,.5,0,0,0],Co=Qe([.17,-.98,.06],[.03,-.86,.5],25,-5,.5),ti=(n,e,t,i,r,a=0,s=.055)=>({f:n,t0:e,t1:t,x:i,z:r,yaw:a,h:s}),Ro=[-1,0,0],ra={dig:{keys:[At(-1,Eo,Co),At(-.72,[.1,16,0,0,0,.5,0,0,0],Qe([.2,-.86,.46],[0,-.42,.91],28,4,.45)),At(-.44,[.25,32,0,0,0,.5,0,.02,.12],Qe([.08,-.82,.57],[-.06,-.56,.83],24,6,.6,Ro)),At(-.25,[.27,34,0,0,0,.5,0,.03,.82],Qe([-.12,-.77,.63],[-.14,-.68,.72],2,12,1.2,Ro)),At(-.11,[.245,28,0,0,0,.5,0,.04,1],Qe([-.21,-.62,.76],[-.22,-.57,.79],-8,19,1.5,Ro)),At(0,[.185,20,0,0,0,.5,0,.06,1],Qe([-.24,-.46,.86],[-.25,-.41,.88],-10,20,1.5,Ro)),At(.13,[.09,17,0,0,0,.5,0,.09,1],Qe([-.24,-.1,.97],[-.25,-.05,.97],-10,18,1.5,Ro)),At(.3,[.05,12,0,0,0,.5,0,.07,.8],Qe([-.18,-.08,.98],[-.2,.02,.98],-6,10,1.2,Ro)),At(.52,[.04,9,0,0,0,.5,0,.02,.1],Qe([.1,-.72,.68],[-.08,-.05,1],10,0,.5)),At(.95,Eo,Co)],steps:[ti("L",-.74,-.52,.31,.1,8),ti("R",-.66,-.44,-.31,-.02,-8),ti("L",.34,.58,.17,.04),ti("R",.55,.78,-.17,0)]},set:{keys:[At(-1,Eo,Co),At(-.78,[.045,5,0,0,0,.5,0,0,0],Qe([.2,-.8,.56],[-.1,.1,.99],35,5,.4)),At(-.56,[.07,-1,0,0,0,.5,0,0,0],Qe([.34,-.3,.89],[-.56,.72,.41],40,18,.3)),At(-.34,[.13,-4,0,0,0,.5,0,.01,0],Qe([.4,-.16,.9],[-.6,.74,.31],42,28,.26)),At(-.1,[.165,-5,0,0,0,.5,0,.02,0],Qe([.4,-.07,.91],[-.56,.78,.28],38,36,.26)),At(0,[.13,-3,0,0,0,.5,0,.03,0],Qe([.33,.07,.94],[-.46,.84,.28],36,40,.26)),At(.07,[.06,0,0,0,0,.5,0,.05,0],Qe([.22,.31,.92],[-.34,.87,.35],42,24,.22)),At(.17,[-.02,2,0,0,0,.5,0,.07,0],Qe([.05,.44,.9],[-.22,.9,.37],46,6,.24)),At(.34,[0,4,0,0,0,.5,0,.07,0],Qe([.06,.12,.99],[-.26,.82,.5],46,2,.34)),At(.56,[.03,6,0,0,0,.5,0,.03,0],Qe([.1,-.35,.93],[-.18,.25,.95],42,0,.4)),At(.95,Eo,Co)],steps:[ti("L",-1.16,-1,.19,.02,0,.035),ti("R",-1.02,-.86,-.19,.03,0,.035),ti("L",-.8,-.58,.25,-.03,6),ti("R",-.6,-.38,-.25,.08,-4),ti("L",.42,.64,.17,.02),ti("R",.62,.82,-.17,0)]},spike:{keys:[At(-1.45,Eo,Co),At(-1.18,[.05,6,0,0,0,.5,0,0,0],Qe([.14,-.66,.74],[-.12,.32,.94],40,0,.4)),At(-.88,[.05,0,0,-4,-6,.58,0,0,0],Qe([.16,.2,.97],[-.1,.9,.42],65,8,.3),Qe([.26,.04,.96],[-.26,.94,.22],60,8,.3)),At(-.6,[.07,-5,0,-16,-22,.72,0,-.02,0],Qe([.08,.52,.85],[.02,.8,.6],72,4,.2),Qe([.8,.12,.35],[-.42,.7,.58],28,12,.3)),At(-.34,[.09,-10,0,-24,-30,.62,0,0,0],Qe([.05,.6,.8],[.03,.76,.65],75,0,.18),Qe([.93,.16,-.32],[-.1,.92,-.1],12,22,.25)),At(-.17,[.085,-9,-3,-16,-20,.42,0,.05,0],Qe([.1,.3,.95],[-.02,.55,.84],70,0,.25),Qe([.88,.4,-.05],[.05,.52,-.85],8,30,.2)),At(-.075,[.05,-3,-7,-4,0,.28,0,.09,0],Qe([.18,-.2,.96],[-.12,.3,.95],60,0,.4),Qe([.62,.74,.27],[.02,.9,-.43],6,30,.15)),At(0,[.03,8,-9,4,12,.2,0,.12,0],Qe([.22,-.62,.75],[-.24,.2,.95],45,0,.6),Qe([.44,.76,.47],[.05,.93,.36],4,8,.12)),At(.07,[.035,15,-8,9,22,.16,0,.14,0],Qe([.24,-.8,.55],[-.3,.12,.95],40,0,.7),Qe([.3,.52,.8],[-.06,.58,.81],6,-40,.2)),At(.17,[.05,21,-5,12,30,.14,0,.15,0],Qe([.25,-.88,.4],[-.3,0,.95],40,0,.7),Qe([.1,-.18,.98],[-.3,-.12,.94],8,-38,.35)),At(.32,[.06,20,-2,10,28,.22,0,.13,0],Qe([.25,-.92,.28],[-.22,-.25,.94],35,0,.6),Qe([-.05,-.82,.57],[-.42,-.72,.55],14,-18,.45)),At(.62,[.045,11,0,4,8,.45,0,.04,0],Qe([.2,-.96,.16],[-.06,-.7,.71],28,-3,.5),Qe([.1,-.97,.22],[-.1,-.84,.53],22,-5,.5)),At(1.05,Eo,Co)],steps:[ti("R",-1.12,-.86,-.17,-.16,-14),ti("L",-.62,-.26,.13,.4,2,.07),ti("R",.13,.44,-.17,.3,0,.075),ti("L",.52,.76,.17,.1),ti("R",.78,1,-.17,0),ti("L",.98,1.18,.17,0)]}};ra.spikeIo={steps:ra.spike.steps,keys:ra.spike.keys.map(n=>({t:n.t,v:n.v.slice()}))};{let n=ra.spikeIo.keys,e=i=>n.find(r=>r.t===i).v,t=(i,r,a,s,o)=>{let c=e(i);c[3]=r,c[4]=a,s&&c.set(s,9),o&&c.set(o,19)};t(-.88,-1,-2,Qe([.2,.14,.97],[-.12,.9,.42],60,8,.3),Qe([.46,.02,.89],[-.32,.93,.2],45,10,.3)),t(-.6,-3,-4,Qe([.22,.4,.89],[-.06,.88,.47],66,4,.22),Qe([.52,.2,.83],[-.28,.95,.12],26,14,.3)),t(-.34,-4,-5,Qe([.22,.46,.86],[-.02,.86,.51],68,0,.2),Qe([.42,.42,.8],[-.14,.96,-.24],12,22,.25)),t(-.17,-3,-3,Qe([.2,.22,.95],[-.06,.62,.78],66,0,.25),Qe([.4,.58,.71],[-.02,.68,-.73],8,30,.2));for(let[i,r,a]of[[.07,12,14],[.17,12,15],[.32,12,13],[.62,9,5]]){let s=e(i);s[1]=r,s[4]=a}t(-.075,1,4,null,Qe([.43,.72,.54],[.02,.95,-.3],6,26,.15))}var hr=29,Su=9,sv=10;for(let n of Object.values(ra)){let e=n.keys,t=e.length;n.m=e.map(()=>new Float64Array(hr));for(let i=0;i<hr;i++){let r=[];for(let a=0;a<t-1;a++)r.push((e[a+1].v[i]-e[a].v[i])/(e[a+1].t-e[a].t));for(let a=1;a<t-1;a++){let s=r[a-1],o=r[a];if(s*o<=0)continue;let c=e[a].t-e[a-1].t,l=e[a+1].t-e[a].t,h=2*l+c,u=l+2*c;n.m[a][i]=(h+u)/(h/s+u/o)}}n.start=e[0].t,n.end=e[t-1].t}function pf(n,e,t){let i=ra[n],r=i.keys;e=Po(e,i.start,i.end);let a=0;for(;a<r.length-2&&e>r[a+1].t;)a++;let s=r[a+1].t-r[a].t,o=(e-r[a].t)/s,c=o*o,l=c*o,h=2*l-3*c+1,u=l-2*c+o,d=-2*l+3*c,p=l-c;for(let m=0;m<hr;m++)t[m]=h*r[a].v[m]+u*s*i.m[a][m]+d*r[a+1].v[m]+p*s*i.m[a+1][m];return t}var ff=class{constructor(e=!1){this.io=e,this.out=new Float64Array(hr),this.off=new Float64Array(hr),this.a=new Float64Array(hr),this.b=new Float64Array(hr),this.fresh=!0}raw(e,t,i,r){let a=c=>this.io&&c==="spike"?"spikeIo":c;pf(a(e),t,this.a),pf(a(i),-r,this.b);let s=ra[i],o=gs(s.start,s.start+.3,-r);for(let c=0;c<hr;c++)this.a[c]+=(this.b[c]-this.a[c])*o;return this.a}cut(e,t,i,r){let a=this.raw(e,t,i,r);for(let s=0;s<hr;s++)this.off[s]=this.fresh?0:this.out[s]-a[s];this.fresh=!1}update(e,t,i,r,a){let s=this.prev;s&&(s.last!==t||s.next!==r||i<s.tl-1e-6||Math.abs(a-(s.tn-e))>.03&&Math.min(a,s.tn)<2)&&(this.cut(t,i,r,a),this.rate=i<.03?22:7),this.prev={last:t,next:r,tl:i,tn:a};let o=this.raw(t,i,r,a),c=Math.exp(-e*(this.rate??22));for(let l=0;l<hr;l++)this.off[l]*=c,this.out[l]=o[l]+this.off[l];return this.fresh=!1,this.out}},An=ot(),za=ot(),kn=ot(),nc=new ct,B_=new Ue,O_=()=>({u:ot(),h:ot(),f:ot(),g:ot(),n:ot(),shoulder:ot(),elbow:ot(),wrist:ot(),curl:.4,pron:0,ext:0});function k_(n,e,t,i,r,a,s){let o=e>0?Su:Su+sv;return s.u.set(n[o]*e,n[o+1],n[o+2]).normalize(),s.h.set(n[o+3],n[o+4]*e,n[o+5]*e),s.u.applyAxisAngle(Rr,a),s.h.applyAxisAngle(Rr,a),s.h.addScaledVector(s.u,-s.h.dot(s.u)).normalize(),s.f.copy(s.u).applyAxisAngle(s.h,n[o+6]*ji),s.pron=n[o+7],s.ext=n[o+8],s.curl=n[o+9],s.shoulder.copy(t),s.elbow.copy(t).addScaledVector(s.u,i),s.wrist.copy(s.elbow).addScaledVector(s.f,r),ov(s,e),s}function ov(n,e){n.n.copy(n.h).multiplyScalar(e).applyAxisAngle(n.f,e*n.pron*ji),An.crossVectors(n.f,za.copy(n.n).negate()).normalize(),n.g.copy(n.f).applyAxisAngle(An,n.ext*ji),n.n.applyAxisAngle(An,n.ext*ji)}function mf(n,e,t,i,r){An.copy(t).sub(n.shoulder);let a=Po(An.length(),Math.abs(i-r)+.02,(i+r)*.9985);An.normalize();let s=(i*i-r*r+a*a)/(2*a),o=Math.sqrt(Math.max(0,i*i-s*s));kn.copy(n.h).addScaledVector(An,-n.h.dot(An)).normalize(),za.crossVectors(An,kn).normalize(),n.elbow.copy(n.shoulder).addScaledVector(An,s).addScaledVector(za,o),n.wrist.copy(n.shoulder).addScaledVector(An,a),n.u.copy(n.elbow).sub(n.shoulder).normalize(),n.f.copy(n.wrist).sub(n.elbow).normalize(),kn.crossVectors(n.u,n.f),kn.lengthSq()>.004?(kn.normalize(),kn.dot(n.h)<0&&kn.negate(),n.h.copy(kn)):n.h.addScaledVector(n.f,-n.h.dot(n.f)).normalize(),ov(n,e)}function rv(n,e,t,i,r,a,s=!1){if(t<.01)return;let o=ot(1,0,0).applyAxisAngle(Rr,a),c=(s?n.wrist.clone().add(e.wrist):n.shoulder.clone().add(e.shoulder)).multiplyScalar(.5).dot(o);for(let[l,h]of[[n,1],[e,-1]]){let u=l.wrist.clone().sub(l.shoulder),d=u.length(),p=Po(c+h*.034-l.shoulder.dot(o),-d*.9,d*.9),m=u.clone().addScaledVector(o,-u.dot(o)).normalize(),v=o.clone().multiplyScalar(p).addScaledVector(m,Math.sqrt(d*d-p*p));mf(l,h,u.lerp(v,t).setLength(d).add(l.shoulder),i,r)}}function df(n,e,t,i,r=ot()){if(n==="spike")return r.copy(t.wrist).addScaledVector(t.g,.085).addScaledVector(t.n,i+.022);if(r.copy(e.wrist).add(t.wrist).multiplyScalar(.5),n==="dig"){let a=e.f.clone().add(t.f).normalize(),s=Rr.clone().addScaledVector(a,-a.y).normalize();return r.addScaledVector(a,-.073).addScaledVector(s,i+.04)}for(let a of[e,t])r.addScaledVector(a.g,.045).addScaledVector(a.n,.01);return r.add(An.set(0,i*.5,i*.42))}var gf=(n,e,t)=>n==="set"?Math.max(gs(-.48,-.04,-t),0):n==="spike"?gs(-.115,0,-t):gs(-.17,-.01,-t),Lo=(n,e,t)=>(An.copy(e).addScaledVector(n,-e.dot(n)).normalize(),za.crossVectors(n,An),t.setFromRotationMatrix(B_.makeBasis(n,An,za))),wu=["hips","spine","chest","head","upL","upTL","foreL","foreTL","handL","upR","upTR","foreR","foreTR","handR","thighL","shinL","footL","thighR","shinR","footR"],av=[-1,0,1,2,2,4,5,6,7,2,9,10,11,12,0,14,15,0,17,18],ic=class{constructor(e,t,i,r=null){this.H=i,this.corrL=ot(),this.corrR=ot(),this.onStep=null;let a=t.joints,s=h=>ot(...h),o=(h,u)=>s(h).add(s(u)).multiplyScalar(.5),c=[ot(0,.52,-.012),ot(0,.585,-.012),ot(0,.69,-.018),ot(0,.845,-.01)];for(let h of["L","R"]){let u=a[h];c.push(s(u.shoulder),o(u.shoulder,u.elbow),s(u.elbow),o(u.elbow,u.wrist),s(u.wrist))}for(let h of["L","R"]){let u=a[h];c.push(s(u.hip),s(u.knee),s(u.ankle))}this.rest=c,this.J=a,this.root=new _n,this.root.scale.setScalar(i),e.add(this.root),this.bones=wu.map(h=>{let u=new On;return u.name=h,u}),this.bones.forEach((h,u)=>{h.position.copy(c[u]);let d=av[u];d>=0&&(h.position.sub(c[d]),this.bones[d].add(h))}),this.root.add(this.bones[0]),this.skeleton=new Er(this.bones,c.map(h=>new Ue().makeTranslation(-h.x,-h.y,-h.z))),this.base=this.bones.map(h=>h.position.clone()),this.W=wu.map(()=>new ct),this.P=wu.map(()=>ot()),r?.half&&(this.base[4].x=r.half/i,this.base[9].x=-r.half/i),this.med=r?.half?.017:.008,this.face=0,this.faceT=0;let l=(h,u)=>Lo(h,u,new ct).invert();this.side={};for(let[h,u]of[["L",1],["R",-1]]){let d=a[h],p=s(d.shoulder),m=s(d.elbow),v=s(d.wrist),f=s(d.hand),g=s(d.hip),y=s(d.knee),x=s(d.ankle),b={u:m.clone().sub(p).normalize(),f:v.clone().sub(m).normalize(),g:f.clone().sub(v).normalize(),t:y.clone().sub(g).normalize(),s:x.clone().sub(y).normalize()},I=ot(-1,0,0);this.side[h]={s:u,lu:r?r.lu:p.distanceTo(m)*i,lf:r?r.lf:m.distanceTo(v)*i,lt:g.distanceTo(y)*i,ls:y.distanceTo(x)*i,iu:l(b.u,I),iff:l(b.f,I),ig:l(b.g,ot(-u,0,0)),it:l(b.t,uf),is:l(b.s,uf),du:b.u,arm:O_(),foot:{p:ot(u*.17,0,0),a:ot(u*.17,0,0),b:ot(u*.17,0,0),yaw:0,y0:0,y1:0,k:1,h:0,lift:0,id:"",goal:{x:u*.17,z:0,yaw:0},tm:0,len:.2},rx:x.x*i,rz:x.z*i}}this.mover=new ff(!!r),this.hip=ot(0,0,0),this.anchor=ot(),this.air=0,this.headY=0,this.headP=0,this.lean=0}begin(e,t,i,r,a){e.a.copy(e.p),e.a.y=0,e.b.copy(t),e.y0=e.yaw,e.y1=i,e.h=a,e.tm=0,e.len=r,e.k=0,e.dist=e.a.distanceTo(t)}feet(e,t,i,r,a,s,o,c,l=0){this.face+=(this.faceT-this.face)*(1-Math.exp(-e*5));let h=(f,g)=>g.set(f.x,0,f.z).applyAxisAngle(Rr,this.face).add(za.set(c,0,l)),u=s>.95&&i>.3?1.35:1;for(let[f,g,y,x]of[[t,i,r,!1],[a,-s,o,!0]])for(let[b,I]of ra[f].steps.entries()){if(x!==I.t0<0||g<I.t0||g>I.t1)continue;let E=this.side[I.f].foot,V=y+":"+b;if(E.id===V)continue;E.id=V,E.goal={x:I.x,z:I.z,yaw:I.yaw*ji};let _=h(E.goal,ot()),D=E.p.distanceTo(_);this.begin(E,_,E.goal.yaw+this.face,Math.max(I.t1-g,.13+D*.22),Math.max(.022,Math.min(I.h,.03+D*.16)))}let{L:d,R:p}=this.side,m=d.foot,v=p.foot;if(m.k>=1&&v.k>=1){let f=[m,v].map(y=>{let x=h(y.goal,ot()).sub(y.p);return x.y=0,x}),g=f[0].clone().add(f[1]);if(Math.max(f[0].length(),f[1].length())>.085){let y=f[0].length()>f[1].length()+.05?0:f[1].length()>f[0].length()+.05?1:g.x>0?0:1,x=[m,v][y],b=f[y].clampLength(0,this.run?1.05:.6),I=b.length();this.begin(x,b.add(x.p),x.goal.yaw+this.face,this.run?.115+I*.105:(.14+I*.25)*u,.02+I*.07)}}for(let f of["L","R"]){let g=this.side[f].foot;if(g.k<1){g.tm+=e,g.k=Po(g.tm/g.len,0,1),g.k<.7&&g.id&&g.dist<.6&&g.b.lerp(h(g.goal,kn),1-Math.exp(-e*14));let y=g.k*g.k*(3-2*g.k);g.p.lerpVectors(g.a,g.b,y),g.p.y=Math.sin(Math.PI*g.k)*g.h,g.yaw=g.y0+(g.y1-g.y0)*y,g.lift=Math.sin(Math.PI*Math.min(1,g.k*1.5))*Math.min(.6,.12+g.h*8),g.k>=1&&(g.p.y=0,g.lift=0,this.onStep?.(f==="L"?1:-1,Math.min(1,.35+g.dist*1.3)))}}}pose(e,t,i,r,a){let{bones:s,W:o,P:c,H:l,side:h,base:u}=this,d=Object.fromEntries(wu.map((ae,$)=>[ae,$])),p=h.L.foot,m=h.R.foot,v=e[0],f=e[1]*ji,g=e[2]*ji,y=e[3]*ji+this.face,x=e[4]*ji,b=e[5],I=ot(e[6],0,e[7]-Math.sin(Math.max(0,f))*.15-Math.max(0,v-.035)*.42).applyAxisAngle(Rr,this.face),E=p.p.x+(m.p.x-p.p.x)*b+I.x,V=p.p.z+(m.p.z-p.p.z)*b+I.z,_=t>=1?1:1-Math.exp(-t*17);this.hip.x+=(E-this.hip.x)*_,this.hip.z+=(V-this.hip.z)*_;let D=this.rest[0].y*l-v,k=new xn(0,0,0,"YXZ");o[0].setFromEuler(k.set(f*.35,y,g*.4)),o[1].setFromEuler(k.set(f*.7,y+x*.5,g*.7)),o[2].setFromEuler(k.set(f,y+x,g)),c[0].set(this.hip.x,D,this.hip.z);let R=(ae,$)=>c[ae].copy(u[ae]).multiplyScalar(l).applyQuaternion(o[$]).add(c[$]);R(1,0),R(2,1),R(3,2),kn.copy(i).sub(c[3]);let H=this.face+Po(Math.atan2(kn.x,Math.max(.15,kn.z))-this.face,-1,1),X=Po(-Math.atan2(kn.y-.1,Math.hypot(kn.x,kn.z)),-.85,.55),Y=t>=1?1:1-Math.exp(-t*11);this.headY+=(H-this.headY)*Y,this.headP+=(X-this.headP)*Y,o[3].setFromEuler(k.set(this.headP*.9,this.headY*.85,g*.3));let J=y+x;for(let ae of["L","R"]){let $=h[ae],ee=d["up"+ae],pe=$.s>0?Su:Su+sv,ne=gs(-.3,.8,e[pe+1]),me=gs(.3,1,e[pe+2]);s[ee].position.copy(u[ee]).add(kn.set(-$.s*(this.med*ne+.022*e[8]),.026*ne,.016*me+.02*e[8])),c[ee].copy(s[ee].position).multiplyScalar(l).applyQuaternion(o[2]).add(c[2]),k_(e,$.s,c[ee],$.lu,$.lf,J,$.arm)}let te=h.L.arm,ue=h.R.arm,re=h.L.lu,de=h.L.lf;rv(te,ue,e[8],re,de,J);{let ae=ot();r&&a>0&&ae.copy(r.p).sub(df(r.act,te,ue,r.r,ot())).clampLength(0,.4).multiplyScalar(a);let $=t>=1||this.snap?1:1-Math.exp(-t*42);this.snap=!1;let ee=ae.clone(),pe=ae;if(r?.act==="spike"&&ee.set(0,0,0),r?.act==="set"&&a>0)for(let[ne,me,P]of[[te,1,ee],[ue,-1,pe]])P.set(me*r.r*.7,-r.r*.5,-r.r*.42).add(r.p).sub(ne.wrist).addScaledVector(ne.g,-.09).addScaledVector(ne.n,-.02).clampLength(0,.4).multiplyScalar(a);this.corrR.lerp(pe,$),this.corrL.lerp(ee,$);for(let[ne,me,P]of[[te,1,this.corrL],[ue,-1,this.corrR]])if(P.lengthSq()>1e-7){let A=ne.wrist.clone().sub(ne.shoulder),F=A.length(),W=A.clone().add(P),U=W.length();mf(ne,me,W.setLength(U+(F-U)*Math.min(1,e[8])).add(ne.shoulder),re,de)}if(r&&a>.6&&r.act!=="set")for(let ne=0;ne<4;ne++){let me=r.p.clone().sub(df(r.act,te,ue,r.r,ot())).clampLength(0,.25).multiplyScalar(gs(.6,1,a));if(r.act==="dig"){let P=te.wrist.clone().add(ue.wrist).sub(te.shoulder).sub(ue.shoulder).normalize();me.addScaledVector(P,-me.dot(P))}if(me.lengthSq()<1e-6)break;for(let[P,A]of r.act==="spike"?[[ue,-1]]:[[te,1],[ue,-1]]){let F=P.wrist.clone().sub(P.shoulder),W=F.length(),U=F.add(me),C=U.length();mf(P,A,U.setLength(C+(W-C)*Math.min(1,e[8])).add(P.shoulder),re,de)}}e[8]>.01&&rv(te,ue,Math.min(1,e[8]),re,de,J,!0)}for(let ae of["L","R"]){let $=h[ae],ee=$.arm,pe=d["up"+ae],ne=Lo(ee.u,ee.h,new ct).multiply($.iu),me=ot($.s,0,0),P=new ct().setFromUnitVectors(me,ee.u).multiply(nc.setFromUnitVectors($.du,me));o[pe].copy(P).slerp(ne,.55),kn.copy($.du).applyQuaternion(o[pe]),o[pe].premultiply(nc.setFromUnitVectors(kn,ee.u)),o[pe+1].copy(ne);let A=Lo(ee.f,ee.h,new ct).multiply($.iff);o[pe+2].copy(A),o[pe+3].copy(nc.setFromAxisAngle(ee.f,$.s*ee.pron*ji*.6)).multiply(A),o[pe+4].copy(Lo(ee.g,ee.n,new ct).multiply($.ig))}for(let ae of["L","R"]){let $=h[ae],ee=$.foot,pe=d["thigh"+ae],ne=new ct().setFromAxisAngle(Rr,ee.yaw),me=.066*l,P=.047*l;c[pe].copy(u[pe]).multiplyScalar(l).applyQuaternion(o[0]).add(c[0]);let A=ee.p.clone();this.air>0&&A.add(za.set(0,this.air*(ae==="R"?.24:.13),-this.air*(ae==="R"?.36:.2)).applyAxisAngle(Rr,this.face));let F=ee.lift,W=($.lt+$.ls)*.993,U=ot();for(let Z=0;Z<56&&(U.set(0,P*Math.cos(F)+me*Math.sin(F),me+P*Math.sin(F)-me*Math.cos(F)).applyQuaternion(ne).add(A),U.z+=$.rz*.4,!(U.distanceTo(c[pe])<=W));Z++)F+=.02;let C=ee.smooth??F;ee.smooth=C+(F-C)*(t>=1?1:1-Math.exp(-t*26)),F=ee.smooth+this.air*(ae==="R"?.85:.6),U.set(0,P*Math.cos(F)+me*Math.sin(F),me+P*Math.sin(F)-me*Math.cos(F)).applyQuaternion(ne).add(A),U.z+=$.rz*.4,An.copy(U).sub(c[pe]);let w=Math.min(An.length(),W);An.normalize();let T=An.clone(),G=($.lt**2-$.ls**2+w*w)/(2*w),se=Math.sqrt(Math.max(0,$.lt**2-G*G)),q=ot($.s*.16,0,1).applyAxisAngle(Rr,(ee.yaw+y)*.5);q.addScaledVector(T,-q.dot(T)).normalize();let S=c[pe].clone().addScaledVector(T,G).addScaledVector(q,se),L=q.clone().cross(T).normalize();o[pe].copy(Lo(S.clone().sub(c[pe]).normalize(),L,new ct).multiply($.it)),o[pe+1].copy(Lo(U.clone().sub(S).normalize(),L,new ct).multiply($.is)),o[pe+2].copy(ne).multiply(nc.setFromAxisAngle(uf,F))}s[0].position.copy(c[0]).divideScalar(l);for(let ae=0;ae<s.length;ae++){let $=av[ae];$<0?s[ae].quaternion.copy(o[ae]):s[ae].quaternion.copy(nc.copy(o[$]).invert()).multiply(o[ae])}}predict(e,t,i,r){let a=this.air;this.air=0;let s=this.corrL.clone(),o=this.corrR.clone(),c=this.face;this.face=this.faceT;let l={},h=this.hip.clone(),u=this.headY,d=this.headP;for(let v of["L","R"]){let f=this.side[v].foot;l[v]=[f.p.clone(),f.yaw,f.lift,f.smooth];let g=ra[e].steps.filter(y=>y.f===v&&y.t0<0).pop();f.p.set(g.x,0,g.z).applyAxisAngle(Rr,this.face).add(za.set(t,0,i)),f.yaw=g.yaw*ji+this.face,f.lift=0}let p=pf(e,0,new Float64Array(hr));this.pose(p,1,ot(0,2,3),null,0);let m=df(e,this.side.L.arm,this.side.R.arm,r);e==="spike"&&m.addScaledVector(An.copy(this.side.R.arm.shoulder).sub(m).normalize(),.045);for(let v of["L","R"]){let f=this.side[v].foot;[f.yaw,f.lift]=[l[v][1],l[v][2]],f.p.copy(l[v][0]),f.smooth=l[v][3]}return this.hip.copy(h),this.headY=u,this.headP=d,this.corrL.copy(s),this.corrR.copy(o),this.face=c,this.air=a,m}};var rc=(...n)=>({value:new z(...n)}),Pr={orSole:rc(1,1,1),orVetri:rc(1,1,1),orScena:rc(1,1,1),orCielo:rc(1,1,1),orMare:rc(1,1,1)},ur={riviera:{alto:"",basso:"3",sera:"2"}},Lr=(n,e,t)=>(t=Math.max(0,Math.min(1,(t-n)/(e-n))),t*t*(3-2*t)),Io=Math.PI/180,ac=null;try{let n=new URLSearchParams(location.search).get("ora");n&&(ac=n)}catch{}function V_(){if(!ac)return new Date;if(/^\d+(\.\d+)?$/.test(ac)){let e=new Date,t=+ac;return e.setHours(Math.floor(t),Math.round(t%1*60),0,0),e}let n=new Date(ac);return isNaN(n)?new Date:n}var vf=9,Tu=null,cv=n=>{Tu=n};function hv(n=V_()){if(Tu)return vf=Tu[1],Tu[0];let e=n.getFullYear(),t=(Date.UTC(e,n.getMonth(),n.getDate())-Date.UTC(e,0,1))/864e5,i=2*Math.PI*(t-81)/365,r=9.87*Math.sin(2*i)-7.53*Math.cos(i)-1.5*Math.sin(i),a=Math.max(new Date(e,0,1).getTimezoneOffset(),new Date(e,6,1).getTimezoneOffset()),s=(a-n.getTimezoneOffset())/60,o=n.getHours()+n.getMinutes()/60-s+r/60-.16,c=(o-12)*15*Io,l=-23.44*Io*Math.cos(2*Math.PI*(t+10)/365),h=42.5*Io;return vf=Math.acos(Math.max(-1,Math.min(1,-Math.tan(h)*Math.tan(l))))/Io/15-Math.abs(c)/Io/15,Math.asin(Math.sin(h)*Math.sin(l)+Math.cos(h)*Math.cos(l)*Math.cos(c))/Io}var aa=(n,e,t)=>n.map((i,r)=>i+(e[r]-i)*t),G_=()=>hv()<1.5,yf=n=>ur[n]?ur[n][G_()?"sera":vf<2.5?"basso":"alto"]:"",lv={el:40,sera:!1};function uv(n,e=""){let t=hv(),i=Pr,r=(l,h)=>i[l].value.set(...h),a=!!ur[n]&&ur[n].sera===e;lv.el=t,lv.sera=t<1.5;let s=Lr(-1,9,t),o=aa([1.05,.5,.2],[1,1,1],Lr(3,24,t));r("orSole",ur[n]?a?[0,0,0]:o:o.map(l=>l*s));let c=aa([.8,.45,.23],[1,1,1],Lr(4,19,t));if(c=aa([.16,.21,.4],c,Lr(-3,6,t)),c=aa([.006,.009,.02],c,Lr(-9,-3,t)),r("orVetri",c),!ur[n]){r("orScena",[1,1,1]),r("orCielo",[1,1,1]),r("orMare",[1,1,1]);return}if(a){let l=aa([.05,.075,.105],[1,1,1],Lr(-11,-3,t));r("orScena",[1,1,1]),r("orCielo",l),r("orVetri",l),r("orMare",aa([.05,.06,.08],[.16,.2,.3],Lr(-11,-3,t)))}else{let l=aa([.98,.66,.42],[1,1,1],Lr(2,20,t));r("orScena",l),r("orVetri",aa([.96,.74,.58],[1,1,1],Lr(2,20,t)).map((h,u)=>h/l[u])),r("orCielo",aa([.96,.74,.58],[1,1,1],Lr(2,20,t))),r("orMare",l)}}var vs=21,xf=6,H_=[-11,6,.95,-20,3,1.15,10,1,.575,-.78,.247],W_=(n,e,t,i=[0])=>i.flatMap(r=>Array.from({length:n},(a,s)=>[(s-(n-1)/2)*e,r,t])),q_={riviera2:{q:[.7,.17,.36,.42],t:W_(3,.5,.18),f:[1.25,.72],l:[[-9.45,8.65,-17.2,.603,-.523,.603],[-9.45,8.65,9.7,.603,-.523,-.603],[9.45,8.65,-17.2,-.603,-.523,.603],[9.45,8.65,9.7,-.603,-.523,-.603]]}},j_={},X_={},dv={palestra:[0,6,1]},$_=new z;function pv(n,e,t){let i={type:un,samples:4},r=Array.from({length:6},()=>({rt:new yn(16,16,i),cam:new vn,q:new ct,b:[0,0,0,0],on:!1})),a=new yn(16,16,i),s={velo:{value:0},...Object.fromEntries(r.map((ae,$)=>["v"+$,{value:ae.rt.texture}])),vR:{value:r.map(()=>new Je)},vB:{value:r.map(()=>new je)},split:{value:9},cap:{value:.3},tick:{value:0},bloom:{value:null},haze:{value:null},orSole:Pr.orSole,macchia:{value:0},shaft:{value:new je(-11,6,.95,-20)},shaftB:{value:new je(3,1.15,10,1)},sunD:{value:new z(.575,-.78,.247)},lampB:{value:new Se(6,1)},nF:{value:0},fP:{value:Array.from({length:48},()=>new je)},fD:{value:Array.from({length:48},()=>new je)},fS:{value:Array.from({length:48},()=>new je)},esterno:{value:0},fQ:{value:new je(1,.3,.2,1)},zone:{value:0},lo:{value:new z(-11,0,-22)},hi:{value:new z(11,9.4,11)},lamps:{value:new je(6,3.4,7.5,-18.3)},lampN:{value:8},air_:{value:new Se(1,1)},dofK:{value:1},keep:{value:new je},him:{value:new je(0,0,-7.5,1.78)},arms:{value:a.texture},hasArms:{value:0},half_:{value:new Se(1,1)},kick:{value:1},rush:{value:0},focus:{value:new Se},px:{value:new Se},hit:{value:0},rings:{value:Array.from({length:4},()=>new je)},eye:{value:new z},eye0:{value:new z},rot:{value:new Je},rot0:{value:new Je},shut:{value:0},pt:{value:Array.from({length:xf},()=>new je)}},o=new zt({uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D haze,bloom,v0,v1,v2,v3,v4,v5,arms;uniform mat3 vR[6];uniform vec4 vB[6];uniform vec2 half_,focus,px;uniform float tick,velo;uniform vec3 lo,hi;uniform vec4 lamps,shaft,shaftB;uniform vec3 sunD,orSole;uniform vec2 lampB;uniform vec4 fP[48],fD[48],fS[48];uniform vec4 fQ;uniform float nF,esterno;uniform float lampN,dofK;uniform vec2 air_;uniform vec4 keep,him;uniform float zone;uniform float cap,split,kick,rush,hit,shut,hasArms;uniform vec4 rings[4];
  uniform vec3 eye,eye0;uniform mat3 rot,rot0;uniform vec4 pt[${xf}];
  vec3 ray(vec2 p){float r=dot(p,p);return vec3(4.*p,4.-r)/(4.+r);} // stereografica inversa, z in avanti
  // p in unit\xE0 di focale dal centro
  vec4 look4(vec2 p){
   vec3 d=ray(p);d.z=-d.z;int up=p.y<0.?1:0;
   #define V(i,t) {vec3 e=vR[i]*d;vec2 q=(e.xy/-e.z-vB[i].xy)*vB[i].zw;return min(texture2D(t,q),vec4(12.));}
   if(p.x<-split){if(up==0)V(0,v0) else V(1,v1)}
   if(p.x>split){if(up==0)V(4,v4) else V(5,v5)}
   if(up==0)V(2,v2) else V(3,v3)
  }
  vec3 look(vec2 p){return look4(p).rgb;}
  float hash(vec2 v){return fract(52.9829189*fract(dot(v,vec2(.06711056,.00583715))));} // grana regolare, senza puntinato
  // dove stava questo punto della palestra un istante fa: rotazione pi\xF9 traslazione, con la profondit\xE0 della sala
  vec2 before(vec2 p){
   vec3 d=ray(p);d=rot*vec3(d.xy,-d.z);
   vec3 t3=(mix(lo,hi,step(0.,d))-eye)/(d+sign(d+1e-9)*1e-6);
   vec3 q=normalize((eye+d*min(t3.x,min(t3.y,t3.z))-eye0)*rot0);return 2.*q.xy/(1.02-q.z);
  }
  // fuoco agganciato al compagno: lo sfondo si ammorbidisce oltre di lui, il primo piano resta nitido
  vec3 toWorld(vec2 p){vec3 d=ray(p);return rot*vec3(d.xy,-d.z);}
  float circle(vec2 p){vec3 d=toWorld(p),t3=(mix(lo,hi,step(0.,d))-eye)/(d+sign(d+1e-9)*1e-6);
   float F=length(eye.xz-him.xz),t=min(t3.x,min(t3.y,t3.z));return .0088*dofK*smoothstep(F+1.,F+12.,t);}
  void main(){
   vec2 n=vUv*2.-1.,p=n*half_/kick;
   #ifdef HAZE
   { // Luci volumetriche: si percorre l'aria lungo lo sguardo e si somma ci\xF2 che faretti e sole illuminano
    vec3 d=ray(p);d=rot*vec3(d.xy,-d.z);vec3 t3=(mix(lo,hi,step(0.,d))-eye)/(d+sign(d+1e-9)*1e-6);
    float L=min(t3.x,min(t3.y,t3.z)),j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),lamp=0.,sun=0.;
    if(nF>.5){ // il fascio di ogni proiettore vero, con la sua mira, le sue misure e la sua apertura
     if(esterno>.5){vec3 b3=(mix(vec3(lo.x-14.,0.,lo.z-14.),hi+vec3(14.,2.,14.),step(0.,d))-eye)/(d+sign(d+1e-9)*1e-6);L=clamp(min(b3.x,min(b3.y,b3.z)),0.,95.);}
     float s=0.,fine=esterno>.5?70.:32.;
     // ogni fascio \xE8 un tronco di piramide che nasce dal pannello: lo sguardo si taglia sui suoi piani e si campiona solo il tratto illuminato
     for(int k=0;k<48;k++){if(float(k)>=nF)break;vec3 o=eye-fP[k].xyz,A=fD[k].xyz,la=fS[k].xyz,up=cross(la,A);vec2 h=vec2(fP[k].w,fD[k].w);
      vec3 q0=vec3(dot(o,la),dot(o,up),dot(o,A)),qd=vec3(dot(d,la),dot(d,up),dot(d,A));float t0=0.,t1=L;
      #define TAGLIA(a,b) {float a_=a,b_=b;if(b_>1e-6)t1=min(t1,-a_/b_);else if(b_<-1e-6)t0=max(t0,-a_/b_);else if(a_>0.)t1=-1.;}
      TAGLIA(-q0.z,-qd.z) TAGLIA(q0.z-fine,qd.z)
      TAGLIA(q0.x-h.x-fQ.z*q0.z,qd.x-fQ.z*qd.z) TAGLIA(-q0.x-h.x-fQ.z*q0.z,-qd.x-fQ.z*qd.z) TAGLIA(q0.y-h.y-fQ.z*q0.z,qd.y-fQ.z*qd.z) TAGLIA(-q0.y-h.y-fQ.z*q0.z,-qd.y-fQ.z*qd.z)
      if(t1<=t0)continue;float e=0.;
      // passi pi\xF9 fitti vicino al faro, dove la luce \xE8 densa
      for(int i=0;i<7;i++){float f=(float(i)+j)/7.;vec3 q=q0+qd*mix(t0,t1,f);float w=max(q.z,0.);vec2 r=abs(q.xy)/(h+fQ.z*w);float m=mix(max(r.x,r.y),length(r),clamp(w/7.,0.,1.));
       e+=smoothstep(1.,1.-mix(.30,.95,clamp(w/14.,0.,1.)),m)*exp(-w*w*.0011)/(w*w*.30+w*2.2+3.);}
      s+=fQ.w*e*(t1-t0)/7.*(.75+.6*pow(max(0.,-dot(d,A)),2.));}
     if(esterno>.5){gl_FragColor=vec4(vec3(1.,.95,.86)*s,1.);return;}
     lamp=s;}
    if(nF<.5||air_.y>0.)for(int i=0;i<28;i++){float u=(float(i)+j)/28.,t=L*u;vec3 q=eye+d*t;
     vec2 a=vec2(min(abs(abs(q.x)-lamps.x),abs(abs(q.x)-lampB.x)),q.z-lamps.w-lamps.y*clamp(floor((q.z-lamps.w)/lamps.y+.5),0.,lampN));float h=lamps.z-q.y;
     if(h>0.&&nF<.5){vec2 w=vec2(.42,.20)+h*vec2(.30,.25);a/=w;lamp+=exp(-dot(a,a)*1.5)/(1.+h*h*.20);}
     float k=(q.x-shaft.x)/sunD.x;if(k>0.){vec2 g=vec2(q.y-sunD.y*k,q.z-sunD.z*k-shaft.w);g.y-=shaftB.x*clamp(floor(g.y/shaftB.x+.5),0.,shaftB.z);float s=.03+.026*k;
     sun+=smoothstep(shaft.z+s,shaft.z-s,abs(g.x-shaft.y))*smoothstep(shaftB.y+s,shaftB.y-s,abs(g.y))*smoothstep(.02,.05+s,abs(g.y)+s*.6);}}
    float ph=.75+1.1*pow(max(0.,dot(d,-sunD)),3.);
    gl_FragColor=vec4(vec3(1.,.93,.80)*air_.x*(nF>.5?lamp:lamp*.055*L/28.)+vec3(1.,.86,.64)*orSole*sun*.098*ph*air_.y*L/28.,1.);return;}
   #endif
   #ifdef GLOW
   {vec2 h=px*2.;vec3 g=(look(p+h)+look(p-h)+look(p+vec2(h.x,-h.y))+look(p+vec2(-h.x,h.y)))*.25;float m=max(g.r,max(g.g,g.b));gl_FragColor=vec4(min(g*smoothstep(1.15,2.2,m),vec3(4.)),1.);return;}
   #endif
float j=hash(gl_FragCoord.xy+tick*5.588238);
   // Aria spostata, solo rifrazione: nessuna particella. L'indice cambia dove la pressione cambia,
   // quindi l'immagine dietro si piega senza mai sdoppiarsi (pendenza dello spostamento sempre < 1).
   float sheen=0.;
   for(int i=0;i<4;i++){vec4 o=rings[i];if(o.w<=0.)continue; // il primo \xE8 il fronte dell'impatto, gli altri il tunnel lasciato dalla palla
    vec2 e=p-o.xy;float r=length(e)+1e-5,an=atan(e.y,e.x),big=i==0?1.:0.,R=o.z*(1.+(.03*sin(an*3.+o.x*9.)+.015*sin(an*7.-o.y*13.))*(.4+.6*big)),
     th=mix(.004+.17*o.z,.030+.045*o.z,big),g=(r-R)/th,k=smoothstep(.0,.55*R+.02,r);
    p+=e/r*th*.92*o.w*k*g*exp(-g*g);
    sheen+=o.w*k*(.40*exp(-(g-.55)*(g-.55)*5.)-.24*exp(-(g+.75)*(g+.75)*3.));}
   vec2 v=(p-before(p))*shut;float vl=length(v);v*=smoothstep(.010,.045,vl)*min(1.,cap/(vl+1e-5));
   float sharp=keep.w>0.?mix(1.,smoothstep(keep.z,keep.z*2.1,length(p-keep.xy)),keep.w):1.;v*=sharp;
   v+=(p-focus)*rush*sharp*smoothstep(.10,1.5,length(p-focus));
   vec4 q4;float ck=0.,ca=(.0016+.020*hit)*dot(n,n);vec3 c;
   if(length(v)>2.2*px.x){c=vec3(0.);
    for(int i=0;i<${vs};i++){vec2 q=p-v*((float(i)+j)/${vs}.-.35);float w=float(i)/${vs-1}.;vec3 s=look(q*(1.+ca*(w*2.-1.)));c+=s*mix(vec3(1.),vec3(2.-2.*w,1.,2.*w),.18);}
    c/=${vs}.;}
   else if((ck=circle(p)*(q4=look4(p)).a)>1.2*px.x){c=q4.rgb;float w=1.; // disco di sfocatura; il soggetto non sporca lo sfondo
    for(int i=0;i<14;i++){float a=(float(i)+j*.5)*2.39996,rr=sqrt((float(i)+.5)/14.)*ck;vec2 o=vec2(cos(a),sin(a))*rr;vec4 s4=look4(p+o);vec3 s=s4.rgb;float k=s4.a;k*=1.+.8*smoothstep(.9,2.,max(s.r,max(s.g,s.b)));c+=s*k;w+=k;}c/=w;}
   else{c=vec3(look(p*(1.+ca)).r,look(p).g,look(p*(1.-ca)).b);
    vec3 m=(look(p+vec2(px.x,0.))+look(p-vec2(px.x,0.))+look(p+vec2(0.,px.y))+look(p-vec2(0.,px.y)))*.25;c=max(vec3(0.),c+(c-min(m,c+1.))*.45);}
   c*=1.+sheen;
   c+=texture2D(haze,vUv).rgb*(1.-.72*zone);
   if(hasArms>.5){
    // campo di velocit\xE0 dello scheletro: ogni pixel eredita il moto del segmento pi\xF9 vicino
    vec2 k=p*kick,av=vec2(0.);float ws=1e-4;
    for(int i=0;i<${xf};i++){vec2 e=k-pt[i].xy;float w=1./(dot(e,e)*dot(e,e)+.0016);av+=pt[i].zw*w;ws+=w;}
    av/=ws;{float al=length(av);av*=smoothstep(.035,.13,al)*min(1.,.95/(al+1e-5));}vec4 s=vec4(0.);vec2 uv=k/half_*.5+.5;
    if(length(av)>1.5*px.x){for(int i=0;i<${vs+4};i++)s+=min(texture2D(arms,uv-av/half_*.5*((float(i)+j)/${vs+4}.-.42)),vec4(12.));s/=${vs+4}.;}
    else s=texture2D(arms,uv);
    c=c*(1.-clamp(s.a,0.,1.))+s.rgb;
   }
   c+=texture2D(bloom,vUv).rgb*.34;
   c+=velo*vec3(1.,.97,.93)*(1.-.8*zone); // velo dell'obiettivo: in una foto vera il nero pieno non esiste
   c*=(1.-.30*smoothstep(.72,1.42,length(n)))*(1.+.55*hit);
   // grading: contrasto attorno al grigio medio, ombre appena fredde, luci calde
   {float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.-.22*zone);c=pow(max(c,0.)/.20,vec3(1.10))*.20;c*=mix(vec3(.955,.985,1.06),vec3(1.025,1.0,.965),smoothstep(.03,.55,l));}
   c*=1.+(fract(sin(dot(gl_FragCoord.xy+tick*3.7,vec2(12.98,78.23)))*43758.5)-.5)*.045; // grana da sensore

   gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`}),c=[0,1].map(()=>new yn(16,16,{type:un,depthBuffer:!1})),l={src:{value:null},step:{value:new Se}},h=new Tn(new Uint8Array([0,0,0,255]),1,1);h.needsUpdate=!0;let u=new yn(16,16,{type:un,depthBuffer:!1}),d=u.clone(),p=new zt({uniforms:s,defines:{HAZE:1},depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),m=new zt({uniforms:s,defines:{GLOW:1},depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),v=new zt({uniforms:l,depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:`varying vec2 vUv;uniform sampler2D src;uniform vec2 step;
  void main(){vec3 c=vec3(0.);float s=0.;for(int i=-6;i<=6;i++){float x=float(i),w=exp(-x*x/14.);c+=texture2D(src,vUv+step*x).rgb*w;s+=w;}gl_FragColor=vec4(c/s,1.);}`}),f=new Gi,g=new We(new Nt(2,2),o);g.frustumCulled=!1,f.add(g);for(let ae of r)ae.cam.matrixAutoUpdate=!1,ae.cam.matrixWorldAutoUpdate=!1;let y=new Ue,x=new Vi,b=new vn(60,1,.05,6);b.layers.set(1);let I={vmF:{value:new Se},vmOn:{value:0},vmPx:{value:new Se},vmRes:{value:new Se},vmHalf:{value:new Se},vmEye:{value:new z},vmRot:{value:new Je},vmBall:{value:new je(0,-9,0,.1)}},E=[2,3,0,1,4,5].map(ae=>r[ae]),V=new ea,_=new Ue,D=200,k=1,R=1,H=!0,X=!0,Y=new z,J=new Se,te=new z,ue=new Je,re=[],de={finestre:s,get mezzo(){return 2*Math.atan(s.half_.value.x/2)},place(ae,$,ee=""){let pe=q_[$+ee],ne=j_[$],me=(pe?.l||ne||[]).filter(T=>!ae?.accesi||Math.abs(T[2]+3.75)<ae.accesi);de.fari=pe?.t?me.flatMap(T=>{let G=Math.hypot(T[3],T[5])||1;return pe.t.map(([se,q,S])=>[T[0]+se*T[5]/G,T[1]+q,T[2]-se*T[3]/G,T[3],T[4],T[5],S])}):me,de.flare=pe?.f,s.velo.value=ae?.velo||0,s.nF.value=me.length,s.esterno.value=pe?1:0,pe?s.fQ.value.set(...pe.q):ne&&s.fQ.value.set(0,0,.27,X_[$]*(ae?.aria??1)),me.forEach((T,G)=>{let se=$_.set(T[3],T[4],T[5]).normalize(),q=T.slice(9),S=T.slice(6,9);if(pe){let L=Math.hypot(se.x,se.z);S=[-se.z/L,0,se.x/L],q=pe.q}s.fP.value[G].set(T[0],T[1],T[2],q[0]),s.fD.value[G].set(se.x,se.y,se.z,q[1]),s.fS.value[G].set(S[0],S[1],S[2],0)});let[P,A,F,W]=dv[$]||dv.palestra;s.lo.value.fromArray(ae?ae.box:[-11,0,-22]),s.hi.value.fromArray(ae?ae.box.slice(3):[11,9.4,11]);let U=ae?.hz,C=!ae||!!U?.[0];U&&U[0]?s.lamps.value.set(P,U[1],U[2],U[3]):s.lamps.value.set(P,3.4,7.5,-18.3),s.lampN.value=U&&U[0]?U[4]:8,s.lampB.value.set(A,F);let w=W||H_;s.shaft.value.set(...w.slice(0,4)),s.shaftB.value.set(...w.slice(4,8)),s.sunD.value.set(...w.slice(8,11)).normalize(),s.air_.value.set(C?F:0,!ae||W?w[7]:0),s.macchia.value=W?.[11]||0,s.dofK.value=ae?.62:1},set zone(ae){s.zone.value=ae},set dof(ae){s.dofK.value=ae},get dof(){return s.dofK.value},get wide(){return H},set wide(ae){H=ae,X=!0},kick:1,rush:0,scale:1,hit:0,freeze:!1,rings:s.rings.value,flutter:I.vmF,focus:new Se,rig:null,cull:[],ball:I.vmBall.value,viewmodel(ae,$,ee=!1){let pe=ae.onBeforeCompile;return ae.onBeforeCompile=(ne,me)=>{pe?.call(ae,ne,me),Object.assign(ne.uniforms,I,$),ne.vertexShader=`uniform float vmOn;uniform vec3 vmP;uniform vec2 vmA,vmPx;uniform vec2 vmF;varying vec3 vTrue;
`+ne.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+(ee?"float fa=atan(position.z,position.x);transformed.xz+=normalize(position.xz+1e-5)*vmF.x*smoothstep(-.02,.17,position.y)*(sin(position.y*62.-vmF.y*46.+fa*2.)+.6*sin(fa*5.+vmF.y*61.));":"")).replace("#include <project_vertex>",`#include <project_vertex>
     vTrue=(modelMatrix*vec4(transformed,1.)).xyz;
     if(vmOn>.5){
      // Stessa ottica della scena, vertice per vertice: ogni segmento ha la lunghezza e lo spessore che avrebbe
      // davvero davanti all'obiettivo. Niente allungamenti: la spalla resta fuori quadro perch\xE9 l\xEC si trova.
      vec3 q=mvPosition.xyz;float r=length(q),w=r+.4;
      vec2 s=2.*q.xy/max(.04,r-q.z)*vmP.x*vmPx;
      gl_Position=vec4((vmA+s)*w,(1.0168-.10084/w)*w,w);}`),ee&&(ne.fragmentShader=ne.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
     {vec2 k=vMapUv*vec2(300.,150.);float f=1.-smoothstep(.25,.9,length(fwidth(k)));vec2 b=vec2(sin(k.x*6.283),sin(k.y*6.283+3.14*step(.5,fract(k.x))));normal=normalize(normal+(dFdx(vViewPosition)*0.+vec3(b*.16*f,0.)));}`).replace("#include <opaque_fragment>",`{float e=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.6);outgoingLight+=(reflectedLight.indirectDiffuse+reflectedLight.directDiffuse)*e*.45;}
#include <opaque_fragment>`)),ne.fragmentShader=`uniform float vmOn;uniform vec2 vmRes,vmHalf;uniform vec3 vmEye;uniform mat3 vmRot;uniform vec4 vmBall;varying vec3 vTrue;
`+ne.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
     if(vmOn>.5&&dot(normalize(vTrue-vmEye),vmRot[2])>.55)discard; // ci\xF2 che sta dietro la testa non passa davanti all'obiettivo
     if(vmOn>.5){vec2 p=(gl_FragCoord.xy/vmRes*2.-1.)*vmHalf;float r=dot(p,p);vec3 d=vmRot*(vec3(4.*p,r-4.)/(4.+r)),o=vmEye-vmBall.xyz;
      float b=dot(o,d),h=b*b-dot(o,o)+vmBall.w*vmBall.w;if(h>0.&&-b-sqrt(h)>0.&&-b-sqrt(h)<distance(vTrue,vmEye)-.012)discard;}`)},ae.customProgramCacheKey=()=>"vm"+ae.type+ee,ae},resize(ae){k=innerWidth,R=innerHeight;let $=k/R,ee=Math.min(devicePixelRatio||1,ae?1.5:1,Math.max(1,Math.sqrt(245e4/(k*R))));n.setPixelRatio(ee),n.setSize(k,R),t.aspect=$,t.fov=$<.8?86:70,t.updateProjectionMatrix(),b.aspect=$,b.updateProjectionMatrix(),D=R*Qt.lerp(.285,.36,Qt.smoothstep($,.7,1.35));let pe=$<.72;s.half_.value.set(k/2/D,R/2/D),s.px.value.set(1/(D*ee),1/(D*ee));let ne=k/2/D*1.27,me=R/2/D*1.27,P=pe?9:Math.min(.9,ne*.4),A=D*ee*(ae?1.12:.85)*de.scale;s.split.value=P;let F=[],W=new z(1,0,0),U=new z(0,1,0),C=new z,w=new ct,T=(q,S)=>{let L=q*q+S*S;return C.set(4*q,4*S,L-4).multiplyScalar(1/(4+L))};r.forEach((q,S)=>{let L=S>>1,Z=S%2?-1:1;if(q.on=!pe||L===1,!q.on)return;let oe=L===0?-ne:L===1?-Math.min(P,ne):P,Q=L===0?-P:L===1?Math.min(P,ne):ne,le=10,ge=10,xe=null;for(let he=0;he<(L===1?1:6);he++)for(let Te=0;Te<7;Te++){let Re=L===1?0:(L===0?1:-1)*(.6+he*.12),_e=Z*(.22+Te*.12),Me=new ct().setFromAxisAngle(U,Re).multiply(new ct().setFromAxisAngle(W,_e));w.copy(Me).invert();let Ae=9,Le=-9,qe=9,nt=-9,He=9,it=!0,lt=(Kt,at)=>(T(Kt,at).applyQuaternion(w),C.z>-.12&&(it=!1),[C.x/-C.z,C.y/-C.z]);for(let Kt=0;Kt<=le&&it;Kt++)for(let at=0;at<=ge&&it;at++){let xt=oe+(Q-oe)*Kt/le,Dt=Z*me*at/ge,[Yt,ln]=lt(xt,Dt);if(Ae=Math.min(Ae,Yt),Le=Math.max(Le,Yt),qe=Math.min(qe,ln),nt=Math.max(nt,ln),Math.abs(xt)>k/2/D*1.02||Math.abs(Dt)>R/2/D*1.02)continue;let zn=.004,bi=lt(xt+zn,Dt),Yn=lt(xt,Dt+zn),cn=(bi[0]-Yt)/zn,Tt=(Yn[0]-Yt)/zn,zi=(bi[1]-ln)/zn,wi=(Yn[1]-ln)/zn,Si=cn*cn+Tt*Tt+zi*zi+wi*wi,Ji=cn*wi-Tt*zi;He=Math.min(He,Math.sqrt(Math.max(0,(Si-Math.sqrt(Math.max(0,Si*Si-4*Ji*Ji)))/2)))}if(!it)continue;let K=(Le-Ae+.06)/He,It=(nt-qe+.06)/He;(!xe||K*It<xe.a)&&(xe={a:K*It,w:K,t:It,q:Me,b:[Ae-.03,Le+.03,qe-.03,nt+.03],sv:He})}q.q.copy(xe.q),q.b=xe.b;let be=A*(pe||L===1?1:.8);q.w=Math.min(4096,Math.max(16,Math.round(xe.w*be))),q.h=Math.min(4096,Math.max(16,Math.round(xe.t*be)));{let he=ae&&L===1?4:2;q.rt.samples!==he&&(q.rt.dispose(),q.rt.samples=he)}q.rt.setSize(q.w,q.h);{w.copy(xe.q).invert();let he=1.045,Te=Math.max(oe,-k/2/D*he),Re=Math.min(Q,k/2/D*he),_e=R/2/D*he,Me=9,Ae=-9,Le=9,qe=-9;for(let It=0;It<=24;It++)for(let Kt=0;Kt<=24;Kt++){T(Te+(Re-Te)*It/24,Z*_e*Kt/24-Z*.012).applyQuaternion(w);let at=C.x/-C.z,xt=C.y/-C.z;Me=Math.min(Me,at),Ae=Math.max(Ae,at),Le=Math.min(Le,xt),qe=Math.max(qe,xt)}let nt=q.b,He=q.w/(nt[1]-nt[0]),it=q.h/(nt[3]-nt[2]),lt=Math.max(0,Math.floor((Me-nt[0])*He)-3),K=Math.max(0,Math.floor((Le-nt[2])*it)-3);q.cut=[lt,K,Math.min(q.w,Math.ceil((Ae-nt[0])*He)+3)-lt,Math.min(q.h,Math.ceil((qe-nt[2])*it)+3)-K]}s.vR.value[S].setFromMatrix4(new Ue().makeRotationFromQuaternion(w.copy(xe.q).invert())),s.vB.value[S].set(xe.b[0],xe.b[2],1/(xe.b[1]-xe.b[0]),1/(xe.b[3]-xe.b[2]))});let G=q=>Math.min(4096,Math.max(16,Math.round(q)));for(let q of c)q.setSize(Math.max(16,Math.round(k/5)),Math.max(16,Math.round(R/5)));for(let q of[u,d])q.setSize(Math.max(16,Math.round(k/3)),Math.max(16,Math.round(R/3)));let se=ee*Math.max(.7,de.scale);a.setSize(G(k*se),G(R*se)),I.vmRes.value.set(a.width,a.height),X=!0},arms(ae){let $=t.matrixWorldInverse.copy(t.matrixWorld).invert(),ee=0;b.position.copy(t.position),b.quaternion.copy(t.quaternion),b.updateMatrixWorld(),I.vmPx.value.set(2/k,2/R);for(let pe of de.rig){let ne=D*de.kick,me=de.toScreen(pe.wrist,new z),P=U=>{Y.copy(U).applyMatrix4($);let C=2*ne/Math.max(.04,Y.length()-Y.z);return[Y.x*C,Y.y*C]},A=P(pe.wrist),F=me.x-k/2-A[0],W=R/2-me.y-A[1];pe.u.vmP.value.x=ne,pe.u.vmA.value.set(F*2/k,W*2/R);for(let U of["tip","wrist","elbow"]){let C=P(pe[U]),w=(C[0]+F)/D,T=(C[1]+W)/D,G=re[ee]??={x:w,y:T,vx:0,vy:0};de.freeze?G.vx=G.vy=0:ae>0&&(G.vx=X?0:(w-G.x)/ae,G.vy=X?0:(T-G.y)/ae),G.x=w,G.y=T,s.pt.value[ee++].set(w,T,G.vx*de.shutterArms,G.vy*de.shutterArms)}}},shutterArms:.036,shutter:.04,cap:.3,keep:s.keep.value,him:s.him.value,views:r,render(ae=1/60){let $=de.rig?de.rig.flatMap(A=>A.mats):[];if(!H){I.vmOn.value=0,n.shadowMap.autoUpdate=!0,n.render(e,t);return}t.updateMatrixWorld(),n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!0;let ee=t.near,pe=t.far;for(let A of $)A.colorWrite=!1,A.depthWrite=!1;I.vmOn.value=0;let ne=de.kick>.985&&de.rush<=0&&de.shutter<=0&&!de.freeze&&!de.rings.some(A=>A.w>0),me=!0,P=de.rig?de.rig.flatMap(A=>A.meshes||[]):[];for(let A of E){if(!A.on)continue;let F=A.cam,W=A.b;if(F.matrixWorld.copy(t.matrixWorld).multiply(y.makeRotationFromQuaternion(A.q)),F.matrixWorldInverse.copy(F.matrixWorld).invert(),F.projectionMatrix.makePerspective(W[0]*ee,W[1]*ee,W[3]*ee,W[2]*ee,ee,pe),F.projectionMatrixInverse.copy(F.projectionMatrix).invert(),F.near=ee,F.far=pe,!me&&!de.warm){V.setFromProjectionMatrix(_.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse));for(let U of de.cull)U.o.visible=V.intersectsSphere(U.s);for(let U of P)U.visible=!1}me=!1,ne&&A.rt.scissor.set(...A.cut),A.rt.scissorTest=ne,n.setRenderTarget(A.rt),n.render(e,F),n.shadowMap.needsUpdate=!1}for(let A of de.cull)A.o.visible=!0;for(let A of P)A.visible=!0;for(let A of $)A.colorWrite=!0,A.depthWrite=!0;if(s.hasArms.value=de.rig?1:0,de.rig){de.arms(ae),I.vmOn.value=1,I.vmHalf.value.copy(s.half_.value).divideScalar(de.kick),I.vmEye.value.copy(t.position),I.vmRot.value.setFromMatrix4(t.matrixWorld);let A=e.background,F=n.getClearAlpha(),W=n.getClearColor(new $e);e.background=null,n.setClearColor(0,0),n.setRenderTarget(a),n.clear(),n.render(e,b),e.background=A,n.setClearColor(W,F)}if(s.eye.value.copy(t.position),s.rot.value.setFromMatrix4(t.matrixWorld),(!de.freeze||X)&&(s.eye0.value.copy(X?t.position:te),s.rot0.value.copy(X?s.rot.value:ue),s.shut.value=ae>0?de.shutter/Math.max(ae,1/240):0),te.copy(t.position),ue.copy(s.rot.value),X=!1,s.kick.value=de.kick,s.rush.value=de.rush,s.hit.value=de.hit,s.cap.value=de.cap,s.tick.value=(s.tick.value+1)%64,s.focus.value.copy(de.focus),s.nF.value||s.air_.value.x||s.air_.value.y){g.material=p,n.setRenderTarget(u),n.render(f,x),g.material=v;for(let[A,F,W,U]of[[u,d,.55,0],[d,u,0,.55]])l.src.value=A.texture,l.step.value.set(W/u.width,U/u.height),n.setRenderTarget(F),n.render(f,x);s.haze.value=u.texture}else s.haze.value=h;{g.material=m,n.setRenderTarget(c[0]),n.render(f,x),g.material=v;for(let A of[1,2.6])for(let[F,W,U,C]of[[0,1,1,0],[1,0,0,1]])l.src.value=c[F].texture,l.step.value.set(U*A/c[0].width,C*A/c[0].height),n.setRenderTarget(c[W]),n.render(f,x);g.material=o,s.bloom.value=c[0].texture}n.setRenderTarget(null),n.render(f,x)},toScreen(ae,$,ee){if(t.updateMatrixWorld(),!H)return $.copy(ae).project(t),$.set(($.x+1)/2*k,(1-$.y)/2*R,0);$.copy(ae).applyMatrix4(t.matrixWorldInverse.copy(t.matrixWorld).invert());let pe=$.length(),ne=Math.acos(Qt.clamp(-$.z/pe,-1,1)),me=2*Math.tan(Math.min(ne,2.5)/2),P=Math.hypot($.x,$.y)+1e-9,A=$.x/P*me,F=$.y/P*me;return ee?.set(A,F),$.set(k/2+A*D*de.kick,R/2-F*D*de.kick,0)}};return de}var ys=8,Xi=n=>(n.onUpdate=()=>{n.onUpdate=null;let e=n.image;e?.close?e.close():e?.getContext&&(e.width=e.height=1)},n),fv=new Ta(new Uint8Array(4*ys).fill(128),1,1,ys);fv.needsUpdate=!0;var en={mic:{value:fv},relief:{value:0},ampio:{value:1},sole:{value:new je(0,1,0,0)},sab:{value:null},...Pr};en.sab.value=(()=>{let n=new Tn(new Uint8Array([128,128,128,255]),1,1);return n.needsUpdate=!0,n})();var _f=null,mv=n=>_f||(_f=fetch("./sand.webp?v=59dbce27").then(e=>{if(!e.ok)throw new Error("sabbia "+e.status);return e.blob()}).then(e=>createImageBitmap(e,{colorSpaceConversion:"none",premultiplyAlpha:"none"})).then(e=>{let t=Xi(new Ht(e));t.flipY=!1,t.wrapS=t.wrapT=Sn,t.minFilter=In,t.anisotropy=8,t.needsUpdate=!0,n.initTexture(t),en.sab.value=t}).catch(e=>{throw _f=null,e})),xs=`precision highp sampler2DArray;uniform sampler2DArray mic;uniform sampler2D sab;uniform vec4 sole;uniform float relief,ampio;
#ifndef OR_
#define OR_
uniform vec3 orSole,orVetri,orScena,orCielo,orMare;
#endif

 const vec3 LUX=vec3(0.,10.5,-3.75);
 vec3 lampada(vec3 p){return sole.w>.5?sole.xyz:normalize(LUX-p);} // all'aperto il sole, al chiuso il centro delle lampade
 // pendenze (x,z) e cavit\xE0 della sabbia
 vec3 sabbia(vec2 p){vec3 a=texture2D(sab,p*.2).rgb-.502,b=texture2D(sab,vec2(p.x*.829-p.y*.559,p.x*.559+p.y*.829)*.171+.37).rgb-.502;b.xy=vec2(b.x*.829+b.y*.559,-b.x*.559+b.y*.829)*.86;
  float k=smoothstep(-.35,.35,sin(p.x*.83+1.7*sin(p.y*.47))+sin(p.y*.71+1.3*sin(p.x*.39+2.)));return mix(a,b,k)*vec3(2.32,2.32,2.05);}
 // piega la normale e restituisce quanta luce prende il punto rispetto alla superficie liscia
 float rilievo(vec3 p,inout vec3 N,int c,float d){
  float s,k,q;if(c==0){s=.22;k=.055;q=.5;}else if(c==1){s=.80;k=.115;q=.7;}else if(c==2){s=.62;k=.20;q=.8;}else if(c==3){s=.55;k=.22;q=.7;}else if(c==4){s=.30;k=.085;q=.6;}else if(c==5){s=1.15;k=.52;q=1.;}else if(c==6){s=.13;k=.30;q=.5;}else{s=1.0;k=.62;q=0.;}
  vec3 a=abs(N),u,v;vec2 w;if(a.y>max(a.x,a.z)*1.07){w=p.xz;u=vec3(1.,0.,0.);v=vec3(0.,0.,1.);}else if(a.x>a.z*1.07){w=p.zy;u=vec3(0.,0.,1.);v=vec3(0.,1.,0.);}else{w=p.xy;u=vec3(1.,0.,0.);v=vec3(0.,1.,0.);}
  vec4 f=texture(mic,vec3(w/s,float(c))),g=vec4(.502);if(ampio>.5)g=texture(mic,vec3(w/(s*4.7)+.37,float(c)));
  vec2 e=((f.xy*2.-1.)+(g.xy*2.-1.)*q)*k*relief;vec3 M=N;N=normalize(N-u*e.x-v*e.y);
  vec3 L=lampada(p);float cav=((f.z-.5)+(g.z-.5)*q)*relief*min(1.,k*2.2);
  return clamp(1.+1.15*dot(N-M,L)+.42*cav,.35,1.7);}
`,Mf=null,bf=()=>Mf||(Mf=(async()=>{let n=await fetch("./micro.webp?v=59dbce27");if(!n.ok)throw new Error("micro "+n.status);let e=await createImageBitmap(await n.blob()),t=e.width,i=document.createElement("canvas");i.width=t,i.height=t*ys;let r=i.getContext("2d",{willReadFrequently:!0});r.drawImage(e,0,0),e.close();let a=r.getImageData(0,0,t,t*ys).data,s=new Uint8Array(t*t*ys*4),o=t-1;for(let l=0;l<ys;l++){let h=l*t*t;for(let u=0;u<t;u++){let d=h+u*t,p=h+(u-1&o)*t,m=h+(u+1&o)*t;for(let v=0;v<t;v++){let f=d+v,g=(a[(d+(v+1&o))*4]-a[(d+(v-1&o))*4])*1.5,y=(a[(m+v)*4]-a[(p+v)*4])*1.5,x=f*4;s[x]=Math.max(0,Math.min(255,128+g)),s[x+1]=Math.max(0,Math.min(255,128+y)),s[x+2]=a[f*4],s[x+3]=255}}}i.width=i.height=1;let c=new Ta(s,t,t,ys);c.format=dn,c.wrapS=c.wrapT=Sn,c.minFilter=In,c.magFilter=an,c.generateMipmaps=!0,c.anisotropy=4,c.needsUpdate=!0,en.mic.value=c})().catch(n=>{throw Mf=null,n}));var Fa=-3.75,_s=2.43,sa={netOn:{value:0},netCol:{value:new $e(.05,.04,.12)},netX:{value:1}};function gv(n,e){let t=new _n;t.visible=!1,t.position.z=Fa,n.add(t);let i={hitAt:{value:new z(0,2,0)},tm:{value:9},amp:{value:0},clock:{value:0}},r=(_,D)=>(_.onBeforeCompile=k=>{Object.assign(k.uniforms,i),k.vertexShader=`uniform vec3 hitAt;uniform float tm,amp,clock;
float sw(vec3 p){float r=distance(p.xy,hitAt.xy),e=smoothstep(4.75,4.2,abs(p.x));return e*(amp*exp(-tm*3.4)*cos(tm*15.-r*3.2)*exp(-r*r*(1.1/(1.+tm*4.)))`+(D?"+.012*sin(p.x*2.6+clock*.9)*(1.-smoothstep(1.2,2.4,p.y))":"")+`);}
`+k.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
     vec3 w0=(modelMatrix*vec4(position,1.)).xyz;transformed.z+=sw(w0)*${D?".8":"1."};`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
     {vec3 p0=(modelMatrix*vec4(position,1.)).xyz;float a=sw(p0);objectNormal=normalize(objectNormal+vec3(-(sw(p0+vec3(.04,0,0))-a)/.04,-(sw(p0+vec3(0,.04,0))-a)/.04,0.)*sign(objectNormal.z+1e-6));}`)},_.customProgramCacheKey=()=>"rete"+D,_),a=_=>(Object.assign(_,{transparent:!0,depthWrite:!1,blending:La,blendSrc:Yh,blendDst:$l,blendSrcAlpha:ta,blendDstAlpha:$l}),_),s=e(256,256,(_,D,k)=>{_.clearRect(0,0,D,k),_.fillStyle="#fff";for(let R=0;R<4;R++)_.fillRect(R*64,0,5,k),_.fillRect(0,R*64,D,5);_.fillStyle="rgba(255,255,255,1)";for(let R=0;R<4;R++)for(let H=0;H<4;H++)_.beginPath(),_.arc(R*64+2.5,H*64+2.5,5.5,0,7),_.fill()});s.wrapS=s.wrapT=Sn,s.repeat.set(9.5/.4,.93/.4),s.anisotropy=16;let o=a(r(new bt({map:s,color:"#0c0d11",roughness:.7,side:Bt}),0)),c=e(128,128,(_,D,k)=>{_.fillStyle="#f3f2ec",_.fillRect(0,0,D,k);for(let R=0;R<D;R+=4)_.fillStyle=`rgba(60,60,70,${.05+.05*(R/4%2)})`,_.fillRect(R,0,2,k),_.fillRect(0,R,D,2)});c.wrapS=c.wrapT=Sn,c.repeat.set(120,1);let l=r(new bt({map:c,roughness:.75,side:Bt}),0),h=(_,D,k,R,H=0,X=120,Y=2)=>{let J=new We(new Nt(D,k,X,Y),_);return J.position.set(0,R,H),t.add(J),J},u=h(o,9.5,.93,1.895,0,120,14);u.renderOrder=3;for(let _ of[-.006,.006])h(l,9.5,.07,_s-.035,_);let d=h(l,9.5,.05,1.43),p=new bt({color:"#c9ced6",metalness:.75,roughness:.32}),m=new bt({color:"#2b1d78",roughness:.55}),v=new bt({color:"#23262d",roughness:.5,metalness:.5}),f=(_,D,k,R,H)=>{let X=new We(new lr(_,_,D,24),H);return X.position.set(k,R,0),X.castShadow=!0,t.add(X),X};for(let _ of[-1,1]){f(.045,2.55,_*5.15,1.275,p),f(.13,1.95,_*5.15,.98,m);for(let k of[2.4,1.43]){let R=new We(new lr(.006,.006,.42,8),v);R.rotation.z=Math.PI/2,R.position.set(_*4.95,k,0),t.add(R)}for(let k=0;k<18;k++){let R=new We(new lr(.005,.005,.1,8),new bt({color:k%2?"#f4f4f0":"#d3202c",roughness:.4}));R.position.set(_*4.5,1.48+k*.1,.02),t.add(R)}let D=new We(new Nt(.05,1),l);D.position.set(_*4.5,1.93,.008),t.add(D)}let g=e(2048,512,(_,D,k)=>{let R=_.createLinearGradient(0,0,0,k);R.addColorStop(0,"#2a1d63"),R.addColorStop(1,"#150f36"),_.fillStyle=R,_.fillRect(0,0,D,k);for(let H=0;H<9e3;H++)_.fillStyle=`rgba(${H%2?"255,255,255":"0,0,0"},.028)`,_.fillRect(Math.random()*D,Math.random()*k,2,1);_.fillStyle="#cbbdff",_.globalAlpha=.9,_.fillRect(0,26,D,5),_.fillRect(0,k-34,D,5),_.globalAlpha=1,_.textAlign="center",_.textBaseline="middle",_.fillStyle="#fff",_.font='italic 900 300px "Sofia Extra",sans-serif',_.fillText("MIA!",D/2,k/2+16),_.fillStyle="#3dffa0",_.font='italic 900 74px "Sofia Extra",sans-serif';for(let H of[-1,1])_.fillText("BLIND\u2002BALL",D/2+H*640,k/2+8)});g.anisotropy=16;let y=new Nt(9.5,2.4,240,40),x=y.attributes.position;for(let _=0;_<x.count;_++){let D=x.getX(_),k=.5-x.getY(_)/2.4,R=Math.abs(Math.sin(D*Math.PI/.95));x.setZ(_,.05*k*Math.sin(D*4.1)+.03*(.2+k)*Math.sin(D*11.3+k*1.5)+.016*Math.sin(D*23+2*k)),x.setY(_,x.getY(_)-.03*R*(1-k)**2)}y.computeVertexNormals();let b=r(new bt({map:g,roughness:.86,side:Bt}),1),I=new We(y,b);I.position.set(0,1.215,.03),I.castShadow=!0,t.add(I);let E={group:t,veil:I,set beach(_){t.scale.x=sa.netX.value=_?.895:1,l.color.set(_?.tape||"#ffffff"),V.visible=!!_,_&&m.color.set(_.pad)},set black(_){m.color.set(_?"#12141b":"#2b1d78")},get mode(){return sa.netOn.value},set mode(_){sa.netOn.value=_,t.visible=_>0,I.visible=_>1,u.visible=d.visible=_<2},hit(_,D){i.hitAt.value.copy(_),i.amp.value=D,i.tm.value=0},update(_){i.tm.value+=_,i.clock.value+=_}},V=new _n;V.visible=!1,t.add(V);{let _=[],D=(re,de,ae)=>{let $=new z(...re),ee=new z(...de).sub($),pe=new ki(ae,ee.length(),ae);pe.applyQuaternion(new ct().setFromUnitVectors(new z(0,1,0),ee.clone().normalize())),pe.translate($.x+ee.x/2,$.y+ee.y/2,$.z+ee.z/2),_.push(pe)};for(let re of[-.42,.42]){for(let de of[-.42,.42])D([re*1.15,-.05,de*1.15],[re*.8,1.85,de*.8],.05),D([re*1.05,1.85,de*1.05],[re*1.05,2.75,de*1.05],.04);D([re*.92,1.1,-.39],[re*.92,1.1,.39],.04)}for(let re=0;re<6;re++)D([.62-.05*re,.28*(re+1),-.26],[.62-.05*re,.28*(re+1),.26],.035);D([.66,0,-.28],[.36,1.85,-.28],.04),D([.66,0,.28],[.36,1.85,.28],.04);for(let re of[2.35,2.75]){for(let de of[-.44,.44])D([-.44,re,de],[.44,re,de],.035);D([.44,re,-.44],[.44,re,.44],.035)}let k=0;for(let re of _)k+=re.attributes.position.count;let R=new Float32Array(k*3),H=new Float32Array(k*3),X=[],Y=0;for(let re of _){R.set(re.attributes.position.array,Y*3),H.set(re.attributes.normal.array,Y*3);for(let de of re.index.array)X.push(de+Y);Y+=re.attributes.position.count,re.dispose()}let J=new ht;J.setAttribute("position",new Ze(R,3)),J.setAttribute("normal",new Ze(H,3)),J.setIndex(X);let te=new We(J,new bt({color:"#ecebe6",roughness:.45})),ue=new We(new ki(.95,.06,.95),m);ue.position.y=1.85,te.castShadow=ue.castShadow=!0,V.add(te,ue),V.position.x=6.95}return E.mode=0,E}var Et=-22,Dr=11,ke=11,Ir=(Et+Dr)/2,vi=Dr-Et,sc=9.6,ni={feet:Array.from({length:4},()=>new je(0,-9,0,.16)),him:new je(0,0,-7.5,1.78),ball:new je(0,-9,0,.105)};function Y_(){let t=new Uint16Array(49152),i=[];for(let o=Et+3.7;o<Dr;o+=3.4)for(let c of[-6,0,6])i.push([c,7.5,o,0,-1,0,1,.93,.8,4.9]);for(let o of[-1,1])for(let c=Et+2;c<Dr;c+=3)i.push([o*ke,6,c,-o,-.15,0,.74,.87,1,3.6]);for(let o=-8;o<=8;o+=4)i.push([o,6.2,Et,0,-.15,1,.74,.87,1,4.4]);let r=(o,c,l,h,u,d)=>{let p=[0,0,0];for(let m of i){let v=m[0]-o,f=m[1]-c,g=m[2]-l,y=v*v+f*f+g*g+.5,x=Math.sqrt(y),b=Math.max(0,(v*h+f*u+g*d)/x),I=Math.max(0,-(v*m[3]+f*m[4]+g*m[5])/x),E=b*I/y*m[9];p[0]+=E*m[6],p[1]+=E*m[7],p[2]+=E*m[8]}return p},a=(o,c,l,h,u)=>{let d=(l*64*4+o*64+c)*4;for(let p=0;p<3;p++)t[d+p]=Ua.toHalfFloat(h[p]+u[p]);t[d+3]=Ua.toHalfFloat(1)};for(let o=0;o<48;o++)for(let c=0;c<64;c++){let l=(c+.5)/64,h=(o+.5)/48,u=-ke+2*ke*l,d=Et+vi*h,p=Et+vi*l,m=sc*h,v=.17*(1-h)+.07;a(0,c,o,r(u,0,d,0,1,0),[.15,.16,.185]),a(1,c,o,r(u,sc-.3,d,0,-1,0),[.2,.18,.155]),a(2,c,o,r(-ke+.05,m,p,1,0,0),[v*1.05,v*.98,v*.92]),a(3,c,o,r(u,m,Et+.05,0,0,1),[v*1.05,v*.98,v*.92])}let s=new Tn(t,256,48,dn,un);return s.minFilter=s.magFilter=an,s.needsUpdate=!0,s}var oa=.125,wf=-11.25,Sf=-.25,Tf=-22.25,Au=180,Eu=84,Af=268;function Z_(n){let e=new Uint8Array(Au*Eu*Af).fill(255),t=[0,0,0];for(let r of n){let a=r.elements,s=[a[12],a[13],a[14]],o=[],c=[];for(let d=0;d<3;d++){let p=[a[d*4],a[d*4+1],a[d*4+2]],m=Math.hypot(...p)||1e-6;c.push(m/2),o.push(p.map(v=>v/m))}let l=[0,1,2].map(d=>Math.abs(o[0][d])*c[0]+Math.abs(o[1][d])*c[1]+Math.abs(o[2][d])*c[2]+.78),h=[Math.max(0,Math.ceil((s[0]-l[0]-wf)/oa)),Math.max(0,Math.ceil((s[1]-l[1]-Sf)/oa)),Math.max(0,Math.ceil((s[2]-l[2]-Tf)/oa))],u=[Math.min(Au-1,Math.floor((s[0]+l[0]-wf)/oa)),Math.min(Eu-1,Math.floor((s[1]+l[1]-Sf)/oa)),Math.min(Af-1,Math.floor((s[2]+l[2]-Tf)/oa))];for(let d=h[2];d<=u[2];d++)for(let p=h[1];p<=u[1];p++){let m=Tf+d*oa-s[2],v=Sf+p*oa-s[1],f=(d*Eu+p)*Au+h[0];for(let g=h[0];g<=u[0];g++,f++){let y=wf+g*oa-s[0],x=0,b=-9;for(let V=0;V<3;V++){let _=Math.abs(y*o[V][0]+v*o[V][1]+m*o[V][2])-c[V];_>0&&(x+=_*_),_>b&&(b=_)}let I=b>0?Math.sqrt(x):b,E=(I+.2)*255;E<e[f]&&(e[f]=E<0?0:E)}}}let i=new lo(e,Au,Eu,Af);return i.format=bo,i.type=cr,i.minFilter=i.magFilter=an,i.unpackAlignment=1,i.needsUpdate=!0,i}var Ef=`
 // ombre degli atleti con penombra variabile: nitide al contatto, sfumate lontano dal corpo
 float softShadow(sampler2D m,vec4 c,vec2 fc){vec3 q=c.xyz/c.w;if(q.z>1.||any(lessThan(q.xy,vec2(.01)))||any(greaterThan(q.xy,vec2(.99))))return 1.;
  float a=fract(52.98*fract(dot(fc,vec2(.0671,.00584))))*6.283,b=0.,n=0.;q.z-=.0012;
  for(int i=0;i<12;i++){float r=sqrt((float(i)+.5)/12.)*.013,g=a+float(i)*2.39996;float z=unpackRGBAToDepth(texture2D(m,q.xy+vec2(cos(g),sin(g)*.62)*r));if(z<q.z){b+=z;n++;}}
  if(n<.5)return 1.;float w=clamp((q.z-b/n)*.145,.0010,.0125),s=0.;
  for(int i=0;i<22;i++){float r=sqrt((float(i)+.5)/22.)*w,g=a+float(i)*2.39996;s+=step(q.z,unpackRGBAToDepth(texture2D(m,q.xy+vec2(cos(g),sin(g)*.62)*r)));}
  return s/22.;}
`,K_=`
#ifndef OR_
#define OR_
uniform vec3 orSole,orVetri,orScena,orCielo,orMare;
#endif

 uniform highp sampler3D field;uniform float fine;
 float sd(vec3 p){return texture(field,(p-vec3(${(-11.25).toFixed(2)},${(-.25).toFixed(2)},${(-22.25).toFixed(2)})+.0625)/vec3(22.5,10.5,33.5)).r-.2;}
 // occlusione: lungo la normale lo spazio dovrebbe aprirsi; dove non succede c'\xE8 un altro elemento vicino
 float contact(vec3 p,vec3 n,float far){float o=0.,w=1.;
  for(int i=0;i<5;i++){if(far>9.&&(i==0||i==2))continue;float h=.05+.035*float(i)+.032*float(i*i);o+=w*max(0.,h-sd(p+n*h)-.012)/h;w*=.80;}
  return clamp(1.-.56*o,.10,1.);}
 // ombra morbida dalla lampada pi\xF9 vicina, tracciata nel campo di distanza
 float lampShade(vec3 p,vec3 n){vec3 l=vec3(clamp(floor(p.x/6.+.5),-1.,1.)*6.,7.4,0.);l.z=${(Et+3.7).toFixed(1)}+3.4*clamp(floor((p.z+${(-Et-3.7).toFixed(1)})/3.4+.5),0.,8.);
  vec3 q=p+n*.05,v=l-q;float L=length(v),t=.05,s=1.;v/=L;if(dot(v,n)<=0.)return .55;
  for(int i=0;i<9;i++){float d=sd(q+v*t);s=min(s,.5+3.4*(d-.015)/t);t+=clamp(d*.9,.07,.55);if(t>min(L-.5,3.4)||s<0.)break;}
  s=clamp(s,0.,1.);return mix(.46,1.,s*s*(3.-2.*s));}
 // sole dalle finestre: penombra che cresce con la distanza dal vetro
 float sunIn(vec3 p){float t=(p.x+${ke}.)/${.575};vec2 h=vec2(p.y+t*${.78},p.z-t*${.247});float s=.03+.026*t,z=h.y+${-Et-2}.;float k=clamp(floor(z/3.+.5),0.,10.);z-=k*3.;
  return smoothstep(.95+s,.95-s,abs(h.x-6.))*smoothstep(1.15+s,1.15-s,abs(z))*smoothstep(.02,.05+s,abs(z)+s*.6);}
 uniform float netOn;uniform vec3 netCol;uniform sampler2D bake;uniform vec4 feet[4],him,balls;varying vec3 vW;
 float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
 float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
 vec3 tile(float k,float u,float v){return texture2D(bake,vec2((k+clamp(u,.01,.99))*.25,clamp(v,.012,.988))).rgb;}
 vec3 baked(vec3 p,vec3 n){vec3 a=n*n;float x=(p.x+${ke}.)/${2*ke}.,z=(p.z+${-Et}.)/${vi}.,y=p.y/${sc};
  return a.y*tile(n.y>0.?0.:1.,x,z)+a.x*tile(2.,z,y)+a.z*tile(3.,x,y);}
 float corner(float d,float k,float n){return 1.-k*(.55*exp(-max(d,0.)/1.6))*(1.-abs(n));}
 float occ(vec3 p,vec3 n,float far){bool open=sd(p+n*.74)>.715;return (fine>.5?(open?1.:contact(p,n,far))*(open&&n.y>.5||far>13.||n.y<-.2?(n.y>.5?1.:.86):mix(lampShade(p,n),.90,smoothstep(9.,13.,far))):.9)*corner(p.y,.60,n.y)*corner(${ke}.-abs(p.x),.50,n.x)*corner(p.z+${-Et}.,.50,n.z)*corner(${Dr}.-p.z,.5,n.z)*corner(${sc}-p.y,.42,n.y);}
 float bx(float x,float h,float s){return smoothstep(h+s,h-s,abs(x));}
 // la sala vista nel riflesso: lampade, finestre e fasce delle pareti, tanto pi\xF9 morbide quanto pi\xF9 lontane
 vec3 room(vec3 o,vec3 r,float ro){
  float tx=((r.x>0.?${ke}.:-${ke}.)-o.x)/r.x,tz=((r.z>0.?${Dr}.:${Et}.)-o.z)/r.z,ty=(${sc}-o.y)/max(r.y,1e-3),t=min(tx,min(ty,tz));vec3 h=o+r*t,c;
  float s=.05+t*ro;
  if(t==ty)c=vec3(.23,.245,.28);
  else{float w=t==tx?h.z:h.x;bool side=t==tx;
   c=mix(vec3(.62,.60,.56),vec3(.62,.40,.10),bx(h.y-2.55,.75,s));
   c=mix(c,side&&r.x>0.?vec3(.20,.13,.44):vec3(.03,.06,.20),smoothstep(1.8+s,1.8-s,h.y));
   float q=side?(w+${-Et-2}.)/3.:w/4.;q=abs(fract(q+.5)-.5)*(side?3.:4.);
   c=mix(c,vec3(1.45,1.62,1.85)*orVetri,bx(h.y-6.1,side?.95:.65,s)*bx(q,side?1.15:1.3,s)*(side?1.:step(abs(w),9.6)));
   c*=.55+.45*smoothstep(0.,2.5,h.y);}
  float tl=(7.5-o.y)/max(r.y,1e-3);if(tl<t){vec2 q=o.xz+r.xz*tl;float sl=.05+tl*ro*.9,k=(q.y+${(-Et-3.7).toFixed(1)})/3.4;q.x-=6.*clamp(floor(q.x/6.+.5),-1.,1.);q.y=(k-clamp(floor(k+.5),0.,8.))*3.4;
   c+=vec3(5.2,4.8,4.1)*bx(q.x,.475,sl)*bx(q.y,.19,sl)*min(1.,.19/sl+.16);}
  if(netOn>1.5){float tn=(-3.75-o.z)/r.z,ny=o.y+r.y*tn,nx=abs(o.x+r.x*tn);if(tn>0.&&tn<t){c=mix(c,netCol,smoothstep(2.43+s,2.43-s,ny)*smoothstep(4.75+s,4.75-s,nx));if(ny<2.43)t=min(t,tn);}}
  // il compagno e la palla si specchiano
  vec2 d=o.xz-him.xz;float A=dot(r.xz,r.xz),tc=-dot(d,r.xz)/max(A,1e-4),y=o.y+r.y*tc;
  if(tc>0.&&tc<t){float g=length(d+r.xz*tc);c=mix(c,mix(vec3(.36,.22,.15),vec3(.20,.21,.26),smoothstep(.5,.9,y)),smoothstep(.27+s*.6,.13,g)*smoothstep(him.w+s,him.w-.12-s,y)*.92);}
  vec3 b=balls.xyz-o;float tb=dot(b,r);if(tb>0.)c=mix(c,vec3(.62,.44,.08),smoothstep(balls.w*1.5+s*.5,balls.w*.5,length(b-r*tb)));
  return c;}
`,Do={ora:null};function vv(n,e,t){let i={field:{value:null},fine:{value:1},bake:{value:Y_()},feet:{value:ni.feet},him:{value:ni.him},balls:{value:ni.ball},zone:{value:0},planks:{value:null},boards:{value:null},wear:{value:null},...sa},r=(S,L=0,Z=null,oe=[6,3,1,6][L],Q=!1)=>(S.userData={kind:L,cls:oe,surf:Q},S.onBeforeCompile=le=>{Object.assign(le.uniforms,i,en,{cls:{value:oe}}),Z&&(le.uniforms.tint={value:new $e(Z)}),le.vertexShader=(Q?`attribute vec3 aS;varying vec3 vS;
`:"")+`varying vec3 vW;
`+le.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
    ${Q?"vS=aS;":""}
    vec4 wq=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     wq=instanceMatrix*wq;
    #endif
    vW=(modelMatrix*wq).xyz;`),le.fragmentShader="uniform float zone;"+(Q?`varying vec3 vS;
#define cls int(vS.z+.5)
`:`uniform int cls;
`)+K_+xs+(L===1?"uniform sampler2D planks,boards,wear;"+(Z?"uniform vec3 tint;":""):"")+`
`+le.fragmentShader.replace("#include <roughnessmap_fragment>",Q?"float roughnessFactor=vS.x;":"#include <roughnessmap_fragment>").replace("#include <metalnessmap_fragment>",Q?"float metalnessFactor=vS.y;":"#include <metalnessmap_fragment>").replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
`+Ef).replace("#include <map_fragment>",[`#include <map_fragment>
 diffuseColor.rgb*=.93+.14*vn(vW*1.4);`,`vec2 bu=vec2(vW.x/1.5,vW.z/4.2);vec3 wood=texture2D(planks,bu).rgb;vec4 bd=texture2D(boards,bu);float worn=vn(vec3(vW.xz*vec2(.9,.35),3.));
      diffuseColor.rgb=${Z?"tint*(.50+.95*dot(wood,vec3(.3,.5,.2)))*(.80+.32*worn)":"wood*mix(vec3(.80,.72,.62),vec3(.98,.93,.88),worn)"};
      vec3 wr=texture2D(wear,vec2((vW.x+${ke}.)/${2*ke}.,(vW.z+${-Et}.)/${vi}.)).rgb;diffuseColor.rgb*=1.-.55*wr.r;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.78,.70),wr.g*.85);`,`#include <map_fragment>
      {vec2 q=abs(vW.x)>${ke-.3}?vW.zy:vW.xy;q/=vec2(.42,.21);q.x+=.5*mod(floor(q.y),2.);vec2 f=abs(fract(q)-.5),id=floor(q);
       float mort=max(smoothstep(.47,.495,f.x),smoothstep(.44,.49,f.y))*exp(-length(vViewPosition)*.045);
       diffuseColor.rgb*=1.+(smoothstep(.36,.44,fract(q.y)-.5)-smoothstep(.36,.44,.5-fract(q.y)))*.10*exp(-length(vViewPosition)*.07);diffuseColor.rgb*=(1.-.30*mort)*(.95+.07*h31(vec3(id,1.)))*(.92+.13*vn(vW*vec3(.7,.35,.7)));}`,`#include <map_fragment>
 diffuseColor.rgb*=.86+.22*vn(vW*2.2);`][L]).replace("#include <lights_fragment_begin>",`
#undef RE_Direct
#define RE_Direct(a,b,c,d,e,f,g)
#include <lights_fragment_begin>`).replace("#include <lights_fragment_maps>","").replace("#include <lights_fragment_end>",`
     {vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz),E=baked(vW,wn);${L===1?"":"if(relief>0.){vec3 mn=wn;float mr=rilievo(vW,mn,cls,length(vViewPosition));E*=mr;}"}float ao=occ(vW,wn,length(vViewPosition)),sh=1.;
      #if defined(USE_SHADOWMAP)&&NUM_DIR_LIGHT_SHADOWS>0
       if(wn.y>.1)sh=softShadow(directionalShadowMap[0],vDirectionalShadowCoord[0],gl_FragCoord.xy);
      #endif
      if(wn.y>.6){       for(int i=0;i<4;i++){vec2 d=vW.xz-feet[i].xz;ao*=1.-.62*exp(-dot(d,d)/(feet[i].w*feet[i].w))*exp(-max(0.,feet[i].y-vW.y)*9.);}
if(netOn>1.5)ao*=1.-.5*exp(-abs(vW.z+3.75)/.5)*smoothstep(5.,4.5,abs(vW.x));if(netOn>.5)for(int i=0;i<2;i++){vec2 d=vec2(abs(vW.x)-5.15,vW.z+3.75);ao*=1.-.35*exp(-dot(d,d)/.09);}
       vec2 b=vW.xz-balls.xz;float bh=max(0.,balls.y-vW.y);ao*=1.-.5*exp(-dot(b,b)/(.012+bh*bh*.12))*exp(-bh*1.7);}
      reflectedLight.directDiffuse=vec3(0.);E=E*ao*mix(.30,1.,sh)+vec3(2.5,2.02,1.42)*orSole*max(0.,dot(wn,-vec3(.575,-.780,.247)))*sunIn(vW+wn*.02)*step(sd(vW+wn*.30)*-1.,-.08);float dim=mix(1.,.10+.90*step(.6,wn.y)*exp(-pow(length((vW.xz-vec2(0.,-3.75))/vec2(3.0,5.4)),2.6)),zone);E*=dim;reflectedLight.indirectDiffuse=material.diffuseColor*E;
      ${L===1?`
      // lacca: ogni listone \xE8 inclinato di un soffio, e il riflesso si spezza da una tavola all'altra
      vec3 V=normalize(cameraPosition-vW),N=normalize(vec3((bd.x-.5)*.030+(vn(vW*vec3(9.,1.,2.5))-.5)*.010,1.,(bd.y-.5)*.022));if(relief>0.){vec4 mt=texture(mic,vec3(vW.zx/vec2(.6,.6),3.));N=normalize(N+vec3((mt.y-.5)*.030*relief,0.,(mt.x-.5)*.030*relief));reflectedLight.indirectDiffuse*=1.+(mt.z-.5)*.10*relief;}
      float nv=max(.02,dot(N,V)),ro=.012+.050*bd.z*(.5+worn)+.10*wr.r+.12*wr.g,F=(.045+.80*pow(1.-nv,4.2))*(1.-.45*bd.z)*mix(.55,1.,ao);
      vec3 rr=reflect(-V,N);rr.y=max(rr.y,.012);
      reflectedLight.directSpecular=vec3(0.);reflectedLight.indirectSpecular=room(vW,rr,ro)*F*mix(1.,.22,zone);reflectedLight.indirectDiffuse*=1.-.6*F;`:"reflectedLight.directSpecular=vec3(0.);{vec3 V=normalize(cameraPosition-vW),R=reflect(-V,wn);float nv=max(0.,dot(wn,V)),g=1.-roughnessFactor,f=.036+(.05+.75*g*g)*pow(1.-nv,5.);reflectedLight.indirectSpecular=mix(vec3(.42,.42,.44),vec3(.95,.96,1.),smoothstep(-.5,.9,R.y))*f*ao*.8*dim;}"}}`)},S.customProgramCacheKey=()=>"gym"+L+!!Z+Q,S),a=(S,L,Z={},oe=0,Q)=>r(new bt({color:S,roughness:L,...Z}),oe,null,Q),s=a("#d6d0c4",.9,{},2),o=a("#c2924a",.75,{},2),c=a("#213a69",.55,{},3),l=a("#9a6a3c",.55,{},0,3),h=a("#2a2e38",.8,{metalness:.3},0,4),u=a("#dfe3e8",.5,{metalness:0},0,4),d=a("#b9bcc0",.9,{},0,2),p=a("#c3c8cf",.45,{metalness:0},0,4),m=a("#46329c",.42,{side:Bt},0,6),v=a("#8c97a8",.5,{},0,0),f=a("#eceef0",.45,{},0,0),g=a("#d8541c",.45,{},0,0),y=new ci({color:new $e("#cfe0ff").multiplyScalar(1.7)}),x=new ci({color:new $e("#fff6e0").multiplyScalar(5)}),b=new Map,I=new Ue,E=new ct,V=new xn,_=(S,L,Z,oe,Q,le,ge,xe=0,be=0,he=!1)=>{let Te=S.uuid+he;b.has(Te)||b.set(Te,{mat:S,cast:he,list:[]}),b.get(Te).list.push(I.compose(new z(Q,le,ge),E.setFromEuler(V.set(be,0,xe)).clone(),new z(L,Z,oe)).clone())},D,k=e(512,1024,(S,L,Z)=>{D=S,S.fillStyle="rgb(128,128,90)",S.fillRect(0,0,L,Z)},!1),R=e(1024,2048,(S,L,Z)=>{for(let oe=0;oe<L;oe+=64)for(let Q=-600;Q<Z;){let le=320+t()*620,ge=57+t()*11;S.fillStyle=`hsl(${31+t()*5},${46+t()*9}%,${ge}%)`,S.fillRect(oe,Q,64,le),D.fillStyle=`rgb(${t()*255|0},${t()*255|0},${50+t()*110|0})`,D.fillRect(oe/2,Q/2,32,le/2),D.fillStyle="rgb(128,128,255)",D.fillRect(oe/2,Q/2,32,1),D.fillRect(oe/2,Q/2,1,le/2),S.fillStyle="rgba(70,38,14,.42)",S.fillRect(oe,Q,64,2.5),S.fillRect(oe,Q,2,le);for(let xe=0;xe<26;xe++)S.fillStyle=`rgba(${t()<.55?"96,54,20":"255,232,190"},${.05+t()*.1})`,S.fillRect(oe+t()*62,Q+t()*le*.7,1+t(),le*(.15+t()*.5));Q+=le}});R.wrapS=R.wrapT=Sn,R.anisotropy=16,k.wrapS=k.wrapT=Sn,k.anisotropy=16,i.planks.value=R,i.boards.value=k,i.wear.value=e(1408,2112,(S,L,Z)=>{S.fillStyle="#000",S.fillRect(0,0,L,Z),S.globalCompositeOperation="lighter";let oe=L/(2*ke),Q=ge=>(ge+ke)*oe,le=ge=>(ge-Et)*oe;S.lineCap="round";for(let ge=0;ge<520;ge++){let xe=t()<.7,be=xe?(t()+t()-1)*3.2:(t()-.5)*10,he=xe?(t()<.5?0:-7.5)+(t()+t()-1)*2.6:-20+t()*29,Te=t()*6.28,Re=.05+t()*.32,_e=(t()-.5)*.25;S.strokeStyle=`rgba(255,0,0,${.05+t()*t()*.5})`,S.lineWidth=1+t()*2.6,S.beginPath(),S.moveTo(Q(be),le(he)),S.quadraticCurveTo(Q(be+Math.cos(Te)*Re/2-Math.sin(Te)*_e),le(he+Math.sin(Te)*Re/2+Math.cos(Te)*_e),Q(be+Math.cos(Te)*Re),le(he+Math.sin(Te)*Re)),S.stroke()}for(let ge=0;ge<46;ge++){let xe=Q((t()-.5)*9),be=le(-16+t()*22),he=S.createRadialGradient(xe,be,0,xe,be,9);he.addColorStop(0,"rgba(255,0,0,.13)"),he.addColorStop(1,"rgba(255,0,0,0)"),S.fillStyle=he,S.fillRect(xe-9,be-9,18,18)}S.fillStyle="#0f0";for(let[ge,xe,be]of[[-2.6,-3.75,0],[2.6,-3.75,0],[-2.6,-3.75,1.57],[2.6,-3.75,1.57],[-4.9,1.4,.1],[4.95,-9.2,-.06]])S.save(),S.translate(Q(ge),le(xe)),S.rotate(be),S.fillRect(-.16*oe,-.024*oe,.32*oe,.048*oe),S.restore()},!1);let H=new Map,X=(S,L,Z,oe,Q)=>{S.rotateX(-Math.PI/2).translate(Z,oe,Q),H.has(L)||H.set(L,[]),H.get(L).push(S)},Y=S=>{let L=new ht,Z=[],oe=0;for(let Q of S){for(let le of Q.index.array)Z.push(le+oe);oe+=Q.attributes.position.count}for(let[Q,le]of[["position",3],["normal",3],["uv",2]]){let ge=new Float32Array(oe*le),xe=0;for(let be of S)ge.set(be.attributes[Q].array,xe),xe+=be.attributes[Q].array.length;L.setAttribute(Q,new Ze(ge,le))}return L.setIndex(Z),L};X(new Nt(2*ke,vi),r(new bt({roughness:1}),1),0,0,Ir);let J=r(new bt({roughness:1}),1,"#235089"),te=r(new bt({roughness:1}),1,"#e9e6de");for(let S of[-1,1])X(new Nt(ke-5.2,vi),J,S*(5.2+(ke-5.2)/2),.0015,Ir);let ue=(S,L,Z,oe)=>X(new Nt(Z,oe),te,S,.004,L);for(let S of[-4.5,4.5])ue(S,-4.5,.055,18);for(let S of[4.5,-1.5,-4.5,-7.5,-13.5])ue(0,S,9.05,.055);for(let S of[-1,1])ue(S*5.2,Ir,.05,vi);X(new mo(1.8,72),J,0,.0025,-7.5),X(new Ca(1.78,1.835,90),te,0,.0045,-7.5),X(new Ca(1.78,1.835,90),te,0,.0045,1.2),X(new Ca(5.6,5.655,120,1,Math.PI*1.12,Math.PI*.76),te,0,.0045,-1.6),_(s,2*ke,9.5,.2,0,4.75,Et-.1),_(s,2*ke,9.5,.2,0,4.75,Dr+.1);for(let S of[-1,1]){_(s,.2,9.5,vi,S*(ke+.1),4.75,Ir),_(o,.05,1.5,vi,S*(ke-.01),2.55,Ir);for(let L=Et+2;L<Dr;L+=3)_(y,.06,1.9,2.3,S*(ke-.02),6,L),_(h,.1,2,.07,S*(ke-.05),6,L),_(h,.1,.07,2.4,S*(ke-.05),6.95,L),_(h,.1,.07,2.4,S*(ke-.05),5.05,L),_(d,.28,9.5,.34,S*(ke-.12),4.75,L+1.5)}_(o,2*ke,1.5,.05,0,2.55,Et+.02);for(let S=-ke+.8;S<ke;S+=1.6)_(c,1.54,1.8,.16,S,.9,Et+.1);for(let S=Et+1;S<Dr;S+=2)_(c,.14,1.8,1.93,-ke+.08,.9,S);for(let S=-8;S<=8;S+=4)_(y,2.6,1.3,.06,S,6.2,Et+.03),_(h,.07,1.3,.1,S,6.2,Et+.06);for(let S of[-7,-5.5,5.5,7]){for(let L of[-.45,.45])_(l,.07,3,.07,S+L,1.5,Et+.26);for(let L=.3;L<3;L+=.2)_(l,.9,.045,.045,S,L,Et+.29)}let re=null,de=[],ae=(S,L)=>{let Z=new po([[-.23,.245],[-.2,.262],[-.02,.235],[.12,.235],[.185,.29],[.215,.42],[.235,.56],[.245,.585]].map(be=>new z(be[0],be[1],0))),oe=L.length-1,Q=[],le=[];for(let be of[0,1])for(let he=0;he<=S;he++){let Te=Z.getPoint(he/S),Re=Z.getTangent(he/S),_e=-Re.y,Me=Re.x;for(let Ae=0;Ae<=oe;Ae++){let Le=L[Ae],qe=he/S,nt=.215*(1-.16*Math.pow(Math.abs(qe*2-1),6)),He=.028*Le*Le,it=(be?-.013:.013)*(1-Math.pow(Math.abs(Le),8))+He;Q.push(Te.x+_e*it,Te.y+Me*it,Le*nt)}}let ge=(be,he,Te)=>be*(S+1)*(oe+1)+he*(oe+1)+Te;for(let be=0;be<S;be++)for(let he=0;he<oe;he++)le.push(ge(0,be,he),ge(0,be,he+1),ge(0,be+1,he),ge(0,be,he+1),ge(0,be+1,he+1),ge(0,be+1,he),ge(1,be,he),ge(1,be+1,he),ge(1,be,he+1),ge(1,be,he+1),ge(1,be+1,he),ge(1,be+1,he+1));let xe=new ht;return xe.setAttribute("position",new Be(Q,3)),xe.setIndex(le),xe.computeVertexNormals(),xe},$=ae(16,[-1,-.75,-.5,-.25,0,.25,.5,.75,1]),ee=ae(12,[-1,-.86,0,.86,1]),pe=null;for(let S=0;S<4;S++){_(d,.9,.42*(S+1),24,ke-.55-(3-S)*.9,.21*(S+1),-8);for(let L=-19.4;L<3.6;L+=.56)t()>.05&&de.push(I.makeTranslation(ke-.62-(3-S)*.9,.42*(S+1),L).clone())}{let S=pe=new Hi(ee,m,de.length);de.forEach((L,Z)=>S.setMatrixAt(Z,L)),S.receiveShadow=!0,S.computeBoundingSphere(),n.add(S);for(let L of de){let Z=new z().setFromMatrixPosition(L);_(h,.05,.24,.05,Z.x,Z.y+.12,Z.z)}}for(let S=0;S<4;S++)_(h,.012,.05,24,ke-1.006-(3-S)*.9,.42*(S+1)-.03,-8);for(let S=-19.6;S<4;S+=2.4)_(u,.045,1,.045,7.36,.5,S);for(let S of[.55,1])_(u,.045,.045,23.9,7.36,S,-8);let ne=(S,L,Z,oe,Q,le,ge,xe=0)=>{let be=e(1024,Math.round(1024*L/S),ge),he=xe?new ci({map:be,color:new $e(xe,xe,xe)}):r(new bt({map:be,roughness:.7})),Te=new We(new Nt(S,L),he);return Te.position.set(Z,oe,Q),Te.rotation.y=le,n.add(Te),Te};_(h,3.3,1.5,.14,0,4.35,Et+.12),ne(3.1,1.32,0,4.35,Et+.2,0,(S,L,Z)=>{S.fillStyle="#07090d",S.fillRect(0,0,L,Z),S.textAlign="center",S.textBaseline="middle",S.fillStyle="#c9d2e2",S.font="700 58px system-ui,sans-serif",S.fillText("HOME",190,62),S.fillText("AWAY",L-190,62),S.fillText("SET",L/2,62),S.fillStyle="#ff4a2e",S.font="800 210px ui-monospace,monospace",S.fillText("21",190,235),S.fillText("18",L-190,235),S.fillStyle="#ffc23a",S.font="800 120px ui-monospace,monospace",S.fillText("2",L/2,190),S.font="800 84px ui-monospace,monospace",S.fillText("12:47",L/2,330)},1.5);{let Z=ke-.33,oe=4.05,Q=-8.5,le;le=e(4096,369,(he,Te,Re)=>{let _e=he.createLinearGradient(0,0,0,Re);_e.addColorStop(0,"#1d1450"),_e.addColorStop(1,"#0f0a2c"),he.fillStyle=_e,he.fillRect(0,0,Te,Re),he.lineCap="round";for(let Me=0;Me<70;Me++){let Ae=Me<35,Le=Ae?t()*430:Te-430+t()*330,qe=t()*Re,nt=60+t()*170;he.strokeStyle=`rgba(244,243,238,${.1+t()*.5})`,he.lineWidth=2+t()*9,he.beginPath(),he.moveTo(Le,qe),he.quadraticCurveTo(Le+nt*.5,qe-30-t()*30,Le+nt,qe-40-t()*60),he.stroke()}he.fillStyle="#f4f3ee",he.fillRect(0,14,Te,8),he.fillRect(0,Re-22,Te,8),he.textAlign="center",he.textBaseline="middle",he.font='900 214px "Arial Black",Impact,system-ui,sans-serif';{let Ae=jt.box;for(let Le of[Te/2,520,Te-520])he.save(),he.translate(Le-(Ae[0]+Ae[2]/2)*.262,Re/2-(Ae[1]+Ae[3]/2)*.262),he.scale(.262,.262),he.fillStyle="#fff",he.fill(new Path2D(jt.word),"evenodd"),he.fillStyle="#3dffa0",he.fill(new Path2D(jt.mark+jt.ball)),he.restore()}he.fillStyle="#f4f3ee",he.font='italic 900 104px "Sofia Extra",sans-serif',he.fillText("READ IT. TIME IT.",Te/2-850,Re/2+4),he.fillText("THE NEXT BALL IS YOURS",Te/2+850,Re/2+4)});let ge=new Nt(15,1.35,180,8),xe=ge.attributes.position;for(let he=0;he<xe.count;he++){let Te=xe.getX(he),Re=xe.getY(he),_e=.5-Re/1.35,Me=Math.cos((Te+Q*0)/3*6.283);xe.setZ(he,.022*Math.sin(Te*5.3+_e*1.2)*(.35+_e)+.03*_e*Math.sin(Te*1.7)),xe.setY(he,Re-.035*(1+Me)*.5*(1-_e*.4))}ge.computeVertexNormals(),le.anisotropy=16;let be=new We(ge,r(new bt({map:le,roughness:.72,side:Bt})));be.position.set(Z,oe,Q),be.rotation.y=-Math.PI/2,n.add(be),_(u,.03,.03,15+.2,Z-.005,oe+1.35/2-.01,Q),re=[.05,1.35,15,Z+.01,oe,Q]}for(let S of[-9.4,9.4]){_(h,1.9,2.25,.1,S,1.12,Et+.22);for(let L of[-.44,.44])_(v,.84,2.08,.06,S+L,1.06,Et+.27),_(u,.62,.05,.06,S+L,1.02,Et+.33);ne(.62,.26,S,2.44,Et+.24,0,(L,Z,oe)=>{L.fillStyle="#0c8f4c",L.fillRect(0,0,Z,oe),L.fillStyle="#fff",L.textAlign="center",L.textBaseline="middle",L.font="800 230px system-ui,sans-serif",L.fillText("EXIT",Z/2,oe/2+12)},1.35)}let me=r(new bt({color:"#efeee8",roughness:.8}));for(let S of[-16,-3]){for(let le of[3.05,3.5])_(h,.012,.04,.63,-ke+.655,le,S);for(let le of[-.295,.295])_(h,.012,.45,.04,-ke+.655,3.275,S+le);_(g,.24,.1,.14,-ke+.75,3.02,S),_(f,.05,1.05,1.8,-ke+.62,3.35,S),_(h,.055,.05,1.84,-ke+.62,3.86,S),_(h,.055,.05,1.84,-ke+.62,2.84,S);for(let le of[-.6,.6])_(u,.6,.06,.06,-ke+.32,3.35,S+le);let L=new We(new go(.225,.012,8,28),g);L.rotation.x=Math.PI/2,L.position.set(-ke+.9,3.05,S),n.add(L);let Z=[],oe=new z(0,1,0);for(let le=0;le<12;le++)for(let ge of[-1,1]){let xe=le*Math.PI/6,be=xe+ge*.7,he=new z(.222*Math.cos(xe),0,.222*Math.sin(xe)),Te=new z(.13*Math.cos(be),-.42,.13*Math.sin(be)),Re=Te.clone().sub(he);Z.push(new Ue().compose(he.clone().add(Te).multiplyScalar(.5),new ct().setFromUnitVectors(oe,Re.clone().normalize()),new z(1,Re.length(),1)))}let Q=new Hi(new lr(.0042,.0042,1,5),me,24);Z.forEach((le,ge)=>Q.setMatrixAt(ge,le)),Q.position.set(-ke+.9,3.04,S),Q.computeBoundingSphere(),n.add(Q)}{for(let Q of[-.42,.42])for(let le of[-.3,.3])_(u,.03,.95,.03,-8.6+le,.55,-7.2+Q),_(h,.05,.07,.05,-8.6+le,.05,-7.2+Q);for(let Q of[.42,1.02])for(let le of[-.42,.42])_(u,.62,.025,.025,-8.6,Q,-7.2+le);for(let Q of[.42,1.02])for(let le of[-.3,.3])_(u,.025,.025,.86,-8.6+le,Q,-7.2);let Z=[];for(let Q=0;Q<2;Q++)for(let le=0;le<3;le++)for(let ge=0;ge<4;ge++)Z.push([-8.6-.2+le*.2+Q*.03,.52+Q*.19,-7.2-.31+ge*.207]);let oe=new Hi(new Wi(.103,20,14),r(new bt({map:e(256,128,(Q,le,ge)=>{Q.fillStyle="#e8a623",Q.fillRect(0,0,le,ge),Q.strokeStyle="#17206b",Q.lineWidth=26;for(let xe=0;xe<4;xe++)Q.beginPath(),Q.moveTo(xe*le/4,-10),Q.bezierCurveTo(xe*le/4+60,ge*.35,xe*le/4-20,ge*.65,xe*le/4+40,ge+10),Q.stroke()}),roughness:.5})),Z.length);Z.forEach((Q,le)=>oe.setMatrixAt(le,I.compose(new z(...Q),E.setFromEuler(V.set(le*1.7,le*2.3,le)).clone(),new z(1,1,1)))),oe.computeBoundingSphere(),n.add(oe)}let P=e(256,256,(S,L)=>{for(let Z=0;Z<L;Z+=16){let oe=S.createLinearGradient(Z,0,Z+16,0);oe.addColorStop(0,"#868c96"),oe.addColorStop(.35,"#b2b8c0"),oe.addColorStop(.6,"#a2a8b0"),oe.addColorStop(1,"#848a94"),S.fillStyle=oe,S.fillRect(Z,0,16,L)}S.fillStyle="rgba(30,34,40,.45)",S.fillRect(0,0,L,3)});P.wrapS=P.wrapT=Sn,P.repeat.set(11,9);let A=r(new bt({map:P,color:"#aeb6c2",roughness:.8}),0,null,4);for(let S of[-1,1]){let L=new We(new Nt(ke+.4,vi),A);L.rotation.set(Math.PI/2,S*.13,0,"XYZ"),L.position.set(S*ke/2,9.35,Ir),n.add(L)}let F=S=>9.95-Math.abs(S)*.13,W=(S,L,Z,oe,Q,le)=>_(u,Math.hypot(Z-S,oe-L),le,le,(S+Z)/2,(L+oe)/2,Q,Math.atan2(oe-L,Z-S));for(let S=Et+2;S<=Dr;S+=3.4){W(-ke,F(ke),0,F(0),S,.13),W(0,F(0),ke,F(ke),S,.13),W(-ke,7.9,ke,7.9,S,.12);for(let L=-ke,Z=0;L<ke-.1;L+=1.57,Z++)W(L,Z%2?F(L):7.9,Math.min(ke,L+1.57),Z%2?7.9:F(Math.min(ke,L+1.57)),S,.055);for(let L of[-6,0,6])_(h,1.1,.08,.5,L,7.55,S+1.7),_(x,.95,.02,.38,L,7.5,S+1.7)}for(let S of[-7,-3,3,7])_(u,.09,.09,vi,S,8.6,Ir);_(p,.75,.6,vi,-4.6,8.35,Ir);for(let S of[-1,1])_(h,.07,.44,.3,-8.4+S,.22,-12,0,0,!0);_(l,2.4,.08,.36,-8.4,.46,-12,0,0,!0);let U=new ki(1,1,1);for(let[S,L]of H){let Z=new We(Y(L),S);Z.receiveShadow=!0,n.add(Z)}let C=new Map,w=new ci,T=new ci,G=0;Do.ora=S=>{S&&(Do.c=S);let L=Do.c||{x:1,y:1,z:1};T.color.setRGB(L.x,L.y,L.z,Kr).multiplyScalar(1-.93*G)};for(let S of b.values()){let L=S.mat.userData,Z=S.mat===y?"vetri":S.mat.isMeshBasicMaterial?"luci":L.kind+"/"+S.cast;C.has(Z)||C.set(Z,{cast:S.cast,kind:L.kind,luci:Z==="luci"||Z==="vetri",vetri:Z==="vetri",L:[]}),C.get(Z).L.push(S)}for(let S of C.values()){let L=S.L.reduce((ge,xe)=>ge+xe.list.length,0),Z=U.clone(),oe=new Float32Array(L*3),Q=new Hi(Z,S.vetri?T:S.luci?w:r(new bt,S.kind,null,0,!0),L),le=0;for(let{mat:ge,list:xe}of S.L)for(let be of xe)Q.setMatrixAt(le,be),Q.setColorAt(le,ge.color),oe.set([ge.roughness||0,ge.metalness||0,ge.userData.cls||0],le*3),le++;S.luci||Z.setAttribute("aS",new Jn(oe,3)),Q.receiveShadow=!0,Q.castShadow=S.cast,Q.computeBoundingSphere(),n.add(Q)}let se=[];for(let{list:S}of b.values())se.push(...S);let q=(S,L,Z,oe,Q,le,ge=0)=>se.push(new Ue().compose(new z(oe,Q,le),new ct().setFromEuler(new xn(0,0,ge)),new z(S,L,Z)));for(let S of de){let L=new z().setFromMatrixPosition(S);q(.4,.05,.42,L.x-.03,L.y+.245,L.z),q(.05,.32,.42,L.x+.215,L.y+.43,L.z)}q(.6,.42,.82,-8.6,.7,-7.2),q(...re),q(2*ke+1,.4,vi+1,0,-.2,Ir);for(let S of[-1,1])q(ke+.6,.3,vi+1,S*ke/2,9.53,Ir,-S*.13);return i.field.value=Z_(se),{set vicino(S){pe.geometry=S?$:ee},set fine(S){i.fine.value=S?1:0},set zone(S){i.zone.value=S,w.color.setScalar(1-.93*S),G=S,Do.ora()}}}var ii={rifMap:{value:null},rifM:{value:new Ue},rifOn:{value:0},rifPass:{value:0},rifVero:{value:1},rifDue:{value:0},rifM2:{value:new Ue},rifLato:{value:new Se}};function yv(n,e,t,i){let r=matchMedia("(pointer:coarse)").matches,a=!0,s=new yn(r?512:1024,r?384:768,{type:un,generateMipmaps:!0,minFilter:In,magFilter:an}),o=new vn(104,4/3,.05,160),c=new xn(0,0,0,"YXZ"),l=new z,h=new Ue().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);ii.rifMap.value=s.texture;let u=0,d=!1,p=r?512:1024,m=r?384:768;return{get on(){return u},set on(v){u=+v||0,ii.rifOn.value=u,a=u>=1,ii.rifVero.value=a?.6:0},render(v=.8){if(!u||!a)return;let f=v>1;f!==d&&(d=f,s.setSize(d?p*2:p,m)),ii.rifDue.value=d?1:0,t.updateMatrixWorld(),t.getWorldDirection(l);let g=i().filter(b=>b.visible);for(let b of g)b.visible=!1;let y=n.shadowMap.autoUpdate,x=n.shadowMap.needsUpdate;if(n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!1,ii.rifPass.value=1,ii.rifMap.value=null,n.setRenderTarget(s),o.position.set(t.position.x,-t.position.y,t.position.z),d){let b=Math.atan2(-l.x,-l.z),I=.035,E=Math.min(1.13,Math.max(.8,(v+.1+I)/2+.02)),V=Math.tan(E)*.05;ii.rifLato.value.set(Math.cos(b),-Math.sin(b)),s.scissorTest=!0;for(let _=0;_<2;_++){c.set(0,b+(_?-1:1)*(E-I),0),o.quaternion.setFromEuler(c),o.updateMatrixWorld(),o.projectionMatrix.makePerspective(-V,V,2.6*.05,-.14*.05,.05,160),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),(_?ii.rifM2:ii.rifM).value.multiplyMatrices(h,o.projectionMatrix).multiply(o.matrixWorldInverse),s.viewport.set(_*p,0,p,m),s.scissor.set(_*p,0,p,m),n.setRenderTarget(s),_||(s.scissorTest=!1,n.setRenderTarget(s),n.clear(),s.scissorTest=!0,n.setRenderTarget(s));let D=n.autoClear;n.autoClear=!1,s.texture.generateMipmaps=!!_,n.render(e,o),n.autoClear=D}s.scissorTest=!1,s.viewport.set(0,0,p*2,m)}else c.set(.62+Math.max(0,-Math.asin(l.y))*.45,Math.atan2(-l.x,-l.z),0),o.quaternion.setFromEuler(c),o.updateMatrixWorld(),o.updateProjectionMatrix(),ii.rifM.value.multiplyMatrices(h,o.projectionMatrix).multiply(o.matrixWorldInverse),n.clear(),n.render(e,o);ii.rifMap.value=s.texture,ii.rifPass.value=0;for(let b of g)b.visible=!0;n.shadowMap.autoUpdate=y,n.shadowMap.needsUpdate=x}}}var J_=new Set(["riviera"]),Mv={riviera:"Riviera Beach"},Ms=-3.75,oc=1.72,xv=12,_v="vec3 hdr(vec3 e){e*=e;return e/max(vec3(1.)-e,vec3(.0045));}";function Q_(n){let e=11,t=()=>(e=e*16807%2147483647)/2147483647,i=1408,r=2200,a=i/19.2,s=l=>(l+9.6)*a,o=l=>(l+15)*a,c=n(i,r,l=>{l.fillStyle="#000",l.fillRect(0,0,i,r),l.globalCompositeOperation="lighter",l.lineCap="round";for(let h=0;h<130;h++){let u=s((t()-.5)*15),d=o((t()-.5)*25),p=30+t()*190,m=l.createRadialGradient(u,d,0,u,d,p),v=.05+t()*.12;m.addColorStop(0,`rgba(0,255,0,${v})`),m.addColorStop(1,"rgba(0,255,0,0)"),l.fillStyle=m,l.fillRect(u-p,d-p,2*p,2*p)}for(let h=0;h<680;h++){let u=t(),d=t()<.5?-1:1,p=u<.45?d*(1.2+t()*2.2):u<.85?d*(5.2+(t()+t()-1)*2.4):d*(9.3+t()*1.6),m=(t()+t()-1)*4.8,v=t()*6.283,f=.05+t()*.38,g=(t()-.5)*.28;l.strokeStyle=`rgba(255,0,0,${.05+t()*t()*.55})`,l.lineWidth=.8+t()*2.4,l.beginPath(),l.moveTo(s(m),o(p)),l.quadraticCurveTo(s(m+Math.cos(v)*f/2-Math.sin(v)*g),o(p+Math.sin(v)*f/2+Math.cos(v)*g),s(m+Math.cos(v)*f),o(p+Math.sin(v)*f)),l.stroke()}},!1);return c.flipY=!1,c}async function eM(n){let e=await createImageBitmap(n,{colorSpaceConversion:"none",premultiplyAlpha:"none"}),t=document.createElement("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d",{willReadFrequently:!0});i.drawImage(e,0,0);let r=i.getImageData(0,0,t.width,t.height).data,a=t.width,s=t.height,o=new Uint16Array(r.length),c=new Uint16Array(256);for(let u=0;u<256;u++){let d=(u/255)**2;c[u]=Ua.toHalfFloat(d/Math.max(.0045,1-d))}let l=Ua.toHalfFloat(1);for(let u=0;u<s;u++)for(let d=0;d<a*4;d++)o[u*a*4+d]=d%4===3?l:c[r[(s-1-u)*a*4+d]];let h=new Tn(o,a,s,dn,un);return h.minFilter=h.magFilter=an,h.needsUpdate=!0,e.close(),h}function bv(n,e){let t=new _n;t.visible=!1,n.add(t);let i=(R=[90,90,90,255])=>{let H=new Tn(new Uint8Array(R),1,1);return H.needsUpdate=!0,H},r=(()=>{let R=new Tn(new Float32Array(4).fill(1),1,1,dn,Qn);return R.needsUpdate=!0,R})(),a=new yn(1024,320,{type:un,depthBuffer:!1,generateMipmaps:!0,minFilter:In,magFilter:an,wrapS:Sn}),s=new zt({depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},v:{value:null}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 u;uniform sampler2D t,v;vec3 hdr(vec3 e){e*=e;return e/max(vec3(1.)-e,vec3(.0045));}void main(){vec3 c=vec3(0.);float f=0.;for(int i=0;i<4;i++)for(int j=0;j<4;j++){vec3 e=min(hdr(textureLod(t,u+(vec2(float(i),float(j))-1.5)/vec2(4096.,1280.),0.).rgb),vec3(70.));float L=dot(e,vec3(.3,.6,.1));c+=e;f+=L*smoothstep(6.,14.,L);}gl_FragColor=vec4(c/16.,f/16.*(1.-textureLod(v,u,2.).r));}"}),o=new Gi,c=new Vi;{let R=new We(new Nt(2,2),s);R.frustumCulled=!1,o.add(R)}let l={...Pr,...ii,pmap:{value:a.texture},vetri:{value:i()},macchia:{value:0},shaft:{value:new je},shaftB:{value:new je},sunD:{value:new z(1,0,0)},pano:{value:i()},zone:{value:0},half_:{value:new Se(9.5,15.1)},vmax:{value:.625},irr:{value:r},span:{value:30},paint:{value:i()},wear:{value:Q_(e)},lo:{value:new z(-30,0,-40)},hi:{value:new z(30,14,32)},wood:{value:0},sand:{value:0},cieloq:{value:.3},mare:{value:0},ora:{value:0},feet:{value:ni.feet},him:{value:ni.him},balls:{value:ni.ball},...sa},h="mix(1.,.10,zone)",u=new zt({uniforms:l,side:Bt,vertexShader:"varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vW=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vUv;varying vec3 vW;uniform sampler2D pano,vetri;uniform vec2 half_;uniform float zone,mare,ora;uniform vec3 orSole,orVetri,orScena,orCielo,orMare;${_v}
   float hs(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
   void main(){if(vW.y<.045&&abs(vW.x)<half_.x&&abs(vW.z-(${Ms.toFixed(2)}))<half_.y)discard;
    vec3 c=hdr(texture2D(pano,vUv).rgb)*mix(vec3(1.),orVetri,texture2D(vetri,vUv).r)*orScena;
    // il mare si muove: increspature e luccichii corrono sull'acqua dove il raggio la incontra davvero
    if(mare>0.){vec3 q=vW-vec3(0.,${oc},0.);float R=length(q);vec3 d=q/R;if(d.y<-.0015&&d.x>0.){float t=2.02/-d.y;vec2 p=d.xz*t;if(p.x>mare+2.5&&(R>min(t,70.)*.88||R>31.)){float w=smoothstep(mare+2.5,mare+7.,p.x),l=max(1.,t*.018);vec2 u=vec2(p.x*.55+ora*.55,p.y*.20);float n=ns(u/l)*.6+ns(u*2.3/l+vec2(ora*.8,3.))*.4,g=ns(u*vec2(3.1,5.2)/l-vec2(ora*1.7,0.));c*=1.+w*(n-.5)*.75;c+=w*orMare*vec3(1.,.97,.88)*smoothstep(.86,.97,g)*.30;}}}
    gl_FragColor=vec4(c*${h},1.);}`}),d={map:{value:i()},ora:l.ora,sole:en.sole,cieloq:l.cieloq,luce:{value:1.3},zone:l.zone},p=new zt({uniforms:d,side:Bt,vertexShader:`attribute vec4 posto;varying vec2 vUv;varying vec3 vN;varying float vS;uniform float ora;
   vec3 stoffa(vec2 u,float s){float x=u.x,t=ora*(2.1+.35*sin(s*7.))+s*5.7,raf=.72+.28*sin(ora*.53+posto.z*.21)*sin(ora*.31+1.),a=x*(.17+.06*sin(s*3.));
    float o=a*sin(x*6.4-t*2.6+u.y*1.1)+.35*a*sin(x*12.1-t*4.1+u.y*2.4+s);float giu=(1.-raf)*x*x*.75+.05*x*sin(t*.9);return vec3(o,-(1.-u.y)*.80-giu*.8+.03*x*sin(x*9.-t*3.),x*1.22*(.80+.20*raf));}
   void main(){vUv=vec2((mod(posto.w,5.)+.006+uv.x*.988)/5.,(floor(posto.w/5.)+1.-.006-uv.y*.988)/4.);float s=fract(posto.w*.618);vec3 p=stoffa(uv,s),e=vec3(.03,0.,0.);vN=normalize(cross(stoffa(uv+vec2(.03,0.),s)-p,stoffa(uv+vec2(0.,.03),s)-p));vS=uv.x;gl_Position=projectionMatrix*viewMatrix*vec4(posto.xyz+p,1.);}`,fragmentShader:`varying vec2 vUv;varying vec3 vN;varying float vS;uniform sampler2D map;uniform vec4 sole;uniform float cieloq,luce,zone;void main(){vec3 c=texture2D(map,vUv).rgb,N=normalize(vN);c*=c*(.305*c+.682)+.0125;float d=dot(N,sole.xyz),D=abs(d);float l=(1.-cieloq)/max(.2,sole.y)*(D*.72+.10)+cieloq*(.75+.25*N.y);gl_FragColor=vec4(c*luce*l*(.86+.14*smoothstep(0.,.12,vS))*${h},1.);}`}),m=new os;{let R=new Nt(1,1,18,5);m.setIndex(R.index),m.setAttribute("position",R.attributes.position),m.setAttribute("uv",R.attributes.uv),m.setAttribute("posto",new Jn(new Float32Array(80),4)),m.instanceCount=1}let v=new We(m,p);v.frustumCulled=!1,v.visible=!1,t.add(v);let f=null,g=new bt({roughness:1});g.onBeforeCompile=R=>{Object.assign(R.uniforms,l,en),R.vertexShader=`varying vec3 vW;
`+R.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vW=(modelMatrix*vec4(transformed,1.)).xyz;`),R.fragmentShader=`varying vec3 vW;${xs}uniform sampler2D pano,pmap,irr,paint,wear,vetri;uniform float macchia,rifOn,rifVero,rifDue;uniform sampler2D rifMap;uniform mat4 rifM,rifM2;uniform vec2 rifLato;uniform vec4 shaft,shaftB;uniform vec3 sunD;uniform vec2 half_;uniform float wood,sand,cieloq,zone,vmax,span,netOn,netX;uniform vec3 lo,hi,netCol;uniform vec4 feet[4],him,balls;${_v}
   float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
   // la sala nel riflesso: raggio corretto sul volume del palazzetto, tanto pi\xF9 morbido quanto pi\xF9 lontano
   vec3 hall(vec3 o,vec3 r,float ro){vec3 t3=(mix(lo,hi,step(0.,r))-o)/(r+sign(r+1e-9)*1e-6);float t=min(t3.x,min(t3.y,t3.z));vec3 d=normalize(o+r*t-vec3(0.,${oc},0.));
    vec2 uv=vec2(atan(d.x,-d.z)/6.28318+.5,(.5-asin(clamp(d.y,-1.,1.))/3.14159)/vmax);vec3 c=vec3(0.);for(int i=0;i<5;i++){float k=float(i)-2.;c+=min(hdr(textureLod(pano,vec2(uv.x,clamp(uv.y+k*.017,.01,.985)),4.75+ro*.35).rgb),vec3(5.))*mix(vec3(1.),orVetri,textureLod(vetri,vec2(uv.x,clamp(uv.y+k*.017,.01,.985)),3.).r)*(1.-.22*abs(k));}c/=3.68;float s=.06+.04*ro;
    vec2 e=o.xz-him.xz;float A=dot(r.xz,r.xz),tc=-dot(e,r.xz)/max(A,1e-4),y=o.y+r.y*tc;
    if(netOn>1.5){float tn=((${Ms.toFixed(2)})-o.z)/r.z,ny=o.y+r.y*tn,nx=abs(o.x+r.x*tn);if(tn>0.&&tn<t)c=mix(c,netCol,smoothstep(2.43+s,2.43-s,ny)*smoothstep(4.75*netX+s,4.75*netX-s,nx));if(tn>0.&&tn<tc)tc=-1.;}
    if(tc>0.&&tc<t){float g=length(e+r.xz*tc);c=mix(c,mix(vec3(.36,.22,.15),vec3(.20,.21,.26),smoothstep(.5,.9,y)),smoothstep(.27+s*.6,.13,g)*smoothstep(him.w+s,him.w-.12-s,y)*.9);}
    vec3 b=balls.xyz-o;float tb=dot(b,r);if(tb>0.)c=mix(c,vec3(.55,.48,.26),smoothstep(balls.w*1.6+s*.5,balls.w*.4,length(b-r*tb))*.9);
    return c;}
   // riflesso dal panorama, nitido: raggio corretto sul volume della sala, fari e tribune al loro posto; compagno, rete e palla come sopra
   vec3 sagoma(vec3 c,float g,float y,float s){float h=clamp(y/him.w,0.,1.2),r=mix(.13,.23,smoothstep(.30,.62,h));r=mix(r,.10,smoothstep(.80,.88,h));s+=.05+.10*h;
    vec3 k=mix(vec3(.36,.22,.15),mix(vec3(.05,.06,.12),vec3(.34,.35,.40),smoothstep(.50,.58,h)),smoothstep(.27,.33,h));k=mix(k,vec3(.30,.19,.13),smoothstep(.80,.88,h));
    return mix(c,k,smoothstep(r+s,r-s,g)*smoothstep(1.+s*.5,1.-s,h)*mix(.62,.80,wood)*(1.-.40*h));}
   float vs_=1.; // quanto sole arriva in questo punto del campo
   vec3 lucido(vec3 o,vec3 r,float ro){vec3 t3=(mix(lo,hi,step(0.,r))-o)/(r+sign(r+1e-9)*1e-6);float t=min(t3.x,min(t3.y,t3.z));vec3 h=o+r*t,d=normalize(h-vec3(0.,${oc},0.));
    vec2 uv=vec2(atan(d.x,-d.z)/6.28318+.5,(.5-asin(clamp(d.y,-1.,1.))/3.14159)/vmax);float q=sqrt(clamp(h.y/9.,0.,1.)),l=mix(2.5+1.1*q*q,.15+2.7*q*q,wood)+.2*max(ro,0.),st=mix(.012+.008*q*q,.003+.011*q*q,wood);vec3 c=vec3(0.);
    for(int i=0;i<5;i++){float k=float(i)-2.;c+=textureLod(pmap,vec2(uv.x,clamp(uv.y+k*st,.01,.985)),l).rgb*exp(-k*k*.42);}
    c*=0.372*mix(vec3(1.),orVetri,textureLod(vetri,uv,mix(5.8,2.,wood)).r);c=min(c,vec3(9.));
    if(wood<.5){ // gomma: restano le luci, come scie morbide, e ci\xF2 che sta a bordo campo. Finestre e tribune lontane non si leggono
     c=textureLod(pmap,uv,6.5).rgb*mix(vec3(1.),orVetri,textureLod(vetri,uv,6.5).r);float f=0.;for(int i=0;i<5;i++){float k=float(i)-2.;f+=textureLod(pmap,vec2(uv.x,clamp(uv.y+k*.016,.01,.985)),3.+.2*max(ro,0.)).a*exp(-k*k*.42);}c+=vec3(1.,.985,.95)*min(f*.39,6.);
     vec2 b2=(sign(r.xz)*half_-vec2(o.x,o.z-(${Ms.toFixed(2)})))/(r.xz+sign(r.xz+1e-9)*1e-6);float tb=min(b2.x,b2.y),hb=o.y+r.y*tb; // tabelloni: stanno sul bordo del tappeto, alti un metro
     if(tb>0.&&hb<1.3){vec3 d2=normalize(o+r*tb-vec3(0.,${oc},0.));vec2 w2=vec2(atan(d2.x,-d2.z)/6.28318+.5,(.5-asin(clamp(d2.y,-1.,1.))/3.14159)/vmax);c=mix(c,textureLod(pmap,w2,sole.w>.5?3.:2.2).rgb,smoothstep(1.15,.80,hb)*(sole.w>.5?mix(.10,.62,vs_):.85));}}
    if(netOn>.5&&netOn<1.5){float tn=((${Ms.toFixed(2)})-o.z)/r.z,ny=o.y+r.y*tn,nx=abs(o.x+r.x*tn);if(tn>0.){float dn=smoothstep(4.85*netX,4.65*netX,nx),pn=abs(nx-5.15*netX); // rete, nastro e pali
     c=mix(c,vec3(.10,.10,.12),dn*smoothstep(1.33,1.53,ny)*smoothstep(2.50,2.33,ny)*.35);c=mix(c,vec3(.62),dn*exp(-pow((ny-2.39)/.10,2.))*.55);c=mix(c,vec3(.10,.07,.26),smoothstep(.24,.06,pn)*smoothstep(2.15,1.85,ny)*.7);}}
    vec2 e=o.xz-him.xz;float A=dot(r.xz,r.xz),tc=-dot(e,r.xz)/max(A,1e-4),y=o.y+r.y*tc,s=mix(.17,.05,wood);
    if(netOn>1.5){float tn=((${Ms.toFixed(2)})-o.z)/r.z,ny=o.y+r.y*tn,nx=abs(o.x+r.x*tn);if(tn>0.&&tn<t)c=mix(c,netCol,smoothstep(2.43+s,2.43-s,ny)*smoothstep(4.75*netX+s,4.75*netX-s,nx));if(tn>0.&&tn<tc)tc=-1.;}
    if(tc>0.&&tc<t){float g=length(e+r.xz*tc);c=sagoma(c,g,y,s);}
    vec3 b=balls.xyz-o;float tb=dot(b,r);if(tb>0.)c=mix(c,vec3(.55,.48,.26),smoothstep(balls.w*1.6+s*.5,balls.w*.4,length(b-r*tb))*.9);return c;}
   // riflesso vero: nitido dove l'oggetto tocca terra, sempre pi\xF9 sfocato e allungato con l'altezza
   vec3 specchio(vec3 o,vec3 N,vec3 c,float ro){vec2 p;float w,obl=0.;
    if(rifDue>.5){ // due riprese affiancate: la direzione del raggio, gi\xE0 piegata dalle ondulazioni, sceglie quella giusta
     vec3 E=vec3(cameraPosition.x,-cameraPosition.y,cameraPosition.z),D=normalize(o-E),R_=normalize(vec3(-D.z,0.,D.x));D+=R_*N.x*1.3+cross(R_,D)*N.z*1.3;float dx=step(0.,dot(D.xz,rifLato));
     vec4 q=(dx>.5?rifM2:rifM)*vec4(E+D*8.,1.);if(q.w<=0.)return c;p=q.xy/q.w;obl=log2(max(1.,8.*length(D)/q.w));
     float fuori=dx>.5?1.-p.x:p.x;w=smoothstep(0.,.05,fuori)*smoothstep(0.,.03,p.y)*smoothstep(1.,.86,p.y);if(w<=0.)return c;p.x=(clamp(p.x,0.,1.)+dx)*.5;}
    else{vec4 q=rifM*vec4(o,1.);if(q.w<=0.)return c;p=q.xy/q.w+N.xz*vec2(.55,.55);vec2 b=smoothstep(vec2(0.),vec2(.07),p)*smoothstep(vec2(1.),vec2(.93),p);w=b.x*b.y;if(w<=0.)return c;}
    
    float a0=textureLod(rifMap,p,2.).a,a1=textureLod(rifMap,p,3.2).a,a2=textureLod(rifMap,p,4.4).a,a=mix((a0+a1+a2)/3.,.6*a0+.4*a1,wood);a=mix(a,.07,mix((smoothstep(.95,.99,a0)+smoothstep(.93,.985,a1)+smoothstep(.91,.98,a2))/3.,smoothstep(.965,.99,a0),wood)); // la sfocatura sfuma da un oggetto all'altro, senza bordi strappati
    float l=1.3+4.2*sqrt(clamp(a,0.,1.))+.35*max(ro,0.)+.45*(1.-wood)+obl*1.1,st=(.004+.050*a)*(1.+.5*(1.-wood))*exp2(obl);vec3 s=vec3(0.);float k=0.;for(int i=-3;i<=3;i++){float x=float(i),g=exp(-x*x*.22);s+=min(textureLod(rifMap,p+vec2(0.,x*st),l).rgb,vec3(6.))*g;k+=g;}vec3 R=s/k;if(rifVero<.75){vec3 r=reflect(normalize(o-cameraPosition),N);vec2 e=o.xz-him.xz;float A=dot(r.xz,r.xz),tc=-dot(e,r.xz)/max(A,1e-4),y=o.y+r.y*tc,h=.05;if(tc>0.&&tc<40.){float gg=length(e+r.xz*tc);R=sagoma(R,gg,y,h);}}
    return mix(c,R,w);}
  `+R.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
`+Ef).replace("#include <map_fragment>",`vec2 c2=vec2(vW.x,vW.z-(${Ms.toFixed(2)}));vec3 pt=texture2D(paint,c2/(2.*half_)+.5).rgb;
    float far_=length(vViewPosition),gr=(n2(vW.xz*210.)-.5)*exp(-far_*.75),use=n2(vW.xz*vec2(1.1,.7));pt=mix(vec3(dot(pt,vec3(.3,.55,.15))),pt,mix(.80,.94,wood));vec3 wr=texture2D(wear,vec2((c2.x+9.6)/19.2,(c2.y+15.)/30.)).rgb;
    // teli di gomma da 1,5 m saldati: giunta appena incisa, e ogni telo prende la luce in modo un po' diverso
    // parquet: ogni listello \xE8 inclinato di un soffio e lucida in modo diverso
    vec2 lk=vec2(floor((c2.x+half_.x)/.0715),0.);lk.y=floor(c2.y/.46+h21(lk.xx+9.));float pk=h21(lk),pj=h21(lk+17.);
    float roll=floor(c2.x/1.5+.5),sm=abs(fract(c2.x/1.5)-.5)*1.5,seam=smoothstep(.006+far_*.0011,.0,sm)/(1.+far_*.22)*(1.-wood),tint=mix(h21(vec2(roll,3.))-.5,pk-.5,wood);
    float scuff=wr.r*(1.-smoothstep(9.,20.,far_));
    pt*=1.+.030*tint;vec3 sb=vec3(0.);float nastro=0.;if(sand>.5){sb=sabbia(vW.xz);vec3 p0=texture2D(paint,c2/(2.*half_)+.5).rgb;nastro=smoothstep(.02,.16,p0.b-p0.r);float g2=(n2(vW.xz*330.)-.5)*exp(-far_*.55);diffuseColor.rgb=p0*(.90+.13*n2(vW.xz*.55)+.07*n2(vW.xz*3.1))*(1.+.30*g2*(1.-nastro));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.49,.31),nastro*smoothstep(.70,.86,n2(vW.xz*5.7))*.75);}
    else diffuseColor.rgb=pt*(1.-.34*seam)*(1.-.27*scuff)*(1.+.10*wr.g)*(.86+.08*use)*(1.+.22*gr);`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
   {vs_=alSole(vW);vec3 E=texture2D(irr,vec2(c2.x,-c2.y)/span+.5).rgb*orScena;float macS=0.;if(macchia>0.){float k=(vW.x-shaft.x)/sunD.x;vec2 g=vec2(vW.y-sunD.y*k,vW.z-sunD.z*k-shaft.w);g.y-=shaftB.x*clamp(floor(g.y/shaftB.x+.5),0.,shaftB.z);float s=.03+.016*k;macS=macchia*smoothstep(shaft.z+s,shaft.z-s,abs(g.x-shaft.y))*smoothstep(shaftB.y+s,shaftB.y-s,abs(g.y))*(1.-.75*smoothstep(.05+s,.0,abs(abs(g.y)-shaftB.y/3.)))*(1.-.6*smoothstep(.04+s,.0,abs(g.x-shaft.y)));}float sh=1.,ao=1.;
    #if defined(USE_SHADOWMAP)&&NUM_DIR_LIGHT_SHADOWS>0
     sh=softShadow(directionalShadowMap[0],vDirectionalShadowCoord[0],gl_FragCoord.xy);
    #endif
    for(int i=0;i<4;i++){vec2 d=vW.xz-feet[i].xz;ao*=1.-.62*exp(-dot(d,d)/(feet[i].w*feet[i].w))*exp(-max(0.,feet[i].y-vW.y)*9.);}
    vec2 b=vW.xz-balls.xz;float bh=max(0.,balls.y-vW.y);ao*=1.-.5*exp(-dot(b,b)/(.012+bh*bh*.12))*exp(-bh*1.7);
    if(netOn>1.5)ao*=1.-.52*exp(-abs(c2.y)/.55)*smoothstep(5.*netX,4.5*netX,abs(c2.x));
    if(netOn>.5)for(int i=0;i<2;i++){vec2 d=vec2(abs(c2.x)-5.1*netX,c2.y);ao*=1.-.35*exp(-dot(d,d)/.09);}
    float dim=mix(1.,.10+.90*exp(-pow(length(c2/vec2(3.0,5.4)),2.6)),zone);
    if(sand>.5){ // il sole radente disegna ogni impronta; le ombre sono nette e azzurre di cielo
     vec3 M=normalize(vec3(-sb.x*(1.-.55*nastro),1.,-sb.y*(1.-.55*nastro)));float nd=dot(M,sole.xyz);E*=((1.-cieloq)*max(0.,nd)/sole.y*smoothstep(-.04,.15,nd)*sh*mix(.55,1.,ao)+cieloq*vec3(.90,.99,1.16)*ao*(1.+.34*clamp(sb.z,-1.,1.)))*dim;reflectedLight.directDiffuse=reflectedLight.directSpecular=reflectedLight.indirectSpecular=vec3(0.);reflectedLight.indirectDiffuse=material.diffuseColor*E;}
    else{E=(E*ao*mix(anello.w>.5?mix(1.,cieloq,vs_):.42,1.,sh)+macS*vec3(1.,.86,.64)*orSole*ao*mix(.5,1.,sh))*dim;reflectedLight.directDiffuse=vec3(0.);reflectedLight.indirectDiffuse=material.diffuseColor*E;
    vec3 V=normalize(cameraPosition-vW),N=normalize(vec3((n2(vW.xz*vec2(2.1,1.3))-.5)*.012+tint*mix(.006,.020,wood),1.,(n2(vW.zx*vec2(1.7,1.2)+7.)-.5)*.012+(pj-.5)*.016*wood));
    if(relief>0.){vec4 mt=texture(mic,vec3(vW.zx/mix(.24,.6,wood),wood>.5?3.:0.));N=normalize(N+vec3((mt.y-.5)*.034*relief,0.,(mt.x-.5)*.034*relief));reflectedLight.indirectDiffuse*=1.+(mt.z-.5)*mix(.13,.10,wood)*relief;}
    float F=mix(1.,1.15-.45*pj,wood)*(.075+.80*pow(1.-max(.02,dot(N,V)),4.4))*mix(.6,1.,ao);vec3 rr=reflect(-V,N);rr.y=max(rr.y,.012);
    reflectedLight.directSpecular=vec3(0.);float ro_=mix(.5+.9*use,-1.4+1.6*pj,wood)+3.*wr.g;vec3 H_;if(rifOn>0.){H_=rifVero>.5?specchio(vW,N,lucido(vW,rr,ro_),ro_):lucido(vW,rr,ro_);F=min(1.,F*(1.+mix(.30,.7,wood)*rifOn));}else H_=hall(vW,rr,ro_);reflectedLight.indirectSpecular=H_*F*(1.-.65*scuff)*(1.-.7*seam)*(1.-.35*wr.g)*(.82+.36*n2(vW.xz*vec2(.55,.35)))*mix(1.,.22,zone)*mix(.55,1.,vs_);reflectedLight.indirectDiffuse*=1.-.6*F;}}`)},g.customProgramCacheKey=()=>"campo";let y=new We(new Nt(1,1),g);y.rotation.x=-Math.PI/2,y.position.z=Ms,y.receiveShadow=!0,t.add(y);let x=Array.from({length:xv},()=>{let R=new We(new ht,u);return R.geometry.setAttribute("position",new Be([0,0,-5,.1,0,-5,0,.1,-5],3)),R.geometry.setAttribute("uv",new Be([0,0,0,0,0,0],2)),t.add(R),R});function b(R){let H=Math.min(144,4096/(2*R.FZ)),X=Math.round(2*R.FX*H),Y=Math.round(2*R.FZ*H),J=5,te=()=>(J=J*16807%2147483647)/2147483647,ue=e(X,Y,re=>{let de=.0715*H;for(let F=0,W=0;F<X;F+=de,W++)for(let U=-te()*.5*H;U<Y;){let C=(.38+te()*.16)*H,w=te();re.fillStyle=R.listelli?`hsl(${31+te()*3},${24+te()*4}%,${w<.08?62+te()*2:w>.92?68.5+te()*1.5:64+te()*3.2}%)`:`hsl(${29+te()*5},${29+te()*8}%,${w<.1?56+te()*4:w>.88?72+te()*3:63+te()*6}%)`,re.fillRect(F,U,de+.6,C+.6);for(let T=0;T<4;T++)re.fillStyle=`rgba(${te()<.6?"120,78,40":"255,236,205"},${.04+te()*.08})`,re.fillRect(F+te()*de,U,1,C);re.fillStyle=`rgba(74,44,20,${R.listelli?.19:.34})`,re.fillRect(F,U,de,.8),re.fillStyle=`rgba(74,44,20,${R.listelli?.12:.22})`,re.fillRect(F,U,.7,C),U+=C}let ae=F=>(F+R.FX)*H,$=F=>(F+R.FZ)*H,ee=(F,W,...U)=>{re.strokeStyle=F,re.lineWidth=W*H,re.beginPath(),U.forEach(([C,w],T)=>T?re.lineTo(ae(C),$(w)):re.moveTo(ae(C),$(w))),re.stroke()},pe=(F,W,U,C,w,T,G)=>{re.strokeStyle=F,re.lineWidth=W*H,re.beginPath(),re.arc(ae(U),$(C),w*H,T,G),re.stroke()},ne="rgba(95,112,128,.38)",me="rgba(100,140,178,.55)",P="#eeece4",A="#b02a33";for(let F of[-1.9,1.9])ee(ne,.035,[F,-7.5],[F,7.5]);ee(me,.05,[-1,6.4],[-1,-3.2]),ee(me,.05,[1.1,5.9],[1.1,-3.8]),ee(ne,.035,[-4.5,5.4],[4.4,5.4]),ee(ne,.035,[-4.5,-5.4],[4.4,-5.4]),ee(P,.05,[-7.25,-12.65],[7.25,-12.65],[7.25,12.65],[-7.25,12.65],[-7.25,-12.65]),ee(P,.05,[-7.25,0],[7.25,0]),pe(P,.05,0,0,1.8,0,7);for(let F of[-1,1]){let W=F*12.65,U=F*(12.65-5.8);ee(P,.05,[-2.45,W],[-2.45,U],[2.45,U],[2.45,W]),pe(P,.05,0,U,1.8,F>0?Math.PI:0,F>0?2*Math.PI:Math.PI);let C=F*(12.65-1.575),w=6.75,T=Math.acos(6.6/6.75);ee(P,.05,[-6.6,W],[-6.6,C-F*6.75*Math.sin(T)]),ee(P,.05,[6.6,W],[6.6,C-F*6.75*Math.sin(T)]),F>0?pe(P,.05,0,C,w,Math.PI+T,2*Math.PI-T):pe(P,.05,0,C,w,T,Math.PI-T),pe(P,.05,0,C,1.25,F>0?Math.PI:0,F>0?2*Math.PI:Math.PI);for(let G of[-1,1]){for(let S of[1.75,2.95,3.8,4.65])ee(P,.05,[G*2.45,F*(12.65-S)],[G*2.6,F*(12.65-S)]);re.fillStyle=P;let se=G>0?2.45:-2.61,q=F>0?12.65-2.6:-12.65+2.2;re.fillRect(ae(se),$(q),.16*H,.4*H),ee(P,.05,[G*7.25,F*4.3],[G*7.4,F*4.3])}}ee(A,.055,[-4.5,-9],[4.5,-9],[4.5,9],[-4.5,9],[-4.5,-9]);for(let F of[-1,1]){ee(A,.055,[-4.5,F*3],[4.5,F*3]);for(let W of[-1,1])for(let U=0;U<5;U++)ee(A,.055,[W*(4.7+U*.35),F*3],[W*(4.85+U*.35),F*3])}});return ue.flipY=!1,ue.anisotropy=16,ue}function I(R){let H=Math.min(110,4096/(2*R.FZ)),X=Math.round(2*R.FX*H),Y=Math.round(2*R.FZ*H),J=e(X,Y,te=>{te.fillStyle=R.out,te.fillRect(0,0,X,Y);let ue=$=>($+R.FX)*H,re=$=>($+R.FZ)*H,de=.08;te.fillStyle=R.nastro||"#1f56b8";let ae=($,ee,pe,ne)=>{let me=Math.ceil(Math.hypot(pe-$,ne-ee)/.5);te.beginPath();for(let P of[-1,1])for(let A=0;A<=me;A++){let F=(P<0?A:me-A)/me,W=.012*Math.sin(F*me*1.7+$*3+ee)+P*de/2,U=ne===ee?0:1,C=ue($+(pe-$)*F+W*U),w=re(ee+(ne-ee)*F+W*(1-U));te[P<0&&!A?"moveTo":"lineTo"](C,w)}te.fill()};ae(-4,-8,4,-8),ae(-4,8,4,8),ae(-4,-8,-4,8),ae(4,-8,4,8)});return J.flipY=!1,J.anisotropy=16,J}function E(R){if(R.floor==="wood")return b(R);if(R.floor==="sand")return I(R);let H=Math.min(100,4096/(2*R.FZ))*(D<1?.6:1),X=Math.round(2*R.FX*H),Y=Math.round(2*R.FZ*H),J=e(X,Y,te=>{let ue=($,ee,pe,ne,me)=>{te.fillStyle=$,te.fillRect((ee+R.FX)*H,(pe+R.FZ)*H,ne*H,me*H)};ue(R.out,-R.FX,-R.FZ,2*R.FX,2*R.FZ),R.tri?R.tri.forEach(($,ee)=>R.trasv?ue($,-4.5,3-ee*6,9,6.01):ue($,-4.5+ee*3,-9,3.01,18)):ue(R.inn,-4.5,-9,9,18),R.zona&&ue(R.zona,-4.5,-3,9,6);let re=.05,de="#f6f6f2";for(let $ of[-1,1]){ue(de,$*4.5-($>0?re:0),-9,re,18),ue(de,-4.5,$*9-($>0?re:0),9,re),ue(de,-4.5,$*3-($>0?0:re),9,re);for(let ee=0;ee<5;ee++)for(let pe of[-1,1])ue(de,pe>0?4.7+ee*.35:-4.85-ee*.35,$*3-($>0?0:re),.15,re)}ue(de,-4.5,-re/2,9,re),te.textAlign="center",te.textBaseline="middle";let ae=($,ee,pe,ne,me)=>{te.save(),te.translate((pe+R.FX)*H,(ne+R.FZ)*H),te.rotate(me),te.font=`italic 900 ${ee*H}px "Sofia Extra",sans-serif`,te.fillStyle=R.ink,te.globalAlpha=.94,te.fillText($,0,0),te.restore()};ae(R.name,1.35,0,-(9+R.FZ)/2-.2,0),ae(R.name,1.35,0,(9+R.FZ)/2+.2,Math.PI);for(let $ of[-1,1])ae("MIA!",1.5,$*(4.5+R.FX)/2+$*.35,-6.2,$*Math.PI/2),ae("MIA!",1.5,$*(4.5+R.FX)/2+$*.35,6.2,$*Math.PI/2)});return J.flipY=!1,J.anisotropy=16,J}let V=null,_=matchMedia("(pointer:coarse)").matches,D=1,k={set leggero(R){D=R?.5:1},scorta(){let R=["pano","vetri","irr","paint"],H=["mare","wood","sand","cieloq","span","vmax"],X=["half_","lo","hi"],Y={};for(let $ of[...R,...H])Y[$]=l[$].value;for(let $ of X)Y[$]=l[$].value.clone();let J=x.map($=>$.geometry),te=en.sole.value.clone(),ue=k.c,re=V,de=y.scale.clone(),ae=[v.visible,m.attributes.posto.array.slice(),m.instanceCount,d.luce.value];for(let $ of R)l[$].value=i();for(let $ of x)$.geometry=$.geometry.clone();return V=null,$=>{for(let pe in Y)X.includes(pe)?l[pe].value.copy(Y[pe]):l[pe].value=Y[pe];x.forEach((pe,ne)=>{pe.geometry=J[ne]}),en.sole.value.copy(te),y.scale.copy(de),[v.visible,,m.instanceCount,d.luce.value]=ae,m.attributes.posto.array.set(ae[1]),m.attributes.posto.needsUpdate=!0;let ee=$.getRenderTarget();return s.uniforms.t.value=Y.pano,s.uniforms.v.value=Y.vetri,$.setRenderTarget(a),$.render(o,c),$.setRenderTarget(ee),V=re,k.c=ue,ue}},pano:l.pano,campo:{paint:l.paint,irr:l.irr,span:l.span,lo:l.lo,hi:l.hi,vetri:l.vetri},tick(R){(l.mare.value||v.visible)&&(l.ora.value=(l.ora.value+R)%3600)},get ora(){return l.ora},flags:v,set walls(R){for(let H of x)H.visible=R},group:t,parts:[y,...x],get name(){return V},get cfg(){return k.c},async load(R,H,X=""){let Y=R+X;if(Y===V)return k.c;["roma","riviera"].includes(R)&&await mv(H);let J=async T=>{let G=await fetch(T);if(!G.ok)throw new Error(T+" "+G.status);return G},[te,ue,re]=await Promise.all([J(`./venues/${Y}.bin?v=59dbce27`).then(T=>T.arrayBuffer()),J(`./venues/${Y}.webp?v=59dbce27`).then(T=>T.blob()),J_.has(R)?J(`./venues/${Y}_g.webp?v=59dbce27`).then(T=>T.blob()).then(T=>createImageBitmap(T,{colorSpaceConversion:"none",premultiplyAlpha:"none"})):null]),de=new DataView(te).getUint32(0,!0),ae=JSON.parse(new TextDecoder().decode(new Uint8Array(te,4,de))),{gw:$,gh:ee}=ae,pe=$*(ee+1),ne=new Uint16Array(te,4+de,pe),me=new Float32Array(te.slice(4+de+2*(pe+pe%2))),P=await createImageBitmap(ue,{colorSpaceConversion:"none",premultiplyAlpha:"none"}),A=Math.min(H.capabilities.maxTextureSize,_?4096*D:8192);if(P.width>A){let T=P;P=await createImageBitmap(T,{resizeWidth:A,resizeHeight:Math.round(T.height*A/T.width),resizeQuality:"high"}),T.close()}let F=Xi(new Ht(P));if(F.flipY=!1,F.wrapS=Sn,F.minFilter=In,F.anisotropy=4,F.generateMipmaps=!0,F.needsUpdate=!0,H.initTexture(F),l.pano.value.dispose(),l.pano.value=F,l.vetri.value.dispose(),re){let T=Xi(new Ht(re));T.flipY=!1,T.wrapS=Sn,T.minFilter=In,T.anisotropy=4,T.needsUpdate=!0,l.vetri.value=T,H.initTexture(T)}else l.vetri.value=i();{let T=H.getRenderTarget();s.uniforms.t.value=F,s.uniforms.v.value=l.vetri.value,H.setRenderTarget(a),H.render(o,c),H.setRenderTarget(T)}let W=new Float32Array(1024*4);for(let T=0;T<1024;T++)W[T*4]=me[T*3],W[T*4+1]=me[T*3+1],W[T*4+2]=me[T*3+2],W[T*4+3]=1;for(let T=0;T<16;T++)for(let G=0;G<128;G++){let se=T*128+G,q=(31-T)*128+G,S=W[se];W[se]=W[q],W[q]=S}let U=new Uint16Array(W.length);for(let T=0;T<W.length;T++)U[T]=Ua.toHalfFloat(Math.min(60,W[T]));let C=new Tn(U,32,32,dn,un);if(C.minFilter=C.magFilter=an,C.needsUpdate=!0,ae.luceAlta&&(C=await eM(await J(`./venues/${Y}_i.webp?v=59dbce27`).then(T=>T.blob()))),l.irr.value.dispose(),l.irr.value=C,l.paint.value.dispose(),l.paint.value=Xi(E(ae)),H.initTexture(l.paint.value),l.mare.value=ae.mare||0,v.visible=!!ae.bandiere,ae.bandiere){m.attributes.posto.array.set(ae.bandiere.flat().slice(0,80)),m.attributes.posto.needsUpdate=!0,m.instanceCount=Math.min(20,ae.bandiere.length);let T=0;for(let G=0;G<1024;G++)T+=me[G*3+1];d.luce.value=T/1024,f||(f=Xi(new Ht(await J("./pennants.webp?v=59dbce27").then(G=>G.blob()).then(G=>createImageBitmap(G,{colorSpaceConversion:"none"})))),f.flipY=!1,f.anisotropy=4,f.minFilter=In,f.needsUpdate=!0,d.map.value=f,H.initTexture(f))}l.half_.value.set(ae.FX,ae.FZ),l.wood.value=ae.floor==="wood"?1:0,l.sand.value=ae.floor==="sand"?1:0,l.cieloq.value=ae.cieloq??.3,ae.sole?en.sole.value.set(...ae.sole,1):en.sole.value.set(0,1,0,0),l.span.value=ae.span,l.vmax.value=ae.vmax,l.lo.value.fromArray(ae.box),l.hi.value.fromArray(ae.box,3),y.scale.set(2*ae.FX,2*ae.FZ,1);let w=$/xv;return x.forEach((T,G)=>{let se=w+1,q=new Float32Array(se*(ee+1)*3),S=new Float32Array(se*(ee+1)*2),L=new Uint16Array(w*ee*6),Z=0,oe=0,Q=0;for(let ge=0;ge<=ee;ge++)for(let xe=0;xe<se;xe++){let be=(G*w+xe)/$,he=ge/ee,Te=(.5-he*ae.vmax)*Math.PI,Re=(be-.5)*2*Math.PI,_e=ne[ge*$+(G*w+xe)%$]/900,Me=Math.cos(Te);q[Z++]=Math.sin(Re)*Me*_e,q[Z++]=oc+Math.sin(Te)*_e,q[Z++]=-Math.cos(Re)*Me*_e,S[oe++]=be,S[oe++]=he}for(let ge=0;ge<ee;ge++)for(let xe=0;xe<w;xe++){let be=ge*se+xe;L[Q++]=be,L[Q++]=be+se,L[Q++]=be+1,L[Q++]=be+1,L[Q++]=be+se,L[Q++]=be+se+1}T.geometry.dispose();let le=new ht;le.setAttribute("position",new Ze(q,3)),le.setAttribute("uv",new Ze(S,2)),le.setIndex(new Ze(L,1)),le.computeBoundingSphere(),T.geometry=le}),V=Y,k.c=ae,ae},sole(R,H){for(let X of["shaft","shaftB","sunD"])l[X].value.copy(R[X].value);l.macchia.value=H},set zone(R){l.zone.value=R}};return k}var Cu=96,tM=matchMedia("(pointer:coarse)").matches;function wv(n,e){let t=new os;t.setAttribute("position",new Be([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);let i=new Jn(new Float32Array(Cu*4),4),r=new Jn(new Float32Array(Cu),1);r.setUsage(Op),t.setAttribute("posto",i),t.setAttribute("luce",r);let a=new Jn(new Float32Array(Cu),1);t.setAttribute("semi",a),t.instanceCount=0;let s={img:{value:null},taglia:{value:1},forza:{value:1}},o=new zt({uniforms:s,transparent:!0,depthTest:!1,depthWrite:!1,blending:La,blendSrc:Pa,blendDst:Pa,blendSrcAlpha:ta,blendDstAlpha:Pa,vertexShader:`uniform float taglia;attribute vec4 posto;attribute float luce,semi;varying vec2 p;varying float k,s;
   void main(){p=position.xy;k=luce;s=posto.w;vec3 d=posto.xyz-cameraPosition;float l=length(d);d/=l;vec3 r=normalize(cross(d,vec3(0.,1.,0.))),u=cross(r,d);
    float a=.115*taglia*l*(.55+.45*smoothstep(26.,7.,l))+semi*1.7;gl_Position=k<.004?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(posto.xyz+(r*p.x+u*p.y)*a,1.);}`,fragmentShader:"uniform float forza;uniform sampler2D img;varying vec2 p;varying float k,s;void main(){if(dot(p,p)>=1.)discard;float a=(fract(s*.618)-.5)*.9;vec2 q=mat2(cos(a),-sin(a),sin(a),cos(a))*p;vec3 c=texture2D(img,q*.5+.5).rgb;gl_FragColor=vec4(c*k*forza,0.);}"}),c=new yn(256,256,{type:un,depthBuffer:!1,minFilter:In,generateMipmaps:!0});s.img.value=c.texture;{let m=new We(new Nt(2,2),new zt({depthTest:!1,vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 p;const float s=3.;
   float h(float x){return fract(sin(x*127.1+s*31.7)*43758.5453);}
   float n(float a,float f){float x=a*f,i=floor(x),t=fract(x);t=t*t*(3.-2.*t);return mix(h(mod(i,f)+f),h(mod(i+1.,f)+f),t);}
   void main(){float r=length(p);if(r>=1.)discard;float a=atan(p.y,p.x)/6.2831853+.5,b=1.-smoothstep(.55,1.,r);
    float raggi=pow(n(a,46.),5.)*exp(-r*(5.+5.*n(a,17.)))*2.6+pow(n(a,19.),4.)*exp(-r*7.)*1.5;
    vec3 c=vec3(1.,.985,.96)*(5.*exp(-r*r*110.)+.95*exp(-r*7.5)+.13*exp(-r*2.7)+raggi);
    // sbavatura iridescente sulla diagonale dell'obiettivo
    vec2 q=vec2(p.x*.80+p.y*.60,-p.x*.60+p.y*.80);float e=exp(-pow((q.x-.27)/.17,2.)-pow(q.y/.11,2.)),o=exp(-pow((q.x+.27)/.13,2.)-pow(q.y/.04,2.));
    c+=mix(vec3(.62,.95,1.),.5+.5*cos(6.2831853*(q.x*2.6+vec3(.02,.30,.52))),.38)*(e*.30+o*.18)*(.7+.5*n(a,60.));
    gl_FragColor=vec4(c*b,1.);}`})),v=new Gi;m.frustumCulled=!1,v.add(m);let f=e.getRenderTarget();e.setRenderTarget(c),e.render(v,new Vi),e.setRenderTarget(f),m.geometry.dispose(),m.material.dispose()}let l=new We(t,o);l.frustumCulled=!1,l.renderOrder=30,l.visible=!1,n.add(l);let h=[],u=[],d=0,p=new z(0,-99,0);return{mesh:l,get stato(){return[h.length,u.reduce((m,v)=>m+v,0),Math.max(0,...r.array.slice(0,h.length))]},set(m,v){h=m.slice(0,Cu);{let f=h.length,g=f?Math.min(1.9,Math.max(1,h.reduce((y,x)=>y+x[1],0)/f/13.5)):1;s.taglia.value=(f<=8?1:Math.max(.37,Math.min(.5,Math.sqrt(10/f))))*g*g,s.forza.value=f<=8?1:Math.max(.54,(8/f)**.36),v&&(s.taglia.value=v[0],s.forza.value=v[1])}u=h.map(()=>0),h.forEach((f,g)=>{i.setXYZW(g,f[0],f[1],f[2],g+1),a.setX(g,f.length<8?.58+.42*(f[6]||0):Math.max(0,Math.min(1.2,Math.max(f[9]||0,f[10]||0))-.14))}),a.needsUpdate=!0,i.needsUpdate=!0,t.instanceCount=h.length,l.visible=!!h.length,d=0,p.y=-99},tick(m,v,f=1/60){if(!h.length)return;let g=p.distanceToSquared(m)>1;p.copy(m);for(let y=g?h.length:tM?1:Math.ceil(h.length/14);y>0;y--){let x=h[d];u[d]=!v||v(m,x)?1:0,d=(d+1)%h.length}h.forEach((y,x)=>{let b=m.x-y[0],I=m.y-y[1],E=m.z-y[2],V=Math.hypot(b,I,E)||1,_=(b*y[3]+I*y[4]+E*y[5])/V/(Math.hypot(y[3],y[4],y[5])||1),D=u[x]*Math.min(1,Math.max(0,(_+.05)/.45));r.array[x]+=(D-r.array[x])*(1-Math.exp(-f*14))}),r.needsUpdate=!0}}}var Cf={};var nM=async n=>{if(!n.ok)throw new Error(n.url+" "+n.status);let e=await n.arrayBuffer(),t=new Uint8Array(e,0,2);return t[0]===31&&t[1]===139?new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():e},Mn=1/450,Sv=null,Tv=null,Ru={value:32767/450},$i=-3.75,Uo=1,lc=1.68,iM=.62,Rf=`vec3 hdr(vec3 e){e*=e;return e/max(vec3(1.)-e,vec3(.0045));}
 float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
 float v3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`;function Av(n,e,t){let i=new _n;i.visible=!1,n.add(i);let r=()=>{let C=new Tn(new Float32Array(768),64,3,dn,Qn);return C.needsUpdate=!0,C},a=()=>{let C=new Tn(new Uint8Array([0,0,0,255]),1,1);return C.needsUpdate=!0,C},s={luce:{value:a()},luceOn:{value:0},rifPass:ii.rifPass,mats:{value:r()},pano:e,...t,vmax:{value:.625},half_:{value:new Se(9,15)},cieloq:{value:.3},...sa,...en,qs:Ru},o={map:{value:new Tn(new Uint8Array([200,200,200,255]),1,1)}};o.map.value.needsUpdate=!0;let c=new zt({uniforms:s,side:Bt,vertexShader:`attribute vec3 la,lb;attribute vec2 lu;attribute float mi;varying vec2 vLu;varying vec3 vW,vA,vB;varying vec4 vC,vM,vE;varying float vK;uniform sampler2D mats;uniform float qs;uniform vec2 half_;
   void main(){int i=int(mi+.5);vC=texelFetch(mats,ivec2(i,0),0);vM=texelFetch(mats,ivec2(i,1),0);vE=texelFetch(mats,ivec2(i,2),0);vK=vE.a;vA=la;vB=lb;vLu=lu;vec4 w=vec4(position*qs,1.);vW=w.xyz;if(abs(vK-8.)<.5&&w.y<.02&&abs(w.x)<half_.x-.02&&abs(w.z+3.75)<half_.y-.02)w.y-=.015;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec2 vLu;varying vec3 vW,vA,vB;varying vec4 vC,vM,vE;varying float vK;uniform sampler2D pano,paint,irr,vetri,luce;uniform float luceOn,rifPass;uniform float span;uniform vec3 lo,hi;uniform vec2 half_;uniform float vmax,cieloq;${Rf}${xs}
   void main(){vec3 N=cross(dFdx(vW),dFdy(vW));float orlo=abs(vK-8.)<.5?.1:0.;/* la sabbia passa sotto quella del campo: i due bordi curvano con passi diversi */if(vW.y<.045&&abs(vW.x)<half_.x-orlo&&abs(vW.z+3.75)<half_.y-orlo&&abs(N.y)>.7*length(N))discard;if(rifPass>.5&&vW.y<.006)discard;
    vec3 V=normalize(cameraPosition-vW);float nl=dot(N,N);N=nl>1e-20?N*inversesqrt(nl):V;if(dot(N,V)<0.)N=-N;
    vec3 E=hdr(gl_FrontFacing?(luceOn>.5&&vLu.x<.9999?texture2D(luce,vLu).rgb:vA):vB)*orScena;float d=length(cameraPosition-vW),k=vM.z;int cl=int(vK+.5);if(cl==8){vec3 q=sabbia(vW.xz);vec3 M=normalize(N+vec3(-q.x,0.,-q.y));float w=max(.15,sole.y);E*=mix(max(0.,dot(M,sole.xyz))/w*smoothstep(-.05,.14,dot(M,sole.xyz)),1.+.3*q.z,cieloq);N=M;}else if(cl==10){float f=exp(-d*.07),a=v3(vec3(vW.x*38.,0.,vW.z*38.)),b=v3(vec3(vW.x*95.,3.,vW.z*95.)),g=v3(vec3(vW.x*.9,5.,vW.z*.9));E*=mix(1.,.62+.76*mix(a,b,.5),f)*(.90+.20*g)*(1.+.05*sin(vW.z*3.7));}else if(cl==9){float f=exp(-d*.05),a=v3(vW*vec3(26.,19.,26.)),b=v3(vW*vec3(61.,47.,61.)+7.),g=v3(vW*3.1);float l=smoothstep(.22,.78,mix(.5,a*.6+b*.4,f));E*=mix(.28,1.5,l)*(.72+.56*g);}else if(relief>.0&&cl<11)E*=rilievo(vW,N,cl,d);
    float n=v3(vW*.7)*.5+v3(vW*2.3)*.3+v3(vW*9.)*.2*exp(-d*.08)+.1*(1.-exp(-d*.08));
    vec3 c=vC.rgb*(1.+(n-.5)*(1.3*k+.04));
    // segni del tempo: colature sui muri, aloni di passaggio sui piani
    if(relief>0.&&cl<5&&vM.w<.01){vec3 q=abs(N.y)<.5?vec3(vW.x*1.9,vW.y*.24,vW.z*1.9):vec3(vW.x*.75,vW.y,vW.z*.75);float u=smoothstep(.44,.74,v3(q)*.6+v3(q*3.7+5.)*.4)*(cl==2?.24:cl==1?.15:cl==3?.14:.10);c*=1.-u*(1.-.5*luceOn)*vec3(.85,.97,1.12);}if(cl==11)c=vec3(.02);
    // riflesso della sala, tanto pi\xF9 sfocato quanto pi\xF9 ruvida \xE8 la superficie
    vec3 r=reflect(-V,N);
    // il raggio parte da dove si trova la superficie e incontra pareti e pavimento della sala, non un centro immaginario
    vec3 t3=(mix(lo,hi,step(0.,r))-vW)/(r+sign(r+1e-9)*1e-6);float tr=max(.05,min(abs(t3.x),min(abs(t3.y),abs(t3.z))));vec3 H=vW+r*tr,rd=normalize(H-vec3(0.,1.72,0.));vec2 uv=vec2(atan(rd.x,-rd.z)/6.28318+.5,(.5-asin(clamp(rd.y,-1.,1.))/3.14159)/vmax);float ro=vM.x,F=mix(.035+.75*pow(1.-max(0.,dot(N,V)),5.)*(1.-ro),1.,vM.y)*(1.-.75*ro*(1.-vM.y));
    vec3 S=min(hdr(textureLod(pano,vec2(uv.x,min(uv.y,.98)),3.+6.*ro).rgb),vec3(3.))*mix(vec3(1.),orVetri,textureLod(vetri,vec2(uv.x,min(uv.y,.98)),3.).r)*orScena;
    if(vM.y>.3&&r.y<0.){vec2 h=vec2(H.x,H.z+3.75);float sf=.12+1.1*ro,d=smoothstep(sf,-sf,abs(h.x)-half_.x)*smoothstep(sf,-sf,abs(h.y)-half_.y)*smoothstep(1.2,.0,H.y);
     if(d>0.){vec3 p=textureLod(paint,clamp(h/(2.*half_)+.5,.01,.99),2.+3.*ro).rgb*1.2*texture2D(irr,clamp(vec2(h.x,-h.y)/span+.5,0.,1.)).rgb*orScena;S=mix(S,p,d);}}
    S*=mix(vec3(1.),vC.rgb,vM.y);
    vec3 De=c*E;float De1=dot(De,vec3(.2126,.7152,.0722));if(De1>.55)De*=(.55+(De1-.55)/(1.+(De1-.55)*1.7))/De1; // i bianchi vicini alle lampade non si bruciano
    vec3 K=De*(1.-vM.y*.7)+S*F*smoothstep(0.,mix(.25,.09,luceOn),dot(E,vec3(.33)))+vE.rgb*vM.w*(cl==11?orVetri:vec3(1.));float ks=K.r+K.g+K.b;gl_FragColor=vec4(ks>=0.&&ks<200.?max(K,vec3(0.)):vC.rgb*.25,rifPass>.5?clamp(vW.y/8.,.02,.96):1.);}`}),l=new zt({uniforms:o,side:Bt,vertexShader:"attribute vec3 la;varying vec2 vUv;varying vec3 vL;void main(){vUv=uv;vL=la;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vUv;varying vec3 vL;uniform sampler2D map;void main(){gl_FragColor=vec4(gl_FrontFacing?texture2D(map,vUv).rgb*vL:vec3(.03)*min(vL,vec3(1.)),1.);}"}),h=new zt({uniforms:{...en,luceOn:s.luceOn},side:Bt,vertexShader:"attribute vec3 tint;varying vec3 vT,vW,vP;void main(){vT=tint;vP=position;vec4 w=instanceMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform float luceOn;varying vec3 vT,vW,vP;${xs} float v3s(vec3 p){return .5+.5*sin(p.x*3.1+sin(p.z*2.3))*sin(p.z*2.7+p.y*4.);} void main(){vec3 V=normalize(cameraPosition-vW),N=cross(dFdx(vW),dFdy(vW));float nl=dot(N,N);N=nl>1e-20?N*inversesqrt(nl):V;if(dot(N,V)<0.)N=-N;float R=relief>0.?rilievo(vW,N,6,0.):1.;
   // il piano prende la luce dall'alto, lo schienale in parte, sotto resta ombra
   float up=.5+.5*N.y,o=mix(.30,1.,smoothstep(.02,.42,vP.y)),h=pow(max(0.,dot(N,normalize(V+vec3(0.,1.,0.)))),26.),s=0.;
   // da vicino: piega in ombra tra piano e schienale, bordo che prende luce, lucido della plastica stampata
   if(relief>0.){vec3 L=lampada(vW);float c=length(vec2(vP.y-.445,(vP.z-.18)*.8));o*=mix(1.,mix(.52,1.06,smoothstep(.02,.24,c)),relief);o*=1.+relief*(.10*(v3s(vW*2.6)-.5)+.09-.21*vP.x*vP.x/.0484);
    float nh=max(0.,dot(N,normalize(V+L)));s=relief*(pow(nh,14.)*.050+pow(nh,70.)*.13+.10*pow(1.-max(0.,dot(N,V)),4.));}
   // la seduta guarda i fari del campo, il retro dello schienale resta in ombra: \xE8 questo che d\xE0 volume alle file
   float vf=.42+.62*up;if(luceOn>.5){vec3 Lc=normalize(vec3(0.,11.,-3.75)-vW*vec3(.75,1.,.75));vf=.14+.80*pow(max(0.,dot(N,Lc)*.5+.5),1.9);o*=mix(.62,1.,smoothstep(.30,.60,vP.y+.25*(N.y-.2)));}
   vec3 K=vT*orScena*.88*R*vf*o+vec3(.10)*h*dot(vT,vec3(.5))+s*mix(vec3(dot(vT,vec3(.6,.6,.6))),vT,.6);float ks=K.r+K.g+K.b;gl_FragColor=vec4(ks>=0.&&ks<200.?max(K,vec3(0.)):vT*.5,1.);}`}),u={transparent:!0,depthWrite:!1,side:Bt,polygonOffset:!0,polygonOffsetFactor:-1.5,polygonOffsetUnits:-3,blending:La,blendSrc:ta,blendDst:$h,blendSrcAlpha:ta,blendDstAlpha:Pa},d=new zt({...u,vertexShader:"varying vec2 q;void main(){q=position.xz;gl_Position=projectionMatrix*viewMatrix*(instanceMatrix*vec4(position,1.));}",fragmentShader:"varying vec2 q;void main(){vec2 d=smoothstep(vec2(.40,.44),vec2(.10,.06),abs(q-vec2(0.,.05)));float a=.74*d.x*d.y+.22*exp(-dot(q-vec2(0.,.05),q-vec2(0.,.05))/.004);gl_FragColor=vec4(vec3(1.-min(a,.8)),1.);}"}),p=new zt({...u,vertexShader:"attribute float s;varying float k;void main(){k=s;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying float k;void main(){float a=clamp(k,0.,1.);gl_FragColor=vec4(vec3(1.-.50*a*a-.10*a),1.);}"}),m={map:{value:o.map.value},orCielo:en.orCielo},v=new zt({uniforms:m,side:hi,depthWrite:!1,vertexShader:"varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position*110.,1.);}",fragmentShader:`varying vec3 vD;uniform sampler2D map;uniform vec3 orCielo;${Rf} void main(){vec3 d=normalize(vD);vec2 uv=vec2(atan(d.x,-d.z)/6.2831853+.5,clamp((1.5707963-asin(clamp(d.y,-1.,1.)))/1.7104227,.001,.999));
   gl_FragColor=vec4(hdr(texture2D(map,uv).rgb+(h3(vec3(gl_FragCoord.xy,1.))-.5)/255.)*orCielo,1.);}`}),f={map:m.map,ora:{value:0},sole:en.sole,orCielo:en.orCielo,orMare:en.orMare,orSole:en.orSole},g=new zt({uniforms:f,transparent:!0,vertexShader:"varying vec3 vW;void main(){vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 vW;uniform sampler2D map;uniform float ora;uniform vec4 sole;uniform vec3 orCielo,orMare,orSole;${Rf}
   float h1(vec2 p){return h3(vec3(p,7.));}float n1(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
   float onda(vec2 p){return n1(p*vec2(.62,.22)+vec2(ora*.42,ora*.05))*.55+n1(p*vec2(1.7,.8)+vec2(ora*.75,-ora*.2))*.28+n1(p*vec2(4.6,3.1)+vec2(ora*1.2,ora*.5))*.11;}
   vec3 cielo(vec3 d){vec2 uv=vec2(atan(d.x,-d.z)/6.2831853+.5,clamp((1.5707963-asin(clamp(d.y,.01,1.)))/1.7104227,.001,.90));return hdr(texture2D(map,uv).rgb)*orCielo;}
   float riva(float z){return 30.5+.9*sin(z*.13)+.5*sin(z*.31+1.);}
   void main(){vec3 V=cameraPosition-vW;float d=length(V);V/=d;vec2 p=vW.xz;float f=1./(1.+d*.035),e=.05+d*.004,a=onda(p);vec3 N=normalize(vec3(-(onda(p+vec2(e,0.))-a)/e*.42*f,1.,-(onda(p+vec2(0.,e))-a)/e*.42*f));
    float F=.02+.98*pow(1.-max(.03,dot(N,V)),5.);vec3 r=reflect(-V,N);r.y=abs(r.y);float s=vW.x-riva(vW.z),k=clamp(s/70.,0.,1.);
    vec3 fondo=mix(vec3(.150,.40,.40),vec3(.040,.205,.265),smoothstep(0.,.4,k));fondo=mix(fondo,vec3(.020,.100,.175),smoothstep(.35,1.,k))*(.85+.4*a)*orMare;
    vec3 c=mix(fondo,cielo(r)*.8,min(F,.42));float g=pow(max(0.,dot(r,sole.xyz)),420.);c+=vec3(1.,.95,.85)*orSole*g*9.*f;
    // frangenti: la cresta corre verso riva, lascia una trina bianca e si ritira
    float t=ora*.115,sch=0.;for(int i=0;i<3;i++){float q=fract(t+float(i)/3.+.10*sin(vW.z*.045+float(i)*2.)),x=mix(13.,-1.6,pow(q,.8)),w=mix(.25,1.5,q)*(.6+.8*n1(vec2(vW.z*.35,float(i)*9.+floor(t+float(i)/3.))));float b=smoothstep(w,0.,abs(s-x-.5*n1(vec2(vW.z*.8,q*3.))))*smoothstep(0.,.35,q)*smoothstep(1.,.8,q);sch=max(sch,b*smoothstep(.30,.62,n1(p*vec2(3.2,2.1)+vec2(ora*.3,float(i)*5.))*.6+n1(p*9.)*.4+b*.22));}
    c=mix(c,vec3(.86,.90,.91)*min(orMare*1.6+.02,vec3(1.)),sch*.88);float al=smoothstep(-1.9,.6,s+.9*sin(ora*.72+vW.z*.05));gl_FragColor=vec4(c,mix(al*.92,1.,smoothstep(.5,5.,s)));}`}),y=()=>{let C=[28.4,31,35,42,55,80,130,260,600,1500,4e3],w=[-4e3,-1500,-600,-300,-150,-90,-50,-25,0,25,50,90,150,300,600,1500,4e3],T=[],G=[];for(let S of C)for(let L of w)T.push(S,-.3,L);for(let S=0;S<C.length-1;S++)for(let L=0;L<w.length-1;L++){let Z=S*w.length+L,oe=Z+w.length;G.push(Z,Z+1,oe,oe,Z+1,oe+1)}let se=new ht;se.setAttribute("position",new Be(T,3)),se.setIndex(G);let q=new We(se,g);return q.frustumCulled=!1,q.renderOrder=2,q},x=C=>{let w=new We(new Wi(1,32,20),C);return w.frustumCulled=!1,w.renderOrder=-5,w},b=(C,w)=>{let T=new ht;T.setAttribute("position",new Be([0,0,-5,.1,0,-5,0,.1,-5],3)),T.setAttribute("uv",new Be([0,0,0,0,0,0],2));for(let G of["la","lb"])T.setAttribute(G,new Be([0,0,0,0,0,0,0,0,0],3));return T.setAttribute("mi",new Be([0,0,0],1)),w&&T.setAttribute("tint",new Jn(new Float32Array(3),3)),T.setAttribute("s",new Be([0,0,0],1)),w?new Hi(T,C,1):new We(T,C)},I=new Nt(.88,.96).rotateX(-Math.PI/2).translate(0,.012,.04),E=[b(c),b(l),b(h,1),b(d,1),b(p),x(v),b(g)];i.add(...E);let V=null,_=null,D=null,k=9,R=15,H=null,X=null,Y=(C,w)=>(Math.floor(C/Uo)+200)*1e3+Math.floor(w/Uo)+400,J=[new z,new z,new z],te=new or(...J),ue=new Qr,re=new z,de=C=>{for(let w=0;w<3;w++){let T=X[C*3+w]*3;J[w].set(H[T]*Mn,H[T+1]*Mn,H[T+2]*Mn)}},ae=!1,$=(C,w)=>{if(w<-20||w>4||C<6.95)return 0;for(let T=3;T>=0;T--)if(C>10.45-.45-(3-T)*.9)return .42*(T+1);return C>7.3?.42:0};function ee(C,w,T,G=iM){if(ae)return $(C,w);let se=Math.abs(C)<k&&Math.abs(w-$i)<R&&T+G>=0?0:-1e9,q=V.get(Y(C,w));if(q)for(let S of q){de(S);let[L,Z,oe]=J,Q=(Z.z-oe.z)*(L.x-oe.x)+(oe.x-Z.x)*(L.z-oe.z);if(Math.abs(Q)<1e-6)continue;let le=((Z.z-oe.z)*(C-oe.x)+(oe.x-Z.x)*(w-oe.z))/Q,ge=((oe.z-L.z)*(C-oe.x)+(L.x-oe.x)*(w-oe.z))/Q;if(le<-.002||ge<-.002||le+ge>1.002)continue;let xe=le*L.y+ge*Z.y+(1-le-ge)*oe.y;xe<=T+G&&xe>se&&(se=xe)}return se}function pe(C,w,T,G,se){if(ae)return Math.abs(T)>10.55||G<-21.4||G>10.6?!0:W?!1:G>-20.2&&G<4.2&&C<7.42!=T<7.42||C>7.42&&(G<-19.8||G>3.8);let q=Math.hypot(T-C,G-w);if(q<1e-6)return!1;let S=(T-C)/q,L=(G-w)/q,Z=q+.28,oe=new Set;for(let Q of[0,.5,1])for(let le of[-.2,.2]){let ge=V.get(Y(C+S*Z*Q-L*le,w+L*Z*Q+S*le));if(ge)for(let xe of ge)oe.add(xe)}for(let Q of oe){de(Q);for(let le of[.7,1.15,1.6]){ue.origin.set(C,se+le,w),ue.direction.set(S,0,L);let ge=ue.intersectTriangle(J[0],J[1],J[2],!1,re);if(ge&&ge.distanceTo(ue.origin)<Z)return!0}}return!1}let ne=new z,me={group:i,get parts(){return E},pos:ne,yaw:0,pitch:0,spots:[],on:!1,bob:0,sotto(){if(ae)return ne.y<.1?"campo":"pietra";if(Math.abs(ne.x)<k&&Math.abs(ne.z-$i)<R&&Math.abs(ne.y)<.05)return"campo";let C=-1e9,w=null;for(let se of V.get(Y(ne.x,ne.z))||[]){de(se);let[q,S,L]=J,Z=(S.z-L.z)*(q.x-L.x)+(L.x-S.x)*(q.z-L.z);if(Math.abs(Z)<1e-6)continue;let oe=((S.z-L.z)*(ne.x-L.x)+(L.x-S.x)*(ne.z-L.z))/Z,Q=((L.z-q.z)*(ne.x-L.x)+(q.x-L.x)*(ne.z-L.z))/Z;if(oe<-.002||Q<-.002||oe+Q>1.002)continue;let le=oe*q.y+Q*S.y+(1-oe-Q)*L.y;le<=ne.y+.05&&le>C&&(C=le,w=Tv[Sv[X[se*3]]])}if(!w)return"pietra";let T=w.t||0,G=w.c;return T===8?"sabbia":T===9||T===10?"erba":T===6?"tappeto":T===3?"legno":T===4?"metallo":T<=2&&G[0]>.2&&G[0]>2.6*G[1]?"terra":"pietra"},gym(){ae=!0,i.visible=!1,me.spots=[{name:"Court",p:[0,0,2]},{name:"Stand",p:[8.2,.84,-8]},{name:"High up",p:[10.2,1.68,-14]},{name:"Far end",p:[-7,0,-19]}]},scorta(){let C=E,w=[o.map.value,m.map.value,s.luce.value,s.luceOn.value,s.mats.value.image.data.slice(),s.half_.value.clone(),s.vmax.value,s.cieloq.value,Ru.value],T=D;for(let G of C)i.remove(G);return E=[],o.map.value=a(),m.map.value=a(),s.luce.value=a(),D=null,V=_=H=X=null,()=>{for(let G of E)i.remove(G);E=C,i.add(...C),[o.map.value,m.map.value,s.luce.value,s.luceOn.value]=w,s.mats.value.image.data.set(w[4]),s.mats.value.needsUpdate=!0,s.half_.value.copy(w[5]),[s.vmax.value,s.cieloq.value,Ru.value]=[w[6],w[7],w[8]],D=T}},free(C){if(!(!D||D===C)){for(let w of E)i.remove(w),w.geometry.dispose(),w.dispose?.();E=[],o.map.value.dispose(),m.map.value.dispose(),V=_=H=X=null,D=null,me.spots=[]}},async load(C,w,T=""){let G=C+T;if(ae=!1,D===G)return;let[se,q]=await Promise.all([fetch(`./venues/${G}_v.bin?v=59dbce27`).then(nM),fetch(`./venues/${G}_c.webp?v=59dbce27`).then(_e=>{if(!_e.ok)throw new Error(G);return _e.blob()}).then(_e=>createImageBitmap(_e))]),S=new DataView(se).getUint32(0,!0),L=JSON.parse(new TextDecoder().decode(new Uint8Array(se,4,S))),Z=4+S,oe=(_e,Me)=>{let Ae=new _e(se,Z,Me);return Z+=Ae.byteLength,Z+=(4-Z%4)%4,Ae};Mn=1/(L.q||450),Ru.value=32767*Mn,X=oe(Uint32Array,L.nf*3),H=oe(Int16Array,L.nv*3);let Q=oe(Uint8Array,L.nv*3),le=oe(Uint8Array,L.nv*3),ge=oe(Uint8Array,L.nv);Sv=ge,Tv=L.mats;let xe=L.lm?oe(Uint16Array,L.nv*2):null;s.luce.value.dispose(),s.luceOn.value=xe?1:0,s.luce.value=xe?await fetch(`./venues/${G}_l.webp?v=59dbce27`).then(_e=>{if(!_e.ok)throw new Error(G);return _e.blob()}).then(_e=>createImageBitmap(_e,{colorSpaceConversion:"none",premultiplyAlpha:"none"})).then(async _e=>{if(matchMedia("(pointer:coarse)").matches&&_e.height>2048){let Ae=_e;_e=await createImageBitmap(Ae,{resizeWidth:Math.round(Ae.width*(me.leggero||.707)),resizeHeight:Math.round(Ae.height*(me.leggero||.707)),resizeQuality:"high"}),Ae.close()}let Me=Xi(new Ht(_e));return Me.flipY=!1,Me.generateMipmaps=!1,Me.minFilter=Me.magFilter=an,Me.needsUpdate=!0,w.initTexture(Me),Me}):a();let be=new Float32Array(768);L.mats.forEach((_e,Me)=>{be.set([..._e.c,_e.a],Me*4),be.set([_e.r,_e.m,_e.n,Math.min(14,_e.e)],(64+Me)*4),be.set([..._e.ec,_e.t||0],(128+Me)*4)}),s.mats.value.image.data.set(be),s.mats.value.needsUpdate=!0;for(let _e of E)i.remove(_e),_e.geometry.dispose(),_e.dispose?.();E=[];let he=14,Te=new Map;for(let _e=0;_e<L.nf;_e++){let Me=X[_e*3]*3,Ae=(Math.floor(H[Me]*Mn/he)+9)*100+Math.floor((H[Me+2]*Mn-$i)/he)+9,Le=Te.get(Ae);Le||Te.set(Ae,Le=[]),Le.push(X[_e*3],X[_e*3+1],X[_e*3+2])}let Re={position:new Ze(H,3,!0),la:new Ze(Q,3,!0),lb:new Ze(le,3,!0),mi:new Ze(ge,1),...xe?{lu:new Ze(xe,2,!0)}:{}};for(let _e of Te.values()){let Me=new ht;for(let qe in Re)Me.setAttribute(qe,Re[qe]);Me.setIndex(new Ze(new Uint32Array(_e),1));let Ae=new li;for(let qe of _e)Ae.expandByPoint(J[0].set(H[qe*3]*Mn,H[qe*3+1]*Mn,H[qe*3+2]*Mn));Me.boundingSphere=Ae.getBoundingSphere(new Bn);let Le=new We(Me,c);E.push(Le)}if(L.cards.length){let _e=[],Me=[],Ae=[],Le=[];L.cards.forEach((it,lt)=>{_e.push(...it.p);let[K,It,Kt,at]=it.u,xt=8e-4;if(Me.push(K+xt,It+at-xt,K+Kt-xt,It+at-xt,K+Kt-xt,It+xt,K+xt,It+xt),it.l.length>3)Ae.push(...it.l);else for(let Yt=0;Yt<4;Yt++)Ae.push(...it.l);let Dt=lt*4;Le.push(Dt,Dt+1,Dt+2,Dt,Dt+2,Dt+3)});let qe=new ht;qe.setAttribute("position",new Be(_e,3)),qe.setAttribute("uv",new Be(Me,2)),qe.setAttribute("la",new Be(Ae,3)),qe.setIndex(Le);let nt=Xi(new Ht(q));nt.flipY=!1,nt.colorSpace=hn,nt.anisotropy=8,nt.needsUpdate=!0,o.map.value.dispose(),o.map.value=nt;let He=new We(qe,l);He.frustumCulled=!1,E.push(He)}if(C==="riviera"&&E.push(y()),L.sky){let _e=await fetch(`./venues/${G}_s.webp?v=59dbce27`).then(Ae=>{if(!Ae.ok)throw new Error(G);return Ae.blob()}).then(Ae=>createImageBitmap(Ae,{colorSpaceConversion:"none",premultiplyAlpha:"none",...matchMedia("(pointer:coarse)").matches?{resizeWidth:2560,resizeHeight:697,resizeQuality:"high"}:{}})),Me=Xi(new Ht(_e));Me.flipY=!1,Me.wrapS=Sn,Me.minFilter=Me.magFilter=an,Me.generateMipmaps=!1,Me.needsUpdate=!0,m.map.value.dispose(),m.map.value=Me,w.initTexture(Me),E.push(x(v))}if(_=null,L.ni){let _e=oe(Int16Array,L.ni*3),Me=oe(Uint16Array,L.ni),Ae=oe(Uint8Array,L.ni*3),Le=oe(Uint8Array,L.ni),qe=new Map,nt=new Ue;if(L.ni>2e3&&!L.sky){_=new Map;for(let He=0;He<L.ni;He++){let it=Y(_e[He*3]*Mn,_e[He*3+2]*Mn),lt=_.get(it);lt||_.set(it,lt=[]),lt.push(_e[He*3+1]*Mn)}}for(let He=0;He<L.ni;He++){let it=Le[He]+":"+Math.floor(_e[He*3]*Mn/he)+":"+Math.floor(_e[He*3+2]*Mn/he),lt=qe.get(it);lt||qe.set(it,lt=[]),lt.push(He)}for(let He of qe.values()){let it=L.pro[Le[He[0]]],lt=new ht;lt.setAttribute("position",new Be(it.v.flat(),3)),lt.setIndex(it.f.flat());let K=new Hi(lt,h,He.length),It=new Float32Array(He.length*3),Kt=xt=>{let Dt=(xt/255)**2;return Dt/Math.max(.0045,1-Dt)};He.forEach((xt,Dt)=>{nt.makeRotationY(Me[xt]/1e4-Math.PI).setPosition(_e[xt*3]*Mn,_e[xt*3+1]*Mn,_e[xt*3+2]*Mn),K.setMatrixAt(Dt,nt);let Yt=.9+.14*(Math.sin(xt*12.9898)*43758.5453%1+1)%1;for(let ln=0;ln<3;ln++)It[Dt*3+ln]=Yt*Kt(Ae[xt*3+ln])*it.mat.c[ln]}),lt.setAttribute("tint",new Jn(It,3)),K.computeBoundingSphere(),E.push(K);let at=new Hi(I,d,He.length);at.instanceMatrix=K.instanceMatrix,at.boundingSphere=K.boundingSphere,at.renderOrder=1,L.lm||E.push(at)}}if(L.nc){let _e=oe(Int16Array,L.nc*6),Me=oe(Int8Array,L.nc*3),Ae=new Map;for(let Le=0;Le<L.nc;Le++){let qe=Math.floor(_e[Le*6]*Mn/he)+":"+Math.floor(_e[Le*6+2]*Mn/he),nt=Ae.get(qe);nt||Ae.set(qe,nt=[]),nt.push(Le)}for(let Le of Ae.values()){let qe=[],nt=[],He=[];for(let K of Le){let[It,Kt,at,xt,Dt,Yt]=[0,1,2,3,4,5].map(zi=>_e[K*6+zi]*Mn),ln=Me[K*3]/127,zn=Me[K*3+1]/127,bi=Math.min(Me[K*3+2]/127,.34),Yn=.18+.55*Math.min(Me[K*3+2]/127,.6),cn=.006,Tt=qe.length/3;qe.push(It,Kt+cn,at,xt,Dt+cn,Yt,xt+ln*Yn,Dt+cn,Yt+zn*Yn,It+ln*Yn,Kt+cn,at+zn*Yn,It+ln*cn,Kt,at+zn*cn,xt+ln*cn,Dt,Yt+zn*cn,xt+ln*cn,Dt+bi,Yt+zn*cn,It+ln*cn,Kt+bi,at+zn*cn),nt.push(1,1,0,0,.8,.8,0,0),He.push(Tt,Tt+1,Tt+2,Tt,Tt+2,Tt+3,Tt+4,Tt+5,Tt+6,Tt+4,Tt+6,Tt+7)}let it=new ht;it.setAttribute("position",new Be(qe,3)),it.setAttribute("s",new Be(nt,1)),it.setIndex(He);let lt=new We(it,p);lt.renderOrder=1,E.push(lt)}}i.add(...E),V=new Map;for(let _e=0;_e<L.nf;_e++){de(_e);let Me=Math.min(J[0].x,J[1].x,J[2].x),Ae=Math.max(J[0].x,J[1].x,J[2].x),Le=Math.min(J[0].z,J[1].z,J[2].z),qe=Math.max(J[0].z,J[1].z,J[2].z);if(!(Math.min(J[0].y,J[1].y,J[2].y)>24))for(let nt=Math.floor(Me/Uo);nt<=Math.floor(Ae/Uo);nt++)for(let He=Math.floor(Le/Uo);He<=Math.floor(qe/Uo);He++){let it=(nt+200)*1e3+He+400,lt=V.get(it);lt||V.set(it,lt=[]),lt.push(_e)}}D=G},place(C){k=C.FX-.25,R=C.FZ-.25,s.half_.value.set(C.FX,C.FZ),s.vmax.value=C.vmax,s.cieloq.value=C.cieloq??.3;let w=(Q,le,ge)=>{let xe=0;for(let[be,he]of[[.45,0],[-.45,0],[0,.45],[0,-.45]])ee(Q+be,le+he,ge)>ge-.8&&xe++;return xe>=3},T=(Q,le,ge)=>{let xe=1e9,be=V.get(Y(Q,le));if(be)for(let he of be){de(he);let[Te,Re,_e]=J,Me=(Re.z-_e.z)*(Te.x-_e.x)+(_e.x-Re.x)*(Te.z-_e.z);if(Math.abs(Me)<1e-6)continue;let Ae=((Re.z-_e.z)*(Q-_e.x)+(_e.x-Re.x)*(le-_e.z))/Me,Le=((_e.z-Te.z)*(Q-_e.x)+(Te.x-_e.x)*(le-_e.z))/Me;if(Ae<0||Le<0||Ae+Le>1)continue;let qe=Ae*Te.y+Le*Re.y+(1-Ae-Le)*_e.y;qe>ge&&qe<xe&&(xe=qe)}return xe},G=new z,se=new z,q=(Q,le,ge,xe,be,he)=>{G.set(Q,le,ge),se.set(xe-Q,be-le,he-ge);let Te=se.length();se.divideScalar(Te);let Re=new Set;for(let _e=0;_e<Te;_e+=.45){let Me=V.get(Y(Q+se.x*_e,ge+se.z*_e));if(Me)for(let Ae of Me){if(Re.has(Ae))continue;Re.add(Ae),de(Ae),ue.origin.copy(G),ue.direction.copy(se);let Le=ue.intersectTriangle(J[0],J[1],J[2],!1,re);if(Le&&Le.distanceTo(G)<Te-.3)return!1}}return!0},S=[];for(let Q=0;Q<48;Q++){let le=Q/48*6.2832,ge=Math.sin(le),xe=Math.cos(le);for(let be=5;be<66;be+=.4){let he=ge*be,Te=$i+xe*be;if(Math.abs(he)<k+.8&&Math.abs(Te-$i)<R+.8)continue;let Re=ee(he,Te,30,0);for(let _e=0;_e<8&&Re>-1;_e++){if(Re<(C.vista?.[1]??20)&&(!C.vista||Math.abs(he)<C.vista[0]&&Math.abs(Te-$i)<C.vista[2])&&(!_||[0,1,-1].some(Me=>[0,1,-1].some(Ae=>_.get(Y(he+Me,Te+Ae))?.some(Le=>Math.abs(Le-Re)<.75))))&&T(he,Te,Re+.25)>Re+2&&w(he,Te,Re)&&q(he,Re+lc,Te,0,1.2,$i)&&q(he,Re+lc,Te,2.5,1.2,$i+5)&&q(he,Re+lc,Te,-2.5,1.2,$i-5)){S.push({p:[he,Re,Te],w:le,r:be});break}Re=ee(he,Te,Re-.9,0)}}}let L=Q=>Math.abs(Math.sin(Q.w)),Z=(Q,le)=>{let ge=S.filter(xe=>xe.p[1]>.9&&!oe.some(be=>Math.hypot(be.p[0]-xe.p[0],be.p[2]-xe.p[2])<4)).sort((xe,be)=>le(be)-le(xe));ge.length&&oe.push({name:Q,p:ge[0].p})},oe=[{name:"Court",p:[0,0,$i+6]}];Z("Stand",Q=>L(Q)*8-Math.abs(Q.p[1]-3.2)),Z("High up",Q=>Q.p[1]+L(Q)*1.5-Math.abs(Q.p[2]-$i)*.12),Z("Behind the court",Q=>-L(Q)*8+Math.min(Q.p[1],6)*.4),Z("Opposite side",Q=>Q.p[0]*-Math.sign(oe[1]?.p[0]||1)*.3-Math.abs(Q.p[1]-4)),me.spots=oe,me.count=S.length},jump(){if(!W){if(U&&!P(ne.y+1.1)){ne.copy(U),A=ne.y;return}W=!0,F=4.9}},vede(C,w){if(!V)return!0;ue.origin.copy(C),ue.direction.set(w[0]-C.x,w[1]-C.y,w[2]-C.z);let T=ue.direction.length();ue.direction.divideScalar(T);let G=new Set;for(let se=0;se<T-.6;se+=.45){let q=V.get(Y(C.x+ue.direction.x*se,C.z+ue.direction.z*se));if(q)for(let S of q){if(G.has(S))continue;G.add(S),de(S);let L=ue.intersectTriangle(J[0],J[1],J[2],!1,re);if(L&&L.distanceTo(C)<T-.6)return!1}}return!0},metti(C,w,T){W=!1,ne.copy(C),A=C.y,me.yaw=w,me.pitch=T},go(C){W=!1,U=null;let w=me.spots[C];if(!w)return;ne.set(w.p[0],w.p[1],w.p[2]);let T=-ne.x,G=$i-ne.z;me.yaw=C?Math.atan2(-T,-G):0,me.pitch=C?-Math.atan2(ne.y+lc-.5,Math.hypot(T,G))*.75:.06,A=ne.y},update(C,w,T,G){f.ora.value=(f.ora.value+C)%3600;let se=Math.hypot(w,T),q=(G?5.2:2.7)*Math.min(1,se),S=0;if(se>.05){let Z=Math.sin(me.yaw),oe=Math.cos(me.yaw),Q=(w*oe-T*Z)/se,le=(-w*Z-T*oe)/se,ge=q*C;for(let[xe,be]of[[Q,le],[Q,0],[0,le]]){let he=ne.x+xe*ge,Te=ne.z+be*ge;if(Math.hypot(xe,be)<.05||pe(ne.x,ne.z,he,Te,ne.y))continue;let Re=ee(he,Te,ne.y);if(!(W?Re<-1e8:Re<ne.y-.75)){ne.set(he,W?ne.y:Re,Te),S=ge*Math.hypot(xe,be);break}}}let L=!1;if(W){F-=10*C,ne.y+=F*C;let Z=ee(ne.x,ne.z,ne.y,.35);F<0&&Z>-1e8&&ne.y<=Z?(ne.y=Z,W=!1,L=!0):ne.y<-3&&(W=!1,U&&ne.copy(U)),A=ne.y,S=0}else S&&P(ne.y)>=5&&(U??=new z).copy(ne);return L&&(me.atterrato=!0),A+=(ne.y-A)*(1-Math.exp(-C*11)),me.bob+=S,S},eye(C){return C.set(ne.x,A+lc+Math.sin(me.bob*4.6)*.012,ne.z)}};function P(C){let w=0;for(let T=0;T<8;T++){let G=T*.7854,se=ne.x+Math.sin(G)*.3,q=ne.z+Math.cos(G)*.3;!pe(ne.x,ne.z,se,q,C)&&ee(se,q,C)>-1e8&&w++}return w}let A=0,F=0,W=!1,U=null;return me}var Rv=["spike_1","spike_2","spike","dig_1","dig","set","spike_far","dig_far","set_far","squeak1","squeak2","squeak3","squeak4","squeak5","room"],rM=Object.fromEntries(Rv.map(n=>[n,fetch(`./snd/${n}.wav?v=59dbce27`).then(e=>{if(!e.ok)throw new Error(n);return e.arrayBuffer()}).catch(()=>null)])),Ee=null,yi,dc,Fo,Lv={},cc=0,hc=null,Pu=null,Pv=n=>{let[e,t,i,,r]=n;return r?1.1:Math.min(4.8,.161*e*t*i/(.21*(2*e*i+2*t*(e+i))))};function Iv(n){let e=Ee.sampleRate,t=n?Pv(n):0,i=Math.round(e*(n?t*.95+.3:2.2)),r=Ee.createBuffer(2,i,e);for(let a=0;a<2;a++){let s=r.getChannelData(a),o=0;if(!n){for(let v=0;v<i;v++){let f=v/i;o+=(Math.random()*2-1-o)*(.55-.45*f),s[v]=o*(1-f)**3.2}continue}let[c,l,h,u,d]=n,p=2*(l-1.7)/343;for(let v=0;v<i;v++){let f=v/e;o+=(Math.random()*2-1-o)*(.1+.5*Math.exp(-f*2.6/t)),!(f<(d?.09:p))&&(s[v]=o*Math.exp(-6.9*f/t)*(d?.1:.5)*Math.min(1,(f-(d?.09:p))*30+.15))}let m=(v,f,g)=>{let y=Math.round((v/343+a*g*6e-4)*e),x=f*(1+(a?1:-1)*g*.35),b=Math.round(e*(.004+v*12e-5)),I=0;for(let E=0;E<b&&y+E<i;E++)I+=(Math.random()*2-1-I)*Math.max(.12,.6-v*.004),s[y+E]+=I*x*(1-E/b)};d||m(2*(l-1.7),1.5,0),m(c*.94,d?.9:1.1,-1),m(c*1.04,d?.9:1.1,1),m(2*u,1,.2),m(2*(h-u),.8,-.2),d?m(c*1.35,.5,.6):(m(2*c,.45,1),m(2*Math.hypot(c/2,l),.7,-.6))}return r}var ui=null,No=null,pc=!0,Df=.8,Na=null,Bo=null,Oo=!1;var Iu=!1,uc=()=>pc&&Iu&&!Oo&&!ui?.1:0,Lu=(n,e=.1)=>{Fo?.gain.setTargetAtTime(n,Ee.currentTime,e);let t=pc&&Iu&&!Oo&&ui;No?.brezza.gain.setTargetAtTime(t?ui==="mare"?.03:.045:0,Ee.currentTime,e),No?.mare.gain.setTargetAtTime(t&&ui==="mare"?.58:0,Ee.currentTime,e),No?.cicale.gain.setTargetAtTime(t&&ui==="brezza"?1:0,Ee.currentTime,e)};function Dv(){let n=Ee.sampleRate*9,e=Ee.createBuffer(2,n,Ee.sampleRate);for(let c=0;c<2;c++){let l=e.getChannelData(c),h=0;for(let u=0;u<n;u++)h+=(Math.random()*2-1-h)*.18,l[u]=h*2;for(let u=0;u<4e3;u++){let d=u/4e3;l[u]=l[u]*d+l[n-4e3+u]*(1-d)}}let t=(c,l)=>{let h=Ee.createBufferSource();return h.buffer=e,h.loop=!0,h.loopEnd=(n-4e3)/Ee.sampleRate,h.playbackRate.value=c,h.start(0,Math.random()*6),h},i=(c,l,h)=>{let u=Ee.createOscillator(),d=Ee.createGain();u.frequency.value=l,d.gain.value=h,u.connect(d).connect(c),u.start()},r=Ee.createGain(),a=Ee.createBiquadFilter();r.gain.value=0,a.type="bandpass",a.frequency.value=420,a.Q.value=.5,i(a.frequency,.11,170),t(.7).connect(a).connect(r).connect(Na);let s=Ee.createGain();s.gain.value=0,s.connect(Na),[[7.3,.05,900,-.5],[9.1,.042,1300,.45],[11.7,.055,620,0]].forEach(([c,l,h,u])=>{let d=Ee.createGain(),p=Ee.createBiquadFilter(),m=Ee.createStereoPanner(),v=128,f=new Float32Array(v),g=new Float32Array(v);for(let V=0;V<v;V++){let _=V/(v-1),D=_<.38?(_/.38)**2.4:Math.exp(-(_-.38)*4.6)*(1-Math.max(0,_-.9)*10);f[V]=l*Math.max(0,D)+.004,g[V]=h*(.55+.9*D)}p.type="lowpass",m.pan.value=u,d.gain.value=0;let y=Math.ceil(c*Ee.sampleRate),x=Ee.createBuffer(1,y,Ee.sampleRate),b=x.getChannelData(0),I=0;for(let V=0;V<y;V++){let _=V/y*(v-1),D=Math.min(v-2,_|0),k=f[D]+(f[D+1]-f[D])*(_-D),R=Math.min(.6,g[D]/Ee.sampleRate*6.28);I+=(Math.random()*2-1-I)*R,b[V]=I*k*3.2}let E=Ee.createBufferSource();E.buffer=x,E.loop=!0,d.gain.value=1,p.frequency.value=5200,E.connect(p).connect(d).connect(m).connect(s),E.start(0,Math.random()*c)});{let l=Math.ceil(6.7*Ee.sampleRate),h=Ee.createBuffer(1,l,Ee.sampleRate),u=h.getChannelData(0),d=Ee.createStereoPanner(),p=0,m=0,v=0,f=0;for(let y=0;y<l;y++)f--<=0&&(f=Math.round(Ee.sampleRate*(.07+Math.random()*.17)),v=.25+Math.random()*Math.random()*1.2),v*=.99955,p+=(Math.random()*2-1-p)*.13,m+=(p-m)*.02,u[y]=(p-m)*v*.045*Math.min(1,y/3e3,(l-y)/3e3);let g=Ee.createBufferSource();g.buffer=h,g.loop=!0,d.pan.value=-.6,g.connect(d).connect(s),g.start()}let o=Ee.createGain();return o.gain.value=0,o.connect(Na),[[8.3,5200,96,-.7],[11.9,4600,83,.65]].forEach(([c,l,h,u])=>{let d=Math.ceil(c*Ee.sampleRate),p=Ee.createBuffer(1,d,Ee.sampleRate),m=p.getChannelData(0),v=0;for(let b=0;b<d;b++){let I=b/Ee.sampleRate,E=b/d,V=Math.sin(Math.PI*Math.min(1,E*1.25))**.6*(E<.8?1:0);v+=h*(1+.03*Math.sin(I*2.1))/Ee.sampleRate;let _=v%1;m[b]=(Math.random()*2-1)*Math.exp(-_*4.2)*V*(.8+.2*Math.sin(I*5.3))}let f=Ee.createBufferSource(),g=Ee.createBiquadFilter(),y=Ee.createGain(),x=Ee.createStereoPanner();f.buffer=p,f.loop=!0,g.type="bandpass",g.frequency.value=l,g.Q.value=5,y.gain.value=.02,x.pan.value=u,f.connect(g).connect(y).connect(x).connect(o),f.start(0,Math.random()*c)}),{brezza:r,mare:s,cicale:o}}var Ot={get on(){return pc},set on(n){pc=n,Lu(uc())},set sand(n){ui=n||null,!(!Ee||!yi)&&(ui&&!No&&(No=Dv()),ui&&Du(["sabbia"]),Lu(uc()))},get sand(){return ui},get room(){return Fo?Fo.gain.value:null},get state(){return Ee?.state},set live(n){Iu=n,Ee&&(n&&Ee.resume().catch(()=>{}),Lu(uc(),n?.4:.18))},sleep(){Ee?.suspend()},get vol(){return Df},set vol(n){Df=n,Na?.gain.setTargetAtTime(n/.8,Ee.currentTime,.03)},set space(n){hc=n,cc=n?n[4]?n[5]??.7:.5:0,!(!Ee||!Bo)&&(Pu.buffer=Iv(n),Oo||Bo.gain.setTargetAtTime(cc,Ee.currentTime,.1))},get space(){return hc&&{size:hc,rt:Pv(hc)}},set zone(n){Oo!==n&&(Oo=n,!(!Ee||!yi)&&(Lu(uc(),n?.5:.25),Bo.gain.setTargetAtTime(n?Math.max(.55,cc*1.35):cc,Ee.currentTime,.2)))}},aM=()=>{try{navigator.audioSession&&navigator.audioSession.type!=="playback"&&(navigator.audioSession.type="playback")}catch{}};for(let n of["pointerup","touchend","click","keydown"])addEventListener(n,()=>{Ee?Iu&&Ee.state!=="running"&&Ee.resume().catch(()=>{}):ko()},{capture:!0,passive:!0});function ko(){aM();try{Ee=Ee||new AudioContext,Ee.resume().catch(()=>{})}catch{return}if(yi)return;let n=Ee.createDynamicsCompressor();n.threshold.value=-9,n.ratio.value=6,n.attack.value=.001,n.release.value=.14,Na=Ee.createGain(),Na.gain.value=Df/.8,n.connect(Na).connect(Ee.destination),yi=Ee.createGain(),yi.connect(n),dc=Ee.createBuffer(1,Ee.sampleRate,Ee.sampleRate);let e=dc.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;Pu=Ee.createConvolver(),Pu.buffer=Iv(hc),Bo=Ee.createGain(),Bo.gain.value=Oo?.55:cc,yi.connect(Bo).connect(Pu).connect(n),ui&&(No=Dv(),Du(["sabbia"]));for(let t of Rv)rM[t].then(i=>i&&Ee.decodeAudioData(i.slice(0))).then(i=>{if(i&&(Lv[t]=i,t==="room")){let r=Ee.createBufferSource();Fo=Ee.createGain(),Fo.gain.value=uc(),r.buffer=i,r.loop=!0,r.connect(Fo).connect(Na),r.start()}}).catch(()=>{})}var Ur=()=>Ee&&yi&&pc,Uv={sabbia:1,terra:.72,pietra:1.1,legno:.9,metallo:1.5,erba:1.15},zv={},Lf=new Set,Ev=null;function Du(n){if(Ee){for(let e of n)if(!Lf.has(e)){Lf.add(e);for(let t=1;t<=4;t++)fetch(`./snd/step_${e}${t}.wav?v=59dbce27`).then(i=>{if(!i.ok)throw new Error(e);return i.arrayBuffer()}).then(i=>Ee.decodeAudioData(i)).then(i=>(zv[e]??=[]).push(i)).catch(()=>Lf.delete(e))}}}function sM(n,e){let t=n==="tappeto",i=t?"pietra":n,r=zv[i];if(!r?.length){Du([i]);return}let a=r[Math.random()*r.length|0];a===Ev&&(a=r[(r.indexOf(a)+1)%r.length]),Ev=a;let s=Ee.createBufferSource(),o=Ee.createGain(),c=Ee.createStereoPanner();s.buffer=a,s.playbackRate.value=.94+Math.random()*.12,o.gain.value=.36*e*Uv[i]*(.85+Math.random()*.3)*(t?.7:1),c.pan.value=(Math.random()-.5)*.44;let l=s.connect(o);if(t){let h=Ee.createBiquadFilter();h.type="lowpass",h.frequency.value=900,l=l.connect(h)}l.connect(c).connect(yi),s.start()}var Pf={},oM=n=>{let e=Lv[n];if(!e||!ui)return e;if(Pf[n])return Pf[n];let t=e.sampleRate,i=e.getChannelData(0),r=Math.round(t*.004),a=0,s=0;for(let l=0;l+r<Math.min(i.length,t*.3);l+=r){let h=0;for(let u=0;u<r;u++)h+=i[l+u]*i[l+u];h>s&&(s=h,a=l)}let o=Math.min(i.length,a+Math.round(t*.42)),c=Ee.createBuffer(e.numberOfChannels,o,t);for(let l=0;l<e.numberOfChannels;l++){let h=e.getChannelData(l),u=c.getChannelData(l),d=0;for(let p=0;p<o;p++){let m=(p-a)/t-.03,v=m<=0?1:Math.exp(-m/.04);d+=(h[p]-d)*(m<=0?1:Math.max(.1,.55*Math.exp(-m/.09))),u[p]=d*v*1.12}}return Pf[n]=c};function lM(n,e,t,i){let r=Ee.currentTime,a=Ee.createBufferSource(),s=Ee.createBiquadFilter(),o=Ee.createBiquadFilter(),c=Ee.createGain(),l=Ee.createStereoPanner();a.buffer=dc,a.loop=!0,s.type="lowpass",s.frequency.setValueAtTime(e,r),s.frequency.exponentialRampToValueAtTime(e*.35,r+t),o.type="highpass",o.frequency.value=180,l.pan.value=i,c.gain.setValueAtTime(1e-4,r),c.gain.exponentialRampToValueAtTime(n,r+t*.18);for(let h=1;h<6;h++)c.gain.linearRampToValueAtTime(n*(1-h/6)*(.45+Math.random()*.7)+1e-4,r+t*(.18+.8*h/6));a.connect(s).connect(o).connect(c).connect(l).connect(yi),a.start(r,Math.random()*.8),a.stop(r+t+.05)}function bs(n,e,{rate:t=1,pan:i=0,cut:r=0,fix:a=0}={}){let s=oM(n);if(!s)return!1;let o=Ee.createBufferSource(),c=Ee.createGain(),l=Ee.createStereoPanner();o.buffer=s,o.playbackRate.value=a?t:t*(.96+Math.random()*.08),c.gain.value=e*(.92+Math.random()*.16),l.pan.value=i;let h=o.connect(c);if(r){let u=Ee.createBiquadFilter();u.type="lowpass",u.frequency.value=r,h=h.connect(u)}return h.connect(l).connect(yi),o.start(),!0}function zo(n,e,t,i){let r=Ee.currentTime,a=Ee.createOscillator(),s=Ee.createGain();a.frequency.setValueAtTime(n,r),a.frequency.exponentialRampToValueAtTime(e,r+i),s.gain.setValueAtTime(1e-4,r),s.gain.exponentialRampToValueAtTime(t,r+.004),s.gain.exponentialRampToValueAtTime(1e-4,r+i),a.connect(s).connect(yi),a.start(r),a.stop(r+i+.05)}function If(n,e,t,i){let r=Ee.currentTime,a=Ee.createBufferSource(),s=Ee.createBiquadFilter(),o=Ee.createGain();a.buffer=dc,a.loop=!0,s.type="bandpass",s.Q.value=1,s.frequency.setValueAtTime(n,r),s.frequency.exponentialRampToValueAtTime(e,r+i),o.gain.setValueAtTime(1e-4,r),o.gain.exponentialRampToValueAtTime(t,r+i),o.gain.exponentialRampToValueAtTime(1e-4,r+i+.05),a.connect(s).connect(o).connect(yi),a.start(r),a.stop(r+i+.1)}function Cv(n){let e=Ee.currentTime,t=Ee.createBufferSource(),i=Ee.createBiquadFilter(),r=Ee.createGain();t.buffer=dc,t.loop=!0,i.type="lowpass",i.Q.value=.7,i.frequency.setValueAtTime(1500,e),i.frequency.exponentialRampToValueAtTime(140,e+.42),r.gain.setValueAtTime(1e-4,e),r.gain.exponentialRampToValueAtTime(n+.001,e+.045),r.gain.exponentialRampToValueAtTime(1e-4,e+.48),t.connect(i).connect(r).connect(yi),t.start(e),t.stop(e+.5)}var Vt={hit(n,e,t){if(!Ur())return;if(!t){bs(n+"_far",(n==="spike"?.62:.4)*(.45+.6*e)*(ui?.86:1),{cut:ui?e<.6?1900:4200:e<.6?2200:0});return}let i=n==="spike"?["spike_1","spike_2","spike"]:n==="dig"?["dig_1","dig"]:["set"],r=i.length-1,a=n==="spike"?(e-.24)/.8:(e-.3)/.6,s=Math.max(0,Math.min(1,a))*r,o=Math.min(Math.floor(s),r-1),c=s-o,l=n==="spike"?.95+.07*e:1;if(!r)bs("set",.55+.35*e);else{let u=.97+Math.random()*.06;c<.98&&bs(i[o],.84*Math.cos(c*Math.PI/2),{rate:l*u,fix:1}),c>.02&&bs(i[o+1],.84*Math.sin(c*Math.PI/2),{rate:l*u,fix:1})}let h=Math.max(0,Math.min(1.1,e));n==="spike"?zo(120,38,.42*h*h,.12+.16*h):n==="dig"&&zo(100,40,.32*h*h,.22),n!=="set"&&e>.55&&Cv((e-.55)*(n==="spike"?.6:.34))},bounce(n){if(Ur()&&ui){zo(90,42,.34*n,.1),lM(.2*n,1500,.16,0);return}Ur()&&bs("dig_far",.5*n,{rate:.82,cut:1800})},step(n,e,t){if(Ur()){if(ui&&(!t||t==="campo")&&(t="sabbia"),t&&t!=="campo"){sM(t,n*(e?1:.34));return}zo(85,48,(e?.1:.03)*n,.06),Math.random()<.24*n&&bs("squeak"+(1+Math.floor(Math.random()*5)),(e?.2:.09)*n,{rate:.92+Math.random()*.2,pan:(Math.random()-.5)*.5})}},passi(){Du(Object.keys(Uv))},note(n,e=.07){if(!Ur())return;let t=[0,2,4,7,9],i=Math.min(n,14),r=392*2**((t[i%5]+12*Math.floor(i/5))/12),a=Ee.currentTime+.012;[[1,1,.34],[2.76,.28,.12]].forEach(([s,o,c])=>{let l=Ee.createOscillator(),h=Ee.createGain();l.frequency.value=r*s,h.gain.setValueAtTime(1e-4,a),h.gain.exponentialRampToValueAtTime(e*o,a+.004),h.gain.exponentialRampToValueAtTime(1e-4,a+c),l.connect(h).connect(yi),l.start(a),l.stop(a+c+.05)})},fanfare(){[0,2,4,5,7].forEach((n,e)=>setTimeout(()=>this.note(n+3,.11),e*110))},heart(){Ur()&&(zo(62,40,.3,.16),setTimeout(()=>Ur()&&zo(54,38,.2,.16),190))},net(n){Ur()&&(If(1400,380,.3*n,.05),Cv(.26*n),bs("dig_far",.42*n,{rate:.7,cut:900}))},crowd(){},swing(){Ur()&&If(500,1200,.12,.12)},rush(n){Ur()&&If(260,1500,.17,n)}};var di={drive:{name:"Power spike",how:"Charge fully, then release",key:"Hold, then release",val:1,dip:.2,side:0,spin:20,near:0,speed:1},topspin:{name:"Topspin",how:"Release with a flick down",key:"Release with a flick down, or hold \u2193",val:1.5,dip:1.35,side:0,spin:38,near:.1,speed:.96},cut:{name:"Cut shot",how:"Release with a flick sideways",key:"Release with a flick sideways, or hold \u2190 \u2192",val:1.7,dip:.45,side:11,spin:32,near:.25,speed:.82},roll:{name:"Roll shot",how:"Release with a flick up",key:"Release with a flick up, or hold \u2191",val:1.35,dip:.35,side:0,spin:17,near:-.45,time:1.12},tip:{name:"Tip",how:"Quick tap, no charge",key:"Quick click, no charge",val:1.2,dip:0,side:0,spin:1.4,near:.75,time:.92}},Yi=[{name:"Pepper",k:1,sub:"In pairs, no net: spike, dig, set"},{name:"Over the net",k:1.5,sub:"Jump attacks. Every three kills win back a ball"},{name:"Blind ball",k:2,sub:"A curtain covers the net: you hear your partner, the ball appears over the top"}],cM={"#":{pts:100,name:"Perfect"},"+":{pts:60,name:"Positive"},"-":{pts:25,name:"Poor"},"=":{pts:0,name:"Error"}},Fv={A:"Attack",E:"Set",D:"Dig"},zf=6,Xt={rally:n=>({t:`A ${n}-touch rally`,v:e=>e.bestRally,n}),shot:(n,e,t)=>({t:`${e} perfect ${t}`,v:i=>i.shots[n]||0,n:e}),att:n=>({t:`${n} perfect attacks`,v:e=>e.tot.A["#"],n}),pts:n=>({t:`${n.toLocaleString("en-US")} points`,v:e=>e.pts,n}),combo:(n,e)=>({t:e>1?`${n}, ${e} times`:n,v:t=>t.combos[n]||0,n:e}),zone:n=>({t:n>1?`${n} touches in the zone`:"Enter the zone",v:e=>e.zoneBest,n}),hard:(n,e)=>({t:`${n} perfect digs over ${e} km/h`,v:t=>t.digs.filter(i=>i>=e).length,n}),pos:(n,e,t)=>({t:`${Fv[n]} rated + or better, ${e}% (min. ${t})`,v:i=>Ba(i,n)>=t?Math.round(100*(i.tot[n]["#"]+i.tot[n]["+"])/Ba(i,n)):0,n:e}),eff:(n,e)=>({t:`Attack efficiency ${n}% (min. ${e})`,v:t=>Ba(t,"A")>=e?Ov(t,"A"):0,n})},tn=[{name:"Rookie",goals:[Xt.rally(6),Xt.att(3),Xt.shot("tip",1,"tip")],pool:{drive:1}},{name:"Club",goals:[Xt.rally(12),Xt.shot("roll",2,"roll shots"),Xt.pos("D",60,5)],pool:{drive:4,tip:1}},{name:"District",goals:[Xt.rally(15),Xt.shot("topspin",3,"topspins"),Xt.combo("Counterattack",1)],pool:{drive:4,tip:1,roll:1}},{name:"Regional",goals:[Xt.shot("cut",3,"cut shots"),Xt.combo("Change of pace",2),Xt.pts(2e4)],pool:{drive:4,tip:1,roll:1,topspin:1}},{name:"National",goals:[Xt.zone(1),Xt.combo("Full repertoire",1),Xt.rally(24)],pool:{drive:4,tip:1,roll:1,topspin:2}},{name:"Challenger",goals:[Xt.hard(5,48),Xt.combo("Perfect cycle",3),Xt.pts(6e4)],pool:{drive:4,tip:1,roll:1,topspin:2,cut:1}},{name:"Pro",goals:[Xt.zone(12),Xt.eff(60,10),Xt.rally(36)],pool:{drive:4,tip:2,roll:1,topspin:2,cut:2}},{name:"Elite",goals:[Xt.combo("Counterattack",5),Xt.rally(50),Xt.pts(15e4)],pool:{drive:4,tip:2,roll:1,topspin:3,cut:2}},{name:"World class",goals:[Xt.zone(24),Xt.hard(10,56),Xt.rally(75)],pool:{drive:4,tip:2,roll:2,topspin:3,cut:3}}],Nv=n=>n/(tn.length-1);function Bv(n,e=Math.random){let t=0;for(let r in n)t+=n[r];let i=e()*t;for(let r in n)if(i-=n[r],i<=0)return r;return"drive"}var Ba=(n,e)=>Object.values(n.tot[e]).reduce((t,i)=>t+i,0),Ov=(n,e)=>{let t=Ba(n,e);return t?Math.round(100*(n.tot[e]["#"]-n.tot[e]["="])/t):0},Uf=()=>({"#":0,"+":0,"-":0,"=":0}),zu=(n,e=0,t="palestra")=>({cat:n,mode:e,place:t,k:Yi[e].k,kills:0,balls:3,pts:0,rally:0,bestRally:0,rallies:[],hash:0,zone:0,zoneBest:0,clean:0,top:0,code:[],shots:{},last:[],combos:{},digs:[],tot:{A:Uf(),E:Uf(),D:Uf()},prev:null}),fc=n=>Math.min(5,1+Math.floor(n.rally/6))*(n.zone?2:1);function kv(n,e){let t=fc(n),i={tags:[],zoneOn:!1,zoneOff:!1};n.rally++,n.bestRally=Math.max(n.bestRally,n.rally),n.tot[e.skill][e.grade]++,n.code.push(e.skill+e.grade),e.clean&&n.clean++;let r=cM[e.grade].pts*(e.clean?1.5:1),a=(s,o)=>{n.combos[s]=(n.combos[s]||0)+1,i.tags.push(s),r+=o};if(e.skill==="A"){let s=di[e.shot],o=n.last.slice(-4),c=n.last.at(-1)===e.shot&&n.last.at(-2)===e.shot;r*=s.val+(e.shot==="drive"?1.2:.5)*(s.time?0:e.p),r*=c?.5:1+.25*(new Set([...o,e.shot]).size-1),i.same=c,n.last.push(e.shot),n.last.length>5&&n.last.shift(),n.top=Math.max(n.top,e.kmh),e.grade==="#"&&(n.shots[e.shot]=(n.shots[e.shot]||0)+1,n.prev?.skill==="D"&&n.prev.grade==="#"&&n.prev.hard&&a("Counterattack",400),s.time&&["drive","topspin"].includes(n.last.at(-2))&&n.fast&&a("Change of pace",350),n.last.length===5&&new Set(n.last).size===5&&(a("Full repertoire",1500),n.last.length=0)),n.fast=!s.time&&e.p>.7}else e.skill==="D"&&(r*=e.his==="drive"?.8+Math.max(0,e.caught-30)/40:di[e.his].val,e.hard=e.caught>=48||e.his==="topspin"||e.his==="cut",e.grade==="#"&&n.digs.push(e.caught));return e.grade==="#"?(n.hash++,n.zone?(n.zone++,n.zoneBest=Math.max(n.zoneBest,n.zone)):n.hash>=zf&&(n.zone=1,n.zoneBest=Math.max(1,n.zoneBest),i.zoneOn=!0),n.hash%3===0&&!i.zoneOn&&a("Perfect cycle",300)):(n.hash=0,n.zone&&(n.zone=0,i.zoneOff=!0)),n.prev=e,i.pts=Math.round(r*n.k/5)*5*t,i.mult=t,n.pts+=i.pts,i.next=fc(n),i}function Vv(n){n.kills++;let e=fc(n),t=Math.round(400*n.k/5)*5*e,i=n.kills%3===0&&n.balls<3;return i&&n.balls++,n.pts+=t,n.prev=null,{pts:t,back:i,left:3-n.kills%3}}function Gv(n,e){return n.tot[e]["="]++,n.code.push(e+"="),n.rallies.push(n.rally),n.rally=0,n.hash=0,n.zone=0,n.prev=null,n.fast=!1,n.last.length=0,n.balls--,n.balls}function Hv(n){let e=["A","E","D"].reduce((l,h)=>l+Ba(n,h),0),t=["A","E","D"].reduce((l,h)=>l+n.tot[h]["#"],0),i=["A","E","D"].reduce((l,h)=>l+n.tot[h]["+"],0),r=e?(t+.55*i)/e:0,a=Math.min(1,n.bestRally/45),s=Math.min(1,Object.values(n.combos).reduce((l,h)=>l+h,0)/12),o=Math.min(1,e/12),c=Math.max(3,Math.min(10,3+o*(3.4*r+1.2)+1.7*a+.7*s));return{touches:e,vote:Math.round(c*2)/2,rows:["A","E","D"].map(l=>({s:l,name:Fv[l],n:Ba(n,l),h:n.tot[l]["#"],pos:Ba(n,l)?Math.round(100*(n.tot[l]["#"]+n.tot[l]["+"])/Ba(n,l)):0,err:n.tot[l]["="],eff:Ov(n,l)}))}}var Ff=n=>n>=9.5?"Off the charts":n>=8.5?"Match winner":n>=7.5?"Among the best":n>=6.5?"Solid performance":n>=6?"Good enough":n>=5?"Room to grow":"Rough day",Uu=n=>n>=100?3:n>=30?2:n>=8?1:0,Wv=[8,30,100],qv="mia-intl-1",hM=()=>({cat:0,sel:0,goals:tn.map(()=>[0,0,0]),best:0,bestRally:0,total:0,shots:{},runs:0,vol:80,seen:0,mode:0,place:"riviera-sunset",ball:"riviera",tre:!0}),mc=!1;function jv(){let n=hM();if(mc)return n;try{let e=JSON.parse(localStorage.getItem(qv)||"null");e?n={...n,...e,goals:tn.map((t,i)=>e.goals?.[i]||[0,0,0])}:n.bestRally=0}catch{}return n}function la(n){if(!mc)try{localStorage.setItem(qv,JSON.stringify(n))}catch{}}function Xv(n,e){let t={goals:[],record:e.pts>n.best&&n.best>0,rallyRecord:e.bestRally>n.bestRally&&n.bestRally>0,promo:null,stars:[]};tn[e.cat].goals.forEach((i,r)=>{!n.goals[e.cat][r]&&i.v(e)>=i.n&&(n.goals[e.cat][r]=1,t.goals.push(r))}),n.best=Math.max(n.best,e.pts),n.bestRally=Math.max(n.bestRally,e.bestRally),n.total+=e.pts,n.runs++;for(let i in e.shots){let r=Uu(n.shots[i]||0);n.shots[i]=(n.shots[i]||0)+e.shots[i],Uu(n.shots[i])>r&&t.stars.push(i)}return e.cat===n.cat&&n.goals[e.cat].every(Boolean)&&n.cat<tn.length-1&&(n.cat++,n.sel=n.cat,t.promo=tn[n.cat].name),la(n),t}var uM="MIA!";var $v=location.host+location.pathname.replace(/\/(index\.html)?$/,""),ie=n=>document.getElementById(n),Li=n=>Math.round(n).toLocaleString("en-US"),ws=(n,e,t)=>Math.max(e,Math.min(t,n)),Ss={"#":"#3dffa0","+":"#ffffff","-":"#ffb84d","=":"#ff5470"},Yv={"#":"g","+":"p","-":"m","=":"e"},Vn=matchMedia("(pointer:coarse)").matches,Zv='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18"/><path d="M20 20C16 12 17 6 22 2M20 20c9-1 14 3 17 7M20 20c-5 7-11 10-17 8M11 5c-2 6-1 11 2 15M35 11c-6-1-11 0-15 3M25 37c2-5 1-10-2-14"/></svg>',Kv={drive:"M8 14 L112 52",topspin:"M8 20 C48 2 88 6 110 54",cut:"M8 32 C50 34 84 30 112 8",roll:"M8 32 C36 -6 84 -4 112 52",tip:"M8 22 C24 4 46 8 62 52"},dM=["palestra","riviera-day","riviera-sunset","riviera-night"],Jv=dM,Oa=[{id:"riviera-sunset",name:"Golden Hour",sub:"Riviera Beach",img:"menu/sunset.webp",on:1},{id:"riviera-day",name:"High Noon",sub:"Riviera Beach",img:"menu/day.webp",on:1},{id:"riviera-night",name:"Night Lights",sub:"Riviera Beach",img:"menu/night.webp",on:1},{id:"palestra",name:"Training Hall",sub:"Indoors, on hardwood",img:"menu/hall.webp",on:1}],Nf=[{id:"riviera",name:"Riviera",sub:"Ten panels"},{id:"adria",name:"Adria",sub:"Pinwheel"},{id:"tramonto",name:"Tramonto",sub:"Eighteen panels"}].map(n=>({...n,img:n.id+".webp",on:1})),pM=n=>`<svg class="ct${n?" be":""}" viewBox="0 0 200 110" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path class="fl" d="M52 40H148L196 108H4Z"/><path d="M52 40H148L196 108H4ZM40 57H160M30 71H170M18 88H182"/><path class="nt" d="M26 30H174V50H26ZM26 30V71M174 30V71M50 30V50M75 30V50M100 30V50M125 30V50M150 30V50M26 40H174"/></svg>`;function Qv({save:n,go:e,resume:t,pause:i,audio:r,toggles:a,onCat:s,onPick:o,onVisit:c,duel:l}){let h=ie("aim"),u=h.getContext("2d"),d=Math.min(2,devicePixelRatio||1),p=null,m=0,v=0,f=0,g=null,y=0,x="",b=()=>{f=Math.min(innerWidth,innerHeight)*(innerWidth<innerHeight?.31:.22),h.width=h.height=f*4*d,h.style.width=h.style.height=f*4+"px"};b(),addEventListener("resize",b);function I(M,N,B,j,ce=0){u.strokeStyle=B;for(let[ve,ye]of ce?[[5.2,.1],[3,.18],[1.8,.3],[1,1]]:[[1,1]])u.globalAlpha=j*(ve===1?1:ye*ce),u.lineWidth=N*ve,u.beginPath(),u.arc(0,0,M,0,6.2832),u.stroke();u.globalAlpha=1}let E=0;function V(M,N){u.setTransform(d,0,0,d,0,0),u.clearRect(0,0,f*4,f*4);let B=!1,j=f*.5;if(M){B=!0,h.style.transform=`translate(${M.x-f*2}px,${M.y-f*2}px)`,u.translate(f*2,f*2);let ce=M.left,ve=Math.abs(ce)<=M.win,ye=ve?1:ce>0?ws(1-(ce-M.win)/.34,0,1)**1.6*.75:0,Ce=!ve&&ce<0,Fe=(st,Ye,pt)=>Math.round(st+(Ye-st)*pt),Pe=Ce?Ss["-"]:`rgb(${Fe(255,61,ye)},255,${Fe(255,160,ye)})`,Ve=1+Math.max(0,ce)*2.2-(ce<0?Math.min(.12,-ce):0);if(ve){let st=1-Math.abs(ce)/M.win*.45,Ye=u.createRadialGradient(0,0,0,0,0,j*1.7);Ye.addColorStop(0,"rgba(61,255,160,0)"),Ye.addColorStop(.4,`rgba(61,255,160,${.05*st})`),Ye.addColorStop(.6,`rgba(61,255,160,${.38*st})`),Ye.addColorStop(1,"rgba(61,255,160,0)"),u.fillStyle=Ye,u.beginPath(),u.arc(0,0,j*1.7,0,6.2832),u.fill()}I(j,ve?5:2,ve?Ss["#"]:"#fff",ve?1:.62,ve?1:.35),u.strokeStyle=ve?Ss["#"]:"#fff",u.lineWidth=ve?6:3,u.lineCap="round";let Oe=ve?j*1.17:j*1.3-j*.1*ye;u.globalAlpha=ve?1:.35+.5*ye;for(let st=0;st<4;st++){let Ye=st*1.5708+.7854;u.beginPath(),u.arc(0,0,Oe,Ye-.2,Ye+.2),u.stroke()}u.globalAlpha=1,(Ve>1.01||Ce)&&I(j*Ve,2.5+4*ye,Pe,ws((.8-ce)*5,0,1),.5+.5*ye),ve&&(B="go")}if(g){g.t+=N;let ce=g.t/.42;ce>=1?g=null:M||(h.style.transform=`translate(${g.x-f*2}px,${g.y-f*2}px)`,u.translate(f*2,f*2),B=!0,I(j*(1+.75*(1-(1-ce)**3)),7*(1-ce)+1,g.c,(1-ce)**1.5,g.g))}h.style.opacity=B?1:0,E+=((B==="go"?1:0)-E)*(1-Math.exp(-N*(B==="go"?40:7))),ie("edge").style.opacity=E*.85,document.body.classList.toggle("now",B==="go"),m!==v&&(m+=(v-m)*(1-Math.exp(-N*11)),Math.abs(v-m)<3&&(m=v),ie("pts").textContent=Li(m)),y>0&&!ue&&(y-=N)<=0&&ie("judge").classList.remove("on")}let _=(M,N)=>{M.classList.remove(N),M.offsetWidth,M.classList.add(N)};function D(){let M=fc(p);ie("mult").textContent="\xD7"+M,ie("mult").className=M>1?"up":"",ie("rally").textContent=p.rally,ie("left").innerHTML=[0,1,2].map(ce=>`<i class="${ce<p.balls?"":"off"}">${Zv}</i>`).join(""),ie("left").setAttribute("aria-label",`Balls left: ${p.balls}`),ie("flow").style.setProperty("--k",p.zone?1:Math.min(1,p.hash/zf));let N=tn[p.cat].goals,B=N.findIndex((ce,ve)=>!n.goals[p.cat][ve]&&ce.v(p)<ce.n),j=N[B];ie("goal").hidden=!j,j&&(ie("gname").textContent=j.t,ie("gbar").style.transform=`scaleX(${ws(j.v(p)/j.n,0,1)})`)}function k(M){let N=ie("strip"),B=document.createElement("b");for(B.className=Yv[M[1]]+" in",B.textContent=M,N.append(B);N.children.length>(innerWidth<1e3?8:14);)N.firstChild.remove()}let R=document.title,H=M=>M==="Opponent"?"Your opponent":M,X=0;function Y(M,N){let B=ie("dpres");B.hidden=!1,[M.seat,1-M.seat].forEach((j,ce)=>{let ve=B.children[ce],ye=M.on[j],Ce=ye&&M.ready[j];ve.className=Ce?"ok":ye?"on":"",ve.children[1].textContent=N[ce],ve.children[2].textContent=Ce?j?"Accepted":"Ready":ye?ce?j?"About to accept":"Away from the page":j?"Your move":"Getting your court ready":j?"Not here yet":"Away from the page"})}let J=[],te=["You","Opponent"],ue="",re=null,de=M=>[Oa.find(N=>N.id===M.place)?.name,Yi[M.mode].name.toLowerCase(),M.tre?"three touches":"one touch each"].join(", ");function ae(){let{mine:M,his:N,names:B}=re,j=(ye,Ce)=>{let Fe=ye?+Ce(ye):NaN;return Number.isFinite(Fe)?Li(Math.max(0,Math.min(999,Fe))):"\u2013"},ce=[["Perfect attacks",ye=>ye.tot?.A?.["#"]],["Perfect sets",ye=>ye.tot?.E?.["#"]],["Perfect digs",ye=>ye.tot?.D?.["#"]],["Errors",ye=>(ye.tot?.A?.["="]||0)+(ye.tot?.E?.["="]||0)+(ye.tot?.D?.["="]||0)],["Hardest hit, km/h",ye=>ye.top]];ie("erows").innerHTML="<tr><th></th><th></th><th></th></tr>"+ce.map(([ye,Ce])=>`<tr><th>${ye}</th><td>${j(M,Ce)}</td><td>${j(N,Ce)}</td></tr>`).join("");let ve=ie("erows").querySelectorAll("tr:first-child th");ve[1].textContent=B[0],ve[2].textContent=B[1]}function $(){ie("dmodi").innerHTML=Yi.map((N,B)=>`<button data-v="${B}" aria-pressed="${n.mode===B}">${N.name}</button>`).join(""),ie("dtocchi").innerHTML=[["1","Three a side","Dig, set and spike are all yours"],["0","One each","One touch for you, one for them"]].map(([N,B,j])=>`<button data-v="${N}" aria-pressed="${String(+!!n.tre)===N}"><b>${B}</b><small>${j}</small></button>`).join(""),ie("dv").textContent=`Court: ${Oa.find(N=>N.id===n.place)?.name}. Ball: ${Nf.find(N=>N.id===n.ball)?.name}`;let M=(N,B)=>N.parentNode.querySelectorAll("button").forEach(j=>j.setAttribute("aria-pressed",j===N));ie("dmodi").querySelectorAll("button").forEach(N=>N.onclick=async()=>{M(N),await o("mode",+N.dataset.v),ie("modes").querySelectorAll("button").forEach(B=>B.setAttribute("aria-pressed",+B.dataset.id===n.mode)),l.change()}),ie("dtocchi").querySelectorAll("button").forEach(N=>N.onclick=()=>{M(N),n.tre=N.dataset.v==="1",l.change()})}let ee="";async function pe(){if(Vn&&navigator.share)try{await navigator.share({title:"MIA!",text:`${n.nome||"A friend"} challenges you to MIA! Answer this ball:`,url:ee});return}catch(M){if(M.name==="AbortError")return}try{await navigator.clipboard.writeText(ee),ie("dok").textContent="Link copied"}catch{ie("dlink").select()}}ie("davv").onclick=async()=>{let M="";try{M=await Notification.requestPermission()}catch{}ie("davv").hidden=!0,M==="granted"&&(ie("dn").textContent="Done. Feel free to switch tabs, you will be notified when they accept.")},ie("duel").onclick=()=>ne.duel({}),ie("dx").onclick=()=>l.leave(),ie("dnome").oninput=M=>{n.nome=M.target.value.replace(/[^\p{L}\p{N} .'_-]/gu,"").slice(0,14),s()},ie("dok").onclick=()=>{let M=ie("sfida"),N=M.dataset.st;if(N==="arriva")M.dataset.st="pronto",ie("dok").disabled=!0,ie("dok").textContent="Setting up the court\u2026",l.accept();else if(N==="scegli"){if(!l.can){ie("dn").textContent="Live challenges are switched off in this private preview. Training works in full.";return}M.dataset.st="attesa",ee=l.open({}),ie("dlink").value=ee,ie("dt").textContent="Invite ready",ie("dok").textContent=Vn&&navigator.share?"Send the invite":"Copy the link",ie("dn").textContent="Opening the room\u2026",ie("davv").hidden=Vn||window.Notification?.permission!=="default"}else N==="attesa"&&pe()};let ne={play(M){Yn(),document.body.classList.remove("vs"),p=M,m=v=0,ie("pts").textContent="0",ie("strip").innerHTML="",ie("rcat").textContent=tn[M.cat].name,J=tn[M.cat].goals.map((N,B)=>!!n.goals[M.cat][B]),document.body.className="play"+(M.vs?" vs":"")+(Vn&&n.runs<3?" guide":""),ne.clear(),D()},cue(M,N=""){x!==M+N&&(x=M+N,ie("act").innerHTML=M?`${M}${N?` <span>${N}</span>`:""}`:"")},clear(){ie("judge").classList.remove("on"),y=0},say(M,N,B,j=1.15){let ce=ie("judge");ce.style.setProperty("--c",Ss[M]||"#fff"),ce.innerHTML=`<strong>${N}</strong><small>${B}</small>`,_(ce,"on"),y=j},touch(M,N,B){B.skill==="A"&&document.body.classList.remove("guide"),D(),k(B.skill+B.grade),v=M.pts,_(ie("pts"),"hit");let j=B.skill==="A"?di[B.shot].name:{E:"Set",D:"Dig"}[B.skill],ce=B.clean?"clean":B.grade==="#"?"perfect":B.grade==="+"?B.early?"slightly early":"slightly late":B.early?"too early":"too late",ve=N.zoneOn?"In the zone":N.tags.at(-1);ne.say(B.grade,ve&&!N.zoneOn?ve:`${j} ${B.grade}`,`+${Li(N.pts)}${B.kmh?` \xB7 ${B.kmh} km/h`:""}${N.same&&!ve?" \xB7 shot already read":B.grade==="#"?B.clean?" \xB7 clean contact":"":` \xB7 ${ce}`}`,ve?1.6:1.1),g={t:0,x:parseFloat(ne.x||innerWidth/2),y:parseFloat(ne.y||innerHeight/2),c:Ss[B.grade],g:B.grade==="#"?1:.4},N.zoneOn&&(ie("zt").textContent="In the zone",_(ie("zt"),"on")),document.body.classList.toggle("zone",!!M.zone),tn[M.cat].goals.forEach((ye,Ce)=>{!J[Ce]&&ye.v(M)>=ye.n&&!ye.t.includes("%")&&(J[Ce]=!0,ie("toast").innerHTML=`<b>Goal reached</b> ${ye.t}`,_(ie("toast"),"on"))})},point(M,N){D(),v=M.pts,_(ie("pts"),"hit"),ne.say("#","Point!",N.back?`+${Li(N.pts)} \xB7 ball won back`:M.balls<3?`+${Li(N.pts)} \xB7 ${N.left===1?"one more":N.left+" more"} to win back a ball`:`+${Li(N.pts)}`,1.9)},tape(){ne.say("-","Net cord!","the ball slows down",.9)},miss(M){ne.say("=",M,"")},ground(M){D(),document.body.classList.remove("zone");let N=M.code.at(-1);k(N),ne.say("=",ie("judge").querySelector("strong")?.textContent||"Ball down",M.balls?`Ball down \xB7 ${M.balls===1?"last ball":"two balls left"}`:"Ball down",2.2)},visit(M,N,B){document.body.className="visit"+(Vn?" tch":""),ie("spots").innerHTML=M.map((j,ce)=>`<button data-i="${ce}">${j}</button>`).join("")+(Vn?'<button id="vjump">Jump</button>':"")+'<button id="vout">Leave</button>',Vn&&(ie("vjump").onclick=j=>{B(),j.currentTarget.blur()}),ie("vout").onclick=i,ie("spots").querySelectorAll("[data-i]").forEach(j=>j.onclick=()=>{N(+j.dataset.i),j.blur()}),ie("vhelp").textContent=Vn?"Left thumb to walk, right thumb to look around, Jump to climb over":"WASD to walk, drag to look around, Shift to run, Space to jump, Esc to leave",ie("vname").textContent=Oa.find(j=>j.id===n.place)?.name||""},at(M,N){ne.x=M,ne.y=N},marker:V,stick(M,N){let B=ie("stick");if(B.style.opacity=M?1:0,!M)return;B.style.transform=`translate(${M[0]}px,${M[1]}px)`;let j=N[0]-M[0],ce=N[1]-M[1],ve=Math.max(1,Math.hypot(j,ce)/44);B.firstElementChild.style.transform=`translate(${j/ve}px,${ce/ve}px)`},end(M,N){P(M,N)},panel:()=>!ie("sfida").hidden,titolo(M){document.title=M?`(1) ${M} \xB7 MIA!`:R},notifica(M,N){try{if(window.Notification?.permission==="granted"){let B=new Notification(M,{body:N,icon:"favicon-64.png",tag:"mia-sfida"});B.onclick=()=>{window.focus(),B.close()}}}catch{}},contro(M,N,B){clearInterval(X);let j=ie("contro");if(!M){j.hidden=!0;return}ie("c1").textContent=M[0],ie("c2").textContent=M[1],ie("c3").textContent=de(N),j.hidden=!1;let ce=3,ve=()=>{ce>0?(ie("c4").textContent=ce,_(ie("c4"),"on"),B(ce),ce--):(clearInterval(X),j.hidden=!0,B(0))};ve(),X=setInterval(ve,1e3)},hold(M){ue=M,ie("attesa").textContent=M,ie("attesa").hidden=!M},note(M){ie("toast").textContent=M,_(ie("toast"),"on")},score(M){let N=M.seat,B=1-N;[[N,"sa"],[B,"sb"]].forEach(([j,ce])=>{let ve=ie(ce),ye=ve.children[1];ve.classList.toggle("bt",M.serve===j),ye.textContent!==String(M.score[j])&&(ye.textContent=M.score[j],_(ye,"hit"))}),ie("sn").textContent=te[0],ie("so").textContent=te[1],ie("vsb").setAttribute("aria-label",`${te[0]} ${M.score[N]}, ${te[1]} ${M.score[B]}`)},tap(M,N){document.body.classList.remove("guide"),ie("rally").textContent=M.rally;let B=N.skill==="A"?di[N.shot].name:{E:"Set",D:"Dig"}[N.skill],j=N.grade==="#"?N.clean?"clean":"perfect":N.grade==="+"?N.early?"slightly early":"slightly late":N.early?"too early":"too late";ne.say(N.grade,`${B} ${N.grade}`,(N.kmh?`${N.kmh} km/h \xB7 `:"")+j,1),g={t:0,x:parseFloat(ne.x||innerWidth/2),y:parseFloat(ne.y||innerHeight/2),c:Ss[N.grade],g:N.grade==="#"?1:.4}},duel(M){let N=ie("sfida");if(!M){N.hidden=!0;return}N.hidden=!1,N.dataset.st=M.dead?"no":M.guest?"arriva":"scegli",ie("dt").textContent=M.dead?"No challenge":M.guest?"You have been challenged":"Challenge a friend",ie("dn").textContent=M.dead||(M.guest?"Looking for the challenge\u2026":""),ie("dnome").value=n.nome||"",ie("dpres").hidden=!0,ie("davv").hidden=!0,ie("dok").disabled=!1,ie("dok").textContent=M.guest?"Accept the challenge":"Create the invite",M.guest&&!M.dead&&(ie("dok").disabled=!0,l.open(M)),$()},duelNote(M){ie("dn").textContent=M},duelRoom(M,N,B){te=N;let j=ie("sfida");if(j.hidden)return;Y(M,N);let ce=M.on[1-M.seat],ve=j.dataset.st,ye=M.cfg;B?(ce?ie("dn").textContent=ve==="pronto"?M.ready[1-M.seat]?"Starting now":`Accepted. ${N[1]} is away from the page: the match starts as soon as they are back`:`${N[1]} is waiting on court: ${de(ye)}`:ie("dn").textContent=ve==="pronto"?`Accepted. ${N[1]} is away from the page: the match starts as soon as they are back`:`${N[1]} challenged you: ${de(ye)}`,ve==="arriva"?ie("dok").disabled=!1:ve==="pronto"&&M.ready[M.seat]&&(ie("dok").textContent="Accepted"),ie("dv").textContent=""):ve==="attesa"&&(ie("dn").textContent=ce?M.ready[1-M.seat]?`${H(N[1])} accepted, starting now`:`${H(N[1])} opened the invite and is about to accept`:"Send the link, then come back here: you will hear a sound when they accept and the match starts by itself.")},endVs(M){document.body.className="end vsend",re=M;let N=M.score[M.seat]>M.score[1-M.seat];te=M.names,ie("ehead").textContent=M.resa?`${M.names[1]} left the court`:N?"You win":`${M.names[1]} wins`,ie("ehead").className=N?"promo":"",ie("evote").textContent=`${M.score[M.seat]}-${M.score[1-M.seat]}`,ie("ecat").textContent=de(M.cfg),ie("epts").innerHTML=`Longest rally <b>${M.best}</b>`,ie("erally").textContent=ie("etop").textContent="";for(let B of["ecode","egoals"])ie(B).innerHTML="";ie("ecard").hidden=ie("share").hidden=!0,ie("again").textContent="Rematch",ie("again").disabled=!1,ie("tomenu").textContent="Leave",ie("enext").textContent="",ae();{let B=M.fluido,j=M.solo;ie("eflu").hidden=!B,B&&(ie("eflu").textContent=`Smoothness: ${B.fps} frames per second, ${B.salti} dropped per minute${j?`. Solo: ${j.fps} and ${j.salti}`:""}`)}},hisStats(M){re&&(re.his=M,ae())},rematch(M,N){let B=!M||!M.on[1-M.seat];ie("enext").textContent=B?`${N[1]} left`:M.ready[1-M.seat]?`${N[1]} wants a rematch`:M.ready[M.seat]?`Waiting for ${N[1]}\u2026`:"",B?ie("again").disabled=!0:M.ready[M.seat]||(ie("again").disabled=!1,ie("again").textContent="Rematch")},ready(){ie("go").disabled=!1,ie("go").textContent="Play now",ne.intro()},fail(M){Yn(),ie("go").textContent=M},menu(M){document.body.className="menu",ie("resume").hidden=!M,ie("go").classList.toggle("ghost",M),ie("go").textContent=M?"Start over":"Play now",G(),M||Kt()}},me=null;ie("elogo").innerHTML=`<svg viewBox="${jt.box.join(" ")}" aria-hidden="true"><path fill="#fff" fill-rule="evenodd" d="${jt.word}"/><path fill="#3dffa0" d="${jt.mark+jt.ball}"/></svg>`;function P(M,N){let B=Hv(M);me={r:M,R:B},re=null,ie("eflu").hidden=!0,ie("share").hidden=!1,ie("again").disabled=!1,ie("again").textContent="Play again",ie("tomenu").textContent="Menu",document.body.className="end";let j=n.bestRally-M.bestRally,ce=tn[M.cat].goals.map((ye,Ce)=>({g:ye,i:Ce,ok:n.goals[M.cat][Ce],v:ye.v(M)})),ve=ce.filter(ye=>!ye.ok).sort((ye,Ce)=>Ce.v/Ce.g.n-ye.v/ye.g.n)[0];ie("ehead").innerHTML=N.promo?`Promoted to ${N.promo}`:Ff(B.vote),ie("ehead").className=N.promo?"promo":"",ie("evote").textContent=String(B.vote),ie("ecat").textContent=[tn[M.cat].name,A(M)].filter(Boolean).join(" \xB7 "),ie("epts").innerHTML=`<b>${Li(M.pts)}</b> points${N.record?" <em>record</em>":""}`,ie("erally").innerHTML=`<b>${M.bestRally}</b> best rally${N.rallyRecord?" <em>record</em>":""}`,ie("etop").innerHTML=`<b>${M.top}</b> km/h`,ie("erows").innerHTML="<tr><th></th><th>Tot</th><th>#</th><th>Err</th><th>Pos%</th><th>Eff%</th></tr>"+B.rows.map(ye=>`<tr><th>${ye.name}</th><td>${ye.n}</td><td class="g">${ye.h}</td><td>${ye.err}</td><td>${ye.pos}</td><td>${ye.eff}</td></tr>`).join(""),ie("ecode").innerHTML=M.code.slice(-36).map(ye=>`<b class="${Yv[ye[1]]}">${ye}</b>`).join(""),ie("egoals").innerHTML=ce.map(ye=>`<li class="${ye.ok?"ok":""}"><span>${ye.g.t}</span><i>${ye.ok?"done":`${Li(Math.min(ye.v,ye.g.n))} of ${Li(ye.g.n)}`}</i></li>`).join(""),ie("enext").textContent=N.promo?"Your partner now hits harder and reads your shots better.":N.stars.length?`${di[N.stars[0]].name}: one more star in your repertoire.`:j>0&&j<=6?`Your longest rally is ${j===1?"one touch":j+" touches"} away.`:ve?`To move up you still need: ${ve.g.t}.`:"",ie("ecard").hidden=!0,ie("share").textContent="Share the scorecard"}let A=M=>[M.mode?Yi[M.mode].name:"",M.place!=="palestra"?Oa.find(N=>N.id===M.place)?.name:""].filter(Boolean).join(" \xB7 "),F=()=>{let{r:M,R:N}=me;return`${uM} ${tn[M.cat].name}${A(M)?", "+A(M):""}, rating ${String(N.vote)}
${Li(M.pts)} points, ${M.bestRally}-touch rally
${M.code.slice(-12).join(" ")}
The next ball is yours.
https://${$v}/`};function W(){let{r:M,R:N}=me,B=document.createElement("canvas");B.width=1080,B.height=1350;let j=B.getContext("2d"),ce="italic 900 ",ve='"Sofia Extra",sans-serif',ye='"Sofia Text",sans-serif',Ce=j.createLinearGradient(0,0,500,1350);Ce.addColorStop(0,"#23184f"),Ce.addColorStop(.45,"#0d0c18"),Ce.addColorStop(1,"#07080c"),j.fillStyle=Ce,j.fillRect(0,0,1080,1350);let Fe=j.createRadialGradient(860,240,0,860,240,560);Fe.addColorStop(0,"#6d4cff88"),Fe.addColorStop(1,"#6d4cff00"),j.fillStyle=Fe,j.fillRect(0,0,1080,900);let Pe=(Oe,st,Ye,pt,_t="#fff",Zt="left")=>{j.font=pt,j.fillStyle=_t,j.textAlign=Zt,j.fillText(Oe,st,Ye)};j.save(),j.translate(66,62),j.scale(.352,.352),j.translate(-jt.box[0],-jt.box[1]),j.fillStyle="#fff",j.fill(new Path2D(jt.word),"evenodd"),j.fillStyle="#3dffa0",j.fill(new Path2D(jt.mark+jt.ball)),j.restore(),Pe(tn[M.cat].name,1008,398,"700 42px "+ye,"#b9a8ff","right"),Pe(String(N.vote),1008,250,ce+"270px "+ve,"#3dffa0","right"),Pe(Ff(N.vote),1008,340,"700 42px "+ye,"#fff","right"),Pe(Li(M.pts),72,520,ce+"190px "+ve),Pe(`points \xB7 ${M.bestRally}-touch rally \xB7 ${M.top} km/h`,76,578,"700 42px "+ye,"#d9d6ea"),A(M)&&Pe(A(M),76,630,"700 36px "+ye,"#b9a8ff");let Ve=690;["Tot","#","Err","Pos%","Eff%"].forEach((Oe,st)=>Pe(Oe,482+st*127,Ve,"700 36px "+ye,"#a9a4c4","right"));for(let Oe of N.rows)Ve+=86,j.fillStyle="#ffffff14",j.fillRect(72,Ve-62,936,74),Pe(Oe.name,92,Ve-10,"700 46px "+ye),[Oe.n,Oe.h,Oe.err,Oe.pos,Oe.eff].forEach((st,Ye)=>Pe(String(st),482+Ye*127,Ve-8,ce+"60px "+ve,Ye===1?"#3dffa0":"#fff","right"));return Ve=1040,M.code.slice(-24).forEach((Oe,st)=>Pe(Oe,72+st%12*79,Ve+Math.floor(st/12)*78,ce+"58px "+ve,Ss[Oe[1]])),Pe("The next ball is yours.",72,1242,ce+"84px "+ve),Pe($v,76,1300,"700 38px "+ye,"#b9a8ff"),B}ie("share").onclick=async()=>{let M=W(),N=await new Promise(ce=>M.toBlob(ce,"image/png")),B=new File([N],"mia-scorecard.png",{type:"image/png"});if(Vn&&navigator.canShare?.({files:[B]}))try{await navigator.share({files:[B],text:F()});return}catch(ce){if(ce.name==="AbortError")return}let j=!1;try{await navigator.clipboard.writeText(F()),j=!0}catch{}ie("ecard").src=M.toDataURL("image/png"),ie("ecard").hidden=!1,ie("share").textContent=j?"Text copied, image below":"Image below, ready to save",ie("ecard").scrollIntoView({block:"center",behavior:"smooth"})},ie("again").onclick=()=>{if(!re){e();return}ie("again").disabled=!0,ie("again").textContent="Waiting\u2026",l.again()},ie("tomenu").onclick=()=>{re?(re=null,l.leave()):ne.menu(!1)};let U=n.sel,C=!1,w=null;function T(){let M=tn[U],N=U<=n.cat;ie("cgoals").innerHTML=M.goals.map((B,j)=>`<li class="${n.goals[U][j]?"ok":""}">${B.t}</li>`).join(""),ie("cnote").textContent=N?U===n.cat?U<tn.length-1?`Reach all three goals, even across different runs, and move up to ${tn[U+1].name}.`:"The highest level. From here you play for the record.":"Level cleared, replay it whenever you like.":`Unlocks when you are promoted from ${tn[U-1].name}.`}let G=function(){U=n.sel,ie("cats").innerHTML=tn.map((j,ce)=>`<button data-c="${ce}" aria-pressed="${ce===U}" class="${ce>n.cat?"lk":ce<n.cat?"dn":""}">${j.name}</button>`).join(""),T(),ie("cats").querySelectorAll("button").forEach(j=>j.onclick=()=>{U=+j.dataset.c,U<=n.cat&&(n.sel=U,s()),ie("cats").querySelectorAll("button").forEach(ce=>ce.setAttribute("aria-pressed",ce===j)),T()});let M=ie("cats").querySelector("[aria-pressed=true]");M&&(ie("cats").scrollLeft=M.offsetLeft-ie("cats").clientWidth/2+M.offsetWidth/2),ie("tour").hidden=!Jv.includes(n.place);let N={sc:n.place,bl:n.ball},B=(j,ce)=>`<button class="card ${ce}${N[ce]===j.id&&j.on?" on":""}" ${j.on?`data-id="${j.id}" aria-pressed="${N[ce]===j.id}"`:"disabled"}>${j.img?`<img src="${j.img}" alt="" decoding="sync">`:ce==="sc"?pM(j.beach):`<span class="ph">${Zv}</span>`}<div><b>${j.name}</b><small>${j.sub}${j.tag?`<br>${j.tag}`:""}</small></div>${j.on?"":"<em>Coming soon</em>"}</button>`;ie("scenes").innerHTML=Oa.map(j=>B(j,"sc")).join(""),ie("balls").innerHTML=Nf.map(j=>B(j,"bl")).join(""),ie("modes").innerHTML=Yi.map((j,ce)=>`<button data-id="${ce}" aria-pressed="${n.mode===ce}"><b>${j.name}${j.k>1?` <i>points \xD7${j.k}</i>`:""}</b><small>${j.sub}</small></button>`).join("");for(let[j,ce]of[["scenes","place"],["balls","ball"],["modes","mode"]]){let ve=[...ie(j).querySelectorAll("[data-id]")],ye=Ce=>ve.forEach(Fe=>{Fe.setAttribute("aria-pressed",Fe===Ce),ce!=="mode"&&Fe.classList.toggle("on",Fe===Ce)});ve.forEach(Ce=>Ce.onclick=async()=>{if(C){w=Ce;return}if(Ce.getAttribute("aria-pressed")==="true")return;C=!0;let Fe=ve.find(pt=>pt.getAttribute("aria-pressed")==="true"),Pe=ie("go"),Ve=ie("veil");ye(Ce),ie("resume").hidden||(ie("resume").hidden=!0,Pe.classList.remove("ghost"),Pe.textContent="Play now");let Oe=Pe.textContent,st=setTimeout(()=>{Pe.disabled=!0,Pe.textContent=ce==="ball"?"Pumping up the ball\u2026":"Setting up the court\u2026",Ce.classList.add("ld")},350);ce==="place"?(Ve.classList.add("on"),await new Promise(pt=>setTimeout(pt,170))):await new Promise(pt=>setTimeout(pt,0));let Ye=!0;try{await o(ce,ce==="mode"?+Ce.dataset.id:Ce.dataset.id)}catch{Ye=!1}if(clearTimeout(st),Ce.classList.remove("ld"),Pe.disabled=!1,Pe.textContent=Ye?Oe:"Could not load, try again",Ye||ye(Fe),ie("tour").hidden=!Jv.includes(n.place),requestAnimationFrame(()=>Ve.classList.remove("on")),C=!1,w){let pt=w;w=null,pt.click()}})}ie("shots").innerHTML=Object.entries(di).map(([j,ce])=>{let ve=n.shots[j]||0,ye=Uu(ve),Ce=Wv[Math.min(2,ye)],Fe=ye>=3?1:ve/Ce;return`<div class="card sh"><svg viewBox="0 0 120 58" aria-hidden="true"><path class="gd" d="M4 55H116"/><path d="${Kv[j]}"/></svg><div><b>${ce.name}</b><small>${Vn?ce.how:ce.key}</small><span class="st" style="--p:${Fe}">${ye>=3?`${ve} perfect, fully mastered`:`${ve} of ${Ce} perfect`}<i>${"\u2605".repeat(ye)}${"\u2606".repeat(3-ye)}</i></span></div></div>`}).join(""),ie("tot").innerHTML=n.runs?`Best <b>${Li(n.best)}</b> \xB7 longest rally <b>${n.bestRally}</b> \xB7 career points <b>${Li(n.total)}</b>`:""};ie("tour").onclick=async()=>{if(C)return;C=!0;let M=ie("tour"),N=M.textContent;M.disabled=!0,M.textContent="Opening the court\u2026",await new Promise(B=>setTimeout(B,30));try{Yn(),await c()}catch(B){console.error(B),M.textContent="Could not load, try again",M.disabled=!1,C=!1;return}M.textContent=N,M.disabled=!1,C=!1};let se=ie("tut"),q=Vn?"Tap":"Click or Space",S={drive:"",topspin:"\u2193",cut:"\u2190 \u2192",roll:"\u2191",tip:"\u2022"},L={drive:"Hold and release, no flick",topspin:Vn?"Flick down as you release":"Flick down or hold \u2193",cut:Vn?"Flick sideways as you release":"Flick sideways or hold \u2190 \u2192",roll:Vn?"Flick up as you release":"Flick up or hold \u2191",tip:Vn?"Quick tap, no charge":"Quick click, no charge"},Z=[["Mix your shots: the third identical one in a row gets read and is worth half.","Six <b>#</b> ratings in a row put you in the zone: double points until your timing slips."],["You attack in the air. Hard and late ends up in the net: topspin is more forgiving.","A fully charged power spike, a cut shot, or a soft touch after two hard hits wins the point if the contact is clean. Every three points you win back a ball."],["A curtain covers the net: you cannot see your partner.","Listen for the hit and look for the ball as it comes over the top. You get a little more margin on digs."]],oe=M=>`<svg class="rg${M?" hd":""}" viewBox="0 0 80 80" aria-hidden="true"><circle class="t" cx="40" cy="40" r="17"/>${M?'<circle class="ch" cx="40" cy="40" r="9"/>':""}<circle class="a" cx="40" cy="40" r="17"/><circle class="d" cx="40" cy="40" r="4"/></svg>`;function Q(){let M=Yi[n.mode]||Yi[0],N=[["Spike",n.mode?"jump attack":"attack","<b>Hold</b> to charge, <b>release</b> on green",1],["Set","overhead pass",`<b>${q}</b> on green: you set your partner`,0],["Dig","defence",`<b>${q}</b> on green when your partner attacks`,0]];se.innerHTML=`<div class="pan"><p class="tk">How to play</p><h2 id="th">${M.name}</h2><p class="ts">Your partner sets the ball and you start. Act when the ring closes and turns <em>green</em>.</p>
   <ol class="tst">${N.map(([B,j,ce,ve],ye)=>`<li>${oe(ve)}<div><b>${B}</b><i>${j}</i><p>${ce}</p></div></li>`).join("")}</ol>
   <h3>More shots <small>on the spike, as you release</small></h3>
   <ul class="tsh">${Object.entries(di).map(([B,j])=>`<li><svg viewBox="0 0 120 58" aria-hidden="true"><path class="gd" d="M4 55H116"/><path d="${Kv[B]}"/></svg><b>${j.name}${S[B]?`<kbd>${S[B]}</kbd>`:""}</b><small>${L[B]}</small></li>`).join("")}</ul>
   <ul class="tip"><li>${Vn?"<b>Move</b> with your left thumb, <b>hit</b> with your right, even together.":"<b>Move</b> with WASD or by dragging, <b>Esc</b> to pause."}</li>${Z[n.mode].map(B=>`<li>${B}</li>`).join("")}<li>You have <b>three balls</b>. Ratings: <b class="g">#</b> perfect, <b>+</b> positive, <b>-</b> poor, <b class="r">=</b> error.</li></ul>
   <div class="act"><button id="tgo" class="main">Play</button><button id="tback">Menu</button></div></div>`,se.hidden=!1,se.scrollTop=0,ie("tgo").onclick=()=>{le(),e()},ie("tback").onclick=le,Vn||ie("tgo").focus({preventScroll:!0})}let le=()=>{se.hidden=!0,se.innerHTML=""},ge=()=>{se.hidden&&e()};ie("howto").onclick=()=>{se.hidden&&Q()},addEventListener("keydown",M=>{se.hidden||!["Space","Enter","Escape"].includes(M.code)||(M.stopImmediatePropagation(),M.preventDefault(),!M.repeat&&(M.code==="Escape"||document.activeElement?.id==="tback"&&M.code==="Enter"?le():(le(),e())))},!0),ie("go").onclick=ge,ie("resume").onclick=t,ie("esc").onclick=i,ie("vol").value=n.vol,ie("vol").oninput=M=>r(+M.target.value);for(let[M,N]of Object.entries(a))ie(M).onclick=B=>{B.currentTarget.textContent=N()};let[xe,be]=jt.c;ie("logo").innerHTML=`<svg viewBox="${jt.box.join(" ")}" aria-hidden="true"><defs><clipPath id="lc"><rect y="0" width="1600" height="1000"/></clipPath></defs><g class="w"><path fill-rule="evenodd" d="${jt.word}"/><g clip-path="url(#lc)"><path d="${jt.cut}"/></g><path d="${jt.leg}"/></g><path class="x" d="${jt.mark}"/><circle r="194" fill="#0a0818"/><path class="b" d="${jt.ball}"/></svg>`;let he=ie("logo"),Te=he.querySelector(".w"),Re=he.querySelector("rect"),_e=Te.children[1],Me=Te.children[2],Ae=he.querySelector(".x"),Le=he.querySelector("circle"),qe=he.querySelector(".b"),nt=[[150,712],[300,592],[520,468],[760,421],[960,446],[1100,560],[xe,be]],He=.72,it=M=>{let N=ws(M,0,.99999)*(nt.length-1),B=Math.floor(N),j=N-B,ce=ve=>nt[ws(ve,0,nt.length-1)];return[0,1].map(ve=>{let ye=ce(B-1)[ve],Ce=ce(B)[ve],Fe=ce(B+1)[ve],Pe=ce(B+2)[ve];return .5*(2*Ce+(Fe-ye)*j+(2*ye-5*Ce+4*Fe-Pe)*j*j+(3*Ce-ye-3*Fe+Pe)*j*j*j)})};function lt(M){let N=M<He,B=ws(M/He,0,1),j=1/(1+11*(1-B)),ce=((j-1/12)/(11/12))**.62,[ve,ye]=N?it(ce):[xe,be],Ce=M-He,Fe=(pt,_t)=>N?0:Math.exp(-Ce*_t)*Math.sin(Ce*pt),Pe=58*Fe(19,5.6),Ve=N?0:.15*Math.exp(-Ce*7)*Math.cos(Ce*19),Oe=Fe(23,6.5);qe.setAttribute("transform",`translate(${ve+.31*Pe} ${ye+.95*Pe}) rotate(70) scale(${j*(1-Ve)} ${j*(1+Ve*.7)}) rotate(${-70+(N?-560*(1-ce):0)}) translate(${-xe} ${-be})`),Le.setAttribute("transform",`translate(${ve} ${ye}) scale(${j})`),Le.style.display=N?"":"none",Me.style.display=N?"":"none",Re.setAttribute("x",N?ve:1600),_e.style.display=N?"":"none",Te.setAttribute("transform",`translate(${22*Oe} ${15*Oe})`);let st=ws(Ce/.13,0,1),Ye=(1-st)**2;return Ae.style.opacity=N?0:Math.min(1,st*4),Ae.setAttribute("transform",`translate(${70*Ye+.31*Pe*.35} ${-250*Ye+.95*Pe*.35})`),M<He+1.15}let K=matchMedia("(prefers-reduced-motion: reduce)").matches,It=0;function Kt(M=.26){let N=++It;return new Promise(B=>{if(K){lt(9),B();return}let j=-M,ce=0;lt(0);let ve=ye=>{if(N!==It){B();return}j+=ce?Math.min(1/30,(ye-ce)/1e3):0,ce=ye,lt(Math.max(0,j))?requestAnimationFrame(ve):(lt(9),B())};requestAnimationFrame(ve)})}let at=ie("intro"),xt=at.firstElementChild,Dt=he.firstElementChild,Yt=!0,ln=ie("av");lt(0),Dt.style.opacity=0,xt.append(Dt),ne.busy=!1;let zn=()=>new Promise(requestAnimationFrame),bi=M=>new Promise(N=>setTimeout(N,M));function Yn(){Yt&&(Yt=!1,ne.busy=!1,It++,lt(9),Dt.style.opacity="",he.append(Dt),at.remove())}ne.intro=async()=>{let M=0,N=performance.now(),B=N;for(;M<4&&N-B<4e3;){let ye=await zn();M=ye-N<70?M+1:0,N=ye}let j=performance.now()-(window.avvioT||0);if(await bi(K?0:Math.max(620,1500-j)),!Yt||(at.classList.add("on","via"),await bi(K?0:430),!Yt)||(Dt.style.opacity="",ln?.remove(),ne.busy=!0,await Kt(.05),!Yt)||(await bi(K?500:380),!Yt))return;let ce=xt.getBoundingClientRect(),ve=he.getBoundingClientRect();at.classList.add("up"),K||await xt.animate([{transform:"none"},{transform:`translate(${ve.left-ce.left}px,${ve.top-ce.top}px) scale(${ve.width/ce.width})`}],{duration:600,easing:"cubic-bezier(.45,0,.15,1)",fill:"forwards"}).finished.catch(()=>{}),Yn()};for(let M of["pointerdown","keydown"])addEventListener(M,N=>{Yt&&at.classList.contains("on")&&(N.stopImmediatePropagation(),N.preventDefault(),Yn())},!0);let cn=0;ie("logo").addEventListener("pointerdown",()=>{cn=setTimeout(()=>{n.cat=tn.length-1,s(),G()},3e3)});for(let M of["pointerup","pointerleave","pointercancel"])ie("logo").addEventListener(M,()=>clearTimeout(cn));let Tt=ie("title"),zi={home:["Choose your game",""],court:["Choose the court",""],ball:["Choose the ball",""],level:["Your level","Reach the goals, get promoted, face a stronger partner"],shots:["Your shots","Every perfect one counts towards mastery"],options:["Options",""]},wi="home",Si=!1,Ji=null,hl=()=>{let M=Oa.find(N=>N.id===n.place);return M?M.name:""},Ns=()=>Nf.find(M=>M.id===n.ball)?.name||"";function Bs(){ie("setup").textContent=`${Yi[n.mode].name}, ${hl()}, ${Ns()} ball`;let M=tn[n.sel];ie("lvl").querySelector("b").textContent=M.name,ie("lvl").querySelector("i").innerHTML=M.goals.map((N,B)=>`<u class="${n.goals[n.sel][B]?"ok":""}"></u>`).join("")}function br(M,N=!0){let B=wi;wi=M,M==="home"&&(Si=!1,delete Tt.dataset.tour),Tt.dataset.step=M,ie("stitle").textContent=Si&&M==="court"?"Which court do you want to explore?":zi[M][0],ie("sline").textContent=M==="home"?"":M==="court"&&!Si?Yi[n.mode].name:M==="ball"?`${Yi[n.mode].name}, ${hl()}`:Si?"":zi[M][1],Bs();let j=Tt.querySelector(".s-"+M);j.classList.remove("in"),j.offsetWidth,j.classList.add("in"),j.scrollTop=0,N&&!Vn&&B!==M&&(j.querySelector("[aria-pressed=true]")||j.querySelector("button")||ie("stitle")).focus({preventScroll:!0,focusVisible:Ji==="tasti"})}let Nc=()=>br(wi==="ball"?"court":"home");ie("back").onclick=Nc,Tt.querySelectorAll("[data-go]").forEach(M=>M.onclick=()=>br(M.dataset.go));let Bc=async()=>{for(;C;)await new Promise(M=>setTimeout(M,40))},sd=()=>{let M=ie("modes");M.querySelectorAll("[data-id]").forEach((B,j)=>{let ce=Yi[j];B.innerHTML=`<img src="menu/mode${j}.webp" alt="" decoding="async">${ce.k>1?`<i>points \xD7${ce.k}</i>`:""}<div><b>${ce.name}</b><small>${ce.sub}</small></div>`,B.addEventListener("click",()=>br("court"))});let N=document.createElement("button");N.className="tr",N.innerHTML='<img src="menu/tour.webp" alt="" decoding="async"><div><b>Court tour</b><small>No ball. Walk the court and the stands at your own pace</small></div>',N.onclick=()=>{Si=!0,Tt.dataset.tour="1",br("court")},M.append(N),ie("scenes").querySelectorAll("[data-id]").forEach(B=>B.addEventListener("click",async()=>{if(await new Promise(j=>setTimeout(j,0)),await Bc(),!(n.place!==B.dataset.id||wi!=="court")){if(Si){ie("tour").click();return}br("ball")}})),ie("balls").querySelectorAll("[data-id]").forEach(B=>B.addEventListener("click",async()=>{await new Promise(j=>setTimeout(j,0)),await Bc(),Bs()}))},O=G;G=()=>{O(),sd(),Bs()};let fe=ne.menu;return ne.menu=M=>{fe(M),Tt.classList.toggle("paused",!!M),br("home",!1)},addEventListener("pointerdown",()=>{Ji="mouse"},!0),addEventListener("keydown",M=>{if(!document.body.classList.contains("menu")||!se.hidden||ne.panel()||Yt||M.target.tagName==="INPUT")return;let N=M.code;if(N==="Escape"){wi!=="home"&&(M.stopImmediatePropagation(),M.preventDefault(),Nc());return}if(N==="Space"){let Oe=document.activeElement;Oe&&Oe.tagName==="BUTTON"&&Tt.contains(Oe)&&(M.stopImmediatePropagation(),M.preventDefault(),M.repeat||Oe.click());return}if(!N.startsWith("Arrow"))return;Ji="tasti",M.stopImmediatePropagation(),M.preventDefault();let B=[...Tt.querySelectorAll("button")].filter(Oe=>!Oe.disabled&&Oe.offsetParent),j=B.includes(document.activeElement)?document.activeElement:null;if(!j){(Tt.querySelector(`.s-${wi} button`)||B[0])?.focus();return}let ce=j.getBoundingClientRect(),ve=(ce.left+ce.right)/2,ye=(ce.top+ce.bottom)/2,[Ce,Fe]={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[N],Pe=null,Ve=1e9;for(let Oe of B){if(Oe===j)continue;let st=Oe.getBoundingClientRect(),Ye=(st.left+st.right)/2-ve,pt=(st.top+st.bottom)/2-ye,_t=Ye*Ce+pt*Fe,Zt=Math.abs(Ye*Fe)+Math.abs(pt*Ce);if(_t<8||_t<Zt*.35)continue;let Fn=_t+Zt*2;Fn<Ve&&(Ve=Fn,Pe=Oe)}Pe?.focus()},!0),br("home",!1),ne.logoAt=lt,ne.fermaLogo=()=>{It++},ne.start=ge,G(),ne}async function e1(n,e){let t=n.gl,i=new Uint8Array(4),r=X=>new Promise(Y=>setTimeout(Y,X)),a=X=>X.sort((Y,J)=>Y-J)[X.length>>1],s=document.createElement("div");s.style.cssText="position:fixed;inset:0;z-index:99;overflow:auto;background:#0b0a18;color:#f2f0ff;font:500 15px/1.45 inherit;padding:max(20px,env(safe-area-inset-top)) 18px 40px";let o=document.createElement("p"),c=document.createElement("pre"),l=document.createElement("button");o.style.cssText="font-size:20px;font-weight:700;margin:0 0 12px",c.style.cssText="font:500 min(13px,2.75vw)/1.6 ui-monospace,Menlo,monospace;white-space:pre;overflow:auto;margin:0 0 16px;user-select:text;-webkit-user-select:text",l.textContent="Copy the results",l.style.cssText="padding:12px 18px;border-radius:12px;border:0;background:#5b3df5;color:#fff;font:600 16px inherit",l.hidden=!0,l.onclick=()=>navigator.clipboard.writeText(c.textContent).then(()=>{l.textContent="Copied"}),s.append(o,c,l),document.body.append(s),o.textContent="Getting ready. Keep this page in the foreground.";let h=t.getExtension("WEBGL_debug_renderer_info"),u=String(t.getParameter(h?h.UNMASKED_RENDERER_WEBGL:t.RENDERER)).slice(0,60),d=0,p=0,m=()=>{document.hidden&&p++};n.gl.canvas.addEventListener("webglcontextlost",()=>d++),document.addEventListener("visibilitychange",m);let v=async()=>{for(;document.hidden;)await r(300)},f=()=>{let X=t.drawingBufferWidth,Y=t.drawingBufferHeight,J=new Uint8Array(4),te=0;for(let ue=1;ue<6;ue++)for(let re=1;re<6;re++)t.readPixels(X*ue/6|0,Y*re/6|0,1,1,t.RGBA,t.UNSIGNED_BYTE,J),te=Math.max(te,J[0]+J[1]+J[2]);return te<6},g=X=>{let Y=performance.now();for(let J=0;J<4;J++)X();return t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,i),(performance.now()-Y)/4},y=+location.hash.split("=")[1]||12,x=async X=>{g(X),g(X);let Y=[];for(let J=0;J<y;J++)Y.push(g(X)),await r(0);return a(Y)},b=new Map(e.map(([X,Y])=>[X,{nome:Y,p:[],v:[]}])),I=X=>X.toFixed(1).padStart(8),E=X=>Math.min(...X),V=X=>Math.max(...X),_=X=>X.length>1&&V(X)>E(X)*1.12,D=()=>{c.textContent=`${u}
${innerWidth}x${innerHeight}, pixel ratio ${devicePixelRatio}

ms per frame           match   visit   disturbed run
`+[...b.values()].filter(X=>X.p.length||X.v.length).map(X=>X.nome.slice(0,18).padEnd(19)+(X.p.length?I(E(X.p)):"       -")+(X.v.length?I(E(X.v)):"       -")+(_(X.p)||_(X.v)?"   "+[_(X.p)?"match "+V(X.p).toFixed(1):"",_(X.v)?"visit "+V(X.v).toFixed(1):""].filter(Boolean).join(", "):"")).join(`
`)+(k.length?`

Discarded:
`+k.join(`
`):"")},k=[],R=async(X,Y,J,te)=>{for(;t.getError()&&!t.isContextLost(););let ue=d,re=p,de=await x(J);J();let ae=f(),$=t.getError();await r(0);let ee=t.isContextLost()||d>ue?"graphics restarted by the device":p>re||document.hidden?"page not in the foreground":$?"graphics error "+$:ae?"empty image":"";return ee?k.push(`${X.nome}, ${Y==="p"?"match":"visit"}, run ${te}: ${ee}`):X[Y].push(de),!ee},H=async(X,Y)=>{let J=b.get(X);if(await v(),o.textContent=`Run ${Y}: ${J.nome}\u2026`,await r(30),n.relief(1),await n.play(X),await R(J,"p",n.playStep,Y),n.stop(),await n.visit(X),await R(J,"v",n.visitStep,Y),n.leave(),D(),t.isContextLost()&&(await r(3e3),t.isContextLost()))throw new Error("graphics shut down by the device at "+J.nome)};try{let X=[...b.keys()];for(let Y of X)await H(Y,1);for(let Y of[...X].reverse())await H(Y,2);for(let Y of X){let J=b.get(Y);(_(J.p)||_(J.v)||!J.p.length||!J.v.length)&&await H(Y,3)}o.textContent="Done. Below 16.7 ms the game runs at 60 frames per second."+([...b.values()].some(Y=>_(Y.p)||_(Y.v))?" Some runs were disturbed by other apps.":""),l.hidden=!1}catch(X){o.textContent="The test stopped: "+X.message,l.hidden=!1}window.misura=c.textContent}var t1="wss://mia-international.smartlabdesign-tools.workers.dev",fM="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",Bf=!!t1&&["sites.smartlabdesign.it","localhost"].includes(location.hostname),n1=()=>[...crypto.getRandomValues(new Uint8Array(8))].map(n=>fM[n%32]).join(""),i1=()=>location.hash.match(/^#match-([A-HJ-NP-Z2-9]{8})$/)?.[1]||null,r1=n=>location.href.split("#")[0]+"#match-"+n;function a1(n,e,t){let i=null,r=!1,a=0,s=0,o=0,c=0,l;try{l=sessionStorage["mia-intl-"+n]||(sessionStorage["mia-intl-"+n]=crypto.randomUUID())}catch{l=crypto.randomUUID()}let h={rtt:.09,active:!1,lag:0,tx(m){i?.readyState===1&&(h.lag?setTimeout(()=>i?.readyState===1&&i.send(JSON.stringify(m)),h.lag+Math.random()*h.lag*.3):i.send(JSON.stringify(m)))},close(){r=!0,clearTimeout(s),clearInterval(o),i?.close(1e3)},nudge(){!r&&i?.readyState!==1&&i?.readyState!==0&&(clearTimeout(s),p())},drop(){u()},bye(){h.lag=0,h.tx({k:"via"}),h.close()}},u=()=>{let m=i;i=null;try{m?.close(4e3)}catch{}d()},d=()=>{t({k:"giu"}),clearTimeout(s),s=setTimeout(p,Math.min(4e3,400*2**a++))};function p(){let m=i=new WebSocket(`${t1}/s/${n}`);m.onopen=()=>{a=0,c=performance.now(),m.send(JSON.stringify({k:"hi",id:l,...e()}))},m.onmessage=v=>{if(m!==i)return;let f;try{f=JSON.parse(v.data)}catch{return}if(c=performance.now(),f.k==="q")h.tx({k:"e",t:f.t});else if(f.k==="e"){let g=(performance.now()-f.t)/1e3;g>0&&g<2&&(h.rtt+=(Math.min(g,.5)-h.rtt)*.3)}else f.k==="no"&&(r=!0),t(f)},m.onclose=v=>{if(!(m!==i||r)){if(v.code===4001){r=!0,t({k:"no",why:"doppia"});return}d()}}}return o=setInterval(()=>{if(!(!h.active||document.hidden)){if(performance.now()-c>7e3){c=performance.now(),u();return}h.tx({k:"q",t:performance.now()})}},1500),p(),h}var mM=n=>document.getElementById(n),mt=(n=0,e=0,t=0)=>new z(n,e,t),Mr=9.81,Tc=1.78,gM=1.66,Di=7.5,si=new _u({antialias:!0,powerPreference:"high-performance"});si.outputColorSpace=hn;si.toneMapping=iu;si.toneMappingExposure=1.05;si.shadowMap.enabled=!0;si.shadowMap.type=Xh;document.body.prepend(si.domElement);var Pt=new Gi;Pt.background=new $e("#3a4048");Pt.fog=new Pl("#a9a59c",20,90);var vM=matchMedia("(pointer:coarse)").matches,Ui=new vn(70,1,.03,160);Ui.position.set(0,gM,0);Ui.rotation.order="YXZ";Pt.add(Ui);var xr=!0,Xe=pv(si,Pt,Ui),Jo=()=>Xe.resize(xr),Fr=n=>{Qu?.tick(Ui.position,De==="visit"?Wt.vede:null,n),fm?.render(Xe.mezzo),Xe.render(n)},fm=null,Qu=null;addEventListener("resize",Jo);Jo();var ed=n=>(n.layers.enable(1),Pt.add(n),n);function Ic(n,e,t,i=!0){let r=document.createElement("canvas");r.width=n,r.height=e,t(r.getContext("2d"),n,e);let a=new Il(r);return i&&(a.colorSpace=hn),a.anisotropy=8,a}var s1=7,Gu=()=>(s1=s1*16807%2147483647)/2147483647;{let n=new Gi;n.background=new $e("#30343f");let e=(t,i,r,a,s,o,c="#ffffff")=>{let l=new We(new Nt(a,s),new ci({color:new $e(c).multiplyScalar(o),side:Bt}));l.position.set(t,i,r),l.lookAt(0,0,0),n.add(l)};for(let t of[-4,0,4])for(let i of[-5,1,6])e(t,6,i,1.6,.8,7);e(-9,2,-3,2,5,1.6,"#cfe0ff"),e(9,2,-3,2,5,1.2,"#ffe2c2"),e(0,-4,0,30,30,.35,"#b07a45"),Pt.environment=new ms(si).fromScene(n,.03).texture,Pt.environmentIntensity=.62}ed(new ql("#dfe8ff","#6b4a30",.75));var mn=new ss("#fff3e2",2.3);mn.position.set(-3.5,9,-1);mn.target.position.set(0,0,-3.6);mn.castShadow=!0;mn.shadow.mapSize.set(2048,2048);mn.shadow.bias=-4e-4;mn.shadow.normalBias=.02;Object.assign(mn.shadow.camera,{left:-4.6,right:4.6,top:7.4,bottom:-7.4,near:1,far:20});mn.shadow.radius=4;ed(mn);Pt.add(mn.target);var Xo=new ss("#ffdcae",1.5);Xo.position.set(-9,8,-10);ed(Xo);var Qo=new ss("#fff4e6",1.25);Qo.position.set(2,4,6);Qo.target.position.set(0,1,-6);ed(Qo);Pt.add(Qo.target);var td=new _n;Pt.add(td);var Ac=vv(td,Ic,Gu),Mi=bv(Pt,Ic),$n=gv(Pt,Ic),Wt=Av(Pt,Mi.pano,Mi.campo);fm=yv(si,Pt,Ui,()=>[Mi.parts[0],tl,Qu.mesh,ja,Us,nd,sl,...Cc]);Qu=wv(Pt,si);var Vo={},Fu={};function L1(n){for(let a in Vo)a!=="palestra"&&a!==n&&!mc&&(Fu[a].dispose(),delete Vo[a],delete Fu[a]);if(Vo[n])return Vo[n];let e=[];Pt.traverseVisible(a=>{if(a.isMesh){let s=a;for(;s.parent&&s.parent!==Pt;)s=s.parent;s!==td&&s!==Mi.group&&e.push(a)}});for(let a of e)a.visible=!1;let t=new ho(256,{type:un}),i=new co(.1,120,t);i.position.set(0,1.7,-3.5),Pt.add(i),i.update(si,Pt),Pt.remove(i);let r=new ms(si);Fu[n]=r.fromCubemap(t.texture),Vo[n]=Fu[n].texture,t.dispose(),r.dispose();for(let a of e)a.visible=!0;return Vo[n]}var mi="palestra",al="palestra",yM={"riviera-day":[58,6],"riviera-sunset":[5,1.2],"riviera-night":[-6,1]},Ec=!1,$o="",Qf=null;function P1(){if(uv(mi,$o),document.documentElement.classList.toggle("chiaro",!!ur[mi]&&ur[mi].sera!==$o),Do.ora?.(Pr.orVetri.value),Mi.sole(Xe.finestre,Xe.finestre.macchia.value),Qf&&(mn.color.set(Qf.lsole),ur[mi]&&ur[mi].sera!==$o)){let n=Pr.orScena.value;mn.color.r*=n.x,mn.color.g*=n.y,mn.color.b*=n.z}}setInterval(()=>{De==="menu"&&yf(mi)!==$o?el(al).catch(()=>{}):P1()},2e4);async function el(n){let e=n.split("-")[0];cv(yM[n]||[24,3]);let t=yf(e);Wt.free(e+t);let i=Mv[e]?e:null;xM(i,i?await Mi.load(i,si,t):null,t),al=n}function xM(n,e,t){mi=n||"palestra",$o=t,td.visible=!n,Mi.group.visible=!!n,Xe.place(e,mi,t),$n.black=n==="fiume",mn.position.set(...n==="arena"?[-5.5,9,-1]:n?[-1.6,10,-2.2]:[-3.5,9,-1]),mn.color.set(n==="arena"?"#fff1dc":n?"#fff8ee":"#fff3e2"),mn.intensity=n?1.75:2.3,Xo.intensity=n?1.15:1.5,Xo.color.set(n==="arena"?"#8ea8ff":n?"#fff0dc":"#ffdcae"),Qo.intensity=n?.95:1.25,e?.sole&&(mn.position.set(e.sole[0]*10.5,e.sole[1]*10.5,e.sole[2]*10.5-3.6),mn.color.set(e.lsole),mn.intensity=e.isole,Xo.color.set(e.lrim),Xo.intensity=e.irim,Qo.intensity=e.ifill),Qf=e?.sole?e:null,Ec=e?.floor==="sand",U1(),Kg(e);{let i=e?.sole&&e.sole[1]<.5,r=mn.shadow.camera,a=i?7.4:4.6,s=i?4.6:7.4;r.right!==a&&(r.left=-a,r.right=a,r.top=s,r.bottom=-s,r.updateProjectionMatrix())}P1(),$n.beach=e?.rete||null,Ot.sand=Ec?mi==="riviera"?"mare":"brezza":null,fm.on=e?.riflesso||0,Qu.set(Cf[mi]||Xe.fari||[],Cf[mi]?null:Xe.flare),Pt.environment=L1(mi+t),Pt.environmentIntensity=n?1.1:1.25;{let i=e?.box;Ot.space=e?.eco===0?null:e?.eco||(i?[i[3]-i[0],i[4],i[5]-i[2],-i[2],n==="arena"]:null)}}Pt.environment=L1("palestra");Pt.environmentIntensity=1.25;var I1=n=>{let e=n.onBeforeCompile,t=n.customProgramCacheKey?.();return n.onBeforeCompile=(i,r)=>{e?.call(n,i,r),i.fragmentShader=i.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
 gl_FragColor.a=0.;`)},n.customProgramCacheKey=()=>"focus"+(e?t:""),n},Gt=.105,ze=new We(new Wi(Gt,24,16),new bt({color:"#e8a623",roughness:.46})),Hu=null;async function $u(n="riviera"){if(n===Hu)return;let e=await fetch(`./${n}.bin?v=59dbce27`).then(p=>{if(!p.ok)throw new Error("pallone");return p.arrayBuffer()}),t=new DataView(e).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),r=4+t,a=(p,m)=>new m(e.slice(r+i[p][0],r+i[p][0]+i[p][1])),s=async(p,m)=>{let v=new Ht(await createImageBitmap(new Blob([a(p,Uint8Array)],{type:"image/webp"})));return Xi(v),v.flipY=!1,v.anisotropy=8,m&&(v.colorSpace=hn),v.needsUpdate=!0,v},[o,c,l]=await Promise.all([s("map",!0),s("nrm"),s("rgh")]),h=new ht;h.setAttribute("position",new Ze(a("pos",Float32Array),3)),h.setAttribute("normal",new Ze(a("nor",Float32Array),3)),h.setAttribute("uv",new Ze(a("uv",Float32Array),2)),h.setIndex(new Ze(a("idx",Uint16Array),1));let u=Hu&&[ze.geometry,ze.material];Hu=n,ze.geometry=h,ze.material=I1(new bt({map:o,normalMap:c,roughnessMap:l,normalScale:new Se(1,-1),roughness:1,envMapIntensity:1}));let d=new ht;d.setAttribute("position",new Ze(a("gp",Float32Array),3)),d.setAttribute("color",new Ze(a("gc",Float32Array),3)),d.setIndex(new Ze(a("gi",Uint16Array),1)),d.computeVertexNormals();for(let p of Cc)p.geometry=d,p.material.map=null,p.material.color.set("#fff"),p.material.vertexColors=!0,p.material.roughness=.6,p.material.needsUpdate=!0;if(u){u[0].dispose();for(let p of["map","normalMap","roughnessMap"])u[1][p]?.dispose();u[1].dispose()}}ze.castShadow=!0;Pt.add(ze);var Br={v:0,dir:mt(0,0,1)},o1=new Ue,Of=new Ue,l1=new ct;ze.matrixAutoUpdate=!1;function _M(){if(ze.updateMatrix(),Br.v>.004){l1.setFromUnitVectors(mt(0,0,1),Br.dir);let n=Br.v;Of.makeRotationFromQuaternion(l1),o1.makeScale(1+n*.45,1+n*.45,1-n).premultiply(Of).multiply(Of.clone().invert());let e=ze.position.clone();ze.matrix.setPosition(0,0,0).premultiply(o1).setPosition(e.x,e.y,e.z)}}var MM=new Wi(Gt,22,14),Cc=Array.from({length:16},(n,e)=>{let t=new We(MM,ze.material.clone());return t.material.transparent=!0,t.material.depthWrite=!1,t.renderOrder=5,t.visible=!1,Pt.add(t),t}),Wu=mt();function bM(n){let e=xr&&n>9.5&&De==="play"&&Lt<=0&&xi<=0;Cc.forEach((t,i)=>{if(t.visible=e,!e)return;let r=(i+1)/Cc.length;t.position.copy(ze.position).addScaledVector(Wu,-r*Math.min(.046-.016*Wa,ut)),t.quaternion.copy(ze.quaternion),t.material.opacity=.3*Math.pow(1-r,1.25)*(1-.72*Wa)*Math.min(1,(n-9.5)/3)})}var tl=new We(new Nt(.5,.5),new ci({map:Ic(128,128,n=>{let e=n.createRadialGradient(64,64,4,64,64,62);e.addColorStop(0,"rgba(0,0,0,.6)"),e.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)}),transparent:!0,depthWrite:!1}));tl.rotation.x=-Math.PI/2;Pt.add(tl);var ja=new _n;ja.position.set(0,0,-Di);Pt.add(ja);var qt=null,Rt=null,D1=[],U1=()=>{for(let[n,e]of D1)e.visible=!!Ec,n.visible=!Ec},Us=new _n;Us.rotation.y=Math.PI;Pt.add(Us);async function wM(){let n=async(c,l)=>{let h=await fetch(c);if(!h.ok)throw new Error(c+" "+h.status);return h[l]()},e=new as,[t,i,r,a]=await Promise.all([n("body.json","json"),fetch("body.bin?v=59dbce27").then(kc),e.loadAsync("body.jpg"),e.loadAsync("kit.jpg?v=59dbce27")]);r.flipY=!1,a.flipY=!1;for(let c of[r,a])c.colorSpace=hn,c.anisotropy=8;qt=new ic(ja,t,Tc),ja.updateMatrixWorld(!0),Rt=new ic(Us,t,Tc,{lu:Is,lf:Yu,half:.18}),Us.updateMatrixWorld(!0);let s=(c,l)=>(c.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
   {float e=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.5);
    ${l==="skin"?`
    #if NUM_DIR_LIGHTS>0
     for(int i=0;i<NUM_DIR_LIGHTS;i++){float d=dot(normal,directionalLights[i].direction);reflectedLight.directDiffuse+=material.diffuseColor*directionalLights[i].color*(smoothstep(-.45,.55,d)-max(d,0.))*vec3(.26,.075,.035);}
    #endif
    reflectedLight.indirectDiffuse*=1.+e*vec3(.55,.24,.14);`:"reflectedLight.indirectDiffuse*=1.+e*.8;"}}`)},c.customProgramCacheKey=()=>"soft"+l,c),o=[s(new bt({map:r,roughness:.62}),"skin"),s(new bt({map:a,roughness:.82,side:Bt}),"cloth"),s(new bt({map:a,roughness:.76,side:Bt}),"cloth"),new bt({color:"#ecebe6",roughness:.5}),new bt({color:"#131c3c",roughness:.9})];o.forEach(I1),t.groups.forEach((c,l)=>{let h=new ht,u=c.count,d=(I,E)=>new Ze(new Float32Array(i,c[I],u*E),E);h.setAttribute("position",d("pos",3)),h.setAttribute("normal",d("nrm",3)),h.setAttribute("uv",d("uv",2)),h.setAttribute("skinIndex",new Ze(new Uint8Array(i,c.si,u*4),4)),h.setAttribute("skinWeight",d("sw",4)),c.ni&&h.setIndex(new Ze(new Uint32Array(i,c.idx,c.ni),1));let p=new Ar(h,o[l]);if(p.bind(qt.skeleton,new Ue),p.castShadow=p.receiveShadow=!0,p.frustumCulled=!1,qt.root.add(p),l>2){let I=l===3?.007:.006,E=d("pos",3).array.slice(),V=d("nrm",3).array,_=new Map,D=X=>Math.round(E[3*X]*5e3)+","+Math.round(E[3*X+1]*5e3)+","+Math.round(E[3*X+2]*5e3),k=[];for(let X=0;X<u;X++){let Y=k[X]=D(X),J=_.get(Y)||[0,0,0];for(let te=0;te<3;te++)J[te]+=V[3*X+te];_.set(Y,J)}for(let X=0;X<u;X++){let Y=_.get(k[X]),J=Math.hypot(...Y)||1;for(let te=0;te<3;te++)E[3*X+te]-=Y[te]/J*I}let R=h.clone();R.setAttribute("position",new Ze(E,3));let H=new Ar(R,o[0]);H.bind(qt.skeleton,new Ue),H.castShadow=H.receiveShadow=!0,H.frustumCulled=!1,qt.root.add(H),D1.push([p,H])}let m=new Uint8Array(i,c.si,u*4),v=c.ni?new Uint32Array(i,c.idx,c.ni):null,f=v?c.ni:u,g=[],y=I=>{let E=m[I*4];return E>=3&&E<=13};for(let I=0;I<f;I+=3){let E=v?v[I]:I,V=v?v[I+1]:I+1,_=v?v[I+2]:I+2;!y(E)&&!y(V)&&!y(_)&&g.push(E,V,_)}let x=h.clone();x.setIndex(g);let b=new Ar(x,o[l]);b.bind(Rt.skeleton,new Ue),b.castShadow=!0,b.receiveShadow=!0,b.frustumCulled=!1,Rt.root.add(b),b.material=o[l].clone(),b.material.colorWrite=b.material.depthWrite=!1}),U1()}var nd=new _n;Pt.add(nd);var c1=mt(0,1,0),SM=mt(1,0,0),Is=.296,Yu=.258,Nu=new ct,nl=[];function TM(n){let i=.636-(Is+Yu),r=s=>s>=.636?s-i:s>=.334?Is+(s-.334)*Yu/(.636-.334):s*Is/.334;n.pos=Float32Array.from(n.pos);for(let s=1;s<n.pos.length;s+=3)n.pos[s]=r(n.pos[s]);{let s=n.pos,o=s.length/3,c=32,l=Array.from({length:c},()=>[0,0]),h=0,u=0,d=0;n.nrm=n.nrm.slice();for(let v=0;v<o;v++)s[3*v+1]>.215&&s[3*v+1]<.245&&(h+=s[3*v],u+=s[3*v+2],d++);h/=d,u/=d;let p=(v,f)=>(Math.atan2(f,v)/6.28318+1)%1*c;for(let v=0;v<o;v++)if(s[3*v+1]>.212&&s[3*v+1]<.25){let f=s[3*v]-h,g=s[3*v+2]-u,y=l[p(f,g)|0];y[0]+=Math.hypot(f,g),y[1]++}let m=l.map((v,f)=>{let g=0,y=0;for(let x=-3;x<=3;x++){let b=l[(f+x+c)%c];g+=b[0],y+=b[1]}return g/y});for(let v=0;v<o;v++){let f=s[3*v+1];if(f>=.216)continue;let g=1-St(f,.198,.216),y=s[3*v]-h,x=s[3*v+2]-u,b=Math.hypot(y,x)||1,I=p(y,x),E=I|0,V=(m[E]+(m[(E+1)%c]-m[E])*(I-E))*(1+Math.max(0,.216-f)*2.6),_=1+(V/b-1)*g;s[3*v]=h+y*_,s[3*v+2]=u+x*_,s[3*v+1]=f-(.216-f)*1.5;let D=[n.nrm[4*v],n.nrm[4*v+1],n.nrm[4*v+2]],k=[y/b*122,-16,x/b*122];for(let R=0;R<3;R++)n.nrm[4*v+R]=Math.round(D[R]+(k[R]-D[R])*g)}}let a=n.meta.rig;a.wrist[1]-=i;for(let s of[...a.fingers.flatMap(o=>o.pts),...a.thumb])s[1]-=i;return n}async function AM(){let n=TM(await Qg(new URL("./arm/",location.href).href)),e=Ic(512,512,(t,i,r)=>{t.fillStyle="#4a30d4",t.fillRect(0,0,i,r),t.fillStyle="#3dffa0",t.fillRect(0,r-60,i,34),t.fillStyle="#17102f",t.fillRect(0,r-26,i,26);for(let a=0;a<2600;a++)t.fillStyle=`rgba(${Gu()<.5?"0,0,0":"255,255,255"},.05)`,t.fillRect(Gu()*i,Gu()*r,1,3)},!0);for(let t of[-1,1]){let i=new On,r=new On,a=new On;i.add(r),r.position.y=Is,r.add(a),a.position.y=Yu;let s={vmA:{value:new Se},vmP:{value:new z(1,0,0)}},o=Xe.viewmodel(nv(n),s),c=new Ar(tv(n,t),o);c.layers.enable(1),c.frustumCulled=!1,c.receiveShadow=!0,c.castShadow=!0,nd.add(c),c.add(i);let l=ev(a),h=iv(n,t,i,r,a,c,l),u=EM(c,i,r),d=[[-.075,.012],[-.068,.05],[-.045,.071],[-.01,.077],[.01,.076],[.025,.074],[.04,.072],[.054,.071],[.066,.072],[.068,.066],[.05,.06]].map(([g,y])=>new Se(y,g)),p=new ns(d,48),m=p.attributes.position;for(let g=0;g<m.count;g++){let y=m.getX(g),x=m.getY(g),b=m.getZ(g),I=Math.atan2(b,y),E=1+.03*Math.sin(5*I+x*38)*St(x,-.03,.12)+.018*Math.sin(9*I-x*60)*St(x,-.02,.1);m.setXYZ(g,y*E,x,b*E*.96)}p.computeVertexNormals();let v=Xe.viewmodel(new bt({map:e,roughness:.82,side:Bt}),s,!0),f=new We(p,v);f.layers.enable(1),f.frustumCulled=!1,f.castShadow=!0,i.add(f),nl.push({sign:t,meshes:[c,f],clavicle:i,hinge:r,wristBone:a,arc:l,digits:h,...u,u:s,mats:[o,v],shoulder:mt(),elbow:mt(),wrist:mt(),tip:mt()})}Xe.rig=nl}function St(n,e,t){return Qt.smoothstep(n,e,t)}function EM(n,e,t){let i=n.skeleton,r=i.bones.length,a=new On,s=[0,1,2].map(()=>new On);a.position.y=Is,e.add(a);for(let f of s)t.add(f);let o=i.boneInverses[1],c=[...i.bones,a,...s],l=[...i.boneInverses.map(f=>f.clone()),...Array.from({length:4},()=>o.clone())],h=n.geometry,u=h.attributes.position,d=h.attributes.skinIndex,p=h.attributes.skinWeight,m=[.34,.4,.459,.511],v=[1,r+1,r+2,r+3];for(let f=0;f<u.count;f++){let g=u.getY(f);if(g>=m[3]){for(let _=0;_<4;_++)d.getComponent(f,_)===1&&d.setComponent(f,_,r+3);continue}let y=(g-Is)/.085,x=St(-y,0,1),b=St(y,0,1),I=0;for(;I<2&&g>m[I+1];)I++;let E=St(g,m[I],m[I+1]),V=[[0,x],[r,1-x-b],[v[I],b*(1-E)],[v[I+1],b*E]];d.setXYZW(f,...V.map(_=>_[0])),p.setXYZW(f,...V.map(_=>_[1]))}return n.bind(new Er(c,l),new Ue),{mid:a,tw:s}}var sl=new We(new Wi(.115,20,14),new ci({colorWrite:!1,depthWrite:!1}));sl.castShadow=!0;sl.scale.set(.85,1.15,1);Pt.add(sl);var Zu=0,pi=mt(),fi=n=>n.set(-n.x,n.y,-n.z);function CM(n,e){let t=new xn().setFromQuaternion(n.W[2],"YXZ");return fi(e.set(0,(.094-.034*Zu)*Tc,(.07+.034*Zu)*Tc).applyEuler(t.set(t.x*.45,n.face+(t.y-n.face)*.5,t.z*.8,"YXZ")).add(n.P[3]))}var Ts=mt(),Go=mt(),Ho=mt(),Bu=mt(),h1=mt(),gc=mt(),ka=mt(),ca=mt(),vc=new ct,u1=new ct,d1=new Ue,RM=.1,As=new je(0,0,0,0),kf=new ct,Ou=new ct,LM=mt();function PM(){let n=Rt.side.L.arm,e=Rt.side.R.arm;for(let t of nl){let i=t.sign<0?n:e;Ho.copy(i.shoulder),Ts.copy(i.elbow),Go.copy(i.wrist),i.jolt&&(Ts.y+=i.jolt*.55,Go.y+=i.jolt),fi(Ho),fi(Ts),fi(Go),Ho.y+=Xn,Ts.y+=Xn,Go.y+=Xn,t.shoulder.copy(Ho),t.elbow.copy(Ts),t.wrist.copy(Go),t.tip.copy(i.wrist).addScaledVector(i.g,.15),fi(t.tip),t.tip.y+=Xn,ka.copy(i.g),ca.copy(i.n).negate(),fi(ka),fi(ca),ca.addScaledVector(ka,-ca.dot(ka)).normalize(),gc.crossVectors(ka,ca),vc.setFromRotationMatrix(d1.makeBasis(gc,ka,ca)),Bu.subVectors(Go,Ts).normalize(),h1.subVectors(Ts,Ho).normalize(),ka.copy(c1).applyQuaternion(vc),u1.setFromUnitVectors(ka,Bu).multiply(vc),t.arc.update(Bu,vc),ca.copy(i.h),fi(ca);let r=(s,o)=>(gc.crossVectors(ca,s).normalize().multiplyScalar(-t.sign),o.setFromRotationMatrix(d1.makeBasis(gc,s,LM.crossVectors(gc,s))));r(h1,kf),r(Bu,Ou),t.clavicle.position.copy(Ho),t.clavicle.quaternion.copy(kf),t.hinge.quaternion.copy(kf).invert().multiply(Ou),t.mid.quaternion.identity().slerp(t.hinge.quaternion,.5),Nu.copy(Ou).invert().multiply(u1);let a=2*Math.atan2(Nu.y,Nu.w);a=Math.atan2(Math.sin(a),Math.cos(a)),t.tw.forEach((s,o)=>s.quaternion.setFromAxisAngle(c1,a*[.36,.72,1][o])),t.wristBone.quaternion.copy(Ou).invert().multiply(vc);for(let s of t.digits){s.rest===void 0&&(s.rest=s.pivots.map(c=>c.quaternion.clone()));let o=i.curl*(s.thumb?.35:1);s.pivots.forEach((c,l)=>c.quaternion.copy(s.rest[l]).multiply(Nu.setFromAxisAngle(SM,-o*(l?1:.55))))}}}var mm=[{who:"me",act:"spike",label:"SPIKE",T:1.6,min:1.25},{who:"him",act:"dig",T:.5,min:.4},{who:"me",act:"set",label:"SET",T:1.55,min:1.2},{who:"him",act:"spike",T:1.6,min:1.25},{who:"me",act:"dig",label:"DIG",T:.56,min:.44},{who:"him",act:"set",T:1.55,min:1.2}],IM=[{who:"me",act:"spike",label:"SPIKE",T:1.42,min:1.22},{who:"him",act:"dig",T:.5,min:.4},{who:"him",act:"set",T:1.42,min:1.22},{who:"him",act:"spike",T:1.42,min:1.22},{who:"me",act:"dig",label:"DIG",T:.56,min:.44},{who:"me",act:"set",label:"SET YOURSELF",T:1.42,min:1.22}],Ke=mm,we=null,il=n=>{let e=Ke[n].who;do n=(n+1)%6;while(Ke[n].who!==e);return n},em=1,tm=0,bc=.07,De="menu",et=0,ut=0,Ge=1.5,Cn=mt(),rn=mt(),vt=mt(),En=!1,Fs=0,z1=0;var Rc=0,Rs=0,ai=0,DM=0,Vf=0,Gf=0,Lt=0,Ln=0,Rn=0,Hn=0,Gn=0,xi=0,Mc=0,nm=0,fr=0,gm=0,wc=0,im=0,Es=9,vm=mt(),ym=mt(),mr=null,ri=null,rm=0,nn={act:"set",t:9,id:"h0"},wt={act:"dig",t:9,id:"m0"},Yo=()=>Rt.mover,tt=jv();tt.tre??=!0;var rt=zu(tt.sel),dr="drive",ua="drive",Dc=1,Ku=1,Wa=0,am=0,Ls=null,Nr=null,Or=!1,$t=mt(0,-Mr,0),xm=()=>Nv(rt.cat),UM=()=>Qt.lerp(1.3,.72,xm()),sm=()=>Math.min(1,rt.rally/45),zM=(n,e)=>e?(n==="set"?.2:.13)*Qt.lerp(1,.78,Math.max(xm(),sm()*.7))*(1-.38*Math.min(1,rt.rally/80)):(n==="set"?.078:.058)*UM()*(1-.28*sm()),Ii=.415,rl=.5*Mr*Ii*Ii,p1=n=>Math.abs(n)<Ii?rl*(1-(n/Ii)**2):0,FM=0,Xn=0,Ga=0,on=null,Ki=null,Ft=0,f1=(n,e,t)=>Ft?Math.max(n.act==="spike"?p1(n.t):0,e==="spike"&&t<Ii?p1(t):0):0,m1=(n,e,t,i)=>{if(!Ft)return n;let r=t==="spike"?(1-St(i,Ii+.16,Ii+.46))*St(i,Ii-.1,Ii+.1):0,a=e.act==="spike"?St(e.t,Ii-.04,Ii+.07)*(1-St(e.t,Ii+.12,Ii+.42)):0;return n[0]+=.2*r+.15*a,n[1]+=16*r+9*a,n},NM=()=>{if(Ft<2||ze.position.z>Fa)return!1;let n=Ui.position,e=(Fa-n.z)/(ze.position.z-n.z);return n.y+(ze.position.y-n.y)*e<_s},_m=()=>{let n=(Fa-Cn.z)/vt.z;return n>0&&n<Ge?{k:n,h:Cn.y+vt.y*n+.5*$t.y*n*n-_s-Gt}:null},Zo=(n,e)=>zM(n,e)*(Ft>1&&n==="dig"?1.35:1)*(we?n==="dig"?we.hard?.62:1:we.q:1);function Ju(n,e){let t=_m();if(!t||!e&&t.h>=n)return;let i=n-t.h;$t.y-=2*i/(t.k*(Ge-t.k)),vt.copy(rn).sub(Cn).divideScalar(Ge).addScaledVector($t,-.5*Ge)}function Uc(n,e){n.act=e,n.t=0,n.id="c"+ ++rm,(!we||n===wt)&&OM(n===wt?"me":"him")}var gr=(n,e)=>n+Math.random()*(e-n),bn=Qt.clamp,BM={spike:[.34,.05,.5],set:[.48,-.15,.45],dig:[.26,-.16,.12]},Mm=[{me:[1.9,-1.3,1.3],him:[2.1,-1.5,1.4]},{me:[1.9,-1.15,.15],him:[2,-1.2,.1]}],id=Mm[0],Wn={me:[0,0],him:[0,0]},gi=[0,0],qu=9;function OM(n){let[e,t,i]=id[n],r=Wn[n];if(!(n==="me"&&qu<4))for(let a=0;a<12;a++){let s=Math.random()*6.283,o=gr(.45,1.05),c=r[0]*.92+Math.cos(s)*o,l=r[1]*.92+Math.sin(s)*o*.85;if(Math.abs(c)<e&&l>t&&l<i){r[0]=c,r[1]=l;break}}}var Xa=()=>{let n=Math.max(3,Di-Rn-Gn);qt.faceT=Math.atan2(-Hn-Ln,n),Rt.faceT=Math.atan2(-Ln-Hn,n)};function kM(n){qu+=n;let e=De==="play"&&Ke[et].who==="me",t=De==="play"&&Ke[et].who==="him",i=1-Math.exp(-n*4.5);if(gi[0]||gi[1]){qu=0;let[r,a,s]=id.me,o=Wn.me;o[0]=bn(o[0]-gi[0]*2.1*n,-r,r),o[1]=bn(o[1]+gi[1]*2.1*n,a,s)}!e&&(wt.t>(Ft&&wt.act==="spike"?.46:.28)||qu<.1)&&(Hn+=(Wn.me[0]-Hn)*i,Gn+=(Wn.me[1]-Gn)*i),!t&&nn.t>(Ft&&nn.act==="spike"?.46:.28)&&De==="play"&&(Ln+=(Wn.him[0]-Ln)*i,Rn+=(Wn.him[1]-Rn)*i),Xa()}function ku(n,e,t,i){let[r,a,s]=BM[n];return[e+gr(-r,r)*i,t+gr(a,s)*i]}function F1(n,e,t=1){et=n,ut=0,En=!1,Pn=null,on=null;let i=Ke[n],r=Math.min(1,Fs/18),a=.7+.3*r;Ge=Qt.lerp(i.T,i.min,r)*t,Cn.copy(e);let s=we?.free;we&&(we.free=!1),s&&i.act==="dig"&&(Ge=1.45);let o=i.act==="dig"&&!s?i.who==="him"?dr:ua:null,c=o&&di[o],l=o==="cut"?i.who==="him"?Dc:Ku:0;if(i.who==="me"?(c&&(Gn=bn(Gn+c.near,-1.6,1.7),Hn=bn(Hn+l*.62,-2.2,2.2)),[Hn,Gn]=i.act==="dig"?ku("dig",Hn,Gn,a):ku(i.act,...Wn.me,a),Ft&&(i.act==="spike"?(Gn=gr(1.95,2.2),Hn*=.75):i.act==="set"&&(Gn+=.45)),Xa(),ri={act:i.act,p:Rt.predict(i.act,Hn,Gn,Gt),r:Gt},rn.copy(fi(ri.p.clone())),Ft&&i.act==="spike"&&(rn.y+=rl)):([Ln,Rn]=i.act==="dig"?ku("dig",Ln,Rn,a):ku(i.act,...Wn.him,a),c&&(Ln=bn(Ln+(l?l*.95:Rc*.55),-2.4,2.4),Rn=bn(Rn+c.near,-1.8,1.8),Rc=0),Ft&&(i.act==="spike"?(Rn=gr(1.8,2.1),Ln*=.75):i.act==="set"&&(Rn+=.45)),Xa(),rn.copy(qt.predict(i.act,Ln,Rn,Gt)),mr={act:i.act,p:rn.clone(),r:Gt},rn.z-=Di,Ft&&i.act==="spike"&&(rn.y+=rl),Ki&&rn.set(bn(Ln+Ki.s*gr(1,1.5),-4.2,4.2),Gt,Math.min(-8.2,-Di+Rn-gr(.1,.9)))),o&&(Ge*=bn(Math.hypot(rn.x-Cn.x,rn.z-Cn.z)/6.4,.85,1.3)*(i.who==="me"?Qt.lerp(1.12,.84,xm())*(1-.1*sm()):1)/(c.speed||1)),o&&i.who==="him"&&tm&&(Ge=Math.hypot(rn.x-Cn.x,rn.z-Cn.z)/(tm*(c.speed||1))),c?.time&&(Ge=c.time*gr(.96,1.06)),we&&o&&(Ge=Math.max(.4,Ge)),$t.set(0,-Mr,0),c?($t.y*=1+c.dip,$t.x=l*c.side,qa=c.spin,da.set(-Math.sign(Cn.z-rn.z||1),0,0),l&&da.set(da.x*.55,-l*Math.sign(Cn.z-rn.z||1),0).normalize()):da.set(1,.2,0).normalize(),vt.copy(rn).sub(Cn).divideScalar(Ge).addScaledVector($t,-.5*Ge),Ft&&i.act==="dig"&&i.who==="me"&&(Ju(.05),rt.cat>1&&Math.random()<.05)){Ju(-.02,!0);let h=_m();h&&(on={k:h.k,kind:"tape",his:!0})}gm=fr,fr=Math.round(vt.length()*3.6),i.who==="me"&&o&&!c.time&&Vt.rush(Ge),!we&&i.who==="him"&&i.act==="spike"&&(ua=Bv(tn[rt.cat].pool),Ku=Math.random()<.5?-1:1),Ne.cue(i.who==="me"?i.label:"",tt.runs<1&&!we&&i.who==="me"?HM[i.act]:i.who==="me"&&c&&ua!=="drive"&&rt.cat<4&&Ft<2?di[ua].name:"")}function g1(n){let e=Ge-ut+(Lt>0?Lt:0),t=et;for(;Ke[t].who!==n;)t=(t+1)%6,e+=Qt.lerp(Ke[t].T,Ke[t].min,Math.min(1,Fs/18));return[Ke[t].act,e]}function bm(n,e,t){if(n!=="set"){F1((et+1)%6,ze.position.clone(),t),Br.v=n==="spike"?.24:.13,Br.dir.copy(vt).normalize();return}Lt=bc,em=t,vm.copy(ze.position),ym.copy(ze.position).add(mt(0,.085,e==="me"?-.045:.045))}function N1(n,e){return e.copy(Cn).addScaledVector(vt,n).addScaledVector($t,.5*n*n)}function VM(){Ft=tt.mode,$n.mode=Ft,id=Mm[Ft?1:0],Rt.run=qt.run=Ft>0,Ki=on=null,Fs=0,rt=zu(tt.sel,Ft,al),Ne.play(rt),Wn.me=[0,Ft?-.4:0],Wn.him=[0,Ft?-.4:0],Hn=Gn=0,De="dead",ai=.45,B1()}var vr=mt();function B1(){if(we){JM();return}et=5,ut=0,Ge=1,Lt=0,En=!1,[Ln,Rn]=Wn.him,Xa(),mr={act:"set",p:qt.predict("set",Ln,Rn,Gt),r:Gt},vr.copy(mr.p),vr.z-=Di,qt.mover.cut(nn.act,nn.t,"set",1),Ne.cue("")}var GM=.8,HM=vM?{spike:"Hold, release on green",set:"Tap on green",dig:"Tap on green"}:{spike:"Hold click, release on green",set:"Click on green",dig:"Click on green"},Pn=null,Lc=!1,Ko=0,Ps=0,O1=()=>{if(De==="play"&&Ke[et].who==="me"&&Ke[et].act!=="spike"){V1(.5);return}Lc=!0,Ko=0},fa=()=>{Lc=!1,Ko=0};function k1(){if(!Lc)return;let n=Ko;if(fa(),Ke[et].act==="spike"){let e=m2();V1(n,e?{down:"topspin",up:"roll",left:"cut",right:"cut"}[e]:n<.2?"tip":"drive",e==="left"?-1:1)}}function V1(n=.65,e="drive",t=1){if(De!=="play"||En||Pn||Lt>0)return;let i=Ke[et];if(i.who!=="me")return;let r=ut-Ge;if(r<-.45)return;let a=Math.abs(r)<=Zo(i.act,1);if(dr=e,Dc=t,!a){En=!0,Ne.miss(r<0?"Too early":"Too late"),Vt.swing(),vt.set((Math.random()-.5)*2,r<0?-1:1,-1.2),Cn.copy(ze.position),wm();return}if(r<-.01){Pn={p:n,err:r,rate:Math.max(1,-r/(.045+.35*-r))};return}G1(n,r)}function G1(n,e){let t=Ke[et],i=Math.abs(e),r=Zo(t.act,0),a=i<=r,s=a?"#":i<=r+(Zo(t.act,1)-r)*.6?"+":"-",o=h2(),c=di[dr];En=!0,Pn=null,DM=a?1:0,we?(Tm(),we.q={"#":1,"+":.88,"-":.74}[s]):Fs++,ri={act:t.act,p:fi(ze.position.clone()),r:Gt},ri.p.y-=Xn,Uc(wt,t.act),Yo().cut(wt.act,0,Ke[il(et)].act,2),Yo().off.fill(0,19),t.act!=="spike"&&Yo().off.fill(0,9),Sc=1,Rt.snap=!0,Ls=t.act==="spike"?dr:null,Vt.hit(Ls==="tip"?"set":t.act,t.act==="set"?.35+.4*n:t.act==="dig"?bn(fr/60,.3,1):Ls==="tip"?.3:Ls==="roll"?.42:(.25+.85*n)*(a?1:.85),!0);let l=i<=r*.42;if(Ki=Ft&&t.act==="spike"&&a&&(["drive","topspin"].includes(dr)&&n>=.9&&l||dr==="cut"&&n>=.6&&l||c.time&&rt.fast&&["drive","topspin"].includes(rt.last.at(-2)))?{s:dr==="cut"?c2():Math.random()<.5?-1:1}:null,we&&(we.kill=!!Ki,Ki=null),bm(t.act,"me",t.act==="spike"?(tm=Qt.lerp(8.2,18.2,n)*(a?1:.93),1):Qt.lerp(.84,1.26,n)),Ft&&t.act==="spike"){let d=_m();if(d){let p=FM=d.h+(a?.12:-.04-.24*bn((i-r)/(Zo(t.act,1)-r),0,1));p<-.13&&!Ki?on={k:d.k,kind:"net"}:p<0&&!Ki?(Ju(-.02,!0),on={k:d.k,kind:"tape"}):Ju(.03)}}if(t.act==="spike"){let d=c.time?0:n;y1(c.time?.16:Qt.lerp(.32,1.15,d)*(a?1:.8),"spike",St(d,.22,1)*(a?1:.85))}else t.act==="dig"?y1((a?1:.78)*Qt.lerp(.6,1.05,n)*bn(o/42,.8,1.15),"dig",.8*St(o,38,64)):(pn.y.v+=.22,pn.pitch.v+=.35);if(we&&(t.act==="set"?zs({k:"c"}):j1(t.act)),on?.kind==="net")return;let h={spike:"A",set:"E",dig:"D"}[t.act];if(we){rt.tot[h][s]++,t.act==="spike"&&(rt.top=Math.max(rt.top,fr)),a?Vt.note(Math.min(5,rt.hash++)):rt.hash=0,Ne.tap(rt,{skill:h,grade:s,clean:l,shot:dr,kmh:t.act==="spike"?fr:t.act==="dig"?o:0,early:e<0});return}let u=kv(rt,{skill:h,grade:s,clean:l,shot:dr,p:n,kmh:fr,caught:o,his:ua});z1=rt.pts,a&&Vt.note(rt.hash-1),u.zoneOn&&(Ot.zone=!0,am=0),u.zoneOff&&(Ot.zone=!1),Ne.touch(rt,u,{skill:h,grade:s,clean:l,shot:dr,kmh:t.act==="spike"?fr:t.act==="dig"?o:0,early:e<0,ms:Math.round(i*1e3)})}var ju=[{x:0,v:0},{x:0,v:0}],ha=new Se,v1=mt(),om=mt(),Hf=mt(),H1=mt(),W1=0,WM=1,Ha=0,q1=!1,lm=9;function y1(n,e,t=0){let i=e==="spike";xi=(i?.085:.075)*n,wc=(i?.2:.17)*n,nm=(i?1.75:1.35)*n,Mc=(i?1.9:1.1)*n,im=(i?1:.8)*n,Es=0,om.copy(ze.position),H1.copy(vt),lm=0,q1=i,Ha=t,W1=(i?t**2.4:.45*t**2)*WM,Br.v=(i?.4:.34)*n,i?(pn.pitch.v-=6.4*n,pn.roll.v+=3.2*n,pn.yaw.v+=2.9*n,pn.y.v-=1.3*n,pn.z.v-=1.8*n,ju[1].v+=5*n):(pn.y.v-=2.9*n,pn.pitch.v-=4.2*n,pn.roll.v+=gr(-1.6,1.6),pn.z.v+=2.1*n,ju[0].v-=6.5*n,ju[1].v-=6.5*n);try{navigator.vibrate?.(i?[35,20,25]:[45,15,20])}catch{}}function wm(n){if(we){KM(n||{spike:"A",set:"E",dig:"D"}[Ke[et].act]);return}Ki=on=null,De="dead",ai=-.75,Lt=0,Fs=0,$t.set(0,-Mr,0),Ot.zone=!1;let e=Gv(rt,n||{spike:"A",set:"E",dig:"D"}[Ke[et].act]);Ne.cue(""),Ne.ground(rt),e||(Sm=!0)}function qM(){Ki=null,De="dead",ai=-.95,Lt=0,vt.addScaledVector($t,ut),vt.y=-vt.y*.55,vt.x*=.7,vt.z*=.7,$t.set(0,-Mr,0),Vt.bounce(1),Vt.crowd(1);let n=Vv(rt);z1=rt.pts,Ne.cue(""),Ne.point(rt,n)}function jM(){let n=on;if(on=null,N1(n.k,ze.position),we&&n.kind==="net"&&Ke[(et+5)%6].who==="him"){vt.set(vt.x*.1,-.4,-.55),ze.position.z=Fa-Gt*1.1,ze.position.y=Math.min(ze.position.y,_s-.12),$n.hit(ze.position,.34),Vt.net(1),De="dead",ai=-99,$t.set(0,-Mr,0);return}if(n.kind==="net"){vt.set(vt.x*.1,-.4,(ze.position.z>Fa,1*.55)),ze.position.z=Fa+Gt*1.1,ze.position.y=Math.min(ze.position.y,_s-.12),$n.hit(ze.position,.34),Vt.net(1),Ne.miss("Into the net"),wm("A");return}$n.hit(ze.position,.13),Vt.net(.45),Ne.tape(),Cn.copy(ze.position),Cn.y=Math.max(Cn.y,_s+Gt),ut=0,Ge=n.d||gr(.72,.86),we&&Ke[et].who==="him"&&Am(Ge+we.w.rtt),$t.set(0,-Mr,0),vt.copy(rn).sub(Cn).divideScalar(Ge).addScaledVector($t,-.5*Ge),qa*=.3,fr=Math.round(vt.length()*3.6)}var Sm=!1,yr=()=>performance.now()/1e3,zr=n=>Math.round(n*1e3)/1e3,qn=null,kr=null,Pc=!1,ol=!1,yc=null,Wf=!1,zs=n=>qn?.tx({n:we?.n,...n}),x1=n=>String(n||"").replace(/[^\p{L}\p{N} .'_-]/gu,"").slice(0,14),_i=()=>{let n=kr?.seat||0;return[x1(kr?.names[n])||"You",x1(kr?.names[1-n])||"Opponent"]},Vu=(n,e,t)=>Array.isArray(n)&&n.length===e&&n.every(i=>Number.isFinite(i)&&Math.abs(i)<=t),XM=n=>n.k==="c"||["spike","set","dig"].includes(n.act)&&[0,1,2,3,4,5].includes(n.i)&&n.d>=.2&&n.d<4&&n.l>=0&&n.l<1&&Vu(n.a,2,3)&&Vu(n.c,3,900)&&Vu(n.e,4,60)&&Vu(n.w,2,3)&&(!n.shot||Object.hasOwn(di,n.shot))&&Math.abs(n.cut)<=1&&(!n.net||Number.isFinite(n.net.k)&&["net","tape"].includes(n.net.kind)),Tm=()=>{rt.rally++,rt.bestRally=Math.max(rt.bestRally,rt.rally),Fs=rt.rally/2};function j1(n){let e=Ke[et],t=e.who==="me",i=t?[Hn,Gn]:[Ln,Rn],r=Math.max(0,wc),a=t?Math.max(0,xi)*.97+.68*(r>.17?r-.085:r*r/.34):0;on?.kind==="tape"&&(on.d=gr(.72,.86)),zs({k:"h",act:n,i:(et+3)%6,d:zr(Ge),l:zr(a),a:i.map(zr),c:[-$t.x,$t.y,-$t.z].map(zr),e:[zr(qa),-zr(da.x),zr(da.y),-zr(da.z)],shot:n==="spike"?dr:0,cut:-Dc,w:Wn.me.map(zr),net:on?{k:zr(on.k),kind:on.kind,d:on.d}:0,hard:n==="spike"&&we.kill?1:0}),t||Am(Ge+we.w.rtt)}function $M(n,e){let t=Ge-ut;we.rx.length&&!we.visto&&(we.visto=!0,we.media+=(bn(yr()-we.nom,-.04,.16)-we.media)*.3,we.due=Math.min(we.due,yr()+Math.max(.03,t/1.5)));let i=we.due-yr();return xi>0?ut+e:i<=n?Math.min(Ge,ut+n*1.7):Math.min(Ge,ut+bn(t*n/i,e*.4,n*1.7))}function Am(n){we.nom=yr()+n,we.due=we.nom+bn(we.media+.02,0,.13),we.visto=!1,we.asked=0}function _1(n,e){De="play",Tm(),Uc(nn,n),qt.mover.cut(n,0,Ke[il(et)].act,2),Nr=n==="spike"?e:null,Vt.hit(Nr==="tip"?"set":n,Nr==="roll"?.45:Nr==="cut"?.75:.92,!1)}function YM(n){et=n.i,ut=0,En=!1,Pn=null,Lt=0,we.hard=!!n.hard,Ke[et].act==="dig"&&(we.q=1);let e=Ke[et];Ge=n.d,Cn.copy(ze.position),[Wn.him[0],Wn.him[1]]=n.w,n.shot&&(ua=n.shot,Ku=n.cut),e.who==="me"?([Hn,Gn]=n.a,Xa(),ri={act:e.act,p:Rt.predict(e.act,Hn,Gn,Gt),r:Gt},rn.copy(fi(ri.p.clone()))):([Ln,Rn]=n.a,Xa(),rn.copy(qt.predict(e.act,Ln,Rn,Gt)),mr={act:e.act,p:rn.clone(),r:Gt},rn.z-=Di,Am(n.d+n.l)),Ft&&e.act==="spike"&&(rn.y+=rl),$t.set(...n.c),qa=n.e[0],da.set(n.e[1],n.e[2],n.e[3]),vt.copy(rn).sub(Cn).divideScalar(Ge).addScaledVector($t,-.5*Ge),on=n.net||null,gm=fr,fr=Math.round(vt.length()*3.6);let t=e.act==="dig"&&n.shot&&di[n.shot];e.who==="me"&&t&&!t.time&&Vt.rush(Ge),n.act!=="set"&&(Br.v=n.act==="spike"?.24:.13,Br.dir.copy(vt).normalize()),Ne.cue(e.who==="me"?e.label:"",e.who==="me"&&t&&n.shot!=="drive"&&Ft<2?t.name:"")}function ZM(){for(;;){let n=we.rx[0];if(!n)return;if(n.n!==we.n){we.rx.shift();continue}let e=De==="play"?Ke[et].who==="him"&&Lt<=0&&ut>=Ge-1e-4:De==="dead"&&ai>=.45&&we.serve!==we.seat&&ut>=Ge-.02;if(n.k==="c"){if(!e)return;we.rx.shift(),_1("set"),Lt=bc,vm.copy(ze.position),ym.copy(ze.position).add(mt(0,.085,.045))}else{if(n.act==="set"){if(!(De==="play"&&Lt>0&&Lt<=.001))return}else{if(!e)return;_1(n.act,n.shot)}we.rx.shift(),YM(n)}}}function KM(n){De="dead",ai=-99,Lt=0,on=null,Pn=null,$t.set(0,-Mr,0),rt.tot[n]["="]++,rt.hash=0,fa(),zs({k:"f",why:n}),Ne.cue("")}function JM(){let n=we.serve===we.seat;et=we.tre?n?0:3:n?2:5,ut=0,Ge=1,Lt=0,En=!0,on=Pn=null,we.free=!0,we.asked=0,we.hard=!1,we.q=1,rt.rally=0,Fs=0,n?([Hn,Gn]=Wn.me,Xa(),ri={act:"set",p:Rt.predict("set",Hn,Gn,Gt),r:Gt},vr.copy(fi(ri.p.clone())),Yo().cut(wt.act,wt.t,"set",1)):([Ln,Rn]=Wn.him,Xa(),mr={act:"set",p:qt.predict("set",Ln,Rn,Gt),r:Gt},vr.copy(mr.p),vr.z-=Di,qt.mover.cut(nn.act,nn.t,"set",1)),Ne.cue("")}function QM(){De="play",ze.position.copy(vr),qa=2,Tm(),ri.p=fi(ze.position.clone()),Uc(wt,"set"),Yo().cut("set",0,Ke[il(et)].act,2),Ls=null,Sc=1,Vt.hit("set",.5,!0),zs({k:"c"}),bm("set","me",1)}function cm(n){Ne.contro(null),De="dead",ai=-1e9,Lt=0,on=Pn=null,we.rx.length=0,fa(),Ne.cue(""),Ne.clear(),Ne.hold(n)}function X1(n){we.n=n.n,we.serve=n.serve,we.score=n.score,we.rx.length=0,we.over=!1,De="dead",ai=-1.25,vt.set(0,0,0),$t.set(0,-Mr,0),Lt=0,on=Pn=Ki=null,fa(),Ne.hold(""),Ne.score(we),Ne.say("+",n.serve===we.seat?"Your serve":`${_i()[1]} to serve`,n.score[0]+n.score[1]?"":"First to 7, win by two",1.9)}function e2(n){let e=kr.cfg;Ft=e.mode,$n.mode=Ft,id=Mm[Ft?1:0],Rt.run=qt.run=Ft>0,Ke=e.tre?IM:mm,we={w:qn,tre:e.tre,seat:kr.seat,rx:[],q:1,hard:!1,free:!1,due:0,nom:0,media:.02,visto:!1,cfg:e,his:null},qn.active=!0,rt=zu(3,Ft,al),rt.vs=!0,ko(),Ot.live=!0,Ot.vol=tt.vol/100,Ot.zone=!1,Or=!1,Rt.onStep=Rm,qt.onStep=(t,i)=>Vt.step(i,!1),document.activeElement?.blur(),Wn.me=[0,Ft?-.4:0],Wn.him=[0,Ft?-.4:0],Hn=Gn=Ln=Rn=0,ze.position.set(0,Gt,-Di/2-.4),Ne.duel(null),Ne.titolo(""),(document.hidden||!document.hasFocus())&&Ne.notifica(`${_i()[1]} accepted`,"The match is about to start."),Ne.play(rt),X1(n),ai=-2.95,Ne.clear(),Ne.contro(_i(),e,t=>{Vt.note(t?4:9,t?.11:.14),t||Ne.say("+",n.serve===we?.seat?"Your serve":`${_i()[1]} to serve`,"First to 7, win by two",1.6)})}function t2(n){let e=n.to===we.seat;we.n=n.n,we.serve=n.serve,we.score=n.score,we.rx.length=0,De==="play"&&(vt.addScaledVector($t,ut),$t.set(0,-Mr,0)),De="dead",ai=n.win?-1.9:-1.35,Lt=0,on=Pn=null,fa(),we.over=n.win,n.win&&zs({k:"s",tot:rt.tot,top:rt.top,best:rt.bestRally}),Ne.cue(""),Ne.score(we);let t={A:"on the attack",E:"on the set",D:"on the dig"}[n.why]||"";Ne.say(e?"#":"=",e?"Your point!":"Their point",`${e?`Error by ${_i()[1]}`:"Your error"} ${t}`,1.7)}function $1(){De="over",Ot.zone=!1,Ot.live=!1,qn.active=!1,Ne.endVs({score:we.score,seat:we.seat,names:_i(),mine:{tot:rt.tot,top:rt.top},his:we.his,best:rt.bestRally,cfg:we.cfg,resa:we.resa,fluido:iy(),solo:tt.fluido}),Ne.hold(""),!we.resa&&we.score[we.seat]>we.score[1-we.seat]&&Vt.fanfare()}async function Y1(n){if(n.place!==al&&await el(n.place),await $u(n.ball),Ft=n.mode,$n.mode=n.mode,De==="menu"||De==="over"){let e=$n.mode;Ds(1/60),Im(),Fr(1/60),$n.mode=e}}async function Em(){if(Wf=!0,!yc){for(;Wf;){Wf=!1,yc=Y1(kr.cfg);try{await yc}catch(n){console.error(n),Ne.duelNote("The court did not load, try again"),yc=null;return}yc=null}qn&&ol&&!document.hidden&&qn.tx({k:"ok"})}}function n2(n){if(n.k==="room"){let e=1-n.seat,t=kr,i=n.on[e],r=i&&n.ready[e];kr=n,!we&&!Pc&&n.phase==="lobby"&&(r&&!t?.ready[e]?M1(1):i&&!t?.on[e]?M1(0):!i&&t?.on[e]&&Ne.titolo("")),Ne.duelRoom(n,_i(),Pc),we&&De==="over"&&Ne.rematch(n,_i()),ol&&!n.ready[n.seat]&&(n.phase!=="end"||we?.bis)&&Em();return}if(n.k==="go"){if(!kr)return;!we||we.over||De==="over"?e2(n):X1(n);return}if(n.k==="no"){let e={vuota:"This invite has expired: ask for a new one",piena:"The match has already started with another player",doppia:"The challenge is open in another tab"}[n.why];qn=null,we&&Cm(),Ne.duel({guest:!0,dead:e});return}if(n.k==="bye"){we&&De==="over"&&Ne.rematch(null,_i());return}if(!we){n.k==="giu"&&Ne.duelNote("Cannot connect, trying again\u2026");return}n.k==="giu"?De!=="over"&&cm("Connection lost, reconnecting"):n.k==="wait"?De!=="over"&&cm(n.who===we.seat?"Resuming the match":n.off?`${_i()[1]} disconnected, waiting for them to return`:`${_i()[1]} paused the match`):n.k==="c"||n.k==="h"?XM(n)&&we.rx.length<12?we.rx.push(n):window.SCARTO=n:n.k==="p"?t2(n):n.k==="via"?(De!=="over"&&(we.resa=!0,$1()),Ne.rematch(null,_i())):n.k==="s"&&(we.his=n,De==="over"&&Ne.hisStats(n))}function M1(n){let e=_i()[1]==="Opponent"?"Your opponent":_i()[1],t=n?`${e} accepted`:`${e} is here`;(n?[5,7,9]:[3,5]).forEach((i,r)=>setTimeout(()=>Vt.note(i,.13),r*130));try{navigator.vibrate?.(n?[60,60,60,60,140]:[60])}catch{}Ne.titolo(t),(document.hidden||!document.hasFocus())&&Ne.notifica(t,n?"Come back to the game: it starts as soon as you return.":"They are about to accept the challenge.")}function i2(){document.hidden?(qn.tx({k:"away"}),we&&De!=="over"&&cm("")):(qn.nudge(),we&&(Ot.live=De!=="over"),ol&&(De!=="over"||we?.bis)&&Em())}function r2({code:n,guest:e,name:t,tre:i}){Pc=!!e,ol=!e;let r=n||n1();return qn?.close(),qn=a1(r,()=>({n:tt.nome||"",host:!Pc,cfg:{mode:tt.mode,tre:tt.tre,place:tt.place,ball:tt.ball}}),n2),r1(r)}function a2(){ko(),ol=!0,qn?.tx({k:"nome",n:tt.nome||""}),Em()}function s2(){la(tt),qn&&!Pc&&!we&&qn.tx({k:"cfg",cfg:{mode:tt.mode,tre:tt.tre,place:tt.place,ball:tt.ball}})}function o2(){we&&(we.bis=!0,qn?.tx({k:"ok"}))}async function Cm(){let n=we;qn?.bye(),qn=kr=null,ol=!1,we=null,Ne.contro(null),Ne.titolo(""),Ke=mm,location.hash.startsWith("#match")&&history.replaceState(null,"",location.pathname+location.search),Ne.hold(""),Ne.duel(null),(n||al!==tt.place||Hu!==tt.ball||$n.mode!==tt.mode)&&(De="menu",Ot.live=!1,fa(),Lm(),zc(),Ne.menu(!1),Xn=Ga=0,await Y1(tt).catch(()=>{}))}function l2(){Sm=!1,De="over",Ot.zone=!1,Ot.live=!1;let n=Xv(tt,rt);Ne.end(rt,n),n.promo&&Vt.fanfare()}var c2=()=>Dc,h2=()=>Ke[et].act==="dig"?fr:gm;function b1(){let n=Ke[et];Uc(nn,n.act),qt.mover.cut(n.act,0,Ke[il(et)].act,2),Nr=n.act==="spike"?ua:null,Vt.hit(Nr==="tip"?"set":n.act,Nr==="roll"?.45:Nr==="cut"?.75:.92,!1),bm(n.act,"him")}var xc=mt();function u2(n){let e=Ke[et],t=De==="play"&&e.who==="me"&&!En&&!Pn&&Lt<=0&&Ge-ut<.8&&!NM();t&&(Xe.toScreen(rn,xc),Ne.at(xc.x,xc.y)),Ne.marker(t?{x:xc.x,y:xc.y,left:Ge-ut,win:Zo(e.act,0)}:null,n)}var d2=()=>De!=="play",Va=mt(0,-9,0),w1=mt(),S1=mt(),qf=0,jf=mt(),da=mt(1,.2,0).normalize(),_c=mt(),qa=3,Xf=0,Sc=0,$f=0,Wo=(n,e)=>({x:0,v:0,k:(2*Math.PI*n)**2,c:2*e*2*Math.PI*n}),pn={y:Wo(4.2,.72),pitch:Wo(4.6,.7),roll:Wo(4,.72),yaw:Wo(4.4,.72),x:Wo(3.6,.8),z:Wo(3.4,.75)},Pi=matchMedia("(prefers-reduced-motion: reduce)").matches?.25:1;function Rm(n,e){pn.y.v-=.14*e,pn.pitch.v-=.05*e,pn.roll.v+=n*.06*e,Vt.step(e,!0)}var qo=(n,e,t,i)=>Math.sin(Rs*n*.09+i)*.6+Math.sin(Rs*e*.09+i*2.1)*.4;function p2(n,e,t,i){let r=De==="play"&&Ke[et].who==="me"&&t==="spike"&&!En&&Lt<=0;Lc&&r&&!Pn&&(Ko=Math.min(1,Ko+e/GM));let a=r&&(Lc||Pn)?St(Pn?Pn.p:Ko,0,1):0;Ps+=(a-Ps)*(1-Math.exp(-e*(a>Ps?14:9)));let s=Ps*(1-St(-i,-.16,-.02));if(s<.002)return n;let o=(c,l,h,u)=>{let d=Math.hypot(n[c]+=l*s,n[c+1]+=h*s,n[c+2]+=u*s);n[c]/=d,n[c+1]/=d,n[c+2]/=d};return t==="spike"&&(n[0]+=.05*s,n[1]-=8*s,n[3]-=1*s,n[4]-=2*s,o(9,.26,.3,0),o(12,.16,.22,0),o(19,.05,.1,-.06),o(22,0,.04,-.16)),n}function T1(n,e,t,i){let r=St(e,.4,.85)*St(t,.35,.95),a=i?1:.4,s=Math.sin(Rs*4.2+i);return n[0]+=r*(.018+.006*a*s),n[5]+=r*.09*a*Math.sin(Rs*1.9+i),n[1]+=r*(3+.7*a*Math.sin(Rs*4.2+i+.8)),n[2]+=r*1.2*a*Math.sin(Rs*1.9+i+.5),n}function A1(n,e,t,i){if(!e||t.act!=="spike"||t.t>.5)return n;let r=St(t.t,0,.07)*(1-St(t.t,.2,.5));return e==="topspin"?(n[27]-=34*r,n[25]+=10*r,n[1]+=5*r):e==="cut"?(n[26]+=i*38*r,n[27]-=18*r,n[4]+=i*9*r):e==="roll"?n[27]-=22*r:e==="tip"&&(n[27]+=10*r,n[28]=Math.max(.1,n[28]-.1*r)),n}function f2(n,e,t){if(e!=="spike"||!di[ua].time||t>.6)return n;let i=St(.6-t,0,.28)*(ua==="tip"?1:.6);return n[3]*=1-.6*i,n[4]*=1-.7*i,n[1]+=3*i,n}var E1=(n,e,t)=>n+Qt.clamp(e-n,-9*t,14*t);function Ds(n){let e=n;xi>0?(xi-=n,e=n*.03):wc>0&&(wc-=n,e=n*Qt.lerp(1,.32,bn(wc/.17,0,1)));let t=(_,D)=>_&&D<.34?_==="tip"?.45:_==="roll"?.72:1:1;we&&ZM(),Rs+=e,nn.t+=e*t(Nr,nn.t),wt.t+=e*t(Ls,wt.t);{let _=rt.zone&&De==="play"?1:0;Wa+=(_-Wa)*(1-Math.exp(-n*(_?2.2:5))),Wa<.002&&(Wa=0),Ac.zone=Mi.zone=Xe.zone=Wa,_&&(am-=n)<=0&&(am=1.05,Vt.heart())}if(De==="play"&&Lt>0){Lt-=e;let _=1-Math.max(0,Lt)/bc;ze.position.lerpVectors(vm,ym,_*_),ze.position.y-=Math.sin(Math.min(1,_*2)*Math.PI)*.018,Lt<=0&&we&&Ke[et].who==="him"?Lt=5e-4:Lt<=0&&(qa=.8,F1((et+1)%6,ze.position.clone(),em),em=1,we&&j1("set"))}else if(De==="play"){let _=Ke[et],D=we&&_.who==="him";D?ut=$M(n,e):ut+=e*(Pn?Pn.rate:1);let k=(_.act==="dig"?.045:.12)/Math.hypot(vt.x+$t.x*Ge,vt.y+$t.y*Ge,vt.z);N1(D&&ut>=Ge?Ge+k*(1-Math.exp(-Math.max(0,yr()-we.due)/k)):ut<=Ge?ut:_.who==="me"?Ge+k*(1-Math.exp((Ge-ut)/k)):Ge,jf),ze.position.copy(jf),on&&ut>=on.k?jM():(_.who==="me"&&!En&&ut>Ge&&(ri.p.copy(fi(jf.clone())),ri.p.y-=Xn),Pn&&ut>=Ge?(ut=Ge,ze.position.copy(rn),G1(Pn.p,Pn.err)):D?yr()-Math.max(we.due,we.asked||0)>3.5&&(we.asked=yr(),zs({k:"x"})):_.who==="him"&&ut>=Ge?(ze.position.copy(rn),Ki?qM():b1()):_.who==="me"&&!En&&ut>Ge+Zo(_.act,1)&&(En=!0,Uc(wt,_.act),wt.t=ut-Ge,Ne.miss("You missed it"),Vt.swing(),Cn.copy(ze.position),vt.addScaledVector($t,ut),ut=0,wm()))}else if(De==="dead")if(ai+=e,ai<.45&&ai-e<=.45)vt.y-=Mr*e,ze.position.addScaledVector(vt,e),ze.position.y<Gt&&(ze.position.y=Gt,vt.y<-.6&&Vt.bounce(Math.min(1,-vt.y/6)),Ec?(vt.y*=-.16,vt.x*=.35,vt.z*=.35):(vt.y*=-.62,vt.x*=.8,vt.z*=.8));else{if(we?.over){$1();return}if(Sm){l2();return}ai-e<.45&&(Ne.clear(),B1()),ut+=e;let _=Math.min(1,ut/Ge),D=_<.35?0:(_-.35)/.65;ze.position.set(vr.x,vr.y,vr.z);let k=1.08;_<.35?ze.position.y=k:ze.position.y=k+(vr.y-k)*D+4*.55*D*(1-D);let R=we&&we.serve===we.seat;ze.position.z+=(R?-.1:.1)*(1-D),we?_>=1&&R?QM():ut>Ge+4&&yr()-(we.asked||0)>4&&(we.asked=yr(),zs({k:"x"})):_>=1&&(De="play",ze.position.copy(vr),qa=2,b1())}else De==="menu"&&ze.position.set(0,1.05,-Di+.32);ze.rotateOnWorldAxis(da,e*qa),Br.v*=Math.exp(-e*26),_M(),Wu.copy(vt),De==="play"&&Wu.addScaledVector($t,ut),bM(Wu.length()),tl.position.set(ze.position.x,.006,ze.position.z),tl.material.opacity=xr?0:Qt.clamp(1-ze.position.y/4,.15,1),$n.update(e),Mi.tick(e),kM(e);let i="set",r=9,a="spike",s=9;if(De==="play"){if([i,r]=g1("him"),[a,s]=g1("me"),Ke[et].who==="me"&&En&&Lt>0)s=9;else if(Ke[et].who==="me"&&!En){let _=a==="spike"?.035:.012;s<_&&(s=_*Math.exp((s-_)/_*.5))}}else De==="dead"&&ai>=.45&&(we&&we.serve===we.seat?(a="set",s=Math.max(.001,Ge-ut)):r=Math.max(.001,Ge-ut));if(De==="play"&&Lt>0)if(Ke[et].who==="him"){let _=il(et);i=Ke[_].act,r=9}else a=Ke[il(et)].act,s=9;qt.feet(e,nn.act,nn.t,nn.id,i,r,"n"+rm+i+(De==="dead"),Ln,Rn);{let _=f1(nn,i,r),D=f1(wt,a,s);Xn>.05&&D<=.05&&Rm(1,1.5),Ga>.05&&_<=.05&&Vt.step(1,!1),Ga=_,Xn=D,ja.position.y=Ga,Us.position.y=Xn,qt.air=St(Ga,.02,rl*.75),Rt.air=St(Xn,.02,rl*.75)}_c.copy(ze.position),_c.z+=Di,_c.y-=Ga;let o=Math.max(mr&&i===mr.act&&r<9?gf(i,0,r):0,nn.act&&nn.t<.2?1-St(nn.t,nn.act==="set"?bc:0,nn.act==="set"?.18:.11):0);Xf=E1(Xf,o,e);let c=mr?{...mr,p:nn.t<.2&&Lt>0&&Ke[et].who==="him"?_c:mr.p}:null;qt.pose(m1(A1(f2(T1(qt.mover.update(e,nn.act,nn.t,i,r),nn.t,r,1.3),i,r),Nr,nn,Ku),nn,i,r),e,_c,c,Xf);let l=Math.max(ri&&a===ri.act&&(!En||De==="dead"&&we&&ai>=.45)&&s<9?gf(a,0,s):0,wt.t<.2?1-St(wt.t,wt.act==="set"?bc:0,wt.act==="set"?.2:.11):0);Sc=E1(Sc,l,e),Rt.feet(e,wt.act,wt.t,wt.id,a,s,"m"+rm+a+(De==="dead"),Hn,Gn);let h=T1(Yo().update(e,wt.act,wt.t,a,s),wt.t,s,0),u=fi(ze.position.clone());u.y-=Xn,p2(h,e,a,s),A1(h,Ls,wt,Dc),m1(h,wt,a,s),Rt.pose(h,e,u,ri?{...ri,p:Lt>0&&Ke[et].who==="me"?u:ri.p}:null,Sc);for(let[_,D]of[[0,"L"],[1,"R"]]){let k=ju[_],R=n/4;for(let H=0;H<4;H++)k.v+=(-7100*k.x-58*k.v)*R*(xi>0?.12:1),k.x+=k.v*R*(xi>0?.12:1);Rt.side[D].arm.jolt=k.x}PM(),CM(Rt,pi),pi.y+=Xn;{let _=-Math.sin(Rt.face),D=-Math.cos(Rt.face),k=-9;for(let H of nl)k=Math.max(k,(H.shoulder.x-pi.x)*_+(H.shoulder.z-pi.z)*D+Math.max(0,H.shoulder.y-pi.y+.17)*.6);k+=RM;let R=.5*(k+Math.sqrt(k*k+.0016));pi.x+=_*R,pi.z+=D*R}sl.position.set(pi.x,pi.y+.02,pi.z+.17);for(let _ in pn){let D=pn[_],k=4,R=e/k;for(let H=0;H<k;H++)D.v+=(-D.k*D.x-D.c*D.v)*R,D.x+=D.v*R}let d=ze.position.x-pi.x,p=ze.position.y-pi.y,m=Math.max(.8,pi.z-ze.position.z),v=De==="play"&&Ke[et].who==="me",f=v&&Ke[et].act==="dig"&&!En?St(-(Ge-ut),-.45,-.12):wt.act==="dig"&&wt.t<.5?1-St(wt.t,.25,.5):0,g=De==="menu"?-.03:bn(Math.atan2(p,m)*.34-.05,-.26,.36);g+=(-.2-g)*f;let y=v&&wt.act==="set"&&Lt>0||v&&Ke[et].act==="set"&&!En?St(-(Ge-ut),-.65,-.15):wt.act==="set"&&wt.t<.3?1-St(wt.t,.1,.3):0;g+=(.16-g)*y;{let _=we?.tre&&v&&!En&&Ke[(et+5)%6].who==="me"&&Lt<=0?St(Ge-ut,.1,.34):0;$f+=(_-$f)*(1-Math.exp(-e*9)),g+=(bn(Math.atan2(p,m)*.62,-.1,.62)-g)*$f}Zu+=(f-Zu)*(1-Math.exp(-e*9)),Vf+=(g-Vf)*(1-Math.exp(-e*8)),Gf+=(bn((-Math.atan2(d,m)-Rt.face)*(v&&Ke[et].act==="spike"?.62:.42),-.36,.36)-(h[3]+h[4])*.0035-Gf)*(1-Math.exp(-e*8));let x=St(Rt.hip.distanceTo(w1)/Math.max(e,.001),.6,2.2);w1.copy(Rt.hip),qf+=(x-qf)*(1-Math.exp(-e*7));let b=Pi*(9e-4+.0016*qf),I=new xn().setFromQuaternion(Rt.W[2],"YXZ");{let _=Math.max(1-St(wt.t,.2,.45),v&&!En?St(-(Ge-ut),-.4,-.15):0),D=Va.distanceTo(pi)>.6,k=-Rt.hip.x,R=-Rt.hip.z;As.w&&Math.hypot(k-As.x,R-As.z)<.5&&(Va.x+=k-As.x,Va.z+=R-As.z,Va.y+=Xn-As.y),As.set(k,Xn,R,1),Va.lerp(pi,D?1:1-Math.exp(-e*Qt.lerp(11,60,_)))}Ui.position.set(Va.x+pn.x.x*Pi+qo(17,29,43,1)*b*.8,Va.y+pn.y.x*Pi+qo(19,31,47,2)*b*.9,Va.z+pn.z.x*Pi+qo(15,27,41,3)*b*.6),Ui.rotation.set(Vf+pn.pitch.x*Pi+qo(21,33,52,4)*b,Rt.face+Gf+pn.yaw.x*Pi+qo(18,31,49,5)*b,-I.z*.45*Pi+pn.roll.x*Pi+qo(16,28,45,6)*b*1.2),xi<=0&&(nm*=Math.exp(-n*6.2),Mc*=Math.exp(-n*Qt.lerp(9,4.6,Ha)),Mc<.06&&(Mc=0)),im*=Math.exp(-n*(xi>0?1:9)),Es+=n,Xe.kick=1-bn(.115*nm*Pi,0,.205)+.075*Ps*Pi,Xe.hit=im*Pi,Xe.freeze=xi>0;{let _=W1*Pi,D=Es/.6;Xe.toScreen(om,v1,ha),Xe.rings[0].set(ha.x,ha.y,.19+(.45+.85*_)*(1-Math.exp(-Es*4.2)),D<1?_*St(Es,0,.07)*(1-D)**1.4:0),xi<=0&&(lm+=e),[.035,.08,.14].forEach((k,R)=>{let H=lm-k,X=Xe.rings[R+1];if(!q1||_<=0||H<=0||H>.46){X.w=0;return}Hf.copy(om).addScaledVector(H1,k);let Y=Hf.distanceTo(Ui.position);Xe.toScreen(Hf,v1,ha),X.set(ha.x,ha.y,(Gt*1.35+.5*(1-Math.exp(-H*6)))/Math.max(.5,Y),_*.95*St(H,0,.08)*(1-H/.46)**1.4)}),Xe.flutter.value.set(.0075*_*Math.exp(-Es*5.5),Es)}Xe.rush=(xr?1:.6)*Pi*(.045+.06*Ha)*Mc,Xe.toScreen(ja.position.clone().setY(1.3),S1,Xe.focus);let E=wt.act!=="set"&&!d2()?(.45+1.05*Ha)*(1-St(wt.t,.1+.08*Ha,.34+.16*Ha)):0,V=v&&!En&&Ke[et].act==="spike"?St(-(Ge-ut),-.15,-.03)*(.35+.95*Ps):0;{let _=ze.position.distanceTo(Ui.position);Xe.toScreen(ze.position,S1,ha),Xe.keep.set(ha.x,ha.y,Gt/Math.max(.3,_)*1.25,xi>0?1:0),Xe.him.copy(ni.him)}Xe.shutter=.04*Math.max(E,V),Xe.cap=xi>0?.05+.09*Ha:V>E?.08+.12*Ps:.07+.33*Ha,Xe.ball.set(ze.position.x,ze.position.y,ze.position.z,Gt*(1-Br.v*.3)),[[qt,1],[Rt,-1]].forEach(([_,D],k)=>["L","R"].forEach((R,H)=>{let X=_.side[R].foot.p;ni.feet[k*2+H].set(X.x*D,X.y+(_.side[R].foot.lift||0)+(k?Ga:Xn)*1,X.z*D-(k?0:Di),.17)})),Xe.cull.length||Xe.cull.push({o:qt.root,s:new Bn(mt(),1.5)},{o:Rt.root,s:new Bn(mt(),.86)}),Xe.cull[0].s.center.set(qt.hip.x,1.1+Ga,qt.hip.z-Di),Xe.cull[1].s.center.set(-Rt.hip.x,.72+Xn,-Rt.hip.z),ni.him.set(qt.hip.x,0,qt.hip.z-Di,Tc),ni.ball.set(ze.position.x,ze.position.y,ze.position.z,Gt),u2(n)}var _r=null,hm=0,rd=null,pa=[],ll=new Set;function m2(){for(let o of["Down","Up","Left","Right"])if(ll.has("Arrow"+o))return o.toLowerCase();let n=performance.now(),e=pa.findIndex(o=>n-o[0]<140),t=pa.at(-1),i=pa[Math.max(0,e-1)];if(pa=[],!t||e<0)return null;let r=t[1]-i[1],a=t[2]-i[2],s=Math.min(innerWidth,innerHeight)*.055;return Math.hypot(r,a)<Math.max(20,s)?null:Math.abs(r)>Math.abs(a)*1.1?r<0?"left":"right":a<0?"up":"down"}addEventListener("contextmenu",n=>n.preventDefault());var Lm=()=>{_r=null,gi=[0,0]},fn=null,C1=(n,e)=>{let t=n/(fn?44:70),i=-e/(fn?44:70),r=Math.hypot(t,i);return r<.2?[0,0]:[t/Math.max(1,r),i/Math.max(1,r)]},zc=()=>{fn=null,gi=[0,0],Ne.stick(null)};addEventListener("pointerdown",n=>{if(De==="visit"){if(n.target.closest("button,.ui")||n.button)return;if(n.pointerType==="touch"&&!fn&&n.clientX<innerWidth*.42){fn={id:n.pointerId,o:[n.clientX,n.clientY]},Ne.stick(fn.o,fn.o);return}Zi={id:n.pointerId,x:n.clientX,y:n.clientY};return}if(!(De==="menu"||De==="over"||Or||n.target.closest("button,.ui")||n.button)){if(n.pointerType==="touch"&&!fn&&n.clientX<innerWidth*.42){fn={id:n.pointerId,o:[n.clientX,n.clientY]},Ne.stick(fn.o,fn.o);return}_r===null&&(rd=n.pointerId,_r=n.clientX,hm=n.clientY,pa=[[performance.now(),_r,hm]],O1())}});addEventListener("pointermove",n=>{if(fn&&n.pointerId===fn.id){gi=C1(n.clientX-fn.o[0],n.clientY-fn.o[1]),Ne.stick(fn.o,[n.clientX,n.clientY]);return}if(Zi&&n.pointerId===Zi.id){let e=2.6/Math.min(innerWidth,innerHeight);Wt.yaw-=(n.clientX-Zi.x)*e,Wt.pitch=bn(Wt.pitch-(n.clientY-Zi.y)*e,-1.2,1.25),Zi.x=n.clientX,Zi.y=n.clientY;return}_r===null||n.pointerId!==rd||(pa.push([performance.now(),n.clientX,n.clientY]),pa.length>40&&pa.shift(),n.pointerType!=="touch"&&(gi=C1(n.clientX-_r,n.clientY-hm)),Math.abs(n.clientX-_r)>42&&(Rc=Math.sign(n.clientX-_r)))});addEventListener("pointerup",n=>{if(Zi?.id===n.pointerId){Zi=null;return}if(fn&&n.pointerId===fn.id){zc();return}n.pointerId===rd&&_r!==null&&(pa.push([performance.now(),n.clientX,n.clientY]),_r=null,fn||(gi=[0,0]),k1())});addEventListener("pointercancel",n=>{Zi?.id===n.pointerId&&(Zi=null),fn&&n.pointerId===fn.id?zc():n.pointerId===rd&&(_r=null,fn||(gi=[0,0]),fa())});var cl=new Set,um={KeyW:[0,1],KeyS:[0,-1],KeyA:[-1,0],KeyD:[1,0]},Z1=()=>{let n=0,e=0;for(let i of cl)n+=um[i][0],e+=um[i][1];let t=Math.hypot(n,e)||1;gi=[n/t,e/t]};for(let n of["keydown","keyup"])addEventListener(n,e=>{K1=e.shiftKey});addEventListener("keydown",n=>{um[n.code]&&(cl.add(n.code),Z1())});addEventListener("keyup",n=>{cl.delete(n.code)&&Z1()});addEventListener("blur",()=>{cl.clear(),ll.clear(),Lm(),fa()});addEventListener("keydown",n=>{if(n.code==="Space"&&De==="visit"){n.preventDefault(),n.repeat||Wt.jump();return}n.code==="Space"&&n.target.tagName!=="INPUT"&&(n.preventDefault(),n.repeat||((De==="menu"||De==="over")&&ad&&!Or&&!we&&!Ne.panel()&&n.target.tagName!=="INPUT"?De==="menu"?Ne.start():Pm():Or||O1())),n.code.startsWith("Arrow")&&(ll.add(n.code),n.preventDefault()),n.code==="ArrowLeft"&&(Rc=-1),n.code==="ArrowRight"&&(Rc=1),n.code==="Escape"&&!Ne.panel()&&(Or?ny():Fc())});addEventListener("keyup",n=>{n.code==="Space"&&k1(),ll.delete(n.code)});var ad=!1;function Pm(){ad&&(ko(),Ot.live=!0,Ot.vol=tt.vol/100,Ot.zone=!1,Or=!1,Rt.onStep=Rm,qt.onStep=(n,e)=>Vt.step(e,!1),document.activeElement?.blur(),VM())}function g2(n){xr=n,mn.castShadow=xr,Ac.fine=xr,Jo(),mM("q").textContent="Quality: "+(xr?"high":"fast")}var K1=!1,Zi=null,Yf=0,J1=1,Q1=n=>{for(let e of[ja,Us,nd,ze,sl,tl])e.visible=!n;if(n)for(let e of Cc)e.visible=!1};async function ey(){await bf().catch(()=>{}),en.relief.value=xr?1:0,en.ampio.value=(matchMedia("(pointer:coarse)").matches,1),Ac.vicino=!0,mi==="palestra"?Wt.gym():(await Wt.load(mi,si,$o),Wt.place(Mi.cfg)),ko(),Vt.passi(),Ot.live=!0,Ot.vol=tt.vol/100,Ot.zone=!1,De="visit",Or=!1,Q1(!0);let n=mi!=="palestra";Wt.group.visible=n,Mi.walls=!n,$n.mode=1,Wa=0,Ac.zone=Mi.zone=Xe.zone=0,J1=Xe.dof,Xe.dof=0;for(let e of ni.feet)e.set(0,-9,-900,.16);ni.him.set(0,0,-900,1.78),ni.ball.set(0,-9,-900,.1),Xe.him.copy(ni.him),Xe.rig=null,Object.assign(Xe,{shutter:0,rush:0,hit:0,kick:1.22,freeze:!1});for(let e of Xe.rings)e.w=0;Xe.keep.w=0,Wt.go(0),Ne.visit(Wt.spots.map(e=>e.name),e=>Wt.go(e),()=>Wt.jump()),document.activeElement?.blur()}function ty(){De="menu",Ac.vicino=!1,en.relief.value=0,Xe.kick=1,Q1(!1),Wt.group.visible=!1,Mi.walls=!0,$n.mode=tt.mode,Xe.dof=J1,Xe.rig=nl,Ot.live=!1,Zi=null,gi=[0,0],cl.clear(),zc(),Ne.menu(!1),Ds(1/60)}function dm(n){$n.update(n),Mi.tick(n);let e=ll,t=(e.has("ArrowLeft")?1:0)-(e.has("ArrowRight")?1:0),i=(e.has("ArrowUp")?1:0)-(e.has("ArrowDown")?1:0);Wt.yaw+=t*1.7*n,Wt.pitch=bn(Wt.pitch+i*1.2*n,-1.2,1.25);let r=Wt.update(n,gi[0],gi[1],K1);Yf+=r,Wt.atterrato&&(Wt.atterrato=!1,Vt.step(1,!0,Wt.sotto())),Yf>.78&&(Yf=0,Vt.step(.7,!0,Wt.sotto())),Wt.eye(Ui.position),Ui.rotation.set(Wt.pitch,Wt.yaw,0)}function Fc(){if(De==="visit"){ty();return}if(we){yr()-(we.esc||-9)<3?Cm():(we.esc=yr(),Ne.note("Press again to leave the match"));return}De!=="play"&&De!=="dead"||(Or=!0,fa(),Lm(),zc(),Ot.zone=!1,Ot.live=!1,Ne.menu(!0))}function ny(){Or=!1,Ot.live=!0,document.activeElement?.blur(),document.body.className="play"+(rt.zone?" zone":""),Ot.zone=!!rt.zone}var Ne=Qv({save:tt,go:Pm,resume:ny,pause:Fc,onCat:()=>la(tt),onVisit:()=>ey(),duel:{can:Bf,open:r2,accept:a2,change:s2,leave:()=>Cm(),again:o2},onPick:async(n,e)=>{n==="mode"?(tt.mode=e,la(tt),$n.mode=e):n==="place"?(await el(e),tt.place=e,la(tt)):(await $u(e),tt.ball=e,la(tt)),ad&&(Ds(1/60),n!=="mode"&&Im(),Fr(1/60))},audio:n=>{tt.vol=n,la(tt),Ot.vol=n/100},toggles:{q:()=>(Xe.scale=1,Cs=0,g2(!xr),"Quality: "+(xr?"high":"fast")),lens:()=>(Xe.wide=!Xe.wide,Jo(),"Lens: "+(Xe.wide?"action cam":"standard"))}});document.addEventListener("visibilitychange",()=>{if(!mc){if(qn){i2(),document.hidden&&we&&Ot.sleep();return}document.hidden?(De==="visit"?(cl.clear(),ll.clear(),gi=[0,0]):Fc(),Ot.sleep()):De==="visit"&&(Ot.live=!0)}});function Im(){let n=[];Pt.traverse(e=>{(e.isMesh||e.isGroup)&&(n.push([e,e.visible,e.frustumCulled]),e.visible=!0,e.frustumCulled=!1)}),Xe.warm=!0,Fr(1/60),Fr(1/60),Xe.warm=!1;for(let[e,t,i]of n)e.visible=t,e.frustumCulled=i}var Zf=performance.now(),Xu=!1,Cs=0,R1=0,jo=[],pr={n:0,s:0,k:0,di:null},iy=()=>pr.n>300?{fps:Math.round(pr.n/pr.s),salti:Math.round(pr.k/pr.s*60)}:null;function v2(n){let e=we||"solo";if(pr.di!==e){let t=pr.di==="solo"&&iy();t&&(tt.fluido=t),Object.assign(pr,{n:0,s:0,k:0,di:e})}pr.n++,pr.s+=n,n>.025&&pr.k++}function pm(n){let e=(n-Zf)/1e3,t=Math.min(.05,e);if(Zf=n,(De==="menu"||De==="over")&&e<.08&&!Xu){Zf=n-e*1e3,requestAnimationFrame(pm);return}if(De==="visit"&&!Xu)dm(t),Fr(t);else if(!Xu&&!Or&&!Ne.busy&&nl.length&&(De==="play"&&e<.5&&v2(e),Ds(t),Fr(t),De==="play"&&e<.25&&Cs<3&&(jo.push(e),jo.length>=150&&Ke[et].who==="him"&&Ke[et].act!=="dig"))){jo.sort((r,a)=>r-a);let i=jo[jo.length>>1];jo.length=0,Cs&&Math.abs(i-R1)<.0012?(Cs=9,Xe.scale=1,Jo()):i>.025&&Cs<2&&(Cs++,R1=i,Xe.scale*=.86,Jo())}requestAnimationFrame(pm)}var y2=async()=>{await $u(tt.ball).catch(()=>(tt.ball="riviera",$u("riviera"))),await el(tt.place).catch(()=>(tt.place="palestra",el("palestra"))),$n.mode=tt.mode},Kf=0,Jf=n=>n.then(e=>(Kf++,window.avvio?.(.42+Kf*.15,["","Pumping up the ball","Putting up the net","Turning on the lights"][Kf]),e));window.avvio?.(.42);Promise.all([Jf(AM()),Jf(wM()),Jf(y2())]).then(async()=>{window.avvio?.(1,"Turning on the lights"),await new Promise(n=>setTimeout(n,60)),ad=!0,Ds(1/60),Im();{let n=Bf&&i1();n&&Ne.duel({guest:!0,code:n})}if(Ne.ready(),requestAnimationFrame(pm),location.hash.startsWith("#benchmark")){let n=tt.place;Xu=!0,e1({gl:si.getContext(),relief:e=>{en.relief.value=e},async play(e){await bf(),await el(e),tt.place=e,Pm();for(let t=0;t<30;t++)Ds(1/60);for(let t=0;t<4;t++)Fr(1/60)},playStep(){Ds(1/900),Fr(1/60)},stop(){De!=="menu"&&Fc()},async visit(e){await ey(),Wt.go(2);for(let t=0;t<4;t++)dm(1/60),Fr(1/60)},visitStep(){Wt.yaw+=.012,dm(1/60),Fr(1/60)},leave(){ty(),tt.place=n}},Oa.filter(e=>e.on).map(e=>[e.id,e.name]))}}).catch(n=>{console.error(n),Ne.fail("Loading failed, please reload")});si.domElement.addEventListener("webglcontextlost",n=>{if(n.preventDefault(),location.hash.startsWith("#benchmark"))return;let e=0;try{e=+sessionStorage.mia||0,sessionStorage.mia=Date.now()}catch{}Date.now()-e>45e3?(la(tt),location.reload()):(Fc(),Ne.fail("Your device ran out of graphics memory: close some apps and reopen"))});if(new URLSearchParams(location.search).get("capture")==="1"){Cs=9,tt.cat=tn.length-1,tt.runs=9;let n=0,e=document.createElement("div");e.id="endlogo",e.innerHTML=`<svg viewBox="${jt.box.join(" ")}"><path fill="#fff" fill-rule="evenodd" d="${jt.word}"/><path fill="#3dffa0" d="${jt.mark+jt.ball}"/></svg><p>The next ball is yours.</p>`,document.body.append(e),addEventListener("keydown",t=>{t.target.tagName!=="INPUT"&&(t.code==="KeyL"&&e.classList.toggle("on"),t.code==="KeyH"&&(n=(n+1)%3,document.documentElement.classList.toggle("nohud",n>0),document.documentElement.classList.toggle("noring",n>1)))})}
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
