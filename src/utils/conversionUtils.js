// Unit conversion utilities
import currencies from './currencies-data.js';

export const unitCategories = {
  length: {
    name: 'Length',
    units: {
      m: { name: 'Meter', factor: 1 },
      km: { name: 'Kilometer', factor: 1000 },
      cm: { name: 'Centimeter', factor: 0.01 },
      mm: { name: 'Millimeter', factor: 0.001 },
      mi: { name: 'Mile', factor: 1609.344 },
      yd: { name: 'Yard', factor: 0.9144 },
      ft: { name: 'Foot', factor: 0.3048 },
      in: { name: 'Inch', factor: 0.0254 },
      nm: { name: 'Nautical Mile', factor: 1852 },
      um: { name: 'Micrometer', factor: 0.000001 },
      angstrom: { name: 'Angstrom', factor: 1e-10 },
      mil: { name: 'Mil', factor: 0.0000254 },
      rod: { name: 'Rod', factor: 5.0292 },
      furlong: { name: 'Furlong', factor: 201.168 },
      league: { name: 'League', factor: 4828.032 },
      lightyear: { name: 'Light Year', factor: 9.461e15 },
      au: { name: 'Astronomical Unit', factor: 1.496e11 },
      parsec: { name: 'Parsec', factor: 3.086e16 },
      // Desi/Traditional Units
      gaz: { name: 'Gaz/Gaj', factor: 0.9144 },
      gaj: { name: 'Gaj', factor: 0.9144 },
      hath: { name: 'Hath', factor: 0.508 },
      biswa: { name: 'Biswa', factor: 12.552 },
      karam: { name: 'Karam', factor: 1.8288 },
      chain: { name: 'Chain', factor: 20.1168 },
      hand: { name: 'Hand', factor: 0.1016 },
      palm: { name: 'Palm', factor: 0.0762 },
      span: { name: 'Span', factor: 0.2286 },
      finger: { name: 'Finger', factor: 0.1143 },
      cubit: { name: 'Cubit', factor: 0.4572 },
      ell: { name: 'Ell', factor: 1.143 },
      fathom: { name: 'Fathom', factor: 1.8288 },
      cable: { name: 'Cable', factor: 185.2 },
      shaku: { name: 'Shaku', factor: 0.303 },
      sun: { name: 'Sun', factor: 0.0303 },
      ri: { name: 'Ri', factor: 3927 },
      chek: { name: 'Chek', factor: 0.2286 },
      dhanush: { name: 'Dhanush', factor: 1.8288 },
      angul: { name: 'Angul', factor: 0.01905 },
      muzham: { name: 'Muzham', factor: 0.9144 },
      viral: { name: 'Viral', factor: 0.00381 },
      // More units
      decameter: { name: 'Decameter', factor: 10 },
      hectometer: { name: 'Hectometer', factor: 100 },
      decimeter: { name: 'Decimeter', factor: 0.1 },
      nanometer: { name: 'Nanometer', factor: 1e-9 },
      picometer: { name: 'Picometer', factor: 1e-12 },
      femtometer: { name: 'Femtometer', factor: 1e-15 },
      megameter: { name: 'Megameter', factor: 1000000 },
      gigameter: { name: 'Gigameter', factor: 1000000000 },
      twip: { name: 'Twip', factor: 0.000017638888888889 },
      point: { name: 'Point', factor: 0.00035277777777778 },
      pica: { name: 'Pica', factor: 0.0042333333333333 },
      line: { name: 'Line', factor: 0.0021166666666667 },
      barleycorn: { name: 'Barleycorn', factor: 0.0084666666666667 },
      digit: { name: 'Digit', factor: 0.01905 },
      nail: { name: 'Nail', factor: 0.05715 },
      link: { name: 'Link', factor: 0.201168 },
      perch: { name: 'Perch', factor: 5.0292 },
      pole: { name: 'Pole', factor: 5.0292 },
      rope: { name: 'Rope', factor: 6.096 },
      cubit_uk: { name: 'Cubit (UK)', factor: 0.4572 },
      cubit_roman: { name: 'Cubit (Roman)', factor: 0.444 },
      pace: { name: 'Pace', factor: 1.524 },
      step: { name: 'Step', factor: 0.762 },
      vara: { name: 'Vara', factor: 0.835 },
      vara_california: { name: 'Vara (California)', factor: 0.8382 },
      vara_mexican: { name: 'Vara (Mexican)', factor: 0.8467 },
      vara_portuguese: { name: 'Vara (Portuguese)', factor: 1.1 },
      vara_texas: { name: 'Vara (Texas)', factor: 0.8467 },
      arpent: { name: 'Arpent', factor: 58.5216 },
      arpent_french: { name: 'Arpent (French)', factor: 191.835 },
      alen: { name: 'Alen', factor: 0.6 },
      alen_danish: { name: 'Alen (Danish)', factor: 0.6277 },
      alen_swedish: { name: 'Alen (Swedish)', factor: 0.5938 },
      arms_length: { name: 'Arms Length', factor: 0.7 },
      bamboo: { name: 'Bamboo', factor: 3.6576 },
      bee_space: { name: 'Bee Space', factor: 0.0065 },
      bohr: { name: 'Bohr', factor: 5.29177e-11 },
      braccio: { name: 'Braccio', factor: 0.7 },
      braza_argentina: { name: 'Braza (Argentina)', factor: 1.7 },
      braza: { name: 'Braza', factor: 1.67 },
      braza_spanish: { name: 'Braza (Spanish)', factor: 1.674 },
      button: { name: 'Button', factor: 0.00635 },
      cable_uk: { name: 'Cable (UK)', factor: 185.3184 },
      cable_us: { name: 'Cable (US)', factor: 219.456 },
      cape_foot: { name: 'Cape Foot', factor: 0.30479726 },
      cape_inch: { name: 'Cape Inch', factor: 0.025399772 },
      cape_rood: { name: 'Cape Rood', factor: 3.778296 },
      chinese_foot: { name: 'Chinese Foot', factor: 0.3148 },
      chinese_inch: { name: 'Chinese Inch', factor: 0.03148 },
      chinese_yard: { name: 'Chinese Yard', factor: 0.9144 },
      city_block_midwest: { name: 'City Block (Midwest)', factor: 100.584 },
      city_block_east_us: { name: 'City Block (East US)', factor: 80.4672 },
      city_block_us_west: { name: 'City Block (US West)', factor: 100.584 },
      cuadra: { name: 'Cuadra', factor: 84 },
      cuadra_argentina: { name: 'Cuadra (Argentina)', factor: 130 },
      cubit_egypt: { name: 'Cubit (Egypt)', factor: 0.45 },
      decimeter: { name: 'Decimeter', factor: 0.1 },
      didot_point: { name: 'Didot Point', factor: 0.000376065 },
      digit: { name: 'Digit', factor: 0.01905 },
      diraa: { name: 'Diraa', factor: 0.58 },
      dong: { name: 'Dong', factor: 0.0381 },
      douzieme: { name: 'Douzième', factor: 0.000188 },
      dra_russia: { name: 'Dra (Russia)', factor: 1.778 },
      dra_iraq: { name: 'Dra (Iraq)', factor: 1.778 },
      ell: { name: 'Ell', factor: 1.143 },
      em: { name: 'Em', factor: 0.0042333 },
      exameter: { name: 'Exameter', factor: 1e18 },
      faden: { name: 'Faden', factor: 1.8288 },
      fall: { name: 'Fall', factor: 6.096 },
      fall_scottish: { name: 'Fall (Scottish)', factor: 5.67 },
      fathom: { name: 'Fathom', factor: 1.8288 },
      fermi: { name: 'Fermi', factor: 1e-15 },
      finger: { name: 'Finger', factor: 0.1143 },
      fingerbreadth: { name: 'Fingerbreadth', factor: 0.01905 },
      fist: { name: 'Fist', factor: 0.1 },
      fleuve: { name: 'Fleuve', factor: 6 },
      foot_cairo: { name: 'Foot (Cairo)', factor: 0.3 },
      foot_french: { name: 'Foot (French)', factor: 0.3248 },
      foot_german: { name: 'Foot (German)', factor: 0.316 },
      foot_iraq: { name: 'Foot (Iraq)', factor: 0.316 },
      foot_italian: { name: 'Foot (Italian)', factor: 0.296 },
      foot_survey: { name: 'Foot (Survey)', factor: 0.3048006096 },
      foot_nautical: { name: 'Foot (Nautical)', factor: 0.1852 },
      furlong: { name: 'Furlong', factor: 201.168 },
      gigameter: { name: 'Gigameter', factor: 1000000000 },
      gigaparsec: { name: 'Gigaparsec', factor: 3.086e25 },
      goad: { name: 'Goad', factor: 1.3716 },
      gry: { name: 'Gry', factor: 0.000211667 },
      hand: { name: 'Hand', factor: 0.1016 },
      handbreadth: { name: 'Handbreadth', factor: 0.0762 },
      hat: { name: 'Hat', factor: 0.5 },
      hectometer: { name: 'Hectometer', factor: 100 },
      heer: { name: 'Heer', factor: 731.52 },
      hubble: { name: 'Hubble', factor: 9.461e25 },
      hvat: { name: 'Hvat', factor: 1.8965 },
      inch: { name: 'Inch', factor: 0.0254 },
      iran: { name: 'Iran', factor: 1.12 },
      ken: { name: 'Ken', factor: 2.118 },
      kerat: { name: 'Kerat', factor: 0.0285 },
      kilofoot: { name: 'Kilofoot', factor: 304.8 },
      kiloparsec: { name: 'Kiloparsec', factor: 3.086e19 },
      kiloyard: { name: 'Kiloyard', factor: 914.4 },
      klafter: { name: 'Klafter', factor: 1.8965 },
      klick: { name: 'Klick', factor: 1000 },
      lap: { name: 'Lap', factor: 400 },
      lap_pool: { name: 'Lap (Pool)', factor: 50 },
      league: { name: 'League', factor: 4828.032 },
      league_nautical: { name: 'League (Nautical)', factor: 5556 },
      light_second: { name: 'Light Second', factor: 299792458 },
      light_minute: { name: 'Light Minute', factor: 17987547480 },
      light_hour: { name: 'Light Hour', factor: 1079252848800 },
      light_day: { name: 'Light Day', factor: 25902068371200 },
      li_china: { name: 'Li (China)', factor: 500 },
      li_imperial: { name: 'Li (Imperial)', factor: 644 },
      lieue: { name: 'Lieue', factor: 4828.032 },
      lieue_metric: { name: 'Lieue (Metric)', factor: 4000 },
      lieue_nautical: { name: 'Lieue (Nautical)', factor: 5556 },
      ligne: { name: 'Ligne', factor: 0.0021167 },
      ligne_swiss: { name: 'Ligne (Swiss)', factor: 0.002256 },
      link: { name: 'Link', factor: 0.201168 },
      lug: { name: 'Lug', factor: 5.0292 },
      marathon: { name: 'Marathon', factor: 42194.988 },
      mark_twain: { name: 'Mark Twain', factor: 3.6576 },
      megameter: { name: 'Megameter', factor: 1000000 },
      megaparsec: { name: 'Megaparsec', factor: 3.086e22 },
      meile_austrian: { name: 'Meile (Austrian)', factor: 7586 },
      meile_geographisch: { name: 'Meile (Geographisch)', factor: 7420.42 },
      meile: { name: 'Meile', factor: 7532.5 },
      meter: { name: 'Meter', factor: 1 },
      metric_mile: { name: 'Metric Mile', factor: 1500 },
      metro: { name: 'Metro', factor: 1 },
      microinch: { name: 'Microinch', factor: 2.54e-8 },
      micron: { name: 'Micron', factor: 1e-6 },
      miglio: { name: 'Miglio', factor: 1628 },
      mil: { name: 'Mil', factor: 0.0000254 },
      mile_irish: { name: 'Mile (Irish)', factor: 2048 },
      mile_scottish: { name: 'Mile (Scottish)', factor: 1814.2 },
      mile_survey: { name: 'Mile (Survey)', factor: 1609.3472 },
      milla: { name: 'Milla', factor: 1392 },
      millimeter: { name: 'Millimeter', factor: 0.001 },
      millionth_of_an_inch: { name: 'Millionth of an Inch', factor: 2.54e-8 },
      mina: { name: 'Mina', factor: 1.524 },
      myriameter: { name: 'Myriameter', factor: 10000 },
      nail: { name: 'Nail', factor: 0.05715 },
      nanon: { name: 'Nanon', factor: 1e-9 },
      nanometer: { name: 'Nanometer', factor: 1e-9 },
      nautical_league: { name: 'Nautical League', factor: 5556 },
      nautical_mile: { name: 'Nautical Mile', factor: 1852 },
      pace_roman: { name: 'Pace (Roman)', factor: 1.48 },
      palm: { name: 'Palm', factor: 0.0762 },
      palm_dutch: { name: 'Palm (Dutch)', factor: 0.0762 },
      palm_tamil: { name: 'Palm (Tamil)', factor: 0.0762 },
      parasang: { name: 'Parasang', factor: 6000 },
      paris_foot: { name: 'Paris Foot', factor: 0.3248 },
      parsec: { name: 'Parsec', factor: 3.086e16 },
      pe: { name: 'Pe', factor: 1.524 },
      pearl: { name: 'Pearl', factor: 0.00175 },
      perch: { name: 'Perch', factor: 5.0292 },
      perch_ireland: { name: 'Perch (Ireland)', factor: 6.4008 },
      pertica: { name: 'Pertica', factor: 2.96 },
      pes: { name: 'Pes', factor: 0.296 },
      petameter: { name: 'Petameter', factor: 1e15 },
      pica: { name: 'Pica', factor: 0.0042333333333333 },
      picometer: { name: 'Picometer', factor: 1e-12 },
      pie_argentina: { name: 'Pie (Argentina)', factor: 0.2889 },
      pie_italian: { name: 'Pie (Italian)', factor: 0.298 },
      pie: { name: 'Pie', factor: 0.2786 },
      pied_du_roi: { name: 'Pied du Roi', factor: 0.3248 },
      pik: { name: 'Pik', factor: 0.7112 },
      pipe: { name: 'Pipe', factor: 7.62 },
      planck_length: { name: 'Planck Length', factor: 1.616e-35 },
      point: { name: 'Point', factor: 0.00035277777777778 },
      pole: { name: 'Pole', factor: 5.0292 },
      pouce: { name: 'Pouce', factor: 0.02707 },
      pu: { name: 'Pu', factor: 1.778 },
      pygme: { name: 'Pygme', factor: 0.346 },
      q: { name: 'Q', factor: 0.00025 },
      quadrant: { name: 'Quadrant', factor: 1e7 },
      quarter: { name: 'Quarter', factor: 402.336 },
      quarter_print: { name: 'Quarter (Print)', factor: 0.000254 },
      range: { name: 'Range', factor: 4828.032 },
      reed: { name: 'Reed', factor: 2.7432 },
      ri: { name: 'Ri', factor: 3927 },
      ridge: { name: 'Ridge', factor: 6.4008 },
      river: { name: 'River', factor: 4828.032 },
      rod: { name: 'Rod', factor: 5.0292 },
      roede: { name: 'Roede', factor: 109.11 },
      rood: { name: 'Rood', factor: 3.778 },
      rope: { name: 'Rope', factor: 6.096 },
      royal_foot: { name: 'Royal Foot', factor: 0.3248 },
      rute: { name: 'Rute', factor: 3.758 },
      sadzhen: { name: 'Sadzhen', factor: 2.1336 },
      Scandinavian_mile: { name: 'Scandinavian Mile', factor: 10000 },
      siriometer: { name: 'Siriometer', factor: 1.496e13 },
      smoot: { name: 'Smoot', factor: 1.702 },
      span: { name: 'Span', factor: 0.2286 },
      spat: { name: 'Spat', factor: 1e12 },
      stadium: { name: 'Stadium', factor: 185 },
      step: { name: 'Step', factor: 0.762 },
      stick: { name: 'Stick', factor: 3.048 },
      story: { name: 'Story', factor: 3.3 },
      stride: { name: 'Stride', factor: 1.524 },
      stride_roman: { name: 'Stride (Roman)', factor: 1.48 },
      terameter: { name: 'Terameter', factor: 1e12 },
      toise: { name: 'Toise', factor: 1.949 },
      twip: { name: 'Twip', factor: 0.000017638888888889 },
      u: { name: 'U', factor: 0.00025 },
      vara: { name: 'Vara', factor: 0.835 },
      vara_de_tarea: { name: 'Vara de Tarea', factor: 2.505 },
      vara_portuguese: { name: 'Vara (Portuguese)', factor: 1.1 },
      vara_mexican: { name: 'Vara (Mexican)', factor: 0.8467 },
      vergee: { name: 'Vergee', factor: 201.17 },
      verst: { name: 'Verst', factor: 1066.8 },
      wah: { name: 'Wah', factor: 2 },
      yard: { name: 'Yard', factor: 0.9144 },
      yoctometer: { name: 'Yoctometer', factor: 1e-24 },
      yottameter: { name: 'Yottameter', factor: 1e24 },
      zeptometer: { name: 'Zeptometer', factor: 1e-21 },
      zettameter: { name: 'Zettameter', factor: 1e21 },
      zoll: { name: 'Zoll', factor: 0.0263 },
    }
  },
  weight: {
    name: 'Weight',
    units: {
      kg: { name: 'Kilogram', factor: 1 },
      g: { name: 'Gram', factor: 0.001 },
      mg: { name: 'Milligram', factor: 0.000001 },
      lb: { name: 'Pound', factor: 0.45359237 },
      oz: { name: 'Ounce', factor: 0.028349523125 },
      ton: { name: 'Metric Ton', factor: 1000 },
      st: { name: 'Stone', factor: 6.35029318 },
      t: { name: 'Tonne', factor: 1000 },
      ct: { name: 'Carat', factor: 0.0002 },
      grain: { name: 'Grain', factor: 0.00006479891 },
      dr: { name: 'Dram', factor: 0.0017718451953125 },
      quarter: { name: 'Quarter', factor: 12.70058636 },
      hundredweight: { name: 'Hundredweight', factor: 50.80234544 },
      slug: { name: 'Slug', factor: 14.593903 },
      earth_mass: { name: 'Earth Mass', factor: 5.972e24 },
      solar_mass: { name: 'Solar Mass', factor: 1.989e30 },
      // Desi/Traditional Weight Units
      maund: { name: 'Maund', factor: 37.3242 },
      maund_pakistan: { name: 'Maund (Pakistan)', factor: 40 },
      maund_india: { name: 'Maund (India)', factor: 37.3242 },
      tola: { name: 'Tola', factor: 0.0116638 },
      tola_pakistan: { name: 'Tola (Pakistan)', factor: 0.0125 },
      tola_india: { name: 'Tola (India)', factor: 0.0116638 },
      seer: { name: 'Seer', factor: 0.933105 },
      seer_pakistan: { name: 'Seer (Pakistan)', factor: 1 },
      seer_india: { name: 'Seer (India)', factor: 0.933105 },
      chattak: { name: 'Chattak', factor: 0.058319 },
      pavan: { name: 'Pavan', factor: 0.0116638 },
      bhori: { name: 'Bhori', factor: 0.0116638 },
      ratti: { name: 'Ratti', factor: 0.00012125 },
      masha: { name: 'Masha', factor: 0.000972 },
      dharni: { name: 'Dharni', factor: 2.3327625 },
      man: { name: 'Man', factor: 37.3242 },
      kati: { name: 'Kati', factor: 0.5 },
      catty: { name: 'Catty', factor: 0.6 },
      tael: { name: 'Tael', factor: 0.0375 },
      tael_hong_kong: { name: 'Tael (Hong Kong)', factor: 0.037799 },
      tael_china: { name: 'Tael (China)', factor: 0.05 },
      tael_taiwan: { name: 'Tael (Taiwan)', factor: 0.0375 },
      tahil: { name: 'Tahil', factor: 0.0375 },
      tahil_china: { name: 'Tahil (China)', factor: 0.05 },
      picul: { name: 'Picul', factor: 60.478982 },
      candareen: { name: 'Candareen', factor: 0.000375 },
      koyan: { name: 'Koyan', factor: 2419 },
      doppelzentner: { name: 'Doppelzentner', factor: 100 },
      dan: { name: 'Dan', factor: 50 },
      qintar: { name: 'Qintar', factor: 50 },
      last: { name: 'Last', factor: 1000 },
      crith: { name: 'Crith', factor: 0.00008959 },
      carat: { name: 'Carat', factor: 0.0002 },
      mark: { name: 'Mark', factor: 0.28066 },
      mite: { name: 'Mite', factor: 0.00000005 },
      bale: { name: 'Bale', factor: 217.724 },
      bale_us: { name: 'Bale (US)', factor: 217.724 },
      bale_uk: { name: 'Bale (UK)', factor: 181.4368 },
      cental: { name: 'Cental', factor: 45.359237 },
      crith: { name: 'Crith', factor: 0.00008959 },
      denier: { name: 'Denier', factor: 0.00005 },
      dram: { name: 'Dram', factor: 0.0017718451953125 },
      dram_apothecary: { name: 'Dram (Apothecary)', factor: 0.0038879346 },
      dyne: { name: 'Dyne', factor: 0.000001019716 },
      electron_mass: { name: 'Electron Mass', factor: 9.109e-31 },
      exagram: { name: 'Exagram', factor: 1e15 },
      femtogram: { name: 'Femtogram', factor: 1e-18 },
      gigagram: { name: 'Gigagram', factor: 1000000 },
      gigatonne: { name: 'Gigatonne', factor: 1000000000000 },
      grain: { name: 'Grain', factor: 0.00006479891 },
      gram: { name: 'Gram', factor: 0.001 },
      hectogram: { name: 'Hectogram', factor: 0.1 },
      hundredweight_long: { name: 'Hundredweight (Long)', factor: 50.80234544 },
      hundredweight_short: { name: 'Hundredweight (Short)', factor: 45.359237 },
      hyl: { name: 'Hyl', factor: 9.80665 },
      jin: { name: 'Jin', factor: 0.5 },
      keel: { name: 'Keel', factor: 21540.1944 },
      kilogram: { name: 'Kilogram', factor: 1 },
      kilogram_force: { name: 'Kilogram-force', factor: 9.80665 },
      kilopound: { name: 'Kilopound', factor: 453.59237 },
      kip: { name: 'Kip', factor: 453.59237 },
      koku: { name: 'Koku', factor: 150 },
      liang: { name: 'Liang', factor: 0.05 },
      libra: { name: 'Libra', factor: 0.3289 },
      livre: { name: 'Livre', factor: 0.4895 },
      long_ton: { name: 'Long Ton', factor: 1016.0469088 },
      megagram: { name: 'Megagram', factor: 1000 },
      megatonne: { name: 'Megatonne', factor: 1000000000 },
      mercantile_pound: { name: 'Mercantile Pound', factor: 0.46655 },
      microgram: { name: 'Microgram', factor: 1e-9 },
      millier: { name: 'Millier', factor: 1000 },
      milligram: { name: 'Milligram', factor: 0.000001 },
      milligram_force: { name: 'Milligram-force', factor: 0.00000980665 },
      millimass_unit: { name: 'Millimass Unit', factor: 1.653e-30 },
      mite: { name: 'Mite', factor: 0.00000005 },
      mite_metric: { name: 'Mite (Metric)', factor: 0.00005 },
      nanogram: { name: 'Nanogram', factor: 1e-12 },
      obol: { name: 'Obol', factor: 0.00005 },
      obolos: { name: 'Obolos', factor: 0.00005 },
      oncia: { name: 'Oncia', factor: 0.0273 },
      onza: { name: 'Onza', factor: 0.02869 },
      ounce: { name: 'Ounce', factor: 0.028349523125 },
      ounce_force: { name: 'Ounce-force', factor: 0.27801382030954 },
      ounce_troy: { name: 'Ounce (Troy)', factor: 0.0311034768 },
      packen: { name: 'Packen', factor: 490.79 },
      pennyweight: { name: 'Pennyweight', factor: 0.00155517384 },
      petagram: { name: 'Petagram', factor: 1e12 },
      petatonne: { name: 'Petatonne', factor: 1e15 },
      pfund: { name: 'Pfund', factor: 0.5 },
      point: { name: 'Point', factor: 0.000002 },
      pond: { name: 'Pond', factor: 0.5 },
      pood: { name: 'Pood', factor: 16.38 },
      pound: { name: 'Pound', factor: 0.45359237 },
      pound_force: { name: 'Pound-force', factor: 4.4482216152605 },
      pound_metric: { name: 'Pound (Metric)', factor: 0.5 },
      pound_troy: { name: 'Pound (Troy)', factor: 0.3732417216 },
      quartern: { name: 'Quartern', factor: 1.588 },
      quartern_loaf: { name: 'Quartern (Loaf)', factor: 1.814 },
      quarter_imperial: { name: 'Quarter (Imperial)', factor: 12.70058636 },
      quarter_us: { name: 'Quarter (US)', factor: 11.33980925 },
      quintal: { name: 'Quintal', factor: 100 },
      quintal_france: { name: 'Quintal (France)', factor: 48.95 },
      quintal_metric: { name: 'Quintal (Metric)', factor: 100 },
      quintal_portugal: { name: 'Quintal (Portugal)', factor: 58.752 },
      quintal_spanish: { name: 'Quintal (Spanish)', factor: 45.9 },
      rebah: { name: 'Rebah', factor: 0.005715 },
      rotl: { name: 'Rotl', factor: 0.5 },
      sack: { name: 'Sack', factor: 165.107 },
      scruple: { name: 'Scruple', factor: 0.0012959782 },
      shekel: { name: 'Shekel', factor: 0.01134 },
      short_ton: { name: 'Short Ton', factor: 907.18474 },
      slug: { name: 'Slug', factor: 14.593903 },
      stone: { name: 'Stone', factor: 6.35029318 },
      stone_uk: { name: 'Stone (UK)', factor: 6.35029318 },
      teragram: { name: 'Teragram', factor: 1e9 },
      teratonne: { name: 'Teratonne', factor: 1e12 },
      tetradrachm: { name: 'Tetradrachm', factor: 0.014 },
      ton: { name: 'Ton', factor: 1000 },
      ton_long: { name: 'Ton (Long)', factor: 1016.0469088 },
      ton_metric: { name: 'Ton (Metric)', factor: 1000 },
      ton_short: { name: 'Ton (Short)', factor: 907.18474 },
      ton_force: { name: 'Ton-force', factor: 8896.443230521 },
      tonne: { name: 'Tonne', factor: 1000 },
      talent: { name: 'Talent', factor: 30 },
      tical: { name: 'Tical', factor: 0.0164 },
      tod: { name: 'Tod', factor: 12.70058636 },
      tola: { name: 'Tola', factor: 0.0116638 },
      tonne: { name: 'Tonne', factor: 1000 },
      truss: { name: 'Truss', factor: 25.40117272 },
      uncia: { name: 'Uncia', factor: 0.0273 },
      uns: { name: 'Uns', factor: 0.0273 },
      vagon: { name: 'Vagon', factor: 10000 },
      yoctogram: { name: 'Yoctogram', factor: 1e-27 },
      yottagram: { name: 'Yottagram', factor: 1e21 },
      zeptogram: { name: 'Zeptogram', factor: 1e-24 },
      zentner: { name: 'Zentner', factor: 50 },
      zettagram: { name: 'Zettagram', factor: 1e18 },
    }
  },
  temperature: {
    name: 'Temperature',
    units: {
      c: { name: 'Celsius', factor: null },
      f: { name: 'Fahrenheit', factor: null },
      k: { name: 'Kelvin', factor: null },
      r: { name: 'Rankine', factor: null },
      re: { name: 'Réaumur', factor: null },
      delisle: { name: 'Delisle', factor: null },
      newton: { name: 'Newton', factor: null },
      romer: { name: 'Rømer', factor: null },
    }
  },
  volume: {
    name: 'Volume',
    units: {
      l: { name: 'Liter', factor: 1 },
      ml: { name: 'Milliliter', factor: 0.001 },
      gal: { name: 'Gallon (US)', factor: 3.785411784 },
      gal_uk: { name: 'Gallon (UK)', factor: 4.54609 },
      floz: { name: 'Fluid Ounce (US)', factor: 0.0295735295625 },
      floz_uk: { name: 'Fluid Ounce (UK)', factor: 0.0284130625 },
      cup: { name: 'Cup (US)', factor: 0.2365882365 },
      cup_uk: { name: 'Cup (UK)', factor: 0.284130625 },
      pt: { name: 'Pint (US)', factor: 0.473176473 },
      pt_uk: { name: 'Pint (UK)', factor: 0.56826125 },
      qt: { name: 'Quart (US)', factor: 0.946352946 },
      qt_uk: { name: 'Quart (UK)', factor: 1.1365225 },
      tbsp: { name: 'Tablespoon (US)', factor: 0.01478676478125 },
      tbsp_uk: { name: 'Tablespoon (UK)', factor: 0.0177581714 },
      tsp: { name: 'Teaspoon (US)', factor: 0.00492892159375 },
      tsp_uk: { name: 'Teaspoon (UK)', factor: 0.00591938802 },
      m3: { name: 'Cubic Meter', factor: 1000 },
      cm3: { name: 'Cubic Centimeter', factor: 0.001 },
      ft3: { name: 'Cubic Foot', factor: 28.316846592 },
      in3: { name: 'Cubic Inch', factor: 0.016387064 },
      yd3: { name: 'Cubic Yard', factor: 764.554857984 },
      barrel: { name: 'Barrel (US)', factor: 119.240471196 },
      barrel_uk: { name: 'Barrel (UK)', factor: 163.65924 },
      drop: { name: 'Drop', factor: 0.00005 },
      drum: { name: 'Drum (US)', factor: 208.197648 },
      hogshead: { name: 'Hogshead', factor: 238.4809424 },
      minim: { name: 'Minim', factor: 0.00006161152 },
      peck: { name: 'Peck (US)', factor: 8.80976754172 },
      peck_uk: { name: 'Peck (UK)', factor: 9.09218 },
      pint_dry: { name: 'Pint (US Dry)', factor: 0.5506104713575 },
      quart_dry: { name: 'Quart (US Dry)', factor: 1.101220942715 },
      bushel: { name: 'Bushel (US)', factor: 35.23907016688 },
      bushel_uk: { name: 'Bushel (UK)', factor: 36.36872 },
      cord: { name: 'Cord', factor: 3624.556363776 },
      cubic_fathom: { name: 'Cubic Fathom', factor: 6.116438863872 },
      board_foot: { name: 'Board Foot', factor: 0.002359737216 },
      // Desi/Traditional Volume Units
      seer: { name: 'Seer', factor: 0.933105 },
      mann: { name: 'Mann', factor: 37.3242 },
      maund_volume: { name: 'Maund (Volume)', factor: 37.3242 },
      chattak_volume: { name: 'Chattak (Volume)', factor: 0.058319 },
      tola_volume: { name: 'Tola (Volume)', factor: 0.0116638 },
      pao: { name: 'Pao', factor: 0.25 },
      chatak_volume: { name: 'Chatak (Volume)', factor: 0.058319 },
      kuncham: { name: 'Kuncham', factor: 0.049289 },
      adhaka: { name: 'Adhaka', factor: 7.56 },
      prastha: { name: 'Prastha', factor: 1.92 },
      kudava: { name: 'Kudava', factor: 0.192 },
      drona: { name: 'Drona', factor: 12.8 },
      surpa: { name: 'Surpa', factor: 192 },
      veda: { name: 'Veda', factor: 0.128 },
      nali: { name: 'Nali (Volume)', factor: 2.273 },
      kula: { name: 'Kula', factor: 64 },
      ghat: { name: 'Ghat', factor: 0.192 },
      maund_pakistan: { name: 'Maund (Pakistan)', factor: 40 },
      seer_pakistan: { name: 'Seer (Pakistan)', factor: 1 },
      chattak_pakistan: { name: 'Chattak (Pakistan)', factor: 0.0625 },
      tola_pakistan: { name: 'Tola (Pakistan)', factor: 0.0125 },
      // More volume units
      acre_foot: { name: 'Acre-foot', factor: 1233481.83754752 },
      acre_inch: { name: 'Acre-inch', factor: 102790.15312956 },
      attoliter: { name: 'Attoliter', factor: 1e-21 },
      barrel_beer: { name: 'Barrel (Beer)', factor: 117.347765 },
      barrel_dry: { name: 'Barrel (Dry)', factor: 115.627 },
      barrel_liquid: { name: 'Barrel (Liquid)', factor: 119.240471196 },
      barrel_oil: { name: 'Barrel (Oil)', factor: 158.987295 },
      barrel_petroleum: { name: 'Barrel (Petroleum)', factor: 158.987295 },
      barrel_us: { name: 'Barrel (US)', factor: 119.240471196 },
      barrel_wine: { name: 'Barrel (Wine)', factor: 119.240471196 },
      beer_barrel: { name: 'Beer Barrel', factor: 117.347765 },
      board_foot: { name: 'Board Foot', factor: 0.002359737216 },
      bucket: { name: 'Bucket', factor: 18.92705892 },
      bucket_uk: { name: 'Bucket (UK)', factor: 18.18436 },
      bushel: { name: 'Bushel', factor: 35.23907016688 },
      bushel_dry: { name: 'Bushel (Dry)', factor: 35.23907016688 },
      bushel_us: { name: 'Bushel (US)', factor: 35.23907016688 },
      bushel_us_dry: { name: 'Bushel (US Dry)', factor: 35.23907016688 },
      butt: { name: 'Butt', factor: 476.9618848 },
      centiliter: { name: 'Centiliter', factor: 0.01 },
      chaldron: { name: 'Chaldron', factor: 1268.527 },
      coomb: { name: 'Coomb', factor: 145.47488 },
      cord: { name: 'Cord', factor: 3624.556363776 },
      cubic_centimeter: { name: 'Cubic Centimeter', factor: 0.001 },
      cubic_decimeter: { name: 'Cubic Decimeter', factor: 1 },
      cubic_dekameter: { name: 'Cubic Dekameter', factor: 1000000 },
      cubic_foot: { name: 'Cubic Foot', factor: 28.316846592 },
      cubic_hectometer: { name: 'Cubic Hectometer', factor: 1000000000 },
      cubic_inch: { name: 'Cubic Inch', factor: 0.016387064 },
      cubic_kilometer: { name: 'Cubic Kilometer', factor: 1000000000000 },
      cubic_meter: { name: 'Cubic Meter', factor: 1000 },
      cubic_micrometer: { name: 'Cubic Micrometer', factor: 1e-15 },
      cubic_mile: { name: 'Cubic Mile', factor: 4168181825.4406 },
      cubic_millimeter: { name: 'Cubic Millimeter', factor: 1e-6 },
      cubic_yard: { name: 'Cubic Yard', factor: 764.554857984 },
      cup: { name: 'Cup', factor: 0.2365882365 },
      cup_canadian: { name: 'Cup (Canadian)', factor: 0.2273045 },
      cup_metric: { name: 'Cup (Metric)', factor: 0.25 },
      cup_us: { name: 'Cup (US)', factor: 0.2365882365 },
      dash: { name: 'Dash', factor: 0.000473176 },
      decaliter: { name: 'Decaliter', factor: 10 },
      deciliter: { name: 'Deciliter', factor: 0.1 },
      dessertspoon: { name: 'Dessertspoon', factor: 0.01 },
      dessertspoon_metric: { name: 'Dessertspoon (Metric)', factor: 0.01 },
      dekaliter: { name: 'Dekaliter', factor: 10 },
      dram: { name: 'Dram', factor: 0.003696691 },
      drop: { name: 'Drop', factor: 0.00005 },
      drop_medical: { name: 'Drop (Medical)', factor: 0.00008214869 },
      drum: { name: 'Drum', factor: 208.197648 },
      drum_metric: { name: 'Drum (Metric)', factor: 200 },
      fifth: { name: 'Fifth', factor: 0.7570823568 },
      firkin: { name: 'Firkin', factor: 40.8233 },
      fluid_dram: { name: 'Fluid Dram', factor: 0.003696691 },
      fluid_ounce: { name: 'Fluid Ounce', factor: 0.0295735295625 },
      fluid_ounce_imperial: { name: 'Fluid Ounce (Imperial)', factor: 0.0284130625 },
      fluid_ounce_us: { name: 'Fluid Ounce (US)', factor: 0.0295735295625 },
      fluid_scruple: { name: 'Fluid Scruple', factor: 0.0011838776041667 },
      gallon: { name: 'Gallon', factor: 3.785411784 },
      gallon_dry: { name: 'Gallon (Dry)', factor: 4.40488377086 },
      gallon_imperial: { name: 'Gallon (Imperial)', factor: 4.54609 },
      gallon_liquid: { name: 'Gallon (Liquid)', factor: 3.785411784 },
      gallon_us: { name: 'Gallon (US)', factor: 3.785411784 },
      gallon_us_dry: { name: 'Gallon (US Dry)', factor: 4.40488377086 },
      gill: { name: 'Gill', factor: 0.11829411825 },
      gill_imperial: { name: 'Gill (Imperial)', factor: 0.1420653125 },
      gill_us: { name: 'Gill (US)', factor: 0.11829411825 },
      hectoliter: { name: 'Hectoliter', factor: 100 },
      hogshead: { name: 'Hogshead', factor: 238.4809424 },
      hogshead_us: { name: 'Hogshead (US)', factor: 238.4809424 },
      jigger: { name: 'Jigger', factor: 0.0443603 },
      kiloliter: { name: 'Kiloliter', factor: 1000 },
      liter: { name: 'Liter', factor: 1 },
      load: { name: 'Load', factor: 1.4158423296 },
      microliter: { name: 'Microliter', factor: 0.000001 },
      milliliter: { name: 'Milliliter', factor: 0.001 },
      minim: { name: 'Minim', factor: 0.00006161152 },
      minim_imperial: { name: 'Minim (Imperial)', factor: 0.00005919388020833 },
      minim_us: { name: 'Minim (US)', factor: 0.00006161152 },
      nanoliter: { name: 'Nanoliter', factor: 1e-12 },
      ounce: { name: 'Ounce', factor: 0.0295735295625 },
      peck: { name: 'Peck', factor: 8.80976754172 },
      peck_dry: { name: 'Peck (Dry)', factor: 8.80976754172 },
      peck_us: { name: 'Peck (US)', factor: 8.80976754172 },
      peck_us_dry: { name: 'Peck (US Dry)', factor: 8.80976754172 },
      perch: { name: 'Perch', factor: 0.700841953 },
      petaliter: { name: 'Petaliter', factor: 1e15 },
      picoliter: { name: 'Picoliter', factor: 1e-15 },
      pint: { name: 'Pint', factor: 0.473176473 },
      pint_dry: { name: 'Pint (Dry)', factor: 0.5506104713575 },
      pint_imperial: { name: 'Pint (Imperial)', factor: 0.56826125 },
      pint_liquid: { name: 'Pint (Liquid)', factor: 0.473176473 },
      pint_us: { name: 'Pint (US)', factor: 0.473176473 },
      pint_us_dry: { name: 'Pint (US Dry)', factor: 0.5506104713575 },
      pony: { name: 'Pony', factor: 0.022180147 },
      quart: { name: 'Quart', factor: 0.946352946 },
      quart_dry: { name: 'Quart (Dry)', factor: 1.101220942715 },
      quart_german: { name: 'Quart (German)', factor: 1.145 },
      quart_imperial: { name: 'Quart (Imperial)', factor: 1.1365225 },
      quart_liquid: { name: 'Quart (Liquid)', factor: 0.946352946 },
      quart_us: { name: 'Quart (US)', factor: 0.946352946 },
      quart_us_dry: { name: 'Quart (US Dry)', factor: 1.101220942715 },
      register_ton: { name: 'Register Ton', factor: 2.8316846592 },
      sack: { name: 'Sack', factor: 109.10616 },
      seam: { name: 'Seam', factor: 290.94976 },
      shot: { name: 'Shot', factor: 0.0443603 },
      stere: { name: 'Stere', factor: 1000 },
      tablespoon: { name: 'Tablespoon', factor: 0.01478676478125 },
      tablespoon_canadian: { name: 'Tablespoon (Canadian)', factor: 0.01420653 },
      tablespoon_imperial: { name: 'Tablespoon (Imperial)', factor: 0.0177581714 },
      tablespoon_metric: { name: 'Tablespoon (Metric)', factor: 0.015 },
      tablespoon_us: { name: 'Tablespoon (US)', factor: 0.01478676478125 },
      teaspoon: { name: 'Teaspoon', factor: 0.00492892159375 },
      teaspoon_canadian: { name: 'Teaspoon (Canadian)', factor: 0.00473551 },
      teaspoon_imperial: { name: 'Teaspoon (Imperial)', factor: 0.00591938802 },
      teaspoon_metric: { name: 'Teaspoon (Metric)', factor: 0.005 },
      teaspoon_us: { name: 'Teaspoon (US)', factor: 0.00492892159375 },
      teraliter: { name: 'Teraliter', factor: 1e12 },
      tun: { name: 'Tun', factor: 953.923769568 },
      wey: { name: 'Wey', factor: 909.218 },
      yoctoliter: { name: 'Yoctoliter', factor: 1e-27 },
      yottaliter: { name: 'Yottaliter', factor: 1e24 },
      zeptoliter: { name: 'Zeptoliter', factor: 1e-24 },
      zettaliter: { name: 'Zettaliter', factor: 1e21 },
    }
  },
  area: {
    name: 'Area',
    units: {
      m2: { name: 'Square Meter', factor: 1 },
      km2: { name: 'Square Kilometer', factor: 1000000 },
      cm2: { name: 'Square Centimeter', factor: 0.0001 },
      mm2: { name: 'Square Millimeter', factor: 0.000001 },
      ft2: { name: 'Square Foot', factor: 0.09290304 },
      in2: { name: 'Square Inch', factor: 0.00064516 },
      yd2: { name: 'Square Yard', factor: 0.83612736 },
      ac: { name: 'Acre', factor: 4046.8564224 },
      ha: { name: 'Hectare', factor: 10000 },
      mi2: { name: 'Square Mile', factor: 2589988.110336 },
      nm2: { name: 'Square Nautical Mile', factor: 3429904 },
      are: { name: 'Are', factor: 100 },
      barn: { name: 'Barn', factor: 1e-28 },
      circular_mil: { name: 'Circular Mil', factor: 5.06707479e-10 },
      township: { name: 'Township', factor: 93239571.972 },
      section: { name: 'Section', factor: 2589988.110336 },
      rood: { name: 'Rood', factor: 1011.7141056 },
      square_chain: { name: 'Square Chain', factor: 404.68564224 },
      square_rod: { name: 'Square Rod', factor: 25.29285264 },
      square_perch: { name: 'Square Perch', factor: 25.29285264 },
      square: { name: 'Square', factor: 9.290304 },
      dunam: { name: 'Dunam', factor: 1000 },
      tsubo: { name: 'Tsubo', factor: 3.305785124 },
      pyeong: { name: 'Pyeong', factor: 3.305785124 },
      mu: { name: 'Mu', factor: 666.6666667 },
      // Desi/Traditional Land Units
      marla: { name: 'Marla', factor: 25.29285264 },
      kanal: { name: 'Kanal', factor: 505.8570528 },
      bigha: { name: 'Bigha', factor: 2529.285264 },
      bigha_assam: { name: 'Bigha (Assam)', factor: 1337.803776 },
      bigha_bihar: { name: 'Bigha (Bihar)', factor: 2529.285264 },
      bigha_gujarat: { name: 'Bigha (Gujarat)', factor: 1936.770752 },
      bigha_himachal: { name: 'Bigha (Himachal)', factor: 758.7855792 },
      bigha_madhya: { name: 'Bigha (Madhya)', factor: 1264.642632 },
      bigha_punjab: { name: 'Bigha (Punjab)', factor: 2529.285264 },
      bigha_rajasthan: { name: 'Bigha (Rajasthan)', factor: 2529.285264 },
      bigha_up: { name: 'Bigha (UP)', factor: 2529.285264 },
      bigha_west_bengal: { name: 'Bigha (West Bengal)', factor: 1337.803776 },
      gunta: { name: 'Gunta', factor: 101.17141056 },
      ground: { name: 'Ground', factor: 222.967296 },
      ankanam: { name: 'Ankanam', factor: 4.046856422 },
      cent: { name: 'Cent', factor: 40.468564224 },
      ares: { name: 'Ares', factor: 100 },
      perch: { name: 'Perch', factor: 25.29285264 },
      dismil: { name: 'Dismil', factor: 40.468564224 },
      decimal: { name: 'Decimal', factor: 40.468564224 },
      katha: { name: 'Katha', factor: 126.4642632 },
      katha_assam: { name: 'Katha (Assam)', factor: 267.5607552 },
      katha_bangladesh: { name: 'Katha (Bangladesh)', factor: 66.8901888 },
      katha_bihar: { name: 'Katha (Bihar)', factor: 126.4642632 },
      katha_west_bengal: { name: 'Katha (West Bengal)', factor: 66.8901888 },
      chatak: { name: 'Chatak', factor: 4.5404 },
      lessa: { name: 'Lessa', factor: 2.2702 },
      kottah: { name: 'Kottah', factor: 66.8901888 },
      biswa: { name: 'Biswa', factor: 126.4642632 },
      biswa_up: { name: 'Biswa (UP)', factor: 126.4642632 },
      biswa_punjab: { name: 'Biswa (Punjab)', factor: 50.58570528 },
      biswa_himachal: { name: 'Biswa (Himachal)', factor: 50.58570528 },
      nali: { name: 'Nali', factor: 202.34282112 },
      killa: { name: 'Killa', factor: 4046.8564224 },
      murabba: { name: 'Murabba', factor: 101171.41056 },
      sarsai: { name: 'Sarsai', factor: 6.3232158 },
      shahjahani: { name: 'Shahjahani', factor: 101.17141056 },
      gaj: { name: 'Gaj', factor: 0.83612736 },
      gaz: { name: 'Gaz', factor: 0.83612736 },
      square_gaz: { name: 'Square Gaz', factor: 0.83612736 },
      square_gaj: { name: 'Square Gaj', factor: 0.83612736 },
      acre: { name: 'Acre', factor: 4046.8564224 },
      hectare: { name: 'Hectare', factor: 10000 },
      square_meter: { name: 'Square Meter', factor: 1 },
      square_kilometer: { name: 'Square Kilometer', factor: 1000000 },
      square_foot: { name: 'Square Foot', factor: 0.09290304 },
      square_yard: { name: 'Square Yard', factor: 0.83612736 },
      square_mile: { name: 'Square Mile', factor: 2589988.110336 },
      // More area units
      arpent: { name: 'Arpent', factor: 3418.89 },
      arpent_french: { name: 'Arpent (French)', factor: 3418.89 },
      caballeria: { name: 'Caballeria', factor: 400000 },
      caballeria_cuba: { name: 'Caballeria (Cuba)', factor: 134200 },
      caballeria_spain: { name: 'Caballeria (Spain)', factor: 400000 },
      cuerda: { name: 'Cuerda', factor: 3930.395625 },
      cuerda_costa_rica: { name: 'Cuerda (Costa Rica)', factor: 6987.29 },
      cuerda_puerto_rico: { name: 'Cuerda (Puerto Rico)', factor: 3930.395625 },
      daije: { name: 'Daije', factor: 16 },
      dhur: { name: 'Dhur', factor: 16.929 },
      dhur_bihar: { name: 'Dhur (Bihar)', factor: 21.17 },
      dhur_tripura: { name: 'Dhur (Tripura)', factor: 3.777 },
      dunam: { name: 'Dunam', factor: 1000 },
      fanega: { name: 'Fanega', factor: 6430 },
      farlong: { name: 'Farlong', factor: 20116.8 },
      feddan: { name: 'Feddan', factor: 4200.8 },
      gajam: { name: 'Gajam', factor: 0.83612736 },
      guntha: { name: 'Guntha', factor: 101.17141056 },
      hectare: { name: 'Hectare', factor: 10000 },
      hide: { name: 'Hide', factor: 485622.4 },
      jerib: { name: 'Jerib', factor: 2000 },
      jo: { name: 'Jo', factor: 1.6549 },
      joule: { name: 'Joule', factor: 1.6549 },
      kappland: { name: 'Kappland', factor: 154.26 },
      labor: { name: 'Labor', factor: 716849.6 },
      legua: { name: 'Legua', factor: 23950000 },
      manzana: { name: 'Manzana', factor: 10000 },
      manzana_argentina: { name: 'Manzana (Argentina)', factor: 10000 },
      manzana_costa_rica: { name: 'Manzana (Costa Rica)', factor: 6988.96 },
      manzana_honduras: { name: 'Manzana (Honduras)', factor: 8960 },
      manzana_nicaragua: { name: 'Manzana (Nicaragua)', factor: 7000 },
      morgen: { name: 'Morgen', factor: 8567 },
      morgen_south_africa: { name: 'Morgen (South Africa)', factor: 8567 },
      ngarn: { name: 'Ngarn', factor: 400 },
      oxgang: { name: 'Oxgang', factor: 14206.4 },
      perch: { name: 'Perch', factor: 25.29285264 },
      ping: { name: 'Ping', factor: 3.305785124 },
      plaza: { name: 'Plaza', factor: 6400 },
      pyong: { name: 'Pyong', factor: 3.305785124 },
      rai: { name: 'Rai', factor: 1600 },
      rood: { name: 'Rood', factor: 1011.7141056 },
      satak: { name: 'Satak', factor: 40.468564224 },
      section: { name: 'Section', factor: 2589988.110336 },
      shed: { name: 'Shed', factor: 1e-52 },
      sitio: { name: 'Sitio', factor: 18000000 },
      square: { name: 'Square', factor: 9.290304 },
      square_arpent: { name: 'Square Arpent', factor: 3418.89 },
      square_rod: { name: 'Square Rod', factor: 25.29285264 },
      square_rod_us: { name: 'Square Rod (US)', factor: 25.29285264 },
      stremma: { name: 'Stremma', factor: 1000 },
      tatami: { name: 'Tatami', factor: 1.6549 },
      township: { name: 'Township', factor: 93239571.972 },
      tunnland: { name: 'Tunnland', factor: 4936.4 },
      vara_cubana: { name: 'Vara Cubana', factor: 0.717 },
      yardland: { name: 'Yardland', factor: 4856.224 },
      yoctoare: { name: 'Yoctoare', factor: 1e-26 },
      yottaare: { name: 'Yottaare', factor: 1e26 },
      zeptoare: { name: 'Zeptoare', factor: 1e-23 },
      zettaare: { name: 'Zettaare', factor: 1e23 },
    }
  },
  time: {
    name: 'Time',
    units: {
      s: { name: 'Second', factor: 1 },
      min: { name: 'Minute', factor: 60 },
      h: { name: 'Hour', factor: 3600 },
      d: { name: 'Day', factor: 86400 },
      wk: { name: 'Week', factor: 604800 },
      mo: { name: 'Month (30 days)', factor: 2592000 },
      y: { name: 'Year (365 days)', factor: 31536000 },
      decade: { name: 'Decade', factor: 315360000 },
      century: { name: 'Century', factor: 3153600000 },
      millennium: { name: 'Millennium', factor: 31536000000 },
      ms: { name: 'Millisecond', factor: 0.001 },
      us: { name: 'Microsecond', factor: 0.000001 },
      ns: { name: 'Nanosecond', factor: 1e-9 },
      ps: { name: 'Picosecond', factor: 1e-12 },
      fs: { name: 'Femtosecond', factor: 1e-15 },
      fortnight: { name: 'Fortnight', factor: 1209600 },
      quarter: { name: 'Quarter', factor: 7776000 },
      shake: { name: 'Shake', factor: 1e-8 },
      year_leap: { name: 'Leap Year', factor: 31622400 },
      year_tropical: { name: 'Tropical Year', factor: 31556926 },
      year_sidereal: { name: 'Sidereal Year', factor: 31558150 },
      month_synodic: { name: 'Synodic Month', factor: 2551442.88 },
      fortnight: { name: 'Fortnight', factor: 1209600 },
      planck_time: { name: 'Planck Time', factor: 5.391e-44 },
    }
  },
  speed: {
    name: 'Speed',
    units: {
      ms: { name: 'Meter/Second', factor: 1 },
      kmh: { name: 'Kilometer/Hour', factor: 0.27777777777778 },
      mph: { name: 'Mile/Hour', factor: 0.44704 },
      kn: { name: 'Knot', factor: 0.51444444444444 },
      mach: { name: 'Mach', factor: 340.29 },
      fps: { name: 'Foot/Second', factor: 0.3048 },
      yps: { name: 'Yard/Second', factor: 0.9144 },
      mps: { name: 'Mile/Second', factor: 1609.344 },
      kmps: { name: 'Kilometer/Second', factor: 1000 },
      cm_s: { name: 'Centimeter/Second', factor: 0.01 },
      mm_s: { name: 'Millimeter/Second', factor: 0.001 },
      inch_s: { name: 'Inch/Second', factor: 0.0254 },
      light_speed: { name: 'Speed of Light', factor: 299792458 },
      sound_speed: { name: 'Speed of Sound', factor: 343 },
      nautical_mile_h: { name: 'Nautical Mile/Hour', factor: 0.51444444444444 },
      walking_speed: { name: 'Walking Speed', factor: 1.4 },
      running_speed: { name: 'Running Speed', factor: 5 },
    }
  },
  data: {
    name: 'Data',
    units: {
      b: { name: 'Byte', factor: 1 },
      kb: { name: 'Kilobyte', factor: 1024 },
      mb: { name: 'Megabyte', factor: 1048576 },
      gb: { name: 'Gigabyte', factor: 1073741824 },
      tb: { name: 'Terabyte', factor: 1099511627776 },
      pb: { name: 'Petabyte', factor: 1125899906842624 },
      eb: { name: 'Exabyte', factor: 1152921504606846976 },
      zb: { name: 'Zettabyte', factor: 1180591620717411303424 },
      yb: { name: 'Yottabyte', factor: 1208925819614629174706176 },
      bit: { name: 'Bit', factor: 0.125 },
      kbit: { name: 'Kilobit', factor: 128 },
      mbit: { name: 'Megabit', factor: 131072 },
      gbit: { name: 'Gigabit', factor: 134217728 },
      tbit: { name: 'Terabit', factor: 137438953472 },
      nibble: { name: 'Nibble', factor: 0.5 },
      word: { name: 'Word (16-bit)', factor: 2 },
      dword: { name: 'DWord (32-bit)', factor: 4 },
      qword: { name: 'QWord (64-bit)', factor: 8 },
      block: { name: 'Block (512-byte)', factor: 512 },
      page: { name: 'Page (4KB)', factor: 4096 },
    }
  },
  currency: {
    name: 'Currency',
    units: currencies.reduce((acc, currency) => {
      acc[currency.code] = {
        name: currency.name,
        symbol: currency.symbol,
        country: currency.country,
        decimal_digits: currency.decimal_digits,
        api: true
      };
      return acc;
    }, {})
  },
  pressure: {
    name: 'Pressure',
    units: {
      pa: { name: 'Pascal', factor: 1 },
      kpa: { name: 'Kilopascal', factor: 1000 },
      mpa: { name: 'Megapascal', factor: 1000000 },
      gpa: { name: 'Gigapascal', factor: 1000000000 },
      bar: { name: 'Bar', factor: 100000 },
      mbar: { name: 'Millibar', factor: 100 },
      atm: { name: 'Atmosphere', factor: 101325 },
      torr: { name: 'Torr', factor: 133.32236842105 },
      mmhg: { name: 'mmHg', factor: 133.32236842105 },
      psi: { name: 'PSI', factor: 6894.7572931684 },
      inhg: { name: 'inHg', factor: 3386.388640341 },
      inH2O: { name: 'inH2O', factor: 248.843841438 },
      mmH2O: { name: 'mmH2O', factor: 9.80665 },
      kgf_cm2: { name: 'kgf/cm²', factor: 98066.5 },
      dyne_cm2: { name: 'Dyne/cm²', factor: 0.1 },
      n_m2: { name: 'N/m²', factor: 1 },
      hpa: { name: 'Hectopascal', factor: 100 },
    }
  },
  energy: {
    name: 'Energy',
    units: {
      j: { name: 'Joule', factor: 1 },
      kj: { name: 'Kilojoule', factor: 1000 },
      mj: { name: 'Megajoule', factor: 1000000 },
      gj: { name: 'Gigajoule', factor: 1000000000 },
      cal: { name: 'Calorie', factor: 4.184 },
      kcal: { name: 'Kilocalorie', factor: 4184 },
      btu: { name: 'BTU', factor: 1055.05585262 },
      therm: { name: 'Therm', factor: 105505585.262 },
      wh: { name: 'Watt-hour', factor: 3600 },
      kwh: { name: 'Kilowatt-hour', factor: 3600000 },
      mwh: { name: 'Megawatt-hour', factor: 3600000000 },
      ev: { name: 'Electronvolt', factor: 1.602176634e-19 },
      erg: { name: 'Erg', factor: 0.0000001 },
      ft_lb: { name: 'Foot-pound', factor: 1.35581794833 },
      ton_tnt: { name: 'Ton of TNT', factor: 4184000000 },
      quad: { name: 'Quad', factor: 1.05505585262e18 },
      joule_thermochemical: { name: 'Thermochemical Joule', factor: 1 },
      calorie_thermochemical: { name: 'Thermochemical Calorie', factor: 4.184 },
      hartree: { name: 'Hartree', factor: 4.3597447222071e-18 },
      rydberg: { name: 'Rydberg', factor: 2.1798723611035e-18 },
    }
  },
  power: {
    name: 'Power',
    units: {
      w: { name: 'Watt', factor: 1 },
      kw: { name: 'Kilowatt', factor: 1000 },
      mw: { name: 'Megawatt', factor: 1000000 },
      gw: { name: 'Gigawatt', factor: 1000000000 },
      hp: { name: 'Horsepower', factor: 745.69987158227 },
      hp_metric: { name: 'Horsepower (metric)', factor: 735.49875 },
      btu_h: { name: 'BTU/hour', factor: 0.29307107017222 },
      ton_refrigeration: { name: 'Ton of Refrigeration', factor: 3516.8528420667 },
      cal_s: { name: 'Calorie/second', factor: 4.184 },
      kcal_s: { name: 'Kilocalorie/second', factor: 4184 },
      ft_lb_s: { name: 'Foot-pound/second', factor: 1.35581794833 },
      erg_s: { name: 'Erg/second', factor: 0.0000001 },
      dbm: { name: 'dBm', factor: 0.001 },
      dbw: { name: 'dBW', factor: 1 },
      joule_s: { name: 'Joule/second', factor: 1 },
      volt_ampere: { name: 'Volt-ampere', factor: 1 },
    }
  },
  force: {
    name: 'Force',
    units: {
      n: { name: 'Newton', factor: 1 },
      kn: { name: 'Kilonewton', factor: 1000 },
      mn: { name: 'Meganewton', factor: 1000000 },
      dyn: { name: 'Dyne', factor: 0.00001 },
      kgf: { name: 'Kilogram-force', factor: 9.80665 },
      gf: { name: 'Gram-force', factor: 0.00980665 },
      lbf: { name: 'Pound-force', factor: 4.4482216152605 },
      pdl: { name: 'Poundal', factor: 0.138254954376 },
      kip: { name: 'Kip', factor: 4448.2216152605 },
      ton_force: { name: 'Ton-force', factor: 8896.443230521 },
      ozf: { name: 'Ounce-force', factor: 0.27801382030954 },
      sthene: { name: 'Sthene', factor: 1000 },
    }
  },
  angle: {
    name: 'Angle',
    units: {
      deg: { name: 'Degree', factor: 0.017453292519943 },
      rad: { name: 'Radian', factor: 1 },
      grad: { name: 'Grad', factor: 0.015707963267949 },
      turn: { name: 'Turn', factor: 6.2831853071796 },
      arcmin: { name: 'Arcminute', factor: 0.00029088820866572 },
      arcsec: { name: 'Arcsecond', factor: 0.0000048481368110954 },
      mil: { name: 'Mil', factor: 0.00098174770424681 },
      rev: { name: 'Revolution', factor: 6.2831853071796 },
      quadrant: { name: 'Quadrant', factor: 1.5707963267949 },
      right_angle: { name: 'Right Angle', factor: 1.5707963267949 },
      sextant: { name: 'Sextant', factor: 1.0471975511966 },
      sign: { name: 'Sign', factor: 0.5235987755983 },
    }
  },
  fuel_consumption: {
    name: 'Fuel Consumption',
    units: {
      l_100km: { name: 'L/100km', factor: 1 },
      km_l: { name: 'km/L', factor: null },
      mpg_us: { name: 'MPG (US)', factor: null },
      mpg_uk: { name: 'MPG (UK)', factor: null },
      mi_gal_us: { name: 'Mile/gallon (US)', factor: null },
      mi_gal_uk: { name: 'Mile/gallon (UK)', factor: null },
      gal_100mi_us: { name: 'gal/100mi (US)', factor: null },
      gal_100mi_uk: { name: 'gal/100mi (UK)', factor: null },
    }
  },
  density: {
    name: 'Density',
    units: {
      kg_m3: { name: 'kg/m³', factor: 1 },
      g_cm3: { name: 'g/cm³', factor: 1000 },
      g_ml: { name: 'g/mL', factor: 1000 },
      kg_l: { name: 'kg/L', factor: 1000 },
      lb_ft3: { name: 'lb/ft³', factor: 16.01846337396 },
      lb_in3: { name: 'lb/in³', factor: 27679.904710191 },
      lb_gal_us: { name: 'lb/gal (US)', factor: 119.8264273008 },
      lb_gal_uk: { name: 'lb/gal (UK)', factor: 99.776372663101 },
      oz_ft3: { name: 'oz/ft³', factor: 1.0011539609247 },
      oz_in3: { name: 'oz/in³', factor: 1729.9940443869 },
      oz_gal_us: { name: 'oz/gal (US)', factor: 7.4891519563 },
      oz_gal_uk: { name: 'oz/gal (UK)', factor: 6.2360232894438 },
      slug_ft3: { name: 'slug/ft³', factor: 515.3788183932 },
      t_m3: { name: 'tonne/m³', factor: 1000 },
    }
  },
  torque: {
    name: 'Torque',
    units: {
      nm: { name: 'Newton-meter', factor: 1 },
      knm: { name: 'Kilonewton-meter', factor: 1000 },
      lb_ft: { name: 'Pound-foot', factor: 1.35581794833 },
      lb_in: { name: 'Pound-inch', factor: 0.11298482902762 },
      oz_ft: { name: 'Ounce-foot', factor: 0.084738620404344 },
      oz_in: { name: 'Ounce-inch', factor: 0.007061551700362 },
      kgf_m: { name: 'kgf-meter', factor: 9.80665 },
      kgf_cm: { name: 'kgf-centimeter', factor: 0.0980665 },
      dyne_cm: { name: 'Dyne-centimeter', factor: 0.0000001 },
      dyne_m: { name: 'Dyne-meter', factor: 0.00001 },
      gf_m: { name: 'gram-force meter', factor: 0.00980665 },
      gf_cm: { name: 'gram-force centimeter', factor: 0.0000980665 },
    }
  },
  acceleration: {
    name: 'Acceleration',
    units: {
      m_s2: { name: 'Meter/second²', factor: 1 },
      km_s2: { name: 'Kilometer/second²', factor: 1000 },
      cm_s2: { name: 'Centimeter/second²', factor: 0.01 },
      mm_s2: { name: 'Millimeter/second²', factor: 0.001 },
      ft_s2: { name: 'Foot/second²', factor: 0.3048 },
      in_s2: { name: 'Inch/second²', factor: 0.0254 },
      g: { name: 'g-force', factor: 9.80665 },
      gal: { name: 'Galileo', factor: 0.01 },
      mi_s2: { name: 'Mile/second²', factor: 1609.344 },
      mi_h_s: { name: 'Mile/hour/second', factor: 0.44704 },
      km_h_s: { name: 'Kilometer/hour/second', factor: 0.27777777777778 },
    }
  },
  angular_velocity: {
    name: 'Angular Velocity',
    units: {
      rad_s: { name: 'Radian/second', factor: 1 },
      rad_min: { name: 'Radian/minute', factor: 0.016666666666667 },
      rad_h: { name: 'Radian/hour', factor: 0.00027777777777778 },
      deg_s: { name: 'Degree/second', factor: 0.017453292519943 },
      deg_min: { name: 'Degree/minute', factor: 0.00029088820866572 },
      deg_h: { name: 'Degree/hour', factor: 0.0000048481368110954 },
      rev_s: { name: 'Revolution/second', factor: 6.2831853071796 },
      rev_min: { name: 'RPM', factor: 0.10471975511966 },
      rev_h: { name: 'Revolution/hour', factor: 0.0017453292519943 },
    }
  },
  angular_acceleration: {
    name: 'Angular Acceleration',
    units: {
      rad_s2: { name: 'Radian/second²', factor: 1 },
      rad_min2: { name: 'Radian/minute²', factor: 0.00027777777777778 },
      rad_h2: { name: 'Radian/hour²', factor: 0.00000007716049382716 },
      deg_s2: { name: 'Degree/second²', factor: 0.017453292519943 },
      deg_min2: { name: 'Degree/minute²', factor: 0.0000048481368110954 },
      deg_h2: { name: 'Degree/hour²', factor: 0.000000000134671 },
      rev_s2: { name: 'Revolution/second²', factor: 6.2831853071796 },
      rev_min2: { name: 'Revolution/minute²', factor: 0.0017453292519943 },
      rev_h2: { name: 'Revolution/hour²', factor: 0.00000048481368110954 },
    }
  },
  specific_volume: {
    name: 'Specific Volume',
    units: {
      m3_kg: { name: 'm³/kg', factor: 1 },
      cm3_g: { name: 'cm³/g', factor: 0.001 },
      l_kg: { name: 'L/kg', factor: 0.001 },
      ft3_lb: { name: 'ft³/lb', factor: 0.062427960576145 },
      in3_lb: { name: 'in³/lb', factor: 0.000036127292000185 },
      ft3_oz: { name: 'ft³/oz', factor: 0.99884750677131 },
      gal_us_lb: { name: 'gal (US)/lb', factor: 0.0083454044873 },
      gal_uk_lb: { name: 'gal (UK)/lb', factor: 0.010022416855 },
    }
  },
  moment_of_inertia: {
    name: 'Moment of Inertia',
    units: {
      kg_m2: { name: 'kg·m²', factor: 1 },
      g_cm2: { name: 'g·cm²', factor: 0.0000001 },
      lb_ft2: { name: 'lb·ft²', factor: 0.042140110093804 },
      lb_in2: { name: 'lb·in²', factor: 0.0002926396534292 },
      oz_in2: { name: 'oz·in²', factor: 0.000018289978339325 },
      slug_ft2: { name: 'slug·ft²', factor: 1.3558179483314 },
    }
  },
  moment_of_force: {
    name: 'Moment of Force',
    units: {
      nm: { name: 'Newton-meter', factor: 1 },
      knm: { name: 'Kilonewton-meter', factor: 1000 },
      lb_ft: { name: 'Pound-foot', factor: 1.35581794833 },
      lb_in: { name: 'Pound-inch', factor: 0.11298482902762 },
      oz_ft: { name: 'Ounce-foot', factor: 0.084738620404344 },
      oz_in: { name: 'Ounce-inch', factor: 0.007061551700362 },
      kgf_m: { name: 'kgf-meter', factor: 9.80665 },
      kgf_cm: { name: 'kgf-centimeter', factor: 0.0980665 },
      dyne_cm: { name: 'Dyne-centimeter', factor: 0.0000001 },
      dyne_m: { name: 'Dyne-meter', factor: 0.00001 },
    }
  },
  fuel_efficiency_mass: {
    name: 'Fuel Efficiency (Mass)',
    units: {
      km_kg: { name: 'km/kg', factor: 1 },
      mi_lb: { name: 'mi/lb', factor: 1.6093439449838 },
      nmi_kg: { name: 'nautical mile/kg', factor: 1.852 },
      gal_us_ton: { name: 'gal (US)/ton', factor: null },
      gal_uk_ton: { name: 'gal (UK)/ton', factor: null },
    }
  },
  electric_current: {
    name: 'Electric Current',
    units: {
      a: { name: 'Ampere', factor: 1 },
      ka: { name: 'Kiloampere', factor: 1000 },
      ma: { name: 'Milliampere', factor: 0.001 },
      ua: { name: 'Microampere', factor: 0.000001 },
      na: { name: 'Nanoampere', factor: 1e-9 },
      pa: { name: 'Picoampere', factor: 1e-12 },
      abampere: { name: 'Abampere', factor: 10 },
      statampere: { name: 'Statampere', factor: 0.0000003335641 },
    }
  },
  electric_potential: {
    name: 'Electric Potential',
    units: {
      v: { name: 'Volt', factor: 1 },
      kv: { name: 'Kilovolt', factor: 1000 },
      mv: { name: 'Millivolt', factor: 0.001 },
      uv: { name: 'Microvolt', factor: 0.000001 },
      nv: { name: 'Nanovolt', factor: 1e-9 },
      abvolt: { name: 'Abvolt', factor: 0.00000001 },
      statvolt: { name: 'Statvolt', factor: 299.792458 },
    }
  },
  electric_resistance: {
    name: 'Electric Resistance',
    units: {
      ohm: { name: 'Ohm', factor: 1 },
      kohm: { name: 'Kiloohm', factor: 1000 },
      mohm: { name: 'Megaohm', factor: 1000000 },
      gohm: { name: 'Gigaohm', factor: 1000000000 },
      abohm: { name: 'Abohm', factor: 0.000000001 },
      statohm: { name: 'Statohm', factor: 898755178736.82 },
    }
  },
  electric_capacitance: {
    name: 'Electric Capacitance',
    units: {
      f: { name: 'Farad', factor: 1 },
      kf: { name: 'Kilofarad', factor: 1000 },
      mf: { name: 'Megafarad', factor: 1000000 },
      gf: { name: 'Gigafarad', factor: 1000000000 },
      uf: { name: 'Microfarad', factor: 0.000001 },
      nf: { name: 'Nanofarad', factor: 0.000000001 },
      pf: { name: 'Picofarad', factor: 0.000000000001 },
      abfarad: { name: 'Abfarad', factor: 1000000000 },
      statfarad: { name: 'Statfarad', factor: 0.0011126500560536 },
    }
  },
  electric_conductance: {
    name: 'Electric Conductance',
    units: {
      s: { name: 'Siemens', factor: 1 },
      ks: { name: 'Kilosiemens', factor: 1000 },
      ms: { name: 'Megasiemens', factor: 1000000 },
      gs: { name: 'Gigasiemens', factor: 1000000000 },
      us: { name: 'Microsiemens', factor: 0.000001 },
      ns: { name: 'Nanosiemens', factor: 0.000000001 },
      abmho: { name: 'Abmho', factor: 1000000000 },
      statmho: { name: 'Statmho', factor: 0.0011126500560536 },
    }
  },
  magnetic_flux: {
    name: 'Magnetic Flux',
    units: {
      wb: { name: 'Weber', factor: 1 },
      mwb: { name: 'Milliweber', factor: 0.001 },
      uwb: { name: 'Microweber', factor: 0.000001 },
      mx: { name: 'Maxwell', factor: 0.00000001 },
      flux_quantum: { name: 'Flux Quantum', factor: 2.067833848e-15 },
    }
  },
  magnetic_field: {
    name: 'Magnetic Field',
    units: {
      t: { name: 'Tesla', factor: 1 },
      mt: { name: 'Millitesla', factor: 0.001 },
      ut: { name: 'Microtesla', factor: 0.000001 },
      nt: { name: 'Nanotesla', factor: 0.000000001 },
      gt: { name: 'Gauss', factor: 0.0001 },
    }
  },
  frequency: {
    name: 'Frequency',
    units: {
      hz: { name: 'Hertz', factor: 1 },
      khz: { name: 'Kilohertz', factor: 1000 },
      mhz: { name: 'Megahertz', factor: 1000000 },
      ghz: { name: 'Gigahertz', factor: 1000000000 },
      thz: { name: 'Terahertz', factor: 1000000000000 },
      phz: { name: 'Petahertz', factor: 1000000000000000 },
      rad_s: { name: 'Radian/second', factor: 0.1591549430919 },
      deg_s: { name: 'Degree/second', factor: 0.0027777777777778 },
      rpm: { name: 'RPM', factor: 0.016666666666667 },
      cpm: { name: 'Cycles/minute', factor: 0.016666666666667 },
    }
  },
  illuminance: {
    name: 'Illuminance',
    units: {
      lx: { name: 'Lux', factor: 1 },
      klx: { name: 'Kilolux', factor: 1000 },
      mlx: { name: 'Millilux', factor: 0.001 },
      fc: { name: 'Foot-candle', factor: 10.76391041671 },
      phot: { name: 'Phot', factor: 10000 },
      nox: { name: 'Nox', factor: 0.001 },
      candela_sr_m2: { name: 'Candela steradian/m²', factor: 1 },
      lm_ft2: { name: 'Lumen/ft²', factor: 10.76391041671 },
      lm_cm2: { name: 'Lumen/cm²', factor: 10000 },
    }
  },
  radiation: {
    name: 'Radiation',
    units: {
      gy: { name: 'Gray', factor: 1 },
      kgy: { name: 'Kilogray', factor: 1000 },
      mgy: { name: 'Milligray', factor: 0.001 },
      ugy: { name: 'Microgray', factor: 0.000001 },
      sv: { name: 'Sievert', factor: 1 },
      ksv: { name: 'Kilosievert', factor: 1000 },
      msv: { name: 'Millisievert', factor: 0.001 },
      usv: { name: 'Microsievert', factor: 0.000001 },
      rad: { name: 'Rad', factor: 0.01 },
      rem: { name: 'Rem', factor: 0.01 },
      bq: { name: 'Becquerel', factor: 1 },
      kbq: { name: 'Kilobecquerel', factor: 1000 },
      mbq: { name: 'Megabecquerel', factor: 1000000 },
      gbq: { name: 'Gigabecquerel', factor: 1000000000 },
      ci: { name: 'Curie', factor: 37000000000 },
      rd: { name: 'Rutherford', factor: 1000000 },
    }
  },
  sound: {
    name: 'Sound',
    units: {
      db: { name: 'Decibel', factor: null },
      neper: { name: 'Neper', factor: null },
      bel: { name: 'Bel', factor: null },
      sone: { name: 'Sone', factor: null },
      phon: { name: 'Phon', factor: null },
    }
  },
  flow_rate: {
    name: 'Flow Rate',
    units: {
      m3_s: { name: 'm³/s', factor: 1 },
      m3_min: { name: 'm³/min', factor: 0.016666666666667 },
      m3_h: { name: 'm³/h', factor: 0.00027777777777778 },
      l_s: { name: 'L/s', factor: 0.001 },
      l_min: { name: 'L/min', factor: 0.000016666666666667 },
      l_h: { name: 'L/h', factor: 0.00000027777777777778 },
      ft3_s: { name: 'ft³/s', factor: 0.028316846592 },
      ft3_min: { name: 'ft³/min', factor: 0.0004719474432 },
      ft3_h: { name: 'ft³/h', factor: 0.00000786579072 },
      gal_us_s: { name: 'gal (US)/s', factor: 0.003785411784 },
      gal_us_min: { name: 'gal (US)/min', factor: 0.0000630901964 },
      gal_us_h: { name: 'gal (US)/h', factor: 0.0000010515032733333 },
      gal_uk_s: { name: 'gal (UK)/s', factor: 0.00454609 },
      gal_uk_min: { name: 'gal (UK)/min', factor: 0.000075768166666667 },
      gal_uk_h: { name: 'gal (UK)/h', factor: 0.0000012628027777778 },
    }
  },
  thermal_conductivity: {
    name: 'Thermal Conductivity',
    units: {
      w_m_k: { name: 'W/(m·K)', factor: 1 },
      w_cm_k: { name: 'W/(cm·K)', factor: 100 },
      kw_m_k: { name: 'kW/(m·K)', factor: 1000 },
      btu_h_ft_f: { name: 'BTU/(h·ft·°F)', factor: 1.7307346663714 },
      btu_in_h_ft2_f: { name: 'BTU·in/(h·ft²·°F)', factor: 0.14422788890678 },
      cal_s_cm_k: { name: 'cal/(s·cm·°C)', factor: 418.4 },
      kcal_h_m_k: { name: 'kcal/(h·m·°C)', factor: 1.1622222222222 },
    }
  },
  viscosity: {
    name: 'Viscosity',
    units: {
      pa_s: { name: 'Pa·s', factor: 1 },
      kpa_s: { name: 'kPa·s', factor: 1000 },
      mpa_s: { name: 'mPa·s', factor: 0.001 },
      poise: { name: 'Poise', factor: 0.1 },
      cpoise: { name: 'Centipoise', factor: 0.001 },
      lb_ft_s: { name: 'lb/(ft·s)', factor: 1.4881639435696 },
      lb_s_ft2: { name: 'lb·s/ft²', factor: 47.88025898 },
      reyn: { name: 'Reyn', factor: 6894.75729 },
    }
  },
  kinematic_viscosity: {
    name: 'Kinematic Viscosity',
    units: {
      m2_s: { name: 'm²/s', factor: 1 },
      cm2_s: { name: 'cm²/s', factor: 0.0001 },
      mm2_s: { name: 'mm²/s', factor: 0.000001 },
      stokes: { name: 'Stokes', factor: 0.0001 },
      cstokes: { name: 'Centistokes', factor: 0.000001 },
      ft2_s: { name: 'ft²/s', factor: 0.09290304 },
      ft2_h: { name: 'ft²/h', factor: 0.0000258064 },
    }
  },
  concentration: {
    name: 'Concentration',
    units: {
      mol_m3: { name: 'mol/m³', factor: 1 },
      mol_l: { name: 'mol/L', factor: 1000 },
      mmol_l: { name: 'mmol/L', factor: 1 },
      umol_l: { name: 'μmol/L', factor: 0.001 },
      nmol_l: { name: 'nmol/L', factor: 0.000001 },
      g_l: { name: 'g/L', factor: 1000 },
      mg_dl: { name: 'mg/dL', factor: 10 },
      ug_dl: { name: 'μg/dL', factor: 0.01 },
      ng_dl: { name: 'ng/dL', factor: 0.00001 },
      ppm: { name: 'ppm', factor: 1 },
      ppb: { name: 'ppb', factor: 0.001 },
      ppt: { name: 'ppt', factor: 0.000001 },
      percent: { name: 'Percent', factor: 10000 },
    }
  },
  color: {
    name: 'Color',
    units: {
      hex: { name: 'HEX', factor: null },
      rgb: { name: 'RGB', factor: null },
      hsl: { name: 'HSL', factor: null },
      cmyk: { name: 'CMYK', factor: null },
      hsv: { name: 'HSV', factor: null },
    }
  },
  electrical_charge: {
    name: 'Electrical Charge',
    units: {
      c: { name: 'Coulomb', factor: 1 },
      pc: { name: 'Picocoulomb', factor: 1e-12 },
      nc: { name: 'Nanocoulomb', factor: 1e-9 },
      uc: { name: 'Microcoulomb', factor: 1e-6 },
      mc: { name: 'Millicoulomb', factor: 1e-3 },
      kc: { name: 'Kilocoulomb', factor: 1000 },
      electron: { name: 'Electron Charge', factor: 1.602176634e-19 },
      ah: { name: 'Ampere-hour', factor: 3600 },
      mah: { name: 'Milliampere-hour', factor: 3.6 },
      faraday: { name: 'Faraday', factor: 96485.33212 },
      statcoulomb: { name: 'Statcoulomb', factor: 3.335641e-10 },
      abcoulomb: { name: 'Abcoulomb', factor: 10 },
    }
  }
};

// Temperature conversion functions
const toCelsius = (value, from) => {
  switch (from) {
    case 'c': return value;
    case 'f': return (value - 32) * 5/9;
    case 'k': return value - 273.15;
    case 'r': return (value - 491.67) * 5/9;
    case 're': return value * 5/4;
    case 'delisle': return 100 - value * 2/3;
    case 'newton': return value * 100/33;
    case 'romer': return (value - 7.5) * 40/21;
    default: return value;
  }
};

const fromCelsius = (celsius, to) => {
  switch (to) {
    case 'c': return celsius;
    case 'f': return (celsius * 9/5) + 32;
    case 'k': return celsius + 273.15;
    case 'r': return (celsius + 273.15) * 9/5;
    case 're': return celsius * 4/5;
    case 'delisle': return (100 - celsius) * 3/2;
    case 'newton': return celsius * 33/100;
    case 'romer': return celsius * 21/40 + 7.5;
    default: return celsius;
  }
};

// Color conversion functions
const hexToRgb = (hex) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
};

const rgbToHex = (r, g, b) => {
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
};

const rgbToHsl = (r, g, b) => {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;

  if (max === min) {
    h = s = 0;
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100)
  };
};

const hslToRgb = (h, s, l) => {
  h /= 360;
  s /= 100;
  l /= 100;

  let r, g, b;

  if (s === 0) {
    r = g = b = l;
  } else {
    const hue2rgb = (p, q, t) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1/6) return p + (q - p) * 6 * t;
      if (t < 1/2) return q;
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
      return p;
    };

    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1/3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1/3);
  }

  return {
    r: Math.round(r * 255),
    g: Math.round(g * 255),
    b: Math.round(b * 255)
  };
};

const rgbToCmyk = (r, g, b) => {
  const c = 1 - (r / 255);
  const m = 1 - (g / 255);
  const y = 1 - (b / 255);
  const k = Math.min(c, Math.min(m, y));

  return {
    c: Math.round((c - k) / (1 - k) * 100) || 0,
    m: Math.round((m - k) / (1 - k) * 100) || 0,
    y: Math.round((y - k) / (1 - k) * 100) || 0,
    k: Math.round(k * 100)
  };
};

const cmykToRgb = (c, m, y, k) => {
  const r = 255 * (1 - c / 100) * (1 - k / 100);
  const g = 255 * (1 - m / 100) * (1 - k / 100);
  const b = 255 * (1 - y / 100) * (1 - k / 100);

  return {
    r: Math.round(r),
    g: Math.round(g),
    b: Math.round(b)
  };
};

const rgbToHsv = (r, g, b) => {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h, s, v = max;
  const d = max - min;

  s = max === 0 ? 0 : d / max;

  if (max === min) {
    h = 0;
  } else {
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    v: Math.round(v * 100)
  };
};

const hsvToRgb = (h, s, v) => {
  h /= 360;
  s /= 100;
  v /= 100;

  let r, g, b;

  const i = Math.floor(h * 6);
  const f = h * 6 - i;
  const p = v * (1 - s);
  const q = v * (1 - f * s);
  const t = v * (1 - (1 - f) * s);

  switch (i % 6) {
    case 0: r = v; g = t; b = p; break;
    case 1: r = q; g = v; b = p; break;
    case 2: r = p; g = v; b = t; break;
    case 3: r = p; g = q; b = v; break;
    case 4: r = t; g = p; b = v; break;
    case 5: r = v; g = p; b = q; break;
  }

  return {
    r: Math.round(r * 255),
    g: Math.round(g * 255),
    b: Math.round(b * 255)
  };
};

const parseColorInput = (value, fromUnit) => {
  try {
    switch (fromUnit) {
      case 'hex':
        const rgb = hexToRgb(value);
        if (rgb) return rgb;
        throw new Error('Invalid HEX format');
      case 'rgb':
        const rgbMatch = value.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/i);
        if (rgbMatch) {
          return { r: parseInt(rgbMatch[1]), g: parseInt(rgbMatch[2]), b: parseInt(rgbMatch[3]) };
        }
        throw new Error('Invalid RGB format');
      case 'hsl':
        const hslMatch = value.match(/hsl\((\d+),\s*(\d+)%,\s*(\d+)%\)/i);
        if (hslMatch) {
          return hslToRgb(parseInt(hslMatch[1]), parseInt(hslMatch[2]), parseInt(hslMatch[3]));
        }
        throw new Error('Invalid HSL format');
      case 'cmyk':
        const cmykMatch = value.match(/cmyk\((\d+)%,\s*(\d+)%,\s*(\d+)%,\s*(\d+)%\)/i);
        if (cmykMatch) {
          return cmykToRgb(parseInt(cmykMatch[1]), parseInt(cmykMatch[2]), parseInt(cmykMatch[3]), parseInt(cmykMatch[4]));
        }
        throw new Error('Invalid CMYK format');
      case 'hsv':
        const hsvMatch = value.match(/hsv\((\d+),\s*(\d+)%,\s*(\d+)%\)/i);
        if (hsvMatch) {
          return hsvToRgb(parseInt(hsvMatch[1]), parseInt(hsvMatch[2]), parseInt(hsvMatch[3]));
        }
        throw new Error('Invalid HSV format');
      default:
        throw new Error('Unknown color format');
    }
  } catch (error) {
    return null;
  }
};

const formatColorOutput = (rgb, toUnit) => {
  switch (toUnit) {
    case 'hex':
      return rgbToHex(rgb.r, rgb.g, rgb.b);
    case 'rgb':
      return `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
    case 'hsl':
      const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
      return `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
    case 'cmyk':
      const cmyk = rgbToCmyk(rgb.r, rgb.g, rgb.b);
      return `cmyk(${cmyk.c}%, ${cmyk.m}%, ${cmyk.y}%, ${cmyk.k}%)`;
    case 'hsv':
      const hsv = rgbToHsv(rgb.r, rgb.g, rgb.b);
      return `hsv(${hsv.h}, ${hsv.s}%, ${hsv.v}%)`;
    default:
      return '';
  }
};

export const convertUnit = (value, fromUnit, toUnit, category) => {
  if (value === '') return '';
  
  // Special handling for color conversion
  if (category === 'color') {
    const rgb = parseColorInput(value, fromUnit);
    if (rgb) {
      return formatColorOutput(rgb, toUnit);
    }
    return 'Invalid color format';
  }
  
  // Special handling for temperature
  if (category === 'temperature') {
    const numValue = parseFloat(value);
    if (isNaN(numValue)) return '';
    const celsius = toCelsius(numValue, fromUnit);
    return fromCelsius(celsius, toUnit);
  }
  
  const numValue = parseFloat(value);
  if (isNaN(numValue)) return '';
  
  // Special handling for fuel consumption (inverse relationships)
  if (category === 'fuel_consumption') {
    const categoryData = unitCategories[category];
    
    // Convert to L/100km as base
    let baseValue;
    switch (fromUnit) {
      case 'l_100km': baseValue = numValue; break;
      case 'km_l': baseValue = 100 / numValue; break;
      case 'mpg_us': baseValue = 235.214583 / numValue; break;
      case 'mpg_uk': baseValue = 282.480936 / numValue; break;
      case 'mi_gal_us': baseValue = 235.214583 / numValue; break;
      case 'mi_gal_uk': baseValue = 282.480936 / numValue; break;
      case 'gal_100mi_us': baseValue = numValue * 2.35214583; break;
      case 'gal_100mi_uk': baseValue = numValue * 2.82480936; break;
      default: baseValue = numValue;
    }
    
    // Convert from L/100km to target
    switch (toUnit) {
      case 'l_100km': return baseValue;
      case 'km_l': return 100 / baseValue;
      case 'mpg_us': return 235.214583 / baseValue;
      case 'mpg_uk': return 282.480936 / baseValue;
      case 'mi_gal_us': return 235.214583 / baseValue;
      case 'mi_gal_uk': return 282.480936 / baseValue;
      case 'gal_100mi_us': return baseValue / 2.35214583;
      case 'gal_100mi_uk': return baseValue / 2.82480936;
      default: return baseValue;
    }
  }
  
  // Special handling for sound (logarithmic - decibel conversions)
  if (category === 'sound') {
    if (fromUnit === toUnit) return numValue;
    
    // Convert between decibel and bel
    if (fromUnit === 'db' && toUnit === 'bel') return numValue / 10;
    if (fromUnit === 'bel' && toUnit === 'db') return numValue * 10;
    
    // Convert between decibel and neper
    if (fromUnit === 'db' && toUnit === 'neper') return numValue * 0.1151292546497;
    if (fromUnit === 'neper' && toUnit === 'db') return numValue / 0.1151292546497;
    
    // For sone and phon, these are subjective and can't be directly converted
    // Return approximate conversions
    if (fromUnit === 'db' && toUnit === 'sone') return Math.pow(2, (numValue - 40) / 10);
    if (fromUnit === 'sone' && toUnit === 'db') return 40 + 10 * Math.log2(numValue);
    
    if (fromUnit === 'db' && toUnit === 'phon') return numValue;
    if (fromUnit === 'phon' && toUnit === 'db') return numValue;
    
    return numValue;
  }
  
  // Special handling for fuel efficiency mass (inverse relationships)
  if (category === 'fuel_efficiency_mass') {
    const categoryData = unitCategories[category];
    const fromFactor = categoryData.units[fromUnit].factor;
    const toFactor = categoryData.units[toUnit].factor;
    
    if (fromFactor === null || toFactor === null) {
      // Handle inverse conversions
      if (fromUnit === 'gal_us_ton' && toUnit === 'km_kg') return 1 / (numValue * 0.0083454);
      if (fromUnit === 'km_kg' && toUnit === 'gal_us_ton') return 1 / (numValue * 0.0083454);
      if (fromUnit === 'gal_uk_ton' && toUnit === 'km_kg') return 1 / (numValue * 0.0100224);
      if (fromUnit === 'km_kg' && toUnit === 'gal_uk_ton') return 1 / (numValue * 0.0100224);
      return numValue;
    }
    
    const baseValue = numValue * fromFactor;
    const result = baseValue / toFactor;
    return result;
  }
  
  // Standard conversion using factors
  const categoryData = unitCategories[category];
  const fromFactor = categoryData.units[fromUnit].factor;
  const toFactor = categoryData.units[toUnit].factor;
  
  // Handle null factors (shouldn't reach here for special cases)
  if (fromFactor === null || toFactor === null) return numValue;
  
  // Convert to base unit, then to target unit
  const baseValue = numValue * fromFactor;
  const result = baseValue / toFactor;
  
  return result;
};

export const formatResult = (value, decimals = 6) => {
  if (value === '' || isNaN(value)) return '';
  const num = parseFloat(value);
  if (Number.isInteger(num)) return num.toString();
  return num.toFixed(decimals).replace(/\.?0+$/, '');
};
