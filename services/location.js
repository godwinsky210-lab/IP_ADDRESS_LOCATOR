const CONTINENTS = {
  AF: "Africa", NA: "North America", SA: "South America",
  AN: "Antarctica", AS: "Asia", EU: "Europe", OC: "Oceania",
};

const COUNTRY_CONTINENT = {
  US: "NA", CA: "NA", MX: "NA", GT: "NA", BZ: "NA", CU: "NA", DO: "NA", HT: "NA", HN: "NA",
  SV: "NA", NI: "NA", CR: "NA", PA: "NA", JM: "NA", BS: "NA",
  BR: "SA", AR: "SA", CO: "SA", CL: "SA", PE: "SA", VE: "SA", EC: "SA", BO: "SA", PY: "SA",
  UY: "SA", GY: "SA", SR: "SA",
  GB: "EU", DE: "EU", FR: "EU", IT: "EU", ES: "EU", PT: "EU", NL: "EU", BE: "EU", CH: "EU",
  AT: "EU", SE: "EU", NO: "EU", DK: "EU", FI: "EU", PL: "EU", CZ: "EU", SK: "EU", HU: "EU",
  RO: "EU", BG: "EU", GR: "EU", IE: "EU", IS: "EU", LU: "EU", MT: "EU", EE: "EU", LV: "EU",
  LT: "EU", SI: "EU", HR: "EU", BA: "EU", RS: "EU", AL: "EU", MK: "EU", ME: "EU",
  RU: "EU", UA: "EU", BY: "EU",
  CN: "AS", JP: "AS", IN: "AS", KR: "AS", ID: "AS", TH: "AS", VN: "AS", PH: "AS", MY: "AS",
  SG: "AS", PK: "AS", BD: "AS", NP: "AS", LK: "AS", KH: "AS", LA: "AS", MM: "AS", MN: "AS",
  KZ: "AS", UZ: "AS", SA: "AS", AE: "AS", IQ: "AS", IR: "AS", TR: "AS", IL: "AS", JO: "AS",
  LB: "AS", YE: "AS", OM: "AS", QA: "AS", KW: "AS", BH: "AS",
  NG: "AF", ZA: "AF", EG: "AF", KE: "AF", GH: "AF", TZ: "AF", UG: "AF", ET: "AF", CD: "AF",
  CM: "AF", CI: "AF", SN: "AF", MA: "AF", DZ: "AF", TN: "AF", LY: "AF", AO: "AF", MZ: "AF",
  ZW: "AF", ZM: "AF", MW: "AF", MG: "AF", SO: "AF", SD: "AF", SS: "AF", BF: "AF", NE: "AF",
  ML: "AF", TG: "AF", BJ: "AF", RW: "AF", BI: "AF",
  AU: "OC", NZ: "OC", FJ: "OC", PG: "OC", SB: "OC", VU: "OC", WS: "OC", TO: "OC",
};

const COUNTRY_CURRENCY = {
  US: "USD", CA: "CAD", MX: "MXN", BR: "BRL", AR: "ARS", CO: "COP", CL: "CLP", PE: "PEN",
  GB: "GBP", DE: "EUR", FR: "EUR", IT: "EUR", ES: "EUR", PT: "EUR", NL: "EUR", BE: "EUR",
  CH: "CHF", SE: "SEK", NO: "NOK", DK: "DKK", FI: "EUR", PL: "PLN", CZ: "CZK", HU: "HUF",
  RO: "RON", BG: "BGN", GR: "EUR", IE: "EUR", IS: "ISK", RU: "RUB", UA: "UAH",
  CN: "CNY", JP: "JPY", IN: "INR", KR: "KRW", ID: "IDR", TH: "THB", VN: "VND", PH: "PHP",
  MY: "MYR", SG: "SGD", PK: "PKR", BD: "BDT", SA: "SAR", AE: "AED", TR: "TRY", IL: "ILS",
  NG: "NGN", ZA: "ZAR", EG: "EGP", KE: "KES", GH: "GHS", MA: "MAD", DZ: "DZD",
  AU: "AUD", NZ: "NZD",
};

const CURRENCY_SYMBOL = {
  USD: "$", CAD: "CA$", EUR: "€", GBP: "£", JPY: "¥", CNY: "¥", INR: "₹", KRW: "₩",
  BRL: "R$", RUB: "₽", AUD: "A$", NZD: "NZ$", CHF: "CHF", SEK: "kr", NOK: "kr", DKK: "kr",
  PLN: "zł", CZK: "Kč", HUF: "Ft", RON: "lei", BGN: "лв", ISK: "kr", UAH: "₴",
  MXN: "Mex$", ARS: "$", COP: "$", CLP: "$", PEN: "S/.",
  IDR: "Rp", THB: "฿", VND: "₫", PHP: "₱", MYR: "RM", SGD: "S$", PKR: "₨", BDT: "৳",
  SAR: "﷼", AED: "د.إ", TRY: "₺", ILS: "₪",
  NGN: "₦", ZAR: "R", EGP: "E£", KES: "KSh", GHS: "GH₵", MAD: "د.م.", DZD: "د.ج",
};

export async function getIPLocation(ip) {
  const response = await fetch(
    `https://ipinfo.io/${ip}/json?token=${process.env.IPINFO_TOKEN}`,
    { cache: "no-store" },
  );

  const data = await response.json();

  const cc = data.country;

  const continentCode = COUNTRY_CONTINENT[cc] || "";
  const continent = CONTINENTS[continentCode] || "";
  const currencyCode = COUNTRY_CURRENCY[cc] || "";
  const currency = currencyCode ? `${CURRENCY_SYMBOL[currencyCode] || currencyCode} ${currencyCode}` : "";

  let localTime = "";
  if (data.timezone) {
    try {
      localTime = new Intl.DateTimeFormat("en-US", {
        timeZone: data.timezone,
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(new Date());
    } catch {}
  }

  const flag = cc
    ? String.fromCodePoint(...[...cc.toUpperCase()].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65))
    : "";

  return { ...data, continent, currency, localTime, flag };
}
