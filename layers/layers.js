var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_kiedykolwiek_plynela_rzeka_1 = new ol.format.GeoJSON();
var features_kiedykolwiek_plynela_rzeka_1 = format_kiedykolwiek_plynela_rzeka_1.readFeatures(json_kiedykolwiek_plynela_rzeka_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_kiedykolwiek_plynela_rzeka_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_kiedykolwiek_plynela_rzeka_1.addFeatures(features_kiedykolwiek_plynela_rzeka_1);
var lyr_kiedykolwiek_plynela_rzeka_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_kiedykolwiek_plynela_rzeka_1, 
                style: style_kiedykolwiek_plynela_rzeka_1,
                popuplayertitle: 'kiedykolwiek_plynela_rzeka',
                interactive: true,
                title: '<img src="styles/legend/kiedykolwiek_plynela_rzeka_1.png" /> kiedykolwiek_plynela_rzeka'
            });
var format_rzeka_plynela_zawsze_2 = new ol.format.GeoJSON();
var features_rzeka_plynela_zawsze_2 = format_rzeka_plynela_zawsze_2.readFeatures(json_rzeka_plynela_zawsze_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_rzeka_plynela_zawsze_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_rzeka_plynela_zawsze_2.addFeatures(features_rzeka_plynela_zawsze_2);
var lyr_rzeka_plynela_zawsze_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_rzeka_plynela_zawsze_2, 
                style: style_rzeka_plynela_zawsze_2,
                popuplayertitle: 'rzeka_plynela_zawsze',
                interactive: true,
                title: '<img src="styles/legend/rzeka_plynela_zawsze_2.png" /> rzeka_plynela_zawsze'
            });
var format_vmap_sentinel_3 = new ol.format.GeoJSON();
var features_vmap_sentinel_3 = format_vmap_sentinel_3.readFeatures(json_vmap_sentinel_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_vmap_sentinel_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_vmap_sentinel_3.addFeatures(features_vmap_sentinel_3);
var lyr_vmap_sentinel_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_vmap_sentinel_3, 
                style: style_vmap_sentinel_3,
                popuplayertitle: 'vmap_sentinel',
                interactive: true,
                title: '<img src="styles/legend/vmap_sentinel_3.png" /> vmap_sentinel'
            });
var format_wig_vmap_4 = new ol.format.GeoJSON();
var features_wig_vmap_4 = format_wig_vmap_4.readFeatures(json_wig_vmap_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_wig_vmap_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_wig_vmap_4.addFeatures(features_wig_vmap_4);
var lyr_wig_vmap_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_wig_vmap_4, 
                style: style_wig_vmap_4,
                popuplayertitle: 'wig_vmap',
                interactive: true,
                title: '<img src="styles/legend/wig_vmap_4.png" /> wig_vmap'
            });
var format_WIG_1940_5 = new ol.format.GeoJSON();
var features_WIG_1940_5 = format_WIG_1940_5.readFeatures(json_WIG_1940_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_WIG_1940_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WIG_1940_5.addFeatures(features_WIG_1940_5);
var lyr_WIG_1940_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WIG_1940_5, 
                style: style_WIG_1940_5,
                popuplayertitle: 'WIG_1940',
                interactive: true,
                title: '<img src="styles/legend/WIG_1940_5.png" /> WIG_1940'
            });
var format_vmap_l2_2000_6 = new ol.format.GeoJSON();
var features_vmap_l2_2000_6 = format_vmap_l2_2000_6.readFeatures(json_vmap_l2_2000_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_vmap_l2_2000_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_vmap_l2_2000_6.addFeatures(features_vmap_l2_2000_6);
var lyr_vmap_l2_2000_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_vmap_l2_2000_6, 
                style: style_vmap_l2_2000_6,
                popuplayertitle: 'vmap_l2_2000',
                interactive: true,
                title: '<img src="styles/legend/vmap_l2_2000_6.png" /> vmap_l2_2000'
            });
var format_sentinel_2026_7 = new ol.format.GeoJSON();
var features_sentinel_2026_7 = format_sentinel_2026_7.readFeatures(json_sentinel_2026_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_sentinel_2026_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_sentinel_2026_7.addFeatures(features_sentinel_2026_7);
var lyr_sentinel_2026_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_sentinel_2026_7, 
                style: style_sentinel_2026_7,
                popuplayertitle: 'sentinel_2026',
                interactive: true,
                title: '<img src="styles/legend/sentinel_2026_7.png" /> sentinel_2026'
            });
var format_siatka_hexagonow_2_8 = new ol.format.GeoJSON();
var features_siatka_hexagonow_2_8 = format_siatka_hexagonow_2_8.readFeatures(json_siatka_hexagonow_2_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_siatka_hexagonow_2_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_siatka_hexagonow_2_8.addFeatures(features_siatka_hexagonow_2_8);
var lyr_siatka_hexagonow_2_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_siatka_hexagonow_2_8, 
                style: style_siatka_hexagonow_2_8,
                popuplayertitle: 'siatka_hexagonow_2',
                interactive: true,
    title: 'siatka_hexagonow_2<br />\
    <img src="styles/legend/siatka_hexagonow_2_8_0.png" /> 59 - 90<br />\
    <img src="styles/legend/siatka_hexagonow_2_8_1.png" /> 40 - 59<br />\
    <img src="styles/legend/siatka_hexagonow_2_8_2.png" /> 20 - 40<br />\
    <img src="styles/legend/siatka_hexagonow_2_8_3.png" /> 0 - 20<br />\
    <img src="styles/legend/siatka_hexagonow_2_8_4.png" /> -20 - 0<br />\
    <img src="styles/legend/siatka_hexagonow_2_8_5.png" /> -40 - -20<br />\
    <img src="styles/legend/siatka_hexagonow_2_8_6.png" /> -59 - -40<br />\
    <img src="styles/legend/siatka_hexagonow_2_8_7.png" /> -79 - -59<br />' });
var format_siatka_hexagonow_9 = new ol.format.GeoJSON();
var features_siatka_hexagonow_9 = format_siatka_hexagonow_9.readFeatures(json_siatka_hexagonow_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_siatka_hexagonow_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_siatka_hexagonow_9.addFeatures(features_siatka_hexagonow_9);
var lyr_siatka_hexagonow_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_siatka_hexagonow_9, 
                style: style_siatka_hexagonow_9,
                popuplayertitle: 'siatka_hexagonow',
                interactive: true,
    title: 'siatka_hexagonow<br />\
    <img src="styles/legend/siatka_hexagonow_9_0.png" /> 77 - 100<br />\
    <img src="styles/legend/siatka_hexagonow_9_1.png" /> 54 - 77<br />\
    <img src="styles/legend/siatka_hexagonow_9_2.png" /> 31 - 54<br />\
    <img src="styles/legend/siatka_hexagonow_9_3.png" /> 9 - 31<br />\
    <img src="styles/legend/siatka_hexagonow_9_4.png" /> -14 - 9<br />\
    <img src="styles/legend/siatka_hexagonow_9_5.png" /> -37 - -14<br />\
    <img src="styles/legend/siatka_hexagonow_9_6.png" /> -60 - -37<br />\
    <img src="styles/legend/siatka_hexagonow_9_7.png" /> -83 - -60<br />' });

lyr_OpenStreetMap_0.setVisible(true);lyr_kiedykolwiek_plynela_rzeka_1.setVisible(false);lyr_rzeka_plynela_zawsze_2.setVisible(false);lyr_vmap_sentinel_3.setVisible(false);lyr_wig_vmap_4.setVisible(false);lyr_WIG_1940_5.setVisible(true);lyr_vmap_l2_2000_6.setVisible(true);lyr_sentinel_2026_7.setVisible(true);lyr_siatka_hexagonow_2_8.setVisible(false);lyr_siatka_hexagonow_9.setVisible(false);
var layersList = [lyr_OpenStreetMap_0,lyr_kiedykolwiek_plynela_rzeka_1,lyr_rzeka_plynela_zawsze_2,lyr_vmap_sentinel_3,lyr_wig_vmap_4,lyr_WIG_1940_5,lyr_vmap_l2_2000_6,lyr_sentinel_2026_7,lyr_siatka_hexagonow_2_8,lyr_siatka_hexagonow_9];
lyr_kiedykolwiek_plynela_rzeka_1.set('fieldAliases', {'FID_scalon': 'FID_scalon', 'Id': 'Id', 'FID_Raster': 'FID_Raster', 'Id_1': 'Id_1', 'gridcode': 'gridcode', 'obwod': 'obwod', 'Pole': 'Pole', 'FID_HYDRO_': 'FID_HYDRO_', 'FID_HYDRO1': 'FID_HYDRO1', 'DLUG_BRZEG': 'DLUG_BRZEG', 'DLUGOSC': 'DLUGOSC', 'DOKLADNOSC': 'DOKLADNOSC', 'DOSTEPNOSC': 'DOSTEPNOSC', 'GLEBOKOSC': 'GLEBOKOSC', 'ISTNIENIE': 'ISTNIENIE', 'KAT_HYDRO': 'KAT_HYDRO', 'KAT_PLYWU': 'KAT_PLYWU', 'KAT_POJEMN': 'KAT_POJEMN', 'KAT_POLOZ': 'KAT_POLOZ', 'KAT_WODY': 'KAT_WODY', 'NAJW_WYS': 'NAJW_WYS', 'NAZWA': 'NAZWA', 'OBIEKT': 'OBIEKT', 'OPR_UPUST': 'OPR_UPUST', 'OPR_ZBURZ': 'OPR_ZBURZ', 'POCH_HYDRO': 'POCH_HYDRO', 'PRED_PRZEP': 'PRED_PRZEP', 'SREDNIA_GL': 'SREDNIA_GL', 'STAT_EKSPL': 'STAT_EKSPL', 'SZEROKOSC': 'SZEROKOSC', 'TAJNOSC': 'TAJNOSC', 'TYP_AKWED': 'TYP_AKWED', 'TYP_WYBRZ': 'TYP_WYBRZ', 'ZN_ORIENT': 'ZN_ORIENT', 'POWIERZCHN': 'POWIERZCHN', 'ID_12': 'ID_12', 'FID_obszar': 'FID_obszar', 'Id_12_13': 'Id_12_13', 'obwód': 'obwód', 'Pole_1': 'Pole_1', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_rzeka_plynela_zawsze_2.set('fieldAliases', {'FID_Raster': 'FID_Raster', 'Id': 'Id', 'gridcode': 'gridcode', 'FID_HYDRO_': 'FID_HYDRO_', 'FID_HYDRO1': 'FID_HYDRO1', 'DLUG_BRZEG': 'DLUG_BRZEG', 'DLUGOSC': 'DLUGOSC', 'DOKLADNOSC': 'DOKLADNOSC', 'DOSTEPNOSC': 'DOSTEPNOSC', 'GLEBOKOSC': 'GLEBOKOSC', 'ISTNIENIE': 'ISTNIENIE', 'KAT_HYDRO': 'KAT_HYDRO', 'KAT_PLYWU': 'KAT_PLYWU', 'KAT_POJEMN': 'KAT_POJEMN', 'KAT_POLOZ': 'KAT_POLOZ', 'KAT_WODY': 'KAT_WODY', 'NAJW_WYS': 'NAJW_WYS', 'NAZWA': 'NAZWA', 'OBIEKT': 'OBIEKT', 'OPR_UPUST': 'OPR_UPUST', 'OPR_ZBURZ': 'OPR_ZBURZ', 'POCH_HYDRO': 'POCH_HYDRO', 'PRED_PRZEP': 'PRED_PRZEP', 'SREDNIA_GL': 'SREDNIA_GL', 'STAT_EKSPL': 'STAT_EKSPL', 'SZEROKOSC': 'SZEROKOSC', 'TAJNOSC': 'TAJNOSC', 'TYP_AKWED': 'TYP_AKWED', 'TYP_WYBRZ': 'TYP_WYBRZ', 'ZN_ORIENT': 'ZN_ORIENT', 'POWIERZCHN': 'POWIERZCHN', 'ID_1': 'ID_1', 'FID_obszar': 'FID_obszar', 'Id_12': 'Id_12', 'FID_scalon': 'FID_scalon', 'Id_12_13': 'Id_12_13', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_vmap_sentinel_3.set('fieldAliases', {'FID_Raster': 'FID_Raster', 'Id': 'Id', 'gridcode': 'gridcode', 'obwod': 'obwod', 'Pole': 'Pole', 'FID_HYDRO_': 'FID_HYDRO_', 'FID_HYDRO1': 'FID_HYDRO1', 'DLUG_BRZEG': 'DLUG_BRZEG', 'DLUGOSC': 'DLUGOSC', 'DOKLADNOSC': 'DOKLADNOSC', 'DOSTEPNOSC': 'DOSTEPNOSC', 'GLEBOKOSC': 'GLEBOKOSC', 'ISTNIENIE': 'ISTNIENIE', 'KAT_HYDRO': 'KAT_HYDRO', 'KAT_PLYWU': 'KAT_PLYWU', 'KAT_POJEMN': 'KAT_POJEMN', 'KAT_POLOZ': 'KAT_POLOZ', 'KAT_WODY': 'KAT_WODY', 'NAJW_WYS': 'NAJW_WYS', 'NAZWA': 'NAZWA', 'OBIEKT': 'OBIEKT', 'OPR_UPUST': 'OPR_UPUST', 'OPR_ZBURZ': 'OPR_ZBURZ', 'POCH_HYDRO': 'POCH_HYDRO', 'PRED_PRZEP': 'PRED_PRZEP', 'SREDNIA_GL': 'SREDNIA_GL', 'STAT_EKSPL': 'STAT_EKSPL', 'SZEROKOSC': 'SZEROKOSC', 'TAJNOSC': 'TAJNOSC', 'TYP_AKWED': 'TYP_AKWED', 'TYP_WYBRZ': 'TYP_WYBRZ', 'ZN_ORIENT': 'ZN_ORIENT', 'POWIERZCHN': 'POWIERZCHN', 'ID_1': 'ID_1', 'FID_obszar': 'FID_obszar', 'Id_12': 'Id_12', 'obwód': 'obwód', 'Pole_1': 'Pole_1', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_wig_vmap_4.set('fieldAliases', {'FID_scalon': 'FID_scalon', 'Id': 'Id', 'FID_HYDRO_': 'FID_HYDRO_', 'FID_HYDRO1': 'FID_HYDRO1', 'DLUG_BRZEG': 'DLUG_BRZEG', 'DLUGOSC': 'DLUGOSC', 'DOKLADNOSC': 'DOKLADNOSC', 'DOSTEPNOSC': 'DOSTEPNOSC', 'GLEBOKOSC': 'GLEBOKOSC', 'ISTNIENIE': 'ISTNIENIE', 'KAT_HYDRO': 'KAT_HYDRO', 'KAT_PLYWU': 'KAT_PLYWU', 'KAT_POJEMN': 'KAT_POJEMN', 'KAT_POLOZ': 'KAT_POLOZ', 'KAT_WODY': 'KAT_WODY', 'NAJW_WYS': 'NAJW_WYS', 'NAZWA': 'NAZWA', 'OBIEKT': 'OBIEKT', 'OPR_UPUST': 'OPR_UPUST', 'OPR_ZBURZ': 'OPR_ZBURZ', 'POCH_HYDRO': 'POCH_HYDRO', 'PRED_PRZEP': 'PRED_PRZEP', 'SREDNIA_GL': 'SREDNIA_GL', 'STAT_EKSPL': 'STAT_EKSPL', 'SZEROKOSC': 'SZEROKOSC', 'TAJNOSC': 'TAJNOSC', 'TYP_AKWED': 'TYP_AKWED', 'TYP_WYBRZ': 'TYP_WYBRZ', 'ZN_ORIENT': 'ZN_ORIENT', 'POWIERZCHN': 'POWIERZCHN', 'ID_1': 'ID_1', 'FID_obszar': 'FID_obszar', 'Id_12': 'Id_12', 'obwód': 'obwód', 'Pole': 'Pole', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_WIG_1940_5.set('fieldAliases', {'Id': 'Id', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_vmap_l2_2000_6.set('fieldAliases', {'FID_HYDRO_': 'FID_HYDRO_', 'DLUG_BRZEG': 'DLUG_BRZEG', 'DLUGOSC': 'DLUGOSC', 'DOKLADNOSC': 'DOKLADNOSC', 'DOSTEPNOSC': 'DOSTEPNOSC', 'GLEBOKOSC': 'GLEBOKOSC', 'ISTNIENIE': 'ISTNIENIE', 'KAT_HYDRO': 'KAT_HYDRO', 'KAT_PLYWU': 'KAT_PLYWU', 'KAT_POJEMN': 'KAT_POJEMN', 'KAT_POLOZ': 'KAT_POLOZ', 'KAT_WODY': 'KAT_WODY', 'NAJW_WYS': 'NAJW_WYS', 'NAZWA': 'NAZWA', 'OBIEKT': 'OBIEKT', 'OPR_UPUST': 'OPR_UPUST', 'OPR_ZBURZ': 'OPR_ZBURZ', 'POCH_HYDRO': 'POCH_HYDRO', 'PRED_PRZEP': 'PRED_PRZEP', 'SREDNIA_GL': 'SREDNIA_GL', 'STAT_EKSPL': 'STAT_EKSPL', 'SZEROKOSC': 'SZEROKOSC', 'TAJNOSC': 'TAJNOSC', 'TYP_AKWED': 'TYP_AKWED', 'TYP_WYBRZ': 'TYP_WYBRZ', 'ZN_ORIENT': 'ZN_ORIENT', 'POWIERZCHN': 'POWIERZCHN', 'ID': 'ID', 'FID_obszar': 'FID_obszar', 'Id_1': 'Id_1', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'obwód': 'obwód', 'Pole': 'Pole', });
lyr_sentinel_2026_7.set('fieldAliases', {'Id': 'Id', 'gridcode': 'gridcode', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'obwod': 'obwod', 'Pole': 'Pole', });
lyr_siatka_hexagonow_2_8.set('fieldAliases', {'Id': 'Id', 'GRID_ID': 'GRID_ID', 'PERCENTAGE': 'PERCENTAGE', 'PERCENTA_1': 'PERCENTA_1', 'PERCENTA_2': 'PERCENTA_2', 'WIG_VMAP': 'WIG_VMAP', 'VMAP_SEN': 'VMAP_SEN', });
lyr_siatka_hexagonow_9.set('fieldAliases', {'Id': 'Id', 'GRID_ID': 'GRID_ID', 'PERCENTAGE': 'PERCENTAGE', 'PERCENTA_1': 'PERCENTA_1', 'PERCENTA_2': 'PERCENTA_2', 'WIG_VMAP': 'WIG_VMAP', 'VMAP_SEN': 'VMAP_SEN', });
lyr_kiedykolwiek_plynela_rzeka_1.set('fieldImages', {'FID_scalon': 'Hidden', 'Id': 'TextEdit', 'FID_Raster': 'Hidden', 'Id_1': 'Hidden', 'gridcode': 'Hidden', 'obwod': 'Hidden', 'Pole': 'Hidden', 'FID_HYDRO_': 'Hidden', 'FID_HYDRO1': 'Hidden', 'DLUG_BRZEG': 'Hidden', 'DLUGOSC': 'Hidden', 'DOKLADNOSC': 'Hidden', 'DOSTEPNOSC': 'Hidden', 'GLEBOKOSC': 'Hidden', 'ISTNIENIE': 'Hidden', 'KAT_HYDRO': 'Hidden', 'KAT_PLYWU': 'Hidden', 'KAT_POJEMN': 'Hidden', 'KAT_POLOZ': 'Hidden', 'KAT_WODY': 'Hidden', 'NAJW_WYS': 'Hidden', 'NAZWA': 'Hidden', 'OBIEKT': 'Hidden', 'OPR_UPUST': 'Hidden', 'OPR_ZBURZ': 'Hidden', 'POCH_HYDRO': 'Hidden', 'PRED_PRZEP': 'Hidden', 'SREDNIA_GL': 'Hidden', 'STAT_EKSPL': 'Hidden', 'SZEROKOSC': 'Hidden', 'TAJNOSC': 'Hidden', 'TYP_AKWED': 'Hidden', 'TYP_WYBRZ': 'Hidden', 'ZN_ORIENT': 'Hidden', 'POWIERZCHN': 'Hidden', 'ID_12': 'Hidden', 'FID_obszar': 'Hidden', 'Id_12_13': 'Hidden', 'obwód': 'Hidden', 'Pole_1': 'Hidden', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_rzeka_plynela_zawsze_2.set('fieldImages', {'FID_Raster': 'Hidden', 'Id': 'TextEdit', 'gridcode': 'Hidden', 'FID_HYDRO_': 'Hidden', 'FID_HYDRO1': 'Hidden', 'DLUG_BRZEG': 'Hidden', 'DLUGOSC': 'Hidden', 'DOKLADNOSC': 'Hidden', 'DOSTEPNOSC': 'Hidden', 'GLEBOKOSC': 'Hidden', 'ISTNIENIE': 'Hidden', 'KAT_HYDRO': 'Hidden', 'KAT_PLYWU': 'Hidden', 'KAT_POJEMN': 'Hidden', 'KAT_POLOZ': 'Hidden', 'KAT_WODY': 'Hidden', 'NAJW_WYS': 'Hidden', 'NAZWA': 'Hidden', 'OBIEKT': 'Hidden', 'OPR_UPUST': 'Hidden', 'OPR_ZBURZ': 'Hidden', 'POCH_HYDRO': 'Hidden', 'PRED_PRZEP': 'Hidden', 'SREDNIA_GL': 'Hidden', 'STAT_EKSPL': 'Hidden', 'SZEROKOSC': 'Hidden', 'TAJNOSC': 'Hidden', 'TYP_AKWED': 'Hidden', 'TYP_WYBRZ': 'Hidden', 'ZN_ORIENT': 'Hidden', 'POWIERZCHN': 'Hidden', 'ID_1': 'Hidden', 'FID_obszar': 'Hidden', 'Id_12': 'Hidden', 'FID_scalon': 'Hidden', 'Id_12_13': 'Hidden', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_vmap_sentinel_3.set('fieldImages', {'FID_Raster': 'Hidden', 'Id': 'TextEdit', 'gridcode': 'Hidden', 'obwod': 'Hidden', 'Pole': 'Hidden', 'FID_HYDRO_': 'Hidden', 'FID_HYDRO1': 'Hidden', 'DLUG_BRZEG': 'Hidden', 'DLUGOSC': 'Hidden', 'DOKLADNOSC': 'Hidden', 'DOSTEPNOSC': 'Hidden', 'GLEBOKOSC': 'Hidden', 'ISTNIENIE': 'Hidden', 'KAT_HYDRO': 'Hidden', 'KAT_PLYWU': 'Hidden', 'KAT_POJEMN': 'Hidden', 'KAT_POLOZ': 'Hidden', 'KAT_WODY': 'Hidden', 'NAJW_WYS': 'Hidden', 'NAZWA': 'Hidden', 'OBIEKT': 'Hidden', 'OPR_UPUST': 'Hidden', 'OPR_ZBURZ': 'Hidden', 'POCH_HYDRO': 'Hidden', 'PRED_PRZEP': 'Hidden', 'SREDNIA_GL': 'Hidden', 'STAT_EKSPL': 'Hidden', 'SZEROKOSC': 'Hidden', 'TAJNOSC': 'Hidden', 'TYP_AKWED': 'Hidden', 'TYP_WYBRZ': 'Hidden', 'ZN_ORIENT': 'Hidden', 'POWIERZCHN': 'Hidden', 'ID_1': 'Hidden', 'FID_obszar': 'Hidden', 'Id_12': 'Hidden', 'obwód': 'Hidden', 'Pole_1': 'Hidden', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_wig_vmap_4.set('fieldImages', {'FID_scalon': 'Hidden', 'Id': 'TextEdit', 'FID_HYDRO_': 'Hidden', 'FID_HYDRO1': 'Hidden', 'DLUG_BRZEG': 'Hidden', 'DLUGOSC': 'Hidden', 'DOKLADNOSC': 'Hidden', 'DOSTEPNOSC': 'Hidden', 'GLEBOKOSC': 'Hidden', 'ISTNIENIE': 'Hidden', 'KAT_HYDRO': 'Hidden', 'KAT_PLYWU': 'Hidden', 'KAT_POJEMN': 'Hidden', 'KAT_POLOZ': 'Hidden', 'KAT_WODY': 'Hidden', 'NAJW_WYS': 'Hidden', 'NAZWA': 'Hidden', 'OBIEKT': 'Hidden', 'OPR_UPUST': 'Hidden', 'OPR_ZBURZ': 'Hidden', 'POCH_HYDRO': 'Hidden', 'PRED_PRZEP': 'Hidden', 'SREDNIA_GL': 'Hidden', 'STAT_EKSPL': 'Hidden', 'SZEROKOSC': 'Hidden', 'TAJNOSC': 'Hidden', 'TYP_AKWED': 'Hidden', 'TYP_WYBRZ': 'Hidden', 'ZN_ORIENT': 'Hidden', 'POWIERZCHN': 'Hidden', 'ID_1': 'Hidden', 'FID_obszar': 'Hidden', 'Id_12': 'Hidden', 'obwód': 'Hidden', 'Pole': 'Hidden', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_WIG_1940_5.set('fieldImages', {'Id': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_vmap_l2_2000_6.set('fieldImages', {'FID_HYDRO_': 'Hidden', 'DLUG_BRZEG': 'Hidden', 'DLUGOSC': 'Hidden', 'DOKLADNOSC': 'Hidden', 'DOSTEPNOSC': 'Hidden', 'GLEBOKOSC': 'Hidden', 'ISTNIENIE': 'Hidden', 'KAT_HYDRO': 'Hidden', 'KAT_PLYWU': 'Hidden', 'KAT_POJEMN': 'Hidden', 'KAT_POLOZ': 'Hidden', 'KAT_WODY': 'Hidden', 'NAJW_WYS': 'Hidden', 'NAZWA': 'Hidden', 'OBIEKT': 'Hidden', 'OPR_UPUST': 'Hidden', 'OPR_ZBURZ': 'Hidden', 'POCH_HYDRO': 'Hidden', 'PRED_PRZEP': 'Hidden', 'SREDNIA_GL': 'Hidden', 'STAT_EKSPL': 'Hidden', 'SZEROKOSC': 'Hidden', 'TAJNOSC': 'Hidden', 'TYP_AKWED': 'Hidden', 'TYP_WYBRZ': 'Hidden', 'ZN_ORIENT': 'Hidden', 'POWIERZCHN': 'Hidden', 'ID': 'TextEdit', 'FID_obszar': 'Hidden', 'Id_1': 'Hidden', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'obwód': 'Hidden', 'Pole': 'Hidden', });
lyr_sentinel_2026_7.set('fieldImages', {'Id': 'TextEdit', 'gridcode': 'Hidden', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'obwod': 'Hidden', 'Pole': 'Hidden', });
lyr_siatka_hexagonow_2_8.set('fieldImages', {'Id': 'Range', 'GRID_ID': 'Hidden', 'PERCENTAGE': 'Hidden', 'PERCENTA_1': 'Hidden', 'PERCENTA_2': 'Hidden', 'WIG_VMAP': 'Hidden', 'VMAP_SEN': 'TextEdit', });
lyr_siatka_hexagonow_9.set('fieldImages', {'Id': 'Range', 'GRID_ID': 'Hidden', 'PERCENTAGE': 'Hidden', 'PERCENTA_1': 'Hidden', 'PERCENTA_2': 'Hidden', 'WIG_VMAP': 'TextEdit', 'VMAP_SEN': 'Hidden', });
lyr_kiedykolwiek_plynela_rzeka_1.set('fieldLabels', {'Id': 'inline label - always visible', 'Shape_Leng': 'inline label - always visible', 'Shape_Area': 'inline label - always visible', });
lyr_rzeka_plynela_zawsze_2.set('fieldLabels', {'Id': 'inline label - always visible', 'Shape_Leng': 'inline label - always visible', 'Shape_Area': 'inline label - always visible', });
lyr_vmap_sentinel_3.set('fieldLabels', {'Id': 'inline label - always visible', 'Shape_Leng': 'inline label - always visible', 'Shape_Area': 'inline label - always visible', });
lyr_wig_vmap_4.set('fieldLabels', {'Id': 'inline label - always visible', 'Shape_Leng': 'inline label - always visible', 'Shape_Area': 'inline label - always visible', });
lyr_WIG_1940_5.set('fieldLabels', {'Id': 'inline label - always visible', 'Shape_Leng': 'inline label - always visible', 'Shape_Area': 'inline label - always visible', });
lyr_vmap_l2_2000_6.set('fieldLabels', {'ID': 'inline label - always visible', 'Shape_Leng': 'inline label - always visible', 'Shape_Area': 'inline label - always visible', });
lyr_sentinel_2026_7.set('fieldLabels', {'Id': 'header label - always visible', 'Shape_Leng': 'inline label - always visible', 'Shape_Area': 'inline label - always visible', });
lyr_siatka_hexagonow_2_8.set('fieldLabels', {'Id': 'inline label - always visible', 'VMAP_SEN': 'inline label - always visible', });
lyr_siatka_hexagonow_9.set('fieldLabels', {'Id': 'inline label - always visible', 'WIG_VMAP': 'inline label - always visible', });
lyr_siatka_hexagonow_9.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});