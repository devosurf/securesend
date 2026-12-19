export function Hands() {
  return <svg className="hands" data-name="handoff" viewBox="0 0 1440 778" width="1440" height="778" aria-hidden="true">
    <defs>
      <linearGradient id="top" x1="0" y1="0" x2=".28" y2="1">
        <stop stopColor="#111"/><stop offset=".52" stopColor="#444"/><stop offset=".88" stopColor="#a4a4a4"/><stop offset="1" stopColor="#ededed"/>
      </linearGradient>
      <linearGradient id="knuckle" x1=".7" y1=".1" x2=".2" y2=".84">
        <stop stopColor="#191919"/><stop offset=".44" stopColor="#555"/><stop offset=".86" stopColor="#adadad"/><stop offset="1" stopColor="#fff"/>
      </linearGradient>
      <linearGradient id="palm" x1=".2" y1="0" x2=".56" y2=".88">
        <stop stopColor="#fff"/><stop offset=".29" stopColor="#888"/><stop offset=".63" stopColor="#343434"/><stop offset="1" stopColor="#050505"/>
      </linearGradient>
      <linearGradient id="finger" x1=".3" y1="0" x2=".78" y2=".9">
        <stop stopColor="#fff"/><stop offset=".4" stopColor="#aaa"/><stop offset=".8" stopColor="#484848"/><stop offset="1" stopColor="#111"/>
      </linearGradient>
      <linearGradient id="print">
        <stop stopColor="var(--accent)" stopOpacity=".14" />
        <stop offset=".125" stopColor="var(--accent)" stopOpacity=".72" />
        <stop offset=".875" stopColor="var(--accent)" stopOpacity=".72" />
        <stop offset="1" stopColor="var(--accent)" stopOpacity=".14" />
      </linearGradient>
      <radialGradient id="screen">
        <stop stopColor="white"/><stop offset=".58" stopColor="#999"/><stop offset="1" stopColor="black"/>
      </radialGradient>
      <pattern id="dots" width="3.3" height="3.3" patternUnits="userSpaceOnUse" patternTransform="rotate(29)">
        <rect width="5" height="5" fill="url(#screen)"/>
      </pattern>
      <filter id="contrast" colorInterpolationFilters="sRGB">
        <feComponentTransfer>
          <feFuncR type="linear" slope="10" intercept="-4.67"/>
          <feFuncG type="linear" slope="10" intercept="-4.67"/>
          <feFuncB type="linear" slope="10" intercept="-4.67"/>
        </feComponentTransfer>
      </filter>
      <mask id="etch">
        <g filter="url(#contrast)">
          <rect width="1440" height="778" fill="black"/>
          <g transform="translate(691 88) scale(.52)">
            <path fill="url(#top)" d="M1465 327 1363 388Q1348 415 1322 429L1292 436 1250 475C1237 486 1210 479 1220 465L1253 428 1293 365Z"/>
            <path fill="url(#top)" stroke="#161616" strokeWidth="3" d="M1409 319Q1367 366 1346 385L1297 409 1242 452C1223 465 1194 456 1207 440L1245 406 1303 356Z"/>
            <path fill="url(#knuckle)" stroke="#161616" strokeWidth="3" d="M1389 315 1341 367Q1322 386 1298 390L1262 398 1204 430C1186 441 1160 432 1166 419Q1169 413 1208 389L1264 354Z"/>
            <path fill="url(#top)" d="M1503 133 1385 219Q1364 235 1334 237L1260 248Q1244 249 1236 261L1173 321Q1162 329 1153 347L1123 391Q1100 408 1112 421C1120 430 1142 421 1153 408L1198 360 1252 333Q1273 330 1294 333L1331 349Q1382 371 1414 340L1509 297Z"/>
            <path fill="url(#knuckle)" d="M1493 281 1408 343Q1390 358 1356 367L1300 378Q1285 383 1274 399L1242 465C1236 486 1215 494 1202 490Q1195 487 1198 473L1212 415Q1215 406 1225 395L1261 338Q1277 318 1317 309L1380 293Z"/>
            <path fill="#121212" d="M1197 354Q1242 320 1274 318L1260 337Q1234 340 1197 354M1219 409Q1223 401 1246 408Q1225 403 1219 409M1166 336Q1184 333 1194 350Q1185 330 1166 336M1287 365Q1359 343 1386 314Q1364 330 1324 333Z"/>
            <path fill="#aaa" d="M1113 413Q1113 402 1135 386Q1148 388 1147 397Q1126 417 1113 413"/>
            <path fill="#a0a0a0" d="M1199 483Q1199 457 1209 452Q1217 456 1215 468L1207 485Z"/>
          </g>
          <g transform="translate(0 201) scale(.52)">
            <path fill="url(#palm)" d="M-46 690 76 626Q94 615 115 582L184 539 237 498Q256 482 263 497Q271 507 248 534L210 568 169 629 83 713Z"/>
            <path fill="url(#finger)" d="M119 669 210 616Q236 609 248 597L269 573 289 541C297 526 315 531 312 552Q310 572 288 605L259 638Q222 662 197 674Z"/>
            <path fill="url(#finger)" stroke="#181818" strokeWidth="3" d="M115 682 229 625 292 602Q310 590 329 572C341 561 362 568 350 587Q342 600 322 614L284 647 207 689Z"/>
            <path fill="url(#finger)" stroke="#181818" strokeWidth="3" d="M116 701 230 653 281 637Q304 630 339 613C365 601 374 620 355 634L307 665Q296 671 266 680L200 708Z"/>
            <path fill="url(#palm)" d="M-53 706 63 638Q73 629 92 619L135 588Q154 572 173 569L218 550Q244 542 248 556Q252 569 229 587L198 611Q191 618 215 626L258 649 302 656 335 647Q352 643 357 655Q361 665 338 675L308 692Q296 697 285 697L233 703Q178 722 141 735L-35 859Z"/>
            <path fill="url(#finger)" d="M73 657Q102 610 135 589L175 565 211 551Q240 537 247 553Q254 565 229 587L196 611Q175 625 166 660Q147 690 86 706Z"/>
            <path fill="#181818" d="M143 612Q174 599 194 616Q177 594 143 612M92 706Q156 697 168 656Q145 690 92 706M205 691Q261 670 312 664Q288 661 205 691M101 634Q95 650 104 673Q102 644 109 627Z"/>
            <path fill="#ddd" d="M216 550Q239 540 246 552L224 569Q211 568 208 559Z"/>
          </g>
          <rect width="1440" height="778" fill="url(#dots)" opacity=".53"/>
        </g>
      </mask>
    </defs>
    <rect mask="url(#etch)" width="1440" height="778" fill="url(#print)"/>
    <defs>
      <path id="token" fill="var(--accent)" d="M3 4C12 8 22 9 29 4C27 11 25 14 22 14L17 14C17 19 18 23 11 29C13 21 8 11 3 4Z" transform="scale(.68)" />
    </defs>
    <use href="#token" x="1240" y="307" className="give" />
    <use href="#token" x="137" y="428" className="receive" />
  </svg>
}
