import {clamp01} from '../motion';

/**
 * The Sug's emblem, inlined from `site/assets/brand/logo.svg` so it stays
 * vector-crisp at any size and can be animated: the two rings draw on, then
 * the house, leaves, grasses and ground sweep fade in.
 *
 * `draw` is 0→1. At 1 every part is fully rendered, which is also the resting
 * state used by the badges.
 */
export const Logo: React.FC<{
  size: number;
  draw?: number;
  idPrefix?: string;
  style?: React.CSSProperties;
}> = ({size, draw = 1, idPrefix = 'logo', style}) => {
  const id = (name: string) => `${idPrefix}-${name}`;

  const outerLen = 2 * Math.PI * 345;
  const innerLen = 2 * Math.PI * 316;

  const outerDraw = clamp01(draw / 0.42);
  const innerDraw = clamp01((draw - 0.08) / 0.42);

  // Staggered fill groups.
  const house = clamp01((draw - 0.28) / 0.22);
  const leaves = clamp01((draw - 0.38) / 0.22);
  const grasses = clamp01((draw - 0.5) / 0.24);
  const ground = clamp01((draw - 0.62) / 0.2);

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="1017 236 720 720"
      style={{display: 'block', overflow: 'visible', ...style}}
    >
      <title>Sug&rsquo;s Property Services emblem</title>

      <defs>
        <linearGradient id={id('green')} x1="0" y1="1" x2=".85" y2="0">
          <stop offset="0" stopColor="#285c35" />
          <stop offset=".45" stopColor="#4d853f" />
          <stop offset="1" stopColor="#91b95d" />
        </linearGradient>

        <linearGradient id={id('ringGreen')} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#285d38" />
          <stop offset=".55" stopColor="#4f8240" />
          <stop offset="1" stopColor="#67954b" />
        </linearGradient>

        <linearGradient id={id('goldRing')} x1="0" y1=".7" x2="1" y2=".15">
          <stop offset="0" stopColor="#ab8146" />
          <stop offset=".5" stopColor="#e5bd76" />
          <stop offset="1" stopColor="#ffe0a0" />
        </linearGradient>

        <linearGradient id={id('leafGold')} x1="0" y1="1" x2=".65" y2="0">
          <stop offset="0" stopColor="#8eb65b" />
          <stop offset=".48" stopColor="#c6cc7a" />
          <stop offset="1" stopColor="#edc67a" />
        </linearGradient>
      </defs>

      {/* Circular emblem */}
      <circle
        cx="1377"
        cy="596"
        r="345"
        fill="none"
        stroke={`url(#${id('ringGreen')})`}
        strokeWidth="10"
        strokeLinecap="round"
        strokeDasharray={outerLen}
        strokeDashoffset={outerLen * (1 - outerDraw)}
      />
      <circle
        cx="1377"
        cy="596"
        r="316"
        fill="none"
        stroke={`url(#${id('goldRing')})`}
        strokeWidth="10"
        strokeLinecap="round"
        strokeDasharray={innerLen}
        strokeDashoffset={innerLen * (1 - innerDraw)}
      />

      {/* House */}
      <g opacity={house}>
        <path
          fill={`url(#${id('green')})`}
          d="M1146 597 L1211 537 L1211 453 L1269 453 L1269 486 L1376 389 L1453 459 L1443 472 L1376 412 L1248 528 L1252 470 L1228 470 L1228 546 L1189 581 L1228 581 L1228 670 L1211 686 L1211 597 Z"
        />
        <path
          fill={`url(#${id('goldRing')})`}
          d="M1290 512 L1376 432 L1436 488 L1376 446 Z"
        />
        <rect x="1351" y="493" width="21" height="20" rx=".7" fill={`url(#${id('goldRing')})`} />
        <rect x="1381" y="493" width="20" height="20" rx=".7" fill={`url(#${id('goldRing')})`} />
        <rect x="1351" y="521" width="21" height="21" rx=".7" fill={`url(#${id('goldRing')})`} />
        <rect x="1381" y="521" width="20" height="21" rx=".7" fill={`url(#${id('goldRing')})`} />
      </g>

      {/* Upright leaf */}
      <g opacity={leaves}>
        <path
          fill={`url(#${id('leafGold')})`}
          d="M1456 599 C1412 552 1430 503 1466 458 C1486 434 1501 411 1501 386 C1540 422 1559 471 1549 514 L1537 519 C1544 477 1534 441 1508 414 C1504 435 1486 457 1469 480 C1440 519 1436 557 1456 599 Z"
        />
        <path
          fill={`url(#${id('green')})`}
          d="M1465 634 C1447 596 1465 558 1483 525 C1495 503 1502 487 1507 468 C1511 506 1493 535 1480 565 C1470 589 1465 612 1465 634 Z"
        />
        {/* Left leaf */}
        <path
          fill={`url(#${id('green')})`}
          d="M1451 654 C1439 608 1417 584 1380 575 C1344 566 1305 570 1273 534 C1281 600 1297 642 1334 662 C1360 676 1392 677 1424 670 L1415 660 C1380 667 1354 660 1332 643 C1308 624 1293 596 1287 557 C1312 571 1346 573 1376 582 C1411 593 1432 619 1451 654 Z"
        />
        {/* Right leaf */}
        <path
          fill={`url(#${id('green')})`}
          d="M1485 604 C1497 560 1523 534 1563 524 C1598 514 1630 517 1662 528 C1642 540 1632 559 1619 581 C1596 622 1560 634 1509 630 L1519 618 C1562 623 1589 608 1609 577 C1620 560 1626 544 1634 537 C1599 527 1567 532 1540 549 C1517 563 1500 584 1485 604 Z"
        />
        {/* Stems */}
        <path
          fill={`url(#${id('green')})`}
          d="M1452 721 C1450 667 1415 624 1337 598 C1426 611 1459 657 1465 719 Z"
        />
        <path
          fill={`url(#${id('green')})`}
          d="M1478 720 C1456 646 1487 589 1585 557 C1513 598 1471 648 1490 718 Z"
        />
      </g>

      {/* Grasses */}
      <g opacity={grasses}>
        <path fill={`url(#${id('green')})`} d="M1139 770 C1132 741 1115 721 1093 705 C1128 713 1148 740 1158 770 Z" />
        <path fill={`url(#${id('green')})`} d="M1157 772 C1150 714 1124 674 1091 642 C1145 668 1173 718 1181 775 Z" />
        <path fill={`url(#${id('green')})`} d="M1179 775 C1167 694 1139 625 1097 569 C1160 618 1195 701 1203 775 Z" />
        <path fill={`url(#${id('green')})`} d="M1191 776 C1198 716 1228 666 1285 642 C1243 676 1217 720 1209 778 Z" />
        <path fill={`url(#${id('green')})`} d="M1224 775 C1228 731 1244 695 1273 668 C1255 706 1248 741 1247 773 Z" />
        <path fill={`url(#${id('green')})`} d="M1250 771 C1264 724 1286 692 1320 676 C1292 704 1277 734 1269 767 Z" />
        <path fill={`url(#${id('green')})`} d="M1555 719 C1551 691 1539 670 1525 656 C1550 665 1565 686 1572 720 Z" />
        <path fill={`url(#${id('green')})`} d="M1579 721 C1578 688 1570 661 1556 641 C1581 656 1594 683 1597 724 Z" />
        <path fill={`url(#${id('green')})`} d="M1590 725 C1594 660 1622 605 1664 572 C1634 615 1614 672 1609 730 Z" />
        <path fill={`url(#${id('green')})`} d="M1607 731 C1619 689 1638 662 1667 649 C1644 674 1631 703 1626 737 Z" />
      </g>

      {/* Ground */}
      <g opacity={ground}>
        <path
          fill={`url(#${id('green')})`}
          d="M1016 724 C1123 799 1225 767 1344 735 C1488 695 1615 703 1737 782 C1602 725 1490 718 1352 759 C1222 798 1112 798 1016 724 Z"
        />
        <path
          fill={`url(#${id('green')})`}
          d="M1199 821 C1291 822 1361 792 1430 772 C1503 751 1562 753 1624 772 C1550 760 1496 776 1436 795 C1351 823 1268 835 1199 821 Z"
        />
      </g>
    </svg>
  );
};
