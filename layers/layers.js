var wms_layers = [];


        var lyr_googlecitra_0 = new ol.layer.Tile({
            'title': 'google citra',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Pola_Ruang_RDTR_Pelaihari_1 = new ol.format.GeoJSON();
var features_Pola_Ruang_RDTR_Pelaihari_1 = format_Pola_Ruang_RDTR_Pelaihari_1.readFeatures(json_Pola_Ruang_RDTR_Pelaihari_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pola_Ruang_RDTR_Pelaihari_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pola_Ruang_RDTR_Pelaihari_1.addFeatures(features_Pola_Ruang_RDTR_Pelaihari_1);
var lyr_Pola_Ruang_RDTR_Pelaihari_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pola_Ruang_RDTR_Pelaihari_1, 
                style: style_Pola_Ruang_RDTR_Pelaihari_1,
                popuplayertitle: 'Pola_Ruang_RDTR_Pelaihari',
                interactive: true,
    title: 'Pola_Ruang_RDTR_Pelaihari<br />\
    <img src="styles/legend/Pola_Ruang_RDTR_Pelaihari_1_0.png" /> Badan Air<br />\
    <img src="styles/legend/Pola_Ruang_RDTR_Pelaihari_1_1.png" /> Badan Jalan<br />\
    <img src="styles/legend/Pola_Ruang_RDTR_Pelaihari_1_2.png" /> Hortikultura<br />\
    <img src="styles/legend/Pola_Ruang_RDTR_Pelaihari_1_3.png" /> Instalasi Pengolahan Air Minum (IPAM)<br />\
    <img src="styles/legend/Pola_Ruang_RDTR_Pelaihari_1_4.png" /> Jalur Hijau<br />\
    <img src="styles/legend/Pola_Ruang_RDTR_Pelaihari_1_5.png" /> Kawasan Peruntukan Industri<br />\
    <img src="styles/legend/Pola_Ruang_RDTR_Pelaihari_1_6.png" /> Pariwisata<br />\
    <img src="styles/legend/Pola_Ruang_RDTR_Pelaihari_1_7.png" /> Pemakaman<br />\
    <img src="styles/legend/Pola_Ruang_RDTR_Pelaihari_1_8.png" /> Pembangkitan Tenaga Listrik<br />\
    <img src="styles/legend/Pola_Ruang_RDTR_Pelaihari_1_9.png" /> Pengelolaan Persampahan<br />\
    <img src="styles/legend/Pola_Ruang_RDTR_Pelaihari_1_10.png" /> Perdagangan dan Jasa Skala Kota<br />\
    <img src="styles/legend/Pola_Ruang_RDTR_Pelaihari_1_11.png" /> Perdagangan dan Jasa Skala SWP<br />\
    <img src="styles/legend/Pola_Ruang_RDTR_Pelaihari_1_12.png" /> Perdagangan dan Jasa Skala WP<br />\
    <img src="styles/legend/Pola_Ruang_RDTR_Pelaihari_1_13.png" /> Perikanan Budi Daya<br />\
    <img src="styles/legend/Pola_Ruang_RDTR_Pelaihari_1_14.png" /> Perkantoran<br />\
    <img src="styles/legend/Pola_Ruang_RDTR_Pelaihari_1_15.png" /> Perkebunan<br />\
    <img src="styles/legend/Pola_Ruang_RDTR_Pelaihari_1_16.png" /> Perlindungan Setempat<br />\
    <img src="styles/legend/Pola_Ruang_RDTR_Pelaihari_1_17.png" /> Pertahanan dan Keamanan<br />\
    <img src="styles/legend/Pola_Ruang_RDTR_Pelaihari_1_18.png" /> Perumahan Kepadatan Rendah<br />\
    <img src="styles/legend/Pola_Ruang_RDTR_Pelaihari_1_19.png" /> Perumahan Kepadatan Sangat Rendah<br />\
    <img src="styles/legend/Pola_Ruang_RDTR_Pelaihari_1_20.png" /> Perumahan Kepadatan Sedang<br />\
    <img src="styles/legend/Pola_Ruang_RDTR_Pelaihari_1_21.png" /> Perumahan Kepadatan Tinggi<br />\
    <img src="styles/legend/Pola_Ruang_RDTR_Pelaihari_1_22.png" /> Peruntukan Pertambangan Batuan<br />\
    <img src="styles/legend/Pola_Ruang_RDTR_Pelaihari_1_23.png" /> Peternakan<br />\
    <img src="styles/legend/Pola_Ruang_RDTR_Pelaihari_1_24.png" /> Rimba Kota<br />\
    <img src="styles/legend/Pola_Ruang_RDTR_Pelaihari_1_25.png" /> Ruang Terbuka Non Hijau<br />\
    <img src="styles/legend/Pola_Ruang_RDTR_Pelaihari_1_26.png" /> SPU Skala Kecamatan<br />\
    <img src="styles/legend/Pola_Ruang_RDTR_Pelaihari_1_27.png" /> SPU Skala Kelurahan<br />\
    <img src="styles/legend/Pola_Ruang_RDTR_Pelaihari_1_28.png" /> SPU Skala Kota<br />\
    <img src="styles/legend/Pola_Ruang_RDTR_Pelaihari_1_29.png" /> SPU Skala RW<br />\
    <img src="styles/legend/Pola_Ruang_RDTR_Pelaihari_1_30.png" /> Taman Kecamatan<br />\
    <img src="styles/legend/Pola_Ruang_RDTR_Pelaihari_1_31.png" /> Taman Kelurahan<br />\
    <img src="styles/legend/Pola_Ruang_RDTR_Pelaihari_1_32.png" /> Taman Kota<br />\
    <img src="styles/legend/Pola_Ruang_RDTR_Pelaihari_1_33.png" /> Taman RT<br />\
    <img src="styles/legend/Pola_Ruang_RDTR_Pelaihari_1_34.png" /> Taman RW<br />\
    <img src="styles/legend/Pola_Ruang_RDTR_Pelaihari_1_35.png" /> Tanaman Pangan<br />\
    <img src="styles/legend/Pola_Ruang_RDTR_Pelaihari_1_36.png" /> Transportasi<br />\
    <img src="styles/legend/Pola_Ruang_RDTR_Pelaihari_1_37.png" /> <br />' });

lyr_googlecitra_0.setVisible(true);lyr_Pola_Ruang_RDTR_Pelaihari_1.setVisible(true);
var layersList = [lyr_googlecitra_0,lyr_Pola_Ruang_RDTR_Pelaihari_1];
lyr_Pola_Ruang_RDTR_Pelaihari_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'NAMZON': 'NAMZON', 'KODZON': 'KODZON', 'NAMSZN': 'NAMSZN', 'KODSZN': 'KODSZN', 'JNSRPR': 'JNSRPR', 'KODEWP': 'KODEWP', 'KODSWP': 'KODSWP', 'KODBLK': 'KODBLK', 'KODSBL': 'KODSBL', 'WADMPR': 'WADMPR', 'WADMKK': 'WADMKK', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'KKOP_1': 'KKOP_1', 'LP2B_2': 'LP2B_2', 'KRB_03': 'KRB_03', 'TOD_04': 'TOD_04', 'TEB_05': 'TEB_05', 'PUSLIT': 'PUSLIT', 'CAGBUD': 'CAGBUD', 'RESAIR': 'RESAIR', 'KSMPDN': 'KSMPDN', 'HANKAM': 'HANKAM', 'KKARST': 'KKARST', 'PTBGMB': 'PTBGMB', 'MGRSAT': 'MGRSAT', 'RDBUMI': 'RDBUMI', 'TPZ_00': 'TPZ_00', 'REMARK': 'REMARK', 'LUASHA': 'LUASHA', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_Pola_Ruang_RDTR_Pelaihari_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'NAMZON': 'TextEdit', 'KODZON': 'TextEdit', 'NAMSZN': 'TextEdit', 'KODSZN': 'TextEdit', 'JNSRPR': 'TextEdit', 'KODEWP': 'TextEdit', 'KODSWP': 'TextEdit', 'KODBLK': 'TextEdit', 'KODSBL': 'TextEdit', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'KKOP_1': 'TextEdit', 'LP2B_2': 'TextEdit', 'KRB_03': 'TextEdit', 'TOD_04': 'TextEdit', 'TEB_05': 'TextEdit', 'PUSLIT': 'TextEdit', 'CAGBUD': 'TextEdit', 'RESAIR': 'TextEdit', 'KSMPDN': 'TextEdit', 'HANKAM': 'TextEdit', 'KKARST': 'TextEdit', 'PTBGMB': 'TextEdit', 'MGRSAT': 'TextEdit', 'RDBUMI': 'TextEdit', 'TPZ_00': 'TextEdit', 'REMARK': 'TextEdit', 'LUASHA': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Pola_Ruang_RDTR_Pelaihari_1.set('fieldLabels', {'OBJECTID': 'hidden field', 'NAMOBJ': 'no label', 'NAMZON': 'hidden field', 'KODZON': 'hidden field', 'NAMSZN': 'hidden field', 'KODSZN': 'hidden field', 'JNSRPR': 'hidden field', 'KODEWP': 'hidden field', 'KODSWP': 'hidden field', 'KODBLK': 'hidden field', 'KODSBL': 'hidden field', 'WADMPR': 'hidden field', 'WADMKK': 'hidden field', 'WADMKC': 'hidden field', 'WADMKD': 'hidden field', 'KKOP_1': 'hidden field', 'LP2B_2': 'hidden field', 'KRB_03': 'hidden field', 'TOD_04': 'hidden field', 'TEB_05': 'hidden field', 'PUSLIT': 'hidden field', 'CAGBUD': 'hidden field', 'RESAIR': 'hidden field', 'KSMPDN': 'hidden field', 'HANKAM': 'hidden field', 'KKARST': 'hidden field', 'PTBGMB': 'hidden field', 'MGRSAT': 'hidden field', 'RDBUMI': 'hidden field', 'TPZ_00': 'hidden field', 'REMARK': 'hidden field', 'LUASHA': 'hidden field', 'Shape_Leng': 'hidden field', 'Shape_Area': 'hidden field', });
lyr_Pola_Ruang_RDTR_Pelaihari_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});