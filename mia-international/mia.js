var Si=Uint8Array,Ns=Uint16Array,ry=Int32Array,zm=new Si([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Nm=new Si([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),ay=new Si([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Bm=function(n,e){for(var t=new Ns(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new ry(t[30]),i=1;i<30;++i)for(var a=t[i];a<t[i+1];++a)r[a]=a-t[i]<<5|i;return{b:t,r}},Om=Bm(zm,2),km=Om.b,sy=Om.r;km[28]=258,sy[258]=28;var Vm=Bm(Nm,0),oy=Vm.b,m2=Vm.r,dd=new Ns(32768);for(Dt=0;Dt<32768;++Dt)Vr=(Dt&43690)>>1|(Dt&21845)<<1,Vr=(Vr&52428)>>2|(Vr&13107)<<2,Vr=(Vr&61680)>>4|(Vr&3855)<<4,dd[Dt]=((Vr&65280)>>8|(Vr&255)<<8)>>1;var Vr,Dt,ll=(function(n,e,t){for(var i=n.length,r=0,a=new Ns(e);r<i;++r)n[r]&&++a[n[r]-1];var s=new Ns(e);for(r=1;r<e;++r)s[r]=s[r-1]+a[r-1]<<1;var o;if(t){o=new Ns(1<<e);var c=15-e;for(r=0;r<i;++r)if(n[r])for(var l=r<<4|n[r],h=e-n[r],u=s[n[r]-1]++<<h,d=u|(1<<h)-1;u<=d;++u)o[dd[u]>>c]=l}else for(o=new Ns(i),r=0;r<i;++r)n[r]&&(o[r]=dd[s[n[r]-1]++]>>15-n[r]);return o}),cl=new Si(288);for(Dt=0;Dt<144;++Dt)cl[Dt]=8;var Dt;for(Dt=144;Dt<256;++Dt)cl[Dt]=9;var Dt;for(Dt=256;Dt<280;++Dt)cl[Dt]=7;var Dt;for(Dt=280;Dt<288;++Dt)cl[Dt]=8;var Dt,Gm=new Si(32);for(Dt=0;Dt<32;++Dt)Gm[Dt]=5;var Dt;var ly=ll(cl,9,1);var cy=ll(Gm,5,1),hd=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},tr=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},ud=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},hy=function(n){return(n+7)/8|0},uy=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Si(n.subarray(e,t))};var dy=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],nr=function(n,e,t){var i=new Error(e||dy[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,nr),!t)throw i;return i},py=function(n,e,t,i){var r=n.length,a=i?i.length:0,s=r*8,o=!t,c=e.i,l=o||c!=2,h=e.f||0,u=e.p||0,d=e.b||0,p=e.l,m=e.d,v=e.m,f=e.n;if(!r||h&&!p)return o?new Si(0):t.subarray(0,e.b||0);o&&(t=new Si(r*3));var g=function(C){var w=t.length;if(C>w){var T=new Si(Math.max(w*2,C));T.set(t),t=T}};do{if(!p){h=tr(n,u,1);var y=tr(n,u+1,3);if(u+=3,y)if(y==1)p=ly,m=cy,v=9,f=5;else if(y==2){var R=tr(n,u,31)+257,k=tr(n,u+10,15)+4,_=R+tr(n,u+5,31)+1;u+=14;for(var U=new Si(_),W=new Si(19),P=0;P<k;++P)W[ay[P]]=tr(n,u+P*3,7);u+=k*3;for(var j=hd(W),$=(1<<j)-1,Z=ll(W,j,1),P=0;P<_;){var ee=Z[tr(n,u,$)];u+=ee&15;var x=ee>>4;if(x<16)U[P++]=x;else{var re=0,ue=0;for(x==16?(ue=3+tr(n,u,3),u+=2,re=U[P-1]):x==17?(ue=3+tr(n,u,7),u+=3):x==18&&(ue=11+tr(n,u,127),u+=7);ue--;)U[P++]=re}}var ae=U.subarray(0,R),de=U.subarray(R);v=hd(ae),f=hd(de),p=ll(ae,v,1),m=ll(de,f,1)}else nr(1);else{var x=hy(u)+4,b=n[x-4]|n[x-3]<<8,I=x+b;if(I>r){c&&nr(0);break}l&&g(d+b),t.set(n.subarray(x,Math.min(I,x+t.length-d)),d),e.b=d+=b,e.p=u=I*8,e.f=h;continue}if(u>s){c&&nr(0);break}}l&&g(d+131072);for(var se=(1<<v)-1,X=(1<<f)-1,J=u;;J=u){var re=p[ud(n,u)&se],me=re>>4;if(u+=re&15,u>s){c&&nr(0);break}if(re||nr(2),me<256)t[d++]=me;else if(me==256){J=u,p=null;break}else{var te=me-254;if(me>264){var P=me-257,ge=zm[P];te=tr(n,u,(1<<ge)-1)+km[P],u+=ge}var L=m[ud(n,u)&X],A=L>>4;L||nr(3),u+=L&15;var de=oy[A];if(A>3){var ge=Nm[A];de+=ud(n,u)&(1<<ge)-1,u+=ge}if(u>s){c&&nr(0);break}l&&g(d+131072);var z=d+te;if(d<de){var V=a-de,D=Math.min(de,z);for(V+d<0&&nr(3);d<D;++d)t[d]=i[V+d]}for(;d<z;++d)t[d]=t[d-de]}}e.l=p,e.p=J,e.b=d,e.f=h,p&&(h=1,e.m=v,e.d=m,e.n=f)}while(!h&&(l||d<t.length));return d!=t.length&&o?uy(t,0,d):t.subarray(0,d)};var fy=new Si(0);var my=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&nr(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},gy=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function Hm(n,e){var t=my(n),i=n.length-t-8,r=gy(n);return(i<0||r>i*1032)&&nr(6,"invalid gzip data"),py(n.subarray(t,-8),{i:2},e&&e.out||new Si(r),e&&e.dictionary)}var vy=typeof TextDecoder<"u"&&new TextDecoder,yy=0;try{vy.decode(fy,{stream:!0}),yy=1}catch{}var Oc=async n=>{if(!n.ok)throw new Error(n.url+" "+n.status);let e=new Uint8Array(await n.arrayBuffer());return(e[0]===31&&e[1]===139?Hm(e):e).slice().buffer};var qt={box:[104,114,1382,822],word:"M983.2 709.8A194.2 194.2 0 0 1 1182.1 573.8A748.3 748.3 0 0 0 1068.8 508.1L1069.0 520.0L968.0 520.0L984.7 475.0A748.3 748.3 0 0 0 867.2 447.1L762.0 831.4L883.0 827.6L914.6 711.0L983.2 709.8ZM883.7 406.4A781.8 781.8 0 0 1 1002.0 428.6L1064.0 262.0L1067.6 449.4A781.8 781.8 0 0 1 1187.2 504.9L1184.0 153.0L988.0 160.0L883.7 406.4ZM703.3 440.2L614.0 836.0L737.0 832.0L835.4 442.9A748.3 748.3 0 0 0 703.3 440.2ZM710.8 406.8A781.8 781.8 0 0 1 845.4 403.2L906.0 163.5L764.4 169.0L710.8 406.8ZM680.0 411.0L736.0 170.0L559.0 177.0L443.0 462.0L466.5 181.0L291.0 188.0L117.0 849.0L251.0 844.5L314.4 580.9A748.3 748.3 0 0 0 188.8 695.8A781.8 781.8 0 0 1 317.5 567.9L345.0 453.5L341.8 549.6A781.8 781.8 0 0 1 680.0 411.0ZM535.7 470.9A748.3 748.3 0 0 0 341.4 562.3L332.0 843.0L389.4 841.5L535.7 470.9ZM672.6 442.9A748.3 748.3 0 0 0 537.9 470.2L462.6 840.0L581.0 837.0L672.6 442.9Z",mark:"M1202.4 576.3A194.2 194.2 0 0 1 1301.3 625.8L1473.4 127.0L1284.7 138.0L1202.4 576.3Z",ball:"M1223.8 623.6C1217.2 624.3 1210.5 624.3 1204.0 625.7C1197.8 627.0 1191.8 629.3 1186.0 631.7C1179.1 634.6 1172.5 638.0 1166.0 641.6C1161.1 644.3 1156.4 647.4 1152.0 650.8C1145.8 655.6 1139.7 660.6 1134.0 666.0C1129.3 670.4 1125.0 675.1 1120.9 680.0C1116.6 685.1 1112.3 690.4 1108.6 696.0C1103.5 703.7 1099.3 712.0 1094.6 720.0L1093.0 720.4C1087.9 715.3 1082.4 710.5 1077.7 705.0C1074.3 701.0 1071.3 696.6 1068.6 692.0C1065.2 686.2 1062.1 680.2 1059.7 674.0C1058.1 670.0 1057.7 665.7 1056.7 661.5A154.2 154.2 0 0 1 1223.8 623.6ZM1252.6 638.3A154.2 154.2 0 0 1 1306.6 698.9C1298.1 698.2 1289.6 697.1 1281.0 696.8C1276.3 696.6 1271.6 696.9 1267.0 697.5C1261.3 698.2 1255.6 699.2 1250.0 700.7C1243.9 702.3 1237.8 704.3 1232.0 706.8C1225.4 709.6 1219.1 712.9 1213.0 716.7C1207.3 720.2 1202.1 724.3 1197.0 728.7C1192.6 732.5 1188.6 736.6 1184.8 741.0C1180.9 745.5 1177.6 750.6 1174.0 755.4C1169.3 755.0 1164.6 755.0 1160.0 754.2C1153.6 753.0 1147.2 751.3 1141.0 749.4C1136.6 748.0 1132.2 746.4 1128.0 744.3C1121.9 741.2 1116.3 737.4 1110.4 734.0C1112.8 729.0 1114.8 723.7 1117.7 719.0C1122.9 710.7 1128.7 702.7 1134.8 695.0C1138.5 690.3 1142.6 685.9 1147.0 681.8C1152.7 676.4 1158.7 671.3 1165.0 666.6C1170.4 662.6 1176.1 659.0 1182.0 655.7C1188.1 652.3 1194.5 649.2 1201.0 646.7C1207.5 644.2 1214.2 642.2 1221.0 640.7C1227.0 639.3 1233.1 638.5 1239.2 638.0C1243.7 637.7 1248.1 638.2 1252.6 638.3ZM1040.9 681.1C1044.2 687.4 1047.1 693.9 1050.7 700.0C1054.6 706.6 1058.9 713.0 1063.6 719.0C1067.8 724.3 1072.4 729.4 1077.4 734.0C1083.3 739.5 1089.4 744.8 1096.0 749.4C1102.3 753.8 1109.1 757.6 1116.0 761.1C1122.1 764.2 1128.5 766.9 1135.0 769.1C1141.9 771.4 1148.9 773.1 1156.0 774.4C1161.9 775.5 1168.0 775.7 1174.0 776.4C1175.1 779.9 1176.5 783.4 1177.2 787.0C1178.9 795.3 1180.4 803.6 1181.3 812.0C1181.9 817.6 1181.7 823.3 1181.5 829.0C1181.3 834.2 1180.5 839.3 1180.0 844.4C1172.0 844.7 1164.0 845.6 1156.0 845.4C1149.6 845.2 1143.3 844.4 1137.0 843.3C1129.3 842.0 1121.6 840.3 1114.0 838.2C1107.2 836.3 1100.5 833.8 1094.0 831.1C1088.5 828.9 1083.2 826.3 1078.0 823.5C1072.2 820.3 1066.4 817.0 1061.0 813.2C1054.7 808.8 1048.7 804.1 1043.0 799.0C1038.2 794.7 1034.0 789.7 1029.6 785.0C1024.4 779.4 1019.4 773.7 1014.4 768.0A154.2 154.2 0 0 1 1040.9 681.1ZM1315.7 721.4A154.2 154.2 0 0 1 1266.9 886.3C1269.0 880.5 1271.4 874.9 1273.2 869.0C1275.2 862.7 1276.9 856.4 1278.3 850.0C1279.6 844.1 1280.5 838.0 1281.2 832.0C1281.9 826.4 1282.4 820.7 1282.4 815.0C1282.4 806.3 1282.2 797.6 1281.2 789.0C1280.2 780.2 1278.5 771.6 1276.4 763.0C1274.5 755.5 1272.1 748.2 1269.3 741.0C1266.5 733.8 1262.8 727.0 1259.5 720.0C1263.5 719.0 1267.4 717.4 1271.5 717.0C1278.3 716.3 1285.2 716.4 1292.0 716.8C1296.0 717.0 1300.0 718.0 1304.0 718.8C1307.9 719.6 1311.8 720.5 1315.7 721.4ZM1236.3 906.1A154.2 154.2 0 0 1 1170.0 921.8C1173.1 917.5 1176.6 913.5 1179.3 909.0C1183.1 902.6 1186.4 895.9 1189.2 889.0C1192.0 882.2 1194.4 875.1 1196.3 868.0C1198.1 861.1 1199.3 854.1 1200.3 847.0C1201.2 840.4 1201.7 833.7 1201.9 827.0C1202.1 820.3 1201.9 813.6 1201.2 807.0C1200.4 799.3 1199.1 791.6 1197.4 784.0C1196.0 777.6 1193.7 771.3 1191.9 765.0C1194.6 761.5 1197.0 757.7 1200.0 754.4C1204.1 749.9 1208.3 745.5 1213.0 741.6C1217.0 738.2 1221.5 735.3 1226.0 732.6C1230.2 730.1 1234.7 728.2 1239.0 726.0C1241.5 730.3 1244.3 734.5 1246.4 739.0C1249.4 745.5 1252.2 752.2 1254.3 759.0C1256.8 767.2 1258.7 775.6 1260.4 784.0C1261.4 788.9 1262.1 794.0 1262.3 799.0C1262.7 810.3 1262.8 821.7 1262.1 833.0C1261.7 839.4 1260.6 845.7 1259.2 852.0C1257.6 859.4 1255.5 866.8 1253.2 874.0C1251.6 879.1 1250.0 884.3 1247.5 889.0C1244.3 895.0 1240.0 900.4 1236.3 906.1ZM1018.9 804.7C1025.3 809.5 1031.7 814.3 1038.0 819.2C1042.7 822.8 1047.1 826.9 1052.0 830.3C1057.5 834.2 1063.1 837.8 1069.0 841.0C1075.8 844.8 1082.8 848.2 1090.0 851.2C1096.5 854.0 1103.2 856.4 1110.0 858.3C1117.6 860.4 1125.3 861.9 1133.0 863.3C1138.6 864.3 1144.3 865.0 1150.0 865.3C1158.7 865.8 1167.3 865.6 1176.0 865.7C1174.4 871.1 1173.0 876.7 1171.1 882.0C1169.5 886.5 1167.5 890.8 1165.3 895.0C1162.6 900.1 1159.9 905.3 1156.5 910.0C1153.8 913.7 1150.4 916.9 1147.3 920.3A154.2 154.2 0 0 1 1018.9 804.7Z",c:[1168.6,767.6],cut:"M1187 501L1155 484L1125 469L1093 456L1068 446L1069 511L1104 529L1132 545L1160 562L1188 581ZM866 450L902 456L928 462L953 469L984 478L1003 426L976 419L942 412L915 407L885 404L869 442ZM846 400L813 399L779 399L744 401L711 404L703 443L734 442L767 442L799 443L835 446ZM341 566L370 548L392 535L415 523L439 511L462 501L487 491L511 482L534 474L540 460L537 474L573 464L605 456L637 451L672 446L681 408L649 413L623 419L596 426L570 433L544 442L518 451L493 461L468 472L437 487L401 507L372 525L342 546ZM319 563L290 587L269 605L235 638L202 674L170 714L174 718L209 678L241 646L275 616L295 599L313 585Z",leg:"M1187 571L1174 570L1162 570L1148 571L1136 573L1123 576L1109 579L1096 584L1085 589L1074 594L1063 601L1051 609L1040 618L1030 627L1022 636L1013 646L1006 656L998 669L991 681L985 695L980 710L992 710L1012 828L1192 822L1189 690Z"};var S0=0,Qd=1,T0=2;var ep=1,jh=2,Ar=3,fo=0,ci=1,Nt=2,Ca=0,Hl=1,tp=2,np=3,ip=4,Ra=5,mo=100,A0=101,E0=102,C0=103,R0=104,ta=200,La=201,Xh=202,L0=203,$h=204,Wl=205,P0=206,I0=207,D0=208,U0=209,F0=210,z0=211,N0=212,B0=213,O0=214,Yh=0,Zh=1,Kh=2,ql=3,Jh=4,Qh=5,eu=6,tu=7,k0=0,V0=1,G0=2,na=0,H0=1,W0=2,q0=3,nu=4,j0=5,X0=6,$0=7,Vd="attached",Y0="detached",rp=300,ss=301,os=302,iu=303,ru=304,jl=306,Sn=1e3,eo=1001,ph=1002,Bi=1003,Z0=1004;var Xl=1005;var an=1006,au=1007;var Pn=1008;var lr=1009,ap=1010,sp=1011,go=1012,su=1013,Pa=1014,Jn=1015,un=1016,ou=1017,lu=1018,vo=1020,op=35902,K0=1021,J0=1022,dn=1023,Q0=1024,eg=1025,to=1026,Ja=1027,yo=1028,cu=1029,tg=1030,lp=1031;var cp=1033,hu=33776,uu=33777,du=33778,pu=33779,hp=35840,up=35841,dp=35842,pp=35843,fp=36196,mp=37492,gp=37496,vp=37808,yp=37809,xp=37810,_p=37811,Mp=37812,bp=37813,wp=37814,Sp=37815,Tp=37816,Ap=37817,Ep=37818,Cp=37819,Rp=37820,Lp=37821,fu=36492,Pp=36494,Ip=36495,ng=36283,Dp=36284,Up=36285,Fp=36286;var xl=2300,fh=2301,dh=2302,Gd=2400,Hd=2401,Wd=2402;var ig=3201;var rg=0,ag=1,ia="",hn="srgb",Zr="srgb-linear",_l="linear",Ot="srgb";var Ka=7680;var sg=512,og=513,lg=514,zp=515,cg=516,hg=517,ug=518,dg=519,qd=35044,Np=35048;var Bp="300 es",Qa=2e3,Ml=2001,Kr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wm=1234567,Js=Math.PI/180,no=180/Math.PI;function Ia(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Yn[255&n]+Yn[n>>8&255]+Yn[n>>16&255]+Yn[n>>24&255]+"-"+Yn[255&e]+Yn[e>>8&255]+"-"+Yn[e>>16&15|64]+Yn[e>>24&255]+"-"+Yn[63&t|128]+Yn[t>>8&255]+"-"+Yn[t>>16&255]+Yn[t>>24&255]+Yn[255&i]+Yn[i>>8&255]+Yn[i>>16&255]+Yn[i>>24&255]).toLowerCase()}function mt(n,e,t){return Math.max(e,Math.min(t,n))}function jd(n,e){return(n%e+e)%e}function gl(n,e,t){return(1-t)*n+t*e}function Zs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function si(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}var Zt={DEG2RAD:Js,RAD2DEG:no,generateUUID:Ia,clamp:mt,euclideanModulo:jd,mapLinear:function(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)},inverseLerp:function(n,e,t){return n!==e?(t-n)/(e-n):0},lerp:gl,damp:function(n,e,t,i){return gl(n,e,1-Math.exp(-t*i))},pingpong:function(n,e=1){return e-Math.abs(jd(n,2*e)-e)},smoothstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*(3-2*n)},smootherstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*n*(n*(6*n-15)+10)},randInt:function(n,e){return n+Math.floor(Math.random()*(e-n+1))},randFloat:function(n,e){return n+Math.random()*(e-n)},randFloatSpread:function(n){return n*(.5-Math.random())},seededRandom:function(n){n!==void 0&&(Wm=n);let e=Wm+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(n){return n*Js},radToDeg:function(n){return n*no},isPowerOfTwo:function(n){return!(n&n-1)&&n!==0},ceilPowerOfTwo:function(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))},floorPowerOfTwo:function(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))},setQuaternionFromProperEuler:function(n,e,t,i,r){let a=Math.cos,s=Math.sin,o=a(t/2),c=s(t/2),l=a((e+i)/2),h=s((e+i)/2),u=a((e-i)/2),d=s((e-i)/2),p=a((i-e)/2),m=s((i-e)/2);switch(r){case"XYX":n.set(o*h,c*u,c*d,o*l);break;case"YZY":n.set(c*d,o*h,c*u,o*l);break;case"ZXZ":n.set(c*u,c*d,o*h,o*l);break;case"XZX":n.set(o*h,c*m,c*p,o*l);break;case"YXY":n.set(c*p,o*h,c*m,o*l);break;case"ZYZ":n.set(c*m,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:si,denormalize:Zs},Se=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ze=class n{constructor(e,t,i,r,a,s,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,c,l)}set(e,t,i,r,a,s,o,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=a,h[5]=c,h[6]=i,h[7]=s,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],p=i[5],m=i[8],v=r[0],f=r[3],g=r[6],y=r[1],x=r[4],b=r[7],I=r[2],R=r[5],k=r[8];return a[0]=s*v+o*y+c*I,a[3]=s*f+o*x+c*R,a[6]=s*g+o*b+c*k,a[1]=l*v+h*y+u*I,a[4]=l*f+h*x+u*R,a[7]=l*g+h*b+u*k,a[2]=d*v+p*y+m*I,a[5]=d*f+p*x+m*R,a[8]=d*g+p*b+m*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*s*h-t*o*l-i*a*h+i*o*c+r*a*l-r*s*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*s-o*l,d=o*c-h*a,p=l*a-s*c,m=t*u+i*d+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(r*l-h*i)*v,e[2]=(o*i-r*s)*v,e[3]=d*v,e[4]=(h*t-r*c)*v,e[5]=(r*a-o*t)*v,e[6]=p*v,e[7]=(i*c-l*t)*v,e[8]=(s*t-i*a)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let c=Math.cos(a),l=Math.sin(a);return this.set(i*c,i*l,-i*(c*s+l*o)+s+e,-r*l,r*c,-r*(-l*s+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(pd.makeScale(e,t)),this}rotate(e){return this.premultiply(pd.makeRotation(-e)),this}translate(e,t){return this.premultiply(pd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pd=new Ze;function Op(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function io(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function pg(){let n=io("canvas");return n.style.display="block",n}var qm={};function ls(n){n in qm||(qm[n]=!0,console.warn(n))}function fg(n,e,t){return new Promise((function(i,r){setTimeout((function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}),t)}))}function mg(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function gg(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=1-e[14])}var jm=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xm=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xy(){let n={enabled:!0,workingColorSpace:Zr,spaces:{},convert:function(r,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer===Ot&&(r.r=$r(r.r),r.g=$r(r.g),r.b=$r(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Ot&&(r.r=Qs(r.r),r.g=Qs(r.g),r.b=Qs(r.b))),r},fromWorkingColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},toWorkingColorSpace:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?_l:this.spaces[r].transfer},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Zr]:{primaries:e,whitePoint:i,transfer:_l,toXYZ:jm,fromXYZ:Xm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:i,transfer:Ot,toXYZ:jm,fromXYZ:Xm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),n}var Ct=xy();function $r(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function Qs(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var Bs,mh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Bs===void 0&&(Bs=io("canvas")),Bs.width=e.width,Bs.height=e.height;let i=Bs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Bs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=io("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*$r(a[s]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*$r(t[i]/255)):t[i]=$r(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_y=0,bl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_y++}),this.uuid=Ia(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(fd(r[s].image)):a.push(fd(r[s]))}else a=fd(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function fd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?mh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var My=0,Ht=class n extends Kr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,a=1006,s=1008,o=1023,c=1009,l=n.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:My++}),this.uuid=Ia(),this.name="",this.source=new bl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sn:e.x=e.x-Math.floor(e.x);break;case eo:e.x=e.x<0?0:1;break;case ph:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Sn:e.y=e.y-Math.floor(e.y);break;case eo:e.y=e.y<0?0:1;break;case ph:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null,Ht.DEFAULT_MAPPING=rp,Ht.DEFAULT_ANISOTROPY=1;var Ye=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],m=c[9],v=c[2],f=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+f)<.1&&Math.abs(l+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,b=(p+1)/2,I=(g+1)/2,R=(h+d)/4,k=(u+v)/4,_=(m+f)/4;return x>b&&x>I?x<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(x),r=R/i,a=k/i):b>I?b<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(b),i=R/r,a=_/r):I<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(I),i=k/a,r=_/a),this.set(i,r,a,t),this}let y=Math.sqrt((f-m)*(f-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(f-m)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((l+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gh=class extends Kr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ye(0,0,e,t),this.scissorTest=!1,this.viewport=new Ye(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let a=new Ht(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new bl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends gh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Sa=class extends Ht{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Bi,this.minFilter=Bi,this.wrapR=eo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ro=class extends Ht{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Bi,this.minFilter=Bi,this.wrapR=eo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var st=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let c=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3],d=a[s+0],p=a[s+1],m=a[s+2],v=a[s+3];if(o===0)return e[t+0]=c,e[t+1]=l,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=m,void(e[t+3]=v);if(u!==v||c!==d||l!==p||h!==m){let f=1-o,g=c*d+l*p+h*m+u*v,y=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){let I=Math.sqrt(x),R=Math.atan2(I,g*y);f=Math.sin(f*R)/I,o=Math.sin(o*R)/I}let b=o*y;if(c=c*f+d*b,l=l*f+p*b,h=h*f+m*b,u=u*f+v*b,f===1-o){let I=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=I,l*=I,h*=I,u*=I}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],c=i[r+1],l=i[r+2],h=i[r+3],u=a[s],d=a[s+1],p=a[s+2],m=a[s+3];return e[t]=o*m+h*u+c*p-l*d,e[t+1]=c*m+h*d+l*u-o*p,e[t+2]=l*m+h*p+o*d-c*u,e[t+3]=h*m-o*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(r/2),u=o(a/2),d=c(i/2),p=c(r/2),m=c(a/2);switch(s){case"XYZ":this._x=d*h*u+l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u+d*p*m;break;case"YZX":this._x=d*h*u+l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u-d*p*m;break;case"XZY":this._x=d*h*u-l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(a-l)*p,this._z=(s-r)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(a+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(a-l)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(s-r)/p,this._x=(a+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+s*o+r*l-a*c,this._y=r*h+s*c+a*o-i*l,this._z=a*h+s*l+i*c-r*o,this._w=s*h-i*o-r*c-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+i*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*s+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*a+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=s*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=a*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($m.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($m.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,c=e.w,l=2*(s*r-o*i),h=2*(o*t-a*r),u=2*(a*i-s*t);return this.x=t+c*l+s*u-o*h,this.y=i+c*h+o*l-a*u,this.z=r+c*u+a*h-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,c=t.z;return this.x=r*c-a*o,this.y=a*s-i*c,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return md.copy(this).projectOnVector(e),this.sub(md)}reflect(e){return this.sub(md.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},md=new F,$m=new st,oi=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ir.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ir.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ir.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,ir):ir.fromBufferAttribute(a,s),ir.applyMatrix4(e.matrixWorld),this.expandByPoint(ir);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),kc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),kc.copy(i.boundingBox)),kc.applyMatrix4(e.matrixWorld),this.union(kc)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ir),ir.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hl),Vc.subVectors(this.max,hl),Os.subVectors(e.a,hl),ks.subVectors(e.b,hl),Vs.subVectors(e.c,hl),ga.subVectors(ks,Os),va.subVectors(Vs,ks),Xa.subVectors(Os,Vs);let t=[0,-ga.z,ga.y,0,-va.z,va.y,0,-Xa.z,Xa.y,ga.z,0,-ga.x,va.z,0,-va.x,Xa.z,0,-Xa.x,-ga.y,ga.x,0,-va.y,va.x,0,-Xa.y,Xa.x,0];return!!gd(t,Os,ks,Vs,Vc)&&(t=[1,0,0,0,1,0,0,0,1],!!gd(t,Os,ks,Vs,Vc)&&(Gc.crossVectors(ga,va),t=[Gc.x,Gc.y,Gc.z],gd(t,Os,ks,Vs,Vc)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ir).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(ir).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Gr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Gr=[new F,new F,new F,new F,new F,new F,new F,new F],ir=new F,kc=new oi,Os=new F,ks=new F,Vs=new F,ga=new F,va=new F,Xa=new F,hl=new F,Vc=new F,Gc=new F,$a=new F;function gd(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){$a.fromArray(n,a);let o=r.x*Math.abs($a.x)+r.y*Math.abs($a.y)+r.z*Math.abs($a.z),c=e.dot($a),l=t.dot($a),h=i.dot($a);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var by=new oi,ul=new F,vd=new F,Bn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):by.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ul.subVectors(e,this.center);let t=ul.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(ul,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ul.copy(e.center).add(vd)),this.expandByPoint(ul.copy(e.center).sub(vd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Hr=new F,yd=new F,Hc=new F,ya=new F,xd=new F,Wc=new F,_d=new F,Jr=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hr.copy(this.origin).addScaledVector(this.direction,t),Hr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){yd.copy(e).add(t).multiplyScalar(.5),Hc.copy(t).sub(e).normalize(),ya.copy(this.origin).sub(yd);let a=.5*e.distanceTo(t),s=-this.direction.dot(Hc),o=ya.dot(this.direction),c=-ya.dot(Hc),l=ya.lengthSq(),h=Math.abs(1-s*s),u,d,p,m;if(h>0)if(u=s*c-o,d=s*o-c,m=a*h,u>=0)if(d>=-m)if(d<=m){let v=1/h;u*=v,d*=v,p=u*(u+s*d+2*o)+d*(s*u+d+2*c)+l}else d=a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*c)+l;else d=-a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-s*a+o)),d=u>0?-a:Math.min(Math.max(-a,-c),a),p=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-a,-c),a),p=d*(d+2*c)+l):(u=Math.max(0,-(s*a+o)),d=u>0?a:Math.min(Math.max(-a,-c),a),p=-u*u+d*(d+2*c)+l);else d=s>0?-a:a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(yd).addScaledVector(Hc,d),p}intersectSphere(e,t){Hr.subVectors(e.center,this.origin);let i=Hr.dot(this.direction),r=Hr.dot(Hr)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,c=i+s;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(a=(e.min.y-d.y)*h,s=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,s=(e.min.y-d.y)*h),i>s||a>r?null:((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||o>r?null:((o>i||i!=i)&&(i=o),(c<r||r!=r)&&(r=c),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,Hr)!==null}intersectTriangle(e,t,i,r,a){xd.subVectors(t,e),Wc.subVectors(i,e),_d.crossVectors(xd,Wc);let s,o=this.direction.dot(_d);if(o>0){if(r)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}ya.subVectors(this.origin,e);let c=s*this.direction.dot(Wc.crossVectors(ya,Wc));if(c<0)return null;let l=s*this.direction.dot(xd.cross(ya));if(l<0||c+l>o)return null;let h=-s*ya.dot(_d);return h<0?null:this.at(h/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class n{constructor(e,t,i,r,a,s,o,c,l,h,u,d,p,m,v,f){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,c,l,h,u,d,p,m,v,f)}set(e,t,i,r,a,s,o,c,l,h,u,d,p,m,v,f){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=a,g[5]=s,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=m,g[11]=v,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Gs.setFromMatrixColumn(e,0).length(),a=1/Gs.setFromMatrixColumn(e,1).length(),s=1/Gs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let d=s*h,p=s*u,m=o*h,v=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+m*l,t[5]=d-v*l,t[9]=-o*c,t[2]=v-d*l,t[6]=m+p*l,t[10]=s*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,m=l*h,v=l*u;t[0]=d+v*o,t[4]=m*o-p,t[8]=s*l,t[1]=s*u,t[5]=s*h,t[9]=-o,t[2]=p*o-m,t[6]=v+d*o,t[10]=s*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,m=l*h,v=l*u;t[0]=d-v*o,t[4]=-s*u,t[8]=m+p*o,t[1]=p+m*o,t[5]=s*h,t[9]=v-d*o,t[2]=-s*l,t[6]=o,t[10]=s*c}else if(e.order==="ZYX"){let d=s*h,p=s*u,m=o*h,v=o*u;t[0]=c*h,t[4]=m*l-p,t[8]=d*l+v,t[1]=c*u,t[5]=v*l+d,t[9]=p*l-m,t[2]=-l,t[6]=o*c,t[10]=s*c}else if(e.order==="YZX"){let d=s*c,p=s*l,m=o*c,v=o*l;t[0]=c*h,t[4]=v-d*u,t[8]=m*u+p,t[1]=u,t[5]=s*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*u+m,t[10]=d-v*u}else if(e.order==="XZY"){let d=s*c,p=s*l,m=o*c,v=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+v,t[5]=s*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wy,e,Sy)}lookAt(e,t,i){let r=this.elements;return Ti.subVectors(e,t),Ti.lengthSq()===0&&(Ti.z=1),Ti.normalize(),xa.crossVectors(i,Ti),xa.lengthSq()===0&&(Math.abs(i.z)===1?Ti.x+=1e-4:Ti.z+=1e-4,Ti.normalize(),xa.crossVectors(i,Ti)),xa.normalize(),qc.crossVectors(Ti,xa),r[0]=xa.x,r[4]=qc.x,r[8]=Ti.x,r[1]=xa.y,r[5]=qc.y,r[9]=Ti.y,r[2]=xa.z,r[6]=qc.z,r[10]=Ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],p=i[13],m=i[2],v=i[6],f=i[10],g=i[14],y=i[3],x=i[7],b=i[11],I=i[15],R=r[0],k=r[4],_=r[8],U=r[12],W=r[1],P=r[5],j=r[9],$=r[13],Z=r[2],ee=r[6],re=r[10],ue=r[14],ae=r[3],de=r[7],se=r[11],X=r[15];return a[0]=s*R+o*W+c*Z+l*ae,a[4]=s*k+o*P+c*ee+l*de,a[8]=s*_+o*j+c*re+l*se,a[12]=s*U+o*$+c*ue+l*X,a[1]=h*R+u*W+d*Z+p*ae,a[5]=h*k+u*P+d*ee+p*de,a[9]=h*_+u*j+d*re+p*se,a[13]=h*U+u*$+d*ue+p*X,a[2]=m*R+v*W+f*Z+g*ae,a[6]=m*k+v*P+f*ee+g*de,a[10]=m*_+v*j+f*re+g*se,a[14]=m*U+v*$+f*ue+g*X,a[3]=y*R+x*W+b*Z+I*ae,a[7]=y*k+x*P+b*ee+I*de,a[11]=y*_+x*j+b*re+I*se,a[15]=y*U+x*$+b*ue+I*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+a*c*u-r*l*u-a*o*d+i*l*d+r*o*p-i*c*p)+e[7]*(+t*c*p-t*l*d+a*s*d-r*s*p+r*l*h-a*c*h)+e[11]*(+t*l*u-t*o*p-a*s*u+i*s*p+a*o*h-i*l*h)+e[15]*(-r*o*h-t*c*u+t*o*d+r*s*u-i*s*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],m=e[12],v=e[13],f=e[14],g=e[15],y=u*f*l-v*d*l+v*c*p-o*f*p-u*c*g+o*d*g,x=m*d*l-h*f*l-m*c*p+s*f*p+h*c*g-s*d*g,b=h*v*l-m*u*l+m*o*p-s*v*p-h*o*g+s*u*g,I=m*u*c-h*v*c-m*o*d+s*v*d+h*o*f-s*u*f,R=t*y+i*x+r*b+a*I;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/R;return e[0]=y*k,e[1]=(v*d*a-u*f*a-v*r*p+i*f*p+u*r*g-i*d*g)*k,e[2]=(o*f*a-v*c*a+v*r*l-i*f*l-o*r*g+i*c*g)*k,e[3]=(u*c*a-o*d*a-u*r*l+i*d*l+o*r*p-i*c*p)*k,e[4]=x*k,e[5]=(h*f*a-m*d*a+m*r*p-t*f*p-h*r*g+t*d*g)*k,e[6]=(m*c*a-s*f*a-m*r*l+t*f*l+s*r*g-t*c*g)*k,e[7]=(s*d*a-h*c*a+h*r*l-t*d*l-s*r*p+t*c*p)*k,e[8]=b*k,e[9]=(m*u*a-h*v*a-m*i*p+t*v*p+h*i*g-t*u*g)*k,e[10]=(s*v*a-m*o*a+m*i*l-t*v*l-s*i*g+t*o*g)*k,e[11]=(h*o*a-s*u*a-h*i*l+t*u*l+s*i*p-t*o*p)*k,e[12]=I*k,e[13]=(h*v*r-m*u*r+m*i*d-t*v*d-h*i*f+t*u*f)*k,e[14]=(m*o*r-s*v*r-m*i*c+t*v*c+s*i*f-t*o*f)*k,e[15]=(s*u*r-h*o*r+h*i*c-t*u*c-s*i*d+t*o*d)*k,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,c=e.z,l=a*s,h=a*o;return this.set(l*s+i,l*o-r*c,l*c+r*o,0,l*o+r*c,h*o+i,h*c-r*s,0,l*c-r*o,h*c+r*s,a*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,c=t._w,l=a+a,h=s+s,u=o+o,d=a*l,p=a*h,m=a*u,v=s*h,f=s*u,g=o*u,y=c*l,x=c*h,b=c*u,I=i.x,R=i.y,k=i.z;return r[0]=(1-(v+g))*I,r[1]=(p+b)*I,r[2]=(m-x)*I,r[3]=0,r[4]=(p-b)*R,r[5]=(1-(d+g))*R,r[6]=(f+y)*R,r[7]=0,r[8]=(m+x)*k,r[9]=(f-y)*k,r[10]=(1-(d+v))*k,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,a=Gs.set(r[0],r[1],r[2]).length(),s=Gs.set(r[4],r[5],r[6]).length(),o=Gs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],rr.copy(this);let c=1/a,l=1/s,h=1/o;return rr.elements[0]*=c,rr.elements[1]*=c,rr.elements[2]*=c,rr.elements[4]*=l,rr.elements[5]*=l,rr.elements[6]*=l,rr.elements[8]*=h,rr.elements[9]*=h,rr.elements[10]*=h,t.setFromRotationMatrix(rr),i.x=a,i.y=s,i.z=o,this}makePerspective(e,t,i,r,a,s,o=2e3){let c=this.elements,l=2*a/(t-e),h=2*a/(i-r),u=(t+e)/(t-e),d=(i+r)/(i-r),p,m;if(o===Qa)p=-(s+a)/(s-a),m=-2*s*a/(s-a);else{if(o!==Ml)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-s/(s-a),m=-s*a/(s-a)}return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=2e3){let c=this.elements,l=1/(t-e),h=1/(i-r),u=1/(s-a),d=(t+e)*l,p=(i+r)*h,m,v;if(o===Qa)m=(s+a)*u,v=-2*u;else{if(o!==Ml)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=a*u,v=-1*u}return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=v,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Gs=new F,rr=new Ue,wy=new F(0,0,0),Sy=new F(1,1,1),xa=new F,qc=new F,Ti=new F,Ym=new Ue,Zm=new st,xn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],c=r[1],l=r[5],h=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(mt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-mt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ym.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ym,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zm.setFromEuler(this),this.setFromQuaternion(Zm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";var wl=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},Ty=0,Km=new F,Hs=new st,Wr=new Ue,jc=new F,dl=new F,Ay=new F,Ey=new st,Jm=new F(1,0,0),Qm=new F(0,1,0),e0=new F(0,0,1),t0={type:"added"},Cy={type:"removed"},Ws={type:"childadded",child:null},Md={type:"childremoved",child:null},jn=class n extends Kr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ty++}),this.uuid=Ia(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new xn,i=new st,r=new F(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ue},normalMatrix:{value:new Ze}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.premultiply(Hs),this}rotateX(e){return this.rotateOnAxis(Jm,e)}rotateY(e){return this.rotateOnAxis(Qm,e)}rotateZ(e){return this.rotateOnAxis(e0,e)}translateOnAxis(e,t){return Km.copy(e).applyQuaternion(this.quaternion),this.position.add(Km.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jm,e)}translateY(e){return this.translateOnAxis(Qm,e)}translateZ(e){return this.translateOnAxis(e0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?jc.copy(e):jc.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),dl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wr.lookAt(dl,jc,this.up):Wr.lookAt(jc,dl,this.up),this.quaternion.setFromRotationMatrix(Wr),r&&(Wr.extractRotation(r.matrixWorld),Hs.setFromRotationMatrix(Wr),this.quaternion.premultiply(Hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(t0),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cy),Md.child=e,this.dispatchEvent(Md),Md.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(t0),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dl,e,Ay),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dl,Ey,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];a(e.shapes,u)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(a(e.animations,c))}}if(t){let o=s(e.geometries),c=s(e.materials),l=s(e.textures),h=s(e.images),u=s(e.shapes),d=s(e.skeletons),p=s(e.animations),m=s(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function s(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};jn.DEFAULT_UP=new F(0,1,0),jn.DEFAULT_MATRIX_AUTO_UPDATE=!0,jn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ar=new F,qr=new F,bd=new F,jr=new F,qs=new F,js=new F,n0=new F,wd=new F,Sd=new F,Td=new F,Ad=new Ye,Ed=new Ye,Cd=new Ye,sr=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ar.subVectors(e,t),r.cross(ar);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){ar.subVectors(r,t),qr.subVectors(i,t),bd.subVectors(e,t);let s=ar.dot(ar),o=ar.dot(qr),c=ar.dot(bd),l=qr.dot(qr),h=qr.dot(bd),u=s*l-o*o;if(u===0)return a.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,m=(s*h-o*c)*d;return a.set(1-p-m,m,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,jr)!==null&&jr.x>=0&&jr.y>=0&&jr.x+jr.y<=1}static getInterpolation(e,t,i,r,a,s,o,c){return this.getBarycoord(e,t,i,r,jr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,jr.x),c.addScaledVector(s,jr.y),c.addScaledVector(o,jr.z),c)}static getInterpolatedAttribute(e,t,i,r,a,s){return Ad.setScalar(0),Ed.setScalar(0),Cd.setScalar(0),Ad.fromBufferAttribute(e,t),Ed.fromBufferAttribute(e,i),Cd.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Ad,a.x),s.addScaledVector(Ed,a.y),s.addScaledVector(Cd,a.z),s}static isFrontFacing(e,t,i,r){return ar.subVectors(i,t),qr.subVectors(e,t),ar.cross(qr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ar.subVectors(this.c,this.b),qr.subVectors(this.a,this.b),.5*ar.cross(qr).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;qs.subVectors(r,i),js.subVectors(a,i),wd.subVectors(e,i);let c=qs.dot(wd),l=js.dot(wd);if(c<=0&&l<=0)return t.copy(i);Sd.subVectors(e,r);let h=qs.dot(Sd),u=js.dot(Sd);if(h>=0&&u<=h)return t.copy(r);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return s=c/(c-h),t.copy(i).addScaledVector(qs,s);Td.subVectors(e,a);let p=qs.dot(Td),m=js.dot(Td);if(m>=0&&p<=m)return t.copy(a);let v=p*l-c*m;if(v<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(i).addScaledVector(js,o);let f=h*m-p*u;if(f<=0&&u-h>=0&&p-m>=0)return n0.subVectors(a,r),o=(u-h)/(u-h+(p-m)),t.copy(r).addScaledVector(n0,o);let g=1/(f+v+d);return s=v*g,o=d*g,t.copy(i).addScaledVector(qs,s).addScaledVector(js,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_a={h:0,s:0,l:0},Xc={h:0,s:0,l:0};function Rd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var Xe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ct.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ct.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Ct.workingColorSpace){if(e=jd(e,1),t=mt(t,0,1),i=mt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=Rd(s,a,e+1/3),this.g=Rd(s,a,e),this.b=Rd(s,a,e-1/3)}return Ct.toWorkingColorSpace(this,r),this}setStyle(e,t=hn){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){let i=vg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$r(e.r),this.g=$r(e.g),this.b=$r(e.b),this}copyLinearToSRGB(e){return this.r=Qs(e.r),this.g=Qs(e.g),this.b=Qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return Ct.fromWorkingColorSpace(Zn.copy(this),e),65536*Math.round(mt(255*Zn.r,0,255))+256*Math.round(mt(255*Zn.g,0,255))+Math.round(mt(255*Zn.b,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.fromWorkingColorSpace(Zn.copy(this),t);let i=Zn.r,r=Zn.g,a=Zn.b,s=Math.max(i,r,a),o=Math.min(i,r,a),c,l,h=(o+s)/2;if(o===s)c=0,l=0;else{let u=s-o;switch(l=h<=.5?u/(s+o):u/(2-s-o),s){case i:c=(r-a)/u+(r<a?6:0);break;case r:c=(a-i)/u+2;break;case a:c=(i-r)/u+4}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ct.workingColorSpace){return Ct.fromWorkingColorSpace(Zn.copy(this),t),e.r=Zn.r,e.g=Zn.g,e.b=Zn.b,e}getStyle(e=hn){Ct.fromWorkingColorSpace(Zn.copy(this),e);let t=Zn.r,i=Zn.g,r=Zn.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(_a),this.setHSL(_a.h+e,_a.s+t,_a.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(_a),e.getHSL(Xc);let i=gl(_a.h,Xc.h,t),r=gl(_a.s,Xc.s,t),a=gl(_a.l,Xc.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zn=new Xe;Xe.NAMES=vg;var Ry=0,Ta=class extends Kr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ry++}),this.uuid=Ia(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ka,this.stencilZFail=Ka,this.stencilZPass=Ka,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let c=a[o];delete c.metadata,s.push(c)}return s}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ka&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ka&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ka&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},li=class extends Ta{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Xr=Ly();function Ly(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[256|c]=32768,r[c]=24,r[256|c]=24):l<-14?(i[c]=1024>>-l-14,i[256|c]=1024>>-l-14|32768,r[c]=-l-1,r[256|c]=-l-1):l<=15?(i[c]=l+15<<10,i[256|c]=l+15<<10|32768,r[c]=13,r[256|c]=13):l<128?(i[c]=31744,i[256|c]=64512,r[c]=24,r[256|c]=24):(i[c]=31744,i[256|c]=64512,r[c]=13,r[256|c]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;!(8388608&l);)l<<=1,h-=8388608;l&=-8388609,h+=947912704,a[c]=l|h}for(let c=1024;c<2048;++c)a[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)s[c]=c<<23;s[31]=1199570944,s[32]=2147483648;for(let c=33;c<63;++c)s[c]=2147483648+(c-32<<23);s[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}function Py(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=mt(n,-65504,65504),Xr.floatView[0]=n;let e=Xr.uint32View[0],t=e>>23&511;return Xr.baseTable[t]+((8388607&e)>>Xr.shiftTable[t])}function Iy(n){let e=n>>10;return Xr.uint32View[0]=Xr.mantissaTable[Xr.offsetTable[e]+(1023&n)]+Xr.exponentTable[e],Xr.floatView[0]}var Da={toHalfFloat:Py,fromHalfFloat:Iy},wn=new F,$c=new Se,Je=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=qd,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)$c.fromBufferAttribute(this,t),$c.applyMatrix3(e),this.setXY(t,$c.x,$c.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix3(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Zs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=si(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zs(t,this.array)),t}setX(e,t){return this.normalized&&(t=si(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zs(t,this.array)),t}setY(e,t){return this.normalized&&(t=si(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=si(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zs(t,this.array)),t}setW(e,t){return this.normalized&&(t=si(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=si(t,this.array),i=si(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=si(t,this.array),i=si(i,this.array),r=si(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=si(t,this.array),i=si(i,this.array),r=si(r,this.array),a=si(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==qd&&(e.usage=this.usage),e}};var Sl=class extends Je{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Tl=class extends Je{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Be=class extends Je{constructor(e,t,i){super(new Float32Array(e),t,i)}},Dy=0,zi=new Ue,Ld=new jn,Xs=new F,Ai=new oi,pl=new oi,Nn=new F,ct=class n extends Kr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dy++}),this.uuid=Ia(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Op(e)?Tl:Sl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Ze().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zi.makeRotationFromQuaternion(e),this.applyMatrix4(zi),this}rotateX(e){return zi.makeRotationX(e),this.applyMatrix4(zi),this}rotateY(e){return zi.makeRotationY(e),this.applyMatrix4(zi),this}rotateZ(e){return zi.makeRotationZ(e),this.applyMatrix4(zi),this}translate(e,t,i){return zi.makeTranslation(e,t,i),this.applyMatrix4(zi),this}scale(e,t,i){return zi.makeScale(e,t,i),this.applyMatrix4(zi),this}lookAt(e){return Ld.lookAt(e),Ld.updateMatrix(),this.applyMatrix4(Ld.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Be(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];Ai.setFromBufferAttribute(a),this.morphTargetsRelative?(Nn.addVectors(this.boundingBox.min,Ai.min),this.boundingBox.expandByPoint(Nn),Nn.addVectors(this.boundingBox.max,Ai.max),this.boundingBox.expandByPoint(Nn)):(this.boundingBox.expandByPoint(Ai.min),this.boundingBox.expandByPoint(Ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new F,1/0);if(e){let i=this.boundingSphere.center;if(Ai.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];pl.setFromBufferAttribute(o),this.morphTargetsRelative?(Nn.addVectors(Ai.min,pl.min),Ai.expandByPoint(Nn),Nn.addVectors(Ai.max,pl.max),Ai.expandByPoint(Nn)):(Ai.expandByPoint(pl.min),Ai.expandByPoint(pl.max))}Ai.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)Nn.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(Nn));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Nn.fromBufferAttribute(o,l),c&&(Xs.fromBufferAttribute(e,l),Nn.add(Xs)),r=Math.max(r,i.distanceToSquared(Nn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,r=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Je(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],c=[];for(let _=0;_<i.count;_++)o[_]=new F,c[_]=new F;let l=new F,h=new F,u=new F,d=new Se,p=new Se,m=new Se,v=new F,f=new F;function g(_,U,W){l.fromBufferAttribute(i,_),h.fromBufferAttribute(i,U),u.fromBufferAttribute(i,W),d.fromBufferAttribute(a,_),p.fromBufferAttribute(a,U),m.fromBufferAttribute(a,W),h.sub(l),u.sub(l),p.sub(d),m.sub(d);let P=1/(p.x*m.y-m.x*p.y);isFinite(P)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(P),f.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(P),o[_].add(v),o[U].add(v),o[W].add(v),c[_].add(f),c[U].add(f),c[W].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let _=0,U=y.length;_<U;++_){let W=y[_],P=W.start;for(let j=P,$=P+W.count;j<$;j+=3)g(e.getX(j+0),e.getX(j+1),e.getX(j+2))}let x=new F,b=new F,I=new F,R=new F;function k(_){I.fromBufferAttribute(r,_),R.copy(I);let U=o[_];x.copy(U),x.sub(I.multiplyScalar(I.dot(U))).normalize(),b.crossVectors(R,U);let W=b.dot(c[_])<0?-1:1;s.setXYZW(_,x.x,x.y,x.z,W)}for(let _=0,U=y.length;_<U;++_){let W=y[_],P=W.start;for(let j=P,$=P+W.count;j<$;j+=3)k(e.getX(j+0)),k(e.getX(j+1)),k(e.getX(j+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Je(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let r=new F,a=new F,s=new F,o=new F,c=new F,l=new F,h=new F,u=new F;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),v=e.getX(d+1),f=e.getX(d+2);r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,f),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,f),o.add(h),c.add(h),l.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(f,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Nn.fromBufferAttribute(e,t),Nn.normalize(),e.setXYZ(t,Nn.x,Nn.y,Nn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,m=0;for(let v=0,f=c.length;v<f;v++){p=o.isInterleavedBufferAttribute?c[v]*o.data.stride+o.offset:c[v]*h;for(let g=0;g<h;g++)d[m++]=l[p++]}return new Je(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let c=e(r[o],i);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let c=[],l=a[o];for(let h=0,u=l.length;h<u;h++){let d=e(l[h],i);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,c=s.length;o<c;o++){let l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},a=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(r[c]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let a=e.morphAttributes;for(let l in a){let h=[],u=a[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let l=0,h=s.length;l<h;l++){let u=s[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},i0=new Ue,Ya=new Jr,Yc=new Bn,r0=new F,Zc=new F,Kc=new F,Jc=new F,Pd=new F,Qc=new F,a0=new F,eh=new F,We=class extends jn{constructor(e=new ct,t=new li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){Qc.set(0,0,0);for(let c=0,l=a.length;c<l;c++){let h=o[c],u=a[c];h!==0&&(Pd.fromBufferAttribute(u,e),s?Qc.addScaledVector(Pd,h):Qc.addScaledVector(Pd.sub(t),h))}t.add(Qc)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Yc.copy(i.boundingSphere),Yc.applyMatrix4(a),Ya.copy(e.ray).recast(e.near),Yc.containsPoint(Ya.origin)===!1&&(Ya.intersectSphere(Yc,r0)===null||Ya.origin.distanceToSquared(r0)>(e.far-e.near)**2))return;i0.copy(a).invert(),Ya.copy(e.ray).applyMatrix4(i0),i.boundingBox!==null&&Ya.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,Ya)}}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let m=0,v=d.length;m<v;m++){let f=d[m],g=s[f.materialIndex];for(let y=Math.max(f.start,p.start),x=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));y<x;y+=3)r=th(this,g,e,i,l,h,u,o.getX(y),o.getX(y+1),o.getX(y+2)),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let m=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);m<v;m+=3)r=th(this,s,e,i,l,h,u,o.getX(m),o.getX(m+1),o.getX(m+2)),r&&(r.faceIndex=Math.floor(m/3),t.push(r));else if(c!==void 0)if(Array.isArray(s))for(let m=0,v=d.length;m<v;m++){let f=d[m],g=s[f.materialIndex];for(let y=Math.max(f.start,p.start),x=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));y<x;y+=3)r=th(this,g,e,i,l,h,u,y,y+1,y+2),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let m=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);m<v;m+=3)r=th(this,s,e,i,l,h,u,m,m+1,m+2),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}};function th(n,e,t,i,r,a,s,o,c,l){n.getVertexPosition(o,Zc),n.getVertexPosition(c,Kc),n.getVertexPosition(l,Jc);let h=(function(u,d,p,m,v,f,g,y){let x;if(x=d.side===1?m.intersectTriangle(g,f,v,!0,y):m.intersectTriangle(v,f,g,d.side===0,y),x===null)return null;eh.copy(y),eh.applyMatrix4(u.matrixWorld);let b=p.ray.origin.distanceTo(eh);return b<p.near||b>p.far?null:{distance:b,point:eh.clone(),object:u}})(n,e,t,i,Zc,Kc,Jc,a0);if(h){let u=new F;sr.getBarycoord(a0,Zc,Kc,Jc,u),r&&(h.uv=sr.getInterpolatedAttribute(r,o,c,l,u,new Se)),a&&(h.uv1=sr.getInterpolatedAttribute(a,o,c,l,u,new Se)),s&&(h.normal=sr.getInterpolatedAttribute(s,o,c,l,u,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new F,materialIndex:0};sr.getNormal(Zc,Kc,Jc,d.normal),h.face=d,h.barycoord=u}return h}var Oi=class n extends ct{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let c=[],l=[],h=[],u=[],d=0,p=0;function m(v,f,g,y,x,b,I,R,k,_,U){let W=b/k,P=I/_,j=b/2,$=I/2,Z=R/2,ee=k+1,re=_+1,ue=0,ae=0,de=new F;for(let se=0;se<re;se++){let X=se*P-$;for(let J=0;J<ee;J++){let me=J*W-j;de[v]=me*y,de[f]=X*x,de[g]=Z,l.push(de.x,de.y,de.z),de[v]=0,de[f]=0,de[g]=R>0?1:-1,h.push(de.x,de.y,de.z),u.push(J/k),u.push(1-se/_),ue+=1}}for(let se=0;se<_;se++)for(let X=0;X<k;X++){let J=d+X+ee*se,me=d+X+ee*(se+1),te=d+(X+1)+ee*(se+1),ge=d+(X+1)+ee*se;c.push(J,me,ge),c.push(me,te,ge),ae+=6}o.addGroup(p,ae,U),p+=ae,d+=ue}m("z","y","x",-1,-1,i,t,e,s,a,0),m("z","y","x",1,-1,i,t,-e,s,a,1),m("x","z","y",1,1,e,i,t,r,s,2),m("x","z","y",1,-1,e,i,-t,r,s,3),m("x","y","z",1,-1,e,t,i,r,a,4),m("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(c),this.setAttribute("position",new Be(l,3)),this.setAttribute("normal",new Be(h,3)),this.setAttribute("uv",new Be(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function cs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Qn(n){let e={};for(let t=0;t<n.length;t++){let i=cs(n[t]);for(let r in i)e[r]=i[r]}return e}function kp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}var yg={clone:cs,merge:Qn},Ut=class extends Ta{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cs(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ki=class extends jn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=Qa}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ma=new F,s0=new Se,o0=new Se,vn=class extends ki{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*no*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Js*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*no*Math.atan(Math.tan(.5*Js*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ma.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ma.x,Ma.y).multiplyScalar(-e/Ma.z),Ma.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ma.x,Ma.y).multiplyScalar(-e/Ma.z)}getViewSize(e,t){return this.getViewBounds(e,s0,o0),t.subVectors(o0,s0)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Js*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let c=s.fullWidth,l=s.fullHeight;a+=s.offsetX*r/c,t-=s.offsetY*i/l,r*=s.width/c,i*=s.height/l}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$s=-90,ao=class extends jn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new vn($s,1,e,t);r.layers=this.layers,this.add(r);let a=new vn($s,1,e,t);a.layers=this.layers,this.add(a);let s=new vn($s,1,e,t);s.layers=this.layers,this.add(s);let o=new vn($s,1,e,t);o.layers=this.layers,this.add(o);let c=new vn($s,1,e,t);c.layers=this.layers,this.add(c);let l=new vn($s,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,c]=t;for(let l of t)this.remove(l);if(e===Qa)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==Ml)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Al=class extends Ht{constructor(e,t,i,r,a,s,o,c,l,h){super(e=e!==void 0?e:[],t=t!==void 0?t:ss,i,r,a,s,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},so=class extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Al(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:an}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Oi(5,5,5),a=new Ut({name:"CubemapFromEquirect",uniforms:cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let s=new We(r,a),o=t.minFilter;return t.minFilter===Pn&&(t.minFilter=an),new ao(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,r){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}};var El=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Xe(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Vi=class extends jn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var _2=new F;var M2=new F,b2=new F,w2=new F,S2=new Se,T2=new Se,A2=new Ue,E2=new F,C2=new F,R2=new F,L2=new Se,P2=new Se,I2=new Se;var D2=new F,U2=new F;var l0=new F,c0=new Ye,h0=new Ye,Uy=new F,u0=new Ue,nh=new F,Id=new Bn,d0=new Ue,Dd=new Jr,Qr=class extends We{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Vd,this.bindMatrix=new Ue,this.bindMatrixInverse=new Ue,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new oi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,nh),this.boundingBox.expandByPoint(nh)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,nh),this.boundingSphere.expandByPoint(nh)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Id.copy(this.boundingSphere),Id.applyMatrix4(r),e.ray.intersectsSphere(Id)!==!1&&(d0.copy(r).invert(),Dd.copy(e.ray).applyMatrix4(d0),this.boundingBox!==null&&Dd.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,Dd)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ye,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Vd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Y0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;c0.fromBufferAttribute(r.attributes.skinIndex,e),h0.fromBufferAttribute(r.attributes.skinWeight,e),l0.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){let s=h0.getComponent(a);if(s!==0){let o=c0.getComponent(a);u0.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(Uy.copy(l0).applyMatrix4(u0),s)}}return t.applyMatrix4(this.bindMatrixInverse)}},On=class extends jn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Tn=class extends Ht{constructor(e=null,t=1,i=1,r,a,s,o,c,l=1003,h=1003,u,d){super(null,s,o,c,l,h,r,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},p0=new Ue,Fy=new Ue,Tr=class n{constructor(e=[],t=[]){this.uuid=Ia(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Ue)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ue;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let a=0,s=e.length;a<s;a++){let o=e[a]?e[a].matrixWorld:Fy;p0.multiplyMatrices(o,t[a]),p0.toArray(i,16*a)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Tn(t,e,e,dn,Jn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let a=e.bones[i],s=t[a];s===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),s=new On),this.bones.push(s),this.boneInverses.push(new Ue().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,a=t.length;r<a;r++){let s=t[r];e.bones.push(s.uuid);let o=i[r];e.boneInverses.push(o.toArray())}return e}},Kn=class extends Je{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ys=new Ue,f0=new Ue,ih=[],m0=new oi,zy=new Ue,fl=new We,ml=new Bn,Gi=class extends We{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Kn(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,zy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ys),m0.copy(e.boundingBox).applyMatrix4(Ys),this.boundingBox.union(m0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ys),ml.copy(e.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union(ml)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(i.length+1)+1;for(let s=0;s<i.length;s++)i[s]=r[a+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(fl.geometry=this.geometry,fl.material=this.material,fl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ml.copy(this.boundingSphere),ml.applyMatrix4(i),e.ray.intersectsSphere(ml)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Ys),f0.multiplyMatrices(i,Ys),fl.matrixWorld=f0,fl.raycast(e,ih);for(let s=0,o=ih.length;s<o;s++){let c=ih[s];c.instanceId=a,c.object=this,t.push(c)}ih.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Kn(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Tn(new Float32Array(r*this.count),r,this.count,yo,Jn));let a=this.morphTexture.source.data.data,s=0;for(let l=0;l<i.length;l++)s+=i[l];let o=this.geometry.morphTargetsRelative?1:1-s,c=r*e;a[c]=o,a.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Ud=new F,Ny=new F,By=new Ze,Sr=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Ud.subVectors(i,t).cross(Ny.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ud),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||By.getNormalMatrix(e),r=this.coplanarPoint(Ud).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Za=new Bn,rh=new F,ea=class{constructor(e=new Sr,t=new Sr,i=new Sr,r=new Sr,a=new Sr,s=new Sr){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,r=e.elements,a=r[0],s=r[1],o=r[2],c=r[3],l=r[4],h=r[5],u=r[6],d=r[7],p=r[8],m=r[9],v=r[10],f=r[11],g=r[12],y=r[13],x=r[14],b=r[15];if(i[0].setComponents(c-a,d-l,f-p,b-g).normalize(),i[1].setComponents(c+a,d+l,f+p,b+g).normalize(),i[2].setComponents(c+s,d+h,f+m,b+y).normalize(),i[3].setComponents(c-s,d-h,f-m,b-y).normalize(),i[4].setComponents(c-o,d-u,f-v,b-x).normalize(),t===Qa)i[5].setComponents(c+o,d+u,f+v,b+x).normalize();else{if(t!==Ml)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,u,v,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Za.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Za.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Za)}intersectsSprite(e){return Za.center.set(0,0,0),Za.radius=.7071067811865476,Za.applyMatrix4(e.matrixWorld),this.intersectsSphere(Za)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(rh.x=r.normal.x>0?e.max.x:e.min.x,rh.y=r.normal.y>0?e.max.y:e.min.y,rh.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(rh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Xd=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=r}reset(){this.list.length=0,this.index=0}},F2=new Ue,z2=new Xe(1,1,1),N2=new ea,B2=new oi,O2=new Bn,k2=new F,V2=new F,G2=new F,H2=new Xd,W2=new We;var q2=new F,j2=new F,X2=new Ue,$2=new Jr,Y2=new Bn,Z2=new F,K2=new F;var J2=new F,Q2=new F;var eb=new Ue,tb=new Jr,nb=new Bn,ib=new F;var _n=class extends jn{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Cl=class extends Ht{constructor(e,t,i,r,a,s,o,c,l){super(e,t,i,r,a,s,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Rl=class extends Ht{constructor(e,t,i,r,a,s,o,c,l,h=1026){if(h!==to&&h!==Ja)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===to&&(i=Pa),i===void 0&&h===Ja&&(i=1020),super(null,r,a,s,o,c,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Bi,this.minFilter=c!==void 0?c:Bi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,a=i.length,s;s=t||e*i[a-1];let o,c=0,l=a-1;for(;c<=l;)if(r=Math.floor(c+(l-c)/2),o=i[r]-s,o<0)c=r+1;else{if(!(o>0)){l=r;break}l=r-1}if(r=l,i[r]===s)return r/(a-1);let h=i[r];return(r+(s-h)/(i[r+1]-h))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),c=t||(s.isVector2?new Se:new F);return c.copy(o).sub(s).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new F,r=[],a=[],s=[],o=new F,c=new Ue;for(let p=0;p<=e;p++){let m=p/e;r[p]=this.getTangentAt(m,new F)}a[0]=new F,s[0]=new F;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),s[p]=s[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(mt(r[p-1].dot(r[p]),-1,1));a[p].applyMatrix4(c.makeRotationAxis(o,m))}s[p].crossVectors(r[p],a[p])}if(t===!0){let p=Math.acos(mt(a[0].dot(a[e]),-1,1));p/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(p=-p);for(let m=1;m<=e;m++)a[m].applyMatrix4(c.makeRotationAxis(r[m],p*m)),s[m].crossVectors(r[m],a[m])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},oo=class extends Ei{constructor(e=0,t=0,i=1,r=1,a=0,s=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Se){let i=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},vh=class extends oo{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Vp(){let n=0,e=0,t=0,i=0;function r(a,s,o,c){n=a,e=o,t=-3*a+3*s-2*o-c,i=2*a-2*s+o+c}return{initCatmullRom:function(a,s,o,c,l){r(s,o,l*(o-a),l*(c-s))},initNonuniformCatmullRom:function(a,s,o,c,l,h,u){let d=(s-a)/l-(o-a)/(l+h)+(o-s)/h,p=(o-s)/h-(c-s)/(h+u)+(c-o)/u;d*=h,p*=h,r(s,o,d,p)},calc:function(a){let s=a*a;return n+e*a+t*s+i*(s*a)}}}var ah=new F,Fd=new Vp,zd=new Vp,Nd=new Vp,lo=class extends Ei{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new F){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o,c,l=Math.floor(s),h=s-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/a)+1)*a:h===0&&l===a-1&&(l=a-2,h=1),this.closed||l>0?o=r[(l-1)%a]:(ah.subVectors(r[0],r[1]).add(r[0]),o=ah);let u=r[l%a],d=r[(l+1)%a];if(this.closed||l+2<a?c=r[(l+2)%a]:(ah.subVectors(r[a-1],r[a-2]).add(r[a-1]),c=ah),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(c),p);v<1e-4&&(v=1),m<1e-4&&(m=v),f<1e-4&&(f=v),Fd.initNonuniformCatmullRom(o.x,u.x,d.x,c.x,m,v,f),zd.initNonuniformCatmullRom(o.y,u.y,d.y,c.y,m,v,f),Nd.initNonuniformCatmullRom(o.z,u.z,d.z,c.z,m,v,f)}else this.curveType==="catmullrom"&&(Fd.initCatmullRom(o.x,u.x,d.x,c.x,this.tension),zd.initCatmullRom(o.y,u.y,d.y,c.y,this.tension),Nd.initCatmullRom(o.z,u.z,d.z,c.z,this.tension));return i.set(Fd.calc(h),zd.calc(h),Nd.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new F().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function g0(n,e,t,i,r){let a=.5*(i-e),s=.5*(r-t),o=n*n;return(2*t-2*i+a+s)*(n*o)+(-3*t+3*i-2*a-s)*o+a*n+t}function vl(n,e,t,i){return(function(r,a){let s=1-r;return s*s*a})(n,e)+(function(r,a){return 2*(1-r)*r*a})(n,t)+(function(r,a){return r*r*a})(n,i)}function yl(n,e,t,i,r){return(function(a,s){let o=1-a;return o*o*o*s})(n,e)+(function(a,s){let o=1-a;return 3*o*o*a*s})(n,t)+(function(a,s){return 3*(1-a)*a*a*s})(n,i)+(function(a,s){return a*a*a*s})(n,r)}var Ll=class extends Ei{constructor(e=new Se,t=new Se,i=new Se,r=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Se){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(yl(e,r.x,a.x,s.x,o.x),yl(e,r.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yh=class extends Ei{constructor(e=new F,t=new F,i=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new F){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(yl(e,r.x,a.x,s.x,o.x),yl(e,r.y,a.y,s.y,o.y),yl(e,r.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pl=class extends Ei{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xh=class extends Ei{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Il=class extends Ei{constructor(e=new Se,t=new Se,i=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Se){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(vl(e,r.x,a.x,s.x),vl(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dl=class extends Ei{constructor(e=new F,t=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new F){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(vl(e,r.x,a.x,s.x),vl(e,r.y,a.y,s.y),vl(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ul=class extends Ei{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,c=r[s===0?s:s-1],l=r[s],h=r[s>r.length-2?r.length-1:s+1],u=r[s>r.length-3?r.length-1:s+2];return i.set(g0(o,c.x,l.x,h.x,u.x),g0(o,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Se().fromArray(r))}return this}},_h=Object.freeze({__proto__:null,ArcCurve:vh,CatmullRomCurve3:lo,CubicBezierCurve:Ll,CubicBezierCurve3:yh,EllipseCurve:oo,LineCurve:Pl,LineCurve3:xh,QuadraticBezierCurve:Il,QuadraticBezierCurve3:Dl,SplineCurve:Ul}),Mh=class extends Ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _h[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,o=this.curves[a],c=o.getLength(),l=c===0?0:1-s/c;return o.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,c=s.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new _h[r.type]().fromJSON(r))}return this}},co=class extends Mh{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Pl(this.currentPoint.clone(),new Se(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Il(this.currentPoint.clone(),new Se(e,t),new Se(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let o=new Ll(this.currentPoint.clone(),new Se(e,t),new Se(i,r),new Se(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ul(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,a,s,o,c),this}absellipse(e,t,i,r,a,s,o,c){let l=new oo(e,t,i,r,a,s,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},es=class n extends ct{constructor(e=[new Se(0,-.5),new Se(.5,0),new Se(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=mt(r,0,2*Math.PI);let a=[],s=[],o=[],c=[],l=[],h=1/t,u=new F,d=new Se,p=new F,m=new F,v=new F,f=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:f=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,p.x=1*g,p.y=-f,p.z=0*g,v.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:f=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,p.x=1*g,p.y=-f,p.z=0*g,m.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),c.push(p.x,p.y,p.z),v.copy(m)}for(let y=0;y<=t;y++){let x=i+y*h*r,b=Math.sin(x),I=Math.cos(x);for(let R=0;R<=e.length-1;R++){u.x=e[R].x*b,u.y=e[R].y,u.z=e[R].x*I,s.push(u.x,u.y,u.z),d.x=y/t,d.y=R/(e.length-1),o.push(d.x,d.y);let k=c[3*R+0]*b,_=c[3*R+1],U=c[3*R+0]*I;l.push(k,_,U)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){let b=x+y*e.length,I=b,R=b+e.length,k=b+e.length+1,_=b+1;a.push(I,R,_),a.push(k,_,R)}this.setIndex(a),this.setAttribute("position",new Be(s,3)),this.setAttribute("uv",new Be(o,2)),this.setAttribute("normal",new Be(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},bh=class n extends es{constructor(e=1,t=1,i=4,r=8){let a=new co;a.absarc(0,-t/2,e,1.5*Math.PI,0),a.absarc(0,t/2,e,0,.5*Math.PI),super(a.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},ho=class n extends ct{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],c=[],l=new F,h=new Se;s.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*r;l.x=e*Math.cos(p),l.y=e*Math.sin(p),s.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(s[d]/e+1)/2,h.y=(s[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new Be(s,3)),this.setAttribute("normal",new Be(o,3)),this.setAttribute("uv",new Be(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},or=class n extends ct{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),a=Math.floor(a);let h=[],u=[],d=[],p=[],m=0,v=[],f=i/2,g=0;function y(x){let b=m,I=new Se,R=new F,k=0,_=x===!0?e:t,U=x===!0?1:-1;for(let P=1;P<=r;P++)u.push(0,f*U,0),d.push(0,U,0),p.push(.5,.5),m++;let W=m;for(let P=0;P<=r;P++){let j=P/r*c+o,$=Math.cos(j),Z=Math.sin(j);R.x=_*Z,R.y=f*U,R.z=_*$,u.push(R.x,R.y,R.z),d.push(0,U,0),I.x=.5*$+.5,I.y=.5*Z*U+.5,p.push(I.x,I.y),m++}for(let P=0;P<r;P++){let j=b+P,$=W+P;x===!0?h.push($,$+1,j):h.push($+1,$,j),k+=3}l.addGroup(g,k,x===!0?1:2),g+=k}(function(){let x=new F,b=new F,I=0,R=(t-e)/i;for(let k=0;k<=a;k++){let _=[],U=k/a,W=U*(t-e)+e;for(let P=0;P<=r;P++){let j=P/r,$=j*c+o,Z=Math.sin($),ee=Math.cos($);b.x=W*Z,b.y=-U*i+f,b.z=W*ee,u.push(b.x,b.y,b.z),x.set(Z,R,ee).normalize(),d.push(x.x,x.y,x.z),p.push(j,1-U),_.push(m++)}v.push(_)}for(let k=0;k<r;k++)for(let _=0;_<a;_++){let U=v[_][k],W=v[_+1][k],P=v[_+1][k+1],j=v[_][k+1];(e>0||_!==0)&&(h.push(U,W,j),I+=3),(t>0||_!==a-1)&&(h.push(W,P,j),I+=3)}l.addGroup(g,I,0),g+=I})(),s===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Be(u,3)),this.setAttribute("normal",new Be(d,3)),this.setAttribute("uv",new Be(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wh=class n extends or{constructor(e=1,t=1,i=32,r=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,i,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Aa=class n extends ct{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];function o(d,p,m,v){let f=v+1,g=[];for(let y=0;y<=f;y++){g[y]=[];let x=d.clone().lerp(m,y/f),b=p.clone().lerp(m,y/f),I=f-y;for(let R=0;R<=I;R++)g[y][R]=R===0&&y===f?x:x.clone().lerp(b,R/I)}for(let y=0;y<f;y++)for(let x=0;x<2*(f-y)-1;x++){let b=Math.floor(x/2);x%2==0?(c(g[y][b+1]),c(g[y+1][b]),c(g[y][b])):(c(g[y][b+1]),c(g[y+1][b+1]),c(g[y+1][b]))}}function c(d){a.push(d.x,d.y,d.z)}function l(d,p){let m=3*d;p.x=e[m+0],p.y=e[m+1],p.z=e[m+2]}function h(d,p,m,v){v<0&&d.x===1&&(s[p]=d.x-1),m.x===0&&m.z===0&&(s[p]=v/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new F,m=new F,v=new F;for(let f=0;f<t.length;f+=3)l(t[f+0],p),l(t[f+1],m),l(t[f+2],v),o(p,m,v,d)})(r),(function(d){let p=new F;for(let m=0;m<a.length;m+=3)p.x=a[m+0],p.y=a[m+1],p.z=a[m+2],p.normalize().multiplyScalar(d),a[m+0]=p.x,a[m+1]=p.y,a[m+2]=p.z})(i),(function(){let d=new F;for(let m=0;m<a.length;m+=3){d.x=a[m+0],d.y=a[m+1],d.z=a[m+2];let v=u(d)/2/Math.PI+.5,f=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);s.push(v,1-f)}var p;(function(){let m=new F,v=new F,f=new F,g=new F,y=new Se,x=new Se,b=new Se;for(let I=0,R=0;I<a.length;I+=9,R+=6){m.set(a[I+0],a[I+1],a[I+2]),v.set(a[I+3],a[I+4],a[I+5]),f.set(a[I+6],a[I+7],a[I+8]),y.set(s[R+0],s[R+1]),x.set(s[R+2],s[R+3]),b.set(s[R+4],s[R+5]),g.copy(m).add(v).add(f).divideScalar(3);let k=u(g);h(y,R+0,m,k),h(x,R+2,v,k),h(b,R+4,f,k)}})(),(function(){for(let m=0;m<s.length;m+=6){let v=s[m+0],f=s[m+2],g=s[m+4],y=Math.max(v,f,g),x=Math.min(v,f,g);y>.9&&x<.1&&(v<.2&&(s[m+0]+=1),f<.2&&(s[m+2]+=1),g<.2&&(s[m+4]+=1))}})()})(),this.setAttribute("position",new Be(a,3)),this.setAttribute("normal",new Be(a.slice(),3)),this.setAttribute("uv",new Be(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Sh=class n extends Aa{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},sh=new F,oh=new F,Bd=new F,lh=new sr,Th=class extends ct{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(Js*t),s=e.getIndex(),o=e.getAttribute("position"),c=s?s.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let m=0;m<c;m+=3){s?(l[0]=s.getX(m),l[1]=s.getX(m+1),l[2]=s.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:v,b:f,c:g}=lh;if(v.fromBufferAttribute(o,l[0]),f.fromBufferAttribute(o,l[1]),g.fromBufferAttribute(o,l[2]),lh.getNormal(Bd),u[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[1]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,u[2]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let y=0;y<3;y++){let x=(y+1)%3,b=u[y],I=u[x],R=lh[h[y]],k=lh[h[x]],_=`${b}_${I}`,U=`${I}_${b}`;U in d&&d[U]?(Bd.dot(d[U].normal)<=a&&(p.push(R.x,R.y,R.z),p.push(k.x,k.y,k.z)),d[U]=null):_ in d||(d[_]={index0:l[y],index1:l[x],normal:Bd.clone()})}}for(let m in d)if(d[m]){let{index0:v,index1:f}=d[m];sh.fromBufferAttribute(o,v),oh.fromBufferAttribute(o,f),p.push(sh.x,sh.y,sh.z),p.push(oh.x,oh.y,oh.z)}this.setAttribute("position",new Be(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Fl=class extends co{constructor(e){super(e),this.uuid=Ia(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new co().fromJSON(r))}return this}},Oy=function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,a=v0(n,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,c,l,h,u,d,p;if(i&&(a=(function(m,v,f,g){let y=[],x,b,I,R,k;for(x=0,b=v.length;x<b;x++)I=v[x]*g,R=x<b-1?v[x+1]*g:m.length,k=v0(m,I,R,g,!1),k===k.next&&(k.steiner=!0),y.push(Xy(k));for(y.sort(Wy),x=0;x<y.length;x++)f=qy(y[x],f);return f})(n,e,a,t)),n.length>80*t){o=l=n[0],c=h=n[1];for(let m=t;m<r;m+=t)u=n[m],d=n[m+1],u<o&&(o=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);p=Math.max(l-o,h-c),p=p!==0?32767/p:0}return zl(a,s,t,o,c,p,0),s};function v0(n,e,t,i,r){let a,s;if(r===(function(o,c,l,h){let u=0;for(let d=c,p=l-h;d<l;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u})(n,e,t,i)>0)for(a=e;a<t;a+=i)s=y0(a,n[a],n[a+1],s);else for(a=t-i;a>=e;a-=i)s=y0(a,n[a],n[a+1],s);return s&&mu(s,s.next)&&(Bl(s),s=s.next),s}function ts(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!mu(i,i.next)&&sn(i.prev,i,i.next)!==0)i=i.next;else{if(Bl(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function zl(n,e,t,i,r,a,s){if(!n)return;!s&&a&&(function(h,u,d,p){let m=h;do m.z===0&&(m.z=$d(m.x,m.y,u,d,p)),m.prevZ=m.prev,m.nextZ=m.next,m=m.next;while(m!==h);m.prevZ.nextZ=null,m.prevZ=null,(function(v){let f,g,y,x,b,I,R,k,_=1;do{for(g=v,v=null,b=null,I=0;g;){for(I++,y=g,R=0,f=0;f<_&&(R++,y=y.nextZ,y);f++);for(k=_;R>0||k>0&&y;)R!==0&&(k===0||!y||g.z<=y.z)?(x=g,g=g.nextZ,R--):(x=y,y=y.nextZ,k--),b?b.nextZ=x:v=x,x.prevZ=b,b=x;g=y}b.nextZ=null,_*=2}while(I>1)})(m)})(n,i,r,a);let o,c,l=n;for(;n.prev!==n.next;)if(o=n.prev,c=n.next,a?Vy(n,i,r,a):ky(n))e.push(o.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),Bl(n),n=c.next,l=c.next;else if((n=c)===l){s?s===1?zl(n=Gy(ts(n),e,t),e,t,i,r,a,2):s===2&&Hy(n,e,t,i,r,a):zl(ts(n),e,t,i,r,a,1);break}}function ky(n){let e=n.prev,t=n,i=n.next;if(sn(e,t,i)>=0)return!1;let r=e.x,a=t.x,s=i.x,o=e.y,c=t.y,l=i.y,h=r<a?r<s?r:s:a<s?a:s,u=o<c?o<l?o:l:c<l?c:l,d=r>a?r>s?r:s:a>s?a:s,p=o>c?o>l?o:l:c>l?c:l,m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&Ks(r,o,a,c,s,l,m.x,m.y)&&sn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Vy(n,e,t,i){let r=n.prev,a=n,s=n.next;if(sn(r,a,s)>=0)return!1;let o=r.x,c=a.x,l=s.x,h=r.y,u=a.y,d=s.y,p=o<c?o<l?o:l:c<l?c:l,m=h<u?h<d?h:d:u<d?u:d,v=o>c?o>l?o:l:c>l?c:l,f=h>u?h>d?h:d:u>d?u:d,g=$d(p,m,e,t,i),y=$d(v,f,e,t,i),x=n.prevZ,b=n.nextZ;for(;x&&x.z>=g&&b&&b.z<=y;){if(x.x>=p&&x.x<=v&&x.y>=m&&x.y<=f&&x!==r&&x!==s&&Ks(o,h,c,u,l,d,x.x,x.y)&&sn(x.prev,x,x.next)>=0||(x=x.prevZ,b.x>=p&&b.x<=v&&b.y>=m&&b.y<=f&&b!==r&&b!==s&&Ks(o,h,c,u,l,d,b.x,b.y)&&sn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;x&&x.z>=g;){if(x.x>=p&&x.x<=v&&x.y>=m&&x.y<=f&&x!==r&&x!==s&&Ks(o,h,c,u,l,d,x.x,x.y)&&sn(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;b&&b.z<=y;){if(b.x>=p&&b.x<=v&&b.y>=m&&b.y<=f&&b!==r&&b!==s&&Ks(o,h,c,u,l,d,b.x,b.y)&&sn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Gy(n,e,t){let i=n;do{let r=i.prev,a=i.next.next;!mu(r,a)&&xg(r,i,i.next,a)&&Nl(r,a)&&Nl(a,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(a.i/t|0),Bl(i),Bl(i.next),i=n=a),i=i.next}while(i!==n);return ts(i)}function Hy(n,e,t,i,r,a){let s=n;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&$y(s,o)){let c=_g(s,o);return s=ts(s,s.next),c=ts(c,c.next),zl(s,e,t,i,r,a,0),void zl(c,e,t,i,r,a,0)}o=o.next}s=s.next}while(s!==n)}function Wy(n,e){return n.x-e.x}function qy(n,e){let t=(function(r,a){let s,o=a,c=-1/0,l=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let f=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(f<=l&&f>c&&(c=f,s=o.x<o.next.x?o:o.next,f===l))return s}o=o.next}while(o!==a);if(!s)return null;let u=s,d=s.x,p=s.y,m,v=1/0;o=s;do l>=o.x&&o.x>=d&&l!==o.x&&Ks(h<p?l:c,h,d,p,h<p?c:l,h,o.x,o.y)&&(m=Math.abs(h-o.y)/(l-o.x),Nl(o,r)&&(m<v||m===v&&(o.x>s.x||o.x===s.x&&jy(s,o)))&&(s=o,v=m)),o=o.next;while(o!==u);return s})(n,e);if(!t)return e;let i=_g(t,n);return ts(i,i.next),ts(t,t.next)}function jy(n,e){return sn(n.prev,n,e.prev)<0&&sn(e.next,n,n.next)<0}function $d(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Xy(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Ks(n,e,t,i,r,a,s,o){return(r-s)*(e-o)>=(n-s)*(a-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(i-o)}function $y(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.next.i!==i.i&&xg(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(Nl(n,e)&&Nl(e,n)&&(function(t,i){let r=t,a=!1,s=(t.x+i.x)/2,o=(t.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&s<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==t);return a})(n,e)&&(sn(n.prev,n,e.prev)||sn(n,e.prev,e))||mu(n,e)&&sn(n.prev,n,n.next)>0&&sn(e.prev,e,e.next)>0)}function sn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function mu(n,e){return n.x===e.x&&n.y===e.y}function xg(n,e,t,i){let r=hh(sn(n,e,t)),a=hh(sn(n,e,i)),s=hh(sn(t,i,n)),o=hh(sn(t,i,e));return r!==a&&s!==o||!(r!==0||!ch(n,t,e))||!(a!==0||!ch(n,i,e))||!(s!==0||!ch(t,n,i))||!(o!==0||!ch(t,e,i))}function ch(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function hh(n){return n>0?1:n<0?-1:0}function Nl(n,e){return sn(n.prev,n,n.next)<0?sn(n,e,n.next)>=0&&sn(n,n.prev,e)>=0:sn(n,e,n.prev)<0||sn(n,n.next,e)<0}function _g(n,e){let t=new Yd(n.i,n.x,n.y),i=new Yd(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function y0(n,e,t,i){let r=new Yd(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Bl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Yd(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Yr=class n{static area(e){let t=e.length,i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],a=[];x0(e),_0(i,e);let s=e.length;t.forEach(x0);for(let c=0;c<t.length;c++)r.push(s),s+=t[c].length,_0(i,t[c]);let o=Oy(i,r);for(let c=0;c<o.length;c+=3)a.push(o.slice(c,c+3));return a}};function x0(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function _0(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ah=class n extends ct{constructor(e=new Fl([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],a=[];for(let o=0,c=e.length;o<c;o++)s(e[o]);function s(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Yy,x,b,I,R,k,_=!1;g&&(x=g.getSpacedPoints(h),_=!0,d=!1,b=g.computeFrenetFrames(h,!1),I=new F,R=new F,k=new F),d||(f=0,p=0,m=0,v=0);let U=o.extractPoints(l),W=U.shape,P=U.holes;if(!Yr.isClockWise(W)){W=W.reverse();for(let V=0,D=P.length;V<D;V++){let C=P[V];Yr.isClockWise(C)&&(P[V]=C.reverse())}}let j=Yr.triangulateShape(W,P),$=W;for(let V=0,D=P.length;V<D;V++){let C=P[V];W=W.concat(C)}function Z(V,D,C){return D||console.error("THREE.ExtrudeGeometry: vec does not exist"),V.clone().addScaledVector(D,C)}let ee=W.length,re=j.length;function ue(V,D,C){let w,T,G,oe=V.x-D.x,H=V.y-D.y,S=C.x-V.x,E=C.y-V.y,Y=oe*oe+H*H,ne=oe*E-H*S;if(Math.abs(ne)>Number.EPSILON){let Q=Math.sqrt(Y),le=Math.sqrt(S*S+E*E),fe=D.x-H/Q,xe=D.y+oe/Q,_e=((C.x-E/le-fe)*E-(C.y+S/le-xe)*S)/(oe*E-H*S);w=fe+oe*_e-V.x,T=xe+H*_e-V.y;let ce=w*w+T*T;if(ce<=2)return new Se(w,T);G=Math.sqrt(ce/2)}else{let Q=!1;oe>Number.EPSILON?S>Number.EPSILON&&(Q=!0):oe<-Number.EPSILON?S<-Number.EPSILON&&(Q=!0):Math.sign(H)===Math.sign(E)&&(Q=!0),Q?(w=-H,T=oe,G=Math.sqrt(Y)):(w=oe,T=H,G=Math.sqrt(Y/2))}return new Se(w/G,T/G)}let ae=[];for(let V=0,D=$.length,C=D-1,w=V+1;V<D;V++,C++,w++)C===D&&(C=0),w===D&&(w=0),ae[V]=ue($[V],$[C],$[w]);let de=[],se,X=ae.concat();for(let V=0,D=P.length;V<D;V++){let C=P[V];se=[];for(let w=0,T=C.length,G=T-1,oe=w+1;w<T;w++,G++,oe++)G===T&&(G=0),oe===T&&(oe=0),se[w]=ue(C[w],C[G],C[oe]);de.push(se),X=X.concat(se)}for(let V=0;V<f;V++){let D=V/f,C=p*Math.cos(D*Math.PI/2),w=m*Math.sin(D*Math.PI/2)+v;for(let T=0,G=$.length;T<G;T++){let oe=Z($[T],ae[T],w);te(oe.x,oe.y,-C)}for(let T=0,G=P.length;T<G;T++){let oe=P[T];se=de[T];for(let H=0,S=oe.length;H<S;H++){let E=Z(oe[H],se[H],w);te(E.x,E.y,-C)}}}let J=m+v;for(let V=0;V<ee;V++){let D=d?Z(W[V],X[V],J):W[V];_?(R.copy(b.normals[0]).multiplyScalar(D.x),I.copy(b.binormals[0]).multiplyScalar(D.y),k.copy(x[0]).add(R).add(I),te(k.x,k.y,k.z)):te(D.x,D.y,0)}for(let V=1;V<=h;V++)for(let D=0;D<ee;D++){let C=d?Z(W[D],X[D],J):W[D];_?(R.copy(b.normals[V]).multiplyScalar(C.x),I.copy(b.binormals[V]).multiplyScalar(C.y),k.copy(x[V]).add(R).add(I),te(k.x,k.y,k.z)):te(C.x,C.y,u/h*V)}for(let V=f-1;V>=0;V--){let D=V/f,C=p*Math.cos(D*Math.PI/2),w=m*Math.sin(D*Math.PI/2)+v;for(let T=0,G=$.length;T<G;T++){let oe=Z($[T],ae[T],w);te(oe.x,oe.y,u+C)}for(let T=0,G=P.length;T<G;T++){let oe=P[T];se=de[T];for(let H=0,S=oe.length;H<S;H++){let E=Z(oe[H],se[H],w);_?te(E.x,E.y+x[h-1].y,x[h-1].x+C):te(E.x,E.y,u+C)}}}function me(V,D){let C=V.length;for(;--C>=0;){let w=C,T=C-1;T<0&&(T=V.length-1);for(let G=0,oe=h+2*f;G<oe;G++){let H=ee*G,S=ee*(G+1);L(D+w+H,D+T+H,D+T+S,D+w+S)}}}function te(V,D,C){c.push(V),c.push(D),c.push(C)}function ge(V,D,C){A(V),A(D),A(C);let w=r.length/3,T=y.generateTopUV(i,r,w-3,w-2,w-1);z(T[0]),z(T[1]),z(T[2])}function L(V,D,C,w){A(V),A(D),A(w),A(D),A(C),A(w);let T=r.length/3,G=y.generateSideWallUV(i,r,T-6,T-3,T-2,T-1);z(G[0]),z(G[1]),z(G[3]),z(G[1]),z(G[2]),z(G[3])}function A(V){r.push(c[3*V+0]),r.push(c[3*V+1]),r.push(c[3*V+2])}function z(V){a.push(V.x),a.push(V.y)}(function(){let V=r.length/3;if(d){let D=0,C=ee*D;for(let w=0;w<re;w++){let T=j[w];ge(T[2]+C,T[1]+C,T[0]+C)}D=h+2*f,C=ee*D;for(let w=0;w<re;w++){let T=j[w];ge(T[0]+C,T[1]+C,T[2]+C)}}else{for(let D=0;D<re;D++){let C=j[D];ge(C[2],C[1],C[0])}for(let D=0;D<re;D++){let C=j[D];ge(C[0]+ee*h,C[1]+ee*h,C[2]+ee*h)}}i.addGroup(V,r.length/3-V,0)})(),(function(){let V=r.length/3,D=0;me($,D),D+=$.length;for(let C=0,w=P.length;C<w;C++){let T=P[C];me(T,D),D+=T.length}i.addGroup(V,r.length/3-V,1)})()}this.setAttribute("position",new Be(r,3)),this.setAttribute("uv",new Be(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(t))for(let a=0,s=t.length;a<s;a++){let o=t[a];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new _h[r.type]().fromJSON(r)),new n(i,e.options)}},Yy={generateTopUV:function(n,e,t,i,r){let a=e[3*t],s=e[3*t+1],o=e[3*i],c=e[3*i+1],l=e[3*r],h=e[3*r+1];return[new Se(a,s),new Se(o,c),new Se(l,h)]},generateSideWallUV:function(n,e,t,i,r,a){let s=e[3*t],o=e[3*t+1],c=e[3*t+2],l=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*r],p=e[3*r+1],m=e[3*r+2],v=e[3*a],f=e[3*a+1],g=e[3*a+2];return Math.abs(o-h)<Math.abs(s-l)?[new Se(s,1-c),new Se(l,1-u),new Se(d,1-m),new Se(v,1-g)]:[new Se(o,1-c),new Se(h,1-u),new Se(p,1-m),new Se(f,1-g)]}},Eh=class n extends Aa{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ch=class n extends Aa{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},zt=class n extends ct{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,h=c+1,u=e/o,d=t/c,p=[],m=[],v=[],f=[];for(let g=0;g<h;g++){let y=g*d-s;for(let x=0;x<l;x++){let b=x*u-a;m.push(b,-y,0),v.push(0,0,1),f.push(x/o),f.push(1-g/c)}}for(let g=0;g<c;g++)for(let y=0;y<o;y++){let x=y+l*g,b=y+l*(g+1),I=y+1+l*(g+1),R=y+1+l*g;p.push(x,b,R),p.push(b,I,R)}this.setIndex(p),this.setAttribute("position",new Be(m,3)),this.setAttribute("normal",new Be(v,3)),this.setAttribute("uv",new Be(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ea=class n extends ct{constructor(e=.5,t=1,i=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/(r=Math.max(1,r)),p=new F,m=new Se;for(let v=0;v<=r;v++){for(let f=0;f<=i;f++){let g=a+f/i*s;p.x=u*Math.cos(g),p.y=u*Math.sin(g),c.push(p.x,p.y,p.z),l.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let v=0;v<r;v++){let f=v*(i+1);for(let g=0;g<i;g++){let y=g+f,x=y,b=y+i+1,I=y+i+2,R=y+1;o.push(x,b,R),o.push(b,I,R)}}this.setIndex(o),this.setAttribute("position",new Be(c,3)),this.setAttribute("normal",new Be(l,3)),this.setAttribute("uv",new Be(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Rh=class n extends ct{constructor(e=new Fl([new Se(0,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],a=[],s=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;function l(h){let u=r.length/3,d=h.extractPoints(t),p=d.shape,m=d.holes;Yr.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,g=m.length;f<g;f++){let y=m[f];Yr.isClockWise(y)===!0&&(m[f]=y.reverse())}let v=Yr.triangulateShape(p,m);for(let f=0,g=m.length;f<g;f++){let y=m[f];p=p.concat(y)}for(let f=0,g=p.length;f<g;f++){let y=p[f];r.push(y.x,y.y,0),a.push(0,0,1),s.push(y.x,y.y)}for(let f=0,g=v.length;f<g;f++){let y=v[f],x=y[0]+u,b=y[1]+u,I=y[2]+u;i.push(x,b,I),c+=3}}this.setIndex(i),this.setAttribute("position",new Be(r,3)),this.setAttribute("normal",new Be(a,3)),this.setAttribute("uv",new Be(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let s=t[r];i.shapes.push(s.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];i.push(s)}return new n(i,e.curveSegments)}},Hi=class n extends ct{constructor(e=1,t=32,i=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(s+o,Math.PI),l=0,h=[],u=new F,d=new F,p=[],m=[],v=[],f=[];for(let g=0;g<=i;g++){let y=[],x=g/i,b=0;g===0&&s===0?b=.5/t:g===i&&c===Math.PI&&(b=-.5/t);for(let I=0;I<=t;I++){let R=I/t;u.x=-e*Math.cos(r+R*a)*Math.sin(s+x*o),u.y=e*Math.cos(s+x*o),u.z=e*Math.sin(r+R*a)*Math.sin(s+x*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),f.push(R+b,1-x),y.push(l++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<t;y++){let x=h[g][y+1],b=h[g][y],I=h[g+1][y],R=h[g+1][y+1];(g!==0||s>0)&&p.push(x,b,R),(g!==i-1||c<Math.PI)&&p.push(b,I,R)}this.setIndex(p),this.setAttribute("position",new Be(m,3)),this.setAttribute("normal",new Be(v,3)),this.setAttribute("uv",new Be(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Lh=class n extends Aa{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},uo=class n extends ct{constructor(e=1,t=.4,i=12,r=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);let s=[],o=[],c=[],l=[],h=new F,u=new F,d=new F;for(let p=0;p<=i;p++)for(let m=0;m<=r;m++){let v=m/r*a,f=p/i*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(v),u.y=(e+t*Math.cos(f))*Math.sin(v),u.z=t*Math.sin(f),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/r),l.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=r;m++){let v=(r+1)*p+m-1,f=(r+1)*(p-1)+m-1,g=(r+1)*(p-1)+m,y=(r+1)*p+m;s.push(v,f,y),s.push(f,g,y)}this.setIndex(s),this.setAttribute("position",new Be(o,3)),this.setAttribute("normal",new Be(c,3)),this.setAttribute("uv",new Be(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Ph=class n extends ct{constructor(e=1,t=.4,i=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:a,q:s},i=Math.floor(i),r=Math.floor(r);let o=[],c=[],l=[],h=[],u=new F,d=new F,p=new F,m=new F,v=new F,f=new F,g=new F;for(let x=0;x<=i;++x){let b=x/i*a*Math.PI*2;y(b,a,s,e,p),y(b+.01,a,s,e,m),f.subVectors(m,p),g.addVectors(m,p),v.crossVectors(f,g),g.crossVectors(v,f),v.normalize(),g.normalize();for(let I=0;I<=r;++I){let R=I/r*Math.PI*2,k=-t*Math.cos(R),_=t*Math.sin(R);u.x=p.x+(k*g.x+_*v.x),u.y=p.y+(k*g.y+_*v.y),u.z=p.z+(k*g.z+_*v.z),c.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),l.push(d.x,d.y,d.z),h.push(x/i),h.push(I/r)}}for(let x=1;x<=i;x++)for(let b=1;b<=r;b++){let I=(r+1)*(x-1)+(b-1),R=(r+1)*x+(b-1),k=(r+1)*x+b,_=(r+1)*(x-1)+b;o.push(I,R,_),o.push(R,k,_)}function y(x,b,I,R,k){let _=Math.cos(x),U=Math.sin(x),W=I/b*x,P=Math.cos(W);k.x=R*(2+P)*.5*_,k.y=R*(2+P)*U*.5,k.z=R*Math.sin(W)*.5}this.setIndex(o),this.setAttribute("position",new Be(c,3)),this.setAttribute("normal",new Be(l,3)),this.setAttribute("uv",new Be(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Ih=class n extends ct{constructor(e=new Dl(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,i=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new F,c=new F,l=new Se,h=new F,u=[],d=[],p=[],m=[];function v(f){h=e.getPointAt(f/t,h);let g=s.normals[f],y=s.binormals[f];for(let x=0;x<=r;x++){let b=x/r*Math.PI*2,I=Math.sin(b),R=-Math.cos(b);c.x=R*g.x+I*y.x,c.y=R*g.y+I*y.y,c.z=R*g.z+I*y.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,u.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)v(f);v(a===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let g=0;g<=r;g++)l.x=f/t,l.y=g/r,p.push(l.x,l.y)})(),(function(){for(let f=1;f<=t;f++)for(let g=1;g<=r;g++){let y=(r+1)*(f-1)+(g-1),x=(r+1)*f+(g-1),b=(r+1)*f+g,I=(r+1)*(f-1)+g;m.push(y,x,I),m.push(x,b,I)}})()})(),this.setIndex(m),this.setAttribute("position",new Be(u,3)),this.setAttribute("normal",new Be(d,3)),this.setAttribute("uv",new Be(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new _h[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Dh=class extends ct{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new F,a=new F;if(e.index!==null){let s=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let u=c[l],d=u.start;for(let p=d,m=d+u.count;p<m;p+=3)for(let v=0;v<3;v++){let f=o.getX(p+v),g=o.getX(p+(v+1)%3);r.fromBufferAttribute(s,f),a.fromBufferAttribute(s,g),M0(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,c=s.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,u=3*o+(l+1)%3;r.fromBufferAttribute(s,h),a.fromBufferAttribute(s,u),M0(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Be(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function M0(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var rb=Object.freeze({__proto__:null,BoxGeometry:Oi,CapsuleGeometry:bh,CircleGeometry:ho,ConeGeometry:wh,CylinderGeometry:or,DodecahedronGeometry:Sh,EdgesGeometry:Th,ExtrudeGeometry:Ah,IcosahedronGeometry:Eh,LatheGeometry:es,OctahedronGeometry:Ch,PlaneGeometry:zt,PolyhedronGeometry:Aa,RingGeometry:Ea,ShapeGeometry:Rh,SphereGeometry:Hi,TetrahedronGeometry:Lh,TorusGeometry:uo,TorusKnotGeometry:Ph,TubeGeometry:Ih,WireframeGeometry:Dh});var bt=class extends Ta{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Uh=class extends Ta{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fh=class extends Ta{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function uh(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Zy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ns=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];t:{e:{let s;n:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break n}if(e>=a)break t;{let o=t[1];e<o&&(i=2,a=o);for(let c=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0}}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},zh=class extends ns{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gd,endingEnd:Gd}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],c=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case Hd:a=e,o=2*t-i;break;case Wd:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Hd:s=e,c=2*i-t;break;case Wd:s=1,c=i+r[1]-r[0];break;default:s=e-1,c=t}let l=.5*(i-t),h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-t)/(r-t),v=m*m,f=v*m,g=-d*f+2*d*v-d*m,y=(1+d)*f+(-1.5-2*d)*v+(-.5+d)*m+1,x=(-1-p)*f+(1.5+p)*v+.5*m,b=p*f-p*v;for(let I=0;I!==o;++I)a[I]=g*s[h+I]+y*s[l+I]+x*s[c+I]+b*s[u+I];return a}},Nh=class extends ns{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)a[d]=s[l+d]*u+s[c+d]*h;return a}},Bh=class extends ns{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ni=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=uh(t,this.TimeBufferType),this.values=uh(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:uh(e.times,Array),values:uh(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Bh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Nh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case xl:t=this.InterpolantFactoryMethodDiscrete;break;case fh:t=this.InterpolantFactoryMethodLinear;break;case dh:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xl;case this.InterpolantFactoryMethodLinear:return fh;case this.InterpolantFactoryMethodSmooth:return dh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(s!==null&&s>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,s),e=!1;break}s=c}if(r!==void 0&&Zy(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===dh,a=e.length-1,s=1;for(let o=1;o<a;++o){let c=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(r)c=!0;else{let h=o*i,u=h-i,d=h+i;for(let p=0;p!==i;++p){let m=t[h+p];if(m!==t[u+p]||m!==t[d+p]){c=!0;break}}}if(c){if(o!==s){e[s]=e[o];let h=o*i,u=s*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,c=s*i,l=0;l!==i;++l)t[c+l]=t[o+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Ni.prototype.TimeBufferType=Float32Array,Ni.prototype.ValueBufferType=Float32Array,Ni.prototype.DefaultInterpolation=fh;var ba=class extends Ni{constructor(e,t,i){super(e,t,i)}};ba.prototype.ValueTypeName="bool",ba.prototype.ValueBufferType=Array,ba.prototype.DefaultInterpolation=xl,ba.prototype.InterpolantFactoryMethodLinear=void 0,ba.prototype.InterpolantFactoryMethodSmooth=void 0;var Oh=class extends Ni{};Oh.prototype.ValueTypeName="color";var kh=class extends Ni{};kh.prototype.ValueTypeName="number";var Vh=class extends ns{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=(i-t)/(r-t),l=e*o;for(let h=l+o;l!==h;l+=4)st.slerpFlat(a,0,s,l-o,s,l,c);return a}},Ol=class extends Ni{InterpolantFactoryMethodLinear(e){return new Vh(this.times,this.values,this.getValueSize(),e)}};Ol.prototype.ValueTypeName="quaternion",Ol.prototype.InterpolantFactoryMethodSmooth=void 0;var wa=class extends Ni{constructor(e,t,i){super(e,t,i)}};wa.prototype.ValueTypeName="string",wa.prototype.ValueBufferType=Array,wa.prototype.DefaultInterpolation=xl,wa.prototype.InterpolantFactoryMethodLinear=void 0,wa.prototype.InterpolantFactoryMethodSmooth=void 0;var Gh=class extends Ni{};Gh.prototype.ValueTypeName="vector";var Zd={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Hh=class{constructor(e,t,i){let r=this,a,s=!1,o=0,c=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){c++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,c),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,c),o===c&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],m=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},Mg=new Hh,po=class{constructor(e){this.manager=e!==void 0?e:Mg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(r,a){i.load(e,r,t,a)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};po.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wh=class extends po{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=Zd.get(e);if(s!==void 0)return a.manager.itemStart(e),setTimeout((function(){t&&t(s),a.manager.itemEnd(e)}),0),s;let o=io("img");function c(){h(),Zd.add(e,this),t&&t(this),a.manager.itemEnd(e)}function l(u){h(),r&&r(u),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),a.manager.itemStart(e),o.src=e,o}};var is=class extends po{constructor(e){super(e)}load(e,t,i,r){let a=new Ht,s=new Wh(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,(function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)}),i,r),a}},kl=class extends jn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Vl=class extends kl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Od=new Ue,b0=new F,w0=new F,Kd=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ea,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;b0.setFromMatrixPosition(e.matrixWorld),t.position.copy(b0),w0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(w0),t.updateMatrixWorld(),Od.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Od),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Od)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ab=new Ue,sb=new F,ob=new F;var Gl=class extends ki{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Jd=class extends Kd{constructor(){super(new Gl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rs=class extends kl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jn.DEFAULT_UP),this.updateMatrix(),this.target=new jn,this.shadow=new Jd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var as=class extends ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var lb=new Ue,cb=new Ue,hb=new Ue;var qh=class extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var ub=new F,db=new st,pb=new F,fb=new F;var mb=new F,gb=new st,vb=new F,yb=new F;var Gp="\\[\\]\\.:\\/",Ky=new RegExp("["+Gp+"]","g"),kd="[^"+Gp+"]",Jy="[^"+Gp.replace("\\.","")+"]",Qy=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",kd)+/(WCOD+)?/.source.replace("WCOD",Jy)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kd)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kd)+"$"),ex=["material","materials","bones","map"],Qt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ky,"")}static parseTrackName(e){let t=Qy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);ex.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let s=e[r];if(s===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qt.Composite=class{constructor(n,e,t){let i=t||Qt.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},Qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Qt.prototype.GetterByBindingType=[Qt.prototype._getValue_direct,Qt.prototype._getValue_array,Qt.prototype._getValue_arrayElement,Qt.prototype._getValue_toArray],Qt.prototype.SetterByBindingTypeAndVersioning=[[Qt.prototype._setValue_direct,Qt.prototype._setValue_direct_setNeedsUpdate,Qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_array,Qt.prototype._setValue_array_setNeedsUpdate,Qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_arrayElement,Qt.prototype._setValue_arrayElement_setNeedsUpdate,Qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_fromArray,Qt.prototype._setValue_fromArray_setNeedsUpdate,Qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xb=new Float32Array(1);var _b=new Ue;var Mb=new Se;var bb=new F,wb=new F;var Sb=new F;var Tb=new F,Ab=new Ue,Eb=new Ue;var Cb=new F,Rb=new Xe,Lb=new Xe;var Pb=new F,Ib=new F,Db=new F;var Ub=new F,Fb=new ki;var zb=new oi;var Nb=new F;function Hp(n,e,t,i){let r=(function(a){switch(a){case lr:case ap:return{byteLength:1,components:1};case go:case sp:case un:return{byteLength:2,components:1};case ou:case lu:return{byteLength:2,components:4};case Pa:case su:case Jn:return{byteLength:4,components:1};case op:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)})(i);switch(t){case 1021:case 1024:return n*e;case 1025:return n*e*2;case yo:case cu:return n*e/r.components*r.byteLength;case 1030:case 1031:return n*e*2/r.components*r.byteLength;case 1022:return n*e*3/r.components*r.byteLength;case dn:case 1033:return n*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(n,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(n,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(n/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(n/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");function qg(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function nx(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let o=a.array,c=a.usage,l=o.byteLength,h=n.createBuffer(),u;if(n.bindBuffer(s,h),n.bufferData(s,o,c),a.onUploadCallback(),o instanceof Float32Array)u=n.FLOAT;else if(o instanceof Uint16Array)u=a.isFloat16BufferAttribute?n.HALF_FLOAT:n.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=n.SHORT;else if(o instanceof Uint32Array)u=n.UNSIGNED_INT;else if(o instanceof Int32Array)u=n.INT;else if(o instanceof Int8Array)u=n.BYTE;else if(o instanceof Uint8Array)u=n.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=n.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:l}})(t,i));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let c=s.array,l=s.updateRanges;if(n.bindBuffer(o,a),l.length===0)n.bufferSubData(o,0,c);else{l.sort(((u,d)=>u.start-d.start));let h=0;for(let u=1;u<l.length;u++){let d=l[h],p=l[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,l[h]=p)}l.length=h+1;for(let u=0,d=l.length;u<d;u++){let p=l[u];n.bufferSubData(o,p.start*c.BYTES_PER_ELEMENT,c,p.start,p.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,i),r.version=t.version}}}}var ft={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Ie={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Wi={basic:{uniforms:Qn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:Qn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Xe(0)}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:Qn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:Qn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:Qn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Xe(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:Qn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:Qn([Ie.points,Ie.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:Qn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:Qn([Ie.common,Ie.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:Qn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:Qn([Ie.sprite,Ie.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distanceRGBA:{uniforms:Qn([Ie.common,Ie.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distanceRGBA_vert,fragmentShader:ft.distanceRGBA_frag},shadow:{uniforms:Qn([Ie.lights,Ie.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};Wi.physical={uniforms:Qn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var gu={r:0,b:0,g:0},hs=new xn,ix=new Ue;function rx(n,e,t,i,r,a,s){let o=new Xe(0),c,l,h=a===!0?0:1,u=null,d=0,p=null;function m(f){let g=f.isScene===!0?f.background:null;return g&&g.isTexture&&(g=(f.backgroundBlurriness>0?t:e).get(g)),g}function v(f,g){f.getRGB(gu,kp(n)),i.buffers.color.setClear(gu.r,gu.g,gu.b,g,s)}return{getClearColor:function(){return o},setClearColor:function(f,g=1){o.set(f),h=g,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(f){h=f,v(o,h)},render:function(f){let g=!1,y=m(f);y===null?v(o,h):y&&y.isColor&&(v(y,1),g=!0);let x=n.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,s):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(f,g){let y=m(g);y&&(y.isCubeTexture||y.mapping===jl)?(l===void 0&&(l=new We(new Oi(1,1,1),new Ut({name:"BackgroundCubeMaterial",uniforms:cs(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(x,b,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),hs.copy(g.backgroundRotation),hs.x*=-1,hs.y*=-1,hs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),l.material.uniforms.envMap.value=y,l.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ix.makeRotationFromEuler(hs)),l.material.toneMapped=Ct.getTransfer(y.colorSpace)!==Ot,u===y&&d===y.version&&p===n.toneMapping||(l.material.needsUpdate=!0,u=y,d=y.version,p=n.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new We(new zt(2,2),new Ut({name:"BackgroundMaterial",uniforms:cs(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:fo,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=Ct.getTransfer(y.colorSpace)!==Ot,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),u===y&&d===y.version&&p===n.toneMapping||(c.material.needsUpdate=!0,u=y,d=y.version,p=n.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}}}function ax(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=l(null),a=r,s=!1;function o(g){return n.bindVertexArray(g)}function c(g){return n.deleteVertexArray(g)}function l(g){let y=[],x=[],b=[];for(let I=0;I<t;I++)y[I]=0,x[I]=0,b[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:x,attributeDivisors:b,object:g,attributes:{},index:null}}function h(){let g=a.newAttributes;for(let y=0,x=g.length;y<x;y++)g[y]=0}function u(g){d(g,0)}function d(g,y){let x=a.newAttributes,b=a.enabledAttributes,I=a.attributeDivisors;x[g]=1,b[g]===0&&(n.enableVertexAttribArray(g),b[g]=1),I[g]!==y&&(n.vertexAttribDivisor(g,y),I[g]=y)}function p(){let g=a.newAttributes,y=a.enabledAttributes;for(let x=0,b=y.length;x<b;x++)y[x]!==g[x]&&(n.disableVertexAttribArray(x),y[x]=0)}function m(g,y,x,b,I,R,k){k===!0?n.vertexAttribIPointer(g,y,x,I,R):n.vertexAttribPointer(g,y,x,b,I,R)}function v(){f(),s=!0,a!==r&&(a=r,o(a.object))}function f(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(g,y,x,b,I){let R=!1,k=(function(_,U,W){let P=W.wireframe===!0,j=i[_.id];j===void 0&&(j={},i[_.id]=j);let $=j[U.id];$===void 0&&($={},j[U.id]=$);let Z=$[P];return Z===void 0&&(Z=l(n.createVertexArray()),$[P]=Z),Z})(b,x,y);a!==k&&(a=k,o(a.object)),R=(function(_,U,W,P){let j=a.attributes,$=U.attributes,Z=0,ee=W.getAttributes();for(let re in ee)if(ee[re].location>=0){let ue=j[re],ae=$[re];if(ae===void 0&&(re==="instanceMatrix"&&_.instanceMatrix&&(ae=_.instanceMatrix),re==="instanceColor"&&_.instanceColor&&(ae=_.instanceColor)),ue===void 0||ue.attribute!==ae||ae&&ue.data!==ae.data)return!0;Z++}return a.attributesNum!==Z||a.index!==P})(g,b,x,I),R&&(function(_,U,W,P){let j={},$=U.attributes,Z=0,ee=W.getAttributes();for(let re in ee)if(ee[re].location>=0){let ue=$[re];ue===void 0&&(re==="instanceMatrix"&&_.instanceMatrix&&(ue=_.instanceMatrix),re==="instanceColor"&&_.instanceColor&&(ue=_.instanceColor));let ae={};ae.attribute=ue,ue&&ue.data&&(ae.data=ue.data),j[re]=ae,Z++}a.attributes=j,a.attributesNum=Z,a.index=P})(g,b,x,I),I!==null&&e.update(I,n.ELEMENT_ARRAY_BUFFER),(R||s)&&(s=!1,(function(_,U,W,P){h();let j=P.attributes,$=W.getAttributes(),Z=U.defaultAttributeValues;for(let ee in $){let re=$[ee];if(re.location>=0){let ue=j[ee];if(ue===void 0&&(ee==="instanceMatrix"&&_.instanceMatrix&&(ue=_.instanceMatrix),ee==="instanceColor"&&_.instanceColor&&(ue=_.instanceColor)),ue!==void 0){let ae=ue.normalized,de=ue.itemSize,se=e.get(ue);if(se===void 0)continue;let X=se.buffer,J=se.type,me=se.bytesPerElement,te=J===n.INT||J===n.UNSIGNED_INT||ue.gpuType===su;if(ue.isInterleavedBufferAttribute){let ge=ue.data,L=ge.stride,A=ue.offset;if(ge.isInstancedInterleavedBuffer){for(let z=0;z<re.locationSize;z++)d(re.location+z,ge.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let z=0;z<re.locationSize;z++)u(re.location+z);n.bindBuffer(n.ARRAY_BUFFER,X);for(let z=0;z<re.locationSize;z++)m(re.location+z,de/re.locationSize,J,ae,L*me,(A+de/re.locationSize*z)*me,te)}else{if(ue.isInstancedBufferAttribute){for(let ge=0;ge<re.locationSize;ge++)d(re.location+ge,ue.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let ge=0;ge<re.locationSize;ge++)u(re.location+ge);n.bindBuffer(n.ARRAY_BUFFER,X);for(let ge=0;ge<re.locationSize;ge++)m(re.location+ge,de/re.locationSize,J,ae,de*me,de/re.locationSize*ge*me,te)}}else if(Z!==void 0){let ae=Z[ee];if(ae!==void 0)switch(ae.length){case 2:n.vertexAttrib2fv(re.location,ae);break;case 3:n.vertexAttrib3fv(re.location,ae);break;case 4:n.vertexAttrib4fv(re.location,ae);break;default:n.vertexAttrib1fv(re.location,ae)}}}}p()})(g,y,x,b),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))},reset:v,resetDefaultState:f,dispose:function(){v();for(let g in i){let y=i[g];for(let x in y){let b=y[x];for(let I in b)c(b[I].object),delete b[I];delete y[x]}delete i[g]}},releaseStatesOfGeometry:function(g){if(i[g.id]===void 0)return;let y=i[g.id];for(let x in y){let b=y[x];for(let I in b)c(b[I].object),delete b[I];delete y[x]}delete i[g.id]},releaseStatesOfProgram:function(g){for(let y in i){let x=i[y];if(x[g.id]===void 0)continue;let b=x[g.id];for(let I in b)c(b[I].object),delete b[I];delete x[g.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function sx(n,e,t){let i;function r(a,s,o){o!==0&&(n.drawArraysInstanced(i,a,s,o),t.update(s,i,o))}this.setMode=function(a){i=a},this.render=function(a,s){n.drawArrays(i,a,s),t.update(s,i,1)},this.renderInstances=r,this.renderMultiDraw=function(a,s,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,s,0,o);let c=0;for(let l=0;l<o;l++)c+=s[l];t.update(c,i,1)},this.renderMultiDrawInstances=function(a,s,o,c){if(o===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let h=0;h<a.length;h++)r(a[h],s[h],c[h]);else{l.multiDrawArraysInstancedWEBGL(i,a,0,s,0,c,0,o);let h=0;for(let u=0;u<o;u++)h+=s[u]*c[u];t.update(h,i,1)}}}function ox(n,e,t,i){let r;function a(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let c=t.logarithmicDepthBuffer===!0,l=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(d){return d===dn||i.convert(d)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==lr&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==Jn&&!p)},precision:s,logarithmicDepthBuffer:c,reverseDepthBuffer:l,maxTextures:h,maxVertexTextures:u,maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:n.getParameter(n.MAX_SAMPLES)}}function lx(n){let e=this,t=null,i=0,r=!1,a=!1,s=new Sr,o=new Ze,c={value:null,needsUpdate:!1};function l(h,u,d,p){let m=h!==null?h.length:0,v=null;if(m!==0){if(v=c.value,p!==!0||v===null){let f=d+4*m,g=u.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<f)&&(v=new Float32Array(f));for(let y=0,x=d;y!==m;++y,x+=4)s.copy(h[y]).applyMatrix4(g,o),s.normal.toArray(v,x),v[x+3]=s.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,v}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||r;return r=u,i=h.length,d},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=l(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,m=h.clipIntersection,v=h.clipShadows,f=n.get(h);if(!r||p===null||p.length===0||a&&!v)a?l(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let g=a?0:i,y=4*g,x=f.clippingState||null;c.value=x,x=l(p,u,y,d);for(let b=0;b!==y;++b)x[b]=t[b];f.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=g}}}function cx(n){let e=new WeakMap;function t(r,a){return a===iu?r.mapping=ss:a===ru&&(r.mapping=os),r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping;if(a===iu||a===ru){if(e.has(r))return t(e.get(r).texture,r.mapping);{let s=r.image;if(s&&s.height>0){let o=new so(s.height);return o.fromEquirectangularTexture(n,r),e.set(r,o),r.addEventListener("dispose",i),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var bg=[.125,.215,.35,.446,.526,.582],$l=20,Wp=new Gl,wg=new Xe,qp=null,jp=0,Xp=0,$p=!1,ds=(1+Math.sqrt(5))/2,xo=1/ds,Sg=[new F(-ds,xo,0),new F(ds,xo,0),new F(-xo,0,ds),new F(xo,0,ds),new F(0,ds,-xo),new F(0,ds,xo),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],ps=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){qp=this._renderer.getRenderTarget(),jp=this._renderer.getActiveCubeFace(),Xp=this._renderer.getActiveMipmapLevel(),$p=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ag(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qp,jp,Xp),this._renderer.xr.enabled=$p,e.scissorTest=!1,vu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ss||e.mapping===os?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qp=this._renderer.getRenderTarget(),jp=this._renderer.getActiveCubeFace(),Xp=this._renderer.getActiveMipmapLevel(),$p=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:an,minFilter:an,generateMipmaps:!1,type:un,format:dn,colorSpace:Zr,depthBuffer:!1},r=Tg(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tg(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(s){let o=[],c=[],l=[],h=s,u=s-4+1+bg.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);c.push(p);let m=1/p;d>s-4?m=bg[d-s+4-1]:d===0&&(m=0),l.push(m);let v=1/(p-2),f=-v,g=1+v,y=[f,f,g,f,g,g,f,f,g,g,f,g],x=6,b=6,I=3,R=2,k=1,_=new Float32Array(I*b*x),U=new Float32Array(R*b*x),W=new Float32Array(k*b*x);for(let j=0;j<x;j++){let $=j%3*2/3-1,Z=j>2?0:-1,ee=[$,Z,0,$+2/3,Z,0,$+2/3,Z+1,0,$,Z,0,$+2/3,Z+1,0,$,Z+1,0];_.set(ee,I*b*j),U.set(y,R*b*j);let re=[j,j,j,j,j,j];W.set(re,k*b*j)}let P=new ct;P.setAttribute("position",new Je(_,I)),P.setAttribute("uv",new Je(U,R)),P.setAttribute("faceIndex",new Je(W,k)),o.push(P),h>4&&h--}return{lodPlanes:o,sizeLods:c,sigmas:l}})(a)),this._blurMaterial=(function(s,o,c){let l=new Float32Array($l),h=new F(0,1,0);return new Ut({name:"SphericalGaussianBlur",defines:{n:$l,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:af(),fragmentShader:`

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
		`,blending:Ca,depthTest:!1,depthWrite:!1})})(a,e,t)}return r}_compileMaterial(e){let t=new We(this._lodPlanes[0],e);this._renderer.compile(t,Wp)}_sceneToCubeUV(e,t,i,r){let a=new vn(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,h=c.toneMapping;c.getClearColor(wg),c.toneMapping=na,c.autoClear=!1;let u=new li({name:"PMREM.Background",side:ci,depthWrite:!1,depthTest:!1}),d=new We(new Oi,u),p=!1,m=e.background;m?m.isColor&&(u.color.copy(m),e.background=null,p=!0):(u.color.copy(wg),p=!0);for(let v=0;v<6;v++){let f=v%3;f===0?(a.up.set(0,s[v],0),a.lookAt(o[v],0,0)):f===1?(a.up.set(0,0,s[v]),a.lookAt(0,o[v],0)):(a.up.set(0,s[v],0),a.lookAt(0,0,o[v]));let g=this._cubeSize;vu(r,f*g,v>2?g:0,g,g),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}d.geometry.dispose(),d.material.dispose(),c.toneMapping=h,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===ss||e.mapping===os;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ag());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new We(this._lodPlanes[0],a);a.uniforms.envMap.value=e;let o=this._cubeSize;vu(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(s,Wp)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Sg[(r-a-1)%Sg.length];this._blur(e,a-1,a,s,o)}t.autoClear=i}_blur(e,t,i,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,o){let c=this._renderer,l=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new We(this._lodPlanes[r],l),u=l.uniforms,d=this._sizeLods[i]-1,p=isFinite(a)?Math.PI/(2*d):2*Math.PI/39,m=a/p,v=isFinite(a)?1+Math.floor(3*m):$l;v>$l&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let f=[],g=0;for(let b=0;b<$l;++b){let I=b/m,R=Math.exp(-I*I/2);f.push(R),b===0?g+=R:b<v&&(g+=2*R)}for(let b=0;b<f.length;b++)f[b]=f[b]/g;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=f,u.latitudinal.value=s==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:y}=this;u.dTheta.value=p,u.mipInt.value=y-i;let x=this._sizeLods[r];vu(t,3*x*(r>y-4?r-y+4:0),4*(this._cubeSize-x),3*x,2*x),c.setRenderTarget(t),c.render(h,Wp)}};function Tg(n,e,t){let i=new yn(n,e,t);return i.texture.mapping=jl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function vu(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Ag(){return new Ut({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:af(),fragmentShader:`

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
		`,blending:Ca,depthTest:!1,depthWrite:!1})}function Eg(){return new Ut({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:af(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ca,depthTest:!1,depthWrite:!1})}function af(){return`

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
	`}function hx(n){let e=new WeakMap,t=null;function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping,s=a===iu||a===ru,o=a===ss||a===os;if(s||o){let c=e.get(r),l=c!==void 0?c.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==l)return t===null&&(t=new ps(n)),c=s?t.fromEquirectangular(r,c):t.fromCubemap(r,c),c.texture.pmremVersion=r.pmremVersion,e.set(r,c),c.texture;if(c!==void 0)return c.texture;{let h=r.image;return s&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let m=0;m<p;m++)u[m]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new ps(n)),c=s?t.fromEquirectangular(r):t.fromCubemap(r),c.texture.pmremVersion=r.pmremVersion,e.set(r,c),r.addEventListener("dispose",i),c.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function ux(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&ls("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function dx(n,e,t,i){let r={},a=new WeakMap;function s(c){let l=c.target;l.index!==null&&e.remove(l.index);for(let u in l.attributes)e.remove(l.attributes[u]);l.removeEventListener("dispose",s),delete r[l.id];let h=a.get(l);h&&(e.remove(h),a.delete(l)),i.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function o(c){let l=[],h=c.index,u=c.attributes.position,d=0;if(h!==null){let v=h.array;d=h.version;for(let f=0,g=v.length;f<g;f+=3){let y=v[f+0],x=v[f+1],b=v[f+2];l.push(y,x,x,b,b,y)}}else{if(u===void 0)return;{let v=u.array;d=u.version;for(let f=0,g=v.length/3-1;f<g;f+=3){let y=f+0,x=f+1,b=f+2;l.push(y,x,x,b,b,y)}}}let p=new(Op(l)?Tl:Sl)(l,1);p.version=d;let m=a.get(c);m&&e.remove(m),a.set(c,p)}return{get:function(c,l){return r[l.id]===!0||(l.addEventListener("dispose",s),r[l.id]=!0,t.memory.geometries++),l},update:function(c){let l=c.attributes;for(let h in l)e.update(l[h],n.ARRAY_BUFFER)},getWireframeAttribute:function(c){let l=a.get(c);if(l){let h=c.index;h!==null&&l.version<h.version&&o(c)}else o(c);return a.get(c)}}}function px(n,e,t){let i,r,a;function s(o,c,l){l!==0&&(n.drawElementsInstanced(i,c,r,o*a,l),t.update(c,i,l))}this.setMode=function(o){i=o},this.setIndex=function(o){r=o.type,a=o.bytesPerElement},this.render=function(o,c){n.drawElements(i,c,r,o*a),t.update(c,i,1)},this.renderInstances=s,this.renderMultiDraw=function(o,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,r,o,0,l);let h=0;for(let u=0;u<l;u++)h+=c[u];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,c,l,h){if(l===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)s(o[d]/a,c[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(i,c,0,r,o,0,h,0,l);let d=0;for(let p=0;p<l;p++)d+=c[p]*h[p];t.update(d,i,1)}}}function fx(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function mx(n,e,t){let i=new WeakMap,r=new Ye;return{update:function(a,s,o){let c=a.morphTargetInfluences,l=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=l!==void 0?l.length:0,u=i.get(s);if(u===void 0||u.count!==h){let _=function(){R.dispose(),i.delete(s),s.removeEventListener("dispose",_)};u!==void 0&&u.texture.dispose();let d=s.morphAttributes.position!==void 0,p=s.morphAttributes.normal!==void 0,m=s.morphAttributes.color!==void 0,v=s.morphAttributes.position||[],f=s.morphAttributes.normal||[],g=s.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),m===!0&&(y=3);let x=s.attributes.position.count*y,b=1;x>e.maxTextureSize&&(b=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let I=new Float32Array(x*b*4*h),R=new Sa(I,x,b,h);R.type=Jn,R.needsUpdate=!0;let k=4*y;for(let U=0;U<h;U++){let W=v[U],P=f[U],j=g[U],$=x*b*4*U;for(let Z=0;Z<W.count;Z++){let ee=Z*k;d===!0&&(r.fromBufferAttribute(W,Z),I[$+ee+0]=r.x,I[$+ee+1]=r.y,I[$+ee+2]=r.z,I[$+ee+3]=0),p===!0&&(r.fromBufferAttribute(P,Z),I[$+ee+4]=r.x,I[$+ee+5]=r.y,I[$+ee+6]=r.z,I[$+ee+7]=0),m===!0&&(r.fromBufferAttribute(j,Z),I[$+ee+8]=r.x,I[$+ee+9]=r.y,I[$+ee+10]=r.z,I[$+ee+11]=j.itemSize===4?r.w:1)}}u={count:h,texture:R,size:new Se(x,b)},i.set(s,u),s.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let m=0;m<c.length;m++)d+=c[m];let p=s.morphTargetsRelative?1:1-d;o.getUniforms().setValue(n,"morphTargetBaseInfluence",p),o.getUniforms().setValue(n,"morphTargetInfluences",c)}o.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}}}function gx(n,e,t,i){let r=new WeakMap;function a(s){let o=s.target;o.removeEventListener("dispose",a),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=i.render.frame,c=s.geometry,l=e.get(s,c);if(r.get(l)!==o&&(e.update(l),r.set(l,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),r.get(s)!==o&&(t.update(s.instanceMatrix,n.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,n.ARRAY_BUFFER),r.set(s,o))),s.isSkinnedMesh){let h=s.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return l},dispose:function(){r=new WeakMap}}}var jg=new Ht,Cg=new Rl(1,1),Xg=new Sa,$g=new ro,Yg=new Al,Rg=[],Lg=[],Pg=new Float32Array(16),Ig=new Float32Array(9),Dg=new Float32Array(4);function Mo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=Rg[r];if(a===void 0&&(a=new Float32Array(r),Rg[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function In(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Dn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function _u(n,e){let t=Lg[e];t===void 0&&(t=new Int32Array(e),Lg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function vx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function yx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;n.uniform2fv(this.addr,e),Dn(t,e)}}function xx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(In(t,e))return;n.uniform3fv(this.addr,e),Dn(t,e)}}function _x(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;n.uniform4fv(this.addr,e),Dn(t,e)}}function Mx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(In(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Dn(t,e)}else{if(In(t,i))return;Dg.set(i),n.uniformMatrix2fv(this.addr,!1,Dg),Dn(t,i)}}function bx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(In(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Dn(t,e)}else{if(In(t,i))return;Ig.set(i),n.uniformMatrix3fv(this.addr,!1,Ig),Dn(t,i)}}function wx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(In(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Dn(t,e)}else{if(In(t,i))return;Pg.set(i),n.uniformMatrix4fv(this.addr,!1,Pg),Dn(t,i)}}function Sx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Tx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;n.uniform2iv(this.addr,e),Dn(t,e)}}function Ax(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(In(t,e))return;n.uniform3iv(this.addr,e),Dn(t,e)}}function Ex(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;n.uniform4iv(this.addr,e),Dn(t,e)}}function Cx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Rx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;n.uniform2uiv(this.addr,e),Dn(t,e)}}function Lx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(In(t,e))return;n.uniform3uiv(this.addr,e),Dn(t,e)}}function Px(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;n.uniform4uiv(this.addr,e),Dn(t,e)}}function Ix(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),a;i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),this.type===n.SAMPLER_2D_SHADOW?(Cg.compareFunction=zp,a=Cg):a=jg,t.setTexture2D(e||a,r)}function Dx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||$g,r)}function Ux(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Yg,r)}function Fx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Xg,r)}function zx(n,e){n.uniform1fv(this.addr,e)}function Nx(n,e){let t=Mo(e,this.size,2);n.uniform2fv(this.addr,t)}function Bx(n,e){let t=Mo(e,this.size,3);n.uniform3fv(this.addr,t)}function Ox(n,e){let t=Mo(e,this.size,4);n.uniform4fv(this.addr,t)}function kx(n,e){let t=Mo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Vx(n,e){let t=Mo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Gx(n,e){let t=Mo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Hx(n,e){n.uniform1iv(this.addr,e)}function Wx(n,e){n.uniform2iv(this.addr,e)}function qx(n,e){n.uniform3iv(this.addr,e)}function jx(n,e){n.uniform4iv(this.addr,e)}function Xx(n,e){n.uniform1uiv(this.addr,e)}function $x(n,e){n.uniform2uiv(this.addr,e)}function Yx(n,e){n.uniform3uiv(this.addr,e)}function Zx(n,e){n.uniform4uiv(this.addr,e)}function Kx(n,e,t){let i=this.cache,r=e.length,a=_u(t,r);In(i,a)||(n.uniform1iv(this.addr,a),Dn(i,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||jg,a[s])}function Jx(n,e,t){let i=this.cache,r=e.length,a=_u(t,r);In(i,a)||(n.uniform1iv(this.addr,a),Dn(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||$g,a[s])}function Qx(n,e,t){let i=this.cache,r=e.length,a=_u(t,r);In(i,a)||(n.uniform1iv(this.addr,a),Dn(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||Yg,a[s])}function e_(n,e,t){let i=this.cache,r=e.length,a=_u(t,r);In(i,a)||(n.uniform1iv(this.addr,a),Dn(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Xg,a[s])}var Zp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return vx;case 35664:return yx;case 35665:return xx;case 35666:return _x;case 35674:return Mx;case 35675:return bx;case 35676:return wx;case 5124:case 35670:return Sx;case 35667:case 35671:return Tx;case 35668:case 35672:return Ax;case 35669:case 35673:return Ex;case 5125:return Cx;case 36294:return Rx;case 36295:return Lx;case 36296:return Px;case 35678:case 36198:case 36298:case 36306:case 35682:return Ix;case 35679:case 36299:case 36307:return Dx;case 35680:case 36300:case 36308:case 36293:return Ux;case 36289:case 36303:case 36311:case 36292:return Fx}})(t.type)}},Kp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return zx;case 35664:return Nx;case 35665:return Bx;case 35666:return Ox;case 35674:return kx;case 35675:return Vx;case 35676:return Gx;case 5124:case 35670:return Hx;case 35667:case 35671:return Wx;case 35668:case 35672:return qx;case 35669:case 35673:return jx;case 5125:return Xx;case 36294:return $x;case 36295:return Yx;case 36296:return Zx;case 35678:case 36198:case 36298:case 36306:case 35682:return Kx;case 35679:case 36299:case 36307:return Jx;case 35680:case 36300:case 36308:case 36293:return Qx;case 36289:case 36303:case 36311:case 36292:return e_}})(t.type)}},Jp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},Yp=/(\w+)(\])?(\[|\.)?/g;function Ug(n,e){n.seq.push(e),n.map[e.id]=e}function t_(n,e,t){let i=n.name,r=i.length;for(Yp.lastIndex=0;;){let a=Yp.exec(i),s=Yp.lastIndex,o=a[1],c=a[2]==="]",l=a[3];if(c&&(o|=0),l===void 0||l==="["&&s+2===r){Ug(t,l===void 0?new Zp(o,n,e):new Kp(o,n,e));break}{let h=t.map[o];h===void 0&&(h=new Jp(o),Ug(t,h)),t=h}}}var _o=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r);t_(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function Fg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var n_=0,zg=new Ze;function Ng(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,c){let l=o.split(`
`),h=[],u=Math.max(c-6,0),d=Math.min(c+6,l.length);for(let p=u;p<d;p++){let m=p+1;h.push(`${m===c?">":" "} ${m}: ${l[p]}`)}return h.join(`
`)})(n.getShaderSource(e),s)}return r}function i_(n,e){let t=(function(i){Ct._getMatrix(zg,Ct.workingColorSpace,i);let r=`mat3( ${zg.elements.map((a=>a.toFixed(4)))} )`;switch(Ct.getTransfer(i)){case _l:return[r,"LinearTransferOETF"];case Ot:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function r_(n,e){let t;switch(e){case H0:t="Linear";break;case W0:t="Reinhard";break;case q0:t="Cineon";break;case nu:t="ACESFilmic";break;case X0:t="AgX";break;case $0:t="Neutral";break;case j0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var yu=new F;function a_(){return Ct.getLuminanceCoefficients(yu),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${yu.x.toFixed(4)}, ${yu.y.toFixed(4)}, ${yu.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yl(n){return n!==""}function Bg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Og(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var s_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qp(n){return n.replace(s_,l_)}var o_=new Map;function l_(n,e){let t=ft[e];if(t===void 0){let i=o_.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=ft[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return Qp(t)}var c_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kg(n){return n.replace(c_,h_)}function h_(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Vg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function u_(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,c=(function(P){let j="SHADOWMAP_TYPE_BASIC";return P.shadowMapType===ep?j="SHADOWMAP_TYPE_PCF":P.shadowMapType===jh?j="SHADOWMAP_TYPE_PCF_SOFT":P.shadowMapType===Ar&&(j="SHADOWMAP_TYPE_VSM"),j})(t),l=(function(P){let j="ENVMAP_TYPE_CUBE";if(P.envMap)switch(P.envMapMode){case ss:case os:j="ENVMAP_TYPE_CUBE";break;case jl:j="ENVMAP_TYPE_CUBE_UV"}return j})(t),h=(function(P){let j="ENVMAP_MODE_REFLECTION";return P.envMap&&P.envMapMode===os&&(j="ENVMAP_MODE_REFRACTION"),j})(t),u=(function(P){let j="ENVMAP_BLENDING_NONE";if(P.envMap)switch(P.combine){case k0:j="ENVMAP_BLENDING_MULTIPLY";break;case V0:j="ENVMAP_BLENDING_MIX";break;case G0:j="ENVMAP_BLENDING_ADD"}return j})(t),d=(function(P){let j=P.envMapCubeUVHeight;if(j===null)return null;let $=Math.log2(j)-2,Z=1/j;return{texelWidth:1/(3*Math.max(Math.pow(2,$),112)),texelHeight:Z,maxMip:$}})(t),p=(function(P){return[P.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",P.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yl).join(`
`)})(t),m=(function(P){let j=[];for(let $ in P){let Z=P[$];Z!==!1&&j.push("#define "+$+" "+Z)}return j.join(`
`)})(a),v=r.createProgram(),f,g,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Yl).join(`
`),f.length>0&&(f+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Yl).join(`
`),g.length>0&&(g+=`
`)):(f=[Vg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yl).join(`
`),g=[Vg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==na?"#define TONE_MAPPING":"",t.toneMapping!==na?ft.tonemapping_pars_fragment:"",t.toneMapping!==na?r_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,i_("linearToOutputTexel",t.outputColorSpace),a_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yl).join(`
`)),s=Qp(s),s=Bg(s,t),s=Og(s,t),o=Qp(o),o=Bg(o,t),o=Og(o,t),s=kg(s),o=kg(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,g=["#define varying in",t.glslVersion===Bp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=y+f+s,b=y+g+o,I=Fg(r,r.VERTEX_SHADER,x),R=Fg(r,r.FRAGMENT_SHADER,b);function k(P){if(n.debug.checkShaderErrors){let j=r.getProgramInfoLog(v).trim(),$=r.getShaderInfoLog(I).trim(),Z=r.getShaderInfoLog(R).trim(),ee=!0,re=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(ee=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,I,R);else{let ue=Ng(r,I,"vertex"),ae=Ng(r,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+j+`
`+ue+`
`+ae)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):$!==""&&Z!==""||(re=!1);re&&(P.diagnostics={runnable:ee,programLog:j,vertexShader:{log:$,prefix:f},fragmentShader:{log:Z,prefix:g}})}r.deleteShader(I),r.deleteShader(R),_=new _o(r,v),U=(function(j,$){let Z={},ee=j.getProgramParameter($,j.ACTIVE_ATTRIBUTES);for(let re=0;re<ee;re++){let ue=j.getActiveAttrib($,re),ae=ue.name,de=1;ue.type===j.FLOAT_MAT2&&(de=2),ue.type===j.FLOAT_MAT3&&(de=3),ue.type===j.FLOAT_MAT4&&(de=4),Z[ae]={type:ue.type,location:j.getAttribLocation($,ae),locationSize:de}}return Z})(r,v)}let _,U;r.attachShader(v,I),r.attachShader(v,R),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v),this.getUniforms=function(){return _===void 0&&k(this),_},this.getAttributes=function(){return U===void 0&&k(this),U};let W=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return W===!1&&(W=r.getProgramParameter(v,37297)),W},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=n_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=R,this}var d_=0,ef=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new tf(e),t.set(e,i)),i}},tf=class{constructor(e){this.id=d_++,this.code=e,this.usedTimes=0}};function p_(n,e,t,i,r,a,s){let o=new wl,c=new ef,l=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(f){return l.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,g,y,x,b){let I=x.fog,R=b.geometry,k=f.isMeshStandardMaterial?x.environment:null,_=(f.isMeshStandardMaterial?t:e).get(f.envMap||k),U=_&&_.mapping===jl?_.image.height:null,W=m[f.type];f.precision!==null&&(p=r.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let P=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,j=P!==void 0?P.length:0,$,Z,ee,re,ue=0;if(R.morphAttributes.position!==void 0&&(ue=1),R.morphAttributes.normal!==void 0&&(ue=2),R.morphAttributes.color!==void 0&&(ue=3),W){let Pt=Wi[W];$=Pt.vertexShader,Z=Pt.fragmentShader}else $=f.vertexShader,Z=f.fragmentShader,c.update(f),ee=c.getVertexShaderID(f),re=c.getFragmentShaderID(f);let ae=n.getRenderTarget(),de=n.state.buffers.depth.getReversed(),se=b.isInstancedMesh===!0,X=b.isBatchedMesh===!0,J=!!f.map,me=!!f.matcap,te=!!_,ge=!!f.aoMap,L=!!f.lightMap,A=!!f.bumpMap,z=!!f.normalMap,V=!!f.displacementMap,D=!!f.emissiveMap,C=!!f.metalnessMap,w=!!f.roughnessMap,T=f.anisotropy>0,G=f.clearcoat>0,oe=f.dispersion>0,H=f.iridescence>0,S=f.sheen>0,E=f.transmission>0,Y=T&&!!f.anisotropyMap,ne=G&&!!f.clearcoatMap,Q=G&&!!f.clearcoatNormalMap,le=G&&!!f.clearcoatRoughnessMap,fe=H&&!!f.iridescenceMap,xe=H&&!!f.iridescenceThicknessMap,_e=S&&!!f.sheenColorMap,ce=S&&!!f.sheenRoughnessMap,Te=!!f.specularMap,Re=!!f.specularColorMap,Me=!!f.specularIntensityMap,be=E&&!!f.transmissionMap,Ae=E&&!!f.thicknessMap,Le=!!f.gradientMap,je=!!f.alphaMap,tt=f.alphaTest>0,He=!!f.alphaHash,nt=!!f.extensions,lt=na;f.toneMapped&&(ae!==null&&ae.isXRRenderTarget!==!0||(lt=n.toneMapping));let K={shaderID:W,shaderType:f.type,shaderName:f.name,vertexShader:$,fragmentShader:Z,defines:f.defines,customVertexShaderID:ee,customFragmentShaderID:re,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:X,batchingColor:X&&b._colorsTexture!==null,instancing:se,instancingColor:se&&b.instanceColor!==null,instancingMorph:se&&b.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ae===null?n.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Zr,alphaToCoverage:!!f.alphaToCoverage,map:J,matcap:me,envMap:te,envMapMode:te&&_.mapping,envMapCubeUVHeight:U,aoMap:ge,lightMap:L,bumpMap:A,normalMap:z,displacementMap:d&&V,emissiveMap:D,normalMapObjectSpace:z&&f.normalMapType===ag,normalMapTangentSpace:z&&f.normalMapType===rg,metalnessMap:C,roughnessMap:w,anisotropy:T,anisotropyMap:Y,clearcoat:G,clearcoatMap:ne,clearcoatNormalMap:Q,clearcoatRoughnessMap:le,dispersion:oe,iridescence:H,iridescenceMap:fe,iridescenceThicknessMap:xe,sheen:S,sheenColorMap:_e,sheenRoughnessMap:ce,specularMap:Te,specularColorMap:Re,specularIntensityMap:Me,transmission:E,transmissionMap:be,thicknessMap:Ae,gradientMap:Le,opaque:f.transparent===!1&&f.blending===Hl&&f.alphaToCoverage===!1,alphaMap:je,alphaTest:tt,alphaHash:He,combine:f.combine,mapUv:J&&v(f.map.channel),aoMapUv:ge&&v(f.aoMap.channel),lightMapUv:L&&v(f.lightMap.channel),bumpMapUv:A&&v(f.bumpMap.channel),normalMapUv:z&&v(f.normalMap.channel),displacementMapUv:V&&v(f.displacementMap.channel),emissiveMapUv:D&&v(f.emissiveMap.channel),metalnessMapUv:C&&v(f.metalnessMap.channel),roughnessMapUv:w&&v(f.roughnessMap.channel),anisotropyMapUv:Y&&v(f.anisotropyMap.channel),clearcoatMapUv:ne&&v(f.clearcoatMap.channel),clearcoatNormalMapUv:Q&&v(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&v(f.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&v(f.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&v(f.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&v(f.sheenColorMap.channel),sheenRoughnessMapUv:ce&&v(f.sheenRoughnessMap.channel),specularMapUv:Te&&v(f.specularMap.channel),specularColorMapUv:Re&&v(f.specularColorMap.channel),specularIntensityMapUv:Me&&v(f.specularIntensityMap.channel),transmissionMapUv:be&&v(f.transmissionMap.channel),thicknessMapUv:Ae&&v(f.thicknessMap.channel),alphaMapUv:je&&v(f.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(z||T),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!R.attributes.uv&&(J||je),fog:!!I,useFog:f.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:f.flatShading===!0,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:de,skinning:b.isSkinnedMesh===!0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ue,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.enabled&&y.length>0,shadowMapType:n.shadowMap.type,toneMapping:lt,decodeVideoTexture:J&&f.map.isVideoTexture===!0&&Ct.getTransfer(f.map.colorSpace)===Ot,decodeVideoTextureEmissive:D&&f.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(f.emissiveMap.colorSpace)===Ot,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Nt,flipSided:f.side===ci,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:nt&&f.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&f.extensions.multiDraw===!0||X)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return K.vertexUv1s=l.has(1),K.vertexUv2s=l.has(2),K.vertexUv3s=l.has(3),l.clear(),K},getProgramCacheKey:function(f){let g=[];if(f.shaderID?g.push(f.shaderID):(g.push(f.customVertexShaderID),g.push(f.customFragmentShaderID)),f.defines!==void 0)for(let y in f.defines)g.push(y),g.push(f.defines[y]);return f.isRawShaderMaterial===!1&&((function(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)})(g,f),(function(y,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),y.push(o.mask)})(g,f),g.push(n.outputColorSpace)),g.push(f.customProgramCacheKey),g.join()},getUniforms:function(f){let g=m[f.type],y;if(g){let x=Wi[g];y=yg.clone(x.uniforms)}else y=f.uniforms;return y},acquireProgram:function(f,g){let y;for(let x=0,b=h.length;x<b;x++){let I=h[x];if(I.cacheKey===g){y=I,++y.usedTimes;break}}return y===void 0&&(y=new u_(n,g,f,a),h.push(y)),y},releaseProgram:function(f){if(--f.usedTimes==0){let g=h.indexOf(f);h[g]=h[h.length-1],h.pop(),f.destroy()}},releaseShaderCache:function(f){c.remove(f)},programs:h,dispose:function(){c.dispose()}}}function f_(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function m_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Gg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Hg(){let n=[],e=0,t=[],i=[],r=[];function a(s,o,c,l,h,u){let d=n[e];return d===void 0?(d={id:s.id,object:s,geometry:o,material:c,groupOrder:l,renderOrder:s.renderOrder,z:h,group:u},n[e]=d):(d.id=s.id,d.object=s,d.geometry=o,d.material=c,d.groupOrder=l,d.renderOrder=s.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(s,o,c,l,h,u){let d=a(s,o,c,l,h,u);c.transmission>0?i.push(d):c.transparent===!0?r.push(d):t.push(d)},unshift:function(s,o,c,l,h,u){let d=a(s,o,c,l,h,u);c.transmission>0?i.unshift(d):c.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let s=e,o=n.length;s<o;s++){let c=n[s];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(s,o){t.length>1&&t.sort(s||m_),i.length>1&&i.sort(o||Gg),r.length>1&&r.sort(o||Gg)}}}function g_(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new Hg,n.set(e,[r])):t>=i.length?(r=new Hg,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function v_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Xe};break;case"SpotLight":t={position:new F,direction:new F,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new F,halfWidth:new F,halfHeight:new F}}return n[e.id]=t,t}}}var y_=0;function x_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function __(n){let e=new v_,t=(function(){let o={};return{get:function(c){if(o[c.id]!==void 0)return o[c.id];let l;switch(c.type){case"DirectionalLight":case"SpotLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3}}return o[c.id]=l,l}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new F);let r=new F,a=new Ue,s=new Ue;return{setup:function(o){let c=0,l=0,h=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let u=0,d=0,p=0,m=0,v=0,f=0,g=0,y=0,x=0,b=0,I=0;o.sort(x_);for(let k=0,_=o.length;k<_;k++){let U=o[k],W=U.color,P=U.intensity,j=U.distance,$=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)c+=W.r*P,l+=W.g*P,h+=W.b*P;else if(U.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(U.sh.coefficients[Z],P);I++}else if(U.isDirectionalLight){let Z=e.get(U);if(Z.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let ee=U.shadow,re=t.get(U);re.shadowIntensity=ee.intensity,re.shadowBias=ee.bias,re.shadowNormalBias=ee.normalBias,re.shadowRadius=ee.radius,re.shadowMapSize=ee.mapSize,i.directionalShadow[u]=re,i.directionalShadowMap[u]=$,i.directionalShadowMatrix[u]=U.shadow.matrix,f++}i.directional[u]=Z,u++}else if(U.isSpotLight){let Z=e.get(U);Z.position.setFromMatrixPosition(U.matrixWorld),Z.color.copy(W).multiplyScalar(P),Z.distance=j,Z.coneCos=Math.cos(U.angle),Z.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Z.decay=U.decay,i.spot[p]=Z;let ee=U.shadow;if(U.map&&(i.spotLightMap[x]=U.map,x++,ee.updateMatrices(U),U.castShadow&&b++),i.spotLightMatrix[p]=ee.matrix,U.castShadow){let re=t.get(U);re.shadowIntensity=ee.intensity,re.shadowBias=ee.bias,re.shadowNormalBias=ee.normalBias,re.shadowRadius=ee.radius,re.shadowMapSize=ee.mapSize,i.spotShadow[p]=re,i.spotShadowMap[p]=$,y++}p++}else if(U.isRectAreaLight){let Z=e.get(U);Z.color.copy(W).multiplyScalar(P),Z.halfWidth.set(.5*U.width,0,0),Z.halfHeight.set(0,.5*U.height,0),i.rectArea[m]=Z,m++}else if(U.isPointLight){let Z=e.get(U);if(Z.color.copy(U.color).multiplyScalar(U.intensity),Z.distance=U.distance,Z.decay=U.decay,U.castShadow){let ee=U.shadow,re=t.get(U);re.shadowIntensity=ee.intensity,re.shadowBias=ee.bias,re.shadowNormalBias=ee.normalBias,re.shadowRadius=ee.radius,re.shadowMapSize=ee.mapSize,re.shadowCameraNear=ee.camera.near,re.shadowCameraFar=ee.camera.far,i.pointShadow[d]=re,i.pointShadowMap[d]=$,i.pointShadowMatrix[d]=U.shadow.matrix,g++}i.point[d]=Z,d++}else if(U.isHemisphereLight){let Z=e.get(U);Z.skyColor.copy(U.color).multiplyScalar(P),Z.groundColor.copy(U.groundColor).multiplyScalar(P),i.hemi[v]=Z,v++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ie.LTC_FLOAT_1,i.rectAreaLTC2=Ie.LTC_FLOAT_2):(i.rectAreaLTC1=Ie.LTC_HALF_1,i.rectAreaLTC2=Ie.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=l,i.ambient[2]=h;let R=i.hash;R.directionalLength===u&&R.pointLength===d&&R.spotLength===p&&R.rectAreaLength===m&&R.hemiLength===v&&R.numDirectionalShadows===f&&R.numPointShadows===g&&R.numSpotShadows===y&&R.numSpotMaps===x&&R.numLightProbes===I||(i.directional.length=u,i.spot.length=p,i.rectArea.length=m,i.point.length=d,i.hemi.length=v,i.directionalShadow.length=f,i.directionalShadowMap.length=f,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=f,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=y+x-b,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=I,R.directionalLength=u,R.pointLength=d,R.spotLength=p,R.rectAreaLength=m,R.hemiLength=v,R.numDirectionalShadows=f,R.numPointShadows=g,R.numSpotShadows=y,R.numSpotMaps=x,R.numLightProbes=I,i.version=y_++)},setupView:function(o,c){let l=0,h=0,u=0,d=0,p=0,m=c.matrixWorldInverse;for(let v=0,f=o.length;v<f;v++){let g=o[v];if(g.isDirectionalLight){let y=i.directional[l];y.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),l++}else if(g.isSpotLight){let y=i.spot[u];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),u++}else if(g.isRectAreaLight){let y=i.rectArea[d];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),s.identity(),a.copy(g.matrixWorld),a.premultiply(m),s.extractRotation(a),y.halfWidth.set(.5*g.width,0,0),y.halfHeight.set(0,.5*g.height,0),y.halfWidth.applyMatrix4(s),y.halfHeight.applyMatrix4(s),d++}else if(g.isPointLight){let y=i.point[h];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),h++}else if(g.isHemisphereLight){let y=i.hemi[p];y.direction.setFromMatrixPosition(g.matrixWorld),y.direction.transformDirection(m),p++}}},state:i}}function Wg(n){let e=new __(n),t=[],i=[],r={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(a){r.camera=a,t.length=0,i.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(a){e.setupView(t,a)},pushLight:function(a){t.push(a)},pushShadow:function(a){i.push(a)}}}function M_(n){let e=new WeakMap;return{get:function(t,i=0){let r=e.get(t),a;return r===void 0?(a=new Wg(n),e.set(t,[a])):i>=r.length?(a=new Wg(n),r.push(a)):a=r[i],a},dispose:function(){e=new WeakMap}}}function b_(n,e,t){let i=new ea,r=new Se,a=new Se,s=new Ye,o=new Uh({depthPacking:ig}),c=new Fh,l={},h=t.maxTextureSize,u={[fo]:ci,[ci]:fo,[Nt]:Nt},d=new Ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new ct;m.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new We(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ep;let g=this.type;function y(R,k){let _=e.update(v);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new yn(r.x,r.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(k,null,_,d,v,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(k,null,_,p,v,null)}function x(R,k,_,U){let W=null,P=_.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(P!==void 0)W=P;else if(W=_.isPointLight===!0?c:o,n.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0){let j=W.uuid,$=k.uuid,Z=l[j];Z===void 0&&(Z={},l[j]=Z);let ee=Z[$];ee===void 0&&(ee=W.clone(),Z[$]=ee,k.addEventListener("dispose",I)),W=ee}return W.visible=k.visible,W.wireframe=k.wireframe,W.side=U===Ar?k.shadowSide!==null?k.shadowSide:k.side:k.shadowSide!==null?k.shadowSide:u[k.side],W.alphaMap=k.alphaMap,W.alphaTest=k.alphaTest,W.map=k.map,W.clipShadows=k.clipShadows,W.clippingPlanes=k.clippingPlanes,W.clipIntersection=k.clipIntersection,W.displacementMap=k.displacementMap,W.displacementScale=k.displacementScale,W.displacementBias=k.displacementBias,W.wireframeLinewidth=k.wireframeLinewidth,W.linewidth=k.linewidth,_.isPointLight===!0&&W.isMeshDistanceMaterial===!0&&(n.properties.get(W).light=_),W}function b(R,k,_,U,W){if(R.visible===!1)return;if(R.layers.test(k.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&W===Ar)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,R.matrixWorld);let j=e.update(R),$=R.material;if(Array.isArray($)){let Z=j.groups;for(let ee=0,re=Z.length;ee<re;ee++){let ue=Z[ee],ae=$[ue.materialIndex];if(ae&&ae.visible){let de=x(R,ae,U,W);R.onBeforeShadow(n,R,k,_,j,de,ue),n.renderBufferDirect(_,null,j,de,R,ue),R.onAfterShadow(n,R,k,_,j,de,ue)}}}else if($.visible){let Z=x(R,$,U,W);R.onBeforeShadow(n,R,k,_,j,Z,null),n.renderBufferDirect(_,null,j,Z,R,null),R.onAfterShadow(n,R,k,_,j,Z,null)}}let P=R.children;for(let j=0,$=P.length;j<$;j++)b(P[j],k,_,U,W)}function I(R){R.target.removeEventListener("dispose",I);for(let k in l){let _=l[k],U=R.target.uuid;U in _&&(_[U].dispose(),delete _[U])}}this.render=function(R,k,_){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||R.length===0)return;let U=n.getRenderTarget(),W=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),j=n.state;j.setBlending(Ca),j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let $=g!==Ar&&this.type===Ar,Z=g===Ar&&this.type!==Ar;for(let ee=0,re=R.length;ee<re;ee++){let ue=R[ee],ae=ue.shadow;if(ae===void 0){console.warn("THREE.WebGLShadowMap:",ue,"has no shadow.");continue}if(ae.autoUpdate===!1&&ae.needsUpdate===!1)continue;r.copy(ae.mapSize);let de=ae.getFrameExtents();if(r.multiply(de),a.copy(ae.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/de.x),r.x=a.x*de.x,ae.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/de.y),r.y=a.y*de.y,ae.mapSize.y=a.y)),ae.map===null||$===!0||Z===!0){let X=this.type!==Ar?{minFilter:Bi,magFilter:Bi}:{};ae.map!==null&&ae.map.dispose(),ae.map=new yn(r.x,r.y,X),ae.map.texture.name=ue.name+".shadowMap",ae.camera.updateProjectionMatrix()}n.setRenderTarget(ae.map),n.clear();let se=ae.getViewportCount();for(let X=0;X<se;X++){let J=ae.getViewport(X);s.set(a.x*J.x,a.y*J.y,a.x*J.z,a.y*J.w),j.viewport(s),ae.updateMatrices(ue,X),i=ae.getFrustum(),b(k,_,ae.camera,ue,this.type)}ae.isPointLightShadow!==!0&&this.type===Ar&&y(ae,_),ae.needsUpdate=!1}g=this.type,f.needsUpdate=!1,n.setRenderTarget(U,W,P)}}var w_={[Yh]:Zh,[Kh]:eu,[Jh]:tu,[ql]:Qh,[Zh]:Yh,[eu]:Kh,[tu]:Jh,[Qh]:ql};function S_(n,e){let t=new function(){let w=!1,T=new Ye,G=null,oe=new Ye(0,0,0,0);return{setMask:function(H){G===H||w||(n.colorMask(H,H,H,H),G=H)},setLocked:function(H){w=H},setClear:function(H,S,E,Y,ne){ne===!0&&(H*=Y,S*=Y,E*=Y),T.set(H,S,E,Y),oe.equals(T)===!1&&(n.clearColor(H,S,E,Y),oe.copy(T))},reset:function(){w=!1,G=null,oe.set(-1,0,0,0)}}},i=new function(){let w=!1,T=!1,G=null,oe=null,H=null;return{setReversed:function(S){if(T!==S){let E=e.get("EXT_clip_control");T?E.clipControlEXT(E.LOWER_LEFT_EXT,E.ZERO_TO_ONE_EXT):E.clipControlEXT(E.LOWER_LEFT_EXT,E.NEGATIVE_ONE_TO_ONE_EXT);let Y=H;H=null,this.setClear(Y)}T=S},getReversed:function(){return T},setTest:function(S){S?te(n.DEPTH_TEST):ge(n.DEPTH_TEST)},setMask:function(S){G===S||w||(n.depthMask(S),G=S)},setFunc:function(S){if(T&&(S=w_[S]),oe!==S){switch(S){case Yh:n.depthFunc(n.NEVER);break;case Zh:n.depthFunc(n.ALWAYS);break;case Kh:n.depthFunc(n.LESS);break;case ql:n.depthFunc(n.LEQUAL);break;case Jh:n.depthFunc(n.EQUAL);break;case Qh:n.depthFunc(n.GEQUAL);break;case eu:n.depthFunc(n.GREATER);break;case tu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}oe=S}},setLocked:function(S){w=S},setClear:function(S){H!==S&&(T&&(S=1-S),n.clearDepth(S),H=S)},reset:function(){w=!1,G=null,oe=null,H=null,T=!1}}},r=new function(){let w=!1,T=null,G=null,oe=null,H=null,S=null,E=null,Y=null,ne=null;return{setTest:function(Q){w||(Q?te(n.STENCIL_TEST):ge(n.STENCIL_TEST))},setMask:function(Q){T===Q||w||(n.stencilMask(Q),T=Q)},setFunc:function(Q,le,fe){G===Q&&oe===le&&H===fe||(n.stencilFunc(Q,le,fe),G=Q,oe=le,H=fe)},setOp:function(Q,le,fe){S===Q&&E===le&&Y===fe||(n.stencilOp(Q,le,fe),S=Q,E=le,Y=fe)},setLocked:function(Q){w=Q},setClear:function(Q){ne!==Q&&(n.clearStencil(Q),ne=Q)},reset:function(){w=!1,T=null,G=null,oe=null,H=null,S=null,E=null,Y=null,ne=null}}},a=new WeakMap,s=new WeakMap,o={},c={},l=new WeakMap,h=[],u=null,d=!1,p=null,m=null,v=null,f=null,g=null,y=null,x=null,b=new Xe(0,0,0),I=0,R=!1,k=null,_=null,U=null,W=null,P=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,Z=0,ee=n.getParameter(n.VERSION);ee.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(ee)[1]),$=Z>=1):ee.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),$=Z>=2);let re=null,ue={},ae=n.getParameter(n.SCISSOR_BOX),de=n.getParameter(n.VIEWPORT),se=new Ye().fromArray(ae),X=new Ye().fromArray(de);function J(w,T,G,oe){let H=new Uint8Array(4),S=n.createTexture();n.bindTexture(w,S),n.texParameteri(w,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(w,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let E=0;E<G;E++)w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY?n.texImage3D(T,0,n.RGBA,1,1,oe,0,n.RGBA,n.UNSIGNED_BYTE,H):n.texImage2D(T+E,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,H);return S}let me={};function te(w){o[w]!==!0&&(n.enable(w),o[w]=!0)}function ge(w){o[w]!==!1&&(n.disable(w),o[w]=!1)}me[n.TEXTURE_2D]=J(n.TEXTURE_2D,n.TEXTURE_2D,1),me[n.TEXTURE_CUBE_MAP]=J(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[n.TEXTURE_2D_ARRAY]=J(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),me[n.TEXTURE_3D]=J(n.TEXTURE_3D,n.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),r.setClear(0),te(n.DEPTH_TEST),i.setFunc(ql),V(!1),D(Qd),te(n.CULL_FACE),z(Ca);let L={[mo]:n.FUNC_ADD,[A0]:n.FUNC_SUBTRACT,[E0]:n.FUNC_REVERSE_SUBTRACT};L[C0]=n.MIN,L[R0]=n.MAX;let A={[ta]:n.ZERO,[La]:n.ONE,[Xh]:n.SRC_COLOR,[$h]:n.SRC_ALPHA,[F0]:n.SRC_ALPHA_SATURATE,[D0]:n.DST_COLOR,[P0]:n.DST_ALPHA,[L0]:n.ONE_MINUS_SRC_COLOR,[Wl]:n.ONE_MINUS_SRC_ALPHA,[U0]:n.ONE_MINUS_DST_COLOR,[I0]:n.ONE_MINUS_DST_ALPHA,[z0]:n.CONSTANT_COLOR,[N0]:n.ONE_MINUS_CONSTANT_COLOR,[B0]:n.CONSTANT_ALPHA,[O0]:n.ONE_MINUS_CONSTANT_ALPHA};function z(w,T,G,oe,H,S,E,Y,ne,Q){if(w!==Ca){if(d===!1&&(te(n.BLEND),d=!0),w===Ra)H=H||T,S=S||G,E=E||oe,T===m&&H===g||(n.blendEquationSeparate(L[T],L[H]),m=T,g=H),G===v&&oe===f&&S===y&&E===x||(n.blendFuncSeparate(A[G],A[oe],A[S],A[E]),v=G,f=oe,y=S,x=E),Y.equals(b)!==!1&&ne===I||(n.blendColor(Y.r,Y.g,Y.b,ne),b.copy(Y),I=ne),p=w,R=!1;else if(w!==p||Q!==R){if(m===mo&&g===mo||(n.blendEquation(n.FUNC_ADD),m=mo,g=mo),Q)switch(w){case Hl:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case tp:n.blendFunc(n.ONE,n.ONE);break;case np:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ip:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}else switch(w){case Hl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case tp:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case np:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ip:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}v=null,f=null,y=null,x=null,b.set(0,0,0),I=0,p=w,R=Q}}else d===!0&&(ge(n.BLEND),d=!1)}function V(w){k!==w&&(w?n.frontFace(n.CW):n.frontFace(n.CCW),k=w)}function D(w){w!==S0?(te(n.CULL_FACE),w!==_&&(w===Qd?n.cullFace(n.BACK):w===T0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ge(n.CULL_FACE),_=w}function C(w,T,G){w?(te(n.POLYGON_OFFSET_FILL),W===T&&P===G||(n.polygonOffset(T,G),W=T,P=G)):ge(n.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:r},enable:te,disable:ge,bindFramebuffer:function(w,T){return c[w]!==T&&(n.bindFramebuffer(w,T),c[w]=T,w===n.DRAW_FRAMEBUFFER&&(c[n.FRAMEBUFFER]=T),w===n.FRAMEBUFFER&&(c[n.DRAW_FRAMEBUFFER]=T),!0)},drawBuffers:function(w,T){let G=h,oe=!1;if(w){G=l.get(T),G===void 0&&(G=[],l.set(T,G));let H=w.textures;if(G.length!==H.length||G[0]!==n.COLOR_ATTACHMENT0){for(let S=0,E=H.length;S<E;S++)G[S]=n.COLOR_ATTACHMENT0+S;G.length=H.length,oe=!0}}else G[0]!==n.BACK&&(G[0]=n.BACK,oe=!0);oe&&n.drawBuffers(G)},useProgram:function(w){return u!==w&&(n.useProgram(w),u=w,!0)},setBlending:z,setMaterial:function(w,T){w.side===Nt?ge(n.CULL_FACE):te(n.CULL_FACE);let G=w.side===ci;T&&(G=!G),V(G),w.blending===Hl&&w.transparent===!1?z(Ca):z(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),i.setFunc(w.depthFunc),i.setTest(w.depthTest),i.setMask(w.depthWrite),t.setMask(w.colorWrite);let oe=w.stencilWrite;r.setTest(oe),oe&&(r.setMask(w.stencilWriteMask),r.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),r.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),C(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):ge(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:V,setCullFace:D,setLineWidth:function(w){w!==U&&($&&n.lineWidth(w),U=w)},setPolygonOffset:C,setScissorTest:function(w){w?te(n.SCISSOR_TEST):ge(n.SCISSOR_TEST)},activeTexture:function(w){w===void 0&&(w=n.TEXTURE0+j-1),re!==w&&(n.activeTexture(w),re=w)},bindTexture:function(w,T,G){G===void 0&&(G=re===null?n.TEXTURE0+j-1:re);let oe=ue[G];oe===void 0&&(oe={type:void 0,texture:void 0},ue[G]=oe),oe.type===w&&oe.texture===T||(re!==G&&(n.activeTexture(G),re=G),n.bindTexture(w,T||me[w]),oe.type=w,oe.texture=T)},unbindTexture:function(){let w=ue[re];w!==void 0&&w.type!==void 0&&(n.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexImage3D:function(){try{n.compressedTexImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage2D:function(){try{n.texImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage3D:function(){try{n.texImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},updateUBOMapping:function(w,T){let G=s.get(T);G===void 0&&(G=new WeakMap,s.set(T,G));let oe=G.get(w);oe===void 0&&(oe=n.getUniformBlockIndex(T,w.name),G.set(w,oe))},uniformBlockBinding:function(w,T){let G=s.get(T).get(w);a.get(T)!==G&&(n.uniformBlockBinding(T,G,w.__bindingPointIndex),a.set(T,G))},texStorage2D:function(){try{n.texStorage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texStorage3D:function(){try{n.texStorage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage2D:function(){try{n.texSubImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage3D:function(){try{n.texSubImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},scissor:function(w){se.equals(w)===!1&&(n.scissor(w.x,w.y,w.z,w.w),se.copy(w))},viewport:function(w){X.equals(w)===!1&&(n.viewport(w.x,w.y,w.z,w.w),X.copy(w))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),o={},re=null,ue={},c={},l=new WeakMap,h=[],u=null,d=!1,p=null,m=null,v=null,f=null,g=null,y=null,x=null,b=new Xe(0,0,0),I=0,R=!1,k=null,_=null,U=null,W=null,P=null,se.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),t.reset(),i.reset(),r.reset()}}}function T_(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),l=new Se,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,A){return p?new OffscreenCanvas(L,A):io("canvas")}function v(L,A,z){let V=1,D=ge(L);if((D.width>z||D.height>z)&&(V=z/Math.max(D.width,D.height)),V<1){if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let C=Math.floor(V*D.width),w=Math.floor(V*D.height);u===void 0&&(u=m(C,w));let T=A?m(C,w):u;return T.width=C,T.height=w,T.getContext("2d").drawImage(L,0,0,C,w),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+D.width+"x"+D.height+") to ("+C+"x"+w+")."),T}return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+D.width+"x"+D.height+")."),L}return L}function f(L){return L.generateMipmaps}function g(L){n.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(L,A,z,V,D=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let C=A;if(A===n.RED&&(z===n.FLOAT&&(C=n.R32F),z===n.HALF_FLOAT&&(C=n.R16F),z===n.UNSIGNED_BYTE&&(C=n.R8)),A===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(C=n.R8UI),z===n.UNSIGNED_SHORT&&(C=n.R16UI),z===n.UNSIGNED_INT&&(C=n.R32UI),z===n.BYTE&&(C=n.R8I),z===n.SHORT&&(C=n.R16I),z===n.INT&&(C=n.R32I)),A===n.RG&&(z===n.FLOAT&&(C=n.RG32F),z===n.HALF_FLOAT&&(C=n.RG16F),z===n.UNSIGNED_BYTE&&(C=n.RG8)),A===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(C=n.RG8UI),z===n.UNSIGNED_SHORT&&(C=n.RG16UI),z===n.UNSIGNED_INT&&(C=n.RG32UI),z===n.BYTE&&(C=n.RG8I),z===n.SHORT&&(C=n.RG16I),z===n.INT&&(C=n.RG32I)),A===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(C=n.RGB8UI),z===n.UNSIGNED_SHORT&&(C=n.RGB16UI),z===n.UNSIGNED_INT&&(C=n.RGB32UI),z===n.BYTE&&(C=n.RGB8I),z===n.SHORT&&(C=n.RGB16I),z===n.INT&&(C=n.RGB32I)),A===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(C=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(C=n.RGBA16UI),z===n.UNSIGNED_INT&&(C=n.RGBA32UI),z===n.BYTE&&(C=n.RGBA8I),z===n.SHORT&&(C=n.RGBA16I),z===n.INT&&(C=n.RGBA32I)),A===n.RGB&&z===n.UNSIGNED_INT_5_9_9_9_REV&&(C=n.RGB9_E5),A===n.RGBA){let w=D?_l:Ct.getTransfer(V);z===n.FLOAT&&(C=n.RGBA32F),z===n.HALF_FLOAT&&(C=n.RGBA16F),z===n.UNSIGNED_BYTE&&(C=w===Ot?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(C=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(C=n.RGB5_A1)}return C!==n.R16F&&C!==n.R32F&&C!==n.RG16F&&C!==n.RG32F&&C!==n.RGBA16F&&C!==n.RGBA32F||e.get("EXT_color_buffer_float"),C}function b(L,A){let z;return L?A===null||A===Pa||A===vo?z=n.DEPTH24_STENCIL8:A===Jn?z=n.DEPTH32F_STENCIL8:A===go&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Pa||A===vo?z=n.DEPTH_COMPONENT24:A===Jn?z=n.DEPTH_COMPONENT32F:A===go&&(z=n.DEPTH_COMPONENT16),z}function I(L,A){return f(L)===!0||L.isFramebufferTexture&&L.minFilter!==Bi&&L.minFilter!==an?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function R(L){let A=L.target;A.removeEventListener("dispose",R),(function(z){let V=i.get(z);if(V.__webglInit===void 0)return;let D=z.source,C=d.get(D);if(C){let w=C[V.__cacheKey];w.usedTimes--,w.usedTimes===0&&_(z),Object.keys(C).length===0&&d.delete(D)}i.remove(z)})(A),A.isVideoTexture&&h.delete(A)}function k(L){let A=L.target;A.removeEventListener("dispose",k),(function(z){let V=i.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),i.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let C=0;C<6;C++){if(Array.isArray(V.__webglFramebuffer[C]))for(let w=0;w<V.__webglFramebuffer[C].length;w++)n.deleteFramebuffer(V.__webglFramebuffer[C][w]);else n.deleteFramebuffer(V.__webglFramebuffer[C]);V.__webglDepthbuffer&&n.deleteRenderbuffer(V.__webglDepthbuffer[C])}else{if(Array.isArray(V.__webglFramebuffer))for(let C=0;C<V.__webglFramebuffer.length;C++)n.deleteFramebuffer(V.__webglFramebuffer[C]);else n.deleteFramebuffer(V.__webglFramebuffer);if(V.__webglDepthbuffer&&n.deleteRenderbuffer(V.__webglDepthbuffer),V.__webglMultisampledFramebuffer&&n.deleteFramebuffer(V.__webglMultisampledFramebuffer),V.__webglColorRenderbuffer)for(let C=0;C<V.__webglColorRenderbuffer.length;C++)V.__webglColorRenderbuffer[C]&&n.deleteRenderbuffer(V.__webglColorRenderbuffer[C]);V.__webglDepthRenderbuffer&&n.deleteRenderbuffer(V.__webglDepthRenderbuffer)}let D=z.textures;for(let C=0,w=D.length;C<w;C++){let T=i.get(D[C]);T.__webglTexture&&(n.deleteTexture(T.__webglTexture),s.memory.textures--),i.remove(D[C])}i.remove(z)})(A)}function _(L){let A=i.get(L);n.deleteTexture(A.__webglTexture);let z=L.source;delete d.get(z)[A.__cacheKey],s.memory.textures--}let U=0;function W(L,A){let z=i.get(L);if(L.isVideoTexture&&(function(V){let D=s.render.frame;h.get(V)!==D&&(h.set(V,D),V.update())})(L),L.isRenderTargetTexture===!1&&L.version>0&&z.__version!==L.version){let V=L.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(V.complete!==!1)return void re(z,L,A);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+A)}let P={[Sn]:n.REPEAT,[eo]:n.CLAMP_TO_EDGE,[ph]:n.MIRRORED_REPEAT},j={[Bi]:n.NEAREST,[Z0]:n.NEAREST_MIPMAP_NEAREST,[Xl]:n.NEAREST_MIPMAP_LINEAR,[an]:n.LINEAR,[au]:n.LINEAR_MIPMAP_NEAREST,[Pn]:n.LINEAR_MIPMAP_LINEAR},$={[sg]:n.NEVER,[dg]:n.ALWAYS,[og]:n.LESS,[zp]:n.LEQUAL,[lg]:n.EQUAL,[ug]:n.GEQUAL,[cg]:n.GREATER,[hg]:n.NOTEQUAL};function Z(L,A){if(A.type!==Jn||e.has("OES_texture_float_linear")!==!1||A.magFilter!==an&&A.magFilter!==au&&A.magFilter!==Xl&&A.magFilter!==Pn&&A.minFilter!==an&&A.minFilter!==au&&A.minFilter!==Xl&&A.minFilter!==Pn||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,P[A.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,P[A.wrapT]),L!==n.TEXTURE_3D&&L!==n.TEXTURE_2D_ARRAY||n.texParameteri(L,n.TEXTURE_WRAP_R,P[A.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,j[A.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,j[A.minFilter]),A.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,$[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Bi||A.minFilter!==Xl&&A.minFilter!==Pn||A.type===Jn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function ee(L,A){let z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",R));let V=A.source,D=d.get(V);D===void 0&&(D={},d.set(V,D));let C=(function(w){let T=[];return T.push(w.wrapS),T.push(w.wrapT),T.push(w.wrapR||0),T.push(w.magFilter),T.push(w.minFilter),T.push(w.anisotropy),T.push(w.internalFormat),T.push(w.format),T.push(w.type),T.push(w.generateMipmaps),T.push(w.premultiplyAlpha),T.push(w.flipY),T.push(w.unpackAlignment),T.push(w.colorSpace),T.join()})(A);if(C!==L.__cacheKey){D[C]===void 0&&(D[C]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,z=!0),D[C].usedTimes++;let w=D[L.__cacheKey];w!==void 0&&(D[L.__cacheKey].usedTimes--,w.usedTimes===0&&_(A)),L.__cacheKey=C,L.__webglTexture=D[C].texture}return z}function re(L,A,z){let V=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(V=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(V=n.TEXTURE_3D);let D=ee(L,A),C=A.source;t.bindTexture(V,L.__webglTexture,n.TEXTURE0+z);let w=i.get(C);if(C.version!==w.__version||D===!0){t.activeTexture(n.TEXTURE0+z);let T=Ct.getPrimaries(Ct.workingColorSpace),G=A.colorSpace===ia?null:Ct.getPrimaries(A.colorSpace),oe=A.colorSpace===ia||T===G?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let H=v(A.image,!1,r.maxTextureSize);H=te(A,H);let S=a.convert(A.format,A.colorSpace),E=a.convert(A.type),Y,ne=x(A.internalFormat,S,E,A.colorSpace,A.isVideoTexture);Z(V,A);let Q=A.mipmaps,le=A.isVideoTexture!==!0,fe=w.__version===void 0||D===!0,xe=C.dataReady,_e=I(A,H);if(A.isDepthTexture)ne=b(A.format===Ja,A.type),fe&&(le?t.texStorage2D(n.TEXTURE_2D,1,ne,H.width,H.height):t.texImage2D(n.TEXTURE_2D,0,ne,H.width,H.height,0,S,E,null));else if(A.isDataTexture)if(Q.length>0){le&&fe&&t.texStorage2D(n.TEXTURE_2D,_e,ne,Q[0].width,Q[0].height);for(let ce=0,Te=Q.length;ce<Te;ce++)Y=Q[ce],le?xe&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Y.width,Y.height,S,E,Y.data):t.texImage2D(n.TEXTURE_2D,ce,ne,Y.width,Y.height,0,S,E,Y.data);A.generateMipmaps=!1}else le?(fe&&t.texStorage2D(n.TEXTURE_2D,_e,ne,H.width,H.height),xe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,H.width,H.height,S,E,H.data)):t.texImage2D(n.TEXTURE_2D,0,ne,H.width,H.height,0,S,E,H.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){le&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,ne,Q[0].width,Q[0].height,H.depth);for(let ce=0,Te=Q.length;ce<Te;ce++)if(Y=Q[ce],A.format!==dn)if(S!==null)if(le){if(xe)if(A.layerUpdates.size>0){let Re=Hp(Y.width,Y.height,A.format,A.type);for(let Me of A.layerUpdates){let be=Y.data.subarray(Me*Re/Y.data.BYTES_PER_ELEMENT,(Me+1)*Re/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,Me,Y.width,Y.height,1,S,be)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Y.width,Y.height,H.depth,S,Y.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,ne,Y.width,Y.height,H.depth,0,Y.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?xe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Y.width,Y.height,H.depth,S,E,Y.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,ne,Y.width,Y.height,H.depth,0,S,E,Y.data)}else{le&&fe&&t.texStorage2D(n.TEXTURE_2D,_e,ne,Q[0].width,Q[0].height);for(let ce=0,Te=Q.length;ce<Te;ce++)Y=Q[ce],A.format!==dn?S!==null?le?xe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,Y.width,Y.height,S,Y.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,ne,Y.width,Y.height,0,Y.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?xe&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Y.width,Y.height,S,E,Y.data):t.texImage2D(n.TEXTURE_2D,ce,ne,Y.width,Y.height,0,S,E,Y.data)}else if(A.isDataArrayTexture)if(le){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,ne,H.width,H.height,H.depth),xe)if(A.layerUpdates.size>0){let ce=Hp(H.width,H.height,A.format,A.type);for(let Te of A.layerUpdates){let Re=H.data.subarray(Te*ce/H.data.BYTES_PER_ELEMENT,(Te+1)*ce/H.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Te,H.width,H.height,1,S,E,Re)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,H.width,H.height,H.depth,S,E,H.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ne,H.width,H.height,H.depth,0,S,E,H.data);else if(A.isData3DTexture)le?(fe&&t.texStorage3D(n.TEXTURE_3D,_e,ne,H.width,H.height,H.depth),xe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,H.width,H.height,H.depth,S,E,H.data)):t.texImage3D(n.TEXTURE_3D,0,ne,H.width,H.height,H.depth,0,S,E,H.data);else if(A.isFramebufferTexture){if(fe)if(le)t.texStorage2D(n.TEXTURE_2D,_e,ne,H.width,H.height);else{let ce=H.width,Te=H.height;for(let Re=0;Re<_e;Re++)t.texImage2D(n.TEXTURE_2D,Re,ne,ce,Te,0,S,E,null),ce>>=1,Te>>=1}}else if(Q.length>0){if(le&&fe){let ce=ge(Q[0]);t.texStorage2D(n.TEXTURE_2D,_e,ne,ce.width,ce.height)}for(let ce=0,Te=Q.length;ce<Te;ce++)Y=Q[ce],le?xe&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,S,E,Y):t.texImage2D(n.TEXTURE_2D,ce,ne,S,E,Y);A.generateMipmaps=!1}else if(le){if(fe){let ce=ge(H);t.texStorage2D(n.TEXTURE_2D,_e,ne,ce.width,ce.height)}xe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,S,E,H)}else t.texImage2D(n.TEXTURE_2D,0,ne,S,E,H);f(A)&&g(V),w.__version=C.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ue(L,A,z,V,D,C){let w=a.convert(z.format,z.colorSpace),T=a.convert(z.type),G=x(z.internalFormat,w,T,z.colorSpace),oe=i.get(A),H=i.get(z);if(H.__renderTarget=A,!oe.__hasExternalTextures){let S=Math.max(1,A.width>>C),E=Math.max(1,A.height>>C);D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?t.texImage3D(D,C,G,S,E,A.depth,0,w,T,null):t.texImage2D(D,C,G,S,E,0,w,T,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),me(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,V,D,H.__webglTexture,0,J(A)):(D===n.TEXTURE_2D||D>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&D<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,V,D,H.__webglTexture,C),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(L,A,z){if(n.bindRenderbuffer(n.RENDERBUFFER,L),A.depthBuffer){let V=A.depthTexture,D=V&&V.isDepthTexture?V.type:null,C=b(A.stencilBuffer,D),w=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,T=J(A);me(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,T,C,A.width,A.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,T,C,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,C,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,w,n.RENDERBUFFER,L)}else{let V=A.textures;for(let D=0;D<V.length;D++){let C=V[D],w=a.convert(C.format,C.colorSpace),T=a.convert(C.type),G=x(C.internalFormat,w,T,C.colorSpace),oe=J(A);z&&me(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,G,A.width,A.height):me(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oe,G,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,G,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function de(L){let A=i.get(L),z=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let V=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),V){let D=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,V.removeEventListener("dispose",D)};V.addEventListener("dispose",D),A.__depthDisposeCallback=D}A.__boundDepthTexture=V}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");(function(V,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,V),!D.depthTexture||!D.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let C=i.get(D.depthTexture);C.__renderTarget=D,C.__webglTexture&&D.depthTexture.image.width===D.width&&D.depthTexture.image.height===D.height||(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),W(D.depthTexture,0);let w=C.__webglTexture,T=J(D);if(D.depthTexture.format===to)me(D)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,w,0,T):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,w,0);else{if(D.depthTexture.format!==Ja)throw new Error("Unknown depthTexture format");me(D)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,w,0,T):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,w,0)}})(A.__webglFramebuffer,L)}else if(z){A.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[V]),A.__webglDepthbuffer[V]===void 0)A.__webglDepthbuffer[V]=n.createRenderbuffer(),ae(A.__webglDepthbuffer[V],L,!1);else{let D=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,C=A.__webglDepthbuffer[V];n.bindRenderbuffer(n.RENDERBUFFER,C),n.framebufferRenderbuffer(n.FRAMEBUFFER,D,n.RENDERBUFFER,C)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),ae(A.__webglDepthbuffer,L,!1);else{let V=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,D=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,D),n.framebufferRenderbuffer(n.FRAMEBUFFER,V,n.RENDERBUFFER,D)}t.bindFramebuffer(n.FRAMEBUFFER,null)}let se=[],X=[];function J(L){return Math.min(r.maxSamples,L.samples)}function me(L){let A=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function te(L,A){let z=L.colorSpace,V=L.format,D=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||z!==Zr&&z!==ia&&(Ct.getTransfer(z)===Ot?V===dn&&D===lr||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),A}function ge(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=function(){let L=U;return L>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+r.maxTextures),U+=1,L},this.resetTextureUnits=function(){U=0},this.setTexture2D=W,this.setTexture2DArray=function(L,A){let z=i.get(L);L.version>0&&z.__version!==L.version?re(z,L,A):t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+A)},this.setTexture3D=function(L,A){let z=i.get(L);L.version>0&&z.__version!==L.version?re(z,L,A):t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+A)},this.setTextureCube=function(L,A){let z=i.get(L);L.version>0&&z.__version!==L.version?(function(V,D,C){if(D.image.length!==6)return;let w=ee(V,D),T=D.source;t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+C);let G=i.get(T);if(T.version!==G.__version||w===!0){t.activeTexture(n.TEXTURE0+C);let oe=Ct.getPrimaries(Ct.workingColorSpace),H=D.colorSpace===ia?null:Ct.getPrimaries(D.colorSpace),S=D.colorSpace===ia||oe===H?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,D.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,D.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,S);let E=D.isCompressedTexture||D.image[0].isCompressedTexture,Y=D.image[0]&&D.image[0].isDataTexture,ne=[];for(let be=0;be<6;be++)ne[be]=E||Y?Y?D.image[be].image:D.image[be]:v(D.image[be],!0,r.maxCubemapSize),ne[be]=te(D,ne[be]);let Q=ne[0],le=a.convert(D.format,D.colorSpace),fe=a.convert(D.type),xe=x(D.internalFormat,le,fe,D.colorSpace),_e=D.isVideoTexture!==!0,ce=G.__version===void 0||w===!0,Te=T.dataReady,Re,Me=I(D,Q);if(Z(n.TEXTURE_CUBE_MAP,D),E){_e&&ce&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,xe,Q.width,Q.height);for(let be=0;be<6;be++){Re=ne[be].mipmaps;for(let Ae=0;Ae<Re.length;Ae++){let Le=Re[Ae];D.format!==dn?le!==null?_e?Te&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ae,0,0,Le.width,Le.height,le,Le.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ae,xe,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ae,0,0,Le.width,Le.height,le,fe,Le.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ae,xe,Le.width,Le.height,0,le,fe,Le.data)}}}else{if(Re=D.mipmaps,_e&&ce){Re.length>0&&Me++;let be=ge(ne[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,xe,be.width,be.height)}for(let be=0;be<6;be++)if(Y){_e?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,ne[be].width,ne[be].height,le,fe,ne[be].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,xe,ne[be].width,ne[be].height,0,le,fe,ne[be].data);for(let Ae=0;Ae<Re.length;Ae++){let Le=Re[Ae].image[be].image;_e?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ae+1,0,0,Le.width,Le.height,le,fe,Le.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ae+1,xe,Le.width,Le.height,0,le,fe,Le.data)}}else{_e?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,le,fe,ne[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,xe,le,fe,ne[be]);for(let Ae=0;Ae<Re.length;Ae++){let Le=Re[Ae];_e?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ae+1,0,0,le,fe,Le.image[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ae+1,xe,le,fe,Le.image[be])}}}f(D)&&g(n.TEXTURE_CUBE_MAP),G.__version=T.version,D.onUpdate&&D.onUpdate(D)}V.__version=D.version})(z,L,A):t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+A)},this.rebindTextures=function(L,A,z){let V=i.get(L);A!==void 0&&ue(V.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&de(L)},this.setupRenderTarget=function(L){let A=L.texture,z=i.get(L),V=i.get(A);L.addEventListener("dispose",k);let D=L.textures,C=L.isWebGLCubeRenderTarget===!0,w=D.length>1;if(w||(V.__webglTexture===void 0&&(V.__webglTexture=n.createTexture()),V.__version=A.version,s.memory.textures++),C){z.__webglFramebuffer=[];for(let T=0;T<6;T++)if(A.mipmaps&&A.mipmaps.length>0){z.__webglFramebuffer[T]=[];for(let G=0;G<A.mipmaps.length;G++)z.__webglFramebuffer[T][G]=n.createFramebuffer()}else z.__webglFramebuffer[T]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){z.__webglFramebuffer=[];for(let T=0;T<A.mipmaps.length;T++)z.__webglFramebuffer[T]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(w)for(let T=0,G=D.length;T<G;T++){let oe=i.get(D[T]);oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture(),s.memory.textures++)}if(L.samples>0&&me(L)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let T=0;T<D.length;T++){let G=D[T];z.__webglColorRenderbuffer[T]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[T]);let oe=a.convert(G.format,G.colorSpace),H=a.convert(G.type),S=x(G.internalFormat,oe,H,G.colorSpace,L.isXRRenderTarget===!0),E=J(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,E,S,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+T,n.RENDERBUFFER,z.__webglColorRenderbuffer[T])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),ae(z.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(C){t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture),Z(n.TEXTURE_CUBE_MAP,A);for(let T=0;T<6;T++)if(A.mipmaps&&A.mipmaps.length>0)for(let G=0;G<A.mipmaps.length;G++)ue(z.__webglFramebuffer[T][G],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+T,G);else ue(z.__webglFramebuffer[T],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+T,0);f(A)&&g(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(w){for(let T=0,G=D.length;T<G;T++){let oe=D[T],H=i.get(oe);t.bindTexture(n.TEXTURE_2D,H.__webglTexture),Z(n.TEXTURE_2D,oe),ue(z.__webglFramebuffer,L,oe,n.COLOR_ATTACHMENT0+T,n.TEXTURE_2D,0),f(oe)&&g(n.TEXTURE_2D)}t.unbindTexture()}else{let T=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(T=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(T,V.__webglTexture),Z(T,A),A.mipmaps&&A.mipmaps.length>0)for(let G=0;G<A.mipmaps.length;G++)ue(z.__webglFramebuffer[G],L,A,n.COLOR_ATTACHMENT0,T,G);else ue(z.__webglFramebuffer,L,A,n.COLOR_ATTACHMENT0,T,0);f(A)&&g(T),t.unbindTexture()}L.depthBuffer&&de(L)},this.updateRenderTargetMipmap=function(L){let A=L.textures;for(let z=0,V=A.length;z<V;z++){let D=A[z];if(f(D)){let C=y(L),w=i.get(D).__webglTexture;t.bindTexture(C,w),g(C),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(L){if(L.samples>0){if(me(L)===!1){let A=L.textures,z=L.width,V=L.height,D=n.COLOR_BUFFER_BIT,C=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,w=i.get(L),T=A.length>1;if(T)for(let G=0;G<A.length;G++)t.bindFramebuffer(n.FRAMEBUFFER,w.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,w.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,w.__webglFramebuffer);for(let G=0;G<A.length;G++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(D|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(D|=n.STENCIL_BUFFER_BIT)),T){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,w.__webglColorRenderbuffer[G]);let oe=i.get(A[G]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,oe,0)}n.blitFramebuffer(0,0,z,V,0,0,z,V,D,n.NEAREST),c===!0&&(se.length=0,X.length=0,se.push(n.COLOR_ATTACHMENT0+G),L.depthBuffer&&L.resolveDepthBuffer===!1&&(se.push(C),X.push(C),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,X)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),T)for(let G=0;G<A.length;G++){t.bindFramebuffer(n.FRAMEBUFFER,w.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,w.__webglColorRenderbuffer[G]);let oe=i.get(A[G]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.TEXTURE_2D,oe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,w.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let A=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}},this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=me}function A_(n,e){return{convert:function(t,i=ia){let r,a=Ct.getTransfer(i);if(t===lr)return n.UNSIGNED_BYTE;if(t===ou)return n.UNSIGNED_SHORT_4_4_4_4;if(t===lu)return n.UNSIGNED_SHORT_5_5_5_1;if(t===op)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===ap)return n.BYTE;if(t===sp)return n.SHORT;if(t===go)return n.UNSIGNED_SHORT;if(t===su)return n.INT;if(t===Pa)return n.UNSIGNED_INT;if(t===Jn)return n.FLOAT;if(t===un)return n.HALF_FLOAT;if(t===K0)return n.ALPHA;if(t===J0)return n.RGB;if(t===dn)return n.RGBA;if(t===Q0)return n.LUMINANCE;if(t===eg)return n.LUMINANCE_ALPHA;if(t===to)return n.DEPTH_COMPONENT;if(t===Ja)return n.DEPTH_STENCIL;if(t===yo)return n.RED;if(t===cu)return n.RED_INTEGER;if(t===tg)return n.RG;if(t===lp)return n.RG_INTEGER;if(t===cp)return n.RGBA_INTEGER;if(t===hu||t===uu||t===du||t===pu)if(a===Ot){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===hu)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===uu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===du)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===pu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===hu)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===uu)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===du)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===pu)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===hp||t===up||t===dp||t===pp){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===hp)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===up)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===dp)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===pp)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===fp||t===mp||t===gp){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===fp||t===mp)return a===Ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===gp)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===vp||t===yp||t===xp||t===_p||t===Mp||t===bp||t===wp||t===Sp||t===Tp||t===Ap||t===Ep||t===Cp||t===Rp||t===Lp){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===vp)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===yp)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===xp)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===_p)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Mp)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===bp)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===wp)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Sp)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Tp)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Ap)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Ep)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Cp)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Rp)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Lp)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===fu||t===Pp||t===Ip){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===fu)return a===Ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Pp)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Ip)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===ng||t===Dp||t===Up||t===Fp){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===fu)return r.COMPRESSED_RED_RGTC1_EXT;if(t===Dp)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Up)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Fp)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===vo?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}var E_={type:"move"},Zl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let v of e.hand.values()){let f=t.getJointPose(v,i),g=this._getHandJoint(l,v);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;l.inputState.pinching&&d>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(E_)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new _n;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},nf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new Ht;e.properties.get(r).__webglTexture=t.texture,t.depthNear===i.depthNear&&t.depthFar===i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ut({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new We(new zt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rf=class extends Kr{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,m=null,v=new nf,f=t.getContextAttributes(),g=null,y=null,x=[],b=[],I=new Se,R=null,k=new vn;k.viewport=new Ye;let _=new vn;_.viewport=new Ye;let U=[k,_],W=new qh,P=null,j=null;function $(X){let J=b.indexOf(X.inputSource);if(J===-1)return;let me=x[J];me!==void 0&&(me.update(X.inputSource,X.frame,l||s),me.dispatchEvent({type:X.type,data:X.inputSource}))}function Z(){r.removeEventListener("select",$),r.removeEventListener("selectstart",$),r.removeEventListener("selectend",$),r.removeEventListener("squeeze",$),r.removeEventListener("squeezestart",$),r.removeEventListener("squeezeend",$),r.removeEventListener("end",Z),r.removeEventListener("inputsourceschange",ee);for(let X=0;X<x.length;X++){let J=b[X];J!==null&&(b[X]=null,x[X].disconnect(J))}P=null,j=null,v.reset(),e.setRenderTarget(g),p=null,d=null,u=null,r=null,y=null,se.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}function ee(X){for(let J=0;J<X.removed.length;J++){let me=X.removed[J],te=b.indexOf(me);te>=0&&(b[te]=null,x[te].disconnect(me))}for(let J=0;J<X.added.length;J++){let me=X.added[J],te=b.indexOf(me);if(te===-1){for(let L=0;L<x.length;L++){if(L>=b.length){b.push(me),te=L;break}if(b[L]===null){b[L]=me,te=L;break}}if(te===-1)break}let ge=x[te];ge&&ge.connect(me)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let J=x[X];return J===void 0&&(J=new Zl,x[X]=J),J.getTargetRaySpace()},this.getControllerGrip=function(X){let J=x[X];return J===void 0&&(J=new Zl,x[X]=J),J.getGripSpace()},this.getHand=function(X){let J=x[X];return J===void 0&&(J=new Zl,x[X]=J),J.getHandSpace()},this.setFramebufferScaleFactor=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",$),r.addEventListener("selectstart",$),r.addEventListener("selectend",$),r.addEventListener("squeeze",$),r.addEventListener("squeezestart",$),r.addEventListener("squeezeend",$),r.addEventListener("end",Z),r.addEventListener("inputsourceschange",ee),f.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(I),r.enabledFeatures!==void 0&&r.enabledFeatures.includes("layers")){let J=null,me=null,te=null;f.depth&&(te=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=f.stencil?Ja:to,me=f.stencil?vo:Pa);let ge={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:a};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(ge),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new yn(d.textureWidth,d.textureHeight,{format:dn,type:lr,depthTexture:new Rl(d.textureWidth,d.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{let J={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,J),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new yn(p.framebufferWidth,p.framebufferHeight,{format:dn,type:lr,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await r.requestReferenceSpace(o),se.setContext(r),se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let re=new F,ue=new F;function ae(X,J){J===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(J.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let J=X.near,me=X.far;v.texture!==null&&(v.depthNear>0&&(J=v.depthNear),v.depthFar>0&&(me=v.depthFar)),W.near=_.near=k.near=J,W.far=_.far=k.far=me,P===W.near&&j===W.far||(r.updateRenderState({depthNear:W.near,depthFar:W.far}),P=W.near,j=W.far),k.layers.mask=2|X.layers.mask,_.layers.mask=4|X.layers.mask,W.layers.mask=k.layers.mask|_.layers.mask;let te=X.parent,ge=W.cameras;ae(W,te);for(let L=0;L<ge.length;L++)ae(ge[L],te);ge.length===2?(function(L,A,z){re.setFromMatrixPosition(A.matrixWorld),ue.setFromMatrixPosition(z.matrixWorld);let V=re.distanceTo(ue),D=A.projectionMatrix.elements,C=z.projectionMatrix.elements,w=D[14]/(D[10]-1),T=D[14]/(D[10]+1),G=(D[9]+1)/D[5],oe=(D[9]-1)/D[5],H=(D[8]-1)/D[0],S=(C[8]+1)/C[0],E=w*H,Y=w*S,ne=V/(-H+S),Q=ne*-H;if(A.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(Q),L.translateZ(ne),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert(),D[10]===-1)L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse);else{let le=w+ne,fe=T+ne,xe=E-Q,_e=Y+(V-Q),ce=G*T/fe*le,Te=oe*T/fe*le;L.projectionMatrix.makePerspective(xe,_e,ce,Te,le,fe),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()}})(W,k,_):W.projectionMatrix.copy(k.projectionMatrix),(function(L,A,z){z===null?L.matrix.copy(A.matrixWorld):(L.matrix.copy(z.matrixWorld),L.matrix.invert(),L.matrix.multiply(A.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=2*no*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)})(X,W,te)},this.getCamera=function(){return W},this.getFoveation=function(){if(d!==null||p!==null)return c},this.setFoveation=function(X){c=X,d!==null&&(d.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(W)};let de=null,se=new qg;se.setAnimationLoop((function(X,J){if(h=J.getViewerPose(l||s),m=J,h!==null){let me=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let te=!1;me.length!==W.cameras.length&&(W.cameras.length=0,te=!0);for(let L=0;L<me.length;L++){let A=me[L],z=null;if(p!==null)z=p.getViewport(A);else{let D=u.getViewSubImage(d,A);z=D.viewport,L===0&&(e.setRenderTargetTextures(y,D.colorTexture,d.ignoreDepthValues?void 0:D.depthStencilTexture),e.setRenderTarget(y))}let V=U[L];V===void 0&&(V=new vn,V.layers.enable(L),V.viewport=new Ye,U[L]=V),V.matrix.fromArray(A.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(A.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(z.x,z.y,z.width,z.height),L===0&&(W.matrix.copy(V.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),te===!0&&W.cameras.push(V)}let ge=r.enabledFeatures;if(ge&&ge.includes("depth-sensing")){let L=u.getDepthInformation(me[0]);L&&L.isValid&&L.texture&&v.init(e,L,r.renderState)}}for(let me=0;me<x.length;me++){let te=b[me],ge=x[me];te!==null&&ge!==void 0&&ge.update(te,J,l||s)}de&&de(X,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),m=null})),this.setAnimationLoop=function(X){de=X},this.dispose=function(){}}},us=new xn,C_=new Ue;function R_(n,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function i(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===ci&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===ci&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,c=s.envMapRotation;o&&(r.envMap.value=o,us.copy(c),us.x*=-1,us.y*=-1,us.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),r.envMapRotation.value.setFromMatrix4(C_.makeRotationFromEuler(us)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,kp(n)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,c){a.isMeshBasicMaterial||a.isMeshLambertMaterial?i(r,a):a.isMeshToonMaterial?(i(r,a),(function(l,h){h.gradientMap&&(l.gradientMap.value=h.gradientMap)})(r,a)):a.isMeshPhongMaterial?(i(r,a),(function(l,h){l.specular.value.copy(h.specular),l.shininess.value=Math.max(h.shininess,1e-4)})(r,a)):a.isMeshStandardMaterial?(i(r,a),(function(l,h){l.metalness.value=h.metalness,h.metalnessMap&&(l.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,l.metalnessMapTransform)),l.roughness.value=h.roughness,h.roughnessMap&&(l.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,l.roughnessMapTransform)),h.envMap&&(l.envMapIntensity.value=h.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(l,h,u){l.ior.value=h.ior,h.sheen>0&&(l.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),l.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(l.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,l.sheenColorMapTransform)),h.sheenRoughnessMap&&(l.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,l.sheenRoughnessMapTransform))),h.clearcoat>0&&(l.clearcoat.value=h.clearcoat,l.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(l.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,l.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(l.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===ci&&l.clearcoatNormalScale.value.negate())),h.dispersion>0&&(l.dispersion.value=h.dispersion),h.iridescence>0&&(l.iridescence.value=h.iridescence,l.iridescenceIOR.value=h.iridescenceIOR,l.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(l.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,l.iridescenceMapTransform)),h.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),h.transmission>0&&(l.transmission.value=h.transmission,l.transmissionSamplerMap.value=u.texture,l.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(l.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,l.transmissionMapTransform)),l.thickness.value=h.thickness,h.thicknessMap&&(l.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=h.attenuationDistance,l.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(l.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(l.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=h.specularIntensity,l.specularColor.value.copy(h.specularColor),h.specularColorMap&&(l.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,l.specularColorMapTransform)),h.specularIntensityMap&&(l.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,l.specularIntensityMapTransform))})(r,a,c)):a.isMeshMatcapMaterial?(i(r,a),(function(l,h){h.matcap&&(l.matcap.value=h.matcap)})(r,a)):a.isMeshDepthMaterial?i(r,a):a.isMeshDistanceMaterial?(i(r,a),(function(l,h){let u=e.get(h).light;l.referencePosition.value.setFromMatrixPosition(u.matrixWorld),l.nearDistance.value=u.shadow.camera.near,l.farDistance.value=u.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?i(r,a):a.isLineBasicMaterial?((function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(l,h){l.dashSize.value=h.dashSize,l.totalSize.value=h.dashSize+h.gapSize,l.scale.value=h.scale})(r,a)):a.isPointsMaterial?(function(l,h,u,d){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.size.value=h.size*u,l.scale.value=.5*d,h.map&&(l.map.value=h.map,t(h.map,l.uvTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(r,a,s,o):a.isSpriteMaterial?(function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.rotation.value=h.rotation,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function L_(n,e,t,i){let r={},a={},s=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(u,d,p,m){let v=u.value,f=d+"_"+p;if(m[f]===void 0)return m[f]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let g=m[f];if(typeof v=="number"||typeof v=="boolean"){if(g!==v)return m[f]=v,!0}else if(g.equals(v)===!1)return g.copy(v),!0}return!1}function l(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=s.indexOf(d.__bindingPointIndex);s.splice(p,1),n.deleteBuffer(r[d.id]),delete r[d.id],delete a[d.id]}return{bind:function(u,d){let p=d.program;i.uniformBlockBinding(u,p)},update:function(u,d){let p=r[u.id];p===void 0&&((function(f){let g=f.uniforms,y=0,x=16;for(let I=0,R=g.length;I<R;I++){let k=Array.isArray(g[I])?g[I]:[g[I]];for(let _=0,U=k.length;_<U;_++){let W=k[_],P=Array.isArray(W.value)?W.value:[W.value];for(let j=0,$=P.length;j<$;j++){let Z=l(P[j]),ee=y%x,re=ee%Z.boundary,ue=ee+re;y+=re,ue!==0&&x-ue<Z.storage&&(y+=x-ue),W.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=y,y+=Z.storage}}}let b=y%x;b>0&&(y+=x-b),f.__size=y,f.__cache={}})(u),p=(function(f){let g=(function(){for(let I=0;I<o;I++)if(s.indexOf(I)===-1)return s.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=g;let y=n.createBuffer(),x=f.__size,b=f.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,x,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,g,y),y})(u),r[u.id]=p,u.addEventListener("dispose",h));let m=d.program;i.updateUBOMapping(u,m);let v=e.render.frame;a[u.id]!==v&&((function(f){let g=r[f.id],y=f.uniforms,x=f.__cache;n.bindBuffer(n.UNIFORM_BUFFER,g);for(let b=0,I=y.length;b<I;b++){let R=Array.isArray(y[b])?y[b]:[y[b]];for(let k=0,_=R.length;k<_;k++){let U=R[k];if(c(U,b,k,x)===!0){let W=U.__offset,P=Array.isArray(U.value)?U.value:[U.value],j=0;for(let $=0;$<P.length;$++){let Z=P[$],ee=l(Z);typeof Z=="number"||typeof Z=="boolean"?(U.__data[0]=Z,n.bufferSubData(n.UNIFORM_BUFFER,W+j,U.__data)):Z.isMatrix3?(U.__data[0]=Z.elements[0],U.__data[1]=Z.elements[1],U.__data[2]=Z.elements[2],U.__data[3]=0,U.__data[4]=Z.elements[3],U.__data[5]=Z.elements[4],U.__data[6]=Z.elements[5],U.__data[7]=0,U.__data[8]=Z.elements[6],U.__data[9]=Z.elements[7],U.__data[10]=Z.elements[8],U.__data[11]=0):(Z.toArray(U.__data,j),j+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,W,U.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(u),a[u.id]=v)},dispose:function(){for(let u in r)n.deleteBuffer(r[u]);s=[],r={},a={}}}}var xu=class{constructor(e={}){let{canvas:t=pg(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=s;let m=new Uint32Array(4),v=new Int32Array(4),f=null,g=null,y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=hn,this.toneMapping=na,this.toneMappingExposure=1;let b=this,I=!1,R=0,k=0,_=null,U=-1,W=null,P=new Ye,j=new Ye,$=null,Z=new Xe(0),ee=0,re=t.width,ue=t.height,ae=1,de=null,se=null,X=new Ye(0,0,re,ue),J=new Ye(0,0,re,ue),me=!1,te=new ea,ge=!1,L=!1;this.transmissionResolutionScale=1;let A=new Ue,z=new Ue,V=new F,D=new Ye,C={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},w=!1;function T(){return _===null?ae:1}let G,oe,H,S,E,Y,ne,Q,le,fe,xe,_e,ce,Te,Re,Me,be,Ae,Le,je,tt,He,nt,lt,K=i;function Pt(O,pe){return t.getContext(O,pe)}try{let O={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"172"}`),t.addEventListener("webglcontextlost",xt,!1),t.addEventListener("webglcontextrestored",It,!1),t.addEventListener("webglcontextcreationerror",$t,!1),K===null){let pe="webgl2";if(K=Pt(pe,O),K===null)throw Pt(pe)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(O){throw console.error("THREE.WebGLRenderer: "+O.message),O}function Jt(){G=new ux(K),G.init(),He=new A_(K,G),oe=new ox(K,G,e,He),H=new S_(K,G),oe.reverseDepthBuffer&&d&&H.buffers.depth.setReversed(!0),S=new fx(K),E=new f_,Y=new T_(K,G,H,E,oe,He,S),ne=new cx(b),Q=new hx(b),le=new nx(K),nt=new ax(K,le),fe=new dx(K,le,S,nt),xe=new gx(K,fe,le,S),Le=new mx(K,oe,Y),Me=new lx(E),_e=new p_(b,ne,Q,G,oe,nt,Me),ce=new R_(b,E),Te=new g_,Re=new M_(G),Ae=new rx(b,ne,Q,H,xe,p,c),be=new b_(b,xe,oe),lt=new L_(K,S,oe,H),je=new sx(K,G,S),tt=new px(K,G,S),S.programs=_e.programs,b.capabilities=oe,b.extensions=G,b.properties=E,b.renderLists=Te,b.shadowMap=be,b.state=H,b.info=S}Jt();let rt=new rf(b,K);function xt(O){O.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let O=S.autoReset,pe=be.enabled,M=be.autoUpdate,N=be.needsUpdate,B=be.type;Jt(),S.autoReset=O,be.enabled=pe,be.autoUpdate=M,be.needsUpdate=N,be.type=B}function $t(O){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function ln(O){let pe=O.target;pe.removeEventListener("dispose",ln),(function(M){(function(N){let B=E.get(N).programs;B!==void 0&&(B.forEach((function(q){_e.releaseProgram(q)})),N.isShaderMaterial&&_e.releaseShaderCache(N))})(M),E.remove(M)})(pe)}function Fn(O,pe,M){O.transparent===!0&&O.side===Nt&&O.forceSinglePass===!1?(O.side=ci,O.needsUpdate=!0,Ds(O,pe,M),O.side=fo,O.needsUpdate=!0,Ds(O,pe,M),O.side=Nt):Ds(O,pe,M)}this.xr=rt,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let O=G.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=G.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(O){O!==void 0&&(ae=O,this.setSize(re,ue,!1))},this.getSize=function(O){return O.set(re,ue)},this.setSize=function(O,pe,M=!0){rt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(re=O,ue=pe,t.width=Math.floor(O*ae),t.height=Math.floor(pe*ae),M===!0&&(t.style.width=O+"px",t.style.height=pe+"px"),this.setViewport(0,0,O,pe))},this.getDrawingBufferSize=function(O){return O.set(re*ae,ue*ae).floor()},this.setDrawingBufferSize=function(O,pe,M){re=O,ue=pe,ae=M,t.width=Math.floor(O*M),t.height=Math.floor(pe*M),this.setViewport(0,0,O,pe)},this.getCurrentViewport=function(O){return O.copy(P)},this.getViewport=function(O){return O.copy(X)},this.setViewport=function(O,pe,M,N){O.isVector4?X.set(O.x,O.y,O.z,O.w):X.set(O,pe,M,N),H.viewport(P.copy(X).multiplyScalar(ae).round())},this.getScissor=function(O){return O.copy(J)},this.setScissor=function(O,pe,M,N){O.isVector4?J.set(O.x,O.y,O.z,O.w):J.set(O,pe,M,N),H.scissor(j.copy(J).multiplyScalar(ae).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(O){H.setScissorTest(me=O)},this.setOpaqueSort=function(O){de=O},this.setTransparentSort=function(O){se=O},this.getClearColor=function(O){return O.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor.apply(Ae,arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha.apply(Ae,arguments)},this.clear=function(O=!0,pe=!0,M=!0){let N=0;if(O){let B=!1;if(_!==null){let q=_.texture.format;B=q===cp||q===lp||q===cu}if(B){let q=_.texture.type,he=q===lr||q===Pa||q===go||q===vo||q===ou||q===lu,ve=Ae.getClearColor(),ye=Ae.getClearAlpha(),Ce=ve.r,ze=ve.g,Pe=ve.b;he?(m[0]=Ce,m[1]=ze,m[2]=Pe,m[3]=ye,K.clearBufferuiv(K.COLOR,0,m)):(v[0]=Ce,v[1]=ze,v[2]=Pe,v[3]=ye,K.clearBufferiv(K.COLOR,0,v))}else N|=K.COLOR_BUFFER_BIT}pe&&(N|=K.DEPTH_BUFFER_BIT),M&&(N|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K.clear(N)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xt,!1),t.removeEventListener("webglcontextrestored",It,!1),t.removeEventListener("webglcontextcreationerror",$t,!1),Ae.dispose(),Te.dispose(),Re.dispose(),E.dispose(),ne.dispose(),Q.dispose(),xe.dispose(),nt.dispose(),lt.dispose(),_e.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",$n),rt.removeEventListener("sessionend",cn),St.stop()},this.renderBufferDirect=function(O,pe,M,N,B,q){pe===null&&(pe=C);let he=B.isMesh&&B.matrixWorld.determinant()<0,ve=(function(_t,Yt,zn,vt,ut){Yt.isScene!==!0&&(Yt=C),Y.resetTextureUnits();let Ji=Yt.fog,ad=vt.isMeshStandardMaterial?Yt.environment:null,Bc=_===null?b.outputColorSpace:_.isXRRenderTarget===!0?_.texture.colorSpace:Zr,fa=(vt.isMeshStandardMaterial?Q:ne).get(vt.envMap||ad),br=vt.vertexColors===!0&&!!zn.attributes.color&&zn.attributes.color.itemSize===4,Fs=!!zn.attributes.tangent&&(!!vt.normalMap||vt.anisotropy>0),kr=!!zn.morphAttributes.position,sd=!!zn.morphAttributes.normal,zs=!!zn.morphAttributes.color,Im=na;vt.toneMapped&&(_!==null&&_.isXRRenderTarget!==!0||(Im=b.toneMapping));let Dm=zn.morphAttributes.position||zn.morphAttributes.normal||zn.morphAttributes.color,ty=Dm!==void 0?Dm.length:0,Mt=E.get(vt),ny=g.state.lights;if(ge===!0&&(L===!0||_t!==W)){let Fi=_t===W&&vt.id===U;Me.setState(vt,_t,Fi)}let Qi=!1;vt.version===Mt.__version?Mt.needsLights&&Mt.lightsStateVersion!==ny.state.version||Mt.outputColorSpace!==Bc||ut.isBatchedMesh&&Mt.batching===!1?Qi=!0:ut.isBatchedMesh||Mt.batching!==!0?ut.isBatchedMesh&&Mt.batchingColor===!0&&ut.colorTexture===null||ut.isBatchedMesh&&Mt.batchingColor===!1&&ut.colorTexture!==null||ut.isInstancedMesh&&Mt.instancing===!1?Qi=!0:ut.isInstancedMesh||Mt.instancing!==!0?ut.isSkinnedMesh&&Mt.skinning===!1?Qi=!0:ut.isSkinnedMesh||Mt.skinning!==!0?ut.isInstancedMesh&&Mt.instancingColor===!0&&ut.instanceColor===null||ut.isInstancedMesh&&Mt.instancingColor===!1&&ut.instanceColor!==null||ut.isInstancedMesh&&Mt.instancingMorph===!0&&ut.morphTexture===null||ut.isInstancedMesh&&Mt.instancingMorph===!1&&ut.morphTexture!==null||Mt.envMap!==fa||vt.fog===!0&&Mt.fog!==Ji?Qi=!0:Mt.numClippingPlanes===void 0||Mt.numClippingPlanes===Me.numPlanes&&Mt.numIntersection===Me.numIntersection?(Mt.vertexAlphas!==br||Mt.vertexTangents!==Fs||Mt.morphTargets!==kr||Mt.morphNormals!==sd||Mt.morphColors!==zs||Mt.toneMapping!==Im||Mt.morphTargetsCount!==ty)&&(Qi=!0):Qi=!0:Qi=!0:Qi=!0:Qi=!0:(Qi=!0,Mt.__version=vt.version);let ja=Mt.currentProgram;Qi===!0&&(ja=Ds(vt,Yt,ut));let Um=!1,ol=!1,od=!1,gn=ja.getUniforms(),ma=Mt.uniforms;if(H.useProgram(ja.program)&&(Um=!0,ol=!0,od=!0),vt.id!==U&&(U=vt.id,ol=!0),Um||W!==_t){H.buffers.depth.getReversed()?(A.copy(_t.projectionMatrix),mg(A),gg(A),gn.setValue(K,"projectionMatrix",A)):gn.setValue(K,"projectionMatrix",_t.projectionMatrix),gn.setValue(K,"viewMatrix",_t.matrixWorldInverse);let Fi=gn.map.cameraPosition;Fi!==void 0&&Fi.setValue(K,V.setFromMatrixPosition(_t.matrixWorld)),oe.logarithmicDepthBuffer&&gn.setValue(K,"logDepthBufFC",2/(Math.log(_t.far+1)/Math.LN2)),(vt.isMeshPhongMaterial||vt.isMeshToonMaterial||vt.isMeshLambertMaterial||vt.isMeshBasicMaterial||vt.isMeshStandardMaterial||vt.isShaderMaterial)&&gn.setValue(K,"isOrthographic",_t.isOrthographicCamera===!0),W!==_t&&(W=_t,ol=!0,od=!0)}if(ut.isSkinnedMesh){gn.setOptional(K,ut,"bindMatrix"),gn.setOptional(K,ut,"bindMatrixInverse");let Fi=ut.skeleton;Fi&&(Fi.boneTexture===null&&Fi.computeBoneTexture(),gn.setValue(K,"boneTexture",Fi.boneTexture,Y))}ut.isBatchedMesh&&(gn.setOptional(K,ut,"batchingTexture"),gn.setValue(K,"batchingTexture",ut._matricesTexture,Y),gn.setOptional(K,ut,"batchingIdTexture"),gn.setValue(K,"batchingIdTexture",ut._indirectTexture,Y),gn.setOptional(K,ut,"batchingColorTexture"),ut._colorsTexture!==null&&gn.setValue(K,"batchingColorTexture",ut._colorsTexture,Y));let ld=zn.morphAttributes;ld.position===void 0&&ld.normal===void 0&&ld.color===void 0||Le.update(ut,zn,ja),(ol||Mt.receiveShadow!==ut.receiveShadow)&&(Mt.receiveShadow=ut.receiveShadow,gn.setValue(K,"receiveShadow",ut.receiveShadow)),vt.isMeshGouraudMaterial&&vt.envMap!==null&&(ma.envMap.value=fa,ma.flipEnvMap.value=fa.isCubeTexture&&fa.isRenderTargetTexture===!1?-1:1),vt.isMeshStandardMaterial&&vt.envMap===null&&Yt.environment!==null&&(ma.envMapIntensity.value=Yt.environmentIntensity),ol&&(gn.setValue(K,"toneMappingExposure",b.toneMappingExposure),Mt.needsLights&&(er=od,(wr=ma).ambientLightColor.needsUpdate=er,wr.lightProbe.needsUpdate=er,wr.directionalLights.needsUpdate=er,wr.directionalLightShadows.needsUpdate=er,wr.pointLights.needsUpdate=er,wr.pointLightShadows.needsUpdate=er,wr.spotLights.needsUpdate=er,wr.spotLightShadows.needsUpdate=er,wr.rectAreaLights.needsUpdate=er,wr.hemisphereLights.needsUpdate=er),Ji&&vt.fog===!0&&ce.refreshFogUniforms(ma,Ji),ce.refreshMaterialUniforms(ma,vt,ae,ue,g.state.transmissionRenderTarget[_t.id]),_o.upload(K,Us(Mt),ma,Y));var wr,er;if(vt.isShaderMaterial&&vt.uniformsNeedUpdate===!0&&(_o.upload(K,Us(Mt),ma,Y),vt.uniformsNeedUpdate=!1),vt.isSpriteMaterial&&gn.setValue(K,"center",ut.center),gn.setValue(K,"modelViewMatrix",ut.modelViewMatrix),gn.setValue(K,"normalMatrix",ut.normalMatrix),gn.setValue(K,"modelMatrix",ut.matrixWorld),vt.isShaderMaterial||vt.isRawShaderMaterial){let Fi=vt.uniformsGroups;for(let cd=0,iy=Fi.length;cd<iy;cd++){let Fm=Fi[cd];lt.update(Fm,ja),lt.bind(Fm,ja)}}return ja})(O,pe,M,N,B);H.setMaterial(N,he);let ye=M.index,Ce=1;if(N.wireframe===!0){if(ye=fe.getWireframeAttribute(M),ye===void 0)return;Ce=2}let ze=M.drawRange,Pe=M.attributes.position,Ve=ze.start*Ce,Oe=(ze.start+ze.count)*Ce;q!==null&&(Ve=Math.max(Ve,q.start*Ce),Oe=Math.min(Oe,(q.start+q.count)*Ce)),ye!==null?(Ve=Math.max(Ve,0),Oe=Math.min(Oe,ye.count)):Pe!=null&&(Ve=Math.max(Ve,0),Oe=Math.min(Oe,Pe.count));let at=Oe-Ve;if(at<0||at===1/0)return;let $e;nt.setup(B,N,ve,M,ye);let pt=je;if(ye!==null&&($e=le.get(ye),pt=tt,pt.setIndex($e)),B.isMesh)N.wireframe===!0?(H.setLineWidth(N.wireframeLinewidth*T()),pt.setMode(K.LINES)):pt.setMode(K.TRIANGLES);else if(B.isLine){let _t=N.linewidth;_t===void 0&&(_t=1),H.setLineWidth(_t*T()),B.isLineSegments?pt.setMode(K.LINES):B.isLineLoop?pt.setMode(K.LINE_LOOP):pt.setMode(K.LINE_STRIP)}else B.isPoints?pt.setMode(K.POINTS):B.isSprite&&pt.setMode(K.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)pt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(G.get("WEBGL_multi_draw"))pt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let _t=B._multiDrawStarts,Yt=B._multiDrawCounts,zn=B._multiDrawCount,vt=ye?le.get(ye).bytesPerElement:1,ut=E.get(N).currentProgram.getUniforms();for(let Ji=0;Ji<zn;Ji++)ut.setValue(K,"_gl_DrawID",Ji),pt.render(_t[Ji]/vt,Yt[Ji])}else if(B.isInstancedMesh)pt.renderInstances(Ve,at,B.count);else if(M.isInstancedBufferGeometry){let _t=M._maxInstanceCount!==void 0?M._maxInstanceCount:1/0,Yt=Math.min(M.instanceCount,_t);pt.renderInstances(Ve,at,Yt)}else pt.render(Ve,at)},this.compile=function(O,pe,M=null){M===null&&(M=O),g=Re.get(M),g.init(pe),x.push(g),M.traverseVisible((function(B){B.isLight&&B.layers.test(pe.layers)&&(g.pushLight(B),B.castShadow&&g.pushShadow(B))})),O!==M&&O.traverseVisible((function(B){B.isLight&&B.layers.test(pe.layers)&&(g.pushLight(B),B.castShadow&&g.pushShadow(B))})),g.setupLights();let N=new Set;return O.traverse((function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let q=B.material;if(q)if(Array.isArray(q))for(let he=0;he<q.length;he++){let ve=q[he];Fn(ve,M,B),N.add(ve)}else Fn(q,M,B),N.add(q)})),x.pop(),g=null,N},this.compileAsync=function(O,pe,M=null){let N=this.compile(O,pe,M);return new Promise((B=>{function q(){N.forEach((function(he){E.get(he).currentProgram.isReady()&&N.delete(he)})),N.size!==0?setTimeout(q,10):B(O)}G.get("KHR_parallel_shader_compile")!==null?q():setTimeout(q,10)}))};let Mi=null;function $n(){St.stop()}function cn(){St.start()}let St=new qg;function Ui(O,pe,M,N){if(O.visible===!1)return;if(O.layers.test(pe.layers)){if(O.isGroup)M=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(pe);else if(O.isLight)g.pushLight(O),O.castShadow&&g.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||te.intersectsSprite(O)){N&&D.setFromMatrixPosition(O.matrixWorld).applyMatrix4(z);let q=xe.update(O),he=O.material;he.visible&&f.push(O,q,he,M,D.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||te.intersectsObject(O))){let q=xe.update(O),he=O.material;if(N&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),D.copy(O.boundingSphere.center)):(q.boundingSphere===null&&q.computeBoundingSphere(),D.copy(q.boundingSphere.center)),D.applyMatrix4(O.matrixWorld).applyMatrix4(z)),Array.isArray(he)){let ve=q.groups;for(let ye=0,Ce=ve.length;ye<Ce;ye++){let ze=ve[ye],Pe=he[ze.materialIndex];Pe&&Pe.visible&&f.push(O,q,Pe,M,D.z,ze)}}else he.visible&&f.push(O,q,he,M,D.z,null)}}let B=O.children;for(let q=0,he=B.length;q<he;q++)Ui(B[q],pe,M,N)}function bi(O,pe,M,N){let B=O.opaque,q=O.transmissive,he=O.transparent;g.setupLightsView(M),ge===!0&&Me.setGlobalState(b.clippingPlanes,M),N&&H.viewport(P.copy(N)),B.length>0&&Ki(B,pe,M),q.length>0&&Ki(q,pe,M),he.length>0&&Ki(he,pe,M),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function wi(O,pe,M,N){if((M.isScene===!0?M.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[N.id]===void 0&&(g.state.transmissionRenderTarget[N.id]=new yn(1,1,{generateMipmaps:!0,type:G.has("EXT_color_buffer_half_float")||G.has("EXT_color_buffer_float")?un:lr,minFilter:Pn,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ct.workingColorSpace}));let B=g.state.transmissionRenderTarget[N.id],q=N.viewport||P;B.setSize(q.z*b.transmissionResolutionScale,q.w*b.transmissionResolutionScale);let he=b.getRenderTarget();b.setRenderTarget(B),b.getClearColor(Z),ee=b.getClearAlpha(),ee<1&&b.setClearColor(16777215,.5),b.clear(),w&&Ae.render(M);let ve=b.toneMapping;b.toneMapping=na;let ye=N.viewport;if(N.viewport!==void 0&&(N.viewport=void 0),g.setupLightsView(N),ge===!0&&Me.setGlobalState(b.clippingPlanes,N),Ki(O,M,N),Y.updateMultisampleRenderTarget(B),Y.updateRenderTargetMipmap(B),G.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let ze=0,Pe=pe.length;ze<Pe;ze++){let Ve=pe[ze],Oe=Ve.object,at=Ve.geometry,$e=Ve.material,pt=Ve.group;if($e.side===Nt&&Oe.layers.test(N.layers)){let _t=$e.side;$e.side=ci,$e.needsUpdate=!0,sl(Oe,M,N,at,$e,pt),$e.side=_t,$e.needsUpdate=!0,Ce=!0}}Ce===!0&&(Y.updateMultisampleRenderTarget(B),Y.updateRenderTargetMipmap(B))}b.setRenderTarget(he),b.setClearColor(Z,ee),ye!==void 0&&(N.viewport=ye),b.toneMapping=ve}function Ki(O,pe,M){let N=pe.isScene===!0?pe.overrideMaterial:null;for(let B=0,q=O.length;B<q;B++){let he=O[B],ve=he.object,ye=he.geometry,Ce=N===null?he.material:N,ze=he.group;ve.layers.test(M.layers)&&sl(ve,pe,M,ye,Ce,ze)}}function sl(O,pe,M,N,B,q){O.onBeforeRender(b,pe,M,N,B,q),O.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),B.onBeforeRender(b,pe,M,N,O,q),B.transparent===!0&&B.side===Nt&&B.forceSinglePass===!1?(B.side=ci,B.needsUpdate=!0,b.renderBufferDirect(M,pe,N,B,O,q),B.side=fo,B.needsUpdate=!0,b.renderBufferDirect(M,pe,N,B,O,q),B.side=Nt):b.renderBufferDirect(M,pe,N,B,O,q),O.onAfterRender(b,pe,M,N,B,q)}function Ds(O,pe,M){pe.isScene!==!0&&(pe=C);let N=E.get(O),B=g.state.lights,q=g.state.shadowsArray,he=B.state.version,ve=_e.getParameters(O,B.state,q,pe,M),ye=_e.getProgramCacheKey(ve),Ce=N.programs;N.environment=O.isMeshStandardMaterial?pe.environment:null,N.fog=pe.fog,N.envMap=(O.isMeshStandardMaterial?Q:ne).get(O.envMap||N.environment),N.envMapRotation=N.environment!==null&&O.envMap===null?pe.environmentRotation:O.envMapRotation,Ce===void 0&&(O.addEventListener("dispose",ln),Ce=new Map,N.programs=Ce);let ze=Ce.get(ye);if(ze!==void 0){if(N.currentProgram===ze&&N.lightsStateVersion===he)return Mr(O,ve),ze}else ve.uniforms=_e.getUniforms(O),O.onBeforeCompile(ve,b),ze=_e.acquireProgram(ve,ye),Ce.set(ye,ze),N.uniforms=ve.uniforms;let Pe=N.uniforms;return(O.isShaderMaterial||O.isRawShaderMaterial)&&O.clipping!==!0||(Pe.clippingPlanes=Me.uniform),Mr(O,ve),N.needsLights=(function(Ve){return Ve.isMeshLambertMaterial||Ve.isMeshToonMaterial||Ve.isMeshPhongMaterial||Ve.isMeshStandardMaterial||Ve.isShadowMaterial||Ve.isShaderMaterial&&Ve.lights===!0})(O),N.lightsStateVersion=he,N.needsLights&&(Pe.ambientLightColor.value=B.state.ambient,Pe.lightProbe.value=B.state.probe,Pe.directionalLights.value=B.state.directional,Pe.directionalLightShadows.value=B.state.directionalShadow,Pe.spotLights.value=B.state.spot,Pe.spotLightShadows.value=B.state.spotShadow,Pe.rectAreaLights.value=B.state.rectArea,Pe.ltc_1.value=B.state.rectAreaLTC1,Pe.ltc_2.value=B.state.rectAreaLTC2,Pe.pointLights.value=B.state.point,Pe.pointLightShadows.value=B.state.pointShadow,Pe.hemisphereLights.value=B.state.hemi,Pe.directionalShadowMap.value=B.state.directionalShadowMap,Pe.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Pe.spotShadowMap.value=B.state.spotShadowMap,Pe.spotLightMatrix.value=B.state.spotLightMatrix,Pe.spotLightMap.value=B.state.spotLightMap,Pe.pointShadowMap.value=B.state.pointShadowMap,Pe.pointShadowMatrix.value=B.state.pointShadowMatrix),N.currentProgram=ze,N.uniformsList=null,ze}function Us(O){if(O.uniformsList===null){let pe=O.currentProgram.getUniforms();O.uniformsList=_o.seqWithValue(pe.seq,O.uniforms)}return O.uniformsList}function Mr(O,pe){let M=E.get(O);M.outputColorSpace=pe.outputColorSpace,M.batching=pe.batching,M.batchingColor=pe.batchingColor,M.instancing=pe.instancing,M.instancingColor=pe.instancingColor,M.instancingMorph=pe.instancingMorph,M.skinning=pe.skinning,M.morphTargets=pe.morphTargets,M.morphNormals=pe.morphNormals,M.morphColors=pe.morphColors,M.morphTargetsCount=pe.morphTargetsCount,M.numClippingPlanes=pe.numClippingPlanes,M.numIntersection=pe.numClipIntersection,M.vertexAlphas=pe.vertexAlphas,M.vertexTangents=pe.vertexTangents,M.toneMapping=pe.toneMapping}St.setAnimationLoop((function(O){Mi&&Mi(O)})),typeof self<"u"&&St.setContext(self),this.setAnimationLoop=function(O){Mi=O,rt.setAnimationLoop(O),O===null?St.stop():St.start()},rt.addEventListener("sessionstart",$n),rt.addEventListener("sessionend",cn),this.render=function(O,pe){if(pe!==void 0&&pe.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(I===!0)return;if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),pe.parent===null&&pe.matrixWorldAutoUpdate===!0&&pe.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(pe),pe=rt.getCamera()),O.isScene===!0&&O.onBeforeRender(b,O,pe,_),g=Re.get(O,x.length),g.init(pe),x.push(g),z.multiplyMatrices(pe.projectionMatrix,pe.matrixWorldInverse),te.setFromProjectionMatrix(z),L=this.localClippingEnabled,ge=Me.init(this.clippingPlanes,L),f=Te.get(O,y.length),f.init(),y.push(f),rt.enabled===!0&&rt.isPresenting===!0){let q=b.xr.getDepthSensingMesh();q!==null&&Ui(q,pe,-1/0,b.sortObjects)}Ui(O,pe,0,b.sortObjects),f.finish(),b.sortObjects===!0&&f.sort(de,se),w=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,w&&Ae.addToRenderList(f,O),this.info.render.frame++,ge===!0&&Me.beginShadows();let M=g.state.shadowsArray;be.render(M,O,pe),ge===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();let N=f.opaque,B=f.transmissive;if(g.setupLights(),pe.isArrayCamera){let q=pe.cameras;if(B.length>0)for(let he=0,ve=q.length;he<ve;he++)wi(N,B,O,q[he]);w&&Ae.render(O);for(let he=0,ve=q.length;he<ve;he++){let ye=q[he];bi(f,O,ye,ye.viewport)}}else B.length>0&&wi(N,B,O,pe),w&&Ae.render(O),bi(f,O,pe);_!==null&&k===0&&(Y.updateMultisampleRenderTarget(_),Y.updateRenderTargetMipmap(_)),O.isScene===!0&&O.onAfterRender(b,O,pe),nt.resetDefaultState(),U=-1,W=null,x.pop(),x.length>0?(g=x[x.length-1],ge===!0&&Me.setGlobalState(b.clippingPlanes,g.state.camera)):g=null,y.pop(),f=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return _},this.setRenderTargetTextures=function(O,pe,M){E.get(O.texture).__webglTexture=pe,E.get(O.depthTexture).__webglTexture=M;let N=E.get(O);N.__hasExternalTextures=!0,N.__autoAllocateDepthBuffer=M===void 0,N.__autoAllocateDepthBuffer||G.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),N.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(O,pe){let M=E.get(O);M.__webglFramebuffer=pe,M.__useDefaultFramebuffer=pe===void 0};let zc=K.createFramebuffer();this.setRenderTarget=function(O,pe=0,M=0){_=O,R=pe,k=M;let N=!0,B=null,q=!1,he=!1;if(O){let ve=E.get(O);if(ve.__useDefaultFramebuffer!==void 0)H.bindFramebuffer(K.FRAMEBUFFER,null),N=!1;else if(ve.__webglFramebuffer===void 0)Y.setupRenderTarget(O);else if(ve.__hasExternalTextures)Y.rebindTextures(O,E.get(O.texture).__webglTexture,E.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let ze=O.depthTexture;if(ve.__boundDepthTexture!==ze){if(ze!==null&&E.has(ze)&&(O.width!==ze.image.width||O.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(O)}}let ye=O.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(he=!0);let Ce=E.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(B=Array.isArray(Ce[pe])?Ce[pe][M]:Ce[pe],q=!0):B=O.samples>0&&Y.useMultisampledRTT(O)===!1?E.get(O).__webglMultisampledFramebuffer:Array.isArray(Ce)?Ce[M]:Ce,P.copy(O.viewport),j.copy(O.scissor),$=O.scissorTest}else P.copy(X).multiplyScalar(ae).floor(),j.copy(J).multiplyScalar(ae).floor(),$=me;if(M!==0&&(B=zc),H.bindFramebuffer(K.FRAMEBUFFER,B)&&N&&H.drawBuffers(O,B),H.viewport(P),H.scissor(j),H.setScissorTest($),q){let ve=E.get(O.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ve.__webglTexture,M)}else if(he){let ve=E.get(O.texture),ye=pe;K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,ve.__webglTexture,M,ye)}else if(O!==null&&M!==0){let ve=E.get(O.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,ve.__webglTexture,M)}U=-1},this.readRenderTargetPixels=function(O,pe,M,N,B,q,he){if(!O||!O.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=E.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&he!==void 0&&(ve=ve[he]),ve){H.bindFramebuffer(K.FRAMEBUFFER,ve);try{let ye=O.texture,Ce=ye.format,ze=ye.type;if(!oe.textureFormatReadable(Ce))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!oe.textureTypeReadable(ze))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");pe>=0&&pe<=O.width-N&&M>=0&&M<=O.height-B&&K.readPixels(pe,M,N,B,He.convert(Ce),He.convert(ze),q)}finally{let ye=_!==null?E.get(_).__webglFramebuffer:null;H.bindFramebuffer(K.FRAMEBUFFER,ye)}}},this.readRenderTargetPixelsAsync=async function(O,pe,M,N,B,q,he){if(!O||!O.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=E.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&he!==void 0&&(ve=ve[he]),ve){let ye=O.texture,Ce=ye.format,ze=ye.type;if(!oe.textureFormatReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!oe.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(pe>=0&&pe<=O.width-N&&M>=0&&M<=O.height-B){H.bindFramebuffer(K.FRAMEBUFFER,ve);let Pe=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,Pe),K.bufferData(K.PIXEL_PACK_BUFFER,q.byteLength,K.STREAM_READ),K.readPixels(pe,M,N,B,He.convert(Ce),He.convert(ze),0);let Ve=_!==null?E.get(_).__webglFramebuffer:null;H.bindFramebuffer(K.FRAMEBUFFER,Ve);let Oe=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await fg(K,Oe,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,Pe),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,q),K.deleteBuffer(Pe),K.deleteSync(Oe),q}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(O,pe=null,M=0){O.isTexture!==!0&&(ls("WebGLRenderer: copyFramebufferToTexture function signature has changed."),pe=arguments[0]||null,O=arguments[1]);let N=Math.pow(2,-M),B=Math.floor(O.image.width*N),q=Math.floor(O.image.height*N),he=pe!==null?pe.x:0,ve=pe!==null?pe.y:0;Y.setTexture2D(O,0),K.copyTexSubImage2D(K.TEXTURE_2D,M,0,0,he,ve,B,q),H.unbindTexture()};let Nc=K.createFramebuffer(),rd=K.createFramebuffer();this.copyTextureToTexture=function(O,pe,M=null,N=null,B=0,q=null){let he,ve,ye,Ce,ze,Pe,Ve,Oe,at;O.isTexture!==!0&&(ls("WebGLRenderer: copyTextureToTexture function signature has changed."),N=arguments[0]||null,O=arguments[1],pe=arguments[2],q=arguments[3]||0,M=null),q===null&&(B!==0?(ls("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),q=B,B=0):q=0);let $e=O.isCompressedTexture?O.mipmaps[q]:O.image;if(M!==null)he=M.max.x-M.min.x,ve=M.max.y-M.min.y,ye=M.isBox3?M.max.z-M.min.z:1,Ce=M.min.x,ze=M.min.y,Pe=M.isBox3?M.min.z:0;else{let br=Math.pow(2,-B);he=Math.floor($e.width*br),ve=Math.floor($e.height*br),ye=O.isDataArrayTexture?$e.depth:O.isData3DTexture?Math.floor($e.depth*br):1,Ce=0,ze=0,Pe=0}N!==null?(Ve=N.x,Oe=N.y,at=N.z):(Ve=0,Oe=0,at=0);let pt=He.convert(pe.format),_t=He.convert(pe.type),Yt;pe.isData3DTexture?(Y.setTexture3D(pe,0),Yt=K.TEXTURE_3D):pe.isDataArrayTexture||pe.isCompressedArrayTexture?(Y.setTexture2DArray(pe,0),Yt=K.TEXTURE_2D_ARRAY):(Y.setTexture2D(pe,0),Yt=K.TEXTURE_2D),K.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,pe.flipY),K.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,pe.premultiplyAlpha),K.pixelStorei(K.UNPACK_ALIGNMENT,pe.unpackAlignment);let zn=K.getParameter(K.UNPACK_ROW_LENGTH),vt=K.getParameter(K.UNPACK_IMAGE_HEIGHT),ut=K.getParameter(K.UNPACK_SKIP_PIXELS),Ji=K.getParameter(K.UNPACK_SKIP_ROWS),ad=K.getParameter(K.UNPACK_SKIP_IMAGES);K.pixelStorei(K.UNPACK_ROW_LENGTH,$e.width),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,$e.height),K.pixelStorei(K.UNPACK_SKIP_PIXELS,Ce),K.pixelStorei(K.UNPACK_SKIP_ROWS,ze),K.pixelStorei(K.UNPACK_SKIP_IMAGES,Pe);let Bc=O.isDataArrayTexture||O.isData3DTexture,fa=pe.isDataArrayTexture||pe.isData3DTexture;if(O.isDepthTexture){let br=E.get(O),Fs=E.get(pe),kr=E.get(br.__renderTarget),sd=E.get(Fs.__renderTarget);H.bindFramebuffer(K.READ_FRAMEBUFFER,kr.__webglFramebuffer),H.bindFramebuffer(K.DRAW_FRAMEBUFFER,sd.__webglFramebuffer);for(let zs=0;zs<ye;zs++)Bc&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,E.get(O).__webglTexture,B,Pe+zs),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,E.get(pe).__webglTexture,q,at+zs)),K.blitFramebuffer(Ce,ze,he,ve,Ve,Oe,he,ve,K.DEPTH_BUFFER_BIT,K.NEAREST);H.bindFramebuffer(K.READ_FRAMEBUFFER,null),H.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(B!==0||O.isRenderTargetTexture||E.has(O)){let br=E.get(O),Fs=E.get(pe);H.bindFramebuffer(K.READ_FRAMEBUFFER,Nc),H.bindFramebuffer(K.DRAW_FRAMEBUFFER,rd);for(let kr=0;kr<ye;kr++)Bc?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,br.__webglTexture,B,Pe+kr):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,br.__webglTexture,B),fa?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Fs.__webglTexture,q,at+kr):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Fs.__webglTexture,q),B!==0?K.blitFramebuffer(Ce,ze,he,ve,Ve,Oe,he,ve,K.COLOR_BUFFER_BIT,K.NEAREST):fa?K.copyTexSubImage3D(Yt,q,Ve,Oe,at+kr,Ce,ze,he,ve):K.copyTexSubImage2D(Yt,q,Ve,Oe,Ce,ze,he,ve);H.bindFramebuffer(K.READ_FRAMEBUFFER,null),H.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else fa?O.isDataTexture||O.isData3DTexture?K.texSubImage3D(Yt,q,Ve,Oe,at,he,ve,ye,pt,_t,$e.data):pe.isCompressedArrayTexture?K.compressedTexSubImage3D(Yt,q,Ve,Oe,at,he,ve,ye,pt,$e.data):K.texSubImage3D(Yt,q,Ve,Oe,at,he,ve,ye,pt,_t,$e):O.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,q,Ve,Oe,he,ve,pt,_t,$e.data):O.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,q,Ve,Oe,$e.width,$e.height,pt,$e.data):K.texSubImage2D(K.TEXTURE_2D,q,Ve,Oe,he,ve,pt,_t,$e);K.pixelStorei(K.UNPACK_ROW_LENGTH,zn),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,vt),K.pixelStorei(K.UNPACK_SKIP_PIXELS,ut),K.pixelStorei(K.UNPACK_SKIP_ROWS,Ji),K.pixelStorei(K.UNPACK_SKIP_IMAGES,ad),q===0&&pe.generateMipmaps&&K.generateMipmap(Yt),H.unbindTexture()},this.copyTextureToTexture3D=function(O,pe,M=null,N=null,B=0){return O.isTexture!==!0&&(ls("WebGLRenderer: copyTextureToTexture3D function signature has changed."),M=arguments[0]||null,N=arguments[1]||null,O=arguments[2],pe=arguments[3],B=arguments[4]||0),ls('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(O,pe,M,N,B)},this.initRenderTarget=function(O){E.get(O).__webglFramebuffer===void 0&&Y.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?Y.setTextureCube(O,0):O.isData3DTexture?Y.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?Y.setTexture2DArray(O,0):Y.setTexture2D(O,0),H.unbindTexture()},this.resetState=function(){R=0,k=0,_=null,H.reset(),nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}};var P_=-3.75,bo={x:1,y:1,z:0,w:0},Mu={x:0,y:1,z:0},I_={anello:{value:bo},alba:{value:Mu}};for(let n of["standard","physical"])Object.assign(Wi[n].uniforms,I_);var Kl=ft,D_=`uniform vec4 anello;uniform vec3 alba;
float alSole(vec3 p){if(anello.w<.5)return 1.;float l=length(alba.xz);vec2 q=(p.xz-vec2(0.,${P_}))/anello.xy,d=alba.xz/l/anello.xy;float a=dot(d,d),b=dot(q,d),c=dot(q,q)-1.,t=(-b+sqrt(max(0.,b*b-a*c)))/a;return smoothstep(-.4,.4,p.y+t*alba.y/l-anello.z);}
`;Kl.lights_pars_begin=D_+Kl.lights_pars_begin;var sf="getDirectionalLightInfo( directionalLight, directLight );";Kl.lights_fragment_begin.includes(sf)||console.error("ring: directional light not found");Kl.lights_fragment_begin=Kl.lights_fragment_begin.replace(sf,sf+`
		#if UNROLLED_LOOP_INDEX == 0
		if(anello.w>.5)directLight.color*=alSole((vec4(-vViewPosition,0.)*viewMatrix).xyz+cameraPosition);
		#endif`);function Zg(n){bo.w=n?.anello&&n.sole?1:0,bo.w&&([bo.x,bo.y,bo.z]=n.anello,[Mu.x,Mu.y,Mu.z]=n.sole)}var U_=[.0091,.0097,.009,.0073];async function Jg(n=new URL("./arm/",import.meta.url).href){let[e,t]=await Promise.all([fetch(n+"arm.json?v=41").then(u=>u.json()),fetch(n+"arm.bin?v=34779cb6").then(Oc)]),i=e.vertexCount,r=e.parts,a=(u,d,p)=>new d(t,r[u].offset,u==="index"?e.indexCount:i*p),s=new is,o=(u,d)=>new Promise((p,m)=>s.load(n+u,v=>{v.colorSpace=d?hn:ia,v.anisotropy=8,(v.image.decode?v.image.decode().catch(()=>{}):Promise.resolve()).then(()=>p(v))},void 0,m)),[c,l,h]=await Promise.all([o("skin.webp?v=41",!0),o("normal.webp?v=41",!1),o("rm.webp?v=41",!1)]);return{meta:e,pos:a("position",Float32Array,3),nrm:a("normal",Int8Array,4),uv:a("uv",Float32Array,2),si:a("skinIndex",Uint8Array,4),sw:a("skinWeight",Uint8Array,4),idx:a("index",Uint16Array,1),albedo:c,normal:l,rm:h}}var of=8,lf=.043;function Qg(n){let e=[],t=[],i=new F,r=new F,a=new F(0,1,0),s=new st,o=new F;for(let l=0;l<of;l++)if(t.push(new Ue),l){let h=new On;n.add(h),e.push(h)}function c(l,h){i.copy(l).applyQuaternion(s.copy(h).invert()).normalize();for(let u=0;u<of;u++){let d=u/of;r.copy(i).lerp(a,d).normalize(),s.setFromUnitVectors(a,r),o.copy(i).multiplyScalar(-lf*(1-d)*(1-d)).addScaledVector(a,lf*d*d).addScaledVector(r,lf*(1-2*d)),t[u].makeRotationFromQuaternion(s).setPosition(o),u&&(e[u-1].position.copy(o),e[u-1].quaternion.copy(s))}}return{nodes:e,matrices:t,update:c}}function ev(n,e){let t=n.meta.vertexCount,i=new Float32Array(n.pos),r=new Float32Array(t*3),a=new Uint16Array(t*4),s=new Float32Array(t*4),o=new Uint16Array(n.idx);for(let l=0;l<t;l++)r[3*l]=n.nrm[4*l]/127,r[3*l+1]=n.nrm[4*l+1]/127,r[3*l+2]=n.nrm[4*l+2]/127,e<0&&(i[3*l]=-i[3*l],r[3*l]=-r[3*l]);for(let l=0;l<t*4;l++)a[l]=n.si[l],s[l]=n.sw[l]/255;if(e<0)for(let l=0;l<o.length;l+=3){let h=o[l+1];o[l+1]=o[l+2],o[l+2]=h}let c=new ct;return c.setAttribute("position",new Je(i,3)),c.setAttribute("normal",new Je(r,3)),c.setAttribute("uv",new Je(new Float32Array(n.uv),2)),c.setAttribute("skinIndex",new Je(a,4)),c.setAttribute("skinWeight",new Je(s,4)),c.setIndex(new Je(o,1)),c}function tv(n,e={}){let t=new bt({roughnessMap:n.rm,map:n.albedo,normalMap:n.normal,normalScale:new Se(e.normal??.44,e.normal??.44),roughness:e.roughness??.8,metalness:0,...e.extra||{}});return t.userData.contactBall=new Ye(0,0,10,0),t.onBeforeCompile=i=>{i.uniforms.contactBall={value:t.userData.contactBall},i.fragmentShader=`uniform vec4 contactBall;
`+i.fragmentShader,i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
   // Warm grazing response from the existing irradiance, without emissive skin at night.
   float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
   outgoingLight+=reflectedLight.indirectDiffuse*edge*vec3(.51,.25,.13);
   vec3 toBall=contactBall.xyz+vViewPosition;
   float gap=length(toBall)-contactBall.w;
   float facingBall=max(0.,dot(normal,toBall)/max(.001,length(toBall)));
   outgoingLight*=1.-(.16+.27*facingBall)*(1.-smoothstep(.0,.034,gap));
   #include <opaque_fragment>
  `),i.fragmentShader=i.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(.49+.43*roughnessFactor,.52,.78);`)},t}function Kg(n,e,t,i){let r=n.meta.rig,a=new F(0,1,0),s=[];return[...r.fingers.map(c=>({pts:c.pts})),{pts:r.thumb,thumb:!0}].forEach((c,l)=>{let h=c.pts.map(m=>new F(e*m[0],m[1]-r.wrist[1],m[2])),u=new st,d=[];for(let m=0;m<h.length-1;m++){let v=h[m+1].clone().sub(h[m]),f=v.length(),g=new st().setFromUnitVectors(a,v.clone().normalize()),y=new On;y.quaternion.copy(u.clone().invert().multiply(g)),y.position.copy(m===0?h[0]:new F(0,d[m-1].len,0)),(m===0?t:d[m-1].bone).add(y),d.push({bone:y,len:f}),i.push(y),u=g}let p=!!c.thumb;s.push({base:d[0].bone,pivots:d.map(m=>m.bone),lens:d.map(m=>m.len),thumb:p,spread:p?e*.68:e*[.111,.035,-.054,-.153][l],wide:(p?.0139:U_[l])*.77,anchor:h[0].clone()})}),s}function nv(n,e,t,i,r,a,s){let o=new On,c=new On,l=new On;o.add(c),c.position.copy(i.position),c.add(l),l.position.copy(r.position);let h=[o,c,l],u=new Qr(new ct);u.add(o),Kg(n,e,l,h),u.bind(new Tr(h));let d=[t,i,r],p=Kg(n,e,r,d),m=u.skeleton.boneInverses.map(v=>v.clone());for(let v of s.nodes)d.push(v),m.push(m[2].clone());return a.bind(new Tr(d,m),new Ue),p}var ot=(n=0,e=0,t=0)=>new F(n,e,t),qi=Math.PI/180,Eo=Zt.clamp,Co=(n,e,t)=>Zt.smoothstep(t,n,e),cf=ot(1,0,0),Er=ot(0,1,0),xT=ot(0,0,1);function yt(n,e,t=20,i=0,r=.4,a=null){let s=ot(...n).normalize(),o=ot(...e).normalize(),c=s.angleTo(o)/qi,l=a?ot(...a):c>20?s.clone().cross(o):ot(-1,0,0);return l.addScaledVector(s,-l.dot(s)).normalize(),[s.x,s.y,s.z,l.x,l.y,l.z,c,t,i,r]}var Tt=(n,e,t,i=t)=>({t:n,v:Float64Array.from([...e,...t,...i])}),wo=[.035,7,0,0,0,.5,0,0,0],So=yt([.17,-.98,.06],[.03,-.86,.5],25,-5,.5),ei=(n,e,t,i,r,a=0,s=.055)=>({f:n,t0:e,t1:t,x:i,z:r,yaw:a,h:s}),To=[-1,0,0],Ql={dig:{keys:[Tt(-1,wo,So),Tt(-.72,[.1,16,0,0,0,.5,0,0,0],yt([.2,-.86,.46],[0,-.42,.91],28,4,.45)),Tt(-.44,[.25,32,0,0,0,.5,0,.02,.12],yt([.08,-.82,.57],[-.06,-.56,.83],24,6,.6,To)),Tt(-.25,[.27,34,0,0,0,.5,0,.03,.82],yt([-.12,-.77,.63],[-.14,-.68,.72],2,12,1.2,To)),Tt(-.11,[.245,28,0,0,0,.5,0,.04,1],yt([-.21,-.62,.76],[-.22,-.57,.79],-8,19,1.5,To)),Tt(0,[.185,20,0,0,0,.5,0,.06,1],yt([-.24,-.46,.86],[-.25,-.41,.88],-10,20,1.5,To)),Tt(.13,[.09,17,0,0,0,.5,0,.09,1],yt([-.24,-.1,.97],[-.25,-.05,.97],-10,18,1.5,To)),Tt(.3,[.05,12,0,0,0,.5,0,.07,.8],yt([-.18,-.08,.98],[-.2,.02,.98],-6,10,1.2,To)),Tt(.52,[.04,9,0,0,0,.5,0,.02,.1],yt([.1,-.72,.68],[-.08,-.05,1],10,0,.5)),Tt(.95,wo,So)],steps:[ei("L",-.74,-.52,.31,.1,8),ei("R",-.66,-.44,-.31,-.02,-8),ei("L",.34,.58,.17,.04),ei("R",.55,.78,-.17,0)]},set:{keys:[Tt(-1,wo,So),Tt(-.78,[.045,5,0,0,0,.5,0,0,0],yt([.2,-.8,.56],[-.1,.1,.99],35,5,.4)),Tt(-.56,[.07,-1,0,0,0,.5,0,0,0],yt([.16,-.26,.95],[-.46,.77,.44],40,18,.3)),Tt(-.34,[.13,-4,0,0,0,.5,0,.01,0],yt([.14,-.14,.98],[-.46,.82,.33],42,28,.26)),Tt(-.1,[.165,-5,0,0,0,.5,0,.02,0],yt([.14,-.06,.99],[-.4,.87,.3],38,36,.26)),Tt(0,[.13,-3,0,0,0,.5,0,.03,0],yt([.11,.08,.99],[-.29,.91,.3],36,40,.26)),Tt(.07,[.06,0,0,0,0,.5,0,.05,0],yt([.08,.32,.94],[-.23,.91,.35],42,24,.22)),Tt(.17,[-.02,2,0,0,0,.5,0,.07,0],yt([.05,.44,.9],[-.22,.9,.37],46,6,.24)),Tt(.34,[0,4,0,0,0,.5,0,.07,0],yt([.06,.12,.99],[-.26,.82,.5],46,2,.34)),Tt(.56,[.03,6,0,0,0,.5,0,.03,0],yt([.1,-.35,.93],[-.18,.25,.95],42,0,.4)),Tt(.95,wo,So)],steps:[ei("L",-1.16,-1,.19,.02,0,.035),ei("R",-1.02,-.86,-.19,.03,0,.035),ei("L",-.8,-.58,.25,-.03,6),ei("R",-.6,-.38,-.25,.08,-4),ei("L",.42,.64,.17,.02),ei("R",.62,.82,-.17,0)]},spike:{keys:[Tt(-1.45,wo,So),Tt(-1.18,[.05,6,0,0,0,.5,0,0,0],yt([.14,-.66,.74],[-.12,.32,.94],40,0,.4)),Tt(-.88,[.05,0,0,-4,-6,.58,0,0,0],yt([.16,.2,.97],[-.1,.9,.42],65,8,.3),yt([.26,.04,.96],[-.26,.94,.22],60,8,.3)),Tt(-.6,[.07,-5,0,-16,-22,.72,0,-.02,0],yt([.08,.52,.85],[.02,.8,.6],72,4,.2),yt([.8,.12,.35],[-.42,.7,.58],28,12,.3)),Tt(-.34,[.09,-10,0,-24,-30,.62,0,0,0],yt([.05,.6,.8],[.03,.76,.65],75,0,.18),yt([.93,.16,-.32],[-.1,.92,-.1],12,22,.25)),Tt(-.17,[.085,-9,-3,-16,-20,.42,0,.05,0],yt([.1,.3,.95],[-.02,.55,.84],70,0,.25),yt([.88,.4,-.05],[.05,.52,-.85],8,30,.2)),Tt(-.075,[.05,-3,-7,-4,0,.28,0,.09,0],yt([.18,-.2,.96],[-.12,.3,.95],60,0,.4),yt([.66,.72,.22],[.02,.66,-.75],6,34,.15)),Tt(0,[.03,8,-9,4,12,.2,0,.12,0],yt([.22,-.62,.75],[-.24,.2,.95],45,0,.6),yt([.44,.76,.47],[.05,.93,.36],4,8,.12)),Tt(.07,[.035,15,-8,9,22,.16,0,.14,0],yt([.24,-.8,.55],[-.3,.12,.95],40,0,.7),yt([.3,.52,.8],[-.06,.58,.81],6,-40,.2)),Tt(.17,[.05,21,-5,12,30,.14,0,.15,0],yt([.25,-.88,.4],[-.3,0,.95],40,0,.7),yt([.1,-.18,.98],[-.3,-.12,.94],8,-38,.35)),Tt(.32,[.06,20,-2,10,28,.22,0,.13,0],yt([.25,-.92,.28],[-.22,-.25,.94],35,0,.6),yt([-.05,-.82,.57],[-.42,-.72,.55],14,-18,.45)),Tt(.62,[.045,11,0,4,8,.45,0,.04,0],yt([.2,-.96,.16],[-.06,-.7,.71],28,-3,.5),yt([.1,-.97,.22],[-.1,-.84,.53],22,-5,.5)),Tt(1.05,wo,So)],steps:[ei("R",-1.12,-.86,-.17,-.16,-14),ei("L",-.62,-.26,.13,.4,2,.07),ei("R",.13,.44,-.17,.3,0,.075),ei("L",.52,.76,.17,.1),ei("R",.78,1,-.17,0),ei("L",.98,1.18,.17,0)]}},cr=29,wu=9,av=10;for(let n of Object.values(Ql)){let e=n.keys,t=e.length;n.m=e.map(()=>new Float64Array(cr));for(let i=0;i<cr;i++){let r=[];for(let a=0;a<t-1;a++)r.push((e[a+1].v[i]-e[a].v[i])/(e[a+1].t-e[a].t));for(let a=1;a<t-1;a++){let s=r[a-1],o=r[a];if(s*o<=0)continue;let c=e[a].t-e[a-1].t,l=e[a+1].t-e[a].t,h=2*l+c,u=l+2*c;n.m[a][i]=(h+u)/(h/s+u/o)}}n.start=e[0].t,n.end=e[t-1].t}function uf(n,e,t){let i=Ql[n],r=i.keys;e=Eo(e,i.start,i.end);let a=0;for(;a<r.length-2&&e>r[a+1].t;)a++;let s=r[a+1].t-r[a].t,o=(e-r[a].t)/s,c=o*o,l=c*o,h=2*l-3*c+1,u=l-2*c+o,d=-2*l+3*c,p=l-c;for(let m=0;m<cr;m++)t[m]=h*r[a].v[m]+u*s*i.m[a][m]+d*r[a+1].v[m]+p*s*i.m[a+1][m];return t}var df=class{constructor(){this.out=new Float64Array(cr),this.off=new Float64Array(cr),this.a=new Float64Array(cr),this.b=new Float64Array(cr),this.fresh=!0}raw(e,t,i,r){uf(e,t,this.a),uf(i,-r,this.b);let a=Ql[i],s=Co(a.start,a.start+.3,-r);for(let o=0;o<cr;o++)this.a[o]+=(this.b[o]-this.a[o])*s;return this.a}cut(e,t,i,r){let a=this.raw(e,t,i,r);for(let s=0;s<cr;s++)this.off[s]=this.fresh?0:this.out[s]-a[s];this.fresh=!1}update(e,t,i,r,a){let s=this.prev;s&&(s.last!==t||s.next!==r||i<s.tl-1e-6||Math.abs(a-(s.tn-e))>.03&&Math.min(a,s.tn)<2)&&(this.cut(t,i,r,a),this.rate=i<.03?22:7),this.prev={last:t,next:r,tl:i,tn:a};let o=this.raw(t,i,r,a),c=Math.exp(-e*(this.rate??22));for(let l=0;l<cr;l++)this.off[l]*=c,this.out[l]=o[l]+this.off[l];return this.fresh=!1,this.out}},Un=ot(),Ua=ot(),kn=ot(),Jl=new st,F_=new Ue,z_=()=>({u:ot(),h:ot(),f:ot(),g:ot(),n:ot(),shoulder:ot(),elbow:ot(),wrist:ot(),curl:.4,pron:0,ext:0});function N_(n,e,t,i,r,a,s){let o=e>0?wu:wu+av;return s.u.set(n[o]*e,n[o+1],n[o+2]).normalize(),s.h.set(n[o+3],n[o+4]*e,n[o+5]*e),s.u.applyAxisAngle(Er,a),s.h.applyAxisAngle(Er,a),s.h.addScaledVector(s.u,-s.h.dot(s.u)).normalize(),s.f.copy(s.u).applyAxisAngle(s.h,n[o+6]*qi),s.pron=n[o+7],s.ext=n[o+8],s.curl=n[o+9],s.shoulder.copy(t),s.elbow.copy(t).addScaledVector(s.u,i),s.wrist.copy(s.elbow).addScaledVector(s.f,r),sv(s,e),s}function sv(n,e){n.n.copy(n.h).multiplyScalar(e).applyAxisAngle(n.f,e*n.pron*qi),Un.crossVectors(n.f,Ua.copy(n.n).negate()).normalize(),n.g.copy(n.f).applyAxisAngle(Un,n.ext*qi),n.n.applyAxisAngle(Un,n.ext*qi)}function pf(n,e,t,i,r){Un.copy(t).sub(n.shoulder);let a=Eo(Un.length(),Math.abs(i-r)+.02,(i+r)*.9985);Un.normalize();let s=(i*i-r*r+a*a)/(2*a),o=Math.sqrt(Math.max(0,i*i-s*s));kn.copy(n.h).addScaledVector(Un,-n.h.dot(Un)).normalize(),Ua.crossVectors(Un,kn).normalize(),n.elbow.copy(n.shoulder).addScaledVector(Un,s).addScaledVector(Ua,o),n.wrist.copy(n.shoulder).addScaledVector(Un,a),n.u.copy(n.elbow).sub(n.shoulder).normalize(),n.f.copy(n.wrist).sub(n.elbow).normalize(),kn.crossVectors(n.u,n.f),kn.lengthSq()>.004?(kn.normalize(),kn.dot(n.h)<0&&kn.negate(),n.h.copy(kn)):n.h.addScaledVector(n.f,-n.h.dot(n.f)).normalize(),sv(n,e)}function iv(n,e,t,i,r,a,s=!1){if(t<.01)return;let o=ot(1,0,0).applyAxisAngle(Er,a),c=(s?n.wrist.clone().add(e.wrist):n.shoulder.clone().add(e.shoulder)).multiplyScalar(.5).dot(o);for(let[l,h]of[[n,1],[e,-1]]){let u=l.wrist.clone().sub(l.shoulder),d=u.length(),p=Eo(c+h*.034-l.shoulder.dot(o),-d*.9,d*.9),m=u.clone().addScaledVector(o,-u.dot(o)).normalize(),v=o.clone().multiplyScalar(p).addScaledVector(m,Math.sqrt(d*d-p*p));pf(l,h,u.lerp(v,t).setLength(d).add(l.shoulder),i,r)}}function hf(n,e,t,i,r=ot()){if(n==="spike")return r.copy(t.wrist).addScaledVector(t.g,.085).addScaledVector(t.n,i+.022);if(r.copy(e.wrist).add(t.wrist).multiplyScalar(.5),n==="dig"){let a=e.f.clone().add(t.f).normalize(),s=Er.clone().addScaledVector(a,-a.y).normalize();return r.addScaledVector(a,-.073).addScaledVector(s,i+.04)}for(let a of[e,t])r.addScaledVector(a.g,.045).addScaledVector(a.n,.01);return r.add(Un.set(0,i*.5,i*.42))}var ff=(n,e,t)=>Math.max(n==="set"?Co(-.48,-.04,-t):Co(-.17,-.01,-t),0),Ao=(n,e,t)=>(Un.copy(e).addScaledVector(n,-e.dot(n)).normalize(),Ua.crossVectors(n,Un),t.setFromRotationMatrix(F_.makeBasis(n,Un,Ua))),bu=["hips","spine","chest","head","upL","upTL","foreL","foreTL","handL","upR","upTR","foreR","foreTR","handR","thighL","shinL","footL","thighR","shinR","footR"],rv=[-1,0,1,2,2,4,5,6,7,2,9,10,11,12,0,14,15,0,17,18],ec=class{constructor(e,t,i,r=null){this.H=i,this.corrL=ot(),this.corrR=ot(),this.onStep=null;let a=t.joints,s=h=>ot(...h),o=(h,u)=>s(h).add(s(u)).multiplyScalar(.5),c=[ot(0,.52,-.012),ot(0,.585,-.012),ot(0,.69,-.018),ot(0,.845,-.01)];for(let h of["L","R"]){let u=a[h];c.push(s(u.shoulder),o(u.shoulder,u.elbow),s(u.elbow),o(u.elbow,u.wrist),s(u.wrist))}for(let h of["L","R"]){let u=a[h];c.push(s(u.hip),s(u.knee),s(u.ankle))}this.rest=c,this.J=a,this.root=new _n,this.root.scale.setScalar(i),e.add(this.root),this.bones=bu.map(h=>{let u=new On;return u.name=h,u}),this.bones.forEach((h,u)=>{h.position.copy(c[u]);let d=rv[u];d>=0&&(h.position.sub(c[d]),this.bones[d].add(h))}),this.root.add(this.bones[0]),this.skeleton=new Tr(this.bones,c.map(h=>new Ue().makeTranslation(-h.x,-h.y,-h.z))),this.base=this.bones.map(h=>h.position.clone()),this.W=bu.map(()=>new st),this.P=bu.map(()=>ot()),r?.half&&(this.base[4].x=r.half/i,this.base[9].x=-r.half/i),this.med=r?.half?.017:.008,this.face=0,this.faceT=0;let l=(h,u)=>Ao(h,u,new st).invert();this.side={};for(let[h,u]of[["L",1],["R",-1]]){let d=a[h],p=s(d.shoulder),m=s(d.elbow),v=s(d.wrist),f=s(d.hand),g=s(d.hip),y=s(d.knee),x=s(d.ankle),b={u:m.clone().sub(p).normalize(),f:v.clone().sub(m).normalize(),g:f.clone().sub(v).normalize(),t:y.clone().sub(g).normalize(),s:x.clone().sub(y).normalize()},I=ot(-1,0,0);this.side[h]={s:u,lu:r?r.lu:p.distanceTo(m)*i,lf:r?r.lf:m.distanceTo(v)*i,lt:g.distanceTo(y)*i,ls:y.distanceTo(x)*i,iu:l(b.u,I),iff:l(b.f,I),ig:l(b.g,ot(-u,0,0)),it:l(b.t,cf),is:l(b.s,cf),du:b.u,arm:z_(),foot:{p:ot(u*.17,0,0),a:ot(u*.17,0,0),b:ot(u*.17,0,0),yaw:0,y0:0,y1:0,k:1,h:0,lift:0,id:"",goal:{x:u*.17,z:0,yaw:0},tm:0,len:.2},rx:x.x*i,rz:x.z*i}}this.mover=new df,this.hip=ot(0,0,0),this.anchor=ot(),this.air=0,this.headY=0,this.headP=0,this.lean=0}begin(e,t,i,r,a){e.a.copy(e.p),e.a.y=0,e.b.copy(t),e.y0=e.yaw,e.y1=i,e.h=a,e.tm=0,e.len=r,e.k=0,e.dist=e.a.distanceTo(t)}feet(e,t,i,r,a,s,o,c,l=0){this.face+=(this.faceT-this.face)*(1-Math.exp(-e*5));let h=(f,g)=>g.set(f.x,0,f.z).applyAxisAngle(Er,this.face).add(Ua.set(c,0,l)),u=s>.95&&i>.3?1.35:1;for(let[f,g,y,x]of[[t,i,r,!1],[a,-s,o,!0]])for(let[b,I]of Ql[f].steps.entries()){if(x!==I.t0<0||g<I.t0||g>I.t1)continue;let R=this.side[I.f].foot,k=y+":"+b;if(R.id===k)continue;R.id=k,R.goal={x:I.x,z:I.z,yaw:I.yaw*qi};let _=h(R.goal,ot()),U=R.p.distanceTo(_);this.begin(R,_,R.goal.yaw+this.face,Math.max(I.t1-g,.13+U*.22),Math.max(.022,Math.min(I.h,.03+U*.16)))}let{L:d,R:p}=this.side,m=d.foot,v=p.foot;if(m.k>=1&&v.k>=1){let f=[m,v].map(y=>{let x=h(y.goal,ot()).sub(y.p);return x.y=0,x}),g=f[0].clone().add(f[1]);if(Math.max(f[0].length(),f[1].length())>.085){let y=f[0].length()>f[1].length()+.05?0:f[1].length()>f[0].length()+.05?1:g.x>0?0:1,x=[m,v][y],b=f[y].clampLength(0,this.run?1.05:.6),I=b.length();this.begin(x,b.add(x.p),x.goal.yaw+this.face,this.run?.115+I*.105:(.14+I*.25)*u,.02+I*.07)}}for(let f of["L","R"]){let g=this.side[f].foot;if(g.k<1){g.tm+=e,g.k=Eo(g.tm/g.len,0,1),g.k<.7&&g.id&&g.dist<.6&&g.b.lerp(h(g.goal,kn),1-Math.exp(-e*14));let y=g.k*g.k*(3-2*g.k);g.p.lerpVectors(g.a,g.b,y),g.p.y=Math.sin(Math.PI*g.k)*g.h,g.yaw=g.y0+(g.y1-g.y0)*y,g.lift=Math.sin(Math.PI*Math.min(1,g.k*1.5))*Math.min(.6,.12+g.h*8),g.k>=1&&(g.p.y=0,g.lift=0,this.onStep?.(f==="L"?1:-1,Math.min(1,.35+g.dist*1.3)))}}}pose(e,t,i,r,a){let{bones:s,W:o,P:c,H:l,side:h,base:u}=this,d=Object.fromEntries(bu.map((se,X)=>[se,X])),p=h.L.foot,m=h.R.foot,v=e[0],f=e[1]*qi,g=e[2]*qi,y=e[3]*qi+this.face,x=e[4]*qi,b=e[5],I=ot(e[6],0,e[7]-Math.sin(Math.max(0,f))*.15-Math.max(0,v-.035)*.42).applyAxisAngle(Er,this.face),R=p.p.x+(m.p.x-p.p.x)*b+I.x,k=p.p.z+(m.p.z-p.p.z)*b+I.z,_=t>=1?1:1-Math.exp(-t*17);this.hip.x+=(R-this.hip.x)*_,this.hip.z+=(k-this.hip.z)*_;let U=this.rest[0].y*l-v,W=new xn(0,0,0,"YXZ");o[0].setFromEuler(W.set(f*.35,y,g*.4)),o[1].setFromEuler(W.set(f*.7,y+x*.5,g*.7)),o[2].setFromEuler(W.set(f,y+x,g)),c[0].set(this.hip.x,U,this.hip.z);let P=(se,X)=>c[se].copy(u[se]).multiplyScalar(l).applyQuaternion(o[X]).add(c[X]);P(1,0),P(2,1),P(3,2),kn.copy(i).sub(c[3]);let j=this.face+Eo(Math.atan2(kn.x,Math.max(.15,kn.z))-this.face,-1,1),$=Eo(-Math.atan2(kn.y-.1,Math.hypot(kn.x,kn.z)),-.85,.55),Z=t>=1?1:1-Math.exp(-t*11);this.headY+=(j-this.headY)*Z,this.headP+=($-this.headP)*Z,o[3].setFromEuler(W.set(this.headP*.9,this.headY*.85,g*.3));let ee=y+x;for(let se of["L","R"]){let X=h[se],J=d["up"+se],me=X.s>0?wu:wu+av,te=Co(-.3,.8,e[me+1]),ge=Co(.3,1,e[me+2]);s[J].position.copy(u[J]).add(kn.set(-X.s*(this.med*te+.022*e[8]),.026*te,.016*ge+.02*e[8])),c[J].copy(s[J].position).multiplyScalar(l).applyQuaternion(o[2]).add(c[2]),N_(e,X.s,c[J],X.lu,X.lf,ee,X.arm)}let re=h.L.arm,ue=h.R.arm,ae=h.L.lu,de=h.L.lf;iv(re,ue,e[8],ae,de,ee);{let se=ot();r&&a>0&&se.copy(r.p).sub(hf(r.act,re,ue,r.r,ot())).clampLength(0,.4).multiplyScalar(a);let X=t>=1||this.snap?1:1-Math.exp(-t*42);this.snap=!1;let J=se.clone(),me=se;if(r?.act==="spike"&&J.set(0,0,0),r?.act==="set"&&a>0)for(let[te,ge,L]of[[re,1,J],[ue,-1,me]])L.set(ge*r.r*.7,-r.r*.5,-r.r*.42).add(r.p).sub(te.wrist).addScaledVector(te.g,-.09).addScaledVector(te.n,-.02).clampLength(0,.4).multiplyScalar(a);this.corrR.lerp(me,X),this.corrL.lerp(J,X);for(let[te,ge,L]of[[re,1,this.corrL],[ue,-1,this.corrR]])if(L.lengthSq()>1e-7){let A=te.wrist.clone().sub(te.shoulder),z=A.length(),V=A.clone().add(L),D=V.length();pf(te,ge,V.setLength(D+(z-D)*Math.min(1,e[8])).add(te.shoulder),ae,de)}if(r&&a>.6&&r.act!=="set")for(let te=0;te<4;te++){let ge=r.p.clone().sub(hf(r.act,re,ue,r.r,ot())).clampLength(0,.25).multiplyScalar(Co(.6,1,a));if(r.act==="dig"){let L=re.wrist.clone().add(ue.wrist).sub(re.shoulder).sub(ue.shoulder).normalize();ge.addScaledVector(L,-ge.dot(L))}if(ge.lengthSq()<1e-6)break;for(let[L,A]of r.act==="spike"?[[ue,-1]]:[[re,1],[ue,-1]]){let z=L.wrist.clone().sub(L.shoulder),V=z.length(),D=z.add(ge),C=D.length();pf(L,A,D.setLength(C+(V-C)*Math.min(1,e[8])).add(L.shoulder),ae,de)}}e[8]>.01&&iv(re,ue,Math.min(1,e[8]),ae,de,ee,!0)}for(let se of["L","R"]){let X=h[se],J=X.arm,me=d["up"+se],te=Ao(J.u,J.h,new st).multiply(X.iu),ge=ot(X.s,0,0),L=new st().setFromUnitVectors(ge,J.u).multiply(Jl.setFromUnitVectors(X.du,ge));o[me].copy(L).slerp(te,.55),kn.copy(X.du).applyQuaternion(o[me]),o[me].premultiply(Jl.setFromUnitVectors(kn,J.u)),o[me+1].copy(te);let A=Ao(J.f,J.h,new st).multiply(X.iff);o[me+2].copy(A),o[me+3].copy(Jl.setFromAxisAngle(J.f,X.s*J.pron*qi*.6)).multiply(A),o[me+4].copy(Ao(J.g,J.n,new st).multiply(X.ig))}for(let se of["L","R"]){let X=h[se],J=X.foot,me=d["thigh"+se],te=new st().setFromAxisAngle(Er,J.yaw),ge=.066*l,L=.047*l;c[me].copy(u[me]).multiplyScalar(l).applyQuaternion(o[0]).add(c[0]);let A=J.p.clone();this.air>0&&A.add(Ua.set(0,this.air*(se==="R"?.24:.13),-this.air*(se==="R"?.36:.2)).applyAxisAngle(Er,this.face));let z=J.lift,V=(X.lt+X.ls)*.993,D=ot();for(let Y=0;Y<56&&(D.set(0,L*Math.cos(z)+ge*Math.sin(z),ge+L*Math.sin(z)-ge*Math.cos(z)).applyQuaternion(te).add(A),D.z+=X.rz*.4,!(D.distanceTo(c[me])<=V));Y++)z+=.02;let C=J.smooth??z;J.smooth=C+(z-C)*(t>=1?1:1-Math.exp(-t*26)),z=J.smooth+this.air*(se==="R"?.85:.6),D.set(0,L*Math.cos(z)+ge*Math.sin(z),ge+L*Math.sin(z)-ge*Math.cos(z)).applyQuaternion(te).add(A),D.z+=X.rz*.4,Un.copy(D).sub(c[me]);let w=Math.min(Un.length(),V);Un.normalize();let T=Un.clone(),G=(X.lt**2-X.ls**2+w*w)/(2*w),oe=Math.sqrt(Math.max(0,X.lt**2-G*G)),H=ot(X.s*.16,0,1).applyAxisAngle(Er,(J.yaw+y)*.5);H.addScaledVector(T,-H.dot(T)).normalize();let S=c[me].clone().addScaledVector(T,G).addScaledVector(H,oe),E=H.clone().cross(T).normalize();o[me].copy(Ao(S.clone().sub(c[me]).normalize(),E,new st).multiply(X.it)),o[me+1].copy(Ao(D.clone().sub(S).normalize(),E,new st).multiply(X.is)),o[me+2].copy(te).multiply(Jl.setFromAxisAngle(cf,z))}s[0].position.copy(c[0]).divideScalar(l);for(let se=0;se<s.length;se++){let X=rv[se];X<0?s[se].quaternion.copy(o[se]):s[se].quaternion.copy(Jl.copy(o[X]).invert()).multiply(o[se])}}predict(e,t,i,r){let a=this.air;this.air=0;let s=this.corrL.clone(),o=this.corrR.clone(),c=this.face;this.face=this.faceT;let l={},h=this.hip.clone(),u=this.headY,d=this.headP;for(let v of["L","R"]){let f=this.side[v].foot;l[v]=[f.p.clone(),f.yaw,f.lift,f.smooth];let g=Ql[e].steps.filter(y=>y.f===v&&y.t0<0).pop();f.p.set(g.x,0,g.z).applyAxisAngle(Er,this.face).add(Ua.set(t,0,i)),f.yaw=g.yaw*qi+this.face,f.lift=0}let p=uf(e,0,new Float64Array(cr));this.pose(p,1,ot(0,2,3),null,0);let m=hf(e,this.side.L.arm,this.side.R.arm,r);for(let v of["L","R"]){let f=this.side[v].foot;[f.yaw,f.lift]=[l[v][1],l[v][2]],f.p.copy(l[v][0]),f.smooth=l[v][3]}return this.hip.copy(h),this.headY=u,this.headP=d,this.corrL.copy(s),this.corrR.copy(o),this.face=c,this.air=a,m}};var tc=(...n)=>({value:new F(...n)}),Rr={orSole:tc(1,1,1),orVetri:tc(1,1,1),orScena:tc(1,1,1),orCielo:tc(1,1,1),orMare:tc(1,1,1)},hr={riviera:{alto:"",basso:"3",sera:"2"}},Cr=(n,e,t)=>(t=Math.max(0,Math.min(1,(t-n)/(e-n))),t*t*(3-2*t)),Ro=Math.PI/180,nc=null;try{let n=new URLSearchParams(location.search).get("ora");n&&(nc=n)}catch{}function B_(){if(!nc)return new Date;if(/^\d+(\.\d+)?$/.test(nc)){let e=new Date,t=+nc;return e.setHours(Math.floor(t),Math.round(t%1*60),0,0),e}let n=new Date(nc);return isNaN(n)?new Date:n}var mf=9,Su=null,lv=n=>{Su=n};function cv(n=B_()){if(Su)return mf=Su[1],Su[0];let e=n.getFullYear(),t=(Date.UTC(e,n.getMonth(),n.getDate())-Date.UTC(e,0,1))/864e5,i=2*Math.PI*(t-81)/365,r=9.87*Math.sin(2*i)-7.53*Math.cos(i)-1.5*Math.sin(i),a=Math.max(new Date(e,0,1).getTimezoneOffset(),new Date(e,6,1).getTimezoneOffset()),s=(a-n.getTimezoneOffset())/60,o=n.getHours()+n.getMinutes()/60-s+r/60-.16,c=(o-12)*15*Ro,l=-23.44*Ro*Math.cos(2*Math.PI*(t+10)/365),h=42.5*Ro;return mf=Math.acos(Math.max(-1,Math.min(1,-Math.tan(h)*Math.tan(l))))/Ro/15-Math.abs(c)/Ro/15,Math.asin(Math.sin(h)*Math.sin(l)+Math.cos(h)*Math.cos(l)*Math.cos(c))/Ro}var ra=(n,e,t)=>n.map((i,r)=>i+(e[r]-i)*t),O_=()=>cv()<1.5,gf=n=>hr[n]?hr[n][O_()?"sera":mf<2.5?"basso":"alto"]:"",ov={el:40,sera:!1};function hv(n,e=""){let t=cv(),i=Rr,r=(l,h)=>i[l].value.set(...h),a=!!hr[n]&&hr[n].sera===e;ov.el=t,ov.sera=t<1.5;let s=Cr(-1,9,t),o=ra([1.05,.5,.2],[1,1,1],Cr(3,24,t));r("orSole",hr[n]?a?[0,0,0]:o:o.map(l=>l*s));let c=ra([.8,.45,.23],[1,1,1],Cr(4,19,t));if(c=ra([.16,.21,.4],c,Cr(-3,6,t)),c=ra([.006,.009,.02],c,Cr(-9,-3,t)),r("orVetri",c),!hr[n]){r("orScena",[1,1,1]),r("orCielo",[1,1,1]),r("orMare",[1,1,1]);return}if(a){let l=ra([.05,.075,.105],[1,1,1],Cr(-11,-3,t));r("orScena",[1,1,1]),r("orCielo",l),r("orVetri",l),r("orMare",ra([.05,.06,.08],[.16,.2,.3],Cr(-11,-3,t)))}else{let l=ra([.98,.66,.42],[1,1,1],Cr(2,20,t));r("orScena",l),r("orVetri",ra([.96,.74,.58],[1,1,1],Cr(2,20,t)).map((h,u)=>h/l[u])),r("orCielo",ra([.96,.74,.58],[1,1,1],Cr(2,20,t))),r("orMare",l)}}var fs=21,vf=6,k_=[-11,6,.95,-20,3,1.15,10,1,.575,-.78,.247],V_=(n,e,t,i=[0])=>i.flatMap(r=>Array.from({length:n},(a,s)=>[(s-(n-1)/2)*e,r,t])),G_={riviera2:{q:[.7,.17,.36,.42],t:V_(3,.5,.18),f:[1.25,.72],l:[[-9.45,8.65,-17.2,.603,-.523,.603],[-9.45,8.65,9.7,.603,-.523,-.603],[9.45,8.65,-17.2,-.603,-.523,.603],[9.45,8.65,9.7,-.603,-.523,-.603]]}},H_={},W_={},uv={palestra:[0,6,1]},q_=new F;function dv(n,e,t){let i={type:un,samples:4},r=Array.from({length:6},()=>({rt:new yn(16,16,i),cam:new vn,q:new st,b:[0,0,0,0],on:!1})),a=new yn(16,16,i),s={velo:{value:0},...Object.fromEntries(r.map((se,X)=>["v"+X,{value:se.rt.texture}])),vR:{value:r.map(()=>new Ze)},vB:{value:r.map(()=>new Ye)},split:{value:9},cap:{value:.3},tick:{value:0},bloom:{value:null},haze:{value:null},orSole:Rr.orSole,macchia:{value:0},shaft:{value:new Ye(-11,6,.95,-20)},shaftB:{value:new Ye(3,1.15,10,1)},sunD:{value:new F(.575,-.78,.247)},lampB:{value:new Se(6,1)},nF:{value:0},fP:{value:Array.from({length:48},()=>new Ye)},fD:{value:Array.from({length:48},()=>new Ye)},fS:{value:Array.from({length:48},()=>new Ye)},esterno:{value:0},fQ:{value:new Ye(1,.3,.2,1)},zone:{value:0},lo:{value:new F(-11,0,-22)},hi:{value:new F(11,9.4,11)},lamps:{value:new Ye(6,3.4,7.5,-18.3)},lampN:{value:8},air_:{value:new Se(1,1)},dofK:{value:1},keep:{value:new Ye},him:{value:new Ye(0,0,-7.5,1.78)},arms:{value:a.texture},hasArms:{value:0},half_:{value:new Se(1,1)},kick:{value:1},rush:{value:0},focus:{value:new Se},px:{value:new Se},hit:{value:0},rings:{value:Array.from({length:4},()=>new Ye)},eye:{value:new F},eye0:{value:new F},rot:{value:new Ze},rot0:{value:new Ze},shut:{value:0},pt:{value:Array.from({length:vf},()=>new Ye)}},o=new Ut({uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D haze,bloom,v0,v1,v2,v3,v4,v5,arms;uniform mat3 vR[6];uniform vec4 vB[6];uniform vec2 half_,focus,px;uniform float tick,velo;uniform vec3 lo,hi;uniform vec4 lamps,shaft,shaftB;uniform vec3 sunD,orSole;uniform vec2 lampB;uniform vec4 fP[48],fD[48],fS[48];uniform vec4 fQ;uniform float nF,esterno;uniform float lampN,dofK;uniform vec2 air_;uniform vec4 keep,him;uniform float zone;uniform float cap,split,kick,rush,hit,shut,hasArms;uniform vec4 rings[4];
  uniform vec3 eye,eye0;uniform mat3 rot,rot0;uniform vec4 pt[${vf}];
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
    for(int i=0;i<${fs};i++){vec2 q=p-v*((float(i)+j)/${fs}.-.35);float w=float(i)/${fs-1}.;vec3 s=look(q*(1.+ca*(w*2.-1.)));c+=s*mix(vec3(1.),vec3(2.-2.*w,1.,2.*w),.18);}
    c/=${fs}.;}
   else if((ck=circle(p)*(q4=look4(p)).a)>1.2*px.x){c=q4.rgb;float w=1.; // disco di sfocatura; il soggetto non sporca lo sfondo
    for(int i=0;i<14;i++){float a=(float(i)+j*.5)*2.39996,rr=sqrt((float(i)+.5)/14.)*ck;vec2 o=vec2(cos(a),sin(a))*rr;vec4 s4=look4(p+o);vec3 s=s4.rgb;float k=s4.a;k*=1.+.8*smoothstep(.9,2.,max(s.r,max(s.g,s.b)));c+=s*k;w+=k;}c/=w;}
   else{c=vec3(look(p*(1.+ca)).r,look(p).g,look(p*(1.-ca)).b);
    vec3 m=(look(p+vec2(px.x,0.))+look(p-vec2(px.x,0.))+look(p+vec2(0.,px.y))+look(p-vec2(0.,px.y)))*.25;c=max(vec3(0.),c+(c-min(m,c+1.))*.45);}
   c*=1.+sheen;
   c+=texture2D(haze,vUv).rgb*(1.-.72*zone);
   if(hasArms>.5){
    // campo di velocit\xE0 dello scheletro: ogni pixel eredita il moto del segmento pi\xF9 vicino
    vec2 k=p*kick,av=vec2(0.);float ws=1e-4;
    for(int i=0;i<${vf};i++){vec2 e=k-pt[i].xy;float w=1./(dot(e,e)*dot(e,e)+.0016);av+=pt[i].zw*w;ws+=w;}
    av/=ws;{float al=length(av);av*=smoothstep(.035,.13,al)*min(1.,.95/(al+1e-5));}vec4 s=vec4(0.);vec2 uv=k/half_*.5+.5;
    if(length(av)>1.5*px.x){for(int i=0;i<${fs+4};i++)s+=min(texture2D(arms,uv-av/half_*.5*((float(i)+j)/${fs+4}.-.42)),vec4(12.));s/=${fs+4}.;}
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
  }`}),c=[0,1].map(()=>new yn(16,16,{type:un,depthBuffer:!1})),l={src:{value:null},step:{value:new Se}},h=new Tn(new Uint8Array([0,0,0,255]),1,1);h.needsUpdate=!0;let u=new yn(16,16,{type:un,depthBuffer:!1}),d=u.clone(),p=new Ut({uniforms:s,defines:{HAZE:1},depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),m=new Ut({uniforms:s,defines:{GLOW:1},depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),v=new Ut({uniforms:l,depthTest:!1,depthWrite:!1,vertexShader:o.vertexShader,fragmentShader:`varying vec2 vUv;uniform sampler2D src;uniform vec2 step;
  void main(){vec3 c=vec3(0.);float s=0.;for(int i=-6;i<=6;i++){float x=float(i),w=exp(-x*x/14.);c+=texture2D(src,vUv+step*x).rgb*w;s+=w;}gl_FragColor=vec4(c/s,1.);}`}),f=new Vi,g=new We(new zt(2,2),o);g.frustumCulled=!1,f.add(g);for(let se of r)se.cam.matrixAutoUpdate=!1,se.cam.matrixWorldAutoUpdate=!1;let y=new Ue,x=new ki,b=new vn(60,1,.05,6);b.layers.set(1);let I={vmF:{value:new Se},vmOn:{value:0},vmPx:{value:new Se},vmRes:{value:new Se},vmHalf:{value:new Se},vmEye:{value:new F},vmRot:{value:new Ze},vmBall:{value:new Ye(0,-9,0,.1)}},R=[2,3,0,1,4,5].map(se=>r[se]),k=new ea,_=new Ue,U=200,W=1,P=1,j=!0,$=!0,Z=new F,ee=new Se,re=new F,ue=new Ze,ae=[],de={finestre:s,get mezzo(){return 2*Math.atan(s.half_.value.x/2)},place(se,X,J=""){let me=G_[X+J],te=H_[X],ge=(me?.l||te||[]).filter(T=>!se?.accesi||Math.abs(T[2]+3.75)<se.accesi);de.fari=me?.t?ge.flatMap(T=>{let G=Math.hypot(T[3],T[5])||1;return me.t.map(([oe,H,S])=>[T[0]+oe*T[5]/G,T[1]+H,T[2]-oe*T[3]/G,T[3],T[4],T[5],S])}):ge,de.flare=me?.f,s.velo.value=se?.velo||0,s.nF.value=ge.length,s.esterno.value=me?1:0,me?s.fQ.value.set(...me.q):te&&s.fQ.value.set(0,0,.27,W_[X]*(se?.aria??1)),ge.forEach((T,G)=>{let oe=q_.set(T[3],T[4],T[5]).normalize(),H=T.slice(9),S=T.slice(6,9);if(me){let E=Math.hypot(oe.x,oe.z);S=[-oe.z/E,0,oe.x/E],H=me.q}s.fP.value[G].set(T[0],T[1],T[2],H[0]),s.fD.value[G].set(oe.x,oe.y,oe.z,H[1]),s.fS.value[G].set(S[0],S[1],S[2],0)});let[L,A,z,V]=uv[X]||uv.palestra;s.lo.value.fromArray(se?se.box:[-11,0,-22]),s.hi.value.fromArray(se?se.box.slice(3):[11,9.4,11]);let D=se?.hz,C=!se||!!D?.[0];D&&D[0]?s.lamps.value.set(L,D[1],D[2],D[3]):s.lamps.value.set(L,3.4,7.5,-18.3),s.lampN.value=D&&D[0]?D[4]:8,s.lampB.value.set(A,z);let w=V||k_;s.shaft.value.set(...w.slice(0,4)),s.shaftB.value.set(...w.slice(4,8)),s.sunD.value.set(...w.slice(8,11)).normalize(),s.air_.value.set(C?z:0,!se||V?w[7]:0),s.macchia.value=V?.[11]||0,s.dofK.value=se?.62:1},set zone(se){s.zone.value=se},set dof(se){s.dofK.value=se},get dof(){return s.dofK.value},get wide(){return j},set wide(se){j=se,$=!0},kick:1,rush:0,scale:1,hit:0,freeze:!1,rings:s.rings.value,flutter:I.vmF,focus:new Se,rig:null,cull:[],ball:I.vmBall.value,viewmodel(se,X,J=!1){let me=se.onBeforeCompile;return se.onBeforeCompile=(te,ge)=>{me?.call(se,te,ge),Object.assign(te.uniforms,I,X),te.vertexShader=`uniform float vmOn;uniform mat3 vmR;uniform vec3 vmP;uniform vec3 vmE,vmS;uniform float vmC;uniform vec2 vmA,vmPx;uniform vec2 vmF;varying vec3 vTrue;
`+te.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+(J?"float fa=atan(position.z,position.x);transformed.xz+=normalize(position.xz+1e-5)*vmF.x*smoothstep(-.02,.17,position.y)*(sin(position.y*62.-vmF.y*46.+fa*2.)+.6*sin(fa*5.+vmF.y*61.));":"")).replace("#include <project_vertex>",`#include <project_vertex>
     vTrue=(modelMatrix*vec4(transformed,1.)).xyz;
     if(vmOn>.5){
      // Prospettiva piena dal gomito alla mano. Dal gomito alla spalla lo spessore resta quello del gomito
      // e solo l'asse dell'omero prosegue verso la spalla vera, dietro l'obiettivo e fuori dall'inquadratura.
      vec3 q=vmR*mvPosition.xyz,h=vmS-vmE;float t=dot(q-vmE,h)/dot(h,h),d=max(.06,vmP.y-q.z),dE=max(.12,vmP.y-vmE.z);
      vec2 near_=q.xy/d;
      float ta=clamp(t,0.,1.);vec3 A=vmE+h*ta;vec2 far_=A.xy/(dE*(1.-vmC*ta))+(q-A).xy/dE*(1.+.10*ta);
      vec2 s=mix(near_,far_,smoothstep(-.12,.22,t))*vmP.x*(vmP.z+vmP.y)*vmPx;float r=length(mvPosition.xyz)+vmP.y,w=mix(d,dE,smoothstep(-.12,.22,t));
      gl_Position=vec4((vmA+s)*w,(1.0168-.10084/r)*w,w);}`),J&&(te.fragmentShader=te.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
     {vec2 k=vMapUv*vec2(300.,150.);float f=1.-smoothstep(.25,.9,length(fwidth(k)));vec2 b=vec2(sin(k.x*6.283),sin(k.y*6.283+3.14*step(.5,fract(k.x))));normal=normalize(normal+(dFdx(vViewPosition)*0.+vec3(b*.16*f,0.)));}`).replace("#include <opaque_fragment>",`{float e=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.6);outgoingLight+=(reflectedLight.indirectDiffuse+reflectedLight.directDiffuse)*e*.45;}
#include <opaque_fragment>`)),te.fragmentShader=`uniform float vmOn;uniform vec2 vmRes,vmHalf;uniform vec3 vmEye;uniform mat3 vmRot;uniform vec4 vmBall;varying vec3 vTrue;
`+te.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
     if(vmOn>.5){vec2 p=(gl_FragCoord.xy/vmRes*2.-1.)*vmHalf;float r=dot(p,p);vec3 d=vmRot*(vec3(4.*p,r-4.)/(4.+r)),o=vmEye-vmBall.xyz;
      float b=dot(o,d),h=b*b-dot(o,o)+vmBall.w*vmBall.w;if(h>0.&&-b-sqrt(h)>0.&&-b-sqrt(h)<distance(vTrue,vmEye)-.012)discard;}`)},se.customProgramCacheKey=()=>"vm"+se.type+J,se},resize(se){W=innerWidth,P=innerHeight;let X=W/P,J=Math.min(devicePixelRatio||1,se?1.5:1,Math.max(1,Math.sqrt(245e4/(W*P))));n.setPixelRatio(J),n.setSize(W,P),t.aspect=X,t.fov=X<.8?86:70,t.updateProjectionMatrix(),b.aspect=X,b.updateProjectionMatrix(),U=P*Zt.lerp(.285,.36,Zt.smoothstep(X,.7,1.35));let me=X<.72;s.half_.value.set(W/2/U,P/2/U),s.px.value.set(1/(U*J),1/(U*J));let te=W/2/U*1.27,ge=P/2/U*1.27,L=me?9:Math.min(.9,te*.4),A=U*J*(se?1.12:.85)*de.scale;s.split.value=L;let z=[],V=new F(1,0,0),D=new F(0,1,0),C=new F,w=new st,T=(H,S)=>{let E=H*H+S*S;return C.set(4*H,4*S,E-4).multiplyScalar(1/(4+E))};r.forEach((H,S)=>{let E=S>>1,Y=S%2?-1:1;if(H.on=!me||E===1,!H.on)return;let ne=E===0?-te:E===1?-Math.min(L,te):L,Q=E===0?-L:E===1?Math.min(L,te):te,le=10,fe=10,xe=null;for(let ce=0;ce<(E===1?1:6);ce++)for(let Te=0;Te<7;Te++){let Re=E===1?0:(E===0?1:-1)*(.6+ce*.12),Me=Y*(.22+Te*.12),be=new st().setFromAxisAngle(D,Re).multiply(new st().setFromAxisAngle(V,Me));w.copy(be).invert();let Ae=9,Le=-9,je=9,tt=-9,He=9,nt=!0,lt=(Jt,rt)=>(T(Jt,rt).applyQuaternion(w),C.z>-.12&&(nt=!1),[C.x/-C.z,C.y/-C.z]);for(let Jt=0;Jt<=le&&nt;Jt++)for(let rt=0;rt<=fe&&nt;rt++){let xt=ne+(Q-ne)*Jt/le,It=Y*ge*rt/fe,[$t,ln]=lt(xt,It);if(Ae=Math.min(Ae,$t),Le=Math.max(Le,$t),je=Math.min(je,ln),tt=Math.max(tt,ln),Math.abs(xt)>W/2/U*1.02||Math.abs(It)>P/2/U*1.02)continue;let Fn=.004,Mi=lt(xt+Fn,It),$n=lt(xt,It+Fn),cn=(Mi[0]-$t)/Fn,St=($n[0]-$t)/Fn,Ui=(Mi[1]-ln)/Fn,bi=($n[1]-ln)/Fn,wi=cn*cn+St*St+Ui*Ui+bi*bi,Ki=cn*bi-St*Ui;He=Math.min(He,Math.sqrt(Math.max(0,(wi-Math.sqrt(Math.max(0,wi*wi-4*Ki*Ki)))/2)))}if(!nt)continue;let K=(Le-Ae+.06)/He,Pt=(tt-je+.06)/He;(!xe||K*Pt<xe.a)&&(xe={a:K*Pt,w:K,t:Pt,q:be,b:[Ae-.03,Le+.03,je-.03,tt+.03],sv:He})}H.q.copy(xe.q),H.b=xe.b;let _e=A*(me||E===1?1:.8);H.w=Math.min(4096,Math.max(16,Math.round(xe.w*_e))),H.h=Math.min(4096,Math.max(16,Math.round(xe.t*_e)));{let ce=se&&E===1?4:2;H.rt.samples!==ce&&(H.rt.dispose(),H.rt.samples=ce)}H.rt.setSize(H.w,H.h);{w.copy(xe.q).invert();let ce=1.045,Te=Math.max(ne,-W/2/U*ce),Re=Math.min(Q,W/2/U*ce),Me=P/2/U*ce,be=9,Ae=-9,Le=9,je=-9;for(let Pt=0;Pt<=24;Pt++)for(let Jt=0;Jt<=24;Jt++){T(Te+(Re-Te)*Pt/24,Y*Me*Jt/24-Y*.012).applyQuaternion(w);let rt=C.x/-C.z,xt=C.y/-C.z;be=Math.min(be,rt),Ae=Math.max(Ae,rt),Le=Math.min(Le,xt),je=Math.max(je,xt)}let tt=H.b,He=H.w/(tt[1]-tt[0]),nt=H.h/(tt[3]-tt[2]),lt=Math.max(0,Math.floor((be-tt[0])*He)-3),K=Math.max(0,Math.floor((Le-tt[2])*nt)-3);H.cut=[lt,K,Math.min(H.w,Math.ceil((Ae-tt[0])*He)+3)-lt,Math.min(H.h,Math.ceil((je-tt[2])*nt)+3)-K]}s.vR.value[S].setFromMatrix4(new Ue().makeRotationFromQuaternion(w.copy(xe.q).invert())),s.vB.value[S].set(xe.b[0],xe.b[2],1/(xe.b[1]-xe.b[0]),1/(xe.b[3]-xe.b[2]))});let G=H=>Math.min(4096,Math.max(16,Math.round(H)));for(let H of c)H.setSize(Math.max(16,Math.round(W/5)),Math.max(16,Math.round(P/5)));for(let H of[u,d])H.setSize(Math.max(16,Math.round(W/3)),Math.max(16,Math.round(P/3)));let oe=J*Math.max(.7,de.scale);a.setSize(G(W*oe),G(P*oe)),I.vmRes.value.set(a.width,a.height),$=!0},arms(se){let X=t.matrixWorldInverse.copy(t.matrixWorld).invert(),J=de.back,me=new F(0,0,-1),te=new st,ge=new Ue,L=0;b.position.copy(t.position),b.quaternion.copy(t.quaternion),b.updateMatrixWorld(),I.vmPx.value.set(2/W,2/P);for(let A of de.rig){let z=A.wrist.clone().applyMatrix4(X),V=z.length(),D=z.clone().divideScalar(V),C=Math.min(1.15,Math.acos(Zt.clamp(-D.z,-1,1)));te.setFromUnitVectors(D,me);let w=U*de.kick*(1+Math.tan(C/2)**2)/Math.max(.4,V),T=de.toScreen(A.wrist,new F),G=T.x/W*2-1,oe=1-T.y/P*2;A.u.vmR.value.setFromMatrix4(ge.makeRotationFromQuaternion(te)),A.u.vmP.value.set(w,J,V),A.u.vmA.value.set(G,oe),A.u.vmE.value.copy(A.elbow).applyMatrix4(X).applyQuaternion(te),A.u.vmS.value.copy(A.shoulder).applyMatrix4(X).applyQuaternion(te);{let H=A.u.vmE.value,S=A.u.vmS.value,E=Math.max(.12,J-H.z),Y=w*(V+J)*2/W,ne=w*(V+J)*2/P,Q=.13*Y/E,le=.13*ne/E,fe=.72,xe=()=>{let _e=1/(E*(1-fe)),ce=G+S.x*_e*Y,Te=oe+S.y*_e*ne;return A.end=[ce,Te],Math.abs(ce)>1.02+Q||Math.abs(Te)>1.02+le};for(;!xe()&&fe<.985;)fe+=.008;A.u.vmC.value=fe,A.out=xe()}for(let H of["tip","wrist","elbow"]){Z.copy(A[H]).applyMatrix4(X).applyQuaternion(te);let S=w*(V+J)/Math.max(.2,J-Z.z),E=(G*W/2+Z.x*S)/U,Y=(oe*P/2+Z.y*S)/U,ne=ae[L]??={x:E,y:Y,vx:0,vy:0};de.freeze?ne.vx=ne.vy=0:se>0&&(ne.vx=$?0:(E-ne.x)/se,ne.vy=$?0:(Y-ne.y)/se),ne.x=E,ne.y=Y,s.pt.value[L++].set(E,Y,ne.vx*de.shutterArms,ne.vy*de.shutterArms)}}},shutterArms:.036,back:.4,shutter:.04,cap:.3,keep:s.keep.value,him:s.him.value,views:r,render(se=1/60){let X=de.rig?de.rig.flatMap(A=>A.mats):[];if(!j){I.vmOn.value=0,n.shadowMap.autoUpdate=!0,n.render(e,t);return}t.updateMatrixWorld(),n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!0;let J=t.near,me=t.far;for(let A of X)A.colorWrite=!1,A.depthWrite=!1;I.vmOn.value=0;let te=de.kick>.985&&de.rush<=0&&de.shutter<=0&&!de.freeze&&!de.rings.some(A=>A.w>0),ge=!0,L=de.rig?de.rig.flatMap(A=>A.meshes||[]):[];for(let A of R){if(!A.on)continue;let z=A.cam,V=A.b;if(z.matrixWorld.copy(t.matrixWorld).multiply(y.makeRotationFromQuaternion(A.q)),z.matrixWorldInverse.copy(z.matrixWorld).invert(),z.projectionMatrix.makePerspective(V[0]*J,V[1]*J,V[3]*J,V[2]*J,J,me),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.near=J,z.far=me,!ge&&!de.warm){k.setFromProjectionMatrix(_.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse));for(let D of de.cull)D.o.visible=k.intersectsSphere(D.s);for(let D of L)D.visible=!1}ge=!1,te&&A.rt.scissor.set(...A.cut),A.rt.scissorTest=te,n.setRenderTarget(A.rt),n.render(e,z),n.shadowMap.needsUpdate=!1}for(let A of de.cull)A.o.visible=!0;for(let A of L)A.visible=!0;for(let A of X)A.colorWrite=!0,A.depthWrite=!0;if(s.hasArms.value=de.rig?1:0,de.rig){de.arms(se),I.vmOn.value=1,I.vmHalf.value.copy(s.half_.value).divideScalar(de.kick),I.vmEye.value.copy(t.position),I.vmRot.value.setFromMatrix4(t.matrixWorld);let A=e.background,z=n.getClearAlpha(),V=n.getClearColor(new Xe);e.background=null,n.setClearColor(0,0),n.setRenderTarget(a),n.clear(),n.render(e,b),e.background=A,n.setClearColor(V,z)}if(s.eye.value.copy(t.position),s.rot.value.setFromMatrix4(t.matrixWorld),(!de.freeze||$)&&(s.eye0.value.copy($?t.position:re),s.rot0.value.copy($?s.rot.value:ue),s.shut.value=se>0?de.shutter/Math.max(se,1/240):0),re.copy(t.position),ue.copy(s.rot.value),$=!1,s.kick.value=de.kick,s.rush.value=de.rush,s.hit.value=de.hit,s.cap.value=de.cap,s.tick.value=(s.tick.value+1)%64,s.focus.value.copy(de.focus),s.nF.value||s.air_.value.x||s.air_.value.y){g.material=p,n.setRenderTarget(u),n.render(f,x),g.material=v;for(let[A,z,V,D]of[[u,d,.55,0],[d,u,0,.55]])l.src.value=A.texture,l.step.value.set(V/u.width,D/u.height),n.setRenderTarget(z),n.render(f,x);s.haze.value=u.texture}else s.haze.value=h;{g.material=m,n.setRenderTarget(c[0]),n.render(f,x),g.material=v;for(let A of[1,2.6])for(let[z,V,D,C]of[[0,1,1,0],[1,0,0,1]])l.src.value=c[z].texture,l.step.value.set(D*A/c[0].width,C*A/c[0].height),n.setRenderTarget(c[V]),n.render(f,x);g.material=o,s.bloom.value=c[0].texture}n.setRenderTarget(null),n.render(f,x)},toScreen(se,X,J){if(t.updateMatrixWorld(),!j)return X.copy(se).project(t),X.set((X.x+1)/2*W,(1-X.y)/2*P,0);X.copy(se).applyMatrix4(t.matrixWorldInverse.copy(t.matrixWorld).invert());let me=X.length(),te=Math.acos(Zt.clamp(-X.z/me,-1,1)),ge=2*Math.tan(Math.min(te,2.5)/2),L=Math.hypot(X.x,X.y)+1e-9,A=X.x/L*ge,z=X.y/L*ge;return J?.set(A,z),X.set(W/2+A*U*de.kick,P/2-z*U*de.kick,0)}};return de}var ms=8,ji=n=>(n.onUpdate=()=>{n.onUpdate=null;let e=n.image;e?.close?e.close():e?.getContext&&(e.width=e.height=1)},n),pv=new Sa(new Uint8Array(4*ms).fill(128),1,1,ms);pv.needsUpdate=!0;var en={mic:{value:pv},relief:{value:0},ampio:{value:1},sole:{value:new Ye(0,1,0,0)},sab:{value:null},...Rr};en.sab.value=(()=>{let n=new Tn(new Uint8Array([128,128,128,255]),1,1);return n.needsUpdate=!0,n})();var yf=null,fv=n=>yf||(yf=fetch("./sand.webp?v=34779cb6").then(e=>{if(!e.ok)throw new Error("sabbia "+e.status);return e.blob()}).then(e=>createImageBitmap(e,{colorSpaceConversion:"none",premultiplyAlpha:"none"})).then(e=>{let t=ji(new Ht(e));t.flipY=!1,t.wrapS=t.wrapT=Sn,t.minFilter=Pn,t.anisotropy=8,t.needsUpdate=!0,n.initTexture(t),en.sab.value=t}).catch(e=>{throw yf=null,e})),gs=`precision highp sampler2DArray;uniform sampler2DArray mic;uniform sampler2D sab;uniform vec4 sole;uniform float relief,ampio;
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
`,xf=null,_f=()=>xf||(xf=(async()=>{let n=await fetch("./micro.webp?v=34779cb6");if(!n.ok)throw new Error("micro "+n.status);let e=await createImageBitmap(await n.blob()),t=e.width,i=document.createElement("canvas");i.width=t,i.height=t*ms;let r=i.getContext("2d",{willReadFrequently:!0});r.drawImage(e,0,0),e.close();let a=r.getImageData(0,0,t,t*ms).data,s=new Uint8Array(t*t*ms*4),o=t-1;for(let l=0;l<ms;l++){let h=l*t*t;for(let u=0;u<t;u++){let d=h+u*t,p=h+(u-1&o)*t,m=h+(u+1&o)*t;for(let v=0;v<t;v++){let f=d+v,g=(a[(d+(v+1&o))*4]-a[(d+(v-1&o))*4])*1.5,y=(a[(m+v)*4]-a[(p+v)*4])*1.5,x=f*4;s[x]=Math.max(0,Math.min(255,128+g)),s[x+1]=Math.max(0,Math.min(255,128+y)),s[x+2]=a[f*4],s[x+3]=255}}}i.width=i.height=1;let c=new Sa(s,t,t,ms);c.format=dn,c.wrapS=c.wrapT=Sn,c.minFilter=Pn,c.magFilter=an,c.generateMipmaps=!0,c.anisotropy=4,c.needsUpdate=!0,en.mic.value=c})().catch(n=>{throw xf=null,n}));var Fa=-3.75,vs=2.43,aa={netOn:{value:0},netCol:{value:new Xe(.05,.04,.12)},netX:{value:1}};function mv(n,e){let t=new _n;t.visible=!1,t.position.z=Fa,n.add(t);let i={hitAt:{value:new F(0,2,0)},tm:{value:9},amp:{value:0},clock:{value:0}},r=(_,U)=>(_.onBeforeCompile=W=>{Object.assign(W.uniforms,i),W.vertexShader=`uniform vec3 hitAt;uniform float tm,amp,clock;
float sw(vec3 p){float r=distance(p.xy,hitAt.xy),e=smoothstep(4.75,4.2,abs(p.x));return e*(amp*exp(-tm*3.4)*cos(tm*15.-r*3.2)*exp(-r*r*(1.1/(1.+tm*4.)))`+(U?"+.012*sin(p.x*2.6+clock*.9)*(1.-smoothstep(1.2,2.4,p.y))":"")+`);}
`+W.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
     vec3 w0=(modelMatrix*vec4(position,1.)).xyz;transformed.z+=sw(w0)*${U?".8":"1."};`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
     {vec3 p0=(modelMatrix*vec4(position,1.)).xyz;float a=sw(p0);objectNormal=normalize(objectNormal+vec3(-(sw(p0+vec3(.04,0,0))-a)/.04,-(sw(p0+vec3(0,.04,0))-a)/.04,0.)*sign(objectNormal.z+1e-6));}`)},_.customProgramCacheKey=()=>"rete"+U,_),a=_=>(Object.assign(_,{transparent:!0,depthWrite:!1,blending:Ra,blendSrc:$h,blendDst:Wl,blendSrcAlpha:ta,blendDstAlpha:Wl}),_),s=e(256,256,(_,U,W)=>{_.clearRect(0,0,U,W),_.fillStyle="#fff";for(let P=0;P<4;P++)_.fillRect(P*64,0,5,W),_.fillRect(0,P*64,U,5);_.fillStyle="rgba(255,255,255,1)";for(let P=0;P<4;P++)for(let j=0;j<4;j++)_.beginPath(),_.arc(P*64+2.5,j*64+2.5,5.5,0,7),_.fill()});s.wrapS=s.wrapT=Sn,s.repeat.set(9.5/.4,.93/.4),s.anisotropy=16;let o=a(r(new bt({map:s,color:"#0c0d11",roughness:.7,side:Nt}),0)),c=e(128,128,(_,U,W)=>{_.fillStyle="#f3f2ec",_.fillRect(0,0,U,W);for(let P=0;P<U;P+=4)_.fillStyle=`rgba(60,60,70,${.05+.05*(P/4%2)})`,_.fillRect(P,0,2,W),_.fillRect(0,P,U,2)});c.wrapS=c.wrapT=Sn,c.repeat.set(120,1);let l=r(new bt({map:c,roughness:.75,side:Nt}),0),h=(_,U,W,P,j=0,$=120,Z=2)=>{let ee=new We(new zt(U,W,$,Z),_);return ee.position.set(0,P,j),t.add(ee),ee},u=h(o,9.5,.93,1.895,0,120,14);u.renderOrder=3;for(let _ of[-.006,.006])h(l,9.5,.07,vs-.035,_);let d=h(l,9.5,.05,1.43),p=new bt({color:"#c9ced6",metalness:.75,roughness:.32}),m=new bt({color:"#2b1d78",roughness:.55}),v=new bt({color:"#23262d",roughness:.5,metalness:.5}),f=(_,U,W,P,j)=>{let $=new We(new or(_,_,U,24),j);return $.position.set(W,P,0),$.castShadow=!0,t.add($),$};for(let _ of[-1,1]){f(.045,2.55,_*5.15,1.275,p),f(.13,1.95,_*5.15,.98,m);for(let W of[2.4,1.43]){let P=new We(new or(.006,.006,.42,8),v);P.rotation.z=Math.PI/2,P.position.set(_*4.95,W,0),t.add(P)}for(let W=0;W<18;W++){let P=new We(new or(.005,.005,.1,8),new bt({color:W%2?"#f4f4f0":"#d3202c",roughness:.4}));P.position.set(_*4.5,1.48+W*.1,.02),t.add(P)}let U=new We(new zt(.05,1),l);U.position.set(_*4.5,1.93,.008),t.add(U)}let g=e(2048,512,(_,U,W)=>{let P=_.createLinearGradient(0,0,0,W);P.addColorStop(0,"#2a1d63"),P.addColorStop(1,"#150f36"),_.fillStyle=P,_.fillRect(0,0,U,W);for(let j=0;j<9e3;j++)_.fillStyle=`rgba(${j%2?"255,255,255":"0,0,0"},.028)`,_.fillRect(Math.random()*U,Math.random()*W,2,1);_.fillStyle="#cbbdff",_.globalAlpha=.9,_.fillRect(0,26,U,5),_.fillRect(0,W-34,U,5),_.globalAlpha=1,_.textAlign="center",_.textBaseline="middle",_.fillStyle="#fff",_.font='italic 900 300px "Sofia Extra",sans-serif',_.fillText("MIA!",U/2,W/2+16),_.fillStyle="#3dffa0",_.font='italic 900 74px "Sofia Extra",sans-serif';for(let j of[-1,1])_.fillText("BLIND\u2002BALL",U/2+j*640,W/2+8)});g.anisotropy=16;let y=new zt(9.5,2.4,240,40),x=y.attributes.position;for(let _=0;_<x.count;_++){let U=x.getX(_),W=.5-x.getY(_)/2.4,P=Math.abs(Math.sin(U*Math.PI/.95));x.setZ(_,.05*W*Math.sin(U*4.1)+.03*(.2+W)*Math.sin(U*11.3+W*1.5)+.016*Math.sin(U*23+2*W)),x.setY(_,x.getY(_)-.03*P*(1-W)**2)}y.computeVertexNormals();let b=r(new bt({map:g,roughness:.86,side:Nt}),1),I=new We(y,b);I.position.set(0,1.215,.03),I.castShadow=!0,t.add(I);let R={group:t,veil:I,set beach(_){t.scale.x=aa.netX.value=_?.895:1,l.color.set(_?.tape||"#ffffff"),k.visible=!!_,_&&m.color.set(_.pad)},set black(_){m.color.set(_?"#12141b":"#2b1d78")},get mode(){return aa.netOn.value},set mode(_){aa.netOn.value=_,t.visible=_>0,I.visible=_>1,u.visible=d.visible=_<2},hit(_,U){i.hitAt.value.copy(_),i.amp.value=U,i.tm.value=0},update(_){i.tm.value+=_,i.clock.value+=_}},k=new _n;k.visible=!1,t.add(k);{let _=[],U=(ae,de,se)=>{let X=new F(...ae),J=new F(...de).sub(X),me=new Oi(se,J.length(),se);me.applyQuaternion(new st().setFromUnitVectors(new F(0,1,0),J.clone().normalize())),me.translate(X.x+J.x/2,X.y+J.y/2,X.z+J.z/2),_.push(me)};for(let ae of[-.42,.42]){for(let de of[-.42,.42])U([ae*1.15,-.05,de*1.15],[ae*.8,1.85,de*.8],.05),U([ae*1.05,1.85,de*1.05],[ae*1.05,2.75,de*1.05],.04);U([ae*.92,1.1,-.39],[ae*.92,1.1,.39],.04)}for(let ae=0;ae<6;ae++)U([.62-.05*ae,.28*(ae+1),-.26],[.62-.05*ae,.28*(ae+1),.26],.035);U([.66,0,-.28],[.36,1.85,-.28],.04),U([.66,0,.28],[.36,1.85,.28],.04);for(let ae of[2.35,2.75]){for(let de of[-.44,.44])U([-.44,ae,de],[.44,ae,de],.035);U([.44,ae,-.44],[.44,ae,.44],.035)}let W=0;for(let ae of _)W+=ae.attributes.position.count;let P=new Float32Array(W*3),j=new Float32Array(W*3),$=[],Z=0;for(let ae of _){P.set(ae.attributes.position.array,Z*3),j.set(ae.attributes.normal.array,Z*3);for(let de of ae.index.array)$.push(de+Z);Z+=ae.attributes.position.count,ae.dispose()}let ee=new ct;ee.setAttribute("position",new Je(P,3)),ee.setAttribute("normal",new Je(j,3)),ee.setIndex($);let re=new We(ee,new bt({color:"#ecebe6",roughness:.45})),ue=new We(new Oi(.95,.06,.95),m);ue.position.y=1.85,re.castShadow=ue.castShadow=!0,k.add(re,ue),k.position.x=6.95}return R.mode=0,R}var At=-22,Pr=11,ke=11,Lr=(At+Pr)/2,gi=Pr-At,ic=9.6,ti={feet:Array.from({length:4},()=>new Ye(0,-9,0,.16)),him:new Ye(0,0,-7.5,1.78),ball:new Ye(0,-9,0,.105)};function j_(){let t=new Uint16Array(49152),i=[];for(let o=At+3.7;o<Pr;o+=3.4)for(let c of[-6,0,6])i.push([c,7.5,o,0,-1,0,1,.93,.8,4.9]);for(let o of[-1,1])for(let c=At+2;c<Pr;c+=3)i.push([o*ke,6,c,-o,-.15,0,.74,.87,1,3.6]);for(let o=-8;o<=8;o+=4)i.push([o,6.2,At,0,-.15,1,.74,.87,1,4.4]);let r=(o,c,l,h,u,d)=>{let p=[0,0,0];for(let m of i){let v=m[0]-o,f=m[1]-c,g=m[2]-l,y=v*v+f*f+g*g+.5,x=Math.sqrt(y),b=Math.max(0,(v*h+f*u+g*d)/x),I=Math.max(0,-(v*m[3]+f*m[4]+g*m[5])/x),R=b*I/y*m[9];p[0]+=R*m[6],p[1]+=R*m[7],p[2]+=R*m[8]}return p},a=(o,c,l,h,u)=>{let d=(l*64*4+o*64+c)*4;for(let p=0;p<3;p++)t[d+p]=Da.toHalfFloat(h[p]+u[p]);t[d+3]=Da.toHalfFloat(1)};for(let o=0;o<48;o++)for(let c=0;c<64;c++){let l=(c+.5)/64,h=(o+.5)/48,u=-ke+2*ke*l,d=At+gi*h,p=At+gi*l,m=ic*h,v=.17*(1-h)+.07;a(0,c,o,r(u,0,d,0,1,0),[.15,.16,.185]),a(1,c,o,r(u,ic-.3,d,0,-1,0),[.2,.18,.155]),a(2,c,o,r(-ke+.05,m,p,1,0,0),[v*1.05,v*.98,v*.92]),a(3,c,o,r(u,m,At+.05,0,0,1),[v*1.05,v*.98,v*.92])}let s=new Tn(t,256,48,dn,un);return s.minFilter=s.magFilter=an,s.needsUpdate=!0,s}var sa=.125,Mf=-11.25,bf=-.25,wf=-22.25,Tu=180,Au=84,Sf=268;function X_(n){let e=new Uint8Array(Tu*Au*Sf).fill(255),t=[0,0,0];for(let r of n){let a=r.elements,s=[a[12],a[13],a[14]],o=[],c=[];for(let d=0;d<3;d++){let p=[a[d*4],a[d*4+1],a[d*4+2]],m=Math.hypot(...p)||1e-6;c.push(m/2),o.push(p.map(v=>v/m))}let l=[0,1,2].map(d=>Math.abs(o[0][d])*c[0]+Math.abs(o[1][d])*c[1]+Math.abs(o[2][d])*c[2]+.78),h=[Math.max(0,Math.ceil((s[0]-l[0]-Mf)/sa)),Math.max(0,Math.ceil((s[1]-l[1]-bf)/sa)),Math.max(0,Math.ceil((s[2]-l[2]-wf)/sa))],u=[Math.min(Tu-1,Math.floor((s[0]+l[0]-Mf)/sa)),Math.min(Au-1,Math.floor((s[1]+l[1]-bf)/sa)),Math.min(Sf-1,Math.floor((s[2]+l[2]-wf)/sa))];for(let d=h[2];d<=u[2];d++)for(let p=h[1];p<=u[1];p++){let m=wf+d*sa-s[2],v=bf+p*sa-s[1],f=(d*Au+p)*Tu+h[0];for(let g=h[0];g<=u[0];g++,f++){let y=Mf+g*sa-s[0],x=0,b=-9;for(let k=0;k<3;k++){let _=Math.abs(y*o[k][0]+v*o[k][1]+m*o[k][2])-c[k];_>0&&(x+=_*_),_>b&&(b=_)}let I=b>0?Math.sqrt(x):b,R=(I+.2)*255;R<e[f]&&(e[f]=R<0?0:R)}}}let i=new ro(e,Tu,Au,Sf);return i.format=yo,i.type=lr,i.minFilter=i.magFilter=an,i.unpackAlignment=1,i.needsUpdate=!0,i}var Tf=`
 // ombre degli atleti con penombra variabile: nitide al contatto, sfumate lontano dal corpo
 float softShadow(sampler2D m,vec4 c,vec2 fc){vec3 q=c.xyz/c.w;if(q.z>1.||any(lessThan(q.xy,vec2(.01)))||any(greaterThan(q.xy,vec2(.99))))return 1.;
  float a=fract(52.98*fract(dot(fc,vec2(.0671,.00584))))*6.283,b=0.,n=0.;q.z-=.0012;
  for(int i=0;i<12;i++){float r=sqrt((float(i)+.5)/12.)*.013,g=a+float(i)*2.39996;float z=unpackRGBAToDepth(texture2D(m,q.xy+vec2(cos(g),sin(g)*.62)*r));if(z<q.z){b+=z;n++;}}
  if(n<.5)return 1.;float w=clamp((q.z-b/n)*.145,.0010,.0125),s=0.;
  for(int i=0;i<22;i++){float r=sqrt((float(i)+.5)/22.)*w,g=a+float(i)*2.39996;s+=step(q.z,unpackRGBAToDepth(texture2D(m,q.xy+vec2(cos(g),sin(g)*.62)*r)));}
  return s/22.;}
`,$_=`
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
 float lampShade(vec3 p,vec3 n){vec3 l=vec3(clamp(floor(p.x/6.+.5),-1.,1.)*6.,7.4,0.);l.z=${(At+3.7).toFixed(1)}+3.4*clamp(floor((p.z+${(-At-3.7).toFixed(1)})/3.4+.5),0.,8.);
  vec3 q=p+n*.05,v=l-q;float L=length(v),t=.05,s=1.;v/=L;if(dot(v,n)<=0.)return .55;
  for(int i=0;i<9;i++){float d=sd(q+v*t);s=min(s,.5+3.4*(d-.015)/t);t+=clamp(d*.9,.07,.55);if(t>min(L-.5,3.4)||s<0.)break;}
  s=clamp(s,0.,1.);return mix(.46,1.,s*s*(3.-2.*s));}
 // sole dalle finestre: penombra che cresce con la distanza dal vetro
 float sunIn(vec3 p){float t=(p.x+${ke}.)/${.575};vec2 h=vec2(p.y+t*${.78},p.z-t*${.247});float s=.03+.026*t,z=h.y+${-At-2}.;float k=clamp(floor(z/3.+.5),0.,10.);z-=k*3.;
  return smoothstep(.95+s,.95-s,abs(h.x-6.))*smoothstep(1.15+s,1.15-s,abs(z))*smoothstep(.02,.05+s,abs(z)+s*.6);}
 uniform float netOn;uniform vec3 netCol;uniform sampler2D bake;uniform vec4 feet[4],him,balls;varying vec3 vW;
 float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
 float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
 vec3 tile(float k,float u,float v){return texture2D(bake,vec2((k+clamp(u,.01,.99))*.25,clamp(v,.012,.988))).rgb;}
 vec3 baked(vec3 p,vec3 n){vec3 a=n*n;float x=(p.x+${ke}.)/${2*ke}.,z=(p.z+${-At}.)/${gi}.,y=p.y/${ic};
  return a.y*tile(n.y>0.?0.:1.,x,z)+a.x*tile(2.,z,y)+a.z*tile(3.,x,y);}
 float corner(float d,float k,float n){return 1.-k*(.55*exp(-max(d,0.)/1.6))*(1.-abs(n));}
 float occ(vec3 p,vec3 n,float far){bool open=sd(p+n*.74)>.715;return (fine>.5?(open?1.:contact(p,n,far))*(open&&n.y>.5||far>13.||n.y<-.2?(n.y>.5?1.:.86):mix(lampShade(p,n),.90,smoothstep(9.,13.,far))):.9)*corner(p.y,.60,n.y)*corner(${ke}.-abs(p.x),.50,n.x)*corner(p.z+${-At}.,.50,n.z)*corner(${Pr}.-p.z,.5,n.z)*corner(${ic}-p.y,.42,n.y);}
 float bx(float x,float h,float s){return smoothstep(h+s,h-s,abs(x));}
 // la sala vista nel riflesso: lampade, finestre e fasce delle pareti, tanto pi\xF9 morbide quanto pi\xF9 lontane
 vec3 room(vec3 o,vec3 r,float ro){
  float tx=((r.x>0.?${ke}.:-${ke}.)-o.x)/r.x,tz=((r.z>0.?${Pr}.:${At}.)-o.z)/r.z,ty=(${ic}-o.y)/max(r.y,1e-3),t=min(tx,min(ty,tz));vec3 h=o+r*t,c;
  float s=.05+t*ro;
  if(t==ty)c=vec3(.23,.245,.28);
  else{float w=t==tx?h.z:h.x;bool side=t==tx;
   c=mix(vec3(.62,.60,.56),vec3(.62,.40,.10),bx(h.y-2.55,.75,s));
   c=mix(c,side&&r.x>0.?vec3(.20,.13,.44):vec3(.03,.06,.20),smoothstep(1.8+s,1.8-s,h.y));
   float q=side?(w+${-At-2}.)/3.:w/4.;q=abs(fract(q+.5)-.5)*(side?3.:4.);
   c=mix(c,vec3(1.45,1.62,1.85)*orVetri,bx(h.y-6.1,side?.95:.65,s)*bx(q,side?1.15:1.3,s)*(side?1.:step(abs(w),9.6)));
   c*=.55+.45*smoothstep(0.,2.5,h.y);}
  float tl=(7.5-o.y)/max(r.y,1e-3);if(tl<t){vec2 q=o.xz+r.xz*tl;float sl=.05+tl*ro*.9,k=(q.y+${(-At-3.7).toFixed(1)})/3.4;q.x-=6.*clamp(floor(q.x/6.+.5),-1.,1.);q.y=(k-clamp(floor(k+.5),0.,8.))*3.4;
   c+=vec3(5.2,4.8,4.1)*bx(q.x,.475,sl)*bx(q.y,.19,sl)*min(1.,.19/sl+.16);}
  if(netOn>1.5){float tn=(-3.75-o.z)/r.z,ny=o.y+r.y*tn,nx=abs(o.x+r.x*tn);if(tn>0.&&tn<t){c=mix(c,netCol,smoothstep(2.43+s,2.43-s,ny)*smoothstep(4.75+s,4.75-s,nx));if(ny<2.43)t=min(t,tn);}}
  // il compagno e la palla si specchiano
  vec2 d=o.xz-him.xz;float A=dot(r.xz,r.xz),tc=-dot(d,r.xz)/max(A,1e-4),y=o.y+r.y*tc;
  if(tc>0.&&tc<t){float g=length(d+r.xz*tc);c=mix(c,mix(vec3(.36,.22,.15),vec3(.20,.21,.26),smoothstep(.5,.9,y)),smoothstep(.27+s*.6,.13,g)*smoothstep(him.w+s,him.w-.12-s,y)*.92);}
  vec3 b=balls.xyz-o;float tb=dot(b,r);if(tb>0.)c=mix(c,vec3(.62,.44,.08),smoothstep(balls.w*1.5+s*.5,balls.w*.5,length(b-r*tb)));
  return c;}
`,Lo={ora:null};function gv(n,e,t){let i={field:{value:null},fine:{value:1},bake:{value:j_()},feet:{value:ti.feet},him:{value:ti.him},balls:{value:ti.ball},zone:{value:0},planks:{value:null},boards:{value:null},wear:{value:null},...aa},r=(S,E=0,Y=null,ne=[6,3,1,6][E],Q=!1)=>(S.userData={kind:E,cls:ne,surf:Q},S.onBeforeCompile=le=>{Object.assign(le.uniforms,i,en,{cls:{value:ne}}),Y&&(le.uniforms.tint={value:new Xe(Y)}),le.vertexShader=(Q?`attribute vec3 aS;varying vec3 vS;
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
`)+$_+gs+(E===1?"uniform sampler2D planks,boards,wear;"+(Y?"uniform vec3 tint;":""):"")+`
`+le.fragmentShader.replace("#include <roughnessmap_fragment>",Q?"float roughnessFactor=vS.x;":"#include <roughnessmap_fragment>").replace("#include <metalnessmap_fragment>",Q?"float metalnessFactor=vS.y;":"#include <metalnessmap_fragment>").replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
`+Tf).replace("#include <map_fragment>",[`#include <map_fragment>
 diffuseColor.rgb*=.93+.14*vn(vW*1.4);`,`vec2 bu=vec2(vW.x/1.5,vW.z/4.2);vec3 wood=texture2D(planks,bu).rgb;vec4 bd=texture2D(boards,bu);float worn=vn(vec3(vW.xz*vec2(.9,.35),3.));
      diffuseColor.rgb=${Y?"tint*(.50+.95*dot(wood,vec3(.3,.5,.2)))*(.80+.32*worn)":"wood*mix(vec3(.80,.72,.62),vec3(.98,.93,.88),worn)"};
      vec3 wr=texture2D(wear,vec2((vW.x+${ke}.)/${2*ke}.,(vW.z+${-At}.)/${gi}.)).rgb;diffuseColor.rgb*=1.-.55*wr.r;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.78,.70),wr.g*.85);`,`#include <map_fragment>
      {vec2 q=abs(vW.x)>${ke-.3}?vW.zy:vW.xy;q/=vec2(.42,.21);q.x+=.5*mod(floor(q.y),2.);vec2 f=abs(fract(q)-.5),id=floor(q);
       float mort=max(smoothstep(.47,.495,f.x),smoothstep(.44,.49,f.y))*exp(-length(vViewPosition)*.045);
       diffuseColor.rgb*=1.+(smoothstep(.36,.44,fract(q.y)-.5)-smoothstep(.36,.44,.5-fract(q.y)))*.10*exp(-length(vViewPosition)*.07);diffuseColor.rgb*=(1.-.30*mort)*(.95+.07*h31(vec3(id,1.)))*(.92+.13*vn(vW*vec3(.7,.35,.7)));}`,`#include <map_fragment>
 diffuseColor.rgb*=.86+.22*vn(vW*2.2);`][E]).replace("#include <lights_fragment_begin>",`
#undef RE_Direct
#define RE_Direct(a,b,c,d,e,f,g)
#include <lights_fragment_begin>`).replace("#include <lights_fragment_maps>","").replace("#include <lights_fragment_end>",`
     {vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz),E=baked(vW,wn);${E===1?"":"if(relief>0.){vec3 mn=wn;float mr=rilievo(vW,mn,cls,length(vViewPosition));E*=mr;}"}float ao=occ(vW,wn,length(vViewPosition)),sh=1.;
      #if defined(USE_SHADOWMAP)&&NUM_DIR_LIGHT_SHADOWS>0
       if(wn.y>.1)sh=softShadow(directionalShadowMap[0],vDirectionalShadowCoord[0],gl_FragCoord.xy);
      #endif
      if(wn.y>.6){       for(int i=0;i<4;i++){vec2 d=vW.xz-feet[i].xz;ao*=1.-.62*exp(-dot(d,d)/(feet[i].w*feet[i].w))*exp(-max(0.,feet[i].y-vW.y)*9.);}
if(netOn>1.5)ao*=1.-.5*exp(-abs(vW.z+3.75)/.5)*smoothstep(5.,4.5,abs(vW.x));if(netOn>.5)for(int i=0;i<2;i++){vec2 d=vec2(abs(vW.x)-5.15,vW.z+3.75);ao*=1.-.35*exp(-dot(d,d)/.09);}
       vec2 b=vW.xz-balls.xz;float bh=max(0.,balls.y-vW.y);ao*=1.-.5*exp(-dot(b,b)/(.012+bh*bh*.12))*exp(-bh*1.7);}
      reflectedLight.directDiffuse=vec3(0.);E=E*ao*mix(.30,1.,sh)+vec3(2.5,2.02,1.42)*orSole*max(0.,dot(wn,-vec3(.575,-.780,.247)))*sunIn(vW+wn*.02)*step(sd(vW+wn*.30)*-1.,-.08);float dim=mix(1.,.10+.90*step(.6,wn.y)*exp(-pow(length((vW.xz-vec2(0.,-3.75))/vec2(3.0,5.4)),2.6)),zone);E*=dim;reflectedLight.indirectDiffuse=material.diffuseColor*E;
      ${E===1?`
      // lacca: ogni listone \xE8 inclinato di un soffio, e il riflesso si spezza da una tavola all'altra
      vec3 V=normalize(cameraPosition-vW),N=normalize(vec3((bd.x-.5)*.030+(vn(vW*vec3(9.,1.,2.5))-.5)*.010,1.,(bd.y-.5)*.022));if(relief>0.){vec4 mt=texture(mic,vec3(vW.zx/vec2(.6,.6),3.));N=normalize(N+vec3((mt.y-.5)*.030*relief,0.,(mt.x-.5)*.030*relief));reflectedLight.indirectDiffuse*=1.+(mt.z-.5)*.10*relief;}
      float nv=max(.02,dot(N,V)),ro=.012+.050*bd.z*(.5+worn)+.10*wr.r+.12*wr.g,F=(.045+.80*pow(1.-nv,4.2))*(1.-.45*bd.z)*mix(.55,1.,ao);
      vec3 rr=reflect(-V,N);rr.y=max(rr.y,.012);
      reflectedLight.directSpecular=vec3(0.);reflectedLight.indirectSpecular=room(vW,rr,ro)*F*mix(1.,.22,zone);reflectedLight.indirectDiffuse*=1.-.6*F;`:"reflectedLight.directSpecular=vec3(0.);{vec3 V=normalize(cameraPosition-vW),R=reflect(-V,wn);float nv=max(0.,dot(wn,V)),g=1.-roughnessFactor,f=.036+(.05+.75*g*g)*pow(1.-nv,5.);reflectedLight.indirectSpecular=mix(vec3(.42,.42,.44),vec3(.95,.96,1.),smoothstep(-.5,.9,R.y))*f*ao*.8*dim;}"}}`)},S.customProgramCacheKey=()=>"gym"+E+!!Y+Q,S),a=(S,E,Y={},ne=0,Q)=>r(new bt({color:S,roughness:E,...Y}),ne,null,Q),s=a("#d6d0c4",.9,{},2),o=a("#c2924a",.75,{},2),c=a("#213a69",.55,{},3),l=a("#9a6a3c",.55,{},0,3),h=a("#2a2e38",.8,{metalness:.3},0,4),u=a("#dfe3e8",.5,{metalness:0},0,4),d=a("#b9bcc0",.9,{},0,2),p=a("#c3c8cf",.45,{metalness:0},0,4),m=a("#46329c",.42,{side:Nt},0,6),v=a("#8c97a8",.5,{},0,0),f=a("#eceef0",.45,{},0,0),g=a("#d8541c",.45,{},0,0),y=new li({color:new Xe("#cfe0ff").multiplyScalar(1.7)}),x=new li({color:new Xe("#fff6e0").multiplyScalar(5)}),b=new Map,I=new Ue,R=new st,k=new xn,_=(S,E,Y,ne,Q,le,fe,xe=0,_e=0,ce=!1)=>{let Te=S.uuid+ce;b.has(Te)||b.set(Te,{mat:S,cast:ce,list:[]}),b.get(Te).list.push(I.compose(new F(Q,le,fe),R.setFromEuler(k.set(_e,0,xe)).clone(),new F(E,Y,ne)).clone())},U,W=e(512,1024,(S,E,Y)=>{U=S,S.fillStyle="rgb(128,128,90)",S.fillRect(0,0,E,Y)},!1),P=e(1024,2048,(S,E,Y)=>{for(let ne=0;ne<E;ne+=64)for(let Q=-600;Q<Y;){let le=320+t()*620,fe=57+t()*11;S.fillStyle=`hsl(${31+t()*5},${46+t()*9}%,${fe}%)`,S.fillRect(ne,Q,64,le),U.fillStyle=`rgb(${t()*255|0},${t()*255|0},${50+t()*110|0})`,U.fillRect(ne/2,Q/2,32,le/2),U.fillStyle="rgb(128,128,255)",U.fillRect(ne/2,Q/2,32,1),U.fillRect(ne/2,Q/2,1,le/2),S.fillStyle="rgba(70,38,14,.42)",S.fillRect(ne,Q,64,2.5),S.fillRect(ne,Q,2,le);for(let xe=0;xe<26;xe++)S.fillStyle=`rgba(${t()<.55?"96,54,20":"255,232,190"},${.05+t()*.1})`,S.fillRect(ne+t()*62,Q+t()*le*.7,1+t(),le*(.15+t()*.5));Q+=le}});P.wrapS=P.wrapT=Sn,P.anisotropy=16,W.wrapS=W.wrapT=Sn,W.anisotropy=16,i.planks.value=P,i.boards.value=W,i.wear.value=e(1408,2112,(S,E,Y)=>{S.fillStyle="#000",S.fillRect(0,0,E,Y),S.globalCompositeOperation="lighter";let ne=E/(2*ke),Q=fe=>(fe+ke)*ne,le=fe=>(fe-At)*ne;S.lineCap="round";for(let fe=0;fe<520;fe++){let xe=t()<.7,_e=xe?(t()+t()-1)*3.2:(t()-.5)*10,ce=xe?(t()<.5?0:-7.5)+(t()+t()-1)*2.6:-20+t()*29,Te=t()*6.28,Re=.05+t()*.32,Me=(t()-.5)*.25;S.strokeStyle=`rgba(255,0,0,${.05+t()*t()*.5})`,S.lineWidth=1+t()*2.6,S.beginPath(),S.moveTo(Q(_e),le(ce)),S.quadraticCurveTo(Q(_e+Math.cos(Te)*Re/2-Math.sin(Te)*Me),le(ce+Math.sin(Te)*Re/2+Math.cos(Te)*Me),Q(_e+Math.cos(Te)*Re),le(ce+Math.sin(Te)*Re)),S.stroke()}for(let fe=0;fe<46;fe++){let xe=Q((t()-.5)*9),_e=le(-16+t()*22),ce=S.createRadialGradient(xe,_e,0,xe,_e,9);ce.addColorStop(0,"rgba(255,0,0,.13)"),ce.addColorStop(1,"rgba(255,0,0,0)"),S.fillStyle=ce,S.fillRect(xe-9,_e-9,18,18)}S.fillStyle="#0f0";for(let[fe,xe,_e]of[[-2.6,-3.75,0],[2.6,-3.75,0],[-2.6,-3.75,1.57],[2.6,-3.75,1.57],[-4.9,1.4,.1],[4.95,-9.2,-.06]])S.save(),S.translate(Q(fe),le(xe)),S.rotate(_e),S.fillRect(-.16*ne,-.024*ne,.32*ne,.048*ne),S.restore()},!1);let j=new Map,$=(S,E,Y,ne,Q)=>{S.rotateX(-Math.PI/2).translate(Y,ne,Q),j.has(E)||j.set(E,[]),j.get(E).push(S)},Z=S=>{let E=new ct,Y=[],ne=0;for(let Q of S){for(let le of Q.index.array)Y.push(le+ne);ne+=Q.attributes.position.count}for(let[Q,le]of[["position",3],["normal",3],["uv",2]]){let fe=new Float32Array(ne*le),xe=0;for(let _e of S)fe.set(_e.attributes[Q].array,xe),xe+=_e.attributes[Q].array.length;E.setAttribute(Q,new Je(fe,le))}return E.setIndex(Y),E};$(new zt(2*ke,gi),r(new bt({roughness:1}),1),0,0,Lr);let ee=r(new bt({roughness:1}),1,"#235089"),re=r(new bt({roughness:1}),1,"#e9e6de");for(let S of[-1,1])$(new zt(ke-5.2,gi),ee,S*(5.2+(ke-5.2)/2),.0015,Lr);let ue=(S,E,Y,ne)=>$(new zt(Y,ne),re,S,.004,E);for(let S of[-4.5,4.5])ue(S,-4.5,.055,18);for(let S of[4.5,-1.5,-4.5,-7.5,-13.5])ue(0,S,9.05,.055);for(let S of[-1,1])ue(S*5.2,Lr,.05,gi);$(new ho(1.8,72),ee,0,.0025,-7.5),$(new Ea(1.78,1.835,90),re,0,.0045,-7.5),$(new Ea(1.78,1.835,90),re,0,.0045,1.2),$(new Ea(5.6,5.655,120,1,Math.PI*1.12,Math.PI*.76),re,0,.0045,-1.6),_(s,2*ke,9.5,.2,0,4.75,At-.1),_(s,2*ke,9.5,.2,0,4.75,Pr+.1);for(let S of[-1,1]){_(s,.2,9.5,gi,S*(ke+.1),4.75,Lr),_(o,.05,1.5,gi,S*(ke-.01),2.55,Lr);for(let E=At+2;E<Pr;E+=3)_(y,.06,1.9,2.3,S*(ke-.02),6,E),_(h,.1,2,.07,S*(ke-.05),6,E),_(h,.1,.07,2.4,S*(ke-.05),6.95,E),_(h,.1,.07,2.4,S*(ke-.05),5.05,E),_(d,.28,9.5,.34,S*(ke-.12),4.75,E+1.5)}_(o,2*ke,1.5,.05,0,2.55,At+.02);for(let S=-ke+.8;S<ke;S+=1.6)_(c,1.54,1.8,.16,S,.9,At+.1);for(let S=At+1;S<Pr;S+=2)_(c,.14,1.8,1.93,-ke+.08,.9,S);for(let S=-8;S<=8;S+=4)_(y,2.6,1.3,.06,S,6.2,At+.03),_(h,.07,1.3,.1,S,6.2,At+.06);for(let S of[-7,-5.5,5.5,7]){for(let E of[-.45,.45])_(l,.07,3,.07,S+E,1.5,At+.26);for(let E=.3;E<3;E+=.2)_(l,.9,.045,.045,S,E,At+.29)}let ae=null,de=[],se=(S,E)=>{let Y=new lo([[-.23,.245],[-.2,.262],[-.02,.235],[.12,.235],[.185,.29],[.215,.42],[.235,.56],[.245,.585]].map(_e=>new F(_e[0],_e[1],0))),ne=E.length-1,Q=[],le=[];for(let _e of[0,1])for(let ce=0;ce<=S;ce++){let Te=Y.getPoint(ce/S),Re=Y.getTangent(ce/S),Me=-Re.y,be=Re.x;for(let Ae=0;Ae<=ne;Ae++){let Le=E[Ae],je=ce/S,tt=.215*(1-.16*Math.pow(Math.abs(je*2-1),6)),He=.028*Le*Le,nt=(_e?-.013:.013)*(1-Math.pow(Math.abs(Le),8))+He;Q.push(Te.x+Me*nt,Te.y+be*nt,Le*tt)}}let fe=(_e,ce,Te)=>_e*(S+1)*(ne+1)+ce*(ne+1)+Te;for(let _e=0;_e<S;_e++)for(let ce=0;ce<ne;ce++)le.push(fe(0,_e,ce),fe(0,_e,ce+1),fe(0,_e+1,ce),fe(0,_e,ce+1),fe(0,_e+1,ce+1),fe(0,_e+1,ce),fe(1,_e,ce),fe(1,_e+1,ce),fe(1,_e,ce+1),fe(1,_e,ce+1),fe(1,_e+1,ce),fe(1,_e+1,ce+1));let xe=new ct;return xe.setAttribute("position",new Be(Q,3)),xe.setIndex(le),xe.computeVertexNormals(),xe},X=se(16,[-1,-.75,-.5,-.25,0,.25,.5,.75,1]),J=se(12,[-1,-.86,0,.86,1]),me=null;for(let S=0;S<4;S++){_(d,.9,.42*(S+1),24,ke-.55-(3-S)*.9,.21*(S+1),-8);for(let E=-19.4;E<3.6;E+=.56)t()>.05&&de.push(I.makeTranslation(ke-.62-(3-S)*.9,.42*(S+1),E).clone())}{let S=me=new Gi(J,m,de.length);de.forEach((E,Y)=>S.setMatrixAt(Y,E)),S.receiveShadow=!0,S.computeBoundingSphere(),n.add(S);for(let E of de){let Y=new F().setFromMatrixPosition(E);_(h,.05,.24,.05,Y.x,Y.y+.12,Y.z)}}for(let S=0;S<4;S++)_(h,.012,.05,24,ke-1.006-(3-S)*.9,.42*(S+1)-.03,-8);for(let S=-19.6;S<4;S+=2.4)_(u,.045,1,.045,7.36,.5,S);for(let S of[.55,1])_(u,.045,.045,23.9,7.36,S,-8);let te=(S,E,Y,ne,Q,le,fe,xe=0)=>{let _e=e(1024,Math.round(1024*E/S),fe),ce=xe?new li({map:_e,color:new Xe(xe,xe,xe)}):r(new bt({map:_e,roughness:.7})),Te=new We(new zt(S,E),ce);return Te.position.set(Y,ne,Q),Te.rotation.y=le,n.add(Te),Te};_(h,3.3,1.5,.14,0,4.35,At+.12),te(3.1,1.32,0,4.35,At+.2,0,(S,E,Y)=>{S.fillStyle="#07090d",S.fillRect(0,0,E,Y),S.textAlign="center",S.textBaseline="middle",S.fillStyle="#c9d2e2",S.font="700 58px system-ui,sans-serif",S.fillText("HOME",190,62),S.fillText("AWAY",E-190,62),S.fillText("SET",E/2,62),S.fillStyle="#ff4a2e",S.font="800 210px ui-monospace,monospace",S.fillText("21",190,235),S.fillText("18",E-190,235),S.fillStyle="#ffc23a",S.font="800 120px ui-monospace,monospace",S.fillText("2",E/2,190),S.font="800 84px ui-monospace,monospace",S.fillText("12:47",E/2,330)},1.5);{let Y=ke-.33,ne=4.05,Q=-8.5,le;le=e(4096,369,(ce,Te,Re)=>{let Me=ce.createLinearGradient(0,0,0,Re);Me.addColorStop(0,"#1d1450"),Me.addColorStop(1,"#0f0a2c"),ce.fillStyle=Me,ce.fillRect(0,0,Te,Re),ce.lineCap="round";for(let be=0;be<70;be++){let Ae=be<35,Le=Ae?t()*430:Te-430+t()*330,je=t()*Re,tt=60+t()*170;ce.strokeStyle=`rgba(244,243,238,${.1+t()*.5})`,ce.lineWidth=2+t()*9,ce.beginPath(),ce.moveTo(Le,je),ce.quadraticCurveTo(Le+tt*.5,je-30-t()*30,Le+tt,je-40-t()*60),ce.stroke()}ce.fillStyle="#f4f3ee",ce.fillRect(0,14,Te,8),ce.fillRect(0,Re-22,Te,8),ce.textAlign="center",ce.textBaseline="middle",ce.font='900 214px "Arial Black",Impact,system-ui,sans-serif';{let Ae=qt.box;for(let Le of[Te/2,520,Te-520])ce.save(),ce.translate(Le-(Ae[0]+Ae[2]/2)*.262,Re/2-(Ae[1]+Ae[3]/2)*.262),ce.scale(.262,.262),ce.fillStyle="#fff",ce.fill(new Path2D(qt.word),"evenodd"),ce.fillStyle="#3dffa0",ce.fill(new Path2D(qt.mark+qt.ball)),ce.restore()}ce.fillStyle="#f4f3ee",ce.font='italic 900 104px "Sofia Extra",sans-serif',ce.fillText("READ IT. TIME IT.",Te/2-850,Re/2+4),ce.fillText("THE NEXT BALL IS YOURS",Te/2+850,Re/2+4)});let fe=new zt(15,1.35,180,8),xe=fe.attributes.position;for(let ce=0;ce<xe.count;ce++){let Te=xe.getX(ce),Re=xe.getY(ce),Me=.5-Re/1.35,be=Math.cos((Te+Q*0)/3*6.283);xe.setZ(ce,.022*Math.sin(Te*5.3+Me*1.2)*(.35+Me)+.03*Me*Math.sin(Te*1.7)),xe.setY(ce,Re-.035*(1+be)*.5*(1-Me*.4))}fe.computeVertexNormals(),le.anisotropy=16;let _e=new We(fe,r(new bt({map:le,roughness:.72,side:Nt})));_e.position.set(Y,ne,Q),_e.rotation.y=-Math.PI/2,n.add(_e),_(u,.03,.03,15+.2,Y-.005,ne+1.35/2-.01,Q),ae=[.05,1.35,15,Y+.01,ne,Q]}for(let S of[-9.4,9.4]){_(h,1.9,2.25,.1,S,1.12,At+.22);for(let E of[-.44,.44])_(v,.84,2.08,.06,S+E,1.06,At+.27),_(u,.62,.05,.06,S+E,1.02,At+.33);te(.62,.26,S,2.44,At+.24,0,(E,Y,ne)=>{E.fillStyle="#0c8f4c",E.fillRect(0,0,Y,ne),E.fillStyle="#fff",E.textAlign="center",E.textBaseline="middle",E.font="800 230px system-ui,sans-serif",E.fillText("EXIT",Y/2,ne/2+12)},1.35)}let ge=r(new bt({color:"#efeee8",roughness:.8}));for(let S of[-16,-3]){for(let le of[3.05,3.5])_(h,.012,.04,.63,-ke+.655,le,S);for(let le of[-.295,.295])_(h,.012,.45,.04,-ke+.655,3.275,S+le);_(g,.24,.1,.14,-ke+.75,3.02,S),_(f,.05,1.05,1.8,-ke+.62,3.35,S),_(h,.055,.05,1.84,-ke+.62,3.86,S),_(h,.055,.05,1.84,-ke+.62,2.84,S);for(let le of[-.6,.6])_(u,.6,.06,.06,-ke+.32,3.35,S+le);let E=new We(new uo(.225,.012,8,28),g);E.rotation.x=Math.PI/2,E.position.set(-ke+.9,3.05,S),n.add(E);let Y=[],ne=new F(0,1,0);for(let le=0;le<12;le++)for(let fe of[-1,1]){let xe=le*Math.PI/6,_e=xe+fe*.7,ce=new F(.222*Math.cos(xe),0,.222*Math.sin(xe)),Te=new F(.13*Math.cos(_e),-.42,.13*Math.sin(_e)),Re=Te.clone().sub(ce);Y.push(new Ue().compose(ce.clone().add(Te).multiplyScalar(.5),new st().setFromUnitVectors(ne,Re.clone().normalize()),new F(1,Re.length(),1)))}let Q=new Gi(new or(.0042,.0042,1,5),ge,24);Y.forEach((le,fe)=>Q.setMatrixAt(fe,le)),Q.position.set(-ke+.9,3.04,S),Q.computeBoundingSphere(),n.add(Q)}{for(let Q of[-.42,.42])for(let le of[-.3,.3])_(u,.03,.95,.03,-8.6+le,.55,-7.2+Q),_(h,.05,.07,.05,-8.6+le,.05,-7.2+Q);for(let Q of[.42,1.02])for(let le of[-.42,.42])_(u,.62,.025,.025,-8.6,Q,-7.2+le);for(let Q of[.42,1.02])for(let le of[-.3,.3])_(u,.025,.025,.86,-8.6+le,Q,-7.2);let Y=[];for(let Q=0;Q<2;Q++)for(let le=0;le<3;le++)for(let fe=0;fe<4;fe++)Y.push([-8.6-.2+le*.2+Q*.03,.52+Q*.19,-7.2-.31+fe*.207]);let ne=new Gi(new Hi(.103,20,14),r(new bt({map:e(256,128,(Q,le,fe)=>{Q.fillStyle="#e8a623",Q.fillRect(0,0,le,fe),Q.strokeStyle="#17206b",Q.lineWidth=26;for(let xe=0;xe<4;xe++)Q.beginPath(),Q.moveTo(xe*le/4,-10),Q.bezierCurveTo(xe*le/4+60,fe*.35,xe*le/4-20,fe*.65,xe*le/4+40,fe+10),Q.stroke()}),roughness:.5})),Y.length);Y.forEach((Q,le)=>ne.setMatrixAt(le,I.compose(new F(...Q),R.setFromEuler(k.set(le*1.7,le*2.3,le)).clone(),new F(1,1,1)))),ne.computeBoundingSphere(),n.add(ne)}let L=e(256,256,(S,E)=>{for(let Y=0;Y<E;Y+=16){let ne=S.createLinearGradient(Y,0,Y+16,0);ne.addColorStop(0,"#868c96"),ne.addColorStop(.35,"#b2b8c0"),ne.addColorStop(.6,"#a2a8b0"),ne.addColorStop(1,"#848a94"),S.fillStyle=ne,S.fillRect(Y,0,16,E)}S.fillStyle="rgba(30,34,40,.45)",S.fillRect(0,0,E,3)});L.wrapS=L.wrapT=Sn,L.repeat.set(11,9);let A=r(new bt({map:L,color:"#aeb6c2",roughness:.8}),0,null,4);for(let S of[-1,1]){let E=new We(new zt(ke+.4,gi),A);E.rotation.set(Math.PI/2,S*.13,0,"XYZ"),E.position.set(S*ke/2,9.35,Lr),n.add(E)}let z=S=>9.95-Math.abs(S)*.13,V=(S,E,Y,ne,Q,le)=>_(u,Math.hypot(Y-S,ne-E),le,le,(S+Y)/2,(E+ne)/2,Q,Math.atan2(ne-E,Y-S));for(let S=At+2;S<=Pr;S+=3.4){V(-ke,z(ke),0,z(0),S,.13),V(0,z(0),ke,z(ke),S,.13),V(-ke,7.9,ke,7.9,S,.12);for(let E=-ke,Y=0;E<ke-.1;E+=1.57,Y++)V(E,Y%2?z(E):7.9,Math.min(ke,E+1.57),Y%2?7.9:z(Math.min(ke,E+1.57)),S,.055);for(let E of[-6,0,6])_(h,1.1,.08,.5,E,7.55,S+1.7),_(x,.95,.02,.38,E,7.5,S+1.7)}for(let S of[-7,-3,3,7])_(u,.09,.09,gi,S,8.6,Lr);_(p,.75,.6,gi,-4.6,8.35,Lr);for(let S of[-1,1])_(h,.07,.44,.3,-8.4+S,.22,-12,0,0,!0);_(l,2.4,.08,.36,-8.4,.46,-12,0,0,!0);let D=new Oi(1,1,1);for(let[S,E]of j){let Y=new We(Z(E),S);Y.receiveShadow=!0,n.add(Y)}let C=new Map,w=new li,T=new li,G=0;Lo.ora=S=>{S&&(Lo.c=S);let E=Lo.c||{x:1,y:1,z:1};T.color.setRGB(E.x,E.y,E.z,Zr).multiplyScalar(1-.93*G)};for(let S of b.values()){let E=S.mat.userData,Y=S.mat===y?"vetri":S.mat.isMeshBasicMaterial?"luci":E.kind+"/"+S.cast;C.has(Y)||C.set(Y,{cast:S.cast,kind:E.kind,luci:Y==="luci"||Y==="vetri",vetri:Y==="vetri",L:[]}),C.get(Y).L.push(S)}for(let S of C.values()){let E=S.L.reduce((fe,xe)=>fe+xe.list.length,0),Y=D.clone(),ne=new Float32Array(E*3),Q=new Gi(Y,S.vetri?T:S.luci?w:r(new bt,S.kind,null,0,!0),E),le=0;for(let{mat:fe,list:xe}of S.L)for(let _e of xe)Q.setMatrixAt(le,_e),Q.setColorAt(le,fe.color),ne.set([fe.roughness||0,fe.metalness||0,fe.userData.cls||0],le*3),le++;S.luci||Y.setAttribute("aS",new Kn(ne,3)),Q.receiveShadow=!0,Q.castShadow=S.cast,Q.computeBoundingSphere(),n.add(Q)}let oe=[];for(let{list:S}of b.values())oe.push(...S);let H=(S,E,Y,ne,Q,le,fe=0)=>oe.push(new Ue().compose(new F(ne,Q,le),new st().setFromEuler(new xn(0,0,fe)),new F(S,E,Y)));for(let S of de){let E=new F().setFromMatrixPosition(S);H(.4,.05,.42,E.x-.03,E.y+.245,E.z),H(.05,.32,.42,E.x+.215,E.y+.43,E.z)}H(.6,.42,.82,-8.6,.7,-7.2),H(...ae),H(2*ke+1,.4,gi+1,0,-.2,Lr);for(let S of[-1,1])H(ke+.6,.3,gi+1,S*ke/2,9.53,Lr,-S*.13);return i.field.value=X_(oe),{set vicino(S){me.geometry=S?X:J},set fine(S){i.fine.value=S?1:0},set zone(S){i.zone.value=S,w.color.setScalar(1-.93*S),G=S,Lo.ora()}}}var ni={rifMap:{value:null},rifM:{value:new Ue},rifOn:{value:0},rifPass:{value:0},rifVero:{value:1},rifDue:{value:0},rifM2:{value:new Ue},rifLato:{value:new Se}};function vv(n,e,t,i){let r=matchMedia("(pointer:coarse)").matches,a=!0,s=new yn(r?512:1024,r?384:768,{type:un,generateMipmaps:!0,minFilter:Pn,magFilter:an}),o=new vn(104,4/3,.05,160),c=new xn(0,0,0,"YXZ"),l=new F,h=new Ue().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);ni.rifMap.value=s.texture;let u=0,d=!1,p=r?512:1024,m=r?384:768;return{get on(){return u},set on(v){u=+v||0,ni.rifOn.value=u,a=u>=1,ni.rifVero.value=a?.6:0},render(v=.8){if(!u||!a)return;let f=v>1;f!==d&&(d=f,s.setSize(d?p*2:p,m)),ni.rifDue.value=d?1:0,t.updateMatrixWorld(),t.getWorldDirection(l);let g=i().filter(b=>b.visible);for(let b of g)b.visible=!1;let y=n.shadowMap.autoUpdate,x=n.shadowMap.needsUpdate;if(n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!1,ni.rifPass.value=1,ni.rifMap.value=null,n.setRenderTarget(s),o.position.set(t.position.x,-t.position.y,t.position.z),d){let b=Math.atan2(-l.x,-l.z),I=.035,R=Math.min(1.13,Math.max(.8,(v+.1+I)/2+.02)),k=Math.tan(R)*.05;ni.rifLato.value.set(Math.cos(b),-Math.sin(b)),s.scissorTest=!0;for(let _=0;_<2;_++){c.set(0,b+(_?-1:1)*(R-I),0),o.quaternion.setFromEuler(c),o.updateMatrixWorld(),o.projectionMatrix.makePerspective(-k,k,2.6*.05,-.14*.05,.05,160),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),(_?ni.rifM2:ni.rifM).value.multiplyMatrices(h,o.projectionMatrix).multiply(o.matrixWorldInverse),s.viewport.set(_*p,0,p,m),s.scissor.set(_*p,0,p,m),n.setRenderTarget(s),_||(s.scissorTest=!1,n.setRenderTarget(s),n.clear(),s.scissorTest=!0,n.setRenderTarget(s));let U=n.autoClear;n.autoClear=!1,s.texture.generateMipmaps=!!_,n.render(e,o),n.autoClear=U}s.scissorTest=!1,s.viewport.set(0,0,p*2,m)}else c.set(.62+Math.max(0,-Math.asin(l.y))*.45,Math.atan2(-l.x,-l.z),0),o.quaternion.setFromEuler(c),o.updateMatrixWorld(),o.updateProjectionMatrix(),ni.rifM.value.multiplyMatrices(h,o.projectionMatrix).multiply(o.matrixWorldInverse),n.clear(),n.render(e,o);ni.rifMap.value=s.texture,ni.rifPass.value=0;for(let b of g)b.visible=!0;n.shadowMap.autoUpdate=y,n.shadowMap.needsUpdate=x}}}var Y_=new Set(["riviera"]),_v={riviera:"Riviera Beach"},ys=-3.75,rc=1.72,yv=12,xv="vec3 hdr(vec3 e){e*=e;return e/max(vec3(1.)-e,vec3(.0045));}";function Z_(n){let e=11,t=()=>(e=e*16807%2147483647)/2147483647,i=1408,r=2200,a=i/19.2,s=l=>(l+9.6)*a,o=l=>(l+15)*a,c=n(i,r,l=>{l.fillStyle="#000",l.fillRect(0,0,i,r),l.globalCompositeOperation="lighter",l.lineCap="round";for(let h=0;h<130;h++){let u=s((t()-.5)*15),d=o((t()-.5)*25),p=30+t()*190,m=l.createRadialGradient(u,d,0,u,d,p),v=.05+t()*.12;m.addColorStop(0,`rgba(0,255,0,${v})`),m.addColorStop(1,"rgba(0,255,0,0)"),l.fillStyle=m,l.fillRect(u-p,d-p,2*p,2*p)}for(let h=0;h<680;h++){let u=t(),d=t()<.5?-1:1,p=u<.45?d*(1.2+t()*2.2):u<.85?d*(5.2+(t()+t()-1)*2.4):d*(9.3+t()*1.6),m=(t()+t()-1)*4.8,v=t()*6.283,f=.05+t()*.38,g=(t()-.5)*.28;l.strokeStyle=`rgba(255,0,0,${.05+t()*t()*.55})`,l.lineWidth=.8+t()*2.4,l.beginPath(),l.moveTo(s(m),o(p)),l.quadraticCurveTo(s(m+Math.cos(v)*f/2-Math.sin(v)*g),o(p+Math.sin(v)*f/2+Math.cos(v)*g),s(m+Math.cos(v)*f),o(p+Math.sin(v)*f)),l.stroke()}},!1);return c.flipY=!1,c}async function K_(n){let e=await createImageBitmap(n,{colorSpaceConversion:"none",premultiplyAlpha:"none"}),t=document.createElement("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d",{willReadFrequently:!0});i.drawImage(e,0,0);let r=i.getImageData(0,0,t.width,t.height).data,a=t.width,s=t.height,o=new Uint16Array(r.length),c=new Uint16Array(256);for(let u=0;u<256;u++){let d=(u/255)**2;c[u]=Da.toHalfFloat(d/Math.max(.0045,1-d))}let l=Da.toHalfFloat(1);for(let u=0;u<s;u++)for(let d=0;d<a*4;d++)o[u*a*4+d]=d%4===3?l:c[r[(s-1-u)*a*4+d]];let h=new Tn(o,a,s,dn,un);return h.minFilter=h.magFilter=an,h.needsUpdate=!0,e.close(),h}function Mv(n,e){let t=new _n;t.visible=!1,n.add(t);let i=(P=[90,90,90,255])=>{let j=new Tn(new Uint8Array(P),1,1);return j.needsUpdate=!0,j},r=(()=>{let P=new Tn(new Float32Array(4).fill(1),1,1,dn,Jn);return P.needsUpdate=!0,P})(),a=new yn(1024,320,{type:un,depthBuffer:!1,generateMipmaps:!0,minFilter:Pn,magFilter:an,wrapS:Sn}),s=new Ut({depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},v:{value:null}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 u;uniform sampler2D t,v;vec3 hdr(vec3 e){e*=e;return e/max(vec3(1.)-e,vec3(.0045));}void main(){vec3 c=vec3(0.);float f=0.;for(int i=0;i<4;i++)for(int j=0;j<4;j++){vec3 e=min(hdr(textureLod(t,u+(vec2(float(i),float(j))-1.5)/vec2(4096.,1280.),0.).rgb),vec3(70.));float L=dot(e,vec3(.3,.6,.1));c+=e;f+=L*smoothstep(6.,14.,L);}gl_FragColor=vec4(c/16.,f/16.*(1.-textureLod(v,u,2.).r));}"}),o=new Vi,c=new ki;{let P=new We(new zt(2,2),s);P.frustumCulled=!1,o.add(P)}let l={...Rr,...ni,pmap:{value:a.texture},vetri:{value:i()},macchia:{value:0},shaft:{value:new Ye},shaftB:{value:new Ye},sunD:{value:new F(1,0,0)},pano:{value:i()},zone:{value:0},half_:{value:new Se(9.5,15.1)},vmax:{value:.625},irr:{value:r},span:{value:30},paint:{value:i()},wear:{value:Z_(e)},lo:{value:new F(-30,0,-40)},hi:{value:new F(30,14,32)},wood:{value:0},sand:{value:0},cieloq:{value:.3},mare:{value:0},ora:{value:0},feet:{value:ti.feet},him:{value:ti.him},balls:{value:ti.ball},...aa},h="mix(1.,.10,zone)",u=new Ut({uniforms:l,side:Nt,vertexShader:"varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vW=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vUv;varying vec3 vW;uniform sampler2D pano,vetri;uniform vec2 half_;uniform float zone,mare,ora;uniform vec3 orSole,orVetri,orScena,orCielo,orMare;${xv}
   float hs(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
   void main(){if(vW.y<.045&&abs(vW.x)<half_.x&&abs(vW.z-(${ys.toFixed(2)}))<half_.y)discard;
    vec3 c=hdr(texture2D(pano,vUv).rgb)*mix(vec3(1.),orVetri,texture2D(vetri,vUv).r)*orScena;
    // il mare si muove: increspature e luccichii corrono sull'acqua dove il raggio la incontra davvero
    if(mare>0.){vec3 q=vW-vec3(0.,${rc},0.);float R=length(q);vec3 d=q/R;if(d.y<-.0015&&d.x>0.){float t=2.02/-d.y;vec2 p=d.xz*t;if(p.x>mare+2.5&&(R>min(t,70.)*.88||R>31.)){float w=smoothstep(mare+2.5,mare+7.,p.x),l=max(1.,t*.018);vec2 u=vec2(p.x*.55+ora*.55,p.y*.20);float n=ns(u/l)*.6+ns(u*2.3/l+vec2(ora*.8,3.))*.4,g=ns(u*vec2(3.1,5.2)/l-vec2(ora*1.7,0.));c*=1.+w*(n-.5)*.75;c+=w*orMare*vec3(1.,.97,.88)*smoothstep(.86,.97,g)*.30;}}}
    gl_FragColor=vec4(c*${h},1.);}`}),d={map:{value:i()},ora:l.ora,sole:en.sole,cieloq:l.cieloq,luce:{value:1.3},zone:l.zone},p=new Ut({uniforms:d,side:Nt,vertexShader:`attribute vec4 posto;varying vec2 vUv;varying vec3 vN;varying float vS;uniform float ora;
   vec3 stoffa(vec2 u,float s){float x=u.x,t=ora*(2.1+.35*sin(s*7.))+s*5.7,raf=.72+.28*sin(ora*.53+posto.z*.21)*sin(ora*.31+1.),a=x*(.17+.06*sin(s*3.));
    float o=a*sin(x*6.4-t*2.6+u.y*1.1)+.35*a*sin(x*12.1-t*4.1+u.y*2.4+s);float giu=(1.-raf)*x*x*.75+.05*x*sin(t*.9);return vec3(o,-(1.-u.y)*.80-giu*.8+.03*x*sin(x*9.-t*3.),x*1.22*(.80+.20*raf));}
   void main(){vUv=vec2((mod(posto.w,5.)+.006+uv.x*.988)/5.,(floor(posto.w/5.)+1.-.006-uv.y*.988)/4.);float s=fract(posto.w*.618);vec3 p=stoffa(uv,s),e=vec3(.03,0.,0.);vN=normalize(cross(stoffa(uv+vec2(.03,0.),s)-p,stoffa(uv+vec2(0.,.03),s)-p));vS=uv.x;gl_Position=projectionMatrix*viewMatrix*vec4(posto.xyz+p,1.);}`,fragmentShader:`varying vec2 vUv;varying vec3 vN;varying float vS;uniform sampler2D map;uniform vec4 sole;uniform float cieloq,luce,zone;void main(){vec3 c=texture2D(map,vUv).rgb,N=normalize(vN);c*=c*(.305*c+.682)+.0125;float d=dot(N,sole.xyz),D=abs(d);float l=(1.-cieloq)/max(.2,sole.y)*(D*.72+.10)+cieloq*(.75+.25*N.y);gl_FragColor=vec4(c*luce*l*(.86+.14*smoothstep(0.,.12,vS))*${h},1.);}`}),m=new as;{let P=new zt(1,1,18,5);m.setIndex(P.index),m.setAttribute("position",P.attributes.position),m.setAttribute("uv",P.attributes.uv),m.setAttribute("posto",new Kn(new Float32Array(80),4)),m.instanceCount=1}let v=new We(m,p);v.frustumCulled=!1,v.visible=!1,t.add(v);let f=null,g=new bt({roughness:1});g.onBeforeCompile=P=>{Object.assign(P.uniforms,l,en),P.vertexShader=`varying vec3 vW;
`+P.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vW=(modelMatrix*vec4(transformed,1.)).xyz;`),P.fragmentShader=`varying vec3 vW;${gs}uniform sampler2D pano,pmap,irr,paint,wear,vetri;uniform float macchia,rifOn,rifVero,rifDue;uniform sampler2D rifMap;uniform mat4 rifM,rifM2;uniform vec2 rifLato;uniform vec4 shaft,shaftB;uniform vec3 sunD;uniform vec2 half_;uniform float wood,sand,cieloq,zone,vmax,span,netOn,netX;uniform vec3 lo,hi,netCol;uniform vec4 feet[4],him,balls;${xv}
   float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
   // la sala nel riflesso: raggio corretto sul volume del palazzetto, tanto pi\xF9 morbido quanto pi\xF9 lontano
   vec3 hall(vec3 o,vec3 r,float ro){vec3 t3=(mix(lo,hi,step(0.,r))-o)/(r+sign(r+1e-9)*1e-6);float t=min(t3.x,min(t3.y,t3.z));vec3 d=normalize(o+r*t-vec3(0.,${rc},0.));
    vec2 uv=vec2(atan(d.x,-d.z)/6.28318+.5,(.5-asin(clamp(d.y,-1.,1.))/3.14159)/vmax);vec3 c=vec3(0.);for(int i=0;i<5;i++){float k=float(i)-2.;c+=min(hdr(textureLod(pano,vec2(uv.x,clamp(uv.y+k*.017,.01,.985)),4.75+ro*.35).rgb),vec3(5.))*mix(vec3(1.),orVetri,textureLod(vetri,vec2(uv.x,clamp(uv.y+k*.017,.01,.985)),3.).r)*(1.-.22*abs(k));}c/=3.68;float s=.06+.04*ro;
    vec2 e=o.xz-him.xz;float A=dot(r.xz,r.xz),tc=-dot(e,r.xz)/max(A,1e-4),y=o.y+r.y*tc;
    if(netOn>1.5){float tn=((${ys.toFixed(2)})-o.z)/r.z,ny=o.y+r.y*tn,nx=abs(o.x+r.x*tn);if(tn>0.&&tn<t)c=mix(c,netCol,smoothstep(2.43+s,2.43-s,ny)*smoothstep(4.75*netX+s,4.75*netX-s,nx));if(tn>0.&&tn<tc)tc=-1.;}
    if(tc>0.&&tc<t){float g=length(e+r.xz*tc);c=mix(c,mix(vec3(.36,.22,.15),vec3(.20,.21,.26),smoothstep(.5,.9,y)),smoothstep(.27+s*.6,.13,g)*smoothstep(him.w+s,him.w-.12-s,y)*.9);}
    vec3 b=balls.xyz-o;float tb=dot(b,r);if(tb>0.)c=mix(c,vec3(.55,.48,.26),smoothstep(balls.w*1.6+s*.5,balls.w*.4,length(b-r*tb))*.9);
    return c;}
   // riflesso dal panorama, nitido: raggio corretto sul volume della sala, fari e tribune al loro posto; compagno, rete e palla come sopra
   vec3 sagoma(vec3 c,float g,float y,float s){float h=clamp(y/him.w,0.,1.2),r=mix(.13,.23,smoothstep(.30,.62,h));r=mix(r,.10,smoothstep(.80,.88,h));s+=.05+.10*h;
    vec3 k=mix(vec3(.36,.22,.15),mix(vec3(.05,.06,.12),vec3(.34,.35,.40),smoothstep(.50,.58,h)),smoothstep(.27,.33,h));k=mix(k,vec3(.30,.19,.13),smoothstep(.80,.88,h));
    return mix(c,k,smoothstep(r+s,r-s,g)*smoothstep(1.+s*.5,1.-s,h)*mix(.62,.80,wood)*(1.-.40*h));}
   float vs_=1.; // quanto sole arriva in questo punto del campo
   vec3 lucido(vec3 o,vec3 r,float ro){vec3 t3=(mix(lo,hi,step(0.,r))-o)/(r+sign(r+1e-9)*1e-6);float t=min(t3.x,min(t3.y,t3.z));vec3 h=o+r*t,d=normalize(h-vec3(0.,${rc},0.));
    vec2 uv=vec2(atan(d.x,-d.z)/6.28318+.5,(.5-asin(clamp(d.y,-1.,1.))/3.14159)/vmax);float q=sqrt(clamp(h.y/9.,0.,1.)),l=mix(2.5+1.1*q*q,.15+2.7*q*q,wood)+.2*max(ro,0.),st=mix(.012+.008*q*q,.003+.011*q*q,wood);vec3 c=vec3(0.);
    for(int i=0;i<5;i++){float k=float(i)-2.;c+=textureLod(pmap,vec2(uv.x,clamp(uv.y+k*st,.01,.985)),l).rgb*exp(-k*k*.42);}
    c*=0.372*mix(vec3(1.),orVetri,textureLod(vetri,uv,mix(5.8,2.,wood)).r);c=min(c,vec3(9.));
    if(wood<.5){ // gomma: restano le luci, come scie morbide, e ci\xF2 che sta a bordo campo. Finestre e tribune lontane non si leggono
     c=textureLod(pmap,uv,6.5).rgb*mix(vec3(1.),orVetri,textureLod(vetri,uv,6.5).r);float f=0.;for(int i=0;i<5;i++){float k=float(i)-2.;f+=textureLod(pmap,vec2(uv.x,clamp(uv.y+k*.016,.01,.985)),3.+.2*max(ro,0.)).a*exp(-k*k*.42);}c+=vec3(1.,.985,.95)*min(f*.39,6.);
     vec2 b2=(sign(r.xz)*half_-vec2(o.x,o.z-(${ys.toFixed(2)})))/(r.xz+sign(r.xz+1e-9)*1e-6);float tb=min(b2.x,b2.y),hb=o.y+r.y*tb; // tabelloni: stanno sul bordo del tappeto, alti un metro
     if(tb>0.&&hb<1.3){vec3 d2=normalize(o+r*tb-vec3(0.,${rc},0.));vec2 w2=vec2(atan(d2.x,-d2.z)/6.28318+.5,(.5-asin(clamp(d2.y,-1.,1.))/3.14159)/vmax);c=mix(c,textureLod(pmap,w2,sole.w>.5?3.:2.2).rgb,smoothstep(1.15,.80,hb)*(sole.w>.5?mix(.10,.62,vs_):.85));}}
    if(netOn>.5&&netOn<1.5){float tn=((${ys.toFixed(2)})-o.z)/r.z,ny=o.y+r.y*tn,nx=abs(o.x+r.x*tn);if(tn>0.){float dn=smoothstep(4.85*netX,4.65*netX,nx),pn=abs(nx-5.15*netX); // rete, nastro e pali
     c=mix(c,vec3(.10,.10,.12),dn*smoothstep(1.33,1.53,ny)*smoothstep(2.50,2.33,ny)*.35);c=mix(c,vec3(.62),dn*exp(-pow((ny-2.39)/.10,2.))*.55);c=mix(c,vec3(.10,.07,.26),smoothstep(.24,.06,pn)*smoothstep(2.15,1.85,ny)*.7);}}
    vec2 e=o.xz-him.xz;float A=dot(r.xz,r.xz),tc=-dot(e,r.xz)/max(A,1e-4),y=o.y+r.y*tc,s=mix(.17,.05,wood);
    if(netOn>1.5){float tn=((${ys.toFixed(2)})-o.z)/r.z,ny=o.y+r.y*tn,nx=abs(o.x+r.x*tn);if(tn>0.&&tn<t)c=mix(c,netCol,smoothstep(2.43+s,2.43-s,ny)*smoothstep(4.75*netX+s,4.75*netX-s,nx));if(tn>0.&&tn<tc)tc=-1.;}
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
  `+P.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
`+Tf).replace("#include <map_fragment>",`vec2 c2=vec2(vW.x,vW.z-(${ys.toFixed(2)}));vec3 pt=texture2D(paint,c2/(2.*half_)+.5).rgb;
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
    reflectedLight.directSpecular=vec3(0.);float ro_=mix(.5+.9*use,-1.4+1.6*pj,wood)+3.*wr.g;vec3 H_;if(rifOn>0.){H_=rifVero>.5?specchio(vW,N,lucido(vW,rr,ro_),ro_):lucido(vW,rr,ro_);F=min(1.,F*(1.+mix(.30,.7,wood)*rifOn));}else H_=hall(vW,rr,ro_);reflectedLight.indirectSpecular=H_*F*(1.-.65*scuff)*(1.-.7*seam)*(1.-.35*wr.g)*(.82+.36*n2(vW.xz*vec2(.55,.35)))*mix(1.,.22,zone)*mix(.55,1.,vs_);reflectedLight.indirectDiffuse*=1.-.6*F;}}`)},g.customProgramCacheKey=()=>"campo";let y=new We(new zt(1,1),g);y.rotation.x=-Math.PI/2,y.position.z=ys,y.receiveShadow=!0,t.add(y);let x=Array.from({length:yv},()=>{let P=new We(new ct,u);return P.geometry.setAttribute("position",new Be([0,0,-5,.1,0,-5,0,.1,-5],3)),P.geometry.setAttribute("uv",new Be([0,0,0,0,0,0],2)),t.add(P),P});function b(P){let j=Math.min(144,4096/(2*P.FZ)),$=Math.round(2*P.FX*j),Z=Math.round(2*P.FZ*j),ee=5,re=()=>(ee=ee*16807%2147483647)/2147483647,ue=e($,Z,ae=>{let de=.0715*j;for(let z=0,V=0;z<$;z+=de,V++)for(let D=-re()*.5*j;D<Z;){let C=(.38+re()*.16)*j,w=re();ae.fillStyle=P.listelli?`hsl(${31+re()*3},${24+re()*4}%,${w<.08?62+re()*2:w>.92?68.5+re()*1.5:64+re()*3.2}%)`:`hsl(${29+re()*5},${29+re()*8}%,${w<.1?56+re()*4:w>.88?72+re()*3:63+re()*6}%)`,ae.fillRect(z,D,de+.6,C+.6);for(let T=0;T<4;T++)ae.fillStyle=`rgba(${re()<.6?"120,78,40":"255,236,205"},${.04+re()*.08})`,ae.fillRect(z+re()*de,D,1,C);ae.fillStyle=`rgba(74,44,20,${P.listelli?.19:.34})`,ae.fillRect(z,D,de,.8),ae.fillStyle=`rgba(74,44,20,${P.listelli?.12:.22})`,ae.fillRect(z,D,.7,C),D+=C}let se=z=>(z+P.FX)*j,X=z=>(z+P.FZ)*j,J=(z,V,...D)=>{ae.strokeStyle=z,ae.lineWidth=V*j,ae.beginPath(),D.forEach(([C,w],T)=>T?ae.lineTo(se(C),X(w)):ae.moveTo(se(C),X(w))),ae.stroke()},me=(z,V,D,C,w,T,G)=>{ae.strokeStyle=z,ae.lineWidth=V*j,ae.beginPath(),ae.arc(se(D),X(C),w*j,T,G),ae.stroke()},te="rgba(95,112,128,.38)",ge="rgba(100,140,178,.55)",L="#eeece4",A="#b02a33";for(let z of[-1.9,1.9])J(te,.035,[z,-7.5],[z,7.5]);J(ge,.05,[-1,6.4],[-1,-3.2]),J(ge,.05,[1.1,5.9],[1.1,-3.8]),J(te,.035,[-4.5,5.4],[4.4,5.4]),J(te,.035,[-4.5,-5.4],[4.4,-5.4]),J(L,.05,[-7.25,-12.65],[7.25,-12.65],[7.25,12.65],[-7.25,12.65],[-7.25,-12.65]),J(L,.05,[-7.25,0],[7.25,0]),me(L,.05,0,0,1.8,0,7);for(let z of[-1,1]){let V=z*12.65,D=z*(12.65-5.8);J(L,.05,[-2.45,V],[-2.45,D],[2.45,D],[2.45,V]),me(L,.05,0,D,1.8,z>0?Math.PI:0,z>0?2*Math.PI:Math.PI);let C=z*(12.65-1.575),w=6.75,T=Math.acos(6.6/6.75);J(L,.05,[-6.6,V],[-6.6,C-z*6.75*Math.sin(T)]),J(L,.05,[6.6,V],[6.6,C-z*6.75*Math.sin(T)]),z>0?me(L,.05,0,C,w,Math.PI+T,2*Math.PI-T):me(L,.05,0,C,w,T,Math.PI-T),me(L,.05,0,C,1.25,z>0?Math.PI:0,z>0?2*Math.PI:Math.PI);for(let G of[-1,1]){for(let S of[1.75,2.95,3.8,4.65])J(L,.05,[G*2.45,z*(12.65-S)],[G*2.6,z*(12.65-S)]);ae.fillStyle=L;let oe=G>0?2.45:-2.61,H=z>0?12.65-2.6:-12.65+2.2;ae.fillRect(se(oe),X(H),.16*j,.4*j),J(L,.05,[G*7.25,z*4.3],[G*7.4,z*4.3])}}J(A,.055,[-4.5,-9],[4.5,-9],[4.5,9],[-4.5,9],[-4.5,-9]);for(let z of[-1,1]){J(A,.055,[-4.5,z*3],[4.5,z*3]);for(let V of[-1,1])for(let D=0;D<5;D++)J(A,.055,[V*(4.7+D*.35),z*3],[V*(4.85+D*.35),z*3])}});return ue.flipY=!1,ue.anisotropy=16,ue}function I(P){let j=Math.min(110,4096/(2*P.FZ)),$=Math.round(2*P.FX*j),Z=Math.round(2*P.FZ*j),ee=e($,Z,re=>{re.fillStyle=P.out,re.fillRect(0,0,$,Z);let ue=X=>(X+P.FX)*j,ae=X=>(X+P.FZ)*j,de=.08;re.fillStyle=P.nastro||"#1f56b8";let se=(X,J,me,te)=>{let ge=Math.ceil(Math.hypot(me-X,te-J)/.5);re.beginPath();for(let L of[-1,1])for(let A=0;A<=ge;A++){let z=(L<0?A:ge-A)/ge,V=.012*Math.sin(z*ge*1.7+X*3+J)+L*de/2,D=te===J?0:1,C=ue(X+(me-X)*z+V*D),w=ae(J+(te-J)*z+V*(1-D));re[L<0&&!A?"moveTo":"lineTo"](C,w)}re.fill()};se(-4,-8,4,-8),se(-4,8,4,8),se(-4,-8,-4,8),se(4,-8,4,8)});return ee.flipY=!1,ee.anisotropy=16,ee}function R(P){if(P.floor==="wood")return b(P);if(P.floor==="sand")return I(P);let j=Math.min(100,4096/(2*P.FZ))*(U<1?.6:1),$=Math.round(2*P.FX*j),Z=Math.round(2*P.FZ*j),ee=e($,Z,re=>{let ue=(X,J,me,te,ge)=>{re.fillStyle=X,re.fillRect((J+P.FX)*j,(me+P.FZ)*j,te*j,ge*j)};ue(P.out,-P.FX,-P.FZ,2*P.FX,2*P.FZ),P.tri?P.tri.forEach((X,J)=>P.trasv?ue(X,-4.5,3-J*6,9,6.01):ue(X,-4.5+J*3,-9,3.01,18)):ue(P.inn,-4.5,-9,9,18),P.zona&&ue(P.zona,-4.5,-3,9,6);let ae=.05,de="#f6f6f2";for(let X of[-1,1]){ue(de,X*4.5-(X>0?ae:0),-9,ae,18),ue(de,-4.5,X*9-(X>0?ae:0),9,ae),ue(de,-4.5,X*3-(X>0?0:ae),9,ae);for(let J=0;J<5;J++)for(let me of[-1,1])ue(de,me>0?4.7+J*.35:-4.85-J*.35,X*3-(X>0?0:ae),.15,ae)}ue(de,-4.5,-ae/2,9,ae),re.textAlign="center",re.textBaseline="middle";let se=(X,J,me,te,ge)=>{re.save(),re.translate((me+P.FX)*j,(te+P.FZ)*j),re.rotate(ge),re.font=`italic 900 ${J*j}px "Sofia Extra",sans-serif`,re.fillStyle=P.ink,re.globalAlpha=.94,re.fillText(X,0,0),re.restore()};se(P.name,1.35,0,-(9+P.FZ)/2-.2,0),se(P.name,1.35,0,(9+P.FZ)/2+.2,Math.PI);for(let X of[-1,1])se("MIA!",1.5,X*(4.5+P.FX)/2+X*.35,-6.2,X*Math.PI/2),se("MIA!",1.5,X*(4.5+P.FX)/2+X*.35,6.2,X*Math.PI/2)});return ee.flipY=!1,ee.anisotropy=16,ee}let k=null,_=matchMedia("(pointer:coarse)").matches,U=1,W={set leggero(P){U=P?.5:1},scorta(){let P=["pano","vetri","irr","paint"],j=["mare","wood","sand","cieloq","span","vmax"],$=["half_","lo","hi"],Z={};for(let X of[...P,...j])Z[X]=l[X].value;for(let X of $)Z[X]=l[X].value.clone();let ee=x.map(X=>X.geometry),re=en.sole.value.clone(),ue=W.c,ae=k,de=y.scale.clone(),se=[v.visible,m.attributes.posto.array.slice(),m.instanceCount,d.luce.value];for(let X of P)l[X].value=i();for(let X of x)X.geometry=X.geometry.clone();return k=null,X=>{for(let me in Z)$.includes(me)?l[me].value.copy(Z[me]):l[me].value=Z[me];x.forEach((me,te)=>{me.geometry=ee[te]}),en.sole.value.copy(re),y.scale.copy(de),[v.visible,,m.instanceCount,d.luce.value]=se,m.attributes.posto.array.set(se[1]),m.attributes.posto.needsUpdate=!0;let J=X.getRenderTarget();return s.uniforms.t.value=Z.pano,s.uniforms.v.value=Z.vetri,X.setRenderTarget(a),X.render(o,c),X.setRenderTarget(J),k=ae,W.c=ue,ue}},pano:l.pano,campo:{paint:l.paint,irr:l.irr,span:l.span,lo:l.lo,hi:l.hi,vetri:l.vetri},tick(P){(l.mare.value||v.visible)&&(l.ora.value=(l.ora.value+P)%3600)},get ora(){return l.ora},flags:v,set walls(P){for(let j of x)j.visible=P},group:t,parts:[y,...x],get name(){return k},get cfg(){return W.c},async load(P,j,$=""){let Z=P+$;if(Z===k)return W.c;["roma","riviera"].includes(P)&&await fv(j);let ee=async T=>{let G=await fetch(T);if(!G.ok)throw new Error(T+" "+G.status);return G},[re,ue,ae]=await Promise.all([ee(`./venues/${Z}.bin?v=34779cb6`).then(T=>T.arrayBuffer()),ee(`./venues/${Z}.webp?v=34779cb6`).then(T=>T.blob()),Y_.has(P)?ee(`./venues/${Z}_g.webp?v=34779cb6`).then(T=>T.blob()).then(T=>createImageBitmap(T,{colorSpaceConversion:"none",premultiplyAlpha:"none"})):null]),de=new DataView(re).getUint32(0,!0),se=JSON.parse(new TextDecoder().decode(new Uint8Array(re,4,de))),{gw:X,gh:J}=se,me=X*(J+1),te=new Uint16Array(re,4+de,me),ge=new Float32Array(re.slice(4+de+2*(me+me%2))),L=await createImageBitmap(ue,{colorSpaceConversion:"none",premultiplyAlpha:"none"}),A=Math.min(j.capabilities.maxTextureSize,_?4096*U:8192);if(L.width>A){let T=L;L=await createImageBitmap(T,{resizeWidth:A,resizeHeight:Math.round(T.height*A/T.width),resizeQuality:"high"}),T.close()}let z=ji(new Ht(L));if(z.flipY=!1,z.wrapS=Sn,z.minFilter=Pn,z.anisotropy=4,z.generateMipmaps=!0,z.needsUpdate=!0,j.initTexture(z),l.pano.value.dispose(),l.pano.value=z,l.vetri.value.dispose(),ae){let T=ji(new Ht(ae));T.flipY=!1,T.wrapS=Sn,T.minFilter=Pn,T.anisotropy=4,T.needsUpdate=!0,l.vetri.value=T,j.initTexture(T)}else l.vetri.value=i();{let T=j.getRenderTarget();s.uniforms.t.value=z,s.uniforms.v.value=l.vetri.value,j.setRenderTarget(a),j.render(o,c),j.setRenderTarget(T)}let V=new Float32Array(1024*4);for(let T=0;T<1024;T++)V[T*4]=ge[T*3],V[T*4+1]=ge[T*3+1],V[T*4+2]=ge[T*3+2],V[T*4+3]=1;for(let T=0;T<16;T++)for(let G=0;G<128;G++){let oe=T*128+G,H=(31-T)*128+G,S=V[oe];V[oe]=V[H],V[H]=S}let D=new Uint16Array(V.length);for(let T=0;T<V.length;T++)D[T]=Da.toHalfFloat(Math.min(60,V[T]));let C=new Tn(D,32,32,dn,un);if(C.minFilter=C.magFilter=an,C.needsUpdate=!0,se.luceAlta&&(C=await K_(await ee(`./venues/${Z}_i.webp?v=34779cb6`).then(T=>T.blob()))),l.irr.value.dispose(),l.irr.value=C,l.paint.value.dispose(),l.paint.value=ji(R(se)),j.initTexture(l.paint.value),l.mare.value=se.mare||0,v.visible=!!se.bandiere,se.bandiere){m.attributes.posto.array.set(se.bandiere.flat().slice(0,80)),m.attributes.posto.needsUpdate=!0,m.instanceCount=Math.min(20,se.bandiere.length);let T=0;for(let G=0;G<1024;G++)T+=ge[G*3+1];d.luce.value=T/1024,f||(f=ji(new Ht(await ee("./pennants.webp?v=34779cb6").then(G=>G.blob()).then(G=>createImageBitmap(G,{colorSpaceConversion:"none"})))),f.flipY=!1,f.anisotropy=4,f.minFilter=Pn,f.needsUpdate=!0,d.map.value=f,j.initTexture(f))}l.half_.value.set(se.FX,se.FZ),l.wood.value=se.floor==="wood"?1:0,l.sand.value=se.floor==="sand"?1:0,l.cieloq.value=se.cieloq??.3,se.sole?en.sole.value.set(...se.sole,1):en.sole.value.set(0,1,0,0),l.span.value=se.span,l.vmax.value=se.vmax,l.lo.value.fromArray(se.box),l.hi.value.fromArray(se.box,3),y.scale.set(2*se.FX,2*se.FZ,1);let w=X/yv;return x.forEach((T,G)=>{let oe=w+1,H=new Float32Array(oe*(J+1)*3),S=new Float32Array(oe*(J+1)*2),E=new Uint16Array(w*J*6),Y=0,ne=0,Q=0;for(let fe=0;fe<=J;fe++)for(let xe=0;xe<oe;xe++){let _e=(G*w+xe)/X,ce=fe/J,Te=(.5-ce*se.vmax)*Math.PI,Re=(_e-.5)*2*Math.PI,Me=te[fe*X+(G*w+xe)%X]/900,be=Math.cos(Te);H[Y++]=Math.sin(Re)*be*Me,H[Y++]=rc+Math.sin(Te)*Me,H[Y++]=-Math.cos(Re)*be*Me,S[ne++]=_e,S[ne++]=ce}for(let fe=0;fe<J;fe++)for(let xe=0;xe<w;xe++){let _e=fe*oe+xe;E[Q++]=_e,E[Q++]=_e+oe,E[Q++]=_e+1,E[Q++]=_e+1,E[Q++]=_e+oe,E[Q++]=_e+oe+1}T.geometry.dispose();let le=new ct;le.setAttribute("position",new Je(H,3)),le.setAttribute("uv",new Je(S,2)),le.setIndex(new Je(E,1)),le.computeBoundingSphere(),T.geometry=le}),k=Z,W.c=se,se},sole(P,j){for(let $ of["shaft","shaftB","sunD"])l[$].value.copy(P[$].value);l.macchia.value=j},set zone(P){l.zone.value=P}};return W}var Eu=96,J_=matchMedia("(pointer:coarse)").matches;function bv(n,e){let t=new as;t.setAttribute("position",new Be([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);let i=new Kn(new Float32Array(Eu*4),4),r=new Kn(new Float32Array(Eu),1);r.setUsage(Np),t.setAttribute("posto",i),t.setAttribute("luce",r);let a=new Kn(new Float32Array(Eu),1);t.setAttribute("semi",a),t.instanceCount=0;let s={img:{value:null},taglia:{value:1},forza:{value:1}},o=new Ut({uniforms:s,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ra,blendSrc:La,blendDst:La,blendSrcAlpha:ta,blendDstAlpha:La,vertexShader:`uniform float taglia;attribute vec4 posto;attribute float luce,semi;varying vec2 p;varying float k,s;
   void main(){p=position.xy;k=luce;s=posto.w;vec3 d=posto.xyz-cameraPosition;float l=length(d);d/=l;vec3 r=normalize(cross(d,vec3(0.,1.,0.))),u=cross(r,d);
    float a=.115*taglia*l*(.55+.45*smoothstep(26.,7.,l))+semi*1.7;gl_Position=k<.004?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(posto.xyz+(r*p.x+u*p.y)*a,1.);}`,fragmentShader:"uniform float forza;uniform sampler2D img;varying vec2 p;varying float k,s;void main(){if(dot(p,p)>=1.)discard;float a=(fract(s*.618)-.5)*.9;vec2 q=mat2(cos(a),-sin(a),sin(a),cos(a))*p;vec3 c=texture2D(img,q*.5+.5).rgb;gl_FragColor=vec4(c*k*forza,0.);}"}),c=new yn(256,256,{type:un,depthBuffer:!1,minFilter:Pn,generateMipmaps:!0});s.img.value=c.texture;{let m=new We(new zt(2,2),new Ut({depthTest:!1,vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 p;const float s=3.;
   float h(float x){return fract(sin(x*127.1+s*31.7)*43758.5453);}
   float n(float a,float f){float x=a*f,i=floor(x),t=fract(x);t=t*t*(3.-2.*t);return mix(h(mod(i,f)+f),h(mod(i+1.,f)+f),t);}
   void main(){float r=length(p);if(r>=1.)discard;float a=atan(p.y,p.x)/6.2831853+.5,b=1.-smoothstep(.55,1.,r);
    float raggi=pow(n(a,46.),5.)*exp(-r*(5.+5.*n(a,17.)))*2.6+pow(n(a,19.),4.)*exp(-r*7.)*1.5;
    vec3 c=vec3(1.,.985,.96)*(5.*exp(-r*r*110.)+.95*exp(-r*7.5)+.13*exp(-r*2.7)+raggi);
    // sbavatura iridescente sulla diagonale dell'obiettivo
    vec2 q=vec2(p.x*.80+p.y*.60,-p.x*.60+p.y*.80);float e=exp(-pow((q.x-.27)/.17,2.)-pow(q.y/.11,2.)),o=exp(-pow((q.x+.27)/.13,2.)-pow(q.y/.04,2.));
    c+=mix(vec3(.62,.95,1.),.5+.5*cos(6.2831853*(q.x*2.6+vec3(.02,.30,.52))),.38)*(e*.30+o*.18)*(.7+.5*n(a,60.));
    gl_FragColor=vec4(c*b,1.);}`})),v=new Vi;m.frustumCulled=!1,v.add(m);let f=e.getRenderTarget();e.setRenderTarget(c),e.render(v,new ki),e.setRenderTarget(f),m.geometry.dispose(),m.material.dispose()}let l=new We(t,o);l.frustumCulled=!1,l.renderOrder=30,l.visible=!1,n.add(l);let h=[],u=[],d=0,p=new F(0,-99,0);return{mesh:l,get stato(){return[h.length,u.reduce((m,v)=>m+v,0),Math.max(0,...r.array.slice(0,h.length))]},set(m,v){h=m.slice(0,Eu);{let f=h.length,g=f?Math.min(1.9,Math.max(1,h.reduce((y,x)=>y+x[1],0)/f/13.5)):1;s.taglia.value=(f<=8?1:Math.max(.37,Math.min(.5,Math.sqrt(10/f))))*g*g,s.forza.value=f<=8?1:Math.max(.54,(8/f)**.36),v&&(s.taglia.value=v[0],s.forza.value=v[1])}u=h.map(()=>0),h.forEach((f,g)=>{i.setXYZW(g,f[0],f[1],f[2],g+1),a.setX(g,f.length<8?.58+.42*(f[6]||0):Math.max(0,Math.min(1.2,Math.max(f[9]||0,f[10]||0))-.14))}),a.needsUpdate=!0,i.needsUpdate=!0,t.instanceCount=h.length,l.visible=!!h.length,d=0,p.y=-99},tick(m,v,f=1/60){if(!h.length)return;let g=p.distanceToSquared(m)>1;p.copy(m);for(let y=g?h.length:J_?1:Math.ceil(h.length/14);y>0;y--){let x=h[d];u[d]=!v||v(m,x)?1:0,d=(d+1)%h.length}h.forEach((y,x)=>{let b=m.x-y[0],I=m.y-y[1],R=m.z-y[2],k=Math.hypot(b,I,R)||1,_=(b*y[3]+I*y[4]+R*y[5])/k/(Math.hypot(y[3],y[4],y[5])||1),U=u[x]*Math.min(1,Math.max(0,(_+.05)/.45));r.array[x]+=(U-r.array[x])*(1-Math.exp(-f*14))}),r.needsUpdate=!0}}}var Af={};var Q_=async n=>{if(!n.ok)throw new Error(n.url+" "+n.status);let e=await n.arrayBuffer(),t=new Uint8Array(e,0,2);return t[0]===31&&t[1]===139?new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():e},Mn=1/450,wv=null,Sv=null,Cu={value:32767/450},Xi=-3.75,Po=1,ac=1.68,eM=.62,Ef=`vec3 hdr(vec3 e){e*=e;return e/max(vec3(1.)-e,vec3(.0045));}
 float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
 float v3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`;function Tv(n,e,t){let i=new _n;i.visible=!1,n.add(i);let r=()=>{let C=new Tn(new Float32Array(768),64,3,dn,Jn);return C.needsUpdate=!0,C},a=()=>{let C=new Tn(new Uint8Array([0,0,0,255]),1,1);return C.needsUpdate=!0,C},s={luce:{value:a()},luceOn:{value:0},rifPass:ni.rifPass,mats:{value:r()},pano:e,...t,vmax:{value:.625},half_:{value:new Se(9,15)},cieloq:{value:.3},...aa,...en,qs:Cu},o={map:{value:new Tn(new Uint8Array([200,200,200,255]),1,1)}};o.map.value.needsUpdate=!0;let c=new Ut({uniforms:s,side:Nt,vertexShader:`attribute vec3 la,lb;attribute vec2 lu;attribute float mi;varying vec2 vLu;varying vec3 vW,vA,vB;varying vec4 vC,vM,vE;varying float vK;uniform sampler2D mats;uniform float qs;uniform vec2 half_;
   void main(){int i=int(mi+.5);vC=texelFetch(mats,ivec2(i,0),0);vM=texelFetch(mats,ivec2(i,1),0);vE=texelFetch(mats,ivec2(i,2),0);vK=vE.a;vA=la;vB=lb;vLu=lu;vec4 w=vec4(position*qs,1.);vW=w.xyz;if(abs(vK-8.)<.5&&w.y<.02&&abs(w.x)<half_.x-.02&&abs(w.z+3.75)<half_.y-.02)w.y-=.015;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec2 vLu;varying vec3 vW,vA,vB;varying vec4 vC,vM,vE;varying float vK;uniform sampler2D pano,paint,irr,vetri,luce;uniform float luceOn,rifPass;uniform float span;uniform vec3 lo,hi;uniform vec2 half_;uniform float vmax,cieloq;${Ef}${gs}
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
    vec3 K=De*(1.-vM.y*.7)+S*F*smoothstep(0.,mix(.25,.09,luceOn),dot(E,vec3(.33)))+vE.rgb*vM.w*(cl==11?orVetri:vec3(1.));float ks=K.r+K.g+K.b;gl_FragColor=vec4(ks>=0.&&ks<200.?max(K,vec3(0.)):vC.rgb*.25,rifPass>.5?clamp(vW.y/8.,.02,.96):1.);}`}),l=new Ut({uniforms:o,side:Nt,vertexShader:"attribute vec3 la;varying vec2 vUv;varying vec3 vL;void main(){vUv=uv;vL=la;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vUv;varying vec3 vL;uniform sampler2D map;void main(){gl_FragColor=vec4(gl_FrontFacing?texture2D(map,vUv).rgb*vL:vec3(.03)*min(vL,vec3(1.)),1.);}"}),h=new Ut({uniforms:{...en,luceOn:s.luceOn},side:Nt,vertexShader:"attribute vec3 tint;varying vec3 vT,vW,vP;void main(){vT=tint;vP=position;vec4 w=instanceMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform float luceOn;varying vec3 vT,vW,vP;${gs} float v3s(vec3 p){return .5+.5*sin(p.x*3.1+sin(p.z*2.3))*sin(p.z*2.7+p.y*4.);} void main(){vec3 V=normalize(cameraPosition-vW),N=cross(dFdx(vW),dFdy(vW));float nl=dot(N,N);N=nl>1e-20?N*inversesqrt(nl):V;if(dot(N,V)<0.)N=-N;float R=relief>0.?rilievo(vW,N,6,0.):1.;
   // il piano prende la luce dall'alto, lo schienale in parte, sotto resta ombra
   float up=.5+.5*N.y,o=mix(.30,1.,smoothstep(.02,.42,vP.y)),h=pow(max(0.,dot(N,normalize(V+vec3(0.,1.,0.)))),26.),s=0.;
   // da vicino: piega in ombra tra piano e schienale, bordo che prende luce, lucido della plastica stampata
   if(relief>0.){vec3 L=lampada(vW);float c=length(vec2(vP.y-.445,(vP.z-.18)*.8));o*=mix(1.,mix(.52,1.06,smoothstep(.02,.24,c)),relief);o*=1.+relief*(.10*(v3s(vW*2.6)-.5)+.09-.21*vP.x*vP.x/.0484);
    float nh=max(0.,dot(N,normalize(V+L)));s=relief*(pow(nh,14.)*.050+pow(nh,70.)*.13+.10*pow(1.-max(0.,dot(N,V)),4.));}
   // la seduta guarda i fari del campo, il retro dello schienale resta in ombra: \xE8 questo che d\xE0 volume alle file
   float vf=.42+.62*up;if(luceOn>.5){vec3 Lc=normalize(vec3(0.,11.,-3.75)-vW*vec3(.75,1.,.75));vf=.14+.80*pow(max(0.,dot(N,Lc)*.5+.5),1.9);o*=mix(.62,1.,smoothstep(.30,.60,vP.y+.25*(N.y-.2)));}
   vec3 K=vT*orScena*.88*R*vf*o+vec3(.10)*h*dot(vT,vec3(.5))+s*mix(vec3(dot(vT,vec3(.6,.6,.6))),vT,.6);float ks=K.r+K.g+K.b;gl_FragColor=vec4(ks>=0.&&ks<200.?max(K,vec3(0.)):vT*.5,1.);}`}),u={transparent:!0,depthWrite:!1,side:Nt,polygonOffset:!0,polygonOffsetFactor:-1.5,polygonOffsetUnits:-3,blending:Ra,blendSrc:ta,blendDst:Xh,blendSrcAlpha:ta,blendDstAlpha:La},d=new Ut({...u,vertexShader:"varying vec2 q;void main(){q=position.xz;gl_Position=projectionMatrix*viewMatrix*(instanceMatrix*vec4(position,1.));}",fragmentShader:"varying vec2 q;void main(){vec2 d=smoothstep(vec2(.40,.44),vec2(.10,.06),abs(q-vec2(0.,.05)));float a=.74*d.x*d.y+.22*exp(-dot(q-vec2(0.,.05),q-vec2(0.,.05))/.004);gl_FragColor=vec4(vec3(1.-min(a,.8)),1.);}"}),p=new Ut({...u,vertexShader:"attribute float s;varying float k;void main(){k=s;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying float k;void main(){float a=clamp(k,0.,1.);gl_FragColor=vec4(vec3(1.-.50*a*a-.10*a),1.);}"}),m={map:{value:o.map.value},orCielo:en.orCielo},v=new Ut({uniforms:m,side:ci,depthWrite:!1,vertexShader:"varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position*110.,1.);}",fragmentShader:`varying vec3 vD;uniform sampler2D map;uniform vec3 orCielo;${Ef} void main(){vec3 d=normalize(vD);vec2 uv=vec2(atan(d.x,-d.z)/6.2831853+.5,clamp((1.5707963-asin(clamp(d.y,-1.,1.)))/1.7104227,.001,.999));
   gl_FragColor=vec4(hdr(texture2D(map,uv).rgb+(h3(vec3(gl_FragCoord.xy,1.))-.5)/255.)*orCielo,1.);}`}),f={map:m.map,ora:{value:0},sole:en.sole,orCielo:en.orCielo,orMare:en.orMare,orSole:en.orSole},g=new Ut({uniforms:f,transparent:!0,vertexShader:"varying vec3 vW;void main(){vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 vW;uniform sampler2D map;uniform float ora;uniform vec4 sole;uniform vec3 orCielo,orMare,orSole;${Ef}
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
    c=mix(c,vec3(.86,.90,.91)*min(orMare*1.6+.02,vec3(1.)),sch*.88);float al=smoothstep(-1.9,.6,s+.9*sin(ora*.72+vW.z*.05));gl_FragColor=vec4(c,mix(al*.92,1.,smoothstep(.5,5.,s)));}`}),y=()=>{let C=[28.4,31,35,42,55,80,130,260,600,1500,4e3],w=[-4e3,-1500,-600,-300,-150,-90,-50,-25,0,25,50,90,150,300,600,1500,4e3],T=[],G=[];for(let S of C)for(let E of w)T.push(S,-.3,E);for(let S=0;S<C.length-1;S++)for(let E=0;E<w.length-1;E++){let Y=S*w.length+E,ne=Y+w.length;G.push(Y,Y+1,ne,ne,Y+1,ne+1)}let oe=new ct;oe.setAttribute("position",new Be(T,3)),oe.setIndex(G);let H=new We(oe,g);return H.frustumCulled=!1,H.renderOrder=2,H},x=C=>{let w=new We(new Hi(1,32,20),C);return w.frustumCulled=!1,w.renderOrder=-5,w},b=(C,w)=>{let T=new ct;T.setAttribute("position",new Be([0,0,-5,.1,0,-5,0,.1,-5],3)),T.setAttribute("uv",new Be([0,0,0,0,0,0],2));for(let G of["la","lb"])T.setAttribute(G,new Be([0,0,0,0,0,0,0,0,0],3));return T.setAttribute("mi",new Be([0,0,0],1)),w&&T.setAttribute("tint",new Kn(new Float32Array(3),3)),T.setAttribute("s",new Be([0,0,0],1)),w?new Gi(T,C,1):new We(T,C)},I=new zt(.88,.96).rotateX(-Math.PI/2).translate(0,.012,.04),R=[b(c),b(l),b(h,1),b(d,1),b(p),x(v),b(g)];i.add(...R);let k=null,_=null,U=null,W=9,P=15,j=null,$=null,Z=(C,w)=>(Math.floor(C/Po)+200)*1e3+Math.floor(w/Po)+400,ee=[new F,new F,new F],re=new sr(...ee),ue=new Jr,ae=new F,de=C=>{for(let w=0;w<3;w++){let T=$[C*3+w]*3;ee[w].set(j[T]*Mn,j[T+1]*Mn,j[T+2]*Mn)}},se=!1,X=(C,w)=>{if(w<-20||w>4||C<6.95)return 0;for(let T=3;T>=0;T--)if(C>10.45-.45-(3-T)*.9)return .42*(T+1);return C>7.3?.42:0};function J(C,w,T,G=eM){if(se)return X(C,w);let oe=Math.abs(C)<W&&Math.abs(w-Xi)<P&&T+G>=0?0:-1e9,H=k.get(Z(C,w));if(H)for(let S of H){de(S);let[E,Y,ne]=ee,Q=(Y.z-ne.z)*(E.x-ne.x)+(ne.x-Y.x)*(E.z-ne.z);if(Math.abs(Q)<1e-6)continue;let le=((Y.z-ne.z)*(C-ne.x)+(ne.x-Y.x)*(w-ne.z))/Q,fe=((ne.z-E.z)*(C-ne.x)+(E.x-ne.x)*(w-ne.z))/Q;if(le<-.002||fe<-.002||le+fe>1.002)continue;let xe=le*E.y+fe*Y.y+(1-le-fe)*ne.y;xe<=T+G&&xe>oe&&(oe=xe)}return oe}function me(C,w,T,G,oe){if(se)return Math.abs(T)>10.55||G<-21.4||G>10.6?!0:V?!1:G>-20.2&&G<4.2&&C<7.42!=T<7.42||C>7.42&&(G<-19.8||G>3.8);let H=Math.hypot(T-C,G-w);if(H<1e-6)return!1;let S=(T-C)/H,E=(G-w)/H,Y=H+.28,ne=new Set;for(let Q of[0,.5,1])for(let le of[-.2,.2]){let fe=k.get(Z(C+S*Y*Q-E*le,w+E*Y*Q+S*le));if(fe)for(let xe of fe)ne.add(xe)}for(let Q of ne){de(Q);for(let le of[.7,1.15,1.6]){ue.origin.set(C,oe+le,w),ue.direction.set(S,0,E);let fe=ue.intersectTriangle(ee[0],ee[1],ee[2],!1,ae);if(fe&&fe.distanceTo(ue.origin)<Y)return!0}}return!1}let te=new F,ge={group:i,get parts(){return R},pos:te,yaw:0,pitch:0,spots:[],on:!1,bob:0,sotto(){if(se)return te.y<.1?"campo":"pietra";if(Math.abs(te.x)<W&&Math.abs(te.z-Xi)<P&&Math.abs(te.y)<.05)return"campo";let C=-1e9,w=null;for(let oe of k.get(Z(te.x,te.z))||[]){de(oe);let[H,S,E]=ee,Y=(S.z-E.z)*(H.x-E.x)+(E.x-S.x)*(H.z-E.z);if(Math.abs(Y)<1e-6)continue;let ne=((S.z-E.z)*(te.x-E.x)+(E.x-S.x)*(te.z-E.z))/Y,Q=((E.z-H.z)*(te.x-E.x)+(H.x-E.x)*(te.z-E.z))/Y;if(ne<-.002||Q<-.002||ne+Q>1.002)continue;let le=ne*H.y+Q*S.y+(1-ne-Q)*E.y;le<=te.y+.05&&le>C&&(C=le,w=Sv[wv[$[oe*3]]])}if(!w)return"pietra";let T=w.t||0,G=w.c;return T===8?"sabbia":T===9||T===10?"erba":T===6?"tappeto":T===3?"legno":T===4?"metallo":T<=2&&G[0]>.2&&G[0]>2.6*G[1]?"terra":"pietra"},gym(){se=!0,i.visible=!1,ge.spots=[{name:"Court",p:[0,0,2]},{name:"Stand",p:[8.2,.84,-8]},{name:"High up",p:[10.2,1.68,-14]},{name:"Far end",p:[-7,0,-19]}]},scorta(){let C=R,w=[o.map.value,m.map.value,s.luce.value,s.luceOn.value,s.mats.value.image.data.slice(),s.half_.value.clone(),s.vmax.value,s.cieloq.value,Cu.value],T=U;for(let G of C)i.remove(G);return R=[],o.map.value=a(),m.map.value=a(),s.luce.value=a(),U=null,k=_=j=$=null,()=>{for(let G of R)i.remove(G);R=C,i.add(...C),[o.map.value,m.map.value,s.luce.value,s.luceOn.value]=w,s.mats.value.image.data.set(w[4]),s.mats.value.needsUpdate=!0,s.half_.value.copy(w[5]),[s.vmax.value,s.cieloq.value,Cu.value]=[w[6],w[7],w[8]],U=T}},free(C){if(!(!U||U===C)){for(let w of R)i.remove(w),w.geometry.dispose(),w.dispose?.();R=[],o.map.value.dispose(),m.map.value.dispose(),k=_=j=$=null,U=null,ge.spots=[]}},async load(C,w,T=""){let G=C+T;if(se=!1,U===G)return;let[oe,H]=await Promise.all([fetch(`./venues/${G}_v.bin?v=34779cb6`).then(Q_),fetch(`./venues/${G}_c.webp?v=34779cb6`).then(Me=>{if(!Me.ok)throw new Error(G);return Me.blob()}).then(Me=>createImageBitmap(Me))]),S=new DataView(oe).getUint32(0,!0),E=JSON.parse(new TextDecoder().decode(new Uint8Array(oe,4,S))),Y=4+S,ne=(Me,be)=>{let Ae=new Me(oe,Y,be);return Y+=Ae.byteLength,Y+=(4-Y%4)%4,Ae};Mn=1/(E.q||450),Cu.value=32767*Mn,$=ne(Uint32Array,E.nf*3),j=ne(Int16Array,E.nv*3);let Q=ne(Uint8Array,E.nv*3),le=ne(Uint8Array,E.nv*3),fe=ne(Uint8Array,E.nv);wv=fe,Sv=E.mats;let xe=E.lm?ne(Uint16Array,E.nv*2):null;s.luce.value.dispose(),s.luceOn.value=xe?1:0,s.luce.value=xe?await fetch(`./venues/${G}_l.webp?v=34779cb6`).then(Me=>{if(!Me.ok)throw new Error(G);return Me.blob()}).then(Me=>createImageBitmap(Me,{colorSpaceConversion:"none",premultiplyAlpha:"none"})).then(async Me=>{if(matchMedia("(pointer:coarse)").matches&&Me.height>2048){let Ae=Me;Me=await createImageBitmap(Ae,{resizeWidth:Math.round(Ae.width*(ge.leggero||.707)),resizeHeight:Math.round(Ae.height*(ge.leggero||.707)),resizeQuality:"high"}),Ae.close()}let be=ji(new Ht(Me));return be.flipY=!1,be.generateMipmaps=!1,be.minFilter=be.magFilter=an,be.needsUpdate=!0,w.initTexture(be),be}):a();let _e=new Float32Array(768);E.mats.forEach((Me,be)=>{_e.set([...Me.c,Me.a],be*4),_e.set([Me.r,Me.m,Me.n,Math.min(14,Me.e)],(64+be)*4),_e.set([...Me.ec,Me.t||0],(128+be)*4)}),s.mats.value.image.data.set(_e),s.mats.value.needsUpdate=!0;for(let Me of R)i.remove(Me),Me.geometry.dispose(),Me.dispose?.();R=[];let ce=14,Te=new Map;for(let Me=0;Me<E.nf;Me++){let be=$[Me*3]*3,Ae=(Math.floor(j[be]*Mn/ce)+9)*100+Math.floor((j[be+2]*Mn-Xi)/ce)+9,Le=Te.get(Ae);Le||Te.set(Ae,Le=[]),Le.push($[Me*3],$[Me*3+1],$[Me*3+2])}let Re={position:new Je(j,3,!0),la:new Je(Q,3,!0),lb:new Je(le,3,!0),mi:new Je(fe,1),...xe?{lu:new Je(xe,2,!0)}:{}};for(let Me of Te.values()){let be=new ct;for(let je in Re)be.setAttribute(je,Re[je]);be.setIndex(new Je(new Uint32Array(Me),1));let Ae=new oi;for(let je of Me)Ae.expandByPoint(ee[0].set(j[je*3]*Mn,j[je*3+1]*Mn,j[je*3+2]*Mn));be.boundingSphere=Ae.getBoundingSphere(new Bn);let Le=new We(be,c);R.push(Le)}if(E.cards.length){let Me=[],be=[],Ae=[],Le=[];E.cards.forEach((nt,lt)=>{Me.push(...nt.p);let[K,Pt,Jt,rt]=nt.u,xt=8e-4;if(be.push(K+xt,Pt+rt-xt,K+Jt-xt,Pt+rt-xt,K+Jt-xt,Pt+xt,K+xt,Pt+xt),nt.l.length>3)Ae.push(...nt.l);else for(let $t=0;$t<4;$t++)Ae.push(...nt.l);let It=lt*4;Le.push(It,It+1,It+2,It,It+2,It+3)});let je=new ct;je.setAttribute("position",new Be(Me,3)),je.setAttribute("uv",new Be(be,2)),je.setAttribute("la",new Be(Ae,3)),je.setIndex(Le);let tt=ji(new Ht(H));tt.flipY=!1,tt.colorSpace=hn,tt.anisotropy=8,tt.needsUpdate=!0,o.map.value.dispose(),o.map.value=tt;let He=new We(je,l);He.frustumCulled=!1,R.push(He)}if(C==="riviera"&&R.push(y()),E.sky){let Me=await fetch(`./venues/${G}_s.webp?v=34779cb6`).then(Ae=>{if(!Ae.ok)throw new Error(G);return Ae.blob()}).then(Ae=>createImageBitmap(Ae,{colorSpaceConversion:"none",premultiplyAlpha:"none",...matchMedia("(pointer:coarse)").matches?{resizeWidth:2560,resizeHeight:697,resizeQuality:"high"}:{}})),be=ji(new Ht(Me));be.flipY=!1,be.wrapS=Sn,be.minFilter=be.magFilter=an,be.generateMipmaps=!1,be.needsUpdate=!0,m.map.value.dispose(),m.map.value=be,w.initTexture(be),R.push(x(v))}if(_=null,E.ni){let Me=ne(Int16Array,E.ni*3),be=ne(Uint16Array,E.ni),Ae=ne(Uint8Array,E.ni*3),Le=ne(Uint8Array,E.ni),je=new Map,tt=new Ue;if(E.ni>2e3&&!E.sky){_=new Map;for(let He=0;He<E.ni;He++){let nt=Z(Me[He*3]*Mn,Me[He*3+2]*Mn),lt=_.get(nt);lt||_.set(nt,lt=[]),lt.push(Me[He*3+1]*Mn)}}for(let He=0;He<E.ni;He++){let nt=Le[He]+":"+Math.floor(Me[He*3]*Mn/ce)+":"+Math.floor(Me[He*3+2]*Mn/ce),lt=je.get(nt);lt||je.set(nt,lt=[]),lt.push(He)}for(let He of je.values()){let nt=E.pro[Le[He[0]]],lt=new ct;lt.setAttribute("position",new Be(nt.v.flat(),3)),lt.setIndex(nt.f.flat());let K=new Gi(lt,h,He.length),Pt=new Float32Array(He.length*3),Jt=xt=>{let It=(xt/255)**2;return It/Math.max(.0045,1-It)};He.forEach((xt,It)=>{tt.makeRotationY(be[xt]/1e4-Math.PI).setPosition(Me[xt*3]*Mn,Me[xt*3+1]*Mn,Me[xt*3+2]*Mn),K.setMatrixAt(It,tt);let $t=.9+.14*(Math.sin(xt*12.9898)*43758.5453%1+1)%1;for(let ln=0;ln<3;ln++)Pt[It*3+ln]=$t*Jt(Ae[xt*3+ln])*nt.mat.c[ln]}),lt.setAttribute("tint",new Kn(Pt,3)),K.computeBoundingSphere(),R.push(K);let rt=new Gi(I,d,He.length);rt.instanceMatrix=K.instanceMatrix,rt.boundingSphere=K.boundingSphere,rt.renderOrder=1,E.lm||R.push(rt)}}if(E.nc){let Me=ne(Int16Array,E.nc*6),be=ne(Int8Array,E.nc*3),Ae=new Map;for(let Le=0;Le<E.nc;Le++){let je=Math.floor(Me[Le*6]*Mn/ce)+":"+Math.floor(Me[Le*6+2]*Mn/ce),tt=Ae.get(je);tt||Ae.set(je,tt=[]),tt.push(Le)}for(let Le of Ae.values()){let je=[],tt=[],He=[];for(let K of Le){let[Pt,Jt,rt,xt,It,$t]=[0,1,2,3,4,5].map(Ui=>Me[K*6+Ui]*Mn),ln=be[K*3]/127,Fn=be[K*3+1]/127,Mi=Math.min(be[K*3+2]/127,.34),$n=.18+.55*Math.min(be[K*3+2]/127,.6),cn=.006,St=je.length/3;je.push(Pt,Jt+cn,rt,xt,It+cn,$t,xt+ln*$n,It+cn,$t+Fn*$n,Pt+ln*$n,Jt+cn,rt+Fn*$n,Pt+ln*cn,Jt,rt+Fn*cn,xt+ln*cn,It,$t+Fn*cn,xt+ln*cn,It+Mi,$t+Fn*cn,Pt+ln*cn,Jt+Mi,rt+Fn*cn),tt.push(1,1,0,0,.8,.8,0,0),He.push(St,St+1,St+2,St,St+2,St+3,St+4,St+5,St+6,St+4,St+6,St+7)}let nt=new ct;nt.setAttribute("position",new Be(je,3)),nt.setAttribute("s",new Be(tt,1)),nt.setIndex(He);let lt=new We(nt,p);lt.renderOrder=1,R.push(lt)}}i.add(...R),k=new Map;for(let Me=0;Me<E.nf;Me++){de(Me);let be=Math.min(ee[0].x,ee[1].x,ee[2].x),Ae=Math.max(ee[0].x,ee[1].x,ee[2].x),Le=Math.min(ee[0].z,ee[1].z,ee[2].z),je=Math.max(ee[0].z,ee[1].z,ee[2].z);if(!(Math.min(ee[0].y,ee[1].y,ee[2].y)>24))for(let tt=Math.floor(be/Po);tt<=Math.floor(Ae/Po);tt++)for(let He=Math.floor(Le/Po);He<=Math.floor(je/Po);He++){let nt=(tt+200)*1e3+He+400,lt=k.get(nt);lt||k.set(nt,lt=[]),lt.push(Me)}}U=G},place(C){W=C.FX-.25,P=C.FZ-.25,s.half_.value.set(C.FX,C.FZ),s.vmax.value=C.vmax,s.cieloq.value=C.cieloq??.3;let w=(Q,le,fe)=>{let xe=0;for(let[_e,ce]of[[.45,0],[-.45,0],[0,.45],[0,-.45]])J(Q+_e,le+ce,fe)>fe-.8&&xe++;return xe>=3},T=(Q,le,fe)=>{let xe=1e9,_e=k.get(Z(Q,le));if(_e)for(let ce of _e){de(ce);let[Te,Re,Me]=ee,be=(Re.z-Me.z)*(Te.x-Me.x)+(Me.x-Re.x)*(Te.z-Me.z);if(Math.abs(be)<1e-6)continue;let Ae=((Re.z-Me.z)*(Q-Me.x)+(Me.x-Re.x)*(le-Me.z))/be,Le=((Me.z-Te.z)*(Q-Me.x)+(Te.x-Me.x)*(le-Me.z))/be;if(Ae<0||Le<0||Ae+Le>1)continue;let je=Ae*Te.y+Le*Re.y+(1-Ae-Le)*Me.y;je>fe&&je<xe&&(xe=je)}return xe},G=new F,oe=new F,H=(Q,le,fe,xe,_e,ce)=>{G.set(Q,le,fe),oe.set(xe-Q,_e-le,ce-fe);let Te=oe.length();oe.divideScalar(Te);let Re=new Set;for(let Me=0;Me<Te;Me+=.45){let be=k.get(Z(Q+oe.x*Me,fe+oe.z*Me));if(be)for(let Ae of be){if(Re.has(Ae))continue;Re.add(Ae),de(Ae),ue.origin.copy(G),ue.direction.copy(oe);let Le=ue.intersectTriangle(ee[0],ee[1],ee[2],!1,ae);if(Le&&Le.distanceTo(G)<Te-.3)return!1}}return!0},S=[];for(let Q=0;Q<48;Q++){let le=Q/48*6.2832,fe=Math.sin(le),xe=Math.cos(le);for(let _e=5;_e<66;_e+=.4){let ce=fe*_e,Te=Xi+xe*_e;if(Math.abs(ce)<W+.8&&Math.abs(Te-Xi)<P+.8)continue;let Re=J(ce,Te,30,0);for(let Me=0;Me<8&&Re>-1;Me++){if(Re<(C.vista?.[1]??20)&&(!C.vista||Math.abs(ce)<C.vista[0]&&Math.abs(Te-Xi)<C.vista[2])&&(!_||[0,1,-1].some(be=>[0,1,-1].some(Ae=>_.get(Z(ce+be,Te+Ae))?.some(Le=>Math.abs(Le-Re)<.75))))&&T(ce,Te,Re+.25)>Re+2&&w(ce,Te,Re)&&H(ce,Re+ac,Te,0,1.2,Xi)&&H(ce,Re+ac,Te,2.5,1.2,Xi+5)&&H(ce,Re+ac,Te,-2.5,1.2,Xi-5)){S.push({p:[ce,Re,Te],w:le,r:_e});break}Re=J(ce,Te,Re-.9,0)}}}let E=Q=>Math.abs(Math.sin(Q.w)),Y=(Q,le)=>{let fe=S.filter(xe=>xe.p[1]>.9&&!ne.some(_e=>Math.hypot(_e.p[0]-xe.p[0],_e.p[2]-xe.p[2])<4)).sort((xe,_e)=>le(_e)-le(xe));fe.length&&ne.push({name:Q,p:fe[0].p})},ne=[{name:"Court",p:[0,0,Xi+6]}];Y("Stand",Q=>E(Q)*8-Math.abs(Q.p[1]-3.2)),Y("High up",Q=>Q.p[1]+E(Q)*1.5-Math.abs(Q.p[2]-Xi)*.12),Y("Behind the court",Q=>-E(Q)*8+Math.min(Q.p[1],6)*.4),Y("Opposite side",Q=>Q.p[0]*-Math.sign(ne[1]?.p[0]||1)*.3-Math.abs(Q.p[1]-4)),ge.spots=ne,ge.count=S.length},jump(){if(!V){if(D&&!L(te.y+1.1)){te.copy(D),A=te.y;return}V=!0,z=4.9}},vede(C,w){if(!k)return!0;ue.origin.copy(C),ue.direction.set(w[0]-C.x,w[1]-C.y,w[2]-C.z);let T=ue.direction.length();ue.direction.divideScalar(T);let G=new Set;for(let oe=0;oe<T-.6;oe+=.45){let H=k.get(Z(C.x+ue.direction.x*oe,C.z+ue.direction.z*oe));if(H)for(let S of H){if(G.has(S))continue;G.add(S),de(S);let E=ue.intersectTriangle(ee[0],ee[1],ee[2],!1,ae);if(E&&E.distanceTo(C)<T-.6)return!1}}return!0},metti(C,w,T){V=!1,te.copy(C),A=C.y,ge.yaw=w,ge.pitch=T},go(C){V=!1,D=null;let w=ge.spots[C];if(!w)return;te.set(w.p[0],w.p[1],w.p[2]);let T=-te.x,G=Xi-te.z;ge.yaw=C?Math.atan2(-T,-G):0,ge.pitch=C?-Math.atan2(te.y+ac-.5,Math.hypot(T,G))*.75:.06,A=te.y},update(C,w,T,G){f.ora.value=(f.ora.value+C)%3600;let oe=Math.hypot(w,T),H=(G?5.2:2.7)*Math.min(1,oe),S=0;if(oe>.05){let Y=Math.sin(ge.yaw),ne=Math.cos(ge.yaw),Q=(w*ne-T*Y)/oe,le=(-w*Y-T*ne)/oe,fe=H*C;for(let[xe,_e]of[[Q,le],[Q,0],[0,le]]){let ce=te.x+xe*fe,Te=te.z+_e*fe;if(Math.hypot(xe,_e)<.05||me(te.x,te.z,ce,Te,te.y))continue;let Re=J(ce,Te,te.y);if(!(V?Re<-1e8:Re<te.y-.75)){te.set(ce,V?te.y:Re,Te),S=fe*Math.hypot(xe,_e);break}}}let E=!1;if(V){z-=10*C,te.y+=z*C;let Y=J(te.x,te.z,te.y,.35);z<0&&Y>-1e8&&te.y<=Y?(te.y=Y,V=!1,E=!0):te.y<-3&&(V=!1,D&&te.copy(D)),A=te.y,S=0}else S&&L(te.y)>=5&&(D??=new F).copy(te);return E&&(ge.atterrato=!0),A+=(te.y-A)*(1-Math.exp(-C*11)),ge.bob+=S,S},eye(C){return C.set(te.x,A+ac+Math.sin(ge.bob*4.6)*.012,te.z)}};function L(C){let w=0;for(let T=0;T<8;T++){let G=T*.7854,oe=te.x+Math.sin(G)*.3,H=te.z+Math.cos(G)*.3;!me(te.x,te.z,oe,H,C)&&J(oe,H,C)>-1e8&&w++}return w}let A=0,z=0,V=!1,D=null;return ge}var Cv=["spike_1","spike_2","spike","dig_1","dig","set","spike_far","dig_far","set_far","squeak1","squeak2","squeak3","squeak4","squeak5","room"],tM=Object.fromEntries(Cv.map(n=>[n,fetch(`./snd/${n}.wav?v=34779cb6`).then(e=>{if(!e.ok)throw new Error(n);return e.arrayBuffer()}).catch(()=>null)])),Ee=null,vi,cc,Do,Rv={},sc=0,oc=null,Lu=null,Lv=n=>{let[e,t,i,,r]=n;return r?1.1:Math.min(4.8,.161*e*t*i/(.21*(2*e*i+2*t*(e+i))))};function Pv(n){let e=Ee.sampleRate,t=n?Lv(n):0,i=Math.round(e*(n?t*.95+.3:2.2)),r=Ee.createBuffer(2,i,e);for(let a=0;a<2;a++){let s=r.getChannelData(a),o=0;if(!n){for(let v=0;v<i;v++){let f=v/i;o+=(Math.random()*2-1-o)*(.55-.45*f),s[v]=o*(1-f)**3.2}continue}let[c,l,h,u,d]=n,p=2*(l-1.7)/343;for(let v=0;v<i;v++){let f=v/e;o+=(Math.random()*2-1-o)*(.1+.5*Math.exp(-f*2.6/t)),!(f<(d?.09:p))&&(s[v]=o*Math.exp(-6.9*f/t)*(d?.1:.5)*Math.min(1,(f-(d?.09:p))*30+.15))}let m=(v,f,g)=>{let y=Math.round((v/343+a*g*6e-4)*e),x=f*(1+(a?1:-1)*g*.35),b=Math.round(e*(.004+v*12e-5)),I=0;for(let R=0;R<b&&y+R<i;R++)I+=(Math.random()*2-1-I)*Math.max(.12,.6-v*.004),s[y+R]+=I*x*(1-R/b)};d||m(2*(l-1.7),1.5,0),m(c*.94,d?.9:1.1,-1),m(c*1.04,d?.9:1.1,1),m(2*u,1,.2),m(2*(h-u),.8,-.2),d?m(c*1.35,.5,.6):(m(2*c,.45,1),m(2*Math.hypot(c/2,l),.7,-.6))}return r}var hi=null,Uo=null,hc=!0,Pf=.8,za=null,Fo=null,zo=!1;var Pu=!1,lc=()=>hc&&Pu&&!zo&&!hi?.1:0,Ru=(n,e=.1)=>{Do?.gain.setTargetAtTime(n,Ee.currentTime,e);let t=hc&&Pu&&!zo&&hi;Uo?.brezza.gain.setTargetAtTime(t?hi==="mare"?.03:.045:0,Ee.currentTime,e),Uo?.mare.gain.setTargetAtTime(t&&hi==="mare"?.58:0,Ee.currentTime,e),Uo?.cicale.gain.setTargetAtTime(t&&hi==="brezza"?1:0,Ee.currentTime,e)};function Iv(){let n=Ee.sampleRate*9,e=Ee.createBuffer(2,n,Ee.sampleRate);for(let c=0;c<2;c++){let l=e.getChannelData(c),h=0;for(let u=0;u<n;u++)h+=(Math.random()*2-1-h)*.18,l[u]=h*2;for(let u=0;u<4e3;u++){let d=u/4e3;l[u]=l[u]*d+l[n-4e3+u]*(1-d)}}let t=(c,l)=>{let h=Ee.createBufferSource();return h.buffer=e,h.loop=!0,h.loopEnd=(n-4e3)/Ee.sampleRate,h.playbackRate.value=c,h.start(0,Math.random()*6),h},i=(c,l,h)=>{let u=Ee.createOscillator(),d=Ee.createGain();u.frequency.value=l,d.gain.value=h,u.connect(d).connect(c),u.start()},r=Ee.createGain(),a=Ee.createBiquadFilter();r.gain.value=0,a.type="bandpass",a.frequency.value=420,a.Q.value=.5,i(a.frequency,.11,170),t(.7).connect(a).connect(r).connect(za);let s=Ee.createGain();s.gain.value=0,s.connect(za),[[7.3,.05,900,-.5],[9.1,.042,1300,.45],[11.7,.055,620,0]].forEach(([c,l,h,u])=>{let d=Ee.createGain(),p=Ee.createBiquadFilter(),m=Ee.createStereoPanner(),v=128,f=new Float32Array(v),g=new Float32Array(v);for(let k=0;k<v;k++){let _=k/(v-1),U=_<.38?(_/.38)**2.4:Math.exp(-(_-.38)*4.6)*(1-Math.max(0,_-.9)*10);f[k]=l*Math.max(0,U)+.004,g[k]=h*(.55+.9*U)}p.type="lowpass",m.pan.value=u,d.gain.value=0;let y=Math.ceil(c*Ee.sampleRate),x=Ee.createBuffer(1,y,Ee.sampleRate),b=x.getChannelData(0),I=0;for(let k=0;k<y;k++){let _=k/y*(v-1),U=Math.min(v-2,_|0),W=f[U]+(f[U+1]-f[U])*(_-U),P=Math.min(.6,g[U]/Ee.sampleRate*6.28);I+=(Math.random()*2-1-I)*P,b[k]=I*W*3.2}let R=Ee.createBufferSource();R.buffer=x,R.loop=!0,d.gain.value=1,p.frequency.value=5200,R.connect(p).connect(d).connect(m).connect(s),R.start(0,Math.random()*c)});{let l=Math.ceil(6.7*Ee.sampleRate),h=Ee.createBuffer(1,l,Ee.sampleRate),u=h.getChannelData(0),d=Ee.createStereoPanner(),p=0,m=0,v=0,f=0;for(let y=0;y<l;y++)f--<=0&&(f=Math.round(Ee.sampleRate*(.07+Math.random()*.17)),v=.25+Math.random()*Math.random()*1.2),v*=.99955,p+=(Math.random()*2-1-p)*.13,m+=(p-m)*.02,u[y]=(p-m)*v*.045*Math.min(1,y/3e3,(l-y)/3e3);let g=Ee.createBufferSource();g.buffer=h,g.loop=!0,d.pan.value=-.6,g.connect(d).connect(s),g.start()}let o=Ee.createGain();return o.gain.value=0,o.connect(za),[[8.3,5200,96,-.7],[11.9,4600,83,.65]].forEach(([c,l,h,u])=>{let d=Math.ceil(c*Ee.sampleRate),p=Ee.createBuffer(1,d,Ee.sampleRate),m=p.getChannelData(0),v=0;for(let b=0;b<d;b++){let I=b/Ee.sampleRate,R=b/d,k=Math.sin(Math.PI*Math.min(1,R*1.25))**.6*(R<.8?1:0);v+=h*(1+.03*Math.sin(I*2.1))/Ee.sampleRate;let _=v%1;m[b]=(Math.random()*2-1)*Math.exp(-_*4.2)*k*(.8+.2*Math.sin(I*5.3))}let f=Ee.createBufferSource(),g=Ee.createBiquadFilter(),y=Ee.createGain(),x=Ee.createStereoPanner();f.buffer=p,f.loop=!0,g.type="bandpass",g.frequency.value=l,g.Q.value=5,y.gain.value=.02,x.pan.value=u,f.connect(g).connect(y).connect(x).connect(o),f.start(0,Math.random()*c)}),{brezza:r,mare:s,cicale:o}}var Bt={get on(){return hc},set on(n){hc=n,Ru(lc())},set sand(n){hi=n||null,!(!Ee||!vi)&&(hi&&!Uo&&(Uo=Iv()),hi&&Iu(["sabbia"]),Ru(lc()))},get sand(){return hi},get room(){return Do?Do.gain.value:null},get state(){return Ee?.state},set live(n){Pu=n,Ee&&(n&&Ee.resume().catch(()=>{}),Ru(lc(),n?.4:.18))},sleep(){Ee?.suspend()},get vol(){return Pf},set vol(n){Pf=n,za?.gain.setTargetAtTime(n/.8,Ee.currentTime,.03)},set space(n){oc=n,sc=n?n[4]?n[5]??.7:.5:0,!(!Ee||!Fo)&&(Lu.buffer=Pv(n),zo||Fo.gain.setTargetAtTime(sc,Ee.currentTime,.1))},get space(){return oc&&{size:oc,rt:Lv(oc)}},set zone(n){zo!==n&&(zo=n,!(!Ee||!vi)&&(Ru(lc(),n?.5:.25),Fo.gain.setTargetAtTime(n?Math.max(.55,sc*1.35):sc,Ee.currentTime,.2)))}},nM=()=>{try{navigator.audioSession&&navigator.audioSession.type!=="playback"&&(navigator.audioSession.type="playback")}catch{}};for(let n of["pointerup","touchend","click","keydown"])addEventListener(n,()=>{Ee?Pu&&Ee.state!=="running"&&Ee.resume().catch(()=>{}):No()},{capture:!0,passive:!0});function No(){nM();try{Ee=Ee||new AudioContext,Ee.resume().catch(()=>{})}catch{return}if(vi)return;let n=Ee.createDynamicsCompressor();n.threshold.value=-9,n.ratio.value=6,n.attack.value=.001,n.release.value=.14,za=Ee.createGain(),za.gain.value=Pf/.8,n.connect(za).connect(Ee.destination),vi=Ee.createGain(),vi.connect(n),cc=Ee.createBuffer(1,Ee.sampleRate,Ee.sampleRate);let e=cc.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;Lu=Ee.createConvolver(),Lu.buffer=Pv(oc),Fo=Ee.createGain(),Fo.gain.value=zo?.55:sc,vi.connect(Fo).connect(Lu).connect(n),hi&&(Uo=Iv(),Iu(["sabbia"]));for(let t of Cv)tM[t].then(i=>i&&Ee.decodeAudioData(i.slice(0))).then(i=>{if(i&&(Rv[t]=i,t==="room")){let r=Ee.createBufferSource();Do=Ee.createGain(),Do.gain.value=lc(),r.buffer=i,r.loop=!0,r.connect(Do).connect(za),r.start()}}).catch(()=>{})}var Ir=()=>Ee&&vi&&hc,Dv={sabbia:1,terra:.72,pietra:1.1,legno:.9,metallo:1.5,erba:1.15},Uv={},Cf=new Set,Av=null;function Iu(n){if(Ee){for(let e of n)if(!Cf.has(e)){Cf.add(e);for(let t=1;t<=4;t++)fetch(`./snd/step_${e}${t}.wav?v=34779cb6`).then(i=>{if(!i.ok)throw new Error(e);return i.arrayBuffer()}).then(i=>Ee.decodeAudioData(i)).then(i=>(Uv[e]??=[]).push(i)).catch(()=>Cf.delete(e))}}}function iM(n,e){let t=n==="tappeto",i=t?"pietra":n,r=Uv[i];if(!r?.length){Iu([i]);return}let a=r[Math.random()*r.length|0];a===Av&&(a=r[(r.indexOf(a)+1)%r.length]),Av=a;let s=Ee.createBufferSource(),o=Ee.createGain(),c=Ee.createStereoPanner();s.buffer=a,s.playbackRate.value=.94+Math.random()*.12,o.gain.value=.36*e*Dv[i]*(.85+Math.random()*.3)*(t?.7:1),c.pan.value=(Math.random()-.5)*.44;let l=s.connect(o);if(t){let h=Ee.createBiquadFilter();h.type="lowpass",h.frequency.value=900,l=l.connect(h)}l.connect(c).connect(vi),s.start()}var Rf={},rM=n=>{let e=Rv[n];if(!e||!hi)return e;if(Rf[n])return Rf[n];let t=e.sampleRate,i=e.getChannelData(0),r=Math.round(t*.004),a=0,s=0;for(let l=0;l+r<Math.min(i.length,t*.3);l+=r){let h=0;for(let u=0;u<r;u++)h+=i[l+u]*i[l+u];h>s&&(s=h,a=l)}let o=Math.min(i.length,a+Math.round(t*.42)),c=Ee.createBuffer(e.numberOfChannels,o,t);for(let l=0;l<e.numberOfChannels;l++){let h=e.getChannelData(l),u=c.getChannelData(l),d=0;for(let p=0;p<o;p++){let m=(p-a)/t-.03,v=m<=0?1:Math.exp(-m/.04);d+=(h[p]-d)*(m<=0?1:Math.max(.1,.55*Math.exp(-m/.09))),u[p]=d*v*1.12}}return Rf[n]=c};function aM(n,e,t,i){let r=Ee.currentTime,a=Ee.createBufferSource(),s=Ee.createBiquadFilter(),o=Ee.createBiquadFilter(),c=Ee.createGain(),l=Ee.createStereoPanner();a.buffer=cc,a.loop=!0,s.type="lowpass",s.frequency.setValueAtTime(e,r),s.frequency.exponentialRampToValueAtTime(e*.35,r+t),o.type="highpass",o.frequency.value=180,l.pan.value=i,c.gain.setValueAtTime(1e-4,r),c.gain.exponentialRampToValueAtTime(n,r+t*.18);for(let h=1;h<6;h++)c.gain.linearRampToValueAtTime(n*(1-h/6)*(.45+Math.random()*.7)+1e-4,r+t*(.18+.8*h/6));a.connect(s).connect(o).connect(c).connect(l).connect(vi),a.start(r,Math.random()*.8),a.stop(r+t+.05)}function xs(n,e,{rate:t=1,pan:i=0,cut:r=0,fix:a=0}={}){let s=rM(n);if(!s)return!1;let o=Ee.createBufferSource(),c=Ee.createGain(),l=Ee.createStereoPanner();o.buffer=s,o.playbackRate.value=a?t:t*(.96+Math.random()*.08),c.gain.value=e*(.92+Math.random()*.16),l.pan.value=i;let h=o.connect(c);if(r){let u=Ee.createBiquadFilter();u.type="lowpass",u.frequency.value=r,h=h.connect(u)}return h.connect(l).connect(vi),o.start(),!0}function Io(n,e,t,i){let r=Ee.currentTime,a=Ee.createOscillator(),s=Ee.createGain();a.frequency.setValueAtTime(n,r),a.frequency.exponentialRampToValueAtTime(e,r+i),s.gain.setValueAtTime(1e-4,r),s.gain.exponentialRampToValueAtTime(t,r+.004),s.gain.exponentialRampToValueAtTime(1e-4,r+i),a.connect(s).connect(vi),a.start(r),a.stop(r+i+.05)}function Lf(n,e,t,i){let r=Ee.currentTime,a=Ee.createBufferSource(),s=Ee.createBiquadFilter(),o=Ee.createGain();a.buffer=cc,a.loop=!0,s.type="bandpass",s.Q.value=1,s.frequency.setValueAtTime(n,r),s.frequency.exponentialRampToValueAtTime(e,r+i),o.gain.setValueAtTime(1e-4,r),o.gain.exponentialRampToValueAtTime(t,r+i),o.gain.exponentialRampToValueAtTime(1e-4,r+i+.05),a.connect(s).connect(o).connect(vi),a.start(r),a.stop(r+i+.1)}function Ev(n){let e=Ee.currentTime,t=Ee.createBufferSource(),i=Ee.createBiquadFilter(),r=Ee.createGain();t.buffer=cc,t.loop=!0,i.type="lowpass",i.Q.value=.7,i.frequency.setValueAtTime(1500,e),i.frequency.exponentialRampToValueAtTime(140,e+.42),r.gain.setValueAtTime(1e-4,e),r.gain.exponentialRampToValueAtTime(n+.001,e+.045),r.gain.exponentialRampToValueAtTime(1e-4,e+.48),t.connect(i).connect(r).connect(vi),t.start(e),t.stop(e+.5)}var kt={hit(n,e,t){if(!Ir())return;if(!t){xs(n+"_far",(n==="spike"?.62:.4)*(.45+.6*e)*(hi?.86:1),{cut:hi?e<.6?1900:4200:e<.6?2200:0});return}let i=n==="spike"?["spike_1","spike_2","spike"]:n==="dig"?["dig_1","dig"]:["set"],r=i.length-1,a=n==="spike"?(e-.24)/.8:(e-.3)/.6,s=Math.max(0,Math.min(1,a))*r,o=Math.min(Math.floor(s),r-1),c=s-o,l=n==="spike"?.95+.07*e:1;if(!r)xs("set",.55+.35*e);else{let u=.97+Math.random()*.06;c<.98&&xs(i[o],.84*Math.cos(c*Math.PI/2),{rate:l*u,fix:1}),c>.02&&xs(i[o+1],.84*Math.sin(c*Math.PI/2),{rate:l*u,fix:1})}let h=Math.max(0,Math.min(1.1,e));n==="spike"?Io(120,38,.42*h*h,.12+.16*h):n==="dig"&&Io(100,40,.32*h*h,.22),n!=="set"&&e>.55&&Ev((e-.55)*(n==="spike"?.6:.34))},bounce(n){if(Ir()&&hi){Io(90,42,.34*n,.1),aM(.2*n,1500,.16,0);return}Ir()&&xs("dig_far",.5*n,{rate:.82,cut:1800})},step(n,e,t){if(Ir()){if(hi&&(!t||t==="campo")&&(t="sabbia"),t&&t!=="campo"){iM(t,n*(e?1:.34));return}Io(85,48,(e?.1:.03)*n,.06),Math.random()<.24*n&&xs("squeak"+(1+Math.floor(Math.random()*5)),(e?.2:.09)*n,{rate:.92+Math.random()*.2,pan:(Math.random()-.5)*.5})}},passi(){Iu(Object.keys(Dv))},note(n,e=.07){if(!Ir())return;let t=[0,2,4,7,9],i=Math.min(n,14),r=392*2**((t[i%5]+12*Math.floor(i/5))/12),a=Ee.currentTime+.012;[[1,1,.34],[2.76,.28,.12]].forEach(([s,o,c])=>{let l=Ee.createOscillator(),h=Ee.createGain();l.frequency.value=r*s,h.gain.setValueAtTime(1e-4,a),h.gain.exponentialRampToValueAtTime(e*o,a+.004),h.gain.exponentialRampToValueAtTime(1e-4,a+c),l.connect(h).connect(vi),l.start(a),l.stop(a+c+.05)})},fanfare(){[0,2,4,5,7].forEach((n,e)=>setTimeout(()=>this.note(n+3,.11),e*110))},heart(){Ir()&&(Io(62,40,.3,.16),setTimeout(()=>Ir()&&Io(54,38,.2,.16),190))},net(n){Ir()&&(Lf(1400,380,.3*n,.05),Ev(.26*n),xs("dig_far",.42*n,{rate:.7,cut:900}))},crowd(){},swing(){Ir()&&Lf(500,1200,.12,.12)},rush(n){Ir()&&Lf(260,1500,.17,n)}};var ui={drive:{name:"Power spike",how:"Charge fully, then release",key:"Hold, then release",val:1,dip:.2,side:0,spin:20,near:0,speed:1},topspin:{name:"Topspin",how:"Release with a flick down",key:"Release with a flick down, or hold \u2193",val:1.5,dip:1.35,side:0,spin:38,near:.1,speed:.96},cut:{name:"Cut shot",how:"Release with a flick sideways",key:"Release with a flick sideways, or hold \u2190 \u2192",val:1.7,dip:.45,side:11,spin:32,near:.25,speed:.82},roll:{name:"Roll shot",how:"Release with a flick up",key:"Release with a flick up, or hold \u2191",val:1.35,dip:.35,side:0,spin:17,near:-.45,time:1.12},tip:{name:"Tip",how:"Quick tap, no charge",key:"Quick click, no charge",val:1.2,dip:0,side:0,spin:1.4,near:.75,time:.92}},$i=[{name:"Pepper",k:1,sub:"In pairs, no net: spike, dig, set"},{name:"Over the net",k:1.5,sub:"Jump attacks. Every three kills win back a ball"},{name:"Blind ball",k:2,sub:"A curtain covers the net: you hear your partner, the ball appears over the top"}],sM={"#":{pts:100,name:"Perfect"},"+":{pts:60,name:"Positive"},"-":{pts:25,name:"Poor"},"=":{pts:0,name:"Error"}},Fv={A:"Attack",E:"Set",D:"Dig"},Df=6,jt={rally:n=>({t:`A ${n}-touch rally`,v:e=>e.bestRally,n}),shot:(n,e,t)=>({t:`${e} perfect ${t}`,v:i=>i.shots[n]||0,n:e}),att:n=>({t:`${n} perfect attacks`,v:e=>e.tot.A["#"],n}),pts:n=>({t:`${n.toLocaleString("en-US")} points`,v:e=>e.pts,n}),combo:(n,e)=>({t:e>1?`${n}, ${e} times`:n,v:t=>t.combos[n]||0,n:e}),zone:n=>({t:n>1?`${n} touches in the zone`:"Enter the zone",v:e=>e.zoneBest,n}),hard:(n,e)=>({t:`${n} perfect digs over ${e} km/h`,v:t=>t.digs.filter(i=>i>=e).length,n}),pos:(n,e,t)=>({t:`${Fv[n]} rated + or better, ${e}% (min. ${t})`,v:i=>Na(i,n)>=t?Math.round(100*(i.tot[n]["#"]+i.tot[n]["+"])/Na(i,n)):0,n:e}),eff:(n,e)=>({t:`Attack efficiency ${n}% (min. ${e})`,v:t=>Na(t,"A")>=e?Bv(t,"A"):0,n})},tn=[{name:"Rookie",goals:[jt.rally(6),jt.att(3),jt.shot("tip",1,"tip")],pool:{drive:1}},{name:"Club",goals:[jt.rally(12),jt.shot("roll",2,"roll shots"),jt.pos("D",60,5)],pool:{drive:4,tip:1}},{name:"District",goals:[jt.rally(15),jt.shot("topspin",3,"topspins"),jt.combo("Counterattack",1)],pool:{drive:4,tip:1,roll:1}},{name:"Regional",goals:[jt.shot("cut",3,"cut shots"),jt.combo("Change of pace",2),jt.pts(2e4)],pool:{drive:4,tip:1,roll:1,topspin:1}},{name:"National",goals:[jt.zone(1),jt.combo("Full repertoire",1),jt.rally(24)],pool:{drive:4,tip:1,roll:1,topspin:2}},{name:"Challenger",goals:[jt.hard(5,48),jt.combo("Perfect cycle",3),jt.pts(6e4)],pool:{drive:4,tip:1,roll:1,topspin:2,cut:1}},{name:"Pro",goals:[jt.zone(12),jt.eff(60,10),jt.rally(36)],pool:{drive:4,tip:2,roll:1,topspin:2,cut:2}},{name:"Elite",goals:[jt.combo("Counterattack",5),jt.rally(50),jt.pts(15e4)],pool:{drive:4,tip:2,roll:1,topspin:3,cut:2}},{name:"World class",goals:[jt.zone(24),jt.hard(10,56),jt.rally(75)],pool:{drive:4,tip:2,roll:2,topspin:3,cut:3}}],zv=n=>n/(tn.length-1);function Nv(n,e=Math.random){let t=0;for(let r in n)t+=n[r];let i=e()*t;for(let r in n)if(i-=n[r],i<=0)return r;return"drive"}var Na=(n,e)=>Object.values(n.tot[e]).reduce((t,i)=>t+i,0),Bv=(n,e)=>{let t=Na(n,e);return t?Math.round(100*(n.tot[e]["#"]-n.tot[e]["="])/t):0},If=()=>({"#":0,"+":0,"-":0,"=":0}),Uu=(n,e=0,t="palestra")=>({cat:n,mode:e,place:t,k:$i[e].k,kills:0,balls:3,pts:0,rally:0,bestRally:0,rallies:[],hash:0,zone:0,zoneBest:0,clean:0,top:0,code:[],shots:{},last:[],combos:{},digs:[],tot:{A:If(),E:If(),D:If()},prev:null}),uc=n=>Math.min(5,1+Math.floor(n.rally/6))*(n.zone?2:1);function Ov(n,e){let t=uc(n),i={tags:[],zoneOn:!1,zoneOff:!1};n.rally++,n.bestRally=Math.max(n.bestRally,n.rally),n.tot[e.skill][e.grade]++,n.code.push(e.skill+e.grade),e.clean&&n.clean++;let r=sM[e.grade].pts*(e.clean?1.5:1),a=(s,o)=>{n.combos[s]=(n.combos[s]||0)+1,i.tags.push(s),r+=o};if(e.skill==="A"){let s=ui[e.shot],o=n.last.slice(-4),c=n.last.at(-1)===e.shot&&n.last.at(-2)===e.shot;r*=s.val+(e.shot==="drive"?1.2:.5)*(s.time?0:e.p),r*=c?.5:1+.25*(new Set([...o,e.shot]).size-1),i.same=c,n.last.push(e.shot),n.last.length>5&&n.last.shift(),n.top=Math.max(n.top,e.kmh),e.grade==="#"&&(n.shots[e.shot]=(n.shots[e.shot]||0)+1,n.prev?.skill==="D"&&n.prev.grade==="#"&&n.prev.hard&&a("Counterattack",400),s.time&&["drive","topspin"].includes(n.last.at(-2))&&n.fast&&a("Change of pace",350),n.last.length===5&&new Set(n.last).size===5&&(a("Full repertoire",1500),n.last.length=0)),n.fast=!s.time&&e.p>.7}else e.skill==="D"&&(r*=e.his==="drive"?.8+Math.max(0,e.caught-30)/40:ui[e.his].val,e.hard=e.caught>=48||e.his==="topspin"||e.his==="cut",e.grade==="#"&&n.digs.push(e.caught));return e.grade==="#"?(n.hash++,n.zone?(n.zone++,n.zoneBest=Math.max(n.zoneBest,n.zone)):n.hash>=Df&&(n.zone=1,n.zoneBest=Math.max(1,n.zoneBest),i.zoneOn=!0),n.hash%3===0&&!i.zoneOn&&a("Perfect cycle",300)):(n.hash=0,n.zone&&(n.zone=0,i.zoneOff=!0)),n.prev=e,i.pts=Math.round(r*n.k/5)*5*t,i.mult=t,n.pts+=i.pts,i.next=uc(n),i}function kv(n){n.kills++;let e=uc(n),t=Math.round(400*n.k/5)*5*e,i=n.kills%3===0&&n.balls<3;return i&&n.balls++,n.pts+=t,n.prev=null,{pts:t,back:i,left:3-n.kills%3}}function Vv(n,e){return n.tot[e]["="]++,n.code.push(e+"="),n.rallies.push(n.rally),n.rally=0,n.hash=0,n.zone=0,n.prev=null,n.fast=!1,n.last.length=0,n.balls--,n.balls}function Gv(n){let e=["A","E","D"].reduce((l,h)=>l+Na(n,h),0),t=["A","E","D"].reduce((l,h)=>l+n.tot[h]["#"],0),i=["A","E","D"].reduce((l,h)=>l+n.tot[h]["+"],0),r=e?(t+.55*i)/e:0,a=Math.min(1,n.bestRally/45),s=Math.min(1,Object.values(n.combos).reduce((l,h)=>l+h,0)/12),o=Math.min(1,e/12),c=Math.max(3,Math.min(10,3+o*(3.4*r+1.2)+1.7*a+.7*s));return{touches:e,vote:Math.round(c*2)/2,rows:["A","E","D"].map(l=>({s:l,name:Fv[l],n:Na(n,l),h:n.tot[l]["#"],pos:Na(n,l)?Math.round(100*(n.tot[l]["#"]+n.tot[l]["+"])/Na(n,l)):0,err:n.tot[l]["="],eff:Bv(n,l)}))}}var Uf=n=>n>=9.5?"Off the charts":n>=8.5?"Match winner":n>=7.5?"Among the best":n>=6.5?"Solid performance":n>=6?"Good enough":n>=5?"Room to grow":"Rough day",Du=n=>n>=100?3:n>=30?2:n>=8?1:0,Hv=[8,30,100],Wv="mia-intl-1",oM=()=>({cat:0,sel:0,goals:tn.map(()=>[0,0,0]),best:0,bestRally:0,total:0,shots:{},runs:0,vol:80,seen:0,mode:0,place:"riviera-sunset",ball:"riviera",tre:!0}),dc=!1;function qv(){let n=oM();if(dc)return n;try{let e=JSON.parse(localStorage.getItem(Wv)||"null");e?n={...n,...e,goals:tn.map((t,i)=>e.goals?.[i]||[0,0,0])}:n.bestRally=0}catch{}return n}function oa(n){if(!dc)try{localStorage.setItem(Wv,JSON.stringify(n))}catch{}}function jv(n,e){let t={goals:[],record:e.pts>n.best&&n.best>0,rallyRecord:e.bestRally>n.bestRally&&n.bestRally>0,promo:null,stars:[]};tn[e.cat].goals.forEach((i,r)=>{!n.goals[e.cat][r]&&i.v(e)>=i.n&&(n.goals[e.cat][r]=1,t.goals.push(r))}),n.best=Math.max(n.best,e.pts),n.bestRally=Math.max(n.bestRally,e.bestRally),n.total+=e.pts,n.runs++;for(let i in e.shots){let r=Du(n.shots[i]||0);n.shots[i]=(n.shots[i]||0)+e.shots[i],Du(n.shots[i])>r&&t.stars.push(i)}return e.cat===n.cat&&n.goals[e.cat].every(Boolean)&&n.cat<tn.length-1&&(n.cat++,n.sel=n.cat,t.promo=tn[n.cat].name),oa(n),t}var lM="MIA!";var Xv=location.host+location.pathname.replace(/\/(index\.html)?$/,""),ie=n=>document.getElementById(n),Ri=n=>Math.round(n).toLocaleString("en-US"),_s=(n,e,t)=>Math.max(e,Math.min(t,n)),Ms={"#":"#3dffa0","+":"#ffffff","-":"#ffb84d","=":"#ff5470"},$v={"#":"g","+":"p","-":"m","=":"e"},Vn=matchMedia("(pointer:coarse)").matches,Yv='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18"/><path d="M20 20C16 12 17 6 22 2M20 20c9-1 14 3 17 7M20 20c-5 7-11 10-17 8M11 5c-2 6-1 11 2 15M35 11c-6-1-11 0-15 3M25 37c2-5 1-10-2-14"/></svg>',Zv={drive:"M8 14 L112 52",topspin:"M8 20 C48 2 88 6 110 54",cut:"M8 32 C50 34 84 30 112 8",roll:"M8 32 C36 -6 84 -4 112 52",tip:"M8 22 C24 4 46 8 62 52"},cM=["palestra","riviera-day","riviera-sunset","riviera-night"],Kv=cM,Ba=[{id:"riviera-sunset",name:"Golden Hour",sub:"Riviera Beach",img:"menu/sunset.webp",on:1},{id:"riviera-day",name:"High Noon",sub:"Riviera Beach",img:"menu/day.webp",on:1},{id:"riviera-night",name:"Night Lights",sub:"Riviera Beach",img:"menu/night.webp",on:1},{id:"palestra",name:"Training Hall",sub:"Indoors, on hardwood",img:"menu/hall.webp",on:1}],Ff=[{id:"riviera",name:"Riviera",sub:"Ten panels"},{id:"adria",name:"Adria",sub:"Pinwheel"},{id:"tramonto",name:"Tramonto",sub:"Eighteen panels"}].map(n=>({...n,img:n.id+".webp",on:1})),hM=n=>`<svg class="ct${n?" be":""}" viewBox="0 0 200 110" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path class="fl" d="M52 40H148L196 108H4Z"/><path d="M52 40H148L196 108H4ZM40 57H160M30 71H170M18 88H182"/><path class="nt" d="M26 30H174V50H26ZM26 30V71M174 30V71M50 30V50M75 30V50M100 30V50M125 30V50M150 30V50M26 40H174"/></svg>`;function Jv({save:n,go:e,resume:t,pause:i,audio:r,toggles:a,onCat:s,onPick:o,onVisit:c,duel:l}){let h=ie("aim"),u=h.getContext("2d"),d=Math.min(2,devicePixelRatio||1),p=null,m=0,v=0,f=0,g=null,y=0,x="",b=()=>{f=Math.min(innerWidth,innerHeight)*(innerWidth<innerHeight?.31:.22),h.width=h.height=f*4*d,h.style.width=h.style.height=f*4+"px"};b(),addEventListener("resize",b);function I(M,N,B,q,he=0){u.strokeStyle=B;for(let[ve,ye]of he?[[5.2,.1],[3,.18],[1.8,.3],[1,1]]:[[1,1]])u.globalAlpha=q*(ve===1?1:ye*he),u.lineWidth=N*ve,u.beginPath(),u.arc(0,0,M,0,6.2832),u.stroke();u.globalAlpha=1}let R=0;function k(M,N){u.setTransform(d,0,0,d,0,0),u.clearRect(0,0,f*4,f*4);let B=!1,q=f*.5;if(M){B=!0,h.style.transform=`translate(${M.x-f*2}px,${M.y-f*2}px)`,u.translate(f*2,f*2);let he=M.left,ve=Math.abs(he)<=M.win,ye=ve?1:he>0?_s(1-(he-M.win)/.34,0,1)**1.6*.75:0,Ce=!ve&&he<0,ze=(at,$e,pt)=>Math.round(at+($e-at)*pt),Pe=Ce?Ms["-"]:`rgb(${ze(255,61,ye)},255,${ze(255,160,ye)})`,Ve=1+Math.max(0,he)*2.2-(he<0?Math.min(.12,-he):0);if(ve){let at=1-Math.abs(he)/M.win*.45,$e=u.createRadialGradient(0,0,0,0,0,q*1.7);$e.addColorStop(0,"rgba(61,255,160,0)"),$e.addColorStop(.4,`rgba(61,255,160,${.05*at})`),$e.addColorStop(.6,`rgba(61,255,160,${.38*at})`),$e.addColorStop(1,"rgba(61,255,160,0)"),u.fillStyle=$e,u.beginPath(),u.arc(0,0,q*1.7,0,6.2832),u.fill()}I(q,ve?5:2,ve?Ms["#"]:"#fff",ve?1:.62,ve?1:.35),u.strokeStyle=ve?Ms["#"]:"#fff",u.lineWidth=ve?6:3,u.lineCap="round";let Oe=ve?q*1.17:q*1.3-q*.1*ye;u.globalAlpha=ve?1:.35+.5*ye;for(let at=0;at<4;at++){let $e=at*1.5708+.7854;u.beginPath(),u.arc(0,0,Oe,$e-.2,$e+.2),u.stroke()}u.globalAlpha=1,(Ve>1.01||Ce)&&I(q*Ve,2.5+4*ye,Pe,_s((.8-he)*5,0,1),.5+.5*ye),ve&&(B="go")}if(g){g.t+=N;let he=g.t/.42;he>=1?g=null:M||(h.style.transform=`translate(${g.x-f*2}px,${g.y-f*2}px)`,u.translate(f*2,f*2),B=!0,I(q*(1+.75*(1-(1-he)**3)),7*(1-he)+1,g.c,(1-he)**1.5,g.g))}h.style.opacity=B?1:0,R+=((B==="go"?1:0)-R)*(1-Math.exp(-N*(B==="go"?40:7))),ie("edge").style.opacity=R*.85,document.body.classList.toggle("now",B==="go"),m!==v&&(m+=(v-m)*(1-Math.exp(-N*11)),Math.abs(v-m)<3&&(m=v),ie("pts").textContent=Ri(m)),y>0&&!ue&&(y-=N)<=0&&ie("judge").classList.remove("on")}let _=(M,N)=>{M.classList.remove(N),M.offsetWidth,M.classList.add(N)};function U(){let M=uc(p);ie("mult").textContent="\xD7"+M,ie("mult").className=M>1?"up":"",ie("rally").textContent=p.rally,ie("left").innerHTML=[0,1,2].map(he=>`<i class="${he<p.balls?"":"off"}">${Yv}</i>`).join(""),ie("left").setAttribute("aria-label",`Balls left: ${p.balls}`),ie("flow").style.setProperty("--k",p.zone?1:Math.min(1,p.hash/Df));let N=tn[p.cat].goals,B=N.findIndex((he,ve)=>!n.goals[p.cat][ve]&&he.v(p)<he.n),q=N[B];ie("goal").hidden=!q,q&&(ie("gname").textContent=q.t,ie("gbar").style.transform=`scaleX(${_s(q.v(p)/q.n,0,1)})`)}function W(M){let N=ie("strip"),B=document.createElement("b");for(B.className=$v[M[1]]+" in",B.textContent=M,N.append(B);N.children.length>(innerWidth<1e3?8:14);)N.firstChild.remove()}let P=document.title,j=M=>M==="Opponent"?"Your opponent":M,$=0;function Z(M,N){let B=ie("dpres");B.hidden=!1,[M.seat,1-M.seat].forEach((q,he)=>{let ve=B.children[he],ye=M.on[q],Ce=ye&&M.ready[q];ve.className=Ce?"ok":ye?"on":"",ve.children[1].textContent=N[he],ve.children[2].textContent=Ce?q?"Accepted":"Ready":ye?he?q?"About to accept":"Away from the page":q?"Your move":"Getting your court ready":q?"Not here yet":"Away from the page"})}let ee=[],re=["You","Opponent"],ue="",ae=null,de=M=>[Ba.find(N=>N.id===M.place)?.name,$i[M.mode].name.toLowerCase(),M.tre?"three touches":"one touch each"].join(", ");function se(){let{mine:M,his:N,names:B}=ae,q=(ye,Ce)=>{let ze=ye?+Ce(ye):NaN;return Number.isFinite(ze)?Ri(Math.max(0,Math.min(999,ze))):"\u2013"},he=[["Perfect attacks",ye=>ye.tot?.A?.["#"]],["Perfect sets",ye=>ye.tot?.E?.["#"]],["Perfect digs",ye=>ye.tot?.D?.["#"]],["Errors",ye=>(ye.tot?.A?.["="]||0)+(ye.tot?.E?.["="]||0)+(ye.tot?.D?.["="]||0)],["Hardest hit, km/h",ye=>ye.top]];ie("erows").innerHTML="<tr><th></th><th></th><th></th></tr>"+he.map(([ye,Ce])=>`<tr><th>${ye}</th><td>${q(M,Ce)}</td><td>${q(N,Ce)}</td></tr>`).join("");let ve=ie("erows").querySelectorAll("tr:first-child th");ve[1].textContent=B[0],ve[2].textContent=B[1]}function X(){ie("dmodi").innerHTML=$i.map((N,B)=>`<button data-v="${B}" aria-pressed="${n.mode===B}">${N.name}</button>`).join(""),ie("dtocchi").innerHTML=[["1","Three a side","Dig, set and spike are all yours"],["0","One each","One touch for you, one for them"]].map(([N,B,q])=>`<button data-v="${N}" aria-pressed="${String(+!!n.tre)===N}"><b>${B}</b><small>${q}</small></button>`).join(""),ie("dv").textContent=`Court: ${Ba.find(N=>N.id===n.place)?.name}. Ball: ${Ff.find(N=>N.id===n.ball)?.name}`;let M=(N,B)=>N.parentNode.querySelectorAll("button").forEach(q=>q.setAttribute("aria-pressed",q===N));ie("dmodi").querySelectorAll("button").forEach(N=>N.onclick=async()=>{M(N),await o("mode",+N.dataset.v),ie("modes").querySelectorAll("button").forEach(B=>B.setAttribute("aria-pressed",+B.dataset.id===n.mode)),l.change()}),ie("dtocchi").querySelectorAll("button").forEach(N=>N.onclick=()=>{M(N),n.tre=N.dataset.v==="1",l.change()})}let J="";async function me(){if(Vn&&navigator.share)try{await navigator.share({title:"MIA!",text:`${n.nome||"A friend"} challenges you to MIA! Answer this ball:`,url:J});return}catch(M){if(M.name==="AbortError")return}try{await navigator.clipboard.writeText(J),ie("dok").textContent="Link copied"}catch{ie("dlink").select()}}ie("davv").onclick=async()=>{let M="";try{M=await Notification.requestPermission()}catch{}ie("davv").hidden=!0,M==="granted"&&(ie("dn").textContent="Done. Feel free to switch tabs, you will be notified when they accept.")},ie("duel").onclick=()=>te.duel({}),ie("dx").onclick=()=>l.leave(),ie("dnome").oninput=M=>{n.nome=M.target.value.replace(/[^\p{L}\p{N} .'_-]/gu,"").slice(0,14),s()},ie("dok").onclick=()=>{let M=ie("sfida"),N=M.dataset.st;if(N==="arriva")M.dataset.st="pronto",ie("dok").disabled=!0,ie("dok").textContent="Setting up the court\u2026",l.accept();else if(N==="scegli"){if(!l.can){ie("dn").textContent="Live challenges are switched off in this private preview. Training works in full.";return}M.dataset.st="attesa",J=l.open({}),ie("dlink").value=J,ie("dt").textContent="Invite ready",ie("dok").textContent=Vn&&navigator.share?"Send the invite":"Copy the link",ie("dn").textContent="Opening the room\u2026",ie("davv").hidden=Vn||window.Notification?.permission!=="default"}else N==="attesa"&&me()};let te={play(M){$n(),document.body.classList.remove("vs"),p=M,m=v=0,ie("pts").textContent="0",ie("strip").innerHTML="",ie("rcat").textContent=tn[M.cat].name,ee=tn[M.cat].goals.map((N,B)=>!!n.goals[M.cat][B]),document.body.className="play"+(M.vs?" vs":"")+(Vn&&n.runs<3?" guide":""),te.clear(),U()},cue(M,N=""){x!==M+N&&(x=M+N,ie("act").innerHTML=M?`${M}${N?` <span>${N}</span>`:""}`:"")},clear(){ie("judge").classList.remove("on"),y=0},say(M,N,B,q=1.15){let he=ie("judge");he.style.setProperty("--c",Ms[M]||"#fff"),he.innerHTML=`<strong>${N}</strong><small>${B}</small>`,_(he,"on"),y=q},touch(M,N,B){B.skill==="A"&&document.body.classList.remove("guide"),U(),W(B.skill+B.grade),v=M.pts,_(ie("pts"),"hit");let q=B.skill==="A"?ui[B.shot].name:{E:"Set",D:"Dig"}[B.skill],he=B.clean?"clean":B.grade==="#"?"perfect":B.grade==="+"?B.early?"slightly early":"slightly late":B.early?"too early":"too late",ve=N.zoneOn?"In the zone":N.tags.at(-1);te.say(B.grade,ve&&!N.zoneOn?ve:`${q} ${B.grade}`,`+${Ri(N.pts)}${B.kmh?` \xB7 ${B.kmh} km/h`:""}${N.same&&!ve?" \xB7 shot already read":B.grade==="#"?B.clean?" \xB7 clean contact":"":` \xB7 ${he}`}`,ve?1.6:1.1),g={t:0,x:parseFloat(te.x||innerWidth/2),y:parseFloat(te.y||innerHeight/2),c:Ms[B.grade],g:B.grade==="#"?1:.4},N.zoneOn&&(ie("zt").textContent="In the zone",_(ie("zt"),"on")),document.body.classList.toggle("zone",!!M.zone),tn[M.cat].goals.forEach((ye,Ce)=>{!ee[Ce]&&ye.v(M)>=ye.n&&!ye.t.includes("%")&&(ee[Ce]=!0,ie("toast").innerHTML=`<b>Goal reached</b> ${ye.t}`,_(ie("toast"),"on"))})},point(M,N){U(),v=M.pts,_(ie("pts"),"hit"),te.say("#","Point!",N.back?`+${Ri(N.pts)} \xB7 ball won back`:M.balls<3?`+${Ri(N.pts)} \xB7 ${N.left===1?"one more":N.left+" more"} to win back a ball`:`+${Ri(N.pts)}`,1.9)},tape(){te.say("-","Net cord!","the ball slows down",.9)},miss(M){te.say("=",M,"")},ground(M){U(),document.body.classList.remove("zone");let N=M.code.at(-1);W(N),te.say("=",ie("judge").querySelector("strong")?.textContent||"Ball down",M.balls?`Ball down \xB7 ${M.balls===1?"last ball":"two balls left"}`:"Ball down",2.2)},visit(M,N,B){document.body.className="visit"+(Vn?" tch":""),ie("spots").innerHTML=M.map((q,he)=>`<button data-i="${he}">${q}</button>`).join("")+(Vn?'<button id="vjump">Jump</button>':"")+'<button id="vout">Leave</button>',Vn&&(ie("vjump").onclick=q=>{B(),q.currentTarget.blur()}),ie("vout").onclick=i,ie("spots").querySelectorAll("[data-i]").forEach(q=>q.onclick=()=>{N(+q.dataset.i),q.blur()}),ie("vhelp").textContent=Vn?"Left thumb to walk, right thumb to look around, Jump to climb over":"WASD to walk, drag to look around, Shift to run, Space to jump, Esc to leave",ie("vname").textContent=Ba.find(q=>q.id===n.place)?.name||""},at(M,N){te.x=M,te.y=N},marker:k,stick(M,N){let B=ie("stick");if(B.style.opacity=M?1:0,!M)return;B.style.transform=`translate(${M[0]}px,${M[1]}px)`;let q=N[0]-M[0],he=N[1]-M[1],ve=Math.max(1,Math.hypot(q,he)/44);B.firstElementChild.style.transform=`translate(${q/ve}px,${he/ve}px)`},end(M,N){L(M,N)},panel:()=>!ie("sfida").hidden,titolo(M){document.title=M?`(1) ${M} \xB7 MIA!`:P},notifica(M,N){try{if(window.Notification?.permission==="granted"){let B=new Notification(M,{body:N,icon:"favicon-64.png",tag:"mia-sfida"});B.onclick=()=>{window.focus(),B.close()}}}catch{}},contro(M,N,B){clearInterval($);let q=ie("contro");if(!M){q.hidden=!0;return}ie("c1").textContent=M[0],ie("c2").textContent=M[1],ie("c3").textContent=de(N),q.hidden=!1;let he=3,ve=()=>{he>0?(ie("c4").textContent=he,_(ie("c4"),"on"),B(he),he--):(clearInterval($),q.hidden=!0,B(0))};ve(),$=setInterval(ve,1e3)},hold(M){ue=M,ie("attesa").textContent=M,ie("attesa").hidden=!M},note(M){ie("toast").textContent=M,_(ie("toast"),"on")},score(M){let N=M.seat,B=1-N;[[N,"sa"],[B,"sb"]].forEach(([q,he])=>{let ve=ie(he),ye=ve.children[1];ve.classList.toggle("bt",M.serve===q),ye.textContent!==String(M.score[q])&&(ye.textContent=M.score[q],_(ye,"hit"))}),ie("sn").textContent=re[0],ie("so").textContent=re[1],ie("vsb").setAttribute("aria-label",`${re[0]} ${M.score[N]}, ${re[1]} ${M.score[B]}`)},tap(M,N){document.body.classList.remove("guide"),ie("rally").textContent=M.rally;let B=N.skill==="A"?ui[N.shot].name:{E:"Set",D:"Dig"}[N.skill],q=N.grade==="#"?N.clean?"clean":"perfect":N.grade==="+"?N.early?"slightly early":"slightly late":N.early?"too early":"too late";te.say(N.grade,`${B} ${N.grade}`,(N.kmh?`${N.kmh} km/h \xB7 `:"")+q,1),g={t:0,x:parseFloat(te.x||innerWidth/2),y:parseFloat(te.y||innerHeight/2),c:Ms[N.grade],g:N.grade==="#"?1:.4}},duel(M){let N=ie("sfida");if(!M){N.hidden=!0;return}N.hidden=!1,N.dataset.st=M.dead?"no":M.guest?"arriva":"scegli",ie("dt").textContent=M.dead?"No challenge":M.guest?"You have been challenged":"Challenge a friend",ie("dn").textContent=M.dead||(M.guest?"Looking for the challenge\u2026":""),ie("dnome").value=n.nome||"",ie("dpres").hidden=!0,ie("davv").hidden=!0,ie("dok").disabled=!1,ie("dok").textContent=M.guest?"Accept the challenge":"Create the invite",M.guest&&!M.dead&&(ie("dok").disabled=!0,l.open(M)),X()},duelNote(M){ie("dn").textContent=M},duelRoom(M,N,B){re=N;let q=ie("sfida");if(q.hidden)return;Z(M,N);let he=M.on[1-M.seat],ve=q.dataset.st,ye=M.cfg;B?(he?ie("dn").textContent=ve==="pronto"?M.ready[1-M.seat]?"Starting now":`Accepted. ${N[1]} is away from the page: the match starts as soon as they are back`:`${N[1]} is waiting on court: ${de(ye)}`:ie("dn").textContent=ve==="pronto"?`Accepted. ${N[1]} is away from the page: the match starts as soon as they are back`:`${N[1]} challenged you: ${de(ye)}`,ve==="arriva"?ie("dok").disabled=!1:ve==="pronto"&&M.ready[M.seat]&&(ie("dok").textContent="Accepted"),ie("dv").textContent=""):ve==="attesa"&&(ie("dn").textContent=he?M.ready[1-M.seat]?`${j(N[1])} accepted, starting now`:`${j(N[1])} opened the invite and is about to accept`:"Send the link, then come back here: you will hear a sound when they accept and the match starts by itself.")},endVs(M){document.body.className="end vsend",ae=M;let N=M.score[M.seat]>M.score[1-M.seat];re=M.names,ie("ehead").textContent=M.resa?`${M.names[1]} left the court`:N?"You win":`${M.names[1]} wins`,ie("ehead").className=N?"promo":"",ie("evote").textContent=`${M.score[M.seat]}-${M.score[1-M.seat]}`,ie("ecat").textContent=de(M.cfg),ie("epts").innerHTML=`Longest rally <b>${M.best}</b>`,ie("erally").textContent=ie("etop").textContent="";for(let B of["ecode","egoals"])ie(B).innerHTML="";ie("ecard").hidden=ie("share").hidden=!0,ie("again").textContent="Rematch",ie("again").disabled=!1,ie("tomenu").textContent="Leave",ie("enext").textContent="",se();{let B=M.fluido,q=M.solo;ie("eflu").hidden=!B,B&&(ie("eflu").textContent=`Smoothness: ${B.fps} frames per second, ${B.salti} dropped per minute${q?`. Solo: ${q.fps} and ${q.salti}`:""}`)}},hisStats(M){ae&&(ae.his=M,se())},rematch(M,N){let B=!M||!M.on[1-M.seat];ie("enext").textContent=B?`${N[1]} left`:M.ready[1-M.seat]?`${N[1]} wants a rematch`:M.ready[M.seat]?`Waiting for ${N[1]}\u2026`:"",B?ie("again").disabled=!0:M.ready[M.seat]||(ie("again").disabled=!1,ie("again").textContent="Rematch")},ready(){ie("go").disabled=!1,ie("go").textContent="Play now",te.intro()},fail(M){$n(),ie("go").textContent=M},menu(M){document.body.className="menu",ie("resume").hidden=!M,ie("go").classList.toggle("ghost",M),ie("go").textContent=M?"Start over":"Play now",G(),M||Jt()}},ge=null;ie("elogo").innerHTML=`<svg viewBox="${qt.box.join(" ")}" aria-hidden="true"><path fill="#fff" fill-rule="evenodd" d="${qt.word}"/><path fill="#3dffa0" d="${qt.mark+qt.ball}"/></svg>`;function L(M,N){let B=Gv(M);ge={r:M,R:B},ae=null,ie("eflu").hidden=!0,ie("share").hidden=!1,ie("again").disabled=!1,ie("again").textContent="Play again",ie("tomenu").textContent="Menu",document.body.className="end";let q=n.bestRally-M.bestRally,he=tn[M.cat].goals.map((ye,Ce)=>({g:ye,i:Ce,ok:n.goals[M.cat][Ce],v:ye.v(M)})),ve=he.filter(ye=>!ye.ok).sort((ye,Ce)=>Ce.v/Ce.g.n-ye.v/ye.g.n)[0];ie("ehead").innerHTML=N.promo?`Promoted to ${N.promo}`:Uf(B.vote),ie("ehead").className=N.promo?"promo":"",ie("evote").textContent=String(B.vote),ie("ecat").textContent=[tn[M.cat].name,A(M)].filter(Boolean).join(" \xB7 "),ie("epts").innerHTML=`<b>${Ri(M.pts)}</b> points${N.record?" <em>record</em>":""}`,ie("erally").innerHTML=`<b>${M.bestRally}</b> best rally${N.rallyRecord?" <em>record</em>":""}`,ie("etop").innerHTML=`<b>${M.top}</b> km/h`,ie("erows").innerHTML="<tr><th></th><th>Tot</th><th>#</th><th>Err</th><th>Pos%</th><th>Eff%</th></tr>"+B.rows.map(ye=>`<tr><th>${ye.name}</th><td>${ye.n}</td><td class="g">${ye.h}</td><td>${ye.err}</td><td>${ye.pos}</td><td>${ye.eff}</td></tr>`).join(""),ie("ecode").innerHTML=M.code.slice(-36).map(ye=>`<b class="${$v[ye[1]]}">${ye}</b>`).join(""),ie("egoals").innerHTML=he.map(ye=>`<li class="${ye.ok?"ok":""}"><span>${ye.g.t}</span><i>${ye.ok?"done":`${Ri(Math.min(ye.v,ye.g.n))} of ${Ri(ye.g.n)}`}</i></li>`).join(""),ie("enext").textContent=N.promo?"Your partner now hits harder and reads your shots better.":N.stars.length?`${ui[N.stars[0]].name}: one more star in your repertoire.`:q>0&&q<=6?`Your longest rally is ${q===1?"one touch":q+" touches"} away.`:ve?`To move up you still need: ${ve.g.t}.`:"",ie("ecard").hidden=!0,ie("share").textContent="Share the scorecard"}let A=M=>[M.mode?$i[M.mode].name:"",M.place!=="palestra"?Ba.find(N=>N.id===M.place)?.name:""].filter(Boolean).join(" \xB7 "),z=()=>{let{r:M,R:N}=ge;return`${lM} ${tn[M.cat].name}${A(M)?", "+A(M):""}, rating ${String(N.vote)}
${Ri(M.pts)} points, ${M.bestRally}-touch rally
${M.code.slice(-12).join(" ")}
The next ball is yours.
https://${Xv}/`};function V(){let{r:M,R:N}=ge,B=document.createElement("canvas");B.width=1080,B.height=1350;let q=B.getContext("2d"),he="italic 900 ",ve='"Sofia Extra",sans-serif',ye='"Sofia Text",sans-serif',Ce=q.createLinearGradient(0,0,500,1350);Ce.addColorStop(0,"#23184f"),Ce.addColorStop(.45,"#0d0c18"),Ce.addColorStop(1,"#07080c"),q.fillStyle=Ce,q.fillRect(0,0,1080,1350);let ze=q.createRadialGradient(860,240,0,860,240,560);ze.addColorStop(0,"#6d4cff88"),ze.addColorStop(1,"#6d4cff00"),q.fillStyle=ze,q.fillRect(0,0,1080,900);let Pe=(Oe,at,$e,pt,_t="#fff",Yt="left")=>{q.font=pt,q.fillStyle=_t,q.textAlign=Yt,q.fillText(Oe,at,$e)};q.save(),q.translate(66,62),q.scale(.352,.352),q.translate(-qt.box[0],-qt.box[1]),q.fillStyle="#fff",q.fill(new Path2D(qt.word),"evenodd"),q.fillStyle="#3dffa0",q.fill(new Path2D(qt.mark+qt.ball)),q.restore(),Pe(tn[M.cat].name,1008,398,"700 42px "+ye,"#b9a8ff","right"),Pe(String(N.vote),1008,250,he+"270px "+ve,"#3dffa0","right"),Pe(Uf(N.vote),1008,340,"700 42px "+ye,"#fff","right"),Pe(Ri(M.pts),72,520,he+"190px "+ve),Pe(`points \xB7 ${M.bestRally}-touch rally \xB7 ${M.top} km/h`,76,578,"700 42px "+ye,"#d9d6ea"),A(M)&&Pe(A(M),76,630,"700 36px "+ye,"#b9a8ff");let Ve=690;["Tot","#","Err","Pos%","Eff%"].forEach((Oe,at)=>Pe(Oe,482+at*127,Ve,"700 36px "+ye,"#a9a4c4","right"));for(let Oe of N.rows)Ve+=86,q.fillStyle="#ffffff14",q.fillRect(72,Ve-62,936,74),Pe(Oe.name,92,Ve-10,"700 46px "+ye),[Oe.n,Oe.h,Oe.err,Oe.pos,Oe.eff].forEach((at,$e)=>Pe(String(at),482+$e*127,Ve-8,he+"60px "+ve,$e===1?"#3dffa0":"#fff","right"));return Ve=1040,M.code.slice(-24).forEach((Oe,at)=>Pe(Oe,72+at%12*79,Ve+Math.floor(at/12)*78,he+"58px "+ve,Ms[Oe[1]])),Pe("The next ball is yours.",72,1242,he+"84px "+ve),Pe(Xv,76,1300,"700 38px "+ye,"#b9a8ff"),B}ie("share").onclick=async()=>{let M=V(),N=await new Promise(he=>M.toBlob(he,"image/png")),B=new File([N],"mia-scorecard.png",{type:"image/png"});if(Vn&&navigator.canShare?.({files:[B]}))try{await navigator.share({files:[B],text:z()});return}catch(he){if(he.name==="AbortError")return}let q=!1;try{await navigator.clipboard.writeText(z()),q=!0}catch{}ie("ecard").src=M.toDataURL("image/png"),ie("ecard").hidden=!1,ie("share").textContent=q?"Text copied, image below":"Image below, ready to save",ie("ecard").scrollIntoView({block:"center",behavior:"smooth"})},ie("again").onclick=()=>{if(!ae){e();return}ie("again").disabled=!0,ie("again").textContent="Waiting\u2026",l.again()},ie("tomenu").onclick=()=>{ae?(ae=null,l.leave()):te.menu(!1)};let D=n.sel,C=!1,w=null;function T(){let M=tn[D],N=D<=n.cat;ie("cgoals").innerHTML=M.goals.map((B,q)=>`<li class="${n.goals[D][q]?"ok":""}">${B.t}</li>`).join(""),ie("cnote").textContent=N?D===n.cat?D<tn.length-1?`Reach all three goals, even across different runs, and move up to ${tn[D+1].name}.`:"The highest level. From here you play for the record.":"Level cleared, replay it whenever you like.":`Unlocks when you are promoted from ${tn[D-1].name}.`}let G=function(){D=n.sel,ie("cats").innerHTML=tn.map((q,he)=>`<button data-c="${he}" aria-pressed="${he===D}" class="${he>n.cat?"lk":he<n.cat?"dn":""}">${q.name}</button>`).join(""),T(),ie("cats").querySelectorAll("button").forEach(q=>q.onclick=()=>{D=+q.dataset.c,D<=n.cat&&(n.sel=D,s()),ie("cats").querySelectorAll("button").forEach(he=>he.setAttribute("aria-pressed",he===q)),T()});let M=ie("cats").querySelector("[aria-pressed=true]");M&&(ie("cats").scrollLeft=M.offsetLeft-ie("cats").clientWidth/2+M.offsetWidth/2),ie("tour").hidden=!Kv.includes(n.place);let N={sc:n.place,bl:n.ball},B=(q,he)=>`<button class="card ${he}${N[he]===q.id&&q.on?" on":""}" ${q.on?`data-id="${q.id}" aria-pressed="${N[he]===q.id}"`:"disabled"}>${q.img?`<img src="${q.img}" alt="" decoding="sync">`:he==="sc"?hM(q.beach):`<span class="ph">${Yv}</span>`}<div><b>${q.name}</b><small>${q.sub}${q.tag?`<br>${q.tag}`:""}</small></div>${q.on?"":"<em>Coming soon</em>"}</button>`;ie("scenes").innerHTML=Ba.map(q=>B(q,"sc")).join(""),ie("balls").innerHTML=Ff.map(q=>B(q,"bl")).join(""),ie("modes").innerHTML=$i.map((q,he)=>`<button data-id="${he}" aria-pressed="${n.mode===he}"><b>${q.name}${q.k>1?` <i>points \xD7${q.k}</i>`:""}</b><small>${q.sub}</small></button>`).join("");for(let[q,he]of[["scenes","place"],["balls","ball"],["modes","mode"]]){let ve=[...ie(q).querySelectorAll("[data-id]")],ye=Ce=>ve.forEach(ze=>{ze.setAttribute("aria-pressed",ze===Ce),he!=="mode"&&ze.classList.toggle("on",ze===Ce)});ve.forEach(Ce=>Ce.onclick=async()=>{if(C){w=Ce;return}if(Ce.getAttribute("aria-pressed")==="true")return;C=!0;let ze=ve.find(pt=>pt.getAttribute("aria-pressed")==="true"),Pe=ie("go"),Ve=ie("veil");ye(Ce),ie("resume").hidden||(ie("resume").hidden=!0,Pe.classList.remove("ghost"),Pe.textContent="Play now");let Oe=Pe.textContent,at=setTimeout(()=>{Pe.disabled=!0,Pe.textContent=he==="ball"?"Pumping up the ball\u2026":"Setting up the court\u2026",Ce.classList.add("ld")},350);he==="place"?(Ve.classList.add("on"),await new Promise(pt=>setTimeout(pt,170))):await new Promise(pt=>setTimeout(pt,0));let $e=!0;try{await o(he,he==="mode"?+Ce.dataset.id:Ce.dataset.id)}catch{$e=!1}if(clearTimeout(at),Ce.classList.remove("ld"),Pe.disabled=!1,Pe.textContent=$e?Oe:"Could not load, try again",$e||ye(ze),ie("tour").hidden=!Kv.includes(n.place),requestAnimationFrame(()=>Ve.classList.remove("on")),C=!1,w){let pt=w;w=null,pt.click()}})}ie("shots").innerHTML=Object.entries(ui).map(([q,he])=>{let ve=n.shots[q]||0,ye=Du(ve),Ce=Hv[Math.min(2,ye)],ze=ye>=3?1:ve/Ce;return`<div class="card sh"><svg viewBox="0 0 120 58" aria-hidden="true"><path class="gd" d="M4 55H116"/><path d="${Zv[q]}"/></svg><div><b>${he.name}</b><small>${Vn?he.how:he.key}</small><span class="st" style="--p:${ze}">${ye>=3?`${ve} perfect, fully mastered`:`${ve} of ${Ce} perfect`}<i>${"\u2605".repeat(ye)}${"\u2606".repeat(3-ye)}</i></span></div></div>`}).join(""),ie("tot").innerHTML=n.runs?`Best <b>${Ri(n.best)}</b> \xB7 longest rally <b>${n.bestRally}</b> \xB7 career points <b>${Ri(n.total)}</b>`:""};ie("tour").onclick=async()=>{if(C)return;C=!0;let M=ie("tour"),N=M.textContent;M.disabled=!0,M.textContent="Opening the court\u2026",await new Promise(B=>setTimeout(B,30));try{$n(),await c()}catch(B){console.error(B),M.textContent="Could not load, try again",M.disabled=!1,C=!1;return}M.textContent=N,M.disabled=!1,C=!1};let oe=ie("tut"),H=Vn?"Tap":"Click or Space",S={drive:"",topspin:"\u2193",cut:"\u2190 \u2192",roll:"\u2191",tip:"\u2022"},E={drive:"Hold and release, no flick",topspin:Vn?"Flick down as you release":"Flick down or hold \u2193",cut:Vn?"Flick sideways as you release":"Flick sideways or hold \u2190 \u2192",roll:Vn?"Flick up as you release":"Flick up or hold \u2191",tip:Vn?"Quick tap, no charge":"Quick click, no charge"},Y=[["Mix your shots: the third identical one in a row gets read and is worth half.","Six <b>#</b> ratings in a row put you in the zone: double points until your timing slips."],["You attack in the air. Hard and late ends up in the net: topspin is more forgiving.","A fully charged power spike, a cut shot, or a soft touch after two hard hits wins the point if the contact is clean. Every three points you win back a ball."],["A curtain covers the net: you cannot see your partner.","Listen for the hit and look for the ball as it comes over the top. You get a little more margin on digs."]],ne=M=>`<svg class="rg${M?" hd":""}" viewBox="0 0 80 80" aria-hidden="true"><circle class="t" cx="40" cy="40" r="17"/>${M?'<circle class="ch" cx="40" cy="40" r="9"/>':""}<circle class="a" cx="40" cy="40" r="17"/><circle class="d" cx="40" cy="40" r="4"/></svg>`;function Q(){let M=$i[n.mode]||$i[0],N=[["Spike",n.mode?"jump attack":"attack","<b>Hold</b> to charge, <b>release</b> on green",1],["Set","overhead pass",`<b>${H}</b> on green: you set your partner`,0],["Dig","defence",`<b>${H}</b> on green when your partner attacks`,0]];oe.innerHTML=`<div class="pan"><p class="tk">How to play</p><h2 id="th">${M.name}</h2><p class="ts">Your partner sets the ball and you start. Act when the ring closes and turns <em>green</em>.</p>
   <ol class="tst">${N.map(([B,q,he,ve],ye)=>`<li>${ne(ve)}<div><b>${B}</b><i>${q}</i><p>${he}</p></div></li>`).join("")}</ol>
   <h3>More shots <small>on the spike, as you release</small></h3>
   <ul class="tsh">${Object.entries(ui).map(([B,q])=>`<li><svg viewBox="0 0 120 58" aria-hidden="true"><path class="gd" d="M4 55H116"/><path d="${Zv[B]}"/></svg><b>${q.name}${S[B]?`<kbd>${S[B]}</kbd>`:""}</b><small>${E[B]}</small></li>`).join("")}</ul>
   <ul class="tip"><li>${Vn?"<b>Move</b> with your left thumb, <b>hit</b> with your right, even together.":"<b>Move</b> with WASD or by dragging, <b>Esc</b> to pause."}</li>${Y[n.mode].map(B=>`<li>${B}</li>`).join("")}<li>You have <b>three balls</b>. Ratings: <b class="g">#</b> perfect, <b>+</b> positive, <b>-</b> poor, <b class="r">=</b> error.</li></ul>
   <div class="act"><button id="tgo" class="main">Play</button><button id="tback">Menu</button></div></div>`,oe.hidden=!1,oe.scrollTop=0,ie("tgo").onclick=()=>{le(),e()},ie("tback").onclick=le,Vn||ie("tgo").focus({preventScroll:!0})}let le=()=>{oe.hidden=!0,oe.innerHTML=""},fe=()=>{oe.hidden&&e()};ie("howto").onclick=()=>{oe.hidden&&Q()},addEventListener("keydown",M=>{oe.hidden||!["Space","Enter","Escape"].includes(M.code)||(M.stopImmediatePropagation(),M.preventDefault(),!M.repeat&&(M.code==="Escape"||document.activeElement?.id==="tback"&&M.code==="Enter"?le():(le(),e())))},!0),ie("go").onclick=fe,ie("resume").onclick=t,ie("esc").onclick=i,ie("vol").value=n.vol,ie("vol").oninput=M=>r(+M.target.value);for(let[M,N]of Object.entries(a))ie(M).onclick=B=>{B.currentTarget.textContent=N()};let[xe,_e]=qt.c;ie("logo").innerHTML=`<svg viewBox="${qt.box.join(" ")}" aria-hidden="true"><defs><clipPath id="lc"><rect y="0" width="1600" height="1000"/></clipPath></defs><g class="w"><path fill-rule="evenodd" d="${qt.word}"/><g clip-path="url(#lc)"><path d="${qt.cut}"/></g><path d="${qt.leg}"/></g><path class="x" d="${qt.mark}"/><circle r="194" fill="#0a0818"/><path class="b" d="${qt.ball}"/></svg>`;let ce=ie("logo"),Te=ce.querySelector(".w"),Re=ce.querySelector("rect"),Me=Te.children[1],be=Te.children[2],Ae=ce.querySelector(".x"),Le=ce.querySelector("circle"),je=ce.querySelector(".b"),tt=[[150,712],[300,592],[520,468],[760,421],[960,446],[1100,560],[xe,_e]],He=.72,nt=M=>{let N=_s(M,0,.99999)*(tt.length-1),B=Math.floor(N),q=N-B,he=ve=>tt[_s(ve,0,tt.length-1)];return[0,1].map(ve=>{let ye=he(B-1)[ve],Ce=he(B)[ve],ze=he(B+1)[ve],Pe=he(B+2)[ve];return .5*(2*Ce+(ze-ye)*q+(2*ye-5*Ce+4*ze-Pe)*q*q+(3*Ce-ye-3*ze+Pe)*q*q*q)})};function lt(M){let N=M<He,B=_s(M/He,0,1),q=1/(1+11*(1-B)),he=((q-1/12)/(11/12))**.62,[ve,ye]=N?nt(he):[xe,_e],Ce=M-He,ze=(pt,_t)=>N?0:Math.exp(-Ce*_t)*Math.sin(Ce*pt),Pe=58*ze(19,5.6),Ve=N?0:.15*Math.exp(-Ce*7)*Math.cos(Ce*19),Oe=ze(23,6.5);je.setAttribute("transform",`translate(${ve+.31*Pe} ${ye+.95*Pe}) rotate(70) scale(${q*(1-Ve)} ${q*(1+Ve*.7)}) rotate(${-70+(N?-560*(1-he):0)}) translate(${-xe} ${-_e})`),Le.setAttribute("transform",`translate(${ve} ${ye}) scale(${q})`),Le.style.display=N?"":"none",be.style.display=N?"":"none",Re.setAttribute("x",N?ve:1600),Me.style.display=N?"":"none",Te.setAttribute("transform",`translate(${22*Oe} ${15*Oe})`);let at=_s(Ce/.13,0,1),$e=(1-at)**2;return Ae.style.opacity=N?0:Math.min(1,at*4),Ae.setAttribute("transform",`translate(${70*$e+.31*Pe*.35} ${-250*$e+.95*Pe*.35})`),M<He+1.15}let K=matchMedia("(prefers-reduced-motion: reduce)").matches,Pt=0;function Jt(M=.26){let N=++Pt;return new Promise(B=>{if(K){lt(9),B();return}let q=-M,he=0;lt(0);let ve=ye=>{if(N!==Pt){B();return}q+=he?Math.min(1/30,(ye-he)/1e3):0,he=ye,lt(Math.max(0,q))?requestAnimationFrame(ve):(lt(9),B())};requestAnimationFrame(ve)})}let rt=ie("intro"),xt=rt.firstElementChild,It=ce.firstElementChild,$t=!0,ln=ie("av");lt(0),It.style.opacity=0,xt.append(It),te.busy=!1;let Fn=()=>new Promise(requestAnimationFrame),Mi=M=>new Promise(N=>setTimeout(N,M));function $n(){$t&&($t=!1,te.busy=!1,Pt++,lt(9),It.style.opacity="",ce.append(It),rt.remove())}te.intro=async()=>{let M=0,N=performance.now(),B=N;for(;M<4&&N-B<4e3;){let ye=await Fn();M=ye-N<70?M+1:0,N=ye}let q=performance.now()-(window.avvioT||0);if(await Mi(K?0:Math.max(620,1500-q)),!$t||(rt.classList.add("on","via"),await Mi(K?0:430),!$t)||(It.style.opacity="",ln?.remove(),te.busy=!0,await Jt(.05),!$t)||(await Mi(K?500:380),!$t))return;let he=xt.getBoundingClientRect(),ve=ce.getBoundingClientRect();rt.classList.add("up"),K||await xt.animate([{transform:"none"},{transform:`translate(${ve.left-he.left}px,${ve.top-he.top}px) scale(${ve.width/he.width})`}],{duration:600,easing:"cubic-bezier(.45,0,.15,1)",fill:"forwards"}).finished.catch(()=>{}),$n()};for(let M of["pointerdown","keydown"])addEventListener(M,N=>{$t&&rt.classList.contains("on")&&(N.stopImmediatePropagation(),N.preventDefault(),$n())},!0);let cn=0;ie("logo").addEventListener("pointerdown",()=>{cn=setTimeout(()=>{n.cat=tn.length-1,s(),G()},3e3)});for(let M of["pointerup","pointerleave","pointercancel"])ie("logo").addEventListener(M,()=>clearTimeout(cn));let St=ie("title"),Ui={home:["Choose your game",""],court:["Choose the court",""],ball:["Choose the ball",""],level:["Your level","Reach the goals, get promoted, face a stronger partner"],shots:["Your shots","Every perfect one counts towards mastery"],options:["Options",""]},bi="home",wi=!1,Ki=null,sl=()=>{let M=Ba.find(N=>N.id===n.place);return M?M.name:""},Ds=()=>Ff.find(M=>M.id===n.ball)?.name||"";function Us(){ie("setup").textContent=`${$i[n.mode].name}, ${sl()}, ${Ds()} ball`;let M=tn[n.sel];ie("lvl").querySelector("b").textContent=M.name,ie("lvl").querySelector("i").innerHTML=M.goals.map((N,B)=>`<u class="${n.goals[n.sel][B]?"ok":""}"></u>`).join("")}function Mr(M,N=!0){let B=bi;bi=M,M==="home"&&(wi=!1,delete St.dataset.tour),St.dataset.step=M,ie("stitle").textContent=wi&&M==="court"?"Which court do you want to explore?":Ui[M][0],ie("sline").textContent=M==="home"?"":M==="court"&&!wi?$i[n.mode].name:M==="ball"?`${$i[n.mode].name}, ${sl()}`:wi?"":Ui[M][1],Us();let q=St.querySelector(".s-"+M);q.classList.remove("in"),q.offsetWidth,q.classList.add("in"),q.scrollTop=0,N&&!Vn&&B!==M&&(q.querySelector("[aria-pressed=true]")||q.querySelector("button")||ie("stitle")).focus({preventScroll:!0,focusVisible:Ki==="tasti"})}let zc=()=>Mr(bi==="ball"?"court":"home");ie("back").onclick=zc,St.querySelectorAll("[data-go]").forEach(M=>M.onclick=()=>Mr(M.dataset.go));let Nc=async()=>{for(;C;)await new Promise(M=>setTimeout(M,40))},rd=()=>{let M=ie("modes");M.querySelectorAll("[data-id]").forEach((B,q)=>{let he=$i[q];B.innerHTML=`<img src="menu/mode${q}.webp" alt="" decoding="async">${he.k>1?`<i>points \xD7${he.k}</i>`:""}<div><b>${he.name}</b><small>${he.sub}</small></div>`,B.addEventListener("click",()=>Mr("court"))});let N=document.createElement("button");N.className="tr",N.innerHTML='<img src="menu/tour.webp" alt="" decoding="async"><div><b>Court tour</b><small>No ball. Walk the court and the stands at your own pace</small></div>',N.onclick=()=>{wi=!0,St.dataset.tour="1",Mr("court")},M.append(N),ie("scenes").querySelectorAll("[data-id]").forEach(B=>B.addEventListener("click",async()=>{if(await new Promise(q=>setTimeout(q,0)),await Nc(),!(n.place!==B.dataset.id||bi!=="court")){if(wi){ie("tour").click();return}Mr("ball")}})),ie("balls").querySelectorAll("[data-id]").forEach(B=>B.addEventListener("click",async()=>{await new Promise(q=>setTimeout(q,0)),await Nc(),Us()}))},O=G;G=()=>{O(),rd(),Us()};let pe=te.menu;return te.menu=M=>{pe(M),St.classList.toggle("paused",!!M),Mr("home",!1)},addEventListener("pointerdown",()=>{Ki="mouse"},!0),addEventListener("keydown",M=>{if(!document.body.classList.contains("menu")||!oe.hidden||te.panel()||$t||M.target.tagName==="INPUT")return;let N=M.code;if(N==="Escape"){bi!=="home"&&(M.stopImmediatePropagation(),M.preventDefault(),zc());return}if(N==="Space"){let Oe=document.activeElement;Oe&&Oe.tagName==="BUTTON"&&St.contains(Oe)&&(M.stopImmediatePropagation(),M.preventDefault(),M.repeat||Oe.click());return}if(!N.startsWith("Arrow"))return;Ki="tasti",M.stopImmediatePropagation(),M.preventDefault();let B=[...St.querySelectorAll("button")].filter(Oe=>!Oe.disabled&&Oe.offsetParent),q=B.includes(document.activeElement)?document.activeElement:null;if(!q){(St.querySelector(`.s-${bi} button`)||B[0])?.focus();return}let he=q.getBoundingClientRect(),ve=(he.left+he.right)/2,ye=(he.top+he.bottom)/2,[Ce,ze]={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[N],Pe=null,Ve=1e9;for(let Oe of B){if(Oe===q)continue;let at=Oe.getBoundingClientRect(),$e=(at.left+at.right)/2-ve,pt=(at.top+at.bottom)/2-ye,_t=$e*Ce+pt*ze,Yt=Math.abs($e*ze)+Math.abs(pt*Ce);if(_t<8||_t<Yt*.35)continue;let zn=_t+Yt*2;zn<Ve&&(Ve=zn,Pe=Oe)}Pe?.focus()},!0),Mr("home",!1),te.logoAt=lt,te.fermaLogo=()=>{Pt++},te.start=fe,G(),te}async function Qv(n,e){let t=n.gl,i=new Uint8Array(4),r=$=>new Promise(Z=>setTimeout(Z,$)),a=$=>$.sort((Z,ee)=>Z-ee)[$.length>>1],s=document.createElement("div");s.style.cssText="position:fixed;inset:0;z-index:99;overflow:auto;background:#0b0a18;color:#f2f0ff;font:500 15px/1.45 inherit;padding:max(20px,env(safe-area-inset-top)) 18px 40px";let o=document.createElement("p"),c=document.createElement("pre"),l=document.createElement("button");o.style.cssText="font-size:20px;font-weight:700;margin:0 0 12px",c.style.cssText="font:500 min(13px,2.75vw)/1.6 ui-monospace,Menlo,monospace;white-space:pre;overflow:auto;margin:0 0 16px;user-select:text;-webkit-user-select:text",l.textContent="Copy the results",l.style.cssText="padding:12px 18px;border-radius:12px;border:0;background:#5b3df5;color:#fff;font:600 16px inherit",l.hidden=!0,l.onclick=()=>navigator.clipboard.writeText(c.textContent).then(()=>{l.textContent="Copied"}),s.append(o,c,l),document.body.append(s),o.textContent="Getting ready. Keep this page in the foreground.";let h=t.getExtension("WEBGL_debug_renderer_info"),u=String(t.getParameter(h?h.UNMASKED_RENDERER_WEBGL:t.RENDERER)).slice(0,60),d=0,p=0,m=()=>{document.hidden&&p++};n.gl.canvas.addEventListener("webglcontextlost",()=>d++),document.addEventListener("visibilitychange",m);let v=async()=>{for(;document.hidden;)await r(300)},f=()=>{let $=t.drawingBufferWidth,Z=t.drawingBufferHeight,ee=new Uint8Array(4),re=0;for(let ue=1;ue<6;ue++)for(let ae=1;ae<6;ae++)t.readPixels($*ue/6|0,Z*ae/6|0,1,1,t.RGBA,t.UNSIGNED_BYTE,ee),re=Math.max(re,ee[0]+ee[1]+ee[2]);return re<6},g=$=>{let Z=performance.now();for(let ee=0;ee<4;ee++)$();return t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,i),(performance.now()-Z)/4},y=+location.hash.split("=")[1]||12,x=async $=>{g($),g($);let Z=[];for(let ee=0;ee<y;ee++)Z.push(g($)),await r(0);return a(Z)},b=new Map(e.map(([$,Z])=>[$,{nome:Z,p:[],v:[]}])),I=$=>$.toFixed(1).padStart(8),R=$=>Math.min(...$),k=$=>Math.max(...$),_=$=>$.length>1&&k($)>R($)*1.12,U=()=>{c.textContent=`${u}
${innerWidth}x${innerHeight}, pixel ratio ${devicePixelRatio}

ms per frame           match   visit   disturbed run
`+[...b.values()].filter($=>$.p.length||$.v.length).map($=>$.nome.slice(0,18).padEnd(19)+($.p.length?I(R($.p)):"       -")+($.v.length?I(R($.v)):"       -")+(_($.p)||_($.v)?"   "+[_($.p)?"match "+k($.p).toFixed(1):"",_($.v)?"visit "+k($.v).toFixed(1):""].filter(Boolean).join(", "):"")).join(`
`)+(W.length?`

Discarded:
`+W.join(`
`):"")},W=[],P=async($,Z,ee,re)=>{for(;t.getError()&&!t.isContextLost(););let ue=d,ae=p,de=await x(ee);ee();let se=f(),X=t.getError();await r(0);let J=t.isContextLost()||d>ue?"graphics restarted by the device":p>ae||document.hidden?"page not in the foreground":X?"graphics error "+X:se?"empty image":"";return J?W.push(`${$.nome}, ${Z==="p"?"match":"visit"}, run ${re}: ${J}`):$[Z].push(de),!J},j=async($,Z)=>{let ee=b.get($);if(await v(),o.textContent=`Run ${Z}: ${ee.nome}\u2026`,await r(30),n.relief(1),await n.play($),await P(ee,"p",n.playStep,Z),n.stop(),await n.visit($),await P(ee,"v",n.visitStep,Z),n.leave(),U(),t.isContextLost()&&(await r(3e3),t.isContextLost()))throw new Error("graphics shut down by the device at "+ee.nome)};try{let $=[...b.keys()];for(let Z of $)await j(Z,1);for(let Z of[...$].reverse())await j(Z,2);for(let Z of $){let ee=b.get(Z);(_(ee.p)||_(ee.v)||!ee.p.length||!ee.v.length)&&await j(Z,3)}o.textContent="Done. Below 16.7 ms the game runs at 60 frames per second."+([...b.values()].some(Z=>_(Z.p)||_(Z.v))?" Some runs were disturbed by other apps.":""),l.hidden=!1}catch($){o.textContent="The test stopped: "+$.message,l.hidden=!1}window.misura=c.textContent}var e1="wss://mia-international.smartlabdesign-tools.workers.dev",uM="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",zf=!!e1&&["sites.smartlabdesign.it","localhost"].includes(location.hostname),t1=()=>[...crypto.getRandomValues(new Uint8Array(8))].map(n=>uM[n%32]).join(""),n1=()=>location.hash.match(/^#match-([A-HJ-NP-Z2-9]{8})$/)?.[1]||null,i1=n=>location.href.split("#")[0]+"#match-"+n;function r1(n,e,t){let i=null,r=!1,a=0,s=0,o=0,c=0,l;try{l=sessionStorage["mia-intl-"+n]||(sessionStorage["mia-intl-"+n]=crypto.randomUUID())}catch{l=crypto.randomUUID()}let h={rtt:.09,active:!1,lag:0,tx(m){i?.readyState===1&&(h.lag?setTimeout(()=>i?.readyState===1&&i.send(JSON.stringify(m)),h.lag+Math.random()*h.lag*.3):i.send(JSON.stringify(m)))},close(){r=!0,clearTimeout(s),clearInterval(o),i?.close(1e3)},nudge(){!r&&i?.readyState!==1&&i?.readyState!==0&&(clearTimeout(s),p())},drop(){u()},bye(){h.lag=0,h.tx({k:"via"}),h.close()}},u=()=>{let m=i;i=null;try{m?.close(4e3)}catch{}d()},d=()=>{t({k:"giu"}),clearTimeout(s),s=setTimeout(p,Math.min(4e3,400*2**a++))};function p(){let m=i=new WebSocket(`${e1}/s/${n}`);m.onopen=()=>{a=0,c=performance.now(),m.send(JSON.stringify({k:"hi",id:l,...e()}))},m.onmessage=v=>{if(m!==i)return;let f;try{f=JSON.parse(v.data)}catch{return}if(c=performance.now(),f.k==="q")h.tx({k:"e",t:f.t});else if(f.k==="e"){let g=(performance.now()-f.t)/1e3;g>0&&g<2&&(h.rtt+=(Math.min(g,.5)-h.rtt)*.3)}else f.k==="no"&&(r=!0),t(f)},m.onclose=v=>{if(!(m!==i||r)){if(v.code===4001){r=!0,t({k:"no",why:"doppia"});return}d()}}}return o=setInterval(()=>{if(!(!h.active||document.hidden)){if(performance.now()-c>7e3){c=performance.now(),u();return}h.tx({k:"q",t:performance.now()})}},1500),p(),h}var dM=n=>document.getElementById(n),dt=(n=0,e=0,t=0)=>new F(n,e,t),_r=9.81,Sc=1.78,pM=1.66,Ii=7.5,ai=new xu({antialias:!0,powerPreference:"high-performance"});ai.outputColorSpace=hn;ai.toneMapping=nu;ai.toneMappingExposure=1.05;ai.shadowMap.enabled=!0;ai.shadowMap.type=jh;document.body.prepend(ai.domElement);var Lt=new Vi;Lt.background=new Xe("#3a4048");Lt.fog=new El("#a9a59c",20,90);var fM=matchMedia("(pointer:coarse)").matches,Di=new vn(70,1,.03,160);Di.position.set(0,pM,0);Di.rotation.order="YXZ";Lt.add(Di);var yr=!0,qe=dv(ai,Lt,Di),Yo=()=>qe.resize(yr),Fr=n=>{Ku?.tick(Di.position,De==="visit"?Wt.vede:null,n),pm?.render(qe.mezzo),qe.render(n)},pm=null,Ku=null;addEventListener("resize",Yo);Yo();var Ju=n=>(n.layers.enable(1),Lt.add(n),n);function Pc(n,e,t,i=!0){let r=document.createElement("canvas");r.width=n,r.height=e,t(r.getContext("2d"),n,e);let a=new Cl(r);return i&&(a.colorSpace=hn),a.anisotropy=8,a}var a1=7,Vu=()=>(a1=a1*16807%2147483647)/2147483647;{let n=new Vi;n.background=new Xe("#30343f");let e=(t,i,r,a,s,o,c="#ffffff")=>{let l=new We(new zt(a,s),new li({color:new Xe(c).multiplyScalar(o),side:Nt}));l.position.set(t,i,r),l.lookAt(0,0,0),n.add(l)};for(let t of[-4,0,4])for(let i of[-5,1,6])e(t,6,i,1.6,.8,7);e(-9,2,-3,2,5,1.6,"#cfe0ff"),e(9,2,-3,2,5,1.2,"#ffe2c2"),e(0,-4,0,30,30,.35,"#b07a45"),Lt.environment=new ps(ai).fromScene(n,.03).texture,Lt.environmentIntensity=.62}Ju(new Vl("#dfe8ff","#6b4a30",.75));var mn=new rs("#fff3e2",2.3);mn.position.set(-3.5,9,-1);mn.target.position.set(0,0,-3.6);mn.castShadow=!0;mn.shadow.mapSize.set(2048,2048);mn.shadow.bias=-4e-4;mn.shadow.normalBias=.02;Object.assign(mn.shadow.camera,{left:-4.6,right:4.6,top:7.4,bottom:-7.4,near:1,far:20});mn.shadow.radius=4;Ju(mn);Lt.add(mn.target);var Wo=new rs("#ffdcae",1.5);Wo.position.set(-9,8,-10);Ju(Wo);var Zo=new rs("#fff4e6",1.25);Zo.position.set(2,4,6);Zo.target.position.set(0,1,-6);Ju(Zo);Lt.add(Zo.target);var Qu=new _n;Lt.add(Qu);var Tc=gv(Qu,Pc,Vu),_i=Mv(Lt,Pc),Xn=mv(Lt,Pc),Wt=Tv(Lt,_i.pano,_i.campo);pm=vv(ai,Lt,Di,()=>[_i.parts[0],Jo,Ku.mesh,Wa,Ls,ed,nl,...Ac]);Ku=bv(Lt,ai);var Bo={},Fu={};function R1(n){for(let a in Bo)a!=="palestra"&&a!==n&&!dc&&(Fu[a].dispose(),delete Bo[a],delete Fu[a]);if(Bo[n])return Bo[n];let e=[];Lt.traverseVisible(a=>{if(a.isMesh){let s=a;for(;s.parent&&s.parent!==Lt;)s=s.parent;s!==Qu&&s!==_i.group&&e.push(a)}});for(let a of e)a.visible=!1;let t=new so(256,{type:un}),i=new ao(.1,120,t);i.position.set(0,1.7,-3.5),Lt.add(i),i.update(ai,Lt),Lt.remove(i);let r=new ps(ai);Fu[n]=r.fromCubemap(t.texture),Bo[n]=Fu[n].texture,t.dispose(),r.dispose();for(let a of e)a.visible=!0;return Bo[n]}var fi="palestra",tl="palestra",mM={"riviera-day":[58,6],"riviera-sunset":[5,1.2],"riviera-night":[-6,1]},Kf=!1,qo="",Jf=null;function L1(){if(hv(fi,qo),document.documentElement.classList.toggle("chiaro",!!hr[fi]&&hr[fi].sera!==qo),Lo.ora?.(Rr.orVetri.value),_i.sole(qe.finestre,qe.finestre.macchia.value),Jf&&(mn.color.set(Jf.lsole),hr[fi]&&hr[fi].sera!==qo)){let n=Rr.orScena.value;mn.color.r*=n.x,mn.color.g*=n.y,mn.color.b*=n.z}}setInterval(()=>{De==="menu"&&gf(fi)!==qo?Ko(tl).catch(()=>{}):L1()},2e4);async function Ko(n){let e=n.split("-")[0];lv(mM[n]||[24,3]);let t=gf(e);Wt.free(e+t);let i=_v[e]?e:null;gM(i,i?await _i.load(i,ai,t):null,t),tl=n}function gM(n,e,t){fi=n||"palestra",qo=t,Qu.visible=!n,_i.group.visible=!!n,qe.place(e,fi,t),Xn.black=n==="fiume",mn.position.set(...n==="arena"?[-5.5,9,-1]:n?[-1.6,10,-2.2]:[-3.5,9,-1]),mn.color.set(n==="arena"?"#fff1dc":n?"#fff8ee":"#fff3e2"),mn.intensity=n?1.75:2.3,Wo.intensity=n?1.15:1.5,Wo.color.set(n==="arena"?"#8ea8ff":n?"#fff0dc":"#ffdcae"),Zo.intensity=n?.95:1.25,e?.sole&&(mn.position.set(e.sole[0]*10.5,e.sole[1]*10.5,e.sole[2]*10.5-3.6),mn.color.set(e.lsole),mn.intensity=e.isole,Wo.color.set(e.lrim),Wo.intensity=e.irim,Zo.intensity=e.ifill),Jf=e?.sole?e:null,Kf=e?.floor==="sand",Zg(e);{let i=e?.sole&&e.sole[1]<.5,r=mn.shadow.camera,a=i?7.4:4.6,s=i?4.6:7.4;r.right!==a&&(r.left=-a,r.right=a,r.top=s,r.bottom=-s,r.updateProjectionMatrix())}L1(),Xn.beach=e?.rete||null,Bt.sand=Kf?fi==="riviera"?"mare":"brezza":null,pm.on=e?.riflesso||0,Ku.set(Af[fi]||qe.fari||[],Af[fi]?null:qe.flare),Lt.environment=R1(fi+t),Lt.environmentIntensity=n?1.1:1.25;{let i=e?.box;Bt.space=e?.eco===0?null:e?.eco||(i?[i[3]-i[0],i[4],i[5]-i[2],-i[2],n==="arena"]:null)}}Lt.environment=R1("palestra");Lt.environmentIntensity=1.25;var P1=n=>{let e=n.onBeforeCompile,t=n.customProgramCacheKey?.();return n.onBeforeCompile=(i,r)=>{e?.call(n,i,r),i.fragmentShader=i.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
 gl_FragColor.a=0.;`)},n.customProgramCacheKey=()=>"focus"+(e?t:""),n},Gt=.105,Fe=new We(new Hi(Gt,24,16),new bt({color:"#e8a623",roughness:.46})),Gu=null;async function Xu(n="riviera"){if(n===Gu)return;let e=await fetch(`./${n}.bin?v=34779cb6`).then(p=>{if(!p.ok)throw new Error("pallone");return p.arrayBuffer()}),t=new DataView(e).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),r=4+t,a=(p,m)=>new m(e.slice(r+i[p][0],r+i[p][0]+i[p][1])),s=async(p,m)=>{let v=new Ht(await createImageBitmap(new Blob([a(p,Uint8Array)],{type:"image/webp"})));return ji(v),v.flipY=!1,v.anisotropy=8,m&&(v.colorSpace=hn),v.needsUpdate=!0,v},[o,c,l]=await Promise.all([s("map",!0),s("nrm"),s("rgh")]),h=new ct;h.setAttribute("position",new Je(a("pos",Float32Array),3)),h.setAttribute("normal",new Je(a("nor",Float32Array),3)),h.setAttribute("uv",new Je(a("uv",Float32Array),2)),h.setIndex(new Je(a("idx",Uint16Array),1));let u=Gu&&[Fe.geometry,Fe.material];Gu=n,Fe.geometry=h,Fe.material=P1(new bt({map:o,normalMap:c,roughnessMap:l,normalScale:new Se(1,-1),roughness:1,envMapIntensity:1}));let d=new ct;d.setAttribute("position",new Je(a("gp",Float32Array),3)),d.setAttribute("color",new Je(a("gc",Float32Array),3)),d.setIndex(new Je(a("gi",Uint16Array),1)),d.computeVertexNormals();for(let p of Ac)p.geometry=d,p.material.map=null,p.material.color.set("#fff"),p.material.vertexColors=!0,p.material.roughness=.6,p.material.needsUpdate=!0;if(u){u[0].dispose();for(let p of["map","normalMap","roughnessMap"])u[1][p]?.dispose();u[1].dispose()}}Fe.castShadow=!0;Lt.add(Fe);var Nr={v:0,dir:dt(0,0,1)},s1=new Ue,Nf=new Ue,o1=new st;Fe.matrixAutoUpdate=!1;function vM(){if(Fe.updateMatrix(),Nr.v>.004){o1.setFromUnitVectors(dt(0,0,1),Nr.dir);let n=Nr.v;Nf.makeRotationFromQuaternion(o1),s1.makeScale(1+n*.45,1+n*.45,1-n).premultiply(Nf).multiply(Nf.clone().invert());let e=Fe.position.clone();Fe.matrix.setPosition(0,0,0).premultiply(s1).setPosition(e.x,e.y,e.z)}}var yM=new Hi(Gt,22,14),Ac=Array.from({length:16},(n,e)=>{let t=new We(yM,Fe.material.clone());return t.material.transparent=!0,t.material.depthWrite=!1,t.renderOrder=5,t.visible=!1,Lt.add(t),t}),Hu=dt();function xM(n){let e=yr&&n>9.5&&De==="play"&&Rt<=0&&yi<=0;Ac.forEach((t,i)=>{if(t.visible=e,!e)return;let r=(i+1)/Ac.length;t.position.copy(Fe.position).addScaledVector(Hu,-r*Math.min(.046-.016*Ga,ht)),t.quaternion.copy(Fe.quaternion),t.material.opacity=.3*Math.pow(1-r,1.25)*(1-.72*Ga)*Math.min(1,(n-9.5)/3)})}var Jo=new We(new zt(.5,.5),new li({map:Pc(128,128,n=>{let e=n.createRadialGradient(64,64,4,64,64,62);e.addColorStop(0,"rgba(0,0,0,.6)"),e.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)}),transparent:!0,depthWrite:!1}));Jo.rotation.x=-Math.PI/2;Lt.add(Jo);var Wa=new _n;Wa.position.set(0,0,-Ii);Lt.add(Wa);var Kt=null,Vt=null,Ls=new _n;Ls.rotation.y=Math.PI;Lt.add(Ls);async function _M(){let n=async(c,l)=>{let h=await fetch(c);if(!h.ok)throw new Error(c+" "+h.status);return h[l]()},e=new is,[t,i,r,a]=await Promise.all([n("body.json","json"),fetch("body.bin?v=34779cb6").then(Oc),e.loadAsync("body.jpg"),e.loadAsync("kit.jpg?v=34779cb6")]);r.flipY=!1,a.flipY=!1;for(let c of[r,a])c.colorSpace=hn,c.anisotropy=8;Kt=new ec(Wa,t,Sc),Wa.updateMatrixWorld(!0),Vt=new ec(Ls,t,Sc,{lu:Cs,lf:$u,half:.18}),Ls.updateMatrixWorld(!0);let s=(c,l)=>(c.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
   {float e=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.5);
    ${l==="skin"?`
    #if NUM_DIR_LIGHTS>0
     for(int i=0;i<NUM_DIR_LIGHTS;i++){float d=dot(normal,directionalLights[i].direction);reflectedLight.directDiffuse+=material.diffuseColor*directionalLights[i].color*(smoothstep(-.45,.55,d)-max(d,0.))*vec3(.26,.075,.035);}
    #endif
    reflectedLight.indirectDiffuse*=1.+e*vec3(.55,.24,.14);`:"reflectedLight.indirectDiffuse*=1.+e*.8;"}}`)},c.customProgramCacheKey=()=>"soft"+l,c),o=[s(new bt({map:r,roughness:.62}),"skin"),s(new bt({map:a,roughness:.82,side:Nt}),"cloth"),s(new bt({map:a,roughness:.76,side:Nt}),"cloth"),new bt({color:"#ecebe6",roughness:.5}),new bt({color:"#131c3c",roughness:.9})];o.forEach(P1),t.groups.forEach((c,l)=>{let h=new ct,u=c.count,d=(I,R)=>new Je(new Float32Array(i,c[I],u*R),R);h.setAttribute("position",d("pos",3)),h.setAttribute("normal",d("nrm",3)),h.setAttribute("uv",d("uv",2)),h.setAttribute("skinIndex",new Je(new Uint8Array(i,c.si,u*4),4)),h.setAttribute("skinWeight",d("sw",4)),c.ni&&h.setIndex(new Je(new Uint32Array(i,c.idx,c.ni),1));let p=new Qr(h,o[l]);p.bind(Kt.skeleton,new Ue),p.castShadow=p.receiveShadow=!0,p.frustumCulled=!1,Kt.root.add(p);let m=new Uint8Array(i,c.si,u*4),v=c.ni?new Uint32Array(i,c.idx,c.ni):null,f=v?c.ni:u,g=[],y=I=>{let R=m[I*4];return R>=3&&R<=13};for(let I=0;I<f;I+=3){let R=v?v[I]:I,k=v?v[I+1]:I+1,_=v?v[I+2]:I+2;!y(R)&&!y(k)&&!y(_)&&g.push(R,k,_)}let x=h.clone();x.setIndex(g);let b=new Qr(x,o[l]);b.bind(Vt.skeleton,new Ue),b.castShadow=!0,b.receiveShadow=!0,b.frustumCulled=!1,Vt.root.add(b),b.material=o[l].clone(),b.material.colorWrite=b.material.depthWrite=!1})}var ed=new _n;Lt.add(ed);var l1=dt(0,1,0),MM=dt(1,0,0),Cs=.296,$u=.258,zu=new st,Ec=[];function bM(n){let i=.636-(Cs+$u),r=s=>s>=.636?s-i:s>=.334?Cs+(s-.334)*$u/(.636-.334):s*Cs/.334;n.pos=Float32Array.from(n.pos);for(let s=1;s<n.pos.length;s+=3)n.pos[s]=r(n.pos[s]);let a=n.meta.rig;a.wrist[1]-=i;for(let s of[...a.fingers.flatMap(o=>o.pts),...a.thumb])s[1]-=i;return n}async function wM(){let n=bM(await Jg(new URL("./arm/",location.href).href)),e=Pc(512,512,(t,i,r)=>{t.fillStyle="#4a30d4",t.fillRect(0,0,i,r),t.fillStyle="#3dffa0",t.fillRect(0,r-60,i,34),t.fillStyle="#17102f",t.fillRect(0,r-26,i,26);for(let a=0;a<2600;a++)t.fillStyle=`rgba(${Vu()<.5?"0,0,0":"255,255,255"},.05)`,t.fillRect(Vu()*i,Vu()*r,1,3)},!0);for(let t of[-1,1]){let i=new On,r=new On,a=new On;i.add(r),r.position.y=Cs,r.add(a),a.position.y=$u;let s={vmA:{value:new Se},vmP:{value:new F(1,.5,1)},vmR:{value:new Ze},vmE:{value:dt()},vmS:{value:dt()},vmC:{value:.72}},o=qe.viewmodel(tv(n),s),c=new Qr(ev(n,t),o);c.layers.enable(1),c.frustumCulled=!1,c.receiveShadow=!0,c.castShadow=!0,ed.add(c),c.add(i);let l=Qg(a),h=nv(n,t,i,r,a,c,l),u=SM(c,i,r),d=[[-.075,.012],[-.068,.05],[-.045,.071],[-.01,.079],[.04,.077],[.09,.073],[.13,.071],[.165,.07],[.182,.071],[.183,.065],[.168,.059]].map(([g,y])=>new Se(y,g)),p=new es(d,48),m=p.attributes.position;for(let g=0;g<m.count;g++){let y=m.getX(g),x=m.getY(g),b=m.getZ(g),I=Math.atan2(b,y),R=1+.03*Math.sin(5*I+x*38)*Et(x,-.03,.12)+.018*Math.sin(9*I-x*60)*Et(x,-.02,.1);m.setXYZ(g,y*R,x,b*R*.96)}p.computeVertexNormals();let v=qe.viewmodel(new bt({map:e,roughness:.82,side:Nt}),s,!0),f=new We(p,v);f.layers.enable(1),f.frustumCulled=!1,f.castShadow=!0,i.add(f),Ec.push({sign:t,meshes:[c,f],clavicle:i,hinge:r,wristBone:a,arc:l,digits:h,...u,u:s,mats:[o,v],shoulder:dt(),elbow:dt(),wrist:dt(),tip:dt()})}qe.rig=Ec}function Et(n,e,t){return Zt.smoothstep(n,e,t)}function SM(n,e,t){let i=n.skeleton,r=i.bones.length,a=new On,s=[0,1,2].map(()=>new On);a.position.y=Cs,e.add(a);for(let f of s)t.add(f);let o=i.boneInverses[1],c=[...i.bones,a,...s],l=[...i.boneInverses.map(f=>f.clone()),...Array.from({length:4},()=>o.clone())],h=n.geometry,u=h.attributes.position,d=h.attributes.skinIndex,p=h.attributes.skinWeight,m=[.34,.4,.459,.511],v=[1,r+1,r+2,r+3];for(let f=0;f<u.count;f++){let g=u.getY(f);if(g>=m[3]){for(let _=0;_<4;_++)d.getComponent(f,_)===1&&d.setComponent(f,_,r+3);continue}let y=(g-Cs)/.085,x=Et(-y,0,1),b=Et(y,0,1),I=0;for(;I<2&&g>m[I+1];)I++;let R=Et(g,m[I],m[I+1]),k=[[0,x],[r,1-x-b],[v[I],b*(1-R)],[v[I+1],b*R]];d.setXYZW(f,...k.map(_=>_[0])),p.setXYZW(f,...k.map(_=>_[1]))}return n.bind(new Tr(c,l),new Ue),{mid:a,tw:s}}var nl=new We(new Hi(.115,20,14),new li({colorWrite:!1,depthWrite:!1}));nl.castShadow=!0;nl.scale.set(.85,1.15,1);Lt.add(nl);var _c=0,Dr=dt(),pi=n=>n.set(-n.x,n.y,-n.z);function TM(n,e){let t=new xn().setFromQuaternion(n.W[2],"YXZ");return pi(e.set(0,(.094-.034*_c)*Sc,(.07+.034*_c)*Sc).applyEuler(t.set(t.x*.45,n.face+(t.y-n.face)*.5,t.z*.8,"YXZ")).add(n.P[3]))}var bs=dt(),Oo=dt(),ko=dt(),Nu=dt(),c1=dt(),pc=dt(),Oa=dt(),la=dt(),fc=new st,h1=new st,u1=new Ue,Bf=new st,Bu=new st,AM=dt();function EM(){let n=Vt.side.L.arm,e=Vt.side.R.arm;for(let t of Ec){let i=t.sign<0?n:e;ko.copy(i.shoulder),bs.copy(i.elbow),Oo.copy(i.wrist),i.jolt&&(bs.y+=i.jolt*.55,Oo.y+=i.jolt),pi(ko),pi(bs),pi(Oo),ko.y+=di,bs.y+=di,Oo.y+=di,t.shoulder.copy(ko),t.elbow.copy(bs),t.wrist.copy(Oo),t.tip.copy(i.wrist).addScaledVector(i.g,.15),pi(t.tip),t.tip.y+=di,Oa.copy(i.g),la.copy(i.n).negate(),pi(Oa),pi(la),la.addScaledVector(Oa,-la.dot(Oa)).normalize(),pc.crossVectors(Oa,la),fc.setFromRotationMatrix(u1.makeBasis(pc,Oa,la)),Nu.subVectors(Oo,bs).normalize(),c1.subVectors(bs,ko).normalize(),Oa.copy(l1).applyQuaternion(fc),h1.setFromUnitVectors(Oa,Nu).multiply(fc),t.arc.update(Nu,fc),la.copy(i.h),pi(la);let r=(s,o)=>(pc.crossVectors(la,s).normalize().multiplyScalar(-t.sign),o.setFromRotationMatrix(u1.makeBasis(pc,s,AM.crossVectors(pc,s))));r(c1,Bf),r(Nu,Bu),t.clavicle.position.copy(ko),t.clavicle.quaternion.copy(Bf),t.hinge.quaternion.copy(Bf).invert().multiply(Bu),t.mid.quaternion.identity().slerp(t.hinge.quaternion,.5),zu.copy(Bu).invert().multiply(h1);let a=2*Math.atan2(zu.y,zu.w);a=Math.atan2(Math.sin(a),Math.cos(a)),t.tw.forEach((s,o)=>s.quaternion.setFromAxisAngle(l1,a*[.36,.72,1][o])),t.wristBone.quaternion.copy(Bu).invert().multiply(fc);for(let s of t.digits){s.rest===void 0&&(s.rest=s.pivots.map(c=>c.quaternion.clone()));let o=i.curl*(s.thumb?.35:1);s.pivots.forEach((c,l)=>c.quaternion.copy(s.rest[l]).multiply(zu.setFromAxisAngle(MM,-o*(l?1:.55))))}}}var fm=[{who:"me",act:"spike",label:"SPIKE",T:1.6,min:1.25},{who:"him",act:"dig",T:.5,min:.4},{who:"me",act:"set",label:"SET",T:1.55,min:1.2},{who:"him",act:"spike",T:1.6,min:1.25},{who:"me",act:"dig",label:"DIG",T:.56,min:.44},{who:"him",act:"set",T:1.55,min:1.2}],CM=[{who:"me",act:"spike",label:"SPIKE",T:1.42,min:1.22},{who:"him",act:"dig",T:.5,min:.4},{who:"him",act:"set",T:1.42,min:1.22},{who:"him",act:"spike",T:1.42,min:1.22},{who:"me",act:"dig",label:"DIG",T:.56,min:.44},{who:"me",act:"set",label:"SET YOURSELF",T:1.42,min:1.22}],Ke=fm,we=null,Qo=n=>{let e=Ke[n].who;do n=(n+1)%6;while(Ke[n].who!==e);return n},Qf=1,em=0,Mc=.07,De="menu",Qe=0,ht=0,Ge=1.5,En=dt(),rn=dt(),gt=dt(),An=!1,Is=0,I1=0;var Cc=0,Ts=0,ri=0,RM=0,Of=0,kf=0,Rt=0,Rn=0,Cn=0,Hn=0,Gn=0,yi=0,xc=0,tm=0,pr=0,mm=0,bc=0,nm=0,ws=9,gm=dt(),vm=dt(),fr=null,ii=null,im=0,nn={act:"set",t:9,id:"h0"},wt={act:"dig",t:9,id:"m0"},jo=()=>Vt.mover,et=qv();et.tre??=!0;var it=Uu(et.sel),ur="drive",ha="drive",Ic=1,Yu=1,Ga=0,rm=0,As=null,zr=null,Br=!1,Xt=dt(0,-_r,0),ym=()=>zv(it.cat),LM=()=>Zt.lerp(1.3,.72,ym()),am=()=>Math.min(1,it.rally/45),PM=(n,e)=>e?(n==="set"?.2:.13)*Zt.lerp(1,.78,Math.max(ym(),am()*.7))*(1-.38*Math.min(1,it.rally/80)):(n==="set"?.078:.058)*LM()*(1-.28*am()),Pi=.415,el=.5*_r*Pi*Pi,d1=n=>Math.abs(n)<Pi?el*(1-(n/Pi)**2):0,IM=0,di=0,ka=0,on=null,Zi=null,Ft=0,p1=(n,e,t)=>Ft?Math.max(n.act==="spike"?d1(n.t):0,e==="spike"&&t<Pi?d1(t):0):0,f1=(n,e,t,i)=>{if(!Ft)return n;let r=t==="spike"?Et(i,Pi+.42,Pi+.16)*Et(i,Pi-.1,Pi+.1):0,a=e.act==="spike"?Et(e.t,Pi-.04,Pi+.07)*Et(e.t,Pi+.42,Pi+.12):0;return n[0]+=.2*r+.15*a,n[1]+=16*r+9*a,n},DM=()=>{if(Ft<2||Fe.position.z>Fa)return!1;let n=Di.position,e=(Fa-n.z)/(Fe.position.z-n.z);return n.y+(Fe.position.y-n.y)*e<vs},xm=()=>{let n=(Fa-En.z)/gt.z;return n>0&&n<Ge?{k:n,h:En.y+gt.y*n+.5*Xt.y*n*n-vs-Gt}:null},Xo=(n,e)=>PM(n,e)*(Ft>1&&n==="dig"?1.35:1)*(we?n==="dig"?we.hard?.62:1:we.q:1);function Zu(n,e){let t=xm();if(!t||!e&&t.h>=n)return;let i=n-t.h;Xt.y-=2*i/(t.k*(Ge-t.k)),gt.copy(rn).sub(En).divideScalar(Ge).addScaledVector(Xt,-.5*Ge)}function Dc(n,e){n.act=e,n.t=0,n.id="c"+ ++im,(!we||n===wt)&&FM(n===wt?"me":"him")}var mr=(n,e)=>n+Math.random()*(e-n),bn=Zt.clamp,UM={spike:[.34,.05,.5],set:[.48,-.15,.45],dig:[.26,-.16,.12]},_m=[{me:[1.9,-1.3,1.3],him:[2.1,-1.5,1.4]},{me:[1.9,-1.15,.15],him:[2,-1.2,.1]}],td=_m[0],Wn={me:[0,0],him:[0,0]},mi=[0,0],Wu=9;function FM(n){let[e,t,i]=td[n],r=Wn[n];if(!(n==="me"&&Wu<4))for(let a=0;a<12;a++){let s=Math.random()*6.283,o=mr(.45,1.05),c=r[0]*.92+Math.cos(s)*o,l=r[1]*.92+Math.sin(s)*o*.85;if(Math.abs(c)<e&&l>t&&l<i){r[0]=c,r[1]=l;break}}}var qa=()=>{let n=Math.max(3,Ii-Cn-Gn);Kt.faceT=Math.atan2(-Hn-Rn,n),Vt.faceT=Math.atan2(-Rn-Hn,n)};function zM(n){Wu+=n;let e=De==="play"&&Ke[Qe].who==="me",t=De==="play"&&Ke[Qe].who==="him",i=1-Math.exp(-n*4.5);if(mi[0]||mi[1]){Wu=0;let[r,a,s]=td.me,o=Wn.me;o[0]=bn(o[0]-mi[0]*2.1*n,-r,r),o[1]=bn(o[1]+mi[1]*2.1*n,a,s)}!e&&(wt.t>(Ft&&wt.act==="spike"?.46:.28)||Wu<.1)&&(Hn+=(Wn.me[0]-Hn)*i,Gn+=(Wn.me[1]-Gn)*i),!t&&nn.t>(Ft&&nn.act==="spike"?.46:.28)&&De==="play"&&(Rn+=(Wn.him[0]-Rn)*i,Cn+=(Wn.him[1]-Cn)*i),qa()}function Ou(n,e,t,i){let[r,a,s]=UM[n];return[e+mr(-r,r)*i,t+mr(a,s)*i]}function D1(n,e,t=1){Qe=n,ht=0,An=!1,Ln=null,on=null;let i=Ke[n],r=Math.min(1,Is/18),a=.7+.3*r;Ge=Zt.lerp(i.T,i.min,r)*t,En.copy(e);let s=we?.free;we&&(we.free=!1),s&&i.act==="dig"&&(Ge=1.45);let o=i.act==="dig"&&!s?i.who==="him"?ur:ha:null,c=o&&ui[o],l=o==="cut"?i.who==="him"?Ic:Yu:0;if(i.who==="me"?(c&&(Gn=bn(Gn+c.near,-1.6,1.7),Hn=bn(Hn+l*.62,-2.2,2.2)),[Hn,Gn]=i.act==="dig"?Ou("dig",Hn,Gn,a):Ou(i.act,...Wn.me,a),Ft&&(i.act==="spike"?(Gn=mr(1.95,2.2),Hn*=.75):i.act==="set"&&(Gn+=.45)),qa(),ii={act:i.act,p:Vt.predict(i.act,Hn,Gn,Gt),r:Gt},rn.copy(pi(ii.p.clone())),Ft&&i.act==="spike"&&(rn.y+=el)):([Rn,Cn]=i.act==="dig"?Ou("dig",Rn,Cn,a):Ou(i.act,...Wn.him,a),c&&(Rn=bn(Rn+(l?l*.95:Cc*.55),-2.4,2.4),Cn=bn(Cn+c.near,-1.8,1.8),Cc=0),Ft&&(i.act==="spike"?(Cn=mr(1.8,2.1),Rn*=.75):i.act==="set"&&(Cn+=.45)),qa(),rn.copy(Kt.predict(i.act,Rn,Cn,Gt)),fr={act:i.act,p:rn.clone(),r:Gt},rn.z-=Ii,Ft&&i.act==="spike"&&(rn.y+=el),Zi&&rn.set(bn(Rn+Zi.s*mr(1,1.5),-4.2,4.2),Gt,Math.min(-8.2,-Ii+Cn-mr(.1,.9)))),o&&(Ge*=bn(Math.hypot(rn.x-En.x,rn.z-En.z)/6.4,.85,1.3)*(i.who==="me"?Zt.lerp(1.12,.84,ym())*(1-.1*am()):1)/(c.speed||1)),o&&i.who==="him"&&em&&(Ge=Math.hypot(rn.x-En.x,rn.z-En.z)/(em*(c.speed||1))),c?.time&&(Ge=c.time*mr(.96,1.06)),we&&o&&(Ge=Math.max(.4,Ge)),Xt.set(0,-_r,0),c?(Xt.y*=1+c.dip,Xt.x=l*c.side,Ha=c.spin,ua.set(-Math.sign(En.z-rn.z||1),0,0),l&&ua.set(ua.x*.55,-l*Math.sign(En.z-rn.z||1),0).normalize()):ua.set(1,.2,0).normalize(),gt.copy(rn).sub(En).divideScalar(Ge).addScaledVector(Xt,-.5*Ge),Ft&&i.act==="dig"&&i.who==="me"&&(Zu(.05),it.cat>1&&Math.random()<.05)){Zu(-.02,!0);let h=xm();h&&(on={k:h.k,kind:"tape",his:!0})}mm=pr,pr=Math.round(gt.length()*3.6),i.who==="me"&&o&&!c.time&&kt.rush(Ge),!we&&i.who==="him"&&i.act==="spike"&&(ha=Nv(tn[it.cat].pool),Yu=Math.random()<.5?-1:1),Ne.cue(i.who==="me"?i.label:"",et.runs<1&&!we&&i.who==="me"?OM[i.act]:i.who==="me"&&c&&ha!=="drive"&&it.cat<4&&Ft<2?ui[ha].name:"")}function m1(n){let e=Ge-ht+(Rt>0?Rt:0),t=Qe;for(;Ke[t].who!==n;)t=(t+1)%6,e+=Zt.lerp(Ke[t].T,Ke[t].min,Math.min(1,Is/18));return[Ke[t].act,e]}function Mm(n,e,t){if(n!=="set"){D1((Qe+1)%6,Fe.position.clone(),t),Nr.v=n==="spike"?.24:.13,Nr.dir.copy(gt).normalize();return}Rt=Mc,Qf=t,gm.copy(Fe.position),vm.copy(Fe.position).add(dt(0,.085,e==="me"?-.045:.045))}function U1(n,e){return e.copy(En).addScaledVector(gt,n).addScaledVector(Xt,.5*n*n)}function NM(){Ft=et.mode,Xn.mode=Ft,td=_m[Ft?1:0],Vt.run=Kt.run=Ft>0,Zi=on=null,Is=0,it=Uu(et.sel,Ft,tl),Ne.play(it),Wn.me=[0,Ft?-.4:0],Wn.him=[0,Ft?-.4:0],Hn=Gn=0,De="dead",ri=.45,F1()}var gr=dt();function F1(){if(we){$M();return}Qe=5,ht=0,Ge=1,Rt=0,An=!1,[Rn,Cn]=Wn.him,qa(),fr={act:"set",p:Kt.predict("set",Rn,Cn,Gt),r:Gt},gr.copy(fr.p),gr.z-=Ii,Kt.mover.cut(nn.act,nn.t,"set",1),Ne.cue("")}var BM=.8,OM=fM?{spike:"Hold, release on green",set:"Tap on green",dig:"Tap on green"}:{spike:"Hold click, release on green",set:"Click on green",dig:"Click on green"},Ln=null,Rc=!1,$o=0,Es=0,z1=()=>{if(De==="play"&&Ke[Qe].who==="me"&&Ke[Qe].act!=="spike"){B1(.5);return}Rc=!0,$o=0},pa=()=>{Rc=!1,$o=0};function N1(){if(!Rc)return;let n=$o;if(pa(),Ke[Qe].act==="spike"){let e=u2();B1(n,e?{down:"topspin",up:"roll",left:"cut",right:"cut"}[e]:n<.2?"tip":"drive",e==="left"?-1:1)}}function B1(n=.65,e="drive",t=1){if(De!=="play"||An||Ln||Rt>0)return;let i=Ke[Qe];if(i.who!=="me")return;let r=ht-Ge;if(r<-.45)return;let a=Math.abs(r)<=Xo(i.act,1);if(ur=e,Ic=t,!a){An=!0,Ne.miss(r<0?"Too early":"Too late"),kt.swing(),gt.set((Math.random()-.5)*2,r<0?-1:1,-1.2),En.copy(Fe.position),bm();return}if(r<-.01){Ln={p:n,err:r,rate:Math.max(1,-r/(.045+.35*-r))};return}O1(n,r)}function O1(n,e){let t=Ke[Qe],i=Math.abs(e),r=Xo(t.act,0),a=i<=r,s=a?"#":i<=r+(Xo(t.act,1)-r)*.6?"+":"-",o=s2(),c=ui[ur];An=!0,Ln=null,RM=a?1:0,we?(Sm(),we.q={"#":1,"+":.88,"-":.74}[s]):Is++,ii={act:t.act,p:pi(Fe.position.clone()),r:Gt},ii.p.y-=di,Dc(wt,t.act),jo().cut(wt.act,0,Ke[Qo(Qe)].act,2),jo().off.fill(0,19),t.act!=="spike"&&jo().off.fill(0,9),wc=1,Vt.snap=!0,As=t.act==="spike"?ur:null,kt.hit(As==="tip"?"set":t.act,t.act==="set"?.35+.4*n:t.act==="dig"?bn(pr/60,.3,1):As==="tip"?.3:As==="roll"?.42:(.25+.85*n)*(a?1:.85),!0);let l=i<=r*.42;if(Zi=Ft&&t.act==="spike"&&a&&(["drive","topspin"].includes(ur)&&n>=.9&&l||ur==="cut"&&n>=.6&&l||c.time&&it.fast&&["drive","topspin"].includes(it.last.at(-2)))?{s:ur==="cut"?a2():Math.random()<.5?-1:1}:null,we&&(we.kill=!!Zi,Zi=null),Mm(t.act,"me",t.act==="spike"?(em=Zt.lerp(8.2,18.2,n)*(a?1:.93),1):Zt.lerp(.84,1.26,n)),Ft&&t.act==="spike"){let d=xm();if(d){let p=IM=d.h+(a?.12:-.04-.24*bn((i-r)/(Xo(t.act,1)-r),0,1));p<-.13&&!Zi?on={k:d.k,kind:"net"}:p<0&&!Zi?(Zu(-.02,!0),on={k:d.k,kind:"tape"}):Zu(.03)}}if(t.act==="spike"){let d=c.time?0:n;v1(c.time?.16:Zt.lerp(.32,1.15,d)*(a?1:.8),"spike",Et(d,.22,1)*(a?1:.85))}else t.act==="dig"?v1((a?1:.78)*Zt.lerp(.6,1.05,n)*bn(o/42,.8,1.15),"dig",.8*Et(o,38,64)):(pn.y.v+=.22,pn.pitch.v+=.35);if(we&&(t.act==="set"?Ps({k:"c"}):H1(t.act)),on?.kind==="net")return;let h={spike:"A",set:"E",dig:"D"}[t.act];if(we){it.tot[h][s]++,t.act==="spike"&&(it.top=Math.max(it.top,pr)),a?kt.note(Math.min(5,it.hash++)):it.hash=0,Ne.tap(it,{skill:h,grade:s,clean:l,shot:ur,kmh:t.act==="spike"?pr:t.act==="dig"?o:0,early:e<0});return}let u=Ov(it,{skill:h,grade:s,clean:l,shot:ur,p:n,kmh:pr,caught:o,his:ha});I1=it.pts,a&&kt.note(it.hash-1),u.zoneOn&&(Bt.zone=!0,rm=0),u.zoneOff&&(Bt.zone=!1),Ne.touch(it,u,{skill:h,grade:s,clean:l,shot:ur,kmh:t.act==="spike"?pr:t.act==="dig"?o:0,early:e<0,ms:Math.round(i*1e3)})}var qu=[{x:0,v:0},{x:0,v:0}],ca=new Se,g1=dt(),sm=dt(),Vf=dt(),k1=dt(),V1=0,kM=1,Va=0,G1=!1,om=9;function v1(n,e,t=0){let i=e==="spike";yi=(i?.085:.075)*n,bc=(i?.2:.17)*n,tm=(i?1.75:1.35)*n,xc=(i?1.9:1.1)*n,nm=(i?1:.8)*n,ws=0,sm.copy(Fe.position),k1.copy(gt),om=0,G1=i,Va=t,V1=(i?t**2.4:.45*t**2)*kM,Nr.v=(i?.4:.34)*n,i?(pn.pitch.v-=6.4*n,pn.roll.v+=3.2*n,pn.yaw.v+=2.9*n,pn.y.v-=1.3*n,pn.z.v-=1.8*n,qu[1].v+=5*n):(pn.y.v-=2.9*n,pn.pitch.v-=4.2*n,pn.roll.v+=mr(-1.6,1.6),pn.z.v+=2.1*n,qu[0].v-=6.5*n,qu[1].v-=6.5*n);try{navigator.vibrate?.(i?[35,20,25]:[45,15,20])}catch{}}function bm(n){if(we){XM(n||{spike:"A",set:"E",dig:"D"}[Ke[Qe].act]);return}Zi=on=null,De="dead",ri=-.75,Rt=0,Is=0,Xt.set(0,-_r,0),Bt.zone=!1;let e=Vv(it,n||{spike:"A",set:"E",dig:"D"}[Ke[Qe].act]);Ne.cue(""),Ne.ground(it),e||(wm=!0)}function VM(){Zi=null,De="dead",ri=-.95,Rt=0,gt.addScaledVector(Xt,ht),gt.y=-gt.y*.55,gt.x*=.7,gt.z*=.7,Xt.set(0,-_r,0),kt.bounce(1),kt.crowd(1);let n=kv(it);I1=it.pts,Ne.cue(""),Ne.point(it,n)}function GM(){let n=on;if(on=null,U1(n.k,Fe.position),we&&n.kind==="net"&&Ke[(Qe+5)%6].who==="him"){gt.set(gt.x*.1,-.4,-.55),Fe.position.z=Fa-Gt*1.1,Fe.position.y=Math.min(Fe.position.y,vs-.12),Xn.hit(Fe.position,.34),kt.net(1),De="dead",ri=-99,Xt.set(0,-_r,0);return}if(n.kind==="net"){gt.set(gt.x*.1,-.4,(Fe.position.z>Fa,1*.55)),Fe.position.z=Fa+Gt*1.1,Fe.position.y=Math.min(Fe.position.y,vs-.12),Xn.hit(Fe.position,.34),kt.net(1),Ne.miss("Into the net"),bm("A");return}Xn.hit(Fe.position,.13),kt.net(.45),Ne.tape(),En.copy(Fe.position),En.y=Math.max(En.y,vs+Gt),ht=0,Ge=n.d||mr(.72,.86),we&&Ke[Qe].who==="him"&&Tm(Ge+we.w.rtt),Xt.set(0,-_r,0),gt.copy(rn).sub(En).divideScalar(Ge).addScaledVector(Xt,-.5*Ge),Ha*=.3,pr=Math.round(gt.length()*3.6)}var wm=!1,vr=()=>performance.now()/1e3,Ur=n=>Math.round(n*1e3)/1e3,qn=null,Or=null,Lc=!1,il=!1,mc=null,Gf=!1,Ps=n=>qn?.tx({n:we?.n,...n}),y1=n=>String(n||"").replace(/[^\p{L}\p{N} .'_-]/gu,"").slice(0,14),xi=()=>{let n=Or?.seat||0;return[y1(Or?.names[n])||"You",y1(Or?.names[1-n])||"Opponent"]},ku=(n,e,t)=>Array.isArray(n)&&n.length===e&&n.every(i=>Number.isFinite(i)&&Math.abs(i)<=t),HM=n=>n.k==="c"||["spike","set","dig"].includes(n.act)&&[0,1,2,3,4,5].includes(n.i)&&n.d>=.2&&n.d<4&&n.l>=0&&n.l<1&&ku(n.a,2,3)&&ku(n.c,3,900)&&ku(n.e,4,60)&&ku(n.w,2,3)&&(!n.shot||Object.hasOwn(ui,n.shot))&&Math.abs(n.cut)<=1&&(!n.net||Number.isFinite(n.net.k)&&["net","tape"].includes(n.net.kind)),Sm=()=>{it.rally++,it.bestRally=Math.max(it.bestRally,it.rally),Is=it.rally/2};function H1(n){let e=Ke[Qe],t=e.who==="me",i=t?[Hn,Gn]:[Rn,Cn],r=Math.max(0,bc),a=t?Math.max(0,yi)*.97+.68*(r>.17?r-.085:r*r/.34):0;on?.kind==="tape"&&(on.d=mr(.72,.86)),Ps({k:"h",act:n,i:(Qe+3)%6,d:Ur(Ge),l:Ur(a),a:i.map(Ur),c:[-Xt.x,Xt.y,-Xt.z].map(Ur),e:[Ur(Ha),-Ur(ua.x),Ur(ua.y),-Ur(ua.z)],shot:n==="spike"?ur:0,cut:-Ic,w:Wn.me.map(Ur),net:on?{k:Ur(on.k),kind:on.kind,d:on.d}:0,hard:n==="spike"&&we.kill?1:0}),t||Tm(Ge+we.w.rtt)}function WM(n,e){let t=Ge-ht;we.rx.length&&!we.visto&&(we.visto=!0,we.media+=(bn(vr()-we.nom,-.04,.16)-we.media)*.3,we.due=Math.min(we.due,vr()+Math.max(.03,t/1.5)));let i=we.due-vr();return yi>0?ht+e:i<=n?Math.min(Ge,ht+n*1.7):Math.min(Ge,ht+bn(t*n/i,e*.4,n*1.7))}function Tm(n){we.nom=vr()+n,we.due=we.nom+bn(we.media+.02,0,.13),we.visto=!1,we.asked=0}function x1(n,e){De="play",Sm(),Dc(nn,n),Kt.mover.cut(n,0,Ke[Qo(Qe)].act,2),zr=n==="spike"?e:null,kt.hit(zr==="tip"?"set":n,zr==="roll"?.45:zr==="cut"?.75:.92,!1)}function qM(n){Qe=n.i,ht=0,An=!1,Ln=null,Rt=0,we.hard=!!n.hard,Ke[Qe].act==="dig"&&(we.q=1);let e=Ke[Qe];Ge=n.d,En.copy(Fe.position),[Wn.him[0],Wn.him[1]]=n.w,n.shot&&(ha=n.shot,Yu=n.cut),e.who==="me"?([Hn,Gn]=n.a,qa(),ii={act:e.act,p:Vt.predict(e.act,Hn,Gn,Gt),r:Gt},rn.copy(pi(ii.p.clone()))):([Rn,Cn]=n.a,qa(),rn.copy(Kt.predict(e.act,Rn,Cn,Gt)),fr={act:e.act,p:rn.clone(),r:Gt},rn.z-=Ii,Tm(n.d+n.l)),Ft&&e.act==="spike"&&(rn.y+=el),Xt.set(...n.c),Ha=n.e[0],ua.set(n.e[1],n.e[2],n.e[3]),gt.copy(rn).sub(En).divideScalar(Ge).addScaledVector(Xt,-.5*Ge),on=n.net||null,mm=pr,pr=Math.round(gt.length()*3.6);let t=e.act==="dig"&&n.shot&&ui[n.shot];e.who==="me"&&t&&!t.time&&kt.rush(Ge),n.act!=="set"&&(Nr.v=n.act==="spike"?.24:.13,Nr.dir.copy(gt).normalize()),Ne.cue(e.who==="me"?e.label:"",e.who==="me"&&t&&n.shot!=="drive"&&Ft<2?t.name:"")}function jM(){for(;;){let n=we.rx[0];if(!n)return;if(n.n!==we.n){we.rx.shift();continue}let e=De==="play"?Ke[Qe].who==="him"&&Rt<=0&&ht>=Ge-1e-4:De==="dead"&&ri>=.45&&we.serve!==we.seat&&ht>=Ge-.02;if(n.k==="c"){if(!e)return;we.rx.shift(),x1("set"),Rt=Mc,gm.copy(Fe.position),vm.copy(Fe.position).add(dt(0,.085,.045))}else{if(n.act==="set"){if(!(De==="play"&&Rt>0&&Rt<=.001))return}else{if(!e)return;x1(n.act,n.shot)}we.rx.shift(),qM(n)}}}function XM(n){De="dead",ri=-99,Rt=0,on=null,Ln=null,Xt.set(0,-_r,0),it.tot[n]["="]++,it.hash=0,pa(),Ps({k:"f",why:n}),Ne.cue("")}function $M(){let n=we.serve===we.seat;Qe=we.tre?n?0:3:n?2:5,ht=0,Ge=1,Rt=0,An=!0,on=Ln=null,we.free=!0,we.asked=0,we.hard=!1,we.q=1,it.rally=0,Is=0,n?([Hn,Gn]=Wn.me,qa(),ii={act:"set",p:Vt.predict("set",Hn,Gn,Gt),r:Gt},gr.copy(pi(ii.p.clone())),jo().cut(wt.act,wt.t,"set",1)):([Rn,Cn]=Wn.him,qa(),fr={act:"set",p:Kt.predict("set",Rn,Cn,Gt),r:Gt},gr.copy(fr.p),gr.z-=Ii,Kt.mover.cut(nn.act,nn.t,"set",1)),Ne.cue("")}function YM(){De="play",Fe.position.copy(gr),Ha=2,Sm(),ii.p=pi(Fe.position.clone()),Dc(wt,"set"),jo().cut("set",0,Ke[Qo(Qe)].act,2),As=null,wc=1,kt.hit("set",.5,!0),Ps({k:"c"}),Mm("set","me",1)}function lm(n){Ne.contro(null),De="dead",ri=-1e9,Rt=0,on=Ln=null,we.rx.length=0,pa(),Ne.cue(""),Ne.clear(),Ne.hold(n)}function W1(n){we.n=n.n,we.serve=n.serve,we.score=n.score,we.rx.length=0,we.over=!1,De="dead",ri=-1.25,gt.set(0,0,0),Xt.set(0,-_r,0),Rt=0,on=Ln=Zi=null,pa(),Ne.hold(""),Ne.score(we),Ne.say("+",n.serve===we.seat?"Your serve":`${xi()[1]} to serve`,n.score[0]+n.score[1]?"":"First to 7, win by two",1.9)}function ZM(n){let e=Or.cfg;Ft=e.mode,Xn.mode=Ft,td=_m[Ft?1:0],Vt.run=Kt.run=Ft>0,Ke=e.tre?CM:fm,we={w:qn,tre:e.tre,seat:Or.seat,rx:[],q:1,hard:!1,free:!1,due:0,nom:0,media:.02,visto:!1,cfg:e,his:null},qn.active=!0,it=Uu(3,Ft,tl),it.vs=!0,No(),Bt.live=!0,Bt.vol=et.vol/100,Bt.zone=!1,Br=!1,Vt.onStep=Cm,Kt.onStep=(t,i)=>kt.step(i,!1),document.activeElement?.blur(),Wn.me=[0,Ft?-.4:0],Wn.him=[0,Ft?-.4:0],Hn=Gn=Rn=Cn=0,Fe.position.set(0,Gt,-Ii/2-.4),Ne.duel(null),Ne.titolo(""),(document.hidden||!document.hasFocus())&&Ne.notifica(`${xi()[1]} accepted`,"The match is about to start."),Ne.play(it),W1(n),ri=-2.95,Ne.clear(),Ne.contro(xi(),e,t=>{kt.note(t?4:9,t?.11:.14),t||Ne.say("+",n.serve===we?.seat?"Your serve":`${xi()[1]} to serve`,"First to 7, win by two",1.6)})}function KM(n){let e=n.to===we.seat;we.n=n.n,we.serve=n.serve,we.score=n.score,we.rx.length=0,De==="play"&&(gt.addScaledVector(Xt,ht),Xt.set(0,-_r,0)),De="dead",ri=n.win?-1.9:-1.35,Rt=0,on=Ln=null,pa(),we.over=n.win,n.win&&Ps({k:"s",tot:it.tot,top:it.top,best:it.bestRally}),Ne.cue(""),Ne.score(we);let t={A:"on the attack",E:"on the set",D:"on the dig"}[n.why]||"";Ne.say(e?"#":"=",e?"Your point!":"Their point",`${e?`Error by ${xi()[1]}`:"Your error"} ${t}`,1.7)}function q1(){De="over",Bt.zone=!1,Bt.live=!1,qn.active=!1,Ne.endVs({score:we.score,seat:we.seat,names:xi(),mine:{tot:it.tot,top:it.top},his:we.his,best:it.bestRally,cfg:we.cfg,resa:we.resa,fluido:ey(),solo:et.fluido}),Ne.hold(""),!we.resa&&we.score[we.seat]>we.score[1-we.seat]&&kt.fanfare()}async function j1(n){if(n.place!==tl&&await Ko(n.place),await Xu(n.ball),Ft=n.mode,Xn.mode=n.mode,De==="menu"||De==="over"){let e=Xn.mode;Rs(1/60),Pm(),Fr(1/60),Xn.mode=e}}async function Am(){if(Gf=!0,!mc){for(;Gf;){Gf=!1,mc=j1(Or.cfg);try{await mc}catch(n){console.error(n),Ne.duelNote("The court did not load, try again"),mc=null;return}mc=null}qn&&il&&!document.hidden&&qn.tx({k:"ok"})}}function JM(n){if(n.k==="room"){let e=1-n.seat,t=Or,i=n.on[e],r=i&&n.ready[e];Or=n,!we&&!Lc&&n.phase==="lobby"&&(r&&!t?.ready[e]?_1(1):i&&!t?.on[e]?_1(0):!i&&t?.on[e]&&Ne.titolo("")),Ne.duelRoom(n,xi(),Lc),we&&De==="over"&&Ne.rematch(n,xi()),il&&!n.ready[n.seat]&&(n.phase!=="end"||we?.bis)&&Am();return}if(n.k==="go"){if(!Or)return;!we||we.over||De==="over"?ZM(n):W1(n);return}if(n.k==="no"){let e={vuota:"This invite has expired: ask for a new one",piena:"The match has already started with another player",doppia:"The challenge is open in another tab"}[n.why];qn=null,we&&Em(),Ne.duel({guest:!0,dead:e});return}if(n.k==="bye"){we&&De==="over"&&Ne.rematch(null,xi());return}if(!we){n.k==="giu"&&Ne.duelNote("Cannot connect, trying again\u2026");return}n.k==="giu"?De!=="over"&&lm("Connection lost, reconnecting"):n.k==="wait"?De!=="over"&&lm(n.who===we.seat?"Resuming the match":n.off?`${xi()[1]} disconnected, waiting for them to return`:`${xi()[1]} paused the match`):n.k==="c"||n.k==="h"?HM(n)&&we.rx.length<12?we.rx.push(n):window.SCARTO=n:n.k==="p"?KM(n):n.k==="via"?(De!=="over"&&(we.resa=!0,q1()),Ne.rematch(null,xi())):n.k==="s"&&(we.his=n,De==="over"&&Ne.hisStats(n))}function _1(n){let e=xi()[1]==="Opponent"?"Your opponent":xi()[1],t=n?`${e} accepted`:`${e} is here`;(n?[5,7,9]:[3,5]).forEach((i,r)=>setTimeout(()=>kt.note(i,.13),r*130));try{navigator.vibrate?.(n?[60,60,60,60,140]:[60])}catch{}Ne.titolo(t),(document.hidden||!document.hasFocus())&&Ne.notifica(t,n?"Come back to the game: it starts as soon as you return.":"They are about to accept the challenge.")}function QM(){document.hidden?(qn.tx({k:"away"}),we&&De!=="over"&&lm("")):(qn.nudge(),we&&(Bt.live=De!=="over"),il&&(De!=="over"||we?.bis)&&Am())}function e2({code:n,guest:e,name:t,tre:i}){Lc=!!e,il=!e;let r=n||t1();return qn?.close(),qn=r1(r,()=>({n:et.nome||"",host:!Lc,cfg:{mode:et.mode,tre:et.tre,place:et.place,ball:et.ball}}),JM),i1(r)}function t2(){No(),il=!0,qn?.tx({k:"nome",n:et.nome||""}),Am()}function n2(){oa(et),qn&&!Lc&&!we&&qn.tx({k:"cfg",cfg:{mode:et.mode,tre:et.tre,place:et.place,ball:et.ball}})}function i2(){we&&(we.bis=!0,qn?.tx({k:"ok"}))}async function Em(){let n=we;qn?.bye(),qn=Or=null,il=!1,we=null,Ne.contro(null),Ne.titolo(""),Ke=fm,location.hash.startsWith("#match")&&history.replaceState(null,"",location.pathname+location.search),Ne.hold(""),Ne.duel(null),(n||tl!==et.place||Gu!==et.ball||Xn.mode!==et.mode)&&(De="menu",Bt.live=!1,pa(),Rm(),Uc(),Ne.menu(!1),di=ka=0,await j1(et).catch(()=>{}))}function r2(){wm=!1,De="over",Bt.zone=!1,Bt.live=!1;let n=jv(et,it);Ne.end(it,n),n.promo&&kt.fanfare()}var a2=()=>Ic,s2=()=>Ke[Qe].act==="dig"?pr:mm;function M1(){let n=Ke[Qe];Dc(nn,n.act),Kt.mover.cut(n.act,0,Ke[Qo(Qe)].act,2),zr=n.act==="spike"?ha:null,kt.hit(zr==="tip"?"set":n.act,zr==="roll"?.45:zr==="cut"?.75:.92,!1),Mm(n.act,"him")}var gc=dt();function o2(n){let e=Ke[Qe],t=De==="play"&&e.who==="me"&&!An&&!Ln&&Rt<=0&&Ge-ht<.8&&!DM();t&&(qe.toScreen(rn,gc),Ne.at(gc.x,gc.y)),Ne.marker(t?{x:gc.x,y:gc.y,left:Ge-ht,win:Xo(e.act,0)}:null,n)}var l2=()=>De!=="play",vc=dt(0,-9,0),b1=dt(),w1=dt(),Hf=0,Wf=dt(),ua=dt(1,.2,0).normalize(),yc=dt(),Ha=3,qf=0,wc=0,jf=0,Vo=(n,e)=>({x:0,v:0,k:(2*Math.PI*n)**2,c:2*e*2*Math.PI*n}),pn={y:Vo(4.2,.72),pitch:Vo(4.6,.7),roll:Vo(4,.72),yaw:Vo(4.4,.72),x:Vo(3.6,.8),z:Vo(3.4,.75)},Li=matchMedia("(prefers-reduced-motion: reduce)").matches?.25:1;function Cm(n,e){pn.y.v-=.14*e,pn.pitch.v-=.05*e,pn.roll.v+=n*.06*e,kt.step(e,!0)}var Go=(n,e,t,i)=>Math.sin(Ts*n*.09+i)*.6+Math.sin(Ts*e*.09+i*2.1)*.4;function c2(n,e,t,i){let r=De==="play"&&Ke[Qe].who==="me"&&t==="spike"&&!An&&Rt<=0;Rc&&r&&!Ln&&($o=Math.min(1,$o+e/BM));let a=r&&(Rc||Ln)?Et(Ln?Ln.p:$o,0,1):0;Es+=(a-Es)*(1-Math.exp(-e*(a>Es?14:9)));let s=Es*(1-Et(-i,-.16,-.02));if(s<.002)return n;let o=(c,l,h,u)=>{let d=Math.hypot(n[c]+=l*s,n[c+1]+=h*s,n[c+2]+=u*s);n[c]/=d,n[c+1]/=d,n[c+2]/=d};return t==="spike"&&(n[0]+=.05*s,n[1]-=8*s,n[3]-=3*s,n[4]-=7*s,o(9,.26,.3,0),o(12,.16,.22,0),o(19,.28,-.05,-.55),o(22,0,.1,-.45)),n}function S1(n,e,t,i){let r=Et(e,.4,.85)*Et(t,.35,.95),a=i?1:.4,s=Math.sin(Ts*4.2+i);return n[0]+=r*(.018+.006*a*s),n[5]+=r*.09*a*Math.sin(Ts*1.9+i),n[1]+=r*(3+.7*a*Math.sin(Ts*4.2+i+.8)),n[2]+=r*1.2*a*Math.sin(Ts*1.9+i+.5),n}function T1(n,e,t,i){if(!e||t.act!=="spike"||t.t>.5)return n;let r=Et(t.t,0,.07)*(1-Et(t.t,.2,.5));return e==="topspin"?(n[27]-=42*r,n[25]+=10*r,n[1]+=5*r):e==="cut"?(n[26]+=i*38*r,n[27]-=18*r,n[4]+=i*9*r):e==="roll"?n[27]-=22*r:e==="tip"&&(n[27]+=10*r,n[28]=Math.max(.1,n[28]-.1*r)),n}function h2(n,e,t){if(e!=="spike"||!ui[ha].time||t>.6)return n;let i=Et(.6-t,0,.28)*(ha==="tip"?1:.6);return n[3]*=1-.6*i,n[4]*=1-.7*i,n[1]+=3*i,n}var A1=(n,e,t)=>n+Zt.clamp(e-n,-9*t,14*t);function Rs(n){let e=n;yi>0?(yi-=n,e=n*.03):bc>0&&(bc-=n,e=n*Zt.lerp(1,.32,bn(bc/.17,0,1)));let t=(_,U)=>_&&U<.34?_==="tip"?.45:_==="roll"?.72:1:1;we&&jM(),Ts+=e,nn.t+=e*t(zr,nn.t),wt.t+=e*t(As,wt.t);{let _=it.zone&&De==="play"?1:0;Ga+=(_-Ga)*(1-Math.exp(-n*(_?2.2:5))),Ga<.002&&(Ga=0),Tc.zone=_i.zone=qe.zone=Ga,_&&(rm-=n)<=0&&(rm=1.05,kt.heart())}if(De==="play"&&Rt>0){Rt-=e;let _=1-Math.max(0,Rt)/Mc;Fe.position.lerpVectors(gm,vm,_*_),Fe.position.y-=Math.sin(Math.min(1,_*2)*Math.PI)*.018,Rt<=0&&we&&Ke[Qe].who==="him"?Rt=5e-4:Rt<=0&&(Ha=.8,D1((Qe+1)%6,Fe.position.clone(),Qf),Qf=1,we&&H1("set"))}else if(De==="play"){let _=Ke[Qe],U=we&&_.who==="him";U?ht=WM(n,e):ht+=e*(Ln?Ln.rate:1);let W=(_.act==="dig"?.045:.12)/Math.hypot(gt.x+Xt.x*Ge,gt.y+Xt.y*Ge,gt.z);U1(U&&ht>=Ge?Ge+W*(1-Math.exp(-Math.max(0,vr()-we.due)/W)):ht<=Ge?ht:_.who==="me"?Ge+W*(1-Math.exp((Ge-ht)/W)):Ge,Wf),Fe.position.copy(Wf),on&&ht>=on.k?GM():(_.who==="me"&&!An&&ht>Ge&&(ii.p.copy(pi(Wf.clone())),ii.p.y-=di),Ln&&ht>=Ge?(ht=Ge,Fe.position.copy(rn),O1(Ln.p,Ln.err)):U?vr()-Math.max(we.due,we.asked||0)>3.5&&(we.asked=vr(),Ps({k:"x"})):_.who==="him"&&ht>=Ge?(Fe.position.copy(rn),Zi?VM():M1()):_.who==="me"&&!An&&ht>Ge+Xo(_.act,1)&&(An=!0,Dc(wt,_.act),wt.t=ht-Ge,Ne.miss("You missed it"),kt.swing(),En.copy(Fe.position),gt.addScaledVector(Xt,ht),ht=0,bm()))}else if(De==="dead")if(ri+=e,ri<.45&&ri-e<=.45)gt.y-=_r*e,Fe.position.addScaledVector(gt,e),Fe.position.y<Gt&&(Fe.position.y=Gt,gt.y<-.6&&kt.bounce(Math.min(1,-gt.y/6)),Kf?(gt.y*=-.16,gt.x*=.35,gt.z*=.35):(gt.y*=-.62,gt.x*=.8,gt.z*=.8));else{if(we?.over){q1();return}if(wm){r2();return}ri-e<.45&&(Ne.clear(),F1()),ht+=e;let _=Math.min(1,ht/Ge),U=_<.35?0:(_-.35)/.65;Fe.position.set(gr.x,gr.y,gr.z);let W=1.08;_<.35?Fe.position.y=W:Fe.position.y=W+(gr.y-W)*U+4*.55*U*(1-U);let P=we&&we.serve===we.seat;Fe.position.z+=(P?-.1:.1)*(1-U),we?_>=1&&P?YM():ht>Ge+4&&vr()-(we.asked||0)>4&&(we.asked=vr(),Ps({k:"x"})):_>=1&&(De="play",Fe.position.copy(gr),Ha=2,M1())}else De==="menu"&&Fe.position.set(0,1.05,-Ii+.32);Fe.rotateOnWorldAxis(ua,e*Ha),Nr.v*=Math.exp(-e*26),vM(),Hu.copy(gt),De==="play"&&Hu.addScaledVector(Xt,ht),xM(Hu.length()),Jo.position.set(Fe.position.x,.006,Fe.position.z),Jo.material.opacity=yr?0:Zt.clamp(1-Fe.position.y/4,.15,1),Xn.update(e),_i.tick(e),zM(e);let i="set",r=9,a="spike",s=9;if(De==="play"){if([i,r]=m1("him"),[a,s]=m1("me"),Ke[Qe].who==="me"&&An&&Rt>0)s=9;else if(Ke[Qe].who==="me"&&!An){let _=a==="spike"?.035:.012;s<_&&(s=_*Math.exp((s-_)/_*.5))}}else De==="dead"&&ri>=.45&&(we&&we.serve===we.seat?(a="set",s=Math.max(.001,Ge-ht)):r=Math.max(.001,Ge-ht));if(De==="play"&&Rt>0)if(Ke[Qe].who==="him"){let _=Qo(Qe);i=Ke[_].act,r=9}else a=Ke[Qo(Qe)].act,s=9;Kt.feet(e,nn.act,nn.t,nn.id,i,r,"n"+im+i+(De==="dead"),Rn,Cn);{let _=p1(nn,i,r),U=p1(wt,a,s);di>.05&&U<=.05&&Cm(1,1.5),ka>.05&&_<=.05&&kt.step(1,!1),ka=_,di=U,Wa.position.y=ka,Ls.position.y=di,Kt.air=Et(ka,.02,el*.75),Vt.air=Et(di,.02,el*.75)}yc.copy(Fe.position),yc.z+=Ii,yc.y-=ka;let o=Math.max(fr&&i===fr.act&&r<9?ff(i,0,r):0,nn.act&&nn.t<.2?1-Et(nn.t,nn.act==="set"?Mc:0,nn.act==="set"?.18:.11):0);qf=A1(qf,o,e);let c=fr?{...fr,p:nn.t<.2&&Rt>0&&Ke[Qe].who==="him"?yc:fr.p}:null;Kt.pose(f1(T1(h2(S1(Kt.mover.update(e,nn.act,nn.t,i,r),nn.t,r,1.3),i,r),zr,nn,Yu),nn,i,r),e,yc,c,qf);let l=Math.max(ii&&a===ii.act&&(!An||De==="dead"&&we&&ri>=.45)&&s<9?ff(a,0,s):0,wt.t<.2?1-Et(wt.t,wt.act==="set"?Mc:0,wt.act==="set"?.2:.11):0);wc=A1(wc,l,e),Vt.feet(e,wt.act,wt.t,wt.id,a,s,"m"+im+a+(De==="dead"),Hn,Gn);let h=S1(jo().update(e,wt.act,wt.t,a,s),wt.t,s,0),u=pi(Fe.position.clone());u.y-=di,c2(h,e,a,s),T1(h,As,wt,Ic),f1(h,wt,a,s),Vt.pose(h,e,u,ii?{...ii,p:Rt>0&&Ke[Qe].who==="me"?u:ii.p}:null,wc);for(let[_,U]of[[0,"L"],[1,"R"]]){let W=qu[_],P=n/4;for(let j=0;j<4;j++)W.v+=(-7100*W.x-58*W.v)*P*(yi>0?.12:1),W.x+=W.v*P*(yi>0?.12:1);Vt.side[U].arm.jolt=W.x}EM(),TM(Vt,Dr),Dr.y+=di,nl.position.set(Dr.x,Dr.y+.02,Dr.z+.17);for(let _ in pn){let U=pn[_],W=4,P=e/W;for(let j=0;j<W;j++)U.v+=(-U.k*U.x-U.c*U.v)*P,U.x+=U.v*P}let d=Fe.position.x-Dr.x,p=Fe.position.y-Dr.y,m=Math.max(.8,Dr.z-Fe.position.z),v=De==="play"&&Ke[Qe].who==="me",f=v&&Ke[Qe].act==="dig"&&!An?Et(-(Ge-ht),-.45,-.12):wt.act==="dig"&&wt.t<.5?1-Et(wt.t,.25,.5):0,g=De==="menu"?-.03:bn(Math.atan2(p,m)*.34-.05,-.26,.36);g+=(-.2-g)*f;let y=v&&wt.act==="set"&&Rt>0||v&&Ke[Qe].act==="set"&&!An?Et(-(Ge-ht),-.65,-.15):wt.act==="set"&&wt.t<.3?1-Et(wt.t,.1,.3):0;g+=(.16-g)*y;{let _=we?.tre&&v&&!An&&Ke[(Qe+5)%6].who==="me"&&Rt<=0?Et(Ge-ht,.1,.34):0;jf+=(_-jf)*(1-Math.exp(-e*9)),g+=(bn(Math.atan2(p,m)*.62,-.1,.62)-g)*jf}_c+=(f-_c)*(1-Math.exp(-e*9)),qe.back=.4-.33*_c-.12*y,Of+=(g-Of)*(1-Math.exp(-e*8)),kf+=(bn((-Math.atan2(d,m)-Vt.face)*(v&&Ke[Qe].act==="spike"?.62:.42),-.36,.36)-(h[3]+h[4])*.0035-kf)*(1-Math.exp(-e*8));let x=Et(Vt.hip.distanceTo(b1)/Math.max(e,.001),.6,2.2);b1.copy(Vt.hip),Hf+=(x-Hf)*(1-Math.exp(-e*7));let b=Li*(9e-4+.0016*Hf),I=new xn().setFromQuaternion(Vt.W[2],"YXZ");{let _=Math.max(1-Et(wt.t,.2,.45),v&&!An?Et(-(Ge-ht),-.4,-.15):0),U=vc.distanceTo(Dr)>.6;vc.lerp(Dr,U?1:1-Math.exp(-e*Zt.lerp(11,60,_)))}Di.position.set(vc.x+pn.x.x*Li+Go(17,29,43,1)*b*.8,vc.y+pn.y.x*Li+Go(19,31,47,2)*b*.9,vc.z+pn.z.x*Li+Go(15,27,41,3)*b*.6),Di.rotation.set(Of+pn.pitch.x*Li+Go(21,33,52,4)*b,Vt.face+kf+pn.yaw.x*Li+Go(18,31,49,5)*b,-I.z*.45*Li+pn.roll.x*Li+Go(16,28,45,6)*b*1.2),yi<=0&&(tm*=Math.exp(-n*6.2),xc*=Math.exp(-n*Zt.lerp(9,4.6,Va)),xc<.06&&(xc=0)),nm*=Math.exp(-n*(yi>0?1:9)),ws+=n,qe.kick=1-bn(.115*tm*Li,0,.205)+.075*Es*Li,qe.hit=nm*Li,qe.freeze=yi>0;{let _=V1*Li,U=ws/.6;qe.toScreen(sm,g1,ca),qe.rings[0].set(ca.x,ca.y,.19+(.45+.85*_)*(1-Math.exp(-ws*4.2)),U<1?_*Et(ws,0,.07)*(1-U)**1.4:0),yi<=0&&(om+=e),[.035,.08,.14].forEach((W,P)=>{let j=om-W,$=qe.rings[P+1];if(!G1||_<=0||j<=0||j>.46){$.w=0;return}Vf.copy(sm).addScaledVector(k1,W);let Z=Vf.distanceTo(Di.position);qe.toScreen(Vf,g1,ca),$.set(ca.x,ca.y,(Gt*1.35+.5*(1-Math.exp(-j*6)))/Math.max(.5,Z),_*.95*Et(j,0,.08)*(1-j/.46)**1.4)}),qe.flutter.value.set(.0075*_*Math.exp(-ws*5.5),ws)}qe.rush=(yr?1:.6)*Li*(.045+.06*Va)*xc,qe.toScreen(Wa.position.clone().setY(1.3),w1,qe.focus);let R=wt.act!=="set"&&!l2()?(.45+1.05*Va)*(1-Et(wt.t,.1+.08*Va,.34+.16*Va)):0,k=v&&!An&&Ke[Qe].act==="spike"?Et(-(Ge-ht),-.15,-.03)*(.35+.95*Es):0;{let _=Fe.position.distanceTo(Di.position);qe.toScreen(Fe.position,w1,ca),qe.keep.set(ca.x,ca.y,Gt/Math.max(.3,_)*1.25,yi>0?1:0),qe.him.copy(ti.him)}qe.shutter=.04*Math.max(R,k),qe.cap=yi>0?.05+.09*Va:k>R?.08+.12*Es:.07+.33*Va,qe.ball.set(Fe.position.x,Fe.position.y,Fe.position.z,Gt*(1-Nr.v*.3)),[[Kt,1],[Vt,-1]].forEach(([_,U],W)=>["L","R"].forEach((P,j)=>{let $=_.side[P].foot.p;ti.feet[W*2+j].set($.x*U,$.y+(_.side[P].foot.lift||0)+(W?ka:di)*1,$.z*U-(W?0:Ii),.17)})),qe.cull.length||qe.cull.push({o:Kt.root,s:new Bn(dt(),1.5)},{o:Vt.root,s:new Bn(dt(),.86)}),qe.cull[0].s.center.set(Kt.hip.x,1.1+ka,Kt.hip.z-Ii),qe.cull[1].s.center.set(-Vt.hip.x,.72+di,-Vt.hip.z),ti.him.set(Kt.hip.x,0,Kt.hip.z-Ii,Sc),ti.ball.set(Fe.position.x,Fe.position.y,Fe.position.z,Gt),o2(n)}var xr=null,cm=0,nd=null,da=[],rl=new Set;function u2(){for(let o of["Down","Up","Left","Right"])if(rl.has("Arrow"+o))return o.toLowerCase();let n=performance.now(),e=da.findIndex(o=>n-o[0]<140),t=da.at(-1),i=da[Math.max(0,e-1)];if(da=[],!t||e<0)return null;let r=t[1]-i[1],a=t[2]-i[2],s=Math.min(innerWidth,innerHeight)*.055;return Math.hypot(r,a)<Math.max(20,s)?null:Math.abs(r)>Math.abs(a)*1.1?r<0?"left":"right":a<0?"up":"down"}addEventListener("contextmenu",n=>n.preventDefault());var Rm=()=>{xr=null,mi=[0,0]},fn=null,E1=(n,e)=>{let t=n/(fn?44:70),i=-e/(fn?44:70),r=Math.hypot(t,i);return r<.2?[0,0]:[t/Math.max(1,r),i/Math.max(1,r)]},Uc=()=>{fn=null,mi=[0,0],Ne.stick(null)};addEventListener("pointerdown",n=>{if(De==="visit"){if(n.target.closest("button,.ui")||n.button)return;if(n.pointerType==="touch"&&!fn&&n.clientX<innerWidth*.42){fn={id:n.pointerId,o:[n.clientX,n.clientY]},Ne.stick(fn.o,fn.o);return}Yi={id:n.pointerId,x:n.clientX,y:n.clientY};return}if(!(De==="menu"||De==="over"||Br||n.target.closest("button,.ui")||n.button)){if(n.pointerType==="touch"&&!fn&&n.clientX<innerWidth*.42){fn={id:n.pointerId,o:[n.clientX,n.clientY]},Ne.stick(fn.o,fn.o);return}xr===null&&(nd=n.pointerId,xr=n.clientX,cm=n.clientY,da=[[performance.now(),xr,cm]],z1())}});addEventListener("pointermove",n=>{if(fn&&n.pointerId===fn.id){mi=E1(n.clientX-fn.o[0],n.clientY-fn.o[1]),Ne.stick(fn.o,[n.clientX,n.clientY]);return}if(Yi&&n.pointerId===Yi.id){let e=2.6/Math.min(innerWidth,innerHeight);Wt.yaw-=(n.clientX-Yi.x)*e,Wt.pitch=bn(Wt.pitch-(n.clientY-Yi.y)*e,-1.2,1.25),Yi.x=n.clientX,Yi.y=n.clientY;return}xr===null||n.pointerId!==nd||(da.push([performance.now(),n.clientX,n.clientY]),da.length>40&&da.shift(),n.pointerType!=="touch"&&(mi=E1(n.clientX-xr,n.clientY-cm)),Math.abs(n.clientX-xr)>42&&(Cc=Math.sign(n.clientX-xr)))});addEventListener("pointerup",n=>{if(Yi?.id===n.pointerId){Yi=null;return}if(fn&&n.pointerId===fn.id){Uc();return}n.pointerId===nd&&xr!==null&&(da.push([performance.now(),n.clientX,n.clientY]),xr=null,fn||(mi=[0,0]),N1())});addEventListener("pointercancel",n=>{Yi?.id===n.pointerId&&(Yi=null),fn&&n.pointerId===fn.id?Uc():n.pointerId===nd&&(xr=null,fn||(mi=[0,0]),pa())});var al=new Set,hm={KeyW:[0,1],KeyS:[0,-1],KeyA:[-1,0],KeyD:[1,0]},X1=()=>{let n=0,e=0;for(let i of al)n+=hm[i][0],e+=hm[i][1];let t=Math.hypot(n,e)||1;mi=[n/t,e/t]};for(let n of["keydown","keyup"])addEventListener(n,e=>{$1=e.shiftKey});addEventListener("keydown",n=>{hm[n.code]&&(al.add(n.code),X1())});addEventListener("keyup",n=>{al.delete(n.code)&&X1()});addEventListener("blur",()=>{al.clear(),rl.clear(),Rm(),pa()});addEventListener("keydown",n=>{if(n.code==="Space"&&De==="visit"){n.preventDefault(),n.repeat||Wt.jump();return}n.code==="Space"&&n.target.tagName!=="INPUT"&&(n.preventDefault(),n.repeat||((De==="menu"||De==="over")&&id&&!Br&&!we&&!Ne.panel()&&n.target.tagName!=="INPUT"?De==="menu"?Ne.start():Lm():Br||z1())),n.code.startsWith("Arrow")&&(rl.add(n.code),n.preventDefault()),n.code==="ArrowLeft"&&(Cc=-1),n.code==="ArrowRight"&&(Cc=1),n.code==="Escape"&&!Ne.panel()&&(Br?Q1():Fc())});addEventListener("keyup",n=>{n.code==="Space"&&N1(),rl.delete(n.code)});var id=!1;function Lm(){id&&(No(),Bt.live=!0,Bt.vol=et.vol/100,Bt.zone=!1,Br=!1,Vt.onStep=Cm,Kt.onStep=(n,e)=>kt.step(e,!1),document.activeElement?.blur(),NM())}function d2(n){yr=n,mn.castShadow=yr,Tc.fine=yr,Yo(),dM("q").textContent="Quality: "+(yr?"high":"fast")}var $1=!1,Yi=null,Xf=0,Y1=1,Z1=n=>{for(let e of[Wa,Ls,ed,Fe,nl,Jo])e.visible=!n;if(n)for(let e of Ac)e.visible=!1};async function K1(){await _f().catch(()=>{}),en.relief.value=yr?1:0,en.ampio.value=(matchMedia("(pointer:coarse)").matches,1),Tc.vicino=!0,fi==="palestra"?Wt.gym():(await Wt.load(fi,ai,qo),Wt.place(_i.cfg)),No(),kt.passi(),Bt.live=!0,Bt.vol=et.vol/100,Bt.zone=!1,De="visit",Br=!1,Z1(!0);let n=fi!=="palestra";Wt.group.visible=n,_i.walls=!n,Xn.mode=1,Ga=0,Tc.zone=_i.zone=qe.zone=0,Y1=qe.dof,qe.dof=0;for(let e of ti.feet)e.set(0,-9,-900,.16);ti.him.set(0,0,-900,1.78),ti.ball.set(0,-9,-900,.1),qe.him.copy(ti.him),qe.rig=null,Object.assign(qe,{shutter:0,rush:0,hit:0,kick:1.22,freeze:!1});for(let e of qe.rings)e.w=0;qe.keep.w=0,Wt.go(0),Ne.visit(Wt.spots.map(e=>e.name),e=>Wt.go(e),()=>Wt.jump()),document.activeElement?.blur()}function J1(){De="menu",Tc.vicino=!1,en.relief.value=0,qe.kick=1,Z1(!1),Wt.group.visible=!1,_i.walls=!0,Xn.mode=et.mode,qe.dof=Y1,qe.rig=Ec,Bt.live=!1,Yi=null,mi=[0,0],al.clear(),Uc(),Ne.menu(!1),Rs(1/60)}function um(n){Xn.update(n),_i.tick(n);let e=rl,t=(e.has("ArrowLeft")?1:0)-(e.has("ArrowRight")?1:0),i=(e.has("ArrowUp")?1:0)-(e.has("ArrowDown")?1:0);Wt.yaw+=t*1.7*n,Wt.pitch=bn(Wt.pitch+i*1.2*n,-1.2,1.25);let r=Wt.update(n,mi[0],mi[1],$1);Xf+=r,Wt.atterrato&&(Wt.atterrato=!1,kt.step(1,!0,Wt.sotto())),Xf>.78&&(Xf=0,kt.step(.7,!0,Wt.sotto())),Wt.eye(Di.position),Di.rotation.set(Wt.pitch,Wt.yaw,0)}function Fc(){if(De==="visit"){J1();return}if(we){vr()-(we.esc||-9)<3?Em():(we.esc=vr(),Ne.note("Press again to leave the match"));return}De!=="play"&&De!=="dead"||(Br=!0,pa(),Rm(),Uc(),Bt.zone=!1,Bt.live=!1,Ne.menu(!0))}function Q1(){Br=!1,Bt.live=!0,document.activeElement?.blur(),document.body.className="play"+(it.zone?" zone":""),Bt.zone=!!it.zone}var Ne=Jv({save:et,go:Lm,resume:Q1,pause:Fc,onCat:()=>oa(et),onVisit:()=>K1(),duel:{can:zf,open:e2,accept:t2,change:n2,leave:()=>Em(),again:i2},onPick:async(n,e)=>{n==="mode"?(et.mode=e,oa(et),Xn.mode=e):n==="place"?(await Ko(e),et.place=e,oa(et)):(await Xu(e),et.ball=e,oa(et)),id&&(Rs(1/60),n!=="mode"&&Pm(),Fr(1/60))},audio:n=>{et.vol=n,oa(et),Bt.vol=n/100},toggles:{q:()=>(qe.scale=1,Ss=0,d2(!yr),"Quality: "+(yr?"high":"fast")),lens:()=>(qe.wide=!qe.wide,Yo(),"Lens: "+(qe.wide?"action cam":"standard"))}});document.addEventListener("visibilitychange",()=>{if(!dc){if(qn){QM(),document.hidden&&we&&Bt.sleep();return}document.hidden?(De==="visit"?(al.clear(),rl.clear(),mi=[0,0]):Fc(),Bt.sleep()):De==="visit"&&(Bt.live=!0)}});function Pm(){let n=[];Lt.traverse(e=>{(e.isMesh||e.isGroup)&&(n.push([e,e.visible,e.frustumCulled]),e.visible=!0,e.frustumCulled=!1)}),qe.warm=!0,Fr(1/60),Fr(1/60),qe.warm=!1;for(let[e,t,i]of n)e.visible=t,e.frustumCulled=i}var $f=performance.now(),ju=!1,Ss=0,C1=0,Ho=[],dr={n:0,s:0,k:0,di:null},ey=()=>dr.n>300?{fps:Math.round(dr.n/dr.s),salti:Math.round(dr.k/dr.s*60)}:null;function p2(n){let e=we||"solo";if(dr.di!==e){let t=dr.di==="solo"&&ey();t&&(et.fluido=t),Object.assign(dr,{n:0,s:0,k:0,di:e})}dr.n++,dr.s+=n,n>.025&&dr.k++}function dm(n){let e=(n-$f)/1e3,t=Math.min(.05,e);if($f=n,(De==="menu"||De==="over")&&e<.08&&!ju){$f=n-e*1e3,requestAnimationFrame(dm);return}if(De==="visit"&&!ju)um(t),Fr(t);else if(!ju&&!Br&&!Ne.busy&&Ec.length&&(De==="play"&&e<.5&&p2(e),Rs(t),Fr(t),De==="play"&&e<.25&&Ss<3&&(Ho.push(e),Ho.length>=150&&Ke[Qe].who==="him"&&Ke[Qe].act!=="dig"))){Ho.sort((r,a)=>r-a);let i=Ho[Ho.length>>1];Ho.length=0,Ss&&Math.abs(i-C1)<.0012?(Ss=9,qe.scale=1,Yo()):i>.025&&Ss<2&&(Ss++,C1=i,qe.scale*=.86,Yo())}requestAnimationFrame(dm)}var f2=async()=>{await Xu(et.ball).catch(()=>(et.ball="riviera",Xu("riviera"))),await Ko(et.place).catch(()=>(et.place="palestra",Ko("palestra"))),Xn.mode=et.mode},Yf=0,Zf=n=>n.then(e=>(Yf++,window.avvio?.(.42+Yf*.15,["","Pumping up the ball","Putting up the net","Turning on the lights"][Yf]),e));window.avvio?.(.42);Promise.all([Zf(wM()),Zf(_M()),Zf(f2())]).then(async()=>{window.avvio?.(1,"Turning on the lights"),await new Promise(n=>setTimeout(n,60)),id=!0,Rs(1/60),Pm();{let n=zf&&n1();n&&Ne.duel({guest:!0,code:n})}if(Ne.ready(),requestAnimationFrame(dm),location.hash.startsWith("#benchmark")){let n=et.place;ju=!0,Qv({gl:ai.getContext(),relief:e=>{en.relief.value=e},async play(e){await _f(),await Ko(e),et.place=e,Lm();for(let t=0;t<30;t++)Rs(1/60);for(let t=0;t<4;t++)Fr(1/60)},playStep(){Rs(1/900),Fr(1/60)},stop(){De!=="menu"&&Fc()},async visit(e){await K1(),Wt.go(2);for(let t=0;t<4;t++)um(1/60),Fr(1/60)},visitStep(){Wt.yaw+=.012,um(1/60),Fr(1/60)},leave(){J1(),et.place=n}},Ba.filter(e=>e.on).map(e=>[e.id,e.name]))}}).catch(n=>{console.error(n),Ne.fail("Loading failed, please reload")});ai.domElement.addEventListener("webglcontextlost",n=>{if(n.preventDefault(),location.hash.startsWith("#benchmark"))return;let e=0;try{e=+sessionStorage.mia||0,sessionStorage.mia=Date.now()}catch{}Date.now()-e>45e3?(oa(et),location.reload()):(Fc(),Ne.fail("Your device ran out of graphics memory: close some apps and reopen"))});if(new URLSearchParams(location.search).get("capture")==="1"){Ss=9,et.cat=tn.length-1,et.runs=9;let n=0,e=document.createElement("div");e.id="endlogo",e.innerHTML=`<svg viewBox="${qt.box.join(" ")}"><path fill="#fff" fill-rule="evenodd" d="${qt.word}"/><path fill="#3dffa0" d="${qt.mark+qt.ball}"/></svg><p>The next ball is yours.</p>`,document.body.append(e),addEventListener("keydown",t=>{t.target.tagName!=="INPUT"&&(t.code==="KeyL"&&e.classList.toggle("on"),t.code==="KeyH"&&(n=(n+1)%3,document.documentElement.classList.toggle("nohud",n>0),document.documentElement.classList.toggle("noring",n>1)))})}
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
