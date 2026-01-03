let timer;

const countryTimezones = {
  // 🌏 ASIA
  Afghanistan: "Asia/Kabul",
  Armenia: "Asia/Yerevan",
  Azerbaijan: "Asia/Baku",
  Bahrain: "Asia/Bahrain",
  Bangladesh: "Asia/Dhaka",
  Bhutan: "Asia/Thimphu",
  Brunei: "Asia/Brunei",
  Cambodia: "Asia/Phnom_Penh",
  China: "Asia/Shanghai",
  Cyprus: "Asia/Nicosia",
  Georgia: "Asia/Tbilisi",
  India: "Asia/Kolkata",
  Indonesia: "Asia/Jakarta",
  Iran: "Asia/Tehran",
  Iraq: "Asia/Baghdad",
  Israel: "Asia/Jerusalem",
  Japan: "Asia/Tokyo",
  Jordan: "Asia/Amman",
  Kazakhstan: "Asia/Almaty",
  Kuwait: "Asia/Kuwait",
  Kyrgyzstan: "Asia/Bishkek",
  Laos: "Asia/Vientiane",
  Lebanon: "Asia/Beirut",
  Malaysia: "Asia/Kuala_Lumpur",
  Maldives: "Indian/Maldives",
  Mongolia: "Asia/Ulaanbaatar",
  Myanmar: "Asia/Yangon",
  Nepal: "Asia/Kathmandu",
  "North Korea": "Asia/Pyongyang",
  Oman: "Asia/Muscat",
  Pakistan: "Asia/Karachi",
  Philippines: "Asia/Manila",
  Qatar: "Asia/Qatar",
  "Saudi Arabia": "Asia/Riyadh",
  Mauritania: "Africa/Nouakchott",
  Mali: "Africa/Bamako",
  Malta: "Europe/Malta",
  Mexico: "America/Mexico_City",
  Niger: "Africa/Niamey",
  "Lao People's Democratic Republic": "Asia/Vientiane",
  "New Caledonia": "Pacific/Noumea",
  Gabon: "Africa/Libreville",
  Ghana: "Africa/Accra",
  Guatemala: "America/Guatemala",
  Namibia: "Africa/Windhoek",
  Mozambique: "Africa/Maputo",
  Malawi: "Africa/Blantyre",
  Madagascar: "Indian/Antananarivo",
  Maldives: "Indian/Maldives",
  "Central African Republic": "Africa/Bangui",
  Chad: "Africa/Ndjamena",
  Congo: "Africa/Brazzaville",
  Greenland: "America/Nuuk",
  Bahamas: "America/Nassau",
  Barbados: "America/Barbados",
  Belize: "America/Belize",
  Bolivia: "America/La_Paz",
  "El Salvador": "America/El_Salvador",
  "Equatorial Guinea": "Africa/Malabo",
  Eritrea: "Africa/Asmara",
  "Costa Rica": "America/Costa_Rica",
  Djibouti: "Africa/Djibouti",
  Dominica: "America/Dominica",
  "Falkland Islands": "Atlantic/Stanley",
    Fiji: "Pacific/Fiji",
    "Papua New Guinea": "Pacific/Port_Moresby",
    "Faeroe Islands": "Atlantic/Faroe",
  Gabon: "Africa/Libreville",
  Gambia: "Africa/Banjul",
  "Cape Verde": "Atlantic/Cape_Verde",
  "Canary Islands [Spain]": "Atlantic/Canary",
  Vanuatu: "Pacific/Efate",
  "French Polynesia": "Pacific/Tahiti",
  Guam: "Pacific/Guam",
  HongKong: "Asia/Hong_Kong",
  Iraq: "Asia/Baghdad",
  "United Kingdom": "Europe/London",
  "Republic of Congo": "Africa/Brazzaville",
  "Burkina Faso": "Africa/Ouagadougou",
  "Sierra Leone": "Africa/Freetown",
  "Czech Republic": "Europe/Prague",
  Singapore: "Asia/Singapore",
  "South Korea": "Asia/Seoul",
  "South Sudan": "Africa/Juba",
  "Sri Lanka": "Asia/Colombo",
  Syria: "Asia/Damascus",
  Taiwan: "Asia/Taipei",
  Tajikistan: "Asia/Dushanbe",
  Thailand: "Asia/Bangkok",
  Turkey: "Europe/Istanbul",
  Turkmenistan: "Asia/Ashgabat",
  UAE: "Asia/Dubai",
  Uzbekistan: "Asia/Tashkent",
  Vietnam: "Asia/Ho_Chi_Minh",
  Yemen: "Asia/Aden",

  // 🌍 EUROPE
  Albania: "Europe/Tirane",
  Andorra: "Europe/Andorra",
  Austria: "Europe/Vienna",
  Belarus: "Europe/Minsk",
  Belgium: "Europe/Brussels",
  BosniaHerzegovina: "Europe/Sarajevo",
  Bulgaria: "Europe/Sofia",
  Croatia: "Europe/Zagreb",
  CzechRepublic: "Europe/Prague",
  Denmark: "Europe/Copenhagen",
  Estonia: "Europe/Tallinn",
  Finland: "Europe/Helsinki",
  France: "Europe/Paris",
  Germany: "Europe/Berlin",
  Greece: "Europe/Athens",
  Hungary: "Europe/Budapest",
  Iceland: "Atlantic/Reykjavik",
  Ireland: "Europe/Dublin",
  Italy: "Europe/Rome",
  Latvia: "Europe/Riga",
  Liechtenstein: "Europe/Vaduz",
  Lithuania: "Europe/Vilnius",
  Luxembourg: "Europe/Luxembourg",
  Malta: "Europe/Malta",
  Moldova: "Europe/Chisinau",
  Monaco: "Europe/Monaco",
  Montenegro: "Europe/Podgorica",
  Netherlands: "Europe/Amsterdam",
  NorthMacedonia: "Europe/Skopje",
  Norway: "Europe/Oslo",
  Poland: "Europe/Warsaw",
  Portugal: "Europe/Lisbon",
  Romania: "Europe/Bucharest",
  Russia: "Europe/Moscow",
  SanMarino: "Europe/San_Marino",
  Serbia: "Europe/Belgrade",
  Slovakia: "Europe/Bratislava",
  Slovenia: "Europe/Ljubljana",
  Spain: "Europe/Madrid",
  Sweden: "Europe/Stockholm",
  Switzerland: "Europe/Zurich",
  Ukraine: "Europe/Kyiv",
  UK: "Europe/London",
  VaticanCity: "Europe/Vatican",

  // 🌎 NORTH AMERICA
  USA: "America/New_York",
  Canada: "America/Toronto",
  Mexico: "America/Mexico_City",
  Guatemala: "America/Guatemala",
  Belize: "America/Belize",
  Honduras: "America/Tegucigalpa",
  ElSalvador: "America/El_Salvador",
  Nicaragua: "America/Managua",
  CostaRica: "America/Costa_Rica",
  Panama: "America/Panama",
  Cuba: "America/Havana",
  Jamaica: "America/Jamaica",
  Haiti: "America/Port-au-Prince",
  DominicanRepublic: "America/Santo_Domingo",

  // 🌎 SOUTH AMERICA
  Argentina: "America/Argentina/Buenos_Aires",
  Bolivia: "America/La_Paz",
  Brazil: "America/Sao_Paulo",
  Chile: "America/Santiago",
  Colombia: "America/Bogota",
  Ecuador: "America/Guayaquil",
  Guyana: "America/Guyana",
  Paraguay: "America/Asuncion",
  Peru: "America/Lima",
  Suriname: "America/Paramaribo",
  Uruguay: "America/Montevideo",
  Venezuela: "America/Caracas",

  // 🌍 AFRICA
  Algeria: "Africa/Algiers",
  Angola: "Africa/Luanda",
  Benin: "Africa/Porto-Novo",
  Botswana: "Africa/Gaborone",
  BurkinaFaso: "Africa/Ouagadougou",
  Burundi: "Africa/Bujumbura",
  Cameroon: "Africa/Douala",
  Chad: "Africa/Ndjamena",
  Congo: "Africa/Brazzaville",
  DRofCongo: "Africa/Kinshasa",
  Egypt: "Africa/Cairo",
  Ethiopia: "Africa/Addis_Ababa",
  Ghana: "Africa/Accra",
  IvoryCoast: "Africa/Abidjan",
  Kenya: "Africa/Nairobi",
  Libya: "Africa/Tripoli",
  Morocco: "Africa/Casablanca",
  Nigeria: "Africa/Lagos",
  Rwanda: "Africa/Kigali",
  Senegal: "Africa/Dakar",
  Somalia: "Africa/Mogadishu",
  "South Africa": "Africa/Johannesburg",
  Sudan: "Africa/Khartoum",
  Tanzania: "Africa/Dar_es_Salaam",
  Tunisia: "Africa/Tunis",
  Uganda: "Africa/Kampala",
  Zambia: "Africa/Lusaka",
  Zimbabwe: "Africa/Harare",
    CapeVerde: "Atlantic/Cape_Verde",
  "United States Virgin Islands": "America/St_Thomas",
    Seychelles: "Indian/Mahe",
    Mauritius: "Indian/Mauritius",
    Madagascar: "Indian/Antananarivo",
    // 🌎 ANTARCTICA

  // 🌏 OCEANIA
  Australia: "Australia/Sydney",
  "New Zealand": "Pacific/Auckland",
  Fiji: "Pacific/Fiji",
  "Papua New Guinea": "Pacific/Port_Moresby",
  "Solomon Islands": "Pacific/Guadalcanal",
  "United States": "America/New_York",
  "Democratic Republic of the Congo": "Africa/Kinshasa"

};



document.addEventListener("DOMContentLoaded", () => {
  const label = document.getElementById("name");

  document.querySelectorAll(".allPaths").forEach(path => {

    path.addEventListener("mouseenter", () => {
      clearInterval(timer);

      const countryName = path.getAttribute("data-country");
      if (!countryName) return;

      const zone = countryTimezones[countryName];

      if (!zone) {
        label.innerText = `${countryName} · Time unavailable`;
        return;
      }

      const updateTime = () => {
        label.innerText = `${countryName} · ${new Date().toLocaleTimeString(
          "en-US",
          {
            timeZone: zone,
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
          }
        )}`;
      };

      updateTime();
      timer = setInterval(updateTime, 1000);
    });

    path.addEventListener("mouseleave", () => {
      clearInterval(timer);
      label.innerText = "";
    });

  });
});
