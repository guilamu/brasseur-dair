/* =============================================
   BRASSE II — Measured data and indicators
   Shared by the calculator (index.html) and the comparison page (comparatif.html).
   Source: BRASSE II report, annexes 9.1 (airflow) and 9.2 (sound power level).
   ============================================= */

(function (root, factory) {
    const api = factory();
    if (typeof module === 'object' && module.exports) module.exports = api;
    else root.Brasse2 = api;
})(typeof self !== 'undefined' ? self : this, function () {
    const FANS = [
        {"id":"0101ACR132","marque":"GoodHome","modele":"Linto","P_min":14,"P_max":55,"vmoy_min":0.33,"vmoy_max":0.73,"ce_min":1.79,"ce_max":3.09,"diam":132,"pales":3,"dist":0.3,"speeds":[{"v":"V1","rpm":95,"db":26.5},{"v":"V2","rpm":123.3,"db":35.2},{"v":"V3","rpm":198.7,"db":51.3}],"rpmMin":95,"rpmMax":198.7,"dbMin":26.5,"dbMax":51.3,"nbVit":3},
        {"id":"0201ACR132","marque":"Hunter","modele":"Industrie II","P_min":15,"P_max":65,"vmoy_min":0.35,"vmoy_max":0.8,"ce_min":1.89,"ce_max":3.21,"diam":132,"pales":3,"dist":0.34,"speeds":[{"v":"V1","rpm":71,"db":22.4},{"v":"V2","rpm":121,"db":35.4},{"v":"V3","rpm":158,"db":44.1}],"rpmMin":71,"rpmMax":158,"dbMin":22.4,"dbMax":44.1,"nbVit":3},
        {"id":"0202ACR112","marque":"Hunter","modele":"Low Profile III","P_min":15,"P_max":62,"vmoy_min":0.33,"vmoy_max":0.62,"ce_min":1.76,"ce_max":2.83,"diam":112,"pales":5,"dist":0.22,"speeds":[{"v":"V1","rpm":135.4,"db":34.2},{"v":"V2","rpm":210.3,"db":47.7},{"v":"V3","rpm":241,"db":52.6}],"rpmMin":135.4,"rpmMax":241,"dbMin":34.2,"dbMax":52.6,"nbVit":3},
        {"id":"0203ACR132","marque":"Hunter","modele":"Low Profile III","P_min":14,"P_max":66,"vmoy_min":0.41,"vmoy_max":0.59,"ce_min":2.14,"ce_max":2.77,"diam":132,"pales":3,"dist":0.21,"speeds":[{"v":"V1","rpm":93.8,"db":27.2},{"v":"V2","rpm":151.2,"db":42.4},{"v":"V3","rpm":185.4,"db":49.9}],"rpmMin":93.8,"rpmMax":185.4,"dbMin":27.2,"dbMax":49.9,"nbVit":3},
        {"id":"0204ACF132","marque":"Hunter","modele":"Industrie II","P_min":16,"P_max":69,"vmoy_min":0.2,"vmoy_max":0.43,"ce_min":0.82,"ce_max":2.23,"diam":132,"pales":3,"dist":0.19,"speeds":[{"v":"V1","rpm":76.1,"db":27.2},{"v":"V2","rpm":122.9,"db":39},{"v":"V3","rpm":161.3,"db":45.7}],"rpmMin":76.1,"rpmMax":161.3,"dbMin":27.2,"dbMax":45.7,"nbVit":3},
        {"id":"0301ACR132","marque":"Create","modele":"Wind Wood","P_min":29,"P_max":68,"vmoy_min":0.55,"vmoy_max":0.83,"ce_min":2.64,"ce_max":3.28,"diam":132,"pales":3,"dist":0.35,"speeds":[{"v":"V1","rpm":113,"db":34.5},{"v":"V2","rpm":149,"db":39.9},{"v":"V3","rpm":168,"db":43.8}],"rpmMin":113,"rpmMax":168,"dbMin":34.5,"dbMax":43.8,"nbVit":3},
        {"id":"0302DCR152","marque":"Create","modele":"Wind Large","P_min":5,"P_max":37,"vmoy_min":0.54,"vmoy_max":1.14,"ce_min":2.61,"ce_max":3.7,"diam":152,"pales":3,"dist":0.47,"speeds":[{"v":"V1","rpm":80,"db":23.3},{"v":"V2","rpm":101,"db":28.4},{"v":"V3","rpm":121,"db":34},{"v":"V4","rpm":137,"db":39.1},{"v":"V5","rpm":152,"db":42.2},{"v":"V6","rpm":168,"db":45.9}],"rpmMin":80,"rpmMax":168,"dbMin":23.3,"dbMax":45.9,"nbVit":6},
        {"id":"0303DCR132","marque":"Create","modele":"Wind Stylance","P_min":3,"P_max":34,"vmoy_min":0.39,"vmoy_max":0.97,"ce_min":2.06,"ce_max":3.48,"diam":132,"pales":3,"dist":0.47,"speeds":[{"v":"V1","rpm":83,"db":23.4},{"v":"V2","rpm":96,"db":25},{"v":"V3","rpm":109.3,"db":32.6},{"v":"V4","rpm":159,"db":37.5},{"v":"V5","rpm":179.2,"db":40.7},{"v":"V6","rpm":199.3,"db":45.1}],"rpmMin":83,"rpmMax":199.3,"dbMin":23.4,"dbMax":45.1,"nbVit":6},
        {"id":"0304DCF132","marque":"Create","modele":"Wind Calm","P_min":4,"P_max":13,"vmoy_min":0.32,"vmoy_max":0.64,"ce_min":1.73,"ce_max":2.89,"diam":132,"pales":3,"dist":0.24,"speeds":[{"v":"V1","rpm":74,"db":22},{"v":"V2","rpm":83,"db":22.5},{"v":"V3","rpm":93,"db":23.3},{"v":"V4","rpm":108,"db":27.1},{"v":"V5","rpm":123,"db":29.8},{"v":"V6","rpm":138,"db":33.4}],"rpmMin":74,"rpmMax":138,"dbMin":22,"dbMax":33.4,"nbVit":6},
        {"id":"0305DCR132","marque":"Create","modele":"Wind Stylance","P_min":3,"P_max":28,"vmoy_min":0.39,"vmoy_max":0.98,"ce_min":2.11,"ce_max":3.51,"diam":132,"pales":3,"dist":0.45,"speeds":[{"v":"V1","rpm":82.9,"db":23.5},{"v":"V2","rpm":110,"db":24.5},{"v":"V3","rpm":140.2,"db":31},{"v":"V4","rpm":160.3,"db":35.9},{"v":"V5","rpm":180.3,"db":39.8},{"v":"V6","rpm":200.2,"db":43.4}],"rpmMin":82.9,"rpmMax":200.2,"dbMin":23.5,"dbMax":43.4,"nbVit":6},
        {"id":"0401DCR162","marque":"Turbobrise","modele":"ERP160","P_min":5,"P_max":37,"vmoy_min":0.49,"vmoy_max":1.1,"ce_min":2.45,"ce_max":3.66,"diam":162,"pales":3,"dist":0.31,"speeds":[{"v":"V1","rpm":72,"db":25.8},{"v":"V2","rpm":93,"db":32.2},{"v":"V3","rpm":112,"db":39.2},{"v":"V4","rpm":132,"db":44.2},{"v":"V5","rpm":144,"db":46.9},{"v":"V6","rpm":163,"db":50.9}],"rpmMin":72,"rpmMax":163,"dbMin":25.8,"dbMax":50.9,"nbVit":6},
        {"id":"0501DCR132","marque":"Big Ass Fans","modele":"Haiku L","P_min":3,"P_max":22,"vmoy_min":0.17,"vmoy_max":1.01,"ce_min":0.41,"ce_max":3.55,"diam":132,"pales":3,"dist":0.3,"speeds":[{"v":"V1","rpm":35,"db":21},{"v":"V2","rpm":63,"db":21.4},{"v":"V3","rpm":91,"db":24},{"v":"V4","rpm":119,"db":33},{"v":"V5","rpm":147,"db":40},{"v":"V6","rpm":175,"db":46.7},{"v":"V7","rpm":204,"db":51.3}],"rpmMin":35,"rpmMax":204,"dbMin":21,"dbMax":51.3,"nbVit":7},
        {"id":"0701DCR086","marque":"Inspire","modele":"Palmela S","P_min":1,"P_max":16,"vmoy_min":0.14,"vmoy_max":0.85,"ce_min":0.1,"ce_max":3.31,"diam":86,"pales":3,"dist":0.29,"speeds":[{"v":"V1","rpm":77,"db":20},{"v":"V2","rpm":158.2,"db":22.2},{"v":"V3","rpm":242.6,"db":34.4},{"v":"V4","rpm":324.9,"db":43},{"v":"V5","rpm":410,"db":50.2}],"rpmMin":77,"rpmMax":410,"dbMin":20,"dbMax":50.2,"nbVit":5},
        {"id":"0702DCR091","marque":"Inspire","modele":"Siroco Plus","P_min":2,"P_max":33,"vmoy_min":0.24,"vmoy_max":0.78,"ce_min":1.22,"ce_max":3.18,"diam":91,"pales":4,"dist":0.3,"speeds":[{"v":"V1","rpm":73.6,"db":23.4},{"v":"V2","rpm":99.3,"db":22.1},{"v":"V3","rpm":129.3,"db":28.2},{"v":"V4","rpm":158.8,"db":34.5},{"v":"V5","rpm":186.8,"db":39.9},{"v":"V6","rpm":214.2,"db":44.7}],"rpmMin":73.6,"rpmMax":214.2,"dbMin":22.1,"dbMax":44.7,"nbVit":6},
        {"id":"0703DCR107","marque":"Inspire","modele":"Beach M","P_min":2,"P_max":43,"vmoy_min":0.41,"vmoy_max":0.9,"ce_min":2.17,"ce_max":3.4,"diam":107,"pales":3,"dist":0.4,"speeds":[{"v":"V1","rpm":74.8,"db":24.3},{"v":"V2","rpm":114.3,"db":27.2},{"v":"V3","rpm":136.8,"db":31.5},{"v":"V4","rpm":155.7,"db":37},{"v":"V5","rpm":176.5,"db":40.4},{"v":"V6","rpm":211.5,"db":44.5}],"rpmMin":74.8,"rpmMax":211.5,"dbMin":24.3,"dbMax":44.5,"nbVit":6},
        {"id":"0704DCR071","marque":"Inspire","modele":"Beach S","P_min":2,"P_max":24,"vmoy_min":0.32,"vmoy_max":0.77,"ce_min":1.7,"ce_max":3.17,"diam":71,"pales":3,"dist":0.26,"speeds":[{"v":"V1","rpm":117.8,"db":20.5},{"v":"V2","rpm":159,"db":26.5},{"v":"V3","rpm":195.8,"db":33.2},{"v":"V4","rpm":240.4,"db":33.4},{"v":"V5","rpm":264.4,"db":40.2},{"v":"V6","rpm":287.9,"db":44.2}],"rpmMin":117.8,"rpmMax":287.9,"dbMin":20.5,"dbMax":44.2,"nbVit":6},
        {"id":"0705DCR086","marque":"Inspire","modele":"Palmela S","P_min":1,"P_max":15,"vmoy_min":0.14,"vmoy_max":0.85,"ce_min":0.13,"ce_max":3.3,"diam":86,"pales":3,"dist":0.46,"speeds":[{"v":"V1","rpm":77.9,"db":20.5},{"v":"V2","rpm":159,"db":22.7},{"v":"V3","rpm":244.1,"db":35.6},{"v":"V4","rpm":324.6,"db":44.4},{"v":"V5","rpm":400.9,"db":51.5}],"rpmMin":77.9,"rpmMax":400.9,"dbMin":20.5,"dbMax":51.5,"nbVit":5},
        {"id":"0801DCR132","marque":"brasseurs-air-re2020","modele":"IZYFAN","P_min":6,"P_max":46,"vmoy_min":0.62,"vmoy_max":1.33,"ce_min":2.85,"ce_max":3.91,"diam":132,"pales":3,"dist":0.31,"speeds":[{"v":"V1","rpm":103.1,"db":26.8},{"v":"V2","rpm":145,"db":38.9},{"v":"V3","rpm":172.9,"db":44.8},{"v":"V4","rpm":192.6,"db":48.8},{"v":"V5","rpm":208.7,"db":51.4},{"v":"V6","rpm":224.2,"db":53.8}],"rpmMin":103.1,"rpmMax":224.2,"dbMin":26.8,"dbMax":53.8,"nbVit":6},
        {"id":"0802DCF132","marque":"brasseurs-air-re2020","modele":"Samarat","P_min":6,"P_max":42,"vmoy_min":0.28,"vmoy_max":0.52,"ce_min":1.45,"ce_max":2.58,"diam":132,"pales":3,"dist":0.15,"speeds":[{"v":"V1","rpm":102.4,"db":25.3},{"v":"V2","rpm":122.9,"db":33},{"v":"V3","rpm":143,"db":38.6},{"v":"V4","rpm":163.2,"db":43.2},{"v":"V5","rpm":183.5,"db":46.6},{"v":"V6","rpm":203.5,"db":50.1}],"rpmMin":102.4,"rpmMax":203.5,"dbMin":25.3,"dbMax":50.1,"nbVit":6},
        {"id":"0803DCF132","marque":"brasseurs-air-re2020","modele":"Samarat","P_min":6,"P_max":44,"vmoy_min":0.63,"vmoy_max":1.21,"ce_min":2.88,"ce_max":3.79,"diam":132,"pales":3,"dist":0.43,"speeds":[{"v":"V1","rpm":103.4,"db":28.7},{"v":"V2","rpm":124,"db":33.7},{"v":"V3","rpm":144.1,"db":38.5},{"v":"V4","rpm":164.8,"db":42.9},{"v":"V5","rpm":184.7,"db":46.7},{"v":"V6","rpm":200.1,"db":50}],"rpmMin":103.4,"rpmMax":200.1,"dbMin":28.7,"dbMax":50,"nbVit":6},
        {"id":"0901DCR135","marque":"S&P","modele":"HTD135DCOAK","P_min":5,"P_max":28,"vmoy_min":0.39,"vmoy_max":0.89,"ce_min":2.11,"ce_max":3.38,"diam":135,"pales":3,"dist":0.33,"speeds":[{"v":"V1","rpm":79,"db":23.5},{"v":"V2","rpm":96,"db":26.3},{"v":"V3","rpm":129,"db":37.3},{"v":"V4","rpm":146,"db":37.4},{"v":"V5","rpm":168,"db":41.6},{"v":"V6","rpm":187,"db":47}],"rpmMin":79,"rpmMax":187,"dbMin":23.5,"dbMax":47,"nbVit":6},
        {"id":"0902ACR100","marque":"S&P","modele":"HTB90RC","P_min":61,"P_max":61,"vmoy_min":0.52,"vmoy_max":0.94,"ce_min":2.56,"ce_max":3.46,"diam":100,"pales":3,"dist":0.36,"speeds":[{"v":"V1","rpm":132,"db":32.1},{"v":"V2","rpm":203,"db":45.5},{"v":"V3","rpm":250,"db":50.7}],"rpmMin":132,"rpmMax":250,"dbMin":32.1,"dbMax":50.7,"nbVit":3},
        {"id":"0903ACR140","marque":"S&P","modele":"HTB140RC","P_min":19,"P_max":54,"vmoy_min":0.65,"vmoy_max":0.95,"ce_min":2.91,"ce_max":3.47,"diam":140,"pales":3,"dist":0.36,"speeds":[{"v":"V1","rpm":182,"db":50.4},{"v":"V2","rpm":238,"db":56.9},{"v":"V3","rpm":267,"db":59.4}],"rpmMin":182,"rpmMax":267,"dbMin":50.4,"dbMax":59.4,"nbVit":3},
        {"id":"1001ACR105","marque":"Westinghouse","modele":"Princess euro","P_min":27,"P_max":45,"vmoy_min":0.36,"vmoy_max":0.63,"ce_min":1.94,"ce_max":2.85,"diam":105,"pales":4,"dist":0.28,"speeds":[{"v":"V1","rpm":125,"db":28.8},{"v":"V2","rpm":171,"db":37.2},{"v":"V3","rpm":222,"db":46.4}],"rpmMin":125,"rpmMax":222,"dbMin":28.8,"dbMax":46.4,"nbVit":3},
        {"id":"1002ACR142","marque":"Westinghouse","modele":"Industrial","P_min":9,"P_max":61,"vmoy_min":0.39,"vmoy_max":1.03,"ce_min":2.09,"ce_max":3.57,"diam":142,"pales":3,"dist":0.45,"speeds":[{"v":"V1","rpm":100,"db":28.3},{"v":"V2","rpm":155,"db":43.2},{"v":"V3","rpm":205,"db":51.6},{"v":"V4","rpm":262,"db":58.7}],"rpmMin":100,"rpmMax":262,"dbMin":28.3,"dbMax":58.7,"nbVit":4},
        {"id":"1003ACR076","marque":"Westinghouse","modele":"Turbo Swirl","P_min":39,"P_max":50,"vmoy_min":0.41,"vmoy_max":0.76,"ce_min":2.15,"ce_max":3.14,"diam":76,"pales":6,"dist":0.24,"speeds":[{"v":"V1","rpm":152,"db":39.1},{"v":"V2","rpm":206,"db":42.8},{"v":"V3","rpm":270,"db":49.6}],"rpmMin":152,"rpmMax":270,"dbMin":39.1,"dbMax":49.6,"nbVit":3},
        {"id":"1004ACR132","marque":"Westinghouse","modele":"Bendan","P_min":13,"P_max":60,"vmoy_min":0.27,"vmoy_max":0.67,"ce_min":1.45,"ce_max":2.96,"diam":132,"pales":5,"dist":0.24,"speeds":[{"v":"V1","rpm":77,"db":23.1},{"v":"V2","rpm":129,"db":36.9},{"v":"V3","rpm":182,"db":49.3}],"rpmMin":77,"rpmMax":182,"dbMin":23.1,"dbMax":49.3,"nbVit":3},
        {"id":"1101DCR128","marque":"Faro","modele":"Just fan","P_min":4,"P_max":29,"vmoy_min":0.22,"vmoy_max":0.73,"ce_min":0.97,"ce_max":3.09,"diam":128,"pales":3,"dist":0.28,"speeds":[{"v":"V1","rpm":54,"db":20.6},{"v":"V2","rpm":80,"db":21},{"v":"V3","rpm":106,"db":25.4},{"v":"V4","rpm":132,"db":27},{"v":"V5","rpm":158,"db":33.1},{"v":"V6","rpm":184,"db":38.6}],"rpmMin":54,"rpmMax":184,"dbMin":20.6,"dbMax":38.6,"nbVit":6},
        {"id":"1101DCR128B","marque":"Faro","modele":"Just fan","P_min":4,"P_max":30,"vmoy_min":0.24,"vmoy_max":0.85,"ce_min":1.18,"ce_max":3.31,"diam":128,"pales":3,"dist":0.38,"speeds":[{"v":"V1","rpm":52.7,"db":20.9},{"v":"V2","rpm":77.8,"db":21.3},{"v":"V3","rpm":103.1,"db":24.6},{"v":"V4","rpm":128.5,"db":31.7},{"v":"V5","rpm":153.5,"db":37.8},{"v":"V6","rpm":178,"db":43.3}],"rpmMin":52.7,"rpmMax":178,"dbMin":20.9,"dbMax":43.3,"nbVit":6},
        {"id":"1102DCR132","marque":"Faro","modele":"Nu","P_min":4,"P_max":31,"vmoy_min":0.34,"vmoy_max":0.72,"ce_min":1.84,"ce_max":3.08,"diam":132,"pales":3,"dist":0.31,"speeds":[{"v":"V1","rpm":107.3,"db":26.9},{"v":"V2","rpm":120.9,"db":30.8},{"v":"V3","rpm":146.2,"db":35.9},{"v":"V4","rpm":165.6,"db":36.1},{"v":"V5","rpm":190.5,"db":39.9},{"v":"V6","rpm":220.2,"db":44.1}],"rpmMin":107.3,"rpmMax":220.2,"dbMin":26.9,"dbMax":44.1,"nbVit":6},
        {"id":"1103DCR142","marque":"Faro","modele":"Malvinas","P_min":29,"P_max":75,"vmoy_min":0.55,"vmoy_max":0.91,"ce_min":2.65,"ce_max":3.41,"diam":142,"pales":4,"dist":0.63,"speeds":[{"v":"V1","rpm":145.7,"db":37.2},{"v":"V2","rpm":189.4,"db":46.3},{"v":"V3","rpm":214.4,"db":51},{"v":"V4","rpm":226.9,"db":53.5},{"v":"V5","rpm":235.9,"db":55.6}],"rpmMin":145.7,"rpmMax":235.9,"dbMin":37.2,"dbMax":55.6,"nbVit":5},
        {"id":"1201DCF132","marque":"Fanelite","modele":"ARATUA","P_min":5,"P_max":34,"vmoy_min":0.35,"vmoy_max":0.69,"ce_min":1.87,"ce_max":3.01,"diam":132,"pales":3,"dist":0.21,"speeds":[{"v":"V1","rpm":85.1,"db":25.6},{"v":"V2","rpm":103,"db":33},{"v":"V3","rpm":119.7,"db":38},{"v":"V4","rpm":133.8,"db":38.1},{"v":"V5","rpm":146.7,"db":41.7},{"v":"V6","rpm":166.8,"db":43.9}],"rpmMin":85.1,"rpmMax":166.8,"dbMin":25.6,"dbMax":43.9,"nbVit":6},
        {"id":"1401ACR132","marque":"Casafan","modele":"Titanum","P_min":5,"P_max":66,"vmoy_min":0.18,"vmoy_max":0.86,"ce_min":0.6,"ce_max":3.34,"diam":132,"pales":5,"dist":0.26,"speeds":[{"v":"V1","rpm":68.3,"db":25.2},{"v":"V2","rpm":164.2,"db":38.9},{"v":"V3","rpm":265.9,"db":55.1}],"rpmMin":68.3,"rpmMax":265.9,"dbMin":25.2,"dbMax":55.1,"nbVit":3},
        {"id":"1402DCF142","marque":"Casafan","modele":"Eco Pallas","P_min":1,"P_max":26,"vmoy_min":0.06,"vmoy_max":0.57,"ce_min":0,"ce_max":2.71,"diam":142,"pales":3,"dist":0.26,"speeds":[{"v":"V1","rpm":30,"db":25.9},{"v":"V2","rpm":55.1,"db":33.5},{"v":"V3","rpm":78.8,"db":39.1},{"v":"V4","rpm":102.9,"db":43.8},{"v":"V5","rpm":127.4,"db":47.6},{"v":"V6","rpm":152.1,"db":50.6}],"rpmMin":30,"rpmMax":152.1,"dbMin":25.9,"dbMax":50.6,"nbVit":6},
        {"id":"1403DCR152","marque":"Casafan","modele":"Eco genuino","P_min":3,"P_max":17,"vmoy_min":0.27,"vmoy_max":0.85,"ce_min":1.41,"ce_max":3.3,"diam":152,"pales":5,"dist":0.35,"speeds":[{"v":"V1","rpm":52.3,"db":25.1},{"v":"V2","rpm":60.7,"db":25.2},{"v":"V3","rpm":82.6,"db":25},{"v":"V4","rpm":101.8,"db":25.7},{"v":"V5","rpm":123.9,"db":28},{"v":"V6","rpm":155,"db":32.3}],"rpmMin":52.3,"rpmMax":155,"dbMin":25,"dbMax":32.3,"nbVit":6},
        {"id":"1404DCF140","marque":"Casafan","modele":"Eco regento","P_min":1,"P_max":26,"vmoy_min":0.14,"vmoy_max":0.73,"ce_min":0.1,"ce_max":3.08,"diam":140,"pales":3,"dist":0.27,"speeds":[{"v":"V1","rpm":31,"db":20.9},{"v":"V2","rpm":52,"db":21.1},{"v":"V3","rpm":74,"db":21.9},{"v":"V4","rpm":96,"db":24.9},{"v":"V5","rpm":118,"db":31.1},{"v":"V6","rpm":138,"db":36.2}],"rpmMin":31,"rpmMax":138,"dbMin":20.9,"dbMax":36.2,"nbVit":6},
        {"id":"1405ACF132","marque":"Casafan","modele":"Classic Flat III","P_min":25,"P_max":25,"vmoy_min":0.19,"vmoy_max":0.59,"ce_min":0.77,"ce_max":2.78,"diam":132,"pales":5,"dist":0.19,"speeds":[{"v":"V1","rpm":48.3,"db":22.7},{"v":"V2","rpm":88.8,"db":30.9},{"v":"V3","rpm":132.1,"db":42.6}],"rpmMin":48.3,"rpmMax":132.1,"dbMin":22.7,"dbMax":42.6,"nbVit":3},
        {"id":"1501DCR100","marque":"Leds C4","modele":"Xaloc","P_min":6,"P_max":6,"vmoy_min":0.34,"vmoy_max":0.58,"ce_min":1.84,"ce_max":2.75,"diam":100,"pales":3,"dist":0.27,"speeds":[{"v":"V1","rpm":149,"db":27.2},{"v":"V2","rpm":179,"db":32.9},{"v":"V3","rpm":201,"db":37},{"v":"V4","rpm":220,"db":40},{"v":"V5","rpm":259,"db":45.8}],"rpmMin":149,"rpmMax":259,"dbMin":27.2,"dbMax":45.8,"nbVit":5},
        {"id":"1601DCR152","marque":"Anemoi","modele":"Boreas","P_min":6,"P_max":37,"vmoy_min":0.48,"vmoy_max":1.18,"ce_min":2.44,"ce_max":3.76,"diam":152,"pales":3,"dist":0.29,"speeds":[{"v":"V1","rpm":98,"db":23.3},{"v":"V2","rpm":137,"db":37.6},{"v":"V3","rpm":159,"db":43.7},{"v":"V4","rpm":180,"db":48.5},{"v":"V5","rpm":194,"db":51.2},{"v":"V6","rpm":206,"db":53.3}],"rpmMin":98,"rpmMax":206,"dbMin":23.3,"dbMax":53.3,"nbVit":6},
        {"id":"1602DCR132","marque":"Anemoi","modele":"Cefiro","P_min":5,"P_max":35,"vmoy_min":0.48,"vmoy_max":1.15,"ce_min":2.42,"ce_max":3.73,"diam":132,"pales":3,"dist":0.29,"speeds":[{"v":"V1","rpm":94,"db":23.7},{"v":"V2","rpm":129,"db":36.4},{"v":"V3","rpm":154,"db":42.4},{"v":"V4","rpm":177,"db":47.2},{"v":"V5","rpm":191,"db":50},{"v":"V6","rpm":204,"db":52}],"rpmMin":94,"rpmMax":204,"dbMin":23.7,"dbMax":52,"nbVit":6},
        {"id":"1701DCR150","marque":"LucciAIR","modele":"Louisville","P_min":5,"P_max":38,"vmoy_min":0.57,"vmoy_max":1.18,"ce_min":2.7,"ce_max":3.76,"diam":150,"pales":5,"dist":0.29,"speeds":[{"v":"V1","rpm":85,"db":27.4},{"v":"V2","rpm":110,"db":36.9},{"v":"V3","rpm":127,"db":41.5},{"v":"V4","rpm":139,"db":45.5},{"v":"V5","rpm":150,"db":48.1},{"v":"V6","rpm":168,"db":51.7}],"rpmMin":85,"rpmMax":168,"dbMin":27.4,"dbMax":51.7,"nbVit":6},
        {"id":"1801DCR132","marque":"Wixled","modele":"Hanoi","P_min":5,"P_max":28,"vmoy_min":0.54,"vmoy_max":1.01,"ce_min":2.62,"ce_max":3.55,"diam":132,"pales":3,"dist":0.3,"speeds":[{"v":"V1","rpm":99,"db":29.3},{"v":"V2","rpm":116,"db":33.2},{"v":"V3","rpm":130,"db":37},{"v":"V4","rpm":144,"db":40},{"v":"V5","rpm":168,"db":45.4},{"v":"V6","rpm":187,"db":48.7}],"rpmMin":99,"rpmMax":187,"dbMin":29.3,"dbMax":48.7,"nbVit":6},
        {"id":"1803DCF132","marque":"Wixled","modele":"Bony","P_min":5,"P_max":28,"vmoy_min":0.34,"vmoy_max":0.53,"ce_min":1.83,"ce_max":2.61,"diam":132,"pales":3,"dist":0.19,"speeds":[{"v":"V1","rpm":108,"db":27.4},{"v":"V2","rpm":124,"db":32.9},{"v":"V3","rpm":137,"db":36.8},{"v":"V4","rpm":157,"db":41.4},{"v":"V5","rpm":180,"db":46.5},{"v":"V6","rpm":192,"db":48.5}],"rpmMin":108,"rpmMax":192,"dbMin":27.4,"dbMax":48.5,"nbVit":6},
        {"id":"1802ACR132","marque":"Wixled","modele":"Taliou","P_min":15,"P_max":56,"vmoy_min":0.45,"vmoy_max":0.93,"ce_min":2.31,"ce_max":3.55,"rpmMin":null,"rpmMax":null,"dbMin":null,"dbMax":null,"nbVit":null,"speeds":[],"diam":null,"pales":null,"dist":null},
        {"marque":"RSOnline","modele":"?","id":"","diam":140,"pales":3,"dist":0.34,"speeds":[{"v":"V1","rpm":270,"db":59.7}],"rpmMin":270,"rpmMax":270,"dbMin":59.7,"dbMax":59.7,"nbVit":1},
        {"id":"2101ACR122","marque":"Wiltec","modele":"65052","P_min":26,"P_max":55,"vmoy_min":0.44,"vmoy_max":0.69,"ce_min":2.29,"ce_max":3.01,"diam":122,"pales":4,"dist":0.26,"speeds":[{"v":"V1","rpm":118,"db":37.7},{"v":"V2","rpm":153,"db":42.4},{"v":"V3","rpm":189,"db":46.7}],"rpmMin":118,"rpmMax":189,"dbMin":37.7,"dbMax":46.7,"nbVit":3},
        {"id":"2301ACR122","marque":"Proficare","modele":"PC-DVL-3071","P_min":59,"P_max":63,"vmoy_min":0.37,"vmoy_max":0.76,"ce_min":1.97,"ce_max":3.14,"diam":122,"pales":null,"dist":0.23,"speeds":[{"v":"V1","rpm":142,"db":41.6},{"v":"V2","rpm":238,"db":54.4},{"v":"V3","rpm":283,"db":59.3}],"rpmMin":142,"rpmMax":283,"dbMin":41.6,"dbMax":59.3,"nbVit":3},
        {"id":"2401DCR117","marque":"Frabilamp","modele":"Klod","P_min":4,"P_max":28,"vmoy_min":0.34,"vmoy_max":0.73,"ce_min":1.84,"ce_max":3.09,"diam":117,"pales":4,"dist":0.33,"speeds":[{"v":"V1","rpm":110,"db":27.6},{"v":"V2","rpm":130,"db":32.6},{"v":"V3","rpm":154,"db":38.6},{"v":"V4","rpm":175,"db":42.5},{"v":"V5","rpm":201,"db":46.6},{"v":"V6","rpm":233,"db":51.9}],"rpmMin":110,"rpmMax":233,"dbMin":27.6,"dbMax":51.9,"nbVit":6}
    ];

    // Tested diameters go from 71 to 162 cm.
    const TESTED_MIN_CM = 70;
    const TESTED_MAX_CM = 162;

    // Cooling effect (°C) for an average air speed (m/s).
    // Logarithmic fit of the 94 BRASSE II measurements (RMSE 0.13 °C), T = 28 °C, RH = 60 %, 1.1 met, 0.5 clo.
    function estimateCE(vAir) {
        if (!(vAir > 0)) return 0;
        return Math.max(0, 3.56 + 1.60 * Math.log(vAir));
    }

    function median(values) {
        const sorted = [...values].sort((a, b) => a - b);
        const middle = Math.floor(sorted.length / 2);
        return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
    }

    // Average speed a fan of this diameter reaches at full speed: median of the tested fans with the closest
    // diameter, at least 12 of them (20 fans share 132 cm: fans at the same distance are all kept).
    // Null outside the tested range: there is nothing to base an estimate on.
    // The fans were tested at 0.23 D from the ceiling (median), so no extra low-profile penalty is applied.
    function reachableSpeed(diameterCm) {
        if (!(diameterCm >= TESTED_MIN_CM - 5 && diameterCm <= TESTED_MAX_CM + 5)) return null;
        const measured = FANS.filter(f => f.diam && f.vmoy_max);
        const gap = (fan) => Math.abs(fan.diam - diameterCm);
        const reach = measured.map(gap).sort((a, b) => a - b)[11];
        return median(measured.filter(f => gap(f) <= reach).map(f => f.vmoy_max));
    }

    // Air speed at every setting of a fan. BRASSE II measured it at the lowest and highest settings;
    // in between, the air speed is taken as proportional to the rotation speed.
    function settings(fan) {
        if (fan.vmoy_min == null || !fan.speeds.length) return [];
        const spread = fan.rpmMax - fan.rpmMin;
        return fan.speeds.map(({ v, rpm, db }) => ({
            v, rpm, db,
            speed: fan.vmoy_min + (spread ? (rpm - fan.rpmMin) / spread : 1) * (fan.vmoy_max - fan.vmoy_min),
        }));
    }

    // Lowest setting that reaches an air speed, null when the fan is too slow
    function settingFor(fan, speed) {
        return settings(fan).find(setting => setting.speed >= speed - 1e-9) || null;
    }

    // Fastest setting that stays within a sound power level, null when even the lowest is louder
    function settingWithin(fan, maxDb) {
        return settings(fan).filter(setting => setting.db <= maxDb).pop() || null;
    }

    // Sound power of several identical fans running together
    const totalNoise = (db, count) => db + 10 * Math.log10(count);

    // Usual distance between the ceiling and the blades with the rod supplied (m)
    const TYPICAL_DROP = median(FANS.filter(f => f.dist).map(f => f.dist));

    return {
        FANS, TESTED_MIN_CM, TESTED_MAX_CM, TYPICAL_DROP,
        estimateCE, reachableSpeed, median, settings, settingFor, settingWithin, totalNoise,
    };
});
