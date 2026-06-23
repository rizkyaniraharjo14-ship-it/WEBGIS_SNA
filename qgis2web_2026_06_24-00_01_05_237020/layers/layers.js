var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Jalan_1 = new ol.format.GeoJSON();
var features_Jalan_1 = format_Jalan_1.readFeatures(json_Jalan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jalan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jalan_1.addFeatures(features_Jalan_1);
var lyr_Jalan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jalan_1, 
                style: style_Jalan_1,
                popuplayertitle: 'Jalan',
                interactive: true,
                title: '<img src="styles/legend/Jalan_1.png" /> Jalan'
            });
var format_5000M_2 = new ol.format.GeoJSON();
var features_5000M_2 = format_5000M_2.readFeatures(json_5000M_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_5000M_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_5000M_2.addFeatures(features_5000M_2);
var lyr_5000M_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_5000M_2, 
                style: style_5000M_2,
                popuplayertitle: '5000 M',
                interactive: false,
                title: '<img src="styles/legend/5000M_2.png" /> 5000 M'
            });
var format_3000M_3 = new ol.format.GeoJSON();
var features_3000M_3 = format_3000M_3.readFeatures(json_3000M_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_3000M_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_3000M_3.addFeatures(features_3000M_3);
var lyr_3000M_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_3000M_3, 
                style: style_3000M_3,
                popuplayertitle: '3000 M',
                interactive: false,
                title: '<img src="styles/legend/3000M_3.png" /> 3000 M'
            });
var format_1200M_4 = new ol.format.GeoJSON();
var features_1200M_4 = format_1200M_4.readFeatures(json_1200M_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_1200M_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_1200M_4.addFeatures(features_1200M_4);
var lyr_1200M_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_1200M_4, 
                style: style_1200M_4,
                popuplayertitle: '1200 M',
                interactive: false,
                title: '<img src="styles/legend/1200M_4.png" /> 1200 M'
            });
var format_600M_5 = new ol.format.GeoJSON();
var features_600M_5 = format_600M_5.readFeatures(json_600M_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_600M_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_600M_5.addFeatures(features_600M_5);
var lyr_600M_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_600M_5, 
                style: style_600M_5,
                popuplayertitle: '600 M',
                interactive: false,
                title: '<img src="styles/legend/600M_5.png" /> 600 M'
            });
var format_300M_6 = new ol.format.GeoJSON();
var features_300M_6 = format_300M_6.readFeatures(json_300M_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_300M_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_300M_6.addFeatures(features_300M_6);
var lyr_300M_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_300M_6, 
                style: style_300M_6,
                popuplayertitle: '300 M',
                interactive: false,
                title: '<img src="styles/legend/300M_6.png" /> 300 M'
            });
var format_PuskesmasKotaMalang_7 = new ol.format.GeoJSON();
var features_PuskesmasKotaMalang_7 = format_PuskesmasKotaMalang_7.readFeatures(json_PuskesmasKotaMalang_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PuskesmasKotaMalang_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PuskesmasKotaMalang_7.addFeatures(features_PuskesmasKotaMalang_7);
cluster_PuskesmasKotaMalang_7 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_PuskesmasKotaMalang_7
});
var lyr_PuskesmasKotaMalang_7 = new ol.layer.Vector({
                declutter: false,
                source:cluster_PuskesmasKotaMalang_7, 
                style: style_PuskesmasKotaMalang_7,
                popuplayertitle: 'Puskesmas Kota Malang',
                interactive: true,
                title: '<img src="styles/legend/PuskesmasKotaMalang_7.png" /> Puskesmas Kota Malang'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_Jalan_1.setVisible(true);lyr_5000M_2.setVisible(false);lyr_3000M_3.setVisible(false);lyr_1200M_4.setVisible(false);lyr_600M_5.setVisible(false);lyr_300M_6.setVisible(false);lyr_PuskesmasKotaMalang_7.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_Jalan_1,lyr_5000M_2,lyr_3000M_3,lyr_1200M_4,lyr_600M_5,lyr_300M_6,lyr_PuskesmasKotaMalang_7];
lyr_Jalan_1.set('fieldAliases', {'NAMRJL': 'NAMRJL', 'KONRJL': 'KONRJL', 'MATRJL': 'MATRJL', 'FGSRJL': 'FGSRJL', 'UTKRJL': 'UTKRJL', 'TOLRJL': 'TOLRJL', 'WLYRJL': 'WLYRJL', 'AUTRJL': 'AUTRJL', 'KLSRJL': 'KLSRJL', 'SPCRJL': 'SPCRJL', 'JPARJL': 'JPARJL', 'ARHRJL': 'ARHRJL', 'STARJL': 'STARJL', 'KLLRJL': 'KLLRJL', 'MEDRJL': 'MEDRJL', 'LOCRJL': 'LOCRJL', 'JARRJL': 'JARRJL', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'SHAPE_Leng': 'SHAPE_Leng', });
lyr_5000M_2.set('fieldAliases', {'Puskesmas': 'Puskesmas', 'X': 'X', 'Y': 'Y', 'type': 'type', 'start': 'start', });
lyr_3000M_3.set('fieldAliases', {'Puskesmas': 'Puskesmas', 'X': 'X', 'Y': 'Y', 'type': 'type', 'start': 'start', });
lyr_1200M_4.set('fieldAliases', {'Puskesmas': 'Puskesmas', 'X': 'X', 'Y': 'Y', 'type': 'type', 'start': 'start', });
lyr_600M_5.set('fieldAliases', {'Puskesmas': 'Puskesmas', 'X': 'X', 'Y': 'Y', 'type': 'type', 'start': 'start', });
lyr_300M_6.set('fieldAliases', {'Puskesmas': 'Puskesmas', 'X': 'X', 'Y': 'Y', 'type': 'type', 'start': 'start', });
lyr_PuskesmasKotaMalang_7.set('fieldAliases', {'Puskesmas': 'Puskesmas', 'X': 'X', 'Y': 'Y', 'Alamat': 'Alamat', 'Foto': 'Foto', });
lyr_Jalan_1.set('fieldImages', {'NAMRJL': '', 'KONRJL': '', 'MATRJL': '', 'FGSRJL': '', 'UTKRJL': '', 'TOLRJL': '', 'WLYRJL': '', 'AUTRJL': '', 'KLSRJL': '', 'SPCRJL': '', 'JPARJL': '', 'ARHRJL': '', 'STARJL': '', 'KLLRJL': '', 'MEDRJL': '', 'LOCRJL': '', 'JARRJL': '', 'FCODE': '', 'REMARK': '', 'SRS_ID': '', 'LCODE': '', 'METADATA': '', 'SHAPE_Leng': '', });
lyr_5000M_2.set('fieldImages', {'Puskesmas': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', 'type': 'TextEdit', 'start': 'TextEdit', });
lyr_3000M_3.set('fieldImages', {'Puskesmas': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', 'type': 'TextEdit', 'start': 'TextEdit', });
lyr_1200M_4.set('fieldImages', {'Puskesmas': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', 'type': 'TextEdit', 'start': 'TextEdit', });
lyr_600M_5.set('fieldImages', {'Puskesmas': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', 'type': 'TextEdit', 'start': 'TextEdit', });
lyr_300M_6.set('fieldImages', {'Puskesmas': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', 'type': 'TextEdit', 'start': 'TextEdit', });
lyr_PuskesmasKotaMalang_7.set('fieldImages', {'Puskesmas': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', 'Alamat': 'TextEdit', 'Foto': 'ExternalResource', });
lyr_Jalan_1.set('fieldLabels', {'NAMRJL': 'no label', 'KONRJL': 'no label', 'MATRJL': 'no label', 'FGSRJL': 'no label', 'UTKRJL': 'no label', 'TOLRJL': 'no label', 'WLYRJL': 'no label', 'AUTRJL': 'no label', 'KLSRJL': 'no label', 'SPCRJL': 'no label', 'JPARJL': 'no label', 'ARHRJL': 'no label', 'STARJL': 'no label', 'KLLRJL': 'no label', 'MEDRJL': 'no label', 'LOCRJL': 'no label', 'JARRJL': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'SHAPE_Leng': 'no label', });
lyr_5000M_2.set('fieldLabels', {'Puskesmas': 'no label', 'X': 'no label', 'Y': 'no label', 'type': 'no label', 'start': 'no label', });
lyr_3000M_3.set('fieldLabels', {'Puskesmas': 'no label', 'X': 'no label', 'Y': 'no label', 'type': 'no label', 'start': 'no label', });
lyr_1200M_4.set('fieldLabels', {'Puskesmas': 'no label', 'X': 'no label', 'Y': 'no label', 'type': 'no label', 'start': 'no label', });
lyr_600M_5.set('fieldLabels', {'Puskesmas': 'no label', 'X': 'no label', 'Y': 'no label', 'type': 'no label', 'start': 'no label', });
lyr_300M_6.set('fieldLabels', {'Puskesmas': 'no label', 'X': 'no label', 'Y': 'no label', 'type': 'no label', 'start': 'no label', });
lyr_PuskesmasKotaMalang_7.set('fieldLabels', {'Puskesmas': 'inline label - always visible', 'X': 'inline label - always visible', 'Y': 'inline label - always visible', 'Alamat': 'inline label - always visible', 'Foto': 'inline label - always visible', });
lyr_PuskesmasKotaMalang_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});